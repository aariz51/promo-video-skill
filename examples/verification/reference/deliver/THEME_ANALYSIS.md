# THEME ANALYSIS — Tallyboard

Discovered from the product's code and 2 real screen(s) (captured). `verified` = read from a token or style rule; `estimated` = sampled from pixels. The machine-readable source of truth is `THEME.json`.

## Colour palette

### Light mode (default, as the real screens show)

| Role | Value |
|---|---|
| primary | `#1F8A70` (verified; --brand styles/globals.css:3) |
| secondary | unknown |
| accent | `#F2A541` (verified; --accent styles/globals.css:5) |
| background | `#F7F5F0` (verified; --paper styles/globals.css:3) |
| surface | `#FFFFFF` (verified; --card styles/globals.css:5) |
| text | `#111418` (verified; --ink styles/globals.css:3) |
| border | `#E3DFD6` (verified; --border styles/globals.css:5) |
| success | `#2E9E5B` (verified; --success styles/globals.css:5) |
| warning | unknown |
| error | `#D64545` (verified; --destructive styles/globals.css:5) |
| info | unknown |

### Dark mode

| Role | Value |
|---|---|
| primary | `#3FBF9B` (verified; --primary styles/globals.css:8) |
| secondary | unknown |
| accent | unknown |
| background | `#0F1412` (verified; --background styles/globals.css:8) |
| surface | `#18201D` (verified; --card styles/globals.css:8) |
| text | `#EEF3F1` (verified; --foreground styles/globals.css:8) |
| border | `#26302C` (verified; --border styles/globals.css:8) |
| success | unknown |
| warning | unknown |
| error | unknown |
| info | unknown |

Dark mode: yes · gradients in the UI code: 0
Core roles with no evidence (left unknown, not invented): none; other roles marked unknown above were not found either.

Pixel corroboration:

- background: token #F7F5F0 vs sampled #F4F4F4 → agrees (distance 0.012)
- primary: token #1F8A70 vs sampled #1C8C74 → agrees (distance 0.012)

## Typography

| Family | Uses | Source | Font file |
|---|---|---|---|
| Inter | 4 | styles/globals.css:1 | public/fonts/Inter.ttf |

Conventions seen: uppercase ×1, letter-spacing ×3, weights from CSS.

## Interface language

- Corner radius: 14px (styles/globals.css:6)
- Shadows ×1, borders ×2, backdrop blur ×0
- Motion: CSS only (transitions ×0, animations ×0)
- Icons: none detected · UI kits: none detected

## Classification (descriptive, from evidence)

- **modern SaaS** — a semantic token set (background / foreground / primary / card / border)
- **soft and approachable** — light ground #F7F5F0, 14px corners (styles/globals.css:6)

## How the film uses it

Ground `#F7F5F0` · surface `#FFFFFF` · ink `#111418` · accent `#1F8A70` · light film · type Inter (`public/fonts/Inter.ttf`)

Promotional additions that complement it: soft light pools in the accent, depth and parallax, subtle grain and vignette.

- No departures from the product's theme.
