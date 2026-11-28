/** Five candidate signature looks for Leo, side by side, for choosing the mascot. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { INK, LeoLook, PersonFigure } from "./components/Person";
import type { Expression, Pose } from "./types";

const OPTIONS: { look: LeoLook; name: string; vibe: string }[] = [
  { look: "beanie", name: "1. Gold Beanie", vibe: "cozy, curious" },
  { look: "glasses", name: "2. Curly + Glasses", vibe: "smart, nerdy" },
  { look: "hoodie", name: "3. Red Hoodie", vibe: "relatable, young" },
  { look: "cap", name: "4. Backwards Cap", vibe: "fun, street" },
  { look: "headphones", name: "5. Headphones", vibe: "chill, modern" },
];

export const LeoOptions: React.FC = () => {
  const f = useCurrentFrame();
  const cycle: [Expression, Pose][] = [
    ["happy", "wave"],
    ["shocked", "idle"],
    ["determined", "thumbsup"],
  ];
  const [expr, pose] = cycle[Math.floor(f / 100) % cycle.length];
  return (
    <AbsoluteFill style={{ background: "#f3e6d3" }}>
      <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 64, color: INK }}>Pick Leo's signature look</div>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        {OPTIONS.map((o, i) => {
          const x = 200 + i * 380;
          return (
            <g key={o.look}>
              <ellipse cx={x} cy={850} rx={120} ry={18} fill="#000" opacity={0.08} />
              <g transform={`translate(${x} 840) scale(1.15)`}>
                <PersonFigure who="leo" expr={expr} pose={pose} t={f + i * 17} leoLook={o.look} />
              </g>
              <text x={x} y={930} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill={INK}>{o.name}</text>
              <text x={x} y={980} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={32} fill="#6c757d">{o.vibe}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
