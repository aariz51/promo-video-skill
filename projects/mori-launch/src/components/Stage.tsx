import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";

/**
 * The film's continuity: two stages, alternated as punctuation.
 *
 *   PAPER — Mori's warm off-white, lit by huge soft lime / blueberry / apricot
 *           washes that drift across the whole frame.
 *   NIGHT — warm near-black, lit by lime and blueberry *crescents* pinned to a
 *           frame edge.
 *
 * Nothing is ever evenly lit; the blooms are the light source. Drift is
 * frame-derived sine so it is deterministic across renders.
 */

type Bloom = {
  color: string;
  /** centre, as a fraction of the frame */
  x: number;
  y: number;
  /** diameter, as a fraction of the frame's larger side */
  size: number;
  opacity: number;
  /** drift amplitude as a fraction of the frame */
  amp?: number;
  period?: number;
  phase?: number;
  blur?: number;
};

export type StageVariant = "paper" | "paperWash" | "night" | "nightDeep";

const PRESETS: Record<StageVariant, Bloom[]> = {
  // Quiet paper — the default light stage for product beats. Kept pale and
  // chromatically mixed; a lime-only tint turns the warm paper olive.
  paper: [
    { color: COLORS.carbs, x: 0.2, y: 0.26, size: 0.95, opacity: 0.2, amp: 0.05, period: 320 },
    { color: COLORS.protein, x: 0.86, y: 0.58, size: 1.0, opacity: 0.17, amp: 0.045, period: 380, phase: 2.1 },
    { color: COLORS.fat, x: 0.58, y: 0.94, size: 0.85, opacity: 0.15, amp: 0.04, period: 290, phase: 4.2 },
  ],
  // Full-bleed wash for the type-only claims. Saturated enough to be a *light
  // source* rather than a tint, but the three macro hues are balanced against
  // each other so no single one dominates and greys the paper out.
  paperWash: [
    { color: COLORS.carbs, x: 0.26, y: 0.36, size: 1.15, opacity: 0.44, amp: 0.07, period: 260 },
    { color: COLORS.protein, x: 0.8, y: 0.44, size: 1.1, opacity: 0.4, amp: 0.065, period: 300, phase: 2.4 },
    { color: COLORS.fat, x: 0.48, y: 0.82, size: 1.15, opacity: 0.42, amp: 0.055, period: 340, phase: 4.6 },
    { color: COLORS.limeSoft, x: 0.66, y: 0.18, size: 0.8, opacity: 0.34, amp: 0.05, period: 410, phase: 1.2 },
  ],
  // Night with a lime crescent sweeping the lower-left, blueberry opposite.
  night: [
    { color: COLORS.lime, x: 0.16, y: 0.86, size: 1.0, opacity: 0.4, amp: 0.05, period: 300 },
    { color: COLORS.protein, x: 0.9, y: 0.2, size: 0.85, opacity: 0.26, amp: 0.045, period: 360, phase: 2.8 },
  ],
  // Night, dialled down — for the lockup, where the mark is the brightest thing.
  nightDeep: [
    { color: COLORS.lime, x: 0.5, y: 1.02, size: 1.1, opacity: 0.26, amp: 0.03, period: 400 },
    { color: COLORS.protein, x: 0.14, y: 0.16, size: 0.7, opacity: 0.14, amp: 0.035, period: 340, phase: 3.4 },
  ],
};

const isNight = (v: StageVariant) => v === "night" || v === "nightDeep";

export const Stage: React.FC<{
  variant: StageVariant;
  /** Scales every bloom's opacity — use to swell into or out of a beat. */
  intensity?: number;
  blooms?: Bloom[];
  children?: React.ReactNode;
}> = ({ variant, intensity = 1, blooms, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const major = Math.max(width, height);
  const list = blooms ?? PRESETS[variant];
  const night = isNight(variant);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: night ? COLORS.night : COLORS.paper,
        overflow: "hidden",
      }}
    >
      {list.map((b, i) => {
        const amp = (b.amp ?? 0.04) * major;
        const period = b.period ?? 320;
        const phase = b.phase ?? 0;
        const dx = Math.sin((frame / period) * Math.PI * 2 + phase) * amp;
        const dy = Math.cos((frame / period) * Math.PI * 2 + phase * 1.3) * amp * 0.7;
        const d = b.size * major;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x * width - d / 2 + dx,
              top: b.y * height - d / 2 + dy,
              width: d,
              height: d,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${b.color} 0%, ${b.color}00 68%)`,
              opacity: Math.max(0, Math.min(1, b.opacity * intensity)),
              filter: `blur(${b.blur ?? Math.round(major * 0.055)}px)`,
              // Night blooms are light being added; paper blooms are pigment
              // laid *on* the paper. `multiply` would drag the warm ground
              // toward olive, so paper composites normally instead.
              mixBlendMode: night ? "screen" : "normal",
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* Paper needs a pool of light in the middle so type stays readable over
          the washes; night needs a vignette so the crescents feel like light. */}
      {night ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 46%, rgba(11,11,10,0) 34%, rgba(6,6,5,0.72) 100%)`,
            pointerEvents: "none",
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            // A pool of light in the middle so type stays readable over the
            // washes — lighter on the full-bleed variant, where the colour
            // itself is the subject.
            background: `radial-gradient(ellipse at 50% 42%, ${COLORS.paperWarm}${
              variant === "paperWash" ? "59" : "CC"
            } 0%, ${COLORS.paperWarm}22 44%, rgba(248,247,242,0) 72%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {children}
    </AbsoluteFill>
  );
};
