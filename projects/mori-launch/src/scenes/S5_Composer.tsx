import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { EASE } from "../animations/easings";
import { Stage } from "../components/Stage";
import { Slab } from "../components/Slab";
import { Cursor } from "../components/Cursor";
import { TypeOn } from "../components/Type";
import { useLayout } from "../components/layout";

/**
 * S5 · The composer — 8.5–11.0s · PAPER
 *
 * The reference's "lift-out hero": the parent screen dims, one control lifts out
 * of it, flies to frame centre, scales up with a glow, and is pressed there.
 * In Mori that control is the whole product — the composer. A sentence goes in.
 */
export const S5_Composer: React.FC = () => {
  const frame = useCurrentFrame();
  const { W, H, wide } = useLayout();

  const slabW = wide ? H * 0.72 : W * 0.8;
  // The composer sits at the very bottom of the Today screen.
  const slabH = wide ? H * 0.66 : H * 0.6;

  // The parent screen dims so the control can leave it.
  const dim = interpolate(frame, [34, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  // The lift-out flight: from the slab's composer position to frame centre.
  const lift = interpolate(frame, [38, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const pillW = wide ? W * 0.52 : W * 0.86;
  const pillH = pillW * 0.155;
  const fromY = H * 0.78;
  const toY = H * 0.5;
  const y = fromY + (toY - fromY) * lift;
  const scale = 0.62 + lift * 0.38;

  // The send arrow lights up once the sentence is complete.
  const sent = interpolate(frame, [132, 146], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  return (
    <Stage variant="paper" intensity={1 - dim * 0.25}>
      {/* The Today screen, tilting in and settling — then dimmed. */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: H * (wide ? 0.05 : 0.12),
          opacity: 1 - dim * 0.34,
          filter: dim > 0 ? `brightness(${1 - dim * 0.14}) blur(${dim * W * 0.0035}px)` : undefined,
          transform: `scale(${1 + interpolate(frame, [0, 150], [0, 0.05], { easing: EASE.inOut })})`,
        }}
      >
        <Slab
          src={screens.today}
          width={slabW}
          height={slabH}
          crop={0}
          frame={frame}
          start={0}
          tiltFrom={44}
          tiltTo={7}
          yawFrom={-9}
          yawTo={-1.5}
          settle={62}
          glow={`${COLORS.lime}22`}
        />
      </AbsoluteFill>

      {/* The composer, lifted out and pressed at hero size. */}
      <AbsoluteFill>
        <div
          style={{
            position: "absolute",
            left: W / 2 - pillW / 2,
            top: y - pillH / 2,
            width: pillW,
            height: pillH,
            transform: `scale(${scale})`,
            opacity: interpolate(frame, [36, 46], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: pillH / 2,
              background: COLORS.surface,
              border: `${Math.max(1, W * 0.0015)}px solid rgba(15,15,14,0.07)`,
              boxShadow: `0 ${pillH * 0.3}px ${pillH * 0.7}px rgba(15,15,14,0.18), 0 0 ${
                pillH * (0.5 + lift * 0.9)
              }px ${COLORS.lime}${lift > 0.5 ? "4D" : "22"}`,
              display: "flex",
              alignItems: "center",
              gap: pillH * 0.34,
              padding: `0 ${pillH * 0.3}px 0 ${pillH * 0.42}px`,
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            {/* camera glyph, as in the app's composer */}
            <svg width={pillH * 0.46} height={pillH * 0.46} viewBox="0 0 24 24" fill="none">
              <rect
                x="2.5"
                y="6"
                width="19"
                height="14"
                rx="3.5"
                stroke={COLORS.inkSoft}
                strokeWidth="1.9"
              />
              <circle cx="12" cy="13" r="4" stroke={COLORS.inkSoft} strokeWidth="1.9" />
              <path d="M8.5 6l1.4-2.2h4.2L15.5 6" stroke={COLORS.inkSoft} strokeWidth="1.9" />
            </svg>

            <div style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
              {frame < 76 ? (
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: pillH * 0.36,
                    fontWeight: 500,
                    color: COLORS.inkFaint,
                    whiteSpace: "nowrap",
                  }}
                >
                  What did you eat?
                </span>
              ) : (
                <TypeOn
                  text="2 eggs, sourdough toast, black coffee"
                  per={1.6}
                  start={76}
                  fontSize={pillH * 0.33}
                  weight={600}
                  tracking={-0.012}
                  color={COLORS.ink}
                  caretColor={COLORS.limeDeep}
                  caretOut={140}
                  style={{ fontFamily: FONT_BODY }}
                />
              )}
            </div>

            <div
              style={{
                width: pillH * 0.62,
                height: pillH * 0.62,
                borderRadius: "50%",
                flexShrink: 0,
                background: sent > 0 ? COLORS.lime : "rgba(15,15,14,0.07)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${1 + sent * 0.12})`,
                boxShadow: sent > 0 ? `0 0 ${pillH * 0.5}px ${COLORS.lime}80` : undefined,
              }}
            >
              <svg
                width={pillH * 0.34}
                height={pillH * 0.34}
                viewBox="0 0 24 24"
                fill="none"
                style={{ display: "block" }}
              >
                <path
                  d="M12 19V5M12 5l-6.5 6.5M12 5l6.5 6.5"
                  stroke={sent > 0 ? COLORS.ink : COLORS.inkSoft}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <Cursor
          x={W / 2 - pillW * 0.16}
          y={toY + pillH * 0.34}
          size={W * 0.072}
          arrive={56}
          press={72}
          exit={92}
        />

        {/* A quiet label so the beat reads as an instruction, not decoration. */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: wide ? H * 0.86 : toY + pillH * 1.25,
            textAlign: "center",
            fontFamily: FONT_HEAD,
            fontSize: W * 0.042,
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: COLORS.inkFaint,
            opacity: interpolate(frame, [56, 74], [0, 0.9], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            }),
          }}
        >
          Type it the way you'd say it
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
