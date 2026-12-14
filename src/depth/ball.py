"""Recover a 250-frame ball track in the original camera coordinate system.

Run from project root with Python, NumPy, SciPy, OpenCV and replay.still
images from cameras 0,4,7,11,16,19,24,27,30,33 at 1920 x 1080.
Initial image anchors in camera pairs 7/19 and 0/33 bound a multiview
search. The coarse ball colour likelihood is refined in a smaller 3D
neighbourhood, then separate curves for each flight preserve contacts.
"""

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2 as cv
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.signal import savgol_filter

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import itertools

from depth.geometry import D, court, pin, tri, xyz
from film import arc
from replay import still

early = np.array(
    [
        [0, 80, 43, 196, 64],
        [8, 94, 60, 207, 93],
        [16, 105, 50, 222, 77],
        [24, 118, 56, 231, 76],
        [32, 128, 53, 230, 85],
        [40, 134, 58, 223, 103],
        [48, 144, 52, 225, 91],
        [56, 150, 66, 227, 112],
        [64, 148, 58, 231, 101],
        [72, 146, 68, 234, 102],
        [80, 141, 68, 229, 119],
        [88, 167, 84, 234, 131],
        [96, 193, 78, 259, 128],
        [104, 210, 81, 263, 135],
    ],
    float,
)
early[:, 1:3] = early[:, 1:3] * 3.2 + [530, 0]
early[:, 3:5] = early[:, 3:5] * 3.2 + [960, 0]
mid = np.array(
    [
        [110, 132, 68, 261, 77],
        [112, 137, 66, 265, 78],
        [116, 146, 53, 273, 65],
        [120, 155, 48, 279, 61],
        [124, 164, 50, 281, 64],
        [128, 168, 60, 276, 80],
        [132, 170, 79, 264, 102],
        [136, 174, 89, 263, 110],
        [140, 169, 81, 253, 97],
        [144, 139, 61, 221, 65],
        [148, 100, 49, 182, 40],
        [152, 61, 41, 145, 25],
    ],
    float,
)
mid[:, 1:3] = mid[:, 1:3] * 3.2 + [820, 130]
mid[:, 3:5] = mid[:, 3:5] * 3.2 + [960, 300]
end = np.array(
    [
        [218, 149, 63, 3, 101],
        [220, 161, 54, 22, 93],
        [224, 181, 42, 62, 88],
        [228, 201, 41, 103, 95],
        [232, 222, 49, 144, 114],
        [236, 237, 64, 184, 145],
        [240, 248, 86, 218, 187],
        [244, 255, 111, 247, 235],
        [246, 258, 125, 260, 262],
    ],
    float,
)
end[:, 1:3] = end[:, 1:3] * 96 / 29 + [960, 120]
end[:, 3:5] = end[:, 3:5] * 96 / 29 + [960, 120]
anchors = np.vstack((early, mid, end))
camxyz = np.array([tri({7: v[1:3] / 2, 19: v[3:5] / 2}) for v in anchors])
metres = court(camxyz)

# Shot positions are seeded from film.py's marked arc and pixel estimates.
a = np.array(
    [
        [110, 86],
        [109, 91],
        [108, 96],
        [107, 102],
        [105, 107],
        [104, 112],
        [105, 116],
        [107, 116],
        [109, 113],
        [110, 107],
        [109, 99],
        [106, 90],
        [101, 82],
        [95, 77],
        [90, 75],
        [87, 73],
        [85, 72],
        [84, 69],
        [85, 65],
        [86, 60],
        [88, 55],
        [90, 49],
        [93, 43],
        [98, 35],
    ]
) * 2 + [600, 100]
a = np.vstack(
    [
        a,
        np.array(
            [
                [22, 48],
                [27, 43],
                [33, 36],
                [39, 31],
                [44, 26],
                [50, 21],
                [55, 17],
                [61, 14],
                [66, 11],
                [72, 8],
                [77, 6],
                [82, 5],
                [88, 3],
                [94, 2],
                [100, 2],
                [106, 2],
                [113, 2],
                [119, 3],
                [125, 5],
                [132, 7],
                [139, 10],
                [146, 13],
                [153, 17],
                [160, 20],
                [167, 24],
                [174, 29],
            ]
        )
        / 0.32
        + [740, 0],
    ]
)
b = np.array(
    [
        [86, 109],
        [82, 112],
        [79, 117],
        [76, 123],
        [73, 129],
        [70, 133],
        [66, 136],
        [62, 135],
        [59, 131],
        [56, 122],
        [57, 112],
        [60, 101],
        [65, 91],
        [70, 85],
        [74, 79],
        [76, 77],
        [77, 74],
        [78, 70],
        [77, 66],
        [75, 60],
        [72, 53],
        [68, 44],
        [62, 35],
    ]
) * 2 + [1380, 270]
b = np.vstack(
    [
        b,
        arc,
        np.array([[102, 24], [93, 25], [83, 28], [73, 32], [63, 37], [53, 41]]) / 0.32 + [600, 0],
    ]
)


def parabola(times, coords, at):
    return np.column_stack([np.polyval(np.polyfit(times, col, 2), at) for col in coords.T])


shot = court([tri({0: u / 2, 33: v / 2}) for u, v in zip(a, b)])
cv.setNumThreads(1)
early_est = PchipInterpolator(anchors[:, 0], metres)(np.arange(250))
early_est[155:205] = shot
early_est[205:214] = parabola(np.arange(178, 205), shot[23:], np.arange(205, 214))
early_est[214:218] = court(
    [
        tri({0: np.array(u) / 2, 33: np.array(v) / 2})
        for u, v in zip(
            [(1486, 323), (1499, 305), (1509, 286), (1521, 270)],
            [(479, 348), (476, 342), (474, 330), (475, 321)],
        )
    ]
)
# At the crossover the ball is partly hidden by the screen. Restrict
# the search to a tighter neighbourhood of these court-space anchors.
early_est[69:89] = PchipInterpolator(
    [67, 71, 74, 78, 80, 82, 85, 88],
    [
        [-6.13, 0.97, 13.68],
        [-5.95, 0.815, 13.34],
        [-5.84, 0.14, 13.25],
        [-5.70, 0.545, 13.36],
        [-5.52, 0.62, 13.25],
        [-5.51, 0.49, 13.06],
        [-5.75, 0.15, 12.35],
        [-6.03, 0.36, 11.94],
    ],
)(np.arange(69, 89))
coarse = np.mgrid[-11:12, -8:9, -12:13].reshape(3, -1).T * 0.105
fine = np.mgrid[-6:7, -6:7, -6:7].reshape(3, -1).T * 0.02
tiny = np.mgrid[-4:5, -4:5, -4:5].reshape(3, -1).T * 0.005


def detect(n):
    init = early_est[n].copy()
    if n < 116 and not 69 <= n < 89:
        init[1] = 0.8
    views = []
    for i in [0, 4, 7, 11, 16, 19, 24, 27, 30, 33]:
        p = pin(i, np.vstack([init, init + np.eye(3) * 0.01]))
        u, v = np.rint(p[0]).astype(int)
        if not (-90 < u < 2010 and -90 < v < 1170):
            continue
        J = (p[1:] - p[0]) / 0.01
        scale = np.linalg.norm(J) / np.sqrt(2)
        radius = min(300, int(scale * 1.7))
        l, t = max(0, u - radius), max(0, v - radius)
        if u + radius - l < 10 or v + radius - t < 10:
            continue
        img = still(i, n)[t : v + radius, l : u + radius].astype(np.float32)
        B, G, r = cv.split(img)
        colors = (
            np.clip((r - G - 10) / 32, 0, 1)
            * np.clip((r - B - 19) / 40, 0, 1)
            * np.clip((179 - r) / 35, 0, 1)
        )
        blur = cv.GaussianBlur(colors, (0, 0), 0.058 * scale)
        views.append((i, J, p[0], np.array([l, t]), blur))
    peak = init
    for step, grid in enumerate([coarse, fine, tiny]):
        pts = grid + peak
        score = np.zeros(len(pts))
        for i, J, p0, lt, s in views:
            # Coarse search uses a local affine approximation.
            uv = ((pts - init) @ J + p0 if step == 0 else pin(i, pts)) - lt
            values = cv.remap(s, uv[:, None, :].astype(np.float32), None, cv.INTER_LINEAR).ravel()
            score += values
        score -= (1.5 if 69 <= n < 89 or 154 <= n < 218 else 0.22) * np.sum(
            (pts - init) ** 2, axis=1
        )
        score[pts[:, 1] < 0.051] = -99.0
        peak = pts[score.argmax()]
    return np.r_[n, peak, score.max(), len(views)]


def refine(times):
    with ThreadPoolExecutor(max_workers=5) as pool:
        return np.array(list(pool.map(detect, times)))


def smooth(observations):
    coords = observations[:, 1:4]
    result = coords.copy()
    # Filter the motion in each dribble separately to retain the sharp
    # reversal at the floor. Avoid rounding off the catch or rim hit.
    cuts = [0, 8, 38, 57, 75, 85, 111, 143, 153, 178]
    for a, b in itertools.pairwise(cuts):
        result[a:b] = savgol_filter(coords[a:b], min(7, (b - a - 1) // 2 * 2 + 1), 3, axis=0)
    # Between contacts fit a quadratic in each axis to account for the
    # slightly tilted floor and departures from a perfect pinhole model.
    for a, b in [(143, 153), (178, 214), (215, 250)]:
        times = np.arange(a, b)
        result[a:b] = parabola(times, coords[a:b], times)
    # The ball radius is approximately 12 cm.
    result[:, 1] = np.maximum(0.12, result[:, 1])
    return result


if __name__ == "__main__":
    observations = refine(range(250))
    result = smooth(observations)
    track = xyz(result)
    assert track.shape == (250, 3) and np.isfinite(track).all()
    assert np.linalg.norm(np.diff(result, axis=0), axis=1).max() < 0.4
    (D / "ball.json").write_text(json.dumps(track.round(7).tolist()))
    print("Release, shot apex, rim and last frame (metres):")
    print(result[[178, 196, 214, 249]])
