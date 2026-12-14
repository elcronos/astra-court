#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p frames
node capture.cjs
ffmpeg -y -hide_banner -loglevel error -framerate 25 -i frames/%03d.jpg -i /tmp/world/score.wav -t 19 -map 0:v -map 1:a -vf 'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709' -colorspace bt709 -color_primaries bt709 -color_trc bt709 -pix_fmt yuv420p -c:v libx264 -preset medium -threads 6 -crf 16 -maxrate 25M -bufsize 38M -af 'afade=t=in:d=0.15,afade=t=out:st=16.4:d=2.5' -c:a aac -b:a 192k -movflags +faststart -metadata title="Astra Court • Interactive basketball replay" -metadata comment="Adapted from AVS-VRU Basketball, Long360, Jiahao Wu et al. https://huggingface.co/datasets/BestWJH/VRU_Basketball CC BY 4.0 https://creativecommons.org/licenses/by/4.0/. Calibrated recording, enhancement, 3D reconstruction, interactive camera moves and original synthesized score." preview.mp4
ffmpeg -v error -xerror -i preview.mp4 -f null -
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of json preview.mp4
mv preview.mp4 ../Astra-Court-LinkedIn.mp4
