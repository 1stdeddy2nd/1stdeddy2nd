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
/**
 * Merriam's kangaroo rat, side view facing right (px; body ~190 px long at s = 1).
 * Big head with huge dark eyes, short round ears, fur-lined cheek pouches, white belly and hip stripe,
 * tiny front paws, huge hind feet, and a very long striped tail ending in a bushy dark-and-white tuft.
 * `air` 0..1 = one hop (legs stretch out, tail streams behind). `chew` = stuffing seeds into the pouches.
 */
export const KangarooRat: React.FC<{ x: number; y: number; s?: number; air?: number; chew?: boolean }> = ({ x, y, s = 1, air = 0, chew }) => {
  const f = useCurrentFrame();
  const t = Math.min(1, Math.max(0, air));
  const lift = Math.sin(t * Math.PI) * 70;
  const ext = air > 0 && air < 1 ? Math.sin(t * Math.PI) : 0;
  const tilt = air > 0 && air < 1 ? -18 * (1 - 2 * t) : 0;
  const fur = "#d9a466";
  const furD = "#b8834a";
  const furL = "#ecc48f";
  const white = "#fbf5ea";
  const br = Math.sin(f / 9) * 1.5;
  const sniff = Math.sin(f / 2.2) * 1.5;
  const pouch = chew ? 1 + 0.15 * Math.abs(Math.sin(f / 4)) : 1;
  const P2 = (a: number, b: number) => `${a} ${b}`;
  const curve = (pts: number[][]) => `M ${pts.map((q) => P2(q[0], q[1])).join(" L ")}`;
  // tail: long, gently S-curved, streaming back in a hop
  const tailPts = [[-70, -40], [-150, -30 - ext * 10], [-230, -52 + ext * 30], [-300, -46 + ext * 50], [-360, -80 + ext * 70]];
  return (
    <g transform={`translate(${x} ${y - lift}) scale(${s}) rotate(${tilt} 0 -60)`}>
      {air === 0 && <ellipse cx={-40} cy={4} rx={110} ry={9} fill="#000" opacity={0.2} />}
      {/* tail with dark top stripe and the bushy tip */}
      <path d={curve(tailPts)} fill="none" stroke={furD} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <path d={curve(tailPts)} fill="none" stroke={white} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" transform="translate(0 4)" />
      <g transform={`translate(${tailPts[4][0]} ${tailPts[4][1]}) rotate(${-30 + ext * 20})`}>
        <ellipse cx={-20} cy={0} rx={38} ry={15} fill="#3a2a1e" />
        <ellipse cx={-42} cy={2} rx={22} ry={11} fill={white} />
      </g>
      {/* far hind foot */}
      <path d={ext ? "M -30 -24 L -80 -6 L -126 2" : "M -30 -20 L 4 -6 L 48 -3"} fill="none" stroke={furD} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      {/* body: pear-shaped, heavy haunch */}
      <path d={`M -95 -40 C -100 ${-110 + br} -20 ${-125 + br} 40 ${-100 + br} C 75 -85 80 -45 55 -24 C 20 -6 -60 -2 -95 -40 Z`} fill={fur} />
      {/* back shading and the soft fur line */}
      <path d={`M -90 -60 C -70 ${-112 + br} 0 ${-122 + br} 40 ${-100 + br} C 0 ${-108 + br} -55 ${-100 + br} -90 -60 Z`} fill={furD} opacity={0.55} />
      {/* white belly */}
      <path d={`M -60 -22 C -20 -4 30 -8 55 -26 C 40 -36 -20 -34 -60 -22 Z`} fill={white} />
      {/* big haunch with the white hip stripe */}
      <ellipse cx={-48} cy={-48} rx={50} ry={42} fill={fur} />
      <path d="M -88 -60 C -70 -90 -30 -92 -6 -70" fill="none" stroke={white} strokeWidth={8} strokeLinecap="round" />
      {/* near hind leg: long foot with white sole */}
      <path d={ext ? "M -40 -20 L -92 -2 L -150 8" : "M -40 -16 L 0 -4 L 58 -1"} fill="none" stroke={fur} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
      <path d={ext ? "M -92 3 L -150 13" : "M 0 3 L 58 6"} fill="none" stroke={white} strokeWidth={5} strokeLinecap="round" />
      {/* tiny front paws (busy with seeds when chewing) */}
      <path d={chew ? `M 56 -58 Q 72 ${-50 + sniff} 82 ${-60 + sniff}` : "M 50 -44 Q 62 -30 58 -18"} fill="none" stroke={furL} strokeWidth={7} strokeLinecap="round" />
      {chew && <ellipse cx={86} cy={-62 + sniff} rx={7} ry={5} fill="#c99a5b" />}
      {/* head: big and round, sitting low on the shoulders */}
      <g transform={`translate(58 ${-98 + br})`}>
        <ellipse cx={0} cy={0} rx={50} ry={44} fill={fur} />
        {/* cheek pouch bulge */}
        <ellipse cx={6} cy={22} rx={30 * pouch} ry={20 * pouch} fill={furL} />
        {/* muzzle and nose */}
        <path d={`M 26 -8 C 52 -10 70 2 72 ${12 + sniff * 0.5} C 66 26 40 30 22 22 Z`} fill={fur} />
        <circle cx={72} cy={10 + sniff * 0.5} r={6} fill="#c97b6b" />
        <path d="M 56 26 q 6 4 12 0" fill="none" stroke="#8a5a3c" strokeWidth={2.5} />
        {/* whiskers */}
        {[-6, 2, 10].map((k, i) => <path key={i} d={`M 60 ${16 + k * 0.3} q 30 ${k - 4} 56 ${k * 1.6 - 6}`} fill="none" stroke="#5a4a3a" strokeWidth={1.3} opacity={0.8} />)}
        {/* huge dark eye with a white ring and highlight */}
        <ellipse cx={22} cy={-10} rx={17} ry={16} fill={white} />
        <ellipse cx={24} cy={-10} rx={14} ry={14} fill="#14101f" />
        <circle cx={29} cy={-15} r={4.5} fill="#fff" />
        <circle cx={19} cy={-5} r={2} fill="#fff" opacity={0.7} />
        {/* white spot above the eye */}
        <ellipse cx={14} cy={-30} rx={8} ry={5} fill={white} opacity={0.9} />
        {/* short round ear */}
        <ellipse cx={-22} cy={-36} rx={15} ry={17} fill={furD} transform="rotate(-20 -22 -36)" />
        <ellipse cx={-21} cy={-34} rx={8} ry={10} fill="#f0b3a5" transform="rotate(-20 -21 -34)" />
      </g>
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

/* ---------------- blue whale, true scale ---------------- */
/**
 * Blue whale lying on its belly, side view facing right, at TRUE scale (25 m long, M px per metre * s).
 * Long slender body, broad flat head with the blowhole splash guard, throat pleats running from the chin
 * to the navel, tiny dorsal fin far back, long pale flipper, mottled blue-grey skin, wide flukes.
 * Origin = tail-end of the body on the ground.
 */
export const BlueWhaleTrue: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const m = M * s;
  const Q = (a: number, b: number) => `${(a * m).toFixed(1)} ${(-b * m).toFixed(1)}`;
  const breathe = Math.sin(f / 40) * 0.04;
  const body: V[] = [
    [0.0, 0.9], [2.5, 1.0], [6, 1.6], [10, 2.6 + breathe], [14, 3.4 + breathe], [18, 3.7], [21, 3.6], [23.2, 3.1], [24.6, 2.2], [25.0, 1.3],
    [24.6, 0.55], [23, 0.15], [20, 0.0], [15, 0.0], [10, 0.05], [5, 0.25], [1.5, 0.5],
  ];
  const id = `bw${Math.round(x)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={12.5 * m} cy={6} rx={13 * m} ry={0.5 * m} fill="#000" opacity={0.22} />
      {/* flukes, flat on the grass, one raised a little */}
      <path d={`M ${Q(0.6, 0.8)} C ${Q(-1.5, 2.4)} ${Q(-3.8, 3.2)} ${Q(-4.6, 3.0)} C ${Q(-3.2, 2.0)} ${Q(-2.2, 1.2)} ${Q(-1.8, 0.8)} C ${Q(-2.6, 0.5)} ${Q(-3.8, 0.1)} ${Q(-4.4, 0.05)} C ${Q(-2.6, -0.05)} ${Q(-1.0, 0.2)} ${Q(0.6, 0.6)} Z`} fill="#45648a" />
      <defs><clipPath id={id}><path d={`M ${body.map((p) => Q(p[0], p[1])).join(" L ")} Z`} /></clipPath></defs>
      <path d={`M ${body.map((p) => Q(p[0], p[1])).join(" L ")} Z`} fill="#5e82a8" />
      <g clipPath={`url(#${id})`}>
        {/* darker back, lighter belly */}
        <path d={`M ${Q(0, 2.2)} C ${Q(8, 4.2)} ${Q(18, 4.6)} ${Q(26, 3.8)} L ${Q(26, 6)} L ${Q(0, 6)} Z`} fill="#4c6f96" />
        <path d={`M ${Q(3, 0.2)} C ${Q(10, 0.6)} ${Q(18, 1.3)} ${Q(25, 1.0)} L ${Q(25, -1)} L ${Q(3, -1)} Z`} fill="#9fb8d1" />
        {/* throat pleats from the chin to the navel */}
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${Q(24.3 - i * 0.05, 0.45 + i * 0.07)} C ${Q(20, 0.3 + i * 0.07)} ${Q(15.5, 0.25 + i * 0.05)} ${Q(12.5 + i * 0.12, 0.2 + i * 0.03)}`} fill="none" stroke="#7d9bbd" strokeWidth={Math.max(1.5, 0.05 * m)} />)}
        {/* mottling */}
        {Array.from({ length: 70 }).map((_, i) => {
          const u = ((i * 37) % 100) / 100;
          const v = ((i * 59) % 100) / 100;
          return <ellipse key={`m${i}`} cx={(1.5 + u * 22) * m} cy={-(0.9 + v * 2.6) * m} rx={(0.15 + (i % 3) * 0.08) * m} ry={(0.08 + (i % 2) * 0.05) * m} fill={i % 2 ? "#3f5f86" : "#7a9cc0"} opacity={0.55} />;
        })}
        {/* sun-lit ridge along the back */}
        <path d={`M ${Q(2, 1.15)} C ${Q(9, 2.9)} ${Q(17, 3.85)} ${Q(23.4, 3.15)}`} fill="none" stroke="#a9c3dd" strokeWidth={0.12 * m} opacity={0.6} />
      </g>
      {/* splash guard ridge, blowholes */}
      <path d={`M ${Q(20.4, 3.68)} q ${0.4 * m} ${-0.35 * m} ${0.9 * m} 0`} fill="#4c6f96" />
      {[0, 1].map((k) => <ellipse key={k} cx={(20.7 + k * 0.35) * m} cy={-3.66 * m} rx={0.16 * m} ry={0.06 * m} fill="#23364f" />)}
      {/* small dorsal fin far back */}
      <path d={`M ${Q(5.6, 1.5)} C ${Q(5.9, 2.0)} ${Q(6.3, 2.05)} ${Q(6.6, 1.85)} L ${Q(6.4, 1.6)} Z`} fill="#45648a" />
      {/* long flipper lying along the side */}
      <path d={`M ${Q(18.2, 1.0)} C ${Q(17.2, 0.6)} ${Q(15.4, 0.35)} ${Q(14.3, 0.4)} C ${Q(15.6, 0.75)} ${Q(17.0, 1.1)} ${Q(18.2, 1.25)} Z`} fill="#bcd0e3" stroke="#7d9bbd" strokeWidth={Math.max(1, 0.04 * m)} />
      {/* mouth line and eye (tiny for its size) */}
      <path d={`M ${Q(24.9, 1.05)} C ${Q(23.5, 0.95)} ${Q(21.5, 1.0)} ${Q(20.2, 1.15)}`} fill="none" stroke="#23364f" strokeWidth={Math.max(2, 0.07 * m)} strokeLinecap="round" />
      <ellipse cx={19.9 * m} cy={-1.35 * m} rx={0.16 * m} ry={0.12 * m} fill="#14101f" />
      <circle cx={19.95 * m} cy={-1.39 * m} r={0.04 * m} fill="#fff" />
    </g>
  );
};

/* ---------------- cow, true scale ---------------- */
/**
 * Holstein cow standing asleep, side view facing right, TRUE scale (~2.4 m long, 1.45 m at the withers).
 * Origin = ground under the middle of the body. Eyes closed; breathing slowly.
 */
export const CowTrue: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const m = M * s;
  const Q = (a: number, b: number) => `${(a * m).toFixed(1)} ${(-b * m).toFixed(1)}`;
  const br = Math.sin(f / 30) * 0.015;
  const white = "#f4f1ea";
  const black = "#24242b";
  const body: V[] = [[-1.15, 1.35], [-0.6, 1.42 + br], [0.2, 1.45 + br], [0.8, 1.42], [1.05, 1.3], [1.08, 0.95], [0.85, 0.72 - br], [0.0, 0.66 - br], [-0.8, 0.72], [-1.15, 0.9], [-1.2, 1.15]];
  const leg = (lx: number, col: string, k: number) => (
    <g key={k}>
      <path d={band([[lx, 0.85], [lx + 0.02, 0.45], [lx, 0.08]], [0.09, 0.055, 0.05], [0.09, 0.055, 0.05], 6)} fill={col} />
      <path d={`M ${Q(lx - 0.07, 0.1)} L ${Q(lx + 0.07, 0.1)} L ${Q(lx + 0.08, 0)} L ${Q(lx - 0.08, 0)} Z`} fill="#3a2e28" />
    </g>
  );
  const id = `cow${Math.round(x)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={1.25 * m} ry={0.07 * m} fill="#000" opacity={0.22} />
      {leg(-0.85, "#d9d4ca", 0)}
      {leg(0.75, "#d9d4ca", 1)}
      {/* tail hanging down with a tuft */}
      <path d={band([[-1.15, 1.32], [-1.22, 0.9], [-1.18, 0.45]], [0.03, 0.02, 0.02], [0.03, 0.02, 0.02], 6)} fill={white} />
      <ellipse cx={-1.18 * m} cy={-0.38 * m} rx={0.05 * m} ry={0.11 * m} fill={black} />
      <defs><clipPath id={id}><path d={smooth(body)} /></clipPath></defs>
      <path d={smooth(body)} fill={white} />
      <g clipPath={`url(#${id})`}>
        <path d={smooth([[-1.25, 1.5], [-0.5, 1.55], [-0.35, 1.1], [-0.8, 0.85], [-1.25, 1.0]])} fill={black} />
        <path d={smooth([[0.05, 1.55], [0.65, 1.5], [0.6, 1.05], [0.25, 0.95], [0.0, 1.2]])} fill={black} />
        <path d={smooth([[-0.3, 0.8], [0.1, 0.78], [0.0, 0.6], [-0.35, 0.62]])} fill={black} />
        <path d={smooth([[-1.0, 0.7], [0.9, 0.7], [0.9, 0.82], [-1.0, 0.86]])} fill="#d9d4ca" opacity={0.6} />
      </g>
      {/* udder */}
      <path d={smooth([[-0.62, 0.74], [-0.32, 0.74], [-0.36, 0.56], [-0.58, 0.56]])} fill="#f1b9b0" />
      {/* near legs */}
      {leg(-0.7, white, 2)}
      {leg(0.9, white, 3)}
      <path d={`M ${Q(-0.75, 0.95)} q ${0.1 * m} ${0.1 * m} 0 ${0.3 * m}`} fill="none" stroke={black} strokeWidth={0.04 * m} opacity={0} />
      {/* neck and head, drooping in sleep */}
      <path d={band([[0.95, 1.25], [1.2, 1.15], [1.38, 1.0]], [0.2, 0.17, 0.13], [0.22, 0.18, 0.13], 6)} fill={white} />
      <g transform={`translate(${1.45 * m} ${-0.92 * m}) rotate(${12 + br * 100})`}>
        <path d={smooth([[-0.15, 0.12], [0.1, 0.14], [0.33, 0.02], [0.38, -0.15], [0.25, -0.22], [0.0, -0.12], [-0.18, -0.02]])} fill={black} />
        <path d={smooth([[0.0, 0.12], [0.12, 0.1], [0.2, -0.05], [0.08, -0.08]])} fill={white} />
        <ellipse cx={0.33 * m} cy={0.16 * m} rx={0.09 * m} ry={0.075 * m} fill="#f1b9b0" />
        {[0, 1].map((k) => <circle key={k} cx={(0.31 + k * 0.05) * m} cy={(0.15 + k * 0.01) * m} r={0.012 * m} fill="#8a4a44" />)}
        <path d={`M ${Q(0.02, 0.0)} q ${0.04 * m} ${0.02 * m} ${0.08 * m} 0`} fill="none" stroke="#14101f" strokeWidth={0.015 * m} strokeLinecap="round" />
        <ellipse cx={-0.12 * m} cy={-0.1 * m} rx={0.1 * m} ry={0.04 * m} fill={black} transform={`rotate(-20 ${-0.12 * m} ${-0.1 * m})`} />
        <path d={`M ${Q(-0.08, 0.1)} q ${-0.03 * m} ${-0.08 * m} ${0.02 * m} ${-0.12 * m}`} fill="none" stroke="#d9d4ca" strokeWidth={0.025 * m} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Vampire bat crawling on all fours, side view facing right, TRUE scale (~9 cm body). `full` swells the belly. */
export const BatCrawl: React.FC<{ x: number; y: number; s?: number; full?: number; lap?: boolean }> = ({ x, y, s = 1, full = 0, lap }) => {
  const f = useCurrentFrame();
  const m = M * s;
  const Q = (a: number, b: number) => `${(a * m).toFixed(2)} ${(-b * m).toFixed(2)}`;
  const step = Math.sin(f / 5) * 0.006;
  const c = "#6b4a3a";
  const d = "#4a3226";
  const sk = "#b88a7a";
  const lick = lap ? Math.abs(Math.sin(f / 3)) * 0.006 : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={1} rx={0.06 * m} ry={0.006 * m} fill="#000" opacity={0.25} />
      {/* folded wing-arms used as front legs, and hind legs */}
      <path d={`M ${Q(0.02, 0.035)} L ${Q(0.05 + step, 0.06)} L ${Q(0.07 + step, 0.0)}`} fill="none" stroke={d} strokeWidth={0.008 * m} strokeLinejoin="round" />
      <path d={`M ${Q(0.05 + step, 0.06)} l ${-0.035 * m} ${0.01 * m}`} stroke={d} strokeWidth={0.014 * m} />
      <path d={`M ${Q(-0.03, 0.03)} L ${Q(-0.045 - step, 0.0)}`} stroke={d} strokeWidth={0.007 * m} strokeLinecap="round" />
      {/* body, belly swells with the meal */}
      <ellipse cx={0} cy={-0.035 * m} rx={(0.045 + full * 0.012) * m} ry={(0.025 + full * 0.01) * m} fill={c} />
      {full > 0.3 && <ellipse cx={0} cy={-0.028 * m} rx={(0.025 + full * 0.01) * m} ry={(0.012 + full * 0.008) * m} fill="#b5172a" opacity={(full - 0.3) * 0.6} />}
      {/* head with big ears and pig-like nose leaf */}
      <g transform={`translate(${0.05 * m} ${-0.04 * m})`}>
        <path d={`M ${Q(-0.01, 0.015)} L ${Q(-0.005, 0.045)} L ${Q(0.008, 0.018)} Z`} fill={c} />
        <path d={`M ${Q(-0.004, 0.017)} L ${Q(-0.002, 0.036)} L ${Q(0.004, 0.019)} Z`} fill={sk} />
        <ellipse cx={0.005 * m} cy={0} rx={0.018 * m} ry={0.015 * m} fill={c} />
        <ellipse cx={0.021 * m} cy={(0.004 + lick) * m} rx={0.007 * m} ry={0.006 * m} fill={sk} />
        <circle cx={0.008 * m} cy={-0.005 * m} r={0.0035 * m} fill="#14101f" />
        {lap && <ellipse cx={0.026 * m} cy={(0.012 + lick) * m} rx={0.004 * m} ry={0.002 * m} fill="#e05a6a" />}
      </g>
    </g>
  );
};

/**
 * Big saltwater-crocodile head for covers: side profile facing right, jaws open (px, ~950 px long at s = 1).
 * Origin = jaw hinge. Bumpy armoured snout, raised orbit with a glowing slit eye, nostril knob at the tip,
 * irregular interlocking teeth on both jaws, dark mouth with the pale throat valve, heavy lower jaw.
 */
export const CrocHeadBig: React.FC<{ x: number; y: number; s?: number; open?: number; tape?: number }> = ({ x, y, s = 1, open = 1, tape = 0 }) => {
  const f = useCurrentFrame();
  const up = -26 * open;
  const down = 9 * open;
  const skin = "#4f5a36";
  const skinL = "#66734a";
  const skinD = "#2f3820";
  const cream = "#d8cf9e";
  const tooth = "#f3ecd2";
  const glow = 0.6 + 0.4 * Math.sin(f / 9);
  const fang = (tx: number, len: number, dir: 1 | -1, k: number) => (
    <path key={k} d={`M ${tx - 11} 0 Q ${tx - 3} ${dir * len * 0.7} ${tx + 2} ${dir * len} Q ${tx + 7} ${dir * len * 0.5} ${tx + 11} 0 Z`} fill={tooth} stroke="#b9ad86" strokeWidth={1.5} />
  );
  const upperT = [[880, 42], [835, 70], [790, 38], [745, 56], [700, 44], [655, 74], [610, 46], [565, 52], [520, 40], [475, 58], [430, 44], [385, 48], [340, 36], [295, 40], [250, 30]];
  const lowerT = [[860, 40], [815, 78], [765, 40], [720, 50], [675, 38], [630, 56], [585, 42], [540, 48], [495, 36], [450, 46], [405, 34], [360, 40], [315, 30]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* mouth interior, behind both jaws */}
      <path d={`M -40 0 L ${Math.cos((up * Math.PI) / 180) * 900} ${Math.sin((up * Math.PI) / 180) * 900} L ${Math.cos((down * Math.PI) / 180) * 880} ${Math.sin((down * Math.PI) / 180) * 880} Z`} fill="#b07a62" />
      <ellipse cx={20} cy={0} rx={70} ry={36} fill="#4a2620" />
      <path d="M 40 -28 Q 70 0 40 28 Q 58 0 40 -28 Z" fill="#d4a98a" />
      {/* lower jaw */}
      <g transform={`rotate(${down})`}>
        <path d="M -150 -10 L 900 -4 Q 930 10 910 34 Q 700 60 400 70 Q 100 90 -80 120 Q -170 90 -150 -10 Z" fill={skin} />
        <path d="M -120 60 Q 200 70 600 52 Q 820 40 905 30 Q 700 70 400 82 Q 100 100 -80 118 Z" fill={cream} />
        <path d="M 120 6 Q 500 4 880 6" fill="none" stroke="#9a5f4e" strokeWidth={14} strokeLinecap="round" />
        {lowerT.map(([tx, l], i) => <g key={i} transform="translate(0 -4)">{fang(tx, l, -1, i)}</g>)}
        {Array.from({ length: 10 }).map((_, i) => <circle key={`d${i}`} cx={160 + i * 72} cy={40 + (i % 2) * 8} r={5} fill={skinD} opacity={0.6} />)}
      </g>
      {/* upper jaw and skull */}
      <g transform={`rotate(${up})`}>
        {upperT.map(([tx, l], i) => <g key={i} transform="translate(0 4)">{fang(tx, l, 1, i)}</g>)}
        <path d="M -200 20 Q -230 -120 -120 -170 Q -40 -200 40 -150 Q 120 -100 300 -92 Q 600 -80 820 -70 Q 900 -86 940 -56 Q 960 -20 930 10 Q 700 12 400 8 Q 100 12 -60 30 Z" fill={skin} />
        {/* bumpy snout texture and lip scales */}
        {Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={120 + (i % 12) * 65} cy={-60 - Math.floor(i / 12) * 20 + (i % 2) * 6} rx={14} ry={8} fill={skinD} opacity={0.45} />)}
        {Array.from({ length: 16 }).map((_, i) => <path key={`l${i}`} d={`M ${200 + i * 45} 6 q 10 -12 20 0`} fill="none" stroke={skinD} strokeWidth={4} opacity={0.6} />)}
        <path d="M -120 -150 Q 200 -110 900 -70" fill="none" stroke={skinL} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
        {/* nostril knob at the tip */}
        <ellipse cx={890} cy={-78} rx={34} ry={20} fill={skinL} />
        <ellipse cx={900} cy={-82} rx={12} ry={7} fill="#14180e" />
        {/* raised orbit with the eye */}
        <ellipse cx={-40} cy={-170} rx={78} ry={52} fill={skinL} />
        <ellipse cx={-30} cy={-172} rx={44} ry={32} fill="#e0d23a" opacity={0.35 * glow} />
        <ellipse cx={-30} cy={-172} rx={30} ry={23} fill="#d9c43a" />
        <rect x={-35} y={-195} width={9} height={46} rx={4} fill="#0e0c12" />
        <circle cx={-19} cy={-181} r={6} fill="#fff" />
        <path d="M -105 -195 Q -40 -232 30 -200" fill="none" stroke={skinD} strokeWidth={16} strokeLinecap="round" />
        {/* skull table scutes */}
        {[-170, -130, -90].map((sx) => <rect key={sx} x={sx - 16} y={-150} width={32} height={20} rx={6} fill={skinD} opacity={0.5} />)}
      </g>
      {/* silver tape wrapped around the shut snout */}
      {Array.from({ length: tape }).map((_, i) => (
        <g key={`t${i}`} transform={`translate(${380 + i * 110} 0) rotate(-4)`}>
          <rect x={-26} y={-118} width={52} height={250} rx={10} fill="#b8bec6" stroke="#6c757d" strokeWidth={3} />
          <rect x={-26} y={-118} width={16} height={250} rx={6} fill="#e6eaef" />
        </g>
      ))}
      {/* neck / back scutes trailing off to the left */}
      <path d="M -200 20 Q -300 -100 -700 -120 L -700 140 Q -300 130 -150 110 Z" fill={skin} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${-260 - i * 80} -110 l 26 -40 l 26 40 Z`} fill={skinD} />)}
    </g>
  );
};

/** Chihuahua facing the camera (px, ~240 px tall at s = 1): huge ears, bulging glossy eyes, tiny snout, collar. */
export const ChiFront: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => {
  const f = useCurrentFrame();
  const c = ["#e0a96d", "#d4975a", "#efc28e", "#c98a52"][k % 4];
  const d = "#b77a45";
  const tilt = Math.sin(f / 20 + k) * 3 + ((k % 3) - 1) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={70} ry={10} fill="#000" opacity={0.2} />
      {/* body and front legs */}
      <path d="M -50 -10 Q -60 -90 0 -100 Q 60 -90 50 -10 Z" fill={c} />
      <path d="M -22 -80 Q 0 -60 22 -80 L 18 -20 L -18 -20 Z" fill="#f6e0c0" />
      {[-24, 24].map((lx) => <rect key={lx} x={lx - 10} y={-40} width={20} height={40} rx={9} fill={c} />)}
      <rect x={-36} y={-76} width={72} height={12} rx={6} fill="#e63946" />
      <circle cx={0} cy={-60} r={7} fill="#ffd36e" />
      <g transform={`translate(0 -110) rotate(${tilt})`}>
        {/* big ears */}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M ${sd * 30} -40 L ${sd * 95} -130 L ${sd * 70} -20 Z`} fill={c} />
            <path d={`M ${sd * 38} -42 L ${sd * 84} -110 L ${sd * 64} -30 Z`} fill="#f4b6a8" />
          </g>
        ))}
        {/* apple head */}
        <ellipse cx={0} cy={-20} rx={66} ry={58} fill={c} />
        <path d="M -20 -70 Q 0 -78 20 -70 L 10 0 L -10 0 Z" fill="#f6e0c0" opacity={0.8} />
        {/* bulging eyes */}
        {[-1, 1].map((sd) => (
          <g key={`e${sd}`}>
            <circle cx={sd * 30} cy={-22} r={20} fill="#1d1d24" />
            <circle cx={sd * 30 - 6} cy={-29} r={7} fill="#fff" />
            <circle cx={sd * 30 + 7} cy={-15} r={3} fill="#fff" opacity={0.7} />
          </g>
        ))}
        {/* snout */}
        <ellipse cx={0} cy={14} rx={26} ry={18} fill="#f6e0c0" />
        <ellipse cx={0} cy={6} rx={10} ry={7} fill="#1d1d24" />
        <path d="M -10 22 Q 0 28 10 22" fill="none" stroke="#5a3a22" strokeWidth={3} strokeLinecap="round" />
        <path d="M 0 13 L 0 22" stroke="#5a3a22" strokeWidth={3} />
      </g>

      <path d="M -46 -60 q -8 -14 -2 -30" fill="none" stroke={d} strokeWidth={3} opacity={0.4} />
    </g>
  );
};
