import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { FlatDefs } from "../flatstyle";
import { Horse, Runner } from "../../long/olympics-chars";
export const HorseTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#cfe8ef" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <FlatDefs />
      <line x1={0} x2={1920} y1={900} y2={900} stroke="#333" />
      <line x1={0} x2={1920} y1={900 - 1.6 * 255} y2={900 - 1.6 * 255} stroke="#c00" strokeDasharray="8 8" />
      <Horse x={500} y={900} mode="stand" />
      <Horse x={1150} y={900} />
      <Runner x={1650} y={900} jog rate={1.5} stage={1} />
    </svg>
  </AbsoluteFill>
);
