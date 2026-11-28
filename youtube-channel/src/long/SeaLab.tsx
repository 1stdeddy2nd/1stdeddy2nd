/** Test bench for the sea/island visuals (not used in videos). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { CameraView } from "../shorts/kit";
import { Actor } from "../shorts/kit";
import { TrapTopDown } from "./sea";
import { FishTrap, Island, Shelter, Campfire } from "./island";
export const SeaLab: React.FC<{ tide: number; enter: number; mode?: string }> = ({ tide, enter, mode = "top" }) => (
  <AbsoluteFill style={{ background: "#0077b6" }}>
    <CameraView from={mode === "top" ? { x: 1200, y: 560, z: 1 } : { x: 1250, y: 540, z: 0.8 }} duration={1}>
      {mode === "poses" ? (
        <>
          <Island tide={0.15} sunset />
          <Shelter x={1300} y={980} s={2.1} />
          <Actor who="leo" look="headphones" x={1380} y={975} scale={1.0} expr="happy" pose="sit" facing="left" />
        </>
      ) : mode === "top" ? (
        <TrapTopDown tide={tide} enter={enter} />
      ) : (
        <>
          <Island tide={tide} night={mode === "night"} stormy={mode === "storm"} />
          <FishTrap x={600} tide={tide} fish={4} />
          <Shelter x={1650} y={980} />
          {mode === "night" && <Campfire x={1900} y={980} />}
          <Actor who="leo" look="headphones" x={1250} expr="happy" pose="wave" />
        </>
      )}
    </CameraView>
  </AbsoluteFill>
);
