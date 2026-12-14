set -e
n=$1; shift
ids=''
for cam in "$@"; do
  ids="${ids}eq(n\,$(((${cam%:*} - 1)*12 + ${cam#*:}/3)))+"
done
f="select=${ids%+},tile=${#}x1"
ffmpeg -loglevel error -y -f rawvideo -pixel_format rgb24 -s 160x384 -i "$n.ordered" -f rawvideo -pixel_format gray -s 160x384 -i "$n.msk" -filter_complex "[0:v]$f[top];[1:v]$f[base];[top][base]vstack" -frames:v 1 inspect.png
