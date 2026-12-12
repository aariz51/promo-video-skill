import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { MacroBars, Ticker } from "../components/Macro";
import { useLayout } from "../components/layout";

/**
 * S10 · The macro day — 20.5–23.0s · PAPER
 *
 * The payoff of the whole logging loop, laid out exactly as the app does it:
 * three hero numbers landing one at a time, then the P/C/F bars filling toward
 * the day's targets. Numbers, targets and remainders are all from the real
 * macro-day capture — 52g / 144g / 15g against 190 / 260 / 75, at 909 kcal.
 */

const HERO = [
  { macro: "protein", value: 52, target: 190, left: 138, color: COLORS.protein },
  { macro: "carbs", value: 144, target: 260, left: 116, color: COLORS.sage },
  { macro: "fat", value: 15, target: 75, left: 60, color: COLORS.fat },
] as const;

export const S10_MacroDay: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, wide } = useLayout();

  const colW = wide ? W * 0.7 : W * 0.86;

  const out = interpolate(frame, [132, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  return (
    <Stage variant="paper" intensity={0.9}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - out * 0.9,
          transform: `scale(${1 + out * 0.04})`,
        }}
      >
        <div style={{ width: colW }}>
          {/* eyebrow */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              opacity: interpolate(frame, [0, 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              marginBottom: colW * 0.04,
            }}
          >
            <span
              style={{
                fontFamily: FONT_HEAD,
                fontSize: colW * 0.042,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: COLORS.inkSoft,
              }}
            >
              Macro day
            </span>
            <span
              style={{
                fontFamily: FONT_HEAD,
                fontSize: colW * 0.046,
                fontWeight: 700,
                color: COLORS.inkSoft,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <Ticker to={909} start={14} span={34} /> kcal
            </span>
          </div>

          {/* three hero numbers, landing one at a time */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: colW * 0.03,
              marginBottom: colW * 0.055,
            }}
          >
            {HERO.map((h, i) => {
              const at = 8 + i * 15;
              const p = interpolate(frame, [at, at + 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              });
              return (
                <div
                  key={h.macro}
                  style={{
                    flex: 1,
                    opacity: p,
                    transform: `translateY(${(1 - p) * colW * 0.045}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_HEAD,
                      fontSize: colW * 0.145,
                      fontWeight: 800,
                      letterSpacing: "-0.045em",
                      lineHeight: 1,
                      color: COLORS.ink,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    <Ticker to={h.value} start={at + 2} span={28} suffix="g" />
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_BODY,
                      fontSize: colW * 0.036,
                      fontWeight: 500,
                      color: COLORS.inkSoft,
                      marginTop: colW * 0.012,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h.macro === "protein" ? "Protein" : h.macro === "carbs" ? "Carbs" : "Fat"} ·{" "}
                    {h.left}g left
                  </div>
                  <div
                    style={{
                      height: Math.max(2, colW * 0.005),
                      borderRadius: 99,
                      background: h.color,
                      marginTop: colW * 0.018,
                      transform: `scaleX(${p})`,
                      transformOrigin: "left center",
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* the bars, filling toward target */}
          <MacroBars
            rows={HERO.map((h) => ({ macro: h.macro, value: h.value, target: h.target }))}
            width={colW}
            start={58}
            stagger={9}
            fontSize={colW * 0.042}
          />

          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: colW * 0.044,
              fontWeight: 500,
              color: COLORS.inkSoft,
              marginTop: colW * 0.05,
              opacity: interpolate(frame, [108, 126], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              }),
            }}
          >
            The macro picture is taking shape.
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
