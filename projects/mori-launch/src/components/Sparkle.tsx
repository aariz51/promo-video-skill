import React from "react";
import { interpolate } from "remotion";
import { COLORS } from "../theme";
import { EASE } from "../animations/easings";
import { seed } from "../animations/motion";

/** A four-point sparkle — the reward accent on brand and success beats. */
export const Sparkle: React.FC<{
  size: number;
  color?: string;
  opacity?: number;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ size, color = COLORS.lime, opacity = 1, rotate = 0, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ opacity, transform: `rotate(${rotate}deg)`, ...style }}
  >
    <path
      d="M12 0c.5 6 1.5 6.5 12 12-10.5 5.5-11.5 6-12 12-.5-6-1.5-6.5-12-12C10.5 6.5 11.5 6 12 0z"
      fill={color}
    />
  </svg>
);

/** A short deterministic burst of sparkles around a point. */
export const SparkleBurst: React.FC<{
  frame: number;
  start?: number;
  count?: number;
  radius: number;
  size: number;
  color?: string;
  life?: number;
}> = ({ frame, start = 0, count = 9, radius, size, color = COLORS.lime, life = 46 }) => (
  <div style={{ position: "absolute", left: "50%", top: "50%", pointerEvents: "none" }}>
    {Array.from({ length: count }).map((_, i) => {
      const t = frame - start - i * 2;
      if (t < 0 || t > life) return null;
      const p = interpolate(t, [0, life], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.out,
      });
      const a = seed(i * 3 + 1) * Math.PI * 2;
      const r = radius * (0.45 + seed(i * 7 + 3) * 0.75) * p;
      const sz = size * (0.55 + seed(i * 11 + 5) * 0.7);
      return (
        <Sparkle
          key={i}
          size={sz}
          color={color}
          opacity={Math.sin(p * Math.PI) * 0.95}
          rotate={p * 90}
          style={{
            position: "absolute",
            left: Math.cos(a) * r - sz / 2,
            top: Math.sin(a) * r - sz / 2,
          }}
        />
      );
    })}
  </div>
);
