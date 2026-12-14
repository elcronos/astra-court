"""Register the Long360 COLMAP rig to a metric, right-handed, Y-up court.

Run python depth/longcourt.py /path/to/clip after extracting the videos.
Z=0 at the baseline nearest camera 3. The basket centres are at Z=1.575
and Z=26.425. Transform a row of XYZ points with points @ M.T + T.
"""
import argparse
import json
from pathlib import Path

import cv2 as cv
import numpy as np
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation


HERE = Path(__file__).resolve().parent
poses = json.loads((HERE / "longposes.json").read_text())
K, D, R, t, P = (np.array([cam[k] for cam in poses]) for k in ("K", "dist", "R", "t", "P"))

# Approximate free-throw line endpoints at 768 x 432, used to initialise
# registration. Refine on the actual paint edges in the original 4K frames.
MARKS = {
    3: [(346, 284), (485, 279), (304, 174), (408, 171)],
    6: [(233, 266), (359, 282), (399, 165), (499, 175)],
    9: [(206, 242), (274, 270), (471, 179), (543, 197)],
    18: [(313, 172), (237, 187), (558, 250), (477, 274)],
    27: [(538, 185), (461, 171), (285, 273), (206, 247)],
}


def corner(j):
    rows = []
    for i, pts in MARKS.items():
        pixel = np.array(pts[j], float)[None] * 5 + 2
        x, y = cv.undistortPoints(pixel, K[i], D[i], P=K[i])[0, 0]
        rows.extend([x * P[i, 2] - P[i, 0], y * P[i, 2] - P[i, 1]])
    h = np.linalg.svd(rows)[2][-1]
    return h[:3] / h[3]


def initialise():
    a = np.array([corner(j) for j in range(4)])
    b = np.array([[x, 0, z] for z in (5.8, 22.2) for x in (2.45, -2.45)])
    u, s, vt = np.linalg.svd((a - a.mean(0)).T @ (b - b.mean(0)))
    rot = vt.T @ u.T
    if np.linalg.det(rot) < 0:  # the floor plane alone has two possible normals
        rot[1] *= -1
    scale = s.sum() / np.sum((a - a.mean(0)) ** 2)
    offset = b.mean(0) - scale * rot @ a.mean(0)
    return np.r_[Rotation.from_matrix(rot).as_rotvec(), np.log(scale), offset]


def transform(params):
    return Rotation.from_rotvec(params[:3]).as_matrix() * np.exp(params[3]), params[4:]


def project(i, points, params):
    M, T = transform(params)
    world = (points - T) @ np.linalg.inv(M.T)
    return cv.projectPoints(world, R[i], t[i], K[i], D[i])[0].reshape(-1, 2)


def court_edges():
    """Samples and normals pointing from maple/white to red, in metres."""
    edges = []

    def edge(a, b, normal):
        u = np.linspace(.02, .98, int(np.linalg.norm(np.subtract(a, b)) / .12))[:, None]
        edges.append(np.hstack(((1 - u) * a + u * b, np.tile(normal, (len(u), 1)))))

    # Include the 5 cm white stripe outside the court and inside each lane.
    for s in (1, -1):
        edge([7.55*s, 0, 0], [7.55*s, 0, 28], [s, 0, 0])
    for side in (1, -1):
        base = 14 - 14*side
        z = base + 5.75*side
        edge([-7.5, 0, base-side*.05], [7.5, 0, base-side*.05], [0, 0, -side])
        for s in (1, -1):
            edge([2.4*s, 0, base], [2.4*s, 0, z], [-s, 0, 0])
        edge([-2.4, 0, z], [2.4, 0, z], [0, 0, -side])
    return np.hsplit(np.vstack(edges), 2)


def observe(i, frame, params):
    points, normal = court_edges()
    uv = project(i, points, params)
    inward = project(i, points + normal*.1, params) - uv
    tangent = project(i, points + np.cross(normal, [0, 1, 0])*.1, params) - uv
    axis = tangent[:, ::-1] * [1, -1]
    axis /= np.linalg.norm(axis, axis=1)[:, None]
    axis *= np.sign(np.sum(axis * inward, axis=1))[:, None]
    # Search perpendicular to the line at half-pixel intervals.
    x = np.arange(-21., 21.01, .5)
    strip = uv[:, None] + axis[:, None]*x[None, :, None]
    col = cv.remap(frame, strip.astype("float32"), None, cv.INTER_LINEAR).astype("float32")
    red = col[:, :, 2] - col[:, :, 1]
    diff = col[:, :-6, 1] - col[:, 6:, 1] + red[:, 6:] - red[:, :-6]
    diff[(red[:, 6:] < 45) | (red[:, :-6] > 55)] = -1
    valid = np.max(diff, axis=1) > 100
    pixels = uv + axis*x[np.argmax(diff, axis=1) + 3, None]
    return points[valid], axis[valid], pixels[valid]


def first_frame(folder, i):
    path = folder / f"view_{i:03d}.mp4"
    capture = cv.VideoCapture(str(path))
    ok, image = capture.read()
    capture.release()
    if not ok or image.shape[:2] != (2160, 3840):
        raise ValueError(f"Expected a 3840 x 2160 video at {path}")
    return image


def register(folder):
    initial = initialise()
    obs = {i: observe(i, first_frame(folder, i), initial) for i in MARKS}

    def residuals(params):
        # Only normal distance is observable on a line. Robust loss rejects
        # players, signage and other red objects occluding the paint.
        return np.concatenate([
            np.sum(axis * (project(i, points, params) - pixels), axis=1)
            for i, (points, axis, pixels) in obs.items()
        ])

    fit = least_squares(residuals, initial, loss="cauchy", f_scale=1.25)
    median = np.median(np.abs(fit.fun))
    print(f"{len(fit.fun)} edge samples, median absolute normal error {median:.2f} px at 4K")
    if not fit.success or len(fit.fun) < 2000 or median > 2:
        raise ValueError("Court registration failed quality checks")
    M, T = transform(fit.x)
    data = {"M": M.tolist(), "T": T.tolist()}
    (HERE / "longcourt.json").write_text(json.dumps(data, indent=2) + "\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path, nargs="?", default=Path("/tmp/long-inspect"))
    register(parser.parse_args().folder)
