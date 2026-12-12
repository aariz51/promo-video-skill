# PRODUCT-SPECIFIC PROMO PROMPT

Source of creative structure: MASTER CREATIVE FRAMEWORK (framework/master-creative-framework.md)
Product: promo-video
Target runtime: 87 s · Master: 1920×1080 16:9 · Adaptations: 9:16, 1:1

## CORE MESSAGE

The story is already in your repository; promo-video finds it, directs it, and proves every
frame. Three carrying ideas: **READ · DIRECT · PROVE**.

## CREATIVE DNA

- §4 arc: mystery before name, name before structure, proof before breadth → for the product: the film opens on real names from a repository orbiting a point of light and a question that the code holds a film; the name follows; the structure is shown as the product's actual interface: one question.
- §5 pacing: 5–8 s beats, holds after reveals, one acceleration, still ending → for the product: calm hook, a two-part hero (pipeline, then a real film playing), faster run through range, refusal and formats, a still statement on silence, a held lockup.
- §6 show, don't tell: input → process → result → for the product: real `promo scan` output, the real refusal error, frames of the two films this skill already made from this repository, and 12 seconds of one of them playing. No adjectives about quality on screen.
- §7–9 visual, motion, typography: one ground per act, one accent, rare large type → for the product: midnight ground throughout, warm amber accent (distinct from both example films), Inter for statements, JetBrains Mono for machine output; one headline per frame at most.
- §10–11 sound and narration: no background music, sparse lines → for the product: keystrokes, ticks, pops, one chime, a riser into each light transition; seven short lines in 87 s, four beats silent.
- §12 factual accuracy: only claims C1…C14 from the brief → for the product: every digit on screen is tied to a claim id; the film shown inside the film is a real render from `examples/`.

## PACING PLAN

Hook 8 s (freeze at 4.4 s) · title 5 s · shape 6 s · proof 9 s · hero 10 s + 11 s ·
second domain 8 s · unexpected capability 8 s · formats 7 s · trust 7 s · lockup 8 s = 87 s.
Holds: after the title, after the one question lands, after the refusal. The acceleration
runs from the montage through the refusal and formats (7–8 s beats, push/wipe/cut entrances);
the trust statement drops to near silence and the lockup is the still ending.

## SCENE PLAN

Cut: Speed (no measured speed), Two paths (the formats scene carries the comparison of outputs better than a manual-vs-auto list), Control (no single user dial), Continuity (nothing carries between films).

| # | Time | Beat (source) | Product scene | Primitive | Evidence (claim ids) | Transition in | Sound | Narration |
|---|---|---|---|---|---|---|---|---|
| 1 | 0:00–0:08 | §4 Hook | repository names orbit a point of light, freeze; "Somewhere in this code is a film." | hook | — | none | rise, riser, thud on freeze | "The story is already in your code." |
| 2 | 0:08–0:13 | §4 Title | promo-video + descriptor | title | C1 | light | sparkle | — |
| 3 | 0:13–0:19 | §4 Shape of the product | "One question." with the real question in small print | statement | C1 | fade | — | "It asks one thing. The rest, it reads." |
| 4 | 0:19–0:28 | §4 Proof reveal | `promo scan` on this repository, real output | terminal | C2, C13 | push | keystrokes, ticks | "It reads only what the code can prove." |
| 5 | 0:28–0:38 | §4 Hero demonstration (a) | repository → brief → timeline → film | flow | C3, C10, C13 | push | pops, chime | "Code in. A brief, a timeline, and a film out." |
| 6 | 0:38–0:49 | §4 Hero demonstration (b) | the real opening of the film it made from this repository, in a desktop frame, push-in | screen | C12 | zoom | whoosh | "This film was made by the skill, about itself." |
| 7 | 0:49–0:57 | §4 Second domain | frames from both example films: framework vs inspiration | montage (grid) | C5, C12 | fade | pops | "Give it a film you admire. It borrows the grammar, never the footage." |
| 8 | 0:57–1:05 | §4 Unexpected capability | the compiler refusing an unsourced number (real error) | terminal | C4 | wipe | keystrokes, tick | "No source, no number." |
| 9 | 1:05–1:12 | §4 Trust (formats) | the same scene at 16:9, 9:16, 1:1 | montage (row) | C7 | cut | pops | — |
| 10 | 1:12–1:19 | §4 Trust | "No background music." and how QA proves it | statement | C8 | light | riser, then silence | — |
| 11 | 1:19–1:27 | §4 Final lockup | light returns; name; Read. Direct. Prove.; the command | lockup | C14 | fade | ascent, sparkle | "Point it at your repository." |

## MOTION & VISUAL SYSTEM

Midnight ground for the whole film, accent #FFB547 used only for the word or element that
matters in each frame. The point of light opens and closes the film. Push transitions into
the two demonstrations, a zoom into the film-within-the-film, a wipe into the refusal, a hard
cut into formats (the fastest moment), light transitions at the title and the trust beat.
Terminal and document surfaces settle with spring overshoot; montage items float in depth.

## SOUND DESIGN

No background music. Near-silence under the hook until the fragments accelerate; a riser into
the freeze and a thud on it. Keystrokes while commands type, ticks as output lines land, pops
as flow steps and montage items arrive, one chime when the flow reaches the film, a whoosh on
the zoom. The film shown inside the film is muted. Silence before the lockup line.

## NARRATION

Voice direction: calm, low, unhurried; a senior engineer describing a tool they trust.

1. "The story is already in your code."
2. "It asks one thing. The rest, it reads."
3. "It reads only what the code can prove."
4. "Code in. A brief, a timeline, and a film out."
5. "This film was made by the skill, about itself."
6. "Give it a film you admire. It borrows the grammar, never the footage."
7. "No source, no number."
8. "Point it at your repository."

## ORIGINALITY

Built from the master framework and this repository's own material only. The hook line,
narration and structure are new and differ from both example films (different opening
question, different shape beat, a real film playing as the hero result, midnight/amber
instead of graphite/blue or paper/blue). No third-party footage, logos or wording.
Every terminal line is real output from this repository.

## FACT CHECK

- C1: `/promo-video` asks one question: whether you have a YouTube video for inspiration — skills/promo-video/SKILL.md:58 (title, shape)
- C2: `.env` files and secret-named files are never read by the scan — skills/promo-video/engine/promo_engine/analyzer.py:8 (proof: "Not read (secret-like names)")
- C3: A claim citing a file that does not exist fails the brief check — skills/promo-video/engine/promo_engine/artifacts.py:217 (hero flow)
- C4: A number without a claim id fails the timeline check — skills/promo-video/engine/promo_engine/timeline.py:256 (refusal)
- C5: Inspiration videos are watched through the `watch` skill — skills/promo-video/engine/promo_engine/watcher.py:3 (second domain)
- C7: One timeline renders 16:9, 9:16 and 1:1 — skills/promo-video/engine/promo_engine/config.py:34 (formats)
- C8: QA holds the mix below −45 dBFS between cues — skills/promo-video/engine/promo_engine/qa.py:20 (trust)
- C10: Thirteen scene primitives — skills/promo-video/engine/promo_engine/timeline.py:34 (hero flow)
- C12: Two films made from this repository — examples/README.md:8 (hero b, second domain)
- C13: Scan reports 257 files, agent-skill, React, Remotion — promo/product-scan.json:1 (proof, hero flow)
- C14: MIT licensed — LICENSE:1 (lockup)
