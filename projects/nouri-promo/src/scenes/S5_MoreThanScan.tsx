import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD } from "../theme";
import { sEnter } from "../animations/springs";
import { Whoosh } from "../components/Whoosh";
import { SceneShell } from "../components/NouriPrimitives";

const features = [
  { label: "Food checks", sub: "Ask before a bite", tint: COLORS.pine, mark: "?" },
  { label: "Meal logging", sub: "Plain language in", tint: COLORS.clay, mark: "+" },
  { label: "Private journal", sub: "Meals worth remembering", tint: COLORS.honey, mark: "#" },
];

const FeatureCard: React.FC<{
  label: string;
  sub: string;
  tint: string;
  mark: string;
  delay: number;
}> = ({ label, sub, tint, mark, delay }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const s = sEnter({ frame, fps, delay });
  return (
    <div
      style={{
        width: wide ? 360 : 340,
        height: wide ? 310 : 248,
        borderRadius: wide ? 40 : 34,
        background: "rgba(255,255,255,0.80)",
        border: "1.5px solid rgba(23,63,42,0.10)",
        boxShadow: `0 34px 86px ${tint}2E`,
        padding: wide ? 34 : 28,
        boxSizing: "border-box",
        opacity: interpolate(s, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(s, [0, 1], [60, 0])}px) rotate(${interpolate(s, [0, 1], [5, 0])}deg)`,
      }}
    >
      <div
        style={{
          width: wide ? 82 : 68,
          height: wide ? 82 : 68,
          borderRadius: wide ? 26 : 22,
          background: tint,
          color: COLORS.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_HEAD,
          fontSize: wide ? 50 : 42,
          fontWeight: 900,
        }}
      >
        {mark}
      </div>
      <div style={{ fontFamily: FONT_HEAD, color: COLORS.ink, fontSize: wide ? 45 : 38, fontWeight: 800, marginTop: wide ? 38 : 28, lineHeight: 1 }}>
        {label}
      </div>
      <div style={{ fontFamily: FONT_BODY, color: COLORS.inkSoft, fontSize: wide ? 24 : 21, fontWeight: 700, marginTop: wide ? 18 : 12, lineHeight: 1.18 }}>
        {sub}
      </div>
    </div>
  );
};

export const S5_MoreThanScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const wide = width > height;

  return (
    <SceneShell>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: wide ? "80px 120px" : "120px 70px",
        }}
      >
        <div style={{ textAlign: "center", transform: wide ? "translateY(-160px)" : "translateY(-365px)" }}>
          <div style={{ fontFamily: FONT_HEAD, fontSize: wide ? 88 : 108, fontWeight: 800, color: COLORS.ink, lineHeight: 0.95 }}>
            More than a<br />
            <span style={{ color: COLORS.clay }}>meal log.</span>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: wide ? 27 : 33, color: COLORS.inkSoft, marginTop: 22 }}>
            The daily thread becomes your food memory system.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: wide ? height * 0.13 : 78,
            display: "flex",
            gap: wide ? 28 : 22,
            flexDirection: wide ? "row" : "column",
          }}
        >
          {features.map((f, i) => (
            <FeatureCard key={f.label} {...f} delay={36 + i * 10} />
          ))}
        </div>
      </AbsoluteFill>
      <Whoosh frame={frame} start={154} span={26} />
    </SceneShell>
  );
};
