import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { MoriMark } from "../components/MoriMark";
import { SparkleBurst } from "../components/Sparkle";
import { useLayout } from "../components/layout";

/**
 * S13 · Lockup — 28.0–30.0s · NIGHT
 *
 * The reference closes on the logotype over a vignette with the tagline typing in
 * beneath it. Mori's mark is mark-only, so the wordmark is set as type — and a
 * ring pulses out of the tile on the arrival beat.
 */
export const S13_Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, m } = useLayout();

  const markSize = m * 0.24;

  const ring = interpolate(frame, [8, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const word = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const sub = interpolate(frame, [34, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const store = interpolate(frame, [52, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  // A last soft settle so the final frame is not frozen.
  const drift = interpolate(frame, [0, 120], [0, -m * 0.012], { easing: EASE.inOut });

  return (
    <Stage variant="nightDeep" intensity={1}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: markSize * 0.24,
          transform: `translateY(${drift}px)`,
        }}
      >
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
          {/* the arrival ring */}
          {ring > 0 && ring < 1 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: markSize * 1.4,
                height: markSize * 1.4,
                marginLeft: -markSize * 0.7,
                marginTop: -markSize * 0.7,
                borderRadius: "50%",
                border: `${Math.max(2, W * 0.0028)}px solid ${COLORS.lime}`,
                transform: `scale(${0.7 + ring * 1.5})`,
                opacity: (1 - ring) * 0.6,
              }}
            />
          ) : null}

          <MoriMark size={markSize} start={2} beat tile glow={`${COLORS.lime}59`} />

          <SparkleBurst
            frame={frame}
            start={10}
            count={11}
            radius={markSize * 1.05}
            size={markSize * 0.13}
            color={COLORS.lime}
            life={52}
          />
        </div>

        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: markSize * 0.56,
            fontWeight: 800,
            letterSpacing: "-0.035em",
            color: COLORS.light,
            opacity: word,
            transform: `translateY(${(1 - word) * markSize * 0.12}px)`,
            lineHeight: 1,
          }}
        >
          Mori
        </div>

        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: markSize * 0.15,
            fontWeight: 500,
            letterSpacing: "0.02em",
            color: COLORS.lightSoft,
            opacity: sub * 0.95,
            transform: `translateY(${(1 - sub) * markSize * 0.1}px)`,
            textAlign: "center",
          }}
        >
          Protein counter &amp; food diary
        </div>

        <div
          style={{
            marginTop: markSize * 0.16,
            padding: `${markSize * 0.1}px ${markSize * 0.28}px`,
            borderRadius: markSize * 0.5,
            border: `1px solid ${COLORS.ruleDark}`,
            background: "rgba(255,255,255,0.045)",
            fontFamily: FONT_HEAD,
            fontSize: markSize * 0.135,
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: COLORS.lime,
            opacity: store,
            transform: `translateY(${(1 - store) * markSize * 0.1}px)`,
          }}
        >
          On the App Store
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
