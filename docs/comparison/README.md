# Fitted replay results

[Experiment plan](../fitted-replay-plan.md) · [Raw camera scores](../qa/camera-01.json) · [Team fit](../../src/Astra-Lab/fitted/README.md) · [White #9 turntable](../qa/athlete/sheet.png)

The Fitted layer uses one set of limb lengths for each of ten players throughout the play. The comparison below uses the working WebGL player with the controls hidden. Each pair shares the timestamp, lens, zoom and camera offset. These stills illustrate the difference. The viewer still lets you move anywhere.

## White #9 at 20.48 s

Look at the length of the sleeved forearm when the hand meets the ball. Rigged could push a wrist away from the ball without moving the elbow. Fitted solves for the whole sequence and turns the palm and fingers around the solved wrist.

| Original rig | Fitted |
| --- | --- |
| ![Rigged White 9 at 20.48 s](wrist-rigged.png) | ![White 9 with the sequence fit at 20.48 s](wrist-fitted.png) |

## White #9 at 6.80 s

The front and back use the same existing 1024-pixel prints. The inspected garment now has denser panels, an inner lining, raised bindings, seams and a hem. Look at the lower back print just above the shorts. The lighting, numbers and face are authored approximations.

| Original rig | Fitted |
| --- | --- |
| ![Original rear print](back-rigged.png) | ![Detailed back panel and hem](back-fitted.png) |
| ![Original front](front-rigged.png) | ![Detailed front and grip](front-fitted.png) |

## Camera detail at 26.68 s and 14.68 s

These are Capture surfaces. Neither side uses a synthetic jersey. The branch preserves native crop resolution at the two photographed moments. The difference is modest. Zoom in on the lettering of Navy #20. Soft faces, merged silhouettes and obscured limbs remain visible.

| Ordinary, 120 × 288 per tile | Native, 160 × 384 per tile |
| --- | --- |
| ![Navy 20, standard detail](twenty-standard.png) | ![Navy 20, native detail](twenty-native.png) |
| ![Rebound at 26.68 s, standard detail](basket-standard.png) | ![Rebound, native detail](basket-native.png) |
| ![Drive at 14.68 s, standard detail](fourteen-standard.png) | ![Drive, native detail](fourteen-native.png) |

The native maps use about 28.1 MiB each decoded, up from 15.8 MiB. The viewer shares one active map between players, keeps the previous one visible during a comparison switch and releases it when the replacement arrives. The two native packets are 828 and 842 kB. They retain more of the input JPEG colours. This [encoding comparison](../../src/Astra-Court/detail/README.md#native-camera-samples-in-replay-lab) cannot quantify novel-view accuracy.

## What changed in the measurements

| Check | Original rig | Fitted |
| --- | ---: | ---: |
| Player frames with a forearm shorter than 10 cm, out of 7,000 | 21 | 0 |
| Same check for White #9 alone, out of 700 | 13 | 0 |
| Mean projected joint error for White #9, 228 accepted frames | 9.56 px | 8.39 px |
| Median projected joint error on the same observations | 7.14 px | 6.40 px |
| White #9 mean silhouette overlap on nine stills | 65.46% | 67.75% |
| White #9 mean joint error in four additional grip cases | 10.21 px | 8.79 px |

The runtime check reads the actual world-space bone transforms after hand fitting. The maximum limb-length deviation from the fitted target was 1.40 mm, consistent with millimetre coordinate rounding. The hand check samples skinned vertices. It cannot rule out contact between triangles or establish how individual fingers moved.

Camera 01 was withheld from pose fitting. Mean projected error dropped on 211 of 228 accepted frames, covering 2,364 joint observations. Of the other 472 frames, 395 had multiple detections and 77 had uncertain torsos. The detector accepted frame 367 and rejected 667. All nine tested silhouettes improved over Rigged. The original Capture benchmark scored **75.36%** on these masks, so Capture remains the default.

These measurements compare the reconstruction against another detector and estimated masks. They are specific to White #9 and one held-out camera. The tested times are correlated and have been inspected during development. Independent accuracy, gaze, true body dimensions, facial likeness and physical iPhone performance remain unverified.

## Reproduce

Start with the [branch setup](../../README.md#run-locally). The browser smoke suite starts its own server. The Camera 01 render needs `npm start` running on the default port in a second terminal. Use the Python environment in the [team fit instructions](../../src/Astra-Lab/fitted/README.md#reproduce).

```sh
npm run test:detail
npm run test:fitted
node src/Astra-Lab/check-grip.cjs
python -B src/Astra-Lab/fitted/fit_team.py --check
npx playwright install chromium webkit
npm run test:browser
ASTRA_WEBKIT=1 npm run test:browser
node src/Astra-Lab/test-motion.cjs
npm run compare
export ASTRA_PIVOTS="$(mktemp)"
node src/Astra-Lab/check-grip.cjs --fitted
node src/Astra-Lab/pose-study/render.cjs --fitted
python -B src/Astra-Lab/fitted/evaluate.py --renders src/Astra-Lab/fitted/renders
```

The committed screenshots and silhouette report used `ASTRA_BROWSER_CHANNEL=chrome` for both render commands. Browser versions can change the exact rasterization. The [camera presets](../../src/Astra-Lab/comparisons.json) drive both Highlights and the image comparisons. To export the standalone GLB with Chrome installed, run `node src/Astra-Lab/pack.cjs --fitted` while serving. Its result is staged under `src/Astra-Court/site/lab/fitted/`. The [exported model](../../lab/fitted/white-9.glb) contains a single posed 53-joint rig. The browser uses a separate 28-second track and deforms cloth at runtime.

All images derive from [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), Jiahao Wu et al. via BestWJH, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [changes and credits](../../lab/fitted/LICENSES.md).
