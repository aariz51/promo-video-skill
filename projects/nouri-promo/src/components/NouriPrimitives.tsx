import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD } from "../theme";
import { bob, seed } from "../animations/motion";
import { sEnter, sPop } from "../animations/springs";

export const SceneShell: React.FC<{
  children: React.ReactNode;
  dark?: boolean;
  particleCount?: number;
}> = ({ children, dark = false, particleCount = 18 }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const dots = new Array(particleCount).fill(0).map((_, i) => {
    const x = seed(i + 20) * width + Math.sin(frame / (80 + i * 3)) * 24;
    const y = ((seed(i + 90) * height - frame * (0.22 + seed(i) * 0.45)) % height + height) % height;
    const size = 7 + seed(i + 41) * 24;
    const color = i % 3 === 0 ? COLORS.clay : i % 3 === 1 ? COLORS.sage : COLORS.honey;
    return { x, y, size, color, op: 0.08 + seed(i + 13) * 0.12 };
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: dark
          ? `radial-gradient(circle at 50% 38%, ${COLORS.pineGlow} 0%, ${COLORS.pine} 48%, ${COLORS.ink} 100%)`
          : `radial-gradient(circle at 50% 36%, ${COLORS.white} 0%, ${COLORS.paper} 45%, ${COLORS.cream} 100%)`,
      }}
    >
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {dots.map((d, i) => {
          const s = sEnter({ frame, fps, delay: i });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: d.x,
                top: d.y,
                width: d.size,
                height: d.size,
                marginLeft: -d.size / 2,
                marginTop: -d.size / 2,
                borderRadius: "50%",
                background: d.color,
                opacity: d.op * s,
                filter: "blur(7px)",
              }}
            />
          );
        })}
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};

export const MicroPill: React.FC<{
  text: string;
  delay?: number;
  tint?: string;
  dark?: boolean;
  style?: React.CSSProperties;
}> = ({ text, delay = 0, tint = COLORS.pine, dark = false, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = sPop({ frame, fps, delay });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px 24px",
        borderRadius: 999,
        background: dark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.78)",
        border: `1.5px solid ${dark ? "rgba(255,255,255,0.20)" : "rgba(23,63,42,0.11)"}`,
        color: dark ? COLORS.white : tint,
        boxShadow: `0 22px 55px ${dark ? "rgba(0,0,0,0.18)" : "rgba(23,63,42,0.12)"}`,
        fontFamily: FONT_BODY,
        fontSize: 25,
        fontWeight: 800,
        letterSpacing: 1,
        textTransform: "uppercase",
        opacity: interpolate(s, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(s, [0, 1], [30, 0]) + bob(frame + delay, 4, 150)}px) scale(${interpolate(s, [0, 1], [0.9, 1])})`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const MetricCard: React.FC<{
  value: string;
  label: string;
  delay?: number;
  tint?: string;
  style?: React.CSSProperties;
}> = ({ value, label, delay = 0, tint = COLORS.pine, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = sEnter({ frame, fps, delay });

  return (
    <div
      style={{
        width: 220,
        height: 150,
        borderRadius: 34,
        background: "rgba(255,255,255,0.83)",
        border: "1.5px solid rgba(23,63,42,0.10)",
        boxShadow: `0 28px 70px ${tint}24`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 28px",
        fontFamily: FONT_BODY,
        opacity: interpolate(s, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(s, [0, 1], [42, 0])}px) scale(${interpolate(s, [0, 1], [0.88, 1])})`,
        ...style,
      }}
    >
      <div style={{ fontFamily: FONT_HEAD, color: COLORS.ink, fontSize: 54, fontWeight: 800, lineHeight: 0.9 }}>
        {value}
      </div>
      <div style={{ color: tint, fontSize: 20, fontWeight: 900, letterSpacing: 3, marginTop: 12 }}>
        {label}
      </div>
    </div>
  );
};

const RAW_W = 1320;
const RAW_H = 2868;

export const ScreenshotCrop: React.FC<{
  src: string;
  crop: { x: number; y: number; w: number; h: number };
  width: number;
  radius?: number;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ src, crop, width, radius = 34, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = sEnter({ frame, fps, delay });
  const scale = width / crop.w;
  const height = width * (crop.h / crop.w);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        background: COLORS.paper,
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 34px 84px rgba(23,63,42,0.18)",
        border: "1.5px solid rgba(255,255,255,0.76)",
        opacity: interpolate(s, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(s, [0, 1], [48, 0])}px) scale(${interpolate(s, [0, 1], [0.88, 1])})`,
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          width: RAW_W * scale,
          height: RAW_H * scale,
          left: -crop.x * scale,
          top: -crop.y * scale,
        }}
      />
    </div>
  );
};

export const AppStoreBadge: React.FC<{ delay?: number; style?: React.CSSProperties }> = ({
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = sPop({ frame, fps, delay });
  return (
    <div
      style={{
        width: 310,
        height: 92,
        borderRadius: 24,
        background: COLORS.ink,
        color: COLORS.white,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        fontFamily: FONT_BODY,
        boxShadow: "0 26px 58px rgba(0,0,0,0.22)",
        opacity: interpolate(s, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px) scale(${interpolate(s, [0, 1], [0.92, 1])})`,
        ...style,
      }}
    >
      <div style={{ fontSize: 42, lineHeight: 1 }}>A</div>
      <div>
        <div style={{ fontSize: 17, fontWeight: 700, opacity: 0.8 }}>Download on the</div>
        <div style={{ fontSize: 34, fontWeight: 900, marginTop: -4 }}>App Store</div>
      </div>
    </div>
  );
};
