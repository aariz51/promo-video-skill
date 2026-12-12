import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { NeonStage } from "../components/NeonStage";
import { ScreenPanel } from "../components/ScreenPanel";
import { sEnter, sSettle } from "../animations/springs";
import { bob, tailFade } from "../animations/motion";
import { EASE } from "../animations/easings";
import { COLORS, FONT_BODY, FONT_HEAD, screens, dur } from "../theme";

const PROMPT = "2 eggs, sourdough, black coffee";

export const S2_OneTap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const title = sEnter({ frame, fps, delay: 4 });
  const panel = sSettle({ frame, fps, delay: 14 });
  const pill = sEnter({ frame, fps, delay: 25 });
  const count = Math.floor(interpolate(frame, [34, 122], [0, PROMPT.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  const panelWidth = wide ? 370 : 520;
  const panelX = wide ? width * 0.73 : width * 0.5;
  const panelY = wide ? height * 0.58 : height * 0.64;

  return (
    <NeonStage accent={COLORS.blueberry}>
      <AbsoluteFill style={{ opacity: tailFade(frame, dur.oneTap, 14), overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.28 : width * 0.5,
            top: wide ? height * 0.34 : height * 0.16,
            transform: `translate(-50%, -50%) translateY(${interpolate(title, [0, 1], [34, 0])}px)`,
            opacity: title,
            width: wide ? 720 : 900,
            fontFamily: FONT_HEAD,
            fontSize: wide ? 78 : 96,
            fontWeight: 750,
            lineHeight: 1.05,
            color: COLORS.lightText,
            textAlign: "center",
            letterSpacing: 0,
          }}
        >
          Tell Mori <span style={{ color: COLORS.blueberry }}>what you ate.</span>
        </div>

        <div
          style={{
            position: "absolute",
            left: panelX,
            top: panelY + bob(frame, 7, 150),
            transform: `translate(-50%, -50%) perspective(1500px) rotateY(${wide ? -15 : -5}deg) rotateX(${interpolate(panel, [0, 1], [20, 3])}deg) scale(${interpolate(panel, [0, 1], [0.72, 1])})`,
            opacity: panel,
          }}
        >
          <ScreenPanel src={screens.logged} width={panelWidth} accent={COLORS.blueberry} />
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.28 : width * 0.5,
            top: wide ? height * 0.61 : height * 0.35,
            transform: `translate(-50%, -50%) scale(${interpolate(pill, [0, 1], [0.76, 1])})`,
            width: wide ? 730 : 860,
            height: wide ? 100 : 116,
            borderRadius: 999,
            border: `2px solid ${COLORS.blueberry}B8`,
            background: "rgba(20,22,19,0.88)",
            boxShadow: `0 0 52px ${COLORS.blueberry}40, inset 0 1px 0 rgba(255,255,255,0.12)`,
            display: "flex",
            alignItems: "center",
            padding: wide ? "0 42px" : "0 48px",
            boxSizing: "border-box",
            opacity: pill,
          }}
        >
          <span style={{ fontFamily: FONT_BODY, fontSize: wide ? 34 : 39, fontWeight: 560, color: COLORS.lightText, letterSpacing: 0 }}>
            {PROMPT.slice(0, count)}
            <span style={{ color: COLORS.lime, opacity: frame % 26 < 18 ? 1 : 0 }}> |</span>
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.28 : width * 0.5,
            top: wide ? height * 0.71 : height * 0.43,
            transform: "translateX(-50%)",
            opacity: interpolate(frame, [104, 135], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.out }),
            fontFamily: FONT_BODY,
            fontSize: wide ? 23 : 29,
            fontWeight: 650,
            color: COLORS.mutedText,
            letterSpacing: 0,
          }}
        >
          Plain words in. Clean macros out.
        </div>
      </AbsoluteFill>
    </NeonStage>
  );
};
