import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, LOGO } from "../theme";
import { sSettle } from "../animations/springs";
import { AppStoreBadge, SceneShell } from "../components/NouriPrimitives";

export const S9_Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const wide = width > height;
  const s = sSettle({ frame, fps, delay: 10 });

  return (
    <SceneShell particleCount={10}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `translateY(${wide ? -10 : -70}px) scale(${interpolate(s, [0, 1], [0.82, 1])})`,
            opacity: interpolate(s, [0, 1], [0, 1]),
          }}
        >
          <Img
            src={staticFile(LOGO)}
            style={{
              width: wide ? 210 : 260,
              height: wide ? 210 : 260,
              borderRadius: wide ? 48 : 58,
              boxShadow: "0 36px 86px rgba(23,63,42,0.18)",
            }}
          />
          <div
            style={{
              fontFamily: FONT_HEAD,
              fontSize: wide ? 96 : 120,
              fontWeight: 800,
              color: COLORS.ink,
              lineHeight: 0.92,
              marginTop: 36,
            }}
          >
            Nouri
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: wide ? 28 : 34,
              fontWeight: 750,
              color: COLORS.inkSoft,
              marginTop: 16,
              textAlign: "center",
            }}
          >
            Pregnancy food checks and meal journal.
          </div>
          <AppStoreBadge delay={72} style={{ marginTop: 44 }} />
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
