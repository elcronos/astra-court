# Astra Court

[Open the interactive replay](https://elcronos.github.io/astra-court/) · [Play the guided tour](https://elcronos.github.io/astra-court/?tour=1) · [Watch the 19-second preview](https://elcronos.github.io/astra-court/media/astra-court.mp4)

![Astra Court — Step inside the replay](cover.jpg)

Pause anywhere in a 28-second basketball sequence, move the Video–3D slider and orbit the same play. The viewer streams 700 reconstructed frames for all ten players. The guided tour runs in the viewer and can be interrupted at any point.

## Try a view

- [The corner shot from overhead](https://elcronos.github.io/astra-court/?t=7.8&view=overhead)
- [White #6’s estimated perspective](https://elcronos.github.io/astra-court/?t=6.8&view=pov&player=6)
- [Follow Navy #25 during the layup](https://elcronos.github.io/astra-court/?t=15.48&view=follow&player=25)
- [White #9 at 19 seconds](https://elcronos.github.io/astra-court/?t=19&view=player&player=9)

Drag to orbit, use two fingers or a right drag to pan, and pinch or scroll to zoom. Select a jersey to inspect the athlete, then switch to Follow or POV. Share copies the time, view, jersey and camera settings into a link. In the viewer, Space plays or pauses and comma and period step one frame. Use a modern browser with WebGL 2, WebP and gzip decompression streams.

## How the replay works

The source view is a rectified, cropped recording from camera 30. Each frame has separate 3D surfaces for ten athletes estimated from twelve calibrated views. During the transition, the renderer projects visible parts of the recording onto the geometry. It switches to fused surface colours for motion and requests view-dependent detail when paused. The initial 3D view loads independently of the full recording. Watching all 28 seconds in 3D streams about 98 MB of motion data. The recorded video is about 19 MB.

The models at 6.80 and 19.00 seconds also use refined silhouettes and multi-frame super-resolution. Download [the 6.80 s GLB](data/170.glb) or [the 19.00 s GLB](data/475.glb). Each contains ten named meshes with positions in metres, Y up. The GLBs have fixed vertex colours. The viewer adds the arena and camera-dependent textures.

Hands, faces and occluded limbs can be distorted, especially in close-ups. The reconstructed crowd is static, with illustrative geometry outside observed areas. Player perspectives estimate eye height and direction from body and ball tracks. They do not measure gaze.

## Credits

Adapted from [AVS-VRU Basketball, Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball) via BestWJH, Jiahao Wu et al., [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Changes include cropping, camera rectification, athlete isolation, super-resolution, 3D surface reconstruction, colour fusion, scene modelling and video editing. No affiliation or endorsement is implied.

The dataset card references [Swift4D, Wu et al., ICLR 2025](https://openreview.net/forum?id=c1RhJVTPwT) and [LocalDyGS, Wu et al., ICCV 2025](https://arxiv.org/abs/2507.02363). The viewer uses [Three.js](https://threejs.org/) under the [MIT licence](three-license.txt).
