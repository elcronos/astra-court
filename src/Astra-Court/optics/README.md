# Calibrated video to 3D

The viewer uses a derived, silent clip from AVS-VRU Basketball Long360 camera 30. This sideline angle keeps the action in frame over the full 28 seconds. The source and licence are listed in the site's credits.

## Rebuild the assets

Run `node Astra-Court/optics/clip.cjs` from the project root. It expects FFmpeg with libx264, the calibration files in depth/ and the original lens at `/tmp/long-inspect/view_030.mp4`. Override the recording location with SOURCE. This regenerates site/media/replay.mp4 and site/media/poster.jpg. The script prints the pinhole basis, origin and vertical field of view used by lens.js. If you change calibration or crop, update those values and retest.

The pipeline rectifies the radial and tangential distortion into a 3840 × 1920 virtual camera, downsamples to 1920 × 960 and lightly softens distant upper and lower audience rows. It retains the 700 picture samples at 25 fps. Keyframes are one second apart. The MP4 uses fast start and the sRGB display transfer function to align DOM video with the WebGL texture.

## Viewer integration

Create one `createLens(T, renderer, video)` per viewer. Pass the same smoothed point of interest to `cover(pivot, aspect)` during DOM playback and `camera(t, destination, pivot, out)` during a transition. Use 0 for video and 1 for the 3D destination. Call `render(scene, out, frame, arena)` to draw the intermediate camera. It prepares the arena and handles the depth reprojection. Avoid updating the projection matrix between camera placement and rendering because the principal point is deliberately off-axis. Call invalidate() after modifying visible geometry within a paused frame.

## Verify registration

Run `node Astra-Court/optics/test.cjs` and `WEBKIT=1 node Astra-Court/optics/test.cjs`. Use ASTRA_MODULES if the dependency folder differs from the main build. LENS_OUT sets the temporary captures directory. A loopback-only HTTP harness serves the media and accepts byte-range requests. The test checks three viewport shapes, both enhanced instants and the full transition through eight sampled positions. It compares RGB values of the DOM video and the calibrated WebGL view at zero camera displacement. This checks registration at the handoff. It does not establish the quality of novel camera angles or athlete meshes.
