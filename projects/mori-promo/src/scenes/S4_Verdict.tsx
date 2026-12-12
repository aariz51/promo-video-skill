import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { NeonStage } from "../components/NeonStage";
import { ScreenPanel } from "../components/ScreenPanel";
import { sEnter, sPop, sSettle } from "../animations/springs";
import { bob, tailFade } from "../animations/motion";
import { COLORS, FONT_BODY, FONT_HEAD, screens, dur } from "../theme";

const metrics = [
  { value: "26g", label: "protein", color: COLORS.blueberry },
  { value: "83g", label: "carbs", color: COLORS.lime },
  { value: "9g", label: "fat", color: COLORS.apricot },
  { value: "508", label: "kcal", color: COLORS.lightText },
];

export const S4_Verdict: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const panel = sSettle({ frame, fps, delay: 3 });
  const title = sEnter({ frame, fps, delay: 12 });
  const panelWidth = wide ? 420 : 560;
  const panelX = wide ? width * 0.29 : width * 0.5;
  const panelY = wide ? height * 0.52 : height * 0.66;

  return (
    <NeonStage accent={COLORS.apricot}>
      <AbsoluteFill style={{ opacity: tailFade(frame, dur.verdict, 14), overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: panelX,
            top: panelY + bob(frame, 7, 160),
            transform: `translate(-50%, -50%) perspective(1500px) rotateY(${wide ? 7 : 0}deg) rotateX(${interpolate(panel, [0, 1], [18, 2])}deg) scale(${interpolate(panel, [0, 1], [0.8, 1])})`,
            opacity: panel,
          }}
        >
          <ScreenPanel src={screens.detail} width={panelWidth} accent={COLORS.apricot} />
          <div
            style={{
              position: "absolute",
              left: "4.5%",
              right: "4.5%",
              top: "68.4%",
              height: "6.0%",
              borderRadius: 999,
              border: `3px solid ${COLORS.lime}`,
              boxShadow: `0 0 34px ${COLORS.lime}66`,
              opacity: interpolate(frame, [78, 103, 150], [0, 1, 0.42], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.7 : width * 0.5,
            top: wide ? height * 0.3 : height * 0.13,
            transform: "translate(-50%, -50%)",
            width: wide ? 760 : 920,
            opacity: title,
            fontFamily: FONT_HEAD,
            fontSize: wide ? 70 : 86,
            fontWeight: 760,
            lineHeight: 1.08,
            color: COLORS.lightText,
            textAlign: "center",
            letterSpacing: 0,
          }}
        >
          Every number stays <span style={{ color: COLORS.apricot }}>editable.</span>
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.7 : width * 0.5,
            top: wide ? height * 0.59 : height * 0.31,
            transform: "translate(-50%, -50%)",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            width: wide ? 760 : 900,
            gap: wide ? 18 : 12,
          }}
        >
          {metrics.map((metric, index) => {
            const pop = sPop({ frame, fps, delay: 35 + index * 8 });
            return (
              <div
                key={metric.label}
                style={{
                  opacity: pop,
                  transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px) scale(${interpolate(pop, [0, 1], [0.7, 1])})`,
                  borderTop: `3px solid ${metric.color}`,
                  paddingTop: wide ? 18 : 20,
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 760, fontSize: wide ? 52 : 58, color: metric.color, letterSpacing: 0 }}>{metric.value}</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: wide ? 20 : 22, color: COLORS.mutedText, letterSpacing: 0 }}>{metric.label}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </NeonStage>
  );
};
