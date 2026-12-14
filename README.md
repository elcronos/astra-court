# Astra Court · Fitted Replay

**Research branch** · [Compare the close-ups on your phone](docs/comparison/README.md) · [Read the experiment plan](docs/fitted-replay-plan.md) · [Download the White #9 model](lab/fitted/white-9.glb)

Open **Highlights** on a local branch build and choose **White #9 · Forearm**. Toggle Rigged and Fitted at 20.48 s. Next try **Navy #20 · Close-up** and switch Native detail on and off. The two experiments address different causes of blur and distortion.

| Rigged at 20.48 s | Fitted at 20.48 s |
| --- | --- |
| ![Original wrist](docs/comparison/wrist-rigged.png) | ![Sequence-fitted wrist](docs/comparison/wrist-fitted.png) |

The public Pages links below show the stable baseline. Use the branch checkout for the new controls.

**Pause a basketball replay, step off the recorded sideline and move through the same play in 3D.** The camera is interactive at all 700 frames of the 28-second sequence.

[Open Replay Lab](https://elcronos.github.io/astra-court/lab/) · [Take the guided tour](https://elcronos.github.io/astra-court/?tour=1) · [Watch the short film](https://elcronos.github.io/astra-court/lab/preview.mp4) · [Inspect the pose study](https://elcronos.github.io/astra-court/pose-study/)

![Astra Court basketball replay](cover.jpg)

## Try it on a phone

Start with [White #9 at 6.80 seconds](https://elcronos.github.io/astra-court/lab/?t=6.8&view=player&player=9). Pause, move the Video–3D slider, then drag to orbit. Pinch to zoom and use two fingers to pan. Pick a jersey and switch between Player, Follow and POV. On a keyboard, Space toggles playback and comma or period steps a frame. Share copies a link to the current view.

- [Overhead at the corner shot](https://elcronos.github.io/astra-court/?t=7.8&view=overhead)
- [White #6’s estimated perspective](https://elcronos.github.io/astra-court/?t=6.8&view=pov&player=6)
- [Follow Navy #25 on the layup](https://elcronos.github.io/astra-court/?t=15.48&view=follow&player=25)
- [Inspect the articulated model](https://elcronos.github.io/astra-court/lab/?player=9&layer=rigged&t=6.80) or [rotate the detailed jersey](https://elcronos.github.io/astra-court/white-9/)

Use a browser with WebGL 2, WebP and gzip decompression streams. Watching the whole play can transfer over 100 MB. Paused images can take a moment to sharpen.

## Run locally

Use Node.js 22 or newer with npm. The checkout includes processed replay data, so the viewer build needs no camera downloads, model weights or GPU training.

```sh
git clone --depth 1 --branch research/fitted-replay https://github.com/elcronos/astra-court.git
cd astra-court
npm ci
npm run build
npm test
npm start
```

Open [Court](http://127.0.0.1:54797/) or [Replay Lab](http://127.0.0.1:54797/lab/). Use HTTP so the browser can fetch binary data and seek in the recording. Set `PORT` to change the loopback port. The server serves the staged build. Run `npm run build` again after source edits.

| Check | What it exercises |
| --- | --- |
| `npm test` | Build parity, 70 motion packets, 698 photographic packets, two enhanced moments, 7,000 poses and the [asset checksums](scripts/assets.sha256) |
| `npm run test:kit` | Jersey, shorts and shoe geometry over every player and frame |
| `npm run test:meshes` | Compile the C++17 solvers with clang++ and reconstruct all 20 enhanced player meshes from saved observations |
| `npx playwright install chromium` then `npm run test:browser` | Touch controls, camera changes, photo detail, rig and pose report in a mobile Chromium viewport |

The [branch checks and comparisons](docs/comparison/README.md#reproduce) cover native detail, the fitted skeleton, garment geometry, hand contact and held-out camera measurements. See [Reproducing the replay](docs/reproduction.md) for the Python pose experiment, GLB export, large inputs, camera reconstruction and publishing.

## How it works

A rectified camera 30 recording provides the original view. During the transition, the renderer checks the camera depth buffer before projecting a recorded pixel onto the 3D surface. Once you fly around the play, it uses observations from twelve calibrated cameras. On this branch the Lab offers four ways to inspect that reconstruction.

| Layer | What you see | Where it breaks down |
| --- | --- | --- |
| Capture | A new surface per athlete at each time step. Playback streams fused vertex colours. Pausing loads camera textures. | Small source crops, motion blur and occlusion soften faces, fingers and lettering. |
| Fusion | Additional samples from other times and views | A different pose or a fold in the fabric can misalign a sample. |
| Rigged | A generic articulated body and a separately modelled uniform | Cloth detail is authored. Body shape, hand pose and facial appearance are estimates. |

[6.80 s](data/170.glb) and [19.00 s](data/475.glb) have extra segmentation and multi-frame texture processing. Each downloadable GLB contains ten named vertex-coloured meshes in metres, Y up. The browser adds view-dependent textures, lighting and the arena. Spectators are static and some seating is repeated. POV uses a body and ball heuristic. It cannot establish what a player saw.

| Fitted | One set of segment lengths per player, a constrained grip and a detailed kit in solo inspection | Body proportions are estimated. Interpolated poses and inferred fingers can be wrong. |

## Evidence and source map

[Camera 01](https://elcronos.github.io/astra-court/lab/bench/) was withheld from the twelve reconstruction views. On nine selected stills of White #9 the original Capture silhouette overlapped the estimated mask by 75.36% on average. The original rig reached 65.46%. The [separate fixed-length fit](src/Astra-Lab/pose-study/README.md) reached 67.77% and removed 13 implausibly short forearms. The [branch runtime](docs/comparison/README.md#what-changed-in-the-measurements) reached 67.75% after millimetre packing, hand fitting and garment changes. Across all ten players, 21 player frames with an implausibly short forearm fell to zero. These comparisons use estimated masks and joint detections. They do not measure identity, gaze or accuracy for the other nine players.

| Directory | Purpose |
| --- | --- |
| [src/Astra-Court](src/Astra-Court/) | Player streaming, WebGL viewer, camera registration, packet encoders and [segmentation and texture processing](src/Astra-Court/processing/) |
| [src/Astra-Lab](src/Astra-Lab/) | Rig, wardrobe, fusion, playback and held-out camera experiments |
| [src/Astra-White9](src/Astra-White9/) | Standalone jersey, maps, source crops, model and review |
| [src/depth](src/depth/) and [src/world](src/world/) | Tracking, calibration, surface reconstruction and earlier replay stages |
| [scripts](scripts/) | Build, preview server, integrity checks and browser tests |
| [lab](lab/), [data](data/), [motion](motion/), [detail](detail/) and [media](media/) | Checked-in public viewer and its streaming assets for GitHub Pages |

## Credits and use

Derived from [AVS-VRU Basketball, Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball) by Jiahao Wu et al. via BestWJH under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include camera rectification, cropping, tracking, segmentation, super-resolution, mesh reconstruction, texture fusion, rigging and video editing. The dataset cites [Swift4D](https://openreview.net/forum?id=c1RhJVTPwT) and [LocalDyGS](https://arxiv.org/abs/2507.02363).

The generic body uses [MakeHuman Community assets](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md) and [Mindfront’s Aksel skin](https://static.makehumancommunity.org/assets/assetpacks/skins02.html), CC0. The viewer uses [Three.js under MIT](three-license.txt). See the [jersey credits](src/Astra-White9/LICENSES.md) and [Lab notes](src/Astra-Lab/README.md). These licences apply to the identified components. Team marks belong to their owners. No player, team or league endorsement is implied.
