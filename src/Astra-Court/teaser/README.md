# Astra Court social preview

The 19-second MP4 is a time-controlled capture of the actual viewer with a 4:3 presentation overlay. The camera uses the in-app lens calibration, rig, shaders, meshes and enhanced textures. The original opening clip is cropped using the same video coordinates as the viewer. The score was composed for Astra World in world/sound.py. The final card includes the source and link.

To re-create it, serve the current site with HTTP range support on http://127.0.0.1:54784/. Keep the local viewer build scripts, Playwright, Chrome, esbuild, FFmpeg and /tmp/world/score.wav available. Run bash render.sh from this folder. The script loads an instrumented variant of the viewer only inside the headless browser. It keeps all intermediate JPEGs under frames/ and writes the MP4 one folder above. The finished preview is also available from the viewer’s Share dialog. The capture scripts stay local.

The release file was checked using FFmpeg decoding, FFprobe stream metadata and visual samples in final.jpg. The video follows the White #9 play from 4.80 s, including an estimated perspective from White #6 and the shot at 7.80 s. Reconstructed geometry and texture remain approximate, especially faces and limbs at close range.

Adapted from AVS-VRU Basketball, Long360, Jiahao Wu et al. https://huggingface.co/datasets/BestWJH/VRU_Basketball under Creative Commons Attribution 4.0 https://creativecommons.org/licenses/by/4.0/.
