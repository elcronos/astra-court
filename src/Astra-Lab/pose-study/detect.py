"""Extract independent Camera 01 body landmarks with macOS Vision revision 1.

From this directory on macOS:
python -m pip install --only-binary=:all: pyobjc-framework-Vision==13.1
python -B detect.py
"""
from pathlib import Path
import json
import subprocess
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
CACHE = HERE / "cache"
SENSORS = HERE.parent / "validation" / "cache"
DEPTH = HERE.parents[1] / "depth"
sys.path[:0] = [str(CACHE / "packages"), str(DEPTH)]
import Foundation
import Vision
import geometry

JOINTS = [
    getattr(Vision, "VNHumanBodyPoseObservationJointName" + side + name)
    for name in ("Shoulder", "Elbow", "Wrist", "Hip", "Knee", "Ankle")
    for side in ("Left", "Right")
]


def stress_crop(n, pose):
    """Same tracked crop rule as validation/project.py. No alignment to detections."""
    pix = geometry.pin(1, pose)
    metre = np.linalg.norm(geometry.pin(1, pose[[5]] + [0, 1, 0]) - pix[5])
    mid = (pix.min(0) + pix.max(0)) / 2
    w = 4 * round(max(1.46 * metre, np.ptp(pix[:, 0]) + .64 * metre,
                      .68 * np.ptp(pix[:, 1]) + .52 * metre) / 4)
    h = w * 3 // 2
    x, y = 2 * np.round((mid - [w/2, h/2]) / 2).astype(int)
    assert 0 <= x and x + w <= 3840 and 0 <= y and y + h <= 2160
    path = CACHE / f"sensor-{n}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(n/25),
                    "-i", str(SENSORS / "view_001.mp4"), "-frames:v", "1",
                    "-vf", f"crop={w}:{h}:{x}:{y}", "-pix_fmt", "rgb24", str(path)],
                   check=True)
    return dict(n=n, x=int(x), y=int(y), w=w, h=h)


def poses(path, w, h):
    data = Foundation.NSData.dataWithContentsOfFile_(str(path))
    if not data:
        raise FileNotFoundError(path)
    handler = Vision.VNImageRequestHandler.alloc().initWithData_options_(
        data, Foundation.NSDictionary.dictionary())
    request = Vision.VNDetectHumanBodyPoseRequest.alloc().init()
    request.setRevision_(1)
    ok, error = handler.performRequests_error_([request], None)
    if not ok:
        raise RuntimeError(error)
    for obs in request.results():
        points, error = obs.recognizedPointsForGroupKey_error_(Vision.VNRecognizedPointGroupKeyAll, None)
        if error:
            raise RuntimeError(error)
        body = np.zeros((12, 3))
        for i, name in enumerate(JOINTS):
            p = points.get(name)
            if p and p.confidence() > 0:
                loc = p.location()
                body[i] = loc.x * w, (1 - loc.y) * h, p.confidence()
        yield body


def choose(candidates, n, w, h):
    """Select a centred torso with good support from the observed silhouette."""
    path = SENSORS / f"mask-{n}.bin"
    mask = np.fromfile(path, np.uint8).reshape(h, w) if path.exists() else None
    best, chosen = -np.inf, np.zeros((12, 3))
    for points in candidates:
        torso = points[[0, 1, 6, 7]]
        seen = torso[torso[:, 2] > 0]
        if len(seen) < 2:
            continue
        centre = seen[:, :2].mean(0) / [w, h]
        dist = np.linalg.norm(centre - [.5, .42])
        if dist > .30:
            continue
        score = len(seen) + .25 * np.count_nonzero(points[:, 2]) - 12 * dist
        if mask is not None:
            x, y = points[points[:, 2] > 0, :2].astype(int).T
            score += np.count_nonzero(mask[y.clip(0, h-1), x.clip(0, w-1)])
        if score > best:
            best, chosen = score, points
    return chosen


def main():
    CACHE.mkdir(exist_ok=True)
    calibration = json.loads((SENSORS / "lens.json").read_text())
    assert calibration["camera"] == 1
    crops = [{k: row[k] for k in ("n", "x", "y", "w", "h")} for row in calibration["samples"]]
    geometry.load_long()
    replay = json.loads((DEPTH / "long-replay.json").read_text())
    for n in (167, 512, 555, 642):
        crops.append(stress_crop(n, np.asarray(replay["pose"][n][0]) * .001))
    crops.sort(key=lambda s: s["n"])
    for row in crops:
        n, w, h = row["n"], row["w"], row["h"]
        path = (CACHE if n in (167, 512, 555, 642) else SENSORS) / f"sensor-{n}.png"
        candidates = list(poses(path, w, h))
        selected = choose(candidates, n, w, h)
        row["points"] = selected.round(5).tolist()
        print(n, len(candidates), selected[:, 2].round(2))
    (HERE / "observations.json").write_text(json.dumps(crops, indent=2, allow_nan=False) + "\n")


if __name__ == "__main__":
    main()
