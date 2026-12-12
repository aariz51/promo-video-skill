import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { sSettle } from "../animations/springs";
import { bob } from "../animations/motion";
import { Bloom } from "../components/Bloom";
import { PhoneFrame } from "../components/PhoneFrame";
import { MicroPill, SceneShell } from "../components/NouriPrimitives";

export const S2_OneTap: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const wide = width > height;
  const s = sSettle({ frame, fps, delay: 8 });
  const phoneW = wide ? 430 : 520;

  return (
    <SceneShell>
      <AbsoluteFill
        style={{
          alignItems: wide ? "flex-start" : "center",
          justifyContent: "center",
          padding: wide ? "80px 140px" : "120px 70px",
        }}
      >
        <div
          style={{
            width: wide ? 620 : 860,
            position: "absolute",
            left: wide ? width * 0.12 : width * 0.10,
            top: wide ? height * 0.20 : height * 0.13,
            color: COLORS.ink,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: FONT_HEAD,
              fontSize: wide ? 92 : 110,
              fontWeight: 800,
              lineHeight: 0.93,
            }}
          >
            Ask before<br />
            <span style={{ color: COLORS.pine }}>you eat.</span>
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: wide ? 30 : 34,
              lineHeight: 1.32,
              color: COLORS.inkSoft,
              marginTop: 28,
              width: wide ? 520 : 720,
            }}
          >
            Nouri keeps pregnancy week context close to the conversation.
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap" }}>
            <MicroPill text="Food safety" delay={42} tint={COLORS.pine} />
            <MicroPill text="Daily context" delay={50} tint={COLORS.clay} />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: wide ? width * 0.12 : "50%",
            bottom: wide ? -130 : -390,
            transform: `${wide ? "" : "translateX(50%)"} translateY(${interpolate(s, [0, 1], [130, 0]) + bob(frame, 9, 130)}px) rotate(${wide ? 4 : 0}deg) scale(${interpolate(s, [0, 1], [0.82, 1])})`,
            opacity: interpolate(s, [0, 1], [0, 1]),
          }}
        >
          <PhoneFrame src={screens.conversation} width={phoneW} glow="rgba(23,63,42,0.22)" />
        </div>
      </AbsoluteFill>
      <Bloom frame={frame} peak={140} rise={12} fall={18} />
    </SceneShell>
  );
};
