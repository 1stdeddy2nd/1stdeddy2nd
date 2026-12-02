/** Covers for the absurd Shorts pack 2 (1080x1920; text in the 2:3 channel-grid safe area). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { VText } from "../../Branding";
import { FlatBro, FlatDefs, FlatSavanna, GROUND, SCALE } from "../flatstyle";
import { BlueWhaleTrue, ChiFront, ChiPile, CrocHeadBig, KangarooRat, Meerkat, MiniChi, Mosquito, SnakeFace, VampireBat } from "./chars";
import { Camel, Desert, Flea, GY, Pigeon, Road } from "../../long/olympics-world";
import { Cheetah2, Chihuahua2, Croc2, River2, Runner } from "../../long/olympics-chars";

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
  <Frame bg="#f4a261" l1="CHEETAH vs GYM BRO" l1Size={80} l2="WHO WINS?" tag="MARATHON" tagColor="#2a9d8f">
    <W cx={1000} gy={GY} sy={1700} k={1.6}>
      <Road sunset />
      <Cheetah2 x={830} y={GY + 40} s={1.05} rest />
      <Runner x={1150} y={GY} jog rate={1.5} stage={1} freeze={0.3} />
    </W>
  </Frame>
);

export const CoverH2: React.FC = () => (
  <Frame bg="#f4b860" l1="THIS ANIMAL" l1Size={96} l2="NEVER DRINKS" tag="NOT EVEN ONCE" tagColor="#2a9d8f">
    <defs>
      <radialGradient id="c2sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff3b0" /><stop offset="1" stopColor="#fff3b0" stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx={800} cy={980} r={330} fill="url(#c2sun)" />
    <circle cx={800} cy={980} r={130} fill="#fff3b0" />
    <path d="M 0 1180 Q 300 1080 620 1170 Q 860 1230 1080 1130 L 1080 1920 L 0 1920 Z" fill="#e9a958" />
    <path d="M 0 1400 Q 400 1320 760 1400 Q 940 1440 1080 1400 L 1080 1920 L 0 1920 Z" fill="#dc9a4c" />
    {/* a full glass of water it will never touch */}
    <g transform="translate(950 1660) scale(0.75)">
      <ellipse cx={0} cy={8} rx={110} ry={20} fill="#8a5a2c" opacity={0.35} />
      <path d="M -95 -300 L 95 -300 L 75 0 L -75 0 Z" fill="#dff4fb" stroke="#14101f" strokeWidth={9} strokeLinejoin="round" opacity={0.95} />
      <path d="M -88 -220 L 88 -220 L 75 0 L -75 0 Z" fill="#48b5e0" />
      <path d="M -60 -200 L -48 -30" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      <path d="M -95 -300 L 95 -300 L 75 0 L -75 0 Z" fill="none" stroke="#14101f" strokeWidth={9} strokeLinejoin="round" />
    </g>
    <KangarooRat x={300} y={1700} s={2.8} />
  </Frame>
);

export const CoverH3: React.FC = () => (
  <Frame bg="#1f4d2b" l1="STARING CONTEST" l1Size={80} l2="VS A SNAKE" tag="BAD IDEA">
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${(i * 137) % 1080} 1920 Q ${(i * 137) % 1080 + 60} ${1450 - (i % 3) * 120} ${(i * 137) % 1080 + 140} 1920 Z`} fill="#2a6b3a" opacity={0.7} />)}
    <SnakeFace x={540} y={1320} s={2.2} />
  </Frame>
);

export const CoverH4: React.FC = () => (
  <Frame bg="#4a6a52" l1="STRONGEST BITE ON EARTH" l1Size={56} l2="LOST TO TAPE?!" tag="16,460 NEWTONS">
    <defs>
      <linearGradient id="c4sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f4a3a" /><stop offset="1" stopColor="#8fb08a" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1500} fill="url(#c4sky)" />
    <path d="M 0 1400 Q 300 1360 600 1390 Q 850 1410 1080 1380 L 1080 1520 L 0 1520 Z" fill="#3f6b33" />
    {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${i * 52} 1450 q 6 -70 14 -110 q 4 50 6 110 Z`} fill="#2f5a2a" />)}
    {/* the head bursts up out of the water, jaws open */}
    <g transform="translate(250 1480) rotate(-12)"><CrocHeadBig x={0} y={0} s={0.82} open={0.62} /></g>
    <rect x={0} y={1500} width={1080} height={420} fill="#1f6f78" />
    {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={420} cy={1510} rx={180 + k * 90} ry={18 + k * 8} fill="none" stroke="#cdeff0" strokeWidth={5} opacity={0.6 - k * 0.12} />)}
    {[[300, 1470], [520, 1460], [700, 1480]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={12 + i * 4} fill="#cdeff0" opacity={0.7} />)}
    {/* the champion: a crowned roll of tape, just out of reach */}
    <g transform="translate(870 880) rotate(-12)">
      <circle r={115} fill="#b8bec6" stroke="#14101f" strokeWidth={11} />
      <circle r={48} fill="#e6eaef" stroke="#14101f" strokeWidth={7} />
      <path d="M 105 30 L 200 88 L 190 120 L 88 64 Z" fill="#c9ccd1" stroke="#14101f" strokeWidth={7} strokeLinejoin="round" />
      <path d="M -84 -115 L -100 -206 L -42 -156 L 0 -222 L 42 -156 L 100 -206 L 84 -115 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={9} strokeLinejoin="round" />
      {[-54, 0, 54].map((cx) => <circle key={cx} cx={cx} cy={-136} r={12} fill="#e63946" />)}
    </g>
  </Frame>
);

export const CoverH5: React.FC = () => (
  <Frame bg="#0b3c5d" l1="HOW MANY CHIHUAHUAS" l1Size={64} l2="= 1 BLUE WHALE?" tag="GUESS" tagColor="#2a9d8f">
    <defs>
      <linearGradient id="c5sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d7fa6" /><stop offset="1" stopColor="#0b3c5d" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#c5sea)" />
    {[160, 480, 820].map((x, i) => <path key={x} d={`M ${x} 0 L ${x - 140} 1920 L ${x + 70} 1920 Z`} fill="#bde0fe" opacity={0.06 + i * 0.02} />)}
    {/* the whale fills the water behind */}
    <g transform="translate(-260 1130) rotate(-5)"><BlueWhaleTrue x={0} y={0} s={0.26} /></g>
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={(i * 113) % 1080} cy={760 + ((i * 131) % 500)} r={5 + (i % 3) * 3} fill="#bde0fe" opacity={0.35} />)}
    {/* one chihuahua on the shore, very small, very confused */}
    <path d="M 0 1420 Q 540 1370 1080 1420 L 1080 1920 L 0 1920 Z" fill="#e9c98f" />
    <path d="M 0 1420 Q 540 1370 1080 1420" fill="none" stroke="#fff" strokeWidth={12} opacity={0.8} />
    <ChiFront x={540} y={1760} s={1.9} k={0} />
    <text x={700} y={1430} fontFamily="Inter" fontWeight={900} fontSize={110} fill="#ffd36e" stroke="#14101f" strokeWidth={8} paintOrder="stroke">?</text>
  </Frame>
);

/** Vampire bat swooping with its wings spread wide (px, ~900 px wingspan at s = 1), glowing eyes, fangs bared. */
const BatSpread: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const mem = "#3a2430";
  const bone = "#5a3a44";
  const fur = "#5c3d34";
  const furL = "#7a5446";
  const wing = (sd: number) => {
    // shoulder, wrist, then three finger tips; membrane scallops between them
    const sh = [sd * 40, -10];
    const wr = [sd * 220, -150];
    const tips = [[sd * 450, -120], [sd * 430, 40], [sd * 300, 140]];
    const foot = [sd * 50, 90];
    const pts = [sh, wr, tips[0], tips[1], tips[2], foot];
    const d = `M ${sh[0]} ${sh[1]} L ${wr[0]} ${wr[1]} L ${tips[0][0]} ${tips[0][1]} Q ${sd * 400} ${-20} ${tips[1][0]} ${tips[1][1]} Q ${sd * 340} ${70} ${tips[2][0]} ${tips[2][1]} Q ${sd * 170} ${80} ${foot[0]} ${foot[1]} Z`;
    return (
      <g key={sd}>
        <path d={d} fill={mem} stroke="#14101f" strokeWidth={6} strokeLinejoin="round" />
        <path d={`M ${sh[0]} ${sh[1]} L ${wr[0]} ${wr[1]}`} stroke={bone} strokeWidth={16} strokeLinecap="round" />
        {tips.map((t, i) => <path key={i} d={`M ${wr[0]} ${wr[1]} L ${t[0]} ${t[1]}`} stroke={bone} strokeWidth={8} strokeLinecap="round" />)}
        <path d={`M ${wr[0]} ${wr[1]} l ${sd * -6} -26`} stroke="#d8c3b0" strokeWidth={8} strokeLinecap="round" />
        {pts.length > 0 && null}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {wing(-1)}
      {wing(1)}
      {/* body */}
      <ellipse cx={0} cy={20} rx={62} ry={90} fill={fur} stroke="#14101f" strokeWidth={6} />
      <ellipse cx={0} cy={36} rx={38} ry={56} fill={furL} />
      {/* head: big ears, pig-like nose leaf, glowing eyes, open mouth with fangs */}
      {[-1, 1].map((sd) => <path key={`e${sd}`} d={`M ${sd * 22} -100 L ${sd * 66} -190 L ${sd * 64} -90 Z`} fill={fur} stroke="#14101f" strokeWidth={5} strokeLinejoin="round" />)}
      {[-1, 1].map((sd) => <path key={`ei${sd}`} d={`M ${sd * 32} -104 L ${sd * 60} -168 L ${sd * 56} -100 Z`} fill="#b07a70" />)}
      <ellipse cx={0} cy={-80} rx={62} ry={52} fill={fur} stroke="#14101f" strokeWidth={6} />
      {[-1, 1].map((sd) => (
        <g key={`g${sd}`}>
          <circle cx={sd * 26} cy={-92} r={22} fill="#ff2b2b" opacity={0.35} />
          <ellipse cx={sd * 26} cy={-92} rx={13} ry={10} fill="#ff3b3b" />
          <ellipse cx={sd * 26} cy={-92} rx={4} ry={8} fill="#2a0000" />
        </g>
      ))}
      <path d="M -14 -78 Q 0 -90 14 -78 Q 12 -62 0 -60 Q -12 -62 -14 -78 Z" fill="#b07a70" stroke="#14101f" strokeWidth={4} />
      {[-1, 1].map((sd) => <ellipse key={`n${sd}`} cx={sd * 5} cy={-72} rx={3} ry={4} fill="#3a1414" />)}
      <path d="M -26 -50 Q 0 -20 26 -50 Q 0 -40 -26 -50 Z" fill="#5a1010" stroke="#14101f" strokeWidth={4} />
      {[-1, 1].map((sd) => <path key={`f${sd}`} d={`M ${sd * 10} -48 L ${sd * 14} -26 L ${sd * 19} -47 Z`} fill="#fff" />)}
      {/* feet with claws */}
      {[-1, 1].map((sd) => <path key={`c${sd}`} d={`M ${sd * 26} 100 l ${sd * 6} 28 m ${-sd * 12} -26 l ${sd * 2} 30`} stroke="#14101f" strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

export const CoverH6: React.FC = () => (
  <Frame bg="#12051a" l1="MOSQUITO vs" l1Size={96} l2="VAMPIRE BAT" tag="BLOOD BATTLE">
    <defs>
      <radialGradient id="c6moon" cx="0.45" cy="0.4" r="0.6"><stop offset="0" stopColor="#ff6b5a" /><stop offset="0.6" stopColor="#c1121f" /><stop offset="1" stopColor="#6a040f" /></radialGradient>
      <radialGradient id="c6halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0.5" stopColor="#e63946" stopOpacity="0.45" /><stop offset="1" stopColor="#e63946" stopOpacity="0" /></radialGradient>
      <linearGradient id="c6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12051a" /><stop offset="0.6" stopColor="#3a0a1f" /><stop offset="1" stopColor="#12051a" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#c6sky)" />
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 137) % 1920} r={1.5 + (i % 3)} fill="#fff" opacity={0.5} />)}
    {/* blood moon */}
    <circle cx={560} cy={1200} r={560} fill="url(#c6halo)" />
    <circle cx={560} cy={1200} r={380} fill="url(#c6moon)" />
    {[[440, 1080, 60], [680, 1300, 44], [560, 1420, 30], [700, 1060, 26]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#8a0a14" opacity={0.45} />)}
    {/* lightning */}
    <path d="M 120 760 L 190 900 L 150 910 L 230 1060" fill="none" stroke="#ffe8ff" strokeWidth={8} strokeLinejoin="round" opacity={0.85} />
    <path d="M 990 1380 L 930 1500 L 970 1510 L 900 1640" fill="none" stroke="#ffe8ff" strokeWidth={7} strokeLinejoin="round" opacity={0.8} />
    {/* storm clouds */}
    {[[160, 1720, 260], [900, 1760, 300], [520, 1850, 340]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.3} fill="#1e0a1e" /><ellipse cx={x - r * 0.3} cy={y - r * 0.18} rx={r * 0.5} ry={r * 0.32} fill="#1e0a1e" /></g>)}
    {/* the bat swoops in from the bottom left, the mosquito from the top right */}
    <g transform="rotate(-10 400 1480)"><BatSpread x={400} y={1480} s={1.1} /></g>
    <g transform="rotate(12 600 930)"><Mosquito x={600} y={930} s={1.35} fill={1} flying /></g>
    {/* falling blood drops */}
    {[[440, 1060, 1], [470, 1130, 0.7], [430, 1190, 0.5]].map(([x, y, sc], i) => <path key={i} transform={`translate(${x} ${y}) scale(${sc})`} d="M 0 -26 Q 18 0 14 12 Q 10 26 0 26 Q -10 26 -14 12 Q -18 0 0 -26 Z" fill="#d00000" stroke="#14101f" strokeWidth={4} />)}
    {/* VS badge with sparks */}
    <g transform="translate(800 1270) rotate(-8)">
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M 0 -120 L 14 -170 L -14 -170 Z" fill="#ffd36e" transform={`rotate(${i * 30})`} />)}
      <circle r={112} fill="#14101f" stroke="#ffd36e" strokeWidth={10} />
      <text x={0} y={42} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={118} fill="#ffd36e">VS</text>
    </g>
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
