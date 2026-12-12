import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { sPop } from "../animations/springs";

/**
 * Mori's own colour grammar, used as the film's typographic one:
 *   protein = blueberry, carbs = lime, fat = apricot.
 * Every number these render is taken from a real captured screen.
 */
export const MACRO = {
  protein: { label: "Protein", short: "P", color: COLORS.protein },
  carbs: { label: "Carbs", short: "C", color: COLORS.carbs },
  fat: { label: "Fat", short: "F", color: COLORS.fat },
} as const;

export type MacroKey = keyof typeof MACRO;

// ------------------------------------------------------------------- Ticker
/** A number that counts up on a spring — the reference's score counters. */
export const Ticker: React.FC<{
  to: number;
  from?: number;
  start?: number;
  /** frames to reach the value */
  span?: number;
  suffix?: string;
  decimals?: number;
  style?: React.CSSProperties;
}> = ({ to, from = 0, start = 0, span = 26, suffix = "", decimals = 0, style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + span], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const v = from + (to - from) * p;
  return (
    <span style={style}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
};

// ---------------------------------------------------------------- MacroChip
/** One P/C/F pill, as it appears under a meal card in the app. */
export const MacroChip: React.FC<{
  macro: MacroKey;
  grams: number;
  start?: number;
  size: number;
  /** count the grams up rather than showing them outright */
  tick?: boolean;
  dark?: boolean;
}> = ({ macro, grams, start = 0, size, tick = true, dark = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = MACRO[macro];
  const s = sPop({ frame, fps, delay: start });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.42,
        padding: `${size * 0.42}px ${size * 0.78}px`,
        borderRadius: size * 1.4,
        background: dark ? "rgba(255,255,255,0.06)" : "rgba(15,15,14,0.045)",
        border: `1px solid ${dark ? COLORS.ruleDark : "rgba(15,15,14,0.06)"}`,
        fontFamily: FONT_BODY,
        opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translateY(${(1 - s) * size * 0.7}px) scale(${0.9 + s * 0.1})`,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: size * 0.52,
          height: size * 0.52,
          borderRadius: "50%",
          background: m.color,
          display: "inline-block",
        }}
      />
      <span
        style={{
          fontSize: size,
          fontWeight: 500,
          color: dark ? COLORS.lightSoft : COLORS.inkSoft,
        }}
      >
        {m.label}
      </span>
      <span
        style={{
          fontSize: size * 1.05,
          fontWeight: 700,
          color: dark ? COLORS.light : COLORS.ink,
          fontFamily: FONT_HEAD,
          letterSpacing: "-0.01em",
        }}
      >
        {tick ? <Ticker to={grams} start={start + 2} span={22} suffix="g" /> : `${grams}g`}
      </span>
    </div>
  );
};

// ---------------------------------------------------------------- MacroBars
/** The P/C/F progress bars from the app's macro-day summary, filling on a spring. */
export const MacroBars: React.FC<{
  rows: { macro: MacroKey; value: number; target: number }[];
  width: number;
  start?: number;
  stagger?: number;
  dark?: boolean;
  fontSize?: number;
}> = ({ rows, width, start = 0, stagger = 8, dark = false, fontSize }) => {
  const frame = useCurrentFrame();
  const fs = fontSize ?? width * 0.042;
  const barH = fs * 0.62;

  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: fs * 0.72 }}>
      {rows.map((r, i) => {
        const m = MACRO[r.macro];
        const at = start + i * stagger;
        const p = interpolate(frame, [at, at + 34], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });
        const op = interpolate(frame, [at, at + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={r.macro}
            style={{
              display: "flex",
              alignItems: "center",
              gap: fs * 0.6,
              opacity: op,
              fontFamily: FONT_BODY,
            }}
          >
            <span
              style={{
                width: fs * 0.9,
                fontSize: fs,
                fontWeight: 700,
                color: dark ? COLORS.lightSoft : COLORS.inkSoft,
              }}
            >
              {m.short}
            </span>
            <div
              style={{
                flex: 1,
                height: barH,
                borderRadius: barH,
                background: dark ? "rgba(255,255,255,0.10)" : "rgba(15,15,14,0.09)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, (r.value / r.target) * 100 * p)}%`,
                  height: "100%",
                  borderRadius: barH,
                  background: m.color,
                }}
              />
            </div>
            <span
              style={{
                fontSize: fs * 0.95,
                fontWeight: 600,
                color: dark ? COLORS.light : COLORS.ink,
                fontVariantNumeric: "tabular-nums",
                minWidth: fs * 5.4,
                textAlign: "right",
              }}
            >
              <Ticker to={r.value} start={at + 2} span={30} suffix="g" /> / {r.target}g
            </span>
          </div>
        );
      })}
    </div>
  );
};
