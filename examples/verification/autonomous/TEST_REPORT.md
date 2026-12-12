# TEST_REPORT — Tallyboard

Result: **PASS** (0 errors, 0 warnings)

## Checks

- Audio mode: **voiceover** (voice-over on, effects on, music never)
- Render produced each requested file; audio stream present for voice-over/effects, absent (or verified digital silence) for silent
- Resolution, frame rate and duration match render-config.json
- Full decode pass without errors; no black stretch over 1 s; frozen stretches reported
- Scene timing adds up; no scene under 0.5 s
- Narration: every line rendered, inside its scene, no overlaps
- Audio present; mix contains only library effects, voice and (optional) non-melodic ambience
- Near-silence wherever no cue or line is sounding, in the master and in each encoded file: no background music, no bed, and no speech in effects-only mode
- Every scene animates (start / middle / end frames differ beyond camera drift) and none is empty
- Each planned transition is measured in the encoded file at its planned time (cut, fade, wipe direction, dip colour)
- Mode B: every measured reference transition is visible in the film
- Two stills per scene exported for visual review (text overflow, layout)

## Files

- 16:9: `out/promo-16x9.mp4` · 1920×1080 · 30.0 fps · 15.552 s · audio aac · mean -22.3 dB · 4.3 MB
- store-portrait: `out/promo-store-portrait.mp4` · 886×1920 · 30.0 fps · 15.552 s · audio aac · mean -22.3 dB · 3.5 MB

### Transitions measured in the 16:9 file

| Into | At | Planned | Observed | OK |
|---|---|---|---|---|
| title | 2.5 s | fade | dissolve | yes |
| screen | 5.0 s | push left | dissolve | yes |
| flow | 8.5 s | wipe right | wipe-right | yes |
| lockup | 12.0 s | dip black | dip-black | yes |

Narration: 3 lines via say

## Issues

- none

## Stills for review

- 16:9: `qa/frames/16x9` (10 frames)
- store-portrait: `qa/frames/store-portrait` (10 frames)
