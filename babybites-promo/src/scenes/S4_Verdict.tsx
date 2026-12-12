import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, BG_RADIAL, FONT_HEAD, FONT_BODY, screens, dur } from "../theme";
import { PhoneFrame } from "../components/PhoneFrame";
import { Confetti } from "../components/Confetti";
import { Particles } from "../components/Particles";
import { GlassCard } from "../components/GlassCard";
import { sEnter, sBounce } from "../animations/springs";
import { bob, tailFade } from "../animations/motion";

const REWARD = 66;

export const S4_Verdict: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const opacity = tailFade(frame, dur.verdict, 14);
  const phone = sEnter({ frame, fps, delay: 4 });
  const pill = sBounce({ frame, fps, delay: REWARD });
  const copy = sEnter({ frame, fps, delay: 18 });
  const phoneW = wide ? 390 : 500;

  return (
    <AbsoluteFill style={{ background: BG_RADIAL, opacity }}>
      <Particles count={18} opacity={0.58} />
      <div style={{ position: "absolute", left: wide ? width * 0.36 : width / 2, top: wide ? height * 0.53 : height * 0.58 + bob(frame, 7, 145), transform: `translate(-50%, -50%) scale(${interpolate(phone, [0, 1], [0.72, 1])}) rotate(${interpolate(phone, [0, 1], [7, -1.5])}deg)`, opacity: phone }}>
        <PhoneFrame src={screens.result} width={phoneW} glow="rgba(44,138,104,0.30)" />
      </div>
      <div style={{ position: "absolute", left: wide ? width * 0.69 : width / 2, top: wide ? height * 0.42 : height * 0.16, transform: "translate(-50%, -50%)", opacity: copy, textAlign: "center", width: wide ? 760 : width * 0.88 }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: wide ? 28 : 32, fontWeight: 600, color: COLORS.safe, letterSpacing: 3, marginBottom: 18 }}>SAFETY CHECK COMPLETE</div>
        <div style={{ fontFamily: FONT_HEAD, fontSize: wide ? 74 : 82, fontWeight: 800, color: COLORS.ink, lineHeight: 1.04 }}>Know what is <span style={{ color: COLORS.safe }}>baby-ready.</span></div>
      </div>
      <div style={{ position: "absolute", left: wide ? width * 0.70 : width * 0.50, top: wide ? height * 0.70 : height * 0.82, transform: `translate(-50%, -50%) scale(${interpolate(pill, [0, 1], [0.5, 1])})`, opacity: pill }}>
        <GlassCard width={wide ? 360 : 470} height={wide ? 132 : 150} tint={COLORS.safe} glow={`${COLORS.safe}55`} radius={44}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, color: "white", fontFamily: FONT_HEAD, fontWeight: 800, fontSize: wide ? 38 : 44 }}>
            <span style={{ fontSize: wide ? 44 : 50 }}>✓</span> SAFE FOR BABY
          </div>
        </GlassCard>
      </div>
      <Confetti frame={frame} start={REWARD} count={92} />
      <AbsoluteFill style={{ background: "white", opacity: interpolate(frame, [0, 14], [1, 0], { extrapolateRight: "clamp" }), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
