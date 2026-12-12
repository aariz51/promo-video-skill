import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KineticWords } from "../components/KineticWords";
import { NeonStage } from "../components/NeonStage";
import { sEnter, sSettle } from "../animations/springs";
import { pushIn, tailFade } from "../animations/motion";
import { COLORS, FONT_BODY, LOGO, dur } from "../theme";

export const S1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const logo = sSettle({ frame, fps, delay: 6 });
  const label = sEnter({ frame, fps, delay: 20 });
  const opacity = tailFade(frame, dur.hook, 14);
  const scale = pushIn(frame, 0, dur.hook, 1, 1.055);
  const logoSize = wide ? 104 : 142;

  return (
    <NeonStage accent={COLORS.lime} quiet>
      <AbsoluteFill style={{ opacity, transform: `scale(${scale})`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: wide ? 20 : 24, marginBottom: wide ? 48 : 82 }}>
          <Img
            src={staticFile(LOGO)}
            style={{
              width: logoSize,
              height: logoSize,
              borderRadius: logoSize * 0.22,
              opacity: logo,
              transform: `translateY(${interpolate(logo, [0, 1], [32, 0])}px) scale(${interpolate(logo, [0, 1], [0.7, 1])})`,
              boxShadow: `0 0 52px ${COLORS.lime}45`,
            }}
          />
          <div
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 800,
              fontSize: wide ? 52 : 66,
              color: COLORS.lightText,
              letterSpacing: 0,
              opacity: label,
            }}
          >
            MORI
          </div>
        </div>
        <KineticWords
          startAt={34}
          stagger={11}
          fontSize={wide ? 96 : 108}
          maxWidth={wide ? "78%" : "86%"}
          lineHeight={1.04}
          defaultColor={COLORS.lightText}
          words={[
            { text: "Macros," },
            { text: "remembered.", color: COLORS.lime },
          ]}
        />
        <div
          style={{
            position: "absolute",
            top: wide ? height * 0.72 : height * 0.69,
            width: wide ? 540 : 680,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${COLORS.lime}, transparent)`,
            opacity: interpolate(frame, [44, 72, 130], [0, 0.82, 0.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            filter: "blur(1px)",
          }}
        />
      </AbsoluteFill>
    </NeonStage>
  );
};
