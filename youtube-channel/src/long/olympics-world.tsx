/**
 * The Animal Olympics world, premium flat style, landscape screen space (1920 x 1080, ground at GY).
 * Characters are drawn from clean geometric shapes with no outlines.
 */
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GROUND, SCALE, tube } from "../shorts/flatstyle";

export const W = 1920;
export const H = 1080;
export const GY = 900; // ground line in landscape scenes
export const M = SCALE; // pixels per metre (same true scale as the Shorts)
const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const INKC = "#14101f";

/** Shift a FlatStyle component (ground at GROUND) so its ground sits at GY. */
export const OnGround: React.FC<{ dx?: number; children: React.ReactNode }> = ({ dx = 0, children }) => <g transform={`translate(${dx} ${GY - GROUND})`}>{children}</g>;

/** Soft ground shadow in landscape space. */
export const Sh: React.FC<{ x: number; w: number; y?: number; o?: number }> = ({ x, w, y = GY, o = 0.35 }) => <ellipse cx={x} cy={y + 4} rx={w} ry={w * 0.09} fill="#2a1a10" opacity={o} filter="url(#fsBlur)" />;

/** Big pop-in label (screen space). */
export const Tag: React.FC<{ x: number; y: number; text: string; at?: number; color?: string; ink?: string; size?: number; rot?: number }> = ({ x, y, text, at = 0, color = "#ffd36e", ink = "#3d2c5c", size = 72, rot = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const p = spring({ frame: f - at, fps, config: { damping: 12 } });
  const w = text.length * size * 0.62 + size * 0.9;
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${rot})`}>
      <rect x={-w / 2 + 7} y={-size * 0.78 + 9} width={w} height={size * 1.56} rx={size * 0.78} fill="#000" opacity={0.18} />
      <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.56} rx={size * 0.78} fill={color} />
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={size} fill={ink}>{text}</text>
    </g>
  );
};

/* ---------------- stadium, crowd, scoreboard ---------------- */

const HEADS = ["#c98a62", "#f4a261", "#8d8f9c", "#e9c46a", "#6d597a", "#b5838d", "#90be6d", "#f28482", "#ffffff", "#3d405b"];
/** One animal head in the crowd: kind 0 bear, 1 cat, 2 rabbit, 3 zebra, 4 penguin, 5 giraffe. */
export const Fan: React.FC<{ x: number; y: number; k: number; s: number; t: number; mood: number }> = ({ x, y, k, s, t, mood }) => {
  const kind = k % 6;
  const col = kind === 3 ? "#f8f9fa" : kind === 4 ? "#1d1d24" : kind === 5 ? "#e9c46a" : HEADS[k % HEADS.length];
  const bob = Math.abs(Math.sin(t / 7 + k)) * 10 * mood;
  const eyes = (cy: number, c = "#1d1d24") => (
    <>
      <circle cx={-7} cy={cy} r={3} fill={c} />
      <circle cx={7} cy={cy} r={3} fill={c} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
      {kind === 0 && (
        <g>
          {[-1, 1].map((sd) => <circle key={sd} cx={sd * 18} cy={-18} r={9} fill={col} />)}
          <circle r={22} fill={col} />
          <ellipse cx={0} cy={7} rx={10} ry={7} fill="#f1d2a8" />
          <circle cx={0} cy={4} r={3} fill="#1d1d24" />
          {eyes(-5)}
        </g>
      )}
      {kind === 1 && (
        <g>
          {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 6} -18 L ${sd * 22} -34 L ${sd * 21} -8 Z`} fill={col} />)}
          <circle r={22} fill={col} />
          {eyes(-3)}
          <path d="M -3 5 L 3 5 L 0 8 Z" fill="#f28482" />
          <path d="M -24 4 L -12 6 M 24 4 L 12 6" stroke="#fff" strokeWidth={1.5} />
        </g>
      )}
      {kind === 2 && (
        <g>
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 9} cy={-34} rx={6} ry={18} fill={col} />)}
          <circle r={21} fill={col} />
          {eyes(-3)}
          <ellipse cx={0} cy={7} rx={4} ry={3} fill="#f28482" />
        </g>
      )}
      {kind === 3 && (
        <g>
          {/* zebra: long white face, black muzzle, striped mane */}
          <path d="M -6 -30 L 0 -40 L 6 -30 Z" fill="#1d1d24" />
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 14} cy={-24} rx={5} ry={11} fill="#f8f9fa" transform={`rotate(${sd * 25} ${sd * 14} -24)`} />)}
          <ellipse cx={0} cy={-2} rx={17} ry={26} fill="#f8f9fa" />
          {[-14, -6, 2].map((dy) => <path key={dy} d={`M -16 ${dy} Q 0 ${dy + 5} 16 ${dy}`} fill="none" stroke="#1d1d24" strokeWidth={3} />)}
          <ellipse cx={0} cy={17} rx={12} ry={9} fill="#2b2d36" />
          {eyes(-8)}
        </g>
      )}
      {kind === 4 && (
        <g>
          {/* penguin: black head, white face patch, orange beak */}
          <circle r={22} fill="#1d1d24" />
          <path d="M 0 -6 C -8 -18 -20 -12 -18 2 C -16 14 -6 18 0 18 C 6 18 16 14 18 2 C 20 -12 8 -18 0 -6 Z" fill="#f8f9fa" />
          {eyes(-2)}
          <path d="M -5 4 L 5 4 L 0 12 Z" fill="#f4a261" />
        </g>
      )}
      {kind === 5 && (
        <g>
          {/* giraffe: neck, spotted head, ossicones */}
          <rect x={-8} y={-44} width={16} height={46} fill={col} />
          <circle cx={-3} cy={-24} r={3} fill="#b5651d" />
          <circle cx={4} cy={-12} r={3} fill="#b5651d" />
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <rect x={sd * 7 - 2} y={-78} width={4} height={14} fill={col} />
              <circle cx={sd * 7} cy={-79} r={4} fill="#8a5a3c" />
              <ellipse cx={sd * 18} cy={-62} rx={8} ry={4} fill={col} />
            </g>
          ))}
          <ellipse cx={0} cy={-56} rx={15} ry={17} fill={col} />
          <ellipse cx={0} cy={-44} rx={10} ry={8} fill="#f1d2a8" />
          {eyes(-60)}
        </g>
      )}
    </g>
  );
};

/** Stadium: sunset sky, three tiers of animal fans, banners, field. `crowd` 0..1 thins the crowd out (people leaving). */
export const Stadium: React.FC<{ crowd?: number; mood?: number; night?: boolean }> = ({ crowd = 1, mood = 1, night }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-2000} y={-2000} width={6000} height={3300} fill="url(#fsSky)" />
      {night && <rect x={-2000} y={-2000} width={6000} height={3300} fill="#0b0e2a" opacity={0.55} />}
      <circle cx={1500} cy={360} r={110} fill="#ffe3a3" opacity={0.9} />
      {/* stands */}
      {[0, 1, 2].map((tier) => (
        <path key={tier} d={`M -2000 ${300 + tier * 110} L 4000 ${300 + tier * 110} L 4000 ${420 + tier * 110} L -2000 ${420 + tier * 110} Z`} fill={["#4a3a6b", "#3e3160", "#332852"][tier]} />
      ))}
      {[0, 1, 2].map((tier) =>
        Array.from({ length: 76 }).map((_, i) => {
          const k = tier * 76 + i;
          const present = ((k * 37) % 100) / 100 < crowd;
          return present ? <Fan key={k} x={-1240 + i * 60 + (tier % 2) * 30} y={385 + tier * 110} k={k} s={0.95 + tier * 0.08} t={f} mood={mood} /> : null;
        })
      )}
      {/* banners on the wall */}
      <rect x={-2000} y={630} width={6000} height={70} fill="#e63946" />
      {["GO CHEETAH", "TEAM ANIMAL", "ANIMAL OLYMPICS", "TEAM ANIMAL", "GO BEETLE", "ANIMAL OLYMPICS", "GO CAMEL"].map((t, i) => (
        <text key={i} x={-860 + i * 520} y={680} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">{t}</text>
      ))}
      {/* field */}
      <rect x={-2000} y={700} width={6000} height={1300} fill="#5fa04e" />
      {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={-2000 + i * 300} y={700} width={150} height={1300} fill="#579648" />)}
      <rect x={-2000} y={700} width={6000} height={14} fill="#4a8a3e" />
    </g>
  );
};

/**
 * Emperor penguin referee (~1.15 m): black head and back, golden ear patches, long beak with an orange stripe,
 * striped referee shirt over the white belly. `tpose` holds the flippers straight out.
 */
export const Penguin: React.FC<{ x: number; s?: number; whistle?: boolean; card?: string; tpose?: boolean; shades?: boolean; grow?: number }> = ({ x, s = 1, whistle, card, tpose, shades, grow = 0 }) => {
  const f = useCurrentFrame();
  const sway = tpose ? 0 : Math.sin(f / 15) * 2.5;
  const id = `pg${Math.round(x)}`;
  const body = "M 0 -262 C -48 -262 -62 -228 -64 -196 C -88 -150 -96 -80 -84 -36 C -76 -10 -50 0 0 0 C 50 0 76 -10 84 -36 C 96 -80 88 -150 64 -196 C 62 -228 48 -262 0 -262 Z";
  const belly = "M 0 -196 C -36 -196 -58 -150 -62 -96 C -64 -50 -50 -14 0 -12 C 50 -14 64 -50 62 -96 C 58 -150 36 -196 0 -196 Z";
  const flipper = (sd: number) =>
    tpose ? (
      <g key={sd} transform={`rotate(${sd * -Math.sin(f / 5) * 6 * grow} ${sd * 70} -150)`}>
        <path d={`M ${sd * 70} ${-170 - grow * 6} L ${sd * 190} ${-160 - grow * 4} Q ${sd * 205} -150 ${sd * 190} ${-140 + grow * 4} L ${sd * 72} ${-128 + grow * 6} Z`} fill="#1d1d24" />
        {/* the flipper grows a biceps, pumping on every beat */}
        <ellipse cx={sd * 118} cy={-166 - grow * 8} rx={(10 + grow * 26) * (0.9 + 0.2 * (0.5 + 0.5 * Math.sin(f / 5)))} ry={(6 + grow * 18) * (0.85 + 0.3 * (0.5 + 0.5 * Math.sin(f / 5)))} fill="#2b2b35" opacity={grow > 0.05 ? 1 : 0} />
        {grow > 0.5 && <path d={`M ${sd * 104} ${-170 - grow * 10} q ${sd * 8} -6 ${sd * 14} 0 q ${sd * 6} 5 ${sd * 12} -2`} fill="none" stroke="#4a4a58" strokeWidth={2.5} />}
      </g>
    ) : (
      <path key={sd} d={`M ${sd * 74} -170 Q ${sd * 104} -110 ${sd * 96} -52 Q ${sd * 90} -40 ${sd * 82} -52 Q ${sd * 80} -110 ${sd * 64} -160 Z`} fill="#1d1d24" transform={card && sd > 0 ? `rotate(-55 ${sd * 70} -165)` : undefined} />
    );
  return (
    <g transform={`translate(${x} ${GY}) scale(${s}) rotate(${sway})`}>
      <ellipse cx={0} cy={4} rx={74} ry={9} fill="#000" opacity={0.2} />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 12} -6 l ${sd * 34} 4 l ${sd * 4} 8 l ${-sd * 42} 0 Z`} fill="#3a3a44" />)}
      <path d={body} fill="#1d1d24" />
      <defs><clipPath id={id}><path d={belly} /></clipPath></defs>
      <path d={belly} fill="#f8f9fa" />
      <path d="M 0 -196 C -30 -196 -48 -170 -54 -140 C -20 -150 20 -150 54 -140 C 48 -170 30 -196 0 -196 Z" fill="#ffe8a3" opacity={0.8} />
      {/* referee shirt */}
      <g clipPath={`url(#${id})`}>
        {[-48, -24, 0, 24, 48].map((dx) => <rect key={dx} x={dx - 6} y={-150} width={12} height={150} fill="#1d1d24" />)}
      </g>
      {/* golden ear patches, beak, eyes */}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 30} -214 q ${sd * 22} 4 ${sd * 22} 26 q ${sd * -14} -4 ${sd * -22} -18 Z`} fill="#f4b400" />)}
      <path d="M -8 -222 L 8 -222 L 2 -186 L -2 -186 Z" fill="#1d1d24" />
      <path d="M -5 -210 L 5 -210 L 2 -190 L -2 -190 Z" fill="#f08a2c" />
      {shades ? (
        <path d="M -40 -236 L 40 -236 L 36 -222 Q 18 -214 4 -226 L -4 -226 Q -18 -214 -36 -222 Z" fill="#111318" />
      ) : (
        [-1, 1].map((sd) => (
          <g key={`e${sd}`}>
            <circle cx={sd * 20} cy={-230} r={7} fill="#2b2b33" />
            <circle cx={sd * 20} cy={-230} r={4} fill="#111" />
            <circle cx={sd * 21.5} cy={-231.5} r={1.5} fill="#fff" />
          </g>
        ))
      )}
      {flipper(-1)}
      {flipper(1)}
      {whistle && (
        <g>
          <rect x={-2} y={-196} width={28} height={12} rx={5} fill="#c9ccd1" />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${32 + k * 10} ${-204 - k * 6} q 10 -4 16 -14`} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.sin(f / 3 + k) > 0 ? 0.9 : 0.2} />)}
        </g>
      )}
      {card && (
        <g transform="translate(205 -270) rotate(8)">
          <rect x={-110} y={-48} width={220} height={96} rx={10} fill="#fff" />
          <text x={0} y={16} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill="#3d2c5c">{card}</text>
        </g>
      )}
    </g>
  );
};

/** Giant scoreboard (screen space). Animates from `from` to `to` for the side that changed. */
export const Scoreboard: React.FC<{ a: number; h: number; prevA?: number; prevH?: number; at?: number; x?: number; y?: number; s?: number }> = ({ a, h, prevA = a, prevH = h, at = 36, x = 960, y = 420, s = 1 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame: f - at, fps, config: { damping: 9 } });
  const showA = f >= at ? a : prevA;
  const showH = f >= at ? h : prevH;
  const glow = f >= at ? interpolate(f, [at, at + 20], [1, 0], ease) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-640} y={-260} width={1280} height={520} rx={40} fill="#1d1d24" />
      <rect x={-620} y={-240} width={1240} height={480} rx={30} fill="#262338" />
      {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={-600 + i * 48} cy={-250} r={7} fill={i % 2 ? "#ffd36e" : "#ff6b6b"} opacity={0.6 + 0.4 * Math.sin(f / 4 + i)} />)}
      <text x={310} y={-150} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={64} fill="#ffd36e">ANIMALS</text>
      <text x={-310} y={-150} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={64} fill="#4fb3a3">HUMANS</text>
      <rect x={-6} y={-200} width={12} height={400} fill="#3d3a55" />
      <g transform={`translate(310 140) scale(${showA !== prevA ? 0.6 + 0.4 * flip : 1})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={300} fill="#fff">{showA}</text>
      </g>
      <g transform={`translate(-310 140) scale(${showH !== prevH ? 0.6 + 0.4 * flip : 1})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={300} fill="#fff">{showH}</text>
      </g>
      <rect x={-620} y={-240} width={1240} height={480} rx={30} fill="#ffd36e" opacity={glow * 0.35} />
    </g>
  );
};

/** Round title card. */
export const RoundCard: React.FC<{ n: string; name: string; icon: React.ReactNode; color?: string }> = ({ n, name, icon, color = "#ffd36e" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f, fps, config: { damping: 10 } });
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2b1f45" />
      <g transform={`translate(960 540) rotate(${f * 0.5})`}>
        {Array.from({ length: 20 }).map((_, i) => <path key={i} d="M 0 0 L -90 -1400 L 90 -1400 Z" fill={i % 2 ? "#3d2c5c" : "#4a3570"} transform={`rotate(${i * 18})`} />)}
      </g>
      <circle cx={960} cy={420} r={170 * p} fill={color} />
      <g transform={`translate(960 420) scale(${p})`}>{icon}</g>
      <text x={960} y={700} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={60} fill={color} opacity={p}>{n}</text>
      <text x={960} y={800} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={120} fill="#fff" transform={`translate(0 ${(1 - p) * 60})`}>{name}</text>
    </g>
  );
};

/* ---------------- side-view runners ---------------- */

const SKIN = "#c98a62";
/** The gym bro seen from the side, running (or jogging) to the right. x = hips, feet on y. */
export const SideBro: React.FC<{ x: number; y?: number; speed?: number; s?: number; tired?: boolean }> = ({ x, y = GY, speed = 1, s = 1, tired }) => {
  const f = useCurrentFrame();
  const ph = (f / 4) * speed;
  const m = M * s;
  const hip = [0, -0.92 * m];
  const leg = (k: number) => {
    const a = Math.sin(ph + k * Math.PI) * 0.55;
    const knee = [hip[0] + Math.sin(a) * 0.45 * m, hip[1] + Math.cos(a) * 0.45 * m];
    // knee nearly straight in stance, strongly flexed while the leg swings forward
    const b = a - 0.12 - 1.35 * Math.pow(Math.max(0, Math.cos(ph + k * Math.PI)), 1.4);
    const foot = [knee[0] + Math.sin(b) * 0.45 * m, knee[1] + Math.cos(b) * 0.45 * m];
    return { knee, foot };
  };
  const arm = (k: number) => {
    const a = -Math.sin(ph + k * Math.PI) * 0.8;
    const sh = [0.04 * m, -1.42 * m];
    const el = [sh[0] + Math.sin(a) * 0.3 * m, sh[1] + Math.cos(a) * 0.3 * m];
    const hd = [el[0] + Math.sin(a + 1.4) * 0.27 * m, el[1] + Math.cos(a + 1.4) * 0.27 * m];
    return { sh, el, hd };
  };
  const bob = Math.abs(Math.cos(ph)) * 0.04 * m;
  const lean = tired ? 4 : 10;
  const limb = (a: number[], b: number[], c: number[], w0: number, w1: number, col: string) => (
    <>
      <path d={tube(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b, w0, w1)} fill={col} />
      <path d={tube(b, [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], c, w1, w1 * 0.75)} fill={col} />
      <circle cx={b[0]} cy={b[1]} r={w1 / 2} fill={col} />
    </>
  );
  const L0 = leg(1);
  const L1 = leg(0);
  const A0 = arm(0);
  const A1 = arm(1);
  return (
    <g transform={`translate(${x} ${y - bob}) rotate(${lean} 0 ${-0.9 * m})`}>
      <ellipse cx={0} cy={bob + 4} rx={0.35 * m} ry={0.04 * m} fill="#000" opacity={0.18} />
      {/* far limbs, darker */}
      <g opacity={0.85}>
        {limb(hip, L0.knee, L0.foot, 0.17 * m, 0.1 * m, "#a96f4b")}
        <ellipse cx={L0.foot[0] + 0.06 * m} cy={L0.foot[1]} rx={0.1 * m} ry={0.035 * m} fill="#d9d9d9" />
        {limb(A0.sh, A0.el, A0.hd, 0.12 * m, 0.09 * m, "#a96f4b")}
      </g>
      {/* shorts and tank */}
      <path d={`M ${-0.15 * m} ${-1.0 * m} L ${0.15 * m} ${-1.0 * m} L ${0.18 * m} ${-0.72 * m} L ${-0.17 * m} ${-0.74 * m} Z`} fill="#3d4a63" />
      <path d={`M ${-0.16 * m} ${-1.48 * m} Q ${0.2 * m} ${-1.55 * m} ${0.17 * m} ${-1.2 * m} L ${0.15 * m} ${-0.98 * m} L ${-0.15 * m} ${-0.98 * m} Q ${-0.2 * m} ${-1.2 * m} ${-0.16 * m} ${-1.48 * m} Z`} fill="#2a2d36" />
      <rect x={-0.07 * m} y={-1.62 * m} width={0.12 * m} height={0.12 * m} fill={SKIN} />
      {/* head (side) with fade, shades, jaw */}
      <ellipse cx={0.02 * m} cy={-1.75 * m} rx={0.11 * m} ry={0.13 * m} fill={SKIN} />
      <path d={`M ${-0.09 * m} ${-1.82 * m} Q ${0.0 * m} ${-1.93 * m} ${0.12 * m} ${-1.83 * m} L ${0.12 * m} ${-1.8 * m} Q ${0.02 * m} ${-1.84 * m} ${-0.09 * m} ${-1.74 * m} Z`} fill="#2b1d16" />
      <rect x={0.04 * m} y={-1.79 * m} width={0.1 * m} height={0.04 * m} rx={4} fill="#111318" />
      <path d={`M ${0.12 * m} ${-1.68 * m} L ${0.07 * m} ${-1.65 * m}`} stroke="#6b3d26" strokeWidth={3} />
      {/* near limbs */}
      {limb(hip, L1.knee, L1.foot, 0.18 * m, 0.11 * m, SKIN)}
      <ellipse cx={L1.foot[0] + 0.06 * m} cy={L1.foot[1]} rx={0.1 * m} ry={0.035 * m} fill="#f4f4f4" />
      {limb(A1.sh, A1.el, A1.hd, 0.13 * m, 0.1 * m, SKIN)}
      <circle cx={A1.hd[0]} cy={A1.hd[1]} r={0.045 * m} fill={SKIN} />
      {tired && [0, 1].map((k) => <path key={k} d={`M ${-0.1 * m + k * 18} ${-1.95 * m} q -6 14 0 20 q 6 -6 0 -20 Z`} fill="#90e0ef" />)}
    </g>
  );
};

/** Chihuahua running right. ~0.25 m tall at true scale (drawn 1.3x for readability). */
export const Chihuahua: React.FC<{ x: number; y?: number }> = ({ x, y = GY }) => {
  const f = useCurrentFrame();
  const st = Math.sin(f / 2.2) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(1.3)`}>
      <ellipse cx={0} cy={2} rx={34} ry={5} fill="#000" opacity={0.2} />
      <g stroke="#c08552" strokeWidth={7} strokeLinecap="round">
        <path d={`M -20 -26 L ${-26 + st} 0`} />
        <path d={`M 18 -26 L ${24 - st} 0`} />
      </g>
      <ellipse cx={0} cy={-36} rx={32} ry={16} fill="#e0a96d" />
      <path d="M -30 -40 q -18 -14 -14 -30" fill="none" stroke="#e0a96d" strokeWidth={6} strokeLinecap="round" />
      <circle cx={34} cy={-56} r={17} fill="#e0a96d" />
      <path d="M 24 -68 L 18 -100 L 38 -72 Z" fill="#e0a96d" />
      <path d="M 40 -70 L 48 -100 L 50 -66 Z" fill="#d18f52" />
      <ellipse cx={50} cy={-52} rx={10} ry={7} fill="#e0a96d" />
      <circle cx={57} cy={-53} r={3} fill="#1d1d24" />
      <circle cx={40} cy={-60} r={4} fill="#1d1d24" />
      <g stroke="#e0a96d" strokeWidth={7} strokeLinecap="round">
        <path d={`M -14 -28 L ${-8 - st} 0`} />
        <path d={`M 22 -28 L ${16 + st} 0`} />
      </g>
    </g>
  );
};

/** T-Rex running right (drawn at about half true scale so it fits the frame). x = hips. */
export const TRex: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = GY, s = 1 }) => {
  const f = useCurrentFrame();
  const st = Math.sin(f / 7) * 0.35;
  const g = "#5e8c61";
  const gd = "#4a7350";
  const legA = (k: number, col: string) => {
    const a = Math.sin(f / 7 + k * Math.PI) * 0.35;
    const hip = [0, -330];
    const knee = [hip[0] + Math.sin(a) * 170, hip[1] + Math.cos(a) * 170];
    const foot = [knee[0] - 40 + Math.sin(a) * 40, -8];
    return (
      <g>
        <path d={tube(hip, [hip[0] + 10, hip[1] + 60], [knee[0] + 10, knee[1] - 40], knee, 120, 70)} fill={col} />
        <path d={tube(knee, [(knee[0] + foot[0]) / 2, (knee[1] + foot[1]) / 2], [(knee[0] + foot[0]) / 2, (knee[1] + foot[1]) / 2], foot, 60, 40)} fill={col} />
        <ellipse cx={foot[0] + 30} cy={-6} rx={55} ry={14} fill={col} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={300} ry={24} fill="#000" opacity={0.18} />
      {legA(1, gd)}
      <path d={tube([-80, -360], [-300, -380], [-480, -300], [-620, -250], 170, 20)} fill={g} />
      <ellipse cx={20} cy={-380} rx={200} ry={120} fill={g} transform={`rotate(${-12 + st * 4} 20 -380)`} />
      <path d={tube([150, -430], [210, -480], [240, -540], [250, -580], 120, 100)} fill={g} />
      {/* head */}
      <path d="M 180 -650 Q 260 -700 400 -650 L 410 -590 L 250 -560 Q 190 -580 180 -650 Z" fill={g} />
      <path d={`M 250 -575 L 400 -585 L 395 ${-540 + Math.abs(Math.sin(f / 7)) * 20} L 250 -540 Z`} fill={gd} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${270 + k * 26} -586 l 10 16 l 10 -16 Z`} fill="#fff" />)}
      <circle cx={300} cy={-640} r={11} fill="#1d1d24" />
      <circle cx={303} cy={-643} r={3} fill="#fff" />
      {/* tiny arms, flailing */}
      <path d={`M 160 -430 l 40 ${20 + st * 30} l 20 -10`} fill="none" stroke={gd} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      {legA(0, g)}
      {[0, 1].map((k) => <path key={k} d={`M ${-150 + k * 40} -520 q -6 16 0 24 q 6 -6 0 -24 Z`} fill="#90e0ef" />)}
    </g>
  );
};

/** Grandma on a mobility scooter, driving right. */
export const GrandmaScooter: React.FC<{ x: number; y?: number }> = ({ x, y = GY }) => {
  const f = useCurrentFrame();
  const spin = f * 12;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={150} ry={12} fill="#000" opacity={0.2} />
      {[-90, 90].map((wx) => (
        <g key={wx} transform={`translate(${wx} -36) rotate(${spin})`}>
          <circle r={36} fill="#23252b" />
          <circle r={14} fill="#adb5bd" />
          <rect x={-3} y={-30} width={6} height={60} fill="#6c757d" />
        </g>
      ))}
      <path d="M -140 -60 L 130 -60 Q 150 -60 150 -80 L 120 -110 L -120 -110 Q -150 -100 -140 -60 Z" fill="#e63946" />
      <rect x={80} y={-250} width={14} height={150} rx={6} fill="#495057" transform="rotate(14 87 -175)" />
      <rect x={95} y={-262} width={70} height={14} rx={7} fill="#343a40" />
      <path d="M 120 -200 L 190 -200 L 180 -150 L 128 -150 Z" fill="#c9a66b" />
      {/* seat */}
      <rect x={-80} y={-170} width={110} height={60} rx={14} fill="#343a40" />
      <rect x={-90} y={-260} width={30} height={110} rx={12} fill="#343a40" />
      {/* grandma */}
      <path d="M -50 -170 Q -60 -300 0 -300 Q 50 -300 40 -170 Z" fill="#f28482" />
      <path d={tube([10, -165], [70, -170], [90, -175], [110, -180], 40, 30)} fill="#6c757d" />
      <path d={tube([20, -270], [70, -240], [100, -230], [130, -245], 26, 20)} fill="#f28482" />
      <circle cx={134} cy={-246} r={12} fill="#f1c8a0" />
      <circle cx={0} cy={-340} r={44} fill="#f1c8a0" />
      <circle cx={-20} cy={-385} r={26} fill="#dee2e6" />
      <path d="M -44 -350 Q -40 -395 0 -390 Q 40 -385 42 -350 Q 20 -372 -44 -350 Z" fill="#dee2e6" />
      <circle cx={22} cy={-342} r={12} fill="none" stroke="#3d2c5c" strokeWidth={4} />
      <path d="M 24 -318 q 10 6 18 0" fill="none" stroke="#a96f4b" strokeWidth={4} strokeLinecap="round" />
      {/* speed lines, all thirteen km/h of them */}
      {[0, 1].map((k) => <rect key={k} x={-220 - ((f * 4 + k * 30) % 60)} y={-140 + k * 40} width={50} height={6} rx={3} fill="#fff" opacity={0.6} />)}
    </g>
  );
};

/** Cheetah galloping right: two-pose gallop, spots, speed lines. */
export const Cheetah: React.FC<{ x: number; y?: number; blur?: boolean; rest?: boolean }> = ({ x, y = GY, blur, rest }) => {
  const f = useCurrentFrame();
  const open = Math.sin(f / 1.6) > 0;
  const c = "#e9b44c";
  if (rest) {
    return (
      <g transform={`translate(${x} ${y})`}>
        <ellipse cx={0} cy={4} rx={220} ry={14} fill="#000" opacity={0.2} />
        <ellipse cx={0} cy={-50} rx={190} ry={52} fill={c} />
        {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={-160 + (i * 23) % 320} cy={-70 + (i % 3) * 18} r={6} fill="#3d2c1f" />)}
        <circle cx={190} cy={-60} r={42} fill={c} />
        <path d="M 200 -50 q 10 6 20 0" fill="none" stroke="#3d2c1f" strokeWidth={4} />
        <path d={`M 222 -44 q 18 ${4 + Math.sin(f / 3) * 6} 26 0`} fill="#f28482" />
        <path d="M 176 -70 l 6 20 M 200 -74 l 4 22" stroke="#3d2c1f" strokeWidth={4} />
        <path d="M -190 -40 q -80 20 -120 -10" fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y})`} opacity={blur ? 0.9 : 1}>
      {blur && [0, 1, 2, 3].map((k) => <rect key={k} x={-520 - k * 60} y={-200 + k * 40} width={360} height={10} rx={5} fill="#fff" opacity={0.7 - k * 0.12} />)}
      <ellipse cx={0} cy={4} rx={200} ry={14} fill="#000" opacity={0.2} />
      <g stroke={c} strokeWidth={22} strokeLinecap="round" fill="none">
        {open ? (
          <>
            <path d="M -120 -110 L -230 -60 L -280 -10" />
            <path d="M 120 -110 L 230 -60 L 290 -20" />
          </>
        ) : (
          <>
            <path d="M -110 -110 L -40 -50 L 20 -10" />
            <path d="M 110 -110 L 40 -50 L -10 -10" />
          </>
        )}
      </g>
      <ellipse cx={0} cy={-130} rx={180} ry={48} fill={c} transform={`rotate(${open ? -4 : 3} 0 -130)`} />
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={-150 + (i * 19) % 300} cy={-150 + (i % 3) * 18} r={6} fill="#3d2c1f" />)}
      <path d={`M -175 -140 q -110 ${open ? -40 : 30} -200 ${open ? -20 : 20}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" />
      <circle cx={195} cy={-160} r={40} fill={c} />
      <path d="M 180 -180 l 6 22 M 205 -186 l 4 24" stroke="#3d2c1f" strokeWidth={4} />
      <circle cx={210} cy={-172} r={5} fill="#1d1d24" />
      <path d="M 178 -196 L 186 -214 L 196 -196 Z" fill={c} />
    </g>
  );
};

/** Running track seen from the side: stands behind, lanes as horizontal strips. */
export const Track: React.FC<{ scroll?: number; marks?: boolean }> = ({ scroll = 0, marks = false }) => (
  <g>
    <rect x={-3000} y={-3000} width={8000} height={4300} fill="url(#fsSky)" />
    {[0, 1].map((tier) => <rect key={tier} x={-3000} y={350 + tier * 100} width={8000} height={110} fill={["#4a3a6b", "#3e3160"][tier]} />)}
    {[0, 1].map((tier) => Array.from({ length: 134 }).map((_, i) => <Fan key={`${tier}-${i}`} x={((i * 60 - scroll * 0.3) % 8040 + 8040) % 8040 - 3000} y={430 + tier * 100} k={tier * 40 + i} s={0.9} t={0} mood={0} />))}
    <rect x={-3000} y={300} width={8000} height={50} fill="#2b2340" />
    {Array.from({ length: 14 }).map((_, i) => { const xx = ((i * 700 - scroll * 0.3) % 9800 + 9800) % 9800 - 3000; return (
      <g key={`fl${i}`}>
        <rect x={xx - 6} y={60} width={12} height={240} fill="#3a3150" />
        <rect x={xx - 60} y={30} width={120} height={50} rx={6} fill="#4a4060" />
        {[0, 1, 2].map((k) => <circle key={k} cx={xx - 36 + k * 36} cy={55} r={14} fill="#fff6d6" />)}
      </g>
    ); })}
    <rect x={-3000} y={560} width={8000} height={50} fill="#e63946" />
    {Array.from({ length: 20 }).map((_, i) => { const xx = ((i * 500 - scroll) % 10000 + 10000) % 10000 - 3000; return <text key={`ad${i}`} x={xx} y={598} fontFamily="Inter" fontWeight={900} fontSize={34} fill="#fff">{["ANIMAL OLYMPICS", "TEAM ANIMAL", "100 M"][i % 3]}</text>; })}
    <rect x={-3000} y={610} width={8000} height={1400} fill="#c8553d" />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-3000} y={640 + k * 55} width={8000} height={5} fill="#f8f9fa" opacity={0.8} />)}
    {marks && Array.from({ length: 12 }).map((_, i) => {
      const xx = ((i * 400 - scroll) % 4800 + 4800) % 4800 - 400;
      return <text key={i} x={xx} y={1040} fontFamily="Inter" fontWeight={900} fontSize={36} fill="#ffffff88">{`${(Math.floor((scroll + 400 + i * 400) / 400) * 10) % 100} M`}</text>;
    })}
  </g>
);

/* ---------------- jumping ---------------- */

/** Kangaroo hopping right; `air` 0..1 lifts it along an arc of height h metres. */
export const Kangaroo: React.FC<{ x: number; air?: number; h?: number }> = ({ x, air = 0, h = 3 }) => {
  const lift = Math.sin(air * Math.PI) * h * M;
  const c = "#b07d52";
  return (
    <g transform={`translate(${x} ${GY - lift})`}>
      {air === 0 && <ellipse cx={0} cy={4} rx={150} ry={12} fill="#000" opacity={0.2} />}
      <path d={tube([-60, -150], [-200, -120], [-300, -60], [-360, -20], 60, 20)} fill={c} />
      <ellipse cx={0} cy={-230} rx={95} ry={150} fill={c} transform="rotate(-20 0 -230)" />
      <ellipse cx={30} cy={-200} rx={55} ry={100} fill="#d9a873" transform="rotate(-20 30 -200)" />
      <path d={tube([-20, -110], [40, -60], [80, -30], [140, -10], 70, 30)} fill={c} />
      <ellipse cx={150} cy={-8} rx={60} ry={14} fill={c} />
      <path d={tube([70, -280], [110, -260], [120, -240], [130, -220], 26, 16)} fill={c} />
      <ellipse cx={80} cy={-400} rx={55} ry={42} fill={c} transform="rotate(-20 80 -400)" />
      <ellipse cx={130} cy={-385} rx={40} ry={24} fill={c} />
      <ellipse cx={40} cy={-460} rx={16} ry={46} fill={c} transform="rotate(-15 40 -460)" />
      <ellipse cx={70} cy={-465} rx={16} ry={46} fill="#9c6a43" transform="rotate(5 70 -465)" />
      <circle cx={100} cy={-412} r={7} fill="#1d1d24" />
      <circle cx={166} cy={-388} r={6} fill="#1d1d24" />
    </g>
  );
};

/** High-jump standards with a bar at height h metres (bar can fall). */
export const HighJumpBar: React.FC<{ x: number; h: number; fall?: number; label?: string }> = ({ x, h, fall = 0, label }) => {
  const y = GY - h * M;
  return (
    <g>
      <rect x={x - 220} y={GY - 3.4 * M} width={14} height={3.4 * M} fill="#dee2e6" />
      <rect x={x + 206} y={GY - 3.4 * M} width={14} height={3.4 * M} fill="#dee2e6" />
      <g transform={`translate(${x} ${y + fall * (h * M - 20)}) rotate(${fall * 18})`}>
        <rect x={-220} y={-7} width={440} height={14} rx={7} fill="#ffd36e" />
        {[-160, -60, 40, 140].map((dx) => <rect key={dx} x={dx} y={-7} width={40} height={14} fill="#e63946" />)}
      </g>
      <rect x={x - 260} y={GY - 40} width={520} height={44} rx={10} fill="#3a86ff" />
      {label && (
        <g>
          <line x1={x + 250} y1={y} x2={x + 300} y2={y} stroke="#fff" strokeWidth={4} />
          <text x={x + 312} y={y + 14} fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">{label}</text>
        </g>
      )}
    </g>
  );
};

/** Flea, side view facing right: tall flattened body, bristles, big folded hind leg. */
export const Flea: React.FC<{ s?: number; crouch?: number }> = ({ s = 1, crouch = 0 }) => (
  <g transform={`scale(${s})`}>
    {/* far legs */}
    <path d="M 10 -18 L 22 -6 L 30 0" fill="none" stroke="#4a2414" strokeWidth={5} strokeLinecap="round" />
    {/* body: three tall rounded plates */}
    <ellipse cx={-4} cy={-40} rx={44} ry={34} fill="#7a3b22" transform="rotate(-8 -4 -40)" />
    {[-30, -12, 6, 24].map((dx) => <path key={dx} d={`M ${dx} -72 Q ${dx + 4} -40 ${dx} -10`} fill="none" stroke="#5a2a16" strokeWidth={3} />)}
    <ellipse cx={-10} cy={-58} rx={26} ry={8} fill="#c97b52" opacity={0.55} />
    {[-34, -20, -6, 8, 22].map((dx) => <path key={dx} d={`M ${dx} -70 l 6 -9`} stroke="#3d1e10" strokeWidth={2.5} />)}
    <ellipse cx={40} cy={-46} rx={16} ry={17} fill="#7a3b22" />
    <circle cx={46} cy={-50} r={3.5} fill="#1d1d24" />
    <path d="M 54 -40 L 66 -30" stroke="#4a2414" strokeWidth={4} strokeLinecap="round" />
    {/* front and middle legs */}
    <path d="M 30 -22 L 40 -10 L 46 0 M 12 -14 L 14 -6 L 20 0" fill="none" stroke="#5a2e1c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    {/* hind (jumping) leg: thick femur folded under, long tibia and foot */}
    <path d={`M -24 -22 L ${-52 - crouch * 6} ${-46 + crouch * 22} L ${-34 - crouch * 4} ${-6 + crouch * 2} L -58 0`} fill="none" stroke="#5a2e1c" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** City block with a 60-storey tower; the tower top sits at `top` (screen y). */
export const City: React.FC<{ top?: number }> = ({ top = 120 }) => (
  <g>
    <rect x={-200} y={-2000} width={2400} height={4000} fill="url(#fsSky)" />
    {[[60, 520, 230], [330, 420, 200], [1500, 470, 240], [1770, 560, 200]].map(([x, h, w], i) => (
      <g key={i}>
        <rect x={x} y={GY - h} width={w} height={h} fill={i % 2 ? "#6d597a" : "#5a4a6e"} />
        {Array.from({ length: Math.floor(h / 60) * 3 }).map((_, k) => <rect key={k} x={x + 26 + (k % 3) * 64} y={GY - h + 30 + Math.floor(k / 3) * 60} width={30} height={34} fill="#ffe3a3" opacity={(k * 7) % 5 ? 0.85 : 0.25} />)}
      </g>
    ))}
    <rect x={820} y={top} width={300} height={GY - top} fill="#3d405b" />
    {Array.from({ length: 60 }).map((_, k) => <rect key={k} x={840} y={top + 10 + k * ((GY - top - 20) / 60)} width={260} height={Math.max(2, (GY - top - 20) / 60 - 4)} fill="#ffe3a3" opacity={(k * 11) % 7 ? 0.7 : 0.2} />)}
    <rect x={810} y={top - 20} width={320} height={24} fill="#2b2d42" />
    <rect x={-200} y={GY} width={2400} height={400} fill="#5c5470" />
    <rect x={-200} y={GY} width={2400} height={12} fill="#8d86a0" />
  </g>
);

/** Pigeon on a ledge (shocked when `shock`). */
export const Pigeon: React.FC<{ x: number; y: number; shock?: boolean }> = ({ x, y, shock }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={-30} rx={44} ry={28} fill="#8d99ae" />
    <circle cx={34} cy={-56} r={18} fill="#6c7a91" />
    <path d="M 50 -56 L 64 -52 L 50 -48 Z" fill="#f4a261" />
    <circle cx={38} cy={-60} r={shock ? 7 : 4} fill="#fff" />
    <circle cx={38} cy={-60} r={3} fill="#1d1d24" />
    <path d="M -40 -30 L -64 -20 L -40 -16 Z" fill="#6c7a91" />
    <path d="M -6 -4 L -10 4 M 8 -4 L 4 4" stroke="#f4a261" strokeWidth={4} />
    {shock && <text x={30} y={-90} fontFamily="Inter" fontWeight={900} fontSize={48} fill="#fff">!?</text>}
  </g>
);

/* ---------------- bite lab ---------------- */

/** Lab with the Bite-O-Meter; the needle shows `n` newtons (0..20,000). */
export const BiteLab: React.FC<{ n: number; broken?: boolean }> = ({ n, broken }) => {
  const f = useCurrentFrame();
  const ang = -90 + Math.min(1, n / 20000) * 180 + (broken ? Math.sin(f) * 6 : 0);
  return (
    <g>
      <rect x={-1500} y={-1500} width={5000} height={4000} fill="#cfe8ef" />
      {Array.from({ length: 60 }).map((_, i) => <rect key={i} x={-1500 + i * 80} y={-1500} width={4} height={2400} fill="#b8d8e2" />)}
      <rect x={-1500} y={GY} width={5000} height={1700} fill="#8fa3b0" />
      <rect x={60} y={260} width={420} height={18} fill="#9aa5b1" />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${110 + k * 120} 260 l -20 -90 l 60 0 l -20 90 Z`} fill={["#90e0ef", "#f28482", "#b5e48c"][k]} />)}
      {/* the machine */}
      <g transform="translate(1380 0)">
        <rect x={-260} y={180} width={520} height={720} rx={30} fill="#495057" />
        <rect x={-230} y={210} width={460} height={300} rx={24} fill="#f8f9fa" />
        <path d="M -180 450 A 180 180 0 0 1 180 450" fill="none" stroke="#dee2e6" strokeWidth={36} />
        <path d="M 90 294 A 180 180 0 0 1 180 450" fill="none" stroke="#e63946" strokeWidth={36} />
        <g transform={`translate(0 450) rotate(${ang})`}>
          <rect x={-6} y={-170} width={12} height={170} rx={6} fill="#14101f" />
        </g>
        <circle cx={0} cy={450} r={18} fill="#14101f" />
        <text x={0} y={250} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#3d2c5c">BITE-O-METER</text>
        <rect x={-180} y={560} width={360} height={90} rx={14} fill="#14101f" />
        <text x={0} y={625} textAnchor="middle" fontFamily="Courier New" fontWeight={900} fontSize={58} fill={broken ? "#ff4d4d" : "#52b788"}>{broken ? "ERROR" : `${Math.round(n).toLocaleString("en-US")} N`}</text>
        <rect x={-300} y={800} width={120} height={50} rx={14} fill="#adb5bd" />
        <rect x={-420} y={785} width={140} height={80} rx={26} fill="#e9c46a" />
        {broken && Array.from({ length: 10 }).map((_, i) => { const p = ((f * 2 + i * 9) % 40) / 40; return <path key={i} d={`M ${-350 + Math.cos(i) * 60 * p} ${825 + Math.sin(i * 1.7) * 60 * p} l 14 -6`} stroke="#ffd36e" strokeWidth={5} opacity={1 - p} />; })}
      </g>
    </g>
  );
};

/** Hippo head (side), jaws opening by `open` 0..1, facing right. */
export const HippoHead: React.FC<{ x: number; y: number; open?: number; s?: number }> = ({ x, y, open = 0, s = 1 }) => {
  const a = open * 38;
  const c = "#9a8c98";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${a * 0.4} -120 0)`}>
        <path d="M -260 -40 Q -260 60 -120 70 L 240 70 Q 290 50 270 10 L -120 10 Z" fill="#8a7b89" />
        <path d="M 150 10 l 14 -50 l 14 50 Z M 60 10 l 12 -40 l 12 40 Z" fill="#fff" />
      </g>
      <g transform={`rotate(${-a} -120 0)`}>
        <path d="M -260 -40 Q -280 -230 -60 -230 Q 120 -230 200 -150 Q 300 -120 300 -40 Q 290 0 240 0 L -120 0 Q -230 0 -260 -40 Z" fill={c} />
        <path d="M 160 0 l 16 50 l 16 -50 Z M 80 0 l 12 36 l 12 -36 Z" fill="#fff" />
        <circle cx={-40} cy={-170} r={18} fill="#14101f" />
        <circle cx={-36} cy={-174} r={5} fill="#fff" />
        <ellipse cx={-120} cy={-230} rx={22} ry={16} fill="#8a7b89" />
        <ellipse cx={250} cy={-110} rx={12} ry={7} fill="#14101f" />
        <ellipse cx={-40} cy={-120} rx={60} ry={30} fill="#f28482" opacity={0.25} />
      </g>
    </g>
  );
};

/** Crocodile head (side), jaws by `open`, optional silver tape wrapped around the snout. */
export const CrocHead: React.FC<{ x: number; y: number; open?: number; tape?: number; s?: number }> = ({ x, y, open = 0, tape = 0, s = 1 }) => {
  const a = open * 30;
  const c = "#5e8c61";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* neck and body trailing off to the left */}
      <path d="M -260 -110 L -1600 -150 L -1600 80 L -260 60 Z" fill="#4a7350" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-380 - i * 120} -120 l 30 -34 l 30 34 Z`} fill="#3d5c40" />)}
      <g transform={`rotate(${a * 0.3} -200 0)`}>
        <path d="M -300 0 L 420 10 Q 440 30 400 40 L -300 60 Z" fill="#4a7350" />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${-120 + i * 46} 10 l 10 -24 l 10 24 Z`} fill="#fff" />)}
      </g>
      <g transform={`rotate(${-a} -200 0)`}>
        <path d="M -300 -120 Q -260 -160 -150 -150 L 420 -40 Q 460 -20 430 0 L -300 0 Z" fill={c} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${-100 + i * 46} 0 l 10 22 l 10 -22 Z`} fill="#fff" />)}
        <ellipse cx={-120} cy={-158} rx={40} ry={28} fill={c} />
        <circle cx={-112} cy={-166} r={12} fill="#ffd36e" />
        <rect x={-114} y={-176} width={5} height={20} fill="#14101f" />
        <ellipse cx={400} cy={-40} rx={18} ry={8} fill="#3d5c40" />
        {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={-200 + i * 70} cy={-120 + i * 12} rx={20} ry={8} fill="#4a7350" />)}
      </g>
      {[180, 230, 280].slice(0, tape).map((tx) => <rect key={tx} x={tx} y={-70} width={30} height={150} rx={6} fill="#c9ccd1" transform={`rotate(-6 ${tx} 0)`} />)}
    </g>
  );
};

/** Canoe, bent by `crush` 0..1. */
export const Canoe: React.FC<{ x: number; y: number; crush?: number }> = ({ x, y, crush = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M -300 -40 Q 0 ${-40 + crush * 120} 300 -40 Q 260 30 0 ${40 + crush * 60} Q -260 30 -300 -40 Z`} fill="#c97c4b" />
    <path d={`M -300 -40 Q 0 ${-40 + crush * 120} 300 -40`} fill="none" stroke="#8a5a3c" strokeWidth={10} />
    {crush > 0.5 && [0, 1, 2].map((k) => <path key={k} d={`M ${-20 + k * 20} ${10 + crush * 40} l ${-30 + k * 30} -40`} stroke="#8a5a3c" strokeWidth={6} />)}
  </g>
);

/* ---------------- desert ---------------- */

export const Desert: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-1500} y={-1500} width={5000} height={4000} fill="#ffcf8b" />
      <circle cx={1500} cy={220} r={150} fill="#fff3b0" />
      <circle cx={1500} cy={220} r={260} fill="#fff3b0" opacity={0.3} />
      <path d="M -1500 640 Q 300 540 800 620 Q 1300 700 3500 600 L 3500 2600 L -1500 2600 Z" fill="#f4b860" />
      <path d="M -1500 780 Q 500 700 1100 780 Q 1600 840 3500 760 L 3500 2600 L -1500 2600 Z" fill="#e9a34a" />
      <rect x={-1500} y={GY} width={5000} height={1700} fill="#dc9a45" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${200 + k * 420} ${560 - ((f * 1.2 + k * 20) % 40)} q 14 -20 0 -40 q -14 -20 0 -40`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.4} />)}
    </g>
  );
};

/** Broken vending machine. */
export const Vending: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${GY})`}>
    <rect x={-120} y={-520} width={240} height={520} rx={16} fill="#e63946" />
    <rect x={-95} y={-480} width={140} height={320} rx={8} fill="#bde0fe" />
    {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-85 + c * 44} y={-468 + r * 76} width={30} height={56} rx={6} fill={["#90e0ef", "#4cc9f0", "#48cae4"][c]} />))}
    <rect x={-95} y={-130} width={190} height={60} rx={8} fill="#14101f" />
    <g transform="translate(0 -300) rotate(-8)">
      <rect x={-150} y={-36} width={300} height={72} rx={8} fill="#fff" />
      <text x={0} y={14} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill="#e63946">OUT OF ORDER</text>
    </g>
  </g>
);

/** Dromedary camel at true scale (hump ~2.2 m), side view facing right; `drink` lowers the head to the ground. */
export const Camel: React.FC<{ x: number; drink?: number; cut?: boolean }> = ({ x, drink = 0, cut }) => {
  const f = useCurrentFrame();
  const c = "#d4a373";
  const cd = "#b98b5e";
  const P = (a: number, b: number) => [a * M, b * M];
  const hx = 1.55 + drink * 0.2;
  const hy = -2.05 + drink * 1.25;
  const leg = (lx: number, col: string, back: boolean, sw: number) => {
    const top = P(lx, -1.25);
    const knee = P(lx + (back ? -0.05 : 0.04) + sw, -0.62);
    const foot = P(lx + sw * 0.5, -0.05);
    return (
      <g>
        <path d={tube(top, [top[0], top[1] + 60], [knee[0], knee[1] - 50], knee, 0.2 * M, 0.1 * M)} fill={col} />
        <circle cx={knee[0]} cy={knee[1]} r={0.06 * M} fill={col} />
        <path d={tube(knee, [knee[0], knee[1] + 40], [foot[0], foot[1] - 40], foot, 0.09 * M, 0.08 * M)} fill={col} />
        <ellipse cx={foot[0] + 0.04 * M} cy={-0.03 * M} rx={0.11 * M} ry={0.04 * M} fill={col} />
      </g>
    );
  };
  const hump = (k: number) => `M ${-0.62 * M * k} ${-1.7 * M + (1 - k) * 40} C ${-0.45 * M * k} ${-2.32 * M * k - (1 - k) * 80} ${0.3 * M * k} ${-2.32 * M * k - (1 - k) * 80} ${0.5 * M * k} ${-1.7 * M + (1 - k) * 40} Z`;
  return (
    <g transform={`translate(${x} ${GY})`}>
      <ellipse cx={0.2 * M} cy={4} rx={1.3 * M} ry={0.07 * M} fill="#000" opacity={0.18} />
      {leg(-0.58, cd, true, 0)}
      {leg(0.82, cd, false, 0)}
      <path d={`M ${-1.0 * M} ${-1.55 * M} Q ${-1.12 * M} ${-1.2 * M} ${-1.06 * M} ${-0.9 * M}`} fill="none" stroke={cd} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={0} cy={-1.45 * M} rx={1.02 * M} ry={0.4 * M} fill={c} />
      <path d={hump(1)} fill={c} />
      <ellipse cx={0} cy={-1.2 * M} rx={0.8 * M} ry={0.12 * M} fill={cd} opacity={0.35} />
      {cut && (
        <g>
          <path d={hump(0.82)} fill="#ffe8a3" />
          {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={(-0.35 + k * 0.13) * M} cy={(-1.9 + (k % 2) * 0.1) * M} r={0.06 * M} fill="#f4d35e" />)}
        </g>
      )}
      {/* neck dips forward, then rises to the head */}
      <path d={tube(P(0.82, -1.55), P(1.25, -1.45 + drink * 0.25), P(hx - 0.12, (hy - 1.45) / 2), P(hx - 0.05, hy + 0.05), 0.34 * M, 0.17 * M)} fill={c} />
      <g transform={`translate(${hx * M} ${hy * M}) rotate(${drink * 50})`}>
        <ellipse cx={0.05 * M} cy={0} rx={0.26 * M} ry={0.12 * M} fill={c} />
        <ellipse cx={0.25 * M} cy={0.04 * M} rx={0.09 * M} ry={0.08 * M} fill={c} />
        <ellipse cx={-0.12 * M} cy={-0.1 * M} rx={0.03 * M} ry={0.06 * M} fill={cd} />
        <circle cx={0.02 * M} cy={-0.03 * M} r={6} fill="#1d1d24" />
        <path d={`M ${-0.02 * M} ${-0.06 * M} q 8 -5 16 0`} fill="none" stroke="#8a5a3c" strokeWidth={3} />
        <path d={`M ${0.26 * M} ${0.08 * M} q 8 4 14 0`} fill="none" stroke="#8a5a3c" strokeWidth={4} />
        <ellipse cx={0.31 * M} cy={-0.01 * M} rx={5} ry={3} fill="#8a5a3c" />
        {/* heavy eyelid with long lashes, small rounded ear, split upper lip */}
        <path d={`M ${-0.01 * M} ${-0.05 * M} q 10 -7 20 0`} fill={cd} />
        {[0, 1, 2].map((q) => <path key={q} d={`M ${(-0.005 + q * 0.012) * M} ${-0.045 * M} l -3 6`} stroke="#3d2c1f" strokeWidth={2} />)}
        <ellipse cx={-0.16 * M} cy={-0.07 * M} rx={0.035 * M} ry={0.02 * M} fill={cd} transform={`rotate(-30 ${-0.16 * M} ${-0.07 * M})`} />
        <path d={`M ${0.33 * M} ${0.02 * M} l -8 10`} stroke="#8a5a3c" strokeWidth={3} />
      </g>
      {leg(-0.7, c, true, 0)}
      {leg(0.7, c, false, 0)}
      {/* knee callouses and a shaggy tuft on the hump */}
      {[-0.7, 0.7].map((lx) => <ellipse key={`k${lx}`} cx={(lx + (lx < 0 ? -0.05 : 0.04)) * M} cy={-0.62 * M} rx={0.07 * M} ry={0.05 * M} fill={cd} />)}
      {!cut && [0, 1, 2, 3].map((q) => <path key={`t${q}`} d={`M ${(-0.18 + q * 0.08) * M} ${-2.27 * M} q 4 -14 10 0`} fill="none" stroke={cd} strokeWidth={5} strokeLinecap="round" />)}
      <ellipse cx={-1.07 * M} cy={-0.88 * M} rx={0.04 * M} ry={0.08 * M} fill="#8a6a4a" />
      {drink > 0.5 && [0, 1].map((k) => { const p = ((f + k * 12) % 24) / 24; return <circle key={k} cx={hx * M + 0.3 * M} cy={hy * M + 60 - p * 30} r={6} fill="#90e0ef" opacity={1 - p} />; })}
    </g>
  );
};

/** Bucket of water (level 0..1). */
export const Bucket: React.FC<{ x: number; level?: number }> = ({ x, level = 1 }) => (
  <g transform={`translate(${x} ${GY})`}>
    <path d="M -70 -120 L 70 -120 L 56 0 L -56 0 Z" fill="#adb5bd" />
    <rect x={-66} y={-120 + 110 * (1 - level)} width={132} height={10} fill="#48cae4" />
    <path d="M -70 -120 Q 0 -200 70 -120" fill="none" stroke="#6c757d" strokeWidth={6} />
  </g>
);

/* ---------------- long run ---------------- */

/** Golden savanna road at midday or sunset. */
export const Road: React.FC<{ sunset?: boolean; scroll?: number }> = ({ sunset, scroll = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill={sunset ? "url(#fsSky)" : "#ffe08a"} />
    <circle cx={sunset ? 1600 : 960} cy={sunset ? 560 : 140} r={sunset ? 130 : 110} fill="#fff3b0" />
    <path d="M -200 640 Q 600 600 1200 630 Q 1700 650 2200 620 L 2200 1300 L -200 1300 Z" fill={sunset ? "#cf7f57" : "#e0b36b"} />
    {[0, 1, 2, 3, 4].map((i) => {
      const x = ((i * 520 - scroll * 0.5) % 2600 + 2600) % 2600 - 300;
      return (
        <g key={i} transform={`translate(${x} 660)`} fill={sunset ? "#7a4a3a" : "#8a6a3a"}>
          <rect x={-6} y={-120} width={12} height={120} />
          <path d="M -130 -120 Q 0 -190 130 -120 Q 0 -100 -130 -120 Z" />
        </g>
      );
    })}
    <rect x={-200} y={700} width={2400} height={600} fill={sunset ? "#c98a52" : "#d9a35f"} />
    <rect x={-200} y={820} width={2400} height={130} fill={sunset ? "#8a5a3c" : "#a87443"} />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={((i * 260 - scroll) % 2600 + 2600) % 2600 - 300} y={880} width={120} height={10} rx={5} fill="#ffe3a3" opacity={0.7} />)}
  </g>
);

/** Antelope (side), standing, resting (lying), or running. */
export const Antelope: React.FC<{ x: number; y?: number; mode?: "stand" | "rest" | "run"; flip?: boolean }> = ({ x, y = GY, mode = "stand", flip }) => {
  const f = useCurrentFrame();
  const c = "#c98a52";
  const st = mode === "run" ? Math.sin(f / 2.5) * 34 : 0;
  const pant = Math.sin(f / 4) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={4} rx={150} ry={12} fill="#000" opacity={0.2} />
      {mode === "rest" ? (
        <g>
          <ellipse cx={0} cy={-60} rx={140} ry={55} fill={c} />
          <ellipse cx={0} cy={-40} rx={120} ry={30} fill="#f1d2a8" />
          <path d={tube([110, -90], [150, -140], [170, -160], [180, -170], 40, 30)} fill={c} />
          <ellipse cx={200} cy={-180 + pant} rx={40} ry={26} fill={c} />
          <path d="M 190 -200 q -10 -60 10 -90 M 210 -200 q 0 -60 24 -86" fill="none" stroke="#3d2c1f" strokeWidth={8} strokeLinecap="round" />
          <circle cx={210} cy={-186} r={5} fill="#1d1d24" />
          <path d={`M 236 -170 q 8 ${6 + pant} 14 0`} fill="#f28482" />
        </g>
      ) : (
        <g>
          {[-90, 80].map((lx, i) => <path key={lx} d={`M ${lx} -150 L ${lx + (i ? st : -st)} -70 L ${lx + (i ? st : -st) * 1.4} 0`} fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />)}
          <ellipse cx={0} cy={-190} rx={140} ry={58} fill={c} />
          <ellipse cx={0} cy={-170} rx={110} ry={28} fill="#f1d2a8" />
          <path d={tube([110, -220], [150, -280], [160, -300], [170, -320], 44, 30)} fill={c} />
          <ellipse cx={190} cy={-330} rx={42} ry={26} fill={c} />
          <path d="M 180 -350 q -10 -60 10 -90 M 200 -350 q 0 -60 24 -86" fill="none" stroke="#3d2c1f" strokeWidth={8} strokeLinecap="round" />
          <circle cx={200} cy={-336} r={5} fill="#1d1d24" />
          {[-70, 60].map((lx, i) => <path key={`n${lx}`} d={`M ${lx} -150 L ${lx - (i ? st : -st)} -70 L ${lx - (i ? st : -st) * 1.4} 0`} fill="none" stroke="#b07a46" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />)}
        </g>
      )}
    </g>
  );
};

/** Little clock pill, e.g. "3 HOURS LATER". */
export const Clock: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-text.length * 16 - 70} y={-40} width={text.length * 32 + 120} height={80} rx={40} fill="#14101f" opacity={0.85} />
    <circle cx={-text.length * 16 - 30} cy={0} r={24} fill="none" stroke="#ffd36e" strokeWidth={5} />
    <path d={`M ${-text.length * 16 - 30} 0 l 0 -14 M ${-text.length * 16 - 30} 0 l 10 6`} stroke="#ffd36e" strokeWidth={5} strokeLinecap="round" />
    <text x={20} y={14} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">{text}</text>
  </g>
);

export { ease };
