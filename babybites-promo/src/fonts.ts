import { staticFile } from "remotion";

// Warm rounded display face for headlines, numbers, brand voice.
export const FONT_HEAD = '"Plus Jakarta Sans", system-ui, "Segoe UI", sans-serif';
// Clean grotesque for UI chrome, small labels, dates.
export const FONT_BODY = '"Plus Jakarta Sans", system-ui, "Segoe UI", sans-serif';

// @font-face CSS for the bundled variable TTFs. Injected by <FontLoader/>.
export const FONT_FACE_CSS = `
@font-face {
  font-family: 'Plus Jakarta Sans';
  src: url('${staticFile("fonts/PlusJakartaSans-Regular.ttf")}') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'Plus Jakarta Sans';
  src: url('${staticFile("fonts/PlusJakartaSans-SemiBold.ttf")}') format('truetype');
  font-weight: 600;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'Plus Jakarta Sans';
  src: url('${staticFile("fonts/PlusJakartaSans-ExtraBold.ttf")}') format('truetype');
  font-weight: 800;
  font-style: normal;
  font-display: block;
}
`;
