# Reproducing the replay

Commands start at the repository root unless stated otherwise. The viewer has one repeatable build from processed data. The earlier research pipeline is split into stages so that testing the renderer does not require retraining a model.

## 1. Viewer and playback

Use Node.js 22+ with npm. The lockfile pins the JavaScript tools. CI runs Node 24.13.0 on Ubuntu. The mobile smoke test runs a local HTTP server on an ephemeral port and closes it on exit.

```sh
npm ci
npm run build
npm test
npm run test:kit
npx playwright install chromium
npm run test:browser
npm start
```

With installed Google Chrome, `ASTRA_BROWSER_CHANNEL=chrome npm run test:browser` is an alternative to downloading Chromium. The tests emulate a touch viewport. Physical phone performance and Safari GPU memory limits require device testing.

[build.cjs](../scripts/build.cjs) copies only the runtime files to the ignored `src/Astra-Court/site/` staging tree, regenerates the camera tracks and worker, bundles Court and Lab, and builds Lab HTML and CSS. It overwrites its own previous stage. Keep source edits outside it. The checked-in front page and Court CSS are static inputs. The media, calibrated surfaces and study pages are precomputed. Use `npm start` after a build and open [the Lab](http://127.0.0.1:54797/lab/).

Run `shasum -a 256 --check --quiet scripts/assets.sha256` for an independent media check. The full `npm test` also decodes the packets, compares per-player counts and verifies the staged bundle against the committed one. After an intentional renderer change, inspect it locally, then use `npm run sync && npm test` to refresh only the six compiled files. If replacing static assets, update them in the repository root, rebuild and run `npm test -- --refresh-assets`. Review the checksum diff before committing. Never accept a mismatch merely to make a test pass.

## 2. Reconstruct and export the two enhanced frames

The [processing directory](../src/Astra-Court/processing/) contains the C++ solvers, registered input buffers, segmentation masks, camera centres, fused texture atlases and reference meshes. Frame numbers start at zero. At 25 fps, frames 170 and 475 correspond to 6.80 and 19.00 seconds. The fixtures cover all ten players at both instants.

```sh
npm run test:meshes
node src/Astra-Court/processing/astra-team-geo/export.cjs
cmp data/170.glb src/Astra-Court/processing/astra-team-geo/170.glb
cmp data/475.glb src/Astra-Court/processing/astra-team-geo/475.glb
node src/Astra-Court/pack.cjs
diff -qr data src/Astra-Court/site/data
```

The test needs clang++ with C++17. It compiles in a temporary directory and compares all 20 results byte for byte. White #9 uses trim 0.085 and bias 1. The exporter reads the saved meshes, checks a Three.js round trip and rewrites the two research copies. Packing needs FFmpeg and cwebp. It skips WebPs newer than their inputs. Touch the two sets of `hybrid*.jpg` files in `astra-sr-v1` and `astra-team-sr` before packing to force a new encode. Exact floating-point or codec bytes can vary with architecture and toolchain. The reference run used Apple silicon and Apple clang 21.

## 3. Repeat the White #9 study

Follow the [Python 3.12 instructions](../src/Astra-Lab/pose-study/README.md) using [pinned dependencies](../requirements-pose.txt). The default path starts with the saved multiview tracks and Camera 01 detections. It regenerates the baseline joint locations, fits one skeleton over the sequence and measures both against the same observations. Compare the regenerated report with `cmp src/Astra-Lab/pose-study/White-9.html pose-study/index.html`.

The [phone PDF](../pose-study/white-9.pdf) and [interactive study](https://elcronos.github.io/astra-court/pose-study/) report the original evaluation. A new Apple Vision detection run requires macOS and Camera 01. A new render can change raster pixels between browsers. The projected joint and mask metrics are proxies, not human annotations.

## 4. Repack motion and photographic detail

The optional [reconstruction release](https://github.com/elcronos/astra-court/releases/tag/reconstruction-v1) holds large generated outputs outside Git. Allow several gigabytes of scratch space. The first archive contains the standalone Astra World viewer and 700 high-resolution frame packets. The second holds earlier interactive exports, short films and reduced camera clips. Download only the archive you need. With GitHub CLI, unzip and shasum installed, restore both as follows.

```sh
mkdir -p archives
gh release download reconstruction-v1 --repo elcronos/astra-court -D archives -p '*.zip'
(cd archives && shasum -a 256 -c ../docs/archives.sha256)
unzip -n archives/astra-world-hq.zip 'world/frames-hq/*.js' -d src
unzip -n archives/earlier-demos.zip 'depth/media/*.mp4' -d src
```

The two special packets already in Git are preserved by `-n`. For standalone viewing extract an entire ZIP in a separate directory and keep its folder structure. To repack the current viewer, first build the stage, then install clang++, pkg-config, libwebp and libturbojpeg and run the following.

```sh
(cd src/Astra-Court/motion && node pack.cjs && node verify.cjs)
(cd src/Astra-Court/detail && bash compile.sh && node pack.cjs && node verify.cjs)
npm test
```

This uses the saved colour codebook. See [motion](../src/Astra-Court/motion/README.md), [detail](../src/Astra-Court/detail/README.md) and [pose-normalised fusion](../src/Astra-Lab/fusion/README.md) for the encoding choices and sample runs. The scripts work in the staged site. Save experimental packets before the next build.

## 5. Research inputs for earlier stages

These are historical authoring scripts. They assume POSIX tools and some macOS paths under `/tmp`. The full detection and reconstruction chain has not been replayed from raw recordings in a clean environment. Use a fresh scratch environment for those stages. Full source recordings, model weights, downloaded press photographs, raw third-party avatar packs, local environments and private caches are excluded.

1. **Cameras.** Get Long360 from [AVS-VRU Basketball](https://huggingface.co/datasets/BestWJH/VRU_Basketball). The [range helpers](../src/depth/sources/) assume the original ZIP layout and a server supporting byte ranges. Copy the three Python files to a fresh `/tmp/long-inspect`, run `python3 setup_ranges.py long360`, `python3 convert.py`, then `python3 many.py 0 3 6 9 12 15 18 21 24 27 30 33` there. Install curl, NumPy and SciPy first. Keep Camera 01 separate for evaluation.
2. **Tracks.** [Tracking notes](../src/depth/README.md) explain court alignment, detections, jersey assignment, interpolation, smoothing and ball fitting. The saved `src/depth/longtrack.npz`, `long-replay.json` and `src/world/officials.npz` permit reuse of the original estimates. For the officials pass place a copy of the latter at `/tmp/officials/officials.npz` to skip redetection.
3. **Surfaces.** Follow [World](../src/world/README.md) from `src/` for crop calibration, surface fitting and projection matrices. Use [optics](../src/Astra-Court/optics/README.md) for the camera 30 recording. Intermediate camera crops consume substantial disk space. Recreate all caches if calibration changes.
4. **Masks and colour.** See [team segmentation](../src/Astra-Court/processing/astra-team-seg/README.md), [White #9](../src/Astra-Court/processing/astra-mask-yolo/README.md) and [multi-frame texture recovery](../src/Astra-Court/processing/astra-team-sr/pipeline/README.md). Before copying scripts to scratch folders, run `export ASTRA_WORLD="$PWD/src/world"` at the repository root. The original runs used external YOLO, SAM and ONNX models. Use the saved masks and hybrid atlases for the verified path in section 2.
5. **Articulation.** The processed Lab body and skin maps are in `lab/`. To regenerate them, obtain the [MakeHuman](https://github.com/makehumancommunity/makehuman) base mesh, skeleton, weights and targets and [Aksel](https://static.makehumancommunity.org/assets/assetpacks/skins02.html) diffuse and relief maps. Place the nine files named in [inputs.sha256](../src/Astra-Lab/base/inputs.sha256) under `src/Astra-Lab/base/`. In that directory run `shasum -a 256 -c inputs.sha256`, `python3 prepare.py` and `node maps.cjs`. Inspect the [kit](../src/Astra-Lab/kit/README.md) separately from the [jersey study](../src/Astra-White9/README.md).

## 6. Publishing

This repository currently serves GitHub Pages from the root of `main`. The relative URLs assume that Court, Lab and their sibling data directories remain together. Publish only intentional source and runtime changes. A branch push does not replace the public replay. Use the [read-only CI workflow](../.github/workflows/verify.yml) and the local browser test before merging. Check the deployed replay, Lab and pose report after the Pages build completes.

All processed basketball material and archives share the [source attribution and scope](../README.md#credits-and-use).
