import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import type { Expression, Visual } from "../types";
import { Background, Props } from "./Backgrounds";
import { INK, Person } from "./Person";

export const YELLOW = "#ffcf5a"; // brand gold
const GLOW = "0 0 40px rgba(255,207,90,0.55)";
/** Length of the current scene in frames (useVideoConfig would return the whole video). */
export const SceneLength = React.createContext(300);
const useSceneLength = () => React.useContext(SceneLength);

const font: React.CSSProperties = { fontFamily: "Inter", fontWeight: 900 };

const Stage: React.FC<{ children: React.ReactNode; zoom?: boolean }> = ({ children, zoom = true }) => {
  const frame = useCurrentFrame();
  const durationInFrames = useSceneLength();
  const s = zoom ? interpolate(frame, [0, durationInFrames], [1, 1.045]) : 1;
  return (
    <AbsoluteFill style={{ transform: `scale(${s})` }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute" }}>
        {children}
      </svg>
    </AbsoluteFill>
  );
};

const Label: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 6, fps, config: { damping: 13 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        transform: `translateY(${(1 - p) * -200}px) rotate(-2deg)`,
      }}
    >
      <div style={{ ...font, fontSize: 76, color: INK, background: YELLOW, padding: "8px 34px", borderRadius: 14, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}` }}>
        {text}
      </div>
    </div>
  );
};

const Bubble: React.FC<{ text: string; type: "speech" | "thought"; x: number; startFrame: number; top: number }> = ({ text, type, x, startFrame, top }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - startFrame, fps, config: { damping: 12 } });
  if (frame < startFrame) return null;
  const flip = x > 0.55; // speaker on the right: bubble sits to their left
  const pos: React.CSSProperties = flip ? { right: Math.max(1920 - x * 1920 - 40, 60) } : { left: Math.min(Math.max(x * 1920 + 40, 60), 1920 - 760) };
  return (
    <div style={{ position: "absolute", ...pos, top, transform: `scale(${p})`, transformOrigin: flip ? "bottom right" : "bottom left" }}>
      <div
        style={{
          ...font,
          fontWeight: 800,
          fontSize: 50,
          color: INK,
          background: "#fff",
          border: `6px solid ${INK}`,
          borderRadius: type === "thought" ? 60 : 26,
          padding: "22px 36px",
          maxWidth: 700,
          boxShadow: "0 10px 0 rgba(0,0,0,0.15)",
        }}
      >
        {text}
      </div>
      {type === "thought" ? (
        <>
          <div style={{ position: "absolute", [flip ? "right" : "left"]: 40, bottom: -40, width: 30, height: 30, borderRadius: 30, background: "#fff", border: `5px solid ${INK}` }} />
          <div style={{ position: "absolute", [flip ? "right" : "left"]: 18, bottom: -72, width: 18, height: 18, borderRadius: 18, background: "#fff", border: `5px solid ${INK}` }} />
        </>
      ) : (
        <svg width={70} height={60} style={{ position: "absolute", [flip ? "right" : "left"]: 30, bottom: -54, transform: flip ? "scaleX(-1)" : undefined }}>
          <path d="M 4 0 L 20 52 L 50 0" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <rect x={8} y={0} width={38} height={6} fill="#fff" />
        </svg>
      )}
    </div>
  );
};

function useStagger(count: number, startFrac = 0.08, endFrac = 0.6) {
  const frame = useCurrentFrame();
  const durationInFrames = useSceneLength();
  const { fps } = useVideoConfig();
  return Array.from({ length: count }).map((_, i) => {
    const at = durationInFrames * (startFrac + ((endFrac - startFrac) * i) / Math.max(count, 1));
    return spring({ frame: frame - at, fps, config: { damping: 14 } });
  });
}

const SideLeo: React.FC<{ expr?: Expression; pose?: "present" | "point" | "idle" | "think" | "wave"; x?: number }> = ({ expr = "happy", pose = "present", x = 0.86 }) => (
  <Person who="leo" expr={expr} pose={pose} x={x} scale={0.78} enter="right" facing="left" groundY={1000} delay={4} />
);

const Checklist: React.FC<{ title: string; items: string[] }> = ({ title, items }) => {
  const ps = useStagger(items.length);
  return (
    <AbsoluteFill>
      <Stage zoom={false}>
        <Background setting="abstract" />
        <SideLeo />
      </Stage>
      <div style={{ position: "absolute", left: 140, top: 110, width: 1180 }}>
        <div style={{ ...font, fontSize: 76, color: "#fff", marginBottom: 34, whiteSpace: "nowrap" }}>
          <span style={{ background: YELLOW, color: INK, padding: "0 20px", borderRadius: 12 }}>{title}</span>
        </div>
        {items.map((it, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
              marginBottom: items.length > 3 ? 22 : 34,
              opacity: ps[i],
              transform: `translateX(${(1 - ps[i]) * -120}px)`,
            }}
          >
            <div style={{ width: 70, height: 70, borderRadius: 16, background: "#2ec4b6", border: `5px solid #fff`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width={44} height={44} viewBox="0 0 44 44">
                <path d="M 6 24 L 18 35 L 38 9" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - ps[i])} />
              </svg>
            </div>
            <div style={{ ...font, fontWeight: 800, fontSize: items.length > 3 ? 54 : 62, color: "#fff" }}>{it}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Compare: React.FC<{ left: { title: string; items: string[] }; right: { title: string; items: string[] } }> = ({ left, right }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pl = spring({ frame: frame - 4, fps, config: { damping: 14 } });
  const pr = spring({ frame: frame - 40, fps, config: { damping: 14 } });
  const card = (c: { title: string; items: string[] }, p: number, good: boolean) => (
    <div
      style={{
        width: 720,
        minHeight: 420,
        background: good ? "#fffaf0" : "#e8e8ee",
        border: `7px solid ${INK}`,
        borderRadius: 34,
        boxShadow: `14px 14px 0 ${good ? YELLOW : "#8d8fa3"}`,
        padding: "40px 48px",
        transform: `translateY(${(1 - p) * 500}px) rotate(${good ? 1.5 : -1.5}deg)`,
        opacity: p,
      }}
    >
      <div style={{ ...font, fontSize: 70, color: good ? "#d1495b" : "#555a70", marginBottom: 30 }}>{c.title}</div>
      {c.items.map((it, i) => (
        <div key={i} style={{ ...font, fontWeight: 700, fontSize: 50, color: INK, marginBottom: 24, display: "flex", gap: 18 }}>
          <span style={{ color: good ? "#2f9e44" : "#9a9cad" }}>{good ? "✔" : "•"}</span>
          {it}
        </div>
      ))}
    </div>
  );
  return (
    <AbsoluteFill>
      <Stage zoom={false}>
        <Background setting="abstract" />
      </Stage>
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 120, paddingBottom: 90 }}>
        {card(left, pl, false)}
        {card(right, pr, true)}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 910, top: 400, ...font, fontSize: 70, color: YELLOW, opacity: pr }}>→</div>
    </AbsoluteFill>
  );
};

const PeopleGrid: React.FC<{ lit: number }> = ({ lit }) => (
  <g>
    {Array.from({ length: 100 }).map((_, i) => {
      const on = i < lit;
      const c = on ? YELLOW : "#ffffff22";
      return (
        <g key={i} transform={`translate(${1080 + (i % 10) * 64} ${210 + Math.floor(i / 10) * 64})`}>
          <circle r={14} cy={-10} fill={c} style={{ filter: on ? "drop-shadow(0 0 8px #ffcf5a)" : undefined }} />
          <rect x={-14} y={6} width={28} height={22} rx={10} fill={c} />
        </g>
      );
    })}
  </g>
);

const Stat: React.FC<{ value: number; prefix?: string; suffix?: string; label: string; source?: string; expr?: Expression }> = ({ value, prefix = "", suffix = "", label, source, expr }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [6, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const pop = spring({ frame: frame - 4, fps, config: { damping: 12 } });
  const decimals = Number.isInteger(value) ? 0 : 1;
  const percent = suffix === "%" && value <= 100 && !!source;
  return (
    <AbsoluteFill>
      <Stage>
        <Background setting="abstract" />
        {percent ? <PeopleGrid lit={Math.round(value * p)} /> : <SideLeo expr={expr} pose="point" x={0.84} />}
      </Stage>
      <div style={{ position: "absolute", left: 150, top: percent ? 230 : 160, width: percent ? 820 : 1300, textAlign: percent ? "left" : "center" }}>
        <div style={{ ...font, fontSize: percent ? 260 : 240, lineHeight: 1, color: YELLOW, transform: `scale(${pop})`, transformOrigin: percent ? "left center" : "center", textShadow: GLOW }}>
          {prefix}
          {(value * p).toFixed(decimals)}
          {suffix && <span style={{ fontSize: suffix.length > 2 ? 110 : undefined }}>{suffix}</span>}
        </div>
        <div style={{ ...font, fontWeight: 700, fontSize: 52, color: "#fff", marginTop: 20, opacity: p, lineHeight: 1.2 }}>{label}</div>
        {source && <div style={{ fontFamily: "Inter", fontWeight: 500, fontSize: 30, color: "#8f96c0", marginTop: 22, opacity: p }}>{source}</div>}
      </div>
    </AbsoluteFill>
  );
};

const Growth: React.FC<{ title: string; monthly: number; rate: number; endAge: number; starts: number[]; note?: string }> = ({ title, monthly, rate, endAge, starts, note }) => {
  const frame = useCurrentFrame();
  const durationInFrames = useSceneLength();
  const minAge = 22;
  const X0 = 200, X1 = 1500, Y0 = 880, Y1 = 260;
  const yearly = monthly * 12;
  const fv = (years: number) => (years <= 0 ? 0 : yearly * ((Math.pow(1 + rate, years) - 1) / rate));
  const maxV = fv(endAge - minAge);
  const yTop = Math.ceil(maxV / 100000) * 100000;
  const ax = (age: number) => X0 + ((age - minAge) / (endAge - minAge)) * (X1 - X0);
  const ay = (v: number) => Y0 - (v / yTop) * (Y0 - Y1);
  const colors = ["#4cc9f0", "#f72585"];
  const prog = interpolate(frame, [15, durationInFrames * 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const ageNow = minAge + (endAge - minAge) * prog;
  const money = (v: number) => "$" + Math.round(v / 1000).toLocaleString("en-US") + "k";
  return (
    <AbsoluteFill>
      <Stage zoom={false}>
        <Background setting="abstract" />
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={X0} x2={X1} y1={ay(yTop * f)} y2={ay(yTop * f)} stroke="#ffffff22" strokeWidth={2} />
            <text x={X0 - 20} y={ay(yTop * f) + 12} textAnchor="end" fill="#aab0d0" fontSize={32} fontFamily="Inter" fontWeight={600}>
              {money(yTop * f)}
            </text>
          </g>
        ))}
        {[22, 32, 45, 55, 65].map((a) => (
          <text key={a} x={ax(a)} y={Y0 + 50} textAnchor="middle" fill="#aab0d0" fontSize={32} fontFamily="Inter" fontWeight={600}>
            {a}
          </text>
        ))}
        <text x={(X0 + X1) / 2} y={Y0 + 100} textAnchor="middle" fill="#7c83a8" fontSize={28} fontFamily="Inter">AGE</text>
        {starts.map((s, si) => {
          const pts: string[] = [];
          for (let a = s; a <= Math.min(ageNow, endAge); a += 0.25) pts.push(`${ax(a)},${ay(fv(a - s))}`);
          const endA = Math.min(ageNow, endAge);
          const v = fv(endA - s);
          if (endA < s) return null;
          return (
            <g key={s}>
              <polyline points={pts.join(" ")} fill="none" stroke={colors[si]} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={ax(endA)} cy={ay(v)} r={14} fill={colors[si]} stroke="#fff" strokeWidth={4} />
              {v >= 5000 && (
                <text x={ax(endA) + 26} y={ay(v) + 14} fill={colors[si]} fontSize={46} fontFamily="Inter" fontWeight={900}>
                  {money(v)}
                </text>
              )}
              <text x={ax(s)} y={Y0 - 40 - si * 0} fill={colors[si]} fontSize={30} fontFamily="Inter" fontWeight={800} textAnchor="middle">
                start {s}
              </text>
            </g>
          );
        })}
      </Stage>
      <div style={{ position: "absolute", left: 200, top: 90, ...font, fontSize: 72, color: "#fff" }}>
        <span style={{ background: YELLOW, color: INK, padding: "0 20px", borderRadius: 12 }}>{title}</span>
      </div>
      {starts.length === 1 && (
        <div style={{ position: "absolute", left: 260, top: 300, ...font, fontWeight: 800, fontSize: 42, color: "#fff", opacity: interpolate(prog, [0.8, 1], [0, 1]) }}>
          You put in: <span style={{ color: YELLOW }}>{money(yearly * (endAge - starts[0]))}</span>
        </div>
      )}
      {note && <div style={{ position: "absolute", right: 60, top: 40, fontFamily: "Inter", fontSize: 26, color: "#7c83a8" }}>{note}</div>}
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{ number: number; title: string }> = ({ number, title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wipe = spring({ frame, fps, config: { damping: 18 } });
  const p = spring({ frame: frame - 10, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill style={{ background: "#0d1124" }}>
      <AbsoluteFill style={{ background: YELLOW, clipPath: `polygon(0 0, ${wipe * 130}% 0, ${wipe * 100}% 100%, 0 100%)` }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", paddingBottom: 80 }}>
        <div style={{ ...font, fontSize: 64, color: "#fff", background: INK, padding: "6px 30px", borderRadius: 12, transform: `scale(${p})` }}>
          RULE #{number}
        </div>
        <div style={{ ...font, fontSize: 118, color: INK, marginTop: 30, textAlign: "center", maxWidth: 1600, lineHeight: 1.05, transform: `translateY(${(1 - p) * 80}px)`, opacity: p }}>
          {title}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Title: React.FC<{ text: string; sub?: string }> = ({ text, sub }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 4, fps, config: { damping: 12 } });
  const hl = interpolate(frame, [20, 45], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Stage>
        <Background setting="abstract" />
      </Stage>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", paddingBottom: 110 }}>
        <div style={{ position: "relative", transform: `scale(${p})` }}>
          <div style={{ position: "absolute", left: -20, right: -20, top: "100%", height: 14, marginTop: 6, background: YELLOW, opacity: 1, clipPath: `inset(0 ${100 - hl}% 0 0)`, borderRadius: 8 }} />
          <div style={{ ...font, position: "relative", fontSize: 120, color: "#fff", textAlign: "center", maxWidth: 1600, lineHeight: 1.08, textShadow: GLOW }}>{text}</div>
        </div>
        {sub && <div style={{ ...font, fontWeight: 700, fontSize: 52, color: "#aab0d0", marginTop: 40, opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{sub}</div>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{ question: string; next: string }> = ({ question, next }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 6, fps, config: { damping: 12 } });
  const pulse = 1 + Math.sin(frame / 10) * 0.04;
  return (
    <AbsoluteFill>
      <Stage zoom={false}>
        <Background setting="abstract" />
        <Person who="leo" expr="happy" pose="wave" x={0.15} scale={0.85} enter="left" groundY={1000} />
      </Stage>
      <div style={{ position: "absolute", left: 380, top: 120, width: 760, ...font, fontWeight: 800, fontSize: 56, color: INK, background: "#fff", border: `6px solid ${INK}`, borderRadius: 30, padding: "30px 40px", transform: `scale(${p})`, transformOrigin: "bottom left" }}>
        💬 {question}
      </div>
      {/* Space reserved for YouTube end-screen video element */}
      <div style={{ position: "absolute", right: 120, top: 330, width: 640, height: 360, border: "6px dashed #ffffff66", borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", opacity: p }}>
        <div style={{ ...font, fontSize: 32, color: "#aab0d0" }}>NEXT VIDEO</div>
        <div style={{ ...font, fontSize: 52, color: "#fff", textAlign: "center", padding: 20 }}>{next}</div>
      </div>
      <div style={{ position: "absolute", left: 520, top: 520, ...font, fontSize: 60, color: "#fff", background: "#e62117", padding: "20px 50px", borderRadius: 60, transform: `scale(${p * pulse})` }}>
        SUBSCRIBE
      </div>
    </AbsoluteFill>
  );
};

export const SceneVisual: React.FC<{ visual: Visual }> = ({ visual }) => {
  const durationInFrames = useSceneLength();
  switch (visual.kind) {
    case "scene": {
      const anchor = visual.people[visual.bubble?.speaker ?? 0];
      return (
        <AbsoluteFill>
          <Stage>
            <Background setting={visual.setting} />
            {visual.people.map((p, i) => (
              <Person key={i} {...p} delay={i * 8} />
            ))}
            <Props props={visual.props ?? []} />
          </Stage>
          {visual.label && <Label text={visual.label} />}
          {visual.bubble && (
            <Bubble text={visual.bubble.text} type={visual.bubble.type} x={anchor.x} top={visual.label ? 230 : 170} startFrame={Math.round(durationInFrames * visual.bubble.from)} />
          )}
        </AbsoluteFill>
      );
    }
    case "title":
      return <Title text={visual.text} sub={visual.sub} />;
    case "chapter":
      return <Chapter number={visual.number} title={visual.title} />;
    case "stat":
      return <Stat {...visual} />;
    case "checklist":
      return <Checklist title={visual.title} items={visual.items} />;
    case "compare":
      return <Compare left={visual.left} right={visual.right} />;
    case "growth":
      return <Growth {...visual} />;
    case "endcard":
      return <EndCard question={visual.question} next={visual.next} />;
  }
};
