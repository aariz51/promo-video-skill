# Mori Promo Film

An original 30-second Mori launch film built from the exact `aariz51/Promo-Video-`
workflow. It translates the motion language of Google's "Introducing Canvas in
Gemini" into Mori's brand without copying its product content.

Only raw in-app captures and the Mori icon are used as product assets. The polished
App Store screenshot posters are intentionally excluded.

## Quick start

```bash
npm install
npm run dev                    # preview in Remotion Studio
```

## Voiceover audio

```bash
source ~/.zshrc
python3 scripts/build_audio.py       # female VO + SFX -> master-voiceover.wav
scripts/mux_voiceover.sh             # preserve picture; create 4 VO editions
```
The voice uses OpenAI `gpt-audio` through OpenRouter with the natural female
`coral` voice. Every line is aligned with `T` in `src/theme.ts`, silence-trimmed,
and fitted with pitch-preserving tempo adjustment capped at 1.18x. The original
SFX-only master remains at `public/audio/master-sfx-only.wav`.

## Render

```bash
npm run render:vertical     # 1080x1920, 60 fps
npm run render:landscape    # 1920x1080, 60 fps
npm run render:store        # 886x1920 native master, 60 fps
npm run render:store-wide   # 1920x886 native master, 60 fps
npm run render:all
npm run appstore:convert    # native App Store files, 30 fps, 29.97 seconds
npm run typecheck
```

All four compositions are the **same film** — every scene is orientation-aware
(`const wide = width > height`) and they share one audio master (timing is frame-locked
in `theme.ts`, so the prebuilt `master.wav` stays in sync).

## Structure

```
src/
├── Root.tsx            # the 4 compositions
├── Film.tsx            # master timeline: <Sequence> per scene + <Audio>
├── theme.ts            # ★ BRAND: colors, fonts, screens map, LOGO, timing (T/dur), AUDIO_SRC
├── fonts.ts            # @font-face wiring (swap the TTFs in public/fonts)
├── scenes/S1..S9.tsx   # the 9 beats — orientation-aware; rewrite copy/screens per app
├── components/         # PhoneFrame, GlassCard, Cursor, Confetti, KineticWords,
│                       #   Bloom, Whoosh, Particles, ScoreRing, ScanButton, FontLoader
└── animations/         # springs.ts, easings.ts, motion.ts — one motion vocabulary
scripts/build_audio.py  # OpenAI female VO + meaningful SFX -> master-voiceover.wav
scripts/mux_voiceover.sh # add the VO master to all 4 preserved picture masters
public/{sfx,fonts}/     # reusable, brand-agnostic
```

## Engineering standards
Latest Remotion, React 19, strict TypeScript, 60fps. All motion is frame-derived
(`useCurrentFrame`, `interpolate`, `spring`, `Easing.bezier`) — no CSS transitions, no
`Math.random()`/`Date.now()` at render (deterministic seeded particles/confetti). Assets via
`staticFile()`. One pre-mixed audio master (avoids multi-clip stutter). See
`../docs/motion-language.md` for the design grammar.

> The shipped scenes are a **worked example** (a warm pregnancy-safety scanner) so there's
> real, premium code to adapt — replace copy, colors, screens, tagline and logo for your app.
