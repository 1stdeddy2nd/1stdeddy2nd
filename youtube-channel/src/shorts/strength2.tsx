/**
 * "Ant vs Elephant vs Gym Bro" in the premium flat style, at true scale.
 * Scenes are drawn in 1080x1920 screen space (ground at GROUND); the engine camera maps them 1:1.
 * Facts: see absurd.tsx header.
 */
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Line } from "./engine";
import { FlatAnt, FlatBro, FlatDefs, FlatElephant, FlatLens, FlatMark, FlatSavanna, FlatStone, GROUND, SCALE, Shade } from "./flatstyle";

const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Z = 1080 / 1920; // engine zoom that maps 1 screen px to 1 world px in a vertical Short
/** Camera that puts the ground just above the captions (screen y ~1170). */
const cam = (zoom = 1, x = 540) => ({ x, y: GROUND - (1170 - 960) / zoom, z: Z * zoom });
const DUSK = "#3d2c5c";
const flat = (zoom = 1) => ({ x: 540, y: 960, z: Z * zoom });
/** Spotlight vignette in screen space: darkens everything around the subject. */
export const Focus: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <>
    <defs>
      <radialGradient id={`fsFocus${cx}${cy}`} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={r}>
        <stop offset="0.55" stopColor="#14101f" stopOpacity="0" />
        <stop offset="1" stopColor="#14101f" stopOpacity="0.78" />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#fsFocus${cx}${cy})`} />
  </>
);
/** Screen-space layer for score pills (always placed above the captions). */
export const Over: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{children}</svg>
);

/** Pop-in score pill. */
export const Pill: React.FC<{ x: number; y: number; text: string; at?: number; color?: string; ink?: string; size?: number }> = ({ x, y, text, at = 0, color = "#ffd36e", ink = DUSK, size = 96 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const p = spring({ frame: f - at, fps, config: { damping: 12 } });
  const w = text.length * size * 0.62 + size * 0.9;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-size * 0.78 + 10} width={w} height={size * 1.56} rx={size * 0.78} fill="#000" opacity={0.18} />
      <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.56} rx={size * 0.78} fill={color} />
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={size} fill={ink}>{text}</text>
    </g>
  );
};

/** Wooden log, ~2 m long, held at its middle. */
const Log: React.FC<{ cx: number; cy: number }> = ({ cx, cy }) => {
  const L = 2.0 * SCALE;
  const d = 0.34 * SCALE;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(-6)`}>
      <rect x={-L / 2} y={-d / 2} width={L} height={d} rx={d / 2} fill="#8a5a3c" />
      <rect x={-L / 2} y={-d / 2} width={L} height={d * 0.35} rx={d * 0.17} fill="#a36d49" />
      <ellipse cx={L / 2 - d * 0.15} cy={0} rx={d * 0.32} ry={d / 2} fill="#e2b98a" />
      <ellipse cx={L / 2 - d * 0.15} cy={0} rx={d * 0.16} ry={d * 0.26} fill="none" stroke="#b98a5c" strokeWidth={4} />
    </g>
  );
};

/** Olympic barbell held at the hips: plates 45 cm across. */
export const Barbell: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const r = 0.225 * SCALE;
  return (
    <g>
      <rect x={x - 1.0 * SCALE} y={y - 5} width={2.0 * SCALE} height={10} rx={5} fill="#c9ccd1" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={x + s * 0.62 * SCALE - 14} y={y - r} width={28} height={2 * r} rx={10} fill="#2a2d36" />
          <rect x={x + s * 0.7 * SCALE - 12} y={y - r * 0.85} width={24} height={1.7 * r} rx={9} fill="#e85d5d" />
          <rect x={x + s * 0.77 * SCALE - 10} y={y - r * 0.7} width={20} height={1.4 * r} rx={8} fill="#3a86ff" />
        </g>
      ))}
    </g>
  );
};

/** A real car (4.5 m long, 1.45 m tall) seen from the side; origin = bottom centre. */
export const FlatCar: React.FC<{ color: string; shade: string }> = ({ color, shade }) => {
  const m = SCALE;
  return (
    <g>
      <path d={`M ${-2.25 * m} ${-0.25 * m} L ${-2.25 * m} ${-0.7 * m} Q ${-2.2 * m} ${-0.85 * m} ${-1.6 * m} ${-0.88 * m} L ${-0.9 * m} ${-1.4 * m} L ${0.8 * m} ${-1.4 * m} L ${1.5 * m} ${-0.9 * m} L ${2.15 * m} ${-0.82 * m} Q ${2.25 * m} ${-0.75 * m} ${2.25 * m} ${-0.25 * m} Z`} fill={color} />
      <path d={`M ${-2.25 * m} ${-0.45 * m} L ${2.25 * m} ${-0.45 * m} L ${2.25 * m} ${-0.25 * m} L ${-2.25 * m} ${-0.25 * m} Z`} fill={shade} />
      <path d={`M ${-0.78 * m} ${-1.3 * m} L ${-0.05 * m} ${-1.3 * m} L ${-0.05 * m} ${-0.92 * m} L ${-1.3 * m} ${-0.92 * m} Z M ${0.05 * m} ${-1.3 * m} L ${0.72 * m} ${-1.3 * m} L ${1.28 * m} ${-0.92 * m} L ${0.05 * m} ${-0.92 * m} Z`} fill="#bde0fe" />
      {[-1.35, 1.35].map((wx) => (
        <g key={wx}>
          <circle cx={wx * m} cy={-0.33 * m} r={0.33 * m} fill="#23252b" />
          <circle cx={wx * m} cy={-0.33 * m} r={0.15 * m} fill="#adb5bd" />
        </g>
      ))}
      <rect x={1.95 * m} y={-0.72 * m} width={0.25 * m} height={0.08 * m} rx={6} fill="#ffe8a3" />
    </g>
  );
};

/** Macro world: blurred greenery and a leaf surface; subject sits above the captions. */
const MacroBg: React.FC<{ soil?: boolean }> = ({ soil }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3600} fill={soil ? "#6b4a35" : "#3f7a45"} />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={(i * 263) % 1080 + Math.sin(f / 60 + i) * 10} cy={150 + ((i * 337) % 900)} r={60 + (i % 3) * 40} fill={soil ? "#c99a6b" : "#d8f0b0"} opacity={0.16} />
      ))}
      {soil ? (
        <>
          <path d="M -200 1080 Q 300 1040 700 1075 Q 1000 1100 1300 1070 L 1300 3000 L -200 3000 Z" fill="#8a6447" />
          {Array.from({ length: 28 }).map((_, i) => <ellipse key={i} cx={(i * 137) % 1100} cy={1110 + ((i * 53) % 140)} rx={6 + (i % 4) * 3} ry={4 + (i % 3) * 2} fill="#5c3d28" />)}
        </>
      ) : (
        <>
          <path d="M -200 1090 Q 400 1030 1300 1080 L 1300 3000 L -200 3000 Z" fill="#5fa04e" />
          <path d="M -200 1090 Q 400 1030 1300 1080" fill="none" stroke="#8cc47a" strokeWidth={10} />
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${i * 150 - 40} 1100 Q ${i * 150 + 40} 1200 ${i * 150 + 30} 1400`} fill="none" stroke="#4e8a3e" strokeWidth={6} />)}
        </>
      )}
    </g>
  );
};

/** Dung beetle (flat, glossy) pushing a dung ball backwards with its hind legs. */
export const FlatBeetle: React.FC<{ roll: number }> = ({ roll }) => {
  const f = useCurrentFrame();
  const st = Math.sin(f / 4) * 6;
  return (
    <g>
      <g transform={`translate(-200 -170) rotate(${roll * 260})`}>
        <circle r={170} fill="#7a5235" />
        <circle r={170} fill="#5c3d28" clipPath="url(#fsBallShade)" />
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={Math.cos(i * 0.9) * (60 + (i % 3) * 30)} cy={Math.sin(i * 0.9) * (60 + (i % 3) * 30)} r={8 + (i % 3) * 4} fill="#5c3d28" />)}
        <ellipse cx={-55} cy={-70} rx={50} ry={26} fill="#a3714c" opacity={0.6} />
      </g>
      {/* legs: hind legs up on the ball, front legs on the ground */}
      <g stroke="#14161c" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M -30 -110 L -80 -190 L -120 ${-230 + st}`} />
        <path d={`M -10 -90 L -60 -140 L -100 ${-150 - st}`} />
        <path d={`M 40 -70 L 30 -30 L ${10 + st} 0`} />
        <path d={`M 90 -80 L 120 -40 L ${150 - st} 0`} />
      </g>
      <ellipse cx={40} cy={-120} rx={105} ry={70} fill="#1d2a2a" transform="rotate(-30 40 -120)" />
      <ellipse cx={20} cy={-150} rx={55} ry={18} fill="#4fb3a3" opacity={0.55} transform="rotate(-30 20 -150)" />
      <path d="M -30 -60 L 110 -180" stroke="#2f4544" strokeWidth={5} />
      <ellipse cx={120} cy={-50} rx={48} ry={36} fill="#16201f" />
      <path d="M 150 -40 l 30 -10 l -6 16 l 22 -6" fill="none" stroke="#16201f" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/** Side-view dung beetle walking right, optionally with the bull-like horns of a male Onthophagus taurus. */
export const SideBeetle: React.FC<{ horns?: boolean; push?: number }> = ({ horns, push = 0 }) => {
  const f = useCurrentFrame();
  const st = Math.sin(f / 3 + push) * 7;
  return (
    <g>
      <g stroke="#14161c" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[-60, 10, 80].map((lx, i) => (
          <g key={i}>
            <path d={`M ${lx} -60 L ${lx - 30 + (i % 2 ? st : -st)} -25 L ${lx - 50 + (i % 2 ? st : -st)} 0`} />
            <path d={`M ${lx + 10} -60 L ${lx + 40 - (i % 2 ? st : -st)} -25 L ${lx + 55 - (i % 2 ? st : -st)} 0`} opacity={0.7} />
          </g>
        ))}
      </g>
      <ellipse cx={0} cy={-85} rx={108} ry={62} fill="#1d2a2a" />
      <ellipse cx={-20} cy={-118} rx={60} ry={16} fill="#4fb3a3" opacity={0.5} />
      <path d="M -10 -145 L -10 -25" stroke="#2f4544" strokeWidth={5} />
      <ellipse cx={112} cy={-70} rx={45} ry={34} fill="#16201f" />
      {horns && (
        <g fill="none" stroke="#16201f" strokeWidth={12} strokeLinecap="round">
          <path d="M 120 -95 Q 120 -150 60 -170" />
          <path d="M 100 -95 Q 95 -140 40 -150" opacity={0.75} />
        </g>
      )}
      <circle cx={132} cy={-78} r={6} fill="#4fb3a3" />
    </g>
  );
};

/** The gym bro hauling a rope tied to a line of 15 elephants (91 t), receding into the distance. */
export const FifteenElephants: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, d * 0.7], [1, 15], ease));
  // a line of elephants stretching back toward the horizon, each one smaller
  const row = Array.from({ length: 15 }).map((_, i) => ({ i, sc: 0.36 * Math.pow(0.9, i), x: 520 - i * 48, y: GROUND - i * 26 }));
  const handY = GROUND - 0.84 * SCALE;
  const tip = (r: { sc: number; x: number; y: number }) => [r.x + 1.1 * SCALE * r.sc, r.y - 0.4 * SCALE * r.sc];
  const last = row[n - 1];
  return (
    <g>
      {/* rope along the whole line, then to his hands */}
      <path d={`M ${tip(last)[0]} ${tip(last)[1]} L ${tip(row[0])[0]} ${tip(row[0])[1]}`} stroke="#f1e3c6" strokeWidth={6} strokeLinecap="round" />
      {row.slice(0, n).reverse().map(({ sc, x, y, i }) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${sc}) translate(0 ${-GROUND})`}>
          <FlatElephant x={0} />
        </g>
      ))}
      <path d={`M ${tip(row[0])[0]} ${tip(row[0])[1]} Q 760 ${handY + 40} 860 ${handY}`} fill="none" stroke="#f1e3c6" strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(${Math.sin(f / 3) * 2} 0)`}>
        <FlatBro x={900} pose="lift" lift={1} barH={0.84} strain={1} />
      </g>
      {[0, 1, 2].map((k) => { const p = ((f * 1.3 + k * 14) % 42) / 42; return <circle key={k} cx={900 + (k - 1) * 40} cy={GROUND - 6 - p * 40} r={10 + p * 14} fill="#e7b07a" opacity={0.5 * (1 - p)} />; })}
    </g>
  );
};

/** Underground cross-section: two horned males shoving inside a tunnel; a female waits behind. */
export const TunnelFight: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const shove = Math.sin(f / 6) * 14 + interpolate(f, [d * 0.5, d], [0, 60], ease);
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3600} fill="#5c3d28" />
      <rect x={-600} y={-600} width={2300} height={1050} fill="#87b0d6" />
      <rect x={-600} y={440} width={2300} height={40} fill="#5fa04e" />
      {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={(i * 173) % 1150} cy={520 + ((i * 97) % 1300)} rx={10 + (i % 4) * 5} ry={6 + (i % 3) * 3} fill="#4a3020" />)}
      {/* the tunnel */}
      <path d="M 540 480 C 540 640 520 760 500 840 L 480 860 C 300 880 160 900 -100 900 L -100 1120 C 160 1110 320 1100 560 1080 C 720 1070 900 1075 1200 1070 L 1200 860 C 900 860 720 850 620 840 L 600 820 C 610 760 620 640 620 480 Z" fill="#2e1d12" />
      <g transform={`translate(${430 - shove * 0.3} 1080) scale(1.25)`}>
        <SideBeetle horns />
      </g>
      <g transform={`translate(${770 - shove * 0.3} 1080) scale(-1.25 1.25)`}>
        <SideBeetle horns push={2} />
      </g>
      {[0, 1, 2].map((k) => { const p = ((f * 1.5 + k * 12) % 36) / 36; return <circle key={k} cx={600 + (k - 1) * 30} cy={1000 - p * 60} r={8 + p * 10} fill="#8a6447" opacity={1 - p} />; })}
      <g transform="translate(1000 1080) scale(-0.8 0.8)" opacity={0.95}>
        <SideBeetle />
      </g>
      <path d="M 1000 880 c -20 -30 -60 -10 -40 20 l 40 40 l 40 -40 c 20 -30 -20 -50 -40 -20 Z" fill="#e85d5d" />
    </g>
  );
};

/** Night savanna under the Milky Way; the beetle stands on its ball, then rolls it in a dead-straight line. */
const MilkyWay: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const roll = interpolate(f, [d * 0.35, d], [0, 1], ease);
  return (
    <g>
      <defs>
        <linearGradient id="fsNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0e2a" />
          <stop offset="1" stopColor="#2b2350" />
        </linearGradient>
      </defs>
      <rect x={-600} y={-600} width={2300} height={3600} fill="url(#fsNight)" />
      {/* the Milky Way: a soft diagonal band of light and dense stars */}
      <g transform="rotate(-28 540 600)">
        <ellipse cx={540} cy={600} rx={1100} ry={130} fill="#c9c2ff" opacity={0.18} filter="url(#fsBlur)" />
        <ellipse cx={540} cy={600} rx={900} ry={60} fill="#f3e9ff" opacity={0.18} filter="url(#fsBlur)" />
        {Array.from({ length: 140 }).map((_, i) => <circle key={i} cx={-400 + ((i * 97) % 1900)} cy={600 + (((i * 53) % 240) - 120) * Math.abs(Math.sin(i))} r={1.5 + (i % 3)} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />)}
      </g>
      {Array.from({ length: 40 }).map((_, i) => <circle key={`s${i}`} cx={(i * 211) % 1080} cy={(i * 131) % 1000} r={2} fill="#fff" opacity={0.5} />)}
      <path d="M -200 1120 Q 540 1090 1300 1120 L 1300 3000 L -200 3000 Z" fill="#3a2a2a" />
      {/* the straight track behind the ball */}
      <path d={`M 120 1125 L ${200 + roll * 520} 1125`} stroke="#ffd36e" strokeWidth={6} strokeDasharray="14 14" opacity={0.8} />
      <g transform={`translate(${200 + roll * 520} 1125)`}>
        <g transform={`translate(0 -130) rotate(${roll * 300})`}>
          <circle r={130} fill="#6a4a33" />
          {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={Math.cos(i) * 70} cy={Math.sin(i) * 70} r={10} fill="#4e3524" />)}
        </g>
        {/* standing on top of the ball to look at the sky, before it rolls */}
        <g transform={`translate(${roll > 0 ? 160 : 0} ${roll > 0 ? 0 : -255}) scale(${roll > 0 ? -0.75 : 0.75} 0.75)`}>
          <SideBeetle />
        </g>
      </g>
    </g>
  );
};

/** Final ranking on the dusk sky. */
const Ranking: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const rows: [string, string, number, string][] = [
    ["DUNG BEETLE", "1,141x", 1, "#ffd36e"],
    ["ANT", "50x", 0.55, "#f08a5d"],
    ["GYM BRO", "2.5x", 0.18, "#4fb3a3"],
    ["ELEPHANT", "0.05x", 0.04, "#a7a9b5"],
  ];
  return (
    <g>
      <rect x={-200} y={-200} width={1500} height={2400} fill="url(#fsSky)" />
      <text x={540} y={540} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={58} fill="#fff">STRENGTH FOR ITS SIZE</text>
      {rows.map(([name, val, w, c], i) => {
        const p = interpolate(f, [i * 10, i * 10 + d * 0.35], [0, 1], ease);
        const y = 620 + i * 140;
        return (
          <g key={name}>
            <text x={90} y={y + 40} fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">{`${i + 1}. ${name}`}</text>
            <rect x={90} y={y + 60} width={Math.max(18, 680 * w * p)} height={52} rx={26} fill={c} />
            <text x={90 + Math.max(18, 680 * w * p) + 20} y={y + 100} fontFamily="Inter" fontWeight={900} fontSize={42} fill="#fff" opacity={p}>{val}</text>
          </g>
        );
      })}
    </g>
  );
};

const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <FlatDefs />
    <defs>
      <filter id="fsSilAll" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.02  0 0 0 0 0.03  0 0 0 1 0" /></filter>
      <clipPath id="fsBallShade">
        <rect x={-200} y={0} width={400} height={200} />
      </clipPath>
    </defs>
    {children}
  </>
);

/** The three contenders in a row: elephant, gym bro, and the ant on its stone with the lens above it. */
export const LineUp: React.FC = () => (
  <>
    <FlatElephant x={270} />
    <FlatBro x={755} />
    <FlatStone x={935} />
    <FlatMark x={30} h={3.3} label="3.3 m" />
    <FlatMark x={848} h={1.8} label="1.8 m" side={-1} />
    <FlatLens cx={915} cy={915} targetX={940} targetY={GROUND - 0.32 * SCALE - 2} s={0.48} />
    <rect x={855} y={762} width={120} height={44} rx={22} fill="#ffffff" />
    <text x={915} y={794} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={28} fill="#3d2c5c">~1 cm</text>
  </>
);
/** Mystery contender: a black silhouette under a spotlight, with a big question mark. */
const Mystery: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <filter id="fsSil"><feColorMatrix type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.05  0 0 0 0 0.08  0 0 0 1 0" /></filter>
        <radialGradient id="fsSpot" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe8b0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe8b0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-600} y={-600} width={2300} height={3600} fill="#14101f" />
      <path d={`M 540 -100 L ${300 + Math.sin(f / 30) * 10} 1080 L ${780 + Math.sin(f / 30) * 10} 1080 Z`} fill="#ffe8b0" opacity={0.12} />
      <ellipse cx={540} cy={1080} rx={330} ry={60} fill="url(#fsSpot)" />
      <g transform="translate(600 1080) scale(1.5)" filter="url(#fsSil)">
        <FlatBeetle roll={0} />
      </g>
      <text x={540} y={620} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={260} fill="#ffd36e" opacity={0.6 + 0.4 * Math.sin(f / 6)}>?</text>
    </g>
  );
};
/** Final-boss warning: red alarm, hazard stripes, and a silhouette with glowing eyes rising from the dark. */
export const BossWarning: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const flash = 0.5 + 0.5 * Math.sin(f / 4);
  const rise = interpolate(f, [0, d * 0.8], [260, 0], ease);
  const stripes = (y: number, dir: number) => (
    <g>
      <rect x={-200} y={y} width={1500} height={90} fill="#ffd36e" />
      {Array.from({ length: 24 }).map((_, i) => {
        const x = ((i * 90 + f * 6 * dir) % 1800) - 300;
        return <path key={i} d={`M ${x} ${y} l 45 0 l -60 90 l -45 0 Z`} fill="#14101f" />;
      })}
    </g>
  );
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3600} fill="#1a0608" />
      <rect x={-600} y={-600} width={2300} height={3600} fill="#b3121c" opacity={0.25 + 0.25 * flash} />
      {/* rising silhouette with red eyes */}
      <g transform={`translate(640 ${1150 + rise}) scale(1.45)`}>
        <g filter="url(#fsSilAll)"><FlatBeetle roll={0} /></g>
        <circle cx={115} cy={-60} r={11} fill="#ff2b2b" opacity={0.6 + 0.4 * flash} />
        <circle cx={140} cy={-52} r={11} fill="#ff2b2b" opacity={0.6 + 0.4 * flash} />
        <circle cx={127} cy={-56} r={36} fill="#ff2b2b" opacity={0.18 * flash} />
      </g>
      {stripes(420, 1)}
      {stripes(1460, -1)}
      <text x={540} y={700} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={118} fill="#ff3b3b" opacity={0.55 + 0.45 * flash} stroke="#14101f" strokeWidth={10} paintOrder="stroke">⚠ WARNING ⚠</text>
      <text x={540} y={790} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={50} fill="#fff">A NEW CHALLENGER APPROACHES</text>
    </g>
  );
};

/** Final-boss reveal: spinning sun rays, embers, the beetle front and centre. */
export const BossReveal: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f, fps, config: { damping: 9, mass: 0.8 } });
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3600} fill="#5c1a12" />
      <g transform={`translate(540 980) rotate(${f * 0.6})`}>
        {Array.from({ length: 18 }).map((_, i) => (
          <path key={i} d="M 0 0 L -120 -1600 L 120 -1600 Z" fill={i % 2 ? "#ff8a3d" : "#ffd36e"} opacity={0.35} transform={`rotate(${i * 20})`} />
        ))}
      </g>
      <circle cx={540} cy={980} r={420} fill="#ffd36e" opacity={0.25} filter="url(#fsBlur)" />
      {/* embers drifting up */}
      {Array.from({ length: 22 }).map((_, i) => {
        const p = ((f * 0.9 + i * 37) % 160) / 160;
        return <circle key={i} cx={(i * 131) % 1080 + Math.sin(f / 20 + i) * 20} cy={1500 - p * 1300} r={4 + (i % 3) * 3} fill={i % 2 ? "#ffd36e" : "#ff8a3d"} opacity={1 - p} />;
      })}
      <path d="M -200 1120 Q 540 1080 1300 1120 L 1300 3000 L -200 3000 Z" fill="#3a140c" />
      <g transform={`translate(625 1110) scale(${1.45 * pop})`}>
        <FlatBeetle roll={interpolate(f, [0, d], [0, -0.3])} />
        <circle cx={115} cy={-60} r={8} fill="#ff2b2b" opacity={interpolate(f, [0, 20], [1, 0], ease)} />
        <circle cx={140} cy={-52} r={8} fill="#ff2b2b" opacity={interpolate(f, [0, 20], [1, 0], ease)} />
      </g>
      {/* impact flash on the reveal */}
      <rect x={-600} y={-600} width={2300} height={3600} fill="#fff" opacity={interpolate(f, [0, 8], [0.85, 0], ease)} />
    </g>
  );
};

/** Game-style boss health bar (screen space). */
export const BossBar: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, d * 0.5], [0, 1], ease);
  return (
    <g>
      <text x={90} y={300} fontFamily="Inter" fontWeight={900} fontSize={52} fill="#fff" stroke="#14101f" strokeWidth={8} paintOrder="stroke">DUNG BEETLE</text>
      <rect x={760} y={258} width={230} height={54} rx={12} fill="#b3121c" />
      <text x={875} y={297} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill="#fff">FINAL BOSS</text>
      <rect x={90} y={330} width={900} height={46} rx={10} fill="#14101f" />
      <rect x={98} y={338} width={884 * p} height={30} rx={6} fill="#e23b2e" />
      <rect x={98} y={338} width={884 * p} height={10} rx={5} fill="#ff8a7a" opacity={0.7} />
    </g>
  );
};

const EX = 420; // elephant chest x
const BX = 880; // gym bro x

export const STRENGTH_FLAT: Line[] = [
  {
    text: "Elephant.",
    shots: [{ cam: { x: 330, y: GROUND - 2.25 * SCALE, z: Z * 1.5 }, to: { x: 370, y: GROUND - 2.45 * SCALE, z: Z * 1.8 }, draw: () => (<Scene><FlatSavanna /><LineUp /></Scene>), overlay: () => (<Over><Focus cx={620} cy={900} r={760} /><Pill x={540} y={360} text="ELEPHANT" at={2} size={80} /><Pill x={540} y={490} text="6,000 KG" at={8} size={52} color="#ffffff" /></Over>) }],
  },
  {
    text: "Ant.",
    shots: [{ cam: { x: 918, y: 985, z: Z * 3.2 }, to: { x: 918, y: 975, z: Z * 3.7 }, draw: () => (<Scene><FlatSavanna /><LineUp /></Scene>), overlay: () => (<Over><Focus cx={560} cy={720} r={520} /><Pill x={540} y={1490} text="ANT" at={2} size={80} color="#f08a5d" ink="#fff" /><Pill x={540} y={1630} text="~1 CM" at={8} size={52} color="#ffffff" /></Over>) }],
  },
  {
    text: "Gym bro.",
    shots: [{ cam: { x: 755, y: 1210, z: Z * 1.9 }, to: { x: 755, y: 1196, z: Z * 2.2 }, draw: () => (<Scene><FlatSavanna /><LineUp /></Scene>), overlay: () => (<Over><Focus cx={540} cy={950} r={680} /><Pill x={540} y={360} text="GYM BRO" at={2} size={80} color="#4fb3a3" ink="#fff" /><Pill x={540} y={490} text="80 KG" at={8} size={52} color="#ffffff" /></Over>) }],
  },
  {
    text: "And one mystery contender.",
    shots: [{ cam: flat(1), to: flat(1.08), shake: 3, draw: () => (<Scene><Mystery /></Scene>) }],
  },
  {
    text: "Who's the strongest for its size?",
    shots: [{ cam: cam(0.95), to: cam(1.02), label: "WHO'S STRONGEST?", draw: () => (<Scene><FlatSavanna /><LineUp /></Scene>) }],
  },
  {
    text: "An elephant's trunk can lift about three hundred kilograms. Huge. But the elephant weighs around six thousand.",
    shots: [
      {
        cam: cam(1),
        to: cam(1.08, 500),
        draw: ({ d }) => {
          const f = useCurrentFrame();
          const tu = interpolate(f, [10, d * 0.45], [0, 1], ease);
          const tx = EX + (1.05 + tu * 0.55) * SCALE;
          const ty = GROUND - (0.3 + tu * 2.3) * SCALE;
          return (
            <Scene>
              <FlatSavanna />
              <Log cx={tx + 0.15 * SCALE} cy={ty + 0.12 * SCALE} />
              <FlatElephant x={EX} trunkUp={tu} />
            </Scene>
          );
        },
        overlay: ({ d }) => (<Over><Pill x={540} y={520} text="LIFTS 300 KG" at={Math.round(d * 0.3)} size={64} /><Pill x={540} y={660} text="WEIGHS 6,000 KG" at={Math.round(d * 0.7)} color="#ffffff" size={64} /></Over>),
      },
    ],
  },
  {
    text: "So it lifts only five percent of its own weight.",
    shots: [
      {
        cam: cam(1),
        draw: ({ d }) => {
          const tx = EX + 1.6 * SCALE;
          const ty = GROUND - 2.6 * SCALE;
          return (
            <Scene>
              <FlatSavanna />
              <Log cx={tx + 0.15 * SCALE} cy={ty + 0.12 * SCALE} />
              <FlatElephant x={EX} trunkUp={1} />
            </Scene>
          );
        },
        overlay: ({ d }) => { const f = useCurrentFrame(); const p = interpolate(f, [6, d * 0.6], [0, 1], ease); return (<Over><Pill x={540} y={520} text="0.05x" at={8} /><rect x={140} y={650} width={800} height={50} rx={25} fill="#ffffff55" /><rect x={140} y={650} width={800 * 0.05 * p + 26} height={50} rx={25} fill="#ffd36e" /><text x={540} y={760} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">ONLY 5% OF ITS WEIGHT</text></Over>); },
      },
    ],
  },
  {
    text: "The gym bro deadlifts twice his body weight. Even the world record is only about two and a half times.",
    shots: [
      {
        cam: cam(1.25, 540),
        draw: ({ d }) => {
          const f = useCurrentFrame();
          // set-up (hips down, hands on the bar), then the pull, then a held lockout
          const t = interpolate(f, [d * 0.12, d * 0.45], [0, 1], { ...ease, easing: (u: number) => u * u * (3 - 2 * u) });
          const barH = 0.225 + (0.84 - 0.225) * t;
          const shake = t > 0 && t < 1 ? Math.sin(f * 2.4) * 2.5 : 0;
          return (
            <Scene>
              <FlatSavanna />
              <Shade x={540} w={0.9 * SCALE} />
              <g transform={`translate(${shake} 0)`}>
                <FlatBro x={540} pose="lift" lift={t} barH={barH} strain={t < 1 ? 1 : 0.4}>
                  <Barbell x={540} y={GROUND - barH * SCALE} />
                </FlatBro>
              </g>
              {t > 0.05 && t < 1 && [0, 1].map((k) => <circle key={k} cx={540 + (k ? 1 : -1) * 0.62 * SCALE} cy={GROUND - 10 - ((f * 2 + k * 9) % 30)} r={8} fill="#e7b07a" opacity={0.6} />)}
            </Scene>
          );
        },
        overlay: ({ d }) => (<Over><Pill x={360} y={330} text="2x" at={Math.round(d * 0.3)} color="#4fb3a3" ink="#fff" /><Pill x={700} y={330} text="RECORD: 2.5x" at={Math.round(d * 0.65)} size={60} /></Over>),
      },
    ],
  },
  {
    text: "Now the ant. It can lift up to fifty times its own weight.",
    shots: [
      {
        cam: flat(1),
        to: flat(1.06),
        draw: () => (
          <Scene>
            <MacroBg />
            <g transform="translate(560 1020) scale(1.5)">
              <FlatAnt />
            </g>
          </Scene>
        ),
        overlay: () => (<Over><Pill x={540} y={520} text="50x" at={8} color="#f08a5d" ink="#fff" /></Over>),
      },
    ],
  },
  {
    text: "If you had ant strength, you could lift two cars over your head.",
    shots: [
      {
        cam: cam(0.62),
        shake: 4,
        draw: ({ d }) => {
          const f = useCurrentFrame();
          const lift = interpolate(f, [4, d * 0.3], [0.85, 1], ease);
          // the bottom car's underside rests on his fists (top of the fists ~2.05 m); wheels hang either side
          const press = Math.sin(f / 5) * 2;
          const hy = GROUND - 2.05 * SCALE + 0.25 * SCALE + press;
          return (
            <Scene>
              <FlatSavanna />
              {/* cracked ground and dust under his feet */}
              {[-1, 1].map((sd) => (
                <path key={`cr${sd}`} d={`M ${540 + sd * 30} ${GROUND + 6} l ${sd * 60} 14 l ${sd * 30} -6 m ${-sd * 50} 4 l ${sd * 20} 22`} fill="none" stroke="#7a4526" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
              ))}
              {[0, 1, 2, 3].map((k) => { const p = ((f * 1.2 + k * 15) % 60) / 60; return <circle key={`du${k}`} cx={540 + (k % 2 ? 1 : -1) * (40 + p * 120)} cy={GROUND - 6 - p * 40} r={12 + p * 18} fill="#e7b07a" opacity={0.5 * (1 - p)} />; })}
              <g transform={`translate(540 ${hy})`}>
                <FlatCar color="#e85d5d" shade="#c94848" />
                <g transform={`translate(0 ${-1.42 * SCALE})`}>
                  <FlatCar color="#3a86ff" shade="#2f6fd6" />
                </g>
              </g>
              <FlatBro x={540} pose="overhead" strain={1} />
            </Scene>
          );
        },
        overlay: () => (<Over><Pill x={540} y={250} text="4,000 KG" at={8} /></Over>),
      },
    ],
  },
  {
    text: "Why? Small bodies have more muscle strength compared to their weight. Make an ant your size, and that advantage disappears.",
    shots: [
      {
        cam: flat(1),
        draw: ({ d }) => {
          const f = useCurrentFrame();
          const g = interpolate(f, [10, d * 0.75], [1, 3], ease);
          const sag = interpolate(g, [2.2, 3], [0, 1], ease);
          return (
            <Scene>
              <MacroBg />
              <g transform={`translate(560 ${1030 + sag * 30}) scale(${0.6 * g} ${0.6 * g * (1 - sag * 0.15)})`}>
                <FlatAnt />
              </g>
            </Scene>
          );
        },
        overlay: ({ d }) => { const f = useCurrentFrame(); const g = interpolate(f, [10, d * 0.75], [1, 3], ease); return (<Over><Pill x={540} y={490} text={`SIZE x${g.toFixed(1)}`} size={60} color="#ffffff" /><Pill x={300} y={630} text={`STRENGTH x${(g * g).toFixed(0)}`} size={44} color="#4fb3a3" ink="#fff" /><Pill x={790} y={630} text={`WEIGHT x${(g * g * g).toFixed(0)}`} size={44} color="#e85d5d" ink="#fff" /></Over>); },
      },
    ],
  },
  {
    text: "But the real winner isn't any of them. A dung beetle can pull over a thousand times its own weight.",
    shots: [
      { w: 0.55, cam: flat(1), to: flat(1.08), shake: 7, sfx: { file: "alarm.wav", vol: 0.18 }, draw: ({ d }) => (<Scene><BossWarning d={d} /></Scene>) },
      {
        cam: flat(1.15),
        to: flat(1.0),
        shake: 3,
        sfx: { file: "boom.wav", vol: 0.45 },
        draw: ({ d }) => (<Scene><BossReveal d={d} /></Scene>),
        overlay: ({ d }) => (<Over><BossBar d={d} /><Pill x={540} y={510} text="1,141x" at={Math.round(d * 0.35)} size={110} /></Over>),
      },
    ],
  },
  {
    text: "That's like you pulling about fifteen elephants.",
    shots: [{ cam: cam(1.0), to: cam(1.04), draw: ({ d }) => (<Scene><FlatSavanna /><FifteenElephants d={d} /></Scene>), overlay: ({ d }) => (<Over><Pill x={540} y={360} text="91 TONNES" at={4} /><Pill x={540} y={500} text={`= 15 ELEPHANTS`} at={Math.round(d * 0.5)} size={60} color="#ffffff" /></Over>) }],
  },
  {
    text: "Why so strong? Male dung beetles battle inside narrow tunnels, shoving rivals out to win a mate.",
    shots: [{ cam: flat(1), to: flat(1.06), label: "TUNNEL BATTLES", draw: ({ d }) => (<Scene><TunnelFight d={d} /></Scene>) }],
  },
  {
    text: "And at night, some dung beetles roll their ball in a straight line by following the Milky Way. They're the first animals known to navigate by our galaxy.",
    shots: [
      { cam: flat(1), to: flat(1.05), label: "MILKY WAY GPS", draw: ({ d }) => (<Scene><MilkyWay d={d} /></Scene>) },
    ],
  },
  {
    text: "Which one surprised you? Tell me in the comments.",
    shots: [{ cam: flat(1), draw: ({ d }) => (<Scene><Ranking d={d} /></Scene>) }],
  },
];
