/** Renders one still per shot (at 60%) of a composition, reusing one browser. Usage: npx tsx scripts/qa-stills.ts <bundleDir> <compId> <outDir> [lineFrom] [lineTo] */
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { shotRanges } from "../src/shorts/engine";
import { EP05 } from "../src/long/olympics";
const [bundle, id, out, a = "0", b = "999"] = process.argv.slice(2);
(async () => {
  const browser = await openBrowser("chrome", { browserExecutable: process.env.REMOTION_CHROME });
  const composition = await selectComposition({ serveUrl: bundle, id, puppeteerInstance: browser });
  const ranges = shotRanges(EP05).filter((r) => r.line >= +a && r.line <= +b);
  for (const r of ranges) {
    const frame = Math.round(r.from + r.d * 0.6);
    await renderStill({ composition, serveUrl: bundle, frame, output: `${out}/L${String(r.line).padStart(2, "0")}_${r.shot}.jpg`, imageFormat: "jpeg", jpegQuality: 70, scale: 0.5, puppeteerInstance: browser });
    process.stdout.write(".");
  }
  await browser.close({ silent: true });
})();
