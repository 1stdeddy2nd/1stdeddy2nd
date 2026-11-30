/** Thumbnail for Ep05 "I Tested Humans Against Animals. Humans Lost Every Round." (1280x720). */
import React from "react";
import { AbsoluteFill } from "remotion";
import { FlatBeetle } from "../shorts/strength2";
import { FlatBro, FlatDefs, GROUND, SCALE } from "../shorts/flatstyle";
import { Cheetah, Pigeon, Scoreboard, Stadium } from "./olympics-world";
import { Gorilla, KangarooFlex } from "./olympics-chars";

const M = SCALE;
/** Battered gym bro, slumped, with every running gag of the episode. */
const Beaten: React.FC<{ x: number }> = ({ x }) => {
  const drop = 1.42 - Math.min(1.42, 0.5 + 0.58);
  const X = (d: number) => x + d * M;
  const Y = (h: number) => GROUND - (h - drop) * M;
  const band = (dx: number, h: number, r: number) => (
    <g transform={`translate(${X(dx)} ${Y(h)}) rotate(${r})`}>
      <rect x={-16} y={-6} width={32} height={12} rx={5} fill="#f1c8a0" />
      <rect x={-5} y={-5} width={10} height={10} rx={2} fill="#e0b088" />
    </g>
  );
  return (
    <g>
      <FlatBro x={x} pose="lift" lift={0} barH={0.5} strain={1} />
      <ellipse cx={X(0)} cy={Y(1.78)} rx={0.085 * M} ry={0.1 * M} fill="#ff4d4d" opacity={0.3} />
      <path d={`M ${X(-0.1)} ${Y(1.9)} Q ${X(0)} ${Y(1.925)} ${X(0.1)} ${Y(1.9)} L ${X(0.1)} ${Y(1.865)} Q ${X(0)} ${Y(1.89)} ${X(-0.1)} ${Y(1.865)} Z`} fill="#e63946" />
      {band(0.075, 1.775, -60)}
      {band(-0.08, 1.77, 55)}
      <path d={`M ${X(-0.07)} ${Y(1.835)} l 7 9 l -5 5 l 8 6 M ${X(-0.05)} ${Y(1.84)} l -4 8`} fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
      <path d={`M ${X(0.07)} ${Y(1.86)} q -6 12 0 18 q 6 -6 0 -18 Z`} fill="#bde8f5" />
    </g>
  );
};

export const ThumbEp05: React.FC = () => (
  <AbsoluteFill style={{ background: "#3d2c5c" }}>
    <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{ position: "absolute" }}>
      <FlatDefs />
      <defs>
        <clipPath id="fsBallShade"><rect x={-200} y={0} width={400} height={200} /></clipPath>
        <radialGradient id="t5Vig" cx="0.35" cy="0.55" r="0.85">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.45} />
        </radialGradient>
      </defs>
      <g transform="translate(-200 -60) scale(1.1)"><Stadium mood={0} /></g>
      <Scoreboard a={5} h={0} at={-100} x={1300} y={520} s={0.98} />
      {/* winners showing off on top of the board */}
      <g transform="translate(1810 268) scale(0.5)"><FlatBeetle roll={0} /></g>
      <g transform="translate(1450 268) scale(0.85)"><Cheetah x={0} y={0} rest /></g>
      <rect width={1920} height={1080} fill="url(#t5Vig)" />
      {/* the gym bro, big and beaten, cut at the knees */}
      <g transform={`translate(400 1600) scale(3) translate(-420 ${-GROUND})`}>
        <FlatBro x={420} pose="cross" />
      </g>
    </svg>
  </AbsoluteFill>
);

const BigText: React.FC<{ lines: [string, number, string][]; x: number; y: number; align?: "left" | "right" }> = ({ lines, x, y, align = "left" }) => (
  <div style={{ position: "absolute", left: align === "left" ? x : undefined, right: align === "right" ? x : undefined, top: y, textAlign: align }}>
    {lines.map(([t, size, col]) => (
      <div key={t} style={{ fontFamily: "Inter", fontWeight: 900, fontSize: size, color: col, WebkitTextStroke: `${Math.round(size / 14)}px #14101f`, paintOrder: "stroke fill", lineHeight: 0.95, textShadow: `${Math.round(size / 18)}px ${Math.round(size / 18)}px 0 #14101f`, whiteSpace: "nowrap" }}>{t}</div>
    ))}
  </div>
);

/** Thumbnail B: "WHO'S KING?" Giant pumped gorilla with a crown, buff kangaroo, unbothered gym bro. */
export const ThumbEp05B: React.FC = () => (
  <AbsoluteFill style={{ background: "#3d2c5c" }}>
    <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{ position: "absolute" }}>
      <FlatDefs />
      <g transform="translate(-200 -60) scale(1.1)"><Stadium mood={0} /></g>
      <rect width={1920} height={1080} fill="#14101f" opacity={0.25} />
      <KangarooFlex x={1690} y={1160} s={1.6} shades grow={1} pumpAt={-8} />
      <Gorilla x={1060} y={1180} s={2.05} pose="flex" shades chain grow={1} pumpAt={-8} />
      {/* crown hovering over the gorilla, with a question mark */}
      <g transform="translate(1060 150) rotate(-6)">
        <path d="M -110 50 L -135 -70 L -60 -10 L 0 -95 L 60 -10 L 135 -70 L 110 50 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={10} strokeLinejoin="round" />
        {[-70, 0, 70].map((cx) => <circle key={cx} cx={cx} cy={22} r={13} fill="#e63946" />)}
      </g>
      <text x={1240} y={170} fontFamily="Inter" fontWeight={900} fontSize={170} fill="#fff" stroke="#14101f" strokeWidth={14} paintOrder="stroke">?</text>
      {/* the gym bro, small, arms crossed, not impressed */}
      <g transform={`translate(300 1130) scale(1.15) translate(-300 ${-GROUND})`}><FlatBro x={300} pose="cross" /></g>
    </svg>
    <BigText x={40} y={40} lines={[["WHO'S", 92, "#fff"], ["KING?", 150, "#ffd36e"]]} />
  </AbsoluteFill>
);

/** Thumbnail C: the gym bro floating over a 60-storey tower with flea legs. */
export const ThumbEp05C: React.FC = () => {
  const top = 560;
  const fl = (1080 - top) / 16;
  return (
    <AbsoluteFill style={{ background: "#2b2350" }}>
      <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{ position: "absolute" }}>
        <FlatDefs />
        <defs>
          <linearGradient id="t5cSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b2350" />
            <stop offset="0.5" stopColor="#8a4a7a" />
            <stop offset="1" stopColor="#f49a6a" />
          </linearGradient>
          <linearGradient id="t5cGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4f6d8f" />
            <stop offset="0.5" stopColor="#86a6c8" />
            <stop offset="1" stopColor="#4a6585" />
          </linearGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#t5cSky)" />
        {/* clouds far below the roof line show the height */}
        {[[300, 960, 260], [1700, 1000, 300], [700, 1040, 220]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.26} fill="#fff4ea" opacity={0.9} /><ellipse cx={x - r * 0.3} cy={y - r * 0.15} rx={r * 0.5} ry={r * 0.3} fill="#fff4ea" opacity={0.9} /></g>)}
        <rect x={860} y={top} width={700} height={1080 - top} fill="url(#t5cGlass)" />
        {Array.from({ length: 16 }).map((_, r) => (
          <g key={r}>
            {Array.from({ length: 7 }).map((__, c) => <rect key={c} x={866 + c * 100} y={top + r * fl + 8} width={88} height={fl - 18} fill="#ffe3a3" opacity={(r * 7 + c * 3) % 5 ? 0.5 : 0.15} />)}
            <rect x={860} y={top + r * fl + fl - 6} width={700} height={6} fill="#2a3a52" />
          </g>
        ))}
        <rect x={845} y={top - 30} width={730} height={32} fill="#3a4a62" />
        <rect x={1460} y={top - 300} width={10} height={272} fill="#8d8f9c" />
        <circle cx={1465} cy={top - 304} r={11} fill="#ff3b3b" />
        {/* shocked pigeon on the parapet */}
        <g transform={`translate(1000 ${top - 30}) scale(0.9)`}><Pigeon x={0} y={0} shock /></g>
        {/* motion lines and the gym bro, arms crossed, floating over the roof */}
        {[-30, 0, 30].map((dx, q) => <rect key={q} x={1226 + dx} y={top - 70 + q * 10} width={8} height={130 - q * 30} rx={4} fill="#fff" opacity={0.8} />)}
        <g transform={`translate(1230 ${top - 80}) scale(0.8) translate(-1230 ${-GROUND})`}><FlatBro x={1230} pose="cross" /></g>
      </svg>
      <BigText x={40} y={60} lines={[["60", 230, "#ffd36e"], ["FLOORS", 110, "#fff"], ["ONE JUMP", 74, "#fff"]]} />
    </AbsoluteFill>
  );
};
