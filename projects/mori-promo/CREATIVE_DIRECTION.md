# Mori Promo Film - Creative Direction

## 1. Reference video breakdown

Reference: Google, "Introducing Canvas in Gemini"

Source: https://youtu.be/4Leardp_AGc

The reference is a 60-second, 16:9, 30 fps product film. It uses no explanatory
voiceover. Music, interface sounds, and typography carry the story. The visual
system is a near-black stage with blue and violet edge light, short value phrases,
shallow 3D interface slabs, and cursor-led proof.

### Macro structure

| Time | Movement | Construction and purpose |
| --- | --- | --- |
| 0.0-1.6 | Brand prelude | Gemini's mark and wordmark sit alone on black. A low blue-violet horizon glow gives the frame depth before any UI appears. |
| 1.6-7.0 | Product world | A dark Gemini workspace floats forward as a large perspective slab. The greeting remains legible while the panel rotates through edge-on views, establishing the interface as a physical object. |
| 7.0-10.9 | Promise assembly | "Your AI assistant from Google" fragments and reassembles. Letters disappear behind a moving light flare, then settle into a clean line. The transition turns typography into a reveal mechanism. |
| 10.9-15.7 | Product introduction | "Introducing" resolves to "Canvas in Gemini." A rounded Canvas control grows from the dark stage with an electric edge and tiny particles. The product name receives more screen time than the setup. |
| 15.7-21.9 | First workflow | "From the first..." leads into a prompt pill and a writing canvas. The camera pushes into the prompt, then the resulting document fills the frame. Value text comes first, product proof second. |
| 21.9-31.2 | Editing proof | The camera crops tightly into selected text and compact editing controls. A hand cursor presses real UI. Suggestions appear as luminous floating cards while the document remains visible behind them. |
| 31.2-39.1 | Code transformation | "Turn your concepts into code" is split across successive beats. A prompt becomes code, then a Code/Preview control is clicked. The click supplies a clear cause-and-effect moment. |
| 39.1-47.0 | Breadth montage | Interactive prototypes, documents, timelines, and data examples glide past as layered slabs. The edit accelerates, but each beat still has one central object. |
| 47.0-51.7 | Delight beat | Pixel-art game elements burst into the scene, adding a playful reward after the functional proof. Motion briefly becomes more energetic and spatial. |
| 51.7-60.0 | Brand close | The montage collapses back into the product icon, a final Gemini workspace, and "Try Canvas in Gemini today." Motion slows and the logo receives a clean hold. |

### Motion language

- The edit alternates words and things: a short promise appears, then the real UI
  proves it.
- Interface screens are treated as thin physical slabs using perspective, Y-axis
  turns, push-ins, and soft edge light. There is no literal 3D environment.
- Most entrances combine opacity, scale, and position. Objects settle with a soft
  spring rather than a linear stop.
- Tight crops are purposeful. They isolate the exact control being discussed and
  keep the viewer from scanning an entire interface at once.
- Cursor presses are rare and meaningful. Every click changes visible state.
- Transitions use a moving bloom, an edge-on panel, or a saturated light smear to
  hide the cut.
- The pacing averages one readable beat every 1.5 to 2.5 seconds, then accelerates
  during the breadth montage and exhales on the brand lockup.

### Typography and hierarchy

- Clean geometric sans, medium weight, centered or optically balanced.
- Most frames contain one short sentence. One keyword is blue or violet while the
  rest remains white.
- Text often assembles in clusters rather than simply fading in. Missing letter
  groups and moving flares create anticipation without compromising the final read.
- Product names and verbs receive the strongest color treatment.

### Color, light, and sound

- Background: almost-black with blue-violet horizon light.
- Product slabs: charcoal surfaces with electric blue and violet borders.
- Copy: white with selective blue-violet keywords.
- Lighting is concentrated behind the focal object, never spread evenly across the
  whole frame.
- The soundtrack is music-led and nonverbal. Clicks, whooshes, typing pulses, and
  small chimes make visible interactions feel physical.

### Why the reference works

The film does not narrate features in a list. It makes each promise, proves it with
one real interaction, and moves on before the interface becomes visually dense. The
dark stage creates continuity across many different screens, while consistent edge
light and camera perspective make every UI element feel part of one product world.

## 2. Mori application analysis

Mori is an AI macro tracker built around a conversational food journal. A user says
what they ate in ordinary language. Mori estimates the foods and portions, returns
protein, carbohydrates, fat, and calories, and adds the meal to the day.

### Strongest selling points

1. Chat-first logging removes the form-filling friction of conventional trackers.
2. The macro day keeps protein, carbs, and fat visible without burying them under a
   calorie-only summary.
3. Estimates remain editable in 15 percent steps, so AI output is not presented as
   false precision.
4. The visual weekly atlas turns food history into a scannable record of real meals.
5. Nutrition-source explanations show how estimates and targets are derived.

### Signature screens

- `logged.png`: strongest cause-and-effect proof. A sentence becomes a logged meal
  with an editorial food image and visible macros.
- `today.png`: the main value screen. It shows the full macro day and the ongoing
  conversation in one place.
- `detail.png`: credibility and control. It exposes the counted foods and the
  adjustment control.
- `atlas.png`: the product's most differentiated browsing view and the best breadth
  reveal.
- `sources.png`: trust proof, used briefly and only when the copy discusses how the
  numbers are produced.

### Best story order

Say what you ate. See it become a meal. Watch the macro day update. Adjust the
estimate when needed. Revisit every meal in the atlas. End on Mori as the calm place
where macros are remembered.

## 3. Creative direction

### Concept

"Macros, remembered."

Mori's warm paper interface moves through the reference video's dark cinematic
world. The contrast is deliberate: the stage borrows Google's black, electric edge
light, and floating-panel grammar, while the product itself remains completely Mori.
No ASO poster art is used. Every product surface is a raw in-app capture.

### Palette

- Stage black: `#050605`
- Raised charcoal: `#141613`
- Mori paper: `#F8F6EF`
- Mori lime: `#BBED49`
- Protein blue: `#566BEA`
- Fat coral: `#ED6C41`
- Primary text: `#F7F6F1`
- Secondary text: `#A7A79F`

### Typography

Inter is used for both display and support copy. Headlines are heavy and compact;
labels are uppercase with generous tracking. Kinetic word clusters echo the
reference, but Mori's copy stays direct and human.

### Camera and motion

- Spring-led entrances with restrained overshoot.
- Slow idle drift on every product panel.
- Shallow CSS perspective for slabs and phone screens.
- Macro-colored edge light replaces the reference's Gemini gradient.
- Bloom and whoosh transitions bridge major state changes.
- One cursor click opens the detail screen, creating a clear interaction payoff.
- Numeric animation uses only values already visible in the raw screenshots.

### Sound

A natural female voiceover now leads the film with a polished product-feature
cadence: warm, composed, confident, and quietly commanding. The `coral` voice from
OpenAI `gpt-audio` is used through OpenRouter. Delivery remains conversational,
with crisp diction, restrained emphasis, and no theatrical pauses.

The narration is deliberately compact and scene-matched: "Meet Mori. Macros,
remembered"; "Log a meal in one sentence"; "Mori turns it into clear macros";
"Review every estimate. Adjust anything"; "Then see your complete macro day";
"Track protein, carbs, and fat as your day unfolds"; "See your week, with every
number clearly sourced"; "Describe. Adjust. Remember"; and "Mori. Macros, in
focus."

Mapped UI sounds remain beneath the voice at reduced level: typing for the meal
sentence, a click on the meal card, data ticks for macro calculation, whooshes for
panel moves, and a chime/sparkle for the final lockup. The final mix is normalized
to a product-video target of -16 LUFS with a -1.5 dBTP ceiling.

## 4. Storyboard

| Scene | Time | Purpose and on-screen text | Product and motion | Sound |
| --- | --- | --- | --- | --- |
| 1. Brand hook | 0.0-3.0 | Mori mark, then "Macros, remembered." | Logo settles over a black horizon. The line assembles word by word; lime light travels behind the keyword. | Low rise, soft type pulses, logo pop. |
| 2. Natural input | 3.0-6.0 | "Tell Mori what you ate." | A glowing prompt pill types "2 eggs, sourdough, black coffee." The raw logged screen waits as a tilted slab behind it. | Typing train, subtle panel whoosh. |
| 3. Cause and effect | 6.0-8.5 | "One sentence. One logged meal." | The raw logged screen moves to center. A hand cursor presses the real meal card and the camera dives through a lime bloom. | Click, confirmation pop, whoosh. |
| 4. Editable detail | 8.5-11.5 | "Every number stays editable." | The raw detail screen rises. Real values 26g, 83g, 9g, and 508 kcal appear as a compact proof row. The adjustment control receives a light pulse. | Data ticks, four restrained pops. |
| 5. Macro-day promise | 11.5-14.5 | "From one sentence to a full macro day." | Fragmented kinetic words resolve while protein, carb, and fat bars fill with Mori's real colors. | Whoosh, three fill ticks. |
| 6. Product breadth | 14.5-19.0 | "Track the whole day." | Raw today, logged, and detail screens orbit in shallow 3D. The front screen stays largest and fully readable. | Card fan, soft edge-light shimmer. |
| 7. Weekly memory | 19.0-24.0 | "See the week, at a glance." and "Know where the numbers come from." | The raw atlas expands into the hero. The sources screen glides in as a secondary slab before the atlas returns to front. | Two whooshes, source-card pop. |
| 8. Value rhythm | 24.0-27.0 | "Describe. Adjust. Remember." | Each verb lands on a separate beat in blue, coral, and lime. Small raw-screen slabs pass behind the line. | Three synchronized pops. |
| 9. Brand close | 27.0-30.0 | "Mori" / "AI Macro & Calories" / "Your macros, in focus." | App icon settles center, emits a restrained lime halo, and resolves into the final lockup with a long clean hold. | Sparkle, warm chime, ambient fade. |

## 5. Production plan

### Project structure

- `src/theme.ts`: Mori palette, raw screen map, logo, and 30-second timing.
- `src/components/NeonStage.tsx`: reference-inspired black stage and edge lights.
- `src/components/ScreenPanel.tsx`: reusable shallow-3D raw screenshot slab.
- `src/components/MacroBars.tsx`: real macro proof using Mori colors.
- `src/scenes/S1_*.tsx` through `S9_*.tsx`: orientation-aware scene modules.
- `scripts/build_audio.py`: scene-timed female voiceover, SFX, and ambient master.
- `scripts/mux_voiceover.sh`: lossless picture remux for all four voiceover editions.
- `public/app-screens`: raw app captures only.
- `public/logo`: Mori app icon.
- `out`: final renders and QA stills.

### Deliverables

- 1920x1080, 60 fps landscape master for YouTube and web.
- 1080x1920, 60 fps vertical master for Reels, Shorts, and Stories.
- 886x1920 and 1920x886 native App Store-size masters, converted to 30 fps H.264
  while preserving the exact 30-second timeline.
- Separate voiceover editions of all four formats, while preserving the SFX-only
  originals.

### Verification

- TypeScript must pass with no errors.
- Stills will be rendered at every scene midpoint in landscape, vertical, and the
  two narrow/short App Store compositions.
- Contact sheets will be inspected for clipping, overlap, unreadable text, and UI
  contradictions.
- Final files will be checked with `ffprobe` for codec, dimensions, frame rate,
  duration, audio, and fast-start playback suitability.
- Frame extraction and black-frame detection will confirm that the visual track is
  populated from beginning to end.
