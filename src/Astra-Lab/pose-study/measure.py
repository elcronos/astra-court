"""Compare White #9 rig pivots with Camera 01 Vision landmarks and masks."""
import json
import sys
from pathlib import Path

import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
CACHE = HERE / "cache"
MASKS = HERE.parent / "validation/cache"
BASELINE = HERE.parent / "bench/cache"
STRESS = {167, 512, 555, 642}
sys.path.insert(0, str(HERE.parents[1] / "depth"))
import geometry


def read(path):
    return json.loads(path.read_text())


def forearms(p):
    """Lengths in metres, left then right. Elbow and wrist are COCO 7–10."""
    return np.linalg.norm(p[..., 2:4, :] - p[..., 4:6, :], axis=-1)


def silhouette(path, w, h):
    rgba = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    if rgba is None or rgba.shape != (h, w, 4) or rgba.dtype != np.uint8:
        raise ValueError(f"Missing or invalid RGBA render {path}")
    return rgba[:, :, 3] >= 128


def iou(mask, predicted):
    return int((mask & predicted).sum()) / int((mask | predicted).sum())


def sample(row, rig, fit):
    n, w, h = row["n"], row["w"], row["h"]
    observed = np.asarray(row["points"], float)
    assert observed.shape == (12, 3) and np.isfinite(observed).all()
    keep = observed[:, 2] >= .5
    result = dict(n=n, w=w, h=h, points=row["points"], count=int(keep.sum()))
    for key, pose in (("rig", rig), ("fit", fit)):
        uv = geometry.pin(1, pose) - [row["x"], row["y"]]
        errors = np.linalg.norm(uv[keep] - observed[keep, :2], axis=-1)
        result[key] = uv.tolist()
        result[key + "Error"] = float(errors.mean()) if errors.size else None
        result[key + "Forearms"] = (100 * forearms(pose)).tolist()
    model = silhouette(CACHE / f"model-{n}.png", w, h)
    result["rigIoU"] = result["fitIoU"] = None
    if n not in STRESS:
        mask = np.fromfile(MASKS / f"mask-{n}.bin", np.uint8).reshape(h, w) == 255
        result["rigIoU"] = iou(mask, silhouette(BASELINE / f"rigged-{n}.png", w, h))
        result["fitIoU"] = iou(mask, model)
    return result


def summarize(samples, stress):
    rows = [s for s in samples if (s["n"] in STRESS) == stress]
    count = sum(r["count"] for r in rows)
    out = dict(count=count)
    for key in ("rig", "fit"):
        # Pool across visible joints. For silhouettes, give every frame equal weight.
        total = sum(r["count"] * r[key + "Error"] for r in rows if r["count"])
        out[key + "Error"] = total / count if count else None
        if not stress:
            out[key + "IoU"] = float(np.mean([r[key + "IoU"] for r in rows]))
    return out


def main():
    geometry.load_long()
    rows = read(HERE / "observations.json")
    original = {r["n"]: r for r in read(MASKS / "lens.json")["samples"]}
    expected = set(original) | STRESS
    renders = read(CACHE / "model-poses.json")
    model = {r["n"]: np.asarray(r["points"], float) for r in renders}
    assert len(rows) == len(renders) == len(expected) == 13
    assert {r["n"] for r in rows} == set(model) == expected
    rig = np.asarray(read(CACHE / "rig.json"), float)
    fit = np.asarray(read(CACHE / "fit.json"), float)
    assert rig.shape == fit.shape == (700, 12, 3)
    assert np.isfinite(rig).all() and np.isfinite(fit).all()

    samples = []
    for row in rows:
        n = row["n"]
        if n in original:
            assert all(row[k] == original[n][k] for k in ("x", "y", "w", "h"))
        # Verify the renderer preserves the fitted joints, then score the actual pivots.
        np.testing.assert_allclose(model[n], fit[n], atol=1e-6, rtol=0, err_msg=f"Frame {n}")
        samples.append(sample(row, rig[n], model[n]))

    result = dict(original=summarize(samples, False), stress=summarize(samples, True))
    for key, points in (("rig", rig), ("fit", fit)):
        result[key + "Collapses"] = int((forearms(points).min(axis=1) < .10).sum())
    print(json.dumps(result, allow_nan=False))
    (HERE / "metrics.json").write_text(json.dumps(
        dict(samples=samples, **result), allow_nan=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
