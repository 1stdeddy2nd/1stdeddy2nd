/**
 * Premium flat style for the absurd matchup Shorts (science-explainer look):
 * clean geometric shapes, no outlines, a limited warm palette, two-tone shading and soft glow.
 * True scale: 1 m = SCALE px. Screen space 1080 x 1920.
 */
import React from "react";
import { useCurrentFrame } from "remotion";

export const SCALE = 255;
export const GROUND = 1560;

/** A filled, tapering tube along a cubic bezier (for trunks, tails, legs). */
export const tube = (p0: number[], p1: number[], p2: number[], p3: number[], w0: number, w1: number, n = 24) => {
  const pt = (t: number) => [0, 1].map((k) => (1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k]);
  const left: number[][] = [];
  const right: number[][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = pt(Math.max(0, t - 0.01));
    const b = pt(Math.min(1, t + 0.01));
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const w = (w0 + (w1 - w0) * t) / 2;
    const c = pt(t);
    left.push([c[0] - (dy / len) * w, c[1] + (dx / len) * w]);
    right.push([c[0] + (dy / len) * w, c[1] - (dx / len) * w]);
  }
  const pts = [...left, ...right.reverse()];
  return `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ")} Z`;
};

export const FlatDefs: React.FC = () => (
  <defs>
    <linearGradient id="fsSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#3d2c5c" />
      <stop offset="0.35" stopColor="#a8516e" />
      <stop offset="0.62" stopColor="#f08a5d" />
      <stop offset="0.8" stopColor="#f9c784" />
    </linearGradient>
    <radialGradient id="fsGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffe8b0" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffb36b" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="fsGround" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#d79a62" />
      <stop offset="1" stopColor="#a8683c" />
    </linearGradient>
    <linearGradient id="fsLeaf" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7cb26a" />
      <stop offset="1" stopColor="#3f7a45" />
    </linearGradient>
    <radialGradient id="fsLens" cx="0.5" cy="0.4" r="0.7">
      <stop offset="0" stopColor="#8cc47a" />
      <stop offset="1" stopColor="#2f6a3a" />
    </radialGradient>
    <filter id="fsBlur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="14" />
    </filter>
    <clipPath id="fsLensClip">
      <circle cx="0" cy="0" r="220" />
    </clipPath>
  </defs>
);

/** Sunset savanna in flat layers. */
export const FlatSavanna: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-900} y={-1400} width={2900} height={GROUND + 1420} fill="url(#fsSky)" />
      {/* stars fading out at the top */}
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={40 + ((i * 113) % 420)} r={2 + (i % 3)} fill="#fff" opacity={0.25 + 0.2 * Math.sin(f / 20 + i)} />)}
      <circle cx={760} cy={1180} r={330} fill="url(#fsGlow)" />
      <circle cx={760} cy={1180} r={120} fill="#ffe3a3" />
      {/* soft cloud streaks */}
      {[[220, 760, 260], [820, 860, 200], [480, 980, 300]].map(([x, y, w], i) => (
        <rect key={i} x={x - w / 2 + Math.sin(f / 80 + i) * 10} y={y} width={w} height={18} rx={9} fill="#ffd2a0" opacity={0.5} />
      ))}
      {/* three hill layers, lighter with distance */}
      <path d="M -400 1330 C -100 1250 200 1300 420 1270 C 680 1235 900 1300 1500 1260 L 1500 1600 L -400 1600 Z" fill="#e59a76" />
      <path d="M -400 1420 C 0 1360 300 1410 600 1385 C 850 1365 1100 1420 1500 1390 L 1500 1600 L -400 1600 Z" fill="#cf7f57" />
      {/* flat acacia trees on the horizon */}
      {[[150, 1385, 1], [960, 1372, 0.8]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#7a4a3a">
          <rect x={-6} y={-110} width={12} height={110} />
          <path d="M -120 -110 Q 0 -170 120 -110 Q 0 -95 -120 -110 Z" />
        </g>
      ))}
      <rect x={-900} y={GROUND - 60} width={2900} height={1800} fill="url(#fsGround)" />
      <path d={`M -400 ${GROUND - 60} L 1500 ${GROUND - 60} L 1500 ${GROUND - 40} L -400 ${GROUND - 40} Z`} fill="#e7b07a" />
      {/* tidy grass blades */}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = -20 + i * 38 + ((i * 17) % 20);
        const y = GROUND + 40 + ((i * 71) % 300);
        const h = 34 + ((i * 13) % 26);
        const sw = Math.sin(f / 35 + i) * 4;
        return (
          <g key={i} fill={i % 2 ? "#b97a45" : "#c98a52"}>
            <path d={`M ${x - 6} ${y} Q ${x + sw} ${y - h} ${x + sw * 1.5} ${y - h} Q ${x + 2} ${y - h * 0.6} ${x + 6} ${y} Z`} />
            <path d={`M ${x + 4} ${y} Q ${x + 14 + sw} ${y - h * 0.8} ${x + 18 + sw} ${y - h * 0.8} Q ${x + 10} ${y - h * 0.4} ${x + 12} ${y} Z`} />
          </g>
        );
      })}
    </g>
  );
};

export const Shade: React.FC<{ x: number; w: number }> = ({ x, w }) => <ellipse cx={x} cy={GROUND + 4} rx={w} ry={w * 0.09} fill="#7a4526" opacity={0.45} filter="url(#fsBlur)" />;

/** Elephant from clean geometric forms, facing right. x = front of the chest. */
export const FlatElephant: React.FC<{ x: number; trunkUp?: number }> = ({ x, trunkUp = 0 }) => {
  const f = useCurrentFrame();
  const m = SCALE;
  const X = (d: number) => x + d * m;
  const Y = (h: number) => GROUND - h * m;
  const br = Math.sin(f / 50) * 2;
  const ear = Math.sin(f / 24) * 3;
  const tu = trunkUp;
  const leg = (cx: number, top: number, w: number, col: string) => (
    <g>
      <rect x={X(cx - w / 2)} y={Y(top)} width={w * m} height={top * m} rx={w * m * 0.35} fill={col} />
      <rect x={X(cx - w / 2 - 0.03)} y={Y(0.22)} width={(w + 0.06) * m} height={0.22 * m} rx={0.1 * m} fill={col} />
      {[0, 1, 2].map((k) => <circle key={k} cx={X(cx - w / 2 + 0.12 + k * ((w - 0.24) / 2))} cy={Y(0.02)} r={0.05 * m} fill="#d9d3cc" />)}
    </g>
  );
  const trunk = tube([X(0.98), Y(2.55)], [X(1.3), Y(2.0 + tu * 0.5)], [X(1.18 + tu * 0.5), Y(0.95 + tu * 1.6)], [X(1.05 + tu * 0.55), Y(0.3 + tu * 2.3)], 0.38 * m, 0.16 * m);
  return (
    <g>
      <Shade x={X(-1.9)} w={2.7 * m} />
      {/* far legs */}
      {leg(-0.45, 2.0, 0.56, "#5f6170")}
      {leg(-2.95, 2.0, 0.6, "#5f6170")}
      {/* tail */}
      <path d={tube([X(-4.0), Y(2.6)], [X(-4.25), Y(2.2)], [X(-4.2), Y(1.6)], [X(-4.15), Y(1.3)], 0.08 * m, 0.04 * m)} fill="#6e7080" />
      <ellipse cx={X(-4.15)} cy={Y(1.25)} rx={0.07 * m} ry={0.12 * m} fill="#4d4f5c" />
      {/* body with two-tone shading */}
      <ellipse cx={X(-1.85)} cy={Y(2.3) + br} rx={2.2 * m} ry={0.98 * m} fill="#8d8f9c" />
      <path d={`M ${X(-4.05)} ${Y(2.2)} A ${2.2 * m} ${0.98 * m} 0 0 0 ${X(0.35)} ${Y(2.2)} Z`} fill="#7a7c8a" transform={`translate(0 ${br})`} />
      <ellipse cx={X(-2.2)} cy={Y(3.0) + br} rx={1.4 * m} ry={0.12 * m} fill="#a7a9b5" opacity={0.7} />
      {/* near legs */}
      {leg(-3.3, 2.05, 0.66, "#8d8f9c")}
      {leg(0.0, 2.05, 0.64, "#8d8f9c")}
      <rect x={X(-3.3 - 0.33)} y={Y(2.05)} width={0.2 * m} height={1.8 * m} rx={0.1 * m} fill="#a7a9b5" opacity={0.35} />
      <rect x={X(-0.32)} y={Y(2.05)} width={0.2 * m} height={1.8 * m} rx={0.1 * m} fill="#a7a9b5" opacity={0.35} />
      {/* head */}
      <circle cx={X(0.6)} cy={Y(2.82)} r={0.64 * m} fill="#8d8f9c" />
      <path d={trunk} fill="#8d8f9c" />
      <path d={tube([X(1.08), Y(2.4)], [X(1.36), Y(1.95 + tu * 0.5)], [X(1.24 + tu * 0.5), Y(1.0 + tu * 1.6)], [X(1.1 + tu * 0.55), Y(0.35 + tu * 2.3)], 0.1 * m, 0.04 * m)} fill="#7a7c8a" />
      {/* trunk rings */}
      {Array.from({ length: 9 }).map((_, i) => {
        const t = 0.2 + i * 0.08;
        const px = (1 - t) ** 3 * 0.98 + 3 * (1 - t) ** 2 * t * 1.3 + 3 * (1 - t) * t * t * (1.18 + tu * 0.5) + t ** 3 * (1.05 + tu * 0.55);
        const py = (1 - t) ** 3 * 2.55 + 3 * (1 - t) ** 2 * t * (2.0 + tu * 0.5) + 3 * (1 - t) * t * t * (0.95 + tu * 1.6) + t ** 3 * (0.3 + tu * 2.3);
        return <rect key={i} x={X(px - 0.1)} y={Y(py)} width={0.2 * m} height={5} rx={2.5} fill="#7a7c8a" />;
      })}
      {/* tusk */}
      <path d={`M ${X(0.92)} ${Y(2.3)} Q ${X(1.35)} ${Y(1.95)} ${X(1.68)} ${Y(2.38)} Q ${X(1.32)} ${Y(2.1)} ${X(0.95)} ${Y(2.45)} Z`} fill="#f4ecdc" />
      {/* ear: outer and inner tone */}
      <g transform={`translate(0 ${ear})`}>
        <path d={`M ${X(0.42)} ${Y(3.35)} C ${X(-0.2)} ${Y(3.6)} ${X(-0.85)} ${Y(3.2)} ${X(-0.8)} ${Y(2.45)} C ${X(-0.76)} ${Y(1.9)} ${X(-0.3)} ${Y(1.72)} ${X(0.0)} ${Y(2.0)} C ${X(0.25)} ${Y(2.3)} ${X(0.35)} ${Y(2.75)} ${X(0.42)} ${Y(3.35)} Z`} fill="#7f8190" />
        <path d={`M ${X(0.3)} ${Y(3.2)} C ${X(-0.15)} ${Y(3.38)} ${X(-0.62)} ${Y(3.05)} ${X(-0.6)} ${Y(2.5)} C ${X(-0.56)} ${Y(2.1)} ${X(-0.25)} ${Y(1.98)} ${X(-0.04)} ${Y(2.18)} C ${X(0.15)} ${Y(2.4)} ${X(0.24)} ${Y(2.75)} ${X(0.3)} ${Y(3.2)} Z`} fill="#9a8a94" />
      </g>
      {/* eye */}
      <ellipse cx={X(0.8)} cy={Y(2.95)} rx={0.06 * m} ry={0.045 * m} fill="#2b2530" />
      <circle cx={X(0.785)} cy={Y(2.965)} r={0.015 * m} fill="#fff" />
      {/* warm rim light from the sun behind */}
      <path d={`M ${X(0.45)} ${Y(3.42)} A ${0.64 * m} ${0.64 * m} 0 0 1 ${X(1.2)} ${Y(3.0)}`} fill="none" stroke="#ffd9a0" strokeWidth={6} opacity={0.8} />
    </g>
  );
};

/** Bodybuilder from clean shapes: front view, arms crossed in an X, stringer tank, sunglasses. One skin tone. */
export const FlatBro: React.FC<{ x: number; pose?: "cross" | "lift" | "overhead"; children?: React.ReactNode; lift?: number; barH?: number; strain?: number }> = ({ x, pose = "cross", children, lift = 1, barH = 0.86, strain = 0 }) => {
  const f = useCurrentFrame();
  const m = SCALE;
  const X = (d: number) => x + d * m;
  // Deadlift hinge: hips drop and the torso leans toward the camera (foreshortened) so the straight arms reach the bar.
  const hipH = pose === "lift" ? 0.6 + 0.32 * lift : 0.92;
  const shoulderH = pose === "lift" ? Math.min(1.42, barH + 0.58) : 1.42;
  const sy = (shoulderH - hipH) / 0.5;
  const kneeDrop = (pose === "lift" ? 0.06 * (1 - lift) : 0);
  const mapH = (h: number) => {
    if (h <= 0.48) return h;
    if (h <= 0.92) return 0.48 - kneeDrop + ((h - 0.48) / 0.44) * (hipH - kneeDrop - 0.48 + 0.0);
    if (h <= 1.42) return hipH + (h - 0.92) * sy;
    return shoulderH + (h - 1.42);
  };
  const Y = (h: number) => GROUND - mapH(h) * m;
  const kx = pose === "lift" ? 0.13 * (1 - lift) : 0; // knees push outward at the bottom of a deadlift
  const P = (d: number, h: number) => [X(d), Y(h)];
  const pts = (arr: number[][]) => arr.map(([d, h]) => `${X(d).toFixed(1)} ${Y(h).toFixed(1)}`);
  const br = Math.sin(f / 40) * 1.2;
  const skin = "#c98a62";
  const shadow = "#a96f4b"; // the same skin in shadow, used symmetrically
  const light = "#dca27a";
  const tank = "#2a2d36";
  const tankL = "#3a3e4a";
  /** Upper arm for side s: delt on top, bicep bulging toward the front/inside, ending at the elbow. */
  const upperArm = (s: number) => {
    const [a1, a2, a3, a4, a5, a6, a7, a8] = pts([
      [s * 0.3, 1.5], [s * 0.42, 1.47], [s * 0.43, 1.3], [s * 0.41, 1.1],
      [s * 0.3, 1.08], [s * 0.27, 1.2], [s * 0.26, 1.34], [s * 0.25, 1.42],
    ]);
    return `M ${a1} C ${a2} ${a2} ${a3} C ${pts([[s * 0.435, 1.2]])[0]} ${a4} ${a4} L ${a5} C ${a6} ${a7} ${a8} Z`;
  };
  return (
    <g>
      <Shade x={x} w={0.42 * m} />
      {/* legs: thick quads, knee, calf, one skin tone */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={tube(P(s * 0.1, 0.92), P(s * (0.13 + kx * 0.5), 0.78), P(s * (0.115 + kx), 0.6), P(s * (0.1 + kx), 0.48), 0.2 * m, 0.11 * m)} fill={skin} />
          <path d={tube(P(s * (0.1 + kx), 0.5), P(s * (0.115 + kx * 0.6), 0.35), P(s * (0.1 + kx * 0.2), 0.2), P(s * 0.095, 0.08), 0.12 * m, 0.075 * m)} fill={skin} />
          <ellipse cx={X(s * (0.125 + kx * 0.5))} cy={Y(0.34)} rx={0.045 * m} ry={0.1 * m} fill={skin} />
          <path d={`M ${X(s * 0.095 - 0.06)} ${Y(0.09)} Q ${X(s * 0.095)} ${Y(0.12)} ${X(s * 0.095 + 0.06)} ${Y(0.09)} L ${X(s * 0.095 + 0.075)} ${Y(0.02)} L ${X(s * 0.095 - 0.075)} ${Y(0.02)} Z`} fill="#f4f4f4" />
          <rect x={X(s * 0.095 - 0.08)} y={Y(0.025)} width={0.16 * m} height={0.025 * m} rx={3} fill="#c9ccd1" />
        </g>
      ))}
      {/* gym shorts: waistband, side slits */}
      <path d={`M ${X(-0.19)} ${Y(1.0)} L ${X(0.19)} ${Y(1.0)} L ${X(0.235)} ${Y(0.7)} L ${X(0.025)} ${Y(0.68)} L ${X(0)} ${Y(0.8)} L ${X(-0.025)} ${Y(0.68)} L ${X(-0.235)} ${Y(0.7)} Z`} fill="#3d4a63" />
      <rect x={X(-0.19)} y={Y(1.0)} width={0.38 * m} height={0.035 * m} fill="#2c364b" />
      {[-1, 1].map((s) => <path key={`sl${s}`} d={`M ${X(s * 0.225)} ${Y(0.7)} L ${X(s * 0.205)} ${Y(0.78)} L ${X(s * 0.215)} ${Y(0.7)} Z`} fill="#2c364b" />)}
      {/* torso skin (only shows at the traps, upper chest and armpits) */}
      <path d={`M ${X(-0.29)} ${Y(1.46) + br} C ${X(-0.31)} ${Y(1.3)} ${X(-0.23)} ${Y(1.12)} ${X(-0.18)} ${Y(0.99)} L ${X(0.18)} ${Y(0.99)} C ${X(0.23)} ${Y(1.12)} ${X(0.31)} ${Y(1.3)} ${X(0.29)} ${Y(1.46) + br} Z`} fill={skin} />
      <path d={`M ${X(-0.31)} ${Y(1.45)} Q ${X(-0.14)} ${Y(1.54)} ${X(-0.075)} ${Y(1.62)} L ${X(0.075)} ${Y(1.62)} Q ${X(0.14)} ${Y(1.54)} ${X(0.31)} ${Y(1.45)} Z`} fill={skin} />
      <rect x={X(-0.07)} y={Y(1.67)} width={0.14 * m} height={0.08 * m} fill={skin} />
      <path d={`M ${X(-0.07)} ${Y(1.62)} Q ${X(0)} ${Y(1.585)} ${X(0.07)} ${Y(1.62)} Z`} fill={shadow} opacity={0.7} />
      {/* stringer tank: covers the whole stomach side to side, deep armholes above the waist */}
      <path d={`M ${X(-0.185)} ${Y(0.99)} C ${X(-0.23)} ${Y(1.12)} ${X(-0.27)} ${Y(1.24)} ${X(-0.255)} ${Y(1.3)} C ${X(-0.2)} ${Y(1.33)} ${X(-0.12)} ${Y(1.42)} ${X(-0.09)} ${Y(1.57)} L ${X(-0.062)} ${Y(1.57)} C ${X(-0.06)} ${Y(1.48)} ${X(-0.03)} ${Y(1.43)} ${X(0)} ${Y(1.43)} C ${X(0.03)} ${Y(1.43)} ${X(0.06)} ${Y(1.48)} ${X(0.062)} ${Y(1.57)} L ${X(0.09)} ${Y(1.57)} C ${X(0.12)} ${Y(1.42)} ${X(0.2)} ${Y(1.33)} ${X(0.255)} ${Y(1.3)} C ${X(0.27)} ${Y(1.24)} ${X(0.23)} ${Y(1.12)} ${X(0.185)} ${Y(0.99)} Z`} fill={tank} />
      <path d={`M ${X(-0.13)} ${Y(1.36)} Q ${X(0)} ${Y(1.3)} ${X(0.13)} ${Y(1.36)}`} fill="none" stroke={tankL} strokeWidth={4} />
      <rect x={X(-0.185)} y={Y(1.01)} width={0.37 * m} height={0.025 * m} fill={tankL} />
      {pose === "cross" && (
        <>
      {/* soft shadow the arms cast on the tank */}
      <ellipse cx={x} cy={Y(1.12)} rx={0.2 * m} ry={0.05 * m} fill="#000" opacity={0.25} filter="url(#fsBlur)" />
      {/* bottom forearm (his left): from the elbow on the right, rising to tuck under the far bicep */}
      <path d={tube(P(0.36, 1.1), P(0.2, 1.13), P(-0.05, 1.21), P(-0.3, 1.29), 0.135 * m, 0.095 * m)} fill={skin} />
      {/* upper arms: delts, biceps, elbows; mirrored, same tone */}
      {[-1, 1].map((s) => (
        <g key={`ua${s}`}>
          <path d={upperArm(s)} fill={skin} />
          <circle cx={X(s * 0.335)} cy={Y(1.42)} r={0.1 * m} fill={skin} />
          <ellipse cx={X(s * 0.33)} cy={Y(1.43)} rx={0.075 * m} ry={0.06 * m} fill={light} opacity={0.6} />
          <ellipse cx={X(s * 0.325)} cy={Y(1.26)} rx={0.045 * m} ry={0.08 * m} fill={light} opacity={0.45} />
          <path d={`M ${X(s * 0.265)} ${Y(1.36)} C ${X(s * 0.27)} ${Y(1.26)} ${X(s * 0.28)} ${Y(1.17)} ${X(s * 0.3)} ${Y(1.1)}`} fill="none" stroke={shadow} strokeWidth={5} opacity={0.7} />
          {/* elbow point */}
          <path d={`M ${X(s * 0.41)} ${Y(1.13)} C ${X(s * 0.43)} ${Y(1.07)} ${X(s * 0.4)} ${Y(1.03)} ${X(s * 0.36)} ${Y(1.03)} C ${X(s * 0.32)} ${Y(1.03)} ${X(s * 0.3)} ${Y(1.06)} ${X(s * 0.3)} ${Y(1.1)} Z`} fill={skin} />
          <ellipse cx={X(s * 0.39)} cy={Y(1.06)} rx={0.018 * m} ry={0.013 * m} fill={shadow} opacity={0.8} />
        </g>
      ))}
      {/* fingertips of the tucked hand peeking out from under the left bicep */}
      {[0, 1, 2].map((k) => <ellipse key={`tk${k}`} cx={X(-0.425)} cy={Y(1.33 - k * 0.03)} rx={0.016 * m} ry={0.013 * m} fill={skin} />)}
      <path d={tube(P(-0.34, 1.06), P(-0.16, 1.09), P(0.08, 1.18), P(0.28, 1.25), 0.12 * m, 0.08 * m)} fill="#000" opacity={0.18} filter="url(#fsBlur)" />
      {/* top forearm (his right): from the elbow on the left, crossing over to grip the right bicep */}
      <path d={tube(P(-0.36, 1.08), P(-0.18, 1.11), P(0.08, 1.2), P(0.3, 1.28), 0.14 * m, 0.1 * m)} fill={skin} />
      {/* the gripping hand: back of the hand plus fingers wrapping over the bicep */}
      <ellipse cx={X(0.33)} cy={Y(1.29)} rx={0.06 * m} ry={0.05 * m} fill={skin} />
      {[0, 1, 2, 3].map((k) => <rect key={`fg${k}`} x={X(0.37)} y={Y(1.34 - k * 0.026)} width={0.05 * m} height={0.022 * m} rx={0.011 * m} fill={skin} stroke={shadow} strokeWidth={1.5} />)}
      <ellipse cx={X(0.3)} cy={Y(1.31)} rx={0.025 * m} ry={0.014 * m} fill={light} opacity={0.7} />
        </>
      )}
      {pose !== "cross" && (
        <>
          {children}
          {/* arms for lifting: shoulder, elbow, wrist per side; one skin tone */}
          {[-1, 1].map((sd) => {
            const up = pose === "overhead";
            const sh = P(sd * 0.32, 1.42);
            const el = up ? P(sd * 0.48, 1.66) : [(X(sd * 0.32) + X(sd * 0.3)) / 2 + sd * 5, (Y(1.42) + GROUND - barH * m) / 2];
            const wr = up ? P(sd * 0.44, 2.0) : [X(sd * 0.3), GROUND - barH * m];
            return (
              <g key={`arm${sd}`}>
                <path d={tube(sh, [(sh[0] + el[0]) / 2 + sd * 6, (sh[1] + el[1]) / 2], [(sh[0] + el[0]) / 2 + sd * 6, (sh[1] + el[1]) / 2], el, 0.17 * m, 0.12 * m)} fill={skin} />
                <path d={tube(el, [(el[0] + wr[0]) / 2, (el[1] + wr[1]) / 2], [(el[0] + wr[0]) / 2, (el[1] + wr[1]) / 2], wr, 0.12 * m, 0.08 * m)} fill={skin} />
                <circle cx={el[0]} cy={el[1]} r={0.06 * m} fill={skin} />
                <circle cx={X(sd * 0.335)} cy={Y(1.42)} r={0.1 * m} fill={skin} />
                <ellipse cx={X(sd * 0.33)} cy={Y(1.45)} rx={0.07 * m} ry={0.05 * m} fill={light} opacity={0.6} />
                <ellipse cx={(sh[0] + el[0]) / 2} cy={(sh[1] + el[1]) / 2} rx={0.045 * m} ry={0.07 * m} fill={light} opacity={0.4} transform={up ? `rotate(${sd * -40} ${(sh[0] + el[0]) / 2} ${(sh[1] + el[1]) / 2})` : undefined} />
                <circle cx={wr[0]} cy={wr[1] + (up ? -6 : 6)} r={0.05 * m} fill={skin} />
              </g>
            );
          })}
        </>
      )}
      {/* gold chain */}
      <path d={`M ${X(-0.065)} ${Y(1.61)} Q ${X(0)} ${Y(1.47)} ${X(0.065)} ${Y(1.61)}`} fill="none" stroke="#f2c14e" strokeWidth={5} />
      {/* head: square jaw, stubble, ears, fade haircut, wraparound shades */}
      {[-1, 1].map((s) => <ellipse key={`ear${s}`} cx={X(s * 0.1)} cy={Y(1.8)} rx={0.022 * m} ry={0.035 * m} fill={skin} />)}
      <path d={`M ${X(-0.095)} ${Y(1.93)} L ${X(0.095)} ${Y(1.93)} L ${X(0.1)} ${Y(1.76)} Q ${X(0.09)} ${Y(1.68)} ${X(0.04)} ${Y(1.66)} L ${X(-0.04)} ${Y(1.66)} Q ${X(-0.09)} ${Y(1.68)} ${X(-0.1)} ${Y(1.76)} Z`} fill={skin} />
      <path d={`M ${X(-0.1)} ${Y(1.75)} Q ${X(-0.09)} ${Y(1.68)} ${X(-0.04)} ${Y(1.66)} L ${X(0.04)} ${Y(1.66)} Q ${X(0.09)} ${Y(1.68)} ${X(0.1)} ${Y(1.75)} Q ${X(0)} ${Y(1.71)} ${X(-0.1)} ${Y(1.75)} Z`} fill="#6b4a3a" opacity={0.3} />
      <path d={`M ${X(-0.1)} ${Y(1.87)} Q ${X(-0.1)} ${Y(1.98)} ${X(0)} ${Y(1.985)} Q ${X(0.1)} ${Y(1.98)} ${X(0.1)} ${Y(1.87)} Q ${X(0.06)} ${Y(1.92)} ${X(0)} ${Y(1.91)} Q ${X(-0.06)} ${Y(1.92)} ${X(-0.1)} ${Y(1.87)} Z`} fill="#2b1d16" />
      <path d={`M ${X(-0.1)} ${Y(1.87)} L ${X(-0.1)} ${Y(1.81)} M ${X(0.1)} ${Y(1.87)} L ${X(0.1)} ${Y(1.81)}`} stroke="#5a4033" strokeWidth={5} opacity={0.6} />
      <path d={`M ${X(-0.105)} ${Y(1.845)} L ${X(0.105)} ${Y(1.845)} L ${X(0.1)} ${Y(1.8)} Q ${X(0.05)} ${Y(1.785)} ${X(0.012)} ${Y(1.81)} L ${X(-0.012)} ${Y(1.81)} Q ${X(-0.05)} ${Y(1.785)} ${X(-0.1)} ${Y(1.8)} Z`} fill="#111318" />
      <path d={`M ${X(-0.085)} ${Y(1.835)} l ${0.05 * m} 0 l ${-0.012 * m} ${0.025 * m} Z M ${X(0.025)} ${Y(1.835)} l ${0.05 * m} 0 l ${-0.012 * m} ${0.025 * m} Z`} fill="#f08a5d" opacity={0.55} />
      {pose === "cross" || strain < 0.3 ? (
        <path d={`M ${X(-0.025)} ${Y(1.715)} L ${X(0.025)} ${Y(1.715)}`} stroke="#6b3d26" strokeWidth={4} strokeLinecap="round" />
      ) : (
        <rect x={X(-0.03)} y={Y(1.73)} width={0.06 * m} height={0.03 * m} rx={4} fill="#f4f4f4" stroke="#6b3d26" strokeWidth={3} />
      )}
      {/* warm rim light from the sun on his right side */}
      <path d={`M ${X(0.435)} ${Y(1.42)} Q ${X(0.445)} ${Y(1.25)} ${X(0.42)} ${Y(1.12)}`} fill="none" stroke="#ffd9a0" strokeWidth={4} opacity={0.8} />
      <path d={`M ${X(0.1)} ${Y(1.91)} Q ${X(0.11)} ${Y(1.81)} ${X(0.1)} ${Y(1.75)}`} fill="none" stroke="#ffd9a0" strokeWidth={3} opacity={0.8} />
    </g>
  );
};

/** Ant from clean shapes (side view), ~440 px long. */
export const FlatAnt: React.FC = () => {
  const f = useCurrentFrame();
  const st = Math.sin(f / 5) * 5;
  const body = "#4a2216";
  const bodyL = "#6e3422";
  const legs: [number, number][] = [[-40, 1], [0, -1], [40, 1]];
  return (
    <g>
      {legs.map(([lx, d], i) => (
        <g key={i} stroke="#2e140c" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={`M ${lx} -10 L ${lx + d * 34 + st} 34 L ${lx + d * 62 + st} 88`} />
          <path d={`M ${lx} -10 L ${lx - d * 40 - st} 30 L ${lx - d * 74 - st} 86`} opacity={0.75} />
        </g>
      ))}
      <ellipse cx={-150} cy={-20} rx={92} ry={66} fill={body} />
      <ellipse cx={-170} cy={-58} rx={44} ry={14} fill="#fff" opacity={0.28} />
      <circle cx={-52} cy={-22} r={18} fill={body} />
      <ellipse cx={18} cy={-30} rx={66} ry={30} fill={body} />
      <ellipse cx={8} cy={-48} rx={30} ry={7} fill="#fff" opacity={0.25} />
      <circle cx={118} cy={-50} r={50} fill={bodyL} />
      <circle cx={136} cy={-60} r={15} fill="#140604" />
      <circle cx={132} cy={-64} r={4} fill="#fff" opacity={0.8} />
      <path d="M 162 -30 q 28 6 38 -8 M 160 -22 q 26 16 42 4" fill="none" stroke="#2e140c" strokeWidth={7} strokeLinecap="round" />
      <g transform="translate(222 -36) rotate(12)">
        <rect x={-28} y={-28} width={56} height={56} rx={6} fill="#ffffff" />
        <path d="M -28 -6 L 28 -6 M 6 -28 L 6 28" stroke="#e3e7ec" strokeWidth={3} />
      </g>
      <path d="M 140 -92 L 168 -160 L 226 -170" fill="none" stroke="#2e140c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 118 -96 L 126 -166 L 184 -190" fill="none" stroke="#2e140c" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
    </g>
  );
};

/** Magnifier: lens circle with a leafy bokeh background, pointing at the true-size ant on the ground. */
export const FlatLens: React.FC<{ cx: number; cy: number; targetX: number; targetY?: number; s?: number }> = ({ cx, cy, targetX, targetY = GROUND + 2, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <circle cx={targetX} cy={targetY} r={3} fill="#2e140c" />
      <circle cx={targetX} cy={targetY} r={18 + Math.sin(f / 8) * 2} fill="none" stroke="#fff" strokeWidth={4} />
      <path d={`M ${targetX} ${targetY - 20} L ${cx + (targetX - cx) * 0.25} ${cy + 222 * s}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <circle r={232} fill="#000" opacity={0.25} filter="url(#fsBlur)" />
        <g clipPath="url(#fsLensClip)">
          <rect x={-230} y={-230} width={460} height={460} fill="url(#fsLens)" />
          {[[-120, -110, 60], [120, -130, 44], [150, 60, 70], [-160, 80, 50]].map(([bx, by, r], i) => <circle key={i} cx={bx} cy={by} r={r} fill="#d8f0b0" opacity={0.22} />)}
          <path d="M -240 100 Q -40 70 240 110 L 240 240 L -240 240 Z" fill="#4e8a3e" />
          <g transform="translate(-20 80) scale(0.72)">
            <FlatAnt />
          </g>
        </g>
        <circle r={222} fill="none" stroke="#fff" strokeWidth={12} />
      </g>
    </g>
  );
};

/** Clean height marker. */
export const FlatMark: React.FC<{ x: number; h: number; label: string; side?: 1 | -1 }> = ({ x, h, label, side = 1 }) => {
  const y1 = GROUND - h * SCALE;
  return (
    <g>
      <line x1={x} y1={GROUND} x2={x} y2={y1} stroke="#fff" strokeWidth={4} opacity={0.85} strokeDasharray="2 10" strokeLinecap="round" />
      <line x1={x - 16} y1={y1} x2={x + 16} y2={y1} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <rect x={side > 0 ? x - 16 : x - 116} y={y1 - 78} width={132} height={52} rx={26} fill="#ffffff" />
      <text x={side > 0 ? x + 50 : x - 50} y={y1 - 40} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={32} fill="#3d2c5c">{label}</text>
    </g>
  );
};

export const FlatStyleTest: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
    <FlatDefs />
    <FlatSavanna />
    <FlatElephant x={420} />
    <FlatBro x={880} />
    <FlatMark x={60} h={3.3} label="3.3 m" />
    <FlatMark x={1040} h={1.8} label="1.8 m" side={-1} />
    <FlatLens cx={300} cy={1690} targetX={700} />
    <text x={540} y={330} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={112} fill="#fff">WHO'S</text>
    <text x={540} y={450} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={112} fill="#ffd36e">STRONGEST?</text>
  </svg>
);

/** A flat boulder for the ant to stand on (x = centre, about 0.56 m wide, 0.32 m tall). */
export const FlatStone: React.FC<{ x: number }> = ({ x }) => {
  const m = SCALE;
  return (
    <g>
      <Shade x={x} w={0.32 * m} />
      <path d={`M ${x - 0.28 * m} ${GROUND + 2} C ${x - 0.3 * m} ${GROUND - 0.2 * m} ${x - 0.12 * m} ${GROUND - 0.33 * m} ${x + 0.02 * m} ${GROUND - 0.32 * m} C ${x + 0.2 * m} ${GROUND - 0.31 * m} ${x + 0.3 * m} ${GROUND - 0.18 * m} ${x + 0.28 * m} ${GROUND + 2} Z`} fill="#8b7f86" />
      <path d={`M ${x - 0.02 * m} ${GROUND - 0.3 * m} C ${x + 0.18 * m} ${GROUND - 0.29 * m} ${x + 0.28 * m} ${GROUND - 0.17 * m} ${x + 0.28 * m} ${GROUND + 2} L ${x + 0.12 * m} ${GROUND + 2} C ${x + 0.14 * m} ${GROUND - 0.12 * m} ${x + 0.08 * m} ${GROUND - 0.24 * m} ${x - 0.02 * m} ${GROUND - 0.3 * m} Z`} fill="#6f646b" />
      <path d={`M ${x - 0.16 * m} ${GROUND - 0.24 * m} Q ${x - 0.05 * m} ${GROUND - 0.31 * m} ${x + 0.06 * m} ${GROUND - 0.29 * m}`} fill="none" stroke="#ffd9a0" strokeWidth={5} opacity={0.7} strokeLinecap="round" />
    </g>
  );
};
