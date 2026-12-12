// ════════════════════════════════════════════════════════════════════════════
//  BRAND SYSTEM + FILM TIMING — the single source of truth for the whole film.
//  ► To retarget this template to a new app, this is the FIRST file to edit:
//    swap COLORS for the app's palette, point `screens`/`LOGO` at its assets,
//    and (optionally) pick fonts in ./fonts.ts. Keep `T`/`dur` unchanged so the
//    prebuilt audio stays in sync — or change them and rebuild audio to match.
//  This project is retargeted to Nouri with raw app screenshots and the real logo.
// ════════════════════════════════════════════════════════════════════════════
import { FONT_HEAD, FONT_BODY } from "./fonts";

export { FONT_HEAD, FONT_BODY };

export const COLORS = {
  paper: "#F8F4EA",
  cream: "#EFE7D7",
  creamDeep: "#E6DDC8",
  blush: "#F2E5D5",
  pine: "#173F2A",
  pineGlow: "#235339",
  sage: "#8DA77C",
  sageSoft: "#C7D2B7",
  clay: "#C45F3D",
  claySoft: "#E39A78",
  honey: "#E6AA44",
  honeySoft: "#F0CF85",
  purple: "#173F2A",
  purpleSoft: "#8DA77C",
  purpleDeep: "#0F2C1D",
  pink: "#C45F3D",
  pinkSoft: "#E39A78",
  gold: "#E6AA44",
  goldSoft: "#F0CF85",
  safe: "#173F2A",
  safeSoft: "#8DA77C",
  caution: "#E6AA44",
  avoid: "#C45F3D",
  ink: "#171814",
  inkSoft: "#69685F",
  white: "#FFFFFF",
} as const;

// Canvas — 9:16 vertical (App Store preview / Reels / TikTok / Shorts / Stories).
export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 1980; // 33s

// Native app-screen dimensions (portrait phone)
export const SCREEN_W = 1320;
export const SCREEN_H = 2868;
export const SCREEN_RATIO = SCREEN_W / SCREEN_H; // ~0.4615

export const screens = {
  conversation: "app-screens/conversation.png",
  journal: "app-screens/journal.png",
  liveReady: "app-screens/live-ready.png",
} as const;

export const LOGO = "logo/app-logo.png";

// The pre-mixed audio master (VO + SFX + pad), built by scripts/build_audio.py.
// Set to null to preview the film silently before the master exists.
export const AUDIO_SRC: string | null = "audio/master.wav";

// Scene boundaries in frames @ 60fps (start-inclusive).
export const T = {
  hook: 0, //        0.0 - 3.5
  oneTap: 210, //    3.5 - 6.0
  press: 360, //     6.0 - 8.0
  verdict: 480, //   8.0 - 12.0
  more: 720, //      12.0 - 15.0
  orbit: 900, //     15.0 - 20.0
  dashboard: 1200, //20.0 - 25.0
  tagline: 1500, //  25.0 - 28.0
  logo: 1680, //     28.0 - 33.0
  end: 1980,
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
export const BG_RADIAL = `radial-gradient(circle at 50% 38%, ${COLORS.white} 0%, ${COLORS.paper} 42%, ${COLORS.cream} 100%)`;
