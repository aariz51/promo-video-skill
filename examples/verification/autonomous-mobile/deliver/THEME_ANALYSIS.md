# THEME ANALYSIS — Tallyboard

Discovered from the product's code and 3 real screen(s) (captured). `verified` = read from a token or style rule; `estimated` = sampled from pixels. The machine-readable source of truth is `THEME.json`.

## Colour palette

### Light mode (default, as the real screens show)

| Role | Value |
|---|---|
| primary | `#1F8A70` (verified; brand lib/main.dart:4) |
| secondary | unknown |
| accent | unknown |
| background | `#F7F5F0` (verified; paper lib/main.dart:5) |
| surface | `#FFFFFF` (verified; surface lib/main.dart:10) |
| text | `#111418` (verified; ink lib/main.dart:6) |
| border | unknown |
| success | unknown |
| warning | unknown |
| error | unknown |
| info | unknown |

### Dark mode

| Role | Value |
|---|---|
| primary | `#3FBF9B` (verified; seedColor lib/main.dart:16) |
| secondary | unknown |
| accent | unknown |
| background | `#0F1412` (verified; scaffoldBackgroundColor lib/main.dart:17) |
| surface | unknown |
| text | unknown |
| border | unknown |
| success | unknown |
| warning | unknown |
| error | unknown |
| info | unknown |

Dark mode: yes · gradients in the UI code: 0
Core roles with no evidence (left unknown, not invented): light.border, dark.surface, dark.text, dark.border; other roles marked unknown above were not found either.

Pixel corroboration:

- background: token #F7F5F0 vs sampled #F4F4F4 → agrees (distance 0.012)
- primary: token #1F8A70 vs sampled #1C8C74 → agrees (distance 0.012)

## Typography

| Family | Uses | Source | Font file |
|---|---|---|---|
| unknown | | | |

Conventions seen: uppercase ×0, letter-spacing ×0, weights from CSS.

## Interface language

- Corner radius: unknown (utility classes)
- Shadows ×0, borders ×0, backdrop blur ×0
- Motion: CSS only (transitions ×0, animations ×0)
- Icons: none detected · UI kits: none detected

## Classification (descriptive, from evidence)

- **Material-inspired** — Material components (MUI / Flutter)

## How the film uses it

Ground `#F7F5F0` · surface `#FFFFFF` · ink `#111418` · accent `#1F8A70` · light film · type Inter

Promotional additions that complement it: soft light pools in the accent, depth and parallax, subtle grain and vignette.

- the product declares no font of its own (platform default); Inter is used for the film's type
