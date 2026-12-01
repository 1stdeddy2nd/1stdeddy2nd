/** Channel branding: profile picture, banner, and long-video thumbnails for "Nobody Told Me". */
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, PersonFigure } from "./components/Person";
import { Island, Shelter, Campfire, FloodFront, FishTrap, Ship, Tally } from "./long/island";
import { Apartment, PhoneScreen } from "./long/story";
import { TrapTopDown } from "./long/sea";
import { Basket, Cup, Ocean, Raft, Store } from "./shorts/worlds";
import { Actor } from "./shorts/kit";
import { BigTag, Bill, SplitScreen } from "./shorts/pack2";
import { Ant, Arena, Elephant } from "./shorts/absurd";
import { FlatDefs, FlatSavanna } from "./shorts/flatstyle";
import { LineUp } from "./shorts/strength2";
import { FIRST, fireSet } from "./long/ep04";
import { SOS } from "./long/island";

const GOLD = "#ffcf5a";
const NAVY = "#1d2550";

/** 800x800 profile picture: Leo's face on a gold circle (YouTube crops it to a circle). */
export const ProfilePic: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY }}>
    <svg viewBox="0 0 800 800" width={800} height={800}>
      <circle cx={400} cy={400} r={360} fill={GOLD} />
      <circle cx={400} cy={400} r={360} fill="none" stroke={INK} strokeWidth={14} />
      <g transform="translate(400 1010) scale(1.65)">
        <PersonFigure who="leo" expr="happy" pose="idle" t={40} />
      </g>
    </svg>
  </AbsoluteFill>
);

/** 2560x1440 banner. Everything important sits inside the 1546x423 centre strip that phones show. */
export const Banner: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(120deg, ${NAVY} 0%, #0d1124 100%)` }}>
    <svg viewBox="0 0 2560 1440" width={2560} height={1440} style={{ position: "absolute" }}>
      {Array.from({ length: 60 }).map((_, i) => (
        <circle key={i} cx={(i * 211) % 2560} cy={(i * 131) % 1440} r={3 + (i % 3)} fill="#fff" opacity={0.18} />
      ))}
      <g transform="translate(700 935) scale(0.68)">
        <PersonFigure who="leo" expr="happy" pose="wave" t={30} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 860, top: 575, fontFamily: "Inter", fontWeight: 900, fontSize: 124, color: "#fff", lineHeight: 1, textShadow: `7px 7px 0 ${INK}`, whiteSpace: "nowrap" }}>
      NOBODY <span style={{ color: GOLD }}>TOLD ME</span>
    </div>
    <div style={{ position: "absolute", left: 866, top: 730, fontFamily: "Inter", fontWeight: 700, fontSize: 46, color: "#c9cfee", whiteSpace: "nowrap" }}>Life lessons school forgot to teach</div>
  </AbsoluteFill>
);

const ThumbText: React.FC<{ top: string; big: string; color?: string; tag?: string }> = ({ top, big, color = "#fff", tag }) => (
  <div style={{ position: "absolute", right: 46, top: 70, width: 640, textAlign: "right" }}>
    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 60, color: "#fff", WebkitTextStroke: `5px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}>{top}</div>
    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 150, color, WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", lineHeight: 0.95, marginTop: 14, textShadow: `8px 8px 0 ${INK}` }}>{big}</div>
    {tag && (
      <div style={{ display: "inline-block", marginTop: 24, fontFamily: "Inter", fontWeight: 900, fontSize: 54, color: "#fff", background: "#e63946", border: `6px solid ${INK}`, borderRadius: 16, padding: "4px 24px" }}>{tag}</div>
    )}
  </div>
);

/** Thumbnail: Leo's $10,000 story. */
export const ThumbEp03: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <g transform="translate(-1200 -170) scale(1.05)">
        <Apartment night rain upgraded boxes={10} />
      </g>
      <rect width={1280} height={720} fill="#0d1124" opacity={0.35} />
      <g transform="translate(300 960) scale(1.5)">
        <PersonFigure who="leo" expr="shocked" pose="idle" t={30} />
      </g>
    </svg>
    <ThumbText top="$10,000 →" big="-$2,900" color="#ff6b6b" tag="IN 6 MONTHS" />
  </AbsoluteFill>
);

/** Thumbnail: Kai's island survival story (warm sunset, big worried face, bold text). */
export const ThumbEp04: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <g transform="translate(1280 0) scale(-1 1)">
        <g transform="translate(-500 -340) scale(1.05)">
          <Island sunset tide={0.2} />
          <Shelter x={1750} y={980} />
        </g>
      </g>
      <rect width={1280} height={720} fill="url(#thVignette)" />
      <defs>
        <radialGradient id="thVignette" cx="0.3" cy="0.5" r="0.9">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.45} />
        </radialGradient>
      </defs>
      {/* story hooks: the passing ship, the day-count marks, and the mysterious stone ring */}
      <g transform="translate(700 236) scale(0.32)"><Ship x={0} y={0} /></g>
      <g transform="translate(790 600) scale(0.55)"><FishTrap x={0} y={0} tide={0.25} fish={3} /></g>
      <ellipse cx={790} cy={614} rx={200} ry={80} fill="none" stroke="#e63946" strokeWidth={11} transform="rotate(-4 790 614)" />
      <path d="M 905 432 Q 922 482 884 520" fill="none" stroke="#e63946" strokeWidth={12} strokeLinecap="round" />
      <path d="M 864 496 L 880 526 L 912 514" fill="none" stroke="#e63946" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(330 1190) scale(2.3)">
        <PersonFigure who="leo" expr="worried" pose="idle" t={30} leoLook="headphones" />
      </g>
    </svg>
    <div style={{ position: "absolute", right: 40, top: 60, width: 620, textAlign: "right" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 64, color: "#fff", WebkitTextStroke: `7px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: `6px 6px 0 ${INK}`, whiteSpace: "nowrap" }}>HOW TO SURVIVE</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 200, color: GOLD, WebkitTextStroke: `11px ${INK}`, paintOrder: "stroke fill", lineHeight: 0.92, marginTop: 6, textShadow: `10px 10px 0 ${INK}` }}>60</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 120, color: GOLD, WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", lineHeight: 0.95, textShadow: `8px 8px 0 ${INK}` }}>DAYS</div>
      <div style={{ display: "inline-block", marginTop: 18, fontFamily: "Inter", fontWeight: 900, fontSize: 58, color: "#fff", background: "#e63946", border: `6px solid ${INK}`, borderRadius: 16, padding: "2px 26px", transform: "rotate(-3deg)" }}>ALONE</div>
    </div>
  </AbsoluteFill>
);

/** Thumbnail B: "DAY 1 vs DAY 60" split (contrast format). */
export const ThumbEp04B: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <defs>
        <clipPath id="tbLeft"><path d="M 0 0 L 700 0 L 580 720 L 0 720 Z" /></clipPath>
        <clipPath id="tbRight"><path d="M 700 0 L 1280 0 L 1280 720 L 580 720 Z" /></clipPath>
      </defs>
      <g clipPath="url(#tbLeft)">
        <g transform="translate(-700 -300) scale(1.0)">
          <Island stormy tide={0.4} />
        </g>
        <g transform="translate(320 1050) scale(1.7)">
          <PersonFigure who="leo" expr="sad" pose="slump" t={20} leoLook="headphones" />
        </g>
      </g>
      <g clipPath="url(#tbRight)">
        <g transform="translate(-900 -300) scale(1.0)">
          <Island tide={0.2} />
          <Shelter x={1900} y={980} />
          <Campfire x={1720} y={990} />
        </g>
        <g transform="translate(960 1050) scale(1.7)">
          <PersonFigure who="leo" expr="happy" pose="cheer" t={20} leoLook="headphones" />
        </g>
      </g>
      <path d="M 700 0 L 580 720" stroke="#fff" strokeWidth={14} />
      <path d="M 700 0 L 580 720" stroke={INK} strokeWidth={4} />
    </svg>
    {[
      ["DAY 1", 60, "#e63946"],
      ["DAY 60", 790, "#2a9d8f"],
    ].map(([t, x, c]) => (
      <div key={t as string} style={{ position: "absolute", left: x as number, top: 40, fontFamily: "Inter", fontWeight: 900, fontSize: 104, color: "#fff", background: c as string, border: `8px solid ${INK}`, borderRadius: 22, padding: "0 26px", boxShadow: `8px 8px 0 ${INK}` }}>
        {t}
      </div>
    ))}
  </AbsoluteFill>
);

/** Thumbnail C: the first-night flood (danger + curiosity). */
export const ThumbEp04C: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <g transform="translate(-820 -380) scale(1.1)">
        <Island night tide={0.95} />
        <Shelter x={1420} y={980} />
      </g>
      <g transform="translate(470 1180) scale(2.1)">
        <PersonFigure who="leo" expr="shocked" pose="cheer" t={22} leoLook="headphones" />
      </g>
      <g transform="translate(-820 -380) scale(1.1)">
        <FloodFront level={885} toX={2400} />
      </g>
    </svg>
    <div style={{ position: "absolute", right: 40, top: 50, width: 560, textAlign: "right" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 92, color: "#fff", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: `7px 7px 0 ${INK}` }}>DAY 1</div>
      <div style={{ display: "inline-block", marginTop: 14, fontFamily: "Inter", fontWeight: 900, fontSize: 104, color: "#fff", background: "#e63946", border: `8px solid ${INK}`, borderRadius: 20, padding: "0 24px", transform: "rotate(-3deg)", boxShadow: `8px 8px 0 ${INK}` }}>MISTAKE</div>
    </div>
  </AbsoluteFill>
);

/** Vertical thumbnail (1080x1920) for the fish-trap Short: the full trap, Kai cheering, a curiosity hook. */
export const ThumbS04: React.FC = () => (
  <AbsoluteFill style={{ background: "#48cae4" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-900 420) scale(1.2)">
        <TrapTopDown tide={0} enter={1} fish={8} basket />
      </g>
      {/* glow around the trapped fish */}
      
      <g transform="translate(250 1960) scale(1.25)">
        <PersonFigure who="leo" expr="happy" pose="cheer" t={30} leoLook="headphones" />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 92, color: "#fff", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `8px 8px 0 ${INK}` }}>THIS ROCK CIRCLE</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 128, color: GOLD, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `10px 10px 0 ${INK}`, marginTop: 10 }}>CATCHES FISH</div>
      <div style={{ display: "inline-block", marginTop: 28, fontFamily: "Inter", fontWeight: 900, fontSize: 80, color: "#fff", background: "#e63946", border: `8px solid ${INK}`, borderRadius: 22, padding: "4px 34px", transform: "rotate(-3deg)", boxShadow: `8px 8px 0 ${INK}` }}>WHILE YOU SLEEP</div>
    </div>
  </AbsoluteFill>
);

/** Vertical thumbnail (1080x1920) for the saltwater Short: thirsty Leo on a raft, holding a glass of seawater. */
export const ThumbA3: React.FC = () => (
  <AbsoluteFill style={{ background: "#ffe8b0" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-1140 400) scale(1.4)">
        <Ocean />
        <Raft />
      </g>
      <g transform="translate(500 1667) scale(1.95)">
        <PersonFigure who="leo" expr="worried" pose="think" t={30} />
        {/* the glass of salty seawater at his lips */}
        <g transform="translate(64 -262)">
          <path d="M -26 -44 L 26 -44 L 20 30 L -20 30 Z" fill="#ffffff88" stroke={INK} strokeWidth={4} />
          <path d="M -24 -20 L 24 -20 L 20 28 L -20 28 Z" fill="#219ebc" />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-14 + k * 8} y={-8 + (k % 2) * 14} width={5} height={5} fill="#fff" />)}
        </g>
        <path d="M 52 -360 q -6 14 0 20 q 6 -6 0 -20 Z" fill="#90e0ef" stroke={INK} strokeWidth={2} />
      </g>
      {/* big red "don't" mark on the glass */}
      <g transform="translate(880 1060)">
        <circle r={95} fill="none" stroke="#e63946" strokeWidth={22} />
        <line x1={-66} y1={66} x2={66} y2={-66} stroke="#e63946" strokeWidth={22} strokeLinecap="round" />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 84, color: "#fff", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `8px 8px 0 ${INK}` }}>WATER EVERYWHERE</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 116, color: GOLD, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `10px 10px 0 ${INK}`, marginTop: 10 }}>CAN'T DRINK IT?</div>
      <div style={{ display: "inline-block", marginTop: 28, fontFamily: "Inter", fontWeight: 900, fontSize: 76, color: "#fff", background: "#e63946", border: `8px solid ${INK}`, borderRadius: 22, padding: "4px 34px", transform: "rotate(-3deg)", boxShadow: `8px 8px 0 ${INK}` }}>HERE'S WHY</div>
    </div>
  </AbsoluteFill>
);

/** Leo thumbnail B: "WHERE DID IT GO?" with the red bank balance (complements the title instead of repeating it). */
export const ThumbEp03B: React.FC = () => (
  <AbsoluteFill style={{ background: "#0d1124" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <g transform="translate(-1150 -200) scale(1.05)">
        <Apartment night rain upgraded boxes={10} />
      </g>
      <rect width={1280} height={720} fill="#0d1124" opacity={0.45} />
      <g transform="translate(160 -60) scale(0.78)">
        <PhoneScreen kind="bank" x={1200} y={540} from={-2871} to={-2871} dur={1} />
      </g>
      <g transform="translate(300 1050) scale(1.55)">
        <PersonFigure who="leo" expr="shocked" pose="phone" t={30} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 40, top: 40, width: 640 }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 104, color: "#fff", WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", lineHeight: 0.98, textShadow: `8px 8px 0 ${INK}` }}>WHERE DID</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 104, color: GOLD, WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", lineHeight: 0.98, textShadow: `8px 8px 0 ${INK}` }}>IT GO?</div>
    </div>
  </AbsoluteFill>
);

/** Leo thumbnail C: month 0 vs month 6 split (contrast format). */
export const ThumbEp03C: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <defs>
        <clipPath id="t3L"><path d="M 0 0 L 700 0 L 580 720 L 0 720 Z" /></clipPath>
        <clipPath id="t3R"><path d="M 700 0 L 1280 0 L 1280 720 L 580 720 Z" /></clipPath>
      </defs>
      <g clipPath="url(#t3L)">
        <rect width={1280} height={720} fill="#2a9d8f" />
        <g transform="translate(320 1040) scale(1.45)"><PersonFigure who="leo" expr="happy" pose="cheer" t={20} /></g>
        <text x={300} y={250} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={112} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">$10,000</text>
      </g>
      <g clipPath="url(#t3R)">
        <rect width={1280} height={720} fill="#3d2040" />
        <g transform="translate(960 1010) scale(1.45)"><PersonFigure who="leo" expr="sad" pose="slump" t={20} /></g>
        <text x={985} y={250} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={112} fill="#ff6b6b" stroke={INK} strokeWidth={10} paintOrder="stroke">-$2,900</text>
      </g>
      <path d="M 700 0 L 580 720" stroke="#fff" strokeWidth={14} />
      <path d="M 700 0 L 580 720" stroke={INK} strokeWidth={4} />
    </svg>
    {[
      ["MONTH 0", 50, "#2a9d8f"],
      ["MONTH 6", 800, "#e63946"],
    ].map(([t, x, c]) => (
      <div key={t as string} style={{ position: "absolute", left: x as number, top: 36, fontFamily: "Inter", fontWeight: 900, fontSize: 84, color: "#fff", background: c as string, border: `8px solid ${INK}`, borderRadius: 22, padding: "0 24px", boxShadow: `8px 8px 0 ${INK}` }}>
        {t}
      </div>
    ))}
  </AbsoluteFill>
);

/** Vertical thumbnail (1080x1920) for the coffee Short: a $5 coffee wearing a $172,391 price tag. */
export const ThumbB1: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #6f4e37 0%, #3b2618 100%)" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      {/* cafe counter */}
      <rect x={0} y={1430} width={1080} height={590} fill="#8d5a3b" stroke={INK} strokeWidth={8} />
      <rect x={0} y={1410} width={1080} height={40} fill="#b07d62" stroke={INK} strokeWidth={8} />
      {/* the coffee */}
      <g transform="translate(560 1420) scale(2.4)">
        <Cup x={0} y={0} />
      </g>
      {/* crossed-out $5 */}
      <g transform="translate(190 1150) rotate(-10)">
        <rect x={-120} y={-62} width={240} height={124} rx={18} fill="#fff" stroke={INK} strokeWidth={8} />
        <text x={0} y={36} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={100} fill={INK}>$5</text>
        <line x1={-100} y1={10} x2={100} y2={-14} stroke="#e63946" strokeWidth={16} strokeLinecap="round" />
      </g>
      {/* the real price tag */}
      <g transform="translate(560 790) rotate(-8)">
        <path d="M -330 -90 L 280 -90 L 360 0 L 280 90 L -330 90 Z" fill="#e63946" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={280} cy={0} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
        <text x={-30} y={42} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={120} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">$172,391</text>
      </g>
      <g transform="translate(850 2080) scale(1.5)">
        <PersonFigure who="leo" expr="shocked" pose="idle" t={30} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 96, color: "#fff", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `8px 8px 0 ${INK}` }}>YOUR DAILY</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 130, color: GOLD, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `10px 10px 0 ${INK}`, marginTop: 6 }}>COFFEE</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 72, color: "#fff", WebkitTextStroke: `7px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `6px 6px 0 ${INK}`, marginTop: 6 }}>REALLY COSTS</div>
    </div>
  </AbsoluteFill>
);

/** Shared layout for vertical Shorts covers: three-line hook inside the channel-grid safe area. */
export const VText: React.FC<{ l1: string; l2: string; tag: string; tagColor?: string; l1Size?: number }> = ({ l1, l2, tag, tagColor = "#e63946", l1Size = 88 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center" }}>
    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: l1Size, color: "#fff", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `8px 8px 0 ${INK}`, whiteSpace: "nowrap" }}>{l1}</div>
    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: l2.length > 12 ? 96 : 124, color: GOLD, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.05, textShadow: `10px 10px 0 ${INK}`, marginTop: 8 }}>{l2}</div>
    <div style={{ display: "inline-block", marginTop: 26, fontFamily: "Inter", fontWeight: 900, fontSize: 70, color: "#fff", background: tagColor, border: `8px solid ${INK}`, borderRadius: 22, padding: "4px 30px", transform: "rotate(-3deg)", boxShadow: `8px 8px 0 ${INK}` }}>{tag}</div>
  </div>
);

export const ThumbC2: React.FC = () => (
  <AbsoluteFill style={{ background: "#d8dde3" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-3240 450) scale(1.2)">
        <Store glowMilk />
        <Actor who="leo" x={3000} y={1000} expr="worried" pose="basket">
          <Basket items={10} every={1} />
        </Actor>
      </g>
    </svg>
    <VText l1="WHY IS MILK" l2="ALWAYS AT THE BACK?" tag="IT'S A TRICK" />
  </AbsoluteFill>
);

export const ThumbD1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0d1124" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-1260 330) scale(1.5)">
        <PhoneScreen kind="text" scam />
      </g>
      <g transform="translate(200 1980) scale(1.3)">
        <PersonFigure who="leo" expr="shocked" pose="text" t={30} />
      </g>
    </svg>
    <VText l1="IF YOUR BANK" l2="TEXTS THIS" tag="DON'T CLICK" />
  </AbsoluteFill>
);

export const ThumbD2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0d1124" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-1020 560) scale(1.3)">
        <Bill />
      </g>
      <g transform="translate(560 1560) rotate(-6)">
        <path d="M -300 -80 L 250 -80 L 320 0 L 250 80 L -300 80 Z" fill="#e63946" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <text x={-20} y={34} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={92} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">= 12 YEARS</text>
      </g>
    </svg>
    <VText l1="DON'T PAY" l2="THE MINIMUM" tag="HERE'S WHY" />
  </AbsoluteFill>
);

export const ThumbE1: React.FC = () => (
  <AbsoluteFill style={{ background: "#f1d08a" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-1280 330) scale(1.4)">
        <Island tide={0.3} />
        <Shelter x={FIRST} y={980} />
        <FloodFront level={1000} toX={FIRST + 380} night={false} />
      </g>
      <g transform="translate(180 1720) scale(1.15)">
        <PersonFigure who="leo" expr="shocked" pose="cheer" t={22} leoLook="headphones" />
      </g>
    </svg>
    <VText l1="NEVER BUILD" l2="YOUR SHELTER HERE" tag="HERE'S WHY" />
  </AbsoluteFill>
);

export const ThumbE2: React.FC = () => (
  <AbsoluteFill style={{ background: "#bde0fe" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-870 757) scale(0.75)">
        <Island />
        <SOS x={1490} y={880} done />
        {fireSet([1, 1, 1])}
      </g>
    </svg>
    <VText l1="HOW TO GET" l2="RESCUED" tag="RULE OF THREE" tagColor="#2a9d8f" />
  </AbsoluteFill>
);

export const ThumbF1: React.FC = () => (
  <AbsoluteFill style={{ background: "#d8dde3" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="translate(-900 450) scale(1.2)">
        <Store />
      </g>
      <g transform="translate(560 1020) scale(1.6)">
        <BigTag x={0} y={0} text="$9.99" />
      </g>
      <g transform="translate(300 1960) scale(1.3)">
        <PersonFigure who="leo" expr="shocked" pose="think" t={30} />
      </g>
    </svg>
    <VText l1="WHY EVERYTHING" l2="COSTS $9.99" tag="BRAIN TRICK" />
  </AbsoluteFill>
);

/** Phone notification card (screen space). */
const Notif: React.FC<{ x: number; y: number; r: number; title: string; body: string; red?: boolean; s?: number }> = ({ x, y, r, title, body, red, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-330} y={-82} width={660} height={164} rx={34} fill={red ? "#e63946" : "#f8f9fa"} stroke={INK} strokeWidth={9} />
    <rect x={-300} y={-52} width={104} height={104} rx={24} fill={red ? "#fff" : "#2a9d8f"} stroke={INK} strokeWidth={6} />
    <text x={-248} y={30} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={76} fill={red ? "#e63946" : "#fff"}>{red ? "!" : "$"}</text>
    <text x={-170} y={-8} fontFamily="Inter" fontWeight={800} fontSize={40} fill={red ? "#ffd6d9" : "#6c757d"}>{title}</text>
    <text x={-170} y={52} fontFamily="Inter" fontWeight={900} fontSize={58} fill={red ? "#fff" : INK}>{body}</text>
  </g>
);

export const ThumbF2: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 62%, #2b1b4a 0%, #0d1124 65%)" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      {/* the payments pile up, the last one is missed */}
      <Notif x={520} y={770} r={-5} title="SHOES · PAY IN 4" body="$75 DUE TODAY" s={0.92} />
      <Notif x={560} y={930} r={4} title="PHONE · PAY IN 4" body="$75 DUE TODAY" s={0.96} />
      <Notif x={530} y={1090} r={-3} title="SOFA · PAY IN 4" body="$75 DUE TODAY" />
      <Notif x={570} y={1260} r={5} title="MISSED PAYMENT" body="+ LATE FEE" red s={1.05} />
      <g transform="translate(330 2260) scale(1.75)">
        <PersonFigure who="leo" expr="shocked" pose="text" t={30} />
      </g>
    </svg>
    <VText l1="PAY IN 4?" l1Size={96} l2="THE CATCH" tag="WATCH OUT" />
  </AbsoluteFill>
);

export const ThumbG1: React.FC = () => (
  <AbsoluteFill style={{ background: "#3d2c5c" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute" }}>
      <FlatDefs />
      <g transform="translate(0 170)">
        <FlatSavanna />
        <LineUp />
      </g>
    </svg>
    <VText l1="ANT vs ELEPHANT vs GYM BRO" l1Size={58} l2="WHO'S STRONGEST?" tag="FOR ITS SIZE" />
  </AbsoluteFill>
);

/** Flying dollar bill with little wings. */
const FlyingBill: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -30 -10 Q -70 -50 -90 -20 Q -70 -10 -30 0 Z" fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M 30 -10 Q 70 -50 90 -20 Q 70 -10 30 0 Z" fill="#fff" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-30} width={120} height={64} rx={8} fill="#80b918" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={2} r={20} fill="#a7c957" stroke={INK} strokeWidth={4} />
    <text x={0} y={14} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill={INK}>$</text>
  </g>
);

/** Leo thumbnail D (viral format): one big shocked face, phone in the red, money flying away, two words. */
export const ThumbEp03D: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 30% 55%, #ffd166 0%, #f4a261 45%, #e76f51 100%)" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      {/* sunburst behind the face */}
      <g transform="translate(360 420)">
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d="M 0 0 L -60 -900 L 60 -900 Z" fill="#fff3b0" opacity={0.25} transform={`rotate(${i * 22.5})`} />)}
      </g>
      {/* money flying away to the right */}
      <FlyingBill x={820} y={560} r={-18} s={1.0} />
      <FlyingBill x={930} y={430} r={14} s={0.85} />
      <FlyingBill x={1060} y={560} r={-8} s={0.75} />
      <FlyingBill x={1150} y={360} r={20} s={0.65} />
      <FlyingBill x={760} y={340} r={-14} s={0.55} />
      {/* big shocked Leo holding his phone */}
      <g transform="translate(360 1350) scale(2.6)">
        <PersonFigure who="leo" expr="shocked" pose="text" t={30} />
      </g>
      {/* the phone screen, enlarged, in the red */}
      <g transform="translate(610 470) rotate(8)">
        <rect x={-95} y={-170} width={190} height={340} rx={26} fill="#1b1b1b" />
        <rect x={-82} y={-155} width={164} height={310} rx={16} fill="#fff" />
        <rect x={-82} y={-155} width={164} height={60} rx={16} fill="#3a86ff" />
        <text x={0} y={-115} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={24} fill="#fff">My Bank</text>
        <text x={0} y={-40} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={18} fill="#6c757d">Balance</text>
        <text x={0} y={10} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={38} fill="#e63946">-$2,900</text>
        {[0, 1, 2].map((k) => <rect key={k} x={-62} y={50 + k * 30} width={124} height={16} rx={6} fill="#e9ecef" />)}
      </g>
    </svg>
    <div style={{ position: "absolute", right: 40, top: 40, textAlign: "right" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 132, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: `9px 9px 0 ${INK}` }}>RICH</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 132, color: "#ff4d4d", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: `9px 9px 0 ${INK}`, marginTop: 6 }}>→ BROKE</div>
    </div>
  </AbsoluteFill>
);

/** Leo thumbnail E for "The $10,000 Mistake Almost Everyone Makes": happy Leo with cash, the purchase circled in red. */
export const ThumbEp03E: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 28% 60%, #b8f2e6 0%, #5ec2b7 50%, #2a7f86 100%)" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <g transform="translate(330 420)">
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d="M 0 0 L -60 -900 L 60 -900 Z" fill="#ffffff" opacity={0.12} transform={`rotate(${i * 22.5})`} />)}
      </g>
      {/* happy Leo, big */}
      <g transform="translate(300 1330) scale(2.5)">
        <PersonFigure who="leo" expr="happy" pose="present" t={30} />
      </g>
      {/* fan of cash in his hand */}
      <g transform="translate(590 560) scale(1.35)">
        {[-30, -15, 0, 15, 30].map((r, i) => (
          <g key={i} transform={`rotate(${r}) translate(0 -70)`}>
            <rect x={-48} y={-90} width={96} height={170} rx={8} fill="#80b918" stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={-5} r={26} fill="#a7c957" stroke={INK} strokeWidth={4} />
            <text x={0} y={9} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill={INK}>$</text>
          </g>
        ))}
        <rect x={-70} y={-118} width={140} height={34} rx={6} fill="#f2c14e" stroke={INK} strokeWidth={4} />
        <text x={0} y={-92} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={26} fill={INK}>$10,000</text>
      </g>
      {/* what he's about to buy: a shiny new phone and shopping bags */}
      <g transform="translate(990 470) rotate(6)">
        <rect x={-70} y={-130} width={140} height={260} rx={22} fill="#1b1b1b" />
        <rect x={-60} y={-118} width={120} height={236} rx={14} fill="#7b2cbf" />
        <path d="M -40 -90 L 20 -110 L 40 60 Z" fill="#ffffff" opacity={0.25} />
        <path d="M 95 -150 l 10 22 l 22 10 l -22 10 l -10 22 l -10 -22 l -22 -10 l 22 -10 Z" fill="#fff" />
      </g>
      <g transform="translate(1130 560) rotate(-6)">
        <path d="M -60 -70 L 60 -70 L 70 90 L -70 90 Z" fill="#e63946" stroke={INK} strokeWidth={6} />
        <path d="M -28 -70 Q -28 -120 0 -120 Q 28 -120 28 -70" fill="none" stroke={INK} strokeWidth={8} />
        <text x={0} y={30} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">SALE</text>
      </g>
      {/* red circle and arrow: the mistake */}
      <ellipse cx={1055} cy={500} rx={190} ry={215} fill="none" stroke="#ff2d2d" strokeWidth={14} transform="rotate(-8 1055 500)" />
      <path d="M 820 190 Q 900 230 900 330" fill="none" stroke="#ff2d2d" strokeWidth={16} strokeLinecap="round" />
      <path d="M 870 300 L 900 345 L 935 305" fill="none" stroke="#ff2d2d" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ position: "absolute", right: 36, top: 36, fontFamily: "Inter", fontWeight: 900, fontSize: 84, color: "#fff", background: "#e63946", border: `8px solid ${INK}`, borderRadius: 20, padding: "0 28px", transform: "rotate(-3deg)", boxShadow: `8px 8px 0 ${INK}`, whiteSpace: "nowrap" }}>DON'T DO THIS</div>
  </AbsoluteFill>
);

/** Layered cartoon flame. */
const Flame: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M 0 0 C -70 -20 -80 -110 -30 -170 C -30 -120 0 -110 5 -150 C 20 -200 60 -230 50 -290 C 110 -230 120 -150 90 -90 C 110 -100 120 -120 125 -140 C 150 -80 120 -10 60 0 Z" fill="#ff5a1f" />
    <path d="M 10 -10 C -35 -25 -40 -90 -5 -130 C 0 -100 20 -95 25 -120 C 35 -150 60 -170 55 -210 C 95 -165 100 -110 75 -70 C 90 -75 95 -90 100 -100 C 110 -60 90 -20 50 -8 Z" fill="#ffb703" />
    <path d="M 20 -15 C 0 -30 0 -70 20 -90 C 25 -70 40 -70 45 -90 C 70 -60 65 -30 40 -15 Z" fill="#fff3b0" />
  </g>
);

/** Leo thumbnail F: his $10,000 burning in his hands. */
export const ThumbEp03F: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 60%, #6b1d0f 0%, #2b0d10 55%, #120608 100%)" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <defs>
        <filter id="tfBlur"><feGaussianBlur stdDeviation="28" /></filter>
      </defs>
      {/* fire glow */}
      <circle cx={830} cy={460} r={330} fill="#ff7b00" opacity={0.45} filter="url(#tfBlur)" />
      {/* smoke */}
      {[[760, 140, 90], [900, 90, 120], [1040, 150, 100], [860, 220, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#3a2f35" opacity={0.7} filter="url(#tfBlur)" />)}
      {/* the cash stack, edges blackened, on fire */}
      <g transform="translate(830 560) rotate(-8)">
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-210} y={-20 - k * 22} width={420} height={60} rx={8} fill={k % 2 ? "#6a994e" : "#80b918"} stroke={INK} strokeWidth={5} />)}
        <rect x={-210} y={-130} width={420} height={60} rx={8} fill="#80b918" stroke={INK} strokeWidth={5} />
        <rect x={-50} y={-130} width={100} height={60} fill="#f2c14e" stroke={INK} strokeWidth={4} />
        <text x={0} y={-90} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={30} fill={INK}>$10K</text>
        <path d="M -210 -130 L -150 -130 L -170 -100 L -140 -80 L -210 -60 Z" fill="#2b1d16" />
        <path d="M 210 -130 L 140 -130 L 165 -105 L 130 -80 L 210 -70 Z" fill="#2b1d16" />
      </g>
      <Flame x={700} y={430} s={1.1} r={-10} />
      <Flame x={830} y={420} s={1.5} />
      <Flame x={960} y={440} s={1.15} r={12} />
      {/* embers */}
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={640 + ((i * 97) % 420)} cy={60 + ((i * 53) % 320)} r={4 + (i % 3) * 3} fill={i % 2 ? "#ffb703" : "#ff5a1f"} />)}
      {/* screaming Leo */}
      <g transform="translate(300 1300) scale(2.45)">
        <PersonFigure who="leo" expr="shocked" pose="cheer" t={30} />
      </g>
      <path d="M 450 250 q -8 18 0 26 q 8 -8 0 -26 Z" fill="#90e0ef" stroke={INK} strokeWidth={3} />
      <path d="M 140 300 q -8 18 0 26 q 8 -8 0 -26 Z" fill="#90e0ef" stroke={INK} strokeWidth={3} />
    </svg>
    <div style={{ position: "absolute", right: 40, top: 30, textAlign: "right" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: `8px 8px 0 ${INK}` }}>$10,000</div>
      <div style={{ display: "inline-block", marginTop: 10, fontFamily: "Inter", fontWeight: 900, fontSize: 92, color: "#fff", background: "#e63946", border: `8px solid ${INK}`, borderRadius: 18, padding: "0 26px", transform: "rotate(-3deg)", boxShadow: `8px 8px 0 ${INK}` }}>GONE</div>
    </div>
  </AbsoluteFill>
);

/** Leo thumbnail G: shocked Leo pointing at a censored "mistake" with a big question mark. */
export const ThumbEp03G: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 30% 55%, #ffe066 0%, #ffb703 50%, #fb8500 100%)" }}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <g transform="translate(330 420)">
        {Array.from({ length: 16 }).map((_, i) => <path key={i} d="M 0 0 L -60 -900 L 60 -900 Z" fill="#fff" opacity={0.18} transform={`rotate(${i * 22.5})`} />)}
      </g>
      {/* the hidden mistake: a pixelated block */}
      <g transform="translate(950 430) rotate(4)">
        <rect x={-210} y={-200} width={420} height={400} rx={24} fill="#1b1b1b" />
        {Array.from({ length: 64 }).map((_, i) => {
          const cx = -200 + (i % 8) * 50;
          const cy = -190 + Math.floor(i / 8) * 47.5;
          const cols = ["#7b2cbf", "#9d4edd", "#e63946", "#f4a261", "#2a9d8f", "#c77dff", "#ff6b6b", "#52b788"];
          return <rect key={i} x={cx} y={cy} width={50} height={47.5} fill={cols[(i * 5 + Math.floor(i / 8) * 3) % cols.length]} opacity={0.9} />;
        })}
        <text x={0} y={95} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={300} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">?</text>
      </g>
      {/* shocked Leo pointing at it */}
      <g transform="translate(320 1300) scale(2.45)">
        <PersonFigure who="leo" expr="shocked" pose="point" t={30} />
      </g>
      <path d="M 470 240 q -8 18 0 26 q 8 -8 0 -26 Z" fill="#90e0ef" stroke={INK} strokeWidth={3} />
      {/* red arrow */}
      <path d="M 560 150 Q 650 110 700 210" fill="none" stroke="#ff2d2d" strokeWidth={18} strokeLinecap="round" />
      <path d="M 665 190 L 705 225 L 730 175" fill="none" stroke="#ff2d2d" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ position: "absolute", left: 36, top: 30, fontFamily: "Inter", fontWeight: 900, fontSize: 84, color: "#fff", WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", lineHeight: 1.02, textShadow: `7px 7px 0 ${INK}` }}>
      YOU DO<br />THIS TOO?
    </div>
  </AbsoluteFill>
);
