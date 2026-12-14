"""Recover the three referees from Long360 multiview pose candidates."""
from pathlib import Path
import json
import pickle

import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.optimize import linear_sum_assignment

ROOT = Path('/tmp/astra-3d')
# Metric torso projections at the opening frame, in persistent referee order.
START = np.array([[6.7, 19.9], [-7.3, 8.5], [4.4, .3]])


def recover(poses, players):
    last = START.copy()
    found = np.zeros(3, int)
    tracks = np.full((len(players), 3, 2), np.nan)
    joints = np.full((len(players), 3, 17, 3), np.nan)
    support = np.full((len(players), 3, 17), np.nan)
    stats = [[] for _ in START]
    for frame, candidates in sorted(poses.items()):
        choices = [(m[[0, 2]], k, p, w) for m, c, k, p, w in candidates
                   if k >= 6 and c < 80 and 1.0 < m[1] < 1.45
                   and np.linalg.norm(players[frame]-m, axis=1).min() > .15]
        if not choices:
            continue
        centres = np.array([candidate[0] for candidate in choices])
        distances = np.linalg.norm(last[:, None] - centres, axis=-1)
        # Allow for missed frames without jumping to a stationary bystander.
        bounds = np.minimum(.25 + .25 * (frame-found), 2.0)
        costs = np.where(distances < bounds[:, None], distances, 100)
        rows, cols = linear_sum_assignment(costs)
        for i, j in zip(rows, cols):
            if costs[i, j] >= 100:
                continue
            centre, cameras, pose, weights = choices[j]
            tracks[frame, i] = last[i] = centre
            joints[frame, i] = pose
            support[frame, i] = weights
            found[i] = frame
            stats[i].append((cameras, pose[:5, 1].max(), pose[15:, 1].min(),
                             weights[15:].min()))
    for i, measurements in enumerate(stats):
        t = np.flatnonzero(np.isfinite(tracks[:, i, 0]))
        gap = np.diff(t).max()
        print(i, len(t), 'samples, longest step', gap, 'median views/eye/ankle/support',
              np.round(np.nanmedian(measurements, axis=0), 3))
        if gap > 25 or t[0] != 0 or t[-1] < len(players)-3:
            raise ValueError(f'Incomplete referee track {i}: {t[0]} to {t[-1]}')
        for values in (tracks, joints, support):
            for coord in values[:, i].reshape(len(tracks), -1).T:
                coord[:] = np.interp(np.arange(len(coord)), t, coord[t])
    return gaussian_filter1d(tracks, 1.4, axis=0, mode='nearest'), joints, support


if __name__ == '__main__':
    with (ROOT / 'long.pkl').open('rb') as source:
        poses = pickle.load(source)
    players = np.load(ROOT / 'longtrack.npz')['xyz']
    officials, joints, support = recover(poses, players)
    cache = Path('/tmp/officials')
    cache.mkdir(exist_ok=True)
    np.savez(cache / 'officials.npz', poses=joints, weights=support)
    Path(__file__).with_suffix('.json').write_text(
        json.dumps(officials.round(3).tolist(), separators=(',', ':'), allow_nan=False))
