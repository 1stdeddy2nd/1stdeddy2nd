/**
 * Short #1 — "Nobody tells you this on your first day"
 * Vertical 1080x1920, 60fps. Story-only: no checklists, a cut every ~2–3 seconds.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import voice from "../../public/audio/short01/voice.json";
import { estimateWords } from "../timing";
import {
  Actor,
  BigCaption,
  Bulb,
  Calendar,
  CameraView,
  Cam,
  face,
  Fill,
  FrontDesk,
  Laptop,
  Office,
  OFFICE,
  PaperStack,
  SpeedLines,
  Stamp,
  StickyNote,
  Sweat,
  TopLabel,
  WBubble,
  Word,
  Zipper,
} from "./kit";

const FPS = 60;
const SPEED = 165 / 150; // Shorts are narrated a little faster than long videos
const TAIL = 0.2;

type ShotCtx = { d: number };
type Shot = { w?: number; cam: Cam; to?: Cam; label?: string; shake?: number; draw: React.FC<ShotCtx> };
type Line = { text: string; shots: Shot[] };

const L = OFFICE.leoDesk;
const M = OFFICE.maya;
const leoWide: Cam = { x: L, y: 600, z: 1 };
const leoClose = (x = L): Cam => ({ x, y: 560, z: 2.3 });

const AtDesk: React.FC<{ expr?: any; pose?: any; children?: React.ReactNode; crowd?: any }> = ({ expr = "neutral", pose = "idle", children, crowd }) => (
  <>
    <Office crowd={crowd} />
    <Actor who="leo" x={L} expr={expr} pose={pose} />
    <FrontDesk />
    {children}
  </>
);

export const SHORT01_LINES: Line[] = [
  {
    text: "This is Leo.",
    shots: [
      {
        cam: { x: 330, y: 600, z: 1 },
        to: { x: 1010, y: 600, z: 1 },
        draw: ({ d }) => (
          <>
            <Office doorOpen={1} />
            <Actor who="leo" x={260} to={1010} start={0} end={d - 4} expr="happy" />
          </>
        ),
      },
    ],
  },
  {
    text: "First day. First real job.",
    shots: [
      { cam: leoClose(1010), to: { x: 1010, y: 570, z: 2.6 }, draw: () => (<><Office /><Actor who="leo" x={1010} expr="happy" /></>) },
      { cam: { x: 1010, y: 560, z: 0.62 }, label: "DAY 1", draw: () => (<><Office /><Actor who="leo" x={1010} expr="happy" pose="cheer" /></>) },
    ],
  },
  {
    text: "He expected a plan. A mentor. A manual.",
    shots: ["A plan", "A mentor", "A manual"].map((t, i) => ({
      cam: { x: L + 120, y: 520, z: 1.05 + i * 0.12 },
      draw: () => (
        <AtDesk expr="happy" pose="think">
          <WBubble x={L + 160} y={260} lines={[t]} thought size={60} tail="left" />
        </AtDesk>
      ),
    })),
  },
  {
    text: "Instead, he got a laptop,",
    shots: [
      {
        cam: { x: L - 40, y: 680, z: 1.35 },
        draw: () => (
          <AtDesk expr="neutral">
            <Laptop x={L} drop={10} back />
          </AtDesk>
        ),
      },
    ],
  },
  {
    text: "a password,",
    shots: [
      {
        cam: { x: L, y: 730, z: 2.9 },
        draw: () => (
          <>
            <Office />
            <FrontDesk />
            <Laptop x={L}>
              <StickyNote x={0} y={728} text="pa$$word1" at={6} />
            </Laptop>
          </>
        ),
      },
    ],
  },
  {
    text: "and a manager who said, let me know if you need anything.",
    shots: [
      {
        cam: { x: 1420, y: 620, z: 0.78 },
        draw: () => (
          <AtDesk>
            <Laptop x={L} back />
            <Actor who="boss" x={2300} to={M} start={0} end={50} facing="left" expr="happy" />
          </AtDesk>
        ),
      },
      {
        w: 1.6,
        cam: { x: M - 60, y: 500, z: 1.1 },
        draw: () => (
          <>
            <Office />
            <Actor who="boss" x={M} facing="left" expr="happy" pose="wave" />
            <WBubble x={M - 80} y={250} lines={["Let me know if", "you need anything!"]} size={40} tail="right" at={4} />
          </>
        ),
      },
    ],
  },
  {
    text: "Then she vanished into meetings. For three weeks.",
    shots: [
      {
        cam: { x: 1640, y: 580, z: 0.85 },
        to: { x: 1950, y: 580, z: 0.85 },
        draw: ({ d }) => {
          const f = useCurrentFrame();
          return (
            <>
              <Office meetingDoor={f > d * 0.75 ? 1 : 0} />
              {f < d * 0.72 && (
                <Actor who="boss" x={M} to={2150} start={4} end={Math.round(d * 0.7)} pose="run" expr="worried">
                  <SpeedLines x={0} y={0} />
                </Actor>
              )}
            </>
          );
        },
      },
      {
        w: 1.2,
        cam: { x: OFFICE.calendar, y: 420, z: 2.4 },
        draw: ({ d }) => (
          <>
            <Office />
            <Calendar x={OFFICE.calendar} y={250} weeks={3} perWeek={Math.round(d / 3)} />
          </>
        ),
      },
    ],
  },
  {
    text: "Leo didn't want to look stupid. So he never asked.",
    shots: [
      {
        cam: { x: L, y: 600, z: 0.9 },
        draw: () => (
          <AtDesk expr="worried" pose="type">
            <Laptop x={L} back />
            <Sweat x={L + 80} y={420} />
          </AtDesk>
        ),
      },
      {
        cam: leoClose(),
        to: { x: L, y: 575, z: 2.6 },
        draw: () => (
          <AtDesk expr="neutral">
            <Zipper x={L} y={1000 - 313 * 1.25 + 4} at={8} />
            <Sweat x={L + 75} y={470} />
          </AtDesk>
        ),
      },
    ],
  },
  {
    text: "He guessed. And guessed wrong.",
    shots: [
      {
        cam: { x: L + 60, y: 640, z: 1.2 },
        draw: ({ d }) => (
          <AtDesk expr="tired" pose="type">
            <Laptop x={L} back />
            <PaperStack x={L + 200} y={800} grow={[0, d * 0.9]} max={12} />
          </AtDesk>
        ),
      },
      {
        cam: { x: L + 130, y: 640, z: 1.45 },
        shake: 14,
        draw: () => (
          <AtDesk expr="shocked">
            <Laptop x={L} back />
            <PaperStack x={L + 200} y={800} grow={[0, 1]} max={12} />
            <Stamp x={L + 150} y={680} text="WRONG" at={4} />
          </AtDesk>
        ),
      },
    ],
  },
  {
    text: "Here's the secret.",
    shots: [
      {
        cam: { x: L, y: 560, z: 1.1 },
        to: { x: L, y: 470, z: 1.9 },
        draw: () => (
          <AtDesk expr="determined">
            <Laptop x={L} back />
            <Bulb x={L} y={300} at={10} />
          </AtDesk>
        ),
      },
    ],
  },
  {
    text: "Every time you get a task, ask three questions.",
    shots: [
      {
        cam: { x: 1500, y: 600, z: 0.85 },
        to: { x: 1630, y: 600, z: 0.95 },
        draw: () => (
          <>
            <Office />
            <Actor who="leo" x={1150} to={1450} start={0} end={80} expr="determined" />
            <Actor who="boss" x={1820} facing="left" expr="neutral" />
          </>
        ),
      },
    ],
  },
  {
    text: "What exactly? By when? And what does done look like?",
    shots: [
      {
        cam: { x: 1635, y: 560, z: 1.1 },
        draw: () => (
          <>
            <Office />
            <Actor who="leo" x={1450} expr="happy" pose="present" />
            <Actor who="boss" x={1820} facing="left" expr="neutral" />
            <WBubble x={1590} y={250} lines={["What exactly?"]} size={50} at={2} />
          </>
        ),
      },
      {
        cam: { x: 1450, y: 520, z: 1.8 },
        draw: () => (
          <>
            <Office />
            <Actor who="leo" x={1450} expr="determined" pose="present" />
            <WBubble x={1450} y={300} lines={["By when?"]} size={60} at={2} />
          </>
        ),
      },
      {
        w: 1.5,
        cam: { x: 1635, y: 560, z: 0.9 },
        draw: ({ d }) => (
          <>
            <Office />
            <Actor who="leo" x={1450} expr="happy" pose="present" />
            <Actor who="boss" x={1820} facing="left" expr="happy" pose="thumbsup" />
            <WBubble x={1560} y={230} lines={["What does", "'done' look like?"]} size={44} at={2} />
            <WBubble x={1760} y={380} lines={["Great question!"]} size={40} tail="right" at={Math.round(d * 0.55)} />
          </>
        ),
      },
    ],
  },
  {
    text: "A question in week one looks curious. In month six, it looks careless.",
    shots: [
      {
        cam: { x: 1300, y: 600, z: 0.72 },
        label: "WEEK 1",
        draw: () => (
          <>
            <Office crowd="happy" />
            <Actor who="leo" x={1150} expr="happy" pose="present" />
            <Actor who="boss" x={1500} facing="left" expr="happy" />
          </>
        ),
      },
      {
        cam: { x: 1300, y: 600, z: 0.72 },
        to: { x: 1300, y: 600, z: 0.8 },
        label: "MONTH 6",
        draw: () => (
          <>
            <Office crowd="shocked" />
            <Actor who="leo" x={1150} expr="worried" pose="present" />
            <Sweat x={1230} y={440} />
            <Actor who="boss" x={1500} facing="left" expr="tired" />
          </>
        ),
      },
    ],
  },
  {
    text: "So ask early.",
    shots: [
      {
        cam: { x: 1325, y: 600, z: 0.85 },
        to: { x: 1325, y: 560, z: 1.05 },
        draw: () => (
          <>
            <Office crowd="happy" />
            <Actor who="leo" x={1150} expr="happy" pose="cheer" />
            <Actor who="boss" x={1500} facing="left" expr="happy" pose="thumbsup" />
          </>
        ),
      },
    ],
  },
  {
    text: "Six months later, a new guy walked in.",
    shots: [
      {
        cam: { x: 330, y: 600, z: 1 },
        to: { x: 560, y: 600, z: 1 },
        label: "6 MONTHS LATER",
        draw: () => (
          <>
            <Office doorOpen={1} />
            <Actor who="coworker" x={260} to={560} start={0} end={70} expr="worried" />
          </>
        ),
      },
    ],
  },
  {
    text: "And Leo was the one saying, ask me anything.",
    shots: [
      {
        cam: { x: 800, y: 600, z: 0.85 },
        draw: () => (
          <>
            <Office crowd="happy" />
            <Actor who="coworker" x={560} expr="happy" />
            <Actor who="leo" x={1050} facing="left" expr="happy" pose="wave" />
          </>
        ),
      },
      {
        w: 1.3,
        cam: { x: 1050, y: 520, z: 1.12 },
        to: { x: 1050, y: 520, z: 1.2 },
        draw: () => (
          <>
            <Office crowd="happy" />
            <Actor who="leo" x={1050} facing="left" expr="happy" pose="present" />
            <WBubble x={1050} y={250} lines={["Ask me anything!"]} size={44} tail="right" at={4} />
          </>
        ),
      },
    ],
  },
];

type TimedLine = Line & { from: number; dur: number; words: Word[] };

type VoiceWord = { word: string; start: number; end: number; line: number };
const VOICE = voice as { words: VoiceWord[]; duration?: number };
export const HAS_VOICE = VOICE.words.length > 0;

/** With a voice-over, lines start when their first word is spoken; otherwise timing is estimated. */
export function shortTimeline(lines: Line[] = SHORT01_LINES) {
  if (HAS_VOICE) {
    const starts = lines.map((_, i) => {
      const w = VOICE.words.find((x) => x.line === i);
      return w ? Math.max(0, w.start - 0.08) : 0;
    });
    const end = (VOICE.duration ?? VOICE.words[VOICE.words.length - 1].end) + 0.6;
    const timed: TimedLine[] = lines.map((l, i) => {
      const from = Math.round(starts[i] * FPS);
      const to = Math.round((i + 1 < lines.length ? starts[i + 1] : end) * FPS);
      const words = VOICE.words.filter((w) => w.line === i).map((w) => ({ word: w.word, start: w.start - from / FPS, end: w.end - from / FPS }));
      return { ...l, from: i === 0 ? 0 : from, dur: to - (i === 0 ? 0 : from), words };
    });
    return { lines: timed, total: Math.round(end * FPS) };
  }
  let from = 0;
  const timed: TimedLine[] = lines.map((l) => {
    const words = estimateWords(l.text).map((w) => ({ ...w, start: (w.start - 0.4) / SPEED + 0.05, end: (w.end - 0.4) / SPEED + 0.05 }));
    const dur = Math.round((words[words.length - 1].end + TAIL) * FPS);
    const t = { ...l, from, dur, words };
    from += dur;
    return t;
  });
  return { lines: timed, total: from };
}

export const SHORT01_FRAMES = shortTimeline().total;

const ShotView: React.FC<{ shot: Shot; d: number }> = ({ shot, d }) => {
  const Draw = shot.draw;
  return (
    <Fill>
      <CameraView from={shot.cam} to={shot.to} duration={d} shake={shot.shake}>
        <Draw d={d} />
      </CameraView>
      {shot.label && <TopLabel text={shot.label} />}
    </Fill>
  );
};

export const Short01: React.FC = () => {
  const { lines } = shortTimeline();
  return (
    <AbsoluteFill style={{ background: "#f3e6d3" }}>
      {HAS_VOICE && <Audio src={staticFile("audio/short01/voice.mp3")} />}
      {lines.map((l, li) => {
        const total = l.shots.reduce((a, s) => a + (s.w ?? 1), 0);
        let at = l.from;
        return (
          <React.Fragment key={li}>
            {l.shots.map((s, si) => {
              const isLast = si === l.shots.length - 1;
              const d = isLast ? l.from + l.dur - at : Math.round((l.dur * (s.w ?? 1)) / total);
              const el = (
                <Sequence key={si} from={at} durationInFrames={d} name={`L${li + 1}.${si + 1}`}>
                  <ShotView shot={s} d={d} />
                </Sequence>
              );
              at += d;
              return el;
            })}
            <Sequence from={l.from} durationInFrames={l.dur} name={`cap ${li + 1}`}>
              <BigCaption words={l.words} />
            </Sequence>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
