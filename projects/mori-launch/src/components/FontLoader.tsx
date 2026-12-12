import React from "react";
import { continueRender, delayRender } from "remotion";
import { FONT_FACE_CSS } from "../fonts";

// Inject the @font-face rules and hold the render until the face is actually
// rasterizable, so no frame is ever composited with a fallback metric.
export const FontLoader: React.FC = () => {
  const [handle] = React.useState(() => delayRender("mori-fonts"));
  const [injected, setInjected] = React.useState(false);

  React.useEffect(() => {
    const style = document.createElement("style");
    style.textContent = FONT_FACE_CSS;
    document.head.appendChild(style);
    setInjected(true);

    let cancelled = false;
    const ready = async () => {
      try {
        await document.fonts.load('800 100px "InterVar"');
        await document.fonts.load('500 100px "InterVar"');
        await document.fonts.ready;
      } catch {
        // A font failure must never wedge the render.
      }
      if (!cancelled) continueRender(handle);
    };
    void ready();

    return () => {
      cancelled = true;
      continueRender(handle);
    };
  }, [handle]);

  return injected ? null : null;
};
