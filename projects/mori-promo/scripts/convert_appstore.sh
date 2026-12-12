#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "$0")/.." && pwd)"
cd "$project_dir"

convert_preview() {
  local source_file="$1"
  local output_file="$2"

  ffmpeg -y \
    -i "$source_file" \
    -t 29.966667 \
    -vf fps=30 \
    -c:v libx264 \
    -preset slow \
    -crf 18 \
    -pix_fmt yuv420p \
    -c:a aac \
    -b:a 256k \
    -movflags +faststart \
    "$output_file"
}

convert_preview \
  "out/mori-promo-store-886x1920-60fps.mp4" \
  "out/mori-promo-store-886x1920.mp4"

convert_preview \
  "out/mori-promo-store-1920x886-60fps.mp4" \
  "out/mori-promo-store-1920x886.mp4"
