/**
 * High-detail side-view characters for the Animal Olympics, in the same premium flat style as the
 * deadlift scene: true scale (M px per metre), two-tone shading, muscle shapes, rim light.
 * All bodies are built from smooth variable-width bands along joint chains, with keyframed gaits
 * and the lowest foot always planted on the ground (no floating).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { SCALE } from "../shorts/flatstyle";

const M = SCALE;
const R = Math.PI / 180;
type V = [number, number]; // metres, y up

const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
/** Vector of length `len` at `ang` degrees from straight down, positive = forward (+x). */
const dir = (ang: number, len: number): V => [Math.sin(ang * R) * len, -Math.cos(ang * R) * len];
/** Rotate a vector by `ang` degrees (positive = clockwise in screen = tipping forward for a body facing right). */
const rot = (v: V, ang: number): V => {
  const c = Math.cos(-ang * R);
  const s = Math.sin(-ang * R);
  return [v[0] * c - v[1] * s, v[0] * s + v[1] * c];
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const P = (p: V) => `${(p[0] * M).toFixed(1)} ${(-p[1] * M).toFixed(1)}`;

/**
 * Smooth band through points (Catmull-Rom), with separate half-widths on the left and right of the
 * direction of travel. Returns an SVG path in px (origin at 0,0 = the metre origin).
 */
export const band = (pts: V[], wl: number[], wr: number[], per = 10) => {
  const n = pts.length;
  const get = (i: number) => pts[Math.max(0, Math.min(n - 1, i))];
  const samples: { p: V; l: number; r: number }[] = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1);
    const p1 = get(i);
    const p2 = get(i + 1);
    const p3 = get(i + 2);
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const c = (a: number, b: number, cc: number, d: number) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
      samples.push({ p: [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])], l: lerp(wl[i], wl[i + 1], t), r: lerp(wr[i], wr[i + 1], t) });
    }
  }
  samples.push({ p: pts[n - 1], l: wl[n - 1], r: wr[n - 1] });
  const L: V[] = [];
  const Rr: V[] = [];
  samples.forEach((s, i) => {
    const a = samples[Math.max(0, i - 1)].p;
    const b = samples[Math.min(samples.length - 1, i + 1)].p;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    L.push([s.p[0] + nx * s.l, s.p[1] + ny * s.l]);
    Rr.push([s.p[0] - nx * s.r, s.p[1] - ny * s.r]);
  });
  // rounded ends
  const cap = (c: V, from: V, to: V, steps = 6) => {
    const out: V[] = [];
    const a0 = Math.atan2(from[1] - c[1], from[0] - c[0]);
    let a1 = Math.atan2(to[1] - c[1], to[0] - c[0]);
    const rr = Math.hypot(from[0] - c[0], from[1] - c[1]);
    if (a1 > a0) a1 -= Math.PI * 2;
    for (let k = 1; k < steps; k++) {
      const a = a0 + ((a1 - a0) * k) / steps;
      out.push([c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr]);
    }
    return out;
  };
  const last = samples[samples.length - 1].p;
  const first = samples[0].p;
  const ring = [...L, ...cap(last, L[L.length - 1], Rr[Rr.length - 1]), ...Rr.reverse(), ...cap(first, Rr[Rr.length - 1], L[0])];
  return `M ${ring.map(P).join(" L ")} Z`;
};

/** Cosine-smoothed keyframe lookup: keys = [phase, ...values]. */
const keyed = (keys: number[][], p: number) => {
  const q = ((p % 1) + 1) % 1;
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1][0] <= q) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = (q - a[0]) / (b[0] - a[0] || 1);
  const s = 0.5 - 0.5 * Math.cos(Math.PI * t);
  return a.slice(1).map((v, k) => lerp(v, b[k + 1], s));
};

/* =========================================================================
 * The gym bro, side view, running to the right.
 * ========================================================================= */

const SKIN = "#c98a62";
const SKIN_D = "#a96f4b";
const SKIN_FAR = "#9a6444";
const SKIN_L = "#dca27a";
const TANK = "#2a2d36";
const SHORTS = "#3d4a63";
const SHORTS_D = "#2c364b";

/** Sprint leg keyframes: phase, thigh angle, knee flex, ankle (foot angle to shin; 90 = flat). */
const RUN_KEYS = [
  [0.0, 24, 14, 92],
  [0.12, 6, 36, 98],
  [0.28, -24, 20, 128],
  [0.42, -22, 88, 122],
  [0.58, 14, 128, 104],
  [0.74, 48, 92, 98],
  [0.88, 40, 32, 92],
  [1.0, 24, 14, 92],
];
/** Easy jog: smaller angles. */
const JOG_KEYS = [
  [0.0, 18, 12, 92],
  [0.15, 4, 28, 96],
  [0.32, -16, 16, 116],
  [0.48, -14, 60, 112],
  [0.66, 12, 88, 100],
  [0.84, 28, 40, 94],
  [1.0, 18, 12, 92],
];

type BroLimbs = { hip: V; knee: V; ankle: V; toeAng: number };
const broLeg = (hip: V, keys: number[][], p: number): BroLimbs => {
  const [th, kn, an] = keyed(keys, p);
  const knee = add(hip, dir(th, 0.46));
  const shin = th - kn;
  const ankle = add(knee, dir(shin, 0.45));
  return { hip, knee, ankle, toeAng: shin + an };
};
/** Lowest point of a leg (sole) below the hip, in metres (negative = below). */
const soleY = (l: BroLimbs) => {
  const toe = add(l.ankle, dir(l.toeAng, 0.18));
  const heel = add(l.ankle, dir(l.toeAng + 180, 0.06));
  return Math.min(l.ankle[1] - 0.07, toe[1] - 0.03, heel[1] - 0.05);
};

export type RunnerProps = {
  x: number;
  y: number;
  /** strides per second */
  rate?: number;
  jog?: boolean;
  s?: number;
  /** extra forward lean in degrees */
  lean?: number;
  /** stage of the running gags: 1 sweatband, 2 cheek bandage, 3 cracked lens, 5 sunburn */
  stage?: number;
  sweat?: boolean;
  phase?: number;
  /** freeze the stride at this phase (for jumps) */
  freeze?: number;
};

export const Runner: React.FC<RunnerProps> = ({ x, y, rate = 2.2, jog, s = 1, lean = 0, stage = 0, sweat, phase = 0, freeze }) => {
  const f = useCurrentFrame();
  const keys = jog ? JOG_KEYS : RUN_KEYS;
  const p = freeze ?? (f / 60) * rate + phase;
  const legA0 = broLeg([0, 0], keys, p);
  const legB0 = broLeg([0, 0], keys, p + 0.5);
  const hipH = -Math.min(soleY(legA0), soleY(legB0)) + (jog ? 0.01 : 0.03) * Math.max(0, Math.sin(p * Math.PI * 4 - 1.2));
  const hip: V = [0, hipH];
  const near = broLeg(hip, keys, p);
  const far = broLeg(hip, keys, p + 0.5);
  const tilt = (jog ? 6 : 12) + lean;
  const up = (v: V): V => add(hip, rot(v, tilt));
  const sh: V = up([0.0, 0.5]);
  const neck: V = up([0.03, 0.6]);
  const headC: V = up([0.05, 0.72]);
  // arms swing opposite to the legs
  const arm = (other: BroLimbs, k: number) => {
    const [th] = keyed(keys, p + (k ? 0 : 0.5));
    const upper = -th * (jog ? 1.1 : 1.35) - 6;
    const elbowFlex = upper > 0 ? 100 : 75;
    const shoulder = add(sh, rot([k ? 0.0 : 0.02, -0.02], tilt));
    const elbow = add(shoulder, dir(upper + tilt * 0.4, 0.3));
    const wrist = add(elbow, dir(upper + tilt * 0.4 + elbowFlex, 0.27));
    return { shoulder, elbow, wrist, fore: upper + tilt * 0.4 + elbowFlex, other };
  };
  const armNear = arm(far, 1);
  const armFar = arm(near, 0);

  const legPath = (l: BroLimbs) => {
    const tm = add(l.hip, [(l.knee[0] - l.hip[0]) * 0.45, (l.knee[1] - l.hip[1]) * 0.45]);
    const cm = add(l.knee, [(l.ankle[0] - l.knee[0]) * 0.3, (l.ankle[1] - l.knee[1]) * 0.3]);
    // direction down the leg: left = front
    return band([l.hip, tm, l.knee, cm, l.ankle], [0.1, 0.105, 0.06, 0.05, 0.035], [0.1, 0.085, 0.06, 0.08, 0.035]);
  };
  const shoe = (l: BroLimbs, col: string) => {
    const a = l.toeAng;
    const toe = add(l.ankle, dir(a, 0.19));
    const heel = add(l.ankle, dir(a + 180, 0.07));
    const sole = (pt: V): V => add(pt, dir(a - 90, 0.04));
    return (
      <g>
        <path d={band([heel, l.ankle, toe], [0.035, 0.045, 0.028], [0.03, 0.035, 0.022], 6)} fill={col} />
        <path d={band([sole(heel), sole(toe)], [0.012, 0.01], [0.012, 0.01], 4)} fill="#c9ccd1" />
        <path d={band([add(l.ankle, dir(a, 0.02)), add(l.ankle, dir(a, 0.12))], [0.006, 0.006], [0.006, 0.006], 3)} fill="#e63946" />
      </g>
    );
  };
  const armPath = (a: ReturnType<typeof arm>) => {
    const um = add(a.shoulder, [(a.elbow[0] - a.shoulder[0]) * 0.5, (a.elbow[1] - a.shoulder[1]) * 0.5]);
    const fm = add(a.elbow, [(a.wrist[0] - a.elbow[0]) * 0.4, (a.wrist[1] - a.elbow[1]) * 0.4]);
    return band([a.shoulder, um, a.elbow, fm, a.wrist], [0.07, 0.068, 0.045, 0.05, 0.032], [0.07, 0.06, 0.045, 0.045, 0.032]);
  };
  const shortsLeg = (l: BroLimbs) => {
    const e = add(l.hip, [(l.knee[0] - l.hip[0]) * 0.55, (l.knee[1] - l.hip[1]) * 0.55]);
    return band([l.hip, e], [0.1, 0.095], [0.1, 0.09], 6);
  };
  // torso: up the spine, left = back, right = front
  const sp = (h: number, fwd = 0): V => up([fwd, h]);
  const torso = band([sp(-0.04), sp(0.18, 0.01), sp(0.32, 0.02), sp(0.43, 0.02), sp(0.53, 0.0)], [0.115, 0.1, 0.12, 0.115, 0.085], [0.11, 0.105, 0.125, 0.155, 0.11]);
  const tank = band([sp(-0.03), sp(0.18, 0.01), sp(0.32, 0.02), sp(0.42, 0.0), sp(0.5, -0.04)], [0.12, 0.105, 0.125, 0.12, 0.05], [0.115, 0.11, 0.13, 0.15, 0.02]);
  const neckPath = band([sp(0.48, 0.0), neck], [0.075, 0.06], [0.065, 0.055], 4);
  const trap = band([sp(0.47, -0.08), sp(0.56, -0.02)], [0.05, 0.03], [0.05, 0.03], 4);
  const headAng = tilt * 0.5;
  const H = (v: V): V => add(headC, rot(v, headAng));
  const headPath = `M ${[
    H([-0.1, 0.02]), H([-0.105, 0.09]), H([-0.06, 0.135]), H([0.02, 0.14]), H([0.075, 0.115]), H([0.1, 0.06]), H([0.105, 0.035]), H([0.13, 0.0]), H([0.112, -0.022]), H([0.115, -0.055]), H([0.108, -0.075]), H([0.1, -0.11]), H([0.06, -0.135]), H([-0.01, -0.125]), H([-0.06, -0.07]), H([-0.1, -0.03]),
  ].map(P).join(" L ")} Z`;
  const hair = `M ${[H([-0.103, 0.0]), H([-0.108, 0.09]), H([-0.062, 0.14]), H([0.02, 0.148]), H([0.078, 0.118]), H([0.08, 0.095]), H([0.02, 0.11]), H([-0.05, 0.1]), H([-0.075, 0.03]), H([-0.09, -0.02])].map(P).join(" L ")} Z`;
  const shades = `M ${[H([0.0, 0.06]), H([0.118, 0.058]), H([0.122, 0.025]), H([0.075, 0.018]), H([0.04, 0.03]), H([0.0, 0.035])].map(P).join(" L ")} Z`;
  const stubble = `M ${[H([0.112, -0.055]), H([0.1, -0.11]), H([0.06, -0.135]), H([-0.01, -0.125]), H([-0.05, -0.08]), H([0.0, -0.09]), H([0.06, -0.1]), H([0.085, -0.07])].map(P).join(" L ")} Z`;
  const chain = band([sp(0.5, 0.05), add(neck, rot([0.06, -0.06], tilt)), add(neck, rot([0.07, 0.0], tilt))], [0.008, 0.008, 0.008], [0.008, 0.008, 0.008], 4);
  const ear = H([-0.025, 0.0]);
  const kneeCap = (l: BroLimbs, col: string) => <circle cx={l.knee[0] * M} cy={-l.knee[1] * M} r={0.058 * M} fill={col} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={0.4 * M} ry={0.045 * M} fill="#000" opacity={0.2} />
      {/* far side */}
      <path d={armPath(armFar)} fill={SKIN_FAR} />
      <circle cx={armFar.wrist[0] * M + Math.sin(armFar.fore * R) * 0.04 * M} cy={-(armFar.wrist[1] - Math.cos(armFar.fore * R) * 0.04) * M} r={0.05 * M} fill={SKIN_FAR} />
      <path d={legPath(far)} fill={SKIN_FAR} />
      {kneeCap(far, SKIN_FAR)}
      {shoe(far, "#d9d9d9")}
      <path d={shortsLeg(far)} fill={SHORTS_D} />
      {/* torso, tank, neck, head */}
      <path d={trap} fill={SKIN_D} />
      <path d={neckPath} fill={SKIN} />
      <path d={torso} fill={SKIN} />
      <path d={tank} fill={TANK} />
      <path d={band([sp(0.3, 0.1), sp(0.44, 0.13)], [0.02, 0.015], [0.02, 0.015], 4)} fill="#3a3e4a" />
      <path d={chain} fill="#f2c14e" />
      <path d={headPath} fill={SKIN} />
      <path d={stubble} fill="#6b4a3a" opacity={0.3} />
      <path d={hair} fill="#2b1d16" />
      <ellipse cx={ear[0] * M} cy={-ear[1] * M} rx={0.022 * M} ry={0.035 * M} fill={SKIN_D} />
      <path d={shades} fill="#111318" />
      <path d={`M ${P(H([0.06, 0.05]))} L ${P(H([0.11, 0.05]))}`} stroke="#f08a5d" strokeWidth={3} opacity={0.6} />
      <path d={`M ${P(H([0.105, -0.055]))} L ${P(H([0.075, -0.05]))}`} stroke="#6b3d26" strokeWidth={3} strokeLinecap="round" />
      {/* near side */}
      <path d={legPath(near)} fill={SKIN} />
      {kneeCap(near, SKIN)}
      <path d={band([add(near.hip, [0.04, -0.12]), add(near.knee, [0.03, 0.1])], [0.035, 0.02], [0.0, 0.0], 4)} fill={SKIN_L} opacity={0.55} />
      {shoe(near, "#f4f4f4")}
      <path d={shortsLeg(near)} fill={SHORTS} />
      <path d={band([sp(-0.05, 0.0), sp(0.05, 0.0)], [0.115, 0.11], [0.11, 0.105], 4)} fill={SHORTS} />
      <path d={band([sp(0.035, 0.0), sp(0.055, 0.0)], [0.112, 0.11], [0.107, 0.105], 3)} fill={SHORTS_D} />
      <path d={armPath(armNear)} fill={SKIN} />
      <circle cx={armNear.shoulder[0] * M} cy={-armNear.shoulder[1] * M} r={0.08 * M} fill={SKIN} />
      <circle cx={(armNear.shoulder[0] + 0.02) * M} cy={-(armNear.shoulder[1] + 0.03) * M} r={0.035 * M} fill={SKIN_L} opacity={0.6} />
      <circle cx={armNear.wrist[0] * M + Math.sin(armNear.fore * R) * 0.04 * M} cy={-(armNear.wrist[1] - Math.cos(armNear.fore * R) * 0.04) * M} r={0.052 * M} fill={SKIN} />
      {sweat && [0, 1, 2].map((k) => { const q = ((f + k * 17) % 50) / 50; const c = H([-0.08 + k * 0.05, 0.1]); return <path key={k} d={`M ${c[0] * M - k * 4} ${-c[1] * M + q * 60} q -5 10 0 15 q 5 -5 0 -15 Z`} fill="#bde8f5" opacity={1 - q} />; })}
    </g>
  );
};

/* =========================================================================
 * Quadrupeds: one rig, different bodies.
 * ========================================================================= */

type QuadCfg = {
  len: number; // shoulder joint to hip joint
  fU: number;
  fL: number;
  hT: number;
  hS: number;
  hM: number;
  legW: [number, number, number, number]; // front upper/lower, hind thigh/lower (half widths)
  chest: [number, number]; // above / below the shoulder joint
  hip: [number, number];
  belly: number; // body bottom at the middle, below the spine line
  neck: [number, number, number]; // length, angle above horizontal, half width
  tail: [number, number, number]; // length, droop angle, half width
  col: string;
  dark: string;
  belly2: string;
  paw: number;
};

type Gait = "gallop" | "stand" | "walk";

/** Angles (deg from straight down, +forward) for a gallop/walk/stand phase. */
const quadAngles = (g: Gait, p: number) => {
  if (g === "stand") return { fU: 2, fF: 0, hT: 28, hK: 62, hA: 38, flex: 0.3 };
  const th = (p % 1) * Math.PI * 2;
  if (g === "walk") return { fU: 4 + 18 * Math.cos(th), fF: 40 * Math.max(0, -Math.sin(th)), hT: 26 - 16 * Math.cos(th), hK: 60 + 25 * Math.max(0, Math.sin(th)), hA: 38 + 20 * Math.max(0, Math.sin(th)), flex: 0.3 };
  return {
    fU: 14 + 46 * Math.cos(th),
    fF: 85 * Math.max(0, -Math.sin(th)),
    hT: 18 - 44 * Math.cos(th),
    hK: 52 + 45 * Math.max(0, Math.sin(th)),
    hA: 38 + 40 * Math.max(0, Math.sin(th)),
    flex: 0.5 - 0.5 * Math.cos(th),
  };
};

export type QuadDraw = {
  head: (neckEnd: V, ang: number) => React.ReactNode;
  pattern?: (bodyPath: string) => React.ReactNode;
  tailTip?: (tip: V, ang: number) => React.ReactNode;
};

const Quad: React.FC<{ cfg: QuadCfg; draw: QuadDraw; gait: Gait; p: number; rest?: boolean; neckLift?: number; tuck?: boolean }> = ({ cfg, draw, gait, p, rest, neckLift = 0, tuck }) => {
  const c = cfg;
  if (rest) {
    // lying on the belly, head up: body rests on the ground, legs folded
    const S: V = [c.len / 2, c.chest[1] * 0.95];
    const Hh: V = [-c.len / 2, c.hip[1] * 0.95];
    const body = band([add(Hh, [-c.hip[0] * 0.6, 0]), Hh, [0, (S[1] + Hh[1]) / 2], S, add(S, [c.chest[0] * 0.3, 0.02])], [c.hip[0] * 0.7, c.hip[0], c.chest[0] * 0.9, c.chest[0], c.chest[0] * 0.6], [c.hip[1] * 0.9, c.hip[1] * 0.95, c.belly * 0.9, c.chest[1] * 0.95, c.chest[1] * 0.6]);
    const neckEnd = add(S, [Math.cos((c.neck[1] + 10) * R) * c.neck[0], Math.sin((c.neck[1] + 10) * R) * c.neck[0]]);
    const tailEnd = add(Hh, [-c.tail[0] * 0.95, 0.02]);
    return (
      <g>
        <ellipse cx={0} cy={4} rx={(c.len / 2 + c.hip[0] + 0.3) * M} ry={0.05 * M} fill="#000" opacity={0.18} />
        <path d={band([add(Hh, [-0.05, 0.05]), add(Hh, [-c.tail[0] * 0.5, 0.0]), tailEnd], [c.tail[2], c.tail[2] * 0.8, c.tail[2] * 0.6], [c.tail[2], c.tail[2] * 0.8, c.tail[2] * 0.6], 6)} fill={c.col} />
        {draw.tailTip?.(tailEnd, 90)}
        <path d={body} fill={c.col} />
        {draw.pattern?.(body)}
        <path d={band([add(Hh, [0.05, c.hip[1] * 0.3]), add(Hh, [c.hT * 0.6, 0.03])], [c.legW[2], c.legW[3]], [c.legW[2], c.legW[3]], 6)} fill={c.dark} opacity={0.6} />
        {tuck ? (
          <path d={band([add(S, [0.0, 0.0]), [S[0] - 0.02, 0.05], [S[0] - c.fL * 0.6, 0.04]], [c.legW[0], c.legW[1] * 1.2, c.legW[1]], [c.legW[0], c.legW[1] * 1.2, c.legW[1]], 6)} fill={c.dark} />
        ) : (
          <path d={band([add(S, [0.0, 0.0]), [S[0] + c.fU * 0.6, 0.04], [S[0] + c.fU * 0.6 + c.fL, 0.03]], [c.legW[0], c.legW[1], c.legW[1]], [c.legW[0], c.legW[1], c.legW[1]], 6)} fill={c.col} />
        )}
        <path d={band([S, add(S, [Math.cos((c.neck[1] + 10) * R) * c.neck[0] * 0.5, Math.sin((c.neck[1] + 10) * R) * c.neck[0] * 0.5]), neckEnd], [c.neck[2], c.neck[2] * 0.95, c.neck[2] * 0.8], [c.neck[2], c.neck[2] * 0.95, c.neck[2] * 0.8], 6)} fill={c.col} />
        {draw.head(neckEnd, c.neck[1] + 10)}
      </g>
    );
  }
  const a = quadAngles(gait, p);
  const b = quadAngles(gait, p + 0.07); // far legs slightly out of phase
  const flex = gait === "gallop" ? a.flex : 0.3;
  const half = c.len / 2 - flex * c.len * 0.08;
  const S0: V = [half, 0];
  const H0: V = [-half, 0.02 * flex];
  const front = (an: typeof a, S: V) => {
    const elbow = add(S, dir(an.fU - 15, c.fU));
    const paw = add(elbow, dir(an.fU - an.fF, c.fL));
    return { S, elbow, paw };
  };
  const hind = (an: typeof a, Hp: V) => {
    const knee = add(Hp, dir(an.hT, c.hT));
    const hock = add(knee, dir(an.hT - an.hK, c.hS));
    const paw = add(hock, dir(an.hT - an.hK + an.hA, c.hM));
    return { Hp, knee, hock, paw };
  };
  const fN0 = front(a, S0);
  const fF0 = front(b, S0);
  const hN0 = hind(a, H0);
  const hF0 = hind(b, H0);
  const lowest = Math.min(fN0.paw[1], fF0.paw[1], hN0.paw[1], hF0.paw[1]) - c.paw * 0.6;
  const lift = -lowest + (gait === "gallop" ? 0.04 * Math.max(0, Math.sin((p % 1) * Math.PI * 2 + 0.6)) : 0);
  const S: V = [S0[0], lift];
  const Hp: V = [H0[0], H0[1] + lift];
  const fN = front(a, S);
  const fF = front(b, S);
  const hN = hind(a, Hp);
  const hF = hind(b, Hp);
  const arch = flex * 0.06;
  const mid: V = [(S[0] + Hp[0]) / 2, (S[1] + Hp[1]) / 2 + arch];
  const body = band([add(Hp, [-c.hip[0] * 0.55, -0.01]), Hp, mid, S, add(S, [c.chest[0] * 0.55, 0.03])], [c.hip[0] * 0.8, c.hip[0], c.chest[0] * 0.85 + arch, c.chest[0], c.chest[0] * 0.7], [c.hip[1] * 0.85, c.hip[1], c.belly, c.chest[1], c.chest[1] * 0.75]);
  const bellyPath = band([add(Hp, [0.02, -c.hip[1] * 0.4]), add(mid, [0, -c.belly * 0.55]), add(S, [0, -c.chest[1] * 0.55])], [c.belly * 0.15, c.belly * 0.25, c.chest[1] * 0.25], [c.hip[1] * 0.5, c.belly * 0.45, c.chest[1] * 0.45], 8);
  const nAng = c.neck[1] + neckLift - flex * 8;
  const neckEnd = add(S, [Math.cos(nAng * R) * c.neck[0], Math.sin(nAng * R) * c.neck[0]]);
  const tailAng = c.tail[1] + (gait === "gallop" ? Math.sin((p % 1) * Math.PI * 2) * 12 : 0);
  const tailMid = add(Hp, [-Math.cos(tailAng * R) * c.tail[0] * 0.5 - c.hip[0] * 0.3, -Math.sin(tailAng * R) * c.tail[0] * 0.5 + 0.03]);
  const tailEnd = add(tailMid, [-Math.cos((tailAng - 18) * R) * c.tail[0] * 0.5, -Math.sin((tailAng - 18) * R) * c.tail[0] * 0.5]);
  const fLeg = (l: ReturnType<typeof front>, col: string) => (
    <g>
      <path d={band([add(l.S, [0, 0.04]), l.elbow, l.paw], [c.legW[0] * 1.4, c.legW[1], c.legW[1] * 0.75], [c.legW[0] * 1.2, c.legW[1], c.legW[1] * 0.75], 8)} fill={col} />
      <ellipse cx={(l.paw[0] + c.paw * 0.3) * M} cy={-(l.paw[1] - c.paw * 0.15) * M} rx={c.paw * M} ry={c.paw * 0.5 * M} fill={col} />
    </g>
  );
  const hLeg = (l: ReturnType<typeof hind>, col: string) => (
    <g>
      <path d={band([add(l.Hp, [0.02, 0.05]), l.knee, l.hock, l.paw], [c.legW[2] * 1.3, c.legW[2] * 0.75, c.legW[3], c.legW[3] * 0.8], [c.legW[2] * 1.5, c.legW[2], c.legW[3] * 1.1, c.legW[3] * 0.8], 8)} fill={col} />
      <ellipse cx={(l.paw[0] + c.paw * 0.3) * M} cy={-(l.paw[1] - c.paw * 0.15) * M} rx={c.paw * M} ry={c.paw * 0.5 * M} fill={col} />
    </g>
  );
  return (
    <g>
      <ellipse cx={0} cy={4} rx={(c.len / 2 + 0.3) * M} ry={0.045 * M} fill="#000" opacity={0.18} />
      {fLeg(fF, c.dark)}
      {hLeg(hF, c.dark)}
      <path d={band([add(Hp, [-c.hip[0] * 0.3, 0.03]), tailMid, tailEnd], [c.tail[2], c.tail[2] * 0.85, c.tail[2] * 0.7], [c.tail[2], c.tail[2] * 0.85, c.tail[2] * 0.7], 8)} fill={c.col} />
      {draw.tailTip?.(tailEnd, tailAng)}
      <path d={body} fill={c.col} />
      <path d={bellyPath} fill={c.belly2} opacity={0.9} />
      {draw.pattern?.(body)}
      <path d={band([S, add(S, [Math.cos(nAng * R) * c.neck[0] * 0.5, Math.sin(nAng * R) * c.neck[0] * 0.5]), neckEnd], [c.neck[2] * 1.1, c.neck[2], c.neck[2] * 0.8], [c.neck[2] * 1.2, c.neck[2], c.neck[2] * 0.8], 6)} fill={c.col} />
      {hLeg(hN, c.col)}
      {fLeg(fN, c.col)}
      {draw.head(neckEnd, nAng)}
    </g>
  );
};

/* ---------------- cheetah ---------------- */

const CHEETAH: QuadCfg = {
  len: 0.72, fU: 0.36, fL: 0.36, hT: 0.32, hS: 0.32, hM: 0.2,
  legW: [0.07, 0.035, 0.09, 0.035], chest: [0.1, 0.27], hip: [0.11, 0.12], belly: 0.1,
  neck: [0.26, 18, 0.09], tail: [0.75, 25, 0.035], col: "#e9b44c", dark: "#c9902f", belly2: "#f7e1b0", paw: 0.05,
};
/** Evenly spread solid spots (jittered grid), like a real cheetah coat. */
const cheetahSpots = (seed: number) => {
  const out: (readonly [number, number, number])[] = [];
  for (let r = 0; r < 9; r++) for (let q = 0; q < 24; q++) {
    const j = Math.sin(r * 91.7 + q * 47.3 + seed) * 0.5;
    out.push([(q + 0.5 + j * 0.6 + (r % 2) * 0.5) / 24, (r + 0.5 + j * 0.5) / 9, 0.012 + Math.abs(j) * 0.008] as const);
  }
  return out;
};
const CheetahHead = (e: V, ang: number, panting = 0) => {
  const f0 = (k: V): V => add(e, rot(k, -ang * 0.5 + 10));
  const sk = f0([0.08, 0.02]);
  return (
    <g>
      <ellipse cx={sk[0] * M} cy={-sk[1] * M} rx={0.12 * M} ry={0.095 * M} fill="#e9b44c" />
      <ellipse cx={f0([0.17, -0.02])[0] * M} cy={-f0([0.17, -0.02])[1] * M} rx={0.065 * M} ry={0.055 * M} fill="#f7e1b0" />
      <circle cx={f0([0.22, 0.0])[0] * M} cy={-f0([0.22, 0.0])[1] * M} r={0.018 * M} fill="#2b1d16" />
      <path d={band([f0([0.13, 0.04]), f0([0.15, -0.02]), f0([0.17, -0.07])], [0.008, 0.009, 0.007], [0.008, 0.009, 0.007], 5)} fill="#2b1d16" />
      <ellipse cx={f0([0.12, 0.05])[0] * M} cy={-f0([0.12, 0.05])[1] * M} rx={0.022 * M} ry={0.015 * M} fill="#f2c14e" />
      <circle cx={f0([0.125, 0.05])[0] * M} cy={-f0([0.125, 0.05])[1] * M} r={0.009 * M} fill="#1d1d24" />
      <path d={`M ${P(f0([-0.02, 0.08]))} L ${P(f0([0.0, 0.14]))} L ${P(f0([0.05, 0.09]))} Z`} fill="#c9902f" />
      {panting > 0 && <ellipse cx={f0([0.2, -0.07])[0] * M} cy={-f0([0.2, -0.07])[1] * M + panting * 6} rx={0.03 * M} ry={0.022 * M} fill="#f28482" />}
    </g>
  );
};

export const Cheetah2: React.FC<{ x: number; y: number; s?: number; rate?: number; rest?: boolean; blur?: boolean }> = ({ x, y, s = 1, rate = 2.6, rest, blur }) => {
  const f = useCurrentFrame();
  const p = (f / 60) * rate;
  const spots = cheetahSpots(11);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {blur && [0, 1, 2, 3].map((k) => <rect key={k} x={-0.9 * M - k * 70} y={-0.75 * M + k * 32} width={300 - k * 40} height={8} rx={4} fill="#fff" opacity={0.6 - k * 0.12} />)}
      <Quad
        cfg={CHEETAH}
        gait="gallop"
        p={p}
        rest={rest}
        draw={{
          head: (e, ang) => CheetahHead(e, rest ? 10 : ang, rest ? Math.abs(Math.sin(f / 4)) : 0),
          pattern: (body) => (
            <g>
              <clipPath id={`chSp${x}${y}`}><path d={body} /></clipPath>
              <g clipPath={`url(#chSp${x}${y})`}>
                {spots.map(([u, v, r], i) => <circle key={i} cx={(-0.6 + u * 1.25) * M} cy={-(0.05 + v * 1.0) * M} r={r * M} fill="#3d2c1f" />)}
                <rect x={-1.5 * M} y={-2 * M} width={3 * M} height={2 * M} fill="none" />
              </g>
            </g>
          ),
          tailTip: (t) => (
            <g>
              {[0, 1, 2].map((k) => <circle key={k} cx={(t[0] + 0.05 + k * 0.05) * M} cy={-(t[1] + 0.02 + k * 0.012) * M} r={0.036 * M} fill="none" stroke="#2b1d16" strokeWidth={0.014 * M} />)}
              <circle cx={t[0] * M} cy={-t[1] * M} r={0.04 * M} fill="#fff" />
            </g>
          ),
        }}
      />
    </g>
  );
};

/* ---------------- chihuahua ---------------- */

const CHI: QuadCfg = {
  len: 0.16, fU: 0.08, fL: 0.08, hT: 0.075, hS: 0.07, hM: 0.045,
  legW: [0.018, 0.01, 0.022, 0.01], chest: [0.035, 0.06], hip: [0.035, 0.035], belly: 0.035,
  neck: [0.06, 32, 0.03], tail: [0.11, -60, 0.009], col: "#e0a96d", dark: "#c08552", belly2: "#f3d2a2", paw: 0.014,
};
export const Chihuahua2: React.FC<{ x: number; y: number; s?: number; rate?: number }> = ({ x, y, s = 1, rate = 4.2 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Quad
        cfg={CHI}
        gait="gallop"
        p={(f / 60) * rate}
        draw={{
          head: (e) => {
            const h = (k: V): V => add(e, k);
            return (
              <g>
                {/* huge ears */}
                <path d={`M ${P(h([-0.03, 0.03]))} L ${P(h([-0.06, 0.13]))} L ${P(h([0.01, 0.05]))} Z`} fill="#c08552" />
                <path d={`M ${P(h([0.0, 0.04]))} L ${P(h([0.0, 0.14]))} L ${P(h([0.045, 0.05]))} Z`} fill="#e0a96d" />
                <path d={`M ${P(h([0.008, 0.055]))} L ${P(h([0.008, 0.115]))} L ${P(h([0.033, 0.058]))} Z`} fill="#f4b6a8" />
                <circle cx={h([0.01, 0.02])[0] * M} cy={-h([0.01, 0.02])[1] * M} r={0.045 * M} fill="#e0a96d" />
                <ellipse cx={h([0.055, 0.0])[0] * M} cy={-h([0.055, 0.0])[1] * M} rx={0.025 * M} ry={0.018 * M} fill="#f3d2a2" />
                <circle cx={h([0.078, 0.004])[0] * M} cy={-h([0.078, 0.004])[1] * M} r={0.008 * M} fill="#1d1d24" />
                <circle cx={h([0.03, 0.03])[0] * M} cy={-h([0.03, 0.03])[1] * M} r={0.014 * M} fill="#1d1d24" />
                <circle cx={h([0.034, 0.034])[0] * M} cy={-h([0.034, 0.034])[1] * M} r={0.005 * M} fill="#fff" />
                <path d={band([h([-0.03, -0.03]), h([0.02, -0.04])], [0.008, 0.008], [0.008, 0.008], 3)} fill="#e63946" />
              </g>
            );
          },
        }}
      />
    </g>
  );
};

/* ---------------- kudu (Kalahari antelope) ---------------- */

const KUDU: QuadCfg = {
  len: 1.0, fU: 0.42, fL: 0.5, hT: 0.38, hS: 0.42, hM: 0.32,
  legW: [0.08, 0.035, 0.11, 0.035], chest: [0.16, 0.34], hip: [0.17, 0.2], belly: 0.2,
  neck: [0.5, 52, 0.1], tail: [0.4, 70, 0.03], col: "#a0826d", dark: "#7d6352", belly2: "#d8c3a5", paw: 0.04,
};
export const Kudu: React.FC<{ x: number; y: number; s?: number; mode?: "run" | "stand" | "rest"; rate?: number; flip?: boolean }> = ({ x, y, s = 1, mode = "stand", rate = 2.2, flip }) => {
  const f = useCurrentFrame();
  const pant = mode === "rest" ? Math.sin(f / 5) * 0.01 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Quad
        cfg={KUDU}
        gait={mode === "run" ? "gallop" : "stand"}
        p={(f / 60) * rate}
        rest={mode === "rest"}
        tuck
        draw={{
          head: (e) => {
            const h = (k: V): V => add(e, add(k, [0, pant]));
            return (
              <g>
                {/* spiral horns */}
                <path d={band([h([-0.02, 0.1]), h([-0.1, 0.3]), h([0.0, 0.45]), h([-0.1, 0.62]), h([-0.02, 0.8])], [0.018, 0.016, 0.014, 0.012, 0.006], [0.018, 0.016, 0.014, 0.012, 0.006], 6)} fill="#4a3a2e" />
                <ellipse cx={h([-0.06, 0.1])[0] * M} cy={-h([-0.06, 0.1])[1] * M} rx={0.09 * M} ry={0.04 * M} fill="#7d6352" transform={`rotate(-30 ${h([-0.06, 0.1])[0] * M} ${-h([-0.06, 0.1])[1] * M})`} />
                <path d={band([h([0.0, 0.05]), h([0.12, -0.02]), h([0.22, -0.1])], [0.07, 0.05, 0.035], [0.06, 0.045, 0.03], 6)} fill="#a0826d" />
                <path d={band([h([0.05, 0.06]), h([0.12, 0.0])], [0.01, 0.01], [0.01, 0.01], 3)} fill="#f1e3c6" />
                <circle cx={h([0.06, 0.04])[0] * M} cy={-h([0.06, 0.04])[1] * M} r={0.015 * M} fill="#1d1d24" />
                <circle cx={h([0.22, -0.1])[0] * M} cy={-h([0.22, -0.1])[1] * M} r={0.015 * M} fill="#2b1d16" />
              </g>
            );
          },
          pattern: (body) => (
            <g>
              <clipPath id={`kuSt${x}${y}`}><path d={body} /></clipPath>
              <g clipPath={`url(#kuSt${x}${y})`}>
                {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={(-0.4 + i * 0.13) * M} y={-2.5 * M} width={0.015 * M} height={2.5 * M} fill="#f1e3c6" opacity={0.8} />)}
              </g>
            </g>
          ),
        }}
      />
    </g>
  );
};

/* =========================================================================
 * T-Rex, true scale (hip ~3 m, ~12 m long), running right.
 * ========================================================================= */

const REX_KEYS = [
  [0.0, 22, 30, 60],
  [0.25, 0, 45, 70],
  [0.5, -22, 30, 80],
  [0.7, -5, 80, 95],
  [0.85, 20, 60, 70],
  [1.0, 22, 30, 60],
];
export const TRex2: React.FC<{ x: number; y: number; s?: number; rate?: number }> = ({ x, y, s = 1, rate = 0.9 }) => {
  const f = useCurrentFrame();
  const p = (f / 60) * rate;
  const leg = (hip: V, q: number) => {
    const [th, kn, an] = keyed(REX_KEYS, q);
    const knee = add(hip, dir(th + 10, 1.3));
    const ankle = add(knee, dir(th + 10 - kn - 25, 1.3));
    const toe = add(ankle, dir(th + 10 - kn - 25 + an, 0.75));
    return { hip, knee, ankle, toe };
  };
  const a0 = leg([0, 0], p);
  const b0 = leg([0, 0], p + 0.5);
  const hipH = -Math.min(a0.toe[1], b0.toe[1], a0.ankle[1], b0.ankle[1]) + 0.12;
  const hip: V = [0, hipH];
  const near = leg(hip, p);
  const far = leg(hip, p + 0.5);
  const sway = Math.sin(p * Math.PI * 2) * 0.12;
  const sp = (v: V): V => add(hip, v);
  // spine, tail to head; left = top, right = bottom
  const bodyPts: V[] = [sp([-6.4, 0.5 + sway]), sp([-4.4, 0.65 + sway * 0.6]), sp([-2.2, 0.85]), sp([0, 0.95]), sp([1.4, 0.95]), sp([2.4, 1.25]), sp([2.9, 1.7])];
  const body = band(bodyPts, [0.06, 0.28, 0.5, 0.62, 0.62, 0.48, 0.42], [0.06, 0.3, 0.6, 0.9, 1.0, 0.5, 0.42]);
  const bellyPts: V[] = [sp([-2.0, 0.45]), sp([0, 0.25]), sp([1.3, 0.25]), sp([2.3, 0.85])];
  const belly = band(bellyPts, [0.1, 0.2, 0.22, 0.12], [0.2, 0.3, 0.3, 0.2]);
  const jaw = Math.abs(Math.sin(p * Math.PI * 2)) * 6;
  const head = sp([3.15, 1.95]);
  const H = (k: V): V => add(head, k);
  const legDraw = (l: ReturnType<typeof leg>, col: string) => (
    <g>
      <path d={band([add(l.hip, [0.1, 0.3]), l.hip, l.knee], [0.7, 0.65, 0.3], [0.55, 0.6, 0.32], 8)} fill={col} />
      <path d={band([l.knee, l.ankle], [0.25, 0.14], [0.3, 0.14], 6)} fill={col} />
      <path d={band([l.ankle, l.toe], [0.14, 0.08], [0.12, 0.06], 5)} fill={col} />
      {[0.0, 0.12].map((k) => <path key={k} d={`M ${P(add(l.toe, [0.05, k - 0.02]))} l ${0.14 * M} ${0.04 * M} l ${-0.04 * M} ${-0.07 * M} Z`} fill="#e8dcc4" />)}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-0.5 * M} cy={8} rx={4.5 * M} ry={0.18 * M} fill="#000" opacity={0.18} />
      {legDraw(far, "#3f6644")}
      <path d={band([sp([1.6, 0.4]), sp([1.95, 0.15]), sp([2.15, 0.25])], [0.08, 0.06, 0.04], [0.08, 0.06, 0.04], 4)} fill="#3f6644" />
      <path d={body} fill="#5e8c61" />
      <path d={belly} fill="#a9c48a" opacity={0.85} />
      {/* back stripes */}
      {Array.from({ length: 9 }).map((_, i) => { const t = -4 + i * 0.7; return <path key={i} d={band([sp([t, 1.2 - Math.abs(t) * 0.06]), sp([t + 0.18, 0.75 - Math.abs(t) * 0.05])], [0.07, 0.02], [0.07, 0.02], 3)} fill="#4a7350" />; })}
      <path d={band([sp([-4.5, 1.3]), sp([-2, 1.75]), sp([0.5, 1.82]), sp([2.2, 1.6])], [0.03, 0.04, 0.04, 0.03], [0.0, 0.0, 0.0, 0.0], 8)} fill="#8fbf8a" opacity={0.7} />
      {/* head: skull, jaw, teeth */}
      <path d={`M ${[H([-0.4, 0.45]), H([0.3, 0.55]), H([1.1, 0.35]), H([1.25, 0.05]), H([1.2, -0.12]), H([-0.1, -0.12]), H([-0.45, 0.0])].map(P).join(" L ")} Z`} fill="#5e8c61" />
      <g transform={`rotate(${jaw} ${H([-0.2, -0.1])[0] * M} ${-H([-0.2, -0.1])[1] * M})`}>
        <path d={`M ${[H([-0.3, -0.12]), H([1.1, -0.14]), H([1.05, -0.35]), H([0.0, -0.45]), H([-0.4, -0.25])].map(P).join(" L ")} Z`} fill="#4a7350" />
        <path d={`M ${[H([-0.2, -0.2]), H([1.0, -0.25]), H([0.9, -0.33]), H([0.0, -0.38])].map(P).join(" L ")} Z`} fill="#a9c48a" />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${P(H([0.1 + i * 0.12, -0.13]))} l ${0.04 * M} ${-0.09 * M} l ${0.04 * M} ${0.09 * M} Z`} fill="#fffbe8" />)}
      </g>
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${P(H([0.05 + i * 0.13, -0.12]))} l ${0.04 * M} ${0.12 * M} l ${0.04 * M} ${-0.12 * M} Z`} fill="#fffbe8" />)}
      <ellipse cx={H([0.25, 0.3])[0] * M} cy={-H([0.25, 0.3])[1] * M} rx={0.11 * M} ry={0.06 * M} fill="#4a7350" />
      <circle cx={H([0.28, 0.25])[0] * M} cy={-H([0.28, 0.25])[1] * M} r={0.055 * M} fill="#ffd36e" />
      <rect x={H([0.27, 0.3])[0] * M} y={-H([0.27, 0.3])[1] * M} width={0.022 * M} height={0.1 * M} rx={4} fill="#14101f" />
      <ellipse cx={H([1.12, 0.22])[0] * M} cy={-H([1.12, 0.22])[1] * M} rx={0.06 * M} ry={0.03 * M} fill="#2f4a33" />
      <path d={band([H([-0.35, 0.5]), H([0.5, 0.58]), H([1.05, 0.38])], [0.02, 0.025, 0.015], [0, 0, 0], 6)} fill="#8fbf8a" opacity={0.8} />
      {/* tiny arms */}
      <path d={band([sp([2.0, 0.55]), sp([2.35, 0.3 + sway]), sp([2.6, 0.38 + sway])], [0.09, 0.06, 0.04], [0.09, 0.06, 0.04], 5)} fill="#4a7350" />
      {legDraw(near, "#5e8c61")}
      <path d={band([add(near.hip, [0.25, 0.4]), add(near.knee, [0.1, 0.25])], [0.08, 0.05], [0, 0], 4)} fill="#8fbf8a" opacity={0.5} />
      {[0, 1, 2].map((k) => { const q = ((f + k * 15) % 45) / 45; return <path key={k} d={`M ${(-0.5 + k * 0.6) * M} ${-(hipH + 1.7) * M + q * 80} q -10 22 0 32 q 10 -10 0 -32 Z`} fill="#bde8f5" opacity={0.9 - q} />; })}
    </g>
  );
};

/* =========================================================================
 * Grandma on a mobility scooter (true scale, ~1.2 m long).
 * ========================================================================= */
export const Grandma2: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const spin = f * 9;
  const wobble = Math.sin(f / 3) * 0.004;
  const scarf = Math.sin(f / 4) * 0.03;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={0.7 * M} ry={0.05 * M} fill="#000" opacity={0.2} />
      {/* safety flag on a tall whip */}
      <path d={`M ${P([-0.5, 0.35])} L ${P([-0.56, 1.9])}`} stroke="#adb5bd" strokeWidth={4} />
      <path d={`M ${P([-0.56, 1.9])} L ${P([-0.86 + scarf, 1.82])} L ${P([-0.56, 1.72])} Z`} fill="#ff6b35" />
      {[-0.42, 0.42].map((wx) => (
        <g key={wx} transform={`translate(${wx * M} ${-0.13 * M}) rotate(${spin})`}>
          <circle r={0.13 * M} fill="#23252b" />
          <circle r={0.065 * M} fill="#adb5bd" />
          <rect x={-3} y={-0.06 * M} width={6} height={0.12 * M} fill="#6c757d" />
        </g>
      ))}
      {/* deck and body shell */}
      <path d={`M ${[[-0.62, 0.18], [0.55, 0.18], [0.66, 0.3], [0.5, 0.36], [-0.55, 0.36], [-0.66, 0.28]].map((p) => P(p as V)).join(" L ")} Z`} fill="#c1121f" />
      <path d={`M ${[[-0.6, 0.31], [0.55, 0.31], [0.5, 0.36], [-0.55, 0.36]].map((p) => P(p as V)).join(" L ")} Z`} fill="#e63946" />
      <circle cx={0.6 * M} cy={-0.27 * M} r={0.035 * M} fill="#ffe8a3" />
      {/* steering column, tiller, basket */}
      <path d={band([[0.45, 0.35], [0.36, 0.95]], [0.025, 0.02], [0.025, 0.02], 3)} fill="#495057" />
      <path d={band([[0.28, 0.98], [0.46, 0.98]], [0.02, 0.02], [0.02, 0.02], 3)} fill="#343a40" />
      <path d={`M ${[[0.42, 0.8], [0.68, 0.8], [0.64, 0.62], [0.45, 0.62]].map((p) => P(p as V)).join(" L ")} Z`} fill="#c9a66b" />
      {[0.47, 0.53, 0.59].map((bx) => <path key={bx} d={`M ${P([bx, 0.8])} L ${P([bx - 0.01, 0.62])}`} stroke="#a3824f" strokeWidth={3} />)}
      <circle cx={0.5 * M} cy={-0.84 * M} r={0.04 * M} fill="#90be6d" />
      {/* seat */}
      <path d={band([[-0.35, 0.36], [-0.3, 0.52]], [0.04, 0.04], [0.04, 0.04], 3)} fill="#495057" />
      <path d={band([[-0.48, 0.56], [0.05, 0.56]], [0.06, 0.06], [0.05, 0.05], 3)} fill="#343a40" />
      <path d={band([[-0.45, 0.58], [-0.5, 1.05]], [0.05, 0.04], [0.05, 0.04], 3)} fill="#343a40" />
      {/* grandma: legs, cardigan, arms, head */}
      <path d={band([[-0.15, 0.66], [0.12, 0.66], [0.2, 0.36]], [0.08, 0.075, 0.05], [0.08, 0.07, 0.05], 6)} fill="#6c757d" />
      <ellipse cx={0.25 * M} cy={-0.34 * M} rx={0.07 * M} ry={0.03 * M} fill="#6d3b2e" />
      <path d={band([[-0.25, 0.6], [-0.2, 0.9], [-0.12, 1.12]], [0.13, 0.13, 0.09], [0.14, 0.14, 0.1], 6)} fill="#f28482" />
      <path d={band([[-0.1, 1.04], [0.1, 0.92 + wobble], [0.3, 0.98]], [0.035, 0.03, 0.028], [0.035, 0.03, 0.028], 5)} fill="#e76f7d" />
      <circle cx={0.32 * M} cy={-0.98 * M} r={0.032 * M} fill="#f1c8a0" />
      <path d={band([[-0.17, 1.16], [-0.35 + scarf, 1.1], [-0.55 + scarf * 2, 1.14]], [0.03, 0.025, 0.02], [0.03, 0.025, 0.02], 6)} fill="#4fb3a3" />
      <circle cx={-0.08 * M} cy={-1.26 * M} r={0.11 * M} fill="#f1c8a0" />
      <path d={`M ${P([-0.19, 1.27])} Q ${P([-0.17, 1.42])} ${P([-0.05, 1.39])} Q ${P([0.04, 1.36])} ${P([0.02, 1.3])} Q ${P([-0.07, 1.33])} ${P([-0.12, 1.22])} Z`} fill="#dee2e6" />
      <circle cx={-0.17 * M} cy={-1.37 * M} r={0.05 * M} fill="#dee2e6" />
      <circle cx={0.0 * M} cy={-1.26 * M} r={0.03 * M} fill="none" stroke="#3d2c5c" strokeWidth={3} />
      <path d={`M ${P([0.02, 1.18])} q 8 4 14 -2`} fill="none" stroke="#a96f4b" strokeWidth={3} strokeLinecap="round" />
      <path d={`M ${P([-0.03, 1.31])} l 14 -4`} stroke="#8d8f9c" strokeWidth={4} strokeLinecap="round" />
      {[0, 1].map((k) => <rect key={k} x={-0.95 * M - ((f * 3 + k * 30) % 60)} y={-(0.55 + k * 0.25) * M} width={50} height={6} rx={3} fill="#fff" opacity={0.6} />)}
    </g>
  );
};

/* =========================================================================
 * Water world: river, hippo, crocodile, canoe.
 * ========================================================================= */

export const River2: React.FC<{ waterY: number; children?: React.ReactNode; front?: React.ReactNode }> = ({ waterY, children, front }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="rvSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fb7d8" />
          <stop offset="0.7" stopColor="#cfe6e0" />
          <stop offset="1" stopColor="#f6e3b4" />
        </linearGradient>
        <linearGradient id="rvWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fa8a0" />
          <stop offset="1" stopColor="#1f6f78" />
        </linearGradient>
      </defs>
      <rect x={-2000} y={-2000} width={6000} height={2000 + waterY} fill="url(#rvSky)" />
      <path d={`M -2000 ${waterY - 170} Q -400 ${waterY - 260} 600 ${waterY - 190} Q 1400 ${waterY - 140} 2400 ${waterY - 220} L 4000 ${waterY - 200} L 4000 ${waterY} L -2000 ${waterY} Z`} fill="#9cc08a" />
      <path d={`M -2000 ${waterY - 60} Q 0 ${waterY - 120} 900 ${waterY - 70} Q 1800 ${waterY - 30} 4000 ${waterY - 90} L 4000 ${waterY} L -2000 ${waterY} Z`} fill="#6a994e" />
      {[[-200, 1.1], [300, 0.8], [1250, 1.0], [1700, 0.7], [2300, 0.9]].map(([tx, sc], i) => (
        <g key={i} transform={`translate(${tx} ${waterY - 70}) scale(${sc})`}>
          <rect x={-10} y={-200} width={20} height={200} fill="#5c4033" />
          <path d="M -180 -190 Q 0 -300 180 -190 Q 0 -160 -180 -190 Z" fill="#386641" />
          <path d="M -120 -230 Q 0 -310 120 -230 Q 0 -215 -120 -230 Z" fill="#4c7a3d" />
        </g>
      ))}
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M ${-1500 + i * 220} ${waterY - 6} q 6 -60 14 -90 q 4 40 6 90 Z`} fill="#4c7a3d" />)}
      <rect x={-2000} y={waterY} width={6000} height={2000} fill="url(#rvWater)" />
      {children}
      {/* water in front of the animals: semi-transparent, with moving glints */}
      <rect x={-2000} y={waterY + 6} width={6000} height={2000} fill="#1f6f78" opacity={0.72} />
      <rect x={-2000} y={waterY} width={6000} height={8} fill="#a8dadc" opacity={0.7} />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={((i * 263 + f * 2.5) % 3600) - 1000} y={waterY + 30 + (i % 5) * 50} width={120 - (i % 3) * 30} height={6} rx={3} fill="#cdeff0" opacity={0.45} />)}
      {front}
    </g>
  );
};

/** Ripple rings at the waterline. */
export const Ripples: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((k) => { const q = ((f + k * 20) % 60) / 60; return <ellipse key={k} cx={x} cy={y + 4} rx={w * (0.6 + q * 0.6)} ry={10 + q * 10} fill="none" stroke="#e0fbfc" strokeWidth={4} opacity={0.7 * (1 - q)} />; })}
    </g>
  );
};

/**
 * Hippo, side view facing right, true scale (head ~1.1 m long). Origin = jaw hinge.
 * open 0..1 = up to the famous ~150 degree gape.
 */
export const Hippo2: React.FC<{ x: number; y: number; open?: number; s?: number; layer?: "all" | "back" | "front" }> = ({ x, y, open = 0, s = 1, layer = "all" }) => {
  const f = useCurrentFrame();
  const up = -open * 50;
  const down = open * 40;
  const back = layer !== "front";
  const frontL = layer !== "back";
  const col = "#8e7f8d";
  const dark = "#776a78";
  const pink = "#e7a1a8";
  const ear = Math.sin(f / 8) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {back && (<>
      {/* body behind, mostly under water */}
      <path d={band([[-3.3, -0.55], [-2.2, -0.3], [-1.0, -0.25], [-0.35, -0.15]], [0.5, 0.75, 0.75, 0.55], [0.6, 0.9, 0.9, 0.6])} fill={dark} />
      <path d={band([[-3.0, -0.05], [-1.6, 0.4], [-0.6, 0.38]], [0.05, 0.06, 0.04], [0, 0, 0], 8)} fill="#a596a3" opacity={0.7} />
      {/* mouth interior */}
      <path d={`M 0 0 L ${P(rot([1.0, 0.0], up))} L ${P(rot([1.0, 0.0], down))} Z`} fill="#b5545f" />
      <path d={`M 0 0 L ${P(rot([0.9, -0.05], up * 0.5 + down * 0.5 - 2))} L ${P(rot([0.9, 0.05], up * 0.5 + down * 0.5 + 2))} Z`} fill="#d66d7a" />
      {/* lower jaw with huge tusks */}
      <g transform={`rotate(${down})`}>
        <path d={`M ${[[-0.45, -0.05], [0.0, 0.0], [0.95, -0.02], [1.0, -0.18], [0.85, -0.38], [0.2, -0.45], [-0.3, -0.35]].map((p) => P(p as V)).join(" L ")} Z`} fill={col} />
        <path d={band([[0.0, -0.4], [0.8, -0.32]], [0.05, 0.04], [0.04, 0.03], 4)} fill={pink} opacity={0.6} />
        <path d={band([[0.62, -0.02], [0.7, 0.2], [0.62, 0.42]], [0.05, 0.045, 0.012], [0.04, 0.035, 0.008], 6)} fill="#f4ecdc" />
        <path d={band([[0.82, -0.02], [0.87, 0.12]], [0.025, 0.012], [0.025, 0.012], 3)} fill="#f4ecdc" />
        <path d={band([[0.05, -0.01], [0.9, -0.01]], [0.02, 0.02], [0.0, 0.0], 3)} fill={pink} />
      </g>
      </>)}
      {/* upper head */}
      {frontL && <g transform={`rotate(${up})`}>
        <path d={`M ${[[-0.6, -0.05], [-0.58, 0.35], [-0.42, 0.55], [-0.15, 0.62], [0.12, 0.5], [0.4, 0.5], [0.72, 0.56], [0.98, 0.42], [1.06, 0.15], [1.02, 0.0], [0.0, 0.0]].map((p) => P(p as V)).join(" L ")} Z`} fill={col} />
        <path d={band([[-0.4, 0.5], [-0.1, 0.58], [0.3, 0.45], [0.8, 0.46]], [0.04, 0.05, 0.04, 0.03], [0, 0, 0, 0], 8)} fill="#a596a3" />
        <path d={band([[0.05, 0.01], [0.95, 0.01]], [0.0, 0.0], [0.03, 0.03], 3)} fill={pink} />
        <path d={band([[0.85, 0.0], [0.88, -0.12]], [0.02, 0.01], [0.02, 0.01], 3)} fill="#f4ecdc" />
        <ellipse cx={-0.15 * M} cy={-0.56 * M} rx={0.08 * M} ry={0.06 * M} fill={col} />
        <circle cx={-0.13 * M} cy={-0.57 * M} r={0.035 * M} fill="#1d1d24" />
        <circle cx={-0.12 * M} cy={-0.585 * M} r={0.012 * M} fill="#fff" />
        <g transform={`rotate(${ear} ${-0.42 * M} ${-0.55 * M})`}>
          <ellipse cx={-0.45 * M} cy={-0.62 * M} rx={0.04 * M} ry={0.07 * M} fill={dark} />
          <ellipse cx={-0.45 * M} cy={-0.62 * M} rx={0.02 * M} ry={0.045 * M} fill={pink} />
        </g>
        <ellipse cx={0.78 * M} cy={-0.5 * M} rx={0.045 * M} ry={0.025 * M} fill="#3a3040" />
        {/* upper canines and incisors */}
        <path d={band([[0.7, 0.0], [0.72, -0.1]], [0.025, 0.012], [0.025, 0.012], 3)} fill="#f4ecdc" />
      </g>}
    </g>
  );
};

/** Wooden canoe (4.5 m), side view. `snap` 0..1 breaks it in the middle into a V. */
export const Canoe2: React.FC<{ x: number; y: number; snap?: number }> = ({ x, y, snap = 0 }) => {
  const half = (sign: number) => {
    const pts: V[] = sign > 0 ? [[0, 0.05], [2.25, 0.32], [2.1, 0.15], [1.6, -0.12], [0, -0.18]] : [[0, 0.05], [-2.25, 0.32], [-2.1, 0.15], [-1.6, -0.12], [0, -0.18]];
    return (
      <g transform={`rotate(${-sign * snap * 14})`}>
        <path d={`M ${pts.map(P).join(" L ")} Z`} fill="#c97c4b" />
        <path d={band([[0, 0.04], [sign * 2.2, 0.3]], [0.03, 0.03], [0.03, 0.03], 3)} fill="#8a5a3c" />
        <path d={band([[sign * 0.6, -0.02], [sign * 1.4, 0.0]], [0.02, 0.02], [0.02, 0.02], 3)} fill="#e09a6a" opacity={0.6} />
        <rect x={sign > 0 ? 0.9 * M : -1.0 * M} y={-0.06 * M} width={0.1 * M} height={0.1 * M} fill="#8a5a3c" />
        {snap > 0.05 && [0, 1, 2].map((k) => <path key={k} d={`M ${P([sign * 0.02, -0.15 + k * 0.08])} l ${sign * 18} ${-10 + k * 6} l ${-sign * 6} 8 Z`} fill="#e9c08f" />)}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y + snap * 18})`}>
      {half(-1)}
      {half(1)}
    </g>
  );
};

/**
 * Saltwater crocodile, side view facing right, true scale (~5 m, head ~0.7 m). Origin = jaw hinge.
 * `body` draws the whole animal trailing to the left; `tape` wraps the snout.
 */
export const Croc2: React.FC<{ x: number; y: number; open?: number; s?: number; body?: boolean; tape?: number; floating?: boolean }> = ({ x, y, open = 0, s = 1, body = true, tape = 0, floating }) => {
  const f = useCurrentFrame();
  const up = -open * 32;
  const down = open * 6;
  const col = "#7a7a4e";
  const dark = "#55553a";
  const cream = "#e3d8a8";
  const tail = Math.sin(f / 20) * 0.08;
  const teeth = (y0: number, dirn: number, from: number, to: number, n: number) => Array.from({ length: n }).map((_, i) => { const tx = from + ((to - from) * i) / (n - 1); const h = 0.035 + (i % 3 === 1 ? 0.02 : 0); return <path key={i} d={`M ${P([tx - 0.014, y0])} L ${P([tx, y0 + dirn * h])} L ${P([tx + 0.014, y0])} Z`} fill="#fffbe8" />; });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {body && (
        <g>
          {!floating && <ellipse cx={-2.2 * M} cy={0.24 * M} rx={2.6 * M} ry={0.06 * M} fill="#000" opacity={0.18} />}
          <path d={band([[-4.7, 0.0 + tail], [-3.6, 0.02 + tail * 0.6], [-2.3, 0.05], [-1.2, 0.05], [-0.4, 0.04]], [0.03, 0.12, 0.24, 0.28, 0.17], [0.03, 0.1, 0.2, 0.22, 0.15])} fill={col} />
          <path d={band([[-3.4, -0.08], [-2.2, -0.12], [-1.1, -0.12]], [0.0, 0.0, 0.0], [0.06, 0.08, 0.07], 8)} fill={cream} opacity={0.7} />
          {Array.from({ length: 9 }).map((_, i) => { const t = -4.2 + i * 0.45; return <path key={`bd${i}`} d={band([[t, 0.2], [t + 0.08, -0.05]], [0.06, 0.04], [0.06, 0.04], 3)} fill={dark} opacity={0.55} />; })}
          {Array.from({ length: 20 }).map((_, i) => { const t = -4.4 + i * 0.2; const top = t < -2.3 ? 0.03 + (t + 4.7) * 0.09 + tail * 0.5 : 0.28; return <path key={i} d={`M ${P([t - 0.05, top])} L ${P([t, top + 0.07])} L ${P([t + 0.05, top])} Z`} fill={dark} />; })}
          {!floating && [-1.0, -2.5].map((lx) => <path key={lx} d={band([[lx, -0.05], [lx + 0.15, -0.18], [lx + 0.05, -0.25]], [0.07, 0.05, 0.04], [0.07, 0.05, 0.04], 5)} fill={dark} />)}
        </g>
      )}
      {/* lower jaw */}
      <g transform={`rotate(${down})`}>
        <path d={`M ${[[-0.25, 0.02], [0.68, 0.0], [0.7, -0.05], [0.5, -0.09], [0.0, -0.14], [-0.3, -0.12]].map((p) => P(p as V)).join(" L ")} Z`} fill={cream} />
        <path d={`M ${[[-0.25, 0.02], [0.68, 0.0], [0.62, -0.03], [-0.2, -0.04]].map((p) => P(p as V)).join(" L ")} Z`} fill={dark} opacity={0.5} />
        {teeth(0.0, 1, 0.05, 0.64, 11)}
      </g>
      {/* upper jaw and skull */}
      <g transform={`rotate(${up})`}>
        {open > 0.05 && <path d={`M ${[[0.0, 0.0], [0.66, 0.0], [0.6, -0.02], [0.0, -0.03]].map((p) => P(p as V)).join(" L ")} Z`} fill="#e8c6a0" />}
        <path d={`M ${[[-0.4, 0.0], [-0.4, 0.17], [-0.2, 0.2], [0.05, 0.13], [0.3, 0.1], [0.55, 0.085], [0.66, 0.1], [0.72, 0.06], [0.7, 0.0]].map((p) => P(p as V)).join(" L ")} Z`} fill={col} />
        {/* raised eye and nostril bumps */}
        <ellipse cx={-0.12 * M} cy={-0.21 * M} rx={0.07 * M} ry={0.045 * M} fill={col} />
        <ellipse cx={-0.1 * M} cy={-0.215 * M} rx={0.032 * M} ry={0.025 * M} fill="#d4c34a" />
        <rect x={-0.105 * M} y={-0.24 * M} width={0.008 * M} height={0.05 * M} rx={2} fill="#14101f" />
        <ellipse cx={0.66 * M} cy={-0.11 * M} rx={0.035 * M} ry={0.022 * M} fill={dark} />
        {[0.1, 0.25, 0.4, 0.52].map((bx) => <ellipse key={bx} cx={bx * M} cy={-(0.11 - bx * 0.035) * M} rx={0.03 * M} ry={0.012 * M} fill={dark} opacity={0.7} />)}
        <path d={band([[-0.35, 0.16], [0.1, 0.13], [0.6, 0.09]], [0.012, 0.012, 0.01], [0, 0, 0], 6)} fill="#9a9a66" />
        {teeth(0.0, -1, 0.08, 0.66, 11)}
      </g>
      {/* silver tape wraps around the closed snout */}
      {Array.from({ length: tape }).map((_, i) => (
        <g key={i} transform={`translate(${(0.3 + i * 0.1) * M} 0)`}>
          <rect x={-0.03 * M} y={-0.12 * M} width={0.06 * M} height={0.27 * M} rx={6} fill="#b8bec6" />
          <rect x={-0.03 * M} y={-0.12 * M} width={0.02 * M} height={0.27 * M} rx={4} fill="#e6eaef" />
        </g>
      ))}
    </g>
  );
};

/* =========================================================================
 * Kangaroo (red kangaroo, ~1.8 m), hopping right. air 0..1 = one hop (0 = on the ground).
 * ========================================================================= */
export const Kangaroo2: React.FC<{ x: number; y: number; air?: number; h?: number; s?: number }> = ({ x, y, air = 0, h = 0.4, s = 1 }) => {
  const t = Math.min(1, Math.max(0, air));
  const lift = Math.sin(t * Math.PI) * h;
  const e = air > 0 && air < 1 ? Math.min(1, Math.sin(t * Math.PI) * 1.6) : 0; // stretched out in flight
  const c = "#b5734a";
  const d = "#94593a";
  const l = "#e8c29a";
  const L = (a: V, b: V): V => [lerp(a[0], b[0], e), lerp(a[1], b[1], e)];
  const hip: V = [-0.05, 0.55 + 0.1 * e];
  const knee = add(hip, L([0.3, -0.2], [0.1, -0.33]));
  const heel = add(knee, L([-0.37, -0.29], [-0.32, -0.25]));
  const toe = add(heel, L([0.47, -0.06], [-0.38, -0.12]));
  const tailBase = add(hip, [-0.15, -0.02]);
  const tailTip = L([-1.0, 0.03], add(tailBase, [-0.95, 0.15]));
  const tailMid: V = [(tailBase[0] + tailTip[0]) / 2, (tailBase[1] + tailTip[1]) / 2 + 0.08];
  const lean = lerp(28, 55, e);
  const U = (v: V): V => add(hip, rot(v, lean));
  const hd = U([0.06, 0.98]);
  const H = (k: V): V => add(hd, rot(k, -lean * 0.6));
  return (
    <g transform={`translate(${x} ${y - lift * M}) scale(${s})`}>
      {air === 0 && <ellipse cx={0} cy={4} rx={0.7 * M} ry={0.05 * M} fill="#000" opacity={0.2} />}
      {/* far leg */}
      <path d={band([add(hip, [0.03, 0.0]), add(knee, [0.04, 0.0]), add(heel, [0.04, 0.0]), add(toe, [0.04, 0.0])], [0.08, 0.05, 0.03, 0.022], [0.08, 0.05, 0.03, 0.02])} fill={d} />
      {/* tail */}
      <path d={band([tailBase, tailMid, tailTip], [0.12, 0.07, 0.025], [0.11, 0.06, 0.025])} fill={c} />
      {/* body: pear shape, belly lighter */}
      <path d={band([U([0, -0.05]), U([0.0, 0.3]), U([0.02, 0.62]), U([0.04, 0.86])], [0.22, 0.2, 0.14, 0.08], [0.22, 0.2, 0.13, 0.07])} fill={c} />
      <path d={band([U([0.1, 0.0]), U([0.12, 0.32]), U([0.1, 0.62])], [0.0, 0.0, 0.0], [0.12, 0.12, 0.07], 8)} fill={l} />
      {/* near leg: big thigh, long shin, long foot */}
      <path d={band([add(hip, [0.0, 0.08]), hip, knee], [0.2, 0.2, 0.08], [0.2, 0.2, 0.08], 8)} fill={c} />
      <path d={band([knee, heel], [0.06, 0.035], [0.06, 0.035], 6)} fill={c} />
      <path d={band([heel, toe], [0.035, 0.025], [0.03, 0.02], 6)} fill={c} />
      <path d={band([add(hip, [0.05, 0.12]), add(knee, [0.0, 0.08])], [0.06, 0.03], [0, 0], 4)} fill={l} opacity={0.4} />
      {/* short arms */}
      <path d={band([U([0.1, 0.7]), U([0.2, 0.55]), U([0.26, 0.48])], [0.035, 0.03, 0.022], [0.035, 0.03, 0.022], 5)} fill={d} />
      {/* head: ears, long face, nose */}
      <path d={band([H([-0.06, 0.06]), H([-0.1, 0.24])], [0.035, 0.008], [0.04, 0.008], 4)} fill={d} />
      <path d={band([H([0.0, 0.07]), H([-0.01, 0.26])], [0.035, 0.008], [0.04, 0.008], 4)} fill={c} />
      <path d={band([H([0.0, 0.09]), H([-0.005, 0.22])], [0.012, 0.004], [0.015, 0.004], 4)} fill="#e7a1a8" />
      <path d={band([U([0.04, 0.8]), H([-0.04, 0.0]), H([0.1, -0.01]), H([0.22, -0.04])], [0.07, 0.085, 0.065, 0.035], [0.07, 0.07, 0.055, 0.03], 6)} fill={c} />
      <circle cx={H([0.05, 0.02])[0] * M} cy={-H([0.05, 0.02])[1] * M} r={0.018 * M} fill="#1d1d24" />
      <circle cx={H([0.055, 0.026])[0] * M} cy={-H([0.055, 0.026])[1] * M} r={0.006 * M} fill="#fff" />
      <circle cx={H([0.23, -0.035])[0] * M} cy={-H([0.23, -0.035])[1] * M} r={0.017 * M} fill="#2b1d16" />
    </g>
  );
};

/* =========================================================================
 * Sigma animals: front-view poses for the opening (absurd on purpose, anatomy kept real).
 * ========================================================================= */

/** Sigma sunglasses + optional gold chain, in metres around a face centre. */
const Shades: React.FC<{ c: V; w: number }> = ({ c, w }) => (
  <g>
    <path d={`M ${P([c[0] - w, c[1] + 0.02])} L ${P([c[0] + w, c[1] + 0.02])} L ${P([c[0] + w * 0.92, c[1] - 0.025])} Q ${P([c[0] + w * 0.5, c[1] - 0.05])} ${P([c[0] + 0.012, c[1] - 0.01])} L ${P([c[0] - 0.012, c[1] - 0.01])} Q ${P([c[0] - w * 0.5, c[1] - 0.05])} ${P([c[0] - w * 0.92, c[1] - 0.025])} Z`} fill="#111318" />
    <path d={`M ${P([c[0] - w * 0.8, c[1] + 0.008])} l ${w * 0.35 * M} 0`} stroke="#f08a5d" strokeWidth={3} opacity={0.6} />
    <path d={`M ${P([c[0] + w * 0.15, c[1] + 0.008])} l ${w * 0.35 * M} 0`} stroke="#f08a5d" strokeWidth={3} opacity={0.6} />
  </g>
);

/**
 * Silverback gorilla standing upright (~1.75 m), front view.
 * pose: "flex" = double biceps, "beat" = beating its chest, "stand" = knuckles down by its sides.
 */
export const Gorilla: React.FC<{ x: number; y: number; s?: number; pose?: "flex" | "beat" | "stand"; shades?: boolean; chain?: boolean; grow?: number; pumpAt?: number }> = ({ x, y, s = 1, pose = "flex", shades, chain, grow = 0, pumpAt = 0 }) => {
  const f = useCurrentFrame();
  const fur = "#24242b";
  const furL = "#3d3d48";
  const skin = "#34343c";
  const skinL = "#4a4a55";
  const silver = "#9a9cab";
  const br = Math.sin(f / 20) * 0.006;
  const beat = pose === "beat" ? Math.sin(f / 3) : 0;
  // pumping the flex: curl (1) and release (0); the muscles keep growing with `grow`
  const pump = 0.5 + 0.5 * Math.sin((f - pumpAt) / 5);
  const g = 1 + grow * 0.8;
  const arm = (sd: number) => {
    const sh: V = [sd * 0.44, 1.4];
    if (pose === "flex") {
      const el: V = [sd * (0.9 + grow * 0.06), 1.47];
      const fi: V = [sd * (0.84 + (1 - pump) * 0.12), 1.92 - (1 - pump) * 0.16 + br * 4];
      return { sh, el, fi };
    }
    if (pose === "beat") {
      const el: V = [sd * 0.72, 1.12];
      const fi: V = [sd * (0.18 + Math.max(0, sd * beat) * 0.12), 1.28];
      return { sh, el, fi };
    }
    return { sh, el: [sd * 0.62, 0.95] as V, fi: [sd * 0.66, 0.42] as V };
  };
  const limbArm = (sd: number) => {
    const a = arm(sd);
    const um: V = [(a.sh[0] + a.el[0]) / 2, (a.sh[1] + a.el[1]) / 2 + (pose === "flex" ? 0.05 : 0)];
    const fm: V = [(a.el[0] + a.fi[0]) / 2, (a.el[1] + a.fi[1]) / 2];
    return (
      <g key={sd}>
        <path d={band([a.sh, um, a.el, fm, a.fi], [0.17 * g, 0.2 * g, 0.13, 0.13 * (1 + grow * 0.4), 0.1], [0.17 * g, 0.17 * g, 0.13, 0.12 * (1 + grow * 0.4), 0.1])} fill={fur} />
        {/* bulging biceps on the flex: peaks on every curl and keeps getting bigger */}
        {pose === "flex" && <ellipse cx={(um[0] + sd * 0.02) * M} cy={-(um[1] + 0.09 + 0.04 * pump * g) * M} rx={0.14 * g * (0.9 + 0.2 * pump) * M} ry={0.1 * g * (0.8 + 0.4 * pump) * M} fill={furL} />}
        {pose === "flex" && grow > 0.4 && <path d={`M ${P([um[0] - sd * 0.06, um[1] + 0.12 * g])} q ${sd * 8} -10 ${sd * 18} -4 q ${sd * 8} 4 ${sd * 16} -6`} fill="none" stroke="#5a5a68" strokeWidth={3} opacity={grow} />}
        <path d={band([[a.sh[0] + sd * 0.02, a.sh[1] + 0.12], [um[0], um[1] + 0.16]], [0.03, 0.02], [0.03, 0.02], 4)} fill={furL} opacity={0.7} />
        {/* leathery fist */}
        <ellipse cx={a.fi[0] * M} cy={-a.fi[1] * M} rx={0.1 * M} ry={0.09 * M} fill={skin} />
        {[0, 1, 2].map((k) => <circle key={k} cx={(a.fi[0] - sd * 0.05 + sd * k * 0.045) * M} cy={-(a.fi[1] + (pose === "flex" ? 0.07 : -0.07)) * M} r={0.024 * M} fill={skinL} />)}
      </g>
    );
  };
  const head: V = [0, 1.6];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={0.6 * M} ry={0.05 * M} fill="#000" opacity={0.22} />
      {/* short bowed legs, big feet */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={band([[sd * 0.2, 0.8], [sd * 0.3, 0.45], [sd * 0.27, 0.08]], [0.16, 0.15, 0.11], [0.16, 0.15, 0.11])} fill={fur} />
          <ellipse cx={sd * 0.31 * M} cy={-0.04 * M} rx={0.17 * M} ry={0.06 * M} fill={skin} />
          <path d={band([[sd * 0.34, 0.65], [sd * 0.36, 0.3]], [0.03, 0.02], [0.03, 0.02], 4)} fill={silver} opacity={0.55} />
        </g>
      ))}
      {/* torso: pot belly, huge chest and shoulders, silver flanks */}
      <path d={band([[0, 0.7], [0, 0.95], [0, 1.2], [0, 1.42], [0, 1.52]], [0.3, 0.38, 0.42, 0.5, 0.36], [0.3, 0.38, 0.42, 0.5, 0.36])} fill={fur} />
      {[-1, 1].map((sd) => <path key={sd} d={band([[sd * 0.36, 0.8], [sd * 0.4, 1.05]], [0.04, 0.03], [0.04, 0.03], 4)} fill={silver} opacity={0.6} />)}
      {/* bare chest skin: two heavy pecs */}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 0.15 * (1 + grow * 0.2) * M} cy={-(1.27 + br + (sd > 0 ? pump : 1 - pump) * 0.015 * grow) * M} rx={0.16 * (1 + grow * 0.3) * M} ry={0.12 * (1 + grow * 0.3) * M} fill={skin} />)}
      {[-1, 1].map((sd) => <ellipse key={`h${sd}`} cx={sd * 0.13 * M} cy={-(1.32 + br) * M} rx={0.08 * M} ry={0.03 * M} fill={skinL} opacity={0.7} />)}
      <ellipse cx={0} cy={-0.98 * M} rx={0.2 * M} ry={0.16 * M} fill={furL} opacity={0.5} />
      {/* head: sagittal crest, heavy brow, flat wide nose */}
      <path d={band([[0, 1.48], [0, 1.66], [0, 1.82]], [0.17, 0.16, 0.06], [0.17, 0.16, 0.06], 8)} fill={fur} />
      <path d={`M ${P([-0.13, 1.66])} Q ${P([0, 1.72])} ${P([0.13, 1.66])} L ${P([0.12, 1.47])} Q ${P([0, 1.4])} ${P([-0.12, 1.47])} Z`} fill={skin} />
      <path d={band([[-0.14, 1.645], [0, 1.675], [0.14, 1.645]], [0.035, 0.035, 0.035], [0.02, 0.02, 0.02], 6)} fill={skinL} />
      {shades ? (
        <Shades c={[0, 1.625]} w={0.12} />
      ) : (
        [-1, 1].map((sd) => (
          <g key={sd}>
            <circle cx={sd * 0.055 * M} cy={-1.62 * M} r={0.018 * M} fill="#6b3d26" />
            <circle cx={sd * 0.055 * M} cy={-1.62 * M} r={0.009 * M} fill="#111" />
          </g>
        ))
      )}
      <ellipse cx={0} cy={-1.555 * M} rx={0.075 * M} ry={0.045 * M} fill={skinL} />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 0.03 * M} cy={-1.55 * M} rx={0.02 * M} ry={0.014 * M} fill="#15151a" />)}
      <path d={`M ${P([-0.07, 1.48])} Q ${P([0, 1.46])} ${P([0.07, 1.48])}`} fill="none" stroke="#15151a" strokeWidth={4} strokeLinecap="round" />
      {chain && <path d={`M ${P([-0.14, 1.47])} Q ${P([0, 1.3])} ${P([0.14, 1.47])}`} fill="none" stroke="#f2c14e" strokeWidth={7} />}
      {limbArm(-1)}
      {limbArm(1)}
    </g>
  );
};

/** Buff kangaroo standing tall (~2 m), front view, flexing. */
export const KangarooFlex: React.FC<{ x: number; y: number; s?: number; shades?: boolean; grow?: number; pumpAt?: number }> = ({ x, y, s = 1, shades, grow = 0, pumpAt = 0 }) => {
  const pump = 0.5 + 0.5 * Math.sin((useCurrentFrame() - pumpAt) / 5 + 1.5);
  const g = 1 + grow * 0.9;
  const f = useCurrentFrame();
  const c = "#b5734a";
  const d = "#94593a";
  const l = "#e8c29a";
  const br = Math.sin(f / 18) * 0.008;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={0.55 * M} ry={0.05 * M} fill="#000" opacity={0.22} />
      {/* tail behind, resting on the ground */}
      <path d={band([[0.05, 0.5], [0.25, 0.12], [0.55, 0.03]], [0.1, 0.07, 0.03], [0.1, 0.07, 0.03])} fill={d} />
      {/* huge thighs, long feet pointing at the camera */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={band([[sd * 0.13, 0.85], [sd * 0.24, 0.55], [sd * 0.2, 0.2], [sd * 0.17, 0.06]], [0.17, 0.2, 0.08, 0.06], [0.17, 0.2, 0.08, 0.06])} fill={c} />
          <ellipse cx={sd * 0.17 * M} cy={-0.04 * M} rx={0.09 * M} ry={0.07 * M} fill={d} />
          <path d={band([[sd * 0.3, 0.75], [sd * 0.34, 0.5]], [0.03, 0.02], [0.03, 0.02], 4)} fill={l} opacity={0.5} />
        </g>
      ))}
      {/* torso: narrow hips and waist, big chest, pale belly */}
      <path d={band([[0, 0.75], [0, 1.0], [0, 1.25], [0, 1.45], [0, 1.56]], [0.22, 0.2, 0.24, 0.23, 0.13], [0.22, 0.2, 0.24, 0.23, 0.13])} fill={c} />
      <path d={band([[0, 0.82], [0, 1.05], [0, 1.25]], [0.12, 0.12, 0.13], [0.12, 0.12, 0.13])} fill={l} />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 0.1 * (1 + grow * 0.2) * M} cy={-(1.33 + br) * M} rx={0.11 * (1 + grow * 0.35) * M} ry={0.08 * (1 + grow * 0.35) * M} fill={l} />)}
      {[0, 1, 2].map((k) => <path key={k} d={`M ${P([-0.05, 1.18 - k * 0.09])} L ${P([0.05, 1.18 - k * 0.09])}`} stroke="#c99a6e" strokeWidth={4} strokeLinecap="round" />)}
      {/* flexing arms */}
      {[-1, 1].map((sd) => (
        <g key={`a${sd}`}>
          <path d={band([[sd * 0.18, 1.45], [sd * 0.33, 1.5], [sd * (0.45 + grow * 0.04), 1.5], [sd * (0.44 + (1 - pump) * 0.08), 1.65 - (1 - pump) * 0.06], [sd * (0.4 + (1 - pump) * 0.12), 1.76 - (1 - pump) * 0.14]], [0.07 * g, 0.085 * g, 0.055, 0.05, 0.04], [0.07 * g, 0.07 * g, 0.055, 0.045, 0.04])} fill={c} />
          <ellipse cx={sd * 0.33 * M} cy={-(1.56 + 0.02 * pump * g) * M} rx={0.07 * g * (0.9 + 0.2 * pump) * M} ry={0.055 * g * (0.8 + 0.4 * pump) * M} fill={c} />
          {grow > 0.4 && <path d={`M ${P([sd * 0.27, 1.58 + 0.03 * g])} q ${sd * 6} -6 ${sd * 12} -2 q ${sd * 6} 3 ${sd * 12} -4`} fill="none" stroke="#8a4a2a" strokeWidth={2.5} opacity={grow} />}
          <ellipse cx={sd * (0.4 + (1 - pump) * 0.12) * M} cy={-(1.78 - (1 - pump) * 0.14) * M} rx={0.045 * M} ry={0.04 * M} fill={d} />
        </g>
      ))}
      {/* head: long upright ears, broad forehead narrowing to a long muzzle, dark nose */}
      <path d={band([[0, 1.5], [0, 1.6]], [0.07, 0.06], [0.07, 0.06], 4)} fill={c} />
      {[-1, 1].map((sd) => (
        <g key={`e${sd}`}>
          <path d={band([[sd * 0.07, 1.86], [sd * 0.1, 1.98], [sd * 0.11, 2.08]], [0.045, 0.035, 0.008], [0.04, 0.03, 0.008], 6)} fill={c} />
          <path d={band([[sd * 0.074, 1.88], [sd * 0.1, 2.02]], [0.022, 0.006], [0.02, 0.006], 4)} fill="#e7a1a8" />
        </g>
      ))}
      <path d={`M ${[[-0.1, 1.86], [-0.11, 1.78], [-0.07, 1.68], [-0.045, 1.6], [0, 1.585], [0.045, 1.6], [0.07, 1.68], [0.11, 1.78], [0.1, 1.86], [0.05, 1.9], [-0.05, 1.9]].map((p) => P(p as V)).join(" L ")} Z`} fill={c} />
      <path d={`M ${[[-0.06, 1.7], [-0.045, 1.61], [0, 1.595], [0.045, 1.61], [0.06, 1.7], [0, 1.72]].map((p) => P(p as V)).join(" L ")} Z`} fill={l} opacity={0.8} />
      <path d={`M ${P([-0.035, 1.645])} Q ${P([0, 1.66])} ${P([0.035, 1.645])} L ${P([0.02, 1.62])} L ${P([-0.02, 1.62])} Z`} fill="#2b1d16" />
      <path d={`M ${P([0, 1.62])} L ${P([0, 1.6])}`} stroke="#2b1d16" strokeWidth={3} />
      {shades ? <Shades c={[0, 1.775]} w={0.105} /> : [-1, 1].map((sd) => <circle key={sd} cx={sd * 0.055 * M} cy={-1.775 * M} r={0.016 * M} fill="#1d1d24" />)}
    </g>
  );
};
