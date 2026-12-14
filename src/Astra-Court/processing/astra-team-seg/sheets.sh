set -e
for n in 170 475; do
  if ! test -f "$n.rgb"; then
    for i in $(seq 0 3 33); do
      ffmpeg -loglevel error -i /tmp/worldhd/v$i/$n.jpg -vf "crop=1440:384:160:0" -pix_fmt rgb24 -f rawvideo - | cat >> "$n.rgb"
    done
  fi
  if ! test -f "$n-9.bin"; then continue; fi
  cat "$n"-[1-9].bin > "$n.msk"
  ffmpeg -loglevel error -y -f rawvideo -pixel_format gray -s 160x384 -i "$n.msk" -filter_complex "tile=12x9,format=gray,scale=960:1728" -frames:v 1 "$n-mask.png"
done
