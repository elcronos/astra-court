# White #9 video super-resolution

This experiment processes nine frames at a time. Each window spans four 25 fps samples on either side of the selected moment. We keep 48 pixels of context on all sides while estimating motion, then remove that border. Each input centre crop exactly matches the original White #9 reference PNG decoded by FFmpeg.

The C++ implementation estimates motion from each neighbouring frame into the centre with a three-level patch search and subpixel Lucas–Kanade refinement using symmetric gradients. Motion discontinuities and unreliable matches reduce the weight of each observation. Each source luminance sample is projected into a 2× grid. Iterative backprojection compares simulated low-resolution observations against measured samples and updates the estimate. The centre frame supplies colour. The model uses a Gaussian point-spread estimate, robust weights and a bound on extreme edge overshoot. It uses no generative prior.

## Outputs

- conservative/v3-170.png, conservative/v3-475.png, conservative/v21-139.png and conservative/v3-416.png use a 0.68 output-pixel Gaussian sigma and five iterations.
- The same filenames beside this README use a sharper 1.10 output-pixel sigma and seven iterations. Their edge contrast is stronger. They can show halos.

## Reproduce

On this Mac, run from this folder with Node.js, FFmpeg and the Command Line Tools installed. Original Long360 MP4s are under /tmp/long-inspect. This study uses the crop coordinates in /tmp/astra-ref-study/refs.json.

```sh
node extract.cjs
bash build.sh
bash all.sh
node secondary.cjs
node control.cjs
```

## Verification

At seven further timestamps we downsampled each window by 2× before reconstructing it. RGB PSNR compares the output with the original centre crop. The time windows are from the same game. One overlaps the 5.56 s trial. The study demonstrates relative performance on synthetically degraded clips and cannot validate previously unseen detail.

| Downsampling | Bicubic enlargement | Conservative 2× | Stronger sharpening | Conservative with nine duplicate centre frames |
| --- | ---: | ---: | ---: | ---: |
| Area | 34.30 | 34.71 | 33.46 | 34.12 |
| Bicubic | 34.17 | 34.52 | 33.13 | 34.25 |

In both tests conservative 2× beat ordinary enlargement in all seven cases. These seven timestamps were used after choosing settings on the first four study frames.

Original source [AVS-VRU Basketball, Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), Wu et al. under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Texture atlases

Run `node atlas.cjs 0.88 6 170 475` after building msr to generate the twelve-view White #9 atlases from the aligned /tmp/worldhd JPEG tiles. The first 160 × 384 tile in each source is isolated before adding a mirrored 48-pixel margin. The outputs atlas170.png and atlas475.png use a 4 × 3 layout of 320 × 768 crops in left-to-right, top-to-bottom order, camera IDs 0, 3, 6, …, 33. Each atlas uses 0.88 output pixels for Gaussian sigma and six backprojection iterations. Reuse visibility checks in the renderer, as individual views may show other players or obstructions. The four native-video crops and downsampled test scores above use separate settings.

Each atlas was checked against the exact uncompressed output and each tile checked for shifts against the corresponding aligned centre frame. The pixel errors for the nine tested offsets had a minimum at zero offset in all 24 cases. Raw logs are in atlas.log.
