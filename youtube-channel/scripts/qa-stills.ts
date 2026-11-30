/** Renders one still per shot (at 60%) of a composition, reusing one browser. Usage: npx tsx scripts/qa-stills.ts <bundleDir> <compId> <outDir> [lineFrom] [lineTo] */
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { shotRanges } from "../src/shorts/engine";
import { EP05 } from "../src/long/olympics";
import { ABSURD2 } from "../src/shorts/absurd2/shorts";
const [bundle, id, out, a = "0", b = "999"] = process.argv.slice(2);
(async () => {
  const browser = await openBrowser("chrome", { browserExecutable: process.env.REMOTION_CHROME });
  const composition = await selectComposition({ serveUrl: bundle, id, puppeteerInstance: browser });
  const def = id === "Ep05" ? EP05 : ABSURD2.find((x) => `Short-${x.id}` === id)!;
  const ranges = shotRanges(def).filter((r) => r.line >= +a && r.line <= +b);
  const fr = (process.env.QA_AT ?? "0.6").split(",").map(Number);
  for (const r of ranges) {
    for (const t of fr) {
      const frame = Math.round(r.from + r.d * t);
      await renderStill({ composition, serveUrl: bundle, frame, output: `${out}/L${String(r.line).padStart(2, "0")}_${r.shot}_${Math.round(t * 100)}.jpg`, imageFormat: "jpeg", jpegQuality: 70, scale: 0.5, puppeteerInstance: browser });
    }
    process.stdout.write(".");
  }
  await browser.close({ silent: true });
})();
