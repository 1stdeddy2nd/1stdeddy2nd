/** Channel branding: profile picture, banner, and long-video thumbnails for "Nobody Told Me". */
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, PersonFigure } from "./components/Person";
import { Island, Shelter, Campfire } from "./long/island";
import { Apartment } from "./long/story";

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

/** 2560x1440 banner. Important content stays inside the 1546x423 center "safe area". */
export const Banner: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(120deg, ${NAVY} 0%, #0d1124 100%)` }}>
    <svg viewBox="0 0 2560 1440" width={2560} height={1440} style={{ position: "absolute" }}>
      {Array.from({ length: 60 }).map((_, i) => (
        <circle key={i} cx={(i * 211) % 2560} cy={(i * 131) % 1440} r={3 + (i % 3)} fill="#fff" opacity={0.18} />
      ))}
      <g transform="translate(760 905) scale(0.95)">
        <PersonFigure who="leo" expr="happy" pose="wave" t={30} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 900, top: 560, fontFamily: "Inter", fontWeight: 900, fontSize: 150, color: "#fff", lineHeight: 1, textShadow: `8px 8px 0 ${INK}` }}>
      NOBODY <span style={{ color: GOLD }}>TOLD ME</span>
    </div>
    <div style={{ position: "absolute", left: 905, top: 735, fontFamily: "Inter", fontWeight: 700, fontSize: 52, color: "#c9cfee" }}>Life lessons school forgot to teach</div>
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
      <g transform="translate(330 1190) scale(2.3)">
        <PersonFigure who="leo" expr="worried" pose="idle" t={30} leoLook="headphones" />
      </g>
    </svg>
    <div style={{ position: "absolute", right: 40, top: 60, width: 620, textAlign: "right" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 74, color: "#fff", WebkitTextStroke: `7px ${INK}`, paintOrder: "stroke fill", lineHeight: 1, textShadow: `6px 6px 0 ${INK}` }}>STRANDED</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 200, color: GOLD, WebkitTextStroke: `11px ${INK}`, paintOrder: "stroke fill", lineHeight: 0.92, marginTop: 6, textShadow: `10px 10px 0 ${INK}` }}>60</div>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 120, color: GOLD, WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill", lineHeight: 0.95, textShadow: `8px 8px 0 ${INK}` }}>DAYS</div>
      <div style={{ display: "inline-block", marginTop: 18, fontFamily: "Inter", fontWeight: 900, fontSize: 58, color: "#fff", background: "#e63946", border: `6px solid ${INK}`, borderRadius: 16, padding: "2px 26px", transform: "rotate(-3deg)" }}>ALONE</div>
    </div>
  </AbsoluteFill>
);
