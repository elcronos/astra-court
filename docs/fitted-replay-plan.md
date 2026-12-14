# One body per player, many observations per surface

[Baseline 96c9b8c](https://github.com/elcronos/astra-court/tree/96c9b8c3668a503d5d9083bd00e6d331d62d151e) · [Camera 01 benchmark](https://elcronos.github.io/astra-court/lab/bench/) · [White #9 pose study](https://elcronos.github.io/astra-court/pose-study/)

## What the viewer should be able to do

Freeze the contested basket at 26.68 s, read Navy #20 and White #23, move behind either player and step through contact. Repeat at 14.68 s with overlapping white jerseys. At 6.80 s follow White #9 from a recorded view to court level and inspect the wrist, fabric and shoulder. Reverse into video, seek elsewhere and repeat. The clip remains interactive over all 28 seconds, ten players, overhead, orbit, follow and estimated eye level. A precomputed camera path alone cannot pass this test.

The two 26.68 s phone images show different amounts of lettering on the same frame. There are two problems to isolate. Capture first displays colours on the mesh, then requests photographic detail after a pause. A sharp number can disappear during this handoff. Separately, even the completed photo pass has finite source pixels and uncertain geometry. Default tiles are 120 × 288 pixels per camera and player. The tracked uniform in Rigged already uses high-resolution prints, but its wrist correction can shorten the forearm and its clothing has fewer subdivisions than the [standalone study](../src/Astra-White9/). Changing screen resolution alone cannot recover an occluded hand.

## Research question

Can one metric body per player with time-varying pose and view-conditioned surface evidence improve close-up consistency relative to frame-local meshes, while keeping camera errors and invented detail visible to the viewer?

- [Sengupta et al., CVPR 2021](https://openaccess.thecvf.com/content/CVPR2021/papers/Sengupta_Probabilistic_3D_Human_Shape_and_Pose_Estimation_From_Multiple_Unconstrained_CVPR_2021_paper.pdf) motivates pooling information about a shared body across poses. The first experiment fits lengths from calibrated landmarks. It does not implement their learned shape distribution.
- [LiveSplats, SIGGRAPH 2025](https://humansensinglab.github.io/basket-multiview/index.html) demonstrates multiview sports reconstruction and novel-view streaming. Treat a dynamic radiance representation as a later appearance baseline, separate from the body and camera estimates.
- [Animatable Gaussians, CVPR 2024](https://animatable-gaussians.github.io/) suggests how to attach learned appearance to a deforming surface. Training and mobile rendering are separate feasibility questions.
- The [volleyball reel](https://www.instagram.com/reel/Dg3nY3jTRuw/) is a useful example of communicating a play. Its output alone cannot identify its renderer, pose solver or reconstruction accuracy.

## First experiment on this branch

| Step | Implementation | Acceptance check |
| --- | --- | --- |
| 1. Freeze the reference | Keep the original Capture, Fusion and Rigged layers. Preserve the held-out images and the seekable camera. Add an explicit Fitted comparison. | An old link still opens the old layer. Changing layers at a fixed time preserves the frame. |
| 2. Estimate shape once | Use the 12 calibrated views and the 700-sample track. For each roster slot compute robust bilateral limb lengths from well-supported frames and regularise against a body prior. Report direct and interpolated frames separately. | One shape per slot. All positions finite. Reproduce the original White #9 fit within serialization precision. Flag inadequate support instead of borrowing a different identity. |
| 3. Fit the whole sequence | Solve for torso position and segment directions with robust joint residuals, acceleration regularisation, floor and ball constraints. Apply joint targets to the skinned body, hands and garment. Do not let a grip heuristic move a solved wrist inside its forearm. | Check world-space bone pivots after retargeting on all 7,000 poses, both arms and both legs. Target zero forearms below 10 cm and under 2 mm length drift after quantisation. Report hand clearance separately. |
| 4. Improve the visible uniform | Reuse the existing front, back and weave maps. Reserve finer panel geometry, seam and binding detail for the inspected athlete. Keep the other nine players at the ordinary mesh budget. | Compare matching front, back and oblique views and review intersections at bent shoulders. Check asset reuse, triangles and redraw cost before promotion. |
| 5. Improve Capture | Test native 160 × 384 camera crops at frames 367 and 667, keep ordinary frames as controls and use the original packet on failure. Check the pause and orbit path for losing already loaded detail. | Verify actual decoded texture dimensions, camera visibility and byte cost on a touch viewport. Compare exactly registered screenshots with and without the extra data. More samples alone are not evidence of more accurate anatomy. |
| 6. Package evidence | Save a phone-readable comparison, timings, test commands and explicit failures. Push the branch separately. | A clean branch checkout rebuilds. The main Pages replay stays intact. |

## Measurement plan and failure criteria

1. **Keep evaluation separate.** Fit with cameras 0, 3, …, 33. Never feed Camera 01 pixels, masks or joints back into the fit. Existing nine selected stills and 228 accepted detection frames are development checks. Reserve another unused camera and preselect time blocks before making a scientific claim. Split by possession or game, since neighbouring frames are correlated.
2. **Measure anatomy and image fit independently.** Compare projected rendered joint centres, forearm length, ankle height, hand-to-ball distance, per-joint acceleration, silhouette IoU and common-mask RGB error. Report per-player and worst cases. The historical White #9 means were 9.56 px for the original rig and 8.39 px for the offline fit. The nine-still Capture IoU of 75.36% exceeds the offline fitted 67.77%. The no-collapse result alone cannot justify replacing Capture.
3. **Separate evidence from sharpness.** Use matched field of view, frame, camera, device pixel ratio, texture readiness and lighting. Inspect mask edges, folds, occluded shoulders, number legibility and floor contact. Compare the direct texture, ordinary blend, native tile, temporal fusion and fitted alternatives. Do not optimise to a sharpened image or use a super-resolved image as its own ground truth.
4. **Check mobile behaviour.** Measure cold start, bytes per inspected frame, time to the first detailed redraw, dropped frames and peak texture residency. Stress rapid scrubbing, reversing the slider, selecting each jersey and cancelling the tour. Test low-memory devices with physical Safari before making mobile speed claims. Keep a working fallback for unavailable optional data.

## Next experiments if the geometry holds up

**A. Refine dense shape and clothing.** Fit a common neutral mesh per track with joint limits, per-view silhouettes, player-occlusion depth tests and fixed topology. Solve pose and body separately from cloth offsets. Maintain a face and hand visibility mask. Use a generic prior where there is no evidence. Choose source images by angle, effective texel resolution, occlusion, blur and exposure. Avoid external likenesses and unlicensed photos.

**B. Recover a material atlas.** Project each accepted frame back to canonical UV coordinates, reject samples behind nearer geometry and retain the source camera, time, angle and confidence of every patch. Correct exposure per camera. Combine aligned observations with robust weights. Compare native data to multiframe super-resolution using a held-out view. Reserve procedural knit, normal and roughness detail for the material layer. A font, inferred crease or generated finger must never count as a measured feature.

**C. Render the transition.** Project the original frame with depth testing at its lens. As the user moves, use the closest supported views, fade into the atlas at disocclusions and keep the rig as a stable fallback. Test temporally filtered, pose-conditioned Gaussian residuals against a texture-only renderer on a short held-out segment. Adopt them only if the image improvement justifies GPU memory, network and popping costs.

**D. Evaluate estimated POV.** Fit the eye point from head landmarks and one body scale. Combine ear and nose direction, motion and ball context. Quantify disagreement by leaving cameras out and perturbing the detected landmarks. Calibrate intervals with a separate instrumented session that includes a head-mounted camera. Report angular error and interval coverage versus confidence. Fall back to a follow camera when direction is unreliable. Head direction alone cannot measure gaze.

**E. Decide what ships.** Run a blinded, paired preference study on held-out views, with geometry and appearance ablations. Promote a layer only if it improves legibility and temporal stability, survives device checks, preserves recorded-lens alignment and discloses inferred content. Otherwise publish the limits and retain the existing default.
