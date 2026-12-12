import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";
import { EASE } from "../animations/easings";
import { sEnter } from "../animations/springs";

/**
 * The reference's chunky hand cursor, re-inked to Mori. It arrives *before* the
 * press, dips on the click, and a soft ring pulses out of the hit point. Every
 * press in this film changes visible state — nothing decorative.
 */
export const Cursor: React.FC<{
  /** target, in px relative to the parent */
  x: number;
  y: number;
  /** where it flies in from; defaults to below-right of the target */
  fromX?: number;
  fromY?: number;
  size?: number;
  /** frame it starts flying in */
  arrive: number;
  /** frame the click lands */
  press: number;
  /** frame it fades out */
  exit?: number;
  ring?: boolean;
  ringColor?: string;
}> = ({
  x,
  y,
  fromX,
  fromY,
  size = 92,
  arrive,
  press,
  exit,
  ring = true,
  ringColor = COLORS.lime,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < arrive - 2) return null;

  const fx = fromX ?? x + size * 1.5;
  const fy = fromY ?? y + size * 1.9;

  const s = sEnter({ frame, fps, delay: arrive });
  const cx = fx + (x - fx) * s;
  const cy = fy + (y - fy) * s;

  // The dip: scale down hard for 5 frames on the press, then recover.
  const dip = interpolate(frame, [press - 3, press, press + 6], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const scale = (0.4 + 0.6 * s) * (1 - dip * 0.16);

  const op = exit != null
    ? interpolate(frame, [exit, exit + 10], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  // Ring pulse out of the hit point.
  const rp = interpolate(frame, [press, press + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  return (
    <>
      {ring && rp > 0 && rp < 1 ? (
        <div
          style={{
            position: "absolute",
            left: x - size * 1.1,
            top: y - size * 1.1,
            width: size * 2.2,
            height: size * 2.2,
            borderRadius: "50%",
            border: `${Math.max(2, size * 0.035)}px solid ${ringColor}`,
            transform: `scale(${0.3 + rp * 1.1})`,
            opacity: (1 - rp) * 0.75 * op,
            pointerEvents: "none",
          }}
        />
      ) : null}

      <svg
        width={size}
        height={size * 1.16}
        viewBox="0 0 64 74"
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          transform: `scale(${scale})`,
          transformOrigin: "18% 14%",
          opacity: op,
          filter: `drop-shadow(0 ${size * 0.13}px ${size * 0.2}px rgba(15,15,14,0.32))`,
          pointerEvents: "none",
        }}
      >
        {/* Pointing hand, in Mori ink with a lime cuff. */}
        <path
          d="M20 5c0-2.8 2.2-5 5-5s5 2.2 5 5v26.5l3.4-3.1c1.9-1.7 4.8-1.6 6.6.2l.4.4 8.6 9.6c2.1 2.3 3.2 5.3 3.2 8.4V57c0 8.3-6.7 15-15 15H29c-4.2 0-8.2-1.8-11-4.9L5.6 53.6c-2-2.2-1.9-5.6.2-7.7 2-2 5.2-2.1 7.3-.3L20 51.4V5z"
          fill={COLORS.surface}
          stroke={COLORS.ink}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <path
          d="M25.5 66.5h11.7c5.1 0 9.3-3.6 9.3-8.1"
          fill="none"
          stroke={COLORS.limeDeep}
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      </svg>
    </>
  );
};
