/**
 * Automatic checks for an episode script, run before rendering.
 * Usage: npx tsx scripts/check-episode.ts
 * Prints one line per problem and exits 1 if any are found.
 */
import { ep01 } from "../src/episodes/ep01-first-job";
import { FPS, timeline } from "../src/timing";
import type { Episode } from "../src/types";

function check(ep: Episode): string[] {
  const errs: string[] = [];
  const { scenes, total } = timeline(ep);
  const minutes = total / FPS / 60;
  if (minutes < 8) errs.push(`Total length ${minutes.toFixed(2)} min is under 8 min (no mid-roll ads).`);
  let chapter = 0;
  scenes.forEach((s, i) => {
    const n = `Scene ${i + 1}`;
    const v = s.visual;
    if (!s.text.trim()) errs.push(`${n}: empty narration`);
    if (s.durationInFrames / FPS > 25) errs.push(`${n}: ${(s.durationInFrames / FPS).toFixed(1)}s on one visual, split it`);
    if (/\s{2,}/.test(s.text)) errs.push(`${n}: double spaces in narration`);
    switch (v.kind) {
      case "chapter":
        if (v.number !== chapter + 1) errs.push(`${n}: chapter ${v.number} out of order (expected ${chapter + 1})`);
        chapter = v.number;
        if (v.title.length > 34) errs.push(`${n}: chapter title too long`);
        break;
      case "scene":
        if (v.label && v.label.length > 22) errs.push(`${n}: label "${v.label}" too long`);
        if (v.bubble && v.bubble.text.length > 40) errs.push(`${n}: bubble text too long`);
        if (v.bubble && (v.bubble.speaker ?? 0) >= v.people.length) errs.push(`${n}: bubble speaker does not exist`);
        if (v.people.length > 3) errs.push(`${n}: too many people`);
        v.people.forEach((p) => (p.x < 0.1 || p.x > 0.9) && errs.push(`${n}: person off-screen (x=${p.x})`));
        break;
      case "checklist":
        if (v.items.length > 5) errs.push(`${n}: more than 5 checklist items`);
        v.items.forEach((it) => it.length > 34 && errs.push(`${n}: checklist item too long: "${it}"`));
        break;
      case "compare":
        [...v.left.items, ...v.right.items].forEach((it) => it.length > 30 && errs.push(`${n}: compare item too long: "${it}"`));
        if (Math.max(v.left.items.length, v.right.items.length) > 4) errs.push(`${n}: compare card too full`);
        break;
      case "stat":
        if (!v.source && v.label.length > 0 && !/save|rule/i.test(v.label)) errs.push(`${n}: stat without source`);
        if (v.label.length > 80) errs.push(`${n}: stat label too long`);
        if (v.suffix === "%" && (v.value < 0 || v.value > 100)) errs.push(`${n}: percentage out of range`);
        // the spoken number must match the on-screen number
        {
          const words: Record<number, string> = { 3: "three", 10: "ten", 12: "twelve" };
          const w = words[v.value];
          if (w && !s.text.toLowerCase().includes(w) && !s.text.includes(String(v.value)))
            errs.push(`${n}: on-screen ${v.value} is not said in narration`);
        }
        break;
      case "growth": {
        if (v.rate <= 0 || v.rate > 0.15) errs.push(`${n}: unrealistic return rate`);
        if (!v.note) errs.push(`${n}: growth chart needs a "not guaranteed" note`);
        break;
      }
    }
  });
  if (chapter !== 5) errs.push(`Expected 5 chapters, found ${chapter}`);
  if (scenes[scenes.length - 1].visual.kind !== "endcard") errs.push("Last scene should be the end card");
  return errs;
}

const errs = check(ep01);
const { total } = timeline(ep01);
console.log(`${ep01.title}: ${ep01.scenes.length} scenes, ${(total / FPS / 60).toFixed(2)} min`);
if (errs.length) {
  errs.forEach((e) => console.log("✗ " + e));
  process.exit(1);
}
console.log("✓ All script checks passed");
