import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, FONT_HEAD, screens } from "../theme";
import { EASE } from "../animations/easings";
import { sEnter } from "../animations/springs";
import { Stage } from "../components/Stage";
import { Crop, REGIONS, type Rect } from "../components/Crop";
import { useLayout } from "../components/layout";

/**
 * S11 · The atlas — 23.0–25.5s · PAPER
 *
 * The reference's orbit: objects arrive on two concentric rings around a centre
 * label, drift with parallax, then collapse. Mori's objects are its own meal
 * artwork, cropped out of the real weekly archive — the app's visual memory,
 * literally circling the week.
 */

const TILES: Rect[] = [
  REGIONS.atlasTile1,
  REGIONS.atlasTile2,
  REGIONS.atlasTile3,
  REGIONS.atlasTile4,
];

// Two rings: four tiles close in, four further out and offset.
const ORBIT = [
  { ring: 0, angle: -80 },
  { ring: 0, angle: 10 },
  { ring: 0, angle: 100 },
  { ring: 0, angle: 190 },
  { ring: 1, angle: -35 },
  { ring: 1, angle: 55 },
  { ring: 1, angle: 145 },
  { ring: 1, angle: 235 },
];

export const S11_Atlas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { W, H, m, wide } = useLayout();

  // Elliptical orbit — a circle sized to the short edge leaves a tall frame
  // empty at top and bottom and crowds the label in the middle.
  const rx0 = W * (wide ? 0.19 : 0.3);
  const ry0 = H * (wide ? 0.29 : 0.155);
  const rx1 = W * (wide ? 0.34 : 0.43);
  const ry1 = H * (wide ? 0.46 : 0.27);
  const tile = m * (wide ? 0.19 : 0.2);

  // The whole constellation rotates slowly, and each ring drifts differently.
  const spin = interpolate(frame, [0, 150], [0, 11], { easing: EASE.inOut });

  // Collapse toward the centre on the way out.
  const collapse = interpolate(frame, [116, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });

  return (
    <Stage variant="paper" intensity={0.85 + collapse * 0.4}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", width: 0, height: 0 }}>
          {ORBIT.map((o, i) => {
            const s = sEnter({ frame, fps, delay: 6 + i * 6 });
            const k = 1 - collapse * 0.92;
            const rx = (o.ring === 0 ? rx0 : rx1) * k;
            const ry = (o.ring === 0 ? ry0 : ry1) * k;
            const a = ((o.angle + spin * (o.ring === 0 ? 1 : -0.7)) * Math.PI) / 180;
            // Ring 1 drifts on its own slow parallax so the field has depth.
            const bobY = Math.sin((frame / (o.ring === 0 ? 130 : 165)) * Math.PI * 2 + i) * m * 0.012;
            const sz = tile * (o.ring === 0 ? 1 : 0.76) * (0.7 + s * 0.3) * (1 - collapse * 0.55);
            const rect = TILES[i % TILES.length];
            const szH = (sz * rect.h) / rect.w;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: Math.cos(a) * rx - sz / 2,
                  top: Math.sin(a) * ry - szH / 2 + bobY,
                  opacity:
                    interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }) *
                    (o.ring === 0 ? 1 : 0.92) *
                    (1 - collapse),
                  transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (2.5 - s * 1.5)}deg)`,
                }}
              >
                <Crop
                  src={screens.atlas}
                  rect={rect}
                  width={sz}
                  height={szH}
                  radius={sz * 0.13}
                  style={{
                    boxShadow: `0 ${sz * 0.07}px ${sz * 0.16}px rgba(15,15,14,0.2)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* The centre label, held above the orbit. */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: m * 0.018,
          opacity: interpolate(frame, [22, 42], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE.out,
          }),
          transform: `scale(${1 - collapse * 0.12})`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontSize: W * 0.075,
            fontWeight: 800,
            letterSpacing: "-0.035em",
            color: COLORS.ink,
            textAlign: "center",
            padding: `${W * 0.07}px ${W * 0.11}px`,
            background: `radial-gradient(ellipse at 50% 50%, ${COLORS.paper} 0%, ${COLORS.paper}F2 34%, ${COLORS.paper}99 58%, rgba(248,247,242,0) 78%)`,
          }}
        >
          Your week,{" "}
          <span
            style={{
              backgroundImage: `linear-gradient(96deg, ${COLORS.protein} 0%, ${COLORS.limeDeep} 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            remembered.
          </span>
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: W * 0.032,
            fontWeight: 500,
            color: COLORS.inkSoft,
            textAlign: "center",
            opacity: interpolate(frame, [40, 60], [0, 0.9], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Pinch back from the thread for the whole archive.
        </div>
      </AbsoluteFill>
    </Stage>
  );
};
