import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { PropName, Setting } from "../types";
import { INK } from "./Person";

const W = 1920;
const H = 1080;

const Window: React.FC<{ x: number; y: number; w: number; h: number; night?: boolean }> = ({ x, y, w, h, night }) => {
  const frame = useCurrentFrame();
  const sky = night ? "#28335a" : "#9fd3f0";
  const buildings = [0.05, 0.2, 0.33, 0.5, 0.64, 0.8];
  return (
    <g>
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={10} fill="#e9dcc6" stroke={INK} strokeWidth={6} />
      <rect x={x} y={y} width={w} height={h} fill={sky} />
      {night ? (
        <circle cx={x + w * 0.8} cy={y + h * 0.25} r={28} fill="#fff6d5" />
      ) : (
        <ellipse cx={x + ((frame * 0.4) % (w + 200)) - 100} cy={y + h * 0.22} rx={60} ry={20} fill="#fff" opacity={0.9} />
      )}
      {buildings.map((b, i) => {
        const bh = h * (0.35 + ((i * 37) % 30) / 100);
        return (
          <g key={i}>
            <rect x={x + w * b} y={y + h - bh} width={w * 0.13} height={bh} fill={night ? "#1b2140" : "#7f9bb3"} />
            {[0, 1, 2, 3].map((r) => (
              <rect
                key={r}
                x={x + w * b + 12}
                y={y + h - bh + 16 + r * 36}
                width={w * 0.13 - 24}
                height={12}
                fill={night ? (r % 2 ? "#ffd56b" : "#2a3360") : "#c9dbe8"}
              />
            ))}
          </g>
        );
      })}
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#e9dcc6" strokeWidth={10} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

const Office = () => (
  <g>
    <rect width={W} height={H} fill="#f4e9d8" />
    <rect y={720} width={W} height={360} fill="#c99a6e" />
    <rect y={710} width={W} height={18} fill="#a97c54" />
    {Array.from({ length: 12 }).map((_, i) => (
      <line key={i} x1={i * 180} y1={728} x2={i * 180 - 120} y2={H} stroke="#b88a60" strokeWidth={4} />
    ))}
    <Window x={1180} y={130} w={560} h={360} />
    {/* clock */}
    <circle cx={260} cy={220} r={64} fill="#fff" stroke={INK} strokeWidth={6} />
    <line x1={260} y1={220} x2={260} y2={178} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <line x1={260} y1={220} x2={290} y2={236} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {/* shelf */}
    <rect x={160} y={420} width={380} height={16} fill="#8a5a3c" stroke={INK} strokeWidth={4} />
    {["#e85d75", "#3a86ff", "#ffbe0b", "#2ec4b6"].map((c, i) => (
      <rect key={i} x={190 + i * 46} y={330 + (i % 2) * 14} width={36} height={90 - (i % 2) * 14} fill={c} stroke={INK} strokeWidth={4} />
    ))}
    <Plant x={1820} y={720} />
  </g>
);

const Home = () => (
  <g>
    <rect width={W} height={H} fill="#dfe8f1" />
    {Array.from({ length: 16 }).map((_, i) => (
      <rect key={i} x={i * 130} y={0} width={60} height={720} fill="#d3dfeb" />
    ))}
    <rect y={720} width={W} height={360} fill="#9c7b63" />
    <Window x={160} y={150} w={420} h={320} night />
    {/* couch */}
    <rect x={1200} y={560} width={560} height={150} rx={30} fill="#f28482" stroke={INK} strokeWidth={6} />
    <rect x={1170} y={620} width={620} height={130} rx={30} fill="#f5a3a1" stroke={INK} strokeWidth={6} />
    <rect x={1200} y={750} width={20} height={40} fill={INK} />
    <rect x={1740} y={750} width={20} height={40} fill={INK} />
    {/* lamp */}
    <line x1={1050} y1={720} x2={1050} y2={420} stroke={INK} strokeWidth={8} />
    <path d="M 990 430 L 1110 430 L 1080 350 L 1020 350 Z" fill="#ffd166" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={720} y={700} width={0} height={0} />
  </g>
);

const Bathroom = () => (
  <g>
    <rect width={W} height={H} fill="#d8efe6" />
    {Array.from({ length: 20 }).map((_, i) =>
      Array.from({ length: 10 }).map((__, j) => (
        <rect key={`${i}-${j}`} x={i * 100} y={j * 80} width={96} height={76} fill={(i + j) % 2 ? "#cde8dd" : "#d8efe6"} />
      ))
    )}
    <rect y={760} width={W} height={320} fill="#9ab8ad" />
    {/* stall walls */}
    <rect x={300} y={120} width={40} height={700} fill="#6c8f86" stroke={INK} strokeWidth={6} />
    <rect x={1580} y={120} width={40} height={700} fill="#6c8f86" stroke={INK} strokeWidth={6} />
    <rect x={300} y={100} width={1320} height={30} fill="#5a7c73" stroke={INK} strokeWidth={6} />
    {/* toilet */}
    <rect x={1290} y={520} width={160} height={190} rx={18} fill="#fff" stroke={INK} strokeWidth={6} />
    <ellipse cx={1370} cy={730} rx={130} ry={40} fill="#fff" stroke={INK} strokeWidth={6} />
    <path d="M 1280 740 Q 1370 860 1460 740" fill="#fff" stroke={INK} strokeWidth={6} />
    {/* toilet paper */}
    <rect x={1500} y={430} width={60} height={14} fill="#888" />
    <circle cx={1530} cy={470} r={34} fill="#fff" stroke={INK} strokeWidth={5} />
    <circle cx={1530} cy={470} r={10} fill="#ccc" />
  </g>
);

const Street = () => {
  const frame = useCurrentFrame();
  const off = (frame * 2) % 400;
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffcf99" />
          <stop offset="1" stopColor="#ffe9cf" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      <circle cx={1500} cy={300} r={110} fill="#ffb26b" opacity={0.8} />
      {Array.from({ length: 9 }).map((_, i) => {
        const bh = 300 + ((i * 53) % 250);
        const x = ((i * 260 - off * 0.5) % 2340) - 200;
        return (
          <g key={i}>
            <rect x={x} y={760 - bh} width={220} height={bh} fill={["#b56576", "#6d597a", "#e56b6f", "#355070"][i % 4]} stroke={INK} strokeWidth={5} />
            {Array.from({ length: Math.floor(bh / 80) }).map((__, r) => (
              <g key={r}>
                <rect x={x + 30} y={760 - bh + 30 + r * 80} width={60} height={40} fill="#ffe8a3" stroke={INK} strokeWidth={3} />
                <rect x={x + 130} y={760 - bh + 30 + r * 80} width={60} height={40} fill="#ffe8a3" stroke={INK} strokeWidth={3} />
              </g>
            ))}
          </g>
        );
      })}
      <rect y={760} width={W} height={320} fill="#b8b8b8" />
      <rect y={760} width={W} height={14} fill="#8f8f8f" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={i * 400 - off} y1={774} x2={i * 400 - off} y2={H} stroke="#9f9f9f" strokeWidth={6} />
      ))}
    </g>
  );
};

const Abstract = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <defs>
        <radialGradient id="abs" cx="0.5" cy="0.4" r="0.8">
          <stop offset="0" stopColor="#1d2550" />
          <stop offset="1" stopColor="#070914" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#abs)" />
      {Array.from({ length: 40 }).map((_, i) => {
        const x = (i * 197) % W;
        const y = (((i * 131) % H) - frame * (0.3 + (i % 5) * 0.12) + H * 4) % H;
        return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#fff" opacity={0.15 + (i % 4) * 0.08} />;
      })}
    </g>
  );
};

export const Background: React.FC<{ setting: Setting }> = ({ setting }) => {
  switch (setting) {
    case "office":
      return <Office />;
    case "home":
      return <Home />;
    case "bathroom":
      return <Bathroom />;
    case "street":
      return <Street />;
    default:
      return <Abstract />;
  }
};

export const Plant: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -10 -120 Q -60 -200 -20 -240 Q 0 -180 -10 -120" fill="#55a630" stroke={INK} strokeWidth={4} />
    <path d="M 10 -120 Q 70 -190 40 -250 Q 10 -190 10 -120" fill="#80b918" stroke={INK} strokeWidth={4} />
    <path d="M 0 -120 Q 0 -220 10 -270 Q 20 -200 0 -120" fill="#2b9348" stroke={INK} strokeWidth={4} />
    <path d="M -50 -120 L 50 -120 L 36 0 L -36 0 Z" fill="#e07a5f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** Props drawn in front of characters. */
export const Props: React.FC<{ props: PropName[] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 10, fps, config: { damping: 12 } });
  return (
    <g>
      {props.includes("desk") && (
        <g transform="translate(560 0)">
          <rect x={0} y={760} width={560} height={30} rx={6} fill="#a0674b" stroke={INK} strokeWidth={6} />
          <rect x={30} y={790} width={24} height={200} fill="#7b4d38" stroke={INK} strokeWidth={5} />
          <rect x={506} y={790} width={24} height={200} fill="#7b4d38" stroke={INK} strokeWidth={5} />
          {/* laptop */}
          <path d="M 170 760 L 380 760 L 400 772 L 150 772 Z" fill="#9aa5b1" stroke={INK} strokeWidth={4} />
          <rect x={190} y={620} width={170} height={140} rx={8} fill="#cfd8e3" stroke={INK} strokeWidth={5} />
          <rect x={204} y={634} width={142} height={112} fill={frame % 120 < 60 ? "#7cc6ff" : "#8fd0ff"} />
          {/* coffee */}
          <rect x={440} y={712} width={46} height={50} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
          <path d={`M 452 700 q 6 -${10 + Math.sin(frame / 10) * 4} 0 -24`} stroke="#bbb" strokeWidth={4} fill="none" />
        </g>
      )}
      {props.includes("plant") && <Plant x={160} y={980} />}
      {props.includes("paycheck") && (
        <g transform={`translate(1350 ${430 + Math.sin(frame / 15) * 10}) rotate(-6) scale(${pop})`}>
          <rect x={-220} y={-110} width={440} height={220} rx={16} fill="#e9f7df" stroke={INK} strokeWidth={6} />
          <text x={-190} y={-60} fontSize={30} fontWeight={700} fill="#4a6b3a" fontFamily="Inter">PAYCHECK</text>
          <text x={-190} y={30} fontSize={96} fontWeight={900} fill="#2f7d32" fontFamily="Inter">$3,200</text>
          <line x1={-190} y1={70} x2={190} y2={70} stroke="#4a6b3a" strokeWidth={4} />
        </g>
      )}
      {props.includes("bills") &&
        [
          ["TAX", "-" + $(420)],
          ["RENT", "-" + $(1100)],
          ["PHONE", "-" + $(60)],
          ["APPS", "-" + $(45)],
          ["FOOD DELIVERY", "-" + $(380)],
        ].map(([label, amount], i) => {
          const p = spring({ frame: frame - 8 - i * 18, fps, config: { damping: 11 } });
          return (
            <g key={i} transform={`translate(${1200 + (i % 2) * 330} ${280 + i * 105}) rotate(${(i % 2 ? 1 : -1) * 4}) scale(${p})`}>
              <rect x={-150} y={-46} width={300} height={92} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
              <text x={-128} y={-6} fontSize={26} fontWeight={700} fill="#555" fontFamily="Inter">{label}</text>
              <text x={-128} y={32} fontSize={36} fontWeight={900} fill="#d62828" fontFamily="Inter">{amount}</text>
            </g>
          );
        })}
      {props.includes("notebook") && (
        <g transform={`translate(1350 ${520 + Math.sin(frame / 18) * 8}) rotate(5) scale(${pop})`}>
          <rect x={-170} y={-210} width={340} height={420} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1={-130} y1={-130 + i * 50} x2={130} y2={-130 + i * 50} stroke="#b9c7e0" strokeWidth={4} />
          ))}
          {Array.from({ length: 4 }).map((_, i) => {
            const show = interpolate(frame, [20 + i * 15, 35 + i * 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <g key={i} opacity={show}>
                <path d={`M -130 ${-150 + i * 50} l 12 12 l 22 -26`} stroke="#2f9e44" strokeWidth={7} fill="none" strokeLinecap="round" />
                <line x1={-80} y1={-150 + i * 50} x2={-80 + 180 * show} y2={-150 + i * 50} stroke={INK} strokeWidth={6} strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

function $(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}
