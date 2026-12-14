"""Score White 9 against Camera 01 from supplied detections or a fresh macOS scan."""
import argparse
import json
import sys
from collections import Counter
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
CACHE = HERE / "cache"
DEPTH = HERE.parents[1] / "depth"
sys.path.insert(0, str(DEPTH))
import geometry


def crop(p):
    uv = geometry.pin(1, p)
    metre = np.linalg.norm(geometry.pin(1, p[[5]] + [0, 1, 0]) - uv[5])
    centre = (uv.min(0) + uv.max(0)) / 2
    w = 4 * round(max(1.46 * metre, np.ptp(uv[:, 0]) + .64 * metre,
                      .68 * np.ptp(uv[:, 1]) + .52 * metre)/4)
    h = w * 3 // 2
    x, y = 2 * np.round((centre - [w/2, h/2])/2).astype(int)
    assert 0 <= x <= 3840-w and 0 <= y <= 2160-h
    return int(x), int(y), w, h


def scan():
    import cv2
    from detect import poses, SENSORS
    import objc

    sequence = np.array(json.loads((DEPTH / "long-replay.json").read_text())["pose"])[:, 0] * .001
    source = cv2.VideoCapture(str(SENSORS / "view_001.mp4"))
    assert source.isOpened() and abs(source.get(cv2.CAP_PROP_FPS) - 25) < .01
    path = CACHE / "sequence-tmp.png"
    try:
        pending = CACHE / "sequence.jsonl.tmp"
        with pending.open("w") as out:
            for n, p in enumerate(sequence):
                ok, img = source.read()
                assert ok and img.shape[:2] == (2160, 3840)
                x, y, w, h = crop(p)
                if not cv2.imwrite(str(path), img[y:y+h,x:x+w]):
                    raise IOError(path)
                with objc.autorelease_pool():
                    people = [a.tolist() for a in poses(path, w, h)]
                out.write(json.dumps(dict(n=n, box=[x,y,w,h], people=people), allow_nan=False) + "\n")
                if (n+1) % 50 == 0:
                    out.flush()
                    print(n+1, "frames decoded and assessed", flush=True)
        pending.replace(CACHE / "sequence.jsonl")
    finally:
        source.release()
        path.unlink(missing_ok=True)


def isolate(people, w, h):
    if not people:
        return "noDetection"
    if len(people) != 1:
        return "multipleDetections"
    torso = np.array(people[0])[[0,1,6,7]]
    strong = torso[torso[:,2] >= .5]
    if len(strong) < 3:
        return "uncertainTorso"
    if np.linalg.norm(strong[:,:2].mean(0)/[w,h] - [.5,.42]) > .20:
        return "offCentre"
    return "retained"


def project(name):
    joints = np.array(json.loads((CACHE / (name + ".json")).read_text()))
    assert joints.shape == (700,12,3)
    return geometry.pin(1, joints.reshape(-1,3)).reshape(700,12,2)


def summarize(rows):
    coverage = Counter()
    errors = np.full((700,12,2), np.nan)
    models = np.stack([project("rig"), project("fit")], axis=2)
    assert [r['n'] for r in rows] == list(range(700))
    for row in rows:
        n = row["n"]
        x,y,w,h = row["box"]
        reason = isolate(row["people"], w, h)
        coverage[reason] += 1
        if reason != "retained":
            continue
        pose = np.array(row["people"][0])
        seen = pose[:,2] >= .5
        target = pose[seen,:2] + [x,y]
        errors[n,seen] = np.linalg.norm(models[n,seen] - target[:,None], axis=-1)

    def stats(e):
        valid = np.isfinite(e[:,:,0])
        pairs = e[valid]
        report = dict(frames=int(valid.any(axis=1).sum()), points=len(pairs))
        if len(pairs):
            for k, name in enumerate(("rig","fit")):
                report[name] = dict(mean=float(pairs[:,k].mean()),median=float(np.median(pairs[:,k])))
            report["framesImproved"] = int((np.nansum(e[:,:,1]-e[:,:,0],axis=1)<0).sum())
        return report

    labels = ("Shoulders","Elbows","Wrists","Hips","Knees","Ankles")
    results = {
        "camera": 1,
        "units": "Euclidean distance in native sensor pixels, pooled by detected joint",
        "detector": "Apple Vision revision 1. Unmodified native RGB crops decoded with OpenCV. No masks.",
        "inclusion": "Exactly one detection, at least three of four shoulder and hip points with confidence >= 0.5, normalized mean of those points within radius 0.20 of (0.50, 0.42). Score only confidence >= 0.5.",
        "limitations": "Detection confidence cannot verify player identity or rule out occlusion. Camera 01 is held out from fitting, but fixed crops use the existing multiview track. Errors are relative to a second detector. Frame samples are correlated and share the 13 previously inspected times. Fit uses proposed skeleton targets, not live grip or a surface render.",
        "frameCoverage": dict(coverage),
        "overall": stats(errors),
        "group": {k:stats(errors[:, 2*i:2*i+2]) for i,k in enumerate(labels)},
        "secondsHalfOpen": {f"{i//25}-{i//25+4}":stats(errors[i:i+100]) for i in range(0,700,100)}
    }
    for key in ("group","secondsHalfOpen"):
        assert sum(v["points"] for v in results[key].values()) == results["overall"]["points"]
    assert coverage["retained"] == results["overall"]["frames"]
    (HERE/"sequence.json").write_text(json.dumps(results, indent=2,allow_nan=False)+"\n")
    print(json.dumps(results,allow_nan=False))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--cached", action="store_true", help="Reuse the 700 checked-in detections.")
    mode.add_argument("--scan", action="store_true", help="Replace the cache from Camera 01 using macOS Vision.")
    args = parser.parse_args()
    geometry.load_long()
    if args.scan:
        scan()
    summarize([json.loads(line) for line in (CACHE/"sequence.jsonl").read_text().splitlines()])
