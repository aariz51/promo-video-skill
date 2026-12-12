import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { NeonStage } from "../components/NeonStage";
import { ScreenPanel } from "../components/ScreenPanel";
import { sEnter, sSettle } from "../animations/springs";
import { bob, tailFade } from "../animations/motion";
import { EASE } from "../animations/easings";
import { COLORS, FONT_BODY, FONT_HEAD, screens, dur } from "../theme";

export const S7_Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const short = wide && height < 950;
  const atlas = sSettle({ frame, fps, delay: 5 });
  const sources = sSettle({ frame, fps, delay: 150 });
  const firstTitle = sEnter({ frame, fps, delay: 12 });
  const secondTitle = sEnter({ frame: frame - 146, fps, delay: 0 });
  const phase = interpolate(frame, [130, 180], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.inOut });
  const atlasWidth = short ? 330 : wide ? 410 : 600;
  const sourcesWidth = short ? 260 : wide ? 320 : 470;
  const firstOpacity = interpolate(phase, [0, 0.42, 0.56], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const secondOpacity = interpolate(phase, [0.5, 0.72, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <NeonStage accent={phase < 0.5 ? COLORS.lime : COLORS.blueberry}>
      <AbsoluteFill style={{ opacity: tailFade(frame, dur.dashboard, 16), overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.27 : width * 0.5,
            top: (short ? height * 0.6 : wide ? height * 0.54 : height * 0.62) + bob(frame, 7, 160),
            transform: `translate(-50%, -50%) perspective(1600px) rotateY(${interpolate(phase, [0, 1], [4, 11])}deg) translateX(${interpolate(phase, [0, 1], [0, wide ? -55 : -100])}px) scale(${interpolate(atlas, [0, 1], [0.76, 1])})`,
            opacity: atlas * interpolate(phase, [0, 1], [1, 0.68]),
            zIndex: phase < 0.45 ? 12 : 4,
          }}
        >
          <ScreenPanel src={screens.atlas} width={atlasWidth} accent={COLORS.lime} />
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.72 : width * 0.64,
            top: (short ? height * 0.69 : wide ? height * 0.67 : height * 0.64) + bob(frame, 9, 175, 1.2),
            transform: `translate(-50%, -50%) perspective(1600px) rotateY(-8deg) translateX(${interpolate(sources, [0, 1], [120, 0])}px) scale(${interpolate(sources, [0, 1], [0.74, 1])})`,
            opacity: sources,
            zIndex: 10,
          }}
        >
          <ScreenPanel src={screens.sources} width={sourcesWidth} accent={COLORS.blueberry} />
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.72 : width * 0.5,
            top: short ? height * 0.14 : wide ? height * 0.16 : height * 0.1,
            transform: "translate(-50%, -50%)",
            width: wide ? 820 : 920,
            opacity: firstTitle * firstOpacity,
            fontFamily: FONT_HEAD,
            fontWeight: 760,
            fontSize: short ? 58 : wide ? 72 : 84,
            color: COLORS.lightText,
            textAlign: "center",
            lineHeight: 1.06,
            letterSpacing: 0,
          }}
        >
          See the week, <span style={{ color: COLORS.lime }}>at a glance.</span>
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.72 : width * 0.5,
            top: short ? height * 0.14 : wide ? height * 0.16 : height * 0.1,
            transform: `translate(-50%, -50%) translateY(${interpolate(secondTitle, [0, 1], [30, 0])}px)`,
            width: wide ? 830 : 930,
            opacity: secondTitle * secondOpacity,
            fontFamily: FONT_HEAD,
            fontWeight: 760,
            fontSize: short ? 53 : wide ? 66 : 78,
            color: COLORS.lightText,
            textAlign: "center",
            lineHeight: 1.06,
            letterSpacing: 0,
          }}
        >
          Know where the <span style={{ color: COLORS.blueberry }}>numbers come from.</span>
          <div style={{ marginTop: 22, fontFamily: FONT_BODY, fontSize: wide ? 22 : 27, fontWeight: 550, color: COLORS.mutedText, letterSpacing: 0 }}>
            Sources and estimation logic, inside Mori.
          </div>
        </div>
      </AbsoluteFill>
    </NeonStage>
  );
};
