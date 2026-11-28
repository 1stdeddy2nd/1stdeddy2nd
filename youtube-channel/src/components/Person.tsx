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
    case "text":
    case "seattext":
    case "write":
      // both hands together in front of the chest, holding a phone or a notebook
      return [30, -90, 30, -90];
    case "basket":
      // right arm hanging straight, a little out from the body, gripping a handle
      return [12, 0, 14 + s * 2, -8];
    case "hold":
      // both hands together in front of the chest, holding something with both hands
      return [30, -90, 30, -90];
    case "seat":
      return [14, -6, 14, -6];
    case "carry":
      // right hand up at the shoulder gripping a bundle of sticks, left hand down holding a palm frond
      return [20, 160, 12, 0];
    case "swim": {
      // front crawl seen from the front: one arm reaches overhead while the other pulls through the water
      const k = Math.sin(t / 8);
      return [95 + k * 75, 20, 95 - k * 75, 20];
    }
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
    case "sit":
      return [40, -55, 40, -55];
    case "drill": {
      // both hands forward on a spinning stick, rubbing back and forth
      const r = Math.sin(t / 1.6) * 10;
      return [72, 18 + r, -62, -28 - r];
    }
    case "sleep":
      return [10, -20, 6, 0];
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
      case "asleep":
        return (
          <>
            <path d={`M -34 ${ey - 2} Q -24 ${ey + 10} -14 ${ey - 2}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M 14 ${ey - 2} Q 24 ${ey + 10} 34 ${ey - 2}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        );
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
      case "asleep":
        return <ellipse cx={4} cy={my + 2} rx={7} ry={6} fill="#7a2232" stroke={INK} strokeWidth={3} />;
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

/** Candidate signature looks for Leo (character exploration). */
export type LeoLook = "beanie" | "glasses" | "hoodie" | "cap" | "headphones";
const LEO_SHIRT: Record<LeoLook, string> = { beanie: "#3a86ff", glasses: "#2a9d8f", hoodie: "#e63946", cap: "#fb8500", headphones: "#ffcf5a" };

/** Head pieces for Leo's alternative looks. `behind` = drawn before the head is finished, `front` = over the face. */
function LeoHead({ look, hair, shirt, behind, front }: { look: LeoLook; hair: string; shirt: string; behind?: boolean; front?: boolean }) {
  if (behind) return null;
  if (look === "glasses") {
    if (front)
      return (
        <g fill="none" stroke={INK} strokeWidth={6}>
          <circle cx={-26} cy={-350} r={22} fill="#ffffff55" />
          <circle cx={26} cy={-350} r={22} fill="#ffffff55" />
          <line x1={-4} y1={-352} x2={4} y2={-352} />
          <line x1={-48} y1={-354} x2={-66} y2={-360} />
          <line x1={48} y1={-354} x2={66} y2={-360} />
        </g>
      );
    // big curly hair
    return (
      <g fill={hair} stroke={INK} strokeWidth={5}>
        {[-60, -36, -12, 12, 36, 60].map((x, i) => (
          <circle key={x} cx={x} cy={-395 - (i % 2) * 14 - (Math.abs(x) < 30 ? 12 : 0)} r={30} />
        ))}
        <path d="M -70 -372 Q 0 -400 70 -372 L 70 -390 L -70 -390 Z" stroke="none" />
      </g>
    );
  }
  if (look === "hoodie") {
    if (front) return <path d="M -40 -282 L -34 -250 M 40 -282 L 34 -250" stroke="#fff" strokeWidth={6} strokeLinecap="round" />;
    // hood framing the face
    return (
      <g>
        <path d="M -84 -300 Q -96 -440 0 -446 Q 96 -440 84 -300 Q 70 -270 50 -282 Q 72 -360 0 -404 Q -72 -360 -50 -282 Q -70 -270 -84 -300 Z" fill={shirt} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -40 -392 Q 0 -414 40 -392" fill="none" stroke={hair} strokeWidth={14} strokeLinecap="round" />
      </g>
    );
  }
  if (look === "cap") {
    if (front) return null;
    // backwards cap: dome + strap, brim pointing back
    return (
      <g>
        <path d="M 52 -392 Q 110 -392 118 -378 L 60 -372 Z" fill="#2a9d8f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -68 -362 Q -72 -440 0 -442 Q 72 -440 68 -362 Z" fill="#2a9d8f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-30} y={-382} width={60} height={14} rx={6} fill="#fff" stroke={INK} strokeWidth={3} />
        <path d="M -64 -362 Q -76 -340 -66 -322 L -54 -362 Z M 64 -362 Q 76 -340 66 -322 L 54 -362 Z" fill={hair} stroke={INK} strokeWidth={4} />
      </g>
    );
  }
  // headphones around the neck + messy hair with a cowlick
  if (front)
    return (
      <g>
        <rect x={-86} y={-300} width={34} height={46} rx={14} fill="#e63946" stroke={INK} strokeWidth={5} transform="rotate(-12 -69 -277)" />
        <rect x={52} y={-300} width={34} height={46} rx={14} fill="#e63946" stroke={INK} strokeWidth={5} transform="rotate(12 69 -277)" />
      </g>
    );
  return (
    <g>
      <path d="M -66 -360 Q -66 -424 -20 -428 Q 0 -440 24 -428 Q 70 -422 66 -360 Q 46 -392 20 -384 Q 0 -402 -22 -386 Q -46 -398 -66 -360 Z" fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 4 -430 Q 20 -480 46 -470 Q 24 -462 18 -430 Z" fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
}

export const PersonFigure: React.FC<{
  who: Who;
  expr: Expression;
  pose: Pose;
  t: number;
  leoLook?: LeoLook;
  /** legs step even when the pose itself is not "walk" (e.g. walking while carrying) */
  walking?: boolean;
}> = ({ who, expr, pose, t, leoLook = "beanie", walking }) => {
  const look = who === "leo" ? { ...LOOKS.leo, shirt: LEO_SHIRT[leoLook] } : LOOKS[who];
  const seed = who === "leo" ? 0 : who === "boss" ? 70 : 140;
  const blink = (t + seed) % 200 < 7;
  const [ru, rb, lu, lb] = armAngles(pose, t);
  const slump = pose === "slump";
  const sit = pose === "sit" || pose === "drill";
  const seat = pose === "seat" || pose === "seattext";
  const sleep = pose === "sleep";
  const legSwing = pose === "walk" || walking ? Math.sin(t / 7) * 20 : pose === "run" ? Math.sin(t / 4) * 38 : 0;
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

  // sitting cross-legged, facing the camera like the body: thighs out to the knees, shins crossing in front
  const sitLeg = (side: 1 | -1) => {
    const pts = `${24 * side},-28 ${108 * side},-10 ${-30 * side},-2`;
    return (
      <g key={`s${side}`}>
        <polyline points={pts} fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={pts} fill="none" stroke={look.pants} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={-44 * side} cy={-2} rx={20} ry={11} fill={INK} />
      </g>
    );
  };
  const breathe = sleep ? Math.sin(t / 30) * 3 : 0;

  return (
    <g>
    <g transform={`translate(0 ${sit || sleep || seat ? 0 : bob})${sleep ? ` translate(0 ${-60 - breathe}) rotate(-90)` : ""}`}>
      {!sleep && <ellipse cx={0} cy={(sit ? 0 : -bob) + 4} rx={sit ? 140 : 80} ry={14} fill="#000" opacity={0.12} />}
      {!sit && !seat && (
        <>
          {leg(-1, -legSwing)}
          {leg(1, legSwing)}
        </>
      )}
      <g transform={`translate(0 ${sit ? 140 : seat ? 50 : 0}) rotate(${slump ? 6 : 0} 0 -150)`}>
        {/* headphone band runs behind the neck, so it is drawn before the torso and head */}
        {who === "leo" && leoLook === "headphones" && (
          <path d="M -66 -276 Q -70 -318 0 -322 Q 70 -318 66 -276" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        )}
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
          {(pose === "text" || pose === "seattext") && (
            <>
              {/* phone held in both hands, screen toward his face */}
              <rect x={-30} y={-236} width={60} height={96} rx={10} fill="#30343f" stroke={INK} strokeWidth={4} />
              <rect x={-23} y={-228} width={46} height={78} rx={5} fill="#a8dadc" />
              <circle cx={-25} cy={-165} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
              <circle cx={25} cy={-165} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
            </>
          )}
          {pose === "write" && (
            <>
              {/* small notebook in one hand, pen in the other */}
              <rect x={-58} y={-250} width={84} height={104} rx={6} fill="#fdfcdc" stroke={INK} strokeWidth={4} />
              {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={-48} y1={-226 + k * 17} x2={14} y2={-226 + k * 17} stroke="#9aa5b1" strokeWidth={3} />)}
              <line x1={-48} y1={-250} x2={-48} y2={-146} stroke="#e63946" strokeWidth={3} />
              <circle cx={-25} cy={-165} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
              <line x1={22} y1={-170} x2={-4} y2={-212 + Math.sin(t / 3) * 4} stroke="#1d3557" strokeWidth={7} strokeLinecap="round" />
              <circle cx={25} cy={-165} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
            </>
          )}
          {pose === "carry" && (
            <>
              {/* palm frond: stem gripped in the left hand, leaves dragging on the sand behind */}
              <path d="M -80 -123 Q -200 -70 -330 -4" fill="none" stroke="#6a994e" strokeWidth={8} strokeLinecap="round" />
              {Array.from({ length: 8 }).map((_, k) => {
                const q = 0.2 + k * 0.1;
                const x = -80 - 250 * q;
                const y = -123 + 119 * q + Math.sin(q * 3) * 8;
                return <path key={k} d={`M ${x} ${y} q 20 30 4 58 M ${x} ${y} q -34 4 -58 30`} fill="none" stroke="#57cc99" strokeWidth={7} strokeLinecap="round" />;
              })}
              <circle cx={-80} cy={-123} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
              {/* bundle of sticks resting on the right shoulder, held at the shoulder by the right hand */}
              {[-7, 0, 7, 14].map((o, k) => (
                <line key={`st${k}`} x1={10 + o} y1={-205 + o} x2={210 + o} y2={-395 + o} stroke={k % 2 ? "#8d6e63" : "#a47148"} strokeWidth={9} strokeLinecap="round" />
              ))}
              <line x1={56} y1={-240} x2={92} y2={-276} stroke="#6a994e" strokeWidth={5} />
              <circle cx={75} cy={-264} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
            </>
          )}
          {pose === "phone" && (
            <rect x={56} y={-340} width={26} height={52} rx={6} fill="#30343f" stroke={INK} strokeWidth={4} transform="rotate(-18 69 -314)" />
          )}
        </g>
        {/* head */}
        <g transform={`translate(0 ${slump ? 14 : shrugLift / 2}) rotate(${slump ? 10 : Math.sin(t / 37) * 3} 0 -300)`}>
          <circle cx={0} cy={-345} r={68} fill={SKIN} stroke={INK} strokeWidth={5} />
          {who === "leo" && leoLook !== "beanie" ? <LeoHead look={leoLook} hair={look.hair} shirt={look.shirt} behind /> : null}
          {who === "leo" && leoLook !== "beanie" ? <LeoHead look={leoLook} hair={look.hair} shirt={look.shirt} /> : <Hair who={who} color={look.hair} />}
          <Face expr={expr} blink={blink} />
          {who === "leo" && leoLook !== "beanie" && <LeoHead look={leoLook} hair={look.hair} shirt={look.shirt} front />}
          {who === "boss" && (
            <g fill="none" stroke={INK} strokeWidth={4}>
              <circle cx={-24} cy={-350} r={18} />
              <circle cx={24} cy={-350} r={18} />
              <line x1={-6} y1={-352} x2={6} y2={-352} />
            </g>
          )}
        </g>
      </g>
      {sit && (
        <>
          {sitLeg(1)}
          {sitLeg(-1)}
        </>
      )}
      {seat &&
        [-1, 1].map((side) => {
          // sitting on a couch or chair, facing the camera: short foreshortened thighs, shins straight down
          const pts = `${22 * side},-100 ${44 * side},-80 ${46 * side},0`;
          return (
            <g key={`seat${side}`}>
              <polyline points={pts} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
              <polyline points={pts} fill="none" stroke={look.pants} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx={56 * side} cy={0} rx={22} ry={10} fill={INK} />
            </g>
          );
        })}
    </g>
    {sleep && expr === "asleep" &&
      [0, 1, 2].map((k) => {
        const p = ((t * 0.6 + k * 40) % 120) / 120;
        return (
          <text key={k} x={-300 + p * 90 + k * 10} y={-170 - p * 160} fontFamily="Inter" fontWeight={900} fontSize={40 + k * 12} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={1 - p}>
            z
          </text>
        );
      })}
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
