/**
 * Prints "sceneNumber startSec checkSec" for every scene, used by qa.sh
 * to grab two frames per scene (shortly after it starts, and near its end).
 */
import { ep01 } from "../src/episodes/ep01-first-job";
import { FPS, timeline } from "../src/timing";

timeline(ep01).scenes.forEach((s, i) => {
  const a = (s.from + Math.min(40, s.durationInFrames * 0.3)) / FPS;
  const b = (s.from + s.durationInFrames * 0.85) / FPS;
  console.log(`${i + 1} ${a.toFixed(3)} ${b.toFixed(3)}`);
});
