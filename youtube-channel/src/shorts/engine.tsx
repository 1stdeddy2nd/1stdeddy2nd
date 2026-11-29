/**
 * Generic Short engine: lines of narration, each split into camera shots,
 * timed from the ElevenLabs voice (or estimated when there is no voice yet).
 */
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { estimateWords } from "../timing";
import { Captions } from "../components/Captions";
import { BigCaption, Cam, CameraView, TopLabel, Word } from "./kit";

export const FPS = 60;
const SPEED = 165 / 150;
const TAIL = 0.2;

export type ShotCtx = { d: number };
/** overlay: drawn in screen space on top of the camera view (e.g. a bank-balance HUD). */
export type Shot = { w?: number; cam: Cam; to?: Cam; label?: string; shake?: number; bg?: string; draw: React.FC<ShotCtx>; overlay?: React.FC<ShotCtx>; /** extra sound effect (file in public/audio/sfx) played when the shot starts */ sfx?: { file: string; vol?: number; at?: number } };
export type Line = { text: string; shots: Shot[] };
export type VoiceWord = { word: string; start: number; end: number; line: number };
export type VoiceData = { words: VoiceWord[]; duration?: number };
/** landscape = 16:9 long video (subtitle-style captions); default is a vertical Short. */
export type ShortDef = { id: string; lines: Line[]; voice: VoiceData; bg?: string; landscape?: boolean; /** cap on camera zoom, so no shot is ever too close */ maxZoom?: number };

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

const ShotView: React.FC<{ shot: Shot; d: number; bg: string; maxZoom?: number }> = ({ shot: raw, d, bg, maxZoom }) => {
  const cap = (c?: Cam) => (c && maxZoom ? { ...c, z: Math.min(c.z, maxZoom) } : c);
  const shot = { ...raw, cam: cap(raw.cam)!, to: cap(raw.to) };
  const Draw = shot.draw;
  const Overlay = shot.overlay;
  return (
    <AbsoluteFill style={{ background: shot.bg ?? bg }}>
      {/* shots without their own camera move get a slow push-in, so nothing looks frozen */}
      <CameraView from={shot.cam} to={shot.to ?? { ...shot.cam, z: shot.cam.z * (d > 240 ? 1.08 : 1.05) }} duration={d} shake={shot.shake}>
        <Draw d={d} />
      </CameraView>
      {Overlay && <Overlay d={d} />}
      {shot.label && <TopLabel text={shot.label} />}
    </AbsoluteFill>
  );
};

/** Mix levels: our own synthesized music sits well under the voice. */
const MUSIC_VOL = 0.04;
const WHOOSH_VOL = 0.12;
const POP_VOL = 0.15;

export const ShortVideo: React.FC<{ def: ShortDef }> = ({ def }) => {
  const { lines, total } = timeShort(def);
  const ranges = shotRanges(def);
  const bg = def.bg ?? "#f3e6d3";
  return (
    <AbsoluteFill style={{ background: bg }}>
      {def.voice.words.length > 0 && <Audio src={staticFile(`audio/${def.id}/voice.mp3`)} />}
      <Audio
        src={staticFile("audio/music/bed-upbeat.wav")}
        loop
        volume={(f) => MUSIC_VOL * interpolate(f, [0, 6, total - 30, total], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      {ranges.map((r, i) => (
        <React.Fragment key={`sfx${i}`}>
          {i > 0 && (
            <Sequence from={Math.max(0, r.from - 8)} durationInFrames={30} name="whoosh">
              <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={WHOOSH_VOL} />
            </Sequence>
          )}
          {lines[r.line].shots[r.shot].sfx && (
            <Sequence from={r.from + (lines[r.line].shots[r.shot].sfx!.at ?? 0)} durationInFrames={120} name="sfx">
              <Audio src={staticFile(`audio/sfx/${lines[r.line].shots[r.shot].sfx!.file}`)} volume={lines[r.line].shots[r.shot].sfx!.vol ?? 0.3} />
            </Sequence>
          )}
          {lines[r.line].shots[r.shot].label && (
            <Sequence from={r.from + 2} durationInFrames={12} name="pop">
              <Audio src={staticFile("audio/sfx/pop.wav")} volume={POP_VOL} />
            </Sequence>
          )}
        </React.Fragment>
      ))}
      {ranges.map((r) => (
        <Sequence key={`${r.line}-${r.shot}`} from={r.from} durationInFrames={r.d} name={`L${r.line + 1}.${r.shot + 1}`}>
          <ShotView shot={lines[r.line].shots[r.shot]} d={r.d} bg={bg} maxZoom={def.maxZoom} />
        </Sequence>
      ))}
      {lines.map((l, li) => (
        <Sequence key={`cap${li}`} from={l.from} durationInFrames={l.dur} name={`cap ${li + 1}`}>
          {def.landscape ? <Captions words={l.words} /> : <BigCaption words={l.words} />}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
