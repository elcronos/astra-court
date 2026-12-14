# Paused photographic detail

These tools prepare one independent detail packet per replay frame in `../site/detail/`. Frames 170 and 475 use the separately reconstructed player assets in `../site/data/`. All 698 other frames use this path.

## Rebuild

From this directory with the original `world/frames-hq` cache in the project, run these commands. Dependencies are Node.js, clang++ with C++17, pkg-config, libturbojpeg and libwebp.

```sh
bash compile.sh
node pack.cjs
node verify.cjs
node browsertest.cjs
node rendertest.cjs
```

Sample builds such as `node pack.cjs 0 234 380 699` stay in this local working folder. A full build writes each finished packet atomically under `site/detail`. Set THREADS to control the number of encoder processes. The browser tests use the same ASTRA_MODULES path as the viewer and require Playwright with Chrome and WebKit. The renderer check also needs the completed motion chunks. It saves sample pairs to `/tmp/astra-detail-render{n}.png` with motion vertex colour at left and the corresponding photographic enhancement at right.

## Packet layout

The first four bytes are the little-endian gzip header payload size. Decompress the following payload to recover 1,080 float32 projection values (ten players, twelve cameras and nine projection coefficients). After that come ten little-endian uint16 vertex counts, each immediately followed by its array of uint16 visibility masks. Each bit identifies a camera that observed the corresponding vertex. Ordering follows the motion surface decoder.

The remainder is a single 1,800 × 2,304 pixel RGBA WebP with 15 columns and 8 rows of 120 × 288 tiles. Camera index varies fastest. In the 160 × 384 source coordinate convention used by volume.js, UV equals (tile cell + local pixel / [160, 384]) / [15, 8]. Flip Y is disabled. One shared texture covers all ten players. Dispose its texture once and call `texture.image.close?.()` on replacement.

Each tile samples the calibrated, contrast-restored frame only near projected surface vertices with camera visibility. A second pass rejects patches whose colours strongly disagree with the multiview estimate over a neighbourhood. Thin details and moving limbs can still contain contamination or be missing. The displayed players use recorded image samples alongside an estimated surface and view-dependent blending.

Source adapted from [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), via BestWJH and Jiahao Wu et al., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
