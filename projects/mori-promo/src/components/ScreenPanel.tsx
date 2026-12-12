import React from "react";
import { Img, staticFile } from "remotion";
import { SCREEN_RATIO } from "../theme";

export const ScreenPanel: React.FC<{
  src: string;
  width: number;
  accent?: string;
  radius?: number;
  shadow?: boolean;
}> = ({ src, width, accent = "#566BEA", radius, shadow = true }) => {
  const panelRadius = radius ?? Math.max(20, width * 0.07);
  const height = width / SCREEN_RATIO;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        padding: Math.max(4, width * 0.009),
        boxSizing: "border-box",
        borderRadius: panelRadius,
        background: `linear-gradient(145deg, rgba(255,255,255,0.75), ${accent}C7 42%, rgba(0,0,0,0.92))`,
        boxShadow: shadow
          ? `0 54px 120px rgba(0,0,0,0.52), 0 0 56px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.72)`
          : undefined,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius: panelRadius - Math.max(4, width * 0.009),
          background: "#F8F6EF",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
        />
      </div>
    </div>
  );
};
