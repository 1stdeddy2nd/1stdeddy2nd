import React from "react";
import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Background, Props } from "./components/Backgrounds";
import { INK, Person, PersonFigure } from "./components/Person";

loadFont({ family: "Caveat", url: staticFile("fonts/caveat-latin-700-normal.woff2"), weight: "700" });
loadFont({ family: "Fredoka", url: staticFile("fonts/fredoka-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: "Playfair", url: staticFile("fonts/playfair-display-latin-700-normal.woff2"), weight: "700" });

const LINE = "Only 12% of employees say their company onboards new people well.";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Simple progressive captions with configurable look. */
const Caption: React.FC<{ style: React.CSSProperties; on: string; off: string; hi: string; bg?: string; bottom?: number }> = ({ style, on, off, hi, bg, bottom = 50 }) => {
  const frame = useCurrentFrame();
  const words = LINE.split(" ");
  const t = interpolate(frame, [20, 250], [0, words.length], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom, display: "flex", justifyContent: "center" }}>
      <div style={{ maxWidth: 1300, textAlign: "center", padding: "10px 30px", borderRadius: 18, background: bg, ...style }}>
        {words.map((w, i) => (
          <span key={i} style={{ color: i < Math.floor(t) ? on : i === Math.floor(t) ? hi : off, margin: "0 0.22em", display: "inline-block" }}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
};

const Tag: React.FC<{ n: number; name: string; dark?: boolean }> = ({ n, name, dark }) => (
  <div style={{ position: "absolute", left: 30, top: 26, fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: dark ? "#fff" : INK, background: dark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.8)", padding: "6px 18px", borderRadius: 10 }}>
    OPTION {n} · {name}
  </div>
);

/* ---------------- 1. Warm flat cartoon ---------------- */
const V1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 50, fps, config: { damping: 10 } });
  const count = Math.round(interpolate(frame, [55, 120], [0, 12], clamp));
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Background setting="office" />
        <Props props={["desk"]} />
        <Person who="leo" expr={frame < 70 ? "happy" : "shocked"} pose="idle" x={0.25} enter="left" />
        <g transform={`translate(1430 380) rotate(4) scale(${p})`}>
          <rect x={-260} y={-170} width={520} height={340} rx={30} fill="#fff" stroke={INK} strokeWidth={8} />
          <text x={0} y={40} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={200} fill="#e63946">{count}%</text>
          <text x={0} y={120} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={40} fill={INK}>onboard people well</text>
        </g>
      </svg>
      <Caption style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 56 }} on="#fff" off="rgba(255,255,255,0.4)" hi="#ffd23f" bg="rgba(15,17,30,0.6)" />
      <Tag n={1} name="Warm Cartoon" />
    </AbsoluteFill>
  );
};

/* ---------------- 2. Dark premium motion graphics ---------------- */
const V2 = () => {
  const frame = useCurrentFrame();
  const glow = interpolate(frame, [0, 60], [0, 1], clamp);
  const count = interpolate(frame, [30, 140], [0, 12], { ...clamp, easing: Easing.out(Easing.cubic) });
  const lit = Math.round(count);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #1d2550 0%, #070914 70%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="g2">
            <stop offset="0" stopColor="#ffcf5a" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffcf5a" stopOpacity={0} />
          </radialGradient>
        </defs>
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={(i * 211) % 1920} cy={((i * 97) % 1080) - ((frame * (0.2 + (i % 4) * 0.1)) % 1080) + (i % 2 ? 1080 : 0)} r={1.5 + (i % 3)} fill="#fff" opacity={0.25} />
        ))}
        <circle cx={1250} cy={480} r={380 * glow} fill="url(#g2)" />
        {/* gauge */}
        <line x1={160} y1={180} x2={160} y2={880} stroke="#ffffff55" strokeWidth={3} />
        {Array.from({ length: 11 }).map((_, i) => (
          <g key={i}>
            <line x1={160} y1={880 - i * 70} x2={i % 5 === 0 ? 200 : 185} y2={880 - i * 70} stroke="#ffffff66" strokeWidth={3} />
            {i % 5 === 0 && <text x={215} y={890 - i * 70} fill="#ffffff88" fontSize={26} fontFamily="Inter">{i * 10}%</text>}
          </g>
        ))}
        <line x1={150} y1={880 - count * 7} x2={300} y2={880 - count * 7} stroke="#ffcf5a" strokeWidth={4} />
        {/* 100 dot grid */}
        {Array.from({ length: 100 }).map((_, i) => {
          const on = i < lit;
          return (
            <circle key={i} cx={1000 + (i % 10) * 52} cy={240 + Math.floor(i / 10) * 52} r={16} fill={on ? "#ffcf5a" : "#ffffff1c"} style={{ filter: on ? "drop-shadow(0 0 10px #ffcf5a)" : undefined }} />
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 360, top: 230, opacity: glow }}>
        <div style={{ fontFamily: "Inter", fontWeight: 300, fontSize: 34, letterSpacing: 14, color: "#c9cfee" }}>FIRST JOB REALITY</div>
        <div style={{ fontFamily: "Playfair", fontWeight: 700, fontSize: 240, color: "#ffcf5a", textShadow: "0 0 40px rgba(255,207,90,0.6)", lineHeight: 1 }}>{count.toFixed(0)}%</div>
        <div style={{ fontFamily: "Inter", fontWeight: 500, fontSize: 40, color: "#fff", maxWidth: 520 }}>onboard new people well</div>
        <div style={{ fontFamily: "Inter", fontSize: 24, color: "#7c83a8", marginTop: 18 }}>Source: Gallup</div>
      </div>
      <Caption style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 46, letterSpacing: 1 }} on="#fff" off="rgba(255,255,255,0.3)" hi="#ffcf5a" />
      <Tag n={2} name="Dark Premium" dark />
    </AbsoluteFill>
  );
};

/* ---------------- 3. Mix: cartoon story -> premium data ---------------- */
const V3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cut = 150;
  const wipe = interpolate(frame, [cut - 12, cut + 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const bubble = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const lit = Math.round(interpolate(frame, [cut + 10, cut + 90], [0, 12], clamp));
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <Background setting="office" />
        <Props props={["desk"]} />
        <Person who="leo" expr="worried" pose="think" x={0.3} enter="pop" />
      </svg>
      <div style={{ position: "absolute", left: 680, top: 180, transform: `scale(${bubble})`, transformOrigin: "bottom left", fontFamily: "Inter", fontWeight: 800, fontSize: 52, background: "#fff", border: `6px solid ${INK}`, borderRadius: 60, padding: "22px 40px", color: INK }}>
        So... where's the manual?
      </div>
      <AbsoluteFill style={{ clipPath: `circle(${wipe * 120}% at 50% 50%)`, background: "radial-gradient(circle at 50% 40%, #1d2550 0%, #070914 70%)" }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
          {Array.from({ length: 100 }).map((_, i) => (
            <g key={i} transform={`translate(${1060 + (i % 10) * 64} ${200 + Math.floor(i / 10) * 64})`}>
              <circle r={14} cy={-10} fill={i < lit ? "#ffcf5a" : "#ffffff22"} />
              <rect x={-14} y={6} width={28} height={22} rx={10} fill={i < lit ? "#ffcf5a" : "#ffffff22"} />
            </g>
          ))}
        </svg>
        <div style={{ position: "absolute", left: 180, top: 300 }}>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 260, color: "#ffcf5a", lineHeight: 1, textShadow: "0 0 40px rgba(255,207,90,0.5)" }}>{lit}%</div>
          <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 48, color: "#fff", maxWidth: 700 }}>of employees say they were onboarded well</div>
        </div>
      </AbsoluteFill>
      <Caption style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 56 }} on="#fff" off="rgba(255,255,255,0.4)" hi="#ffd23f" bg="rgba(15,17,30,0.6)" />
      <Tag n={3} name="Mix: Cartoon + Data" dark={frame > cut} />
    </AbsoluteFill>
  );
};

/* ---------------- 4. Notebook doodle ---------------- */
const V4 = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [70, 130], [1, 0], clamp);
  const arrow = interpolate(frame, [130, 170], [1, 0], clamp);
  const textIn = interpolate(frame, [40, 70], [0, 1], clamp);
  const jitter = Math.floor(frame / 8) % 3; // "boiling" line effect
  return (
    <AbsoluteFill style={{ background: "#fbf6e9" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <filter id={`rough${jitter}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={jitter + 1} />
            <feDisplacementMap in="SourceGraphic" scale={6} />
          </filter>
        </defs>
        {Array.from({ length: 22 }).map((_, i) => (
          <line key={i} x1={0} x2={1920} y1={60 + i * 50} y2={60 + i * 50} stroke="#b8cde8" strokeWidth={2} />
        ))}
        <line x1={180} x2={180} y1={0} y2={1080} stroke="#e8a0a0" strokeWidth={3} />
        <g filter={`url(#rough${jitter})`}>
          <g transform="translate(560 960) scale(1.2)" style={{ filter: "saturate(0.75)" }}>
            <PersonFigure who="leo" expr={frame < 90 ? "neutral" : "shocked"} pose="point" t={frame} />
          </g>
          <ellipse cx={1290} cy={430} rx={250} ry={170} fill="none" stroke="#e63946" strokeWidth={10} strokeDasharray={1400} strokeDashoffset={1400 * draw} transform="rotate(-6 1290 430)" />
          <path d="M 900 560 Q 1000 470 1060 470" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * arrow} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 1090, top: 300, fontFamily: "Caveat", fontWeight: 700, fontSize: 230, color: INK, opacity: textIn, transform: "rotate(-5deg)" }}>12%</div>
      <div style={{ position: "absolute", left: 1000, top: 640, fontFamily: "Caveat", fontWeight: 700, fontSize: 72, color: "#1d4e89", opacity: textIn, transform: "rotate(-3deg)", maxWidth: 800 }}>
        get good onboarding!
      </div>
      <Caption style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 64 }} on={INK} off="rgba(38,34,43,0.3)" hi="#e63946" bg="rgba(255,255,255,0.7)" />
      <Tag n={4} name="Notebook Doodle" />
    </AbsoluteFill>
  );
};

/* ---------------- 5. Pastel isometric ---------------- */
const S = 46;
const iso = (x: number, y: number, z: number, cx = 760, cy = 560) => [cx + (x - y) * 0.866 * S, cy + (x + y) * 0.5 * S - z * S];
const pts = (a: number[][]) => a.map((p) => p.join(",")).join(" ");
const Box: React.FC<{ x: number; y: number; z: number; w: number; d: number; h: number; top: string; left: string; right: string; cx?: number; cy?: number }> = ({ x, y, z, w, d, h, top, left, right, cx, cy }) => {
  const P = (a: number, b: number, c: number) => iso(a, b, c, cx, cy);
  return (
    <g>
      <polygon points={pts([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={left} />
      <polygon points={pts([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)])} fill={right} />
      <polygon points={pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={top} />
    </g>
  );
};
const V5 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const bar = interpolate(frame, [60, 150], [0, 12], { ...clamp, easing: Easing.out(Easing.cubic) });
  const float = Math.sin(frame / 25) * 8;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg, #ffe5d9 0%, #e7dcff 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={`translate(0 ${(1 - rise) * 400 + float})`}>
          <ellipse cx={760} cy={880} rx={520} ry={90} fill="#b9a6e0" opacity={0.35} />
          <Box x={-6} y={-6} z={-1} w={12} d={12} h={1} top="#fff7f0" left="#f3c4b5" right="#e9b0a0" />
          {/* desk */}
          <Box x={-3} y={-4} z={0} w={5} d={2.4} h={1.8} top="#ffd6a5" left="#e9b98a" right="#d9a676" />
          <Box x={-1.5} y={-3.6} z={1.8} w={1.8} d={0.2} h={1.3} top="#a3b8ff" left="#8aa0f0" right="#7389df" />
          {/* plant */}
          <Box x={3.5} y={-4.5} z={0} w={1} d={1} h={1} top="#f4978e" left="#e57f75" right="#d66d63" />
          <circle cx={iso(4, -4, 2.2)[0]} cy={iso(4, -4, 2.2)[1]} r={40} fill="#95d5b2" />
          {/* bars */}
          <Box x={-4} y={2.5} z={0} w={1.4} d={1.4} h={8 * 0.0001 + 8} top="#ffffffdd" left="#ffffffaa" right="#ffffff88" />
          <Box x={-1.8} y={2.5} z={0} w={1.4} d={1.4} h={(bar / 100) * 8} top="#ffd166" left="#f4b942" right="#e0a52c" />
        </g>
        <g transform={`translate(${iso(1.5, 1, 0)[0]} ${iso(1.5, 1, 0)[1] + (1 - rise) * 400 + float}) scale(0.62)`}>
          <PersonFigure who="leo" expr="neutral" pose="present" t={frame} />
        </g>
      </svg>
      <div style={{ position: "absolute", right: 150, top: 220, textAlign: "right" }}>
        <div style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 230, color: "#5a4fcf", lineHeight: 1 }}>{bar.toFixed(0)}%</div>
        <div style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 54, color: "#3d3561", maxWidth: 620 }}>of new hires get good onboarding</div>
        <div style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 30, color: "#8a80b8", marginTop: 14 }}>vs 100% who need it</div>
      </div>
      <Caption style={{ fontFamily: "Fredoka", fontWeight: 600, fontSize: 54 }} on="#3d3561" off="rgba(61,53,97,0.3)" hi="#5a4fcf" bg="rgba(255,255,255,0.65)" />
      <Tag n={5} name="Pastel Isometric" />
    </AbsoluteFill>
  );
};

export const StyleDemo: React.FC<{ variant: number }> = ({ variant }) => {
  const V = [V1, V2, V3, V4, V5][variant - 1];
  return <V />;
};
