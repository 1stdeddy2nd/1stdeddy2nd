import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Expression, PersonSpec, Pose, Who } from "../types";

export const INK = "#26222b";
const SKIN = "#ffe0c7";

type Look = { shirt: string; pants: string; hair: string; accent: string };
const LOOKS: Record<Who, Look> = {
  leo: { shirt: "#3a86ff", pants: "#2b3a55", hair: "#5a3825", accent: "#ffffff" },
  boss: { shirt: "#e85d75", pants: "#3b2f45", hair: "#2d1e2f", accent: "#fff4e6" },
  coworker: { shirt: "#2ec4b6", pants: "#41464f", hair: "#f4a259", accent: "#e8fff9" },
  extraA: { shirt: "#9b5de5", pants: "#3d3d4e", hair: "#1f1a17", accent: "#ffffff" },
  extraB: { shirt: "#f4a261", pants: "#2f3e46", hair: "#8d5524", accent: "#ffffff" },
  extraC: { shirt: "#90be6d", pants: "#33415c", hair: "#c9b79c", accent: "#ffffff" },
};
/** Extras reuse the main cast's hair shapes. */
const HAIR_SHAPE: Record<Who, "leo" | "boss" | "coworker"> = {
  leo: "leo",
  boss: "boss",
  coworker: "coworker",
  extraA: "leo",
  extraB: "boss",
  extraC: "coworker",
};

const rad = (d: number) => (d * Math.PI) / 180;
const UPPER = 72;
const FORE = 70;

/** [upper, bend] for right arm, then left arm. 0deg = hanging down, positive = raised outward. */
function armAngles(pose: Pose, t: number): [number, number, number, number] {
  const s = Math.sin(t / 9);
  switch (pose) {
    case "cheer":
      return [150 + s * 8, 15, 150 - s * 8, 15];
    case "wave":
      return [140, 25 + Math.sin(t / 5) * 25, 14, -8];
    case "point":
      return [88, 0, 14, -8];
    case "present":
      return [55 + s * 4, 25, 14, -8];
    case "think":
      return [60, -195, 14, -8];
    case "phone":
      return [60, -200, 14, -8];
    case "shrug":
      return [40 + s * 3, 90, 40 + s * 3, 90];
    case "slump":
      return [4, 0, 4, 0];
    case "type":
      return [38, -70 + Math.sin(t / 2.5) * 10, 38, -70 + Math.cos(t / 2.5) * 10];
    case "run": {
      const r = Math.sin(t / 4) * 50;
      return [r, -70, -r, -70];
    }
    case "thumbsup":
      return [70, -95, 14, -8];
    case "walk": {
      const w = Math.sin(t / 7) * 22;
      return [w, -10, -w, -10];
    }
    default:
      return [14 + s * 2, -8, 14 - s * 2, -8];
  }
}

function Arm({ side, upper, bend, color }: { side: 1 | -1; upper: number; bend: number; color: string }) {
  const sx = 50 * side;
  const sy = -262;
  const ex = sx + Math.sin(rad(upper)) * UPPER * side;
  const ey = sy + Math.cos(rad(upper)) * UPPER;
  const fa = upper + bend;
  const hx = ex + Math.sin(rad(fa)) * FORE * side;
  const hy = ey + Math.cos(rad(fa)) * FORE;
  return (
    <g>
      <polyline
        points={`${sx},${sy} ${ex},${ey} ${hx},${hy}`}
        fill="none"
        stroke={INK}
        strokeWidth={17}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={`${sx},${sy} ${ex},${ey} ${hx},${hy}`}
        fill="none"
        stroke={color}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={hx} cy={hy} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
    </g>
  );
}

function Face({ expr, blink }: { expr: Expression; blink: boolean }) {
  const ey = -350;
  const eyes = (() => {
    if (blink && expr !== "shocked")
      return (
        <>
          <line x1={-32} y1={ey} x2={-16} y2={ey} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <line x1={16} y1={ey} x2={32} y2={ey} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </>
      );
    switch (expr) {
      case "happy":
        return (
          <>
            <path d={`M -34 ${ey + 4} Q -24 ${ey - 12} -14 ${ey + 4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M 14 ${ey + 4} Q 24 ${ey - 12} 34 ${ey + 4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        );
      case "shocked":
        return (
          <>
            <circle cx={-24} cy={ey} r={15} fill="#fff" stroke={INK} strokeWidth={4} />
            <circle cx={24} cy={ey} r={15} fill="#fff" stroke={INK} strokeWidth={4} />
            <circle cx={-24} cy={ey} r={6} fill={INK} />
            <circle cx={24} cy={ey} r={6} fill={INK} />
          </>
        );
      case "tired":
        return (
          <>
            <path d={`M -34 ${ey} L -14 ${ey}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M 14 ${ey} L 34 ${ey}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={-24} cy={ey + 5} rx={7} ry={4} fill={INK} />
            <ellipse cx={24} cy={ey + 5} rx={7} ry={4} fill={INK} />
          </>
        );
      default:
        return (
          <>
            <ellipse cx={-24} cy={ey} rx={7} ry={10} fill={INK} />
            <ellipse cx={24} cy={ey} rx={7} ry={10} fill={INK} />
            <circle cx={-22} cy={ey - 4} r={2.5} fill="#fff" />
            <circle cx={26} cy={ey - 4} r={2.5} fill="#fff" />
          </>
        );
    }
  })();

  const brows = (() => {
    const by = -378;
    switch (expr) {
      case "sad":
      case "worried":
        return (
          <>
            <line x1={-36} y1={by + 4} x2={-14} y2={by - 6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <line x1={14} y1={by - 6} x2={36} y2={by + 4} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        );
      case "determined":
        return (
          <>
            <line x1={-36} y1={by - 6} x2={-14} y2={by + 4} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <line x1={14} y1={by + 4} x2={36} y2={by - 6} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </>
        );
      case "shocked":
        return (
          <>
            <path d={`M -38 ${by - 6} Q -24 ${by - 16} -12 ${by - 8}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M 12 ${by - 8} Q 24 ${by - 16} 38 ${by - 6}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        );
      default:
        return null;
    }
  })();

  const my = -313;
  const mouth = (() => {
    switch (expr) {
      case "happy":
        return <path d={`M -22 ${my - 4} Q 0 ${my + 22} 22 ${my - 4} Z`} fill="#b5384a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "sad":
        return <path d={`M -16 ${my + 8} Q 0 ${my - 8} 16 ${my + 8}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case "shocked":
        return <ellipse cx={0} cy={my + 4} rx={11} ry={15} fill="#7a2232" stroke={INK} strokeWidth={4} />;
      case "worried":
        return <path d={`M -18 ${my + 2} q 6 -6 12 0 q 6 6 12 0 q 6 -6 12 0`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />;
      case "determined":
        return <path d={`M -16 ${my} Q 0 ${my + 7} 16 ${my - 2}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case "tired":
        return <line x1={-10} y1={my + 4} x2={12} y2={my + 2} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      default:
        return <path d={`M -14 ${my} Q 0 ${my + 8} 14 ${my}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    }
  })();

  return (
    <g>
      {expr === "happy" && (
        <>
          <ellipse cx={-42} cy={-325} rx={11} ry={7} fill="#ff9aa2" opacity={0.7} />
          <ellipse cx={42} cy={-325} rx={11} ry={7} fill="#ff9aa2" opacity={0.7} />
        </>
      )}
      {eyes}
      {brows}
      {mouth}
      {expr === "worried" && <path d="M 58 -380 q 6 12 0 18 q -6 -6 0 -18" fill="#7cc6ff" stroke={INK} strokeWidth={2.5} />}
    </g>
  );
}

function Hair({ who: w, color }: { who: Who; color: string }) {
  const who = HAIR_SHAPE[w];
  // Leo's signature look: gold beanie with a pom-pom (the channel's brand color).
  if (w === "leo")
    return (
      <g>
        <path d="M -64 -378 Q -76 -340 -64 -322 L -50 -378 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 64 -378 Q 76 -340 64 -322 L 50 -378 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -66 -392 Q -70 -466 0 -468 Q 70 -466 66 -392 Z" fill="#ffcf5a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[-40, -20, 0, 20, 40].map((x) => (
          <line key={x} x1={x} y1={-402} x2={x * 0.9} y2={-456} stroke="#e9b23f" strokeWidth={4} strokeLinecap="round" />
        ))}
        <rect x={-72} y={-404} width={144} height={30} rx={14} fill="#f4a72c" stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={-476} r={20} fill="#fff4d6" stroke={INK} strokeWidth={5} />
        {/* "?" patch: the channel's mark */}
        <circle cx={0} cy={-389} r={19} fill="#fff" stroke={INK} strokeWidth={4} />
        <text x={0} y={-379} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={28} fill={INK}>
          ?
        </text>
      </g>
    );
  if (who === "leo")
    return (
      <path
        d="M -64 -362 Q -60 -420 -10 -418 Q 10 -440 30 -414 Q 66 -410 66 -360 Q 40 -392 10 -386 Q -20 -398 -64 -362 Z"
        fill={color}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    );
  if (who === "boss")
    return (
      <g>
        <circle cx={0} cy={-424} r={26} fill={color} stroke={INK} strokeWidth={5} />
        <path d="M -68 -350 Q -70 -418 0 -416 Q 70 -418 68 -350 Q 50 -392 0 -390 Q -50 -392 -68 -350 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    );
  return (
    <path
      d="M -62 -366 L -58 -410 L -36 -396 L -26 -432 L -6 -404 L 12 -436 L 26 -404 L 48 -426 L 50 -394 L 66 -366 Q 0 -392 -62 -366 Z"
      fill={color}
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  );
}

export const PersonFigure: React.FC<{
  who: Who;
  expr: Expression;
  pose: Pose;
  t: number;
}> = ({ who, expr, pose, t }) => {
  const look = LOOKS[who];
  const seed = who === "leo" ? 0 : who === "boss" ? 70 : 140;
  const blink = (t + seed) % 200 < 7;
  const [ru, rb, lu, lb] = armAngles(pose, t);
  const slump = pose === "slump";
  const legSwing = pose === "walk" ? Math.sin(t / 7) * 20 : pose === "run" ? Math.sin(t / 4) * 38 : 0;
  const bob = pose === "run" ? -Math.abs(Math.sin(t / 4)) * 16 : pose === "cheer" ? -Math.abs(Math.sin(t / 9)) * 18 : pose === "walk" ? -Math.abs(Math.sin(t / 7)) * 8 : Math.sin(t / 20) * 3;
  const shrugLift = pose === "shrug" ? -10 : 0;

  const leg = (side: 1 | -1, swing: number) => {
    const hx = 20 * side;
    const fx = hx + Math.sin(rad(swing)) * 150;
    const fy = -150 + Math.cos(rad(swing)) * 150;
    return (
      <g key={side}>
        <line x1={hx} y1={-150} x2={fx} y2={fy} stroke={INK} strokeWidth={17} strokeLinecap="round" />
        <line x1={hx} y1={-150} x2={fx} y2={fy} stroke={look.pants} strokeWidth={9} strokeLinecap="round" />
        <ellipse cx={fx + 10 * side} cy={fy} rx={22} ry={10} fill={INK} />
      </g>
    );
  };

  return (
    <g transform={`translate(0 ${bob})`}>
      <ellipse cx={0} cy={-bob + 4} rx={80} ry={14} fill="#000" opacity={0.12} />
      {leg(-1, -legSwing)}
      {leg(1, legSwing)}
      <g transform={`rotate(${slump ? 6 : 0} 0 -150)`}>
        {/* torso */}
        <rect x={-56} y={-292} width={112} height={160} rx={52} fill={look.shirt} stroke={INK} strokeWidth={5} />
        {who === "leo" && <path d="M -20 -290 L 0 -262 L 20 -290 Z" fill={look.accent} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
        {who === "boss" && (
          <>
            <path d="M -26 -290 L 0 -232 L 26 -290" fill={look.accent} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            <circle cx={0} cy={-205} r={5} fill={INK} />
            <circle cx={0} cy={-180} r={5} fill={INK} />
          </>
        )}
        {who === "coworker" && (
          <>
            <line x1={-12} y1={-286} x2={-14} y2={-240} stroke={look.accent} strokeWidth={5} strokeLinecap="round" />
            <line x1={12} y1={-286} x2={14} y2={-240} stroke={look.accent} strokeWidth={5} strokeLinecap="round" />
            <rect x={-34} y={-200} width={68} height={34} rx={10} fill="none" stroke={INK} strokeWidth={3.5} opacity={0.5} />
          </>
        )}
        <g transform={`translate(0 ${shrugLift})`}>
          <Arm side={-1} upper={lu} bend={lb} color={look.shirt} />
          <Arm side={1} upper={ru} bend={rb} color={look.shirt} />
          {pose === "phone" && (
            <rect x={56} y={-340} width={26} height={52} rx={6} fill="#30343f" stroke={INK} strokeWidth={4} transform="rotate(-18 69 -314)" />
          )}
        </g>
        {/* head */}
        <g transform={`translate(0 ${slump ? 14 : shrugLift / 2}) rotate(${slump ? 10 : Math.sin(t / 37) * 3} 0 -300)`}>
          <circle cx={0} cy={-345} r={68} fill={SKIN} stroke={INK} strokeWidth={5} />
          <Hair who={who} color={look.hair} />
          <Face expr={expr} blink={blink} />
          {who === "boss" && (
            <g fill="none" stroke={INK} strokeWidth={4}>
              <circle cx={-24} cy={-350} r={18} />
              <circle cx={24} cy={-350} r={18} />
              <line x1={-6} y1={-352} x2={6} y2={-352} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/** A person placed on the 1920x1080 stage with an entrance animation. */
export const Person: React.FC<PersonSpec & { groundY?: number; delay?: number }> = ({
  who,
  expr = "neutral",
  pose = "idle",
  x,
  scale = 1,
  facing = "right",
  enter = "pop",
  groundY = 960,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, mass: 0.8 } });
  let dx = 0;
  let sc = 1;
  if (enter === "left") dx = (1 - p) * -900;
  else if (enter === "right") dx = (1 - p) * 900;
  else if (enter === "pop") sc = p;
  const flip = facing === "left" ? -1 : 1;
  return (
    <g transform={`translate(${x * 1920 + dx} ${groundY}) scale(${scale * sc * 1.25 * flip} ${scale * sc * 1.25})`}>
      <PersonFigure who={who} expr={expr} pose={pose} t={frame} />
    </g>
  );
};
