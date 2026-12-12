import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";
import { KineticWords } from "../components/KineticWords";
import { Whoosh } from "../components/Whoosh";
import { MicroPill, SceneShell } from "../components/NouriPrimitives";

export const S1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const wide = width > height;

  return (
    <SceneShell>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: wide ? "110px 170px" : "150px 74px",
        }}
      >
        <div style={{ transform: wide ? "translateY(-8px)" : "translateY(-86px)" }}>
          <KineticWords
            fontSize={wide ? 108 : 126}
            lineHeight={0.95}
            maxWidth={wide ? 1160 : 920}
            stagger={5}
            words={[
              { text: "Pregnancy" },
              { text: "food", color: COLORS.pine },
              { text: "questions" },
              { text: "move", color: COLORS.clay },
              { text: "fast." },
            ]}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.15 : width * 0.10,
            bottom: wide ? height * 0.21 : height * 0.30,
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            width: wide ? 900 : 760,
          }}
        >
          <MicroPill text="Week 22" delay={42} tint={COLORS.pine} />
          <MicroPill text="Food check" delay={50} tint={COLORS.clay} />
          <MicroPill text="Meal log" delay={58} tint={COLORS.sage} />
        </div>
      </AbsoluteFill>
      <Whoosh frame={frame} start={178} span={28} />
    </SceneShell>
  );
};
