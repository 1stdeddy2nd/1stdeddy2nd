/** Extra scenes for the long video (16:9). World units: 1080 high, any width. */
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INK } from "../components/Person";

const GOLD = "#ffcf5a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const T = (size: number, color = INK, weight = 900): React.SVGProps<SVGTextElement> => ({ fontFamily: "Inter", fontWeight: weight, fontSize: size, fill: color, textAnchor: "middle" });

/** Chapter card: big number + title on the dark data background. */
export const ChapterCard: React.FC<{ n: number; title: string; x?: number }> = ({ n, title, x = 1200 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f, fps, config: { damping: 12 } });
  const words = title.split(" ");
  const half = Math.ceil(words.length / 2);
  const lines = title.length > 22 ? [words.slice(0, half).join(" "), words.slice(half).join(" ")] : [title];
  return (
    <g transform={`translate(${x} 540)`}>
      <circle r={210 * p} cx={0} cy={-150} fill={GOLD} opacity={0.12} />
      <text {...T(220, GOLD)} y={-80} transform={`scale(${p})`} stroke={INK} strokeWidth={10} paintOrder="stroke">#{n}</text>
      {lines.map((l, i) => (
        <text key={i} {...T(92, "#fff")} y={90 + i * 105} opacity={interpolate(f, [8, 22], [0, 1], clamp)}>
          {l}
        </text>
      ))}
    </g>
  );
};

/** "Rule of threes": three cards that pop in one after another. */
export const ThreeCards: React.FC<{ x?: number; dur: number }> = ({ x = 1200, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [
    ["3 HOURS", "shelter", "#e76f51"],
    ["3 DAYS", "water", "#4cc9f0"],
    ["3 WEEKS", "food", "#80b918"],
  ];
  return (
    <g transform={`translate(${x} 540)`}>
      {cards.map(([big, small, col], i) => {
        const p = spring({ frame: f - 6 - i * Math.round(dur / 4), fps, config: { damping: 12 } });
        return (
          <g key={big} transform={`translate(${(i - 1) * 520} 0) scale(${p})`}>
            <rect x={-220} y={-260} width={440} height={520} rx={36} fill="#fff" stroke={INK} strokeWidth={8} />
            <rect x={-220} y={-260} width={440} height={120} rx={36} fill={col} stroke={INK} strokeWidth={8} />
            <text {...T(76, "#fff")} y={-175} stroke={INK} strokeWidth={6} paintOrder="stroke">{big}</text>
            <text {...T(56, INK, 800)} y={10}>without</text>
            <text {...T(84, col)} y={120} stroke={INK} strokeWidth={4} paintOrder="stroke">{small}</text>
          </g>
        );
      })}
    </g>
  );
};

/** Aquaponics loop: fish tank below, grow bed above, water flowing in a circle. */
export const AquaTank: React.FC<{ x?: number; step?: number }> = ({ x = 1200, step = 3 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} 0)`}>
      {/* grow bed */}
      <rect x={-380} y={250} width={760} height={110} rx={14} fill="#8d6e63" stroke={INK} strokeWidth={7} />
      {step >= 2 &&
        [-300, -180, -60, 60, 180, 300].map((px, i) => {
          const g = interpolate(f, [5 + i * 4, 40 + i * 4], [0.2, 1], clamp);
          return (
            <g key={px} transform={`translate(${px} 250) scale(${g})`}>
              <path d="M 0 0 Q -60 -90 -10 -150 Q 0 -80 0 0" fill="#55a630" stroke={INK} strokeWidth={4} />
              <path d="M 0 0 Q 60 -100 20 -170 Q 6 -90 0 0" fill="#80b918" stroke={INK} strokeWidth={4} />
              {i % 2 === 0 && <circle cx={-14} cy={-120} r={16} fill="#e63946" stroke={INK} strokeWidth={3} />}
            </g>
          );
        })}
      {/* tank */}
      <rect x={-420} y={560} width={840} height={360} rx={16} fill="#90e0ef" opacity={0.75} />
      <rect x={-420} y={540} width={840} height={380} rx={16} fill="none" stroke={INK} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => {
        const fx = ((f * (1.5 + i * 0.4) + i * 200) % 760) - 380;
        const fy = 650 + i * 60 + Math.sin(f / 12 + i) * 12;
        return (
          <g key={i} transform={`translate(${fx} ${fy})`}>
            <ellipse rx={44} ry={24} fill={["#ffb703", "#fb8500", "#e76f51", "#ffd166"][i]} stroke={INK} strokeWidth={4} />
            <path d="M -40 0 L -70 -22 L -70 22 Z" fill={["#ffb703", "#fb8500", "#e76f51", "#ffd166"][i]} stroke={INK} strokeWidth={4} />
            <circle cx={22} cy={-6} r={5} fill={INK} />
          </g>
        );
      })}
      {/* pipes + flow */}
      <path d="M 420 760 L 520 760 L 520 300 L 380 300" fill="none" stroke="#adb5bd" strokeWidth={26} strokeLinejoin="round" />
      <path d="M -380 330 L -520 330 L -520 720 L -420 720" fill="none" stroke="#adb5bd" strokeWidth={26} strokeLinejoin="round" />
      {step >= 1 &&
        Array.from({ length: 8 }).map((_, i) => {
          const p = ((f * 0.012 + i / 8) % 1);
          // up the right pipe, then down the left one
          const pos = p < 0.5 ? [520, 760 - (p / 0.5) * 460] : [-520, 330 + ((p - 0.5) / 0.5) * 390];
          const col = p < 0.5 ? "#a47148" : "#4cc9f0";
          return <circle key={i} cx={pos[0]} cy={pos[1]} r={12} fill={col} stroke={INK} strokeWidth={3} />;
        })}
      {step >= 1 && <text {...T(40, "#a47148")} x={650} y={540} textAnchor="start">waste →</text>}
      {step >= 2 && <text {...T(40, "#219ebc")} x={-650} y={540} textAnchor="end">← clean</text>}
      {step >= 3 && (
        <g>
          <circle cx={0} cy={0} r={0} />
          <text {...T(54, GOLD)} y={150} stroke={INK} strokeWidth={6} paintOrder="stroke">FISH FEED PLANTS · PLANTS CLEAN WATER</text>
        </g>
      )}
    </g>
  );
};

/** Credit card with a balance and a payoff-years counter. */
export const CardDebt: React.FC<{ x?: number; dur: number; mode: "min" | "fixed" }> = ({ x = 1200, dur, mode }) => {
  const f = useCurrentFrame();
  const years = mode === "min" ? 19.5 : 3;
  const interest = mode === "min" ? 8887 : 2001;
  const p = interpolate(f, [10, dur * 0.8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <g transform={`translate(${x} 0)`}>
      <g transform="translate(-420 470) rotate(-6)">
        <rect x={-300} y={-190} width={600} height={380} rx={36} fill={mode === "min" ? "#3a0ca3" : "#2a9d8f"} stroke={INK} strokeWidth={8} />
        <rect x={-230} y={-90} width={100} height={76} rx={12} fill={GOLD} stroke={INK} strokeWidth={4} />
        <text {...T(44, "#fff", 700)} x={-230} y={80} textAnchor="start">•••• 4242</text>
        <text {...T(40, "#fff", 800)} x={-230} y={140} textAnchor="start">{mode === "min" ? "MINIMUM ONLY" : "$200 / MONTH"}</text>
      </g>
      <text {...T(64, "#fff", 800)} x={330} y={330}>paid off in</text>
      <text {...T(170, GOLD)} x={330} y={500} stroke={INK} strokeWidth={10} paintOrder="stroke">{(years * p).toFixed(mode === "min" ? 1 : 0)} yrs</text>
      <text {...T(64, "#fff", 800)} x={330} y={640}>interest paid</text>
      <text {...T(130, mode === "min" ? "#e63946" : "#80b918")} x={330} y={780} stroke={INK} strokeWidth={8} paintOrder="stroke">${Math.round(interest * p).toLocaleString("en-US")}</text>
    </g>
  );
};

/** $2.99 tag with the brain grabbing only the first digit. */
export const LeftDigit: React.FC<{ x?: number }> = ({ x = 1200 }) => {
  const f = useCurrentFrame();
  const glow = interpolate(f, [20, 35], [0, 1], clamp);
  const think = interpolate(f, [45, 60], [0, 1], clamp);
  return (
    <g transform={`translate(${x} 0)`}>
      <g transform="translate(-300 520) rotate(-6)">
        <path d="M -260 -150 L 200 -150 L 300 0 L 200 150 L -260 150 Z" fill="#e63946" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <circle cx={200} cy={0} r={24} fill="#fff" stroke={INK} strokeWidth={6} />
        <rect x={-235} y={-120} width={150} height={240} rx={20} fill={GOLD} opacity={glow * 0.9} />
        <text {...T(230, "#fff")} x={-30} y={80}>$2.99</text>
      </g>
      <g opacity={think} transform="translate(380 420)">
        <ellipse rx={260} ry={190} fill="#ffc8dd" stroke={INK} strokeWidth={8} />
        <path d="M -150 -40 q 40 -60 80 0 q 40 -60 80 0 q 40 -60 80 0 M -170 60 q 50 -50 100 0 q 50 -50 100 0 q 50 -50 100 0" fill="none" stroke="#e5989b" strokeWidth={10} strokeLinecap="round" />
        <text {...T(130, INK)} y={60} stroke="#fff" strokeWidth={8} paintOrder="stroke">"$2"</text>
      </g>
    </g>
  );
};

/** Plane cabin: seats vs a longer line of passengers. */
export const PlaneSeats: React.FC<{ x?: number; extra?: number; bump?: boolean }> = ({ x = 1200, extra = 5, bump }) => {
  const f = useCurrentFrame();
  const seats = 20;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M -800 300 L 700 300 Q 900 300 900 450 Q 900 600 700 600 L -800 600 L -900 450 Z" fill="#fff" stroke={INK} strokeWidth={8} />
      {Array.from({ length: seats }).map((_, i) => (
        <g key={i} transform={`translate(${-720 + (i % 10) * 150} ${360 + Math.floor(i / 10) * 120})`}>
          <rect x={-40} y={-30} width={80} height={80} rx={14} fill="#3a86ff" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-40} r={24} fill="#ffe0c7" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {Array.from({ length: extra }).map((_, i) => {
        const shown = f > 10 + i * 8;
        return (
          shown && (
            <g key={i} transform={`translate(${-500 + i * 170} ${800 + Math.sin(f / 9 + i) * 4})`}>
              <circle cx={0} cy={-80} r={40} fill="#ffe0c7" stroke={INK} strokeWidth={5} />
              <rect x={-45} y={-40} width={90} height={110} rx={40} fill={["#e76f51", "#2a9d8f", "#9b5de5", "#f4a261", "#90be6d"][i % 5]} stroke={INK} strokeWidth={5} />
              <text {...T(56, "#e63946")} y={-140}>?</text>
            </g>
          )
        );
      })}
      <text {...T(56, INK, 800)} x={-50} y={250}>20 seats</text>
      <text {...T(56, "#e63946", 800)} x={-50} y={1000}>+{extra} tickets sold</text>
      {bump && (
        <g transform={`translate(560 820) scale(${interpolate(f, [8, 20], [0, 1], clamp)})`}>
          <rect x={-230} y={-80} width={460} height={160} rx={24} fill="#80b918" stroke={INK} strokeWidth={8} />
          <text {...T(80, "#fff")} y={30}>+ $$$</text>
        </g>
      )}
    </g>
  );
};

/** Flat map with a "curved" route, or a globe where the same route is straight. */
export const MapRoute: React.FC<{ x?: number; globe?: boolean }> = ({ x = 1200, globe }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [8, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  if (globe)
    return (
      <g transform={`translate(${x} 540)`}>
        <circle r={380} fill="#90e0ef" stroke={INK} strokeWidth={9} />
        <path d="M -260 -160 q 90 -90 200 -30 q 60 60 -30 130 q -120 40 -170 -100 Z" fill="#80b918" stroke={INK} strokeWidth={6} />
        <path d="M 60 40 q 120 -60 220 10 q 40 110 -80 170 q -140 10 -140 -180 Z" fill="#80b918" stroke={INK} strokeWidth={6} />
        <ellipse rx={380} ry={130} fill="none" stroke="#ffffff88" strokeWidth={4} />
        <path d="M -200 -120 Q 0 -260 200 80" fill="none" stroke="#e63946" strokeWidth={12} strokeDasharray={900} strokeDashoffset={900 * (1 - p)} strokeLinecap="round" />
        <text {...T(56, "#fff")} y={480} stroke={INK} strokeWidth={6} paintOrder="stroke">ON A GLOBE: SHORTEST PATH</text>
      </g>
    );
  return (
    <g transform={`translate(${x} 540)`}>
      <rect x={-780} y={-400} width={1560} height={800} rx={20} fill="#90e0ef" stroke={INK} strokeWidth={9} />
      <path d="M -650 -300 q 200 -60 360 40 q 60 160 -120 260 q -200 30 -240 -300 Z" fill="#80b918" stroke={INK} strokeWidth={6} />
      <path d="M 200 -280 q 260 -70 420 60 q 40 220 -160 300 q -240 20 -260 -360 Z" fill="#80b918" stroke={INK} strokeWidth={6} />
      <line x1={-420} y1={-60} x2={420} y2={-60} stroke="#ffffffaa" strokeWidth={8} strokeDasharray="30 20" />
      <path d="M -420 -60 Q 0 -460 420 -60" fill="none" stroke="#e63946" strokeWidth={14} strokeDasharray={1300} strokeDashoffset={1300 * (1 - p)} strokeLinecap="round" />
      <circle cx={-420} cy={-60} r={22} fill={GOLD} stroke={INK} strokeWidth={5} />
      <circle cx={420} cy={-60} r={22} fill={GOLD} stroke={INK} strokeWidth={5} />
      <text {...T(56, "#fff")} y={340} stroke={INK} strokeWidth={6} paintOrder="stroke">ON A FLAT MAP: LOOKS CURVED</text>
    </g>
  );
};

/** Phone whose battery drains in the cold, then recovers. */
export const ColdPhone: React.FC<{ x?: number; dur: number; recover?: boolean }> = ({ x = 1200, dur, recover }) => {
  const f = useCurrentFrame();
  const lvl = recover ? interpolate(f, [10, dur * 0.8], [0.05, 0.6], clamp) : interpolate(f, [10, dur * 0.8], [0.6, 0.05], clamp);
  const col = lvl > 0.3 ? "#80b918" : lvl > 0.15 ? "#ffb703" : "#e63946";
  return (
    <g transform={`translate(${x} 0)`}>
      {!recover &&
        Array.from({ length: 50 }).map((_, i) => {
          const sx = ((i * 211) % 2400) - 1200;
          const sy = ((i * 97 + f * (2 + (i % 3))) % 1200) - 60;
          return <circle key={i} cx={sx + Math.sin(f / 20 + i) * 20} cy={sy} r={6 + (i % 3) * 3} fill="#fff" opacity={0.85} />;
        })}
      <rect x={-170} y={200} width={340} height={640} rx={44} fill="#212529" stroke={INK} strokeWidth={8} />
      <rect x={-145} y={250} width={290} height={540} rx={20} fill={recover ? "#ffe8a3" : "#caf0f8"} />
      <rect x={-80} y={420} width={160} height={260} rx={16} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={-30} y={400} width={60} height={24} rx={6} fill={INK} />
      <rect x={-66} y={434 + 232 * (1 - lvl)} width={132} height={232 * lvl} rx={10} fill={col} />
      <text {...T(64, INK)} y={760}>{Math.round(lvl * 100)}%</text>
      <text {...T(70, recover ? "#e76f51" : "#219ebc")} x={0} y={150} stroke="#fff" strokeWidth={8} paintOrder="stroke">{recover ? "WARM" : "-10°C"}</text>
    </g>
  );
};
