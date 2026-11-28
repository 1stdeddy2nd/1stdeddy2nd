import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { TimedWord } from "../timing";

/** Captions show no punctuation (. , : ; ! ? quotes); apostrophes, %, $ and hyphens stay. */
const clean = (word: string) => word.replace(/[.,:;!?"“”…]/g, "");

/** Split words into caption chunks (max ~6 words, break after punctuation). */
function chunk(words: TimedWord[]): TimedWord[][] {
  const out: TimedWord[][] = [];
  let cur: TimedWord[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length >= 6 || /[.!?,;:]$/.test(w.word)) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length) out.push(cur);
  // merge tiny trailing chunks
  return out.reduce<TimedWord[][]>((acc, c) => {
    if (acc.length && c.length <= 1 && acc[acc.length - 1].length < 7) acc[acc.length - 1].push(...c);
    else acc.push(c);
    return acc;
  }, []);
}

export const Captions: React.FC<{ words: TimedWord[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const chunks = chunk(words);
  const active = chunks.find((c, i) => {
    const next = chunks[i + 1];
    return t >= c[0].start - 0.05 && (next ? t < next[0].start - 0.05 : true);
  });
  if (!active || t < active[0].start - 0.05) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 46,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 1500,
          textAlign: "center",
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 58,
          wordSpacing: 6,
          lineHeight: 1.2,
          padding: "10px 28px",
          borderRadius: 18,
          background: "rgba(15, 17, 30, 0.55)",
        }}
      >
        {active.map((w, i) => {
          const on = t >= w.start - 0.03;
          const next = active[i + 1];
          const current = on && (next ? t < next.start - 0.03 : t < w.end + 0.3);
          return (
            <span
              key={i}
              style={{
                color: current ? "#ffcf5a" : on ? "#ffffff" : "rgba(255,255,255,0.45)",
              }}
            >
              {clean(w.word)}
              {i < active.length - 1 ? " " : ""}
            </span>
          );
        })}
      </div>
    </div>
  );
};
