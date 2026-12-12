#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
AUDIO="$ROOT/public/audio/master-voiceover.wav"
OUT="$ROOT/out"

if [[ ! -f "$AUDIO" ]]; then
  echo "Missing $AUDIO. Run scripts/build_audio.py first." >&2
  exit 1
fi

mux() {
  local picture="$1"
  local output="$2"
  local duration="$3"

  ffmpeg -hide_banner -loglevel error -y \
    -i "$picture" -i "$AUDIO" \
    -map 0:v:0 -map 1:a:0 \
    -c:v copy -c:a aac -b:a 256k \
    -t "$duration" -movflags +faststart \
    "$output"
}

mux \
  "$OUT/mori-promo-landscape-1920x1080.mp4" \
  "$OUT/mori-promo-voiceover-landscape-1920x1080.mp4" \
  "30.000000"

mux \
  "$OUT/mori-promo-vertical-1080x1920.mp4" \
  "$OUT/mori-promo-voiceover-vertical-1080x1920.mp4" \
  "30.000000"

mux \
  "$OUT/mori-promo-store-886x1920.mp4" \
  "$OUT/mori-promo-voiceover-store-886x1920.mp4" \
  "29.966667"

mux \
  "$OUT/mori-promo-store-1920x886.mp4" \
  "$OUT/mori-promo-voiceover-store-1920x886.mp4" \
  "29.966667"

echo "Voiceover editions written to $OUT"
