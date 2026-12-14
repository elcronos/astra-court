"""Score White #9's runtime bone pivots and optional Camera 01 RGBA renders."""
import argparse
from collections import Counter
import json
import os
from pathlib import Path
import sys

import numpy as np

STUDY = Path(__file__).resolve().parents[1] / "pose-study"
sys.path.insert(0, str(STUDY))
import measure
import sequence
import geometry

LAYERS = ("rigged", "fitted")


def joint_errors(predicted, points, x, y):
    # Use identical detections and image coordinates for the two layers.
    observed = np.asarray(points, dtype=float)
    keep = observed[:, 2] >= .5
    target = observed[keep, :2] + [x, y]
    return np.linalg.norm(predicted[keep] - target[:, None], axis=-1)


def pooled(errors):
    pairs = np.concatenate(errors)
    return {
        "frames": len(errors),
        "points": len(pairs),
        "meanPx": dict(zip(LAYERS, pairs.mean(axis=0).tolist())),
        "medianPx": dict(zip(LAYERS, np.median(pairs, axis=0).tolist())),
        "framesImproved": sum(int(e[:, 1].sum() < e[:, 0].sum()) for e in errors),
    }


def score_sequence(uv):
    coverage = Counter()
    errors = []
    checks = {}
    rows = [json.loads(line) for line in (STUDY / "cache/sequence.jsonl").read_text().splitlines()]
    if [row["n"] for row in rows] != list(range(700)):
        raise ValueError("Expected one Camera 01 record per frame, in time order")
    for row in rows:
        n = row["n"]
        x, y, w, h = row["box"]
        reason = sequence.isolate(row["people"], w, h)
        coverage[reason] += 1
        if n in (367, 667):
            checks[n] = reason
        if reason == "retained":
            errors.append(joint_errors(uv[n], row["people"][0], x, y))
    result = pooled(errors)
    # Changing the selection or the reference would invalidate this comparison.
    reference = measure.read(STUDY / "sequence.json")
    if coverage != reference["frameCoverage"] or result["points"] != reference["overall"]["points"]:
        raise ValueError("Camera 01 sample differs from the reference study")
    np.testing.assert_allclose(result["meanPx"]["rigged"], reference["overall"]["rig"]["mean"])
    return {"frameCoverage": dict(coverage), "sampleFrames": checks, **result}


def score_stills(uv, renders):
    lenses = {r["n"]: r for r in measure.read(measure.MASKS / "lens.json")["samples"]}
    rows = measure.read(STUDY / "observations.json")
    if len(lenses) != 9 or len(rows) != 13 or {r["n"] for r in rows} != set(lenses) | measure.STRESS:
        raise ValueError("Expected the nine camera comparisons and four grip cases")
    original, stress, overlaps = [], [], []
    for row in rows:
        n, w, h = row["n"], row["w"], row["h"]
        fitted = measure.silhouette(renders / f"model-{n}.png", w, h)
        e = joint_errors(uv[n], row["points"], row["x"], row["y"])
        if n in measure.STRESS:
            stress.append(e)
            continue
        if any(row[key] != lenses[n][key] for key in ("x", "y", "w", "h")):
            raise ValueError(f"Camera 01 crop changed at frame {n}")
        original.append(e)
        mask = np.fromfile(measure.MASKS / f"mask-{n}.bin", np.uint8).reshape(h, w) == 255
        rigged = measure.silhouette(measure.BASELINE / f"rigged-{n}.png", w, h)
        overlaps.append([measure.iou(mask, rigged), measure.iou(mask, fitted)])
    scores = np.asarray(overlaps)
    return {
        "original": pooled(original),
        "stress": pooled(stress),
        "meanIoU": dict(zip(LAYERS, scores.mean(axis=0).tolist())),
        "masksImproved": int((scores[:, 1] > scores[:, 0]).sum()),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pivots", type=Path, default=os.environ.get("ASTRA_PIVOTS"),
                        help="JSON from check-grip.cjs --fitted, defaults to ASTRA_PIVOTS")
    parser.add_argument("--renders", type=Path, help="Directory with 13 sensor-aligned model-N.png frames")
    args = parser.parse_args()
    if args.pivots is None:
        parser.error("Pass --pivots FILE or set ASTRA_PIVOTS")
    pivots = np.asarray(measure.read(args.pivots), float)
    if pivots.shape != (700, 12, 3) or not np.isfinite(pivots).all():
        raise ValueError("Expected 700 × 12 × 3 finite White #9 bone coordinates in metres")
    geometry.load_long()
    projected = geometry.pin(1, pivots.reshape(-1, 3)).reshape(700, 12, 2)
    uv = np.stack([sequence.project("rig"), projected], axis=2)
    result = {"camera": 1, "subject": "White #9", "sequence": score_sequence(uv)}
    if args.renders:
        result["stills"] = score_stills(uv, args.renders)
    print(json.dumps(result, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
