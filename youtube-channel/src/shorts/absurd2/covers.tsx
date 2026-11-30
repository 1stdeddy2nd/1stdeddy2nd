/** Covers for the absurd Shorts pack 2 (1080x1920; text in the 2:3 channel-grid safe area). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { VText } from "../../Branding";
import { FlatBro, FlatDefs, FlatSavanna, GROUND, SCALE } from "../flatstyle";
import { BlueWhaleTrue, ChiPile, KangarooRat, Meerkat, Mosquito, SnakeFace, VampireBat } from "./chars";
import { Camel, Desert, Flea, GY, Pigeon } from "../../long/olympics-world";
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
  <Frame bg="#7a2e2e" l1="STRONGEST BITE ON EARTH" l1Size={56} l2="LOST TO TAPE?!" tag="16,460 NEWTONS">
    <defs>
      <radialGradient id="c4glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd36e" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd36e" stopOpacity="0" /></radialGradient>
    </defs>
    <path d="M 0 820 L 1080 760 L 1080 1920 L 0 1920 Z" fill="#2a9d8f" />
    <path d="M 0 1340 L 1080 1180 L 1080 1920 L 0 1920 Z" fill="#1f6f78" />
    <g transform="translate(240 1470) scale(2.5)"><Croc2 x={0} y={0} open={0.75} body={false} /></g>
    <circle cx={820} cy={1640} r={260} fill="url(#c4glow)" />
    <g transform="translate(820 1640) rotate(-12)">
      <circle r={150} fill="#b8bec6" stroke="#14101f" strokeWidth={12} />
      <circle r={62} fill="#e6eaef" stroke="#14101f" strokeWidth={8} />
      <path d="M 140 40 L 260 110 L 250 150 L 120 85 Z" fill="#c9ccd1" stroke="#14101f" strokeWidth={8} strokeLinejoin="round" />
      <path d="M -110 -150 L -130 -270 L -55 -205 L 0 -290 L 55 -205 L 130 -270 L 110 -150 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={10} strokeLinejoin="round" />
      {[-70, 0, 70].map((cx) => <circle key={cx} cx={cx} cy={-178} r={14} fill="#e63946" />)}
    </g>
    <g transform="translate(860 1150) rotate(-8)">
      <circle r={95} fill="#14101f" stroke="#fff" strokeWidth={10} />
      <text x={0} y={36} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={100} fill="#ffd36e">VS</text>
    </g>
  </Frame>
);

export const CoverH5: React.FC = () => (
  <Frame bg="#0b3c5d" l1="1 BLUE WHALE =" l1Size={84} l2="60,000 CHIHUAHUAS" tag="REAL MATH">
    <defs>
      <linearGradient id="c5sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d7fa6" /><stop offset="1" stopColor="#08263f" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={930} fill="url(#fsSky)" />
    <rect x={0} y={930} width={1080} height={990} fill="url(#c5sea)" />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${-100 + i * 200} 1000 q 100 -30 200 0`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.25} />)}
    {[200, 520, 840].map((x, i) => <path key={x} d={`M ${x} 930 L ${x - 120} 1920 L ${x + 60} 1920 Z`} fill="#bde0fe" opacity={0.08 + i * 0.02} />)}
    <g transform="translate(-260 1640) rotate(-10)"><BlueWhaleTrue x={0} y={0} s={0.23} /></g>
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={(i * 97) % 1080} cy={1080 + ((i * 131) % 700)} r={5 + (i % 3) * 3} fill="#bde0fe" opacity={0.35} />)}
    <g transform="translate(540 930)">
      <path d="M -330 0 L 330 0 L 300 40 L -300 40 Z" fill="#8a5a3c" />
      {[-260, -130, 0, 130, 260].map((x) => <rect key={x} x={x - 6} y={0} width={12} height={40} fill="#6b4530" />)}
      <ChiPile x={0} y={-2} n={78} w={620} s={1.25} />
    </g>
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
  <Frame bg="#2b2350" l1="IF YOU COULD JUMP" l1Size={80} l2="LIKE A FLEA" tag="OVER 60 FLOORS">
    <defs>
      <linearGradient id="c7sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b2350" /><stop offset="0.55" stopColor="#8a4a7a" /><stop offset="1" stopColor="#f49a6a" /></linearGradient>
      <linearGradient id="c7glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4f6d8f" /><stop offset="0.5" stopColor="#86a6c8" /><stop offset="1" stopColor="#4a6585" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#c7sky)" />
    {[[180, 1700, 230], [860, 1760, 260], [520, 1860, 200]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.26} fill="#fff4ea" opacity={0.95} /><ellipse cx={x - r * 0.3} cy={y - r * 0.15} rx={r * 0.5} ry={r * 0.3} fill="#fff4ea" opacity={0.95} /></g>)}
    <rect x={250} y={1420} width={580} height={500} fill="url(#c7glass)" />
    {Array.from({ length: 8 }).map((_, r) => <g key={r}>{Array.from({ length: 6 }).map((__, c) => <rect key={c} x={258 + c * 96} y={1428 + r * 62} width={84} height={46} fill="#ffe3a3" opacity={(r * 7 + c * 3) % 5 ? 0.5 : 0.15} />)}</g>)}
    <rect x={235} y={1395} width={610} height={30} fill="#3a4a62" />
    <rect x={760} y={1170} width={10} height={230} fill="#8d8f9c" />
    <circle cx={765} cy={1166} r={11} fill="#ff3b3b" />
    <g transform="translate(400 1395) scale(1.1)"><Pigeon x={0} y={0} shock /></g>
    <path d="M 130 1900 Q 320 720 980 1160" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="22 18" opacity={0.75} />
    {[-40, 0, 40].map((dx, q) => <rect key={q} x={560 + dx} y={1080 + q * 14} width={10} height={170 - q * 40} rx={5} fill="#fff" opacity={0.75} />)}
    <g transform={`translate(560 1070) scale(0.9) translate(-560 ${-GROUND})`}><FlatBro x={560} pose="cross" /></g>
    <g transform="translate(880 960)">
      <circle r={120} fill="#fff" stroke="#14101f" strokeWidth={10} />
      <g transform="translate(-10 40)"><Flea s={2.2} /></g>
      <rect x={-70} y={86} width={140} height={56} rx={16} fill="#e63946" stroke="#14101f" strokeWidth={6} />
      <text x={0} y={128} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">x100</text>
    </g>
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
