#!/usr/bin/env bash
# Previa 1080x1920 30fps: une los clips en orden; los SOBRE-CAMARA van sobre un recuadro gris "CÁMARA"
# (quita el negro con colorkey, como en CapCut). Requiere ffmpeg.
# Uso: tools-shared/previa.sh videos/<proyecto> <prefijo>
set -e
R="$1/renders"; PRE="$2"; T="$R/_prev"; mkdir -p "$T"
FONT=$(fc-match -f '%{file}' 'DejaVu Sans:bold' 2>/dev/null || true)
DT=""; [ -n "$FONT" ] && DT=",drawtext=fontfile=$FONT:text='CÁMARA':fontcolor=#9a9a9a:fontsize=64:x=(w-text_w)/2:y=920"
i=0; list="$T/list.txt"; : > "$list"
for f in $(ls "$R/$PRE"-0*.mp4 | sort); do
  i=$((i+1)); o="$T/seg$i.mp4"
  if [[ $f == *SOBRE-CAMARA* ]]; then
    d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
    ffmpeg -y -loglevel error -f lavfi -i "color=c=#161616:s=1080x1920:r=30:d=$d" -i "$f" -filter_complex \
      "[0:v]drawbox=x=140:y=420:w=800:h=1080:color=#5a5a5a:t=fill$DT[bg];[1:v]scale=1080:1920,fps=30,format=rgba,colorkey=0x000000:0.12:0.06[ov];[bg][ov]overlay=0:0,format=yuv420p[v]" \
      -map "[v]" -map 1:a -c:v libx264 -crf 18 -preset fast -c:a aac -ar 48000 -ac 2 -t "$d" "$o"
  else
    ffmpeg -y -loglevel error -i "$f" -vf "scale=1080:1920,fps=30,format=yuv420p" -c:v libx264 -crf 18 -preset fast -c:a aac -ar 48000 -ac 2 "$o"
  fi
  echo "file '$(cd "$(dirname "$o")" && pwd)/$(basename "$o")'" >> "$list"
done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$list" -c copy "$R/$PRE-PREVIA-completa.mp4"
rm -rf "$T"; echo "$R/$PRE-PREVIA-completa.mp4"
