/**
 * Generate the voice-over for a Short with ElevenLabs, including per-word timings.
 * The API key is injected by the environment's network proxy, so no key lives in code.
 *
 * Usage: npx tsx scripts/voice.ts <shortId> <voiceId>
 * Writes public/audio/<shortId>/voice.mp3 and voice.json
 */
import fs from "node:fs";
import path from "node:path";
import { SHORT01_LINES } from "../src/shorts/Short01";
import { NICHE_SHORTS } from "../src/shorts/niche";
import { EP02 } from "../src/long/ep02";
import { EP03 } from "../src/long/ep03";
import { EP04, S04_TRAP } from "../src/long/ep04";
import { PACK2 } from "../src/shorts/pack2";
import { ABSURD } from "../src/shorts/absurd";
import { EP05 } from "../src/long/olympics";
import { ABSURD2_TEXT } from "../src/shorts/absurd2/scripts";

// Usage: npx tsx scripts/voice.ts <shortId> <voiceId>   (shortId: short01, a3-ocean, b1-coffee, c2-milk)
const [shortId, voiceId] = process.argv.slice(2);
if (!shortId || !voiceId) throw new Error("Usage: npx tsx scripts/voice.ts <shortId> <voiceId>");
const LINES = shortId === "short01" ? SHORT01_LINES : ABSURD2_TEXT[shortId] ? ABSURD2_TEXT[shortId].map((text) => ({ text })) : [...NICHE_SHORTS, ...PACK2, ...ABSURD, EP05, EP02, EP03, EP04, S04_TRAP].find((s) => s.id === shortId)?.lines;
if (!LINES) throw new Error(`Unknown short ${shortId}`);
const outDir = path.join("public", "audio", shortId);
fs.mkdirSync(outDir, { recursive: true });

// Lines are joined with a space so the voice reads them as one natural take.
const texts = LINES.map((l) => l.text);
const full = texts.join(" ");

async function main() {
const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy-injected" },
  body: JSON.stringify({
    text: full,
    model_id: "eleven_multilingual_v2",
    voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.3, use_speaker_boost: true },
  }),
});
if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
const data = (await res.json()) as {
  audio_base64: string;
  alignment: { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] };
};
fs.writeFileSync(path.join(outDir, "voice.mp3"), Buffer.from(data.audio_base64, "base64"));
// A new take replaces any earlier untouched take kept by tighten_voice.py, so the tightening starts from this one.
for (const f of ["voice.raw.mp3", "voice.raw.json"]) fs.rmSync(path.join(outDir, f), { force: true });

// Rebuild words (with timings) from character alignment, and tag each word with its line.
const { characters: ch, character_start_times_seconds: cs, character_end_times_seconds: ce } = data.alignment;
const lineStartChar: number[] = [];
let acc = 0;
for (const t of texts) {
  lineStartChar.push(acc);
  acc += t.length + 1;
}
const words: { word: string; start: number; end: number; line: number }[] = [];
let cur = "";
let start = 0;
let first = 0;
for (let i = 0; i <= ch.length; i++) {
  const c = ch[i];
  if (i === ch.length || /\s/.test(c)) {
    if (cur) {
      const line = lineStartChar.filter((s) => s <= first).length - 1;
      words.push({ word: cur, start, end: ce[i - 1], line });
    }
    cur = "";
    continue;
  }
  if (!cur) {
    start = cs[i];
    first = i;
  }
  cur += c;
}
fs.writeFileSync(path.join(outDir, "voice.json"), JSON.stringify({ voiceId, words, duration: ce[ce.length - 1] }, null, 1));
console.log(`Saved ${words.length} words, ${ce[ce.length - 1].toFixed(2)}s of audio, ${full.length} characters used`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
