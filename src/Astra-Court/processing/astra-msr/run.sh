#!/bin/bash
set -eo pipefail
p=$1;w=$2;shift 2
./msr $w "$@" < "$p.rgb" | ffmpeg -v error -f rawvideo -pixel_format rgb24 -video_size $((w*2))x$((w*4)) -i - -frames:v 1 -y "$p.png"
