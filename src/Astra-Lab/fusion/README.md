# Pose-normalised texture reconstruction

The replay uses a shared 2,048 × 1,280 RGBA WebP. A row corresponds to one track in `depth/long-replay.json`. Each of its sixteen tiles groups samples from a particular body region and several moments. The [source explorer](../../../lab/fusion/index.html) reads the same WebP and its [manifest](../../../lab/fusion/manifest.json) via HTTP. It can open a specific track with the query parameter `?k=0` through `?k=9`.

## Build

From `src/` run the following commands. The build reads the existing 700 local HQ frame packets in `world/frames-hq/`, each with a calibrated projection matrix per camera and track, a foreground-enhanced JPEG and a quantised surface with per-vertex visibility bits. No network or model downloads are required.

```sh
node Astra-Lab/fusion/build.cjs
node Astra-Lab/fusion/check.cjs
```

The first command needs Node, clang++ with C++17 and pkg-config for libwebp and libturbojpeg. Supplying an integer up to 700 processes a short prefix into a separate local directory for development. The second command uses Three.js 0.170.0, esbuild and Playwright with Chrome and WebKit from ASTRA_MODULES or the original local dependency folder. It serves an ephemeral loopback page, checks each track and region, compiles the atlas lookup with the original replay shader, tests visible and missing poses and checks the source explorer across three viewport widths.

## Algorithm

1. Screen 700 time steps for each of ten tracks and twelve calibrated camera directions. For each frame, divide the measured surface into near-body regions using the estimated 17 joints. Use local shoulder, ear, hip and limb axes to define orthogonal texture coordinates. Visibility masks come from the existing reconstruction and already include depth and foreground checks.
2. Rank observations by the number of visible vertices in the patch interior and angle to the region. Favour different cameras and separate timestamps. Select at most 24 candidates per head, jersey or shorts tile and 12 per limb or shoe. This build selected 2,640 observations across 678 timestamps and all twelve cameras. A candidate can contribute to several regions.
3. Fit a local depth field from visible surface samples in a 48 × 48 grid. Project each supported grid location back to the calibrated source and sample at four subpixel positions. Reject strong discrepancies with the view-fused surface colour, missing source pixels and saturated court spill. Regions which only have partial support can still contain some court colour.
4. Rank resulting patches by coverage, contrast and, for uniforms, agreement with team brightness. Register torso, shorts and head samples against the top patch using masked luminance correlation. Apply three iterations of robust RGB weighting in canonical coordinates. Retain a proportion of the top observation and increase local contrast conservatively. This is aligned resampling and texture fusion. It cannot measure details smaller than the cameras resolve.
5. Encode a per-texel support score in alpha. Let T be the sum of sample weights, A the sum after robust reweighting and n the accepted count. The score before the margin mask is `min(1,A/3) × sqrt(A/T) × min(1,n/5)`. It is zero for empty samples. Fade the outside edges of each anatomical patch. These scores are descriptive, not calibrated probabilities. The separate camera validation uses its own input set. This texture reconstruction used all twelve cameras and should never be presented as an independent holdout.

## Coordinates and manifest

The inner grid has 124 × 124 samples and a two-pixel gutter. U increases to the right and V downwards. For a top-origin local coordinate (u,v), the image coordinate in pixels is `128 * (slot,track) + 2.5 + 123 * (u,v)`. The torso and head are oriented separately. The head pitch estimate uses the vertical distance between the nose and the ears, clipped to limit orientation errors. Limb regions run from proximal to distal. The lookup samples a centre strip for limbs because measured pose does not establish arm twist. Shoe orientation uses the hip direction and is particularly approximate during cuts.

`lookup.js` injects `lookup.glsl` into the replay material. Register each material once with `registerFusion(T,material,k)` and call the returned setter with a 17-element array of world-space Three.js vectors in metres. The lookup expects a normalised world surface normal and a world position. The shared texture has flipY disabled and the lookup explicitly converts sampled sRGB into linear RGB. It returns zero support while a pose or texture is unavailable.

The manifest lists time in frame units at 25 fps. Each entry in `sources` is `[frame,camera,offsetX,offsetY]`, with integer alignment offsets in patch pixels. The first entry is the reference. A camera ID is a Long360 camera number, from 0 to 33 in steps of three. A source listed here passed selection before local texture rejection. It does not imply every pixel from that camera was used. `visibleFrames` counts timestamps with any eligible candidate. `candidatePairs` counts eligible time-camera pairs. `coverage` is the fraction of interior texels above 0.1 support. `meanSupport` is the spatial average over the same full 124 × 124 grid before compression.

## Credit

Source and calibration adapted from [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball) by Jiahao Wu et al., via BestWJH, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include cropping, visibility screening, surface alignment, temporal and cross-camera aggregation, sharpening and compression.
