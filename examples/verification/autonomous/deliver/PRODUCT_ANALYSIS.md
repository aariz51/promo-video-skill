# PRODUCT ANALYSIS — Tallyboard

Stage: PRODUCT_THEME_DISCOVERY · 2026-10-21T19:09:33Z · product root: `tallyboard` (not the skill repository)

## What it is

- Name: Tallyboard
- Purpose: Tallyboard turns a folder of receipts into a categorised monthly expense report.
- Stack: web-app · Next.js, React, Tailwind CSS
- State: functioning web application (it launched here and its routes render)
- Audience: see product-brief.md (only where the repository states it)

## Features (from the README)

- Drop receipts in; totals are grouped by category.
- Export the month as CSV.
- Everything runs locally; receipts never leave your machine.

## Screens and journey

| Screen | Route | Finding | Calls to action |
|---|---|---|---|
| Home · Tallyboard | `/` | renders | Open report, Start a report |
| October report · Tallyboard | `/reports` | renders | Open report, Export CSV |
| /team | `/team` | unavailable (HTTP 404) | — |
| /admin | `/admin` | requires authentication (redirected to /login) | — |
| Sign in · Tallyboard | `/login` | renders | Open report |
| Settings · Tallyboard | `/settings` | renders | Open report |

Primary calls to action seen on screen: Open report, Start a report, Export CSV

## Theme

modern SaaS, soft and approachable; default light mode, dark mode defined. Details: THEME_ANALYSIS.md.

## Strongest visuals (selected screenshots)

- `web-home` — Home · Tallyboard (captured, 1920×1080): selected: a primary screen
- `web-reports` — October report · Tallyboard (captured, 1920×1080): selected: useful screen

## Limitations and blocked workflows

- /admin: behind a login; not captured (no test account was provided)
