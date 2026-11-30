/** Covers for the absurd Shorts pack 2 (1080x1920; text in the 2:3 channel-grid safe area). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { VText } from "../../Branding";
import { FlatBro, FlatDefs, FlatSavanna, GROUND, SCALE } from "../flatstyle";
import { BlueWhaleTrue, ChiPile, KangarooRat, Meerkat, Mosquito, SnakeFace, VampireBat } from "./chars";
import { Camel, Desert, Flea, GY } from "../../long/olympics-world";
import { Croc2, River2 } from "../../long/olympics-chars";
import { Race } from "../../long/olympics-scenes";

const M = SCALE;
/** World group framed so world point (cx, gy) lands on screen (540, sy) at zoom k. */
const W: React.FC<{ cx: number; gy?: number; sy?: number; k: number; children: React.ReactNode }> = ({ cx, gy = GY, sy = 1650, k, children }) => (
  <g transform={`translate(${540 - cx * k} ${sy - gy * k}) scale(${k})`}>{children}</g>
);
const Defs: React.FC = () => (
  <>
    <FlatDefs />
    <defs>
      <clipPath id="fsBallShade"><rect x={-200} y={0} width={400} height={200} /></clipPath>
      <filter id="fsSilAll" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.02  0 0 0 0 0.03  0 0 0 1 0" /></filter>
    </defs>
  </>
);
const Frame: React.FC<{ bg: string; children: React.ReactNode; l1: string; l2: string; tag: string; tagColor?: string; l1Size?: number }> = ({ bg, children, ...t }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <Defs />
      {children}
      <defs><linearGradient id="cvTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14101f" stopOpacity="0.45" /><stop offset="1" stopColor="#14101f" stopOpacity="0" /></linearGradient></defs>
      <rect x={0} y={0} width={1080} height={900} fill="url(#cvTop)" />
    </svg>
    <VText {...t} />
  </AbsoluteFill>
);

export const CoverH1: React.FC = () => (
  <Frame bg="#c8553d" l1="GYM BRO vs T-REX vs CHEETAH" l1Size={52} l2="WHO WINS?" tag="100 M RACE">
    <W cx={1050} gy={887} sy={1700} k={0.75}>
      <Race scroll={0} xs={{ cat: () => 1330, gran: () => 1150, rex: () => 500, dog: () => 960, bro: () => 1180 }} />
    </W>
  </Frame>
);

export const CoverH2: React.FC = () => (
  <Frame bg="#f4b860" l1="3 DAYS vs 2 WEEKS vs" l1Size={70} l2="NEVER?!" tag="NO WATER" tagColor="#2a9d8f">
    <W cx={950} sy={1640} k={0.62}>
      <Desert />
      <Camel x={850} />
      <g transform={`translate(330 ${GY}) scale(1) translate(-330 ${-GROUND})`}><FlatBro x={330} /></g>
    </W>
    <KangarooRat x={700} y={1720} s={2.6} />
  </Frame>
);

export const CoverH3: React.FC = () => (
  <Frame bg="#1f4d2b" l1="STARING CONTEST" l1Size={80} l2="VS A SNAKE" tag="BAD IDEA">
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${(i * 137) % 1080} 1920 Q ${(i * 137) % 1080 + 60} ${1450 - (i % 3) * 120} ${(i * 137) % 1080 + 140} 1920 Z`} fill="#2a6b3a" opacity={0.7} />)}
    <SnakeFace x={540} y={1320} s={2.2} />
  </Frame>
);

export const CoverH4: React.FC = () => (
  <Frame bg="#9ad1d4" l1="STRONGEST BITE ON EARTH" l1Size={56} l2="VS TAPE" tag="16,460 N">
    <W cx={1000} gy={652} sy={1380} k={2.6}>
      <River2 waterY={652}><Croc2 x={860} y={622} tape={3} floating /></River2>
    </W>
    <g transform="translate(850 1660) rotate(10)">
      <circle r={70} fill="#b8bec6" stroke="#6c757d" strokeWidth={8} />
      <circle r={28} fill="#e6eaef" />
      <path d="M -62 -78 L -74 -150 L -30 -112 L 0 -162 L 30 -112 L 74 -150 L 62 -78 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={7} strokeLinejoin="round" />
    </g>
  </Frame>
);

export const CoverH5: React.FC = () => (
  <Frame bg="#5fa04e" l1="1 BLUE WHALE =" l1Size={84} l2="60,000 CHIHUAHUAS" tag="REAL MATH">
    <rect x={0} y={0} width={1080} height={1200} fill="url(#fsSky)" />
    <rect x={0} y={1200} width={1080} height={720} fill="#5fa04e" />
    <W cx={5390} sy={1420} k={0.165}>
      <BlueWhaleTrue x={2200} y={GY} />
    </W>
    <ChiPile x={540} y={1760} n={90} w={900} s={1.4} />
  </Frame>
);

export const CoverH6: React.FC = () => (
  <Frame bg="#0b0e2a" l1="MOSQUITO vs" l1Size={96} l2="VAMPIRE BAT" tag="WHO DRINKS MORE?">
    <circle cx={170} cy={860} r={60} fill="#fff6d6" opacity={0.9} />
    <circle cx={540} cy={1250} r={430} fill="#e63946" opacity={0.18} />
    <Mosquito x={640} y={1050} s={1.7} fill={0.9} />
    <VampireBat x={540} y={1740} s={1.2} full={0.6} />
  </Frame>
);

export const CoverH7: React.FC = () => (
  <Frame bg="#2b2350" l1="IF YOU JUMPED" l1Size={92} l2="LIKE A FLEA" tag="60 FLOORS">
    <rect x={560} y={1000} width={330} height={920} fill="#86a6c8" />
    {Array.from({ length: 34 }).map((_, r) => <rect key={r} x={572} y={1012 + r * 26} width={306} height={12} fill="#ffe3a3" opacity={0.45} />)}
    <rect x={548} y={985} width={354} height={18} fill="#3a4a62" />
    <path d="M 120 1900 Q 380 600 760 940" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 18" opacity={0.8} />
    <g transform="translate(560 860) rotate(-25)"><Flea s={3.6} /></g>
    <g transform={`translate(230 1900) scale(0.55) translate(-230 ${-GROUND})`}><FlatBro x={230} /></g>
  </Frame>
);

export const CoverH8: React.FC = () => (
  <Frame bg="#3d2c5c" l1="KILLED BY ITS" l1Size={96} l2="OWN KIND" tag="1 IN 5 MEERKATS">
    <W cx={540} gy={GROUND} sy={1880} k={1}>
      <FlatSavanna />
    </W>
    <Meerkat x={540} y={1880} s={3.4} menace={1} />
  </Frame>
);

export { M };
