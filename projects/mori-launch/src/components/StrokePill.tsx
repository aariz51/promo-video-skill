import React from "react";
import { interpolate } from "remotion";
import { EASE } from "../animations/easings";

/**
 * The reference's signature opener: a hairline draws left→right beneath the
 * line, then its ends curve upward and close into a rounded pill around it —
 * one continuous stroke becoming a container.
 *
 * Built as a single rounded-rect path whose start point is the bottom-left, so
 * animating strokeDashoffset draws it in exactly that order: bottom edge, right
 * cap, top edge, left cap. The box also contracts from `wideBy` to its final
 * width while the stroke closes, which is what makes it read as a morph rather
 * than a reveal.
 */
export const StrokePill: React.FC<{
  width: number;
  height: number;
  /** 0 → nothing drawn, 1 → fully closed pill */
  progress: number;
  color?: string;
  strokeWidth?: number;
  /** how much wider the hairline starts than the final pill */
  wideBy?: number;
  glow?: string;
}> = ({
  width,
  height,
  progress,
  color = "rgba(246,245,239,0.55)",
  strokeWidth = 2,
  wideBy = 1.55,
  glow,
}) => {
  const p = Math.max(0, Math.min(1, progress));

  // The box contracts to final size over the second half of the draw.
  const grow = interpolate(p, [0.34, 1], [wideBy, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const w = width * grow;
  const h = height;
  const r = h / 2;

  // Path starting at bottom-left, running right along the bottom edge first.
  const inset = strokeWidth / 2;
  const x0 = inset;
  const y0 = h - inset;
  const x1 = w - inset;
  const y1 = inset;
  const d = [
    `M ${x0 + r} ${y0}`,
    `L ${x1 - r} ${y0}`,
    `A ${r - inset} ${r - inset} 0 0 0 ${x1 - r} ${y1}`,
    `L ${x0 + r} ${y1}`,
    `A ${r - inset} ${r - inset} 0 0 0 ${x0 + r} ${y0}`,
  ].join(" ");

  // Total path length, approximated: two straight runs + two semicircular caps.
  const len = 2 * (w - 2 * r) + 2 * Math.PI * (r - inset);
  const drawn = interpolate(p, [0, 1], [0, len], { extrapolateRight: "clamp" });

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        overflow: "visible",
        filter: glow ? `drop-shadow(0 0 ${h * 0.22}px ${glow})` : undefined,
      }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${len} ${len}`}
        strokeDashoffset={len - drawn}
      />
    </svg>
  );
};
