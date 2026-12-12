import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_BODY } from "../theme";
import { EASE } from "../animations/easings";

const rows = [
  { key: "P", value: "52g / 190g", ratio: 0.274, color: COLORS.blueberry },
  { key: "C", value: "144g / 260g", ratio: 0.554, color: COLORS.lime },
  { key: "F", value: "15g / 75g", ratio: 0.2, color: COLORS.apricot },
];

export const MacroBars: React.FC<{ startAt?: number; width?: number }> = ({
  startAt = 0,
  width = 640,
}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 20 }}>
      {rows.map((row, index) => {
        const progress = interpolate(
          frame,
          [startAt + index * 8, startAt + 42 + index * 8],
          [0, row.ratio],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.out },
        );
        return (
          <div key={row.key} style={{ display: "grid", gridTemplateColumns: "34px 1fr 136px", gap: 14, alignItems: "center" }}>
            <div style={{ color: COLORS.lightText, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 22 }}>{row.key}</div>
            <div style={{ height: 10, borderRadius: 999, background: "rgba(255,255,255,0.13)", overflow: "hidden" }}>
              <div
                style={{
                  width: `${progress * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: row.color,
                  boxShadow: `0 0 22px ${row.color}88`,
                }}
              />
            </div>
            <div style={{ color: COLORS.mutedText, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 20, textAlign: "right" }}>{row.value}</div>
          </div>
        );
      })}
    </div>
  );
};
