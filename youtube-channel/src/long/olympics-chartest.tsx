import React from "react";
import { AbsoluteFill } from "remotion";
import { FlatDefs, SCALE } from "../shorts/flatstyle";
import { Canoe2, Cheetah2, Chihuahua2, Croc2, Grandma2, Hippo2, Kangaroo2, Kudu, River2, Runner, TRex2 } from "./olympics-chars";
/** Inspection sheet for the side-view characters. */
export const CharTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#f3e6d3" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <FlatDefs />
      <line x1={0} y1={500} x2={1920} y2={500} stroke="#999" />
      <line x1={0} y1={1040} x2={1920} y2={1040} stroke="#999" />
      <Runner x={200} y={500} stage={1} />
      <Runner x={420} y={500} jog phase={0.3} />
      <Cheetah2 x={760} y={500} s={1.2} />
      <Chihuahua2 x={1000} y={500} s={2} />
      <Kudu x={1250} y={500} s={0.9} mode="run" />
      <Grandma2 x={1650} y={500} s={0.9} />
      <TRex2 x={330} y={1040} s={0.15} />
      <Kangaroo2 x={760} y={1040} s={0.9} />
      <Kangaroo2 x={1000} y={1040} s={0.9} air={0.5} h={0.3} />
      <Cheetah2 x={1270} y={1040} rest />
      <Kudu x={1650} y={1040} s={0.7} mode="rest" />
      <g transform="translate(0 0)"><Croc2 x={1700} y={840} s={0.6} open={0.6} /></g>
    </svg>
  </AbsoluteFill>
);
export const WaterTest: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <FlatDefs />
      <River2 waterY={640}>
        <Hippo2 x={800} y={600} open={0.8} s={1.2} layer="back" />
        <Canoe2 x={1300} y={660} snap={0} />
        <Hippo2 x={800} y={600} open={0.8} s={1.2} layer="front" />
        <Croc2 x={1500} y={900} s={0.8} floating tape={2} />
      </River2>
    </svg>
  </AbsoluteFill>
);
export { SCALE };
