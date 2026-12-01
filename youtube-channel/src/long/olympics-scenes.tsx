/**
 * Scenes for "I Tested Humans Against Animals. Humans Lost Every Round." (Ep05, landscape 1920x1080).
 * One entry per narration line (see olympics-script.ts). Camera {x:960, y:540, z:1} maps the world 1:1 to the screen.
 *
 * Facts (sources in upload/ep05-olympics.txt):
 * - Dung beetle Onthophagus taurus pulled 1,141x its body mass (Knell & Allen 2004); 80 kg x 1,141 = 91 t = ~15 elephants.
 * - Usain Bolt's peak ~44.7 km/h (2009); chihuahua ~24 km/h; T-Rex est. 20-30 km/h (Sellers et al. 2017); mobility scooters max ~13 km/h (8 mph).
 * - Cheetah 93-104 km/h bursts, usually < 300-400 m.
 * - High jump record 2.45 m (Sotomayor 1993); kangaroo ~3 m; flea jumps ~100x its height using resilin, release ~1 ms.
 * - Human bite ~700 N (molars); hippo ~8,100 N; saltwater crocodile 16,460 N (Erickson et al. 2012); jaw-opening muscles weak.
 * - Human ~3 days without water in heat; camel ~2 weeks, drinks ~100+ L in ~10 min; hump stores fat.
 * - Persistence hunting by San hunters in the Kalahari (Liebenberg 2006); endurance running hypothesis (Bramble & Lieberman 2004).
 */
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Shot } from "../shorts/engine";
import { FlatBro, FlatDefs, FlatSavanna, GROUND, SCALE, Shade, tube } from "../shorts/flatstyle";
import { Barbell, FifteenElephants, FlatBeetle, SideBeetle, TunnelFight } from "../shorts/strength2";
import { NobodyToldMe } from "../shorts/CatchphrasePreview";
import { Canoe2, Cheetah2, Chihuahua2, Croc2, Gorilla, Grandma2, Hippo2, Kangaroo2, KangarooFlex, Kudu, Ripples, River2, Runner, TRex2 } from "./olympics-chars";
import {
  BiteLab, Bucket, Sh, Camel, Clock, Desert, Fan, Flea, GY, HighJumpBar, M, OnGround, Penguin, Pigeon, Road, RoundCard, Scoreboard, Stadium, Tag, Track, Vending,
} from "./olympics-world";

const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM = { x: 960, y: 540, z: 1 };
const c = (x: number, y: number, z: number) => ({ x, y, z });
const DUSK = "#3d2c5c";
const TEAL = "#4fb3a3";
const RED = "#e63946";

/* ---------------- shared wrappers ---------------- */

const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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

/** Screen-space overlay layer (landscape). */
const LOver: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{children}</svg>
);

/**
 * The gym bro (front view, true scale) standing on GY, with the running gags of the episode:
 * He stays sigma all episode: no injuries, only sweat when he is bent over.
 */
export const Bro: React.FC<{ x: number; stage?: number; sweat?: boolean; pose?: "cross" | "lift" | "overhead"; lift?: number; barH?: number; strain?: number; medal?: boolean; children?: React.ReactNode }> = ({ x, sweat, pose = "cross", lift = 1, barH = 0.86, strain = 0, medal, children }) => {
  const f = useCurrentFrame();
  const m = SCALE;
  const shoulderH = pose === "lift" ? Math.min(1.42, barH + 0.58) : 1.42;
  const drop = 1.42 - shoulderH;
  const X = (d: number) => x + d * m;
  const Y = (h: number) => GROUND - (h - drop) * m;
  return (
    <OnGround>
      <FlatBro x={x} pose={pose} lift={lift} barH={barH} strain={strain}>{children}</FlatBro>
      {sweat && pose !== "cross" && [0, 1].map((k) => { const p = ((f + k * 20) % 40) / 40; return <path key={k} d={`M ${X(k ? 0.09 : -0.11)} ${Y(1.86) + p * 40} q -5 10 0 15 q 5 -5 0 -15 Z`} fill="#90e0ef" opacity={1 - p} />; })}
      {medal && (
        <g>
          <path d={`M ${X(-0.06)} ${Y(1.62)} L ${X(0)} ${Y(1.32)} L ${X(0.06)} ${Y(1.62)}`} fill="none" stroke="#3a86ff" strokeWidth={10} />
          <circle cx={X(0)} cy={Y(1.3)} r={0.07 * m} fill="#ffd36e" stroke="#e0a93b" strokeWidth={5} />
          <text x={X(0)} y={Y(1.3) + 9} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={26} fill="#a8741a">1</text>
        </g>
      )}
    </OnGround>
  );
};

/** Event icons, drawn around the origin in ink (about 200 px wide). */
type IconKind = "lift" | "run" | "jump" | "bite" | "water" | "long";
const Icon: React.FC<{ k: IconKind; color?: string }> = ({ k, color = DUSK }) => {
  if (k === "lift")
    return (
      <g fill={color}>
        <rect x={-90} y={-8} width={180} height={16} rx={8} />
        <rect x={-75} y={-50} width={26} height={100} rx={8} />
        <rect x={49} y={-50} width={26} height={100} rx={8} />
        <rect x={-100} y={-34} width={20} height={68} rx={7} />
        <rect x={80} y={-34} width={20} height={68} rx={7} />
      </g>
    );
  if (k === "run")
    return (
      <g>
        <circle cx={0} cy={10} r={70} fill="none" stroke={color} strokeWidth={16} />
        <rect x={-14} y={-90} width={28} height={22} rx={6} fill={color} />
        <path d="M 0 10 L 0 -32 M 0 10 L 30 30" stroke={color} strokeWidth={14} strokeLinecap="round" />
      </g>
    );
  if (k === "jump")
    return (
      <g fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">
        <path d="M -50 80 L 50 60 L -50 40 L 50 20 L -50 0 L 50 -20" />
        <path d="M 0 -40 L 0 -95 M -28 -68 L 0 -96 L 28 -68" />
      </g>
    );
  if (k === "bite")
    return <path d="M -60 -60 Q -70 -90 -30 -90 Q 0 -80 30 -90 Q 70 -90 60 -60 Q 55 0 40 60 Q 30 90 15 60 L 0 10 L -15 60 Q -30 90 -40 60 Q -55 0 -60 -60 Z" fill={color} />;
  if (k === "water") return <path d="M 0 -95 Q 70 0 60 35 Q 50 85 0 85 Q -50 85 -60 35 Q -70 0 0 -95 Z" fill={color} />;
  return <path d="M 0 0 C -30 -50 -95 -50 -95 0 C -95 50 -30 50 0 0 C 30 -50 95 -50 95 0 C 95 50 30 50 0 0 Z" fill="none" stroke={color} strokeWidth={18} />;
};

/** Little "pump" sparks that pop around flexing muscles, more as they grow. */
const PumpSparks: React.FC<{ pts: number[][]; grow: number }> = ({ pts, grow }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {pts.map(([x, y], i) => {
        const t = ((f + i * 11) % 30) / 30;
        if (grow < 0.15) return null;
        const r = (8 + 18 * grow) * (1 - t);
        return (
          <g key={i} transform={`translate(${x + Math.cos(i) * 20 * t} ${y - 30 * t})`} opacity={(1 - t) * Math.min(1, grow * 2)}>
            <path d={`M 0 ${-r} L ${r * 0.25} ${-r * 0.25} L ${r} 0 L ${r * 0.25} ${r * 0.25} L 0 ${r} L ${-r * 0.25} ${r * 0.25} L ${-r} 0 L ${-r * 0.25} ${-r * 0.25} Z`} fill="#fff6c8" />
          </g>
        );
      })}
    </g>
  );
};

/** Fireworks over the stadium. */
const Fireworks: React.FC<{ n?: number }> = ({ n = 5 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f + i * 23) % 70) / 70;
        const x = 200 + ((i * 397) % 1520);
        const y = 90 + ((i * 131) % 180);
        const col = ["#ffd36e", "#ff6b6b", TEAL, "#bde0fe", "#f28482"][i % 5];
        return (
          <g key={i} opacity={1 - t}>
            {Array.from({ length: 12 }).map((__, k) => {
              const a = (k / 12) * Math.PI * 2;
              return <circle key={k} cx={x + Math.cos(a) * 90 * t} cy={y + Math.sin(a) * 90 * t + t * t * 30} r={6} fill={col} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** "BOO" bubbles rising from the stands. */
const Boos: React.FC<{ text?: string; from?: number }> = ({ text = "BOO", from = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 7 }).map((_, i) => {
        if (f < from) return null;
        const t = ((f - from + i * 17) % 60) / 60;
        const x = [180, 420, 640, 1300, 1520, 1760, 300][i];
        return (
          <g key={i} transform={`translate(${x} ${460 - t * 120})`} opacity={1 - t}>
            <rect x={-70} y={-34} width={140} height={60} rx={30} fill="#fff" />
            <text x={0} y={10} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill={RED}>{text}</text>
          </g>
        );
      })}
    </g>
  );
};

/** Scoreboard shot: stadium, board, penguin referee and the (increasingly battered) gym bro. */
const scoreShot = (a: number, h: number, stage: number, opts: { prevA?: number; prevH?: number; medal?: boolean; party?: boolean } = {}): Shot => ({
  cam: c(960, 520, 1),
  to: c(960, 520, 1.06),
  sfx: { file: "boom.wav", vol: 0.22, at: 36 },
  draw: () => (
    <Scene>
      <Stadium mood={1} />
      {opts.party && <Fireworks n={7} />}
      <Scoreboard a={a} h={h} prevA={opts.prevA ?? (h === 0 ? a - 1 : a)} prevH={opts.prevH ?? h} x={960} y={300} s={0.62} />
      <Bro x={330} stage={stage} medal={opts.medal} />
      <Penguin x={1600} s={1.3} whistle />
    </Scene>
  ),
});

const roundShot = (n: string, name: string, k: IconKind, color?: string): Shot => ({ cam: CAM, to: c(960, 540, 1.04), draw: () => (<Scene><RoundCard n={n} name={name} icon={<Icon k={k} />} color={color} /></Scene>) });

/* ---------------- round 1 ---------------- */

/** Score card on a stick, raised when `up`. */
const Card: React.FC<{ x: number; y: number; n: string; up: number }> = ({ x, y, n, up }) => (
  <g transform={`translate(${x} ${y - up * 70})`}>
    <rect x={-5} y={0} width={10} height={80} fill="#8a5a3c" />
    <rect x={-42} y={-58} width={84} height={64} rx={8} fill="#fff" />
    <text x={0} y={-12} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={44} fill={RED}>{n}</text>
  </g>
);

/** Bored eyes: pupils with heavy half-closed lids. */
const BoredEyes: React.FC<{ x: number; y: number; gap: number; r: number; lid: string; white?: string }> = ({ x, y, gap, r, lid, white = "#fff" }) => (
  <g>
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <circle cx={x + sd * gap} cy={y} r={r} fill={white} />
        <circle cx={x + sd * gap} cy={y + r * 0.25} r={r * 0.55} fill="#1d1d24" />
        <path d={`M ${x + sd * gap - r - 1} ${y} A ${r + 1} ${r + 1} 0 0 1 ${x + sd * gap + r + 1} ${y} Z`} fill={lid} />
      </g>
    ))}
  </g>
);

/**
 * Three unimpressed animal judges seated behind a table (whole bodies, heads on necks).
 * x = table centre, y = floor. Cards go up at frame `at`.
 */
const Judges: React.FC<{ x: number; y: number; at: number; s?: number }> = ({ x, y, at, s = 1 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const up = (k: number) => spring({ frame: f - at - k * 7, fps, config: { damping: 11 } });
  const T = -190; // table top
  const breathe = (k: number) => Math.sin(f / 30 + k) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* chairs */}
      {[-170, 0, 170].map((cx) => <rect key={cx} x={cx - 55} y={T - 150} width={110} height={170} rx={16} fill="#3d2c5c" />)}
      {/* zebra: striped torso, neck, long face, black muzzle, mane */}
      <g transform={`translate(-170 ${breathe(0)})`}>
        <clipPath id="jzT"><path d={`M -55 ${T + 20} Q -60 ${T - 110} 0 ${T - 120} Q 60 ${T - 110} 55 ${T + 20} Z`} /></clipPath>
        <path d={`M -55 ${T + 20} Q -60 ${T - 110} 0 ${T - 120} Q 60 ${T - 110} 55 ${T + 20} Z`} fill="#f8f9fa" />
        <g clipPath="url(#jzT)">{[-40, -15, 10, 35].map((dx) => <path key={dx} d={`M ${dx} ${T - 130} q 12 70 -4 150`} fill="none" stroke="#1d1d24" strokeWidth={10} />)}</g>
        <rect x={-20} y={T - 165} width={40} height={60} fill="#f8f9fa" />
        {[0, 1].map((k) => <rect key={k} x={-20} y={T - 155 + k * 22} width={40} height={8} fill="#1d1d24" />)}
        <path d={`M -10 ${T - 240} L -4 ${T - 260} L 4 ${T - 240} L 10 ${T - 258} L 16 ${T - 236} Z`} fill="#1d1d24" />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 26} cy={T - 236} rx={8} ry={18} fill="#f8f9fa" transform={`rotate(${sd * 25} ${sd * 26} ${T - 236})`} />)}
        <ellipse cx={0} cy={T - 200} rx={30} ry={48} fill="#f8f9fa" />
        {[-226, -210].map((yy) => <path key={yy} d={`M -28 ${T + yy + 200} Q 0 ${T + yy + 208} 28 ${T + yy + 200}`} fill="none" stroke="#1d1d24" strokeWidth={5} />)}
        <ellipse cx={0} cy={T - 162} rx={22} ry={16} fill="#2b2d36" />
        <circle cx={-7} cy={T - 162} r={3} fill="#555" />
        <circle cx={7} cy={T - 162} r={3} fill="#555" />
        <BoredEyes x={0} y={T - 205} gap={14} r={7} lid="#f8f9fa" />
        <path d={`M -40 ${T - 80} L -66 ${T - 40}`} stroke="#f8f9fa" strokeWidth={18} strokeLinecap="round" />
      </g>
      {/* giraffe: spotted torso, very long neck, ossicones */}
      <g transform={`translate(0 ${breathe(1)})`}>
        <path d={`M -55 ${T + 20} Q -60 ${T - 110} 0 ${T - 120} Q 60 ${T - 110} 55 ${T + 20} Z`} fill="#e9c46a" />
        {[[-25, -70], [20, -90], [-5, -30], [30, -40]].map(([dx, dy], i) => <path key={i} d={`M ${dx - 14} ${T + dy} l 14 -10 l 14 6 l -4 14 l -16 4 Z`} fill="#b5651d" />)}
        <path d={tube([0, T - 110], [4, T - 200], [-4, T - 280], [0, T - 340], 42, 30)} fill="#e9c46a" />
        {[[-6, -170], [8, -230], [-6, -290]].map(([dx, dy], i) => <path key={i} d={`M ${dx - 9} ${T + dy} l 9 -7 l 9 5 l -3 9 Z`} fill="#b5651d" />)}
        <path d={`M -4 ${T - 330} L -4 ${T - 200}`} stroke="#b5651d" strokeWidth={6} strokeDasharray="10 6" />
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <rect x={sd * 12 - 3} y={T - 420} width={6} height={26} fill="#e9c46a" />
            <circle cx={sd * 12} cy={T - 421} r={6} fill="#8a5a3c" />
            <ellipse cx={sd * 34} cy={T - 388} rx={14} ry={7} fill="#e9c46a" transform={`rotate(${sd * 20} ${sd * 34} ${T - 388})`} />
          </g>
        ))}
        <ellipse cx={0} cy={T - 375} rx={28} ry={34} fill="#e9c46a" />
        <ellipse cx={0} cy={T - 350} rx={20} ry={16} fill="#f1d2a8" />
        <circle cx={-6} cy={T - 350} r={2.5} fill="#8a5a3c" />
        <circle cx={6} cy={T - 350} r={2.5} fill="#8a5a3c" />
        <BoredEyes x={0} y={T - 383} gap={13} r={6} lid="#e9c46a" />
        <path d={`M 40 ${T - 80} L 66 ${T - 40}`} stroke="#e9c46a" strokeWidth={18} strokeLinecap="round" />
      </g>
      {/* penguin: one black body with a white face and belly */}
      <g transform={`translate(170 ${breathe(2)})`}>
        <ellipse cx={0} cy={T - 70} rx={58} ry={110} fill="#1d1d24" />
        <ellipse cx={0} cy={T - 40} rx={40} ry={78} fill="#f8f9fa" />
        <path d={`M 0 ${T - 135} C -12 ${T - 160} -36 ${T - 152} -32 ${T - 128} C -28 ${T - 108} -10 ${T - 104} 0 ${T - 104} C 10 ${T - 104} 28 ${T - 108} 32 ${T - 128} C 36 ${T - 152} 12 ${T - 160} 0 ${T - 135} Z`} fill="#f8f9fa" />
        <BoredEyes x={0} y={T - 132} gap={13} r={6} lid="#f8f9fa" white="#e9ecef" />
        <path d={`M -9 ${T - 118} L 9 ${T - 118} L 0 ${T - 104} Z`} fill="#f4a261" />
        <ellipse cx={58} cy={T - 70} rx={14} ry={44} fill="#1d1d24" transform={`rotate(-20 58 ${T - 70})`} />
      </g>
      {/* cards (raised by the arms / flipper on the table side) */}
      <Card x={-238} y={T - 40} n="2" up={up(0)} />
      <Card x={68} y={T - 40} n="1" up={up(1)} />
      <Card x={235} y={T - 40} n="3" up={up(2)} />
      {/* table */}
      <rect x={-270} y={T} width={540} height={26} rx={8} fill="#e9c46a" />
      <rect x={-255} y={T + 26} width={510} height={-T - 26} fill="#d4a95a" />
      <text x={0} y={T + 110} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={44} fill={DUSK}>JUDGES</text>
    </g>
  );
};

/** Final boss warning, landscape. */
const LBossWarning: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const flash = 0.5 + 0.5 * Math.sin(f / 4);
  const rise = interpolate(f, [0, d * 0.8], [220, 0], ease);
  const stripes = (y: number, dir: number) => (
    <g>
      <rect x={-200} y={y} width={2400} height={70} fill="#ffd36e" />
      {Array.from({ length: 36 }).map((_, i) => {
        const x = ((i * 80 + f * 6 * dir) % 2880) - 400;
        return <path key={i} d={`M ${x} ${y} l 40 0 l -46 70 l -40 0 Z`} fill="#14101f" />;
      })}
    </g>
  );
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#1a0608" />
      <rect x={-200} y={-200} width={2400} height={1500} fill="#b3121c" opacity={0.25 + 0.25 * flash} />
      <g transform={`translate(1030 ${880 + rise}) scale(1.15)`}>
        <g filter="url(#fsSilAll)"><FlatBeetle roll={0} /></g>
        <circle cx={115} cy={-60} r={11} fill="#ff2b2b" opacity={0.6 + 0.4 * flash} />
        <circle cx={140} cy={-52} r={11} fill="#ff2b2b" opacity={0.6 + 0.4 * flash} />
      </g>
      {stripes(40, 1)}
      <text x={960} y={260} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={130} fill="#ff3b3b" opacity={0.55 + 0.45 * flash} stroke="#14101f" strokeWidth={10} paintOrder="stroke">⚠ WARNING ⚠</text>
      <text x={960} y={340} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={52} fill="#fff">A NEW CHALLENGER APPROACHES</text>
    </g>
  );
};

/** Final boss reveal, landscape. */
const LBossReveal: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f, fps, config: { damping: 9, mass: 0.8 } });
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#5c1a12" />
      <g transform={`translate(960 640) rotate(${f * 0.6})`}>
        {Array.from({ length: 18 }).map((_, i) => <path key={i} d="M 0 0 L -120 -1600 L 120 -1600 Z" fill={i % 2 ? "#ff8a3d" : "#ffd36e"} opacity={0.35} transform={`rotate(${i * 20})`} />)}
      </g>
      <circle cx={960} cy={640} r={400} fill="#ffd36e" opacity={0.25} filter="url(#fsBlur)" />
      {Array.from({ length: 26 }).map((_, i) => {
        const p = ((f * 0.9 + i * 37) % 160) / 160;
        return <circle key={i} cx={(i * 151) % 1920 + Math.sin(f / 20 + i) * 20} cy={1100 - p * 1000} r={4 + (i % 3) * 3} fill={i % 2 ? "#ffd36e" : "#ff8a3d"} opacity={1 - p} />;
      })}
      <path d="M -200 880 Q 960 850 2200 880 L 2200 1400 L -200 1400 Z" fill="#3a140c" />
      <g transform={`translate(1040 875) scale(${1.25 * pop})`}>
        <FlatBeetle roll={interpolate(f, [0, d], [0, -0.3])} />
      </g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff" opacity={interpolate(f, [0, 8], [0.85, 0], ease)} />
    </g>
  );
};

const LBossBar: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, d * 0.5], [0, 1], ease);
  return (
    <LOver>
      <text x={160} y={100} fontFamily="Inter" fontWeight={900} fontSize={56} fill="#fff" stroke="#14101f" strokeWidth={8} paintOrder="stroke">DUNG BEETLE</text>
      <rect x={1500} y={56} width={260} height={58} rx={12} fill="#b3121c" />
      <text x={1630} y={97} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill="#fff">FINAL BOSS</text>
      <rect x={160} y={130} width={1600} height={46} rx={10} fill="#14101f" />
      <rect x={168} y={138} width={1584 * p} height={30} rx={6} fill="#e23b2e" />
      <rect x={168} y={138} width={1584 * p} height={10} rx={5} fill="#ff8a7a" opacity={0.7} />
    </LOver>
  );
};

/** Macro soil, landscape. */
const Soil: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3f7a45" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={(i * 263) % 1920 + Math.sin(f / 60 + i) * 10} cy={100 + ((i * 337) % 600)} r={60 + (i % 3) * 40} fill="#d8f0b0" opacity={0.15} />)}
      <path d="M -200 860 Q 600 830 1200 860 Q 1600 880 2200 850 L 2200 1400 L -200 1400 Z" fill="#8a6447" />
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 137) % 1950} cy={890 + ((i * 53) % 160)} rx={6 + (i % 4) * 3} ry={4 + (i % 3) * 2} fill="#5c3d28" />)}
    </g>
  );
};

/** Dung beetle hauling a string tied to a pile of weights. */
const BeetlePull: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, d], [0, 1], ease);
  const bx = 1160 + t * 120;
  const wx = 470 + t * 120;
  return (
    <g>
      <Soil />
      <path d={`M ${wx + 170} 760 L ${bx - 70} ${840}`} stroke="#f1e3c6" strokeWidth={6} />
      <g transform={`translate(${wx} 862)`}>
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-150 + k * 8} y={-60 - k * 56} width={300 - k * 16} height={52} rx={10} fill={k % 2 ? "#495057" : "#343a40"} />)}
        <text x={0} y={-130} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill="#fff">1,141x</text>
      </g>
      <g transform={`translate(${bx} 862) scale(1.2)`}>
        <SideBeetle />
      </g>
      {[0, 1].map((k) => { const p = ((f * 1.3 + k * 18) % 36) / 36; return <circle key={k} cx={bx - 40 + k * 60} cy={850 - p * 30} r={8 + p * 10} fill="#a37b5c" opacity={1 - p} />; })}
    </g>
  );
};

/* ---------------- round 2 (side-view race) ---------------- */

/** Lane foot lines (lane 1 nearest) and perspective scale. */
export const LANE = [0, 887, 832, 777, 722, 667];
export const LS = [0, 1, 0.94, 0.9, 0.86, 0.82];

type Racer = "bro" | "dog" | "rex" | "gran" | "cat";
/** Race frame: every racer's screen x is given as a function of the frame. The track scrolls with the camera. */
export const Race: React.FC<{ xs: Partial<Record<Racer, (f: number) => number>>; scroll?: number; finish?: number; catRest?: boolean; catBlur?: boolean; broStage?: number }> = ({ xs, scroll = 14, finish, catRest, catBlur, broStage = 1 }) => {
  const f = useCurrentFrame();
  const at = (r: Racer) => xs[r]?.(f);
  return (
    <g>
      <Track scroll={f * scroll} />
      {finish !== undefined && (
        <g>
          <rect x={finish - 8} y={640} width={16} height={280} fill="#fff" />
          {Array.from({ length: 10 }).map((_, k) => <rect key={k} x={finish - 8} y={640 + k * 28} width={16} height={14} fill="#14101f" />)}
          <rect x={finish - 10} y={360} width={20} height={280} fill="#adb5bd" />
          <rect x={finish - 160} y={330} width={320} height={70} rx={10} fill={RED} />
          <text x={finish} y={380} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={44} fill="#fff">FINISH</text>
        </g>
      )}
      {at("cat") !== undefined && <Cheetah2 x={at("cat")!} y={LANE[5]} s={LS[5]} rest={catRest} blur={catBlur} />}
      {at("gran") !== undefined && <Grandma2 x={at("gran")!} y={LANE[4]} s={LS[4]} />}
      {at("rex") !== undefined && <TRex2 x={at("rex")!} y={LANE[3]} s={LS[3]} />}
      {at("dog") !== undefined && <Chihuahua2 x={at("dog")!} y={LANE[2]} s={LS[2]} />}
      {at("bro") !== undefined && <Runner x={at("bro")!} y={LANE[1]} stage={broStage} rate={2.5} />}
    </g>
  );
};

/* ---------------- round 3 ---------------- */

/** Gym bro run-up and a failed jump; the bar falls. */
const BroJump: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const t = f / d;
  const x = interpolate(t, [0, 0.45, 0.7], [-100, 760, 1010], ease);
  const air = interpolate(t, [0.45, 0.7], [0, 1], ease);
  const up = Math.sin(air * Math.PI) * 1.1 * M * (air < 1 ? 1 : 0);
  const fall = interpolate(t, [0.6, 0.75], [0, 1], ease);
  const land = t > 0.7;
  return (
    <g>
      <Stadium mood={1} />
      <HighJumpBar x={1010} h={2.45} fall={fall} label="2.45 M" />
      {land ? (
        <g transform={`translate(1230 ${GY - 72}) rotate(-90)`}><Runner x={0} y={0} freeze={0.12} stage={2} lean={-12} /></g>
      ) : (
        <Runner x={x} y={GY - up} stage={2} rate={2.6} freeze={air > 0 ? 0.7 : undefined} lean={air > 0 ? -8 : 0} />
      )}
      {land && [0, 1, 2].map((k) => { const p = (((f - d * 0.7) * 1.4 + k * 10) % 30) / 30; return <circle key={k} cx={1010 + (k - 1) * 80} cy={GY - 40 - p * 30} r={14 + p * 14} fill="#e7b07a" opacity={0.5 * (1 - p)} />; })}
    </g>
  );
};

/** Macro table top: flea next to a grain of rice. */
export const RiceTable: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-1500} y={-1500} width={5000} height={4000} fill="#d8c3a5" />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={(i * 311) % 1920} cy={120 + ((i * 173) % 500)} r={90 + (i % 3) * 50} fill="#fff" opacity={0.08} />)}
    <rect x={-1500} y={GY - 40} width={5000} height={1800} fill="#b99b7a" />
    <rect x={-1500} y={GY - 40} width={5000} height={10} fill="#cdb393" />
    {children}
  </g>
);

export const Rice: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${GY - 40})`}>
    <ellipse cx={0} cy={-80} rx={300} ry={80} fill="#fbf7ee" />
    <ellipse cx={-60} cy={-112} rx={180} ry={22} fill="#fff" opacity={0.9} />
    <ellipse cx={0} cy={-4} rx={260} ry={14} fill="#000" opacity={0.12} />
  </g>
);

/**
 * The 60-storey jump, at true scale (20 px per metre: 60 floors x 3 m = 180 m).
 * The gym bro squats on the street, launches with flea power and rockets straight up the glass facade,
 * arms crossed like it's nothing, past office windows and through a cloud, slowing like a real throw
 * until he floats over the roof. The camera follows him; only what is in view is drawn.
 */
const PXM = 20;
const FLOOR = 3 * PXM;
const TOWER_TOP = GY - 60 * FLOOR; // -2700
const TX0 = 700;
const TX1 = 1220;
const hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };

const Skyscraper: React.FC<{ y0: number; y1: number; nearFloor: number }> = ({ y0, y1, nearFloor }) => {
  const f = useCurrentFrame();
  const floors: number[] = [];
  for (let k = 0; k < 60; k++) { const fy = GY - (k + 1) * FLOOR; if (fy < y1 + 80 && fy > y0 - 80) floors.push(k); }
  const cols = 8;
  const cw = (TX1 - TX0) / cols;
  const top = Math.max(TOWER_TOP, y0 - 100);
  return (
    <g>
      <defs>
        <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4f6d8f" />
          <stop offset="0.5" stopColor="#7d9cc0" />
          <stop offset="1" stopColor="#4a6585" />
        </linearGradient>
      </defs>
      <rect x={TX0} y={top} width={TX1 - TX0} height={Math.max(0, Math.min(GY, y1 + 100) - top)} fill="url(#glassG)" />
      {floors.map((k) => {
        const fy = GY - (k + 1) * FLOOR;
        return (
          <g key={k}>
            {Array.from({ length: cols }).map((_, cI) => {
              const lit = hash(k, cI) > 0.45;
              const who = hash(cI, k) > 0.7;
              const x = TX0 + cI * cw;
              const shocked = Math.abs(k - nearFloor) <= 1 && who;
              return (
                <g key={cI}>
                  {lit && <rect x={x + 3} y={fy + 6} width={cw - 6} height={FLOOR - 14} fill="#ffe3a3" opacity={0.55} />}
                  {lit && who && (
                    <g transform={`translate(${x + cw / 2} ${fy + FLOOR - 10})`}>
                      <rect x={-9} y={-6} width={18} height={6} fill="#5a4a3a" />
                      <rect x={6} y={-16} width={9} height={7} fill="#bde0fe" />
                      <path d="M -7 -6 Q -7 -18 0 -18 Q 7 -18 7 -6 Z" fill="#3d3550" />
                      <circle cx={0} cy={shocked ? -24 : -22} r={4.5} fill="#3d3550" />
                      {shocked && <text x={8} y={-26} fontFamily="Inter" fontWeight={900} fontSize={12} fill={RED}>!?</text>}
                    </g>
                  )}
                  <rect x={x} y={fy} width={2} height={FLOOR} fill="#2f405a" />
                </g>
              );
            })}
            <rect x={TX0} y={fy + FLOOR - 6} width={TX1 - TX0} height={6} fill="#2a3a52" />
            <rect x={TX0 + ((((fy * 0.7 + f * 0.5) % 480) + 480) % 480)} y={fy} width={40} height={FLOOR} fill="#fff" opacity={0.08} />
          </g>
        );
      })}
      <rect x={TX0} y={TOWER_TOP} width={6} height={GY - TOWER_TOP} fill="#2a3a52" />
      <rect x={TX1 - 6} y={TOWER_TOP} width={6} height={GY - TOWER_TOP} fill="#2a3a52" />
      {/* roof: parapet, plant room, water tank, antenna with a red light */}
      <rect x={TX0 - 6} y={TOWER_TOP - 24} width={TX1 - TX0 + 12} height={24} fill="#3a4a62" />
      <rect x={TX0 + 60} y={TOWER_TOP - 84} width={150} height={60} fill="#56647c" />
      {[0, 1, 2].map((q) => <rect key={q} x={TX0 + 72 + q * 46} y={TOWER_TOP - 72} width={30} height={20} fill="#3a4a62" />)}
      <rect x={TX1 - 170} y={TOWER_TOP - 96} width={70} height={60} rx={6} fill="#7a6a5a" />
      <rect x={TX1 - 175} y={TOWER_TOP - 40} width={80} height={16} fill="#4a3a2a" />
      <rect x={TX1 - 60} y={TOWER_TOP - 260} width={6} height={236} fill="#8d8f9c" />
      <circle cx={TX1 - 57} cy={TOWER_TOP - 262} r={6} fill="#ff3b3b" opacity={0.5 + 0.5 * Math.sin(f / 8)} />
      <text x={TX0 + 260} y={TOWER_TOP + 44} fontFamily="Inter" fontWeight={900} fontSize={34} fill="#fff" opacity={0.85}>60</text>
    </g>
  );
};

export const TowerJump: React.FC<{ d: number; vw?: number; vh?: number; zk?: number }> = ({ d, vw = 1920, vh = 1080, zk = 1 }) => {
  const f = useCurrentFrame();
  const u = f / d;
  const launch = 0.14;
  const apex = 0.86;
  const tau = interpolate(u, [launch, apex], [0, 1], ease);
  const H = (60 * FLOOR + 70) * (1 - (1 - tau) * (1 - tau)); // ballistic: fast off the ground, slowing to the apex
  const vel = 2 * (1 - tau);
  const feetY = GY - H;
  const bx = 960 + interpolate(u, [apex - 0.05, 1], [0, 90], ease);
  const z = zk * (u < launch ? 3.9 : interpolate(u, [launch, launch + 0.1, apex - 0.1, 1], [3.9, 3.4, 3.4, 3.2], ease));
  const cy = feetY + 15;
  const cx = interpolate(u, [apex - 0.1, 1], [960, 1020], ease);
  const y0 = cy - vh / 2 / z;
  const y1 = cy + vh / 2 / z;
  const k = PXM / SCALE;
  const crouch = u < launch;
  const nearFloor = Math.floor(H / FLOOR);
  const boom = interpolate(u, [launch, launch + 0.08], [0, 1], ease);
  const nb: [number, number, number, string][] = [[60, 640, 34, "#6d6a8a"], [1290, 1760, 42, "#5d5a7a"], [-500, 40, 22, "#7d7a96"], [1800, 2400, 28, "#7d7a96"]];
  return (
    <g transform={`translate(${vw / 2 - cx * z} ${vh / 2 - cy * z}) scale(${z})`}>
      <defs>
        <linearGradient id="olyCity" gradientUnits="userSpaceOnUse" x1="0" y1={TOWER_TOP - 900} x2="0" y2={GY}>
          <stop offset="0" stopColor="#2b2350" />
          <stop offset="0.35" stopColor="#6d4a7a" />
          <stop offset="0.7" stopColor="#d77a61" />
          <stop offset="1" stopColor="#f9c784" />
        </linearGradient>
      </defs>
      <rect x={-1000} y={TOWER_TOP - 1500} width={4000} height={GY - TOWER_TOP + 2500} fill="url(#olyCity)" />
      {/* neighbouring towers, lower than ours: their roofs drop away as he climbs */}
      {nb.map(([a0, a1, fl, col], i) => {
        const tp = GY - fl * FLOOR;
        return (
          <g key={i}>
            <rect x={a0} y={tp} width={a1 - a0} height={GY - tp} fill={col} />
            {Array.from({ length: fl }).map((_, r) => { const yy = tp + r * FLOOR; if (yy < y0 - 80 || yy > y1 + 80) return null; return <rect key={r} x={a0 + 10} y={yy + 14} width={a1 - a0 - 20} height={18} fill="#ffe3a3" opacity={hash(i, r) > 0.4 ? 0.45 : 0.12} />; })}
            <rect x={a0 - 4} y={tp - 10} width={a1 - a0 + 8} height={10} fill="#3d3550" />
          </g>
        );
      })}
      {/* street level: road, cars, lamps, tiny onlookers */}
      <rect x={-1000} y={GY} width={4000} height={300} fill="#4a4458" />
      <rect x={-1000} y={GY} width={4000} height={8} fill="#8d86a0" />
      {([[800, "#e63946"], [1150, "#3a86ff"], [1650, "#f4a261"]] as [number, string][]).map(([cxx, col], i) => (
        <g key={i} transform={`translate(${cxx} ${GY})`}>
          <rect x={-45} y={-26} width={90} height={18} rx={6} fill={col} />
          <rect x={-26} y={-38} width={50} height={14} rx={5} fill={col} />
          <circle cx={-26} cy={-6} r={7} fill="#23252b" />
          <circle cx={26} cy={-6} r={7} fill="#23252b" />
        </g>
      ))}
      {[700, 1240].map((lx) => <g key={lx}><rect x={lx} y={GY - 90} width={4} height={90} fill="#3a3150" /><circle cx={lx + 2} cy={GY - 92} r={6} fill="#fff6d6" /></g>)}
      {[880, 905, 1030, 1052].map((px, i) => (
        <g key={i} transform={`translate(${px} ${GY})`}>
          <rect x={-4} y={-30} width={8} height={18} rx={3} fill={["#f28482", "#4fb3a3", "#e9c46a", "#6d597a"][i]} />
          <circle cx={0} cy={-35} r={4.5} fill="#c98a62" />
          <rect x={-3} y={-12} width={6} height={12} fill="#3d3550" />
          {!crouch && <text x={-3} y={-44} fontFamily="Inter" fontWeight={900} fontSize={12} fill="#fff">!</text>}
        </g>
      ))}
      <Skyscraper y0={y0} y1={y1} nearFloor={crouch ? -9 : nearFloor} />
      {/* launch crater and shockwave */}
      {!crouch && (
        <g>
          {[-1, 1].map((sd) => <path key={sd} d={`M ${960 + sd * 6} ${GY + 2} l ${sd * 30} 6 l ${sd * 16} -4 m ${-sd * 26} 4 l ${sd * 10} 10`} fill="none" stroke="#2a2533" strokeWidth={2.5} />)}
          <ellipse cx={960} cy={GY + 2} rx={20 + boom * 140} ry={4 + boom * 16} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - boom} />
          {[0, 1, 2, 3, 4].map((q) => <circle key={q} cx={960 + (q - 2) * 22 * (0.5 + boom)} cy={GY - 6 - boom * 20} r={6 + boom * 10} fill="#d9c6b0" opacity={0.6 * (1 - boom)} />)}
        </g>
      )}
      {/* a cloud layer around 120 m, and a flock of birds lower down */}
      {[[700, GY - 2400, 260], [1150, GY - 2440, 200], [880, GY - 2470, 180]].map(([cxx, cyy, r], i) => (
        <g key={i} opacity={0.85}>
          <ellipse cx={cxx + Math.sin(f / 40 + i) * 10} cy={cyy} rx={r} ry={r * 0.28} fill="#fff4ea" />
          <ellipse cx={cxx - r * 0.3} cy={cyy - r * 0.15} rx={r * 0.5} ry={r * 0.3} fill="#fff4ea" />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((q) => { const bxx = 1100 + q * 26 - f * 0.6; const byy = GY - 1500 + (q % 2) * 12; return <path key={q} d={`M ${bxx - 7} ${byy} q 7 -6 7 0 q 0 -6 7 0`} fill="none" stroke="#2b2350" strokeWidth={2} />; })}
      {/* the pigeon on the parapet (true size ~0.3 m) */}
      <g transform={`translate(900 ${TOWER_TOP - 24})`}>
        <g transform="scale(0.07)"><Pigeon x={0} y={0} shock={u > apex - 0.08} /></g>
        {u > apex - 0.08 && <text x={-2} y={-14} fontFamily="Inter" fontWeight={900} fontSize={11} fill="#fff">!?</text>}
      </g>
      {/* motion lines under him while he rockets up */}
      {!crouch && vel > 0.2 && [-10, 0, 10].map((dx, q) => <rect key={q} x={bx + dx - 1} y={feetY + 6 + q * 6} width={2} height={30 * vel + q * 6} fill="#fff" opacity={0.7} />)}
      {/* the gym bro: squat, then arms crossed all the way up */}
      <g transform={`translate(${bx} ${feetY}) scale(${k}) translate(0 ${-GROUND})`}>
        {crouch ? <FlatBro x={0} pose="lift" lift={0} barH={0.5} strain={1} /> : <FlatBro x={0} pose="cross" />}
      </g>
    </g>
  );
};

/* ---------------- round 4 ---------------- */

/** Bite sensor in the gym bro's teeth, cabled to the machine. */
export const Sensor: React.FC<{ x: number }> = ({ x }) => {
  const my = GY - 1.72 * SCALE;
  return (
    <g>
      <path d={`M ${x} ${my + 8} C ${x + 200} ${my + 80} ${x + 300} 760 1120 720`} fill="none" stroke="#343a40" strokeWidth={8} />
      <rect x={x - 22} y={my - 6} width={44} height={16} rx={6} fill="#ffd36e" />
    </g>
  );
};

export const Steak: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={20} rx={150} ry={40} fill="#fff" />
    <path d="M -100 0 Q -110 -60 -20 -60 Q 90 -70 100 -10 Q 100 30 20 30 Q -90 40 -100 0 Z" fill="#9c3d2c" />
    <path d="M -60 -20 Q 0 -40 60 -20" fill="none" stroke="#f1d2a8" strokeWidth={8} />
    <path d="M 70 -40 a 22 22 0 0 0 30 30" fill="#fff" />
  </g>
);

const River: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#9ad1d4" />
      <path d="M -200 420 Q 400 380 900 420 Q 1400 450 2200 400 L 2200 560 L -200 560 Z" fill="#6a994e" />
      {[[200, 410], [700, 400], [1500, 390]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} q 60 -90 120 0 Z`} fill="#386641" />)}
      <rect x={-200} y={540} width={2400} height={900} fill="#2a9d8f" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={((i * 230 + f * 2) % 2400) - 200} y={600 + (i % 4) * 90} width={140} height={8} rx={4} fill="#a8dadc" opacity={0.5} />)}
    </g>
  );
};

/* ---------------- bonus round ---------------- */

/** Acacia shade tree with resting animals. */
export const ShadeTree: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <ellipse cx={0} cy={GY + 10} rx={520} ry={40} fill="#5c3d28" opacity={0.35} />
    <rect x={-22} y={GY - 520} width={44} height={520} fill="#7a4a3a" />
    <path d={`M -10 ${GY - 400} L -160 ${GY - 560} M 10 ${GY - 420} L 170 ${GY - 580}`} stroke="#7a4a3a" strokeWidth={22} strokeLinecap="round" />
    <path d={`M -480 ${GY - 560} Q 0 ${GY - 760} 480 ${GY - 560} Q 0 ${GY - 500} -480 ${GY - 560} Z`} fill="#6a8f3a" />
  </g>
);

/** Strike-through list item (screen space). */
const Strike: React.FC<{ x: number; y: number; text: string; at: number }> = ({ x, y, text, at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at + 8, at + 20], [0, 1], ease);
  const w = text.length * 40;
  return (
    <g opacity={interpolate(f, [at, at + 6], [0, 1], ease)}>
      <rect x={x - 24} y={y - 62} width={w + 48} height={84} rx={18} fill="#14101f" opacity={0.6} />
      <text x={x} y={y} fontFamily="Inter" fontWeight={900} fontSize={60} fill="#fff">{text}</text>
      <rect x={x - 10} y={y - 26} width={(w + 20) * p} height={10} rx={5} fill={RED} />
    </g>
  );
};

/** Bench seen from the front; seat at hip height of the seated gym bro. */
const Bench: React.FC = () => {
  const top = GY - 0.6 * SCALE;
  return (
    <g>
      <rect x={700} y={top - 120} width={520} height={22} rx={8} fill="#6b4530" />
      <rect x={720} y={top - 100} width={18} height={100} fill="#5a3a28" />
      <rect x={1182} y={top - 100} width={18} height={100} fill="#5a3a28" />
      <rect x={700} y={top} width={520} height={28} rx={8} fill="#8a5a3c" />
      <rect x={724} y={top + 28} width={22} height={0.6 * SCALE - 28} fill="#6b4530" />
      <rect x={1174} y={top + 28} width={22} height={0.6 * SCALE - 28} fill="#6b4530" />
    </g>
  );
};

/* ---------------- scenes ---------------- */

const SAV = c(540, 1200, 1); // FlatSavanna (portrait world) framed in landscape: ground at screen y 900

export const SCENES: Shot[][] = [
  // 0 Welcome to the Animal Olympics.
  [
    {
      cam: c(960, 560, 1.12),
      to: c(960, 540, 1),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const grow = interpolate(f, [0, d * 0.95], [0, 1], { ...ease, easing: Easing.in(Easing.quad) });
        return (
          <Scene>
            <Stadium />
            <Fireworks />
            <Gorilla x={560} y={GY} pose="flex" shades chain grow={grow} />
            <Penguin x={960} s={1.05} tpose grow={grow} />
            <KangarooFlex x={1360} y={GY} shades grow={grow} />
            <PumpSparks pts={[[330, 450], [790, 450], [860, 690], [1060, 690], [1240, 500], [1480, 500]]} grow={grow} />
          </Scene>
        );
      },
      overlay: () => (<LOver><Tag x={960} y={200} text="THE ANIMAL OLYMPICS" at={4} size={92} /></LOver>),
    },
  ],
  // 1 Humans versus animals, to settle one question: are we really the kings of the animal kingdom?
  [
    {
      cam: CAM,
      to: c(960, 540, 1.04),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const { fps } = useVideoConfig();
        const pop = spring({ frame: f - 10, fps, config: { damping: 9 } });
        const crown = spring({ frame: f - Math.round(d * 0.55), fps, config: { damping: 10 } });
        return (
          <Scene>
            <rect x={-200} y={-200} width={2400} height={1500} fill="#2a9d8f" />
            <path d="M 1060 -200 L 2200 -200 L 2200 1300 L 860 1300 Z" fill="#e9a23b" />
            <rect x={-200} y={GY} width={2400} height={400} fill="#14101f" opacity={0.25} />
            <Bro x={470} />
            <Gorilla x={1390} y={GY} pose="flex" shades grow={interpolate(f, [d * 0.1, d], [0, 1], ease)} />
            <KangarooFlex x={1720} y={GY} s={0.95} shades grow={interpolate(f, [d * 0.1, d], [0, 1], ease)} />
            <g transform={`translate(960 470) scale(${pop}) rotate(-6)`}>
              <circle r={120} fill="#14101f" />
              <text x={0} y={42} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={130} fill="#ffd36e">VS</text>
            </g>
            <g transform={`translate(960 ${300 - (1 - crown) * 400}) scale(${0.6 + 0.4 * crown})`} opacity={crown > 0.01 ? 1 : 0}>
              <path d="M -90 40 L -110 -60 L -50 -10 L 0 -80 L 50 -10 L 110 -60 L 90 40 Z" fill="#ffd36e" stroke="#14101f" strokeWidth={8} strokeLinejoin="round" />
              {[-60, 0, 60].map((cx) => <circle key={cx} cx={cx} cy={18} r={10} fill={RED} />)}
              <text x={0} y={-100} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={90} fill="#fff" stroke="#14101f" strokeWidth={8} paintOrder="stroke">?</text>
            </g>
          </Scene>
        );
      },
      overlay: ({ d }) => (<LOver><Tag x={420} y={150} text="TEAM HUMAN" at={4} size={64} color="#fff" ink="#2a9d8f" rot={-3} /><Tag x={1500} y={150} text="TEAM ANIMAL" at={14} size={64} color="#fff" ink="#c77d16" rot={3} /><Tag x={950} y={720} text="WHO IS THE REAL KING?" at={Math.round(d * 0.6)} size={46} /></LOver>),
    },
  ],
  // 2 Five events. One human. And a whole stadium of animals...
  [
    {
      w: 0.55,
      cam: CAM,
      draw: () => (<Scene><Stadium mood={0.5} /></Scene>),
      overlay: ({ d }) => {
        const f = useCurrentFrame();
        const ks: IconKind[] = ["lift", "run", "jump", "bite", "water"];
        return (
          <LOver>
            <Tag x={960} y={170} text="5 EVENTS" at={2} size={80} />
            {ks.map((k, i) => {
              const p = spring({ frame: f - 8 - i * 5, fps: 60, config: { damping: 12 } });
              return (
                <g key={k} transform={`translate(${480 + i * 240} 470) scale(${p})`}>
                  <circle r={100} fill="#fff" />
                  <g transform="scale(0.75)"><Icon k={k} /></g>
                </g>
              );
            })}
            <Tag x={960} y={740} text="1 HUMAN" at={Math.round(d * 0.6)} size={70} color={TEAL} ink="#fff" />
          </LOver>
        );
      },
    },
    {
      w: 0.45,
      cam: c(700, 430, 2.1),
      to: c(760, 430, 2.2),
      draw: () => {
        const f = useCurrentFrame();
        const wave = (x: number) => Math.max(0, Math.sin(f / 6 - x / 120)) * 30;
        return (
          <Scene>
            <Stadium mood={1.4} />
            {/* foam fingers and a sign */}
            {[480, 640, 900].map((x) => (
              <g key={x} transform={`translate(${x} ${300 - wave(x)})`}>
                <rect x={-14} y={0} width={28} height={70} rx={10} fill="#ffd36e" />
                <rect x={-26} y={40} width={52} height={60} rx={14} fill="#ffd36e" />
                <text x={0} y={80} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={22} fill={DUSK}>#1</text>
              </g>
            ))}
            <g transform={`translate(760 ${250 + Math.sin(f / 8) * 6}) rotate(-4)`}>
              <rect x={-6} y={30} width={12} height={120} fill="#8a5a3c" />
              <rect x={-150} y={-40} width={300} height={80} rx={8} fill="#fff" />
              <text x={0} y={14} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill={RED}>WE ALREADY WON</text>
            </g>
          </Scene>
        );
      },
    },
  ],
  // 3 Representing Team Human: one gym bro, with a lot of confidence and a gold chain.
  [
    {
      cam: c(960, 640, 1.4),
      to: c(960, 640, 1.5),
      draw: () => {
        const f = useCurrentFrame();
        const tw = Math.abs(Math.sin(f / 6));
        return (
          <Scene>
            <Stadium mood={0.8} />
            <path d="M 900 -100 L 640 900 L 1280 900 Z" fill="#ffe8b0" opacity={0.14} />
            <ellipse cx={960} cy={900} rx={300} ry={36} fill="#ffe8b0" opacity={0.35} />
            <Bro x={960} />
            <Boos />
            <g transform={`translate(1000 ${GY - 1.52 * SCALE}) scale(${0.6 + tw * 0.6})`}>
              <path d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" fill="#fff6c8" />
            </g>
          </Scene>
        );
      },
      overlay: ({ d }) => (<LOver><Tag x={430} y={240} text="TEAM HUMAN" at={4} size={72} color={TEAL} ink="#fff" rot={-4} /><Tag x={1450} y={660} text="GOLD CHAIN" at={Math.round(d * 0.7)} size={44} rot={-4} /></LOver>),
    },
  ],
  // 4 Let's see how long that confidence lasts.
  [
    {
      cam: c(960, GY - 1.72 * SCALE, 2.4),
      to: c(960, GY - 1.74 * SCALE, 2.6),
      draw: () => (<Scene><Stadium mood={0.8} /><Bro x={960} /></Scene>),
      overlay: () => {
        const f = useCurrentFrame();
        const glow = 0.5 + 0.5 * Math.sin(f / 7);
        const sweep = ((f * 12) % 900) - 150;
        return (
          <LOver>
            <defs>
              <filter id="confGlow" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="10" /></filter>
              <clipPath id="confBar"><rect x={830} y={88} width={600} height={50} rx={25} /></clipPath>
            </defs>
            <rect x={460} y={60} width={1000} height={110} rx={24} fill="#14101f" opacity={0.75} />
            <text x={500} y={130} fontFamily="Inter" fontWeight={900} fontSize={44} fill="#fff">CONFIDENCE</text>
            <rect x={820} y={80} width={620} height={66} rx={33} fill="#ffd36e" opacity={0.35 + 0.45 * glow} filter="url(#confGlow)" />
            <rect x={830} y={88} width={600} height={50} rx={25} fill={TEAL} />
            <g clipPath="url(#confBar)"><rect x={830 + sweep} y={70} width={90} height={90} fill="#fff" opacity={0.35} transform={`skewX(-20)`} /></g>
            <text x={1130} y={126} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill="#fff">100%</text>
          </LOver>
        );
      },
    },
  ],
  // 5 The rules are simple. Every event is judged with real science. No tricks.
  [
    {
      cam: c(960, 600, 1.15),
      to: c(960, 590, 1.25),
      draw: () => (<Scene><Stadium /><Penguin x={900} s={1.6} whistle card="SCIENCE" /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={960} y={140} text="REAL SCIENCE" at={Math.round(d * 0.35)} size={72} /><Tag x={1500} y={330} text="NO TRICKS" at={Math.round(d * 0.8)} size={56} color={RED} ink="#fff" rot={6} /></LOver>),
    },
  ],
  // 6 Round one. Strength.
  [roundShot("ROUND 1", "STRENGTH", "lift")],
  // 7 The gym bro deadlifts 2.5x his body weight. That's elite. The crowd is not impressed.
  [
    {
      cam: c(1120, 640, 1.12),
      to: c(1120, 640, 1.18),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const t = interpolate(f, [d * 0.08, d * 0.35], [0, 1], { ...ease, easing: (u: number) => u * u * (3 - 2 * u) });
        const barH = 0.225 + (0.84 - 0.225) * t;
        const shake = t > 0 && t < 1 ? Math.sin(f * 2.4) * 2.5 : 0;
        return (
          <Scene>
            <Stadium mood={0} />
            {/* lifting platform on the infield */}
            <rect x={960 - 1.5 * SCALE} y={GY - 6} width={3 * SCALE} height={34} rx={6} fill="#8a5a3c" />
            <rect x={960 - 0.65 * SCALE} y={GY - 6} width={1.3 * SCALE} height={34} fill="#a36d49" />
            <Sh x={960} w={0.9 * SCALE} y={GY - 6} />
            <g transform={`translate(${shake} -6)`}>
              <Bro x={960} pose="lift" lift={t} barH={barH} strain={t < 1 ? 1 : 0.4}>
                <Barbell x={960} y={GROUND - barH * SCALE} />
              </Bro>
            </g>
            <Judges x={1640} y={GY + 40} at={Math.round(d * 0.72)} s={0.8} />
            <Boos text="MEH" from={Math.round(d * 0.7)} />
          </Scene>
        );
      },
      overlay: ({ d }) => (<LOver><Tag x={700} y={140} text="2.5x BODY WEIGHT" at={Math.round(d * 0.3)} size={64} /><Tag x={1180} y={250} text="ELITE" at={Math.round(d * 0.45)} size={56} color={TEAL} ink="#fff" rot={-4} /></LOver>),
    },
  ],
  // 8 Because his opponent is a dung beetle.
  [
    { w: 0.45, cam: CAM, to: c(960, 540, 1.06), shake: 7, sfx: { file: "alarm.wav", vol: 0.18 }, draw: ({ d }) => (<Scene><LBossWarning d={d} /></Scene>) },
    { w: 0.55, cam: c(960, 560, 1.05), to: c(980, 600, 1.15), shake: 14, sfx: { file: "boom.wav", vol: 0.3 }, draw: ({ d }) => (<Scene><LBossReveal d={d} /></Scene>), overlay: ({ d }) => <LBossBar d={d} /> },
  ],
  // 9 In lab tests, a dung beetle pulled over 1,000x its weight. ...like dragging fifteen elephants.
  [
    { w: 0.42, cam: c(900, 640, 1), to: c(960, 650, 1.08), draw: ({ d }) => (<Scene><BeetlePull d={d} /></Scene>), overlay: () => (<LOver><Tag x={960} y={140} text="1,141x ITS WEIGHT" at={8} size={72} /></LOver>) },
    {
      w: 0.58,
      cam: c(430, 1230, 1),
      to: c(460, 1220, 1.06),
      draw: ({ d }) => (<Scene><FlatSavanna /><FifteenElephants d={d} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={960} y={140} text="= 15 ELEPHANTS" at={Math.round(d * 0.5)} size={72} /><Tag x={960} y={260} text="91 TONNES" at={Math.round(d * 0.7)} size={52} color="#fff" /></LOver>),
    },
  ],
  // 10 And the beetle isn't even showing off. Males get this strong by shoving rivals out of narrow tunnels.
  [
    {
      cam: c(560, 860, 1.05),
      to: c(600, 900, 1.12),
      draw: ({ d }) => (<Scene><TunnelFight d={d} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={960} y={120} text="TUNNEL FIGHTS" at={Math.round(d * 0.45)} size={64} /></LOver>),
    },
  ],
  // 11 Animals, one. Humans, zero.
  [scoreShot(1, 0, 1)],
  // 12 Round two. Speed.
  [roundShot("ROUND 2", "SPEED", "run")],
  // 13 Fastest human ~44 km/h. Chihuahua ~24. Easy win.
  [
    {
      w: 0.5,
      cam: c(1000, 640, 1.35),
      draw: () => (<Scene><Race xs={{ bro: () => 1000 }} /></Scene>),
      overlay: () => (<LOver><Tag x={560} y={140} text="HUMAN RECORD: 44 KM/H" at={10} size={60} color={TEAL} ink="#fff" /></LOver>),
    },
    {
      w: 0.5,
      cam: c(1000, 610, 1.3),
      draw: () => (<Scene><Race xs={{ bro: (f) => 1150 + f * 0.6, dog: (f) => 1000 - f * 2.2 }} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={760} y={140} text="CHIHUAHUA: 24 KM/H" at={6} size={60} /><Tag x={520} y={300} text="EASY WIN" at={Math.round(d * 0.65)} size={56} color={TEAL} ink="#fff" rot={-5} /></LOver>),
    },
  ],
  // 14 In lane three, a T-Rex... maybe 20 to 30 km/h, because it was simply too heavy to sprint.
  [
    {
      w: 0.4,
      cam: CAM,
      shake: 6,
      draw: () => (<Scene><Race xs={{ rex: (f) => 760 - f * 0.5, bro: () => 1500 }} /></Scene>),
      overlay: () => (<LOver><Tag x={960} y={140} text="LANE 3: T-REX" at={6} size={64} color="#5e8c61" ink="#fff" /></LOver>),
    },
    {
      w: 0.6,
      cam: c(980, 80, 0.5),
      to: c(980, 100, 0.54),
      draw: () => (<Scene><Race xs={{ rex: (f) => 700 - f * 0.4, bro: (f) => 1500 + f * 0.4 }} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={1500} y={300} text="20-30 KM/H" at={8} size={60} /><Tag x={1500} y={420} text="~8 TONNES" at={Math.round(d * 0.55)} size={52} color={RED} ink="#fff" /></LOver>),
    },
  ],
  // 15 In lane four, grandma, on a mobility scooter doing thirteen.
  [
    {
      cam: c(880, 560, 1.6),
      to: c(860, 560, 1.7),
      draw: () => (<Scene><Race xs={{ gran: (f) => 900 - f * 0.4 }} /></Scene>),
      overlay: () => (<LOver><Tag x={960} y={130} text="GRANDMA: 13 KM/H" at={10} size={64} color="#f28482" ink="#fff" /></LOver>),
    },
  ],
  // 16 The gym bro is winning. Then lane five finally shows up.
  [
    {
      w: 0.55,
      cam: c(960, 420, 0.62),
      draw: () => (<Scene><Race xs={{ bro: () => 1700, dog: (f) => 1150 - f * 1.5, gran: (f) => 700 - f * 1.6, rex: (f) => 300 - f * 1.2 }} /></Scene>),
      overlay: () => (<LOver><Tag x={1500} y={150} text="LEADING!" at={6} size={64} color={TEAL} ink="#fff" rot={-4} /></LOver>),
    },
    {
      w: 0.45,
      cam: c(960, 560, 1.1),
      shake: 10,
      draw: () => (<Scene><Race xs={{ cat: (f) => -500 + f * 16, bro: () => 1500 }} catBlur /></Scene>),
      overlay: () => (<LOver><Tag x={760} y={150} text="LANE 5" at={20} size={64} color="#e9b44c" /></LOver>),
    },
  ],
  // 17 A cheetah. Over ninety km/h. More than twice as fast as any human.
  [
    {
      cam: c(960, 560, 1),
      to: c(1000, 560, 1.05),
      draw: () => (<Scene><Race scroll={40} xs={{ cat: (f) => 300 + f * 4.5, bro: (f) => 1300 - f * 2.2 }} catBlur /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={960} y={140} text="CHEETAH: 90+ KM/H" at={8} size={66} color="#e9b44c" /><Tag x={960} y={265} text="2x ANY HUMAN" at={Math.round(d * 0.55)} size={52} color="#fff" /></LOver>),
    },
  ],
  // 18 It can only hold that speed for a few hundred meters. But that's all it needs.
  [
    {
      cam: c(1150, 600, 1.25),
      to: c(1150, 600, 1.32),
      draw: () => (<Scene><Race scroll={0} finish={1000} catRest xs={{ cat: () => 1450, bro: (f) => -200 + f * 4 }} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={1300} y={150} text="TOP SPEED: ~300 M" at={8} size={60} /><Tag x={1300} y={270} text="STILL WINS" at={Math.round(d * 0.6)} size={52} color="#e9b44c" rot={-4} /></LOver>),
    },
  ],
  // 19 Animals, two. Humans, zero.
  [scoreShot(2, 0, 2)],
  // 20 Round three. Jumping.
  [roundShot("ROUND 3", "JUMPING", "jump")],
  // 21 High jump record 2.45 m. A kangaroo can clear about three.
  [
    {
      w: 0.45,
      cam: c(1010, 520, 0.9),
      draw: () => (<Scene><Stadium /><HighJumpBar x={1010} h={2.45} label="2.45 M" /><OnGround><FlatBro x={560} /></OnGround></Scene>),
      overlay: () => (<LOver><Tag x={960} y={120} text="HUMAN RECORD: 2.45 M" at={8} size={62} color={TEAL} ink="#fff" /></LOver>),
    },
    {
      w: 0.55,
      cam: c(1010, 320, 0.62),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const air = interpolate(f, [d * 0.2, d * 0.75], [0, 1], ease);
        const x = interpolate(f, [d * 0.2, d * 0.75], [560, 1460], ease);
        return (<Scene><Stadium /><HighJumpBar x={1010} h={3} label="3 M" /><Kangaroo2 x={f < d * 0.2 ? 560 : x} y={GY} air={f < d * 0.2 ? 0 : air} h={3.25} /></Scene>);
      },
      overlay: () => (<LOver><Tag x={960} y={120} text="KANGAROO: ~3 M" at={8} size={62} color="#b07d52" ink="#fff" /></LOver>),
    },
  ],
  // 22 The gym bro takes his run-up, jumps, and knocks the bar down.
  [
    {
      cam: c(1000, 500, 0.85),
      draw: ({ d }) => (<Scene><BroJump d={d} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={1400} y={170} text="BAR: DOWN" at={Math.round(d * 0.72)} size={64} color={RED} ink="#fff" rot={6} /></LOver>),
    },
  ],
  // 23 But the champion of this round is smaller than a grain of rice.
  [
    {
      cam: CAM,
      to: c(960, 560, 1.08),
      draw: () => (<Scene><RiceTable><Rice x={1280} /><g transform={`translate(620 ${GY - 40})`}><Flea s={2.4} /></g></RiceTable></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={620} y={430} text="FLEA ~2 MM" at={8} size={50} color="#7a3b22" ink="#fff" /><Tag x={1280} y={560} text="RICE ~6 MM" at={Math.round(d * 0.4)} size={50} color="#fff" /></LOver>),
    },
  ],
  // 24 A flea can jump ~100x its own height. ...you'd jump over a sixty-story building.
  [
    {
      w: 0.38,
      cam: c(960, 400, 1),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const t = interpolate(f, [d * 0.15, d * 0.85], [0, 1], ease);
        const y = GY - 40 - Math.sin(t * Math.PI) * 1100;
        const x = 620 + t * 700;
        return (
          <Scene>
            <RiceTable>
              <Rice x={1500} />
              <path d={`M 620 ${GY - 40} Q 970 ${GY - 2300} 1320 ${GY - 40}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="16 16" opacity={0.7} />
              <g transform={`translate(${x} ${y})`}><Flea s={2.4} crouch={t === 0 ? 1 : 0} /></g>
            </RiceTable>
          </Scene>
        );
      },
      overlay: () => (<LOver><Tag x={960} y={120} text="100x ITS HEIGHT" at={8} size={66} /></LOver>),
    },
    {
      w: 0.62,
      cam: CAM,
      to: CAM,
      draw: ({ d }) => (<Scene><TowerJump d={d} /></Scene>),
      overlay: ({ d }) => {
        const f = useCurrentFrame();
        const tau = interpolate(f / d, [0.14, 0.86], [0, 1], ease);
        const floor = Math.min(60, Math.floor(60 * (1 - (1 - tau) * (1 - tau))));
        return (
          <LOver>
            <rect x={1500} y={60} width={340} height={110} rx={20} fill="#14101f" opacity={0.8} />
            <text x={1530} y={102} fontFamily="Inter" fontWeight={900} fontSize={28} fill="#ffd36e">FLOOR</text>
            <text x={1530} y={155} fontFamily="Courier New" fontWeight={900} fontSize={54} fill="#fff">{`${String(floor).padStart(2, "0")} / 60`}</text>
            <Tag x={760} y={130} text="60 STORIES" at={Math.round(d * 0.8)} size={70} />
          </LOver>
        );
      },
    },
  ],
  // 25 Its secret is a catapult in its legs... releases it in about a thousandth of a second.
  [
    {
      w: 0.55,
      cam: c(700, 640, 1.6),
      to: c(700, 640, 1.75),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const load = interpolate(f, [10, d * 0.8], [0, 1], ease);
        return (
          <Scene>
            <RiceTable>
              <g transform={`translate(700 ${GY - 40})`}><Flea s={3.2} crouch={load} /></g>
              {/* the resilin pad at the top of the hind leg glows as it loads */}
              <circle cx={700 - 24 * 3.2} cy={GY - 40 - 26 * 3.2} r={22 + load * 26} fill="#ffd36e" opacity={0.25 + load * 0.45} filter="url(#fsBlur)" />
              <circle cx={700 - 24 * 3.2} cy={GY - 40 - 26 * 3.2} r={12 + load * 6} fill="#ffe8a3" />
            </RiceTable>
          </Scene>
        );
      },
      overlay: ({ d }) => {
        const f = useCurrentFrame();
        const load = interpolate(f, [10, d * 0.8], [0, 1], ease);
        return (
          <LOver>
            <Tag x={960} y={120} text="SPRING-LOADED LEGS" at={6} size={62} />
            <rect x={1640} y={300} width={60} height={400} rx={30} fill="#ffffff55" />
            <rect x={1640} y={300 + 400 * (1 - load)} width={60} height={400 * load} rx={30} fill="#ffd36e" />
            <text x={1670} y={760} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill={DUSK}>ENERGY</text>
          </LOver>
        );
      },
    },
    {
      w: 0.45,
      cam: c(700, 640, 1.6),
      shake: 12,
      draw: () => {
        const f = useCurrentFrame();
        return (
          <Scene>
            <RiceTable>
              <rect x={660} y={-1400} width={80} height={2240} fill="#fff" opacity={interpolate(f, [0, 30], [0.8, 0], ease)} />
              {[0, 1, 2].map((k) => <rect key={`st${k}`} x={690 + k * 14} y={-600} width={6} height={1400} rx={3} fill="#fff" opacity={interpolate(f, [10, 60], [0.9, 0.3], ease)} />)}
              <g transform={`translate(${740 + f * 1.2} ${Math.max(430, 860 - f * 16)}) rotate(-50)`}><Flea s={1.4} /></g>
              <text x={820} y={GY - 160} fontFamily="Inter" fontWeight={900} fontSize={70} fill="#7a3b22" opacity={interpolate(f, [0, 40], [1, 0], ease)}>BOING!</text>
              {[0, 1, 2, 3].map((k) => <circle key={k} cx={680 + k * 14} cy={GY - 44} r={8 + f * 0.4} fill="#a37b5c" opacity={interpolate(f, [0, 40], [0.7, 0], ease)} />)}
            </RiceTable>
          </Scene>
        );
      },
      overlay: () => (<LOver><Tag x={960} y={120} text="RELEASE: 0.001 SECONDS" at={4} size={62} color={RED} ink="#fff" /></LOver>),
    },
  ],
  // 26 Animals, three. Humans, zero.
  [scoreShot(3, 0, 3)],
  // 27 Round four. Bite.
  [roundShot("ROUND 4", "BITE", "bite")],
  // 28 Welcome to the Bite-O-Meter. The gym bro bites down with about 700 N. Enough for a steak.
  [
    {
      cam: CAM,
      to: c(980, 540, 1.05),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const n = interpolate(f, [d * 0.35, d * 0.6], [0, 700], ease);
        return (<Scene><BiteLab n={n} /><Bro x={680} stage={3} /><Sensor x={680} /></Scene>);
      },
      overlay: ({ d }) => (<LOver><Tag x={680} y={120} text="BITE-O-METER" at={6} size={60} /><Tag x={1380} y={980 - 860} text="700 N" at={Math.round(d * 0.55)} size={60} color={TEAL} ink="#fff" /><g opacity={interpolate(useCurrentFrame(), [d * 0.75, d * 0.8], [0, 1], ease)}><circle cx={230} cy={420} r={150} fill="#fff" /><g transform="scale(1)"><Steak x={230} y={420} /></g><text x={230} y={620} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={38} fill={DUSK}>ENOUGH FOR A STEAK</text></g></LOver>),
    },
  ],
  // 29 A hippo bites with more than ten times that. Enough to crush a canoe.
  [
    {
      w: 0.42,
      cam: c(1380, 480, 1.5),
      draw: ({ d }) => { const f = useCurrentFrame(); return (<Scene><BiteLab n={interpolate(f, [4, d * 0.8], [700, 8100], ease)} /></Scene>); },
      overlay: () => (<LOver><Tag x={960} y={120} text="HIPPO: 8,100 N" at={6} size={64} color="#9a8c98" ink="#fff" /></LOver>),
    },
    {
      w: 0.58,
      cam: c(860, 560, 1.3),
      to: c(860, 560, 1.36),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const rise = interpolate(f, [0, d * 0.25], [150, 0], { ...ease, easing: Easing.out(Easing.cubic) });
        const open = interpolate(f, [d * 0.1, d * 0.38, d * 0.5], [0, 1, 0], ease);
        const snap = interpolate(f, [d * 0.48, d * 0.6], [0, 1], ease);
        const hy = 640 + rise;
        return (
          <Scene>
            <River2 waterY={650} front={<Ripples x={760} y={650} w={260} />}>
              <Hippo2 x={640} y={hy} open={open} s={1.15} layer="back" />
              <Canoe2 x={840} y={655} snap={snap} />
              <Hippo2 x={640} y={hy} open={open} s={1.15} layer="front" />
              {snap > 0 && [0, 1, 2, 3, 4, 5].map((k) => { const p = Math.min(1, snap * 1.3); return <circle key={k} cx={760 + k * 40} cy={640 - p * (60 + (k % 3) * 40)} r={10 + (k % 2) * 6} fill="#e0fbfc" opacity={1 - p * 0.7} />; })}
            </River2>
          </Scene>
        );
      },
      overlay: ({ d }) => (<LOver><Tag x={1450} y={180} text="CANOE: CRUSHED" at={Math.round(d * 0.6)} size={56} color={RED} ink="#fff" rot={5} /></LOver>),
    },
  ],
  // 30 Saltwater crocodile: over 16,000 N. The strongest bite ever measured.
  [
    {
      w: 0.5,
      cam: c(1100, 560, 1),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const n = interpolate(f, [d * 0.2, d * 0.95], [0, 16460], { ...ease, easing: Easing.in(Easing.quad) });
        return (<Scene><BiteLab n={n} /><Croc2 x={790} y={830} open={interpolate(f, [0, d * 0.2], [0.8, 0], ease)} /></Scene>);
      },
      overlay: () => (<LOver><Tag x={760} y={120} text="SALTWATER CROCODILE" at={6} size={60} color="#5e8c61" ink="#fff" /></LOver>),
    },
    {
      w: 0.5,
      cam: c(1100, 560, 1),
      shake: 12,
      sfx: { file: "boom.wav", vol: 0.2 },
      draw: () => (<Scene><BiteLab n={16460} broken /><Croc2 x={790} y={830} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={760} y={120} text="16,460 N" at={2} size={80} color={RED} ink="#fff" /><Tag x={760} y={250} text="STRONGEST BITE EVER MEASURED" at={Math.round(d * 0.3)} size={46} /></LOver>),
    },
  ],
  // 31 Funny thing is, the muscles that open a crocodile's mouth are weak. A few wraps of strong tape...
  [
    {
      w: 0.45,
      cam: c(960, 600, 1.9),
      to: c(960, 600, 2.0),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const strain = Math.max(0, Math.sin(f / 7)) * 0.08;
        const a = interpolate(f, [d * 0.25, d * 0.4], [0, 1], ease);
        return (
          <Scene>
            <River2 waterY={652} front={<Ripples x={1000} y={652} w={120} />}>
              <Croc2 x={860} y={622} open={strain} floating />
            </River2>
            <g opacity={a}>
              <path d="M 1000 440 L 1000 520 M 978 495 L 1000 525 L 1022 495" fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
              <text x={1032} y={490} fontFamily="Inter" fontWeight={900} fontSize={26} fill={RED}>CLOSE: HUGE</text>
              <path d="M 1000 690 L 1000 662 M 992 671 L 1000 660 L 1008 671" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              <text x={1014} y={688} fontFamily="Inter" fontWeight={900} fontSize={18} fill="#fff">open: weak</text>
            </g>
          </Scene>
        );
      },
      overlay: () => (<LOver><Tag x={960} y={130} text="JAW-OPENING MUSCLES: WEAK" at={8} size={58} /></LOver>),
    },
    {
      w: 0.55,
      cam: c(960, 600, 2.0),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        const n = Math.floor(interpolate(f, [d * 0.15, d * 0.75], [0, 3.99], ease));
        return (
          <Scene>
            <River2 waterY={652} front={<Ripples x={1000} y={652} w={120} />}>
              <Croc2 x={860} y={622} tape={n} floating />
            </River2>
            {/* the roll of tape hanging off the last wrap */}
            {n > 0 && n < 3 && <g transform={`translate(${860 + (0.3 + (n - 1) * 0.1) * M} ${660 + Math.sin(f / 6) * 4})`}><circle r={16} fill="#b8bec6" /><circle r={7} fill="#e6eaef" /></g>}
          </Scene>
        );
      },
      overlay: ({ d }) => (<LOver><Tag x={960} y={130} text="A FEW WRAPS OF TAPE" at={Math.round(d * 0.25)} size={60} color="#c9ccd1" /><Tag x={1450} y={260} text="JAWS: SHUT" at={Math.round(d * 0.8)} size={48} color={TEAL} ink="#fff" rot={-4} /></LOver>),
    },
  ],
  // 32 Animals, four. Humans, zero.
  [scoreShot(4, 0, 4)],
  // 33 Round five. Water.
  [roundShot("ROUND 5", "WATER", "water", "#90e0ef")],
  // 34 In the desert heat, a human can last only about three days without water.
  [
    {
      cam: c(960, 560, 1),
      to: c(900, 600, 1.12),
      draw: () => (<Scene><Desert /><Vending x={1300} /><Runner x={760} y={GY} pose="bent" sweat /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={760} y={130} text="HUMAN: ~3 DAYS" at={Math.round(d * 0.45)} size={66} color={TEAL} ink="#fff" /></LOver>),
    },
  ],
  // 35 A camel can go about two weeks... drink over 100 liters in about ten minutes.
  [
    {
      w: 0.38,
      cam: c(960, 560, 1),
      draw: () => (<Scene><Desert /><Camel x={900} /><Runner x={1600} y={GY} pose="bent" sweat flip /></Scene>),
      overlay: () => (<LOver><Tag x={900} y={130} text="CAMEL: ~2 WEEKS" at={6} size={66} color="#d4a373" ink="#fff" /></LOver>),
    },
    {
      w: 0.62,
      cam: c(1100, 640, 1.2),
      draw: () => {
        const f = useCurrentFrame();
        const mouthX = 900 + 1.95 * M;
        const mouthY = GY - 0.56 * M;
        return (
          <Scene>
            <Desert />
            <Camel x={900} drink={1} />
            <Bucket x={mouthX + 10} level={0.8} />
            <path d={`M ${mouthX} ${mouthY} L ${mouthX + 14} ${GY - 80}`} stroke="#ff6b6b" strokeWidth={10} strokeLinecap="round" />
            <path d={`M ${mouthX} ${mouthY} L ${mouthX + 14} ${GY - 80}`} stroke="#fff" strokeWidth={10} strokeDasharray="12 12" strokeDashoffset={-f * 2} strokeLinecap="round" opacity={0.7} />
          </Scene>
        );
      },
      overlay: ({ d }) => {
        const f = useCurrentFrame();
        const L = Math.round(interpolate(f, [8, d * 0.85], [0, 100], ease));
        return (
          <LOver>
            <Tag x={760} y={130} text="100 L IN 10 MIN" at={6} size={64} color="#90e0ef" ink={DUSK} />
            <rect x={1660} y={240} width={90} height={500} rx={20} fill="#ffffff66" />
            <rect x={1660} y={240 + 500 * (1 - L / 100)} width={90} height={500 * (L / 100)} rx={20} fill="#48cae4" />
            <text x={1705} y={800} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={44} fill={DUSK}>{`${L} L`}</text>
          </LOver>
        );
      },
    },
  ],
  // 36 And no, the hump isn't full of water. It's mostly fat, which the camel can burn for energy.
  [
    {
      w: 0.4,
      cam: c(920, 480, 1.5),
      draw: () => (<Scene><Desert /><Camel x={900} /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={960} y={130} text="FULL OF WATER?" at={6} size={64} color="#90e0ef" /><g opacity={useCurrentFrame() > d * 0.6 ? 1 : 0}><path d="M 680 70 L 1240 190 M 1240 70 L 680 190" stroke={RED} strokeWidth={16} strokeLinecap="round" /></g></LOver>),
    },
    {
      w: 0.6,
      cam: c(920, 480, 1.5),
      to: c(920, 470, 1.65),
      draw: () => (<Scene><Desert /><Camel x={900} cut /></Scene>),
      overlay: ({ d }) => (<LOver><Tag x={960} y={130} text="MOSTLY FAT" at={6} size={70} color="#f4d35e" ink="#8a5a3c" /><Tag x={1500} y={330} text="= ENERGY" at={Math.round(d * 0.5)} size={52} color={TEAL} ink="#fff" rot={-4} /></LOver>),
    },
  ],
  // 37 Animals, five. Humans, zero.
  [scoreShot(5, 0, 5)],
  // 38 The gym bro sits down. Sunburned, bitten, and out of breath. The crowd starts to leave.
  [
    {
      cam: c(960, 600, 1.25),
      to: c(960, 610, 1.35),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        return (
          <Scene>
            <Stadium crowd={interpolate(f, [d * 0.6, d], [1, 0.35], ease)} mood={0} />
            <Runner x={980} y={GY} pose="sit" sweat />
          </Scene>
        );
      },
      overlay: ({ d }) => (
        <LOver>
          <Tag x={520} y={200} text="OUT OF BREATH" at={Math.round(d * 0.15)} size={52} color={TEAL} ink="#fff" rot={-4} />
          <Tag x={1430} y={200} text="CONFIDENCE: STILL 100%" at={Math.round(d * 0.5)} size={46} rot={4} />
        </LOver>
      ),
    },
  ],
  // 39 But there's one event nobody told him about.
  [
    {
      cam: c(960, 620, 1.3),
      to: c(960, 640, 1.5),
      shake: 8,
      draw: () => (<Scene><Stadium crowd={0.35} mood={0} night /><Runner x={980} y={GY} pose="sit" /></Scene>),
      overlay: () => <NobodyToldMe at={10} />,
    },
  ],
  // 40 Bonus round. The long run.
  [roundShot("BONUS ROUND", "THE LONG RUN", "long", TEAL)],
  // 41 Humans sweat better than almost any other animal, so we cool down while we move.
  [
    {
      cam: c(920, 620, 1.45),
      to: c(920, 620, 1.55),
      draw: () => {
        const f = useCurrentFrame();
        return (
          <Scene>
            <Road scroll={f * 7} />
            <Runner x={900} y={GY} jog rate={1.5} stage={5} sweat />
            {[0, 1, 2].map((k) => { const p = ((f + k * 25) % 75) / 75; return <path key={k} d={`M ${880 + k * 30} ${GY - 470 - p * 120} q 14 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6 * (1 - p)} />; })}
          </Scene>
        );
      },
      overlay: ({ d }) => (<LOver><Tag x={960} y={130} text="SWEAT = BUILT-IN COOLING" at={Math.round(d * 0.3)} size={62} color={TEAL} ink="#fff" /></LOver>),
    },
  ],
  // 42 In the midday heat, many animals have to stop and rest. A human can keep jogging for hours.
  [
    {
      w: 0.5,
      cam: c(960, 560, 1),
      draw: () => (<Scene><Road /><ShadeTree x={960} /><Kudu x={640} y={GY} mode="rest" /><Cheetah2 x={1260} y={GY} rest /></Scene>),
      overlay: () => (<LOver><Tag x={960} y={120} text="TOO HOT: REST" at={8} size={62} color="#ff6b6b" ink="#fff" /></LOver>),
    },
    {
      w: 0.5,
      cam: c(960, 560, 1),
      draw: () => {
        const f = useCurrentFrame();
        return (<Scene><Road /><ShadeTree x={500} /><Kudu x={240} y={GY} mode="rest" /><Cheetah2 x={760} y={GY} rest /><Runner x={1000 + f * 2.2} y={GY} jog rate={1.5} stage={5} sweat /></Scene>);
      },
      overlay: () => (<LOver><Clock x={1400} y={140} text="STILL GOING: 3 HOURS" /></LOver>),
    },
  ],
  // 43 Some hunters in the Kalahari have caught antelope just by following them, until the animal was too exhausted to run.
  [
    {
      w: 0.5,
      cam: c(960, 560, 1),
      draw: () => {
        const f = useCurrentFrame();
        return (<Scene><Road sunset scroll={f * 5} /><g filter="url(#olySil)"><Kudu x={1350 + Math.sin(f / 20) * 20} y={GY} mode="run" rate={1.6} /><Runner x={500} y={GY} jog rate={1.5} /></g></Scene>);
      },
      overlay: () => (<LOver><Tag x={960} y={120} text="KALAHARI DESERT" at={8} size={60} color="#cf7f57" ink="#fff" /></LOver>),
    },
    {
      w: 0.5,
      cam: c(960, 560, 1),
      to: c(1100, 580, 1.15),
      draw: ({ d }) => {
        const f = useCurrentFrame();
        return (<Scene><Road sunset /><g filter="url(#olySil)"><Kudu x={1350} y={GY} mode="rest" /><Runner x={interpolate(f, [0, d], [400, 900])} y={GY} jog rate={1.2} /></g></Scene>);
      },
      overlay: ({ d }) => (<LOver><Tag x={960} y={120} text="TOO EXHAUSTED TO RUN" at={Math.round(d * 0.35)} size={60} /></LOver>),
    },
  ],
  // 44 It's called persistence hunting, and it may be one reason our ancestors evolved to run such long distances.
  [
    {
      cam: c(960, 560, 1.1),
      to: c(960, 560, 1),
      draw: () => {
        const f = useCurrentFrame();
        return (
          <Scene>
            <Road sunset scroll={f * 5} />
            {Array.from({ length: 12 }).map((_, k) => <ellipse key={k} cx={((k * 90 - f * 5) % 1100 + 1100) % 1100 - 300} cy={GY + 20 + (k % 2) * 16} rx={16} ry={6} fill="#5c3d28" opacity={0.5} />)}
            <g filter="url(#olySil)"><Runner x={880} y={GY} jog rate={1.5} /></g>
          </Scene>
        );
      },
      overlay: ({ d }) => (<LOver><Tag x={960} y={130} text="PERSISTENCE HUNTING" at={6} size={66} /><Tag x={960} y={250} text="BUILT FOR DISTANCE?" at={Math.round(d * 0.55)} size={50} color="#fff" /></LOver>),
    },
  ],
  // 45 Final score. Animals, five. Humans, one.
  [scoreShot(5, 1, 5, { prevA: 5, prevH: 0, medal: true, party: true })],
  // 46 We're not the strongest, the fastest, or the best jumpers. But we're the animal that never stops going.
  [
    {
      cam: c(960, 560, 1.05),
      to: c(960, 560, 1.12),
      draw: () => {
        const f = useCurrentFrame();
        return (<Scene><Road sunset scroll={f * 6} /><Runner x={1450} y={GY} jog rate={1.6} stage={5} /></Scene>);
      },
      overlay: ({ d }) => (
        <LOver>
          <Strike x={120} y={200} text="STRONGEST" at={Math.round(d * 0.05)} />
          <Strike x={120} y={320} text="FASTEST" at={Math.round(d * 0.17)} />
          <Strike x={120} y={440} text="BEST JUMPERS" at={Math.round(d * 0.3)} />
          <Tag x={760} y={560} text="NEVER STOP RUNNING" at={Math.round(d * 0.55)} size={68} />
          <Tag x={760} y={680} text="NEVER STOP EVOLVING" at={Math.round(d * 0.78)} size={68} color={TEAL} ink="#fff" />
        </LOver>
      ),
    },
  ],
  // 47 Which round surprised you the most? Tell me in the comments, and subscribe.
  [
    {
      cam: CAM,
      draw: () => (<Scene><Stadium night /><Fireworks n={4} /></Scene>),
      overlay: ({ d }) => {
        const f = useCurrentFrame();
        const ks: IconKind[] = ["lift", "run", "jump", "bite", "water"];
        const names = ["STRENGTH", "SPEED", "JUMPING", "BITE", "WATER"];
        const pulse = 1 + Math.sin(f / 8) * 0.04;
        return (
          <LOver>
            <rect x={0} y={300} width={1920} height={360} fill="#14101f" opacity={0.55} />
            <Tag x={960} y={140} text="WHICH ROUND SURPRISED YOU?" at={4} size={66} />
            {ks.map((k, i) => {
              const p = spring({ frame: f - 10 - i * 5, fps: 60, config: { damping: 12 } });
              return (
                <g key={k} transform={`translate(${400 + i * 280} 440) scale(${p})`}>
                  <circle r={110} fill="#fff" />
                  <g transform="scale(0.8)"><Icon k={k} /></g>
                  <text x={0} y={170} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill="#fff">{`${i + 1}. ${names[i]}`}</text>
                </g>
              );
            })}
            {f > d * 0.55 && (
              <g transform={`translate(960 780) scale(${pulse})`}>
                <rect x={-220} y={-55} width={440} height={110} rx={55} fill={RED} />
                <text x={0} y={20} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={56} fill="#fff">SUBSCRIBE</text>
              </g>
            )}
          </LOver>
        );
      },
    },
  ],
];

