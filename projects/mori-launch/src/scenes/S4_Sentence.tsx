import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { sPop } from "../animations/springs";
import { pulse } from "../animations/motion";
import { Stage } from "../components/Stage";
import { Ripples } from "../components/Ripples";
import { emWidth } from "../components/Type";
import { useLayout } from "../components/layout";

/**
 * S4 · One sentence — 7.0–8.5s · PAPER
 *
 * The reference's sonar beat: a pill pops in beside the line and concentric
 * rounded-rect ripples radiate out of it, then the pill refills with the payoff
 * word. Here the payoff is the product's whole proposition — a sentence in,
 * macros out — and the pill expands past the frame to carry us into the app.
 */
export const S4_Sentence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { W, wide } = useLayout();

  const lead = W * (wide ? 0.052 : 0.088);
  const pillFont = W * (wide ? 0.068 : 0.115);
  const pillW = emWidth("Macros.", -0.03) * pillFont + pillFont * 1.05;
  const pillH = pillFont * 1.62;

  const pop = sPop({ frame, fps, delay: 18 });

  // The label swaps inside the pill: "becomes" gives way to "Macros."
  const swap = interpolate(frame, [34, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  // The pill expands past the frame on the way out — this is the transition.
  const blow = interpolate(frame, [72, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  const leadOp = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  return (
    <Stage variant="paper" intensity={1 + blow * 0.6}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: wide ? "row" : "column",
          gap: wide ? W * 0.035 : W * 0.06,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: lead,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: COLORS.inkSoft,
            opacity: leadOp * (1 - blow),
            transform: `translateY(${(1 - leadOp) * lead * 0.3}px)`,
            whiteSpace: "nowrap",
          }}
        >
          One sentence becomes
        </div>

        <div
          style={{
            position: "relative",
            width: pillW,
            height: pillH,
            transform: `scale(${(0.72 + pop * 0.28) * (1 + blow * 5.5)})`,
            opacity: interpolate(pop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }) *
              (1 - Math.max(0, (blow - 0.6) / 0.4)),
          }}
        >
          <Ripples
            width={pillW}
            height={pillH}
            frame={frame}
            start={24}
            rings={6}
            stagger={9}
            life={64}
            color={COLORS.limeDeep}
            maxScale={3.0}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: pillH / 2,
              background: COLORS.surface,
              border: `${Math.max(1.5, W * 0.0022)}px solid ${COLORS.lime}`,
              boxShadow: `0 ${pillH * 0.22}px ${pillH * 0.5}px rgba(15,15,14,0.14), 0 0 ${
                pillH * 0.8
              }px ${COLORS.lime}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                display: "flex",
                alignItems: "center",
                gap: pillFont * 0.22,
                opacity: 1 - swap,
                transform: `translateY(${swap * -pillH * 0.4}px)`,
              }}
            >
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  style={{
                    width: pillFont * 0.22,
                    height: pillFont * 0.22,
                    borderRadius: "50%",
                    background: COLORS.inkFaint,
                    opacity: 0.35 + 0.65 * pulse(frame - d * 7, 26),
                  }}
                />
              ))}
            </div>
            <span
              style={{
                position: "absolute",
                fontFamily: FONT_HEAD,
                fontSize: pillFont,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                backgroundImage: `linear-gradient(96deg, ${COLORS.limeDeep} 0%, ${COLORS.sage} 100%)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                opacity: swap * (1 - Math.min(1, blow * 3.2)),
                transform: `translateY(${(1 - swap) * pillH * 0.4}px)`,
              }}
            >
              Macros.
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
