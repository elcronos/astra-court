# Tracked sportswear

`uniform.js` exports `createKit(THREE, scene, playerIndex, detail = false)`. The kit joins the supplied scene immediately. Its `ready` promise resolves once the selected prints and normal map have loaded. Call `update(pose, ball, forward)` before displaying it, with 17 COCO joints as Three vectors in court coordinates in metres. The current fitting derives the garment from joints 5 through 16. The horizontal forward vector is a fallback for ambiguous foot headings. The ball is accepted for integration with the skeletal solver. `dispose()` removes the kit and releases resources, retaining the knit texture until the last kit is freed.

The shoulder and hip axes control twist. The two panels fit the observed shoulder width, converge at the waistband and show directional folds and separate edging. Sleeve cross sections follow the elbow. The shorts, inner liner, socks and shoes follow the estimated leg and ankle orientation. Sole elevation is bounded by floor contact. Shoes and folds are modeled approximations. Exact foot rotation, garment cut, logos and secondary motion cannot be recovered directly from these 17 landmarks.

## Rebuild

Use Node.js with the project's three, esbuild and playwright modules on NODE_PATH. Run these commands in this folder.

- `node make-prints.cjs` copies the three White 9 maps and writes the nine new two-panel WebPs into the public lab/kit folder. Rebuilding the text graphics uses Chrome with PingFang SC on macOS. The browser demo uses prebuilt textures.
- `node check.cjs` checks all 7,000 poses, triangle degeneracy, sole height, draw counts, map availability, redundant updates and weave disposal. Use --short to sample the two main frames.
- `node fit.cjs --all` runs an offscreen Chrome categorical render using the actual skinned mesh for the two key instants from four directions per player. The reported gaps are uncovered samples along expected arm, trunk, neck and leg runs. The skin count is a diagnostic only. Arms and bent knees can naturally cover a shirt or thigh in these views, so the count does not measure cloth intersections.
- `node bodycheck.cjs 0 170` reports the radial distances of skinned vertices from their segment for one player and frame, in millimetres.
- `node visual.cjs` renders eight angles and poses for fitting review to `views.png`.

## Source and rights

The geometry is original procedural work. The prints adapt the [White 9 study](../../Astra-White9/README.md) and its [credit record](../../Astra-White9/LICENSES.md). Team colours, shoe colours and accessory differences were inferred from the local frames and segmented views at 6.80 and 19 seconds of [AVS-VRU Basketball Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), Jiahao Wu et al. via BestWJH, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Jersey labels follow the [game sheet](https://cba.sports.sina.com.cn/look_scores.php?m_id=21289). [Guangzhou Daily](https://huacheng.gz-cmc.com/pages/2023/10/10/SF109055877f43502e534d49bb8cd94e.html) identifies the rear sponsor on the navy uniforms. No press image is embedded. Team and sponsor marks remain with their owners.

The two 1024-pixel colour maps are the front and back for White 9. Nine other players use 1024 × 512 colour maps with the front in the left half and the back in the right half. All ten kits share one 1024-pixel normal map. Each ordinary kit uses six draw calls, five materials or fewer and fewer than 8,400 triangles. The normal map uses linear data and the prints use sRGB.

## Inspected Fitted player

Pass `true` for the fourth argument only for the inspected player. Front and back use 48 × 50 subdivisions, a 1.2 mm liner, bindings, stitching and a raised hem. The rig releases this kit on returning to the court. The detailed kit draws six meshes and uses 27,256 to 27,968 triangles. Run `node src/Astra-Lab/kit/detail-check.cjs` at the repository root to sweep the 7,000 poses. The test checks the print direction, seam and lining geometry. It does not certify that skin and cloth never intersect.
