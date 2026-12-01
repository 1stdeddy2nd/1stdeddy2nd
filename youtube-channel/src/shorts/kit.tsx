/**
 * Building blocks for vertical Shorts (1080x1920, 60fps):
 * a wide "world" drawn in world units, a moving camera, actors, props, and Knox-style captions.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INK, LeoLook, PersonFigure } from "../components/Person";
import type { Expression, Pose, Who } from "../types";

export const SW = 1080;
export const SH = 1920;
const GOLD = "#ffcf5a";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------------- camera ---------------- */
export type Cam = { x: number; y: number; z: number };

/** Interpolated camera; world height 1080 fills the screen at z=1. */
export const CameraView: React.FC<{ from: Cam; to?: Cam; duration: number; children: React.ReactNode; shake?: number }> = ({ from, to, duration, children, shake = 0 }) => {
  const f = useCurrentFrame();
  const { width: VW, height: VH } = useVideoConfig(); // works for vertical Shorts and 16:9 long videos
  const p = interpolate(f, [0, Math.max(duration - 1, 1)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const t = to ?? from;
  const x = from.x + (t.x - from.x) * p;
  const y = from.y + (t.y - from.y) * p;
  const z = from.z + (t.z - from.z) * p;
  const s = (VH / 1080) * z;
  const sh = shake ? Math.sin(f * 1.7) * shake * Math.max(0, 1 - f / 20) : 0;
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} width={VW} height={VH} style={{ position: "absolute" }}>
      <g transform={`translate(${VW / 2 - x * s + sh} ${VH / 2 - y * s}) scale(${s})`}>{children}</g>
    </svg>
  );
};

/* ---------------- actors ---------------- */
export const Actor: React.FC<{
  who: Who;
  x: number;
  y?: number;
  expr?: Expression;
  pose?: Pose;
  facing?: "left" | "right";
  scale?: number;
  /** move from x to `to` between frames [start, end] */
  to?: number;
  start?: number;
  end?: number;
  pop?: boolean;
  /** Alternative main-character look (only applies to who="leo"). */
  look?: LeoLook;
  children?: React.ReactNode;
}> = ({ who, x, y = 1000, expr = "neutral", pose = "idle", facing = "right", scale = 1.25, to, start = 0, end = 30, pop, look, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const px = to === undefined ? x : interpolate(f, [start, end], [x, to], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const moving = to !== undefined && f >= start && f <= end;
  const sc = pop ? spring({ frame: f, fps, config: { damping: 12 } }) : 1;
  const flip = facing === "left" ? -1 : 1;
  return (
    <g transform={`translate(${px} ${y})`}>
      <g transform={`scale(${scale * sc * flip} ${scale * sc})`}>
        <PersonFigure who={who} expr={expr} pose={moving && pose === "idle" ? "walk" : pose} t={f} leoLook={look} walking={moving && pose !== "idle"} />
      </g>
      {children}
    </g>
  );
};

/** Face center of an actor standing at (x, y) at default scale. */
export const face = (x: number, y = 1000, scale = 1.25) => ({ x, y: y - 345 * scale });

/* ---------------- the office world (2400 x 1080) ---------------- */
export const OFFICE = { W: 2400, door: 260, leoDesk: 1160, maya: 1760, meeting: 2040, calendar: 1790 };

const Cubicle: React.FC<{ x: number; who: Who; expr: Expression; facing: "left" | "right"; mon: string }> = ({ x, who, expr, facing, mon }) => (
  <g>
    <Actor who={who} x={x} y={700} scale={0.72} expr={expr} pose="type" facing={facing} />
    <rect x={x - 60} y={560} width={120} height={80} rx={6} fill="#30343f" stroke={INK} strokeWidth={4} />
    <rect x={x - 50} y={568} width={100} height={62} fill={mon} />
    <rect x={x - 170} y={640} width={340} height={90} rx={6} fill="#b9c4d0" stroke={INK} strokeWidth={5} />
    <rect x={x - 170} y={640} width={340} height={16} fill="#8e9aab" />
  </g>
);

export const Office: React.FC<{ crowd?: Expression; doorOpen?: number; meetingDoor?: number }> = ({ crowd = "neutral", doorOpen = 0, meetingDoor = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-2000} y={-2000} width={6400} height={2720} fill="#f3e6d3" />
      <rect x={-2000} y={720} width={6400} height={2000} fill="#c99a6e" />
      <rect x={-2000} y={712} width={6400} height={16} fill="#a97c54" />
      {Array.from({ length: 30 }).map((_, i) => (
        <line key={i} x1={-400 + i * 140} y1={728} x2={-560 + i * 140} y2={1600} stroke="#b88a60" strokeWidth={4} />
      ))}
      {/* windows */}
      <rect x={480} y={110} width={1230} height={300} rx={10} fill="#e9dcc6" stroke={INK} strokeWidth={6} />
      <rect x={494} y={124} width={1202} height={272} fill="#a8d8f0" />
      <ellipse cx={500 + ((f * 0.6) % 1300)} cy={170} rx={70} ry={22} fill="#fff" opacity={0.9} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const bh = 120 + ((i * 47) % 130);
        return <rect key={i} x={510 + i * 132} y={396 - bh} width={96} height={bh} fill="#87a3b8" />;
      })}
      {[1, 2, 3].map((i) => (
        <rect key={i} x={480 + i * 307} y={110} width={10} height={300} fill="#e9dcc6" />
      ))}
      {/* entrance door */}
      <rect x={120} y={300} width={280} height={420} fill="#5c4033" stroke={INK} strokeWidth={6} />
      <rect x={135} y={315} width={250} height={405} fill="#2b2b2b" />
      <g transform={`translate(${135 + doorOpen * 200} 0)`}>
        <rect x={0} y={315} width={250} height={405} fill="#a0674b" stroke={INK} strokeWidth={5} />
        <circle cx={220} cy={520} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
      </g>
      {/* clock */}
      <circle cx={260} cy={190} r={56} fill="#fff" stroke={INK} strokeWidth={6} />
      <line x1={260} y1={190} x2={260} y2={156} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={260} y1={190} x2={260 + Math.cos(f / 40) * 30} y2={190 + Math.sin(f / 40) * 30} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {/* meeting room */}
      <rect x={1880} y={230} width={520} height={490} fill="#cfe3ef" opacity={0.75} stroke={INK} strokeWidth={6} />
      <rect x={1880} y={168} width={520} height={56} rx={8} fill={INK} />
      <text x={2140} y={208} textAnchor="middle" fill="#fff" fontFamily="Inter" fontWeight={900} fontSize={34}>MEETING ROOM</text>
      <rect x={2200} y={560} width={160} height={14} fill="#8a5a3c" />
      <g transform={`translate(${1950 + (1 - meetingDoor) * 170} 0)`}>
        <rect x={0} y={250} width={170} height={470} fill="#9cc6dd" opacity={0.85} stroke={INK} strokeWidth={5} />
        <rect x={140} y={470} width={10} height={60} rx={4} fill={INK} />
      </g>
      {/* plant + printer */}
      <g transform="translate(430 720)">
        <path d="M -40 -110 L 40 -110 L 30 0 L -30 0 Z" fill="#e07a5f" stroke={INK} strokeWidth={5} />
        <path d="M 0 -110 Q -70 -200 -20 -250 Q 0 -180 0 -110" fill="#55a630" stroke={INK} strokeWidth={4} />
        <path d="M 0 -110 Q 70 -190 30 -260 Q 10 -190 0 -110" fill="#80b918" stroke={INK} strokeWidth={4} />
      </g>
      {/* cubicles with coworkers */}
      {/* placed so no coworker's head sits right behind Leo (x 1010, 1150, 1450) or Maya (1760, 1820) */}
      <Cubicle x={640} who="extraA" expr={crowd} facing="right" mon="#7cc6ff" />
      <Cubicle x={1640} who="extraB" expr={crowd} facing="left" mon="#ffd6a5" />
      <Cubicle x={840} who="extraC" expr={crowd} facing="right" mon="#b8f2e6" />
    </g>
  );
};

/** Leo's front desk; draw after the actor standing behind it. */
export const FrontDesk: React.FC<{ x?: number }> = ({ x = OFFICE.leoDesk }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x - 280} 0)`}>
      <rect x={0} y={800} width={560} height={28} rx={6} fill="#a0674b" stroke={INK} strokeWidth={6} />
      <rect x={20} y={828} width={520} height={90} fill="#8b5a42" stroke={INK} strokeWidth={5} />
      <rect x={30} y={918} width={24} height={110} fill="#7b4d38" stroke={INK} strokeWidth={5} />
      <rect x={506} y={918} width={24} height={110} fill="#7b4d38" stroke={INK} strokeWidth={5} />
      <rect x={440} y={752} width={46} height={50} rx={6} fill="#fff" stroke={INK} strokeWidth={4} />
      <path d={`M 452 740 q 6 -${10 + Math.sin(f / 10) * 4} 0 -24`} stroke="#bbb" strokeWidth={4} fill="none" />
    </g>
  );
};

/* ---------------- props ---------------- */
/** `back`: we see the lid from behind, because the person at the desk faces the screen. */
export const Laptop: React.FC<{ x: number; drop?: number; screen?: string; back?: boolean; children?: React.ReactNode }> = ({ x, drop, screen = "#7cc6ff", back, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = drop === undefined ? 1 : spring({ frame: f - drop, fps, config: { damping: 9, mass: 0.7 } });
  if (back)
    return (
      <g transform={`translate(${x} ${-500 * (1 - p)})`}>
        <path d="M -120 800 L 120 800 L 132 812 L -132 812 Z" fill="#7d8894" stroke={INK} strokeWidth={4} />
        <path d="M -100 800 L -88 664 L 88 664 L 100 800 Z" fill="#aeb8c4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={0} cy={726} r={16} fill="#e9eef3" stroke={INK} strokeWidth={3} />
        <path d={`M -86 664 L 86 664`} stroke="#7cc6ff" strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(f / 8)} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${-500 * (1 - p)})`}>
      <path d="M -110 800 L 110 800 L 130 812 L -130 812 Z" fill="#9aa5b1" stroke={INK} strokeWidth={4} />
      <rect x={-92} y={656} width={184} height={144} rx={8} fill="#cfd8e3" stroke={INK} strokeWidth={5} />
      <rect x={-78} y={670} width={156} height={116} fill={screen} />
      {children}
    </g>
  );
};

export const StickyNote: React.FC<{ x: number; y: number; text: string; at?: number }> = ({ x, y, text, at = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 8 } });
  return (
    <g transform={`translate(${x} ${y}) rotate(-8) scale(${f < at ? 0 : 2.4 - 1.4 * p})`} opacity={f < at ? 0 : 1}>
      <rect x={-62} y={-44} width={124} height={88} fill="#fff176" stroke={INK} strokeWidth={3} />
      <text x={0} y={8} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={30} fill={INK}>{text}</text>
    </g>
  );
};

export const Calendar: React.FC<{ x: number; y: number; weeks: number; perWeek: number; title?: string }> = ({ x, y, weeks, perWeek, title = "WEEK" }) => {
  const f = useCurrentFrame();
  const n = Math.min(weeks, 1 + Math.floor(f / perWeek));
  const flip = (f % perWeek) / perWeek;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-80} y={-20} width={160} height={190} rx={10} fill="#fff" stroke={INK} strokeWidth={6} />
      <rect x={-80} y={-20} width={160} height={50} rx={10} fill="#e63946" stroke={INK} strokeWidth={6} />
      <text x={0} y={16} textAnchor="middle" fill="#fff" fontFamily="Inter" fontWeight={900} fontSize={28}>{title}</text>
      <text x={0} y={140} textAnchor="middle" fill={INK} fontFamily="Inter" fontWeight={900} fontSize={110}>{n}</text>
      {n < weeks && flip > 0.75 && <rect x={-80} y={30} width={160} height={140 * (1 - (flip - 0.75) * 4)} fill="#f1f1f1" stroke={INK} strokeWidth={4} />}
    </g>
  );
};

export const PaperStack: React.FC<{ x: number; y: number; grow: [number, number]; max: number }> = ({ x, y, grow, max }) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, grow, [1, max], clamp));
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={-70 + ((i * 7) % 11) - 5} y={-i * 12 - 10} width={140} height={12} fill={i % 2 ? "#fff" : "#f4f4f4"} stroke={INK} strokeWidth={3} />
      ))}
    </g>
  );
};

export const Stamp: React.FC<{ x: number; y: number; text: string; at: number }> = ({ x, y, text, at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 6], [3, 1], clamp);
  return (
    <g transform={`translate(${x} ${y}) rotate(-14) scale(${p})`} opacity={interpolate(f, [at, at + 3], [0, 1], clamp)}>
      <rect x={-170} y={-60} width={340} height={120} rx={14} fill="none" stroke="#e63946" strokeWidth={12} />
      <text x={0} y={30} textAnchor="middle" fill="#e63946" fontFamily="Inter" fontWeight={900} fontSize={86}>{text}</text>
    </g>
  );
};

export const Bulb: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: { damping: 9 } });
  if (f < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={0} y1={-70} x2={0} y2={-95} stroke={GOLD} strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45} 0 0) translate(0 ${-Math.sin(f / 6) * 4})`} />
      ))}
      <circle r={48} fill="#fff3b0" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={44} width={40} height={26} rx={5} fill="#9aa5b1" stroke={INK} strokeWidth={4} />
    </g>
  );
};

export const Sweat: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  const d = (f * 1.5) % 60;
  return <path transform={`translate(${x} ${y + d})`} d="M 0 -18 q 12 18 0 24 q -12 -6 0 -24" fill="#7cc6ff" stroke={INK} strokeWidth={3} opacity={1 - d / 60} />;
};

export const Zipper: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0 }) => {
  const f = useCurrentFrame();
  const w = interpolate(f, [at, at + 15], [0, 80], clamp);
  return (
    <g transform={`translate(${x - 40} ${y})`}>
      <rect x={-4} y={-12} width={w + 8} height={24} rx={6} fill="#ddd" stroke={INK} strokeWidth={3} />
      {Array.from({ length: Math.floor(w / 8) }).map((_, i) => (
        <line key={i} x1={i * 8 + 4} y1={-8} x2={i * 8 + 4} y2={8} stroke={INK} strokeWidth={2} />
      ))}
      <rect x={w - 4} y={-16} width={14} height={32} rx={4} fill="#9aa5b1" stroke={INK} strokeWidth={3} />
    </g>
  );
};

export const SpeedLines: React.FC<{ x: number; y: number; dir?: 1 | -1 }> = ({ x, y, dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`} opacity={0.7}>
      {[0, 1, 2, 3].map((i) => {
        const o = ((f * 9 + i * 40) % 160) * dir;
        return <line key={i} x1={-dir * 80 - o} y1={-300 + i * 70} x2={-dir * 220 - o} y2={-300 + i * 70} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Speech / thought bubble in world units. */
export const WBubble: React.FC<{ x: number; y: number; lines: string[]; at?: number; thought?: boolean; tail?: "left" | "right"; size?: number; children?: React.ReactNode; w?: number; h?: number }> = ({
  x,
  y,
  lines,
  at = 0,
  thought,
  tail = "left",
  size = 44,
  children,
  w,
  h,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const p = spring({ frame: f - at, fps, config: { damping: 11 } });
  const width = w ?? Math.max(...lines.map((l) => l.length)) * size * 0.56 + 70;
  const height = h ?? lines.length * size * 1.2 + 50;
  const tx = tail === "left" ? -width / 2 + 60 : width / 2 - 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      {thought ? (
        <>
          <circle cx={tx} cy={height / 2 + 34} r={16} fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={tx - (tail === "left" ? 14 : -14)} cy={height / 2 + 70} r={10} fill="#fff" stroke={INK} strokeWidth={5} />
        </>
      ) : (
        <path d={`M ${tx - 24} ${height / 2 - 6} L ${tx + (tail === "left" ? -30 : 30)} ${height / 2 + 50} L ${tx + 24} ${height / 2 - 6}`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      )}
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={thought ? height / 2.2 : 28} fill="#fff" stroke={INK} strokeWidth={6} />
      {!thought && <rect x={tx - 20} y={height / 2 - 9} width={40} height={8} fill="#fff" />}
      {lines.map((l, i) => (
        <text key={i} x={0} y={-height / 2 + 25 + size + i * size * 1.2} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={size} fill={INK}>
          {l}
        </text>
      ))}
      {children}
    </g>
  );
};

/* ---------------- screen overlays ---------------- */
export const TopLabel: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const top = height > width ? 300 : 60;
  const p = spring({ frame: f - 2, fps, config: { damping: 12 } });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${p}) rotate(-3deg)` }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 84, color: INK, background: GOLD, padding: "6px 34px", borderRadius: 16, border: `7px solid ${INK}`, boxShadow: `9px 9px 0 ${INK}` }}>{text}</div>
    </div>
  );
};

export type Word = { word: string; start: number; end: number };

/** Knox-style captions: 1–2 big words at a time, no punctuation. */
export const BigCaption: React.FC<{ words: Word[] }> = ({ words }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  // karaoke captions: groups of up to 3 words (never across a sentence break); each word appears
  // the moment it is spoken, and the word being spoken right now is yellow and pops
  const groups: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    const chars = cur.reduce((n, x) => n + x.word.length + 1, 0);
    if (cur.length === 3 || /[.!?,;:]$/.test(w.word) || chars > 16) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) groups.push(cur);
  const lead = 0.04;
  const gi = groups.findIndex((g, i) => t >= g[0].start - lead && (i === groups.length - 1 || t < groups[i + 1][0].start - lead));
  if (gi < 0) return null;
  const g = groups[gi];
  const shown = g.filter((w) => t >= w.start - lead);
  const curIdx = shown.length - 1;
  return (
    <div style={{ position: "absolute", top: 1180, left: 40, right: 40, display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
      {g.map((w, i) => {
        const visible = i < shown.length;
        const local = f - Math.round((w.start - lead) * fps);
        const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 300 } });
        const isCur = i === curIdx;
        return (
          <span
            key={i}
            style={{
              fontFamily: "Inter",
              fontWeight: 900,
              fontSize: 112,
              lineHeight: 1.08,
              color: isCur ? "#ffd36e" : "#fff",
              WebkitTextStroke: `14px ${INK}`,
              paintOrder: "stroke fill",
              textShadow: "0 8px 0 rgba(0,0,0,0.25)",
              display: "inline-block",
              margin: "0 16px",
              visibility: visible ? "visible" : "hidden",
              transform: `scale(${visible ? (isCur ? 0.85 + 0.2 * pop : 1) : 0.6})`,
            }}
          >
            {w.word.replace(/[.,:;!?"“”…]/g, "")}
          </span>
        );
      })}
    </div>
  );
};

export const Fill: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#f3e6d3" }}>{children}</AbsoluteFill>;
