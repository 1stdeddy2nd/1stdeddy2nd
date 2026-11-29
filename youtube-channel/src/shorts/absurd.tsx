/**
 * Absurd matchup Shorts ("who would win?") built on real numbers.
 *
 * g1-strength: Ant vs Elephant vs Gym Bro, strongest for its size.
 * Fact notes:
 *  - Elephant trunk can lift roughly 300-350 kg; an adult African elephant weighs around 6,000 kg -> ~5%.
 *  - Strong lifters deadlift ~2x body weight; the deadlift world record (505 kg) is ~2.5x the lifter's weight.
 *  - Ants are commonly reported to lift 10-50x their body weight ("up to fifty").
 *  - Dung beetle Onthophagus taurus pulled 1,141x its body weight (Knell & Allen, Proc. R. Soc. B, 2004).
 *  - 80 kg person x 50 = 4,000 kg, more than two ~1,500 kg cars.
 *  - Square-cube law: strength scales with muscle cross-section (size^2), weight with volume (size^3).
 */
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Actor, Sweat } from "./kit";
import { ShortVideo, type Line, type ShortDef, type VoiceData } from "./engine";
import { DataBg } from "./worlds";
import { INK } from "../components/Person";
import strengthVoice from "../../public/audio/g1-strength/voice.json";
import { STRENGTH_FLAT } from "./strength2";

const DARK = "#0d1124";
const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Arena: dark backdrop, stage floor and two spotlights. */
export const Arena: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <DataBg />
      <rect x={-2000} y={1000} width={6000} height={1200} fill="#2b2d42" />
      <rect x={-2000} y={990} width={6000} height={20} fill="#8d99ae" />
      {[800, 1600].map((x, i) => (
        <path key={i} d={`M ${x} -200 L ${x - 300 + Math.sin(f / 40 + i) * 40} 1000 L ${x + 300 + Math.sin(f / 40 + i) * 40} 1000 Z`} fill="#fff3b0" opacity={0.08} />
      ))}
    </>
  );
};

/** Big score tag. */
const Score: React.FC<{ x: number; y: number; text: string; color?: string; at?: number; s?: number }> = ({ x, y, text, color = "#ffcf5a", at = 0, s = 1 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 11 } });
  if (f < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p * s}) rotate(-5)`}>
      <rect x={-(text.length * 34 + 40)} y={-80} width={text.length * 68 + 80} height={160} rx={26} fill={color} stroke={INK} strokeWidth={9} />
      <text x={0} y={42} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill={INK}>{text}</text>
    </g>
  );
};

/** Cartoon elephant, side view, facing right; trunk can curl up holding a log. */
export const Elephant: React.FC<{ x: number; y?: number; s?: number; lift?: number }> = ({ x, y = 1000, s = 1, lift = 0 }) => {
  const f = useCurrentFrame();
  const t = lift;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-230, -110, 120, 230].map((lx, i) => <rect key={i} x={lx - 45} y={-260} width={90} height={260} rx={30} fill="#9aa5b1" stroke={INK} strokeWidth={8} />)}
      <ellipse cx={0} cy={-420} rx={330} ry={230} fill="#adb5bd" stroke={INK} strokeWidth={9} />
      <path d="M -320 -440 q -60 40 -40 110" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <circle cx={330} cy={-520} r={150} fill="#adb5bd" stroke={INK} strokeWidth={9} />
      <path d="M 250 -600 Q 150 -640 150 -480 Q 160 -380 260 -420 Z" fill="#9aa5b1" stroke={INK} strokeWidth={8} />
      <circle cx={380} cy={-560} r={12} fill={INK} />
      <path d={`M 450 -480 Q ${560 - t * 40} ${-380 - t * 120} ${520 - t * 10} ${-260 - t * 260}`} fill="none" stroke={INK} strokeWidth={60} strokeLinecap="round" />
      <path d={`M 450 -480 Q ${560 - t * 40} ${-380 - t * 120} ${520 - t * 10} ${-260 - t * 260}`} fill="none" stroke="#adb5bd" strokeWidth={44} strokeLinecap="round" />
      <path d="M 420 -430 q 50 30 20 70" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" />
      {/* the log, held in the curled trunk */}
      <g transform={`translate(${520 - t * 10} ${-230 - t * 260 + Math.sin(f / 6) * 3 * t}) rotate(-8)`}>
        <rect x={-170} y={-40} width={340} height={80} rx={36} fill="#8d6e63" stroke={INK} strokeWidth={7} />
        <ellipse cx={170} cy={0} rx={26} ry={38} fill="#d4a373" stroke={INK} strokeWidth={6} />
      </g>
    </g>
  );
};

/** Cartoon ant, side view, holding a load above its head. */
export const Ant: React.FC<{ x: number; y?: number; s?: number; load?: React.ReactNode }> = ({ x, y = 1000, s = 1, load }) => {
  const f = useCurrentFrame();
  const step = Math.sin(f / 4) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-90, 0, 90].map((lx, i) => (
        <g key={i}>
          <path d={`M ${lx} -150 L ${lx - 50 + (i % 2 ? step : -step)} -70 L ${lx - 30} 0`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${lx} -150 L ${lx + 50 - (i % 2 ? step : -step)} -70 L ${lx + 30} 0`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <ellipse cx={-190} cy={-170} rx={120} ry={90} fill="#7f2a1d" stroke={INK} strokeWidth={8} />
      <ellipse cx={-20} cy={-175} rx={70} ry={55} fill="#9b3424" stroke={INK} strokeWidth={8} />
      <circle cx={110} cy={-200} r={75} fill="#9b3424" stroke={INK} strokeWidth={8} />
      <circle cx={140} cy={-220} r={16} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={146} cy={-218} r={7} fill={INK} />
      <path d="M 120 -265 q 20 -80 80 -110 M 90 -265 q -10 -80 40 -130" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M 150 -170 q 30 10 40 -10" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {load && <g transform="translate(110 -300)">{load}</g>}
    </g>
  );
};

/** Dung beetle pushing a dung ball much bigger than itself. */
const DungBeetle: React.FC<{ x: number; y?: number; s?: number; roll?: number }> = ({ x, y = 1000, s = 1, roll = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(-260 -190) rotate(${roll * 200})`}>
      <circle r={190} fill="#7f5539" stroke={INK} strokeWidth={9} />
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.3) * 110} cy={Math.sin(k * 1.3) * 110} r={18} fill="#5c4033" />)}
    </g>
    {[-40, 30, 100].map((lx, i) => <path key={i} d={`M ${lx} -110 L ${lx - 40} -40 L ${lx - 70} 0`} fill="none" stroke="#e9ecef" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />)}
    <ellipse cx={40} cy={-140} rx={130} ry={85} fill="#2a9d8f" stroke="#fff" strokeWidth={8} />
    <ellipse cx={10} cy={-175} rx={50} ry={20} fill="#ffffff55" />
    <path d="M 40 -225 L 40 -55" stroke="#4f5d75" strokeWidth={6} />
    <path d="M -50 -150 q -40 -60 -60 -60" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
    <circle cx={-80} cy={-120} r={45} fill="#21867a" stroke="#fff" strokeWidth={7} />
    <circle cx={-95} cy={-130} r={10} fill="#fff" />
  </g>
);

/** A barbell held at the hips (actor-relative, actor pose "slump", default scale). */
const Barbell: React.FC<{ bend?: number }> = ({ bend = 0 }) => (
  <g transform={`translate(0 -150)`}>
    <path d={`M -300 0 Q 0 ${bend} 300 0`} fill="none" stroke="#adb5bd" strokeWidth={14} strokeLinecap="round" />
    {[-1, 1].map((side) => (
      <g key={side}>
        <rect x={side * 250 - 22} y={-90} width={44} height={180} rx={10} fill="#1b1b1b" stroke={INK} strokeWidth={6} />
        <rect x={side * 205 - 18} y={-70} width={36} height={140} rx={8} fill="#e63946" stroke={INK} strokeWidth={6} />
      </g>
    ))}
    <circle cx={-76} cy={0} r={14} fill="#ffd9b8" stroke={INK} strokeWidth={5} />
    <circle cx={76} cy={0} r={14} fill="#ffd9b8" stroke={INK} strokeWidth={5} />
  </g>
);

/** Simple side-view car. */
const Car: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <path d="M -200 0 L -200 -60 L -120 -60 L -70 -120 L 90 -120 L 140 -60 L 200 -60 L 200 0 Z" fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -55 -105 L 75 -105 L 110 -65 L -95 -65 Z" fill="#caf0f8" stroke={INK} strokeWidth={5} />
    <circle cx={-110} cy={0} r={38} fill={INK} stroke="#6c757d" strokeWidth={8} />
    <circle cx={110} cy={0} r={38} fill={INK} stroke="#6c757d" strokeWidth={8} />
  </g>
);

/** Strength-for-size bars: times own body weight. */
const Bars: React.FC<{ d: number; show: number }> = ({ d, show }) => {
  const f = useCurrentFrame();
  const rows: [string, number, string][] = [
    ["ELEPHANT", 0.05, "#adb5bd"],
    ["GYM BRO", 2.5, "#2a9d8f"],
    ["ANT", 50, "#9b3424"],
    ["DUNG BEETLE", 1141, "#ffcf5a"],
  ];
  return (
    <g transform="translate(740 60)">
      {rows.slice(0, show).map(([name, v, c], i) => {
        const p = interpolate(f, [i * 8, i * 8 + d * 0.3], [0, 1], ease);
        const w = Math.max(14, (Math.log10(v * 20 + 1) / Math.log10(1141 * 20 + 1)) * 560) * p;
        return (
          <g key={name} transform={`translate(0 ${i * 170})`}>
            <text x={0} y={0} fontFamily="Inter" fontWeight={900} fontSize={46} fill="#fff">{name}</text>
            <rect x={0} y={20} width={w} height={70} rx={14} fill={c} stroke={INK} strokeWidth={5} />
            <text x={w + 20} y={74} fontFamily="Inter" fontWeight={900} fontSize={50} fill="#fff">{v < 1 ? "0.05x" : `${v.toLocaleString("en-US")}x`}</text>
          </g>
        );
      })}
    </g>
  );
};

const CAM = { x: 1200, y: 840, z: 0.7 };
const strengthLines: Line[] = [
  {
    text: "Ant versus elephant versus gym bro. Who's the strongest for its size?",
    shots: [
      {
        cam: { x: 1200, y: 840, z: 0.6 },
        label: "WHO'S STRONGEST?",
        draw: () => (
          <>
            <Arena />
            <Elephant x={810} s={0.45} />
            <Actor who="coworker" x={1230} scale={1.1} expr="determined" pose="cheer" />
            <Ant x={1580} s={0.6} />
            <text x={1040} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill="#ffcf5a" stroke={INK} strokeWidth={8} paintOrder="stroke">VS</text>
            <text x={1410} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill="#ffcf5a" stroke={INK} strokeWidth={8} paintOrder="stroke">VS</text>
          </>
        ),
      },
    ],
  },
  {
    text: "An elephant's trunk can lift about three hundred kilograms. Huge. But the elephant weighs around six thousand.",
    shots: [
      { cam: { x: 1250, y: 820, z: 0.55 }, draw: ({ d }) => { const f = useCurrentFrame(); return (<><Arena /><Elephant x={1130} s={0.8} lift={interpolate(f, [10, d * 0.5], [0, 1], ease)} /><Score x={1250} y={260} text="300 KG" at={20} s={0.8} /></>); } },
    ],
  },
  {
    text: "So it lifts only five percent of its own weight.",
    shots: [{ cam: { x: 1250, y: 820, z: 0.55 }, draw: () => (<><Arena /><Elephant x={1130} s={0.8} lift={1} /><Score x={1250} y={260} text="0.05x" color="#adb5bd" at={6} s={0.8} /></>) }],
  },
  {
    text: "The gym bro deadlifts twice his body weight. Even the world record is only about two and a half times.",
    shots: [
      {
        cam: { x: 1200, y: 860, z: 0.8 },
        draw: ({ d }) => { const f = useCurrentFrame(); const up = interpolate(f, [10, d * 0.4], [60, 0], ease); return (<><Arena /><g transform={`translate(0 ${up})`}><Actor who="coworker" x={1200} expr="determined" pose="slump"><Barbell bend={18} /></Actor></g><Sweat x={1270} y={430} /><Score x={1200} y={340} text="2.5x" color="#2a9d8f" at={Math.round(d * 0.5)} s={0.8} /></>); },
      },
    ],
  },
  {
    text: "Now the ant. It can lift up to fifty times its own weight.",
    shots: [
      {
        cam: CAM,
        draw: () => (<><Arena /><Ant x={1150} s={1.2} load={<g><rect x={-90} y={-160} width={180} height={160} rx={10} fill="#fff" stroke={INK} strokeWidth={7} /><text x={0} y={-60} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={44} fill={INK}>SUGAR</text></g>} /><Score x={1200} y={300} text="50x" color="#ff6b6b" at={10} s={0.8} /></>),
      },
    ],
  },
  {
    text: "If you had ant strength, you could lift two cars over your head.",
    shots: [
      {
        cam: { x: 1200, y: 720, z: 0.62 },
        shake: 6,
        draw: () => (
          <>
            <Arena />
            <g transform="translate(1200 505) scale(0.9)"><Car color="#e63946" /></g>
            <g transform="translate(1200 395) scale(0.9)"><Car color="#3a86ff" /></g>
            <Actor who="leo" x={1200} expr="shocked" pose="cheer" />
            <Sweat x={1280} y={440} />
            <Score x={1200} y={160} text="4,000 KG" at={8} s={0.7} />
          </>
        ),
      },
    ],
  },
  {
    text: "Why? Small bodies have more muscle strength compared to their weight. Make an ant your size, and that advantage disappears.",
    shots: [
      {
        cam: CAM,
        label: "SIZE MATTERS",
        draw: ({ d }) => { const f = useCurrentFrame(); const g = interpolate(f, [10, d * 0.7], [0.5, 1.5], ease); return (<><Arena /><Ant x={1200} s={g} /><Sweat x={1200 + 160 * g} y={1000 - 300 * g} /><text x={1200} y={540} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={52} fill="#fff">STRENGTH x{(g * g / 0.25).toFixed(0)}  WEIGHT x{(g * g * g / 0.125).toFixed(0)}</text></>); },
      },
    ],
  },
  {
    text: "But the real winner isn't any of them. A dung beetle can pull over a thousand times its own weight.",
    shots: [
      { cam: { x: 1230, y: 840, z: 0.6 }, draw: ({ d }) => { const f = useCurrentFrame(); return (<><Arena /><DungBeetle x={1400} s={1.1} roll={interpolate(f, [0, d], [0, 1])} /><Score x={1230} y={280} text="1,141x" at={Math.round(d * 0.35)} s={0.8} /></>); } },
    ],
  },
  { text: "Which one surprised you? Tell me in the comments.", shots: [{ cam: { x: 1200, y: 560, z: 0.6 }, bg: DARK, draw: ({ d }) => (<><DataBg /><Bars d={d} show={4} /></>) }] },
];

export const ABSURD: ShortDef[] = [{ id: "g1-strength", lines: STRENGTH_FLAT, voice: strengthVoice as VoiceData, bg: "#3d2c5c" }];
void strengthLines;

export const AbsurdShort: React.FC<{ id: string }> = ({ id }) => {
  const def = ABSURD.find((d) => d.id === id)!;
  return (
    <AbsoluteFill>
      <ShortVideo def={def} />
    </AbsoluteFill>
  );
};
