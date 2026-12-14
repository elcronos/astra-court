#!/bin/bash
set -eo pipefail
mkdir -p conservative
for pair in v3-170:128 v3-475:182 v21-139:164 v3-416:182; do
 p=${pair%:*}
 w=${pair#*:}
 bash run.sh "$p" "$w" 1.10 7
 ./msr "$w" .68 5 < "$p.rgb" | ffmpeg -v error -f rawvideo -pixel_format rgb24 -video_size $((w*2))x$((w*4)) -i - -frames:v 1 -y "conservative/$p.png"
done
