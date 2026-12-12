# Mori — Launch Film · QA Report

Checked frame by frame across both orientations, plus the audio master and the
final encodes. Everything below was verified against rendered output, not against
the source that produced it.

## Timing and encode

| Check | Result |
| --- | --- |
| Authored length | 1800 frames @ 60fps = **30.000s** |
| Rendered length (vertical) | 30.06s container, 1800 video frames |
| Blank/dropped frames at the 13 scene cuts | **none** — sampled the frame before, on, and after every boundary; all 40 have real tonal range |
| Audio/video sync in the final encode | **0.0s** offset (envelope cross-correlation against the master, ±1s search) |
| App Store length limit (≤30s) | met — see below |

**One catch worth recording.** The picture is exactly 1800 frames, but the *container*
runs to 30.059s because the AAC track pads to a whole frame — and App Store Connect
measures the container, so the first previews came out at 30.067s and would have been
rejected. The conversion now cuts at 29.9s; the tail is a held logo frame, so nothing
is lost. Both previews are 897 frames @ 30fps = **29.900s**.

## Audio

| Check | Result |
| --- | --- |
| Master duration | 30.00s, both masters |
| Peak | −1.0 dBFS (limiter engaged, no clipping) |
| Sync in the landscape encode | **0.0s** offset, checked independently of the vertical |
| Mean | −16.3 dB with voiceover · −19.3 dB SFX-only |
| Voiceover cue accuracy | all **11 lines** land in their window with strong energy (VO isolated by subtracting the SFX-only master) |
| Time-stretch | no line exceeds 1.25× — the read stays calm throughout |

**One real problem found and fixed.** `openai/gpt-audio` intermittently *answers*
a line instead of reading it. "In your own words." came back three times as 9–13
seconds of conversation instead of ~1.3s of speech, and because the builder
time-stretches to fit, that would have silently blown out the mix. The builder now
measures each take against the duration the words warrant and re-requests any that
runs long; the offending line was replaced, and the scene it belonged to is now
carried by sound design alone.

## Typography

The auto-fit uses a width model rather than DOM measurement (Remotion renders
offscreen, where measurement is unreliable). It was **calibrated against rendered
stills**: measured ink extent for "weighing." at Inter 800 came to 4.25em against
a predicted 4.38em — within 3%.

| Issue found | Fix |
| --- | --- |
| Long claims cropped off the left edge in 9:16 | lines now wrap at scene-supplied break points; both rows share one auto-fitted size |
| Same claims cropped in 16:9, where there is no second row | added an explicit "always fit" mode for single-row landscape lines |
| "No weighing / searching / forms" smeared — two different words crossfading in the same spot | "No" is now held still and only the changing word swaps, with the outgoing word fully gone before the next arrives |
| The swapping word sat on a different baseline from "No" (descenders shift a centred box) | both now share one pinned line box |

## Design

| Issue found | Fix |
| --- | --- |
| Paper stage went olive — lime `multiply`-blended over warm paper | paper blooms composite normally, and the three macro hues are balanced so none dominates |
| White type unreadable on the light wash | the full-bleed claims are set in ink, not white |
| Sonar ripples invisible, then a solid slab when strengthened | deeper lime at lower alpha, and a smaller max scale so the rings stay rings rather than frame-wide bands |
| The Today screen dissolved into the stage (cream on cream) | slabs gained a hairline rim as well as a shadow |
| The parent screen was dimmed almost to nothing behind the lift-out | dim reduced to a focus shift, not a blackout |
| The app-icon tile rotated during the "thinking" beat, reading as a tilted icon | the tile holds still; a lime arc orbits it |
| Cursors landed on top of the copy they were pressing | all six repositioned onto empty card area |
| The detail scene showed 26g/83g/9g/508 twice — once in the slab, once in an overlay | overlay removed; the press now produces a "Portion 115%" badge and the counted rows recalculate |
| "One sentence becomes **a sentence**" — the pill's placeholder duplicated its own lead line | the pill starts on the app's own streaming dots and resolves to "Macros." |
| The giant scaled word during the pill blow-out read as an artefact | the label fades before the pill expands |
| Atlas tiles clustered and undersized, label competing with them | elliptical orbit sized to the actual frame, larger tiles at their native crop, soft paper halo behind the label |
| Landscape: pill ran off frame, card collided with the headline, label landed on the slab | per-orientation sizing for S4, S5, S7, S8 and S11 |

## Content rules

- **No paywall, onboarding or questionnaire screen appears anywhere.** Verified
  against every frame; the film draws only on `today`, `logged`, `detail`,
  `atlas` and `sources`.
- **Every number on screen is the app's own**, taken from the supplied captures:
  17g / 26g / 11g and 276 kcal (logged breakfast), 26g / 83g / 9g and 508 kcal
  (meal detail, with the counted foods and their portions), 52g / 144g / 15g
  against 190 / 260 / 75 at 909 kcal (macro day). The Atwater wording is quoted
  from the app's own sources sheet.
- No invented statistics, no "10×" claims, no fabricated reviews or ratings.
- Screenshots are byte-identical to the supplied originals (verified with `cmp`).

## Known limitations

- `node_modules` is a symlink to the sibling `mori-promo` project, which has
  identical dependencies. Run `npm install` if that project is ever removed.
- The bundled SFX are the skill's placeholders. Verify their licensing before
  commercial use, or replace them — the FX timeline is a plain list of
  `(effect, second, volume)` and swaps cleanly.
