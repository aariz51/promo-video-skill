import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, SCREEN_RATIO } from "../theme";
import { EASE } from "../animations/easings";

/**
 * A real app screen rendered as a thin physical slab — CSS perspective only, no
 * 3D scene. The reference always shows these counter-rotating *toward* flat
 * while the camera pushes in, so the surface feels like it is settling under you.
 *
 * `crop` lets a scene show one region of a tall portrait capture at full width
 * (0 = top of the screen, 1 = bottom) — this is how the film shows a card or a
 * control without ever showing a whole screen.
 */
export const Slab: React.FC<{
  src: string;
  /** rendered width in px */
  width: number;
  /** visible height in px; defaults to the full screen at this width */
  height?: number;
  /** 0–1 window into the tall capture */
  crop?: number;
  /** local frame */
  frame?: number;
  /** tilt in degrees at the start of the settle */
  tiltFrom?: number;
  /** tilt it settles toward */
  tiltTo?: number;
  yawFrom?: number;
  yawTo?: number;
  /** frames the settle takes */
  settle?: number;
  start?: number;
  radius?: number;
  shadow?: boolean;
  glow?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  src,
  width,
  height,
  crop = 0,
  frame: localFrame,
  tiltFrom = 46,
  tiltTo = 8,
  yawFrom = -10,
  yawTo = -2,
  settle = 70,
  start = 0,
  radius,
  shadow = true,
  glow,
  style,
  children,
}) => {
  const current = useCurrentFrame();
  const frame = localFrame ?? current;
  const fullH = width / SCREEN_RATIO;
  const h = height ?? fullH;
  const r = radius ?? width * 0.045;

  const p = interpolate(frame, [start, start + settle], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const tilt = tiltFrom + (tiltTo - tiltFrom) * p;
  const yaw = yawFrom + (yawTo - yawFrom) * p;
  const lift = (1 - p) * width * 0.1;

  // The window into the tall capture.
  const offset = -(fullH - h) * Math.max(0, Math.min(1, crop));

  return (
    <div
      style={{
        perspective: width * 3.2,
        perspectiveOrigin: "50% 44%",
        ...style,
      }}
    >
      <div
        style={{
          width,
          height: h,
          borderRadius: r,
          overflow: "hidden",
          position: "relative",
          background: COLORS.paper,
          transform: `translateY(${lift}px) rotateX(${tilt}deg) rotateZ(${yaw}deg)`,
          transformStyle: "preserve-3d",
          // Mori's screens are warm off-white on a warm off-white stage, so the
          // slab needs a hairline rim as well as a shadow or it dissolves.
          boxShadow: shadow
            ? `0 ${width * 0.1}px ${width * 0.19}px rgba(15,15,14,0.34), 0 ${
                width * 0.025
              }px ${width * 0.06}px rgba(15,15,14,0.18), 0 0 0 ${Math.max(
                1,
                width * 0.0022,
              )}px rgba(15,15,14,0.09)${glow ? `, 0 0 ${width * 0.2}px ${glow}` : ""}`
            : glow
              ? `0 0 ${width * 0.2}px ${glow}`
              : undefined,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            position: "absolute",
            left: 0,
            top: offset,
            width,
            height: fullH,
            objectFit: "cover",
            display: "block",
          }}
        />
        {/* A faint sheen so the slab reads as a surface catching light. */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(168deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 38%)",
            pointerEvents: "none",
          }}
        />
        {children}
      </div>
    </div>
  );
};
