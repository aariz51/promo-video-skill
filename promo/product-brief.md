# PRODUCT PROMO BRIEF

## PRODUCT

promo-video is an open-source agent skill. Typed as `/promo-video` inside a product's
repository, it reads the code, optionally watches a YouTube video for its creative language,
writes a product-specific creative prompt, and renders a launch film with Remotion that is
checked by an automated QA pass.

## TARGET USER

Developers and small teams shipping a web app, SaaS, mobile app, AI product or developer
tool who want a launch film without a production team. Evidence: README.md opening
paragraph; skills/promo-video/SKILL.md frontmatter description.

## CORE PROBLEM

A launch film needs three things that rarely sit in one place: honest knowledge of the
product, creative direction, and careful production. Screen recordings are not films, and
templates tell someone else's story.

## VALUE PROPOSITION

Core message: *the story is already in your repository; promo-video finds it, directs it,
and proves every frame.*
Three carrying ideas: **READ** (the product, from its own code) · **DIRECT** (from a
framework or a film you admire) · **PROVE** (facts, timing and sound are checked before
the file is done).

## HERO FEATURES

1. One question to start; everything else comes from the repository — SKILL.md:58
2. Repository scan with evidence paths; secret-named files are never read — engine/promo_engine/analyzer.py
3. Brief whose claims must cite existing files — engine/promo_engine/artifacts.py
4. Timeline compiler that refuses unsourced numbers — engine/promo_engine/timeline.py
5. Inspiration via the `watch` skill: grammar borrowed, wording rejected — watcher.py, artifacts.py
6. Thirteen scene primitives, three aspect ratios from one timeline — timeline.py, config.py
7. QA: decode, black/frozen checks, no-music proof, stills of every scene — qa.py

## PRODUCT MOMENTS

- `promo scan` run on this repository (real output captured 2026-10-01).
- The brief's FACTUAL CLAIMS list, each claim citing path:line.
- `promo check timeline` stopping a scene that shows an unsourced number (real error text).
- The two films the skill already rendered from this repository:
  `examples/self-promo/out/promo-16x9.mp4` (framework, 93 s) and
  `examples/self-promo-inspired/out/promo-16x9.mp4` (YouTube inspiration, 67 s).
- Stills of one scene at 16:9, 9:16 and 1:1 (`examples/self-promo/assets/formats/`).

## VISUAL ASSETS

- No logo and no product screenshots exist (scan: 0 logos, 0 screenshots).
- Real product output copied to `promo/assets/`: `films/inspired-open.mp4` (first 12 s of the
  inspired film), `films/framework-*.jpg` and `films/inspired-*.jpg` (frames of both films),
  `formats/pipeline-{16x9,9x16,1x1}.png`.
- Brand: none defined. Fonts in the renderer: Inter and JetBrains Mono. Use the midnight
  preset with a warm amber accent so this film reads differently from both examples.

## DEMO OPPORTUNITIES

- Repository → `promo scan` → a map with evidence (input → process → result).
- A timeline with an unsourced number → the compiler stops it.
- One repository, two creative sources → two different films (the real examples).
- One timeline → three aspect ratios.

## FACTUAL CLAIMS

- C1: `/promo-video` asks one question: whether you have a YouTube video for inspiration — source: skills/promo-video/SKILL.md:58
- C2: `.env` files and secret-named files are never read by the scan — source: skills/promo-video/engine/promo_engine/analyzer.py:8
- C3: A claim citing a file that does not exist fails the brief check — source: skills/promo-video/engine/promo_engine/artifacts.py:217
- C4: A number on screen or in narration without a claim id fails the timeline check — source: skills/promo-video/engine/promo_engine/timeline.py:256
- C5: Inspiration videos are watched through the `watch` skill from claude-video — source: skills/promo-video/engine/promo_engine/watcher.py:3
- C6: Seven-word runs copied from the inspiration's transcript are rejected — source: skills/promo-video/engine/promo_engine/artifacts.py:79
- C7: One timeline renders 16:9 (1920×1080), 9:16 and 1:1 — source: skills/promo-video/engine/promo_engine/config.py:34
- C8: QA requires the mix to stay below −45 dBFS wherever no effect or voice sounds — source: skills/promo-video/engine/promo_engine/qa.py:20
- C9: Voice takes are checked against the script and retried — source: skills/promo-video/engine/promo_engine/voiceover.py:14
- C10: Thirteen scene primitives — source: skills/promo-video/engine/promo_engine/timeline.py:34
- C11: QA exports stills of every scene for review — source: skills/promo-video/engine/promo_engine/qa.py:153
- C12: The repository ships two films made from itself: one from the framework (93 s, 11 scenes), one from a YouTube inspiration (67 s, 8 scenes) — source: examples/README.md:8
- C13: The scan of this repository reports 257 files, type agent-skill, React and Remotion — source: promo/product-scan.json:1
- C14: MIT licensed — source: LICENSE:1

## RESTRICTIONS

- No user counts, customers, testimonials, ratings, speed or cost claims: none exist.
- Do not depict any third-party brand or the inspiration video's content.
- Do not claim films are perfect or made without an agent; the agent writes the brief and
  timeline, QA and the agent's review verify them.
- Do not claim hosts other than Claude Code were tested end to end.
- No background music.
