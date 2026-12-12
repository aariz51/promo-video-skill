// ════════════════════════════════════════════════════════════════════════════
//  BRAND SYSTEM + FILM TIMING — the single source of truth for the whole film.
//  ► To retarget this template to a new app, this is the FIRST file to edit:
//    swap COLORS for the app's palette, point `screens`/`LOGO` at its assets,
//    and (optionally) pick fonts in ./fonts.ts. Keep `T`/`dur` unchanged so the
//    prebuilt audio stays in sync — or change them and rebuild audio to match.
//  The shipped values are the worked example (a warm pregnancy-safety scanner).
// ════════════════════════════════════════════════════════════════════════════
import { FONT_HEAD, FONT_BODY } from "./fonts";

export { FONT_HEAD, FONT_BODY };

export const COLORS = {
  // Warm base (background system)
  cream: "#FCF8F3",
  creamDeep: "#F7EDE5",
  blush: "#FBE2D8",
  // Brand primary / secondary / accent
  purple: "#7C3AED",
  purpleSoft: "#9B6AF4",
  purpleDeep: "#5B21B6",
  pink: "#E65D42",
  pinkSoft: "#F39A83",
  gold: "#D99532",
  goldSoft: "#F3C46B",
  // Result semantics (good / warn / bad) — recolour for your domain
  safe: "#2C8A68",
  safeSoft: "#82CBB0",
  caution: "#FF8C00",
  avoid: "#E5484D",
  // Ink
  ink: "#241F20",
  inkSoft: "#756B67",
  white: "#FFFFFF",
} as const;

// Canvas — 9:16 vertical (App Store preview / Reels / TikTok / Shorts / Stories).
export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 1980; // 33s

// Native app-screen dimensions (portrait phone)
export const SCREEN_W = 1206;
export const SCREEN_H = 2622;
export const SCREEN_RATIO = SCREEN_W / SCREEN_H; // ~0.4615

export const screens = {
  dashboard: "app-screens/01-home-dashboard.png",
  planner: "app-screens/02-weekly-planner.png",
  grocery: "app-screens/03-grocery-list.png",
  foods: "app-screens/04-first-foods-explore.png",
  allergens: "app-screens/05-first-foods-allergens.png",
  progress: "app-screens/06-first-foods-progress.png",
  profile: "app-screens/07-profile.png",
  generator: "app-screens/08-meal-generator.png",
  saved: "app-screens/09-saved-meals.png",
  scanner: "app-screens/10-food-scanner.png",
  chat: "app-screens/12-ai-chat.png",
  notifications: "app-screens/13-notification-settings.png",
  premium: "app-screens/14-premium-paywall.png",
  result: "app-screens/15-food-scanner-result.png",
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
export const BG_RADIAL = `radial-gradient(circle at 50% 38%, ${COLORS.white} 0%, ${COLORS.cream} 42%, ${COLORS.creamDeep} 100%)`;
