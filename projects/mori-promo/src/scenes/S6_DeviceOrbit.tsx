import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { NeonStage } from "../components/NeonStage";
import { ScreenPanel } from "../components/ScreenPanel";
import { sEnter } from "../animations/springs";
import { bob, pushIn, tailFade } from "../animations/motion";
import { COLORS, FONT_HEAD, screens, dur } from "../theme";

const items = [
  { src: screens.logged, accent: COLORS.blueberry },
  { src: screens.today, accent: COLORS.lime },
  { src: screens.detail, accent: COLORS.apricot },
];

export const S6_DeviceOrbit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const short = wide && height < 950;
  const title = sEnter({ frame, fps, delay: 16 });
  const push = pushIn(frame, 0, dur.orbit, 0.94, 1.04);
  const phoneWidth = short ? 294 : wide ? 340 : 440;

  return (
    <NeonStage accent={COLORS.lime}>
      <AbsoluteFill style={{ opacity: tailFade(frame, dur.orbit, 16), overflow: "hidden", transform: `scale(${push})` }}>
        <div
          style={{
            position: "absolute",
            top: short ? height * 0.09 : wide ? height * 0.12 : height * 0.09,
            left: "50%",
            transform: `translateX(-50%) translateY(${interpolate(title, [0, 1], [34, 0])}px)`,
            opacity: title,
            fontFamily: FONT_HEAD,
            fontWeight: 760,
            fontSize: short ? 66 : wide ? 82 : 94,
            color: COLORS.lightText,
            textAlign: "center",
            letterSpacing: 0,
            zIndex: 20,
          }}
        >
          Track the <span style={{ color: COLORS.lime }}>whole day.</span>
        </div>

        {items.map((item, index) => {
          const enter = sEnter({ frame, fps, delay: 12 + index * 10 });
          const center = index === 1;
          const x = wide
            ? width * (0.28 + index * 0.22)
            : width * (index === 0 ? 0.2 : index === 1 ? 0.5 : 0.8);
          const y = wide
            ? height * (short ? (center ? 0.66 : 0.64) : center ? 0.62 : 0.6)
            : height * (center ? 0.6 : 0.64);
          const scale = wide ? (center ? 1.06 : 0.82) : center ? 1 : 0.68;
          const rotateY = index === 0 ? 16 : index === 2 ? -16 : 0;
          const rotateZ = index === 0 ? -5 : index === 2 ? 5 : 0;
          return (
            <div
              key={item.src}
              style={{
                position: "absolute",
                left: x,
                top: y + bob(frame, center ? 7 : 11, 150 + index * 18, index),
                transform: `translate(-50%, -50%) perspective(1600px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${interpolate(enter, [0, 1], [0.55, scale])})`,
                opacity: enter * (center ? 1 : 0.72),
                filter: center ? "none" : "brightness(0.74)",
                zIndex: center ? 10 : 4,
              }}
            >
              <ScreenPanel src={item.src} width={phoneWidth} accent={item.accent} />
            </div>
          );
        })}
      </AbsoluteFill>
    </NeonStage>
  );
};
