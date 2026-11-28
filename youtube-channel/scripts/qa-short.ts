/** Prints a time (seconds) at 60% of every shot, for frame-grab QA. Usage: npx tsx scripts/qa-short.ts <id> */
import { shotRanges } from "../src/shorts/engine";
import { NICHE_SHORTS } from "../src/shorts/niche";
import { EP02 } from "../src/long/ep02";
import { EP03 } from "../src/long/ep03";
import { EP04, S04_TRAP } from "../src/long/ep04";
const def = [...NICHE_SHORTS, EP02, EP03, EP04, S04_TRAP].find((d) => d.id === process.argv[2]);
if (!def) throw new Error("unknown id");
console.log(shotRanges(def).map((r) => ((r.from + r.d * 0.6) / 60).toFixed(3)).join(" "));
