import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { WordAppend } from "../components/Type";
import { Cursor } from "../components/Cursor";
import { useLayout } from "../components/layout";

/**
 * S2 · Say it — 2.5–5.0s · PAPER
 *
 * The hard inversion out of the black prelude, and the reference's signature
 * typographic move: words append one at a time, the line auto-scales down as it
 * grows, and a cursor lands on the last word. Mori's colour grammar does the
 * keyword work — lime for the verb, blueberry for the payload.
 */
export const S2_SayIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, wide } = useLayout();

  const out = interpolate(frame, [130, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  return (
    <Stage variant="paper" intensity={0.8 + out * 0.5}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - out * 0.9,
          transform: `scale(${1 + out * 0.04})`,
          filter: out > 0 ? `blur(${out * W * 0.012}px)` : undefined,
        }}
      >
        <div style={{ position: "relative", width: "100%" }}>
          <WordAppend
            words={[
              { text: "Just", color: COLORS.inkFaint },
              { text: "say", color: COLORS.limeDeep },
              { text: "what", color: COLORS.inkSoft },
              { text: "you", color: COLORS.inkSoft },
              {
                text: "ate.",
                gradient: `linear-gradient(96deg, ${COLORS.protein} 0%, ${COLORS.limeDeep} 100%)`,
              },
            ]}
            starts={[0, 15, 30, 41, 53]}
            maxSize={W * 0.15}
            minSize={W * 0.1}
            maxWidth={W * 0.88}
            breakAfter={wide ? [] : [1]}
          neverCrop={wide}
          />
        </div>
      </AbsoluteFill>

      {/* Frame-absolute so the hit point is independent of the line's own box. */}
      <AbsoluteFill style={{ opacity: 1 - out }}>
        <Cursor
          x={W * (wide ? 0.62 : 0.66)}
          y={H * 0.5 + W * (wide ? 0.06 : 0.135)}
          size={W * 0.075}
          arrive={62}
          press={78}
          exit={112}
        />
      </AbsoluteFill>
    </Stage>
  );
};
