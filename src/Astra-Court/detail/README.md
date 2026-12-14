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

## Native camera samples in Replay Lab

Open `/lab/?t=14.68&detail=native` or `/lab/?t=26.68&detail=native` on the branch build. The branch tries native detail by default on compatible renderers. Use `detail=standard` to compare the same view to the original textures. Both methods stream the same motion packets. Only the paused photo pass changes at these two frames.

The native pass uses 160 × 384 samples per tile from the existing high-resolution camera crops. The encoder copies each supported sample at its original coordinates and uses WebP quality 94, method 6. The ordinary path resamples to 120 × 288 at quality 82, method 3. Both use the same projection matrices, vertex visibility masks and normalised UV convention. The shared native texture holds 2,400 × 3,072 RGBA pixels, approximately 28.1 MiB before driver overhead, compared with 15.8 MiB for the ordinary one. At most one such atlas is bound across the ten models. Missing, malformed, incorrectly sized or slow native downloads fall back to ordinary detail. The download timeout is six seconds. Seeking cancels obsolete requests and releases late bitmaps.

| Frame | Ordinary bytes | Native bytes | Shared opaque pixels | Ordinary RGB error | Native RGB error |
| --- | ---: | ---: | ---: | ---: | ---: |
| 367 | 345,447 | 827,529 | 1,517,444 | 6.010 | 1.886 |
| 667 | 353,769 | 841,665 | 1,443,629 | 6.819 | 1.931 |

RGB error is the mean absolute channel difference in 8-bit units against the same calibrated JPEG used for encoding. The comparison samples all 120 tiles at native pixel centres. It bilinearly interpolates the ordinary atlas and excludes pixels with any transparent neighbour in that interpolation. This measures information lost to resizing and compression. It cannot establish improved anatomy, accuracy from an unseen camera or recovery of features hidden in the source.

Run `node src/Astra-Court/detail/native-test.cjs` at the repository root after `npm ci`. The test exercises both saved packets, camera metadata, fallback, repeated draws, seek cancellation and out-of-order decodes without needing the larger archive.

To regenerate both packets and repeat the measurements, restore `src/world/frames-hq/` from the [reconstruction archive](../../../docs/reproduction.md) or set `ASTRA_HQ_INPUT` to an absolute path containing `367.js` and `667.js`. From the repository root run the commands below. The native packer replaces only `lab/detail-hq/{367,667}.bin`. Changes to the JPEG and WebP libraries can affect output bytes.

```sh
bash src/Astra-Court/detail/compile.sh
node src/Astra-Court/detail/pack.cjs --native
node src/Astra-Court/detail/native-measure.cjs
node src/Astra-Court/detail/native-test.cjs
npm run build
npm test
```

## Packet layout

The first four bytes are the little-endian gzip header payload size. Decompress the following payload to recover 1,080 float32 projection values (ten players, twelve cameras and nine projection coefficients). After that come ten little-endian uint16 vertex counts, each immediately followed by its array of uint16 visibility masks. Each bit identifies a camera that observed the corresponding vertex. Ordering follows the motion surface decoder.

The remainder is a single 1,800 × 2,304 pixel RGBA WebP with 15 columns and 8 rows of 120 × 288 tiles. Camera index varies fastest. In the 160 × 384 source coordinate convention used by volume.js, UV equals (tile cell + local pixel / [160, 384]) / [15, 8]. Flip Y is disabled. One shared texture covers all ten players. Dispose its texture once and call `texture.image.close?.()` on replacement.

Each tile samples the calibrated, contrast-restored frame only near projected surface vertices with camera visibility. A second pass rejects patches whose colours strongly disagree with the multiview estimate over a neighbourhood. Thin details and moving limbs can still contain contamination or be missing. The displayed players use recorded image samples alongside an estimated surface and view-dependent blending.

Source adapted from [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), via BestWJH and Jiahao Wu et al., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
