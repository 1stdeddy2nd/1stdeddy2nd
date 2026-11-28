/** Island world and props for Kai's survival story. Works in 16:9 and 9:16 (world is 1080 high). */
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INK } from "../components/Person";
import { Fish } from "./sea";

const GOLD = "#ffcf5a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const T = (size: number, color = INK, weight = 900): React.SVGProps<SVGTextElement> => ({ fontFamily: "Inter", fontWeight: weight, fontSize: size, fill: color, textAnchor: "middle" });

/** Beach x positions: sea on the left, sand in the middle, jungle on the right. */
export const ISLE = { shore: 900, highTide: 1350, camp: 1650, jungle: 2300, ground: 1000 };

const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const PalmTree: React.FC<{ x: number; y?: number; s?: number; coconuts?: number; night?: boolean }> = ({ x, y = 760, s = 1, coconuts = 3, night }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 40 + x) * 3;
  const leaf = night ? "#2d6a4f" : "#57cc99";
  const leafDark = night ? "#1b4332" : "#38a3a5";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* trunk made of stacked segments */}
      {Array.from({ length: 9 }).map((_, i) => {
        const t0 = i / 9;
        const t1 = (i + 1) / 9;
        const px = (t: number) => -10 + Math.sin(t * 1.6) * 50 * t;
        const w0 = 24 - t0 * 8;
        const w1 = 24 - t1 * 8;
        return (
          <path
            key={i}
            d={`M ${px(t0) - w0} ${-t0 * 440} L ${px(t1) - w1 - 4} ${-t1 * 440} L ${px(t1) + w1 + 4} ${-t1 * 440} L ${px(t0) + w0} ${-t0 * 440} Z`}
            fill={i % 2 ? "#a47148" : "#b5835a"}
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        );
      })}
      <g transform={`translate(${-10 + Math.sin(1.6) * 50} -440) rotate(${sway})`}>
        {[-165, -125, -80, -30, 15, 60, 105, 150].map((a, i) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M 0 0 Q 100 -70 220 10 Q 190 20 170 14 Q 120 -20 0 0 Z" fill={i % 2 ? leaf : leafDark} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M 0 0 Q 100 -55 200 8" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
            {[50, 90, 130, 170].map((d) => (
              <line key={d} x1={d} y1={-(d < 110 ? d * 0.45 : 50 - (d - 110) * 0.6)} x2={d + 14} y2={-(d < 110 ? d * 0.45 : 50 - (d - 110) * 0.6) + 26} stroke={INK} strokeWidth={2.5} opacity={0.35} />
            ))}
          </g>
        ))}
        {Array.from({ length: coconuts }).map((_, i) => (
          <g key={i}>
            <circle cx={-22 + i * 24} cy={20 + (i % 2) * 12} r={21} fill="#7f5539" stroke={INK} strokeWidth={4} />
            <circle cx={-28 + i * 24} cy={13 + (i % 2) * 12} r={6} fill="#ffffff44" />
          </g>
        ))}
      </g>
    </g>
  );
};

const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 0.95 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={120} ry={44} fill="#fff" />
    <circle cx={-50} cy={-20} r={48} fill="#fff" />
    <circle cx={20} cy={-38} r={62} fill="#fff" />
    <circle cx={80} cy={-12} r={42} fill="#fff" />
  </g>
);

const Gull: React.FC<{ x: number; y: number; t: number; s?: number; dark?: boolean }> = ({ x, y, t, s = 1, dark }) => {
  const flap = Math.sin(t / 4);
  const wy = -flap * 26;
  const body = dark ? "#2b2d42" : "#fff";
  const wing = dark ? "#2b2d42" : "#dee2e6";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -4 0 Q -30 ${wy - 10} -62 ${wy + 4} L -50 ${wy + 10} Q -26 ${wy + 6} -4 8 Z`} fill={wing} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d={`M 4 0 Q 30 ${wy - 10} 62 ${wy + 4} L 50 ${wy + 10} Q 26 ${wy + 6} 4 8 Z`} fill={wing} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d={`M -60 ${wy + 4} L -50 ${wy + 10} M 60 ${wy + 4} L 50 ${wy + 10}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={0} cy={4} rx={16} ry={9} fill={body} stroke={INK} strokeWidth={3.5} />
      <path d="M 14 2 L 24 5 L 14 8 Z" fill="#ffb703" stroke={INK} strokeWidth={2} />
    </g>
  );
};

/** Twinkling 4-point glints on the water. */
const Glints: React.FC<{ f: number; color: string; cx: number; spread: number; n: number; seed: number }> = ({ f, color, cx, spread, n, seed }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = cx + (rnd(i + seed) - 0.5) * spread;
      const y = 585 + rnd(i + seed + 40) * 160;
      const tw = Math.max(0, Math.sin(f / 7 + i * 1.9));
      const r = (12 + rnd(i + seed + 80) * 14) * tw;
      return tw > 0.05 ? <path key={i} d={`M ${x} ${y - r} L ${x + r * 0.22} ${y} L ${x} ${y + r} L ${x - r * 0.22} ${y} Z M ${x - r} ${y} L ${x} ${y - r * 0.22} L ${x + r} ${y} L ${x} ${y + r * 0.22} Z`} fill={color} opacity={0.9} /> : null;
    })}
  </g>
);

/** A fish leaping out of the sea every few seconds. */
const JumpingFish: React.FC<{ f: number }> = ({ f }) => {
  // rare and varied: a slot every ~6 s, most slots empty, never in a shot's first seconds
  const period = 360;
  const k = Math.floor(f / period);
  if (k === 0 || rnd(k * 7 + 1) > 0.45) return null;
  const start = 40 + rnd(k * 7 + 2) * 200;
  const dur = 38 + rnd(k * 7 + 3) * 26;
  const p = ((f % period) - start) / dur;
  if (p < 0 || p > 2) return null;
  const dir = rnd(k * 7 + 4) > 0.5 ? 1 : -1;
  const x0 = 150 + rnd(k * 7 + 5) * 900;
  const y0 = 620 + rnd(k * 7 + 6) * 90;
  const sc = 0.55 + rnd(k * 7 + 8) * 0.5;
  const h = 70 + rnd(k * 7 + 9) * 90;
  const len = 90 + rnd(k * 7 + 10) * 90;
  const col = ["#90e0ef", "#ffd166", "#c0c0c0"][Math.floor(rnd(k * 7 + 11) * 3)];
  if (p > 1) {
    const q = p - 1;
    return <ellipse cx={x0 + dir * len} cy={y0} rx={(20 + q * 50) * sc} ry={(5 + q * 8) * sc} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - q} />;
  }
  const x = x0 + dir * p * len;
  const y = y0 - Math.sin(p * Math.PI) * h;
  const ang = Math.cos(p * Math.PI) * -50 * dir;
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${sc * dir} ${sc})`}>
        <path d="M -30 0 Q -6 -16 26 -8 Q 38 0 26 8 Q -6 16 -30 0 Z" fill={col} stroke={INK} strokeWidth={4} />
        <path d="M -28 0 L -48 -14 L -48 14 Z" fill="#48cae4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {p < 0.2 && <ellipse cx={x0} cy={y0} rx={30 * sc} ry={6 * sc} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - p * 5} />}
    </g>
  );
};

const Hibiscus: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={0} cy={-14} rx={11} ry={15} fill="#ef476f" stroke={INK} strokeWidth={2.5} transform={`rotate(${a})`} />
    ))}
    <circle r={6} fill="#ffd166" stroke={INK} strokeWidth={2} />
  </g>
);

const GrassTuft: React.FC<{ x: number; y: number; t: number; s?: number; color: string }> = ({ x, y, t, s = 1, color }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-18, -8, 2, 12, 20].map((dx, i) => (
      <path key={i} d={`M ${dx} 0 Q ${dx + Math.sin(t / 25 + i) * 6} -30 ${dx + (i - 2) * 9 + Math.sin(t / 20 + i) * 8} -${50 + (i % 3) * 14}`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

const Crab: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y}) scale(0.9)`}>
    {[-1, 1].map((sd) => [0, 1, 2].map((l) => (
      <line key={`${sd}${l}`} x1={sd * 18} y1={-6 + l * 6} x2={sd * (36 + Math.abs(Math.sin(t / 3 + l)) * 6)} y2={6 + l * 6} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    )))}
    <ellipse rx={26} ry={16} fill="#e63946" stroke={INK} strokeWidth={4} />
    <line x1={-8} y1={-14} x2={-10} y2={-28} stroke={INK} strokeWidth={3} />
    <line x1={8} y1={-14} x2={10} y2={-28} stroke={INK} strokeWidth={3} />
    <circle cx={-10} cy={-30} r={5} fill="#fff" stroke={INK} strokeWidth={2} />
    <circle cx={10} cy={-30} r={5} fill="#fff" stroke={INK} strokeWidth={2} />
    <path d={`M -24 -8 q -18 ${-14 - Math.sin(t / 5) * 4} -26 4 M 24 -8 q 18 ${-14 - Math.cos(t / 5) * 4} 26 4`} fill="#e63946" stroke={INK} strokeWidth={4} />
  </g>
);

/** Side-view island. `tide` 0..1 moves the sea up the beach. */
export const Island: React.FC<{ night?: boolean; tide?: number; stormy?: boolean; seaweedLine?: boolean; sunset?: boolean }> = ({ night, tide = 0.2, stormy, seaweedLine = true, sunset }) => {
  const f = useCurrentFrame();
  const swash = Math.sin(f / 30) * 26;
  const waterEdge = ISLE.shore + tide * 600 + swash;
  const skyTop = night ? "#0b132b" : stormy ? "#4a5568" : sunset ? "#5e548e" : "#3fb4e5";
  const skyBot = night ? "#1c2541" : stormy ? "#8d99ae" : sunset ? "#ff9e6d" : "#d8f3ff";
  const seaFar = night ? "#14315a" : stormy ? "#3d5a80" : sunset ? "#4a4e8c" : "#0096c7";
  const seaNear = night ? "#1d3557" : stormy ? "#4f6d8f" : sunset ? "#6d6ea8" : "#00b4d8";
  const sand = night ? "#b5a27a" : sunset ? "#f2b880" : "#f4d58d";
  const wet = night ? "#9c8a62" : sunset ? "#d9976a" : "#dcbc74";
  // Natural shoreline seen from the side: it runs from the bottom-left, curves, and recedes toward the horizon.
  const shoreX = (y: number) => waterEdge - 0.25 * (y - 1000) + 470 * Math.exp(-(y - 712) / 80);
  const wig = (y: number) => Math.sin(y / 40 + f / 12) * 12 * Math.min(1, (y - 712) / 120);
  const ys: number[] = [];
  for (let y = 712; y <= 1500; y += 16) ys.push(y);
  const curve = ys.map((y) => `${shoreX(y) + wig(y)} ${y}`);
  let edge = `M -4000 712 L ${curve[0]}`;
  curve.forEach((c) => (edge += ` L ${c}`));
  edge += ` L -4000 1500 Z`;
  let foam = `M ${curve[2]}`;
  curve.slice(2).forEach((c) => (foam += ` L ${c}`));
  let sandD = `M ${shoreX(712)} 712 Q ${ISLE.shore + 900} 700 ${ISLE.jungle} 690 L 6000 690 L 6000 3000 L ${shoreX(1500)} 3000`;
  [...ys].reverse().forEach((y) => (sandD += ` L ${shoreX(y) - 4} ${y}`));
  sandD += " Z";
  let wetD = `M ${shoreX(730)} 730`;
  ys.filter((y) => y >= 730).forEach((y) => (wetD += ` L ${shoreX(y) + 40 + 30 * Math.min(1, (y - 712) / 200)} ${y}`));
  [...ys].reverse().filter((y) => y >= 730).forEach((y) => (wetD += ` L ${shoreX(y) - 4} ${y}`));
  wetD += " Z";
  return (
    <g>
      <defs>
        <linearGradient id="isleSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyTop} />
          <stop offset="1" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id="isleShallow" x1="0" y1="712" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={seaNear} stopOpacity={0} />
          <stop offset="1" stopColor={seaNear} stopOpacity={0.95} />
        </linearGradient>
        <linearGradient id="isleSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={seaFar} />
          <stop offset="1" stopColor={seaNear} />
        </linearGradient>
      </defs>
      <rect x={-4000} y={-3000} width={10000} height={3600} fill="url(#isleSky)" />
      {night ? (
        <>
          {Array.from({ length: 70 }).map((_, i) => (
            <circle key={i} cx={rnd(i) * 3400 - 500} cy={rnd(i + 99) * 520 - 40} r={1.5 + rnd(i + 7) * 2.5} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 25 + i))} />
          ))}
          <circle cx={500} cy={150} r={90} fill="#fff6d5" opacity={0.15} />
          <circle cx={500} cy={150} r={58} fill="#fff6d5" />
          <circle cx={520} cy={140} r={12} fill="#e9e3c6" />
        </>
      ) : sunset ? (
        <>
          <circle cx={600} cy={540} r={260} fill="#ffb26b" opacity={0.25} />
          <circle cx={600} cy={540} r={150} fill="#ffd166" opacity={0.35} />
          <circle cx={600} cy={555} r={95} fill="#ff7b39" />
        </>
      ) : !stormy ? (
        <>
          <circle cx={500} cy={170} r={150} fill="#fff3b0" opacity={0.25} />
          <circle cx={500} cy={170} r={82} fill="#fff3b0" />
        </>
      ) : null}
      {/* drifting clouds */}
      {!night &&
        [0, 1, 2, 3].map((i) => (
          <Cloud key={i} x={((i * 760 + f * (0.4 + i * 0.12)) % 3600) - 700} y={90 + (i % 2) * 110} s={0.8 + (i % 3) * 0.25} o={stormy ? 0.55 : sunset ? 0.5 : 0.92} />
        ))}
      {/* seagulls */}
      {!night &&
        !stormy &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <Gull key={i} x={((f * (1.6 + (i % 3) * 0.5) + i * 260) % 3400) - 700} y={200 + (i % 3) * 60 + Math.sin(f / 30 + i) * 20} t={f + i * 7} s={0.9 - (i % 3) * 0.2} dark={sunset} />
        ))}
      {/* sea + distant islands */}
      <rect x={-4000} y={560} width={10000} height={2500} fill="url(#isleSea)" />
      <path d="M -300 562 Q -150 500 40 562 Z M 2600 562 Q 2800 480 3050 562 Z" fill={night ? "#16324f" : "#5aa9c5"} opacity={0.8} />
      {/* shimmer + sun/moon reflection */}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = ((rnd(i) * 3600 + f * (0.5 + rnd(i + 3))) % 3600) - 800;
        const y = 590 + rnd(i + 5) * 300;
        return <line key={i} x1={x} y1={y} x2={x + 40 + rnd(i + 9) * 50} y2={y} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.25 + 0.25 * Math.sin(f / 12 + i)} />;
      })}
      {!stormy &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={i} cx={(sunset ? 600 : 500) + Math.sin(f / 10 + i) * 10} cy={600 + i * 26} rx={(sunset ? 120 : 70) - i * 8} ry={sunset ? 7 : 5} fill={night ? "#fff6d5" : sunset ? "#ff9e5e" : "#fff3b0"} opacity={(sunset ? 0.9 : 0.6) - i * 0.07} />
        ))}
      {!night && !stormy && <Glints f={f} color={sunset ? "#ffe8c2" : "#ffffff"} cx={sunset ? 600 : 700} spread={sunset ? 700 : 2200} n={sunset ? 14 : 22} seed={7} />}
      {night && <Glints f={f} color="#fff6d5" cx={500} spread={400} n={8} seed={3} />}
      {!stormy && <JumpingFish f={f} />}
      {/* sand, texture, wet band */}
      <path d={sandD} fill={sand} />
      {Array.from({ length: 120 }).map((_, i) => (
        <circle key={i} cx={ISLE.shore - 300 + rnd(i + 200) * 2600} cy={720 + rnd(i + 300) * 420} r={2 + rnd(i + 400) * 3} fill={night ? "#8f7d55" : "#d9b77a"} opacity={0.7} />
      ))}
      <path d={wetD} fill={wet} opacity={0.75} />
      {/* seaweed/debris line = where the last high tide reached */}
      {seaweedLine &&
        Array.from({ length: 18 }).map((_, i) => (
          <g key={i}>
            <path d={`M ${ISLE.highTide - 40 + rnd(i + 500) * 80} ${725 + i * 22} q 14 -12 28 0 q 10 8 20 0`} stroke="#606c38" strokeWidth={7} fill="none" strokeLinecap="round" />
            {i % 4 === 0 && <rect x={ISLE.highTide - 20 + rnd(i + 600) * 60} y={730 + i * 22} width={22} height={8} rx={3} fill="#8d6e63" transform={`rotate(${rnd(i) * 60 - 30} ${ISLE.highTide} ${730 + i * 22})`} />}
          </g>
        ))}
      {/* the sea washing up the sand, with foam */}
      <path d={edge} fill="url(#isleShallow)" />
      <path d={foam} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.9} />
      <path d={foam} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} transform="translate(-36 6)" />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = waterEdge - 200 - ((i * 233 + f * 2.5) % 2600);
        return <path key={i} d={`M ${x} ${790 + (i % 5) * 70} q 30 -12 60 0 q 30 12 60 0`} stroke="#caf0f8" strokeWidth={5} fill="none" opacity={0.6} />;
      })}
      {/* island interior hills behind the jungle */}
      <path d="M 1950 700 Q 2250 260 2650 330 Q 2950 220 3300 420 Q 3600 560 3800 700 Z" fill={night ? "#0b2a1c" : sunset ? "#3a5a40" : "#3d8b5a"} opacity={0.9} />
      <path d="M 2350 700 Q 2700 400 3100 470 Q 3400 520 3700 700 Z" fill={night ? "#0f3324" : sunset ? "#4f7a52" : "#52a36d"} opacity={0.9} />
      {/* jungle: back layer, then front layer */}
      {[2150, 2400, 2650, 2900].map((x, i) => (
        <ellipse key={`b${x}`} cx={x + 60} cy={520 - (i % 2) * 50} rx={230} ry={200} fill={night ? "#10301f" : "#1b7a50"} stroke={INK} strokeWidth={6} />
      ))}
      {[2200, 2380, 2560, 2740, 2920].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={630 - (i % 2) * 30} rx={180} ry={130} fill={night ? "#1b4332" : "#2d9d6a"} stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${x - 90 + k * 70} ${600 - (i % 2) * 30} q 20 -30 40 0`} fill="none" stroke={night ? "#2d6a4f" : "#52b788"} strokeWidth={6} strokeLinecap="round" />
          ))}
        </g>
      ))}
      <PalmTree x={2780} y={690} s={0.75} coconuts={1} night={night} />
      <PalmTree x={2050} coconuts={3} night={night} />
      <PalmTree x={2480} y={700} s={0.9} coconuts={2} night={night} />
      {!night && [[2230, 600], [2420, 560], [2610, 610], [2820, 590], [2330, 650]].map(([hx, hy], i) => <Hibiscus key={i} x={hx} y={hy} s={0.9 + (i % 2) * 0.3} />)}
      {[1960, 2140, 2320, 2500, 2700, 2900, 1880].map((gx, i) => (
        <GrassTuft key={i} x={gx} y={735 + (i % 3) * 12} t={f + i * 9} s={0.9 + (i % 2) * 0.3} color={night ? "#2d6a4f" : sunset ? "#6a994e" : "#74c69d"} />
      ))}
      {/* driftwood, shells, starfish */}
      <g transform="translate(1720 800) rotate(-6)">
        <path d="M -110 0 Q 0 -22 110 -4 L 112 14 Q 0 0 -110 18 Z" fill="#c8a27a" stroke={INK} strokeWidth={5} />
        <path d="M -60 4 L -20 2 M 20 2 L 70 6" stroke="#8d6e63" strokeWidth={3} />
        <path d="M 60 -6 L 86 -34" stroke="#c8a27a" strokeWidth={10} strokeLinecap="round" />
      </g>
      {[[1500, 905, 0], [2150, 980, 1], [1300, 1040, 2]].map(([sx, sy, k]) => (
        <g key={`sh${k}`} transform={`translate(${sx} ${sy}) rotate(${k * 40 - 20})`}>
          <path d="M 0 -16 Q 16 -4 12 12 L -12 12 Q -16 -4 0 -16 Z" fill={["#ffe5ec", "#ffd6a5", "#f8edeb"][k]} stroke={INK} strokeWidth={2.5} />
        </g>
      ))}
      <path transform="translate(1950 930) rotate(20)" d="M 0 -22 L 6 -7 L 22 -7 L 9 3 L 14 20 L 0 10 L -14 20 L -9 3 L -22 -7 L -6 -7 Z" fill="#f4a261" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {!stormy && <Crab x={2200 + Math.sin(f / 90) * 160} y={890} t={f} />}
      {/* rocks */}
      <ellipse cx={1900} cy={760} rx={70} ry={30} fill="#adb5bd" stroke={INK} strokeWidth={5} />
      <ellipse cx={1885} cy={750} rx={30} ry={10} fill="#ffffff55" />
      {stormy &&
        Array.from({ length: 80 }).map((_, i) => {
          const x = ((i * 131) % 3200) - 200;
          const y = ((i * 97 + f * 24) % 1100) - 50;
          return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 40} stroke="#caf0f8" strokeWidth={4} opacity={0.7} />;
        })}
    </g>
  );
};

/** Lean-to shelter seen from the side: a front post, a roof sloping down to the ground, overlapping fronds, a dark inside and a leaf bed. */
export const Shelter: React.FC<{ x: number; y?: number; build?: number; s?: number; flip?: boolean }> = ({ x, y = 760, build = 1, s = 2.0, flip = false }) => {
  const b = Math.max(0, Math.min(1, build));
  const show = (t: number) => (b >= t ? 1 : 0);
  const top = { x: -130, y: -210 };
  const foot = { x: 190, y: 0 };
  const ang = (Math.atan2(foot.y - top.y, foot.x - top.x) * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={30} cy={4} rx={210} ry={18} fill="#00000026" />
      {/* dark inside */}
      <path d={`M ${top.x} ${top.y} L ${foot.x} ${foot.y} L ${top.x} 0 Z`} fill="#3d2a1e" opacity={0.85 * show(0.5)} />
      {/* leaf bed */}
      <path d="M -150 -2 Q 0 -30 150 -2 Z" fill="#b5835a" stroke={INK} strokeWidth={3} opacity={show(0.95)} />
      {/* front post + ridge stick */}
      <line x1={top.x} y1={0} x2={top.x} y2={top.y - 10} stroke="#7f5539" strokeWidth={14} strokeLinecap="round" opacity={show(0.01)} />
      <line x1={top.x - 20} y1={top.y} x2={foot.x + 10} y2={foot.y + 4} stroke="#6f4518" strokeWidth={12} strokeLinecap="round" opacity={show(0.15)} />
      {/* fronds layered along the roof in two rows, from the bottom up */}
      {[1, 0].map((row) =>
        Array.from({ length: 9 }).map((_, k) => {
          const t = 1 - (k + row * 0.5) / 9;
          const px = top.x + (foot.x - top.x) * t;
          const py = top.y + (foot.y - top.y) * t - row * 16;
          return (
            <g key={`${row}-${k}`} transform={`translate(${px} ${py}) rotate(${ang - 8})`} opacity={show(0.3 + k * 0.06)}>
              <path d="M -20 4 q 50 -58 150 -24 q -56 22 -150 24 Z" fill={(k + row) % 2 ? "#52b788" : "#40916c"} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
              <path d="M -14 2 q 54 -42 136 -22" fill="none" stroke={INK} strokeWidth={2} opacity={0.4} />
              {[20, 50, 80, 105].map((d) => (
                <line key={d} x1={d} y1={-14 - d * 0.1} x2={d + 12} y2={4} stroke={INK} strokeWidth={1.8} opacity={0.3} />
              ))}
            </g>
          );
        })
      )}
    </g>
  );
};

/**
 * Foreground flood water: drawn AFTER the shelter and actors, so the sea covers their lower parts.
 * `level` is the water surface height (world y); waves roll in from the left.
 */
export const FloodFront: React.FC<{ level?: number; toX?: number; night?: boolean }> = ({ level = 930, toX = 1800, night = true }) => {
  const f = useCurrentFrame();
  const col = night ? "#1d4e89" : "#00b4d8";
  let surf = `M -4000 ${level}`;
  for (let x = -4000; x <= toX; x += 30) surf += ` L ${x} ${level + Math.sin(x / 45 + f / 7) * 10 + Math.sin(x / 17 - f / 5) * 4}`;
  const edge = toX + Math.sin(f / 14) * 40;
  return (
    <g>
      <path d={`${surf} L ${edge} ${level + 20} Q ${edge + 60} ${level + 80} ${edge} 3000 L -4000 3000 Z`} fill={col} opacity={0.82} />
      <path d={surf} fill="none" stroke="#e0fbfc" strokeWidth={8} opacity={0.9} />
      {/* rolling wave crests */}
      {Array.from({ length: 6 }).map((_, i) => {
        const x = ((f * 6 + i * 420) % 3000) - 1200;
        return x < toX - 80 ? <path key={i} d={`M ${x} ${level + 6} q 50 -46 110 -14 q -40 0 -50 18`} fill="#e0fbfc" stroke={INK} strokeWidth={3} opacity={0.85} /> : null;
      })}
      {/* splashes */}
      {Array.from({ length: 16 }).map((_, i) => {
        const p = ((f * 1.6 + i * 23) % 60) / 60;
        const x = 700 + ((i * 97) % 1100);
        return x < toX ? <circle key={`s${i}`} cx={x + Math.sin(i) * 20} cy={level - Math.sin(p * Math.PI) * 70} r={6 + (i % 3) * 3} fill="#e0fbfc" opacity={1 - p} /> : null;
      })}
    </g>
  );
};

/** A big boulder to sit or stand on. */
export const Boulder: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = 1000, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 0 Q -180 -90 -90 -120 Q 0 -150 90 -118 Q 180 -90 170 0 Z" fill="#8d99ae" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -110 -90 Q -40 -128 40 -112" fill="none" stroke="#ffffff55" strokeWidth={14} strokeLinecap="round" />
  </g>
);

/** An old plastic bottle with a leaf funnel, filling up with rain. */
export const RainBottle: React.FC<{ x: number; y?: number; dur: number; s?: number }> = ({ x, y = 1000, dur, s = 1.3 }) => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [5, dur - 5], [0.06, 0.85], clamp);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* drops falling into the funnel */}
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ((f * 2 + i * 21) % 60) / 60;
        return <path key={i} d={`M ${-50 + i * 20} ${-420 + p * 170} q 6 10 0 16 q -6 -6 0 -16`} fill="#90e0ef" stroke={INK} strokeWidth={2} opacity={p < 0.95 ? 1 : 0} />;
      })}
      {/* leaf funnel */}
      <path d="M -95 -250 Q 0 -300 95 -250 L 14 -178 L -14 -178 Z" fill="#52b788" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -70 -252 Q 0 -275 70 -252" fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
      {/* bottle */}
      <rect x={-14} y={-185} width={28} height={30} rx={6} fill="#caf0f8" stroke={INK} strokeWidth={4} />
      <path d="M -14 -160 Q -46 -150 -46 -110 L -46 -12 Q -46 0 -32 0 L 32 0 Q 46 0 46 -12 L 46 -110 Q 46 -150 14 -160 Z" fill="#e0fbfc" opacity={0.55} />
      <clipPath id="rbClip">
        <path d="M -14 -160 Q -46 -150 -46 -110 L -46 -12 Q -46 0 -32 0 L 32 0 Q 46 0 46 -12 L 46 -110 Q 46 -150 14 -160 Z" />
      </clipPath>
      <g clipPath="url(#rbClip)">
        <rect x={-50} y={-150 * lvl - 4} width={100} height={170} fill="#4cc9f0" />
        <path d={`M -50 ${-150 * lvl - 4} q 25 ${-6 + Math.sin(f / 4) * 4} 50 0 t 50 0`} fill="#90e0ef" />
      </g>
      <path d="M -14 -160 Q -46 -150 -46 -110 L -46 -12 Q -46 0 -32 0 L 32 0 Q 46 0 46 -12 L 46 -110 Q 46 -150 14 -160 Z" fill="none" stroke={INK} strokeWidth={5} />
      <path d="M -30 -120 L -30 -40" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      <rect x={-46} y={-95} width={92} height={30} fill="#e63946" opacity={0.8} />
    </g>
  );
};

/** A green coconut cracked open on a rock (no straw on a desert island), tipped to Kai's mouth. Actor-relative. */
export const DrinkCoconut: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <g transform="translate(58 -372) rotate(-35)">
        <ellipse cx={0} cy={0} rx={54} ry={48} fill="#80b918" stroke={INK} strokeWidth={5} />
        <path d="M -34 -14 Q -24 16 2 26" fill="none" stroke="#55a630" strokeWidth={6} strokeLinecap="round" />
        {/* jagged hole knocked into the top with a stone */}
        <path d="M -20 -42 L -12 -50 L -4 -43 L 4 -52 L 12 -44 L 20 -49 L 22 -40 Q 0 -32 -20 -42 Z" fill="#f8f9fa" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <ellipse cx={1} cy={-44} rx={11} ry={4} fill="#5c4033" />
      </g>
      {/* a drip escaping at the lip */}
      {(() => {
        const p = (f % 50) / 50;
        return <ellipse cx={36} cy={-400 + p * 70} rx={5} ry={7} fill="#90e0ef" stroke={INK} strokeWidth={2} opacity={1 - p} />;
      })()}
    </g>
  );
};

/** Hand drill: a stick spun between the palms on a wooden board, with a little smoke at the tip. */
export const HandDrill: React.FC<{ x: number; y?: number; smoke?: boolean; s?: number }> = ({ x, y = 1000, smoke = true, s = 1 }) => {
  const f = useCurrentFrame();
  const spin = Math.sin(f / 1.6) * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-90} y={-22} width={180} height={22} rx={6} fill="#a47148" stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-22} r={9} fill="#3d2a1e" />
      <g transform={`rotate(${spin} 0 -22)`}>
        <rect x={-7} y={-250} width={14} height={230} rx={6} fill="#c8a27a" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((k) => <line key={k} x1={-6} y1={-230 + k * 70} x2={6} y2={-218 + k * 70} stroke="#8d6e63" strokeWidth={3} />)}
      </g>
      {smoke &&
        [0, 1, 2].map((k) => {
          const p = ((f * 0.8 + k * 22) % 66) / 66;
          return <circle key={k} cx={14 + p * 30 + Math.sin(f / 7 + k) * 6} cy={-26 - p * 110} r={7 + p * 16} fill="#ced4da" opacity={0.7 * (1 - p)} />;
        })}
      {/* sawdust */}
      {[-30, -12, 16, 34].map((dx, k) => <circle key={k} cx={dx} cy={-4 - (k % 2) * 4} r={4} fill="#6f4518" />)}
    </g>
  );
};

export const Campfire: React.FC<{ x: number; y?: number; smoke?: boolean; s?: number }> = ({ x, y = 760, smoke, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {smoke &&
        Array.from({ length: 10 }).map((_, i) => {
          const p = ((f * 0.6 + i * 12) % 120) / 120;
          return <circle key={i} cx={Math.sin(f / 18 + i) * 30 + p * 60} cy={-80 - p * 700} r={30 + p * 90} fill="#ced4da" opacity={0.75 * (1 - p)} />;
        })}
      <ellipse cx={0} cy={0} rx={320} ry={60} fill="#ffb703" opacity={0.18 + 0.05 * Math.sin(f / 5)} />
      <ellipse cx={0} cy={-80} rx={200} ry={170} fill="#ffb703" opacity={0.12 + 0.05 * Math.sin(f / 5)} />
      <line x1={-70} y1={-6} x2={70} y2={-24} stroke="#6f4518" strokeWidth={18} strokeLinecap="round" />
      <line x1={-70} y1={-24} x2={70} y2={-6} stroke="#7f5539" strokeWidth={18} strokeLinecap="round" />
      <path d={`M -50 -20 Q -60 ${-90 - Math.sin(f / 4) * 14} 0 ${-150 - Math.sin(f / 3) * 16} Q 60 ${-90 - Math.cos(f / 4) * 14} 50 -20 Z`} fill="#fb8500" stroke={INK} strokeWidth={5} />
      <path d={`M -24 -20 Q -26 -60 0 ${-95 - Math.sin(f / 3) * 10} Q 26 -60 24 -20 Z`} fill="#ffd166" />
    </g>
  );
};

/** Opened green coconut. */
export const Coconut: React.FC<{ x: number; y: number; s?: number; open?: boolean; dry?: boolean }> = ({ x, y, s = 1, open, dry }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={60} fill={dry ? "#9c6644" : "#80b918"} stroke={INK} strokeWidth={6} />
    {/* an old fallen coconut: brown husk, fibers pulled loose for tinder */}
    {dry && [-40, -15, 10, 35].map((dx, k) => <path key={k} d={`M ${dx} -50 q ${8 - k * 4} 50 ${dx / 3} 100`} fill="none" stroke="#6f4518" strokeWidth={4} strokeLinecap="round" />)}
    {dry && [0, 1, 2, 3, 4].map((k) => <path key={`f${k}`} d={`M ${50 + k * 6} ${-20 + k * 8} q ${30 + k * 6} ${-10 + k * 4} ${60 + k * 10} ${10 + k * 6}`} fill="none" stroke="#c9a66b" strokeWidth={4} strokeLinecap="round" />)}
    {open && <path d="M -32 -50 L -22 -62 L -10 -52 L 0 -64 L 12 -53 L 24 -62 L 32 -50 Q 0 -36 -32 -50 Z" fill="#f8f9fa" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
    {open && <ellipse cx={0} cy={-52} rx={16} ry={6} fill="#5c4033" />}
    {open && <path d="M 96 40 Q 92 0 128 -6 Q 168 -4 166 40 Z" fill="#8d99ae" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
  </g>
);

/** Side view of the tidal fish trap (used when Kai stands next to it). */
export const FishTrap: React.FC<{ x: number; y?: number; tide: number; fish?: number; stones?: number }> = ({ x, y = 900, tide, fish = 4, stones = 14 }) => {
  const f = useCurrentFrame();
  const water = 70 + tide * 170;
  const n = Math.max(0, Math.min(14, Math.round(stones)));
  let surface = `M -520 ${-water}`;
  for (let xx = -520; xx <= 520; xx += 26) surface += ` L ${xx} ${-water + Math.sin(xx / 30 + f / 9) * 6}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: fish }).map((_, i) => {
        const phase = f / (26 + i * 4) + i * 2;
        const fx = Math.sin(phase) * 200;
        const fy = 40 + (i % 3) * 30 + Math.sin(f / 15 + i) * 6;
        return (
          <g key={i} transform={`translate(${fx} ${fy}) scale(${Math.cos(phase) > 0 ? 1 : -1} 1)`}>
            <Fish i={i} t={f} s={0.95} />
          </g>
        );
      })}
      {Array.from({ length: n }).map((_, i) => {
        const a = Math.PI + (i / 13) * Math.PI;
        const cx = Math.cos(a) * 300;
        const cy = -Math.sin(a) * 90 + 40;
        const r = 40 + rnd(i) * 12;
        return (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.75} fill="#adb5bd" stroke={INK} strokeWidth={5} />
            <ellipse cx={cx - r * 0.3} cy={cy - r * 0.3} rx={r * 0.35} ry={r * 0.2} fill="#ffffff66" />
          </g>
        );
      })}
      <path d={surface} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />
      {Array.from({ length: 5 }).map((_, i) => {
        const p = ((f * 0.8 + i * 30) % 120) / 120;
        return <circle key={i} cx={-200 + i * 100 + Math.sin(f / 10 + i) * 8} cy={100 - p * (100 + water)} r={5 + i % 3} fill="none" stroke="#fff" strokeWidth={2.5} opacity={1 - p} />;
      })}
    </g>
  );
};

export const SOS: React.FC<{ x: number; y?: number; dur?: number; done?: boolean; s?: number }> = ({ x, y = 900, dur = 60, done, s = 1 }) => {
  const f = useCurrentFrame();
  const p = done ? 1 : interpolate(f, [5, dur * 0.8], [0, 1], clamp);
  // S as a line of stones: upper arc then lower arc
  const sPts: [number, number][] = [];
  for (let i = 0; i < 12; i++) { const a = ((-20 - (250 * i) / 11) * Math.PI) / 180; sPts.push([Math.cos(a) * 80, -75 + Math.sin(a) * 80]); }
  for (let i = 1; i < 12; i++) { const a = ((-90 + (290 * i) / 11) * Math.PI) / 180; sPts.push([Math.cos(a) * 80, 85 + Math.sin(a) * 80]); }
  const stones = (dx: number, base: number) =>
    sPts.map(([px, py], i) => {
      const on = p * 3 - base > i / sPts.length;
      return on ? <ellipse key={`${dx}-${i}`} cx={dx + px} cy={py} rx={24 + rnd(i + dx) * 8} ry={20} fill={i % 3 ? "#8d99ae" : "#adb5bd"} stroke={INK} strokeWidth={5} /> : null;
    });
  const logs = Array.from({ length: 10 }).map((_, i) => {
    const a = (i / 10) * Math.PI * 2;
    const on = p * 3 - 1 > i / 10;
    const cx = Math.cos(a) * 95;
    const cy = Math.sin(a) * 150;
    const rot = (Math.atan2(Math.cos(a) * 150, -Math.sin(a) * 95) * 180) / Math.PI;
    return on ? <rect key={`o${i}`} x={cx - 50} y={cy - 14} width={100} height={28} rx={12} fill={i % 2 ? "#a47148" : "#8d6e63"} stroke={INK} strokeWidth={5} transform={`rotate(${rot} ${cx} ${cy})`} /> : null;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.45})`}>
      <g>{stones(-280, 0)}</g>
      <g>{logs}</g>
      <g>{stones(280, 2)}</g>
    </g>
  );
};

export const Ship: React.FC<{ x: number; y?: number; s?: number; moving?: number }> = ({ x, y = 560, s = 1, moving = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x + f * moving} ${y}) scale(${s})`}>
      <path d="M -160 0 L 160 0 L 120 50 L -130 50 Z" fill="#e63946" stroke={INK} strokeWidth={6} />
      <rect x={-90} y={-60} width={140} height={60} fill="#f8f9fa" stroke={INK} strokeWidth={6} />
      <rect x={10} y={-110} width={34} height={50} fill={INK} />
      {Array.from({ length: 4 }).map((_, i) => {
        const p = ((f * 0.5 + i * 20) % 80) / 80;
        return <circle key={i} cx={27 + p * 60} cy={-120 - p * 120} r={14 + p * 30} fill="#adb5bd" opacity={1 - p} />;
      })}
    </g>
  );
};

/** Three fires in a triangle: the internationally recognized distress signal. */
export const ThreeFires: React.FC<{ x: number; y?: number }> = ({ x, y = 840 }) => (
  <g>
    <Campfire x={x - 220} y={y} smoke s={0.8} />
    <Campfire x={x + 220} y={y} smoke s={0.8} />
    <Campfire x={x} y={y - 90} smoke s={0.8} />
  </g>
);

export const DayCounter: React.FC<{ x: number; y: number; day: number; to?: number; dur?: number }> = ({ x, y, day, to, dur = 60 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = to === undefined ? day : Math.round(interpolate(f, [5, dur * 0.8], [day, to], clamp));
  const p = spring({ frame: f, fps, config: { damping: 12 } });
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-140} y={-80} width={280} height={160} rx={22} fill="#fff" stroke={INK} strokeWidth={7} />
      <rect x={-140} y={-80} width={280} height={50} rx={22} fill="#e63946" stroke={INK} strokeWidth={7} />
      <text {...T(32, "#fff")} y={-44}>DAY</text>
      <text {...T(88, INK)} y={60}>{v}</text>
    </g>
  );
};

/** Tally marks scratched on a tree trunk. */
export const Tally: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }).map((_, i) => {
      const group = Math.floor(i / 5);
      const k = i % 5;
      const gx = group * 70;
      return k < 4 ? <line key={i} x1={gx + k * 12} y1={0} x2={gx + k * 12} y2={50} stroke={INK} strokeWidth={5} /> : <line key={i} x1={gx - 6} y1={40} x2={gx + 46} y2={8} stroke={INK} strokeWidth={5} />;
    })}
  </g>
);
