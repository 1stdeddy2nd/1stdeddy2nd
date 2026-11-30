/**
 * New characters for the absurd Shorts pack 2, in the same premium flat style as the Animal Olympics.
 * Units are px unless noted; M = px per metre for true-scale pieces.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { SCALE, GROUND } from "../flatstyle";
import { band, smooth, type V } from "../../long/olympics-chars";

const M = SCALE;

/* ---------------- tiny chihuahua for piles and crowds ---------------- */
export const MiniChi: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => {
  const c = k % 3 === 0 ? "#e0a96d" : k % 3 === 1 ? "#d4975a" : "#efc28e";
  const flip = k % 2 ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      <ellipse cx={0} cy={-14} rx={20} ry={12} fill={c} />
      <circle cx={16} cy={-26} r={11} fill={c} />
      <path d="M 9 -33 L 5 -52 L 16 -36 Z" fill={c} />
      <path d="M 21 -35 L 28 -52 L 26 -33 Z" fill={c} />
      <path d="M 11 -36 L 9 -47 L 15 -38 Z" fill="#f4b6a8" />
      <circle cx={21} cy={-28} r={3.2} fill="#1d1d24" />
      <circle cx={22} cy={-29} r={1} fill="#fff" />
      <circle cx={27} cy={-23} r={2} fill="#1d1d24" />
      <rect x={-14} y={-6} width={4} height={8} rx={2} fill={c} />
      <rect x={8} y={-6} width={4} height={8} rx={2} fill={c} />
    </g>
  );
};

/** A heap of n tiny chihuahuas (drawn up to `cap`), base centred on (x, y), base width w. */
export const ChiPile: React.FC<{ x: number; y: number; n: number; w: number; s?: number; cap?: number }> = ({ x, y, n, w, s = 1, cap = 220 }) => {
  const m = Math.min(n, cap);
  const per = Math.max(1, Math.floor(w / (34 * s)));
  const items: [number, number, number][] = [];
  let row = 0;
  let left = m;
  let idx = 0;
  while (left > 0) {
    const inRow = Math.max(1, per - row);
    const cnt = Math.min(inRow, left);
    for (let i = 0; i < cnt; i++) {
      const xx = (i - (cnt - 1) / 2) * 34 * s + Math.sin(idx * 7.3) * 4 * s;
      items.push([xx, -row * 24 * s, idx]);
      idx++;
    }
    left -= cnt;
    row++;
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      {items.map(([xx, yy, k]) => <MiniChi key={k} x={xx} y={yy} s={s} k={k} />)}
    </g>
  );
};

/* ---------------- balance scale ---------------- */
/** Giant balance: tilt in degrees (+ = left side down). Children render on the two pans via left/right render props. */
export const Balance: React.FC<{ x: number; y: number; arm: number; tilt: number; left: React.ReactNode; right: React.ReactNode }> = ({ x, y, arm, tilt, left, right }) => {
  const r = (tilt * Math.PI) / 180;
  const lx = -Math.cos(r) * arm;
  const ly = Math.sin(r) * arm;
  const rx = Math.cos(r) * arm;
  const ry = -Math.sin(r) * arm;
  const postH = 320;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M -120 0 L 120 0 L 40 ${-postH} L -40 ${-postH} Z`} fill="#495057" />
      <rect x={-140} y={-20} width={280} height={24} rx={8} fill="#343a40" />
      <g transform={`translate(0 ${-postH})`}>
        <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke="#6c757d" strokeWidth={26} strokeLinecap="round" />
        <circle r={26} fill="#ffd36e" stroke="#343a40" strokeWidth={8} />
        {[[lx, ly, left], [rx, ry, right]].map(([px, py, node], i) => (
          <g key={i} transform={`translate(${px as number} ${py as number})`}>
            <path d="M 0 0 L -150 150 M 0 0 L 150 150" stroke="#adb5bd" strokeWidth={6} />
            <path d="M -190 150 L 190 150 L 160 185 L -160 185 Z" fill="#c9ccd1" />
            <g transform="translate(0 150)">{node as React.ReactNode}</g>
          </g>
        ))}
      </g>
    </g>
  );
};

/* ---------------- blue whale ---------------- */
export const BlueWhale: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 18) * 0.04;
  const body: V[] = [[-1.0, 0.02 + sw], [-0.82, 0.08], [-0.5, 0.14], [-0.1, 0.17], [0.3, 0.16], [0.62, 0.13], [0.8, 0.08], [0.86, 0.03], [0.84, -0.03], [0.7, -0.08], [0.4, -0.13], [0.0, -0.12], [-0.4, -0.08], [-0.82, -0.04], [-1.0, -0.01 + sw]];
  const S = (v: V): V => [v[0], v[1]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={smooth(body.map(S))} fill="#5b7fa6" />
      <path d={smooth([[0.84, -0.03], [0.6, -0.09], [0.2, -0.12], [-0.2, -0.1], [-0.2, -0.06], [0.2, -0.07], [0.6, -0.05]])} fill="#9fb8d1" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={band([[0.78 - i * 0.04, -0.03 - i * 0.002], [0.3 - i * 0.02, -0.1 + i * 0.004]], [0.002, 0.002], [0.002, 0.002], 3)} fill="#7f9cbd" />)}
      {Array.from({ length: 22 }).map((_, i) => <ellipse key={`m${i}`} cx={(-0.8 + ((i * 37) % 100) / 60) * M} cy={-(0.02 + ((i * 53) % 100) / 900) * M} rx={0.02 * M} ry={0.01 * M} fill="#4a6c92" opacity={0.6} />)}
      <path d={`M ${-0.6 * M} ${-0.14 * M} l ${0.06 * M} ${-0.05 * M} l ${0.04 * M} ${0.04 * M} Z`} fill="#4a6c92" />
      <path d={smooth([[0.35, -0.08], [0.2, -0.22], [0.15, -0.21], [0.27, -0.08]])} fill="#4a6c92" />
      <g transform={`translate(${-1.0 * M} ${-(0.01 + sw) * M}) rotate(${sw * 300})`}>
        <path d={`M 0 0 C ${-0.06 * M} ${-0.03 * M} ${-0.14 * M} ${-0.12 * M} ${-0.18 * M} ${-0.1 * M} C ${-0.12 * M} ${-0.02 * M} ${-0.12 * M} ${0.02 * M} ${-0.18 * M} ${0.1 * M} C ${-0.14 * M} ${0.12 * M} ${-0.06 * M} ${0.03 * M} 0 0 Z`} fill="#4a6c92" />
      </g>
      <circle cx={0.62 * M} cy={-0.02 * M} r={0.012 * M} fill="#14101f" />
    </g>
  );
};

/* ---------------- snake (front close-up) ---------------- */
/** Green tree python facing the camera, coiled; `tongue` flicks. Size ~520 px wide at s = 1. */
export const SnakeFace: React.FC<{ x: number; y: number; s?: number; glare?: number }> = ({ x, y, s = 1, glare = 0 }) => {
  const f = useCurrentFrame();
  const flick = Math.max(0, Math.sin(f / 7)) > 0.85;
  const col = "#3e9b4f";
  const dark = "#2a7039";
  const light = "#7fcf6f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* coils */}
      {[[0, 330, 300, 90], [0, 240, 270, 80], [0, 160, 230, 70]].map(([cx, cy, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={i % 2 ? dark : col} />
          <ellipse cx={cx} cy={cy - ry * 0.35} rx={rx * 0.85} ry={ry * 0.35} fill={light} opacity={0.35} />
          {Array.from({ length: 6 }).map((_, k) => <circle key={k} cx={cx - rx * 0.7 + k * rx * 0.28} cy={cy - ry * 0.45 + (k % 2) * 8} r={7} fill="#f8f9fa" opacity={0.85} />)}
        </g>
      ))}
      <path d="M -70 160 Q -60 40 0 20 Q 60 40 70 160 Z" fill={col} />
      {/* head: broad, flat, scaled */}
      <path d="M -190 -10 Q -200 -120 -90 -150 Q 0 -170 90 -150 Q 200 -120 190 -10 Q 160 60 0 70 Q -160 60 -190 -10 Z" fill={col} />
      <path d="M -150 -100 Q 0 -150 150 -100 Q 0 -120 -150 -100 Z" fill={light} opacity={0.5} />
      {Array.from({ length: 14 }).map((_, k) => <path key={k} d={`M ${-120 + (k % 7) * 40} ${-110 + Math.floor(k / 7) * 40} l 16 -10 l 16 10 l -16 10 Z`} fill={dark} opacity={0.5} />)}
      <path d="M -120 20 Q 0 60 120 20" fill="none" stroke={dark} strokeWidth={6} strokeLinecap="round" />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 26} cy={30} rx={8} ry={5} fill="#1b3b22" />)}
      {/* eyes: no eyelids, a clear scale (brille) with a glossy highlight, vertical slit pupils */}
      {[-1, 1].map((sd) => (
        <g key={`e${sd}`} transform={`translate(${sd * 135} -50)`}>
          <circle r={44} fill="#1b3b22" />
          <circle r={36} fill="#e9c46a" />
          <ellipse cx={0} cy={0} rx={7 + glare * 2} ry={30} fill="#14101f" />
          <ellipse cx={-14} cy={-16} rx={14} ry={9} fill="#fff" opacity={0.75} transform="rotate(-30 -14 -16)" />
          <circle r={36} fill="none" stroke="#e8fbff" strokeWidth={3} opacity={0.5} />
        </g>
      ))}
      {flick && (
        <path d="M 0 66 L 0 130 L -16 150 M 0 130 L 16 150" fill="none" stroke="#e63946" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  );
};

/** Close-up of the gym bro's face WITHOUT shades (for the staring contest), drawn over a FlatBro at bro x. */
export const BroEyes: React.FC<{ x: number; blink?: number; red?: number; tears?: number }> = ({ x, blink = 0, red = 0, tears = 0 }) => {
  const f = useCurrentFrame();
  const m = M;
  const X = (d: number) => x + d * m;
  const Y = (h: number) => GROUND - h * m;
  const twitch = red > 0.6 ? Math.sin(f * 1.7) * 1.5 : 0;
  return (
    <g>
      {/* cover the shades with skin, then real eyes */}
      <path d={`M ${X(-0.108)} ${Y(1.85)} L ${X(0.108)} ${Y(1.85)} L ${X(0.104)} ${Y(1.795)} Q ${X(0.05)} ${Y(1.78)} ${X(0)} ${Y(1.8)} Q ${X(-0.05)} ${Y(1.78)} ${X(-0.104)} ${Y(1.795)} Z`} fill="#c98a62" />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${X(sd * 0.048) + twitch} ${Y(1.822)})`}>
          <ellipse rx={0.032 * m} ry={0.019 * m} fill="#fff" />
          {red > 0 && [0, 1, 2].map((k) => <path key={k} d={`M ${sd * -0.03 * m} ${(k - 1) * 3} l ${sd * 6} ${k - 1}`} stroke="#e63946" strokeWidth={1.4} opacity={red} />)}
          <circle r={0.012 * m} fill="#5a3a22" />
          <circle r={0.006 * m} fill="#111" />
          <circle cx={2} cy={-2} r={1.2} fill="#fff" />
          {/* eyelids */}
          <rect x={-0.034 * m} y={-0.021 * m} width={0.068 * m} height={0.042 * m * blink} fill="#c98a62" />
          <path d={`M ${-0.034 * m} ${-0.021 * m + 0.042 * m * blink} Q 0 ${-0.024 * m + 0.042 * m * blink} ${0.034 * m} ${-0.021 * m + 0.042 * m * blink}`} fill="none" stroke="#6b3d26" strokeWidth={2} />
        </g>
      ))}
      {/* eyebrows: strained */}
      {[-1, 1].map((sd) => <path key={`b${sd}`} d={`M ${X(sd * 0.075)} ${Y(1.855 + red * 0.008)} L ${X(sd * 0.02)} ${Y(1.848 - red * 0.012)}`} stroke="#2b1d16" strokeWidth={5} strokeLinecap="round" />)}
      {tears > 0 && [-1, 1].map((sd) => { const q = ((f + (sd > 0 ? 10 : 0)) % 40) / 40; return <path key={`t${sd}`} d={`M ${X(sd * 0.07)} ${Y(1.8) + q * 40 * tears} q -4 8 0 12 q 4 -4 0 -12 Z`} fill="#bde8f5" opacity={tears * (1 - q)} />; })}
    </g>
  );
};

/** Goldfish (side view, px) inside a round bowl. The fish has no eyelids. */
export const GoldfishBowl: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const fx = Math.sin(f / 30) * 50;
  const tail = Math.sin(f / 5) * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={210} rx={170} ry={22} fill="#000" opacity={0.2} />
      <circle cx={0} cy={0} r={210} fill="#bde0fe" opacity={0.35} />
      <path d="M -200 -40 Q 0 -60 200 -40 L 200 0 A 200 200 0 0 1 -200 0 Z" fill="#7cc6e8" opacity={0.55} />
      <g transform={`translate(${fx} 60)`}>
        <path d={`M -60 0 L -120 ${-40 + tail} L -110 0 L -120 ${40 + tail} Z`} fill="#f48c06" />
        <ellipse cx={0} cy={0} rx={70} ry={45} fill="#f8961e" />
        <path d="M -10 -40 Q 10 -80 40 -40 Z" fill="#f48c06" />
        <ellipse cx={-10} cy={10} rx={40} ry={18} fill="#ffb347" opacity={0.6} />
        <circle cx={40} cy={-10} r={14} fill="#fff" />
        <circle cx={44} cy={-10} r={8} fill="#14101f" />
        <circle cx={46} cy={-13} r={2.5} fill="#fff" />
        <circle cx={70} cy={8} r={4} fill="#d35f00" />
      </g>
      {[0, 1, 2].map((k) => { const q = ((f + k * 20) % 60) / 60; return <circle key={k} cx={fx + 80 + k * 6} cy={40 - q * 90} r={6 - k} fill="#fff" opacity={0.7 * (1 - q)} />; })}
      <path d="M -150 -150 Q -180 -60 -170 20" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      <ellipse cx={0} cy={-205} rx={120} ry={16} fill="none" stroke="#bde0fe" strokeWidth={8} />
    </g>
  );
};

/* ---------------- kangaroo rat ---------------- */
/** Merriam's kangaroo rat, side view facing right (px; ~0.3 m long including tail at s = 1 over M). `air` = hop. */
export const KangarooRat: React.FC<{ x: number; y: number; s?: number; air?: number; chew?: boolean }> = ({ x, y, s = 1, air = 0, chew }) => {
  const f = useCurrentFrame();
  const lift = Math.sin(Math.min(1, Math.max(0, air)) * Math.PI) * 60;
  const ext = air > 0 && air < 1 ? 1 : 0;
  const c = "#d8a46a";
  const d = "#b98450";
  return (
    <g transform={`translate(${x} ${y - lift}) scale(${s})`}>
      {air === 0 && <ellipse cx={0} cy={4} rx={70} ry={7} fill="#000" opacity={0.2} />}
      {/* long tufted tail */}
      <path d={band([[-0.15, 0.25], [-0.6, 0.35], [-1.05, 0.25], [-1.35, 0.4]].map(([a, b]) => [a * 100 / M, b * 100 / M] as V), [0.022, 0.018, 0.016, 0.03].map((w) => (w * 100) / M), [0.022, 0.018, 0.016, 0.03].map((w) => (w * 100) / M))} fill={d} />
      <ellipse cx={-130} cy={-40} rx={22} ry={12} fill="#2b1d16" transform="rotate(-30 -130 -40)" />
      <ellipse cx={-145} cy={-46} rx={12} ry={8} fill="#fff" transform="rotate(-30 -145 -46)" />
      {/* big hind leg and foot */}
      <ellipse cx={-10} cy={-30} rx={38} ry={30} fill={c} />
      <path d={ext ? "M -10 -10 L -60 10 L -100 18" : "M -10 -10 L 20 -4 L 60 0"} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -40 -38 Q -10 -50 20 -40" fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} />
      {/* body and head */}
      <ellipse cx={5} cy={-48} rx={45} ry={34} fill={c} />
      <ellipse cx={10} cy={-32} rx={32} ry={16} fill="#fff4e2" />
      <circle cx={48} cy={-72} r={28} fill={c} />
      <ellipse cx={66} cy={-62} rx={18} ry={14} fill={c} />
      <ellipse cx={42} cy={-60} rx={16} ry={12} fill="#f2d2a8" opacity={chew ? 0.9 + 0.1 * Math.sin(f) : 0.7} />
      <circle cx={52} cy={-78} r={10} fill="#14101f" />
      <circle cx={55} cy={-81} r={3} fill="#fff" />
      <ellipse cx={30} cy={-98} rx={10} ry={14} fill={d} />
      <ellipse cx={30} cy={-98} rx={5} ry={8} fill="#f4b6a8" />
      <circle cx={82} cy={-62} r={4} fill="#c97b6b" />
      {[0, 1, 2].map((k) => <path key={k} d={`M 80 ${-62 + k * 3} l 24 ${-6 + k * 6}`} stroke="#5a4a3a" strokeWidth={1.2} />)}
      {/* tiny front paws */}
      <path d={chew ? `M 40 -40 L 64 ${-50 + Math.sin(f * 1.2) * 3}` : "M 35 -30 L 45 -12"} stroke={c} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/* ---------------- meerkat ---------------- */
/** Meerkat standing upright on sentry duty, front view (px, ~300 px tall at s = 1). `menace` narrows the eyes. */
export const Meerkat: React.FC<{ x: number; y: number; s?: number; menace?: number; look?: number; shades?: boolean }> = ({ x, y, s = 1, menace = 0, look = 0, shades }) => {
  const f = useCurrentFrame();
  const br = Math.sin(f / 18) * 2;
  const c = "#c9a47a";
  const d = "#9c7a54";
  const l = "#ecd8bb";
  const head = -250 + br;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={60} ry={8} fill="#000" opacity={0.2} />
      {/* tail behind as a prop */}
      <path d="M 20 -10 Q 90 -10 110 -60 Q 118 -80 108 -90" fill="none" stroke={d} strokeWidth={14} strokeLinecap="round" />
      <path d="M 108 -90 l 2 -18" stroke="#3a2a1a" strokeWidth={12} strokeLinecap="round" />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 24} cy={-8} rx={22} ry={10} fill={d} />)}
      {/* body: long upright bean */}
      <path d={`M -48 -20 Q -60 -120 -40 ${-175 + br} Q 0 ${-205 + br} 40 ${-175 + br} Q 60 -120 48 -20 Q 0 0 -48 -20 Z`} fill={c} />
      <path d={`M -26 -30 Q -34 -110 -20 ${-165 + br} Q 0 ${-180 + br} 20 ${-165 + br} Q 34 -110 26 -30 Q 0 -18 -26 -30 Z`} fill={l} />
      {/* arms held in front */}
      {[-1, 1].map((sd) => <path key={`a${sd}`} d={`M ${sd * 34} ${-150 + br} Q ${sd * 38} ${-118 + br} ${sd * 16} ${-112 + br}`} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" />)}
      {[-1, 1].map((sd) => <circle key={`p${sd}`} cx={sd * 14} cy={-110 + br} r={8} fill={d} />)}
      {/* head */}
      <path d={`M -42 ${head + 10} Q -46 ${head - 40} 0 ${head - 44} Q 46 ${head - 40} 42 ${head + 10} Q 20 ${head + 40} 0 ${head + 58} Q -20 ${head + 40} -42 ${head + 10} Z`} fill={c} />
      <path d={`M -18 ${head + 22} Q 0 ${head + 60} 18 ${head + 22} Q 0 ${head + 30} -18 ${head + 22} Z`} fill={l} />
      {[-1, 1].map((sd) => <ellipse key={`ear${sd}`} cx={sd * 44} cy={head - 6} rx={9} ry={12} fill="#3a2a1a" />)}
      {shades ? (
        <path d={`M -44 ${head - 14} L 44 ${head - 14} L 40 ${head + 2} Q 24 ${head + 10} 8 ${head - 2} L -8 ${head - 2} Q -24 ${head + 10} -40 ${head + 2} Z`} fill="#111318" />
      ) : (
        [-1, 1].map((sd) => (
          <g key={`e${sd}`} transform={`translate(${sd * 20} ${head - 6})`}>
            <ellipse rx={15} ry={13} fill="#3a2a1a" />
            <circle cx={look * 3} r={8} fill="#14101f" />
            <circle cx={look * 3 + 3} cy={-3} r={2.5} fill="#fff" opacity={1 - menace} />
            {menace > 0 && <path d={`M -16 ${-14} L 16 ${-14 + 0} L 16 ${-14 + 14 * menace} Q 0 ${-8 + 10 * menace} -16 ${-14 + 14 * menace * 0.4} Z`} fill={c} transform={sd > 0 ? "scale(-1 1)" : undefined} />}
          </g>
        ))
      )}
      <path d={`M -7 ${head + 50} Q 0 ${head + 44} 7 ${head + 50} L 0 ${head + 57} Z`} fill="#2b1d16" />
      {menace > 0.5 && <path d={`M -10 ${head + 66} Q 0 ${head + 62} 12 ${head + 64}`} fill="none" stroke="#2b1d16" strokeWidth={3} />}
    </g>
  );
};

/** Plain dark silhouettes for the "Lions? Wolves? Humans?" beat (px, about 300 px tall). */
export const LionSil: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#2b1d2e">
    <path d="M -150 -150 Q -150 -200 -60 -200 L 90 -200 Q 150 -200 160 -150 L 150 0 L 125 0 L 118 -100 L 20 -110 L -70 -110 L -85 0 L -110 0 L -120 -110 Q -160 -120 -150 -150 Z" />
    <path d="M -150 -160 Q -230 -170 -240 -120 Q -230 -150 -200 -150 Z" />
    <circle cx={150} cy={-230} r={70} />
    <path d="M 190 -240 L 240 -225 L 230 -200 L 190 -200 Z" />
  </g>
);
export const WolfSil: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#2b1d2e">
    <path d="M -140 -130 Q -130 -180 -40 -175 L 80 -175 Q 140 -175 150 -140 L 140 0 L 118 0 L 110 -95 L 10 -100 L -60 -100 L -80 0 L -102 0 L -110 -110 Q -150 -110 -140 -130 Z" />
    <path d="M -140 -140 Q -230 -120 -250 -60 Q -200 -110 -140 -110 Z" />
    <path d="M 120 -170 L 150 -240 L 175 -200 L 200 -245 L 205 -190 L 260 -165 L 250 -145 L 190 -140 Z" />
  </g>
);

/* ---------------- mosquito and vampire bat ---------------- */
/** Aedes mosquito, side view facing left (px, ~420 px long at s = 1). `fill` 0..1 = blood meal (abdomen swells red). */
export const Mosquito: React.FC<{ x: number; y: number; s?: number; fill?: number; flying?: boolean }> = ({ x, y, s = 1, fill = 0, flying }) => {
  const f = useCurrentFrame();
  const wing = flying ? Math.sin(f * 2.2) * 25 : -10;
  const ab = 1 + fill * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs with white bands */}
      {[[-30, 20, -80, 110], [10, 24, 0, 130], [40, 22, 110, 120], [-20, 22, -120, 60], [20, 24, 60, 140], [50, 20, 160, 70]].map(([x0, y0, x1, y1], i) => (
        <g key={i}>
          <path d={`M ${x0} ${y0} Q ${(x0 + x1) / 2} ${y0 - 30} ${x1} ${y1}`} fill="none" stroke="#1d1d24" strokeWidth={4} />
          {[0.3, 0.55, 0.8].map((t) => <circle key={t} cx={x0 + (x1 - x0) * t} cy={y0 + (y1 - y0) * t - 20 * Math.sin(Math.PI * t)} r={3.2} fill="#fff" />)}
        </g>
      ))}
      {/* abdomen: swells and turns red as it feeds */}
      <g transform={`translate(70 0) rotate(-12)`}>
        <ellipse cx={80 * ab * 0.8} cy={0} rx={90 * (0.8 + 0.25 * ab)} ry={20 * ab} fill="#2b2b33" />
        <ellipse cx={80 * ab * 0.8} cy={4} rx={86 * (0.8 + 0.25 * ab)} ry={16 * ab} fill="#b5172a" opacity={fill} />
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={20 + k * 30 * (0.8 + 0.25 * ab)} y={-20 * ab} width={6} height={40 * ab} fill="#f8f9fa" opacity={0.7 * (1 - fill * 0.7)} />)}
        {fill > 0.2 && <ellipse cx={70 * ab} cy={-8 * ab} rx={30} ry={6} fill="#fff" opacity={0.35} />}
      </g>
      {/* thorax with white lyre markings, wings */}
      <ellipse cx={20} cy={-6} rx={50} ry={34} fill="#1d1d24" />
      <path d="M 0 -30 Q 20 -10 0 10 M 30 -30 Q 10 -10 30 10" fill="none" stroke="#f8f9fa" strokeWidth={3} />
      <g transform={`rotate(${wing} 30 -30)`}>
        <path d="M 30 -30 Q 120 -110 260 -90 Q 160 -40 30 -30 Z" fill="#dbe9f5" opacity={0.55} />
        <path d="M 40 -34 Q 130 -95 250 -88" fill="none" stroke="#a9bfd6" strokeWidth={2} />
      </g>
      {/* head, huge compound eye, antennae, long proboscis */}
      <circle cx={-40} cy={-4} r={24} fill="#1d1d24" />
      <circle cx={-46} cy={-8} r={16} fill="#3a3a48" />
      <circle cx={-50} cy={-12} r={5} fill="#fff" opacity={0.6} />
      <path d="M -58 -18 Q -90 -60 -110 -70 M -58 -14 Q -100 -40 -120 -40" fill="none" stroke="#1d1d24" strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${-70 - k * 9} ${-36 - k * 7} l -6 -8 M ${-72 - k * 9} ${-26 - k * 3} l -8 -4`} stroke="#1d1d24" strokeWidth={1.5} />)}
      <path d="M -60 8 L -190 60" stroke="#1d1d24" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

/** Common vampire bat, front view on the ground (px, ~300 px tall at s = 1). `full` 0..1 swells the belly. */
export const VampireBat: React.FC<{ x: number; y: number; s?: number; full?: number }> = ({ x, y, s = 1, full = 0 }) => {
  const f = useCurrentFrame();
  const c = "#6b4a3a";
  const d = "#4a3226";
  const sk = "#b88a7a";
  const ear = Math.sin(f / 12) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={130} ry={12} fill="#000" opacity={0.2} />
      {/* folded wings used as front legs */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${sd * 50} -120 L ${sd * 120} -150 L ${sd * 140} -10 L ${sd * 110} 0 L ${sd * 100} -100 L ${sd * 60} -60 Z`} fill={d} />
          <path d={`M ${sd * 120} -150 l ${sd * 10} -20`} stroke={sk} strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      {/* body: swells with the meal */}
      <ellipse cx={0} cy={-80} rx={70 + full * 25} ry={80 + full * 15} fill={c} />
      <ellipse cx={0} cy={-62} rx={44 + full * 22} ry={50 + full * 12} fill="#8a6a56" />
      {full > 0.3 && <ellipse cx={0} cy={-58} rx={30 + full * 18} ry={30 + full * 10} fill="#b5172a" opacity={(full - 0.3) * 0.5} />}
      {/* head: big pointed ears, pig-like nose leaf, small eyes, sharp incisors */}
      {[-1, 1].map((sd) => <path key={`ear${sd}`} d={`M ${sd * 25} -205 L ${sd * (55 + ear)} -275 L ${sd * 70} -195 Z`} fill={c} />)}
      {[-1, 1].map((sd) => <path key={`ei${sd}`} d={`M ${sd * 34} -210 L ${sd * (54 + ear)} -255 L ${sd * 60} -205 Z`} fill={sk} />)}
      <ellipse cx={0} cy={-185} rx={60} ry={50} fill={c} />
      <ellipse cx={0} cy={-170} rx={26} ry={18} fill={sk} />
      {[-1, 1].map((sd) => <ellipse key={`n${sd}`} cx={sd * 9} cy={-172} rx={5} ry={7} fill="#3a2420" />)}
      {[-1, 1].map((sd) => (
        <g key={`eye${sd}`}>
          <circle cx={sd * 26} cy={-200} r={9} fill="#14101f" />
          <circle cx={sd * 28} cy={-202} r={3} fill="#fff" />
        </g>
      ))}
      <path d="M -22 -150 Q 0 -140 22 -150" fill="none" stroke="#3a2420" strokeWidth={3} />
      {[-1, 1].map((sd) => <path key={`f${sd}`} d={`M ${sd * 6} -150 L ${sd * 10} -134 L ${sd * 14} -150 Z`} fill="#fff" />)}
    </g>
  );
};
