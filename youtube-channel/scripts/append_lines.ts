/**
 * Append new narration lines at the END of an existing voice-over without re-recording the rest.
 * Generates all new lines in one take (with the last existing line as context so the delivery matches),
 * splits the words back into lines and appends them after a short gap.
 *
 * Usage: npx tsx scripts/append_lines.ts <id> <voiceId> "<prevText>" "<line 1>" ["<line 2>" ...]
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [id, voiceId, prevText, ...lines] = process.argv.slice(2);
const dir = path.join("public", "audio", id);
fs.mkdirSync("/tmp/claude-0", { recursive: true });
const tmp = fs.mkdtempSync("/tmp/claude-0/app-");
const ff = (...a: string[]) => execFileSync("ffmpeg", ["-v", "error", "-nostdin", "-y", ...a]);
const GAP = 0.35;

async function main() {
  const text = lines.join(" ");
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy-injected" },
    body: JSON.stringify({
      text,
      previous_text: prevText,
      model_id: "eleven_multilingual_v2",
      voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as { audio_base64: string; alignment: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] } };
  fs.writeFileSync(path.join(tmp, "clip.mp3"), Buffer.from(data.audio_base64, "base64"));
  const { characters: ch, character_start_times_seconds: cs, character_end_times_seconds: ce } = data.alignment;
  const t0 = Math.max(0, cs[0] - 0.03);
  const t1 = ce[ce.length - 1] + 0.3;
  const clip: { word: string; start: number; end: number }[] = [];
  let cur = "";
  let st = 0;
  for (let i = 0; i <= ch.length; i++) {
    const c = ch[i];
    if (i === ch.length || /\s/.test(c)) {
      if (cur) clip.push({ word: cur, start: st - t0, end: ce[i - 1] - t0 });
      cur = "";
      continue;
    }
    if (!cur) st = cs[i];
    cur += c;
  }
  // word -> line index by word counts of each line
  const counts = lines.map((l) => l.split(/\s+/).filter(Boolean).length);
  if (counts.reduce((a, b) => a + b, 0) !== clip.length) throw new Error(`word count mismatch ${clip.length} vs ${counts}`);
  const v = JSON.parse(fs.readFileSync(path.join(dir, "voice.json"), "utf8"));
  const words = v.words as { word: string; start: number; end: number; line: number }[];
  const base = Math.max(...words.map((w) => w.line)) + 1;
  const src = path.join(dir, "voice.mp3");
  const prevDur = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]).toString());
  const lastEnd = Math.max(...words.map((w) => w.end));
  const T = Math.max(prevDur, lastEnd + GAP);
  let k = 0;
  const added = counts.flatMap((n, li) => Array.from({ length: n }, () => {
    const w = clip[k++];
    return { word: w.word, start: +(T + w.start).toFixed(3), end: +(T + w.end).toFixed(3), line: base + li };
  }));
  ff("-i", src, "-ar", "44100", "-ac", "1", path.join(tmp, "a.wav"));
  ff("-f", "lavfi", "-t", Math.max(0.01, T - prevDur).toFixed(3), "-i", "anullsrc=r=44100:cl=mono", path.join(tmp, "g.wav"));
  ff("-ss", t0.toFixed(3), "-t", (t1 - t0).toFixed(3), "-i", path.join(tmp, "clip.mp3"), "-ar", "44100", "-ac", "1", path.join(tmp, "c.wav"));
  const parts = ["a", "g", "c"].map((n) => path.join(tmp, `${n}.wav`));
  ff(...parts.flatMap((p) => ["-i", p]), "-filter_complex", `[0][1][2]concat=n=3:v=0:a=1`, "-c:a", "libmp3lame", "-b:a", "128k", path.join(tmp, "out.mp3"));
  fs.copyFileSync(path.join(tmp, "out.mp3"), src);
  fs.writeFileSync(path.join(dir, "voice.json"), JSON.stringify({ ...v, words: [...words, ...added], duration: +(T + t1 - t0).toFixed(3) }, null, 1));
  for (const f of ["voice.raw.mp3", "voice.raw.json"]) fs.rmSync(path.join(dir, f), { force: true });
  console.log(`Appended ${lines.length} lines (${added.length} words, ${(t1 - t0).toFixed(2)}s) at ${T.toFixed(2)}s; ${text.length} characters used`);
}
main();
