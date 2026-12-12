# Editable film

This Remotion project renders this film. Its default props (`src/sample/render-config.json`) are the film's compiled timeline; the product's assets and the audio master are in `public/`.

```bash
npm ci
npx remotion studio            # edit and preview
npx remotion render src/index.ts Promo16x9 out/film.mp4
```

For a silent film add `--muted`. Compositions: Promo16x9, Promo9x16, Promo1x1, PromoStorePortrait, PromoStoreLandscape.
