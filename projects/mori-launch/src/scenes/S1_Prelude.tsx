import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { StrokePill } from "../components/StrokePill";
import { TypeOn, emWidth } from "../components/Type";
import { useLayout } from "../components/layout";

/**
 * S1 · Prelude — 0.0–2.5s · NIGHT
 *
 * The reference opens with nothing but the name: it types on with a caret over a
 * hairline, then the hairline curves up and closes into a pill around the
 * finished line. Two and a half seconds of brand before a single feature.
 */
export const S1_Prelude: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, t } = useLayout();

  const tracking = -0.03;
  const size = W * 0.155;
  const smallSize = size * 0.46;

  // "Introducing" fades in ahead of the typed name, pushing the line left.
  const pre = interpolate(frame, [46, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  // The stroke draws under the name, then closes around the whole lockup.
  const draw = interpolate(frame, [20, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  // Final lockup geometry, from the type model — the pill has to hug the line.
  const nameW = emWidth("mori", tracking) * size;
  const preW = emWidth("Introducing ", tracking) * smallSize;
  const lockW = nameW + preW * pre;
  const pillW = lockW + size * 0.62;
  const pillH = size * 1.34;

  // The whole lockup shrinks away on the last beat, into the hard inversion cut.
  const out = interpolate(frame, [128, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });
  const push = interpolate(frame, [0, 150], [1.03, 1.0], { easing: EASE.inOut });

  return (
    <Stage variant="night" intensity={1 - out * 0.6}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${push * (1 - out * 0.22)})`,
          opacity: 1 - out,
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            height: pillH,
          }}
        >
          <StrokePill
            width={pillW}
            height={pillH}
            progress={draw}
            color={`rgba(246,245,239,${0.2 + draw * 0.4})`}
            strokeWidth={Math.max(1.5, 2.4 * t)}
            wideBy={1.62}
            glow={`${COLORS.lime}2E`}
          />

          <span
            style={{
              fontFamily: FONT_HEAD,
              fontSize: smallSize,
              fontWeight: 500,
              letterSpacing: `${tracking}em`,
              color: COLORS.lightSoft,
              whiteSpace: "pre",
              opacity: pre,
              transform: `translateX(${(1 - pre) * smallSize * 0.7}px)`,
              width: pre > 0 ? undefined : 0,
              overflow: "hidden",
            }}
          >
            {"Introducing "}
          </span>

          <TypeOn
            text="mori"
            per={7}
            start={4}
            fontSize={size}
            weight={800}
            tracking={tracking}
            color={COLORS.light}
            caretColor={COLORS.lime}
            caretOut={44}
          />
        </div>

        {/* The category line, held back until the pill has closed. */}
        <div
          style={{
            marginTop: size * 0.5,
            fontFamily: FONT_HEAD,
            fontSize: size * 0.2,
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: COLORS.lime,
            opacity: interpolate(frame, [98, 116], [0, 0.92], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            }),
            transform: `translateY(${
              interpolate(frame, [98, 120], [size * 0.14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              })
            }px)`,
          }}
        >
          The macro tracker
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
