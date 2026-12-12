import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY } from "../theme";
import { EASE } from "../animations/easings";
import { sEnter } from "../animations/springs";

/**
 * The workhorse of the reference's language: one *fragment* of product UI —
 * a card, a row, a pill — floating on the stage with a soft drop shadow.
 * Showing fragments instead of whole screens is what keeps a dense product
 * legible at speed.
 */
export const UICard: React.FC<{
  width: number;
  /** local frame */
  frame?: number;
  start?: number;
  radius?: number;
  dark?: boolean;
  /** dim the card so something can lift out of it (0 = untouched) */
  dim?: number;
  padding?: number;
  border?: string;
  glow?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  width,
  frame: localFrame,
  start = 0,
  radius,
  dark = false,
  dim = 0,
  padding,
  border,
  glow,
  style,
  children,
}) => {
  const current = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = localFrame ?? current;
  const s = sEnter({ frame, fps, delay: start });
  const r = radius ?? width * 0.052;
  const pad = padding ?? width * 0.055;

  return (
    <div
      style={{
        width,
        borderRadius: r,
        padding: pad,
        boxSizing: "border-box",
        background: dark ? COLORS.nightSurface : COLORS.surface,
        border: border ?? `1px solid ${dark ? COLORS.ruleDark : "rgba(15,15,14,0.06)"}`,
        fontFamily: FONT_BODY,
        color: dark ? COLORS.light : COLORS.ink,
        boxShadow: `0 ${width * 0.05}px ${width * 0.11}px rgba(15,15,14,${
          dark ? 0.5 : 0.13
        }), 0 ${width * 0.01}px ${width * 0.03}px rgba(15,15,14,0.08)${
          glow ? `, 0 0 ${width * 0.16}px ${glow}` : ""
        }`,
        opacity:
          interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }) * (1 - dim * 0.55),
        transform: `translateY(${(1 - s) * width * 0.07}px) scale(${0.955 + s * 0.045})`,
        filter: dim > 0 ? `brightness(${1 - dim * 0.42}) saturate(${1 - dim * 0.4})` : undefined,
        position: "relative",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * A card row that springs in and *pushes the card's height* — the reference's
 * "cards that build themselves". Height is animated so the parent grows.
 */
export const CardRow: React.FC<{
  frame: number;
  start: number;
  height: number;
  /** frames the row takes to open */
  open?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ frame, start, height, open = 16, style, children }) => {
  const p = interpolate(frame, [start, start + open], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  if (p <= 0) return null;
  return (
    <div
      style={{
        height: height * p,
        overflow: "hidden",
        opacity: interpolate(p, [0.2, 0.75], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        ...style,
      }}
    >
      <div style={{ height, transform: `translateY(${(1 - p) * -height * 0.35}px)` }}>
        {children}
      </div>
    </div>
  );
};
