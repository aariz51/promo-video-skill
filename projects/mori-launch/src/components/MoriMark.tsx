import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, LOGO } from "../theme";
import { pulse } from "../animations/motion";
import { sPop } from "../animations/springs";

/**
 * The app mark. Two jobs in this film:
 *   · the thinking beat — it rotates while Mori reads the meal
 *   · the lockup — an app-icon tile with a soft shadow and a heartbeat pulse
 *
 * The supplied logo already sits on warm off-white, so the tile keeps that
 * ground rather than compositing the mark onto a new one.
 */
export const MoriMark: React.FC<{
  size: number;
  /** frame the mark pops in */
  start?: number;
  /** degrees per 60 frames while "thinking"; 0 = static */
  spin?: number;
  /** heartbeat pulse on the tile shadow + scale */
  beat?: boolean;
  tile?: boolean;
  glow?: string;
  style?: React.CSSProperties;
}> = ({ size, start = 0, spin = 0, beat = false, tile = true, glow, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = sPop({ frame, fps, delay: start });
  const rot = spin ? ((frame - start) / 60) * spin : 0;
  const b = beat ? pulse(frame - start, 74) : 0;
  const scale = (0.86 + s * 0.14) * (beat ? 1 + b * 0.022 : 1);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: tile ? size * 0.232 : "50%",
        overflow: "hidden",
        background: COLORS.paperWarm,
        transform: `scale(${scale}) rotate(${rot}deg)`,
        opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        boxShadow: tile
          ? `0 ${size * 0.09}px ${size * 0.2}px rgba(6,6,5,0.42), 0 0 ${
              size * (0.34 + b * 0.16)
            }px ${glow ?? `${COLORS.lime}4D`}`
          : glow
            ? `0 0 ${size * 0.4}px ${glow}`
            : undefined,
        ...style,
      }}
    >
      <Img
        src={staticFile(LOGO)}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
  );
};
