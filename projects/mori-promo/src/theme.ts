import { FONT_HEAD, FONT_BODY } from "./fonts";

export { FONT_HEAD, FONT_BODY };

export const COLORS = {
  black: "#050605",
  charcoal: "#141613",
  charcoalSoft: "#20231E",
  cream: "#F8F6EF",
  creamDeep: "#ECE9DF",
  lime: "#BBED49",
  limeSoft: "#DDF8A0",
  blueberry: "#566BEA",
  apricot: "#ED6C41",
  ink: "#11120F",
  inkSoft: "#66675F",
  white: "#FFFFFF",
  lightText: "#F7F6F1",
  mutedText: "#A7A79F",
  purple: "#566BEA",
  purpleSoft: "#7B86F0",
  purpleDeep: "#3547C7",
  pink: "#ED6C41",
  pinkSoft: "#F59A7D",
  gold: "#BBED49",
  goldSoft: "#DDF8A0",
  safe: "#BBED49",
  safeSoft: "#DDF8A0",
  caution: "#ED6C41",
  avoid: "#D94841",
} as const;

// Canvas — 9:16 vertical (App Store preview / Reels / TikTok / Shorts / Stories).
export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 1800; // 30s

// Native app-screen dimensions (portrait phone)
export const SCREEN_W = 1320;
export const SCREEN_H = 2868;
export const SCREEN_RATIO = SCREEN_W / SCREEN_H;

export const screens = {
  today: "app-screens/today.png",
  logged: "app-screens/logged.png",
  detail: "app-screens/detail.png",
  atlas: "app-screens/atlas.png",
  sources: "app-screens/sources.png",
} as const;

export const LOGO = "logo/app-logo.png";

// The pre-mixed audio master (VO + SFX + pad), built by scripts/build_audio.py.
// Set to null to preview the film silently before the master exists.
export const AUDIO_SRC: string | null = "audio/master.wav";

// Scene boundaries in frames @ 60fps (start-inclusive).
export const T = {
  hook: 0, //          0.0 - 3.0
  oneTap: 180, //      3.0 - 6.0
  press: 360, //       6.0 - 8.5
  verdict: 510, //     8.5 - 11.5
  more: 690, //        11.5 - 14.5
  orbit: 870, //       14.5 - 19.0
  dashboard: 1140, //  19.0 - 24.0
  tagline: 1440, //    24.0 - 27.0
  logo: 1620, //       27.0 - 30.0
  end: 1800,
} as const;

export const dur = {
  hook: T.oneTap - T.hook,
  oneTap: T.press - T.oneTap,
  press: T.verdict - T.press,
  verdict: T.more - T.verdict,
  more: T.orbit - T.more,
  orbit: T.dashboard - T.orbit,
  dashboard: T.tagline - T.dashboard,
  tagline: T.logo - T.tagline,
  logo: T.end - T.logo,
} as const;

// Reusable soft radial cream→blush background used across scenes.
// Centred a little high so the hero sits in a pool of light in a tall frame.
export const BG_RADIAL = `radial-gradient(circle at 50% 38%, ${COLORS.white} 0%, ${COLORS.cream} 42%, ${COLORS.creamDeep} 100%)`;

export const BG_DARK = `
  radial-gradient(ellipse at 50% 104%, rgba(86,107,234,0.34) 0%, rgba(86,107,234,0.08) 32%, rgba(5,6,5,0) 62%),
  radial-gradient(circle at 82% 18%, rgba(187,237,73,0.08) 0%, rgba(5,6,5,0) 28%),
  ${COLORS.black}
`;
