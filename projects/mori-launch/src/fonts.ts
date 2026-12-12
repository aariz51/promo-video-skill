import { staticFile } from "remotion";

// Mori's UI type is a strong neutral grotesque with tight tracking and very
// heavy display weights. Inter (variable, 100–900) is the closest bundled match
// and carries both display and chrome here — the rounded Baloo face the template
// ships with is off-brand for this app and off-reference for this film.
export const FONT_HEAD = 'InterVar, system-ui, "Segoe UI", sans-serif';
export const FONT_BODY = 'InterVar, system-ui, "Segoe UI", sans-serif';

export const FONT_FACE_CSS = `
@font-face {
  font-family: 'InterVar';
  src: url('${staticFile("fonts/Inter.ttf")}') format('truetype');
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
`;
