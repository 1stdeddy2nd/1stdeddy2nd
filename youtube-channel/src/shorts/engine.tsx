/**
 * Generic Short engine: lines of narration, each split into camera shots,
 * timed from the ElevenLabs voice (or estimated when there is no voice yet).
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { estimateWords } from "../timing";
import { BigCaption, Cam, CameraView, TopLabel, Word } from "./kit";

export const FPS = 60;
const SPEED = 165 / 150;
const TAIL = 0.2;

export type ShotCtx = { d: number };
export type Shot = { w?: number; cam: Cam; to?: Cam; label?: string; shake?: number; bg?: string; draw: React.FC<ShotCtx> };
export type Line = { text: string; shots: Shot[] };
export type VoiceWord = { word: string; start: number; end: number; line: number };
export type VoiceData = { words: VoiceWord[]; duration?: number };
export type ShortDef = { id: string; lines: Line[]; voice: VoiceData; bg?: string };

type TimedLine = Line & { from: number; dur: number; words: Word[] };

export function timeShort(def: ShortDef): { lines: TimedLine[]; total: number } {
  const { lines, voice } = def;
  if (voice.words.length > 0) {
    const starts = lines.map((_, i) => {
      const w = voice.words.find((x) => x.line === i);
      return w ? Math.max(0, w.start - 0.08) : 0;
    });
    const end = (voice.duration ?? voice.words[voice.words.length - 1].end) + 0.3;
    return {
      lines: lines.map((l, i) => {
        const from = i === 0 ? 0 : Math.round(starts[i] * FPS);
        const to = Math.round((i + 1 < lines.length ? starts[i + 1] : end) * FPS);
        const words = voice.words.filter((w) => w.line === i).map((w) => ({ word: w.word, start: w.start - from / FPS, end: w.end - from / FPS }));
        return { ...l, from, dur: to - from, words };
      }),
      total: Math.round(end * FPS),
    };
  }
  let from = 0;
  const timed = lines.map((l) => {
    const words = estimateWords(l.text).map((w) => ({ ...w, start: (w.start - 0.4) / SPEED + 0.05, end: (w.end - 0.4) / SPEED + 0.05 }));
    const dur = Math.round((words[words.length - 1].end + TAIL) * FPS);
    const t = { ...l, from, dur, words };
    from += dur;
    return t;
  });
  return { lines: timed, total: from };
}

/** Start/end frame of every shot, used by QA to grab frames. */
export function shotRanges(def: ShortDef) {
  const out: { line: number; shot: number; from: number; d: number }[] = [];
  timeShort(def).lines.forEach((l, li) => {
    const total = l.shots.reduce((a, s) => a + (s.w ?? 1), 0);
    let at = l.from;
    l.shots.forEach((s, si) => {
      const d = si === l.shots.length - 1 ? l.from + l.dur - at : Math.round((l.dur * (s.w ?? 1)) / total);
      out.push({ line: li, shot: si, from: at, d });
      at += d;
    });
  });
  return out;
}

const ShotView: React.FC<{ shot: Shot; d: number; bg: string }> = ({ shot, d, bg }) => {
  const Draw = shot.draw;
  return (
    <AbsoluteFill style={{ background: shot.bg ?? bg }}>
      <CameraView from={shot.cam} to={shot.to} duration={d} shake={shot.shake}>
        <Draw d={d} />
      </CameraView>
      {shot.label && <TopLabel text={shot.label} />}
    </AbsoluteFill>
  );
};

export const ShortVideo: React.FC<{ def: ShortDef }> = ({ def }) => {
  const { lines } = timeShort(def);
  const ranges = shotRanges(def);
  const bg = def.bg ?? "#f3e6d3";
  return (
    <AbsoluteFill style={{ background: bg }}>
      {def.voice.words.length > 0 && <Audio src={staticFile(`audio/${def.id}/voice.mp3`)} />}
      {ranges.map((r) => (
        <Sequence key={`${r.line}-${r.shot}`} from={r.from} durationInFrames={r.d} name={`L${r.line + 1}.${r.shot + 1}`}>
          <ShotView shot={lines[r.line].shots[r.shot]} d={r.d} bg={bg} />
        </Sequence>
      ))}
      {lines.map((l, li) => (
        <Sequence key={`cap${li}`} from={l.from} durationInFrames={l.dur} name={`cap ${li + 1}`}>
          <BigCaption words={l.words} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
