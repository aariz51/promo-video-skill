import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { bob } from "../animations/motion";
import { Bloom } from "../components/Bloom";
import { Cursor } from "../components/Cursor";
import { PhoneFrame } from "../components/PhoneFrame";
import { SceneShell } from "../components/NouriPrimitives";

export const S3_Press: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const wide = width > height;
  const press = interpolate(frame, [44, 54, 66], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneW = wide ? 420 : 560;
  const phoneX = wide ? width * 0.52 : width * 0.5;
  const phoneY = wide ? height * 0.50 : height * 0.52;

  return (
    <SceneShell dark particleCount={12}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.12 : width * 0.09,
            top: wide ? height * 0.24 : height * 0.10,
            color: COLORS.white,
            width: wide ? 560 : 820,
          }}
        >
          <div style={{ fontFamily: FONT_HEAD, fontSize: wide ? 88 : 100, fontWeight: 800, lineHeight: 0.96 }}>
            Tell Nouri<br />
            <span style={{ color: COLORS.honey }}>naturally.</span>
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: wide ? 28 : 34, lineHeight: 1.28, marginTop: 24, opacity: 0.76 }}>
            No forms. No calorie-app friction. Just the food in plain language.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: phoneX,
            top: phoneY,
            transform: `translate(-50%, -50%) translateY(${bob(frame, 8, 130)}px) rotate(${wide ? -3 : 0}deg)`,
          }}
        >
          <PhoneFrame src={screens.conversation} width={phoneW} glow="rgba(230,170,68,0.28)" />
        </div>

        <div
          style={{
            position: "absolute",
            left: wide ? width * 0.62 : width * 0.16,
            bottom: wide ? height * 0.14 : height * 0.12,
            width: wide ? 560 : 740,
            height: 112,
            borderRadius: 56,
            background: "rgba(255,255,255,0.92)",
            border: "1.5px solid rgba(255,255,255,0.35)",
            boxShadow: "0 34px 80px rgba(0,0,0,0.24)",
            display: "flex",
            alignItems: "center",
            padding: "0 34px",
            fontFamily: FONT_BODY,
            color: COLORS.inkSoft,
            fontSize: wide ? 30 : 34,
            fontWeight: 700,
          }}
        >
          Avocado toast with a poached egg.
        </div>

        <Cursor
          x={interpolate(frame, [10, 48], [width * 0.80, wide ? width * 0.77 : width * 0.78])}
          y={interpolate(frame, [10, 48], [height * 0.78, wide ? height * 0.76 : height * 0.82])}
          scale={wide ? 1.35 : 1.55}
          pressed={press}
        />
      </AbsoluteFill>
      <Bloom frame={frame} peak={108} rise={10} fall={16} />
    </SceneShell>
  );
};
