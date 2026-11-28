/** Water life and the top-down tidal fish trap (the clearest way to show how the trap works). */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { INK } from "../components/Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FISH_COLORS = [
  ["#ffb703", "#fb8500"],
  ["#f4a261", "#e76f51"],
  ["#ffd166", "#f6a400"],
  ["#90e0ef", "#0096c7"],
  ["#ff8fab", "#e5597a"],
];

/** Deterministic pseudo-random in [0, 1). */
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Side-view fish with a swishing tail and fins. Faces +x; flip with scale(-1,1). */
export const Fish: React.FC<{ i?: number; s?: number; t: number }> = ({ i = 0, s = 1, t }) => {
  const [body, fin] = FISH_COLORS[i % FISH_COLORS.length];
  const wag = Math.sin(t / 3 + i) * 14;
  return (
    <g transform={`scale(${s})`}>
      <g transform={`rotate(${wag} -34 0)`}>
        <path d="M -30 0 L -66 -24 Q -58 0 -66 24 Z" fill={fin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <path d="M -10 -18 Q 6 -40 22 -18 Z" fill={fin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -36 0 Q -10 -28 30 -14 Q 48 -6 48 0 Q 48 6 30 14 Q -10 28 -36 0 Z" fill={body} stroke={INK} strokeWidth={4} />
      <path d="M -20 -6 Q 6 -18 30 -9" fill="none" stroke="#ffffff88" strokeWidth={5} strokeLinecap="round" />
      <path d={`M 2 4 q 10 ${8 + wag * 0.3} 20 2`} fill={fin} stroke={INK} strokeWidth={3} />
      <circle cx={32} cy={-3} r={6} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <circle cx={34} cy={-3} r={3} fill={INK} />
    </g>
  );
};

/** Top-down fish: body points along +x. */
const TopFish: React.FC<{ i: number; t: number; s?: number }> = ({ i, t, s = 1 }) => {
  const [body, fin] = FISH_COLORS[i % FISH_COLORS.length];
  const wag = Math.sin(t / 2.5 + i * 1.7) * 22;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={-6} cy={6} rx={46} ry={14} fill="#023e8a" opacity={0.25} />
      <g transform={`rotate(${wag} -30 0)`}>
        <path d="M -28 0 L -62 -20 Q -54 0 -62 20 Z" fill={fin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <path d={`M 4 -12 L -6 ${-30 - wag * 0.2} L 16 -12 Z M 4 12 L -6 ${30 + wag * 0.2} L 16 12 Z`} fill={fin} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M -34 0 Q -6 -20 32 -10 Q 50 0 32 10 Q -6 20 -34 0 Z" fill={body} stroke={INK} strokeWidth={4} />
      <path d="M -24 0 L 30 0" stroke={fin} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <circle cx={30} cy={-7} r={3.5} fill={INK} />
      <circle cx={30} cy={7} r={3.5} fill={INK} />
    </g>
  );
};

/**
 * Top-down tidal fish trap.
 * Shore runs left-right at y=SHORE (sand below, sea above). A half-ring of stones sits in the shallows.
 * `tide` 0..1: 0 = sea far out (only the pool inside the wall keeps water), 1 = sea covers the wall.
 * `enter` 0..1: how far the fish have swum from open water into the trap.
 */
export const TrapTopDown: React.FC<{ cx?: number; tide: number; enter?: number; fish?: number; stones?: number; basket?: boolean }> = ({ cx = 1200, tide, enter = 1, fish = 6, stones = 30, basket }) => {
  const f = useCurrentFrame();
  const SHORE = 830;
  const R = 430;
  const top = SHORE - R;
  const swash = Math.sin(f / 28) * 18;
  const seaEdge = interpolate(tide, [0, 1], [top - 150, SHORE + 70]) + swash;
  const poolLevel = Math.max(0, Math.min(1, (stones - 18) / 12)); // the pool only holds water once the wall is (nearly) closed
  const waveD = (y: number, amp: number, phase: number) => {
    let d = `M ${cx - 3000} -3000 L ${cx + 3000} -3000 L ${cx + 3000} ${y}`;
    for (let x = cx + 3000; x >= cx - 3000; x -= 60) d += ` L ${x} ${y + Math.sin(x / 70 + phase) * amp + Math.sin(x / 23 + phase * 1.7) * amp * 0.35}`;
    return d + " Z";
  };
  const foamD = (y: number, amp: number, phase: number) => {
    let d = "";
    for (let x = cx - 1400; x <= cx + 1400; x += 30) d += `${d ? " L" : "M"} ${x} ${y + Math.sin(x / 70 + phase) * amp + Math.sin(x / 23 + phase * 1.7) * amp * 0.35}`;
    return d;
  };
  const stoneN = Math.max(0, Math.min(30, Math.round(stones)));
  const stoneList = Array.from({ length: 30 }).map((_, k) => {
    const a = Math.PI + (k / 29) * Math.PI;
    const r = 26 + rnd(k) * 18;
    return { x: cx + Math.cos(a) * R + (rnd(k + 9) - 0.5) * 10, y: SHORE + Math.sin(a) * R + (rnd(k + 3) - 0.5) * 10, r };
  });
  return (
    <g>
      <defs>
        <linearGradient id="tdSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0077b6" />
          <stop offset="0.75" stopColor="#00b4d8" />
          <stop offset="1" stopColor="#7ee0f0" />
        </linearGradient>
        <radialGradient id="tdPool" cx="0.5" cy="1" r="1">
          <stop offset="0" stopColor="#90e0ef" />
          <stop offset="1" stopColor="#48cae4" />
        </radialGradient>
        <radialGradient id="tdStone" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#e9ecef" />
          <stop offset="0.6" stopColor="#adb5bd" />
          <stop offset="1" stopColor="#6c757d" />
        </radialGradient>
      </defs>
      {/* sand with texture */}
      <rect x={cx - 3000} y={-3000} width={6000} height={7000} fill="#f2d49b" />
      {Array.from({ length: 160 }).map((_, k) => (
        <circle key={k} cx={cx - 1400 + rnd(k) * 2800} cy={top - 200 + rnd(k + 50) * 1300} r={2 + rnd(k + 7) * 3} fill="#d9b77a" opacity={0.7} />
      ))}
      {/* wet sand left behind by the tide */}
      <path d={waveD(Math.min(seaEdge + 70, SHORE + 160), 6, f / 30)} fill="#d4b483" opacity={0.6} />
      {/* beach life: footprints, shells, starfish, a crab */}
      {Array.from({ length: 10 }).map((_, k) => (
        <ellipse key={`fp${k}`} cx={cx + 520 - k * 30 + (k % 2) * 34} cy={SHORE + 620 - k * 60} rx={14} ry={22} fill="#c9a66b" opacity={0.75} transform={`rotate(-25 ${cx + 520 - k * 30 + (k % 2) * 34} ${SHORE + 620 - k * 60})`} />
      ))}
      {[[-520, 300], [380, 420], [-260, 520], [640, 240]].map(([dx, dy], k) => (
        <g key={`sh${k}`} transform={`translate(${cx + dx} ${SHORE + dy}) rotate(${k * 50})`}>
          <path d="M 0 -22 Q 22 -6 16 18 L -16 18 Q -22 -6 0 -22 Z" fill={["#ffe5ec", "#fff1e6", "#ffd6a5", "#f8edeb"][k]} stroke={INK} strokeWidth={3} />
          {[-8, 0, 8].map((lx) => <line key={lx} x1={0} y1={-18} x2={lx} y2={16} stroke={INK} strokeWidth={2} opacity={0.4} />)}
        </g>
      ))}
      {[[-420, 430, 0], [520, 560, 1]].map(([dx, dy, k]) => (
        <path key={`st${k}`} transform={`translate(${cx + dx} ${SHORE + dy}) rotate(${k * 30}) scale(1.3)`} d="M 0 -26 L 7 -8 L 26 -8 L 11 4 L 17 23 L 0 12 L -17 23 L -11 4 L -26 -8 L -7 -8 Z" fill={k ? "#f4a261" : "#e76f51"} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      ))}
      <g transform={`translate(${cx - 120 + Math.sin(f / 40) * 220} ${SHORE + 330})`}>
        {[-1, 1].map((sd) => [0, 1, 2].map((l) => (
          <line key={`${sd}${l}`} x1={sd * 22} y1={-10 + l * 10} x2={sd * (40 + Math.abs(Math.sin(f / 4 + l)) * 6)} y2={-4 + l * 14} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        )))}
        <ellipse rx={30} ry={22} fill="#e63946" stroke={INK} strokeWidth={4} />
        <circle cx={-9} cy={-22} r={5} fill="#fff" stroke={INK} strokeWidth={2} />
        <circle cx={9} cy={-22} r={5} fill="#fff" stroke={INK} strokeWidth={2} />
        <path d={`M -26 -16 q -20 ${-12 - Math.sin(f / 6) * 6} -30 4 M 26 -16 q 20 ${-12 - Math.cos(f / 6) * 6} 30 4`} fill="#e63946" stroke={INK} strokeWidth={4} />
      </g>
      {basket && (
        <g transform={`translate(${cx + 330} ${SHORE + 300})`}>
          <ellipse rx={95} ry={75} fill="#b5835a" stroke={INK} strokeWidth={5} />
          {[-60, -30, 0, 30, 60].map((lx) => <line key={lx} x1={lx} y1={-62} x2={lx} y2={62} stroke="#8d6e63" strokeWidth={4} />)}
          <ellipse rx={70} ry={52} fill="#7f5539" />
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(${-24 + k * 24} ${-10 + (k % 2) * 18}) rotate(${-30 + k * 30})`}><TopFish i={k} t={f * 0.3} s={0.7} /></g>
          ))}
        </g>
      )}
      {/* the pool inside the wall keeps water once the wall is built */}
      <path d={`M ${cx - R - 20} ${SHORE + 24} A ${R + 20} ${R + 20} 0 0 1 ${cx + R + 20} ${SHORE + 24} Z`} fill="#d4b483" opacity={0.7 * poolLevel} />
      <path d={`M ${cx - R} ${SHORE + 10} A ${R} ${R} 0 0 1 ${cx + R} ${SHORE + 10} Z`} fill="url(#tdPool)" opacity={poolLevel} />
      <path d={`M ${cx - R + 40} ${SHORE + 8} Q ${cx} ${SHORE + 30 + Math.sin(f / 20) * 6} ${cx + R - 40} ${SHORE + 8}`} fill="none" stroke="#ffffffaa" strokeWidth={6} strokeLinecap="round" opacity={poolLevel} />
      {/* open sea */}
      <path d={waveD(seaEdge, 10, f / 18)} fill="url(#tdSea)" opacity={0.95} />
      {/* caustic light lines, clipped to water (open sea + pool) */}
      <clipPath id="tdWater">
        <path d={waveD(seaEdge, 10, f / 18)} />
        <path d={`M ${cx - R} ${SHORE} A ${R} ${R} 0 0 1 ${cx + R} ${SHORE} Z`} />
      </clipPath>
      <g opacity={0.25} clipPath="url(#tdWater)">
        {Array.from({ length: 22 }).map((_, k) => {
          const y = top - 420 + k * 56 + Math.sin(f / 30 + k) * 8;
          let d = `M ${cx - 1500} ${y}`;
          for (let x = cx - 1500; x <= cx + 1500; x += 40) d += ` L ${x} ${y + Math.sin(x / 40 + k * 1.3 + f / 14) * 9}`;
          return <path key={k} d={d} fill="none" stroke="#fff" strokeWidth={3} />;
        })}
      </g>
      {/* foam along the waterline */}
      <path d={foamD(seaEdge, 10, f / 18)} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
      <path d={foamD(seaEdge - 26, 8, f / 18 + 1.4)} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      {/* stone wall */}
      {stoneList.slice(0, stoneN).map((st, k) => {
        const under = seaEdge > st.y + st.r * 0.6;
        return (
          <g key={k}>
            <ellipse cx={st.x + 6} cy={st.y + 8} rx={st.r} ry={st.r * 0.85} fill="#00000033" />
            <ellipse cx={st.x} cy={st.y} rx={st.r} ry={st.r * 0.85} fill="url(#tdStone)" stroke={INK} strokeWidth={4} />
            {under && <ellipse cx={st.x} cy={st.y} rx={st.r} ry={st.r * 0.85} fill="#00b4d8" opacity={0.45} />}
            {under && <ellipse cx={st.x} cy={st.y} rx={st.r + 10 + ((f + k * 7) % 40) * 0.6} ry={(st.r + 10 + ((f + k * 7) % 40) * 0.6) * 0.85} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5 * (1 - ((f + k * 7) % 40) / 40)} />}
          </g>
        );
      })}
      {/* fish: swim from open water over the submerged wall into the pool (drawn above the stones) */}
      {Array.from({ length: fish }).map((_, k) => {
        const delay = k * 0.09;
        const p = Math.max(0, Math.min(1, (enter - delay) / (1 - delay)));
        const sx = cx - 600 + rnd(k + 20) * 1200;
        const sy = top - 380 - rnd(k + 30) * 200;
        const hx = cx - 280 + rnd(k + 40) * 560;
        const hy = top + 140 + rnd(k + 60) * 230;
        // bezier from start → over the wall → home, then wander
        const bx = cx + (rnd(k + 70) - 0.5) * 300;
        const by = top - 40;
        const q = p * p * (3 - 2 * p);
        let x = (1 - q) * (1 - q) * sx + 2 * (1 - q) * q * bx + q * q * hx;
        let y = (1 - q) * (1 - q) * sy + 2 * (1 - q) * q * by + q * q * hy;
        const wander = p >= 1 ? 1 : 0;
        x += wander * Math.sin(f / (40 + k * 6) + k) * 90;
        y += wander * Math.sin(f / (55 + k * 5) + k * 2) * 45;
        const dx = p < 1 ? 2 * (1 - q) * (bx - sx) + 2 * q * (hx - bx) : Math.cos(f / (40 + k * 6) + k) * 120 / (40 + k * 6);
        const dy = p < 1 ? 2 * (1 - q) * (by - sy) + 2 * q * (hy - by) : Math.cos(f / (55 + k * 5) + k * 2) * 60 / (55 + k * 5);
        const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
        const visible = y < seaEdge + 10 || (y > top - 20 && Math.hypot(x - cx, y - SHORE) < R - 30);
        return visible ? (
          <g key={k} transform={`translate(${x} ${y}) rotate(${ang})`}>
            <TopFish i={k} t={f} s={1.35} />
          </g>
        ) : null;
      })}
      {/* sparkles on the water */}
      {Array.from({ length: 14 }).map((_, k) => {
        const x = cx - 900 + rnd(k + 80) * 1800;
        const y = top - 350 + rnd(k + 90) * 400;
        const tw = Math.max(0, Math.sin(f / 9 + k * 2));
        return y < seaEdge - 20 ? <path key={k} d={`M ${x} ${y - 12 * tw} L ${x + 4} ${y} L ${x} ${y + 12 * tw} L ${x - 4} ${y} Z M ${x - 12 * tw} ${y} L ${x} ${y - 4} L ${x + 12 * tw} ${y} L ${x} ${y + 4} Z`} fill="#fff" opacity={0.85} /> : null;
      })}
    </g>
  );
};
