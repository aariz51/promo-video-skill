import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { WordAppend } from "../components/Type";
import { useLayout } from "../components/layout";

/**
 * S12 · Tagline — 25.5–28.0s · NIGHT
 *
 * The last inversion. The app's own archive headline becomes the film's tagline,
 * landing on the period rhythm the reference closes its acts with.
 */
export const S12_Tagline: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, wide } = useLayout();

  const out = interpolate(frame, [126, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  return (
    <Stage variant="night" intensity={0.95 - out * 0.35}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - out,
          transform: `scale(${
            interpolate(frame, [0, 126], [1.0, 1.05], {
              extrapolateRight: "clamp",
              easing: EASE.inOut,
            }) * (1 - out * 0.06)
          })`,
        }}
      >
        <WordAppend
          words={[
            {
              text: "Macros,",
              gradient: `linear-gradient(96deg, ${COLORS.lime} 0%, ${COLORS.sage} 100%)`,
            },
            { text: "remembered.", color: COLORS.light },
          ]}
          starts={[6, 40]}
          maxSize={W * 0.145}
          minSize={W * 0.1}
          maxWidth={W * 0.9}
          breakAfter={wide ? [] : [0]}
          neverCrop={wide}
        />
      </AbsoluteFill>
    </Stage>
  );
};
