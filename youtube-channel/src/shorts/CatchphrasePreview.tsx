/** 5-second look at Leo's "?" beanie patch and his catchphrase moment ("Nobody told me!"). */
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { INK } from "../components/Person";
import { Actor, Bulb, CameraView, Office, Sweat } from "./kit";

const X = 1010;

/** The catchphrase banner: reusable in any video at the "wait, really?" moment. */
export const NobodyToldMe: React.FC<{ at?: number }> = ({ at = 0 }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  if (f < at) return null;
  const p = spring({ frame: f - at, fps, config: { damping: 9, stiffness: 160 } });
  const wobble = Math.sin((f - at) / 6) * 2;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: height > width ? 1250 : 620, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${p}) rotate(${-4 + wobble}deg)`,
          background: "#ffcf5a",
          border: `10px solid ${INK}`,
          borderRadius: 28,
          boxShadow: `14px 14px 0 ${INK}`,
          padding: "18px 44px",
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: height > width ? 104 : 88,
          color: INK,
          whiteSpace: "nowrap",
        }}
      >
        NOBODY TOLD ME!
      </div>
    </div>
  );
};

export const CatchphrasePreview: React.FC = () => {
  const f = useCurrentFrame();
  const expr = f < 95 ? "neutral" : f < 150 ? "shocked" : "shocked";
  const pose = f < 95 ? "think" : f < 150 ? "idle" : "cheer";
  const zoom = interpolate(f, [0, 90, 100, 150, 160, 300], [1.5, 2.1, 2.6, 2.6, 1.25, 1.35], { extrapolateRight: "clamp" });
  const y = interpolate(f, [0, 90, 100, 150, 160, 300], [520, 520, 500, 500, 560, 560], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#f3e6d3" }}>
      <CameraView from={{ x: X, y, z: zoom }} duration={1} shake={f > 150 && f < 175 ? 12 : 0}>
        <Office crowd={f > 150 ? "shocked" : "neutral"} />
        <Actor who="leo" x={X} expr={expr as any} pose={pose as any} />
        {f > 95 && <Sweat x={X + 80} y={440} />}
        {f >= 100 && f < 150 && <Bulb x={X} y={300} at={0} />}
      </CameraView>
      <NobodyToldMe at={150} />
      <Sequence from={100} durationInFrames={12}>
        <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={142} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={150} durationInFrames={12}>
        <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.4} />
      </Sequence>
    </AbsoluteFill>
  );
};
