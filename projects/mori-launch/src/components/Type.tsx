import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { sPop } from "../animations/springs";

/**
 * The reference's three typographic devices, rebuilt for Mori.
 *
 *   <TypeOn>      letter-by-letter with a blinking caret (the prelude)
 *   <WordAppend>  words append one at a time; the line auto-scales down and
 *                 anchors right once it outgrows the frame (the signature move)
 *   <SwapLine>    enormous cropped type swapping in place through blur + scale
 */

// ---------------------------------------------------------------- width model
// Remotion renders offscreen, so DOM measurement is unreliable mid-render.
// Inter's average advance is stable enough to model: this returns a width in
// em units for a string at a given weight, which is all the auto-fit needs.
// Calibrated against rendered Inter 800 stills — heavy weights run noticeably
// wider than the regular-weight averages you would guess from a metrics table.
const ADVANCE: Record<string, number> = {
  " ": 0.3, i: 0.3, j: 0.32, l: 0.3, t: 0.4, f: 0.4, r: 0.44, I: 0.34,
  ".": 0.3, ",": 0.3, "'": 0.25, "’": 0.25, "!": 0.32, ":": 0.3,
  m: 0.94, w: 0.82, M: 0.92, W: 1.0, "—": 1.05,
};
export const emWidth = (text: string, tracking = 0) => {
  let w = 0;
  for (const ch of text) {
    w += ADVANCE[ch] ?? (ch === ch.toUpperCase() && ch !== ch.toLowerCase() ? 0.72 : 0.6);
    w += tracking;
  }
  return w;
};

// ------------------------------------------------------------------ one word
export type Word = {
  text: string;
  color?: string;
  /** CSS gradient for a gradient-filled keyword. */
  gradient?: string;
};

const WordSpan: React.FC<{ word: Word; style?: React.CSSProperties }> = ({ word, style }) => {
  if (word.gradient) {
    return (
      <span
        style={{
          backgroundImage: word.gradient,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          ...style,
        }}
      >
        {word.text}
      </span>
    );
  }
  return <span style={{ color: word.color ?? COLORS.ink, ...style }}>{word.text}</span>;
};

// ------------------------------------------------------------------- TypeOn
export const TypeOn: React.FC<{
  text: string;
  /** frames per character */
  per?: number;
  start?: number;
  fontSize: number;
  weight?: number;
  tracking?: number;
  color?: string;
  caret?: boolean;
  caretColor?: string;
  /** frame the caret stops blinking and fades */
  caretOut?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  per = 3,
  start = 0,
  fontSize,
  weight = 800,
  tracking = -0.02,
  color = COLORS.light,
  caret = true,
  caretColor = COLORS.lime,
  caretOut,
  style,
}) => {
  const frame = useCurrentFrame();
  const shown = Math.max(0, Math.min(text.length, Math.floor((frame - start) / per)));
  const done = shown >= text.length;
  const blink = Math.floor(frame / 18) % 2 === 0;
  const caretOp = caretOut != null
    ? interpolate(frame, [caretOut, caretOut + 10], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <span
      style={{
        fontFamily: FONT_HEAD,
        fontSize,
        fontWeight: weight,
        letterSpacing: `${tracking}em`,
        color,
        whiteSpace: "pre",
        display: "inline-flex",
        alignItems: "baseline",
        ...style,
      }}
    >
      {text.slice(0, shown)}
      {caret && caretOp > 0 ? (
        <span
          style={{
            display: "inline-block",
            width: fontSize * 0.055,
            height: fontSize * 0.92,
            marginLeft: fontSize * 0.05,
            background: caretColor,
            borderRadius: fontSize * 0.02,
            transform: "translateY(0.1em)",
            opacity: (done && !blink ? 0.15 : 1) * caretOp,
          }}
        />
      ) : null}
    </span>
  );
};

// --------------------------------------------------------------- WordAppend
export const WordAppend: React.FC<{
  words: Word[];
  /** frame each word lands (same length as `words`) */
  starts: number[];
  /** largest size the line is allowed to be */
  maxSize: number;
  /** smallest size before the line is allowed to crop off the frame edges */
  minSize?: number;
  /** usable width, in px; defaults to 86% of the frame */
  maxWidth?: number;
  weight?: number;
  tracking?: number;
  align?: "center" | "left";
  /** word indices after which the line wraps — pass `[]` for a single row */
  breakAfter?: number[];
  /**
   * Ignore `minSize` and shrink until the line fits. Vertical cuts wrap instead
   * of cropping, but a single-row landscape line has nowhere to go — without
   * this the first word runs off the frame and the claim reads as broken.
   */
  neverCrop?: boolean;
  style?: React.CSSProperties;
}> = ({
  words,
  starts,
  maxSize,
  minSize,
  maxWidth,
  weight = 800,
  tracking = -0.025,
  align = "center",
  breakAfter,
  neverCrop = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const avail = maxWidth ?? width * 0.86;
  const floor = minSize ?? maxSize * 0.52;

  // How many words are on screen (a word counts once it starts arriving).
  const visible = Math.max(1, starts.filter((s) => frame >= s).length);

  // Split the words into rows. A 9:16 frame cannot hold a long claim on one line
  // at heroic size, so scenes pass break points for the vertical cut and none
  // for the landscape one — same words, same beats, one shared font size.
  const rowsOf = (count: number) => {
    const rows: { word: Word; index: number }[][] = [[]];
    for (let i = 0; i < count; i++) {
      rows[rows.length - 1].push({ word: words[i], index: i });
      if (breakAfter?.includes(i) && i < count - 1) rows.push([]);
    }
    return rows;
  };
  const rowText = (row: { word: Word }[]) => row.map((r) => r.word.text).join(" ");

  // Auto-fit off the *widest* row, so every row shares one size.
  const fitFor = (count: number) => {
    const widest = Math.max(...rowsOf(count).map((r) => emWidth(rowText(r), tracking)), 0.001);
    const fit = Math.min(maxSize, avail / widest);
    return neverCrop ? fit : Math.max(floor, fit);
  };

  // Ease the size change so the shrink reads as motion, not a jump.
  const lastStart = starts[visible - 1] ?? 0;
  const settle = interpolate(frame, [lastStart, lastStart + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const size = fitFor(Math.max(1, visible - 1)) * (1 - settle) + fitFor(visible) * settle;

  // Once a row is wider than the frame, drift it left so the newest word stays
  // on screen and the earliest words crop off — as the reference does.
  const overflowOf = (count: number, s: number) => {
    if (align === "left") return 0;
    const widest = Math.max(...rowsOf(count).map((r) => emWidth(rowText(r), tracking)), 0);
    return -Math.max(0, widest * s - avail) / 2;
  };
  const shift =
    overflowOf(Math.max(1, visible - 1), fitFor(Math.max(1, visible - 1))) * (1 - settle) +
    overflowOf(visible, fitFor(visible)) * settle;

  const rows = rowsOf(visible);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: align === "left" ? "flex-start" : "center",
        width: "100%",
        transform: `translateX(${shift}px)`,
        fontFamily: FONT_HEAD,
        fontSize: size,
        fontWeight: weight,
        letterSpacing: `${tracking}em`,
        lineHeight: 1.06,
        ...style,
      }}
    >
      {rows.map((row, r) => (
        <div
          key={r}
          style={{
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "baseline",
            gap: size * 0.24,
          }}
        >
          {row.map(({ word, index }) => {
            const s = sPop({ frame, fps, delay: starts[index] });
            const blur = interpolate(s, [0, 1], [size * 0.06, 0]);
            return (
              <WordSpan
                key={index}
                word={word}
                style={{
                  display: "inline-block",
                  opacity: interpolate(s, [0, 0.45], [0, 1], { extrapolateRight: "clamp" }),
                  transform: `translateY(${(1 - s) * size * 0.16}px) scale(${0.94 + s * 0.06})`,
                  filter: blur > 0.4 ? `blur(${blur}px)` : undefined,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ----------------------------------------------------------------- SwapLine
export const SwapLine: React.FC<{
  lines: (string | Word[])[];
  /** frame each line takes over */
  starts: number[];
  fontSize: number;
  weight?: number;
  tracking?: number;
  color?: string;
  /** frames the outgoing line takes to blur away */
  swap?: number;
  align?: "center" | "left";
  /**
   * Fixed line box, in px. Centring a word inside its box puts words *with*
   * descenders on a different baseline from words without — so when a swapping
   * word has to sit beside static type, pin the line box instead of centring.
   */
  lineBox?: number;
  style?: React.CSSProperties;
}> = ({
  lines,
  starts,
  fontSize,
  weight = 800,
  tracking = -0.035,
  color = COLORS.white,
  swap = 12,
  align = "center",
  lineBox,
  style,
}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "relative", width: "100%", ...style }}>
      {lines.map((line, i) => {
        const inAt = starts[i];
        const outAt = starts[i + 1] ?? Infinity;
        if (frame < inAt - swap || frame > outAt) return null;

        const enter = interpolate(frame, [inAt, inAt + swap + 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });
        const exit = Number.isFinite(outAt)
          ? interpolate(frame, [outAt - swap, outAt], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.in,
            })
          : 0;

        const op = enter * (1 - exit);
        const scale = 1.07 - enter * 0.07 - exit * 0.05;
        const blur = (1 - enter) * fontSize * 0.09 + exit * fontSize * 0.08;

        const words: Word[] = typeof line === "string" ? [{ text: line, color }] : line;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              display: lineBox ? "block" : "flex",
              alignItems: "center",
              justifyContent: align === "left" ? "flex-start" : "center",
              textAlign: align === "left" ? "left" : "center",
              fontFamily: FONT_HEAD,
              fontSize,
              fontWeight: weight,
              letterSpacing: `${tracking}em`,
              lineHeight: lineBox ? `${lineBox}px` : 1,
              whiteSpace: "nowrap",
              opacity: op,
              transformOrigin: align === "left" ? "left center" : "center",
              transform: `scale(${scale})`,
              filter: blur > 0.5 ? `blur(${blur}px)` : undefined,
              gap: fontSize * 0.22,
            }}
          >
            {words.map((w, k) => (
              <WordSpan key={k} word={{ color, ...w }} />
            ))}
          </div>
        );
      })}
    </div>
  );
};
