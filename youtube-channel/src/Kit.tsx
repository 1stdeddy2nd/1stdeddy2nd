import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "./components/Backgrounds";
import { INK, PersonFigure } from "./components/Person";
import { YELLOW } from "./components/Scenes";
import type { Expression, Pose, Setting, Who } from "./types";

const DARK = "radial-gradient(circle at 50% 40%, #1d2550 0%, #070914 75%)";
const h = (size: number, color = "#fff"): React.CSSProperties => ({ fontFamily: "Inter", fontWeight: 900, fontSize: size, color });

const Header: React.FC<{ title: string; sub: string }> = ({ title, sub }) => (
  <div style={{ position: "absolute", left: 70, top: 50 }}>
    <div style={h(64, YELLOW)}>{title}</div>
    <div style={{ ...h(30, "#a9b0d6"), fontWeight: 600 }}>{sub}</div>
  </div>
);

const Fig: React.FC<{ who: Who; expr: Expression; pose: Pose; x: number; y: number; s: number; t?: number }> = ({ who, expr, pose, x, y, s, t = 40 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <PersonFigure who={who} expr={expr} pose={pose} t={t} />
  </g>
);

const Cap: React.FC<{ x: number; y: number; text: string; color?: string; size?: number }> = ({ x, y, text, color = "#fff", size = 32 }) => (
  <text x={x} y={y} textAnchor="middle" fill={color} fontFamily="Inter" fontWeight={800} fontSize={size}>
    {text}
  </text>
);

/** Sheet 1: cast + palette + type */
export const CastSheet = () => (
  <AbsoluteFill style={{ background: DARK }}>
    <Header title="STYLE KIT · CAST" sub="Option 3 — cartoon story + dark data" />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
      <rect x={60} y={170} width={1060} height={760} rx={30} fill="#f4e9d8" />
      <Fig who="leo" expr="happy" pose="wave" x={280} y={840} s={1.05} />
      <Fig who="boss" expr="neutral" pose="idle" x={590} y={840} s={1.05} />
      <Fig who="coworker" expr="happy" pose="idle" x={900} y={840} s={1.05} />
      <Cap x={280} y={900} text="LEO · hero" color={INK} />
      <Cap x={590} y={900} text="MAYA · manager" color={INK} />
      <Cap x={900} y={900} text="SAM · coworker" color={INK} />
    </svg>
    <div style={{ position: "absolute", left: 1180, top: 170, width: 680 }}>
      <div style={h(38)}>Palette</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16 }}>
        {[
          ["#ffcf5a", "Gold"],
          ["#070914", "Night"],
          ["#1d2550", "Navy"],
          ["#3a86ff", "Leo blue"],
          ["#e85d75", "Maya rose"],
          ["#2ec4b6", "Sam teal"],
          ["#f4e9d8", "Paper"],
          ["#26222b", "Ink"],
        ].map(([c, n]) => (
          <div key={c} style={{ width: 150 }}>
            <div style={{ height: 80, borderRadius: 14, background: c, border: "3px solid #ffffff33" }} />
            <div style={{ ...h(22, "#c9cfee"), fontWeight: 600, marginTop: 6 }}>{n}</div>
          </div>
        ))}
      </div>
      <div style={{ ...h(38), marginTop: 40 }}>Type</div>
      <div style={{ ...h(84, YELLOW), textShadow: "0 0 40px rgba(255,207,90,0.55)", lineHeight: 1.1 }}>12%</div>
      <div style={h(44)}>Headlines · Inter Black</div>
      <div style={{ ...h(34, "#c9cfee"), fontWeight: 600, marginTop: 8 }}>Body text · Inter SemiBold</div>
      <div style={{ marginTop: 24, display: "inline-block", ...h(40), padding: "8px 22px", borderRadius: 14, background: "rgba(15,17,30,0.6)" }}>
        Captions with <span style={{ color: YELLOW }}>current</span> word
      </div>
    </div>
  </AbsoluteFill>
);

const EXPRS: Expression[] = ["neutral", "happy", "sad", "shocked", "worried", "determined", "tired"];
const POSES: Pose[] = ["idle", "wave", "cheer", "point", "present", "think", "phone", "shrug", "slump", "walk"];

/** Sheet 2: expressions & poses */
export const MoodSheet = () => (
  <AbsoluteFill style={{ background: "#f4e9d8" }}>
    <div style={{ position: "absolute", left: 70, top: 40, ...h(56, INK) }}>LEO · EXPRESSIONS & POSES</div>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
      {EXPRS.map((e, i) => (
        <g key={e}>
          <Fig who="leo" expr={e} pose="idle" x={170 + i * 263} y={520} s={0.72} />
          <Cap x={170 + i * 263} y={565} text={e} color={INK} size={28} />
        </g>
      ))}
      <line x1={60} x2={1860} y1={600} y2={600} stroke="#d8c7ab" strokeWidth={4} />
      {POSES.map((p, i) => (
        <g key={p}>
          <Fig who="leo" expr={p === "slump" ? "sad" : p === "cheer" ? "happy" : "neutral"} pose={p} x={130 + i * 185} y={1000} s={0.58} t={23} />
          <Cap x={130 + i * 185} y={1050} text={p} color={INK} size={26} />
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);

/** Sheet 3: story backgrounds */
export const PlacesSheet = () => {
  const items: [Setting, string][] = [
    ["office", "Office"],
    ["home", "Home"],
    ["bathroom", "Bathroom"],
    ["street", "Street"],
    ["abstract", "Data background"],
  ];
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Header title="STYLE KIT · PLACES" sub="Story scenes use warm sets; facts use the dark data background" />
      {items.map(([s, n], i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <div key={s} style={{ position: "absolute", left: 70 + col * 600, top: 200 + row * 420, width: 560 }}>
            <div style={{ width: 560, height: 315, borderRadius: 18, overflow: "hidden", border: "4px solid #ffffff33" }}>
              <svg viewBox="0 0 1920 1080" width={560} height={315}>
                <Background setting={s} />
              </svg>
            </div>
            <div style={{ ...h(30), marginTop: 10 }}>{n}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Thumbnail test (1280x720) */
export const Thumbnail = () => (
  <AbsoluteFill style={{ background: "linear-gradient(120deg, #ffcf5a 0%, #ffb347 100%)" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <circle cx={330} cy={430} r={300} fill="#fff" opacity={0.35} />
      <g transform="translate(330 900) scale(1.55)">
        <PersonFigure who="leo" expr="shocked" pose="idle" t={30} />
      </g>
      <polygon points="0,0 60,-50 60,-22 150,-22 150,22 60,22 60,50" fill="#e63946" stroke={INK} strokeWidth={8} strokeLinejoin="round" transform="translate(520 470) rotate(-15)" />
    </svg>
    <div style={{ position: "absolute", right: 50, top: 90, width: 650, textAlign: "right" }}>
      <div style={{ ...h(64, INK), lineHeight: 1 }}>YOUR FIRST JOB</div>
      <div style={{ ...h(132, "#fff"), lineHeight: 0.95, marginTop: 14, WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill", textShadow: `8px 8px 0 ${INK}` }}>
        NOBODY TELLS YOU
      </div>
      <div style={{ display: "inline-block", marginTop: 26, ...h(56, "#fff"), background: "#e63946", padding: "6px 26px", borderRadius: 14, border: `5px solid ${INK}` }}>
        5 RULES
      </div>
    </div>
  </AbsoluteFill>
);
