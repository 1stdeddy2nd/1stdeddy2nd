/** Extra worlds and props for the niche test Shorts (ocean, café, supermarket, data). */
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INK } from "../components/Person";
import { Actor } from "./kit";

const GOLD = "#ffcf5a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const txt = (size: number, color = INK, weight = 900): React.SVGProps<SVGTextElement> => ({ fontFamily: "Inter", fontWeight: weight, fontSize: size, fill: color, textAnchor: "middle" });

/* =================== OCEAN =================== */
export const OCEAN = { raft: 1200, ground: 905 };

export const Ocean: React.FC<{ heat?: boolean }> = ({ heat = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="oceanSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb703" />
          <stop offset="1" stopColor="#ffe8b0" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#219ebc" />
          <stop offset="1" stopColor="#023047" />
        </linearGradient>
      </defs>
      <rect x={-4000} y={-3000} width={10400} height={3540} fill="url(#oceanSky)" />
      <circle cx={1500} cy={170} r={110 + (heat ? Math.sin(f / 10) * 6 : 0)} fill="#fff3b0" opacity={0.95} />
      {heat && <circle cx={1500} cy={170} r={170} fill="#fff3b0" opacity={0.25} />}
      <rect x={-4000} y={530} width={10400} height={4000} fill="url(#sea)" />
      {Array.from({ length: 60 }).map((_, i) => {
        const row = i % 6;
        const x = ((i * 397 + f * (1 + row * 0.3)) % 5200) - 1400;
        const y = 580 + row * 90 + Math.floor(i / 6) * 2;
        return <path key={i} d={`M ${x} ${y} q 30 -14 60 0 q 30 14 60 0`} fill="none" stroke="#8ecae6" strokeWidth={5} opacity={0.6} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const Raft: React.FC<{ x?: number }> = ({ x = OCEAN.raft }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 18) * 6;
  return (
    <g transform={`translate(${x} ${OCEAN.ground + 10 + bob}) rotate(${Math.sin(f / 25) * 1.5})`}>
      {[-150, -90, -30, 30, 90].map((dx) => (
        <rect key={dx} x={dx} y={-14} width={58} height={40} rx={18} fill="#b5835a" stroke={INK} strokeWidth={5} />
      ))}
      <path d="M -170 40 q 60 22 120 0 q 60 22 120 0 q 60 22 120 0" fill="none" stroke="#e0fbfc" strokeWidth={6} opacity={0.8} />
    </g>
  );
};

/** A tall glass of water with salt crystals. */
export const Glass: React.FC<{ x: number; y: number; salt: number; label?: string; color?: string; grow?: boolean; labelColor?: string }> = ({ x, y, salt, label, color = "#8ecae6", grow, labelColor = INK }) => {
  const f = useCurrentFrame();
  const n = grow ? Math.round(interpolate(f, [5, 60], [0, salt], clamp)) : salt;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -110 -260 L 110 -260 L 90 0 L -90 0 Z" fill={color} opacity={0.55} />
      <path d="M -120 -320 L 120 -320 L 92 2 L -92 2 Z" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {Array.from({ length: n }).map((_, i) => {
        const px = ((i * 53) % 160) - 80;
        const py = -20 - ((i * 37) % 220) - Math.sin(f / 15 + i) * 4;
        return <rect key={i} x={px} y={py} width={14} height={14} fill="#fff" stroke="#9aa5b1" strokeWidth={2} transform={`rotate(${i * 23} ${px + 7} ${py + 7})`} />;
      })}
      {label && <text {...txt(44, labelColor)} y={70}>{label}</text>}
    </g>
  );
};

/** Two kidneys drawn on an actor's torso (coordinates relative to the actor's feet). */
export const Kidneys: React.FC<{ scale?: number; flow?: boolean }> = ({ scale = 1.25, flow = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`scale(${scale})`}>
      <rect x={-56} y={-290} width={112} height={158} rx={50} fill="#0b1d33" opacity={0.75} />
      {[-1, 1].map((s) => (
        <path key={s} transform={`translate(${s * 24} -205) scale(${s} 1)`} d="M -6 -26 C -30 -30 -30 26 -6 26 C 4 26 6 12 0 8 C -6 2 -6 -4 0 -8 C 6 -12 4 -26 -6 -26 Z" fill="#e76f51" stroke="#fff" strokeWidth={2.5} />
      ))}
      {flow &&
        Array.from({ length: 10 }).map((_, i) => {
          const p = ((f * 1.2 + i * 13) % 100) / 100;
          return <rect key={i} x={-4 + ((i % 3) - 1) * 18} y={-290 + p * 90} width={7} height={7} fill="#fff" opacity={1 - p * 0.6} />;
        })}
    </g>
  );
};

/** Body water meter (0..1). */
export const WaterMeter: React.FC<{ x: number; y: number; from: number; to: number; dur: number }> = ({ x, y, from, to, dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [8, Math.max(dur - 10, 9)], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const color = v > 0.5 ? "#4cc9f0" : v > 0.3 ? "#ffb703" : "#e63946";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-50} y={-300} width={100} height={300} rx={22} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={-40} y={-290 + 280 * (1 - v)} width={80} height={280 * v} rx={14} fill={color} />
      <path d="M 0 -370 q 30 40 0 52 q -30 -12 0 -52" fill="#4cc9f0" stroke={INK} strokeWidth={5} />
      <text {...txt(34, "#fff")} y={56} stroke={INK} strokeWidth={6} paintOrder="stroke">BODY WATER</text>
    </g>
  );
};

/* =================== CAFÉ =================== */
export const CAFE = { counter: 1200, leo: 950, barista: 1450 };

export const Cafe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-3000} y={-3000} width={9000} height={3720} fill="#4a3428" />
      {Array.from({ length: 40 }).map((_, i) => (
        <rect key={i} x={-1000 + i * 120} y={-3000} width={60} height={3720} fill="#523a2d" />
      ))}
      <rect x={-3000} y={720} width={9000} height={3000} fill="#a47148" />
      {/* menu board */}
      <rect x={880} y={90} width={640} height={300} rx={14} fill="#1f2a24" stroke="#c9a27e" strokeWidth={10} />
      <text {...txt(54, "#fff")} x={1200} y={170}>MENU</text>
      {[
        ["Latte", "$5"],
        ["Cappuccino", "$5"],
        ["Mocha", "$6"],
      ].map(([n, p], i) => (
        <g key={n}>
          <text {...txt(38, "#f4f1de", 700)} textAnchor="start" x={940} y={240 + i * 50}>{n}</text>
          <text {...txt(38, GOLD, 900)} textAnchor="end" x={1460} y={240 + i * 50}>{p}</text>
        </g>
      ))}
      {/* hanging lamps */}
      {[600, 1800].map((x) => (
        <g key={x}>
          <line x1={x} y1={-200} x2={x} y2={150} stroke={INK} strokeWidth={5} />
          <path d={`M ${x - 70} 210 L ${x + 70} 210 L ${x + 40} 150 L ${x - 40} 150 Z`} fill={GOLD} stroke={INK} strokeWidth={5} />
          <ellipse cx={x} cy={230} rx={90} ry={20} fill="#ffe8a3" opacity={0.25 + Math.sin(f / 20) * 0.05} />
        </g>
      ))}
      {/* espresso machine on back shelf */}
      <rect x={1300} y={460} width={260} height={180} rx={18} fill="#c0c7cf" stroke={INK} strokeWidth={6} />
      <rect x={1340} y={500} width={60} height={60} rx={8} fill="#6c757d" />
      <path d={`M 1480 520 q 10 -${20 + Math.sin(f / 8) * 8} 0 -50`} stroke="#ddd" strokeWidth={6} fill="none" />
    </g>
  );
};

export const Counter: React.FC = () => (
  <g>
    <rect x={CAFE.counter - 700} y={770} width={1400} height={34} rx={8} fill="#d9a066" stroke={INK} strokeWidth={6} />
    <rect x={CAFE.counter - 680} y={804} width={1360} height={260} fill="#7f5539" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={i} x1={CAFE.counter - 680 + i * 170} y1={804} x2={CAFE.counter - 680 + i * 170} y2={1064} stroke="#6b4530" strokeWidth={5} />
    ))}
  </g>
);

export const Cup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -60 -150 L 60 -150 L 46 0 L -46 0 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-66} y={-172} width={132} height={26} rx={8} fill="#6f4e37" stroke={INK} strokeWidth={6} />
      <rect x={-52} y={-104} width={104} height={44} fill="#6f4e37" />
      <path d={`M -20 -190 q 12 -${20 + Math.sin(f / 9) * 6} 0 -50 M 20 -190 q -12 -${20 + Math.cos(f / 9) * 6} 0 -50`} stroke="#bbb" strokeWidth={5} fill="none" />
    </g>
  );
};

/** Swinging price tag; `slam` animates it in. */
export const PriceTag: React.FC<{ x: number; y: number; text: string; at?: number; color?: string; s?: number; strike?: number }> = ({ x, y, text, at = 0, color = "#e63946", s = 1, strike }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const p = spring({ frame: f - at, fps, config: { damping: 9, stiffness: 180 } });
  const w = text.length * 50 + 90;
  const strikeP = strike === undefined ? 0 : interpolate(f, [strike, strike + 10], [0, 1], clamp);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (2 - p)}) rotate(${-8 + Math.sin(f / 14) * 3})`} opacity={p}>
      <path d={`M ${-w / 2} -60 L ${w / 2 - 50} -60 L ${w / 2} 0 L ${w / 2 - 50} 60 L ${-w / 2} 60 Z`} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={w / 2 - 52} cy={0} r={11} fill="#fff" stroke={INK} strokeWidth={4} />
      <text {...txt(84, "#fff")} x={-25} y={30}>{text}</text>
      {strikeP > 0 && <line x1={-w / 2 + 10} y1={0} x2={-w / 2 + 10 + (w - 20) * strikeP} y2={0} stroke={INK} strokeWidth={14} strokeLinecap="round" />}
    </g>
  );
};

/** Big number that counts up. */
export const CountUp: React.FC<{ x: number; y: number; to: number; from?: number; prefix?: string; suffix?: string; size?: number; color?: string; dur?: number; caption?: string }> = ({
  x,
  y,
  to,
  from = 0,
  prefix = "",
  suffix = "",
  size = 150,
  color = GOLD,
  dur = 50,
  caption,
}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [4, dur], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <g transform={`translate(${x} ${y})`}>
      <text {...txt(size, color)} stroke={INK} strokeWidth={size / 14} paintOrder="stroke">{prefix + Math.round(v).toLocaleString("en-US") + suffix}</text>
      {caption && <text {...txt(size * 0.32, "#fff", 800)} y={size * 0.55}>{caption}</text>}
    </g>
  );
};

/** Money jar filling up over the shot. */
export const Jar: React.FC<{ x: number; y: number; label?: string; dur: number; showYear?: boolean }> = ({ x, y, label = "INVEST", dur, showYear = true }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [5, dur - 5], [0.05, 0.95], clamp);
  const year = Math.max(1, Math.round(interpolate(f, [5, dur - 5], [1, 30], clamp)));
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-150} y={-380 + 360 * (1 - p)} width={300} height={360 * p} fill="#80b918" opacity={0.9} />
      {Array.from({ length: Math.round(p * 14) }).map((_, i) => (
        <ellipse key={i} cx={((i * 61) % 220) - 110} cy={-20 - i * 25} rx={34} ry={12} fill={GOLD} stroke={INK} strokeWidth={4} />
      ))}
      <path d="M -160 -400 L 160 -400 L 160 0 Q 160 20 140 20 L -140 20 Q -160 20 -160 0 Z" fill="#ffffff22" stroke={INK} strokeWidth={8} />
      <rect x={-120} y={-440} width={240} height={46} rx={10} fill="#9aa5b1" stroke={INK} strokeWidth={6} />
      <rect x={-110} y={-260} width={220} height={70} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
      <text {...txt(label.length > 7 ? 34 : 46)} y={label.length > 7 ? -214 : -210}>{label}</text>
      {showYear && <text {...txt(64, "#fff")} y={120} stroke={INK} strokeWidth={6} paintOrder="stroke">YEAR {year}</text>}
    </g>
  );
};

/** Compound growth line in world units on a dark panel. */
export const GrowthPanel: React.FC<{ x: number; y: number; dur: number }> = ({ x, y, dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [8, dur * 0.8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const yearly = 1825;
  const fv = (n: number) => yearly * ((Math.pow(1.07, n) - 1) / 0.07);
  const W = 520, H = 620;
  const px = (n: number) => -W / 2 + (n / 30) * W;
  const py = (v: number) => H / 2 - (v / 180000) * H;
  const yrs = 30 * p;
  const pts: string[] = [];
  const put: string[] = [];
  for (let n = 0; n <= yrs; n += 0.25) {
    pts.push(`${px(n)},${py(fv(n))}`);
    put.push(`${px(n)},${py(yearly * n)}`);
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-W / 2 - 70} y={-H / 2 - 150} width={W + 140} height={H + 290} rx={30} fill="#0d1124" stroke={GOLD} strokeWidth={6} />
      {[0, 60000, 120000, 180000].map((v) => (
        <line key={v} x1={-W / 2} x2={W / 2} y1={py(v)} y2={py(v)} stroke="#ffffff22" strokeWidth={3} />
      ))}
      <polyline points={put.join(" ")} fill="none" stroke="#8d99ae" strokeWidth={8} strokeDasharray="14 12" />
      <polyline points={pts.join(" ")} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
      <text {...txt(54, GOLD)} x={0} y={-H / 2 - 70}>${Math.round(fv(yrs)).toLocaleString("en-US")}</text>
      <text {...txt(30, "#8d99ae", 700)} x={0} y={H / 2 + 60}>you put in ${Math.round(yearly * yrs).toLocaleString("en-US")}</text>
      <text {...txt(22, "#8d99ae", 500)} x={0} y={H / 2 + 110}>Illustration: 7%/yr, not guaranteed</text>
    </g>
  );
};

/* =================== SUPERMARKET =================== */
export const STORE = { entrance: 250, milk: 3150, door: 3560, W: 3700 };

const PRODUCTS = ["#e63946", "#ffb703", "#2a9d8f", "#8338ec", "#fb8500", "#06d6a0", "#3a86ff"];

export const Store: React.FC<{ glowMilk?: boolean }> = ({ glowMilk }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-3000} y={-3000} width={10000} height={3720} fill="#eef3f7" />
      <rect x={-3000} y={720} width={10000} height={3000} fill="#d8dde3" />
      {Array.from({ length: 70 }).map((_, i) => (
        <rect key={i} x={-1000 + i * 100} y={720} width={96} height={2000} fill={i % 2 ? "#cfd5dc" : "#d8dde3"} />
      ))}
      {/* entrance */}
      <rect x={60} y={260} width={330} height={460} fill="#9cc6dd" stroke={INK} strokeWidth={6} />
      <line x1={225} y1={260} x2={225} y2={720} stroke={INK} strokeWidth={5} />
      <text {...txt(40)} x={225} y={240}>ENTRANCE</text>
      {/* shelves */}
      {[
        [520, "SNACKS"],
        [1180, "OFFERS"],
        [1840, "BAKERY"],
        [2500, "CANDY"],
      ].map(([x, name], si) => (
        <g key={si}>
          <line x1={(x as number) + 280} y1={-200} x2={(x as number) + 280} y2={110} stroke={INK} strokeWidth={4} />
          <rect x={(x as number) + 150} y={110} width={260} height={70} rx={10} fill={si === 1 ? "#e63946" : INK} />
          <text {...txt(38, "#fff")} x={(x as number) + 280} y={158}>{name}</text>
          <rect x={x as number} y={260} width={560} height={460} fill="#f8f9fa" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x={x as number} y={400 + r * 140} width={560} height={14} fill="#adb5bd" />
              {Array.from({ length: 9 }).map((_, k) => (
                <rect key={k} x={(x as number) + 14 + k * 60} y={400 + r * 140 - 90 + ((k * 7 + r) % 3) * 8} width={48} height={90 - ((k * 7 + r) % 3) * 8} rx={6} fill={PRODUCTS[(k + r + si) % PRODUCTS.length]} stroke={INK} strokeWidth={3} />
              ))}
            </g>
          ))}
        </g>
      ))}
      {/* milk fridge */}
      {glowMilk && <ellipse cx={STORE.milk} cy={480} rx={330 + Math.sin(f / 8) * 20} ry={300} fill="#fff3b0" opacity={0.5} />}
      <rect x={STORE.milk - 250} y={220} width={500} height={500} rx={10} fill="#caf0f8" stroke={INK} strokeWidth={7} />
      <rect x={STORE.milk - 250} y={170} width={500} height={56} rx={8} fill="#0077b6" />
      <text {...txt(42, "#fff")} x={STORE.milk} y={212}>DAIRY</text>
      {[0, 1].map((r) =>
        Array.from({ length: 6 }).map((_, k) => <Milk key={`${r}-${k}`} x={STORE.milk - 200 + k * 80} y={420 + r * 200} s={0.8} />)
      )}
      {/* eggs and bread, also kept toward the back */}
      <rect x={3720} y={300} width={300} height={420} rx={10} fill="#fff3d6" stroke={INK} strokeWidth={6} />
      <rect x={3720} y={250} width={300} height={56} rx={8} fill="#e9a23b" />
      <text {...txt(38, "#fff")} x={3870} y={292}>EGGS</text>
      {[0, 1, 2].map((r) =>
        [0, 1].map((k) => (
          <g key={`e${r}${k}`} transform={`translate(${3760 + k * 130} ${360 + r * 120})`}>
            <rect x={0} y={0} width={110} height={70} rx={8} fill="#c9a66b" stroke={INK} strokeWidth={4} />
            {[0, 1, 2].map((c) => <ellipse key={c} cx={20 + c * 35} cy={20} rx={14} ry={11} fill="#fff8ee" stroke={INK} strokeWidth={2} />)}
          </g>
        ))
      )}
      <rect x={4060} y={300} width={380} height={420} rx={10} fill="#f8f9fa" stroke={INK} strokeWidth={6} />
      <rect x={4060} y={250} width={380} height={56} rx={8} fill="#9c6644" />
      <text {...txt(38, "#fff")} x={4250} y={292}>BREAD</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((k) => (
          <g key={`b${r}${k}`} transform={`translate(${4120 + k * 120} ${400 + r * 120})`}>
            <ellipse cx={0} cy={0} rx={50} ry={30} fill="#d4a373" stroke={INK} strokeWidth={4} />
            {[-20, 0, 20].map((c) => <line key={c} x1={c - 6} y1={-16} x2={c + 6} y2={-2} stroke="#9c6644" strokeWidth={4} />)}
          </g>
        ))
      )}
      {/* back door */}
      <rect x={STORE.door - 90} y={300} width={180} height={420} fill="#6c757d" stroke={INK} strokeWidth={6} />
      <text {...txt(30, "#fff")} x={STORE.door} y={360}>STAFF</text>
      <text {...txt(22, "#fff")} x={STORE.door} y={392}>DELIVERIES</text>
    </g>
  );
};

export const Milk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 0 L -34 -110 L -20 -140 L 20 -140 L 34 -110 L 34 0 Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-34} y={-80} width={68} height={40} fill="#4cc9f0" />
    <text {...txt(18, "#fff")} y={-53}>MILK</text>
  </g>
);

export const Truck: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-420} y={-330} width={560} height={300} rx={10} fill="#f8f9fa" stroke={INK} strokeWidth={7} />
    <text {...txt(56, "#0077b6")} x={-140} y={-170}>FRESH MILK</text>
    <path d="M 140 -230 L 260 -230 L 320 -130 L 320 -30 L 140 -30 Z" fill="#0077b6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={180} y={-210} width={80} height={70} fill="#caf0f8" stroke={INK} strokeWidth={5} />
    {[-300, -120, 230].map((wx) => (
      <circle key={wx} cx={wx} cy={-20} r={48} fill={INK} stroke="#6c757d" strokeWidth={10} />
    ))}
  </g>
);

/** Shopping basket held in front of an actor (coordinates relative to the actor's feet). */
export const Basket: React.FC<{ items: number; at?: number; every?: number }> = ({ items, at = 0, every = 18 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shown = Math.max(0, Math.min(items, Math.floor((f - at) / every) + 1));
  return (
    <g transform="translate(100 -84)">
      {Array.from({ length: shown }).map((_, i) => {
        const p = spring({ frame: f - at - i * every, fps, config: { damping: 10 } });
        const col = PRODUCTS[i % PRODUCTS.length];
        return (
          <rect key={i} x={-70 + ((i * 37) % 110)} y={-60 - Math.floor(i / 3) * 34 - (1 - p) * 300} width={42} height={58} rx={6} fill={col} stroke={INK} strokeWidth={4} transform={`rotate(${((i * 29) % 30) - 15})`} />
        );
      })}
      <path d="M -100 -20 L 100 -20 L 80 80 L -80 80 Z" fill="#e63946" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[-50, 0, 50].map((lx) => (
        <line key={lx} x1={lx} y1={-10} x2={lx * 0.85} y2={70} stroke="#ffb3b8" strokeWidth={5} />
      ))}
      <path d="M -80 -20 Q 0 -120 80 -20" fill="none" stroke={INK} strokeWidth={8} />
      {/* his hand gripping the handle (actor uses pose "basket") */}
      <circle cx={0} cy={-70} r={14} fill="#ffd9b8" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** A milk carton gripped in the hand of an actor using pose "basket" (side -1 when the actor faces left). */
export const HeldMilk: React.FC<{ side?: 1 | -1 }> = ({ side = 1 }) => (
  <g transform={`translate(${side * 100} 0)`}>
    <Milk x={0} y={-64} s={0.7} />
    <circle cx={0} cy={-150} r={14} fill="#ffd9b8" stroke={INK} strokeWidth={5} />
  </g>
);
/** Hands drawn over something held in front of the chest by an actor using pose "hold" (default scale). */
export const HoldHands: React.FC = () => (
  <>
    <circle cx={-31} cy={-206} r={14} fill="#ffd9b8" stroke={INK} strokeWidth={5} />
    <circle cx={31} cy={-206} r={14} fill="#ffd9b8" stroke={INK} strokeWidth={5} />
  </>
);

export const Receipt: React.FC<{ x: number; y: number; dur: number }> = ({ x, y, dur }) => {
  const f = useCurrentFrame();
  const len = interpolate(f, [5, dur * 0.8], [40, 620], clamp);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-90} y={0} width={180} height={len} fill="#fff" stroke={INK} strokeWidth={4} />
      {Array.from({ length: Math.floor(len / 40) }).map((_, i) => (
        <line key={i} x1={-65} x2={20 + ((i * 17) % 40)} y1={30 + i * 40} y2={30 + i * 40} stroke="#adb5bd" strokeWidth={6} />
      ))}
      <rect x={-130} y={-40} width={260} height={50} rx={10} fill="#6c757d" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** Dark data backdrop for any world. */
export const DataBg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-4000} y={-4000} width={10000} height={10000} fill="#0d1124" />
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={(i * 197) % 2400} cy={(((i * 131) % 1080) - f * (0.3 + (i % 4) * 0.1) + 4320) % 1080} r={2 + (i % 3)} fill="#fff" opacity={0.2} />
      ))}
    </g>
  );
};

/* =================== extra props for the longer cuts =================== */
/** Stars circling a head (relative to an actor's feet). */
export const DizzyStars: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(0 -590)">
      {[0, 1, 2, 3].map((i) => {
        const a = f / 10 + (i * Math.PI) / 2;
        return (
          <text key={i} x={Math.cos(a) * 110} y={Math.sin(a) * 30} textAnchor="middle" fontSize={56} fill={GOLD} stroke={INK} strokeWidth={4} paintOrder="stroke" fontFamily="Inter" fontWeight={900}>
            ★
          </text>
        );
      })}
    </g>
  );
};

/** Grey clouds and falling rain over the ocean. */
export const Rain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-4000} y={-3000} width={10400} height={3540} fill="#5c677d" opacity={0.65} />
      {[700, 1050, 1400, 1750].map((x, i) => (
        <g key={x} transform={`translate(${x + Math.sin(f / 40 + i) * 20} ${90 + (i % 2) * 40})`}>
          <ellipse cx={0} cy={0} rx={190} ry={70} fill="#8d99ae" stroke={INK} strokeWidth={5} />
          <ellipse cx={-90} cy={20} rx={110} ry={55} fill="#8d99ae" />
          <ellipse cx={100} cy={25} rx={120} ry={50} fill="#8d99ae" />
        </g>
      ))}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = 500 + ((i * 131) % 1500);
        const y = ((i * 97 + f * 22) % 900) + 120;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 40} stroke="#caf0f8" strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Bucket that fills over the shot. */
export const Bucket: React.FC<{ x: number; y: number; dur: number }> = ({ x, y, dur }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [5, dur - 5], [0.05, 0.9], clamp);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M -80 ${-130 + 120 * (1 - p)} L 80 ${-130 + 120 * (1 - p)} L 68 -8 L -68 -8 Z`} fill="#4cc9f0" />
      <path d="M -90 -140 L 90 -140 L 72 0 L -72 0 Z" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -90 -140 Q 0 -230 90 -140" fill="none" stroke={INK} strokeWidth={6} />
    </g>
  );
};

/** Solar still: sun heats seawater, fresh water condenses on a cover and drips into a cup. */
export const SolarStill: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  // How a real still works: the sun heats the seawater, vapour condenses on the underside of the cover,
  // and the drops run DOWN the cover to collecting gutters at its edges. The salt stays in the seawater.
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-120, 0, 120].map((dx, k) => (
        <path key={k} d={`M ${dx} -250 q 12 -20 0 -40 q -12 -20 0 -40`} fill="none" stroke="#ffffffaa" strokeWidth={5} strokeLinecap="round" transform={`translate(0 ${-((f * 0.8 + k * 20) % 60)})`} />
      ))}
      <path d="M -260 0 Q 0 120 260 0 Z" fill="#219ebc" stroke={INK} strokeWidth={6} />
      <text {...txt(28, "#fff")} y={42}>SEAWATER</text>
      {/* rising vapour */}
      {[0, 1, 2, 3].map((i) => {
        const p = ((f * 0.8 + i * 25) % 100) / 100;
        return <circle key={`v${i}`} cx={-120 + i * 80} cy={-10 - p * 140} r={6 + p * 6} fill="#ffffff" opacity={0.5 * (1 - p)} />;
      })}
      <path d="M -270 0 L 0 -200 L 270 0" fill="#ffffff55" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* fresh-water gutters at the lower edges of the cover */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={`M ${side * 300} -6 Q ${side * 300} 40 ${side * 250} 40 L ${side * 220} 40 Q ${side * 210} 10 ${side * 230} -6 Z`} fill="#caf0f8" stroke={INK} strokeWidth={5} />
          <text {...txt(20, INK)} x={side * 262} y={30}>FRESH</text>
        </g>
      ))}
      {/* drops form under the cover near the top and slide down to the gutters */}
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ((f * 0.9 + i * 30) % 120) / 120;
        const side = i % 2 ? 1 : -1;
        return <circle key={i} cx={side * (40 + 220 * p)} cy={-170 + 170 * p + 10} r={9} fill="#90e0ef" stroke={INK} strokeWidth={2} />;
      })}
    </g>
  );
};

export const LunchBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-120} width={300} height={120} rx={16} fill="#f8f9fa" stroke={INK} strokeWidth={6} />
    <rect x={-135} y={-105} width={130} height={90} rx={10} fill="#ffb703" />
    <rect x={5} y={-105} width={130} height={40} rx={10} fill="#80b918" />
    <rect x={5} y={-58} width={130} height={43} rx={10} fill="#e63946" />
  </g>
);

/** Checkout counter with a glowing candy rack. */
export const Checkout: React.FC<{ x: number; glow?: boolean }> = ({ x, glow }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} 0)`}>
      {glow && <ellipse cx={-260} cy={760} rx={170 + Math.sin(f / 8) * 12} ry={230} fill="#fff3b0" opacity={0.55} />}
      <rect x={-360} y={560} width={200} height={420} rx={10} fill="#ffd6e0" stroke={INK} strokeWidth={6} />
      <text {...txt(34, "#e63946")} x={-260} y={610}>CANDY</text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-345 + k * 62} y={640 + r * 80} width={52} height={60} rx={8} fill={PRODUCTS[(r + k) % PRODUCTS.length]} stroke={INK} strokeWidth={3} />)
      )}
      <rect x={-140} y={760} width={420} height={220} fill="#adb5bd" stroke={INK} strokeWidth={6} />
      <rect x={-140} y={740} width={420} height={30} fill="#343a40" />
      <rect x={180} y={640} width={90} height={110} rx={8} fill="#495057" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/** A handwritten shopping list held up (relative to an actor's feet). */
export const ShoppingList: React.FC = () => (
  <g transform="translate(150 -330) rotate(8)">
    <rect x={-80} y={-110} width={160} height={210} fill="#fffaf0" stroke={INK} strokeWidth={5} />
    <text x={0} y={-60} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={46} fill={INK}>List</text>
    <text x={0} y={0} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={44} fill={INK}>☐ milk</text>
  </g>
);

/** Behind the store: the loading dock where the milk truck backs in, straight next to the dairy cold room. */
export const BackDock: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const back = interpolate(f, [0, d * 0.45], [900, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const walk = interpolate(f, [d * 0.45, d], [0, 1], clamp);
  return (
    <g>
      <rect x={2400} y={-400} width={2600} height={900} fill="#bde0fe" />
      <rect x={2400} y={500} width={2600} height={1200} fill="#adb5bd" />
      {/* back wall of the store */}
      <rect x={2600} y={60} width={1300} height={660} fill="#c9a27a" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={2600} y1={110 + i * 52} x2={3900} y2={110 + i * 52} stroke="#a47148" strokeWidth={3} />)}
      <rect x={2950} y={0} width={420} height={70} rx={10} fill="#0077b6" stroke={INK} strokeWidth={6} />
      <text {...txt(40, "#fff")} x={3160} y={50}>DELIVERIES</text>
      {/* open roll-up door, cold room with milk crates inside */}
      <rect x={2900} y={230} width={520} height={490} fill="#caf0f8" stroke={INK} strokeWidth={7} />
      <rect x={2900} y={200} width={520} height={44} fill="#6c757d" stroke={INK} strokeWidth={5} />
      {[0, 1].map((r) => [0, 1, 2].map((k) => (
        <g key={`c${r}${k}`} transform={`translate(${2960 + k * 150} ${560 - r * 140})`}>
          <rect x={0} y={0} width={120} height={110} rx={6} fill="#1d4e89" stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((m) => <Milk key={m} x={22 + m * 38} y={60} s={0.45} />)}
        </g>
      )))}
      <rect x={2860} y={720} width={600} height={60} fill="#6c757d" stroke={INK} strokeWidth={6} />
      {/* the milk truck reversing up to the dock */}
      <g transform={`translate(${back} 0)`}>
        {/* a real delivery truck is roughly twice a person's height; its rear is backed up to the dock */}
        <g transform="translate(4448 1060) scale(2.4) translate(-4448 -1060)">
          <Truck x={4448} y={1060} />
        </g>
      </g>
      {/* a worker wheeling a crate in */}
      {walk > 0 && (
        <g transform={`translate(${3420 - walk * 330} 0)`}>
          <Actor who="coworker" x={0} y={1000} expr="happy" facing="left" pose="hold">
            <g transform="translate(0 -196)">
              <rect x={-70} y={-40} width={140} height={100} rx={6} fill="#1d4e89" stroke={INK} strokeWidth={4} />
              {[0, 1, 2].map((m) => <Milk key={m} x={-42 + m * 42} y={20} s={0.45} />)}
            </g>
            <HoldHands />
          </Actor>
        </g>
      )}
    </g>
  );
};
