import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { MoriMark } from "../components/MoriMark";
import { MacroChip, Ticker } from "../components/Macro";
import { SparkleBurst } from "../components/Sparkle";
import { useLayout } from "../components/layout";

/**
 * S6 · Mori reads it — 11.0–13.5s · NIGHT
 *
 * The reference's "Generating…" beat, then the hard land. The mark rotates while
 * the sentence is being read, then the answer arrives all at once and the
 * numbers tick up from zero. Every figure here is the real result for that meal,
 * taken from the captured screen: 17g protein, 26g carbs, 11g fat, 276 kcal.
 */
export const S6_Reads: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, wide } = useLayout();

  const THINK_END = 48;

  const thinking = interpolate(frame, [THINK_END - 10, THINK_END], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });
  const landed = interpolate(frame, [THINK_END, THINK_END + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  // The chips drift apart on the way out, into the paper cut.
  const spread = interpolate(frame, [128, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  const chip = W * 0.038;

  return (
    <Stage variant="night" intensity={0.7 + landed * 0.5}>
      {/* Thinking: the mark rotating, with a tick-train caption. */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: W * 0.055,
          opacity: thinking,
          transform: `scale(${0.9 + thinking * 0.1})`,
        }}
      >
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
          {/* The mark holds still; a lime arc orbits it. */}
          <svg
            width={W * 0.32}
            height={W * 0.32}
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              marginLeft: -W * 0.16,
              marginTop: -W * 0.16,
              transform: `rotate(${(frame / 60) * 320}deg)`,
            }}
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={`${COLORS.lime}22`}
              strokeWidth="2.2"
            />
            <path
              d="M50 5 A45 45 0 0 1 92 36"
              fill="none"
              stroke={COLORS.lime}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>
          <MoriMark size={W * 0.2} start={0} tile glow={`${COLORS.lime}59`} />
        </div>
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: W * 0.04,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: COLORS.lightSoft,
          }}
        >
          Reading the meal
          {".".repeat(1 + (Math.floor(frame / 9) % 3))}
        </div>
      </AbsoluteFill>

      {/* The land: macros, all at once. */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: W * 0.05,
          opacity: landed,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: W * 0.036,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: COLORS.lime,
            opacity: interpolate(frame, [THINK_END, THINK_END + 12], [0, 0.9], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Eggs and sourdough toast
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: wide ? "row" : "column",
            alignItems: "center",
            gap: W * (wide ? 0.028 : 0.022),
          }}
        >
          {(
            [
              { macro: "protein", grams: 17, dx: -1 },
              { macro: "carbs", grams: 26, dx: 0 },
              { macro: "fat", grams: 11, dx: 1 },
            ] as const
          ).map((c, i) => (
            <div
              key={c.macro}
              style={{
                transform: wide
                  ? `translateX(${c.dx * spread * W * 0.16}px)`
                  : `translateY(${c.dx * spread * W * 0.12}px)`,
                opacity: 1 - spread * 0.85,
              }}
            >
              <MacroChip
                macro={c.macro}
                grams={c.grams}
                start={THINK_END + 4 + i * 9}
                size={chip}
                dark
              />
            </div>
          ))}
        </div>

        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: W * 0.052,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: COLORS.light,
            opacity: interpolate(frame, [THINK_END + 28, THINK_END + 42], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            }) * (1 - spread),
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <Ticker to={276} start={THINK_END + 30} span={30} />
          <span style={{ fontSize: W * 0.032, fontWeight: 500, color: COLORS.lightSoft }}>
            {" "}
            kcal
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: W * 0.028,
            fontWeight: 500,
            color: COLORS.lightSoft,
            opacity: interpolate(frame, [THINK_END + 44, THINK_END + 58], [0, 0.75], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }) * (1 - spread),
          }}
        >
          Protein, carbs and fat — counted first.
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative" }}>
          <SparkleBurst
            frame={frame}
            start={THINK_END - 2}
            count={10}
            radius={W * 0.3}
            size={W * 0.03}
            color={COLORS.lime}
            life={44}
          />
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
