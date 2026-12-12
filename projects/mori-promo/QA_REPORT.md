# Mori Promo Film - QA Report

Verified: 2026-08-11

## Source integrity

The five product screens and app icon in `public/` are byte-for-byte copies of
Mori's raw captures and real app icon. SHA-256 comparisons returned `MATCH` for:

- `public/app-screens/today.png`
- `public/app-screens/logged.png`
- `public/app-screens/detail.png`
- `public/app-screens/atlas.png`
- `public/app-screens/sources.png`
- `public/logo/app-logo.png`

Executable source contains no references to the polished ASO poster directory or
the ASO contact-sheet files.

## Rendered deliverables

| File | Dimensions | FPS | Duration | Video | Audio |
| --- | --- | --- | --- | --- | --- |
| `out/mori-promo-landscape-1920x1080.mp4` | 1920x1080 | 60 | 30.058667s | H.264 High | AAC LC, 48 kHz stereo |
| `out/mori-promo-vertical-1080x1920.mp4` | 1080x1920 | 60 | 30.058667s | H.264 High | AAC LC, 48 kHz stereo |
| `out/mori-promo-store-886x1920.mp4` | 886x1920 | 30 | 29.966667s | H.264 High | AAC LC, 48 kHz stereo |
| `out/mori-promo-store-1920x886.mp4` | 1920x886 | 30 | 29.966667s | H.264 High | AAC LC, 48 kHz stereo |

The two App Store files are native-size renders converted with
`scripts/convert_appstore.sh`. They are under the 30-second hard limit, use H.264,
have no alpha channel, and place the MP4 `moov` atom at the start for progressive
playback.

## Voiceover deliverables

| File | Dimensions | FPS | Duration | Video | Audio |
| --- | --- | --- | --- | --- | --- |
| `out/mori-promo-voiceover-landscape-1920x1080.mp4` | 1920x1080 | 60 | 30.000000s | H.264 | AAC, 48 kHz stereo |
| `out/mori-promo-voiceover-vertical-1080x1920.mp4` | 1080x1920 | 60 | 30.000000s | H.264 | AAC, 48 kHz stereo |
| `out/mori-promo-voiceover-store-886x1920.mp4` | 886x1920 | 30 | 29.966667s | H.264 | AAC, 48 kHz stereo |
| `out/mori-promo-voiceover-store-1920x886.mp4` | 1920x886 | 30 | 29.966667s | H.264 | AAC, 48 kHz stereo |

All four voiceover exports preserve the exact encoded video bitstream of their
corresponding SFX-only master; MD5 checks returned `MATCH`. Only the audio stream
was replaced.

## Visual QA

- Rendered and inspected nine scene midpoints in all four compositions.
- Inspected the late source-proof beat separately in all four compositions.
- Inspected frames extracted from the encoded landscape master at 1.5s, 22.5s,
  and 28.5s.
- Corrected the editable-control highlight to surround the real "Adjust estimate"
  UI.
- Corrected the atlas/source headline crossfade so the two messages never overlap.
- Corrected 1920x886 panel sizes and positions so product screens remain fully
  contained in the short landscape canvas.
- Black-frame scans found no full-black segment of 0.1 seconds or longer in any
  final deliverable.

## Playback and audio QA

- Full decode completed without errors for all four final deliverables.
- The SFX-only master measures -24.5 dB mean and -3.7 dB peak, with no clipping.
- The female voiceover mix measures -15.87 LUFS integrated and -1.50 dBTP, with no
  clipping. All nine lines fit their scene windows; the largest pitch-preserving
  tempo correction is 1.11x.
- Every final file contains both a video stream and a stereo audio stream.
- TypeScript passed with `tsc --noEmit`.
- Remotion is pinned to one render worker in this project because auto-concurrency
  caused local Chrome preview-port collisions; the single-worker pipeline completed
  every master successfully.
