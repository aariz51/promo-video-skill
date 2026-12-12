import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { bob } from "../animations/motion";
import { Bloom } from "../components/Bloom";
import { PhoneFrame } from "../components/PhoneFrame";
import { MicroPill, SceneShell } from "../components/NouriPrimitives";

const orbitScreens = [
  { src: screens.conversation, rot: -8, label: "Conversation" },
  { src: screens.liveReady, rot: 4, label: "Food context" },
  { src: screens.journal, rot: 10, label: "Journal" },
];

export const S6_DeviceOrbit: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const wide = width > height;
  const baseW = wide ? 350 : 420;

  return (
    <SceneShell dark particleCount={16}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            top: wide ? 74 : 110,
            left: 0,
            right: 0,
            textAlign: "center",
            color: COLORS.white,
          }}
        >
          <div style={{ fontFamily: FONT_HEAD, fontSize: wide ? 76 : 98, fontWeight: 800, lineHeight: 0.92 }}>
            One calm place<br />
            <span style={{ color: COLORS.honey }}>for every meal.</span>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: wide ? 25 : 31, marginTop: 18, opacity: 0.75 }}>
            Ask, log, page through days, then open the journal.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: wide ? "58%" : "57%",
            width: wide ? 1060 : 840,
            height: wide ? 640 : 980,
            transform: "translate(-50%, -50%)",
            perspective: 1500,
          }}
        >
          {orbitScreens.map((item, i) => {
            const spread = wide ? 330 : 205;
            const x = (i - 1) * spread;
            const y = Math.sin((frame + i * 25) / 70) * 18;
            const scale = i === 1 ? 1.05 : 0.9;
            const entrance = interpolate(frame, [0, 64 + i * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={item.label}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) translateX(${x * entrance}px) translateY(${y + bob(frame + i * 20, 6, 120)}px) rotateY(${(i - 1) * -16}deg) rotateZ(${item.rot}deg) scale(${scale * entrance})`,
                  zIndex: i === 1 ? 3 : 2,
                  opacity: entrance,
                }}
              >
                <PhoneFrame src={item.src} width={baseW} glow="rgba(230,170,68,0.20)" />
              </div>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: wide ? 58 : 122,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            justifyContent: "center",
            width: wide ? 980 : 760,
          }}
        >
          {orbitScreens.map((item, i) => (
            <MicroPill key={item.label} text={item.label} delay={92 + i * 8} dark />
          ))}
        </div>
      </AbsoluteFill>
      <Bloom frame={frame} peak={286} rise={14} fall={18} />
    </SceneShell>
  );
};
