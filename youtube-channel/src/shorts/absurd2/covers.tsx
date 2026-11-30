/** Covers for the absurd Shorts pack 2 (1080x1920; text in the 2:3 channel-grid safe area). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { VText } from "../../Branding";
import { FlatBro, FlatDefs, FlatSavanna, GROUND, SCALE } from "../flatstyle";
import { BlueWhaleTrue, ChiPile, KangarooRat, Meerkat, MiniChi, Mosquito, SnakeFace, VampireBat } from "./chars";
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
  <Frame bg="#6a8f6a" l1="STRONGEST BITE ON EARTH" l1Size={56} l2="LOST TO TAPE?!" tag="16,460 NEWTONS">
    <defs>
      <radialGradient id="c4glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd36e" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd36e" stopOpacity="0" /></radialGradient>
      <linearGradient id="c4sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3e5c4a" /><stop offset="1" stopColor="#a7c4a0" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1300} fill="url(#c4sky)" />
    {/* far river bank with reeds */}
    <path d="M 0 1190 Q 300 1150 600 1180 Q 850 1200 1080 1170 L 1080 1300 L 0 1300 Z" fill="#4c7a3d" />
    {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${i * 52} 1240 q 6 -70 14 -110 q 4 50 6 110 Z`} fill="#386641" />)}
    <rect x={0} y={1290} width={1080} height={630} fill="#2a8c8f" />
    {/* the crocodile, lying in the water, jaws wide open toward the tape */}
    <g transform="translate(560 1330) scale(2.4)"><Croc2 x={0} y={0} open={0.85} floating /></g>
    {/* water in front of its body */}
    <rect x={0} y={1350} width={1080} height={570} fill="#1f6f78" opacity={0.75} />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={60 + k * 210} y={1420 + (k % 2) * 60} width={120} height={8} rx={4} fill="#cdeff0" opacity={0.5} />)}
    {/* the champion: a crowned roll of tape */}
    <circle cx={880} cy={1010} r={240} fill="url(#c4glow)" />
    <g transform="translate(880 1010) rotate(-12)">
      <circle r={120} fill="#b8bec6" stroke="#14101f" strokeWidth={11} />
      <circle r={50} fill="#e6eaef" stroke="#14101f" strokeWidth={7} />
      <path d="M 110 30 L 210 90 L 200 124 L 92 66 Z" fill="#c9ccd1" stroke="#14101f" strokeWidth={7} strokeLinejoin="round" />
      <path d="M -88 -120 L -104 -216 L -44 -164 L 0 -232 L 44 -164 L 104 -216 L 88 -120 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={9} strokeLinejoin="round" />
      {[-56, 0, 56].map((cx) => <circle key={cx} cx={cx} cy={-142} r={12} fill="#e63946" />)}
    </g>
    <g transform="translate(560 900) rotate(-8)">
      <circle r={80} fill="#14101f" stroke="#fff" strokeWidth={9} />
      <text x={0} y={31} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={86} fill="#ffd36e">VS</text>
    </g>
  </Frame>
);

export const CoverH5: React.FC = () => (
  <Frame bg="#0b3c5d" l1="1 BLUE WHALE vs" l1Size={84} l2="60,000 CHIHUAHUAS" tag="WHO'S HEAVIER?">
    <defs>
      <linearGradient id="c5sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d7fa6" /><stop offset="1" stopColor="#0b3c5d" /></linearGradient>
    </defs>
    {/* top half: the whale in the ocean */}
    <rect x={0} y={0} width={1080} height={1330} fill="url(#c5sea)" />
    {[160, 480, 820].map((x, i) => <path key={x} d={`M ${x} 0 L ${x - 140} 1330 L ${x + 70} 1330 Z`} fill="#bde0fe" opacity={0.06 + i * 0.02} />)}
    <g transform="translate(-180 1180) rotate(-4)"><BlueWhaleTrue x={0} y={0} s={0.2} /></g>
    {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={(i * 97) % 1080} cy={820 + ((i * 131) % 400)} r={5 + (i % 3) * 3} fill="#bde0fe" opacity={0.35} />)}
    {/* bottom half: the chihuahua army on the beach */}
    <path d="M 0 1330 Q 540 1290 1080 1330 L 1080 1920 L 0 1920 Z" fill="#f2d49b" />
    <path d="M 0 1330 Q 540 1290 1080 1330" fill="none" stroke="#fff" strokeWidth={10} opacity={0.7} />
    {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 15 }).map((__, c) => <MiniChi key={`${r}-${c}`} x={40 + c * 72 + (r % 2) * 36} y={1460 + r * 62} s={1.3 + r * 0.12} k={r * 15 + c} />))}
    <g transform="translate(540 1330) rotate(-6)">
      <circle r={100} fill="#14101f" stroke="#fff" strokeWidth={10} />
      <text x={0} y={38} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={106} fill="#ffd36e">VS</text>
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
