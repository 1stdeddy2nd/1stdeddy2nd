import type { Episode, Scene } from "./types";

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** Narration speed used to estimate timing until real voice-over exists. */
export const WORDS_PER_MINUTE = 150;
const LEAD_IN = 0.4; // seconds before first word
const TAIL = 0.8; // seconds after last word

export type TimedWord = { word: string; start: number; end: number }; // seconds, relative to scene

/** Estimate per-word timings. Later replaced by ElevenLabs word timestamps. */
export function estimateWords(text: string): TimedWord[] {
  const words = text.split(/\s+/).filter(Boolean);
  const base = 60 / WORDS_PER_MINUTE;
  const weights = words.map((w) => {
    let wt = 0.55 + Math.min(w.replace(/[^a-z0-9]/gi, "").length, 12) * 0.06;
    if (/[.!?]$/.test(w)) wt += 0.45;
    else if (/[,;:]$/.test(w)) wt += 0.2;
    return wt;
  });
  const avg = weights.reduce((a, b) => a + b, 0) / weights.length;
  let t = LEAD_IN;
  return words.map((word, i) => {
    const d = (weights[i] / avg) * base;
    const item = { word, start: t, end: t + d };
    t += d;
    return item;
  });
}

export function sceneSeconds(scene: Scene): number {
  if (scene.seconds) return scene.seconds;
  const words = estimateWords(scene.text);
  return Math.max(3, words[words.length - 1].end + TAIL);
}

export type TimedScene = Scene & { from: number; durationInFrames: number; words: TimedWord[] };

export function timeline(ep: Episode): { scenes: TimedScene[]; total: number } {
  let from = 0;
  const scenes = ep.scenes.map((s) => {
    const durationInFrames = Math.round(sceneSeconds(s) * FPS);
    const ts = { ...s, from, durationInFrames, words: estimateWords(s.text) };
    from += durationInFrames;
    return ts;
  });
  return { scenes, total: from };
}
