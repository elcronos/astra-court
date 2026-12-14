# Astra 3D

The portable viewer is `Astra-3D.html`. The older `Astra-Replay.html` is a separate angle viewer. See [the guide](../Astra-3D-Guide.txt) for controls, phone access, source attribution and limitations. No network connection is needed during desktop playback.

## Rebuild the viewer

Restore [the archived small camera files](../../docs/reproduction.md) first. Run these commands from `src/` with Node.js and Python 3 installed. All media, calibration and tracks used by the viewer are in this directory.

```sh
npm install --prefix depth
python3 depth/build.py
python3 depth/verifytracks.py
node depth/smoke.cjs
```

Verification requires NumPy, ffprobe and Chrome. The Python test checks dimensions, timings and manually inspected court coordinates. It is a regression check against the same footage, not a measurement against motion capture ground truth. The browser test runs offline and writes screenshots in `output/playwright`.

## Tracking

- The camera matrices and distortion coefficients are in `longposes.json` and `poses.json`. `longcourt.py` and `geometry.py` fit the court transforms in metres. Y is vertical. Both baskets lie on x = 0 at z = 1.575 and 26.425.
- `longdetect.py` uses YOLO11s pose on a court mask for every second frame plus the last. `decode.py`, `detect.py`, `colors.py` and `backcourt.py` process Guangzhou at 25 Hz. These research scripts assume local caches in `/tmp/astra-3d`, `/tmp/long-inspect` and `/tmp/astra-gz`. They require the original camera files, model weights, PyTorch, Ultralytics, OpenCV, NumPy and SciPy. The large original archive and detector are not needed for the viewer build.
- `reconstruct.py` associates detections by court-space ray agreement and robustly fits joints. `track.py` uses motion and jersey brightness with manually identified seed frames. `prepare.py` interpolates observations, smooths trajectories, constrains segment lengths and packs joint positions in millimetres. Each of these scripts takes either `long` or `gz`. The two replay JSON files are the resulting self-contained tracks.
- `ball.py` and `longball.py` estimate ball trajectories from camera detections. Long360 uses eight cameras for the ball and interpolates 13 of 700 frames near the nets. The optional audit uses four additional cameras for a colour consistency check.
- `video.py` rectifies the two lenses per play. The delivery files in `media` are 720p H.264 copies. The matching pinhole camera parameters are stored alongside them.

## Viewer and short film

`view.js` renders at runtime. It keeps the selected video as its playback clock. Free camera controls, the clip timeline, the registered lens, POV and third-person tracking all use one world model. The automatic viewing direction is a smoothed heuristic using ball position and possession. Camera support measures body observations and is not a probability of gaze accuracy.

`preview.cjs` and `preview.js` use the renderer for a separate 24-second demonstration with a scripted camera path. Run `node depth/preview.cjs output/movie` to export the edit, then use FFmpeg to encode the frames at 25 fps with `Astra-score.wav`. The interactive viewer has no dependency on the film or soundtrack.
