import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { bob } from "../animations/motion";
import { Bloom } from "../components/Bloom";
import { Confetti } from "../components/Confetti";
import { PhoneFrame } from "../components/PhoneFrame";
import { MetricCard, MicroPill, SceneShell, ScreenshotCrop } from "../components/NouriPrimitives";

export const S4_Verdict: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const wide = width > height;
  const phoneW = wide ? 360 : 500;

  return (
    <SceneShell>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            top: wide ? 82 : 124,
            left: 0,
            right: 0,
            textAlign: "center",
            color: COLORS.ink,
          }}
        >
          <div style={{ fontFamily: FONT_HEAD, fontSize: wide ? 82 : 104, fontWeight: 800, lineHeight: 0.94 }}>
            Logged in<br />
            <span style={{ color: COLORS.pine }}>one beat.</span>
          </div>
          <div style={{ fontFamily: FONT_BODY, color: COLORS.inkSoft, fontSize: wide ? 27 : 32, marginTop: 20 }}>
            Real meal context, receipt, and nutrients stay together.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.17 : width * 0.50,
            bottom: wide ? -96 : -128,
            transform: `${wide ? "" : "translateX(-50%)"} translateY(${bob(frame, 7, 140)}px) rotate(${wide ? -5 : 0}deg)`,
          }}
        >
          <PhoneFrame src={screens.conversation} width={phoneW} glow="rgba(23,63,42,0.18)" />
        </div>

        <ScreenshotCrop
          src={screens.conversation}
          crop={{ x: 342, y: 1438, w: 900, h: 150 }}
          width={wide ? 560 : 720}
          delay={24}
          style={{
            position: "absolute",
            right: wide ? width * 0.12 : width * 0.13,
            top: wide ? height * 0.37 : height * 0.43,
          }}
        />
        <ScreenshotCrop
          src={screens.conversation}
          crop={{ x: 160, y: 1760, w: 610, h: 100 }}
          width={wide ? 430 : 600}
          delay={38}
          style={{
            position: "absolute",
            right: wide ? width * 0.20 : width * 0.19,
            top: wide ? height * 0.56 : height * 0.57,
          }}
        />

        <div
          style={{
            position: "absolute",
            right: wide ? width * 0.09 : width * 0.12,
            bottom: wide ? height * 0.11 : height * 0.17,
            display: "flex",
            gap: 18,
            flexDirection: wide ? "row" : "column",
          }}
        >
          <MetricCard value="37g" label="Protein" delay={52} tint={COLORS.pine} />
          <MetricCard value="18g" label="Fiber" delay={60} tint={COLORS.clay} />
          <MetricCard value="790" label="Kcal" delay={68} tint={COLORS.honey} />
        </div>

        <MicroPill
          text="Added to breakfast"
          delay={44}
          tint={COLORS.pine}
          style={{
            position: "absolute",
            left: wide ? width * 0.40 : width * 0.15,
            bottom: wide ? height * 0.10 : height * 0.08,
          }}
        />
      </AbsoluteFill>
      <Confetti frame={frame} start={58} count={64} life={110} />
      <Bloom frame={frame} peak={226} rise={12} fall={14} />
    </SceneShell>
  );
};
