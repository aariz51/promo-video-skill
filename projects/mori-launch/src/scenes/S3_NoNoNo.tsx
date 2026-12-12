import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { SwapLine } from "../components/Type";
import { useLayout } from "../components/layout";

/**
 * S3 · No, no, no — 5.0–7.0s · PAPER (full-bleed wash)
 *
 * The reference's breathing beat: enormous type, cropped by the frame edges,
 * over a saturated wash, swapping in place through blur and scale. No UI at all.
 *
 * All three lines open with the same word, so only the word that *changes*
 * swaps — "No" is held still. Cross-fading the whole line put two different
 * words in the same place at the same time and read as a smear.
 */
export const S3_NoNoNo: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, wide } = useLayout();

  const size = W * (wide ? 0.11 : 0.132);

  // A slow drift across the wash so the frame is never static.
  const drift = interpolate(frame, [0, 120], [-W * 0.012, W * 0.012], {
    easing: EASE.inOut,
  });

  // "No" arrives once and stays put for all three.
  const noIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  return (
    <Stage variant="paperWash" intensity={1}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${drift}px)`,
        }}
      >
        {/* Left-anchored so "No" never moves as the word after it changes
            length — and so the longest word runs toward the frame edge, which
            is exactly how the reference crops its biggest lines. */}
        <div
          style={{
            width: "100%",
            paddingLeft: W * 0.085,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "baseline",
            fontFamily: FONT_HEAD,
            fontSize: size,
            fontWeight: 800,
            letterSpacing: "-0.038em",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              color: COLORS.inkSoft,
              opacity: noIn,
              transform: `translateY(${(1 - noIn) * size * 0.16}px)`,
              marginRight: size * 0.22,
              // Same fixed line box as the swapping word, so both share one baseline.
              lineHeight: `${size * 1.2}px`,
            }}
          >
            No
          </span>

          <div style={{ position: "relative", flex: 1, height: size * 1.2 }}>
            <SwapLine
              lines={["weighing.", "searching.", "forms."]}
              starts={[8, 45, 82]}
              fontSize={size}
              weight={800}
              tracking={-0.038}
              color={COLORS.ink}
              swap={9}
              align="left"
              lineBox={size * 1.2}
            />
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
