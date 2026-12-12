import React from "react";
import { interpolate } from "remotion";
import { EASE } from "../animations/easings";

/**
 * The reference's sonar: concentric rounded-rectangle rings radiating out from
 * a pill, each a scaled copy of the pill's own silhouette. Reads as the object
 * broadcasting rather than a generic glow.
 */
export const Ripples: React.FC<{
  /** the source pill's size */
  width: number;
  height: number;
  /** local frame */
  frame: number;
  start?: number;
  rings?: number;
  /** frames between successive rings leaving the source */
  stagger?: number;
  /** frames a ring takes to travel out and fade */
  life?: number;
  color?: string;
  maxScale?: number;
  filled?: boolean;
}> = ({
  width,
  height,
  frame,
  start = 0,
  rings = 5,
  stagger = 9,
  life = 62,
  color = "#BBEE49",
  maxScale = 4.2,
  filled = true,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
      }}
    >
      {Array.from({ length: rings }).map((_, i) => {
        const t = frame - start - i * stagger;
        if (t < 0 || t > life) return null;
        const p = interpolate(t, [0, life], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });
        const scale = 1 + (maxScale - 1) * p;
        const op = interpolate(p, [0, 0.12, 1], [0, 0.55, 0]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: -(width * scale) / 2,
              top: -(height * scale) / 2,
              width: width * scale,
              height: height * scale,
              borderRadius: (height * scale) / 2,
              background: filled ? color : undefined,
              border: filled ? undefined : `2px solid ${color}`,
              opacity: op * (filled ? 0.3 : 1),
            }}
          />
        );
      })}
    </div>
  );
};
