"""Fit a shared COCO body to multiview measurements. No evaluation images enter this script."""
import json
import os
from pathlib import Path

import numpy as np
from scipy.ndimage import gaussian_filter1d, median_filter
from scipy.optimize import minimize

HERE = Path(__file__).resolve().parent
DATA = Path(os.environ.get("ASTRA_TRACKS", HERE.parents[1] / "depth/longtrack.npz"))
LABELS = ("torso", "shoulders", "hips", "upperArm", "forearm", "thigh", "shin")
# Metric prior from depth/prepare.py. Detectors tend to place the extremities
# inside the silhouette, especially for wrists obscured by a basketball.
PRIOR = np.array([.520, .420, .208, .323, .292, .455, .446])
PAIR = np.array([0, 1, 2, 3, 3, 4, 4, 5, 5, 6, 6])


def norm(a):
    return np.linalg.norm(a, axis=-1, keepdims=True)


def directions(p):
    """Represent COCO 5..16 by torso centre and eleven oriented segments."""
    chest, hip = p[:, :2].mean(1), p[:, 6:8].mean(1)
    return np.stack([chest-hip, p[:, 0]-p[:, 1], p[:, 6]-p[:, 7]] +
                    [p[:, i+2]-p[:, i] for i in (0, 1, 2, 3, 6, 7, 8, 9)], axis=1)


def measure(raw, support):
    high = raw[support >= 8]
    lengths = norm(directions(high))[:, :, 0]
    # Pool left/right. Upper quartile resists missing endpoints without taking
    # the longest pose as truth. The centre-based widths use the median.
    reference = np.array([np.quantile(lengths[:, PAIR == i], .5 if i < 3 else .75)
                          for i in range(len(PRIOR))])
    return .5 * (reference + PRIOR), reference


def targets(raw, support):
    frames = np.flatnonzero(support)
    xyz = raw[frames].reshape(len(frames), -1).T
    p = np.array([np.interp(np.arange(len(raw)), frames, x)
                  for x in xyz]).T.reshape(raw.shape)
    p = gaussian_filter1d(median_filter(p, size=(3, 1, 1)), .95, axis=0)
    # Use the original project's above-sole ankle height. Preserve jumps.
    lowest = p[:, 10:, 1].min(1)
    shift = np.clip(lowest - .108, 0, np.median(lowest) - .108)
    shift *= np.clip((.35 - lowest) / .105, 0, 1)
    p[:, 10:, 1] -= shift[:, None]
    p[:, 8:10, 1] -= .44 * shift[:, None]
    return p


def solve(target, support, lengths, ball):
    # Forward kinematics. Column 0 is the torso centre. Columns 1..11
    # multiply unit directions scaled to the one subject's segment lengths.
    A = np.zeros((12, 12))
    A[:, 0] = 1
    A[:6, 1], A[6:, 1] = .5, -.5
    A[:6, 2], A[6:, 3] = [.5, -.5]*3, [.5, -.5]*3
    for i, j in enumerate((2, 3, 4, 5, 8, 9, 10, 11)):
        A[j, 4+i] = 1
        if i % 4 < 2:
            A[j+2, 4+i] = 1
    L = lengths[PAIR, None]
    x0 = target.copy()
    x0[:, 0] = target[:, [0, 1, 6, 7]].mean(axis=1)
    d = directions(target)
    x0[:, 1:] = L * d / norm(d)
    weight = (.30 + .70 * np.clip(support/10, 0, 1))[:, None, None]

    def objective(x, stiffness):
        x = x.reshape(target.shape)
        size = np.maximum(1e-9, norm(x[:, 1:]))
        unit = x[:, 1:] / size
        p = x[:, :1] + A[:, 1:] @ (unit*L)
        residual = p - target
        # Pseudo-Huber penalty limits the influence of an occluded outlier.
        robust = np.sqrt(1 + (norm(residual)/.080)**2)
        cost = (.080**2 * weight * (robust-1)).sum()
        grad = weight * residual / robust
        # Penalize sudden changes of velocity in metric space.
        acc = np.diff(p, n=2, axis=0)
        cost += .5 * np.sum(acc**2)
        grad[:-2] += acc
        grad[1:-1] -= 2 * acc
        grad[2:] += acc
        ankle = np.minimum(0, p[:, 10:, 1] - .100)
        cost += 6 * np.sum(ankle**2)
        grad[:, 10:, 1] += 12 * ankle
        # Push the whole forearm segment out of the ball. The closest point
        # is a convex combination of elbow and wrist. No forced attachment.
        elbow, wrist = p[:, 2:4], p[:, 4:6]
        v = wrist - elbow
        t = np.clip(np.sum((ball[:, None]-elbow)*v, axis=-1, keepdims=True)
                    / lengths[4]**2, 0, 1)
        away = elbow + t*v - ball[:, None]
        dist = np.maximum(norm(away), 1e-9)
        penetration = np.minimum(0, dist - .174)
        cost += .5 * stiffness * np.sum(penetration**2)
        push = stiffness * penetration * away / dist
        grad[:, 2:4] += (1-t)*push
        grad[:, 4:6] += t*push

        dx = A.T @ grad
        u = dx[:, 1:]
        # Differentiate normalization, softly regularizing the otherwise
        # arbitrary magnitudes of the optimization variables.
        cost += .5 * np.sum((size-L)**2)
        dx[:, 1:] = (u - unit*np.sum(unit*u, axis=-1, keepdims=True))*L/size + (size-L)*unit
        return cost, dx.ravel()

    x = x0.ravel()
    for stiffness in (2., 32.):
        result = minimize(objective, x, args=(stiffness,), method="L-BFGS-B", jac=True,
                          options={"maxiter": 1200, "ftol": 1e-7, "gtol": 2e-4})
        print(result.message, result.nit, result.fun, flush=True)
        if not result.success:
            raise RuntimeError(result.message)
        x = result.x
    q = x.reshape(target.shape)
    return q[:, :1] + A[:, 1:] @ (L*q[:, 1:]/norm(q[:, 1:]))


def main():
    data = np.load(DATA)
    assert data["roster"][0] == 9
    raw, support = data["skeleton"][:, 0, 5:], data["strength"][:, 0]
    replay = json.loads((HERE.parents[1]/"depth/long-replay.json").read_text())
    ball = np.array(replay["ball"])
    lengths, measured = measure(raw, support)
    p = solve(targets(raw, support), support, lengths, ball).round(8)
    assert p.shape == (700, 12, 3) and np.isfinite(p).all()
    observed = norm(directions(p))[:, :, 0]
    assert np.max(np.abs(observed - lengths[PAIR])) < 1e-6
    wrist_dist = norm(p[:, 4:6] - ball[:, None])
    def named(a):
        return dict(zip(LABELS, np.round(a, 6).tolist()))
    report = {
        "subject": "White #9", "units": "court metres, +Y up",
        "joints": "COCO 5 to 16, left then right for shoulders, elbows, wrists, hips, knees, ankles",
        "source": "depth/track.py multiview triangulations, slot zero. Ball from depth/long-replay.json.",
        "sampleCount": len(p), "directFrames": int(np.count_nonzero(support)),
        "shapeFramesWithAtLeast8Cameras": int(np.sum(support >= 8)),
        "shapeMethod": "Equal blend of prior and bilateral multiview statistics. Median torso and widths, upper quartile limbs.",
        "poseMethod": "Fixed lengths, robust IK, temporal acceleration penalty, soft ankle height and forearm clearance. Missing observations interpolated.",
        "limits": "Estimates of joint centres. No finger, joint angle, skin, appearance or hand contact validation.",
        "prior": named(PRIOR), "observed": named(measured), "fitted": named(lengths),
        "min": named([observed[:, PAIR == i].min() for i in range(len(lengths))]),
        "max": named([observed[:, PAIR == i].max() for i in range(len(lengths))]),
        "minWristToBallCentre": float(wrist_dist.min()),
        "wristsInsideBall": int((wrist_dist < .1197).sum()),
        "minAnkleHeight": float(p[:, 10:, 1].min())
    }
    print(report)
    (HERE/"cache").mkdir(exist_ok=True)
    (HERE/"cache/fit.json").write_text(json.dumps(p.tolist(), separators=(",", ":"), allow_nan=False))
    (HERE/"skeleton.json").write_text(json.dumps(report, indent=2) + "\n")


if __name__ == "__main__":
    main()
