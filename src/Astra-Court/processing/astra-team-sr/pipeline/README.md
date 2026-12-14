# Team texture reconstruction

This code reproduces super-resolution for rows 1–9 of an existing set of aligned basketball camera crops. The first tile (slot zero, White #9) was processed separately. Each player appears in 12 views per timestamp. Backgrounds and occluders remain in these color images. Use the masks and per-camera visibility logic when projecting them onto geometry.

## Local dependencies

- Node.js with onnxruntime-node 1.23.2, FFmpeg and a C++17 compiler.
- Aligned 2080 × 384 JPEG atlases in `/tmp/worldhd/v{camera}/{frame}.jpg`. Required camera IDs run from 0 to 33 in steps of three. Frames 166–174 and 471–479 are required.
- An existing 4× RGB ONNX model named `/tmp/astra-sr-v1/real4.onnx`, SHA-256 `5518a106453e751655edc12f208973207ab8355d0cafc1816b8a9041b01810dd`. To use another location set ASTRA_MODEL to the absolute model path without the `.onnx` extension.

From the folder containing these scripts, run the following commands on macOS. For another C++ toolchain build msr.cpp with C++17 and threading enabled, placing the executable named msr next to hybrid.cjs.

```sh
npm install
bash build.sh
mkdir -p output
cd output
node ../neural.cjs
node ../hybrid.cjs
node ../verify.cjs
```

Processing skips existing completed JPEGs in the output folder. Use a fresh folder to regenerate all results. The second pass defaults to sigma 0.88 and six iterations, matching the slot-zero method.

## Outputs

- `{frame}-{slot}.jpg` contains twelve 320 × 768 tiles in camera order across four columns and three rows. It uses the center frame alone, running 4× inference on each isolated 160 × 384 crop and then resampling to 2× with Lanczos.
- `hybrid{frame}-{slot}.jpg` uses the same layout. A separate 2× reconstruction uses mirrored padding and motion estimates from four adjacent frames on either side of the center frame. The final blend reduces the neural contribution where the temporal and neural luminance estimates disagree.
- `verify.json` measures the decoded JPEGs against the corresponding native center crop. The test downsamples with a 2 × 2 box filter, samples interior RGB error, and checks all offsets of up to one output pixel in each direction. Low error and zero offset support crop placement and consistency with the original observation. They do not establish how the scene actually looked in unseen detail.

Source footage from [AVS-VRU Basketball, Long360](https://huggingface.co/datasets/BestWJH/VRU_Basketball), Wu et al., [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Crops were aligned by the existing Astra workflow, then enhanced using the methods above.
