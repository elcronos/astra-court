# Astra Replay Lab

[Explore the play](https://elcronos.github.io/astra-court/lab/) · [Model](https://elcronos.github.io/astra-court/lab/?player=9&layer=rigged&t=6.80) · [Hands](https://elcronos.github.io/astra-court/lab/?player=9&hands=1&t=6.80) · [Camera 01 comparison](https://elcronos.github.io/astra-court/lab/bench/) · [23-second film](https://elcronos.github.io/astra-court/lab/preview.mp4)

This experiment has its own directory under Astra-Court/site/lab. It uses the existing replay's media, anatomy-independent moving surfaces, motion packets, frame detail, arena and shader infrastructure from the parent page. Serve the whole site by HTTP. A standalone copy of the lab directory will be missing those resources.

## Fitted Replay branch

Use the [branch setup](../../README.md#run-locally) for Fitted. The hosted links above show the stable release. The branch adds [sequence-fitted tracks](fitted/README.md), a higher-detail solo kit, native camera tiles at frames 367 and 667 and six comparisons under Highlights. The [measured results](../../docs/comparison/README.md) include the additional layer. The original camera table below remains the historical comparison.

## Using the viewer

- **Play tour** runs an interactive camera path. It starts in the recorded sideline view, stops at 6.80 seconds, orbits overhead, descends to White #9's eye level, inspects the fitted grip and body, then returns to the moving play and original recording. Drag or tap a control to interrupt it.
- **Capture** is the default. A separate mesh for each of ten players is available for all 700 frames at 25 fps. When paused, the renderer adds camera samples with a view-dependent blend. Frames 170 and 475 have the original project's refined surfaces and multi-frame super-resolution. The whole clip has 28.00 seconds of samples. Its last frame starts at 27.96.
- **Fusion** adds a secondary texture from [other times and cameras](https://elcronos.github.io/astra-court/lab/fusion/). The offline process screened 700 frames across 12 cameras and selected 2,640 region observations spanning 678 distinct frames. It registers observations in local anatomical coordinates and rejects colour outliers. This is a texture estimate. It does not recover missing facial detail.
- **Rigged** drives ten fitted athletes with the recorded tracks. Left and right joints, the head and limbs follow 17 triangulated landmarks per player and frame. Each generic body has 53 joints, including 30 finger joints. Three.js skinning, fitting, wrist constraints and custom uniforms run in the browser. The body template is scaled to the reported 183.5 cm barefoot measurement for the White 9 reference. Limb lengths vary with the tracked endpoints. The head shapes, skin materials, kit graphics, folds and shoe rotations are illustrative. This is not a verified biometric double.
- **Hands** selects the nearer wrist and the fitted model. A contact solver tests deformed skin against the measured ball centre with a 119 mm radius. It fits the palm orientation and curls individual fingers. At frame 555 the estimated position differs from the input left wrist of White #9 by about 161 mm. The downloadable GLB holds the pose at 6.80 seconds with inferred garment weights. Browser playback uses the fitted cloth system.
- **Coverage** pauses and colours the visible player surfaces by the strength and direction of supporting camera samples. Mint means stronger coverage, amber means partial coverage and red means sparse or oblique support. Grey is a pending detail packet. This score does not measure positional error or give a calibrated probability.
- **POV** stabilises the orientation of the line between the ears and estimates pitch from the nose. The seven-frame smoother weighs track support, landmark geometry and temporal agreement. With poor support it falls back toward the ball and the attacking basket. The displayed count describes the original replay's tracking support, including conservative interpolation. The player's actual gaze, attention and perceptions are unknown.

## Evaluation

Camera 01 was outside the twelve-camera input set. Its recording was acquired after reconstruction. Nine preselected White #9 samples span 2 to 26 seconds. Pixel centres use the held-out camera calibration with lens distortion. Human-prompted SAM 2 masks are estimates and include manual exclusions for two frames. The follow-up run used the same held-out samples as the first evaluation.

| Layer | Mean silhouette IoU | Mean absolute RGB error out of 255 |
|---|---:|---:|
| Capture | 75.36% | 10.84 |
| Fusion | 75.36% | 10.87 |
| Rigged | 65.46% | 35.00 |

Each frame has equal weight. RGB error uses only the intersection of predicted and reference silhouettes. The report includes a second comparison on a pixel set shared by all methods. The extra temporal correction improved two out of nine sampled frames. The default remains Capture. These results cannot establish quality for every player, camera, head direction or hand pose. See [calibration, baseline and masks](validation/README.md), [comparative test](bench/README.md), [appearance reconstruction](fusion/README.md) and [clothing](kit/README.md).

## Reproduction

Run `npm ci`, `npm run build`, `npm test`, `npm run test:kit` and `npm start` at the [repository root](../../README.md). Open [the local Lab](http://127.0.0.1:54797/lab/). Build output is staged under `src/Astra-Court/site/`. Use `npm run sync` for a deliberate deployment update.

The [pose study](pose-study/README.md) repeats the White #9 experiment using saved observations. See [reconstruction notes](../../docs/reproduction.md) for dependencies of the offline authoring scripts. The benchmark at Camera 01 records the original three rendering methods.

## Credits and scope

[AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), Jiahao Wu et al. via BestWJH, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include crop extraction, lens rectification, camera reprojection, segmentation, surface reconstruction, texture processing, motion fitting and a rendered film. The music was composed procedurally in the original project. Three.js is used under the [MIT licence](../../three-license.txt).

The generic body uses the [MakeHuman Community base mesh, targets, default skeleton and weights](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md), CC0. The exposed skin maps use [Mindfront's Aksel material](https://static.makehumancommunity.org/assets/assetpacks/skins02.html), CC0. We combined generic targets, trimmed covered surfaces, consolidated the skeleton, rebound the athlete in the 6.80-second pose, and created the wardrobe, hair surfaces and contact constraints. Team marks belong to their respective owners. No press photographs were imported into the renderer. No player or league endorsement is implied.
