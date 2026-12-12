import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { WordAppend } from "../components/Type";
import { UICard } from "../components/UICard";
import { Cursor } from "../components/Cursor";
import { useLayout } from "../components/layout";

/**
 * S9 · Question it — 18.5–20.5s · NIGHT
 *
 * The inversion back to black, and the credibility beat. The reference uses this
 * slot for a claim plus one supporting card; Mori's claim is the one almost no
 * tracker makes — the numbers are estimates, and the app tells you where they
 * came from. Copy is lifted from the app's own sources sheet.
 */
export const S9_Question: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, wide } = useLayout();

  const cardW = wide ? H * 0.62 : W * 0.82;

  const out = interpolate(frame, [104, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  return (
    <Stage variant="night" intensity={0.85 + out * 0.5}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: H * 0.045,
          opacity: 1 - out * 0.85,
          transform: `scale(${1 + out * 0.05})`,
        }}
      >
        <WordAppend
          words={[
            { text: "Every", color: COLORS.lightSoft },
            { text: "number", color: COLORS.light },
            { text: "you", color: COLORS.lightSoft },
            { text: "can", color: COLORS.lightSoft },
            {
              text: "question.",
              gradient: `linear-gradient(96deg, ${COLORS.lime} 0%, ${COLORS.sage} 100%)`,
            },
          ]}
          starts={[0, 12, 24, 32, 42]}
          maxSize={W * 0.12}
          minSize={W * 0.075}
          maxWidth={W * 0.88}
          breakAfter={wide ? [] : [1]}
          neverCrop={wide}
        />

        <div
          style={{
            transform: `translateY(${
              interpolate(frame, [50, 76], [H * 0.05, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              })
            }px)`,
          }}
        >
          <UICard
            width={cardW}
            frame={frame}
            start={50}
            dark
            radius={cardW * 0.05}
            glow={`${COLORS.lime}1F`}
          >
            <div
              style={{
                fontFamily: FONT_HEAD,
                fontSize: cardW * 0.032,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: COLORS.lime,
                marginBottom: cardW * 0.022,
              }}
            >
              About these numbers
            </div>
            <div
              style={{
                fontFamily: FONT_HEAD,
                fontSize: cardW * 0.062,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: COLORS.light,
                lineHeight: 1.12,
                marginBottom: cardW * 0.026,
              }}
            >
              Where Mori's numbers come from
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: cardW * 0.038,
                fontWeight: 500,
                color: COLORS.lightSoft,
                lineHeight: 1.42,
              }}
            >
              Calories are derived from your macros using the Atwater factors — 4 kcal per gram
              of protein and carbohydrate, 9 per gram of fat.
            </div>
          </UICard>
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ opacity: 1 - out }}>
        <Cursor
          x={W * 0.5 + cardW * 0.34}
          y={H * 0.5 + cardW * 0.3}
          size={W * 0.066}
          arrive={78}
          press={94}
          exit={110}
        />
      </AbsoluteFill>
    </Stage>
  );
};
