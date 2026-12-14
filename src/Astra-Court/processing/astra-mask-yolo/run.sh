#!/bin/zsh
set -e
cd "$(dirname "$0")"
P=${YOLO_PYTHON:-python3}
for m in s m; do
  [[ -s yolo11${m}-seg.pt ]] || curl -LfSs https://github.com/ultralytics/assets/releases/download/v8.3.0/yolo11${m}-seg.pt -o yolo11${m}-seg.pt
done
shasum -a 256 -c weights.sha256
"${CV_PYTHON:-python3}" prep.py
"$P" native.py >native.log
"$P" detect.py yolo11m-seg.pt 896 cpu m >m.log
"$P" detect.py yolo11s-seg.pt 768 cpu s >s.log
for a in 'm 640 ms640' 'm 960 ms960' 's 1024 ss1024' 'm 1152 ms1152'; do
  set -- ${=a}
  "$P" detect_ms.py yolo11${1}-seg.pt $2 cpu $3 > "$3.log"
done
"${CV_PYTHON:-python3}" aggregate.py >assign.log
for n in 170 475; do
 cp newmask$n.bin mask$n.bin
 cp newmask2x$n.bin mask2x$n.bin
 ffmpeg -v error -i /tmp/astra-sr-v1/atlas$n.jpg -vf scale=640:1152 -frames:v 1 -y src$n.png
 ffmpeg -y -loglevel error -i src$n.png -i preview$n.png -filter_complex '[0]format=gbrp[c];[1]format=gbrp[m];[c][m]blend=all_mode=multiply,format=rgb24' -frames:v 1 crop$n.png
done
