/**
 * Re-record ONE narration line and splice it over the old one (other lines untouched).
 * Usage: npx tsx scripts/replace_line.ts <id> <voiceId> <line> "<new text>" "<prevText>" "<nextText>"
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [id, voiceId, lineS, text, prevText, nextText] = process.argv.slice(2);
const L = Number(lineS);
const dir = path.join("public", "audio", id);
const tmp = fs.mkdtempSync("/tmp/claude-0/rep-");
const ff = (...a: string[]) => execFileSync("ffmpeg", ["-v", "error", "-nostdin", "-y", ...a]);

async function main() {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy-injected" },
    body: JSON.stringify({ text, previous_text: prevText, next_text: nextText, model_id: "eleven_multilingual_v2", voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true } }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as { audio_base64: string; alignment: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] } };
  fs.writeFileSync(path.join(tmp, "clip.mp3"), Buffer.from(data.audio_base64, "base64"));
  const { characters: ch, character_start_times_seconds: cs, character_end_times_seconds: ce } = data.alignment;
  const t0 = Math.max(0, cs[0] - 0.03);
  const t1 = ce[ce.length - 1] + 0.06;
  const D = t1 - t0;
  const clipWords: { word: string; start: number; end: number }[] = [];
  let cur = "";
  let st = 0;
  for (let i = 0; i <= ch.length; i++) {
    const c = ch[i];
    if (i === ch.length || /\s/.test(c)) {
      if (cur) clipWords.push({ word: cur, start: st - t0, end: ce[i - 1] - t0 });
      cur = "";
      continue;
    }
    if (!cur) st = cs[i];
    cur += c;
  }
  const v = JSON.parse(fs.readFileSync(path.join(dir, "voice.json"), "utf8"));
  const words = v.words as { word: string; start: number; end: number; line: number }[];
  const mine = words.filter((w) => w.line === L);
  const prevEnd = Math.max(...words.filter((w) => w.line === L - 1).map((w) => w.end));
  const nextStart = Math.min(...words.filter((w) => w.line === L + 1).map((w) => w.start));
  const Ta = (prevEnd + mine[0].start) / 2;
  const Tb = (mine[mine.length - 1].end + nextStart) / 2;
  const pb = Math.max(0, 0.35 - (Ta - prevEnd));
  const pa = Math.max(0.01, 0.3 - (nextStart - Tb));
  const shift = pb + D + pa - (Tb - Ta);
  const out = [
    ...words.filter((w) => w.line < L),
    ...clipWords.map((w) => ({ word: w.word, start: +(Ta + pb + w.start).toFixed(3), end: +(Ta + pb + w.end).toFixed(3), line: L })),
    ...words.filter((w) => w.line > L).map((w) => ({ ...w, start: +(w.start + shift).toFixed(3), end: +(w.end + shift).toFixed(3) })),
  ];
  const src = path.join(dir, "voice.mp3");
  ff("-i", src, "-t", Ta.toFixed(3), "-ar", "44100", "-ac", "1", path.join(tmp, "a.wav"));
  ff("-i", src, "-ss", Tb.toFixed(3), "-ar", "44100", "-ac", "1", path.join(tmp, "b.wav"));
  ff("-ss", t0.toFixed(3), "-t", D.toFixed(3), "-i", path.join(tmp, "clip.mp3"), "-ar", "44100", "-ac", "1", path.join(tmp, "c.wav"));
  ff("-f", "lavfi", "-t", Math.max(0.01, pb).toFixed(3), "-i", "anullsrc=r=44100:cl=mono", path.join(tmp, "pb.wav"));
  ff("-f", "lavfi", "-t", pa.toFixed(3), "-i", "anullsrc=r=44100:cl=mono", path.join(tmp, "pa.wav"));
  const parts = ["a", "pb", "c", "pa", "b"].map((n) => path.join(tmp, `${n}.wav`));
  ff(...parts.flatMap((p) => ["-i", p]), "-filter_complex", `${parts.map((_, i) => `[${i}]`).join("")}concat=n=${parts.length}:v=0:a=1`, "-c:a", "libmp3lame", "-b:a", "128k", path.join(tmp, "out.mp3"));
  fs.copyFileSync(path.join(tmp, "out.mp3"), src);
  fs.writeFileSync(path.join(dir, "voice.json"), JSON.stringify({ ...v, words: out, duration: (v.duration ?? words[words.length - 1].end) + shift }, null, 1));
  console.log(`Replaced line ${L} (${mine.length} -> ${clipWords.length} words, ${D.toFixed(2)}s); ${text.length} characters used`);
}
main();
