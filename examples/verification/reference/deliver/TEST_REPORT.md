# TEST_REPORT — Tallyboard

Result: **PASS** (0 errors, 0 warnings)

## Checks

- Audio mode: **effects** (voice-over off, effects on, music never)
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

- 16:9: `out/promo-16x9.mp4` · 1920×1080 · 30.0 fps · 10.048 s · audio aac · mean -25.9 dB · 2.9 MB

### Transitions measured in the 16:9 file

| Into | At | Planned | Observed | OK |
|---|---|---|---|---|
| s02 | 2.4 s | fade | dissolve | yes |
| s03 | 4.8 s | wipe left | wipe-left | yes |
| s04 | 7.0 s | dip black | dip-black | yes |

### Reference transitions in the film

| Reference | Measured | Scene | Observed | OK |
|---|---|---|---|---|
| T01 | dissolve | s02 | dissolve | yes |
| T02 | wipe-left | s03 | wipe-left | yes |
| T03 | dip-black | s04 | dip-black | yes |

Narration: 0 lines via none

## Issues

- none

## Stills for review

- 16:9: `qa/frames/16x9` (8 frames)
