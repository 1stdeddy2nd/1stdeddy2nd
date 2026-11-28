#!/usr/bin/env bash
# Visual QA: two labelled frames per scene, tiled into contact sheets.
# Usage: scripts/qa.sh out/ep01-first-job.mp4
set -euo pipefail
VIDEO="$1"
OUT=out/qa
rm -rf "$OUT" && mkdir -p "$OUT/frames"
npx tsx scripts/qa-sheets.ts | while read -r n a b; do
  for pair in "a:$a" "b:$b"; do
    tag=${pair%%:*}; t=${pair#*:}
    ffmpeg -v error -nostdin -y -ss "$t" -i "$VIDEO" -frames:v 1 \
      -vf "scale=640:-1,drawbox=x=0:y=0:w=150:h=44:color=black@0.7:t=fill,drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='S$n$tag':x=10:y=8:fontsize=28:fontcolor=yellow" \
      "$OUT/frames/$(printf %03d "$n")$tag.jpg"
  done
done
ls "$OUT"/frames/*.jpg > "$OUT/list.txt"
split -l 12 -d "$OUT/list.txt" "$OUT/chunk"
for c in "$OUT"/chunk*; do
  i=${c##*chunk}
  ffmpeg -v error -nostdin -y $(sed 's/^/-i /' "$c" | tr '\n' ' ') \
    -filter_complex "$(n=$(wc -l < "$c"); for k in $(seq 0 $((n-1))); do printf '[%d]' $k; done; printf 'xstack=inputs=%d:layout=' "$(wc -l < "$c")"; awk 'BEGIN{ORS=""} {k=NR-1; c=k%4; r=int(k/4); x=(c==0)?"0":(c==1?"w0":(c==2?"w0+w0":"w0+w0+w0")); y=(r==0)?"0":(r==1?"h0":"h0+h0"); if(NR>1)print "|"; print x"_"y}' "$c"; printf ':fill=black')" \
    "$OUT/sheet$i.jpg"
done
ls "$OUT"/sheet*.jpg
