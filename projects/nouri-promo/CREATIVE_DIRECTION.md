# Nouri Promo Video - Creative Direction

## 1. Reference Video Breakdown

Reference: `https://youtu.be/Bmr_1de_pvA?si=3rQ-H9v4TPxQav07`

The reference is a 57-second high-energy agency sizzle reel built from fast editorial beats rather than a slow product walkthrough. Its language is: one sharp line of copy, then a physical object or UI board that proves the line, then a bloom or whoosh into the next idea. Most beats last about one to two seconds. The reel alternates white editorial canvases with dark neon product boards, uses large centered typography, and hides hard cuts behind light flashes, fast wipes, and scale dives.

The strongest construction principles:

- Kinetic typography appears as the hero object, not a caption. Words arrive with springy scale, stagger, and confident center alignment.
- UI panels behave like cinematic props: they tilt, float, fan, orbit, and snap into dimensional layouts.
- The viewer always has a single focal point. Even dense dashboard moments are staged with one hero panel and supporting cards around it.
- Cursor/click language makes software feel interactive without showing a full tutorial.
- Light blooms reset the eye between scenes and make the pace feel premium rather than chaotic.
- The end lockup gives the product room to breathe after the fast build.

For Nouri, this means borrowing the pacing, typography, object motion, bloom transitions, and premium sizzle structure without copying the agency imagery, dark neon tone, or unrelated AI-dashboard motifs.

## 2. Nouri App Analysis

Nouri is a native iPhone pregnancy food companion built around a continuous daily conversation. The user can ask food-safety questions, log meals in natural language, receive pregnancy-aware nutrition context, and pinch into an editorial journal of meals and memories.

Real product proof available in raw screenshots:

- `conversation.png`: Nouri home/day thread, week 22 context, nutrient totals, natural-language meal logging, receipt, and generated food photography.
- `journal.png`: editorial meal journal with private memory positioning and premium food imagery.
- `live-ready.png`: another real conversation state suitable for phone-orbit movement and supporting UI proof.
- `app-logo.png`: the real Nouri icon, a calm plate/sprout/moon mark in pine, sage, clay, and paper tones.

Strongest selling points:

- Ask pregnancy food questions before eating.
- Log food by speaking naturally, without calorie-app friction.
- See key nutrients and pregnancy context inside the same calm thread.
- Save meals into a private editorial journal.
- No account/password positioning supports trust, although this film should focus on product value rather than compliance copy.

Credibility guardrails:

- Do not call Nouri a scanner; the captured UI does not show camera scanning.
- Do not show the paywall, onboarding, or questionnaire.
- Do not invent medical certainty, diagnoses, or guaranteed safety claims.
- Keep the visible UI screenshots raw and real.

## 3. Creative Direction

Mood: calm, premium, editorial, quietly cinematic. The reference gives the energy; Nouri supplies warmth and restraint.

Palette:

- Paper: `#F8F4EA`
- Cream: `#EFE7D7`
- Ink: `#171814`
- Pine: `#173F2A`
- Sage: `#8DA77C`
- Clay: `#C45F3D`
- Honey: `#E6AA44`

Motion language:

- Word -> thing -> word -> thing structure.
- Large kinetic lines with one highlighted value word.
- Raw app screens treated as floating physical objects.
- Cursor tap on the real composer/message area.
- Magnified glass cards for nutrient totals, logged receipt, and journal card details.
- Bloom/cream whoosh transitions instead of arrows, connector lines, or diagrams.

Typography:

- Use the template fonts for reliable rendering, with large editorial scale and restrained tracking.
- Let the app UI’s serif wordmark and huge in-app headlines carry Nouri’s editorial personality.

## 4. Storyboard

1. Hook, 0.0-3.5s: “Pregnancy food questions move fast.” A big kinetic line enters on warm paper with small orbiting food/check chips.
2. Ask, 3.5-6.0s: “Ask before you eat.” The conversation screen rises as the hero phone, with the real Nouri UI visible.
3. Tap, 6.0-8.0s: A cursor taps the real composer/message area. Copy reinforces “Tell Nouri naturally.”
4. Logged, 8.0-12.0s: Reward beat. The meal bubble and “Added to breakfast” receipt pop into glass callouts over the raw screen.
5. More, 12.0-15.0s: “More than a meal log.” Three cards: food checks, nutrient context, private journal.
6. Orbit, 15.0-20.0s: Three raw screens fan/orbit like premium UI props: conversation, live-ready, journal.
7. Journal, 20.0-25.0s: The journal screen becomes the hero. Magnified food/journal details support “Remember every day.”
8. Tagline, 25.0-28.0s: Period-rhythm line: “Ask. Log. Remember.”
9. Logo, 28.0-33.0s: Real icon lockup, Nouri name, App Store badge only.

## 5. Production Plan

Project: `projects/nouri-promo`

Assets:

- `public/app-screens/conversation.png`
- `public/app-screens/journal.png`
- `public/app-screens/live-ready.png`
- `public/logo/app-logo.png`

Implementation:

- Update `src/theme.ts` with Nouri palette, raw screenshot paths, app logo path, and silent audio until a master is produced.
- Rewrite all nine Remotion scenes to Nouri-specific copy and UI proof.
- Keep the template’s orientation-aware compositions: vertical, landscape, App Store portrait, App Store landscape.
- Typecheck, render still frames at each major beat, inspect for collisions and off-brand artifacts, then render final video outputs.

Deliverables:

- `out/promo-vertical.mp4`
- `out/promo-landscape.mp4`
- Optional store-size renders if the main vertical/landscape outputs pass visual QA.
