import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY } from "../theme";
import { KineticWords } from "../components/KineticWords";
import { Bloom } from "../components/Bloom";
import { MicroPill, SceneShell } from "../components/NouriPrimitives";

export const S8_Tagline: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const wide = width > height;

  return (
    <SceneShell dark particleCount={14}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: wide ? "80px 130px" : "130px 70px",
        }}
      >
        <KineticWords
          fontSize={wide ? 122 : 132}
          lineHeight={0.96}
          maxWidth={wide ? 1160 : 860}
          stagger={8}
          words={[
            { text: "Ask.", color: COLORS.honey },
            { text: "Log." },
            { text: "Remember.", color: COLORS.claySoft },
          ]}
        />
        <div
          style={{
            position: "absolute",
            bottom: wide ? height * 0.20 : height * 0.28,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <MicroPill text="Pregnancy food companion" delay={74} dark />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: wide ? height * 0.10 : height * 0.18,
            fontFamily: FONT_BODY,
            fontSize: wide ? 26 : 31,
            color: COLORS.white,
            opacity: 0.68,
            textAlign: "center",
          }}
        >
          Made for the meal decisions that happen in real life.
        </div>
      </AbsoluteFill>
      <Bloom frame={frame} peak={156} rise={12} fall={18} color={COLORS.paper} />
    </SceneShell>
  );
};
