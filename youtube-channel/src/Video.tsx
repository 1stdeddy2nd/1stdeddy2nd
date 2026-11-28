import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Captions } from "./components/Captions";
import { SceneLength, SceneVisual } from "./components/Scenes";
import { timeline } from "./timing";
import type { Episode } from "./types";

const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const EpisodeVideo: React.FC<{ episode: Episode }> = ({ episode }) => {
  const { scenes } = timeline(episode);
  return (
    <AbsoluteFill style={{ background: "#0d1124" }}>
      {scenes.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.durationInFrames} name={`${i + 1}. ${s.visual.kind}`}>
          <SceneLength.Provider value={s.durationInFrames}>
            <FadeIn>
              <SceneVisual visual={s.visual} />
            </FadeIn>
          </SceneLength.Provider>
          <Captions words={s.words} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
