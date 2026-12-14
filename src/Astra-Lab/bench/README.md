# Camera 01 follow-up

The [comparison](https://elcronos.github.io/astra-court/lab/bench/) reuses the original [camera validation protocol](../validation/README.md) and its nine White #9 frames. The camera was absent from the twelve reconstruction recordings. Its calibration was part of the source dataset. The original baseline evaluation was available before this follow-up. No reference pixels, segmentation masks, colour adjustments or registration offsets enter the render step. Measurements apply to this one subject and one camera, not extreme overhead or eye-level views.

## Rebuild after a lab change

Finish the lab bundle and asset builds, then start `node Astra-Lab/serve.cjs` from `src/` after the root build if the server on port 54797 is not already running. From a second shell use the following commands.

```sh
cd Astra-Lab/bench
node render.cjs && node measure.cjs && node verify.cjs
```

The renderer and browser check optionally accept the replay URL, for example `http://127.0.0.1:54797/lab/`. Keep the trailing slash. The scripts use the same ASTRA_MODULES and SHARP dependencies as the original camera test, the original calibration at `../validation/cache/lens.json`, the original visible player masks and native crops, and the published baseline PNGs. Only the files under `Astra-Court/site/lab/bench` need to be published. The baseline evaluation must remain alongside the new report at `../validation/`.

## Controls on the comparison

- The renderer launches the built app at each fixed time with optional Fusion selected. It checks that the served bundle matches the local SHA-256 digest and that paused detail and the temporal atlas have loaded. It loads the actual rig through the existing authoring hook, waits for the rig’s frame and materials, and uses the replay’s own scene lights. Other players, floor, background and ball are hidden.
- Both representations use the calibrated camera basis and supplied radial and tangential distortion. In the skin and kit shaders, the calibrated projection acts on the Three.js transformed vertex after skinning, followed by the model matrix. The captured shader uses its position attribute and model matrix. The fixed crop preserves native pixel coordinates. Agreement with precomputed OpenCV projections within 0.001 pixels checks software conventions only.
- The renderer also disables temporal support without changing the captured geometry or detail. Scoring requires that all decoded RGBA values in this control exactly match the baseline photographic detail render. A differing graphics backend may break this check. Investigate that before comparing results.
- Silhouette overlap is intersection over union between the rendered alpha mask at threshold 128 and the original reference segmentation. Mean absolute RGB error and PSNR are computed inside each reference–prediction intersection. Shared RGB error uses only the intersection of all predictions and the reference to expose the effect of scoring different pixel sets. Values are computed on 8-bit display RGB. Means weight each moment equally.
- The verification pass independently recomputes all measurements from the published PNGs and tests the live report at desktop and phone widths. Run all three stages after the final lab build so the bundle hash in the report matches the published code.

The isolated rig has fitted proportions and estimated material and joint detail. An occluder can obscure a limb in a real image. Neither the mask nor these measurements establish the correct finger pose, face, gaze or precise garment geometry. The supplied confidence scores are separate from this test.

## Credits

Crops and movement adapted from [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball) by Jiahao Wu et al. via BestWJH, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The published frames show calibrated renderings and cropped sensor data. See the main replay for the body and material credits.
