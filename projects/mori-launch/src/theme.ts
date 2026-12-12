import { FONT_HEAD, FONT_BODY } from "./fonts";

export { FONT_HEAD, FONT_BODY };

// Sampled from the app itself — Mori/Design/MoriDesign.swift.
export const COLORS = {
  // Paper stage
  paper: "#F8F7F2",
  paperWarm: "#FDFCF7",
  paperDeep: "#EDEBE1",
  surface: "#FEFDFA",
  // Night stage
  night: "#0B0B0A",
  nightSoft: "#141412",
  nightSurface: "#1B1A18",
  // Type
  ink: "#0F0F0E",
  inkSoft: "#636258",
  inkFaint: "#9C9A8E",
  light: "#F6F5EF",
  lightSoft: "#A8A69B",
  // Macro grammar — the film's keyword colours
  protein: "#566BEB", // blueberry
  carbs: "#BBEE49", // lime
  fat: "#ED6C41", // apricot
  lime: "#BBEE49",
  limeDeep: "#8FBE22",
  limeSoft: "#DDF8A0",
  sage: "#6B885A",
  white: "#FFFFFF",
  rule: "rgba(0,0,0,0.11)",
  ruleDark: "rgba(255,255,255,0.13)",
} as const;

// Canvas — 9:16 vertical is the authoring default; every scene is orientation-aware.
export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
// Exactly 30.0s — already inside the App Store App Preview limit, so the store
// cuts are native renders rather than speed-ramped trims.
export const DURATION = 1800;

// Native app-screen dimensions (portrait phone capture).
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

// Pre-mixed master built by scripts/build_audio.py. null = preview silently.
export const AUDIO_SRC: string | null = "audio/master.wav";

// Scene boundaries in frames @60fps (start-inclusive). The audio builder mirrors
// these cues in seconds, so VO + SFX stay frame-locked across every orientation.
export const T = {
  prelude: 0, //      0.0 –  2.5  brand prelude          NIGHT
  sayIt: 150, //      2.5 –  5.0  word-append claim      PAPER
  noNoNo: 300, //     5.0 –  7.0  full-bleed swap type   PAPER
  sentence: 420, //   7.0 –  8.5  pill ripple            PAPER
  composer: 510, //   8.5 – 11.0  lift-out hero          PAPER
  reads: 660, //     11.0 – 13.5  thinking → macros land NIGHT
  card: 810, //      13.5 – 16.0  card builds itself     PAPER
  counted: 960, //   16.0 – 18.5  the dive → detail slab PAPER
  question: 1110, // 18.5 – 20.5  credibility            NIGHT
  macroDay: 1230, // 20.5 – 23.0  the day                PAPER
  atlas: 1380, //    23.0 – 25.5  the week               PAPER
  tagline: 1530, //  25.5 – 28.0  tagline                NIGHT
  logo: 1680, //     28.0 – 30.0  lockup                 NIGHT
  end: 1800,
} as const;

export const dur = {
  prelude: T.sayIt - T.prelude,
  sayIt: T.noNoNo - T.sayIt,
  noNoNo: T.sentence - T.noNoNo,
  sentence: T.composer - T.sentence,
  composer: T.reads - T.composer,
  reads: T.card - T.reads,
  card: T.counted - T.card,
  counted: T.question - T.counted,
  question: T.macroDay - T.question,
  macroDay: T.atlas - T.macroDay,
  atlas: T.tagline - T.atlas,
  tagline: T.logo - T.tagline,
  logo: T.end - T.logo,
} as const;
