/**
 * Absurd Shorts pack 2 (vertical 1080x1920). Each one spins off a round of the Animal Olympics
 * and links to it. Facts and sources: upload/absurd-pack-2.txt
 */
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ShortVideo, type Line, type Shot, type ShortDef, type VoiceData } from "../engine";
import { FlatBro, FlatDefs, FlatElephant, FlatSavanna, GROUND, SCALE } from "../flatstyle";
import { Barbell, FlatCar, Over, Pill } from "../strength2";
import { ABSURD2_TEXT } from "./scripts";
import { Balance, BatCrawl, BlueWhaleTrue, BroEyes, ChiFront, CowTrue, CrocHeadBig, ChiPile, GoldfishBowl, KangarooRat, LionSil, Meerkat, MiniChi, Mosquito, SnakeFace, VampireBat, WolfSil } from "./chars";
import { BiteLab, Bucket, Camel, Desert, Flea, GY, HighJumpBar, OnGround, Road, Stadium, Vending } from "../../long/olympics-world";
import { Canoe2, Cheetah2, Croc2, Hippo2, Horse, Ripples, River2, Runner } from "../../long/olympics-chars";
import { Bro, Race, Rice, RiceTable, Sensor, ShadeTree, Steak, TowerJump } from "../../long/olympics-scenes";
import v1 from "../../../public/audio/h1-race/voice.json";
import v2 from "../../../public/audio/h2-water/voice.json";
import v3 from "../../../public/audio/h3-stare/voice.json";
import v4 from "../../../public/audio/h4-bite/voice.json";
import v5 from "../../../public/audio/h5-chihuahua/voice.json";
import v6 from "../../../public/audio/h6-blood/voice.json";
import v7 from "../../../public/audio/h7-flea/voice.json";
import v8 from "../../../public/audio/h8-meerkat/voice.json";

const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const M = SCALE;
const Z = 1080 / 1920;
/** Camera on world point (x, y) at zoom k (k = 1: one world px = one screen px). */
const vc = (x: number, y: number, k = 1) => ({ x, y, z: Z * k });
/** Camera that puts world ground `gy` at screen y 1150 (just above the captions). */
const og = (x: number, k = 1, gy = GY, screen = 1150) => ({ x, y: gy - (screen - 960) / k, z: Z * k });
const SCREEN = vc(540, 960, 1);
const RED = "#e63946";
const TEAL = "#4fb3a3";
const DUSK = "#3d2c5c";

const SC: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <FlatDefs />
    <defs>
      <filter id="fsSilAll" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.03  0 0 0 0 0.02  0 0 0 0 0.03  0 0 0 1 0" /></filter>
      <filter id="olySil" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.07  0 0 0 0 0.1  0 0 0 1 0" /></filter>
      <clipPath id="fsBallShade"><rect x={-200} y={0} width={400} height={200} /></clipPath>
    </defs>
    {children}
  </>
);

const at = (d: number, t: number) => Math.round(d * t);

/** Sky and ground far beyond a landscape backdrop, so tall vertical frames never show gaps. */
const Sky: React.FC<{ sunset?: boolean; color?: string; ground?: string }> = ({ sunset, color, ground }) => (
  <g>
    <rect x={-3000} y={-4000} width={8000} height={4700} fill={color ?? (sunset ? "#f4a261" : "#ffe08a")} />
    <rect x={-3000} y={1250} width={8000} height={3000} fill={ground ?? (sunset ? "#c98a52" : "#d9a35f")} />
  </g>
);
/** Green Welsh hills with dry-stone walls and a dirt trail (ground at GY). */
const Hills: React.FC<{ scroll?: number }> = ({ scroll = 0 }) => {
  const wrap = (x: number, span: number) => ((x % span) + span) % span - 400;
  return (
    <g>
      <rect x={-3000} y={-4000} width={8000} height={5000} fill="#bfdcea" />
      {[[300, 160, 90], [1300, 260, 70], [2000, 120, 80]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${wrap(x - scroll * 0.1, 2800)} ${y})`} fill="#fff" opacity={0.9}>
          <ellipse cx={0} cy={0} rx={r * 1.6} ry={r * 0.6} /><ellipse cx={-r * 0.6} cy={-r * 0.3} rx={r * 0.7} ry={r * 0.55} /><ellipse cx={r * 0.5} cy={-r * 0.4} rx={r * 0.8} ry={r * 0.6} />
        </g>
      ))}
      <path d={`M -3000 560 Q ${-200 - scroll * 0.2} 380 ${800 - scroll * 0.2} 520 Q ${1600 - scroll * 0.2} 620 ${2600 - scroll * 0.2} 430 L 5000 470 L 5000 1300 L -3000 1300 Z`} fill="#6fae5a" />
      <path d={`M -3000 720 Q ${400 - scroll * 0.4} 600 ${1300 - scroll * 0.4} 700 Q ${2100 - scroll * 0.4} 780 5000 650 L 5000 1300 L -3000 1300 Z`} fill="#5c9a48" />
      {/* dry-stone walls across the fields */}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${wrap(i * 900 - scroll * 0.4, 2700)} ${700 + i * 20} l 600 ${-30 + i * 15}`} stroke="#9a948a" strokeWidth={10} strokeDasharray="22 6" />)}
      {/* sheep grazing far away */}
      {[[400, 690], [1250, 660], [1950, 700]].map(([x, y], i) => (
        <g key={i} transform={`translate(${wrap(x - scroll * 0.4, 2700)} ${y})`}>
          <rect x={-18} y={0} width={6} height={20} fill="#3a3a3a" /><rect x={10} y={0} width={6} height={20} fill="#3a3a3a" />
          <ellipse cx={0} cy={-4} rx={34} ry={20} fill="#f4f1ea" /><ellipse cx={34} cy={-12} rx={11} ry={9} fill="#3a3a3a" />
        </g>
      ))}
      <rect x={-3000} y={760} width={8000} height={3500} fill="#4f8a3d" />
      <rect x={-3000} y={840} width={8000} height={110} fill="#a07a52" />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={wrap(i * 230 - scroll, 3200)} cy={890 + (i % 3) * 18} rx={18} ry={6} fill="#7d5c3c" opacity={0.6} />)}
    </g>
  );
};
/** Inflatable-style finish arch over the trail. */
const FinishArch: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 330} y={GY - 640} width={40} height={650} rx={14} fill="#e63946" />
    <rect x={x + 290} y={GY - 640} width={40} height={650} rx={14} fill="#e63946" />
    <rect x={x - 340} y={GY - 700} width={680} height={110} rx={30} fill="#e63946" />
    <text x={x} y={GY - 622} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={70} fill="#fff">FINISH</text>
  </g>
);

/* =========================== 1. RACE =========================== */
type Xs = Parameters<typeof Race>[0]["xs"];
/** One racer alone on the track, camera punching in, with its name card. */
const intro = (w: number, cam: ReturnType<typeof og>, to: ReturnType<typeof og>, xs: Xs, name: string, lane: string, color: string): Shot => ({
  w,
  cam,
  to,
  shake: 4,
  draw: () => (<SC><Race scroll={2} xs={xs} /></SC>),
  overlay: () => (
    <Over>
      <Pill x={540} y={1530} text={name} at={0} size={96} color={color} ink="#fff" />
      <Pill x={540} y={1680} text={lane} at={3} size={50} color="#fff" />
    </Over>
  ),
});
const H1: Shot[][] = [
  [
    // roll call: punch in on each racer as it is named, then the whole line-up
    intro(0.87, og(1180, 1.7, 887), og(1180, 1.9, 887), { bro: () => 1180 }, "GYM BRO", "LANE 1", TEAL),
    intro(0.85, og(1000, 5.0, 832), og(1000, 5.6, 832), { dog: () => 1000 }, "CHIHUAHUA", "LANE 2", "#e0a96d"),
    intro(0.83, og(1150, 0.6, 777), og(1180, 0.66, 777), { rex: () => 640 }, "T-REX", "LANE 3", "#5e8c61"),
    intro(0.6, og(1130, 2.3, 722), og(1130, 2.55, 722), { gran: () => 1120 }, "GRANDMA", "LANE 4", "#f28482"),
    intro(0.75, og(1250, 3.0, 667), og(1250, 3.4, 667), { cat: () => 1250 }, "CHEETAH", "LANE 5", "#e9b44c"),
    { w: 1.5, cam: og(960, 0.62, 887), to: og(980, 0.66, 887), draw: () => (<SC><Race scroll={4} xs={{ cat: () => 1250, gran: () => 1120, rex: () => 640, dog: () => 1000, bro: () => 1180 }} /></SC>), overlay: () => (<Over><Pill x={540} y={330} text="100 M RACE" at={2} size={84} /></Over>) },
  ],
  // the gym bro (front lane) overtakes the chihuahua; whole body in frame
  [{ cam: og(950, 1.4, 887, 1140), to: og(1150, 1.4, 887, 1140), draw: () => (<SC><Race xs={{ dog: (f) => 960 + f * 0.9, bro: (f) => 650 + f * 4 }} /></SC>), overlay: () => (<Over><Pill x={540} y={330} text="CHIHUAHUA" at={2} size={72} /><Pill x={540} y={470} text="24 KM/H" at={10} size={84} color="#fff" /></Over>) }],
  [{ cam: og(1000, 0.62, 887, 1140), to: og(1100, 0.68, 887, 1140), shake: 6, draw: () => (<SC><Race xs={{ rex: (f) => 700 - f * 0.3, bro: (f) => 1500 + f * 0.5 }} /></SC>), overlay: ({ d }) => (<Over><Pill x={540} y={300} text="T-REX" at={2} size={80} color="#5e8c61" ink="#fff" /><Pill x={300} y={440} text="8 TONNES" at={at(d, 0.3)} size={56} color={RED} ink="#fff" /><Pill x={760} y={440} text="20-30 KM/H" at={at(d, 0.6)} size={56} color="#fff" /></Over>) }],
  [{ cam: og(880, 1.6, 722, 1100), to: og(860, 1.7, 722, 1100), draw: () => (<SC><Race xs={{ gran: (f) => 900 - f * 0.4 }} /></SC>), overlay: () => (<Over><Pill x={540} y={330} text="GRANDMA" at={2} size={72} color="#f28482" ink="#fff" /><Pill x={540} y={470} text="13 KM/H" at={10} size={84} color="#fff" /></Over>) }],
  [{ cam: og(1060, 1.25, 887), to: og(1080, 1.3, 887), draw: () => (<SC><Race xs={{ bro: () => 1060, gran: (f) => 520 - f * 1.2 }} /></SC>), overlay: ({ d }) => (<Over><Pill x={540} y={330} text="44 KM/H" at={4} size={84} color={TEAL} ink="#fff" /><Pill x={540} y={480} text="WINNING!" at={at(d, 0.5)} size={64} /></Over>) }],
  [{ cam: og(1000, 0.95, 760), shake: 10, draw: () => (<SC><Race scroll={30} catBlur xs={{ cat: (f) => -500 + f * 20, bro: () => 1200 }} /></SC>), overlay: ({ d }) => (<Over><Pill x={540} y={330} text="CHEETAH" at={4} size={80} color="#e9b44c" /><Pill x={540} y={480} text="90+ KM/H" at={at(d, 0.3)} size={84} color={RED} ink="#fff" /></Over>) }],
  // cheetah already resting past the line; the gym bro is still on his way
  [{ cam: og(1000, 1.15, 887, 1140), to: og(1060, 1.2, 887, 1140), draw: () => (<SC><Race scroll={0} finish={1000} catRest xs={{ cat: () => 1450, bro: (f) => 250 + f * 3.2 }} /></SC>), overlay: ({ d }) => (<Over><Pill x={540} y={330} text="WINNER: CHEETAH" at={4} size={68} color="#e9b44c" /><Pill x={540} y={470} text="GYM BRO: STILL RUNNING" at={at(d, 0.5)} size={46} color="#fff" /></Over>) }],
  // 7 But that's a sprint. A cheetah can only keep that speed for a few hundred meters.
  [
    { w: 0.4, cam: og(1000, 1.6, 667, 1100), to: og(1000, 1.7, 667, 1100), shake: 6, draw: () => (<SC><Race scroll={30} catBlur xs={{ cat: () => 1000 }} /></SC>), overlay: () => (<Over><Pill x={540} y={330} text="THAT'S A SPRINT" at={2} size={72} color="#fff" /></Over>) },
    { w: 0.6, cam: og(1180, 2.3, 667, 1100), to: og(1180, 2.6, 667, 1100), draw: () => (<SC><Race scroll={0} catRest xs={{ cat: () => 1180 }} /></SC>), overlay: ({ d }) => (<Over><Pill x={540} y={330} text="TOP SPEED: A FEW 100 M" at={2} size={60} color="#e9b44c" /><Pill x={540} y={470} text="THEN IT HAS TO REST" at={at(d, 0.5)} size={54} color={RED} ink="#fff" /></Over>) },
  ],
  // 8 Make it a marathon, and humans win. We sweat to cool down, so we can run for hours.
  [
    {
      w: 0.45,
      cam: og(900, 1.35),
      to: og(900, 1.42),
      draw: () => { const f = useCurrentFrame(); return (<SC><Sky /><Road scroll={f * 7} /><Runner x={900} y={GY} jog rate={1.5} stage={1} /></SC>); },
      overlay: () => (<Over><Pill x={540} y={330} text="MARATHON" at={2} size={84} color={TEAL} ink="#fff" /><Pill x={540} y={470} text="42 KM" at={10} size={84} color="#fff" /></Over>),
    },
    {
      w: 0.55,
      cam: og(820, 1.15),
      to: og(900, 1.2),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        return (
          <SC>
            <Sky />
            <Road />
            <ShadeTree x={560} />
            <Cheetah2 x={560} y={GY} rest />
            <Runner x={interpolate(f, [0, d], [380, 1180])} y={GY} jog rate={1.5} stage={1} sweat />
            {[0, 1, 2].map((k) => { const p = ((f + k * 25) % 75) / 75; const bx = interpolate(f, [0, d], [380, 1180]); return <path key={k} d={`M ${bx - 30 + k * 30} ${GY - 480 - p * 120} q 14 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6 * (1 - p)} />; })}
          </SC>
        );
      },
      overlay: ({ d }) => (<Over><Pill x={540} y={330} text="SWEAT = COOLING" at={2} size={70} color={TEAL} ink="#fff" /><Pill x={540} y={470} text="KEEPS GOING FOR HOURS" at={at(d, 0.45)} size={54} color="#fff" /></Over>),
    },
  ],
  // 9 In a thirty-five kilometer race in Wales, human runners have even beaten horses.
  [
    {
      w: 0.5,
      cam: og(1080, 0.95),
      to: og(1100, 1.0),
      draw: () => { const f = useCurrentFrame(); return (<SC><Hills scroll={f * 6} /><Horse x={860} y={GY} num="7" /><Runner x={1300} y={GY} jog rate={1.6} stage={1} /></SC>); },
      overlay: () => (<Over><Pill x={540} y={330} text="MAN v HORSE, WALES" at={2} size={64} color="#2a9d8f" ink="#fff" /><Pill x={540} y={470} text="35 KM" at={10} size={84} color="#fff" /></Over>),
    },
    {
      w: 0.5,
      cam: og(1100, 1.0),
      to: og(1120, 1.06),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const bx = interpolate(f, [0, d * 0.7], [900, 1400], ease);
        return (
          <SC>
            <Hills />
            <FinishArch x={1250} />
            <Horse x={interpolate(f, [0, d], [640, 860])} y={GY} num="7" />
            <Runner x={bx} y={GY} jog rate={1.6} stage={1} />
          </SC>
        );
      },
      overlay: ({ d }) => (<Over><Pill x={540} y={330} text="RUNNERS BEAT THE HORSES" at={2} size={54} color="#fff" /><Pill x={540} y={470} text="2004 · 2007 · 2022" at={at(d, 0.45)} size={60} color={TEAL} ink="#fff" /></Over>),
    },
  ],
  // 10 Short race? Cheetah. Long race? Gym bro.
  [
    { w: 0.45, cam: og(1000, 1.6, 667, 1100), shake: 6, draw: () => (<SC><Race scroll={30} catBlur xs={{ cat: () => 1000 }} /></SC>), overlay: ({ d }) => (<Over><Pill x={540} y={330} text="SHORT RACE?" at={2} size={72} color="#fff" /><Pill x={540} y={470} text="CHEETAH" at={at(d, 0.45)} size={90} color="#e9b44c" /></Over>) },
    {
      w: 0.55,
      cam: og(960, 1.12),
      to: og(960, 1.18),
      draw: () => (<SC><Sky sunset /><Road sunset /><Bro x={960} medal /></SC>),
      overlay: ({ d }) => (<Over><Pill x={540} y={330} text="LONG RACE?" at={2} size={72} color="#fff" /><Pill x={540} y={470} text="GYM BRO" at={at(d, 0.4)} size={96} color={TEAL} ink="#fff" /></Over>),
    },
  ],
];

/* =========================== 2. WATER =========================== */
const Burrow: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <ellipse cx={x} cy={GY + 4} rx={150} ry={34} fill="#c9853e" />
    <ellipse cx={x} cy={GY + 8} rx={70} ry={20} fill="#3a2414" />
  </g>
);
const Seeds: React.FC<{ x: number; n?: number }> = ({ x, n = 14 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={x + ((i * 37) % 120) - 60} cy={GY - 6 - ((i * 13) % 20)} rx={9} ry={6} fill={i % 2 ? "#c99a5b" : "#e0b77a"} transform={`rotate(${i * 40} ${x + ((i * 37) % 120) - 60} ${GY - 6 - ((i * 13) % 20)})`} />)}</g>
);
const H2: Shot[][] = [
  [{ cam: og(1060, 0.72), to: og(1060, 0.76), draw: () => (<SC><Desert /><Runner x={620} y={GY} pose="bent" sweat /><Camel x={1060} /><Burrow x={1560} /><text x={1560} y={GY - 120} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={140} fill="#fff" stroke="#14101f" strokeWidth={10} paintOrder="stroke">?</text></SC>), overlay: () => (<Over><Pill x={540} y={300} text="NO WATER" at={4} size={84} color="#90e0ef" /><Pill x={540} y={440} text="WHO LASTS LONGEST?" at={14} size={54} color="#fff" /></Over>) }],
  [{ cam: og(880, 1.35), to: og(880, 1.45), draw: () => (<SC><Desert /><Vending x={1150} /><Runner x={760} y={GY} pose="bent" sweat /></SC>), overlay: ({ d }) => (<Over><Pill x={540} y={330} text="HUMAN: ~3 DAYS" at={at(d, 0.35)} size={72} color={TEAL} ink="#fff" /></Over>) }],
  [{
    cam: og(1150, 1.05),
    to: og(1150, 1.12),
    draw: () => {
      const f = useCurrentFrame();
      const mouthX = 900 + 1.95 * M;
      const mouthY = GY - 0.56 * M;
      return (<SC><Desert /><Camel x={900} drink={1} /><Bucket x={mouthX + 10} level={0.8} /><path d={`M ${mouthX} ${mouthY} L ${mouthX + 14} ${GY - 80}`} stroke="#ff6b6b" strokeWidth={10} strokeLinecap="round" /><path d={`M ${mouthX} ${mouthY} L ${mouthX + 14} ${GY - 80}`} stroke="#fff" strokeWidth={10} strokeDasharray="12 12" strokeDashoffset={-f * 2} strokeLinecap="round" opacity={0.7} /></SC>);
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="CAMEL: ~2 WEEKS" at={4} size={68} color="#d4a373" ink="#fff" /><Pill x={540} y={440} text="100 L IN 10 MIN" at={at(d, 0.5)} size={60} color="#90e0ef" /></Over>),
  }],
  [{
    cam: og(960, 1.3, GY, 1060),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const rise = interpolate(f, [d * 0.15, d * 0.55], [140, 0], { ...ease, easing: Easing.out(Easing.back(1.6)) });
      return (
        <SC>
          <Desert />
          <Burrow x={900} />
          <defs><clipPath id="burrowClip"><rect x={-2000} y={-3000} width={6000} height={3000 + GY + 8} /></clipPath></defs>
          <g clipPath="url(#burrowClip)"><KangarooRat x={900} y={GY + rise} s={1.6} /></g>
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={330} text="KANGAROO RAT" at={at(d, 0.5)} size={76} color="#d8a46a" ink="#fff" /></Over>),
  }],
  [{
    cam: og(960, 1.1, GY, 1060),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const hop = (f % 36) / 36;
      const x = interpolate(f, [0, d], [600, 1300]);
      return (<SC><Desert /><KangarooRat x={x} y={GY} s={1.6} air={hop} /></SC>);
    },
    overlay: () => (<Over><Pill x={540} y={330} text="NEVER DRINKS" at={6} size={84} color={RED} ink="#fff" /></Over>),
  }],
  [{
    cam: og(960, 1.6, GY, 1060),
    draw: () => {
      const f = useCurrentFrame();
      return (
        <SC>
          <Desert />
          <Seeds x={1060} />
          <KangarooRat x={930} y={GY} s={1.6} chew />
          {[0, 1, 2].map((k) => { const q = ((f + k * 18) % 54) / 54; return <path key={k} d={`M ${1040 + k * 26} ${GY - 40 - q * 120} q -10 18 0 26 q 10 -8 0 -26 Z`} fill="#48cae4" opacity={1 - q} />; })}
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="WATER FROM SEEDS" at={4} size={66} color="#90e0ef" /><Pill x={540} y={440} text="SUPER KIDNEYS" at={at(d, 0.55)} size={58} color="#fff" /></Over>),
  }],
  [{
    cam: SCREEN,
    draw: () => {
      const f = useCurrentFrame();
      const { fps } = useVideoConfig();
      const rows: [string, string, string][] = [["GYM BRO", "3 DAYS", TEAL], ["CAMEL", "2 WEEKS", "#d4a373"], ["KANGAROO RAT", "NEVER", RED]];
      return (
        <SC>
          <rect x={0} y={0} width={1080} height={1920} fill="#f4b860" />
          {rows.map(([who, t, c], i) => {
            const p = spring({ frame: f - i * 12, fps, config: { damping: 12 } });
            return (
              <g key={who} transform={`translate(540 ${360 + i * 210}) scale(${p})`}>
                <rect x={-440} y={-80} width={880} height={160} rx={30} fill="#14101f" opacity={0.85} />
                <text x={-400} y={20} fontFamily="Inter" fontWeight={900} fontSize={54} fill="#fff">{who}</text>
                <text x={400} y={22} textAnchor="end" fontFamily="Inter" fontWeight={900} fontSize={70} fill={c}>{t}</text>
              </g>
            );
          })}
          <g transform={`translate(612 1600) rotate(-14) scale(${spring({ frame: f - 40, fps, config: { damping: 10 } })})`}>
            <path d="M -60 30 L -72 -30 L -30 0 L 0 -46 L 30 0 L 72 -30 L 60 30 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={6} strokeLinejoin="round" />
          </g>
          <KangarooRat x={540} y={1760} s={1.6} />
        </SC>
      );
    },
  }],
];

/* =========================== 3. STARING CONTEST =========================== */
const StarePanels: React.FC<{ top: React.ReactNode; bottom: React.ReactNode; timer?: string }> = ({ top, bottom, timer }) => (
  <g>
    <defs>
      <clipPath id="stTop"><rect x={0} y={0} width={1080} height={950} /></clipPath>
      <clipPath id="stBot"><rect x={0} y={970} width={1080} height={950} /></clipPath>
    </defs>
    <g clipPath="url(#stTop)">{top}</g>
    <g clipPath="url(#stBot)">{bottom}</g>
    <rect x={0} y={940} width={1080} height={40} fill="#14101f" />
    {timer && (
      <g>
        <rect x={390} y={900} width={300} height={120} rx={26} fill="#14101f" />
        <text x={540} y={984} textAnchor="middle" fontFamily="Courier New" fontWeight={900} fontSize={72} fill="#ff4d4d">{timer}</text>
      </g>
    )}
  </g>
);
/** The gym bro's face, big, without shades. */
const BroFace: React.FC<{ blink?: number; red?: number; tears?: number; cx?: number; cy?: number; k?: number }> = ({ blink = 0, red = 0, tears = 0, cx = 540, cy = 520, k = 3.6 }) => (
  <g>
    <rect x={0} y={0} width={1080} height={960} fill="#5a3d7a" />
    <circle cx={540} cy={420} r={420} fill="#7a55a0" opacity={0.6} />
    <g transform={`translate(${cx} ${cy}) scale(${k}) translate(-540 ${-(GROUND - 1.76 * M)})`}>
      <FlatBro x={540} />
      <BroEyes x={540} blink={blink} red={red} tears={tears} />
    </g>
  </g>
);
const SnakePanel: React.FC<{ y?: number; s?: number }> = ({ y = 1600, s = 1.35 }) => (
  <g>
    <rect x={0} y={960} width={1080} height={960} fill="#1f4d2b" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${(i * 137) % 1080} 1920 Q ${(i * 137) % 1080 + 60} ${1500 - (i % 3) * 120} ${(i * 137) % 1080 + 140} 1920 Z`} fill="#2a6b3a" opacity={0.7} />)}
    <SnakeFace x={540} y={y} s={s} />
  </g>
);
const blinkAt = (f: number) => { const t = f % 48; return t < 5 ? Math.sin((t / 5) * Math.PI) : 0; };
const H3: Shot[][] = [
  [{ cam: SCREEN, draw: () => (<SC><StarePanels top={<BroFace />} bottom={<SnakePanel />} timer="00:00" /></SC>), overlay: () => (<Over><Pill x={540} y={110} text="STARING CONTEST" at={4} size={70} /></Over>) }],
  [{ cam: SCREEN, draw: () => { const f = useCurrentFrame(); return (<SC><StarePanels top={<BroFace blink={blinkAt(f)} />} bottom={<SnakePanel />} timer="00:03" /></SC>); }, overlay: () => (<Over><Pill x={540} y={110} text="15-20 BLINKS / MIN" at={4} size={60} color="#fff" /></Over>) }],
  [{ cam: SCREEN, draw: ({ d }) => { const f = useCurrentFrame(); const t = interpolate(f, [0, d], [10, 20]); const red = interpolate(f, [0, d * 0.8], [0.2, 1], ease); return (<SC><StarePanels top={<BroFace red={red} tears={red} k={3.6 + red * 0.6} />} bottom={<SnakePanel />} timer={`00:${String(Math.floor(t)).padStart(2, "0")}`} /></SC>); } }],
  [{ cam: SCREEN, draw: () => (<SC><rect x={0} y={0} width={1080} height={1920} fill="#1f4d2b" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${(i * 137) % 1080} 1920 Q ${(i * 137) % 1080 + 60} ${1500 - (i % 3) * 120} ${(i * 137) % 1080 + 140} 1920 Z`} fill="#2a6b3a" opacity={0.7} />)}<SnakeFace x={540} y={980} s={2.3} /></SC>), overlay: () => (<Over><Pill x={540} y={300} text="0 BLINKS" at={6} size={96} color={RED} ink="#fff" /></Over>) }],
  [{
    cam: SCREEN,
    draw: () => (
      <SC>
        <rect x={0} y={0} width={1080} height={1920} fill="#1f4d2b" />
        <SnakeFace x={1000} y={1200} s={5.2} />
        <path d="M 330 560 Q 420 640 520 700" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        <path d="M 500 660 L 528 706 L 476 712" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </SC>
    ),
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="NO EYELIDS" at={4} size={84} color={RED} ink="#fff" /><Pill x={360} y={470} text="CLEAR SCALE" at={at(d, 0.45)} size={56} color="#fff" /></Over>),
  }],
  [{ cam: SCREEN, draw: () => { const f = useCurrentFrame(); return (<SC><StarePanels top={<BroFace blink={blinkAt(f + 20)} red={0.4} />} bottom={<g><rect x={0} y={960} width={1080} height={960} fill="#2b6f8f" /><GoldfishBowl x={540} y={1560} s={1.3} /></g>} timer="00:00" /></SC>); }, overlay: () => (<Over><Pill x={540} y={110} text="REMATCH" at={4} size={80} /></Over>) }],
  [{ cam: SCREEN, draw: () => (<SC><StarePanels top={<BroFace red={1} tears={1} k={4.2} />} bottom={<g><rect x={0} y={960} width={1080} height={960} fill="#2b6f8f" /><GoldfishBowl x={420} y={1600} s={2.2} /></g>} /></SC>), overlay: () => (<Over><Pill x={540} y={110} text="NO EYELIDS EITHER" at={6} size={62} color={RED} ink="#fff" /></Over>) }],
];

/* =========================== 4. BITE =========================== */
/** Crocodile head close-up in the river (screen space, vertical). */
const CrocClose: React.FC<{ open?: number; tape?: number; crown?: boolean; arrows?: number }> = ({ open = 0, tape = 0, crown, arrows = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(0 -190)">
      <rect x={0} y={0} width={1080} height={400} fill="#2f4a3a" />
      <defs><linearGradient id="ccSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f4a3a" /><stop offset="1" stopColor="#8fb08a" /></linearGradient></defs>
      <rect x={0} y={190} width={1080} height={1060} fill="url(#ccSky)" />
      <path d="M 0 1130 Q 300 1090 600 1120 Q 850 1140 1080 1110 L 1080 1260 L 0 1260 Z" fill="#3f6b33" />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${i * 52} 1190 q 6 -70 14 -110 q 4 50 6 110 Z`} fill="#2f5a2a" />)}
      <g transform="translate(250 1150) rotate(-6)"><CrocHeadBig x={0} y={0} s={0.82} open={open} tape={tape} /></g>
      <rect x={0} y={1180} width={1080} height={1000} fill="#1f6f78" />
      {[0, 1, 2].map((k) => { const q = ((f + k * 20) % 60) / 60; return <ellipse key={k} cx={520} cy={1190} rx={200 + q * 300} ry={16 + q * 14} fill="none" stroke="#cdeff0" strokeWidth={4} opacity={0.6 * (1 - q)} />; })}
      {arrows > 0 && (
        <g opacity={arrows}>
          <path d="M 640 800 L 640 930 M 605 890 L 640 935 L 675 890" fill="none" stroke="#e63946" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <text x={690} y={870} fontFamily="Inter" fontWeight={900} fontSize={44} fill="#e63946" stroke="#14101f" strokeWidth={6} paintOrder="stroke">CLOSE: HUGE</text>
          <path d="M 640 1300 L 640 1220 M 625 1240 L 640 1218 L 655 1240" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <text x={665} y={1300} fontFamily="Inter" fontWeight={900} fontSize={34} fill="#fff">open: weak</text>
        </g>
      )}
      {crown && (
        <g transform={`translate(880 ${780 + Math.sin(f / 10) * 8}) rotate(-12)`}>
          <circle r={100} fill="#b8bec6" stroke="#14101f" strokeWidth={10} />
          <circle r={42} fill="#e6eaef" stroke="#14101f" strokeWidth={6} />
          <path d="M -74 -100 L -88 -180 L -36 -136 L 0 -194 L 36 -136 L 88 -180 L 74 -100 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={8} strokeLinejoin="round" />
          {[-46, 0, 46].map((cx) => <circle key={cx} cx={cx} cy={-118} r={10} fill="#e63946" />)}
        </g>
      )}
    </g>
  );
};

const H4: Shot[][] = [
  [{
    cam: og(1150, 0.74),
    to: og(1150, 0.78),
    draw: ({ d }) => { const f = useCurrentFrame(); const n = interpolate(f, [d * 0.35, d * 0.6], [0, 700], ease); return (<SC><BiteLab n={n} /><OnGround><FlatBro x={680} /></OnGround><Sensor x={680} /></SC>); },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="BITE-O-METER" at={4} size={72} /><Pill x={540} y={440} text="GYM BRO: 700 N" at={at(d, 0.55)} size={60} color={TEAL} ink="#fff" /></Over>),
  }],
  [{
    cam: vc(780, 560, 1.0),
    to: vc(780, 560, 1.06),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const rise = interpolate(f, [0, d * 0.25], [150, 0], { ...ease, easing: Easing.out(Easing.cubic) });
      const open = interpolate(f, [d * 0.1, d * 0.38, d * 0.5], [0, 1, 0], ease);
      const snap = interpolate(f, [d * 0.48, d * 0.6], [0, 1], ease);
      return (
        <SC>
          <River2 waterY={650} front={<Ripples x={760} y={650} w={260} />}>
            <Hippo2 x={640} y={640 + rise} open={open} s={1.15} layer="back" />
            <Canoe2 x={840} y={655} snap={snap} />
            <Hippo2 x={640} y={640 + rise} open={open} s={1.15} layer="front" />
          </River2>
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="HIPPO: 8,100 N" at={4} size={70} color="#9a8c98" ink="#fff" /><Pill x={540} y={440} text="CANOE: SNAPPED" at={at(d, 0.6)} size={58} color={RED} ink="#fff" /></Over>),
  }],
  [{
    cam: og(1120, 0.82, GY, 1060),
    draw: ({ d }) => { const f = useCurrentFrame(); const n = interpolate(f, [d * 0.1, d * 0.6], [0, 16460], { ...ease, easing: Easing.in(Easing.quad) }); return (<SC><BiteLab n={n} broken={f > d * 0.62} /><Croc2 x={790} y={830} open={interpolate(f, [0, d * 0.12], [0.8, 0], ease)} /></SC>); },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="CROCODILE" at={4} size={76} color="#525d39" ink="#fff" /><Pill x={540} y={440} text="16,460 N" at={at(d, 0.62)} size={84} color={RED} ink="#fff" /></Over>),
  }],
  [{
    cam: SCREEN,
    draw: ({ d }) => { const f = useCurrentFrame(); const strain = Math.max(0, Math.sin(f / 7)) * 0.09; return (<SC><CrocClose open={strain} arrows={interpolate(f, [d * 0.2, d * 0.35], [0, 1], ease)} /></SC>); },
    overlay: () => (<Over><Pill x={540} y={300} text="OPENING MUSCLES" at={4} size={64} /><Pill x={540} y={430} text="WEAK" at={14} size={84} color={RED} ink="#fff" /></Over>),
  }],
  [{
    cam: SCREEN,
    draw: ({ d }) => { const f = useCurrentFrame(); const n = Math.floor(interpolate(f, [d * 0.1, d * 0.8], [0, 3.99], ease)); return (<SC><CrocClose tape={n} /></SC>); },
    overlay: ({ d }) => (<Over><Pill x={540} y={330} text="A FEW WRAPS OF TAPE" at={at(d, 0.1)} size={60} color="#c9ccd1" /></Over>),
  }],
  [{
    cam: SCREEN,
    draw: () => (<SC><CrocClose tape={3} crown /></SC>),
    overlay: () => (<Over><Pill x={540} y={330} text="TAPE WINS" at={4} size={96} /></Over>),
  }],
];

/* =========================== 5. CHIHUAHUAS =========================== */
const ScaleScene: React.FC<{ left: React.ReactNode; count: (f: number) => number; target: number; drawn: (n: number) => React.ReactNode; fullStart?: boolean }> = ({ left, count, target, drawn }) => {
  const f = useCurrentFrame();
  const n = count(f);
  const tilt = 14 * (1 - Math.min(1, n / target));
  return (
    <SC>
      <Stadium mood={0.3} />
      <Balance x={960} y={GY} arm={400} tilt={tilt} left={left} right={drawn(n)} />
    </SC>
  );
};
const BroOnPan = <g transform={`scale(0.9) translate(0 ${-GROUND})`}><FlatBro x={0} /></g>;
const H5: Shot[][] = [
  [{ cam: og(960, 0.8), draw: () => (<ScaleScene left={BroOnPan} count={() => 0} target={32} drawn={() => null} />), overlay: () => (<Over><Pill x={540} y={300} text="1 GYM BRO" at={4} size={80} color={TEAL} ink="#fff" /><Pill x={540} y={440} text="= ? CHIHUAHUAS" at={16} size={64} /></Over>) }],
  [{ cam: og(960, 0.8), draw: ({ d }) => (<ScaleScene left={BroOnPan} count={(f) => Math.round(interpolate(f, [d * 0.05, d * 0.7], [0, 32], ease))} target={32} drawn={(n) => <ChiPile x={0} y={0} n={n} w={340} s={1.05} />} />), overlay: ({ d }) => { const f = useCurrentFrame(); const n = Math.round(interpolate(f, [d * 0.05, d * 0.7], [0, 32], ease)); return (<Over><Pill x={540} y={300} text={`${n} CHIHUAHUAS`} at={2} size={72} /><Pill x={540} y={440} text="= 80 KG" at={at(d, 0.7)} size={60} color="#fff" /></Over>); } }],
  [{ cam: og(960, 0.8), draw: ({ d }) => (<ScaleScene left={<g transform="scale(0.32)"><FlatCar color="#3a86ff" shade="#2f6fd6" /></g>} count={(f) => Math.round(interpolate(f, [0, d * 0.7], [0, 600], ease))} target={600} drawn={(n) => <ChiPile x={0} y={0} n={Math.round(n / 4)} w={340} s={0.62} cap={160} />} />), overlay: ({ d }) => { const f = useCurrentFrame(); const n = Math.round(interpolate(f, [0, d * 0.7], [0, 600], ease)); return (<Over><Pill x={540} y={300} text="1 CAR" at={2} size={80} color="#3a86ff" ink="#fff" /><Pill x={540} y={440} text={`= ${n}`} at={6} size={72} /></Over>); } }],
  [{ cam: og(960, 0.8), draw: ({ d }) => (<ScaleScene left={<g transform={`scale(0.16) translate(${1.2 * M} ${-GROUND})`}><FlatElephant x={0} /></g>} count={(f) => Math.round(interpolate(f, [0, d * 0.7], [0, 2400], ease))} target={2400} drawn={(n) => <ChiPile x={0} y={0} n={Math.round(n / 12)} w={340} s={0.5} cap={200} />} />), overlay: ({ d }) => { const f = useCurrentFrame(); const n = Math.round(interpolate(f, [0, d * 0.7], [0, 2400], ease)); return (<Over><Pill x={540} y={300} text="1 ELEPHANT" at={2} size={76} color="#8d8f9c" ink="#fff" /><Pill x={540} y={440} text={`= ${n.toLocaleString("en-US")}`} at={6} size={72} /></Over>); } }],
  [{
    // true scale: start on the gym bro, pull back to reveal a 25 m blue whale and a mountain of 60,000 chihuahuas
    cam: og(7550, 1.5),
    to: og(5390, 0.165),
    draw: () => (
      <SC>
        <rect x={-30000} y={-30000} width={60000} height={30000 + GY} fill="url(#fsSky)" />
        <rect x={-30000} y={GY - 1400} width={60000} height={1400} fill="#3e3160" />
        {Array.from({ length: 70 }).map((_, i) => <rect key={i} x={-12000 + i * 400} y={GY - 1360 + (i % 3) * 30} width={300} height={60} rx={20} fill={["#c98a62", "#f4a261", "#e9c46a", "#90be6d"][i % 4]} opacity={0.5} />)}
        <rect x={-30000} y={GY - 300} width={60000} height={300} fill="#e63946" />
        <rect x={-30000} y={GY} width={60000} height={30000} fill="#5fa04e" />
        <BlueWhaleTrue x={2200} y={GY} />
        <ChiPile x={4600} y={GY + 40} n={620} w={2600} s={1.55} cap={620} />
        <g transform={`translate(7550 ${GY}) scale(1) translate(-7550 ${-GROUND})`}><FlatBro x={7550} /></g>
      </SC>
    ),
    overlay: ({ d }) => { const f = useCurrentFrame(); const n = Math.round(interpolate(f, [d * 0.25, d * 0.9], [0, 60000], ease)); return (<Over><Pill x={540} y={300} text="1 BLUE WHALE: 150 T" at={2} size={66} color="#5b7fa6" ink="#fff" /><Pill x={540} y={440} text={`= ${n.toLocaleString("en-US")} CHIHUAHUAS`} at={6} size={56} /></Over>); },
  }],
  [{
    cam: og(960, 0.72),
    to: og(960, 0.8),
    draw: () => (
      <SC>
        <Stadium crowd={0} mood={0} />
        {[0, 1, 2].map((tier) => Array.from({ length: 34 }).map((_, i) => <ChiFront key={`${tier}-${i}`} x={-900 + i * 120 + (tier % 2) * 60} y={420 + tier * 110} s={0.36} k={tier * 34 + i} />))}
        {Array.from({ length: 22 }).map((_, i) => <ChiFront key={`f${i}`} x={(i * 97) % 1950} y={820 + (i % 4) * 60} s={0.55} k={i} />)}
      </SC>
    ),
    overlay: () => (<Over><Pill x={540} y={300} text="60,000 CHIHUAHUAS" at={4} size={66} /><Pill x={540} y={440} text="= 1 FULL STADIUM" at={18} size={60} color="#fff" /></Over>),
  }],
];

/* =========================== 6. BLOOD =========================== */
const Night: React.FC<{ red?: number }> = ({ red = 0 }) => (
  <g>
    <defs>
      <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b0e2a" />
        <stop offset="1" stopColor="#2b2350" />
      </linearGradient>
    </defs>
    <rect x={-1000} y={-1000} width={4000} height={4000} fill="url(#nightG)" />
    {red > 0 && <rect x={-1000} y={-1000} width={4000} height={4000} fill="#6b0f1a" opacity={red} />}
    <circle cx={820} cy={260} r={90} fill="#fff6d6" opacity={0.9} />
    {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 137) % 900} r={2 + (i % 3)} fill="#fff" opacity={0.6} />)}
  </g>
);
const MiniMozzie: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} fill="#1d1d24">
    <ellipse cx={0} cy={0} rx={9} ry={4} />
    <ellipse cx={-9} cy={-1} rx={4} ry={4} />
    <path d="M -12 0 L -22 4" stroke="#1d1d24" strokeWidth={1.5} />
    <ellipse cx={3} cy={-6} rx={8} ry={3} fill="#cfe0f0" opacity={0.7} />
  </g>
);
/** Night pasture in world space (ground at GY). */
const Pasture: React.FC = () => (
  <g>
    <rect x={-3000} y={-3000} width={8000} height={3000 + GY} fill="#141a3a" />
    <circle cx={1500} cy={300} r={80} fill="#fff6d6" opacity={0.9} />
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={-500 + ((i * 211) % 3000)} cy={-300 + ((i * 137) % 1000)} r={2 + (i % 3)} fill="#fff" opacity={0.6} />)}
    <path d="M -3000 820 Q 0 760 900 800 Q 1800 840 5000 790 L 5000 3000 L -3000 3000 Z" fill="#1f3a2a" />
    <rect x={-3000} y={GY} width={8000} height={3000} fill="#2a4a32" />
    {Array.from({ length: 60 }).map((_, i) => <path key={`g${i}`} d={`M ${-600 + i * 50} ${GY + 4} l 4 -16 l 4 16`} fill="#3b6a45" />)}
  </g>
);
const COWX = 900;
const HOOF = COWX + 0.9 * M;
const BATX = HOOF - 0.1 * M;
const H6: Shot[][] = [
  [{
    cam: SCREEN,
    draw: () => {
      const { fps } = useVideoConfig();
      const f = useCurrentFrame();
      const p = spring({ frame: f - 6, fps, config: { damping: 9 } });
      return (
        <SC>
          <Night />
          <Mosquito x={560} y={480} s={1.25} flying />
          <VampireBat x={540} y={1760} s={1.6} />
          <g transform={`translate(540 960) scale(${p}) rotate(-6)`}>
            <circle r={110} fill="#14101f" stroke="#e63946" strokeWidth={8} />
            <text x={0} y={40} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={120} fill="#e63946">VS</text>
          </g>
        </SC>
      );
    },
    overlay: () => (<Over><Pill x={540} y={130} text="BLOOD CONTEST" at={4} size={72} color={RED} ink="#fff" /></Over>),
  }],
  [
    {
      // true scale: a 2.4 m cow and a 9 cm bat
      w: 0.45,
      cam: og(COWX + 60, 1.25, GY, 1040),
      to: og(COWX + 120, 1.45, GY, 1040),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const bx = interpolate(f, [0, d], [BATX - 0.6 * M, BATX - 0.15 * M]);
        return (
          <SC>
            <Pasture />
            <CowTrue x={COWX} y={GY} />
            <BatCrawl x={bx} y={GY} />
            <circle cx={bx + 6} cy={GY - 12} r={34} fill="none" stroke="#ffd36e" strokeWidth={5} />
            <text x={COWX + 230} y={GY - 450} fontFamily="Inter" fontWeight={900} fontSize={46} fill="#fff" opacity={0.85}>z z z</text>
          </SC>
        );
      },
      overlay: ({ d }) => (<Over><Pill x={540} y={300} text="SLEEPING COW: 2.4 M" at={4} size={60} color="#fff" /><Pill x={540} y={440} text="VAMPIRE BAT: 9 CM" at={at(d, 0.35)} size={60} color="#6b4a3a" ink="#fff" /></Over>),
    },
    {
      w: 0.55,
      cam: og(BATX + 20, 4.0, GY, 1000),
      to: og(BATX + 30, 5.2, GY, 1000),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const heat = interpolate(f, [d * 0.15, d * 0.5], [0, 1], ease);
        return (
          <SC>
            <Pasture />
            <defs>
              <radialGradient id="heatG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd36e" stopOpacity="0.95" /><stop offset="0.5" stopColor="#f3722c" stopOpacity="0.6" /><stop offset="1" stopColor="#7b2cbf" stopOpacity="0" /></radialGradient>
            </defs>
            <CowTrue x={COWX} y={GY} />
            {/* what the bat's nose "sees": the warm blood near the skin above the hoof */}
            <ellipse cx={HOOF} cy={GY - 0.16 * M} rx={0.09 * M} ry={0.12 * M} fill="url(#heatG)" opacity={heat} />
            <path d={`M ${HOOF - 0.03 * M} ${GY - 0.25 * M} Q ${HOOF + 0.01 * M} ${GY - 0.15 * M} ${HOOF - 0.02 * M} ${GY - 0.05 * M}`} fill="none" stroke="#e63946" strokeWidth={4} opacity={heat} />
            <BatCrawl x={BATX} y={GY} />
            {f > d * 0.75 && <circle cx={HOOF - 0.04 * M} cy={GY - 0.1 * M} r={3} fill="#b5172a" />}
          </SC>
        );
      },
      overlay: ({ d }) => (<Over><Pill x={540} y={300} text="HEAT SENSORS IN ITS NOSE" at={at(d, 0.15)} size={56} color="#f3722c" ink="#fff" /><Pill x={540} y={440} text="A TINY CUT" at={at(d, 0.75)} size={56} color="#fff" /></Over>),
    },
  ],
  [{
    cam: og(BATX + 25, 5.4, GY, 1000),
    to: og(BATX + 25, 5.8, GY, 1000),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const full = interpolate(f, [0, d * 0.9], [0, 1], ease);
      return (
        <SC>
          <Pasture />
          <CowTrue x={COWX} y={GY} />
          <circle cx={HOOF - 0.04 * M} cy={GY - 0.1 * M} r={3} fill="#b5172a" />
          {[0, 1].map((k) => { const q = ((f + k * 20) % 40) / 40; return <circle key={k} cx={HOOF - 0.045 * M} cy={GY - 0.1 * M + q * 0.08 * M} r={2.2} fill="#b5172a" opacity={1 - q} />; })}
          <BatCrawl x={BATX + 0.012 * M} y={GY} full={full} lap />
        </SC>
      );
    },
    overlay: ({ d }) => {
      const f = useCurrentFrame();
      const full = interpolate(f, [0, d * 0.9], [0, 1], ease);
      return (
        <Over>
          <Pill x={540} y={300} text="ANTI-CLOTTING SPIT" at={4} size={62} />
          <Pill x={540} y={440} text="½ ITS BODY WEIGHT" at={at(d, 0.55)} size={58} color={RED} ink="#fff" />
          <rect x={900} y={1450} width={60} height={300} rx={30} fill="#ffffff44" />
          <rect x={900} y={1450 + 300 * (1 - full)} width={60} height={300 * full} rx={30} fill="#b5172a" />
        </Over>
      );
    },
  }],
  [
    {
      w: 0.6,
      cam: SCREEN,
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const fill = interpolate(f, [0, d * 0.9], [0, 1], ease);
        return (
          <SC>
            <rect x={0} y={0} width={1080} height={1920} fill="#d9a07f" />
            {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 173) % 1080} cy={(i * 97) % 1920} r={3} fill="#b9806a" />)}
            {Array.from({ length: 16 }).map((_, i) => <path key={`h${i}`} d={`M ${(i * 241) % 1080} ${(i * 311) % 1920} q 20 -30 40 -50`} fill="none" stroke="#8a5a44" strokeWidth={3} />)}
            <Mosquito x={640} y={760} s={2.1} fill={fill} />
          </SC>
        );
      },
      overlay: ({ d }) => (<Over><Pill x={540} y={300} text="A TINY DROP" at={4} size={70} /><Pill x={540} y={440} text="ONLY FEMALES BITE" at={at(d, 0.45)} size={62} color={RED} ink="#fff" /><Pill x={540} y={1500} text="BLOOD = EGGS" at={at(d, 0.75)} size={60} color="#fff" /></Over>),
    },
    {
      w: 0.4,
      cam: SCREEN,
      draw: () => {
        const f = useCurrentFrame();
        return (
          <SC>
            <rect x={0} y={0} width={1080} height={1920} fill="#b7e4c7" />
            <path d="M 560 1920 Q 540 1400 600 1000" fill="none" stroke="#40916c" strokeWidth={22} />
            <path d="M 560 1500 Q 380 1400 300 1460 Q 420 1520 560 1500 Z" fill="#52b788" />
            {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={600 + Math.cos((i / 8) * Math.PI * 2) * 120} cy={960 + Math.sin((i / 8) * Math.PI * 2) * 120} rx={95} ry={52} transform={`rotate(${(i / 8) * 360} ${600 + Math.cos((i / 8) * Math.PI * 2) * 120} ${960 + Math.sin((i / 8) * Math.PI * 2) * 120})`} fill="#ffafcc" />)}
            <circle cx={600} cy={960} r={80} fill="#ffd60a" />
            <g transform={`translate(0 ${Math.sin(f / 10) * 6})`}><Mosquito x={690} y={820} s={1.3} /></g>
          </SC>
        );
      },
      overlay: () => (<Over><Pill x={540} y={300} text="MALES: NECTAR ONLY" at={4} size={62} color="#40916c" ink="#fff" /></Over>),
    },
  ],
  [{
    cam: SCREEN,
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const n = Math.round(interpolate(f, [0, d * 0.8], [0, 400], ease));
      return (
        <SC>
          <Night />
          {Array.from({ length: n }).map((_, i) => <MiniMozzie key={i} x={70 + (i % 20) * 49} y={620 + Math.floor(i / 20) * 44} />)}
          <VampireBat x={540} y={1840} s={0.9} full={1} />
        </SC>
      );
    },
    overlay: ({ d }) => { const f = useCurrentFrame(); const n = Math.round(interpolate(f, [0, d * 0.8], [0, 4000], ease)); return (<Over><Pill x={540} y={300} text={`${n.toLocaleString("en-US")} BITES`} at={2} size={78} /><Pill x={540} y={440} text="= 1 BAT MEAL" at={at(d, 0.5)} size={60} color="#fff" /></Over>); },
  }],
  [{
    cam: SCREEN,
    to: vc(540, 900, 1.08),
    sfx: { file: "boom.wav", vol: 0.2 },
    draw: () => (
      <SC>
        <Night red={0.55} />
        <circle cx={560} cy={820} r={420} fill="#e63946" opacity={0.25} filter="url(#fsBlur)" />
        <Mosquito x={600} y={820} s={2.0} flying fill={0.6} />
      </SC>
    ),
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="MALARIA" at={4} size={84} color={RED} ink="#fff" /><Pill x={540} y={1500} text="500,000+ DEATHS A YEAR" at={at(d, 0.5)} size={58} color="#fff" /></Over>),
  }],
  [{
    cam: SCREEN,
    draw: () => {
      const f = useCurrentFrame();
      const { fps } = useVideoConfig();
      const p = spring({ frame: f - 4, fps, config: { damping: 10 } });
      return (
        <SC>
          <Night red={0.35} />
          <Mosquito x={620} y={900} s={1.6} flying />
          <g transform={`translate(520 ${700 - (1 - p) * 300}) rotate(-12) scale(${0.6 + 0.4 * p})`}>
            <path d="M -70 34 L -84 -34 L -36 0 L 0 -54 L 36 0 L 84 -34 L 70 34 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={6} strokeLinejoin="round" />
          </g>
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="SMALLEST DRINKER" at={2} size={64} color="#fff" /><Pill x={540} y={1500} text="DEADLIEST ANIMAL" at={at(d, 0.4)} size={70} color={RED} ink="#fff" /></Over>),
  }],
];

/* =========================== 7. FLEA =========================== */
const H7: Shot[][] = [
  [{
    cam: og(900, 1.0, GY - 40, 1050),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const t = interpolate(f, [d * 0.35, d * 0.95], [0, 1], ease);
      const y = GY - 40 - Math.sin(t * Math.PI) * 1100;
      const x = 620 + t * 600;
      return (<SC><RiceTable><Rice x={1260} /><path d={`M 620 ${GY - 40} Q 920 ${GY - 2300} 1220 ${GY - 40}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="16 16" opacity={t > 0 ? 0.7 : 0} /><g transform={`translate(${x} ${y})`}><Flea s={2.4} crouch={t === 0 ? 1 : 0} /></g></RiceTable></SC>);
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="FLEA < RICE" at={4} size={80} /><Pill x={540} y={440} text="JUMPS 100x ITS HEIGHT" at={at(d, 0.45)} size={54} color="#fff" /></Over>),
  }],
  [{
    cam: SCREEN,
    to: SCREEN,
    draw: ({ d }) => (<SC><TowerJump d={d} vw={1080} vh={1920} zk={0.8} /></SC>),
    overlay: ({ d }) => {
      const f = useCurrentFrame();
      const tau = interpolate(f / d, [0.14, 0.86], [0, 1], ease);
      const floor = Math.min(60, Math.floor(60 * (1 - (1 - tau) * (1 - tau))));
      return (
        <Over>
          <rect x={360} y={220} width={360} height={130} rx={22} fill="#14101f" opacity={0.8} />
          <text x={540} y={268} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={30} fill="#ffd36e">FLOOR</text>
          <text x={540} y={330} textAnchor="middle" fontFamily="Courier New" fontWeight={900} fontSize={60} fill="#fff">{`${String(floor).padStart(2, "0")} / 60`}</text>
        </Over>
      );
    },
  }],
  [{
    cam: og(700, 1.7, GY - 40, 1000),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const load = interpolate(f, [5, d * 0.7], [0, 1], ease);
      const gone = f > d * 0.75;
      return (
        <SC>
          <RiceTable>
            {!gone && <g transform={`translate(700 ${GY - 40})`}><Flea s={3.2} crouch={load} /></g>}
            {!gone && <circle cx={700 - 24 * 3.2} cy={GY - 40 - 26 * 3.2} r={22 + load * 26} fill="#ffd36e" opacity={0.25 + load * 0.45} filter="url(#fsBlur)" />}
            {gone && <rect x={660} y={-1400} width={80} height={2240} fill="#fff" opacity={0.6} />}
          </RiceTable>
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="SPRING-LOADED LEGS" at={4} size={60} /><Pill x={540} y={440} text="0.001 SECONDS" at={at(d, 0.72)} size={70} color={RED} ink="#fff" /></Over>),
  }],
  [{ cam: og(1000, 0.95), draw: () => (<SC><Stadium /><HighJumpBar x={1010} h={2.45} label="2.45 M" /><OnGround><FlatBro x={560} /></OnGround></SC>), overlay: () => (<Over><Pill x={540} y={300} text="HUMAN RECORD" at={4} size={72} color={TEAL} ink="#fff" /><Pill x={540} y={440} text="2.45 M" at={14} size={84} /></Over>) }],
  [{
    cam: SCREEN,
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const g = interpolate(f, [0, d * 0.6], [0, 1], { ...ease, easing: Easing.out(Easing.cubic) });
      const towerH = 1250 * g;
      return (
        <SC>
          <rect x={0} y={0} width={1080} height={1920} fill="#2b2350" />
          <rect x={0} y={1640} width={1080} height={280} fill="#3d3550" />
          {/* human: 2.45 m bar */}
          <rect x={160} y={1640 - 17} width={140} height={17} fill={TEAL} />
          <text x={230} y={1600} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">2.45 M</text>
          {/* flea-scaled human: 180 m */}
          <rect x={560} y={1640 - towerH} width={300} height={towerH} fill="#86a6c8" />
          {Array.from({ length: Math.floor(towerH / 26) }).map((_, r) => <rect key={r} x={570} y={1640 - towerH + 8 + r * 26} width={280} height={12} fill="#ffe3a3" opacity={0.4} />)}
          {g > 0.95 && <g transform={`translate(710 ${1640 - towerH - 10})`}><Flea s={1.1} /></g>}
          <text x={710} y={1640 - towerH - 90} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={54} fill="#ffd36e" opacity={g}>180 M</text>
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={240} text="FLEA WINS" at={at(d, 0.4)} size={84} color={RED} ink="#fff" /><Pill x={540} y={380} text="BY 177 METERS" at={at(d, 0.6)} size={60} color="#fff" /></Over>),
  }],
];

/* =========================== 8. MEERKAT =========================== */
const MG = GROUND; // meerkat scenes use the portrait savanna (ground at 1560)
const H8: Shot[][] = [
  [{ cam: vc(540, 960, 1), draw: () => (<SC><FlatSavanna /><text x={540} y={1090} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={300} fill="#fff" stroke="#14101f" strokeWidth={14} paintOrder="stroke">?</text></SC>), overlay: () => (<Over><Pill x={540} y={300} text="KILLED BY ITS" at={4} size={70} /><Pill x={540} y={440} text="OWN KIND?" at={10} size={80} color={RED} ink="#fff" /></Over>) }],
  [{
    cam: vc(555, 1380, 1.05),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const a = (t: number) => (f > d * t ? 1 : 0);
      return (
        <SC>
          <FlatSavanna />
          <g opacity={a(0)}><LionSil x={250} y={MG} s={0.5} /></g>
          <g opacity={a(0.3)}><WolfSil x={560} y={MG} s={0.55} /></g>
          <g opacity={a(0.6)} filter="url(#olySil)"><g transform={`translate(860 ${MG}) scale(0.62) translate(-860 ${-GROUND})`}><FlatBro x={860} /></g></g>
          {[0, 0.3, 0.6].map((t, i) => f > d * t && <text key={i} x={[250, 560, 860][i]} y={MG - 400} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill="#fff" stroke="#14101f" strokeWidth={8} paintOrder="stroke">?</text>)}
        </SC>
      );
    },
  }],
  [{
    cam: SCREEN,
    draw: () => (
      <SC>
        <rect x={0} y={0} width={1080} height={1920} fill="#2b2350" />
        {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={240 + (i % 2) * 14} y={1300 - i * 46} width={600} height={40} rx={6} fill={i % 2 ? "#f1ece4" : "#e0d8ca"} transform={`rotate(${(i % 3) - 1} 540 ${1300 - i * 46})`} />)}
        <g transform="translate(720 980) rotate(-25)">
          <circle r={110} fill="#bde0fe" opacity={0.4} stroke="#495057" strokeWidth={18} />
          <rect x={-14} y={110} width={28} height={180} rx={12} fill="#495057" />
        </g>
      </SC>
    ),
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="4,000,000 DEATHS" at={4} size={70} /><Pill x={540} y={440} text="1,024 SPECIES" at={at(d, 0.45)} size={64} color="#fff" /></Over>),
  }],
  [{
    cam: vc(540, 1440, 1.6),
    to: vc(540, 1445, 1.7),
    shake: 8,
    sfx: { file: "boom.wav", vol: 0.25 },
    draw: () => (
      <SC>
        <FlatSavanna />
        <path d="M 540 300 L 380 1560 L 700 1560 Z" fill="#ffe8b0" opacity={0.25} />
        <Meerkat x={540} y={MG} s={1.4} />
      </SC>
    ),
    overlay: () => (<Over><Pill x={540} y={300} text="THE MEERKAT" at={6} size={84} color="#c9a47a" ink="#fff" /></Over>),
  }],
  [{
    cam: vc(540, 1385, 1.05),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      return (
        <SC>
          <FlatSavanna />
          {[150, 345, 540, 735, 930].map((x, i) => <Meerkat key={x} x={x} y={MG} s={0.85} look={i === 2 ? 0 : i < 2 ? 1 : -1} />)}
          {f > d * 0.45 && <circle cx={540} cy={MG - 170} r={150} fill="none" stroke={RED} strokeWidth={12} />}
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="1 IN 5" at={at(d, 0.45)} size={110} color={RED} ink="#fff" /></Over>),
  }],
  [{
    // the dominant female, crowned, hogging the food; the pups and babysitters are hers
    cam: vc(540, 1400, 1.15),
    to: vc(540, 1405, 1.22),
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const { fps } = useVideoConfig();
      const crown = spring({ frame: f - 6, fps, config: { damping: 10 } });
      return (
        <SC>
          <FlatSavanna />
          {/* scorpions and beetles: the group's food, all pulled toward her */}
          {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${470 + k * 50} ${MG - 8})`}><ellipse rx={18} ry={8} fill="#3a2a1a" /><path d="M 14 -4 q 16 -18 4 -26" fill="none" stroke="#3a2a1a" strokeWidth={4} /></g>)}
          <Meerkat x={540} y={MG} s={1.15} menace={0.4} />
          <g transform={`translate(540 ${MG - 1.15 * 300 - 10}) scale(${crown})`}>
            <path d="M -45 20 L -54 -24 L -22 0 L 0 -34 L 22 0 L 54 -24 L 45 20 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={5} strokeLinejoin="round" />
          </g>
          {/* her pups and the babysitters behind */}
          {[300, 790].map((x, i) => <Meerkat key={x} x={x} y={MG} s={0.75} look={i ? -1 : 1} />)}
          {[430, 650].map((x) => <g key={x} transform={`translate(${x} ${MG}) scale(0.38)`}><Meerkat x={0} y={0} /></g>)}
          {f > d * 0.6 && [430, 650].map((x) => <path key={`h${x}`} d={`M ${x} ${MG - 140} c -10 -14 -30 -4 -20 10 l 20 20 l 20 -20 c 10 -14 -10 -24 -20 -10 Z`} fill="#e85d5d" />)}
        </SC>
      );
    },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="MOST VICTIMS: PUPS" at={4} size={66} color={RED} ink="#fff" /><Pill x={540} y={440} text="THE BOSS WANTS IT ALL" at={at(d, 0.45)} size={56} /></Over>),
  }],
  [
    {
      // she evicts a pregnant rival
      w: 0.55,
      cam: vc(540, 1400, 1.15),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const out = interpolate(f, [d * 0.3, d * 0.9], [0, 1], { ...ease, easing: Easing.in(Easing.quad) });
        return (
          <SC>
            <FlatSavanna />
            <Meerkat x={420} y={MG} s={1.1} menace={1} />
            <g transform={`translate(${700 + out * 600} ${MG}) rotate(${out * 10})`}>
              <Meerkat x={0} y={0} s={0.95} look={-1} />
              <ellipse cx={0} cy={-60} rx={30} ry={24} fill="#d9b48a" />
            </g>
            <path d="M 560 1250 l 60 0 m -20 -20 l 20 20 l -20 20" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={out > 0 ? 0.9 : 0} />
          </SC>
        );
      },
      overlay: ({ d }) => (<Over><Pill x={540} y={300} text="KILLS RIVALS' PUPS" at={4} size={64} color={RED} ink="#fff" /><Pill x={540} y={440} text="KICKS OUT PREGNANT RIVALS" at={at(d, 0.35)} size={50} /></Over>),
    },
    {
      // gang border war
      w: 0.45,
      cam: vc(540, 1365, 0.95),
      shake: 6,
      draw: () => {
        const f = useCurrentFrame();
        return (
          <SC>
            <FlatSavanna />
            {[120, 230, 340].map((x, i) => <g key={x} transform={`translate(${x + Math.sin(f / 3 + i) * 10} 0)`}><Meerkat x={0} y={MG} s={0.8} menace={1} look={1} /></g>)}
            {[740, 850, 960].map((x, i) => <g key={x} transform={`translate(${x + Math.sin(f / 3 + i + 1) * 10} 0)`}><Meerkat x={0} y={MG} s={0.8} menace={1} look={-1} /></g>)}
            {[0, 1, 2, 3, 4].map((k) => { const q = ((f * 1.5 + k * 13) % 40) / 40; return <circle key={k} cx={540 + (k - 2) * 50} cy={MG - 20 - q * 90} r={18 + q * 24} fill="#e7b07a" opacity={0.6 * (1 - q)} />; })}
            <path d="M 540 1240 L 540 1560" stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={0.7} />
          </SC>
        );
      },
      overlay: () => (<Over><Pill x={540} y={300} text="GANG BORDER WARS" at={4} size={66} color={RED} ink="#fff" /></Over>),
    },
  ],
  [{
    cam: SCREEN,
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const p = interpolate(f, [0, d * 0.6], [0, 1], ease);
      return (
        <SC>
          <rect x={0} y={0} width={1080} height={1920} fill="#2b2350" />
          <rect x={160} y={1120 - 620 * p} width={300} height={620 * p} rx={20} fill={RED} />
          <rect x={620} y={1120 - 62 * p} width={300} height={62 * p} rx={20} fill={TEAL} />
          <text x={310} y={1090 - 620 * p} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={80} fill="#fff">~20%</text>
          <text x={770} y={1090 - 62 * p} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={80} fill="#fff">2%</text>
          <Meerkat x={310} y={1840} s={0.7} />
          <g transform={`translate(770 1840) scale(0.45) translate(-770 ${-GROUND})`}><FlatBro x={770} /></g>
        </SC>
      );
    },
  }],
  [{
    cam: vc(540, 1330, 2.4),
    to: vc(540, 1330, 2.8),
    draw: ({ d }) => { const f = useCurrentFrame(); return (<SC><FlatSavanna /><Meerkat x={540} y={MG} s={1.4} menace={interpolate(f, [0, d * 0.5], [0, 1], ease)} /></SC>); },
    overlay: ({ d }) => (<Over><Pill x={540} y={300} text="BE NICE." at={at(d, 0.55)} size={110} color={RED} ink="#fff" /></Over>),
  }],
];

const make = (id: string, scenes: Shot[][], voice: unknown, bg: string): ShortDef => ({
  id,
  // a script line only plays once it has been voiced (new lines can be written before the voice exists)
  lines: ABSURD2_TEXT[id]
    .map((text, i): Line => ({ text, shots: scenes[i] ?? [{ cam: SCREEN, draw: () => null }] }))
    .filter((_, i) => (voice as VoiceData).words.length === 0 || (voice as VoiceData).words.some((w) => w.line === i)),
  voice: voice as VoiceData,
  bg,
});

export const ABSURD2: ShortDef[] = [
  make("h1-race", H1, v1, "#c8553d"),
  make("h2-water", H2, v2, "#f4b860"),
  make("h3-stare", H3, v3, "#1f4d2b"),
  make("h4-bite", H4, v4, "#cfe8ef"),
  make("h5-chihuahua", H5, v5, "#5fa04e"),
  make("h6-blood", H6, v6, "#0b0e2a"),
  make("h7-flea", H7, v7, "#d8c3a5"),
  make("h8-meerkat", H8, v8, "#3d2c5c"),
];

export { Barbell, Steak, DUSK };

export const Absurd2Short: React.FC<{ id: string }> = ({ id }) => {
  const def = ABSURD2.find((x) => x.id === id)!;
  return <ShortVideo def={def} />;
};
