/** Island world and props for Kai's survival story. Works in 16:9 and 9:16 (world is 1080 high). */
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INK } from "../components/Person";

const GOLD = "#ffcf5a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const T = (size: number, color = INK, weight = 900): React.SVGProps<SVGTextElement> => ({ fontFamily: "Inter", fontWeight: weight, fontSize: size, fill: color, textAnchor: "middle" });

/** Beach x positions: sea on the left, sand in the middle, jungle on the right. */
export const ISLE = { shore: 900, highTide: 1350, camp: 1650, jungle: 2300, ground: 1000 };

export const PalmTree: React.FC<{ x: number; y?: number; s?: number; coconuts?: number }> = ({ x, y = 760, s = 1, coconuts = 3 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 40 + x) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -18 0 Q -40 -220 30 -440 L 52 -436 Q -6 -220 18 0 Z" fill="#a0673f" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={-14 + i * 6} y1={-60 - i * 70} x2={16 + i * 7} y2={-66 - i * 70} stroke="#7f5539" strokeWidth={5} />
      ))}
      <g transform={`translate(40 -440) rotate(${sway})`}>
        {[-150, -100, -40, 20, 80, 140].map((a) => (
          <path key={a} d="M 0 0 Q 90 -60 190 20 Q 100 -20 0 0" fill="#55a630" stroke={INK} strokeWidth={5} transform={`rotate(${a})`} />
        ))}
        {Array.from({ length: coconuts }).map((_, i) => (
          <circle key={i} cx={-20 + i * 22} cy={18 + (i % 2) * 10} r={20} fill="#6f4518" stroke={INK} strokeWidth={4} />
        ))}
      </g>
    </g>
  );
};

/** Side-view island. `tide` 0..1 moves the sea up the beach. */
export const Island: React.FC<{ night?: boolean; tide?: number; stormy?: boolean; seaweedLine?: boolean }> = ({ night, tide = 0.2, stormy, seaweedLine = true }) => {
  const f = useCurrentFrame();
  const waterEdge = ISLE.shore + tide * 600;
  return (
    <g>
      <defs>
        <linearGradient id="isleSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#0b132b" : stormy ? "#5c677d" : "#48cae4"} />
          <stop offset="1" stopColor={night ? "#1c2541" : stormy ? "#8d99ae" : "#caf0f8"} />
        </linearGradient>
      </defs>
      <rect x={-4000} y={-3000} width={10000} height={3600} fill="url(#isleSky)" />
      {night
        ? Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={(i * 211) % 3000 - 300} cy={(i * 97) % 450} r={2 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 20 + i)} />)
        : !stormy && <circle cx={500} cy={160} r={80} fill="#fff3b0" />}
      {night && <circle cx={500} cy={150} r={60} fill="#fff6d5" />}
      {/* sea at the horizon */}
      <rect x={-4000} y={560} width={10000} height={2500} fill={night ? "#1d3557" : "#0096c7"} />
      {/* sand */}
      <path d={`M ${ISLE.shore - 200} 760 Q ${ISLE.shore + 300} 700 ${ISLE.jungle} 690 L 6000 690 L 6000 3000 L ${ISLE.shore - 200} 3000 Z`} fill={night ? "#b5a27a" : "#f4d58d"} />
      {/* seaweed/debris line = where the last high tide reached */}
      {seaweedLine &&
        Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M ${ISLE.highTide - 40 + ((i * 37) % 80)} ${720 + i * 22} q 14 -10 28 0`} stroke="#606c38" strokeWidth={7} fill="none" strokeLinecap="round" />
        ))}
      {/* the sea creeping up the sand */}
      <path
        d={`M -4000 740 L ${waterEdge} 740 Q ${waterEdge + 60 + Math.sin(f / 15) * 20} 900 ${waterEdge - 40} 3000 L -4000 3000 Z`}
        fill={night ? "#1d3557" : "#00b4d8"}
        opacity={0.92}
      />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = ((i * 233 + f * 2) % 2200) - 1600 + waterEdge - 300;
        return x < waterEdge - 40 && <path key={i} d={`M ${x} ${800 + (i % 4) * 60} q 30 -12 60 0 q 30 12 60 0`} stroke="#caf0f8" strokeWidth={5} fill="none" opacity={0.7} />;
      })}
      {/* jungle edge */}
      {[2200, 2380, 2560, 2740].map((x, i) => (
        <ellipse key={x} cx={x} cy={600 - (i % 2) * 40} rx={200} ry={170} fill={night ? "#1b4332" : "#2d6a4f"} stroke={INK} strokeWidth={6} />
      ))}
      <PalmTree x={2050} coconuts={3} />
      <PalmTree x={2480} y={700} s={0.9} coconuts={2} />
      {/* rocks */}
      <ellipse cx={1900} cy={760} rx={70} ry={30} fill="#adb5bd" stroke={INK} strokeWidth={5} />
      {stormy &&
        Array.from({ length: 70 }).map((_, i) => {
          const x = ((i * 131) % 3200) - 200;
          const y = ((i * 97 + f * 22) % 1100) - 50;
          return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 40} stroke="#caf0f8" strokeWidth={4} opacity={0.7} />;
        })}
    </g>
  );
};

/** Lean-to shelter of sticks and palm leaves. `flooded` shows water around it. */
export const Shelter: React.FC<{ x: number; y?: number; build?: number; s?: number }> = ({ x, y = 760, build = 1, s = 1.8 }) => {
  const b = Math.max(0, Math.min(1, build));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={-170} y1={0} x2={70} y2={-230} stroke="#7f5539" strokeWidth={14} strokeLinecap="round" opacity={b > 0 ? 1 : 0} />
      <line x1={170} y1={0} x2={70} y2={-230} stroke="#7f5539" strokeWidth={14} strokeLinecap="round" opacity={b > 0.2 ? 1 : 0} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${-150 + i * 46} ${-10 - i * 44} q 60 -40 140 -10`} fill="#55a630" stroke={INK} strokeWidth={4} opacity={b > 0.3 + i * 0.14 ? 1 : 0} />
      ))}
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
      <ellipse cx={0} cy={-80} rx={140} ry={110} fill="#ffb703" opacity={0.15 + 0.05 * Math.sin(f / 5)} />
      <line x1={-70} y1={-6} x2={70} y2={-24} stroke="#6f4518" strokeWidth={18} strokeLinecap="round" />
      <line x1={-70} y1={-24} x2={70} y2={-6} stroke="#7f5539" strokeWidth={18} strokeLinecap="round" />
      <path d={`M -50 -20 Q -60 ${-90 - Math.sin(f / 4) * 14} 0 ${-150 - Math.sin(f / 3) * 16} Q 60 ${-90 - Math.cos(f / 4) * 14} 50 -20 Z`} fill="#fb8500" stroke={INK} strokeWidth={5} />
      <path d={`M -24 -20 Q -26 -60 0 ${-95 - Math.sin(f / 3) * 10} Q 26 -60 24 -20 Z`} fill="#ffd166" />
    </g>
  );
};

/** Opened green coconut. */
export const Coconut: React.FC<{ x: number; y: number; s?: number; open?: boolean }> = ({ x, y, s = 1, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={60} fill="#80b918" stroke={INK} strokeWidth={6} />
    {open && <ellipse cx={0} cy={-46} rx={34} ry={12} fill="#f8f9fa" stroke={INK} strokeWidth={4} />}
    {open && <line x1={10} y1={-50} x2={40} y2={-140} stroke="#e63946" strokeWidth={8} strokeLinecap="round" />}
  </g>
);

/** Ancient tidal fish trap: a ring of stones in the shallows. Fish swim in at high tide and stay at low tide. */
export const FishTrap: React.FC<{ x: number; y?: number; tide: number; fish?: number; stones?: number }> = ({ x, y = 900, tide, fish = 4, stones = 14 }) => {
  const f = useCurrentFrame();
  const water = 80 + tide * 160;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-460} y={-water} width={920} height={water + 120} rx={60} fill="#48cae4" opacity={0.3} />
      {Array.from({ length: Math.max(0, Math.min(14, Math.round(stones))) }).map((_, i) => {
        const a = Math.PI + (i / 13) * Math.PI;
        return <ellipse key={i} cx={Math.cos(a) * 300} cy={-Math.sin(a) * 90 + 40} rx={46} ry={34} fill="#adb5bd" stroke={INK} strokeWidth={5} />;
      })}
      {Array.from({ length: fish }).map((_, i) => {
        const fx = Math.sin(f / (20 + i * 3) + i * 2) * 180;
        const fy = 30 + (i % 2) * 40;
        return (
          <g key={i} transform={`translate(${fx} ${fy}) scale(${Math.cos(f / (20 + i * 3) + i * 2) > 0 ? 1 : -1} 1)`}>
            <ellipse rx={36} ry={18} fill={["#ffb703", "#fb8500", "#e76f51", "#ffd166"][i % 4]} stroke={INK} strokeWidth={4} />
            <path d="M -32 0 L -56 -16 L -56 16 Z" fill={["#ffb703", "#fb8500", "#e76f51", "#ffd166"][i % 4]} stroke={INK} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

export const SOS: React.FC<{ x: number; y?: number; dur: number }> = ({ x, y = 900, dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [5, dur * 0.7], [0, 1], clamp);
  return (
    <g transform={`translate(${x} ${y}) scale(1 0.45)`}>
      {["S", "O", "S"].map((c, i) => (
        <text key={i} {...T(300, "#6c757d")} x={(i - 1) * 260} y={0} opacity={p > i / 3 ? 1 : 0.1} stroke={INK} strokeWidth={8} paintOrder="stroke">
          {c}
        </text>
      ))}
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
