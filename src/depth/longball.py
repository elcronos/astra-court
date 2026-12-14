"""Estimate all 700 Long360 ball positions in the original COLMAP space.

Run python depth/longball.py --videos /path/to/mp4s. Requires FFmpeg,
NumPy, SciPy, OpenCV, longposes.json and longcourt.json. Frames and
colour candidates are cached locally. Use a fresh cache for a new source.
"""

import argparse
import itertools
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2 as cv
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.signal import savgol_filter

D = Path(__file__).resolve().parent
cache = Path("/tmp/astra-cams/lball")
base = Path("/tmp/long-inspect")


def read(i, n):
    return cv.imread(str(cache / f"{i:03d}_{n:03d}.jpg"))


courtfile = json.loads((D / "longcourt.json").read_text())
M, T = [np.array(courtfile[k]) for k in ("M", "T")]
poses = json.loads((D / "longposes.json").read_text())
K, dist, R, C = [np.array([row[q] for row in poses]) for q in ("K", "dist", "R", "C")]


def court(pts):
    return np.asarray(pts) @ M.T + T


def xyz(pts):
    return (np.asarray(pts) - T) @ np.linalg.inv(M.T)


def back(i, pts, h):
    uv = cv.undistortPoints(np.array(pts, float).reshape(-1, 1, 2), K[i], dist[i]).reshape(-1, 2)
    ray = np.column_stack((uv, np.ones(len(uv)))) @ R[i] @ M.T
    c = court(C[i])
    return ray * ((h - c[1]) / ray[:, 1])[:, None] + c


cv.setNumThreads(1)
views = [0, 3, 6, 9, 12, 15, 18, 27]


def color(im):
    # Collect evidence of the rust-orange ball, excluding the red paint,
    # the maple floor and the dimmer orange shirts in the crowd.
    b, g, r = cv.split(im)
    rp = cv.subtract(r, g)
    bp = cv.subtract(g, b)
    diff = cv.subtract(r, b)
    m = cv.inRange(im, (9, 30, 61), (140, 151, 227))
    m &= cv.inRange(bp, 5, 75)
    m &= cv.inRange(rp, 21, 100)
    m &= cv.inRange(diff, 42, 160)
    return m


def template(i):
    masks = [color(read(i, n)) for n in range(0, 700, 60)]
    return cv.dilate((np.mean(masks, axis=0) > 62).astype(np.uint8), (np.ones((3, 3), np.uint8)))


def peaks(i, n, bkg):
    mask = color(read(i, n))
    mask[bkg != 0] = 0
    s = cv.GaussianBlur(mask, (11, 11), 2.4)
    s = cv.subtract(s, cv.blur(mask, (21, 21)))
    cand = (s > 48) & (s == cv.dilate(s, np.ones((15, 15), np.uint8)))
    y, x = np.where(cand)
    val = s[y, x]
    k = np.argsort(-val.astype(int))[:20]
    peaks = np.column_stack((x[k], y[k], val[k]))
    return peaks


def extract(i):
    target = cache / f"{i:03d}_peaks.npz"
    if target.exists():
        data = np.load(target)
        return [data[str(n)] for n in range(700)]
    if not (cache / f"{i:03d}_699.jpg").exists():
        subprocess.run(
            [
                "ffmpeg",
                "-loglevel",
                "warning",
                "-nostdin",
                "-threads",
                "3",
                "-i",
                str(base / f"view_{i:03d}.mp4"),
                "-vf",
                "scale=1536:-2:flags=fast_bilinear",
                "-q:v",
                "3",
                "-threads",
                "3",
                "-start_number",
                "0",
                "-y",
                str(cache / f"{i:03d}_%03d.jpg"),
            ],
            check=True,
        )
    bkg = template(i)
    detections = [peaks(i, n, bkg) for n in range(700)]
    np.savez(target, **{str(n): d for n, d in enumerate(detections)})
    return detections


def hypotheses(data, n):
    rays = []
    centers = []
    weights = []
    ids = []
    for i, p in data.items():
        d = p[n]
        x = back(i, d[:, :2] * 2.5, 0)
        q = court(C[i])
        ray = x - q
        rays.extend(ray / np.linalg.norm(ray, axis=1, keepdims=True))
        centers.extend(np.tile(q, (len(d), 1)))
        weights.extend(np.clip((d[:, 2] - 65) / 100, 0.05, 1) ** 1.5)
        ids.extend([i] * len(d))
    rays = np.asarray(rays)
    centers = np.asarray(centers)
    weights = np.asarray(weights)
    ids = np.asarray(ids)
    # Find the closest points between pairs of rays from separate cameras.
    a, b = np.where(np.triu((rays @ rays.T) ** 2 < 0.975, 1) & (ids[:, None] != ids[None, :]))
    ra, rb = rays[a], rays[b]
    diff = centers[b] - centers[a]
    dot = np.sum(ra * rb, axis=1)
    da = np.sum(ra * diff, axis=1)
    db = np.sum(rb * diff, axis=1)
    u = centers[a] + ra * ((da - dot * db) / (1 - dot * dot))[:, None]
    v = centers[b] + rb * ((dot * da - db) / (1 - dot * dot))[:, None]
    x = (u + v) * 0.5
    good = np.all((x > [-8.8, 0.06, -2]) & (x < [8.8, 6.4, 30]), axis=1) & (
        np.sum((u - v) ** 2, axis=1) < 0.22**2
    )
    x = x[good]
    if len(x) == 0:
        return np.zeros((0, 5))
    # Measure strength of agreement in metres, with only the best match
    # in each camera contributing.
    target = x[:, None, :] - centers[None, :, :]
    dot = np.sum(target * rays[None, :, :], axis=2)
    dist2 = np.maximum(0, np.sum(target**2, axis=2) - dot**2)
    match = weights[None, :] * np.exp(-dist2 / (2 * 0.083**2))
    values = np.stack([match[:, ids == i].max(axis=1) for i in data], axis=1)
    scores = values.sum(axis=1)
    scores[x[:, 1] < 0.2] *= 0.8
    counts = (values > 0.24).sum(axis=1)
    pool = []
    for j in scores.argsort()[::-1]:
        if scores[j] < 0.20 or len(pool) == 12:
            break
        if all(np.sum((x[j] - x[k]) ** 2) > 0.25**2 for k in pool):
            pool.append(j)
    return np.column_stack((x[pool], scores[pool], counts[pool]))


def follow(frames):
    """Link candidates with a velocity-aware dynamic program, allowing gaps."""
    total = sum(len(p) for p in frames)
    time = np.empty(total, int)
    pos = np.empty((total, 3))
    vel = np.zeros((total, 3))
    score = np.full(total, -np.inf)
    parent = np.full(total, -1, int)
    start = 0
    for n, p in enumerate(frames):
        if not len(p):
            continue
        here = slice(start, start + len(p))
        time[here] = n
        pos[here] = p[:, :3]
        if start == 0:
            score[here] = p[:, 3]
        else:
            # The transition prior rewards continuous velocity. Long gaps
            # and speeds beyond 17.25 m/s are implausible in this clip.
            a = np.searchsorted(time[:start], n - 20)
            prev = slice(a, start)
            dt = n - time[prev, None]
            speed = (pos[None, here, :] - pos[prev, None, :]) / dt[:, :, None]
            acc = np.linalg.norm(speed - vel[prev, None, :], axis=2)
            mag = np.linalg.norm(speed, axis=2)
            cost = (
                score[prev, None]
                - 0.12 * (dt - 1)
                - np.minimum(acc * 5, 3)
                - np.maximum(0, mag - 0.53) * 6
            )
            cost[mag > 0.69] = -np.inf
            choice = cost.argmax(axis=0)
            cols = np.arange(len(p))
            score[here] = cost[choice, cols] + p[:, 3]
            parent[here] = choice + a
            vel[here] = speed[choice, cols]
        start = here.stop
    k = np.argmax(score - 0.12 * (len(frames) - 1 - time))
    indices = []
    while k >= 0:
        indices.append(k)
        k = parent[k]
    indices.reverse()
    times = time[indices]
    assert times[0] == 0 and times[-1] == len(frames) - 1
    return PchipInterpolator(times, pos[indices])(np.arange(len(frames))), times


def refine(data, path):
    """Robustly triangulate peaks near the chosen track with IRLS."""
    result = path.copy()
    for n, x in enumerate(path):
        rays = []
        centers = []
        w = []
        for i, p in data.items():
            q = court(C[i])
            pix = p[n]
            bearing = back(i, pix[:, :2] * 2.5, 0) - q
            bearing /= np.linalg.norm(bearing, axis=1, keepdims=True)
            error = np.linalg.norm(
                (x - q)[None, :] - bearing * ((x - q) @ bearing.T)[:, None], axis=1
            )
            weights = np.clip((pix[:, 2] - 55) / 100, 0.05, 1)
            j = np.argmax(weights * np.exp(-(error**2) / (2 * 0.082**2)))
            if error[j] > 0.16:
                continue
            rays.append(bearing[j])
            centers.append(q)
            w.append(weights[j])
        if len(rays) < 2:
            continue
        rays = np.array(rays)
        a = np.eye(3)[None, :, :] - rays[:, :, None] * rays[:, None, :]
        b = np.einsum("kij,kj->ki", a, np.array(centers))
        p = x
        for _ in range(4):
            residual = np.linalg.norm(a @ p - b, axis=1)
            w2 = np.array(w) / (1 + (residual / 0.05) ** 2)
            m = np.einsum("kij,k->ij", a, w2)
            p = np.linalg.solve(m + np.eye(3) * 0.05, np.einsum("ki,k->i", b, w2) + 0.05 * x)
        if np.linalg.norm(p - x) < 0.13:
            result[n] = p
    return result


def smooth(coords):
    # Keep dribbles sharp by fitting either side of each floor impact
    # separately. Do the same at the early deflection and each hard catch.
    cuts = [
        0,
        9,
        24,
        51,
        64,
        83,
        96,
        129,
        154,
        174,
        195,
        224,
        243,
        301,
        311,
        336,
        349,
        361,
        481,
        502,
        528,
        546,
        565,
        588,
        603,
        615,
        700,
    ]
    result = coords.copy()
    for a, b in itertools.pairwise(cuts):
        result[a:b] = savgol_filter(coords[a:b], min(7, (b - a - 1) // 2 * 2 + 1), 3, axis=0)
    # Two cross-court passes, deflection and the jump shot.
    for a, b in [(24, 51), (130, 154), (196, 224), (311, 336)]:
        times = np.arange(a, b) - a
        for j in range(3):
            result[a:b, j] = np.polyval(np.polyfit(times, coords[a:b, j], 2), times)
    result[:, 1] = np.maximum(0.12, result[:, 1])
    return result


def save(result):
    assert result.shape == (700, 3) and np.isfinite(result).all()
    step = np.linalg.norm(np.diff(result, axis=0), axis=1)
    assert step.max() < 0.7
    print("Peak motion per frame, metres:", step.max())
    (D / "longball.json").write_text(json.dumps(xyz(result).round(8).tolist()))


def audit(result):
    """Count colour detections intersecting the sphere in four unseen views.

    This is a consistency check only. A blocked ball may have no matching
    detection, and another orange object can occasionally match by chance.
    """
    support = np.zeros(len(result), int)
    for i in (21, 24, 30, 33):
        q = court(C[i])
        detections = extract(i)
        hits = np.zeros(len(result), bool)
        for n, x in enumerate(result):
            peaks = detections[n]
            if not len(peaks):
                continue
            rays = back(i, peaks[:, :2] * 2.5, 0) - q
            rays /= np.linalg.norm(rays, axis=1, keepdims=True)
            nearest = rays * (rays @ (x - q))[:, None]
            hits[n] = np.linalg.norm(x - q - nearest, axis=1).min() <= 0.12
        support += hits
        print(f"Camera {i:03d} matched {hits.sum()} of {len(result)} frames")
    print(
        "Frames by number of matching held-out views (0 to 4):", np.bincount(support, minlength=5)
    )
    print("No matching held-out view:", np.flatnonzero(support == 0))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--videos", type=Path, default=base)
    parser.add_argument("--cache", type=Path, default=cache)
    parser.add_argument(
        "--audit",
        action="store_true",
        help="Check a saved trajectory against four held-out cameras",
    )
    args = parser.parse_args()
    base, cache = args.videos, args.cache
    cache.mkdir(parents=True, exist_ok=True)
    if args.audit:
        audit(court(json.loads((D / "longball.json").read_text())))
        raise SystemExit
    with ThreadPoolExecutor(max_workers=2) as pool:
        data = dict(zip(views, pool.map(extract, views)))
    frames = [hypotheses(data, n) for n in range(700)]
    trajectory, times = follow(frames)
    print("Frames without a reliable peak pair:", np.setdiff1d(np.arange(700), times))
    result = smooth(refine(data, trajectory))
    save(result)
