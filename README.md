# Astra Court

[Open the interactive basketball viewer](https://elcronos.github.io/astra-court/)

Explore ten reconstructed players at 6.80 s and 19.00 s in the same court coordinate system. The two moments are still 3D scenes. Drag to orbit, use two fingers to pan, pinch or scroll to zoom, and tap a jersey to inspect the player. POV puts the camera at an estimated eye position and points it toward the play. You can turn the camera freely. The view does not measure gaze.

## Explore the models

- [All players at 6.80 s](https://elcronos.github.io/astra-court/?view=overhead)
- [White #9](https://elcronos.github.io/astra-court/?player=9)
- [Navy #20 at 19.00 s](https://elcronos.github.io/astra-court/?t=19&player=20)
- [Navy #20’s estimated perspective](https://elcronos.github.io/astra-court/?view=pov&player=20)

[Download the 6.80 s GLB](data/170.glb) or [the 19.00 s GLB](data/475.glb). Each contains ten separately named, vertex-coloured meshes with positions in metres, Y up. They are designed for visualisation. The interactive viewer adds view-dependent textures and the arena. It requires a modern browser with WebGL 2 and WebP support. When running locally, serve this folder over HTTP.

## Reconstruction

Each athlete has a separate mesh fitted to player masks in calibrated camera views. The texture pipeline blends multi-frame reconstruction with neural super-resolution. At render time the viewer considers camera angle, visibility and distance from mask boundaries. On a close inspection, surfaces can be soft, particularly at hands, shoes and faces. Where observations are missing, reconstructed geometry and texture may differ from the captured scene. The arena includes photographic projections and illustrative geometry.

## Credits

Adapted from [AVS-VRU Basketball, Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball) via BestWJH, Jiahao Wu et al., [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). This viewer uses 12 camera positions from the dataset. Changes include athlete isolation, super-resolution, surface fitting, colour fusion and court reconstruction. The original recordings are not included. No affiliation or endorsement is implied.

The dataset card references [Swift4D, Wu et al., ICLR 2025](https://openreview.net/forum?id=c1RhJVTPwT) and [LocalDyGS, Wu et al., ICCV 2025](https://arxiv.org/abs/2507.02363).

Rendered with [Three.js](https://threejs.org/) under the [MIT licence](three-license.txt).
