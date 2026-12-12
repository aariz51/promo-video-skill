# Mori — Launch Film

A 30-second launch film for **Mori Macro**, built in [Remotion](https://remotion.dev)
in the motion language of a reference video, with an AI voiceover and mapped sound
design, rendered for social, web and the App Store.

Reference: *"Best SaaS Product Demo Video | Teamble"* — https://youtu.be/xNUx-rMGvvw
Full breakdown, creative direction and storyboard: **[CREATIVE_DIRECTION.md](CREATIVE_DIRECTION.md)**

## Deliverables

| File | Size | Use |
| --- | --- | --- |
| `out/mori-launch-vertical-1080x1920.mp4` | 1080×1920 @60fps | Reels · TikTok · Shorts · Stories |
| `out/mori-launch-landscape-1920x1080.mp4` | 1920×1080 @60fps | YouTube · site hero |
| `out/appstore-preview-886x1920-30fps.mp4` | 886×1920 @30fps | App Store App Preview (portrait) |
| `out/appstore-preview-1920x886-30fps.mp4` | 1920×886 @30fps | App Store App Preview (landscape) |

All four are the same 1800-frame film sharing one frame-locked audio master; each
scene is orientation-aware rather than re-laid-out per size.

The film is authored at **exactly 30.0s**, which is already inside the App Preview
limit — so the store cuts are native renders at the exact device sizes plus an
fps conversion. Nothing is trimmed, sped up, letterboxed or stretched.

## Build

```bash
npm install                 # or reuse a sibling project's node_modules
export OPENROUTER_API_KEY="sk-or-v1-..."
npm run audio               # VO (gpt-audio, voice "coral") + SFX → two masters
npm run render:all          # all four orientations
npm run appstore            # 30fps App Store previews
npm run dev                 # Remotion Studio, to scrub and iterate
npm run typecheck
```

`npm run audio` writes two masters into `public/audio`:

- `master.wav` — voiceover + sound design (what the film uses)
- `master-sfx-only.wav` — typography-only cut, for muted autoplay feeds

To ship the silent cut, point `AUDIO_SRC` in `src/theme.ts` at
`audio/master-sfx-only.wav` and re-render. Setting it to `null` previews silently.

## Assets

Every pixel of product UI in the film comes from a real capture of the app —
`public/app-screens` (today · logged · detail · atlas · sources) and
`public/logo/app-logo.png`. `src/components/Crop.tsx` carries the measured regions
so scenes can show *one card or one row* out of a full-screen capture, which is
how the reference keeps a dense product legible at speed.

No paywall, onboarding or questionnaire screen appears anywhere in the film, and
every number on screen is the app's own: 17g/26g/11g and 276 kcal for the logged
breakfast, 26g/83g/9g and 508 kcal on the meal detail, 52g/144g/15g and 909 kcal
for the macro day.

## Layout

```
src/
├── theme.ts          Mori palette, the 13-scene timing map, screen paths
├── fonts.ts          Inter (display + chrome)
├── Root.tsx          four compositions
├── Film.tsx          thirteen sequences + the audio master
├── animations/       springs, easings, frame-derived motion helpers
├── components/
│   ├── Stage.tsx     the two-stage system (paper / night) and its drifting blooms
│   ├── Type.tsx      TypeOn · WordAppend · SwapLine — the typographic devices
│   ├── StrokePill    a hairline that draws and closes into a pill
│   ├── Ripples       concentric rounded-rect sonar
│   ├── Slab.tsx      CSS-perspective screenshot slabs
│   ├── UICard.tsx    floating cards, and rows that push the card's height
│   ├── Crop.tsx      measured regions of the real captures
│   ├── Macro.tsx     P/C/F chips, bars, and the number ticker
│   ├── Cursor.tsx    the hand cursor, re-inked to Mori
│   └── MoriMark.tsx  the app mark
└── scenes/           S1_Prelude … S13_Lockup
```
