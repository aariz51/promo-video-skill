import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { AUDIO_SRC, COLORS, T, dur } from "./theme";
import { FontLoader } from "./components/FontLoader";
import { S1_Prelude } from "./scenes/S1_Prelude";
import { S2_SayIt } from "./scenes/S2_SayIt";
import { S3_NoNoNo } from "./scenes/S3_NoNoNo";
import { S4_Sentence } from "./scenes/S4_Sentence";
import { S5_Composer } from "./scenes/S5_Composer";
import { S6_Reads } from "./scenes/S6_Reads";
import { S7_Card } from "./scenes/S7_Card";
import { S8_Counted } from "./scenes/S8_Counted";
import { S9_Question } from "./scenes/S9_Question";
import { S10_MacroDay } from "./scenes/S10_MacroDay";
import { S11_Atlas } from "./scenes/S11_Atlas";
import { S12_Tagline } from "./scenes/S12_Tagline";
import { S13_Logo } from "./scenes/S13_Logo";

/**
 * Mori — launch film. Thirteen movements over exactly 30.0s, in the motion
 * language of the reference: alternating night/paper stages, word-append
 * typography, isolated UI fragments on lit gradient stages, cards that build
 * themselves, a lift-out hero, and a camera dive instead of a cut.
 *
 * Timing lives in theme.ts (`T` / `dur`) and is mirrored by scripts/build_audio.py,
 * so the voiceover and sound design stay frame-locked across all four canvases.
 */
export const Film: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.night }}>
      <FontLoader />

      <Sequence from={T.prelude} durationInFrames={dur.prelude}>
        <S1_Prelude />
      </Sequence>
      <Sequence from={T.sayIt} durationInFrames={dur.sayIt}>
        <S2_SayIt />
      </Sequence>
      <Sequence from={T.noNoNo} durationInFrames={dur.noNoNo}>
        <S3_NoNoNo />
      </Sequence>
      <Sequence from={T.sentence} durationInFrames={dur.sentence}>
        <S4_Sentence />
      </Sequence>
      <Sequence from={T.composer} durationInFrames={dur.composer}>
        <S5_Composer />
      </Sequence>
      <Sequence from={T.reads} durationInFrames={dur.reads}>
        <S6_Reads />
      </Sequence>
      <Sequence from={T.card} durationInFrames={dur.card}>
        <S7_Card />
      </Sequence>
      <Sequence from={T.counted} durationInFrames={dur.counted}>
        <S8_Counted />
      </Sequence>
      <Sequence from={T.question} durationInFrames={dur.question}>
        <S9_Question />
      </Sequence>
      <Sequence from={T.macroDay} durationInFrames={dur.macroDay}>
        <S10_MacroDay />
      </Sequence>
      <Sequence from={T.atlas} durationInFrames={dur.atlas}>
        <S11_Atlas />
      </Sequence>
      <Sequence from={T.tagline} durationInFrames={dur.tagline}>
        <S12_Tagline />
      </Sequence>
      <Sequence from={T.logo} durationInFrames={dur.logo}>
        <S13_Logo />
      </Sequence>

      {/* One pre-mixed master (VO + mapped SFX + a soft pad) so there is no
          multi-clip stutter. Set AUDIO_SRC = null to preview silently. */}
      {AUDIO_SRC ? <Audio src={staticFile(AUDIO_SRC)} /> : null}
    </AbsoluteFill>
  );
};
