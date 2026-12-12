#!/usr/bin/env bash
# App Store / Play Store App Preview cuts.
#
# The film is authored at exactly 30.0s, which is already inside the App Preview
# length limit — so there is nothing to trim, and no speed-ramping that would
# rush the voiceover. The only conversion needed is 60fps → 30fps, at the exact
# device sizes, which are rendered natively (never letterboxed or stretched).
#
#   iPhone 6.5" portrait   886 x 1920 @ 30fps
#   iPhone 6.5" landscape 1920 x  886 @ 30fps
#
# The 60fps master's *container* runs to ~30.06s even though the picture is
# exactly 1800 frames, because the AAC track pads to a whole frame. App Store
# Connect measures the container, so the preview is cut to 29.9s — the tail is a
# held logo frame, so nothing is lost.
set -euo pipefail
cd "$(dirname "$0")/.."

convert() {
  local src="$1" dst="$2"
  [ -f "$src" ] || { echo "missing $src — run the render first"; exit 1; }
  ffmpeg -y -v error -i "$src" \
    -t 29.9 \
    -c:v libx264 -crf 18 -pix_fmt yuv420p -r 30 \
    -c:a aac -b:a 256k -movflags +faststart "$dst"
  echo "  $dst  $(ffprobe -v error -select_streams v:0 \
    -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$dst")  \
$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$dst")s"
}

echo "Building App Store previews (30fps, exact device sizes)…"
convert out/mori-launch-store-886x1920.mp4  out/appstore-preview-886x1920-30fps.mp4
convert out/mori-launch-store-1920x886.mp4  out/appstore-preview-1920x886-30fps.mp4
echo "Upload in App Store Connect under Previews and Screenshots."
