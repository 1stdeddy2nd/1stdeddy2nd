#!/usr/bin/env bash
# Normalize a rendered video's loudness to YouTube's level (-14 LUFS, -1 dBTP) without re-encoding video.
# Usage: scripts/finalize.sh out/a3-ocean.mp4   ->  out/final/a3-ocean.mp4
set -euo pipefail
in="$1"; mkdir -p out/final; out="out/final/$(basename "$in")"
ffmpeg -v error -nostdin -y -i "$in" -c:v copy -af "loudnorm=I=-14:TP=-1:LRA=11" -c:a aac -b:a 192k -ar 48000 "$out"
echo "$out $(ffmpeg -v info -nostdin -i "$out" -af ebur128=framelog=quiet -f null - 2>&1 | grep -E '^\s+I:' | head -1 | xargs)"
