import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bloom } from "../components/Bloom";
import { Cursor } from "../components/Cursor";
import { NeonStage } from "../components/NeonStage";
import { ScreenPanel } from "../components/ScreenPanel";
import { sEnter, sSettle } from "../animations/springs";
import { bob, tailFade } from "../animations/motion";
import { EASE } from "../animations/easings";
import { COLORS, FONT_HEAD, screens, dur } from "../theme";

const TAP = 92;

export const S3_Press: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const panel = sSettle({ frame, fps, delay: 2 });
  const title = sEnter({ frame, fps, delay: 12 });
  const panelWidth = wide ? 420 : 590;
  const panelX = wide ? width * 0.68 : width * 0.5;
  const panelY = wide ? height * 0.52 : height * 0.6;
  const cursorX = interpolate(frame, [10, TAP], [width + 120, panelX + panelWidth * 0.2], {
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const cursorY = interpolate(frame, [10, TAP], [height + 100, panelY + panelWidth * 0.32], {
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const press = interpolate(frame, [TAP, TAP + 8, TAP + 20], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dive = interpolate(frame, [118, 149], [1, 1.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  return (
    <NeonStage accent={COLORS.lime}>
      <AbsoluteFill style={{ opacity: tailFade(frame, dur.press, 5), overflow: "hidden", transform: `scale(${dive})` }}>
        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.27 : width * 0.5,
            top: wide ? height * 0.45 : height * 0.14,
            transform: "translate(-50%, -50%)",
            width: wide ? 640 : 900,
            opacity: title,
            fontFamily: FONT_HEAD,
            fontSize: wide ? 74 : 92,
            fontWeight: 760,
            lineHeight: 1.06,
            textAlign: "center",
            color: COLORS.lightText,
            letterSpacing: 0,
          }}
        >
          One sentence.
          <br />
          <span style={{ color: COLORS.lime }}>One logged meal.</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: panelX,
            top: panelY + bob(frame, 8, 145),
            transform: `translate(-50%, -50%) perspective(1600px) rotateY(${interpolate(panel, [0, 1], [24, -5])}deg) rotateZ(-1deg) scale(${interpolate(panel, [0, 1], [0.75, 1])})`,
            opacity: panel,
          }}
        >
          <ScreenPanel src={screens.logged} width={panelWidth} accent={COLORS.lime} />
        </div>
        <Cursor x={cursorX} y={cursorY} scale={wide ? 1.45 : 1.8} pressed={press} />
      </AbsoluteFill>
      <Bloom frame={frame - 125} peak={9} rise={9} fall={18} color={COLORS.limeSoft} />
    </NeonStage>
  );
};
