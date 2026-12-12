import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { bob } from "../animations/motion";
import { Bloom } from "../components/Bloom";
import { PhoneFrame } from "../components/PhoneFrame";
import { SceneShell, ScreenshotCrop } from "../components/NouriPrimitives";

export const S7_Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const wide = width > height;
  const phoneW = wide ? 430 : 550;

  return (
    <SceneShell>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.12 : width * 0.08,
            top: wide ? height * 0.18 : height * 0.08,
            color: COLORS.ink,
            width: wide ? 560 : 860,
            zIndex: 4,
          }}
        >
          <div style={{ fontFamily: FONT_HEAD, fontSize: wide ? 82 : 106, fontWeight: 800, lineHeight: 0.94 }}>
            Remember<br />
            <span style={{ color: COLORS.clay }}>every day.</span>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: wide ? 28 : 34, color: COLORS.inkSoft, lineHeight: 1.28, marginTop: 22 }}>
            Pinch open a private journal of meals, moods, and small acts of care.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: wide ? width * 0.12 : "50%",
            bottom: wide ? -118 : -160,
            transform: `${wide ? "" : "translateX(50%)"} translateY(${bob(frame, 8, 135)}px) rotate(${wide ? 4 : 0}deg)`,
          }}
        >
          <PhoneFrame src={screens.journal} width={phoneW} glow="rgba(196,95,61,0.20)" />
        </div>

        <ScreenshotCrop
          src={screens.journal}
          crop={{ x: 42, y: 1338, w: 1236, h: 838 }}
          width={wide ? 540 : 720}
          delay={58}
          style={{
            position: "absolute",
            left: wide ? width * 0.18 : width * 0.12,
            bottom: wide ? height * 0.10 : height * 0.12,
            zIndex: 5,
          }}
        />
      </AbsoluteFill>
      <Bloom frame={frame} peak={288} rise={12} fall={18} />
    </SceneShell>
  );
};
