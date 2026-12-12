import { staticFile } from "remotion";

// Mori's editorial interface is built around a clean grotesque.
export const FONT_HEAD = 'InterVar, system-ui, "Segoe UI", sans-serif';
export const FONT_BODY = 'InterVar, system-ui, "Segoe UI", sans-serif';

// @font-face CSS for the bundled variable TTFs. Injected by <FontLoader/>.
export const FONT_FACE_CSS = `
@font-face {
  font-family: 'InterVar';
  src: url('${staticFile("fonts/Inter.ttf")}') format('truetype');
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
`;
