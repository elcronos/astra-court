# White #9 held-out camera test

This is an offline validation of the captured surface used by the original Astra Court replay. It independently measures one unused camera, one player and nine frames. It does not establish identity, rig accuracy, finger pose, gaze or quality for other viewpoints.

## Rebuild

Start from this directory. Dependencies include the root project's calibrated tracks, the twelve-camera motion packets and high-resolution stills in `Astra-Court/site/`, NumPy, OpenCV, FFmpeg, Node.js, Three.js 0.170.0, Playwright with Chrome and WebKit, sharp and ONNX Runtime. Paths can be set with ASTRA_MODULES, SHARP, ORT_PATH, SAM_DIR and INDEX.

1. `python3 -B camera.py` fetches camera 01 only, using the project's local Long360 ZIP directory at `/tmp/long-inspect/long360.sparse` or the INDEX environment variable. The original project bootstrap, `/tmp/long-inspect/setup_ranges.py long360`, creates this directory if needed. The archive member is checked against its CRC32. The private cache stays outside the published site.
2. `/tmp/astra-env/bin/python -B project.py` writes camera parameters and crops from tracks without reading the test video.
3. `node clips.cjs` extracts nine native-resolution PNGs for camera 01. The 236 × 354 contact sheet is used only to mark segmentation prompts.
4. `node reference.cjs` uses the existing local SAM 2 ONNX model from the original segmentation work. Positive and negative points and boxes were marked on the test photographs before viewing the predicted images. First-mask selection and small island removal apply to every frame. Manual exclusions on frames 170 and 650 remove strips of court line and a defender’s shoe. These mask estimates are imperfect labels. Cached image embeddings may be reused only with the same crops and encoder.
5. `node render.cjs` loads the shipped mesh, photographic detail and shader using Chrome. Only the projection is changed to match the test camera, including radial and tangential distortion. The shader source is checked against the original app. There is no registration search on the reference frames. The script compares its projection of the tracked joints with OpenCV, and fails if rounding or coordinate conventions disagree by more than 0.001 pixels. This is a software consistency check, not physical calibration accuracy.
6. `node measure.cjs` writes the charts' input data and paired PNG files in `Astra-Court/site/lab/validation/`.
7. `node verify.cjs` independently recomputes all nine silhouette scores and RGB errors using the published PNGs, and exercises the page and links at desktop and phone widths. The report needs an HTTP origin because it fetches metrics.json.

## Protocol

The source-camera set is 00, 03, 06, 09, 12, 15, 18, 21, 24, 27, 30 and 33. The archive supplied shared COLMAP geometry for all lenses. Camera 01 was selected for availability, body size and separation from other athletes using projected tracks alone. Its recording was retrieved after fitting the replay. Interpolating this view between nearby cameras is easier than extrapolating into an unseen region.

We use the captured surface without the court, ball or other subjects. This isolates the comparison but penalises the silhouette when an official or another player crosses in front. Each reference mask is produced on the held-out camera image independently from the render. The mask method shares a segmentation model family with the reconstruction pipeline. Results are relative to those approximate labels and are not an independently surveyed ground truth.

Frames 170 and 475 use the specially refined body surfaces and HD atlases. The seven other frames are spaced four seconds apart and use the normal replay stream and paused detail packets. No frame was removed. Body mask intersection-over-union uses alpha of at least 128 for the prediction. RGB absolute error and PSNR apply inside the intersection only. Each reported mean averages the nine per-frame figures with equal weights. The colour-only comparison disables the shader's projected camera texture branch and retains the same geometry. It is a paired test of appearance, not of anatomy.

## Credit

Adapted from [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), Jiahao Wu et al. via BestWJH, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adaptations include cropping, silhouette masks, alternate camera projection of the existing reconstruction and error maps. Neither full test footage nor model weights are part of the report.
