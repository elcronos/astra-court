# Astra World

Open [Astra-World.html](https://github.com/elcronos/astra-court/releases/tag/reconstruction-v1) from the project root in a WebGL 2 browser. Keep the numbered scripts under `world/frames-hq` in place. The [quick guide](../Astra-World-Guide.txt) includes controls and attribution. Everything needed to run the viewer is in [the ZIP](https://github.com/elcronos/astra-court/releases/tag/reconstruction-v1).

## How the transition works

The 28-second recording has 700 time samples. Both video lenses are rectified to a pinhole camera with known pose and field of view. As the virtual camera departs, `projection.js` uses the live depth buffer to recover a point in court coordinates. It projects that point back into the selected recording and checks visibility against a second depth buffer from the recorded lens. Weight decreases with viewing angle, distance and disocclusion. The lower slider physically moves the lens around the play. Reversing it from a free angle takes the camera back to the original.

At each time step `volume.js` decodes 13 triangle meshes. The players and officials use twelve calibrated photographic observations per frame. Each vertex records which cameras could see it. Sample weights reflect visibility, viewing direction, surface normals and colour agreement. Worker threads decode photographic textures in the background. Paused views use up to 2,880 horizontal pixels. Playback and scripted moves cap the width at 1,680 pixels. The court and lower stands are aligned photographs on 3D surfaces. Lighting, dynamic shadows, floor reflections, baskets, roof and ball use modeled geometry or shading. Beyond the footprint of the original lens the spectators are static and parts of the upper seating are repeated.

The available images limit detail in faces, fingers, fast limbs, hidden surfaces and extreme close-ups. Player camera positions and directions are estimates from the body, possession and ball tracks. The displayed support count measures nearby observations of the body, not the reliability of a player's gaze.

## Build and check

Run from `src/` with the [optional data archives](../../docs/reproduction.md). The build uses the existing JPEGs, frame chunks, `depth/long-replay.json` and the two Long360 sources under `depth/media`. The original 4K files are only needed for regenerating these assets.

```sh
npm install --prefix depth
export ASTRA_MODULES="$PWD/depth/node_modules"
python3 world/build.py
node world/smoke.cjs
python3 world/package.py
```

The smoke test uses offline Chrome. It validates the binary frames, loads both video lenses, compares the first projected frame to the recorded frame at the release, and tests the controls and responsive layouts. The near-lens difference only measures alignment at the start of the move.

`sequence.cjs` defines the 28-second tour shared by the interactive viewer and MP4 renderer. The tour starts 5.8 seconds into the recording, freezes at 7.80 and 15.48 seconds, and ends at 17.92 seconds of game time. The user can interrupt it to explore the entire 28-second recording. The separate film has an original stereo score. Its export requires NumPy, SciPy, FFmpeg, ffprobe and Chrome.

```sh
python3 world/sound.py
node world/film.cjs --check /tmp/world-film-check
node world/film.cjs
```

## Regenerating the surfaces on macOS

The research scripts assume `/tmp/long-inspect/view_NNN.mp4` for cameras 000 through 033 in steps of three and the Long360 candidate and track caches described in [depth](../depth/README.md). Install OpenCV, NumPy and SciPy in the Python environment. The work directories are `/tmp/world` and `/tmp/worldhd`. Use fresh caches after a calibration or source change.

```sh
python3 world/officials.py
python3 world/patches.py
python3 world/patches.py --officials
clang++ -std=c++17 -O3 -ffast-math -fPIC -dynamiclib world/detail.cpp -o /tmp/world/detail.dylib
python3 world/detail.py
python3 world/resolve.py
```

The native reconstruction combines a pose-based body prior with multiview silhouette agreement on a 19.5 mm lattice. It stores surface-net crossing flags, quantized subcell positions a visibility mask and robust view-fused RGB colours. Each 2,560 × 3,840 atlas contains 156 crops sampled from the original 4K views. The classic viewer and its original `world/frames` data remain separate. The scripts `floor.py`, `gallery.py` and `basketgraphics.py` generate venue textures separately. Rerun the viewer build after changing those textures.

Source footage and calibration adapted from [AVS-VRU Basketball, Long360, Wu et al.](https://huggingface.co/datasets/BestWJH/VRU_Basketball). Dataset listing names [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Local research prototype.
