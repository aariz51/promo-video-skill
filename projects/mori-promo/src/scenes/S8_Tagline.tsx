import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { KineticWords } from "../components/KineticWords";
import { NeonStage } from "../components/NeonStage";
import { ScreenPanel } from "../components/ScreenPanel";
import { sEnter } from "../animations/springs";
import { bob, tailFade } from "../animations/motion";
import { COLORS, screens, dur } from "../theme";

const backgroundScreens = [screens.logged, screens.detail, screens.atlas];

export const S8_Tagline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;

  return (
    <NeonStage accent={COLORS.apricot} quiet>
      <AbsoluteFill style={{ opacity: tailFade(frame, dur.tagline, 14), overflow: "hidden", justifyContent: "center", alignItems: "center" }}>
        {backgroundScreens.map((src, index) => {
          const enter = sEnter({ frame, fps, delay: 8 + index * 10 });
          const x = wide ? width * (0.16 + index * 0.34) : width * (0.08 + index * 0.4);
          const y = wide ? height * 0.54 : height * (0.54 + (index % 2) * 0.08);
          return (
            <div
              key={src}
              style={{
                position: "absolute",
                left: x,
                top: y + bob(frame, 9, 145 + index * 16, index),
                transform: `translate(-50%, -50%) rotate(${index === 0 ? -8 : index === 2 ? 8 : 0}deg) scale(${interpolate(enter, [0, 1], [0.55, wide ? 0.68 : 0.54])})`,
                opacity: enter * 0.2,
                filter: "blur(1px) brightness(0.55)",
              }}
            >
              <ScreenPanel src={src} width={wide ? 330 : 420} shadow={false} />
            </div>
          );
        })}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at center, rgba(5,6,5,0.88) 0%, rgba(5,6,5,0.6) 50%, rgba(5,6,5,0.12) 78%)",
          }}
        />
        <div style={{ width: "100%", zIndex: 10 }}>
          <KineticWords
            startAt={10}
            stagger={17}
            fontSize={wide ? 94 : 104}
            maxWidth={wide ? "86%" : "90%"}
            lineHeight={1.05}
            defaultColor={COLORS.lightText}
            words={[
              { text: "Describe.", color: COLORS.blueberry },
              { text: "Adjust.", color: COLORS.apricot },
              { text: "Remember.", color: COLORS.lime },
            ]}
          />
        </div>
      </AbsoluteFill>
    </NeonStage>
  );
};
