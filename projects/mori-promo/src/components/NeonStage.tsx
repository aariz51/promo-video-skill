import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { BG_DARK, COLORS } from "../theme";
import { pulse, seed } from "../animations/motion";

export const NeonStage: React.FC<{
  children?: React.ReactNode;
  accent?: string;
  quiet?: boolean;
}> = ({ children, accent = COLORS.blueberry, quiet = false }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const glow = 0.72 + pulse(frame, 150) * 0.28;
  const motes = new Array(quiet ? 8 : 18).fill(0).map((_, index) => {
    const x = seed(index + 7) * width;
    const baseY = seed(index + 71) * height;
    const y = ((baseY - frame * (0.12 + seed(index + 19) * 0.22)) % height + height) % height;
    const size = 2 + seed(index + 37) * 7;
    return { x, y, size, opacity: 0.06 + seed(index + 103) * 0.12 };
  });

  return (
    <AbsoluteFill style={{ background: BG_DARK, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: "8%",
          right: "8%",
          bottom: "-10%",
          height: "35%",
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${accent}4D 0%, ${accent}12 42%, transparent 72%)`,
          filter: "blur(34px)",
          opacity: glow,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "18%",
          right: "18%",
          bottom: height * 0.105,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${accent}AA, transparent)`,
          filter: "blur(1px)",
          opacity: quiet ? 0.38 : 0.62,
        }}
      />
      {motes.map((mote, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: mote.x,
            top: mote.y,
            width: mote.size,
            height: mote.size,
            borderRadius: "50%",
            background: index % 3 === 0 ? COLORS.lime : accent,
            boxShadow: `0 0 ${mote.size * 4}px ${index % 3 === 0 ? COLORS.lime : accent}`,
            opacity: mote.opacity,
          }}
        />
      ))}
      {children}
    </AbsoluteFill>
  );
};
