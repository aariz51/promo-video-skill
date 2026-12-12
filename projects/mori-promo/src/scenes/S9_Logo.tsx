import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NeonStage } from "../components/NeonStage";
import { sEnter, sSettle } from "../animations/springs";
import { bob, pushIn } from "../animations/motion";
import { COLORS, FONT_BODY, FONT_HEAD, LOGO, dur } from "../theme";

export const S9_Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const logo = sSettle({ frame, fps, delay: 6 });
  const name = sEnter({ frame, fps, delay: 24 });
  const category = sEnter({ frame, fps, delay: 38 });
  const tagline = sEnter({ frame, fps, delay: 60 });
  const iconSize = wide ? 210 : 270;

  return (
    <NeonStage accent={COLORS.lime} quiet>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `scale(${pushIn(frame, 0, dur.logo, 1, 1.025)})` }}>
        <div
          style={{
            position: "absolute",
            width: iconSize * 2.6,
            height: iconSize * 2.6,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.lime}28 0%, ${COLORS.blueberry}10 42%, transparent 72%)`,
            filter: "blur(20px)",
            opacity: logo,
            transform: `translateY(${wide ? -112 : -190}px)`,
          }}
        />
        <Img
          src={staticFile(LOGO)}
          style={{
            width: iconSize,
            height: iconSize,
            borderRadius: iconSize * 0.22,
            opacity: logo,
            transform: `translateY(${(wide ? -132 : -220) + bob(frame, 4, 150)}px) scale(${interpolate(logo, [0, 1], [0.62, 1])})`,
            boxShadow: `0 34px 80px rgba(0,0,0,0.48), 0 0 70px ${COLORS.lime}3A`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: wide ? height * 0.57 : height * 0.53,
            opacity: name,
            transform: `translateY(${interpolate(name, [0, 1], [28, 0])}px)`,
            fontFamily: FONT_HEAD,
            fontSize: wide ? 104 : 126,
            fontWeight: 800,
            color: COLORS.lightText,
            letterSpacing: 0,
          }}
        >
          Mori
        </div>
        <div
          style={{
            position: "absolute",
            top: wide ? height * 0.7 : height * 0.65,
            opacity: category,
            fontFamily: FONT_BODY,
            fontSize: wide ? 26 : 34,
            fontWeight: 700,
            color: COLORS.lime,
            letterSpacing: 0,
          }}
        >
          AI Macro &amp; Calories
        </div>
        <div
          style={{
            position: "absolute",
            top: wide ? height * 0.78 : height * 0.72,
            opacity: tagline,
            transform: `translateY(${interpolate(tagline, [0, 1], [20, 0])}px)`,
            fontFamily: FONT_BODY,
            fontSize: wide ? 30 : 39,
            fontWeight: 520,
            color: COLORS.mutedText,
            letterSpacing: 0,
          }}
        >
          Your macros, in focus.
        </div>
      </AbsoluteFill>
    </NeonStage>
  );
};
