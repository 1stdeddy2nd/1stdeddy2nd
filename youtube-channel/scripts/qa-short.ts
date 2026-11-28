/** Prints a time (seconds) at 60% of every shot, for frame-grab QA. Usage: npx tsx scripts/qa-short.ts <shortId> */
import { shotRanges } from "../src/shorts/engine";
import { NICHE_SHORTS } from "../src/shorts/niche";
const def = NICHE_SHORTS.find((d) => d.id === process.argv[2]);
if (!def) throw new Error("unknown short");
console.log(shotRanges(def).map((r) => ((r.from + r.d * 0.6) / 60).toFixed(3)).join(" "));
