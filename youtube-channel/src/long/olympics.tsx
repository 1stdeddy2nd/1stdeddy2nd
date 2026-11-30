/**
 * Long video: "I Tested Humans Against Animals. Humans Lost Every Round." (The Animal Olympics)
 * Landscape 1920x1080, premium flat style. Scenes are drawn in screen space (cam 960,540,z1 = 1:1).
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import voice from "../../public/audio/ep05-olympics/voice.json";
import { ShortVideo, type Line, type ShortDef, type VoiceData } from "../shorts/engine";
import { OLYMPICS_TEXT } from "./olympics-script";
import { SCENES } from "./olympics-scenes";

const CAM = { x: 960, y: 540, z: 1 };
const LINES: Line[] = OLYMPICS_TEXT.map((text, i) => ({ text, shots: SCENES[i] ?? [{ cam: CAM, draw: () => null }] }));

export const EP05: ShortDef = { id: "ep05-olympics", lines: LINES, voice: voice as VoiceData, bg: "#3d2c5c", landscape: true };
export const Ep05Video: React.FC = () => (
  <AbsoluteFill>
    <ShortVideo def={EP05} />
  </AbsoluteFill>
);
