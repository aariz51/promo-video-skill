import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { KineticWords } from "../components/KineticWords";
import { MacroBars } from "../components/MacroBars";
import { NeonStage } from "../components/NeonStage";
import { Whoosh } from "../components/Whoosh";
import { sEnter } from "../animations/springs";
import { tailFade } from "../animations/motion";
import { COLORS, FONT_BODY, dur } from "../theme";

export const S5_MoreThanScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const support = sEnter({ frame, fps, delay: 58 });

  return (
    <NeonStage accent={COLORS.blueberry}>
      <AbsoluteFill style={{ opacity: tailFade(frame, dur.more, 14), justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `translateY(${wide ? -90 : -190}px)`, width: "100%" }}>
          <KineticWords
            startAt={8}
            stagger={6}
            fontSize={wide ? 78 : 88}
            maxWidth={wide ? "82%" : "88%"}
            lineHeight={1.06}
            defaultColor={COLORS.lightText}
            words={[
              { text: "From" },
              { text: "one", color: COLORS.blueberry },
              { text: "sentence" },
              { text: "to" },
              { text: "a" },
              { text: "full" },
              { text: "macro", color: COLORS.lime },
              { text: "day." },
            ]}
          />
        </div>
        <div style={{ position: "absolute", top: wide ? height * 0.66 : height * 0.58, left: "50%", transform: "translateX(-50%)" }}>
          <MacroBars startAt={54} width={wide ? 760 : 850} />
          <div
            style={{
              marginTop: wide ? 30 : 42,
              textAlign: "center",
              opacity: support,
              transform: `translateY(${interpolate(support, [0, 1], [22, 0])}px)`,
              fontFamily: FONT_BODY,
              fontWeight: 620,
              fontSize: wide ? 23 : 29,
              color: COLORS.mutedText,
              letterSpacing: 0,
            }}
          >
            Protein first. Carbs and fat in view.
          </div>
        </div>
      </AbsoluteFill>
      <Whoosh frame={frame} start={0} span={25} />
    </NeonStage>
  );
};
