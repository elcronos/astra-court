# Fitted team tracks

The Fitted layer uses one set of segment lengths for each jersey across 28 seconds of play. It reuses the [White #9 solver](../pose-study/fit.py) independently for each of the ten tracks. No Camera 01 measurements or source photos enter this fit. The existing head landmarks, hand model and garment supply details outside the twelve fitted body joints.

## Reproduce

From the repository root with Python 3.12 and the saved assets, run the following.

```sh
python3.12 -m venv .venv-pose
. .venv-pose/bin/activate
python -m pip install -r requirements-pose.txt
python -B src/Astra-Lab/fitted/fit_team.py --check
```

The check solves all ten tracks and compares all three generated files byte for byte. For a deliberate rebuild, omit `--check`, inspect the result and follow the [asset refresh instructions](../../../docs/reproduction.md). The browser can use the committed outputs without Python. Different numerical libraries can affect optimisation and millimetre rounding. The reference run used the pinned dependencies on Apple silicon.

## Method

1. Read the calibrated [3D track](../../depth/longtrack.npz) and [ball trajectory](../../depth/long-replay.json). Verify that the slot order matches the recorded roster and that the ball rounds to the same millimetres as the browser track.
2. Estimate lengths using frames supported by at least eight cameras. Pool the two sides, take medians for torso and widths, and use the upper quartile for limbs. Give equal weight to these measurements and the original anatomical prior. The script stops for missing shape evidence or invalid inputs.
3. Interpolate unsupported instants, smooth the resulting targets and optimise the sequence jointly for each player. The fit fixes segment lengths and penalises large joint residuals, abrupt changes of velocity, low ankles and a forearm passing through the ball. Ball and ankle constraints are soft.
4. Compare White #9 with the [saved fit](../pose-study/cache/fit.json) before and after rounding. Reject out-of-range positions, a segment differing from its fitted length by 2 mm or more, a forearm under 100 mm or a wrist inside the 119.7 mm ball radius.

## Data layout

[poses.bin](../../../lab/fitted/poses.bin) occupies 504,000 bytes. It contains little-endian signed 16-bit court coordinates in millimetres, Y up, stored in row-major order with shape `[700, 10, 12, 3]`. The joint order is COCO 5–16, left then right for shoulders, elbows, wrists, hips, knees and ankles. A joint at frame `n`, player slot `k` and COCO index `j` begins at byte `6 * ((n * 10 + k) * 12 + j - 5)`.

[observed.bin](../../../lab/fitted/observed.bin) stores the original number of supporting views as one unsigned byte per frame and slot. A zero marks a gap. It is separate from the interpolated support used for the moving camera. The UI reports direct support or interpolation when paused. This count does not measure gaze confidence.

[metrics.json](../../../lab/fitted/metrics.json) records the roster, fitted lengths, source coverage, quantisation errors and distances to the browser ball. These are landmark checks before skinning. The optimizer does not estimate finger motion or determine ball possession.

## Reference measurements

Every slot has 351 directly supported frames and 349 single-frame gaps. The directly supported samples are even-numbered frames from 0 through 698 and frame 699. The shape sample count below is the subset with eight or more cameras. Lengths are in millimetres.

| Slot | Jersey | Shape samples | Torso | Shoulders | Hips | Upper arm | Forearm | Thigh | Shin |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | White #9 | 325 | 512.5 | 369.1 | 208.1 | 305.8 | 272.4 | 438.6 | 440.5 |
| 1 | White #2 | 351 | 518.2 | 368.2 | 207.1 | 314.6 | 279.4 | 443.1 | 434.2 |
| 2 | White #14 | 347 | 539.5 | 381.7 | 217.3 | 326.9 | 286.3 | 467.1 | 467.0 |
| 3 | White #6 | 337 | 515.5 | 373.4 | 215.6 | 311.3 | 269.7 | 445.9 | 442.8 |
| 4 | White #23 | 350 | 539.3 | 379.5 | 218.3 | 318.1 | 279.3 | 456.1 | 453.7 |
| 5 | Navy #19 | 342 | 563.9 | 389.4 | 223.0 | 342.5 | 299.5 | 487.0 | 486.2 |
| 6 | Navy #25 | 346 | 536.1 | 378.1 | 218.9 | 320.6 | 281.1 | 453.4 | 455.9 |
| 7 | Navy #20 | 335 | 534.6 | 373.7 | 214.3 | 316.9 | 278.3 | 458.5 | 460.4 |
| 8 | Navy #3 | 329 | 516.2 | 361.0 | 207.7 | 312.3 | 278.7 | 440.7 | 437.8 |
| 9 | Navy #51 | 347 | 507.9 | 364.0 | 205.5 | 303.4 | 265.7 | 426.8 | 420.5 |

Across all 7,000 poses the largest rounding displacement of any joint was 0.853 mm and the largest segment length error was 1.400 mm. The shortest forearm was 264.46 mm. The closest wrist was Navy #25’s left wrist at frame 343, 169.51 mm from the packed ball centre. These numbers quantify the precision and consistency of the estimates. Accuracy against actual player motion still requires independent observations.

## Evaluate the runtime rig

After `npm run build` at the repository root, use the active Python environment from the reproduction steps above. These commands evaluate the rig’s actual world-space bone pivots after applying its grip constraints. They write the pivots to a temporary file and print the comparison as JSON.

```sh
export ASTRA_PIVOTS="$(mktemp)"
node src/Astra-Lab/check-grip.cjs --fitted
python -B src/Astra-Lab/fitted/evaluate.py
```

Use `--pivots FILE` to select a different pivot export. To evaluate silhouettes, append `--renders DIR` with thirteen Camera 01 renders from the same rig and crop settings as [the study](../pose-study/README.md). Each file must be a sensor-aligned RGBA PNG named `model-N.png` for frame N. Nine frames have masks. The other four test joint placement during ball handling. Use the original cached images only to check the scoring procedure.

The evaluation uses [the original frame filter](../pose-study/sequence.py), native camera pixels and joint confidence of at least 0.5. Mean pixel errors pool all retained landmarks. Silhouette IoU gives equal weight to each of the nine mask frames using an alpha threshold of 128. These held-out detector comparisons cover White #9 only.
