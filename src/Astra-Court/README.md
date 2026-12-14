# Astra Court build notes

For the current viewer build and tests, follow the [root quick start](../../README.md). The following authoring notes assume a working directory of `src/` after `npm run build`. All generated output under `src/Astra-Court/site/` is temporary. The offline texture and motion stages additionally require FFmpeg and cwebp.

- `ASTRA_WORK="$PWD/Astra-Court/processing" node Astra-Court/pack.cjs` uses the saved fitted meshes, segmentation maps and hybrid texture atlases. Camera and pose metadata come from depth/ and world/frames-hq/.
- Rebuild the rectified video, motion packets and detail packets as described in `optics/README.md`, `motion/README.md` and `detail/README.md`. Run `node Astra-Court/tracks.cjs` to rebuild 700 frames of camera and ball targets. The deployed media and stream packets are already built.
- `node Astra-Court/build.cjs` bundles viewer.js with the renderer components in world/. The generated JS and Three.js notice, HTML, CSS, mark, .nojekyll, README and data folder belong in site/.
- The court WebPs are derived from world/*.jpg by cwebp with a proportional resize. Floor width is 1728 at quality 91, the four grandstands are 1792 at quality 74, and basketPrint is 1024 at quality 84.
- With the local server running, use `node Astra-Court/test-replay.cjs`, `node Astra-Court/roster.cjs`, `node Astra-Court/play-through.cjs` and `node Astra-Court/phone-check.cjs`. Run test-replay.cjs with TOUR=1 for the guided tour. Each accepts a site URL. To regenerate the social preview card use `node Astra-Court/cover.cjs`. The MP4 was rendered using the scripts in `teaser/`.
- Public assets, including the MP4 and share preview image, live in site/. The LinkedIn text is a draft stored locally as LinkedIn.txt.

## Offline reconstruction

The processing folder contains the nine-player segmentation and enhancement scripts alongside the finished inputs for all ten athletes. Regenerating these inputs from scratch requires the original calibrated capture caches and model weights. The per-stage README files document those dependencies. The .glb exports are included for convenience. Mesh authoring uses the same coordinate frame as Astra World.

- `astra-team-seg/` contains model inference, occlusion exclusions, the mask audit, two view sheets and one confidence stack per player per moment.
- `astra-team-sr/` contains neural and temporal reconstruction code in pipeline/, plus the hybrid atlases used here.
- `astra-team-geo/` contains pose-constrained reconstruction, shoe landmarks, surface fitting measurements, and GLB export and preview scripts. To rebuild with the original caches use build.cjs, check.cjs and export.cjs, setting MASK_DIR and WHITE_GEO to point at the saved masks and existing White #9 geometry.
- `astra-mask-geo/`, `astra-sr-v1/` and `astra-seg/` hold the earlier White #9 inputs at both moments.

Silhouette agreement was measured on the same 197 accepted observations that guided fitting. Mean IoU for the nine added players rose from 0.7695 to 0.8855. The metric measures agreement with the segmentation model, without independent ground truth. Hands, faces, feet and arm-to-torso gaps remain uncertain. These surfaces are intended for visualisation and may have non-manifold edges. The two still moments cannot be interpolated as an animated character rig.
