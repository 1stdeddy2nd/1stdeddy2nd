/**
 * "Almost real" illustration style for the absurd matchup Shorts:
 * golden-hour light, atmospheric haze, soft contact shadows, skin/shell textures, film grain and vignette.
 * Everything is drawn at true scale (1 m = SCALE px); tiny animals get a macro-lens inset.
 * Screen space: 1080 x 1920 (vertical Short).
 */
import React from "react";
import { useCurrentFrame } from "remotion";

export const SCALE = 255; // pixels per metre
export const GROUND = 1560; // y of the ground line

/** Shared SVG defs: gradients, textures, blur and grain filters. */
export const RealDefs: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <defs>
      <linearGradient id="rsSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2b4c7e" />
        <stop offset="0.45" stopColor="#e9a46a" />
        <stop offset="0.7" stopColor="#ffd7a1" />
        <stop offset="1" stopColor="#f6e3c0" />
      </linearGradient>
      <radialGradient id="rsSun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fffbe6" />
        <stop offset="0.25" stopColor="#ffe6a8" stopOpacity="0.9" />
        <stop offset="1" stopColor="#ffb86b" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="rsGround" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c8955f" />
        <stop offset="0.4" stopColor="#a8723f" />
        <stop offset="1" stopColor="#6b4423" />
      </linearGradient>
      <linearGradient id="rsHillFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c99a8a" />
        <stop offset="1" stopColor="#e8bfa0" />
      </linearGradient>
      <linearGradient id="rsHillNear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9a7a5a" />
        <stop offset="1" stopColor="#c69b6d" />
      </linearGradient>
      {/* elephant skin: body shading, light from upper left */}
      <radialGradient id="rsEleBody" cx="0.35" cy="0.25" r="0.85">
        <stop offset="0" stopColor="#a39a92" />
        <stop offset="0.55" stopColor="#7b736c" />
        <stop offset="1" stopColor="#4a4440" />
      </radialGradient>
      <linearGradient id="rsEleLeg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8a827a" />
        <stop offset="0.6" stopColor="#6a635d" />
        <stop offset="1" stopColor="#3f3a36" />
      </linearGradient>
      <radialGradient id="rsEar" cx="0.3" cy="0.3" r="0.9">
        <stop offset="0" stopColor="#9a8f87" />
        <stop offset="1" stopColor="#5a524c" />
      </radialGradient>
      <linearGradient id="rsTusk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fffaf0" />
        <stop offset="1" stopColor="#d8cbb0" />
      </linearGradient>
      {/* human skin and muscle shading */}
      <radialGradient id="rsSkin" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#e7b48c" />
        <stop offset="0.6" stopColor="#c68a5e" />
        <stop offset="1" stopColor="#8a5a3a" />
      </radialGradient>
      <linearGradient id="rsSkinLimb" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#e2ac82" />
        <stop offset="0.55" stopColor="#c08257" />
        <stop offset="1" stopColor="#7d4f31" />
      </linearGradient>
      <linearGradient id="rsTank" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#3a3a3f" />
        <stop offset="0.5" stopColor="#1f1f23" />
        <stop offset="1" stopColor="#0e0e10" />
      </linearGradient>
      <linearGradient id="rsShorts" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#4a5568" />
        <stop offset="1" stopColor="#1f2633" />
      </linearGradient>
      <linearGradient id="rsShades" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3a3f4a" />
        <stop offset="0.5" stopColor="#0b0c10" />
        <stop offset="1" stopColor="#1a1d24" />
      </linearGradient>
      {/* ant exoskeleton: glossy dark red-brown */}
      <radialGradient id="rsAntShell" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#8a3a22" />
        <stop offset="0.5" stopColor="#4a1a0e" />
        <stop offset="1" stopColor="#1a0805" />
      </radialGradient>
      <radialGradient id="rsMacroBg" cx="0.5" cy="0.5" r="0.7">
        <stop offset="0" stopColor="#7fae5a" />
        <stop offset="0.6" stopColor="#3f6b2c" />
        <stop offset="1" stopColor="#1e3a16" />
      </radialGradient>
      <radialGradient id="rsVignette" cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.55" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.55" />
      </radialGradient>
      <filter id="rsSoft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
      <filter id="rsHaze" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id="rsBokeh" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
      {/* wrinkled skin texture, multiplied over the elephant */}
      <filter id="rsSkinTex" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="3" seed="4" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.22  0 0 0 0 0.2  0 0 0 0.55 -0.12" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="rsDirt" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="4" seed="9" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0.6 -0.15" result="c" />
        <feComposite in="c" in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="rsGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(f / 2) % 50} result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.08 0" />
      </filter>
      <clipPath id="rsMacroClip">
        <circle cx="0" cy="0" r="230" />
      </clipPath>
    </defs>
  );
};

/** Golden-hour savanna: sky, sun glow, hazy hills, textured ground with grass. */
export const Savanna: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-500} y={-500} width={2100} height={GROUND + 520} fill="url(#rsSky)" />
      <circle cx={820} cy={980} r={420} fill="url(#rsSun)" />
      <circle cx={820} cy={980} r={70} fill="#fffbe6" />
      {/* drifting high clouds */}
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={((i * 520 + f * 0.25) % 1700) - 300} cy={420 + i * 90} rx={260} ry={26} fill="#ffe2c4" opacity={0.35} filter="url(#rsHaze)" />
      ))}
      <path d="M -500 1270 Q -100 1160 260 1235 Q 620 1300 980 1190 Q 1300 1120 1600 1230 L 1600 1500 L -500 1500 Z" fill="url(#rsHillFar)" opacity={0.85} filter="url(#rsHaze)" />
      {/* distant acacia silhouettes */}
      {[140, 1010].map((x, i) => (
        <g key={i} transform={`translate(${x} 1300) scale(${0.6 + i * 0.25})`} opacity={0.55}>
          <path d="M -4 0 L -2 -90 L 2 -90 L 4 0 Z" fill="#6e4b3a" />
          <ellipse cx={0} cy={-100} rx={110} ry={26} fill="#6e5a3a" />
        </g>
      ))}
      <path d="M -500 1400 Q 0 1340 500 1390 Q 900 1430 1600 1370 L 1600 1520 L -500 1520 Z" fill="url(#rsHillNear)" opacity={0.9} />
      <rect x={-500} y={GROUND - 40} width={2100} height={1000} fill="url(#rsGround)" />
      <rect x={-500} y={GROUND - 40} width={2100} height={1000} fill="#000" filter="url(#rsDirt)" opacity={0.9} />
      {/* grass tufts with backlight */}
      {Array.from({ length: 46 }).map((_, i) => {
        const x = ((i * 137) % 1300) - 110;
        const y = GROUND - 30 + ((i * 53) % 420);
        const sc = 0.5 + (y - GROUND) / 500;
        const sway = Math.sin(f / 30 + i) * 3;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>
            {[-14, -5, 4, 13].map((dx, k) => (
              <path key={k} d={`M ${dx} 0 Q ${dx + sway + (k - 1.5) * 6} -40 ${dx + sway * 2 + (k - 1.5) * 14} -78`} fill="none" stroke={k % 2 ? "#d9b56a" : "#b8904a"} strokeWidth={4} strokeLinecap="round" />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/** Soft contact shadow on the ground. */
export const Shadow: React.FC<{ x: number; w: number; o?: number }> = ({ x, w, o = 0.45 }) => (
  <ellipse cx={x} cy={GROUND + 6} rx={w} ry={w * 0.12} fill="#2a1a0e" opacity={o} filter="url(#rsSoft)" />
);

/** African elephant, side view facing right, at true scale (shoulder ~3.3 m). x = front of the chest. */
export const RealElephant: React.FC<{ x: number; trunkUp?: number }> = ({ x, trunkUp = 0 }) => {
  const f = useCurrentFrame();
  const m = SCALE;
  const P = (dx: number, dy: number) => `${(x + dx * m).toFixed(1)} ${(GROUND - dy * m).toFixed(1)}`;
  const br = Math.sin(f / 50) * 0.015;
  const ear = Math.sin(f / 22) * 0.03;
  const tu = trunkUp;
  const body = `M ${P(0.35, 1.55)} C ${P(0.55, 2.0)} ${P(0.55, 2.7)} ${P(0.3, 3.2 + br)} C ${P(-0.4, 3.45 + br)} ${P(-1.0, 3.15)} ${P(-1.6, 3.12)} C ${P(-2.3, 3.1)} ${P(-2.9, 3.25 + br)} ${P(-3.4, 3.1)} C ${P(-4.0, 2.9)} ${P(-4.25, 2.3)} ${P(-4.15, 1.75)} C ${P(-3.2, 1.4)} ${P(-1.5, 1.3)} ${P(0.35, 1.55)} Z`;
  const leg = (cx: number, w: number, top: number, shade = 1) => {
    const l = cx - w / 2;
    const r = cx + w / 2;
    return (
      <g opacity={shade}>
        <path d={`M ${P(l, top)} C ${P(l - 0.04, top * 0.55)} ${P(l + 0.03, 0.25)} ${P(l + 0.02, 0)} L ${P(r - 0.02, 0)} C ${P(r - 0.03, 0.25)} ${P(r + 0.04, top * 0.55)} ${P(r, top)} Z`} fill="url(#rsEleLeg)" />
        {[0.3, 0.5, 0.75].map((k) => <path key={k} d={`M ${P(l + 0.04, top * k)} q ${w * m * 0.45} 8 ${w * m * 0.9} 0`} fill="none" stroke="#3d3733" strokeWidth={3} opacity={0.45} />)}
        {[0, 1, 2].map((k) => <ellipse key={k} cx={x + (l + 0.12 + k * (w - 0.24) / 2) * m} cy={GROUND - 4} rx={w * m * 0.1} ry={5} fill="#d8d0c4" opacity={0.8} />)}
      </g>
    );
  };
  const trunkEnd: [number, number] = [1.05 + tu * 0.5, 0.2 + tu * 2.4];
  const trunk = `M ${P(0.95, 2.35)} C ${P(1.25, 1.9 + tu * 0.6)} ${P(1.1 + tu * 0.5, 0.9 + tu * 1.6)} ${P(trunkEnd[0], trunkEnd[1])}`;
  return (
    <g>
      <Shadow x={x - 1.9 * m} w={2.8 * m} />
      {leg(-0.35, 0.58, 1.9, 0.7)}
      {leg(-3.05, 0.62, 2.0, 0.7)}
      <path d={body} fill="url(#rsEleBody)" />
      <path d={body} fill="#000" filter="url(#rsSkinTex)" opacity={0.9} />
      <path d={`M ${P(-3.9, 1.75)} C ${P(-2.6, 1.42)} ${P(-1.0, 1.38)} ${P(0.2, 1.6)}`} fill="none" stroke="#2f2a27" strokeWidth={46} opacity={0.35} filter="url(#rsHaze)" />
      <path d={`M ${P(0.2, 3.25)} C ${P(-0.6, 3.38)} ${P(-1.1, 3.12)} ${P(-1.6, 3.1)} C ${P(-2.3, 3.08)} ${P(-2.9, 3.22)} ${P(-3.3, 3.08)}`} fill="none" stroke="#ffd7a8" strokeWidth={10} opacity={0.55} filter="url(#rsHaze)" />
      <path d={`M ${P(-4.12, 2.5)} q -30 130 -10 330`} fill="none" stroke="#5a524c" strokeWidth={10} strokeLinecap="round" />
      {leg(-3.35, 0.7, 2.1)}
      {leg(0.05, 0.66, 2.0)}
      {/* head: domed forehead, cheek down to the mouth */}
      <path d={`M ${P(0.15, 3.15)} C ${P(0.35, 3.55)} ${P(0.9, 3.5)} ${P(1.0, 3.05)} C ${P(1.08, 2.7)} ${P(1.02, 2.4)} ${P(0.95, 2.25)} C ${P(0.75, 2.05)} ${P(0.4, 2.05)} ${P(0.25, 2.3)} Z`} fill="url(#rsEleBody)" />
      <path d={`M ${P(0.15, 3.15)} C ${P(0.35, 3.55)} ${P(0.9, 3.5)} ${P(1.0, 3.05)} C ${P(1.08, 2.7)} ${P(1.02, 2.4)} ${P(0.95, 2.25)} C ${P(0.75, 2.05)} ${P(0.4, 2.05)} ${P(0.25, 2.3)} Z`} fill="#000" filter="url(#rsSkinTex)" opacity={0.8} />
      {/* trunk with ring wrinkles */}
      <path d={trunk} fill="none" stroke="#5e5751" strokeWidth={0.32 * m} strokeLinecap="round" />
      <path d={trunk} fill="none" stroke="#8a827a" strokeWidth={0.22 * m} strokeLinecap="round" />
      {Array.from({ length: 16 }).map((_, i) => {
        const t = 0.1 + i * 0.055;
        const bx = (1 - t) ** 3 * 0.95 + 3 * (1 - t) ** 2 * t * 1.25 + 3 * (1 - t) * t * t * (1.1 + tu * 0.5) + t ** 3 * trunkEnd[0];
        const by = (1 - t) ** 3 * 2.35 + 3 * (1 - t) ** 2 * t * (1.9 + tu * 0.6) + 3 * (1 - t) * t * t * (0.9 + tu * 1.6) + t ** 3 * trunkEnd[1];
        return <path key={i} d={`M ${P(bx - 0.12, by)} q ${0.12 * m} 7 ${0.24 * m} 0`} fill="none" stroke="#4a4440" strokeWidth={3} opacity={0.55} />;
      })}
      {/* tusk */}
      <path d={`M ${P(0.88, 2.28)} C ${P(1.3, 2.0)} ${P(1.55, 2.12)} ${P(1.7, 2.5)} C ${P(1.48, 2.22)} ${P(1.25, 2.15)} ${P(0.9, 2.42)} Z`} fill="url(#rsTusk)" />
      {/* the big ear, behind the eye */}
      <path d={`M ${P(0.45, 3.3 + ear)} C ${P(-0.3, 3.55 + ear)} ${P(-0.95, 3.1)} ${P(-0.85, 2.4)} C ${P(-0.8, 1.9)} ${P(-0.35, 1.7)} ${P(-0.05, 1.95)} C ${P(0.25, 2.2)} ${P(0.4, 2.6)} ${P(0.45, 3.3 + ear)} Z`} fill="url(#rsEar)" />
      <path d={`M ${P(0.45, 3.3 + ear)} C ${P(-0.3, 3.55 + ear)} ${P(-0.95, 3.1)} ${P(-0.85, 2.4)} C ${P(-0.8, 1.9)} ${P(-0.35, 1.7)} ${P(-0.05, 1.95)} C ${P(0.25, 2.2)} ${P(0.4, 2.6)} ${P(0.45, 3.3 + ear)} Z`} fill="#000" filter="url(#rsSkinTex)" opacity={0.7} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${P(0.35, 3.15 - k * 0.25)} q ${-0.45 * m} ${0.05 * m} ${-0.95 * m + k * 18} ${0.2 * m}`} fill="none" stroke="#4a423d" strokeWidth={3} opacity={0.45} />)}
      <path d={`M ${P(0.45, 3.3)} C ${P(-0.3, 3.55)} ${P(-0.95, 3.1)} ${P(-0.85, 2.4)}`} fill="none" stroke="#ffd7a8" strokeWidth={6} opacity={0.5} filter="url(#rsHaze)" />
      {/* eye with a highlight */}
      <ellipse cx={x + 0.72 * m} cy={GROUND - 2.8 * m} rx={11} ry={7} fill="#1a1512" />
      <circle cx={x + 0.7 * m} cy={GROUND - 2.82 * m} r={2.5} fill="#fff" opacity={0.8} />
      <path d={`M ${P(0.6, 2.9)} q 25 -10 45 2`} fill="none" stroke="#3d3733" strokeWidth={4} opacity={0.6} />
    </g>
  );
};

/** "Sigma" bodybuilder, front view, arms crossed, sunglasses, true scale (height in metres). x = centre. */
export const SigmaBro: React.FC<{ x: number; h?: number }> = ({ x, h = 1.8 }) => {
  const f = useCurrentFrame();
  const u = (h * SCALE) / 100; // 1 unit = 1% of height
  const top = GROUND - h * SCALE;
  const Y = (p: number) => top + p * u; // p = percent from the top of the head
  const X = (p: number) => x + p * u;
  const breathe = Math.sin(f / 40) * 0.6;
  return (
    <g>
      <Shadow x={x} w={26 * u} o={0.5} />
      {/* legs */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${X(sd * 3)} ${Y(55)} C ${X(sd * 14)} ${Y(62)}, ${X(sd * 13)} ${Y(78)}, ${X(sd * 9)} ${Y(96)} L ${X(sd * 4)} ${Y(96)} C ${X(sd * 5)} ${Y(80)}, ${X(sd * 2)} ${Y(66)}, ${X(sd * 1)} ${Y(56)} Z`} fill="url(#rsSkinLimb)" />
          <path d={`M ${X(sd * 3)} ${Y(97)} l ${sd * 9 * u} 0 l 0 ${3 * u} l ${-sd * 12 * u} 0 Z`} fill="#f1f1f1" stroke="#9aa0a6" strokeWidth={2} />
        </g>
      ))}
      {/* shorts */}
      <path d={`M ${X(-12)} ${Y(50)} L ${X(12)} ${Y(50)} L ${X(14)} ${Y(66)} L ${X(1.5)} ${Y(66)} L ${X(0)} ${Y(59)} L ${X(-1.5)} ${Y(66)} L ${X(-14)} ${Y(66)} Z`} fill="url(#rsShorts)" />
      {/* V-taper torso in a black tank top, wide traps and lats */}
      <path d={`M ${X(-9)} ${Y(17)} C ${X(-22)} ${Y(18)}, ${X(-24)} ${Y(24 + breathe)}, ${X(-19)} ${Y(33)} C ${X(-15)} ${Y(42)}, ${X(-12)} ${Y(46)}, ${X(-11)} ${Y(51)} L ${X(11)} ${Y(51)} C ${X(12)} ${Y(46)}, ${X(15)} ${Y(42)}, ${X(19)} ${Y(33)} C ${X(24)} ${Y(24 + breathe)}, ${X(22)} ${Y(18)}, ${X(9)} ${Y(17)} Z`} fill="url(#rsSkin)" />
      <path d={`M ${X(-8)} ${Y(19)} L ${X(-6)} ${Y(23)} C ${X(-3)} ${Y(26)}, ${X(3)} ${Y(26)}, ${X(6)} ${Y(23)} L ${X(8)} ${Y(19)} C ${X(14)} ${Y(22)}, ${X(15)} ${Y(30)}, ${X(13)} ${Y(38)} L ${X(11)} ${Y(51)} L ${X(-11)} ${Y(51)} L ${X(-13)} ${Y(38)} C ${X(-15)} ${Y(30)}, ${X(-14)} ${Y(22)}, ${X(-8)} ${Y(19)} Z`} fill="url(#rsTank)" />
      {/* neck and traps */}
      <path d={`M ${X(-4.5)} ${Y(11)} L ${X(4.5)} ${Y(11)} L ${X(6)} ${Y(17.5)} C ${X(10)} ${Y(17)}, ${X(13)} ${Y(18)}, ${X(15)} ${Y(19.5)} L ${X(-15)} ${Y(19.5)} C ${X(-13)} ${Y(18)}, ${X(-10)} ${Y(17)}, ${X(-6)} ${Y(17.5)} Z`} fill="url(#rsSkin)" />
      {/* shoulders (delts) */}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={X(sd * 18)} cy={Y(23)} rx={6.2 * u} ry={6 * u} fill="url(#rsSkin)" />)}
      {/* upper arms down the sides */}
      {[-1, 1].map((sd) => <path key={`ua${sd}`} d={`M ${X(sd * 15)} ${Y(24)} C ${X(sd * 25)} ${Y(26)}, ${X(sd * 25)} ${Y(33)}, ${X(sd * 20)} ${Y(37)} L ${X(sd * 13)} ${Y(35)} Z`} fill="url(#rsSkinLimb)" />)}
      {/* crossed forearms over the chest */}
      <path d={`M ${X(-20)} ${Y(36)} C ${X(-10)} ${Y(29)}, ${X(6)} ${Y(29)}, ${X(17)} ${Y(30)} C ${X(19)} ${Y(32)}, ${X(18)} ${Y(35)}, ${X(15)} ${Y(35)} C ${X(5)} ${Y(34)}, ${X(-8)} ${Y(37)}, ${X(-18)} ${Y(39)} Z`} fill="url(#rsSkinLimb)" />
      <path d={`M ${X(20)} ${Y(36.5)} C ${X(10)} ${Y(32.5)}, ${X(-6)} ${Y(33)}, ${X(-17)} ${Y(33.5)} C ${X(-19)} ${Y(35.5)}, ${X(-18)} ${Y(38.5)}, ${X(-15)} ${Y(38.5)} C ${X(-5)} ${Y(38)}, ${X(8)} ${Y(40)}, ${X(18)} ${Y(40.5)} Z`} fill="url(#rsSkin)" />
      <path d={`M ${X(-6)} ${Y(34.5)} q ${8 * u} ${-1 * u} ${16 * u} ${0.5 * u}`} fill="none" stroke="#8a5a3a" strokeWidth={3} opacity={0.6} />
      {/* head */}
      <ellipse cx={x} cy={Y(6.5)} rx={5.6 * u} ry={6.8 * u} fill="url(#rsSkin)" />
      <path d={`M ${X(-5.2)} ${Y(8)} C ${X(-5)} ${Y(12.5)}, ${X(-2)} ${Y(13.5)}, ${x} ${Y(13.6)} C ${X(2)} ${Y(13.5)}, ${X(5)} ${Y(12.5)}, ${X(5.2)} ${Y(8)}`} fill="url(#rsSkin)" />
      {/* skin-fade haircut */}
      <path d={`M ${X(-5.6)} ${Y(5)} C ${X(-5.8)} ${Y(-0.5)}, ${X(5.8)} ${Y(-0.5)}, ${X(5.6)} ${Y(5)} C ${X(3)} ${Y(2.4)}, ${X(-3)} ${Y(2.4)}, ${X(-5.6)} ${Y(5)} Z`} fill="#1c1410" />
      {/* sunglasses with a sky reflection */}
      <path d={`M ${X(-5.4)} ${Y(5.6)} L ${X(5.4)} ${Y(5.6)} L ${X(5)} ${Y(8.2)} C ${X(3.5)} ${Y(9)}, ${X(1.4)} ${Y(8.6)}, ${X(0.6)} ${Y(7)} L ${X(-0.6)} ${Y(7)} C ${X(-1.4)} ${Y(8.6)}, ${X(-3.5)} ${Y(9)}, ${X(-5)} ${Y(8.2)} Z`} fill="url(#rsShades)" />
      <path d={`M ${X(-4.4)} ${Y(6.2)} l ${2.2 * u} 0 l ${-1.2 * u} ${1.6 * u} Z`} fill="#ffd7a1" opacity={0.55} />
      <path d={`M ${X(1.6)} ${Y(6.2)} l ${2.2 * u} 0 l ${-1.2 * u} ${1.6 * u} Z`} fill="#ffd7a1" opacity={0.55} />
      {/* gold chain */}
      <path d={`M ${X(-6)} ${Y(17.5)} Q ${x} ${Y(25)} ${X(6)} ${Y(17.5)}`} fill="none" stroke="#e9c46a" strokeWidth={5} />
      <path d={`M ${X(-6)} ${Y(17.5)} Q ${x} ${Y(25)} ${X(6)} ${Y(17.5)}`} fill="none" stroke="#fff3b0" strokeWidth={2} strokeDasharray="4 6" />
      {/* a flat, unimpressed mouth and a sharp jaw line */}
      <path d={`M ${X(-1.6)} ${Y(11.2)} L ${X(1.6)} ${Y(11.1)}`} stroke="#6b3d26" strokeWidth={3} strokeLinecap="round" />
      <path d={`M ${X(-4.8)} ${Y(10)} L ${X(-1.5)} ${Y(13.3)} M ${X(4.8)} ${Y(10)} L ${X(1.5)} ${Y(13.3)}`} stroke="#8a5a3a" strokeWidth={2.5} opacity={0.5} />
      {/* rim light from the low sun */}
      <path d={`M ${X(19)} ${Y(33)} C ${X(24)} ${Y(24)}, ${X(22)} ${Y(18)}, ${X(15)} ${Y(19.5)}`} fill="none" stroke="#ffe0a8" strokeWidth={4} opacity={0.7} />
    </g>
  );
};

/** Realistic ant, side view, for the macro inset (drawn ~460 px long). */
export const MacroAnt: React.FC = () => {
  const f = useCurrentFrame();
  const step = Math.sin(f / 5) * 6;
  const legs: [number, number, number][] = [
    [-30, -1, 0],
    [0, 1, 1],
    [30, -1, 2],
  ];
  return (
    <g>
      {legs.map(([lx, dir, i]) => (
        <g key={i}>
          <path d={`M ${lx} -10 L ${lx + dir * 30 + step} 40 L ${lx + dir * 70 + step} 95`} fill="none" stroke="#1a0805" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${lx} -10 L ${lx - dir * 40 - step} 38 L ${lx - dir * 80 - step} 92`} fill="none" stroke="#2a0f08" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {/* gaster, petiole, thorax, head */}
      <ellipse cx={-150} cy={-15} rx={95} ry={70} fill="url(#rsAntShell)" />
      <ellipse cx={-175} cy={-55} rx={40} ry={14} fill="#ffffff" opacity={0.35} transform="rotate(-15 -175 -55)" />
      <ellipse cx={-55} cy={-25} rx={22} ry={18} fill="url(#rsAntShell)" />
      <ellipse cx={15} cy={-30} rx={70} ry={34} fill="url(#rsAntShell)" transform="rotate(-8 15 -30)" />
      <ellipse cx={0} cy={-50} rx={28} ry={8} fill="#ffffff" opacity={0.3} />
      <ellipse cx={120} cy={-55} rx={52} ry={46} fill="url(#rsAntShell)" />
      <ellipse cx={135} cy={-62} rx={16} ry={13} fill="#0a0302" />
      <circle cx={131} cy={-66} r={4} fill="#fff" opacity={0.7} />
      {/* mandibles holding a sugar crystal */}
      <path d="M 165 -35 q 30 6 40 -8 M 162 -28 q 28 18 44 6" fill="none" stroke="#1a0805" strokeWidth={7} strokeLinecap="round" />
      <g transform="translate(225 -40) rotate(12)">
        <rect x={-30} y={-30} width={60} height={60} rx={6} fill="#f8f9fa" opacity={0.95} />
        <path d="M -30 -30 L 30 -30 L 30 30" fill="none" stroke="#ffffff" strokeWidth={4} />
        <rect x={-30} y={-30} width={60} height={60} rx={6} fill="none" stroke="#c9cdd2" strokeWidth={3} />
      </g>
      {/* elbowed antennae */}
      <path d="M 140 -95 L 170 -165 L 230 -175" fill="none" stroke="#1a0805" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 120 -98 L 130 -170 L 190 -195" fill="none" stroke="#2a0f08" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Macro-lens inset: circular blurred-leaf background, a real-size ant, and a pointer to its true size. */
export const MacroInset: React.FC<{ cx: number; cy: number; targetX: number }> = ({ cx, cy, targetX }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* true-size ant on the ground: ~1 cm = about 2 px at this scale */}
      <circle cx={targetX} cy={GROUND - 1} r={3} fill="#1a0805" />
      <path d={`M ${targetX} ${GROUND - 8} L ${cx - 120} ${cy + 200}`} stroke="#ffffff" strokeWidth={3} strokeDasharray="10 8" opacity={0.9} />
      <circle cx={targetX} cy={GROUND - 1} r={18 + Math.sin(f / 8) * 3} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.9} />
      <g transform={`translate(${cx} ${cy})`}>
        <circle r={238} fill="#000" opacity={0.35} filter="url(#rsSoft)" />
        <g clipPath="url(#rsMacroClip)">
          <rect x={-240} y={-240} width={480} height={480} fill="url(#rsMacroBg)" />
          {[[-120, -120, 70], [130, -90, 50], [80, 140, 90], [-150, 120, 60]].map(([bx, by, r], i) => (
            <circle key={i} cx={bx} cy={by} r={r} fill={i % 2 ? "#c9e4a4" : "#f6e3a6"} opacity={0.35} filter="url(#rsBokeh)" />
          ))}
          <path d="M -260 90 Q 0 60 260 110 L 260 260 L -260 260 Z" fill="#5a7d3a" />
          <g transform="translate(-10 70) scale(0.78)">
            <MacroAnt />
          </g>
        </g>
        <circle r={232} fill="none" stroke="#ffffff" strokeWidth={10} />
        <circle r={232} fill="none" stroke="#1b1b1b" strokeWidth={3} opacity={0.4} />
      </g>
    </g>
  );
};

/** Clean documentary-style height marker. */
export const HeightMark: React.FC<{ x: number; h: number; label: string; side?: 1 | -1 }> = ({ x, h, label, side = 1 }) => {
  const y0 = GROUND;
  const y1 = GROUND - h * SCALE;
  return (
    <g>
      <line x1={x} y1={y0} x2={x} y2={y1} stroke="#fff" strokeWidth={3} opacity={0.9} />
      <line x1={x - 14} y1={y1} x2={x + 14} y2={y1} stroke="#fff" strokeWidth={3} />
      <line x1={x - 14} y1={y0} x2={x + 14} y2={y0} stroke="#fff" strokeWidth={3} />
      <text x={x + side * 22} y={(y0 + y1) / 2} textAnchor={side > 0 ? "start" : "end"} fontFamily="Inter" fontWeight={800} fontSize={40} fill="#fff" stroke="#00000066" strokeWidth={6} paintOrder="stroke">{label}</text>
    </g>
  );
};

/** Film grain and vignette on top of everything. */
export const Finish: React.FC = () => (
  <>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#rsVignette)" />
    <rect x={0} y={0} width={1080} height={1920} filter="url(#rsGrain)" />
  </>
);

/** Style test frame: true-scale line-up. */
export const RealStyleTest: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
    <RealDefs />
    <Savanna />
    <RealElephant x={430} />
    <SigmaBro x={900} />
    <HeightMark x={1045} h={1.8} label="1.8 m" side={-1} />
    <HeightMark x={60} h={3.3} label="3.3 m" />
    <MacroInset cx={300} cy={1700} targetX={700} />
    <text x={70} y={360} fontFamily="Inter" fontWeight={900} fontSize={118} fill="#fff" stroke="#00000055" strokeWidth={10} paintOrder="stroke">WHO'S</text>
    <text x={70} y={480} fontFamily="Inter" fontWeight={900} fontSize={118} fill="#fff" stroke="#00000055" strokeWidth={10} paintOrder="stroke">STRONGEST?</text>
    <Finish />
  </svg>
);
