import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { UICard, CardRow } from "../components/UICard";
import { Crop, REGIONS } from "../components/Crop";
import { MacroChip } from "../components/Macro";
import { Cursor } from "../components/Cursor";
import { useLayout } from "../components/layout";

/**
 * S7 · The card — 13.5–16.0s · PAPER
 *
 * The reference's "card that builds itself": rows spring in one at a time and
 * push the card's height, so the object grows in front of you. Mori's meal card
 * assembles in the app's own order — artwork, then title, then the macro row,
 * then the meal slot — with the artwork cropped straight out of the real capture.
 */
export const S7_Card: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, wide } = useLayout();

  const cardW = wide ? H * 0.44 : W * 0.8;
  const pad = cardW * 0.055;
  const inner = cardW - pad * 2;

  // The dive out: the camera starts pushing into the card for S8's hand-off.
  const dive = interpolate(frame, [122, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });
  const push = interpolate(frame, [0, 122], [0.99, 1.05], {
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  return (
    <Stage variant="paper" intensity={0.9}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${push * (1 + dive * 0.5)})`,
          opacity: 1 - dive * 0.9,
          filter: dive > 0 ? `blur(${dive * W * 0.01}px)` : undefined,
        }}
      >
        <UICard width={cardW} frame={frame} start={0} radius={cardW * 0.062}>
          {/* 1 · the artwork */}
          <Crop
            src={screens.logged}
            rect={REGIONS.loggedArtwork}
            width={inner}
            height={inner * 0.74}
            radius={cardW * 0.038}
          />

          {/* 2 · the title */}
          <CardRow frame={frame} start={26} height={inner * 0.15} open={16}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                paddingTop: inner * 0.045,
                gap: inner * 0.04,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_HEAD,
                  fontSize: inner * 0.072,
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  color: COLORS.ink,
                }}
              >
                Eggs and sourdough toast
              </span>
            </div>
          </CardRow>

          {/* 3 · the meal slot */}
          <CardRow frame={frame} start={44} height={inner * 0.1} open={14}>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: inner * 0.05,
                fontWeight: 500,
                color: COLORS.inkFaint,
              }}
            >
              Breakfast · 276 kcal
            </div>
          </CardRow>

          {/* 4 · the macro row */}
          <CardRow frame={frame} start={60} height={inner * 0.2} open={18}>
            <div
              style={{
                display: "flex",
                gap: inner * 0.028,
                paddingTop: inner * 0.05,
                flexWrap: "nowrap",
              }}
            >
              <MacroChip macro="protein" grams={17} start={62} size={inner * 0.042} tick={false} />
              <MacroChip macro="carbs" grams={26} start={70} size={inner * 0.042} tick={false} />
              <MacroChip macro="fat" grams={11} start={78} size={inner * 0.042} tick={false} />
            </div>
          </CardRow>
        </UICard>
      </AbsoluteFill>

      <AbsoluteFill style={{ opacity: 1 - dive }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: H * (wide ? 0.11 : 0.17),
            textAlign: "center",
            fontFamily: FONT_HEAD,
            fontSize: W * 0.062,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
            opacity: interpolate(frame, [8, 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            }),
          }}
        >
          Every meal becomes a{" "}
          <span
            style={{
              backgroundImage: `linear-gradient(96deg, ${COLORS.limeDeep} 0%, ${COLORS.sage} 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            card.
          </span>
        </div>

        <Cursor
          x={W * 0.5 + cardW * 0.26}
          y={H * 0.5 - cardW * 0.1}
          size={W * 0.07}
          arrive={92}
          press={110}
          exit={126}
        />
      </AbsoluteFill>
    </Stage>
  );
};
