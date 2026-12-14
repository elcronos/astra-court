# White #9 pose study

[Open the comparison](https://elcronos.github.io/astra-court/pose-study/) · [Phone PDF](../../../pose-study/white-9.pdf) · [Skeleton](skeleton.json) · [Still measurements](metrics.json) · [Sequence measurements](sequence.json)

Can one set of limb lengths give White #9 more consistent movement across 28 seconds of basketball? This offline experiment compares the original rig with a fixed-length fit at 25 frames per second.

## Results and limits

| Measure | Original rig | Fitted skeleton |
| --- | ---: | ---: |
| Frames with a forearm shorter than 10 cm, out of 700 | 13 | 0 |
| Mean projected joint error, 2,364 observations across 228 frames | 9.56 px | 8.39 px |
| Mean projected joint error, nine selected stills | 8.18 px | 7.19 px |
| Mean silhouette overlap with estimated masks, same nine stills | 65.46% | 67.77% |
| Mean projected joint error, four additional grip cases | 10.21 px | 8.79 px |

The fit uses 351 frames of direct tracking and interpolates missing observations. Proportions blend an anatomical prior with measurements from 325 frames supported by at least eight cameras. The solver uses median torso and width measurements and upper-quartile limb lengths. It smooths motion and encourages clearance from the floor and ball.

Camera 01 was withheld from fitting. Errors measure agreement with Apple Vision revision 1 on tracked crops, in native pixels, pooled over joints with confidence of at least 0.5. The sequence test requires a single detection and at least three confident shoulder or hip landmarks centred within 0.20 of (0.50, 0.42) in normalized crop coordinates. The detector can confuse players and occluded limbs. The 228 retained frames overlap the still study and exclude the last four seconds. This leaves the close-up at 26.68 seconds unvalidated.

The sequence score uses the proposed body pivots. The 13 stills use a rendered generic athlete. In five stills a shifted finger target keeps the grip solver from moving the wrists. Finger contact, identity and facial detail remain unverified.

## Repeat the analysis

Use Node.js 22 or later and Python 3.12. Start at the repository root in a POSIX shell. This path uses saved observations, masks and rendered stills. It runs without the original videos, Apple Vision or a browser.

```sh
npm ci
npm run build
python3.12 -m venv .venv-pose
. .venv-pose/bin/activate
python -m pip install -r requirements-pose.txt
cd src/Astra-Lab/pose-study
node rig.cjs > cache/rig.json
python -B fit.py
python -B sequence.py --cached
python -B measure.py
node report.cjs
```

Open the generated `White-9.html` offline. The [published copy](../../../pose-study/index.html) remains separate. To rebuild only the HTML from the committed measurements, run `node report.cjs` in this directory. The optional phone PDF uses `uv run --with reportlab==5.1.3 python mobile.py` and writes to `src/output/pdf/`.

- `rig.cjs` evaluates the staged rig's bone positions in court metres. `fit.py` reads [multiview tracks](../../depth/longtrack.npz) and [ball positions](../../depth/long-replay.json). Set `ASTRA_TRACKS` to override the track file.
- `sequence.py --cached` uses [the 700 cached detections](cache/sequence.jsonl). It rewrites `sequence.json` with frame coverage, joint groups and time windows.
- `measure.py` checks the fitted stills against the current fit to within one micrometre before scoring. If you changed the fit, regenerate the stills first. Floating-point results and rasterization can vary by machine.

## Optional fresh renders and detections

To replace the 13 model stills, run `npm start` at the repository root after building. In this directory, run `ASTRA_BROWSER_CHANNEL=chrome node render.cjs` with Google Chrome installed. For Playwright Chromium, install it with `npx playwright install chromium` at the root and run `node render.cjs` here. Re-run `measure.py` and `report.cjs` after rendering. The original stills were made in Chrome.

For a new detection pass, use macOS, FFmpeg and the original [Camera 01 video](../validation/README.md) at `../validation/cache/view_001.mp4`. In the activated Python environment run the following from this directory. These commands replace cached observations.

```sh
python -m pip install --only-binary=:all: pyobjc-framework-Vision==13.1
python -B detect.py
python -B sequence.py --scan
python -B measure.py
node report.cjs
```

Source material comes from [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball) by Jiahao Wu et al. via BestWJH, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adaptations include crops, pose estimates, projections and comparisons.
