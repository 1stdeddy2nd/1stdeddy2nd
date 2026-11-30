/** Thumbnail for Ep05 "I Tested Humans Against Animals. Humans Lost Every Round." (1280x720). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { FlatBeetle } from "../shorts/strength2";
import { FlatBro, FlatDefs, GROUND, SCALE } from "../shorts/flatstyle";
import { Cheetah, Scoreboard, Stadium } from "./olympics-world";

const M = SCALE;
/** Battered gym bro, slumped, with every running gag of the episode. */
const Beaten: React.FC<{ x: number }> = ({ x }) => {
  const drop = 1.42 - Math.min(1.42, 0.5 + 0.58);
  const X = (d: number) => x + d * M;
  const Y = (h: number) => GROUND - (h - drop) * M;
  const band = (dx: number, h: number, r: number) => (
    <g transform={`translate(${X(dx)} ${Y(h)}) rotate(${r})`}>
      <rect x={-16} y={-6} width={32} height={12} rx={5} fill="#f1c8a0" />
      <rect x={-5} y={-5} width={10} height={10} rx={2} fill="#e0b088" />
    </g>
  );
  return (
    <g>
      <FlatBro x={x} pose="lift" lift={0} barH={0.5} strain={1} />
      <ellipse cx={X(0)} cy={Y(1.78)} rx={0.085 * M} ry={0.1 * M} fill="#ff4d4d" opacity={0.3} />
      <path d={`M ${X(-0.1)} ${Y(1.9)} Q ${X(0)} ${Y(1.925)} ${X(0.1)} ${Y(1.9)} L ${X(0.1)} ${Y(1.865)} Q ${X(0)} ${Y(1.89)} ${X(-0.1)} ${Y(1.865)} Z`} fill="#e63946" />
      {band(0.075, 1.775, -60)}
      {band(-0.08, 1.77, 55)}
      <path d={`M ${X(-0.07)} ${Y(1.835)} l 7 9 l -5 5 l 8 6 M ${X(-0.05)} ${Y(1.84)} l -4 8`} fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
      <path d={`M ${X(0.07)} ${Y(1.86)} q -6 12 0 18 q 6 -6 0 -18 Z`} fill="#bde8f5" />
    </g>
  );
};

export const ThumbEp05: React.FC = () => (
  <AbsoluteFill style={{ background: "#3d2c5c" }}>
    <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{ position: "absolute" }}>
      <FlatDefs />
      <defs>
        <clipPath id="fsBallShade"><rect x={-200} y={0} width={400} height={200} /></clipPath>
        <radialGradient id="t5Vig" cx="0.35" cy="0.55" r="0.85">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.45} />
        </radialGradient>
      </defs>
      <g transform="translate(-200 -60) scale(1.1)"><Stadium mood={0} /></g>
      <Scoreboard a={5} h={0} at={-100} x={1300} y={520} s={0.98} />
      {/* winners showing off on top of the board */}
      <g transform="translate(1810 268) scale(0.5)"><FlatBeetle roll={0} /></g>
      <g transform="translate(1450 268) scale(0.85)"><Cheetah x={0} y={0} rest /></g>
      <rect width={1920} height={1080} fill="url(#t5Vig)" />
      {/* the gym bro, big and beaten, cut at the knees */}
      <g transform={`translate(400 1600) scale(3) translate(-420 ${-GROUND})`}>
        <FlatBro x={420} pose="cross" />
      </g>
    </svg>
  </AbsoluteFill>
);
