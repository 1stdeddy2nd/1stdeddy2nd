import React from "react";
import { AbsoluteFill } from "remotion";
import { FlatDefs } from "../shorts/flatstyle";
import { Camel, GY, Penguin } from "./olympics-world";
import { Cheetah2, Chihuahua2, Croc2, Gorilla, Hippo2, Kangaroo2, KangarooFlex, Kudu, River2, Runner, TRex2 } from "./olympics-chars";
/** Inspection sheet for the characters. */
export const CharTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#f3e6d3" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <FlatDefs />
      <g transform="translate(0 -380)">
        <Gorilla x={220} y={GY} pose="flex" shades chain />
        <Gorilla x={620} y={GY} pose="stand" />
        <KangarooFlex x={960} y={GY} shades />
        <Penguin x={1250} tpose />
        <Penguin x={1600} whistle card="SCIENCE" />
      </g>
      <g transform="translate(0 140)">
        <Cheetah2 x={250} y={GY} s={1.3} />
        <Chihuahua2 x={560} y={GY} s={3} />
        <Kudu x={850} y={GY} s={0.7} mode="stand" />
        <Kangaroo2 x={1150} y={GY} s={0.8} />
        <Camel x={1420} />
      </g>
    </svg>
  </AbsoluteFill>
);
export const WaterTest: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <FlatDefs />
      <River2 waterY={640}>
        <Hippo2 x={600} y={640} open={0.7} s={1.3} />
        <Croc2 x={1500} y={610} s={1.2} open={0.3} floating />
      </River2>
      <Runner x={1800} y={1000} />
    </svg>
  </AbsoluteFill>
);

export const RexTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#f3e6d3" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <FlatDefs />
      <line x1={0} y1={1000} x2={1920} y2={1000} stroke="#999" />
      <TRex2 x={1150} y={600} s={0.35} />
      <Croc2 x={1500} y={900} s={0.9} open={0.7} />
      <Croc2 x={900} y={1000} s={1.6} body={false} tape={2} />
      <Runner x={150} y={1000} pose="bent" sweat />
      <Runner x={420} y={1000} pose="sit" />
    </svg>
  </AbsoluteFill>
);
