import React from "react";
import { Img, staticFile } from "remotion";
import { SCREEN_H, SCREEN_W } from "../theme";

/**
 * A rectangular region of a real screen capture, rendered at an arbitrary size.
 *
 * This is what lets the film obey the reference's most important rule — show a
 * *fragment* of product UI, never a whole screen — while keeping every pixel
 * sourced from an actual app capture rather than a redrawn mock.
 *
 * Rects are in the capture's natural pixels (1320×2868).
 */
export type Rect = { x: number; y: number; w: number; h: number };

/** Regions measured off the supplied captures. */
export const REGIONS = {
  // logged.png — the meal card's editorial artwork
  loggedArtwork: { x: 69, y: 1253, w: 1174, h: 882 },
  // detail.png — the hero artwork on the meal detail sheet
  detailArtwork: { x: 30, y: 225, w: 1260, h: 950 },
  // atlas.png — the four meal tiles in the weekly archive
  atlasTile1: { x: 67, y: 928, w: 575, h: 702 },
  atlasTile2: { x: 676, y: 928, w: 575, h: 702 },
  atlasTile3: { x: 67, y: 2086, w: 575, h: 702 },
  atlasTile4: { x: 676, y: 2086, w: 575, h: 702 },
} as const satisfies Record<string, Rect>;

export const Crop: React.FC<{
  src: string;
  rect: Rect;
  /** rendered width in px; height follows the rect's aspect unless given */
  width: number;
  height?: number;
  radius?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ src, rect, width, height, radius = 0, style, children }) => {
  const h = height ?? (width * rect.h) / rect.w;
  // Cover the box: scale so the rect fills it on both axes, then centre.
  const scale = Math.max(width / rect.w, h / rect.h);
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;

  return (
    <div
      style={{
        width,
        height: h,
        borderRadius: radius,
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          width: SCREEN_W * scale,
          height: SCREEN_H * scale,
          left: width / 2 - cx * scale,
          top: h / 2 - cy * scale,
          display: "block",
        }}
      />
      {children}
    </div>
  );
};
