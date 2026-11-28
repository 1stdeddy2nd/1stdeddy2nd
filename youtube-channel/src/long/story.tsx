/** Sets and props for Leo's money story (16:9). World: 1080 high, ~2400 wide. */
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INK } from "../components/Person";

const GOLD = "#ffcf5a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const T = (size: number, color = INK, weight = 900): React.SVGProps<SVGTextElement> => ({ fontFamily: "Inter", fontWeight: weight, fontSize: size, fill: color, textAnchor: "middle" });
const money = (v: number) => (v < 0 ? "-$" : "$") + Math.abs(Math.round(v)).toLocaleString("en-US");

/* ------------------------------------------------------------------ */
/* Leo's apartment: changes with the story (old/new furniture, night, rain, delivery boxes). */
export const Apartment: React.FC<{ night?: boolean; rain?: boolean; upgraded?: boolean; boxes?: number; growBoxes?: [number, number]; tv?: boolean }> = ({
  night,
  rain,
  upgraded,
  boxes = 0,
  growBoxes,
  tv = true,
}) => {
  const f = useCurrentFrame();
  const nBoxes = growBoxes ? Math.round(interpolate(f, growBoxes, [0, boxes], clamp)) : boxes;
  const wall = upgraded ? (night ? "#3d405b" : "#e8e1f5") : night ? "#4a4e69" : "#f2e8cf";
  return (
    <g>
      <rect x={-3000} y={-3000} width={9000} height={3720} fill={wall} />
      {upgraded && Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-600 + i * 140} y={-3000} width={6} height={3720} fill={night ? "#34374f" : "#d8cfe8"} />)}
      <rect x={-3000} y={720} width={9000} height={3000} fill={upgraded ? "#8d6e63" : "#b08968"} />
      <rect x={-3000} y={712} width={9000} height={14} fill="#6d4c41" />
      {/* door */}
      <rect x={160} y={300} width={240} height={420} fill="#6d4c41" stroke={INK} strokeWidth={6} />
      <circle cx={370} cy={520} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
      {/* window */}
      <rect x={760} y={130} width={620} height={380} rx={8} fill={night ? "#14213d" : "#a8dadc"} stroke={INK} strokeWidth={8} />
      {night ? <circle cx={1280} cy={200} r={36} fill="#fff6d5" /> : <circle cx={1290} cy={210} r={46} fill="#ffd166" />}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const bh = 110 + ((i * 41) % 120);
        return (
          <g key={i}>
            <rect x={780 + i * 100} y={510 - bh} width={80} height={bh} fill={night ? "#0b1020" : "#7f9bb3"} />
            {night && [0, 1, 2].map((r) => <rect key={r} x={795 + i * 100} y={530 - bh + r * 34} width={18} height={14} fill={(i + r) % 2 ? "#ffd166" : "#1f2a44"} />)}
          </g>
        );
      })}
      {rain &&
        Array.from({ length: 40 }).map((_, i) => {
          const x = 780 + ((i * 53) % 580);
          const y = 150 + ((i * 71 + f * 14) % 340);
          return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 26} stroke="#a8dadc" strokeWidth={4} opacity={0.8} />;
        })}
      <line x1={1070} y1={130} x2={1070} y2={510} stroke={INK} strokeWidth={8} />
      {/* TV */}
      {tv &&
        (upgraded ? (
          <g>
            <rect x={470} y={330} width={300} height={190} rx={8} fill="#1b1b1b" stroke={INK} strokeWidth={7} />
            <rect x={484} y={344} width={272} height={162} fill={`hsl(${(f * 2) % 360} 60% 55%)`} opacity={0.85} />
            <rect x={600} y={520} width={40} height={40} fill={INK} />
            <rect x={500} y={560} width={240} height={160} fill="#5d4037" stroke={INK} strokeWidth={6} />
          </g>
        ) : (
          <g>
            <rect x={540} y={430} width={160} height={110} rx={8} fill="#2b2b2b" stroke={INK} strokeWidth={6} />
            <rect x={552} y={442} width={136} height={86} fill="#6c757d" />
            <rect x={520} y={540} width={200} height={180} fill="#a1887f" stroke={INK} strokeWidth={6} />
          </g>
        ))}
      {/* couch */}
      {upgraded ? (
        <g>
          <rect x={1520} y={520} width={620} height={150} rx={40} fill="#2a9d8f" stroke={INK} strokeWidth={7} />
          <rect x={1490} y={600} width={680} height={140} rx={40} fill="#3fb8a9" stroke={INK} strokeWidth={7} />
          <rect x={1580} y={560} width={120} height={70} rx={20} fill={GOLD} stroke={INK} strokeWidth={5} />
        </g>
      ) : (
        <g>
          <rect x={1560} y={560} width={520} height={130} rx={24} fill="#9c6644" stroke={INK} strokeWidth={7} />
          <rect x={1540} y={630} width={560} height={110} rx={24} fill="#b07d62" stroke={INK} strokeWidth={7} />
        </g>
      )}
      {/* lamp */}
      <line x1={2260} y1={720} x2={2260} y2={420} stroke={INK} strokeWidth={8} />
      <path d="M 2200 430 L 2320 430 L 2290 350 L 2230 350 Z" fill={night ? "#ffe08a" : GOLD} stroke={INK} strokeWidth={6} />
      {night && <ellipse cx={2260} cy={560} rx={260} ry={300} fill="#ffe08a" opacity={0.12} />}
      {/* delivery boxes piling up by the door */}
      {Array.from({ length: nBoxes }).map((_, i) => (
        <g key={i} transform={`translate(${470 + (i % 3) * 95 - Math.floor(i / 3) * 10} ${720 - 70 - Math.floor(i / 3) * 70}) rotate(${((i * 13) % 10) - 5})`}>
          <rect x={-45} y={0} width={90} height={70} fill="#d4a373" stroke={INK} strokeWidth={4} />
          <line x1={-45} y1={22} x2={45} y2={22} stroke="#bc8a5f" strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/** Big phone for close-ups. `kind` picks the screen. */
export const PhoneScreen: React.FC<{
  x?: number;
  y?: number;
  s?: number;
  kind: "bank" | "text" | "statement" | "subs";
  from?: number;
  to?: number;
  dur?: number;
  scam?: boolean;
}> = ({ x = 1200, y = 540, s = 1, kind, from = 0, to = 0, dur = 60, scam }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = interpolate(f, [8, Math.max(9, dur * 0.7)], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  const pop = spring({ frame: f - 10, fps, config: { damping: 12 } });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-230} y={-440} width={460} height={880} rx={60} fill="#111" stroke={INK} strokeWidth={8} />
      <rect x={-205} y={-405} width={410} height={810} rx={34} fill={kind === "text" ? "#f1f3f5" : "#ffffff"} />
      <rect x={-60} y={-425} width={120} height={22} rx={11} fill="#333" />
      {kind === "bank" && (
        <g>
          <rect x={-205} y={-405} width={410} height={170} rx={34} fill="#3a86ff" />
          <text {...T(40, "#fff", 800)} y={-300}>My Bank</text>
          <text {...T(30, "#6c757d", 700)} y={-160}>Available balance</text>
          <text {...T(v < 0 ? 84 : 92, v < 0 ? "#e63946" : INK)} y={-60}>{money(v)}</text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={-170} y={20 + i * 90} width={340} height={70} rx={14} fill="#f1f3f5" />
              <rect x={-150} y={38 + i * 90} width={34} height={34} rx={8} fill={["#ffb703", "#e63946", "#2a9d8f", "#9b5de5"][i]} />
              <rect x={-100} y={46 + i * 90} width={150 - i * 15} height={16} rx={8} fill="#adb5bd" />
            </g>
          ))}
        </g>
      )}
      {kind === "statement" && (
        <g>
          <rect x={-205} y={-405} width={410} height={150} rx={34} fill="#3a0ca3" />
          <text {...T(38, "#fff", 800)} y={-315}>Card statement</text>
          <text {...T(30, "#6c757d", 700)} y={-170}>Balance</text>
          <text {...T(86, INK)} y={-80}>$1,850</text>
          <rect x={-170} y={-10} width={340} height={190} rx={20} fill="#fff3bf" stroke={GOLD} strokeWidth={5} transform={`scale(${0.9 + 0.1 * pop})`} />
          <text {...T(30, "#6c757d", 700)} y={50}>Minimum due</text>
          <text {...T(96, "#2b8a3e")} y={150}>$40</text>
          <text {...T(28, "#e63946", 800)} y={260}>APR 24.9%</text>
        </g>
      )}
      {kind === "text" && (
        <g>
          <text {...T(30, "#6c757d", 700)} y={-330}>Messages</text>
          <g transform={`scale(${pop})`} style={{ transformOrigin: "-180px -240px" }}>
            <rect x={-185} y={-270} width={330} height={300} rx={30} fill="#dee2e6" />
            <text {...T(30, INK, 700)} x={-165} y={-215} textAnchor="start">Your bank account</text>
            <text {...T(30, INK, 700)} x={-165} y={-175} textAnchor="start">has been LOCKED.</text>
            <text {...T(30, INK, 700)} x={-165} y={-135} textAnchor="start">Verify now:</text>
            <text {...T(28, "#1c7ed6", 700)} x={-165} y={-90} textAnchor="start" textDecoration="underline">mybank-verify.co</text>
          </g>
          {scam && (
            <g transform={`scale(${spring({ frame: f - 25, fps, config: { damping: 10 } })})`}>
              <circle cx={0} cy={180} r={130} fill="#e63946" stroke={INK} strokeWidth={8} />
              <text {...T(72, "#fff")} y={205}>SCAM</text>
            </g>
          )}
        </g>
      )}
      {kind === "subs" && (
        <g>
          <text {...T(36, INK, 800)} y={-320}>Monthly charges</text>
          {[
            ["Food delivery", "$310"],
            ["Streaming x3", "$46"],
            ["Music", "$11"],
            ["Gym (unused)", "$45"],
            ["Apps", "$22"],
          ].map(([n, p], i) => {
            const cut = f > 20 + i * 12;
            return (
              <g key={n} opacity={cut ? 0.55 : 1}>
                <text {...T(32, INK, 700)} x={-170} y={-230 + i * 90} textAnchor="start">{n}</text>
                <text {...T(32, "#e63946", 900)} x={170} y={-230 + i * 90} textAnchor="end">{p}</text>
                {cut && <line x1={-175} y1={-242 + i * 90} x2={175} y2={-242 + i * 90} stroke={INK} strokeWidth={6} />}
              </g>
            );
          })}
          <line x1={-170} y1={230} x2={170} y2={230} stroke={INK} strokeWidth={4} />
          <text {...T(30, INK, 800)} x={-170} y={290} textAnchor="start">Found:</text>
          <text {...T(46, "#2b8a3e", 900)} x={175} y={293} textAnchor="end">$434/mo</text>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/** Phone store with display tables. */
export const PhoneStore: React.FC = () => (
  <g>
    <rect x={-3000} y={-3000} width={9000} height={3720} fill="#f8f9fa" />
    <rect x={-3000} y={720} width={9000} height={3000} fill="#dee2e6" />
    <rect x={700} y={90} width={1000} height={110} rx={16} fill={INK} />
    <text {...T(70, "#fff")} x={1200} y={170}>PHONE STORE</text>
    {[600, 1200, 1800].map((x, k) => (
      <g key={x}>
        <rect x={x - 230} y={600} width={460} height={40} rx={8} fill="#ced4da" stroke={INK} strokeWidth={6} />
        <rect x={x - 200} y={640} width={400} height={340} fill="#adb5bd" stroke={INK} strokeWidth={6} />
        {[-120, 0, 120].map((dx) => (
          <g key={dx} transform={`translate(${x + dx} 545)`}>
            <rect x={-32} y={-55} width={64} height={110} rx={12} fill={["#212529", "#e9ecef", "#3a86ff"][(k + dx / 120 + 3) % 3]} stroke={INK} strokeWidth={5} />
            <rect x={-26} y={-47} width={52} height={92} rx={8} fill="#74c0fc" opacity={0.6} />
          </g>
        ))}
      </g>
    ))}
  </g>
);

/** Office (simple version for the bonus scene). */
export const OfficeRoom: React.FC = () => (
  <g>
    <rect x={-3000} y={-3000} width={9000} height={3720} fill="#f4e9d8" />
    <rect x={-3000} y={720} width={9000} height={3000} fill="#c99a6e" />
    <rect x={600} y={140} width={700} height={340} rx={10} fill="#a8d8f0" stroke={INK} strokeWidth={7} />
    <line x1={950} y1={140} x2={950} y2={480} stroke={INK} strokeWidth={6} />
    <rect x={1500} y={560} width={560} height={40} rx={8} fill="#8b5a42" stroke={INK} strokeWidth={6} />
    <rect x={1530} y={600} width={500} height={240} fill="#7b4d38" stroke={INK} strokeWidth={6} />
    <rect x={1620} y={440} width={200} height={120} rx={8} fill="#cfd8e3" stroke={INK} strokeWidth={5} />
    <text {...T(34, INK, 800)} x={1800} y={110}>MANAGER</text>
  </g>
);

/** Street with a broken-down car (smoke + hazard lights). */
export const BrokenCar: React.FC<{ x?: number }> = ({ x = 1300 }) => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 15) % 2 === 0;
  return (
    <g>
      <rect x={-3000} y={-3000} width={9000} height={3720} fill="#ffd6a5" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={-200 + i * 400} y={720 - 250 - (i % 3) * 80} width={330} height={250 + (i % 3) * 80} fill={["#b56576", "#6d597a", "#e56b6f", "#355070"][i % 4]} stroke={INK} strokeWidth={5} />
      ))}
      <rect x={-3000} y={720} width={9000} height={3000} fill="#6c757d" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-200 + i * 300} y={880} width={160} height={16} fill="#f8f9fa" />)}
      <g transform={`translate(${x} 860)`}>
        <path d="M -320 0 L -320 -110 Q -300 -150 -240 -160 L -150 -240 L 140 -240 L 240 -160 L 320 -150 Q 350 -140 350 -100 L 350 0 Z" fill="#e63946" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M -130 -225 L 120 -225 L 200 -160 L -200 -160 Z" fill="#a8dadc" stroke={INK} strokeWidth={6} />
        {[-200, 220].map((wx) => (
          <circle key={wx} cx={wx} cy={0} r={62} fill={INK} stroke="#adb5bd" strokeWidth={14} />
        ))}
        <circle cx={330} cy={-110} r={18} fill={blink ? "#ffb703" : "#7a5c00"} />
        <circle cx={-310} cy={-90} r={16} fill={blink ? "#ffb703" : "#7a5c00"} />
        {Array.from({ length: 7 }).map((_, i) => {
          const p = ((f * 0.8 + i * 18) % 120) / 120;
          return <circle key={i} cx={300 + p * 120 + Math.sin(f / 10 + i) * 20} cy={-160 - p * 360} r={30 + p * 60} fill="#6c757d" opacity={0.6 * (1 - p)} />;
        })}
      </g>
    </g>
  );
};

/** Income vs spending: two lines rising together (lifestyle creep). */
export const CreepChart: React.FC<{ x?: number; dur: number }> = ({ x = 1200, dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [8, dur * 0.75], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const W = 1200, H = 560;
  const pts = (gap: number) =>
    Array.from({ length: Math.max(2, Math.round(p * 40)) }, (_, i) => {
      const t = i / 40;
      const step = Math.floor(t * 4) / 4;
      return `${-W / 2 + t * W},${H / 2 - (0.15 + step * 0.7) * H + gap}`;
    }).join(" ");
  return (
    <g transform={`translate(${x} 560)`}>
      <line x1={-W / 2} y1={H / 2} x2={W / 2} y2={H / 2} stroke="#ffffff55" strokeWidth={4} />
      <polyline points={pts(0)} fill="none" stroke="#80b918" strokeWidth={14} strokeLinejoin="round" />
      <polyline points={pts(22)} fill="none" stroke="#e63946" strokeWidth={14} strokeLinejoin="round" />
      <text {...T(48, "#80b918")} x={-W / 2 + 40} y={-H / 2 - 30} textAnchor="start">INCOME</text>
      <text {...T(48, "#e63946")} x={-W / 2 + 330} y={-H / 2 - 30} textAnchor="start">SPENDING</text>
      <text {...T(44, "#aab0d0", 700)} y={H / 2 + 80}>savings stay at zero</text>
    </g>
  );
};

/** Debt bar that shrinks (or not). */
export const DebtBar: React.FC<{ x?: number; dur: number; from: number; to: number; label: string; color?: string }> = ({ x = 1200, dur, from, to, label, color = "#e63946" }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [10, dur * 0.8], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const W = 1100;
  return (
    <g transform={`translate(${x} 560)`}>
      <text {...T(56, "#fff", 800)} y={-120}>{label}</text>
      <rect x={-W / 2} y={-50} width={W} height={100} rx={50} fill="#ffffff22" />
      <rect x={-W / 2} y={-50} width={Math.max(0, (v / Math.max(from, 1)) * W)} height={100} rx={50} fill={color} />
      <text {...T(84, "#fff")} y={190} stroke={INK} strokeWidth={8} paintOrder="stroke">{money(v)}</text>
    </g>
  );
};

/** Envelope held in a hand position (relative to an actor's feet). */
export const Envelope: React.FC<{ dx?: number; dy?: number }> = ({ dx = 150, dy = -330 }) => (
  <g transform={`translate(${dx} ${dy}) rotate(-8)`}>
    <rect x={-70} y={-45} width={140} height={90} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M -70 -45 L 0 10 L 70 -45" fill="none" stroke={INK} strokeWidth={5} />
    <text {...T(26, "#2b8a3e")} y={35}>BONUS</text>
  </g>
);

export const Confetti: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 60 }).map((_, i) => {
        const x = (i * 137) % 2400;
        const y = ((i * 53 + f * (4 + (i % 4))) % 1200) - 100;
        return <rect key={i} x={x + Math.sin(f / 10 + i) * 30} y={y} width={18} height={10} fill={["#ffcf5a", "#e63946", "#3a86ff", "#80b918"][i % 4]} transform={`rotate(${(f * 5 + i * 40) % 360} ${x} ${y})`} />;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ */
/** Screen-space bank balance pill (top-right), animating between two values. */
export const BalanceHUD: React.FC<{ from: number; to: number; dur: number }> = ({ from, to, dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [6, Math.max(7, dur * 0.7)], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  const neg = v < 0;
  const flash = from !== to && f < dur * 0.7 ? 1 + Math.sin(f / 3) * 0.03 : 1;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          right: 50,
          top: 44,
          padding: "14px 30px",
          borderRadius: 40,
          background: "rgba(13,17,36,0.85)",
          border: `5px solid ${neg ? "#e63946" : GOLD}`,
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 48,
          color: neg ? "#ff6b6b" : "#fff",
          transform: `scale(${flash})`,
          display: "flex",
          gap: 16,
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 30, color: "#aab0d0" }}>BANK</span>
        {money(v)}
      </div>
    </AbsoluteFill>
  );
};
