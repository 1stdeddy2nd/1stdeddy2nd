import React from "react";
import { AbsoluteFill } from "remotion";
import { FlatBro, FlatDefs, GROUND } from "../flatstyle";
import { Balance, BlueWhale, BroEyes, ChiPile, GoldfishBowl, KangarooRat, LionSil, Meerkat, Mosquito, SnakeFace, VampireBat, WolfSil } from "./chars";
export const Pack2Test: React.FC = () => (
  <AbsoluteFill style={{ background: "#f3e6d3" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <FlatDefs />
      <SnakeFace x={250} y={300} s={0.5} />
      <g transform={`translate(560 ${420}) scale(0.6) translate(-560 ${-GROUND})`}><FlatBro x={560} /><BroEyes x={560} blink={0.3} red={0.8} tears={1} /></g>
      <GoldfishBowl x={850} y={250} s={0.6} />
      <KangarooRat x={1150} y={400} s={1.2} chew /><KangarooRat x={1150} y={1000} s={1.4} air={0.5} /><KangarooRat x={700} y={1000} s={1.4} />
      <Meerkat x={1400} y={430} s={1} />
      <Meerkat x={1600} y={430} s={1} menace={1} />
      <Meerkat x={1800} y={430} s={1} shades />
      <Mosquito x={300} y={700} s={0.6} fill={0.8} flying />
      <VampireBat x={650} y={900} s={0.8} full={0.8} />
      <BlueWhale x={1150} y={700} s={1.2} />
      <LionSil x={1500} y={1000} s={0.5} />
      <WolfSil x={1750} y={1000} s={0.5} />
      <ChiPile x={1000} y={1060} n={32} w={300} s={0.8} />
    </svg>
  </AbsoluteFill>
);
