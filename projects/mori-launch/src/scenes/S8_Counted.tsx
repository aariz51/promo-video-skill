import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { Slab } from "../components/Slab";
import { UICard, CardRow } from "../components/UICard";
import { Ticker } from "../components/Macro";
import { Cursor } from "../components/Cursor";
import { useLayout } from "../components/layout";

/**
 * S8 · What I counted — 16.0–18.5s · PAPER
 *
 * The reference's dive: the camera scales and crops into the previous object
 * instead of cutting, arriving on the detail slab, which counter-rotates toward
 * flat while a panel slides in from the side and its rows stagger in. Then a
 * control is pressed and the numbers re-tick — the honesty argument, shown.
 *
 * Every figure is from the real detail capture: 26g / 83g / 9g / 508 kcal, and
 * the counted foods with their portions.
 */

const COUNTED = [
  { food: "Rolled oats", portion: "60 g", p: 8, c: 40, f: 4, kcal: 228 },
  { food: "Greek yogurt", portion: "120 g", p: 14, c: 5, f: 1, kcal: 88 },
  { food: "Berries", portion: "100 g", p: 1, c: 14, f: 0, kcal: 57 },
];

export const S8_Counted: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, wide } = useLayout();

  // Arrive out of S7's dive.
  const arrive = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const slabW = wide ? H * 0.66 : W * 0.72;
  const slabH = wide ? H * 0.62 : H * 0.42;

  const panelW = wide ? H * 0.6 : W * 0.82;

  // "Adjust estimate" is pressed at 112; everything recalculates from 118.
  // The app steps the portion 15% at a time, so the film does too.
  const adjusted = frame >= 118;
  const adj = (v: number) => Math.round(v * 1.15);

  const out = interpolate(frame, [138, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  return (
    <Stage variant="paper" intensity={0.9}>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: wide ? "center" : "flex-start",
          flexDirection: wide ? "row" : "column",
          gap: wide ? W * 0.03 : 0,
          paddingTop: wide ? 0 : H * 0.08,
          transform: `scale(${interpolate(arrive, [0, 1], [1.42, 1])})`,
          opacity: arrive * (1 - out),
          filter: arrive < 1 ? `blur(${(1 - arrive) * W * 0.014}px)` : undefined,
        }}
      >
        <Slab
          src={screens.detail}
          width={slabW}
          height={slabH}
          crop={0.34}
          frame={frame}
          start={6}
          tiltFrom={38}
          tiltTo={5}
          yawFrom={-8}
          yawTo={-1}
          settle={72}
          glow={`${COLORS.protein}1F`}
        />

        {/* The panel slides in from the side, rows staggering. */}
        <div
          style={{
            marginTop: wide ? 0 : H * 0.02,
            transform: `translateX(${
              interpolate(frame, [40, 66], [wide ? panelW * 0.5 : 0, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              })
            }px)`,
          }}
        >
          <UICard width={panelW} frame={frame} start={40} radius={panelW * 0.055}>
            <div
              style={{
                fontFamily: FONT_HEAD,
                fontSize: panelW * 0.042,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: COLORS.inkFaint,
                marginBottom: panelW * 0.03,
              }}
            >
              What I counted
            </div>

            {COUNTED.map((row, i) => (
              <CardRow
                key={row.food}
                frame={frame}
                start={54 + i * 13}
                height={panelW * 0.135}
                open={15}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: panelW * 0.135,
                    borderTop: i === 0 ? undefined : `1px solid ${COLORS.rule}`,
                    gap: panelW * 0.03,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                    <span
                      style={{
                        fontFamily: FONT_HEAD,
                        fontSize: panelW * 0.05,
                        fontWeight: 700,
                        color: COLORS.ink,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {row.food}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_BODY,
                        fontSize: panelW * 0.038,
                        fontWeight: 500,
                        color: COLORS.inkFaint,
                      }}
                    >
                      {row.portion}
                    </span>
                  </div>
                  <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                    <div
                      style={{
                        fontFamily: FONT_BODY,
                        fontSize: panelW * 0.04,
                        fontWeight: 600,
                        color: COLORS.inkSoft,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      <span style={{ color: COLORS.protein }}>
                        P <Ticker to={adj(row.p)} from={row.p} start={118} span={20} />g
                      </span>{" "}
                      <span style={{ color: COLORS.sage }}>
                        C <Ticker to={adj(row.c)} from={row.c} start={118} span={20} />g
                      </span>{" "}
                      <span style={{ color: COLORS.fat }}>
                        F <Ticker to={adj(row.f)} from={row.f} start={118} span={20} />g
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_BODY,
                        fontSize: panelW * 0.036,
                        fontWeight: 500,
                        color: COLORS.inkFaint,
                      }}
                    >
                      <Ticker to={adj(row.kcal)} from={row.kcal} start={118} span={20} /> kcal
                    </div>
                  </div>
                </div>
              </CardRow>
            ))}

            {/* The portion control — pressed, and everything recalculates. */}
            <CardRow frame={frame} start={94} height={panelW * 0.17} open={16}>
              <div
                style={{
                  marginTop: panelW * 0.035,
                  height: panelW * 0.125,
                  borderRadius: panelW * 0.0625,
                  background: adjusted ? `${COLORS.lime}2E` : "rgba(15,15,14,0.045)",
                  border: `1px solid ${adjusted ? COLORS.lime : "rgba(15,15,14,0.07)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_HEAD,
                    fontSize: panelW * 0.048,
                    fontWeight: 700,
                    color: COLORS.ink,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Adjust estimate
                </span>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: panelW * 0.032,
                    fontWeight: 500,
                    color: COLORS.inkFaint,
                  }}
                >
                  15% at a time
                </span>
              </div>
            </CardRow>
          </UICard>
        </div>
      </AbsoluteFill>

      {/* A headline, and the portion badge the press actually produces. The
          slab already shows the meal's own 26g / 83g / 9g / 508 row, so
          repeating those numbers in an overlay would just double the frame. */}
      <AbsoluteFill style={{ opacity: arrive * (1 - out), pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: H * (wide ? 0.07 : 0.035),
            textAlign: "center",
            fontFamily: FONT_HEAD,
            fontSize: W * 0.055,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
            opacity: interpolate(frame, [22, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            }),
          }}
        >
          See exactly what was{" "}
          <span
            style={{
              backgroundImage: `linear-gradient(96deg, ${COLORS.protein} 0%, ${COLORS.limeDeep} 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            counted.
          </span>
        </div>

        {/* The portion badge — the visible consequence of the press. */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: H * (wide ? 0.86 : 0.9),
            display: "flex",
            justifyContent: "center",
            opacity: interpolate(frame, [116, 126], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            }),
            transform: `scale(${interpolate(frame, [116, 130], [0.84, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            })})`,
          }}
        >
          <div
            style={{
              padding: `${W * 0.016}px ${W * 0.042}px`,
              borderRadius: W * 0.06,
              background: COLORS.surface,
              border: `${Math.max(1.5, W * 0.002)}px solid ${COLORS.lime}`,
              boxShadow: `0 ${W * 0.012}px ${W * 0.03}px rgba(15,15,14,0.14), 0 0 ${
                W * 0.05
              }px ${COLORS.lime}59`,
              fontFamily: FONT_HEAD,
              fontSize: W * 0.038,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: COLORS.ink,
              whiteSpace: "nowrap",
            }}
          >
            Portion <Ticker to={115} from={100} start={118} span={20} suffix="%" />
          </div>
        </div>

        <Cursor
          x={wide ? W * 0.72 : W * 0.5}
          y={wide ? H * 0.68 : H * 0.86}
          size={W * 0.068}
          arrive={98}
          press={112}
          exit={132}
        />
      </AbsoluteFill>
    </Stage>
  );
};
