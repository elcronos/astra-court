"""Refit the ten Long360 tracks and encode COCO joints 5–16 for Replay Lab."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
STUDY = HERE.parent / "pose-study"
sys.path.insert(0, str(STUDY))
import fit  # Reuse the reference study's measurements, priors and optimiser.

SLOTS = [9, 2, 14, 6, 23, 19, 25, 20, 3, 51]
FRAMES = 700
OUTPUT = ROOT / "lab/fitted"


def fit_player(slot, raw, support, ball, browser_ball):
    number = SLOTS[slot]
    strong = int(np.count_nonzero(support >= 8))
    direct = np.flatnonzero(support)
    if not strong or not np.isfinite(raw[direct]).all():
        raise ValueError(f"Insufficient or invalid multiview observations for #{number}")
    if direct[0] != 0 or direct[-1] != FRAMES - 1:
        raise ValueError(f"Cannot interpolate outside measured frames for #{number}")

    lengths, _ = fit.measure(raw, support)
    target = fit.targets(raw, support)
    if np.min(fit.norm(fit.directions(target))) < 1e-8:
        raise ValueError(f"Degenerate joint direction for #{number}")
    p = fit.solve(target, support, lengths, ball)
    if not np.isfinite(p).all():
        raise ValueError(f"Invalid fit for #{number}")
    np.testing.assert_allclose(fit.norm(fit.directions(p))[..., 0],
                               np.broadcast_to(lengths[fit.PAIR], (FRAMES, 11)),
                               rtol=0, atol=1e-8)
    mm = np.rint(p * 1000)
    if mm.min() < -32768 or mm.max() > 32767:
        raise OverflowError(f"Coordinates exceed Int16 for #{number}")
    if slot == 0:
        # Check, but never fit to, the original high-precision White #9 result.
        reference = np.array(json.loads((STUDY / "cache/fit.json").read_text()))
        np.testing.assert_allclose(p, reference, rtol=0, atol=1e-6)
        np.testing.assert_array_equal(mm, np.rint(reference * 1000))

    segments = fit.norm(fit.directions(mm))[..., 0]
    error = np.abs(segments - 1000 * lengths[fit.PAIR])
    wrists = fit.norm(mm[:, 4:6] - browser_ball[:, None])[..., 0]
    frame, side = np.unravel_index(wrists.argmin(), wrists.shape)
    forearms = segments[:, fit.PAIR == 4]
    if error.max() >= 2 or forearms.min() < 100 or wrists.min() < 119.7:
        raise ValueError(f"Implausible quantised landmarks for #{number}")

    report = {
        "slot": slot,
        "number": number,
        "directFrames": len(direct),
        "interpolatedFrames": FRAMES - len(direct),
        "maxInterpolatedRun": int(np.diff(direct).max() - 1),
        "shapeFramesWithAtLeast8Cameras": strong,
        "lengthsMm": dict(zip(fit.LABELS, np.round(lengths * 1000, 3).tolist())),
        "maxLengthErrorMm": round(float(error.max()), 6),
        "maxJointRoundingErrorMm": round(float(fit.norm(mm - p * 1000).max()), 6),
        "minForearmMm": round(float(forearms.min()), 6),
        "minAnkleHeightMm": int(mm[:, 10:, 1].min()),
        "minWristToBallCentreMm": round(float(wrists.min()), 6),
        "closestWrist": {"frame": int(frame), "side": ["left", "right"][side]},
    }
    return mm, report


def build():
    replay = json.loads((ROOT / "src/depth/long-replay.json").read_text())
    ball = np.array(replay["ball"])
    # Match Math.round() in Astra-Court/tracks.cjs, including half-millimetre ties.
    browser_ball = np.floor(ball * 1000 + .5)
    tracks = np.fromfile(ROOT / "data/tracks.bin", dtype="<i2").reshape(FRAMES, 63)
    np.testing.assert_array_equal(browser_ball, tracks[:, :3])

    team = np.empty((FRAMES, len(SLOTS), 12, 3), dtype="<i2")
    players = []
    with np.load(fit.DATA, allow_pickle=False) as data:
        skeleton, support = data["skeleton"], data["strength"]
        if (data["roster"].tolist() != SLOTS or replay["numbers"] != SLOTS or
                skeleton.shape != (FRAMES, len(SLOTS), 17, 3) or support.shape != team.shape[:2]):
            raise ValueError("Roster or dimensions differ from the published replay")
        if not np.isfinite(support).all() or support.min() < 0 or support.max() > 12:
            raise ValueError("Invalid camera support")
        evidence = support.astype(np.uint8)
        np.testing.assert_array_equal(support, evidence)
        for k, number in enumerate(SLOTS):
            print(f"Slot {k}, jersey #{number}", flush=True)
            team[:, k], report = fit_player(k, skeleton[:, k, 5:], support[:, k], ball, browser_ball)
            players.append(report)

    payload = team.tobytes(order="C")
    metrics = {
        "layout": "frame, roster slot, COCO 5–16, xyz. Little-endian signed Int16 millimetres, Y up.",
        "shape": list(team.shape),
        "bytes": len(payload),
        "sha256": sha256(payload).hexdigest(),
        "players": players,
    }
    return {"poses.bin": payload, "observed.bin": evidence.tobytes(order="C"),
            "metrics.json": (json.dumps(metrics, indent=2, allow_nan=False) + "\n").encode()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Refit and compare without writing")
    args = parser.parse_args()
    files = build()
    if not args.check:
        OUTPUT.mkdir(parents=True, exist_ok=True)
    for name, content in files.items():
        path = OUTPUT / name
        if args.check:
            if path.read_bytes() != content:
                raise SystemExit(f"Recomputed data differs from {path}")
        else:
            path.write_bytes(content)
        print("Matched" if args.check else "Wrote", name, len(content), "bytes")


if __name__ == "__main__":
    main()
