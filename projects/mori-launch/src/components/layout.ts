import { useVideoConfig } from "remotion";

/**
 * One film, four canvases (1080×1920, 1920×1080, 886×1920, 1920×886). Rather
 * than four layouts, every scene reads these units:
 *
 *   t — type scale. Driven by width, because a headline's size is a function of
 *       how much horizontal room it has. 1.0 at 1080 wide.
 *   s — vertical rhythm. Driven by height. 1.0 at 1920 tall.
 *   m — the constraining dimension, for sizing objects that must fit both axes.
 *   wide — switch stacked layouts to side-by-side.
 */
export const useLayout = () => {
  const { width: W, height: H, fps } = useVideoConfig();
  return {
    W,
    H,
    fps,
    wide: W > H,
    t: W / 1080,
    s: H / 1920,
    m: Math.min(W, H),
  };
};
