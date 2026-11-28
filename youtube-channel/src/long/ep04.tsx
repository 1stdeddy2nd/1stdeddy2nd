/**
 * Long story video with a new lead, Kai (headphones look):
 * "Kai Was Stranded on an Island. Here's How He Survived 60 Days."
 * Story arc: hook → wrong instinct → peak mistake (tide floods the shelter, "Nobody told me!") → water → fire
 * → a food loop (tidal fish trap) → low point (ship passes) → signals → rescue.
 *
 * Fact notes:
 *  - Rule of threes is a rough teaching guide (script says "about"/"around").
 *  - The seaweed/debris line marks roughly how far the last high tide reached.
 *  - Many coasts get two high tides a day; heights vary (spring/neap).
 *  - Seawater makes dehydration worse (kidneys need more water than it provides).
 *  - Coconut water hydrates, but large amounts can upset the stomach.
 *  - Friction fire is hard without practice.
 *  - Tidal stone fish traps are an ancient technique used in many cultures.
 *  - Three fires/three signals = widely recognized distress signal; green leaves make thick white smoke.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import voice from "../../public/audio/ep04/voice.json";
import { Actor, SpeedLines, Sweat, WBubble } from "../shorts/kit";
import { ShortVideo, type Line, type ShortDef, type VoiceData } from "../shorts/engine";
import { Bucket, Cup, DataBg, Glass, SolarStill } from "../shorts/worlds";
import { NobodyToldMe } from "../shorts/CatchphrasePreview";
import { ThreeCards } from "./props";
import { Apartment } from "./story";
import { Boulder, Campfire, Coconut, DayCounter, DrinkCoconut, HandDrill, FishTrap, FloodFront, RainBottle, ISLE, Island, PalmTree, Shelter, Ship, SOS, Tally, ThreeFires } from "./island";
import { Fish, TrapTopDown } from "./sea";

const DARK = "#0d1124";
export const K = (p: Omit<React.ComponentProps<typeof Actor>, "who">) => <Actor who="leo" look="headphones" {...p} />;
const wideIsle = { x: 1350, y: 540, z: 0.8 };
const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <DataBg />
    {children}
  </>
);
/** Kai roasting a fish on a stick over the fire (night). Fire at x=1650. */
const Roast: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Island night />
      <Campfire x={1650} y={980} />
      <K x={1420} expr="happy" pose="present" />
      <line x1={1630} y1={745} x2={1700} y2={850} stroke="#7f5539" strokeWidth={9} strokeLinecap="round" />
      <g transform="translate(1690 832) rotate(60)">
        <Fish i={0} t={0} s={0.9} />
      </g>
      {[0, 1, 2].map((k) => {
        const p = ((f * 0.9 + k * 25) % 75) / 75;
        return <path key={k} d={`M ${1680 + k * 14} ${790 - p * 120} q 10 -14 0 -28`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7 * (1 - p)} strokeLinecap="round" />;
      })}
    </>
  );
};

/** Top-down trap scenes (cx 1200, shore y 830). */
const TOP = { x: 1200, y: 600, z: 1 };
const TopBuild: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  return <TrapTopDown tide={0.15} fish={0} stones={interpolate(f, [0, d * 0.85], [0, 30], { extrapolateRight: "clamp" })} />;
};
const TopFlood: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const tide = interpolate(f, [0, d * 0.35], [0.3, 1], { extrapolateRight: "clamp" });
  const enter = interpolate(f, [d * 0.25, d * 0.95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <TrapTopDown tide={tide} enter={enter} />;
};
const TopDrain: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  return <TrapTopDown tide={interpolate(f, [0, d * 0.8], [1, 0], { extrapolateRight: "clamp" })} enter={1} />;
};
const TopCycle: React.FC<{ d: number; cycles?: number }> = ({ d, cycles = 2 }) => {
  const f = useCurrentFrame();
  const ph = (f / d) * cycles;
  const tide = 0.5 - 0.5 * Math.cos(ph * Math.PI * 2);
  // fish arrive with each rising tide, and stay
  const enter = Math.min(1, Math.max(0, (ph % 1) * 2.2 - 0.2));
  return <TrapTopDown tide={tide} enter={Math.max(enter, Math.floor(ph) > 0 ? 1 : 0)} />;
};

const TideCycle: React.FC<{ d: number; cycles?: number; x?: number }> = ({ d, cycles = 1, x = 600 }) => {
  const f = useCurrentFrame();
  const tide = 0.5 - 0.5 * Math.cos((f / d) * Math.PI * 2 * cycles);
  return (
    <>
      <Island tide={tide} />
      <FishTrap x={x} tide={tide} fish={Math.round(1 + tide * 4)} />
    </>
  );
};

const LINES: Line[] = [
  /* ================= HOOK ================= */
  { text: "Day one. Kai woke up on a beach he'd never seen before.", shots: [{ cam: { x: 1150, y: 520, z: 2.2 }, to: { x: 1300, y: 540, z: 0.7 }, draw: () => (<><Island /><K x={1150} expr="shocked" /></>) }] },
  {
    text: "No phone signal. No boat. Just sand, palm trees, and the sea in every direction.",
    shots: [
      { cam: { x: 1150, y: 480, z: 1.8 }, draw: () => (<><Island /><K x={1150} expr="worried" pose="phone" /><WBubble x={1350} y={210} lines={["No signal..."]} thought size={50} at={6} /></>) },
      { cam: { x: 900, y: 540, z: 0.55 }, to: { x: 1700, y: 540, z: 0.55 }, draw: () => (<><Island /><K x={1150} expr="worried" scale={0.9} /></>) },
    ],
  },
  { text: "His headphones still worked. Nothing else did.", shots: [{ cam: { x: 1150, y: 440, z: 2.4 }, draw: () => (<><Island /><K x={1150} expr="tired" /></>) }] },
  {
    text: "Most people in his position make the same deadly mistake in the first few hours. Kai almost did too.",
    shots: [{ cam: wideIsle, label: "DAY 1", draw: () => (<><Island /><K x={1150} expr="neutral" pose="think" /><DayCounter x={1700} y={260} day={1} /></>) }],
  },
  { text: "This is how he survived sixty days.", shots: [{ cam: { x: 1350, y: 540, z: 0.8 }, to: { x: 1350, y: 540, z: 0.6 }, bg: DARK, draw: () => (<><Island night /><Campfire x={1650} y={980} /><K x={1400} expr="determined" /></>) }] },

  /* ================= ACT 1: WRONG INSTINCT ================= */
  {
    text: "The boat trip was supposed to last one afternoon. Then a sudden storm flipped the small boat, and Kai swam for what felt like hours.",
    shots: [
      { cam: { x: 900, y: 540, z: 0.9 }, shake: 8, draw: () => (<><Island stormy tide={0.4} /><K x={1000} to={1250} start={0} end={120} expr="tired" /></>) },
      { cam: { x: 1250, y: 470, z: 1.7 }, draw: () => (<><Island stormy tide={0.4} /><K x={1250} expr="tired" pose="slump" /><Sweat x={1330} y={420} /></>) },
    ],
  },
  { text: "Now he was hungry, thirsty, and scared. His first instinct was to look for food.", shots: [{ cam: { x: 1250, y: 480, z: 1.5 }, draw: () => (<><Island /><K x={1250} expr="worried" pose="think" /><WBubble x={1450} y={200} lines={["Food first?"]} thought size={50} at={6} /></>) }] },
  { text: "That instinct is wrong. Survival instructors teach a rough guide called the rule of threes.", shots: [{ cam: { x: 1200, y: 540, z: 1 }, bg: DARK, label: "THE RULE OF THREES", draw: ({ d }) => (<Dark><ThreeCards dur={d * 2} /></Dark>) }] },
  {
    text: "In bad weather, you can die in about three hours without shelter. About three days without water. But around three weeks without food.",
    shots: [{ cam: { x: 1200, y: 540, z: 1 }, bg: DARK, draw: ({ d }) => (<Dark><ThreeCards dur={d} /></Dark>) }],
  },
  { text: "So Kai's real job wasn't food. It was shelter first, then water.", shots: [{ cam: wideIsle, label: "SHELTER → WATER → FOOD", draw: () => (<><Island /><K x={1250} expr="determined" pose="point" /></>) }] },

  /* ================= ACT 2: THE PEAK MISTAKE ================= */
  {
    text: "He found long sticks and palm leaves, and built a lean-to right by the water, where the sand was flat and soft.",
    shots: [
      { cam: { x: 1300, y: 560, z: 1.0 }, draw: ({ d }) => (<><Island tide={0.1} /><K x={2000} to={1400} start={0} end={Math.round(d * 0.6)} expr="determined" pose="present" /></>) },
      {
        cam: { x: 1300, y: 560, z: 1.0 },
        draw: ({ d }) => {
          const f = useCurrentFrame();
          return (<><Island tide={0.1} /><Shelter x={1080} y={980} build={interpolate(f, [0, d * 0.8], [0, 1])} /><K x={1400} expr="happy" pose="type" /></>);
        },
      },
    ],
  },
  { text: "It looked perfect. He watched the sunset from it, feeling proud.", shots: [{ cam: { x: 1280, y: 540, z: 0.9 }, draw: () => (<><Island tide={0.15} /><Shelter x={1080} y={980} /><K x={1400} expr="happy" pose="cheer" /></>) }] },
  {
    text: "At two in the morning, Kai woke up soaking wet.",
    shots: [{ cam: { x: 1150, y: 520, z: 1.2 }, shake: 10, label: "2:00 AM", draw: () => (<><Island night tide={0.85} /><Shelter x={1080} y={980} /><K x={1200} expr="shocked" /></>) }],
  },
  {
    text: "The tide had come in, right through his shelter.",
    shots: [
      {
        cam: { x: 1150, y: 480, z: 1.6 },
        shake: 10,
        overlay: () => <NobodyToldMe at={10} />,
        draw: () => (<><Island night tide={0.95} /><Shelter x={1080} y={980} /><K x={1200} expr="shocked" pose="cheer" /></>),
      },
    ],
  },
  {
    text: "Here's what nobody told him. Look for the line of dried seaweed and debris on the beach. That's roughly where the last high tide reached. Build well above it.",
    shots: [
      { cam: { x: ISLE.highTide, y: 700, z: 1.4 }, label: "THE SEAWEED LINE", draw: () => (<><Island tide={0.1} /><ellipse cx={ISLE.highTide} cy={900} rx={130} ry={240} fill="#ffcf5a" opacity={0.35} /><K x={ISLE.highTide + 230} expr="determined" pose="point" facing="left" /></>) },
      { cam: wideIsle, label: "BUILD ABOVE IT", draw: () => (<><Island tide={0.1} /><Shelter x={ISLE.camp} y={980} /><K x={ISLE.camp + 330} expr="happy" pose="thumbsup" /></>) },
    ],
  },
  {
    text: "Many beaches get two high tides a day, and some tides reach much higher than others.",
    shots: [{ cam: wideIsle, label: "2 HIGH TIDES A DAY", draw: ({ d }) => { const f = useCurrentFrame(); return <Island tide={0.5 - 0.5 * Math.cos((f / d) * Math.PI * 4)} />; } }],
  },
  {
    text: "So the next morning, he rebuilt far up the beach, close to the trees and out of the wind.",
    shots: [{ cam: { x: ISLE.camp + 120, y: 560, z: 1.0 }, draw: ({ d }) => { const f = useCurrentFrame(); return (<><Island tide={0.2} /><Shelter x={ISLE.camp} y={980} build={interpolate(f, [0, d * 0.8], [0, 1])} /><K x={ISLE.camp + 330} expr="determined" pose="type" /></>); } }],
  },

  /* ================= ACT 3: WATER ================= */
  { text: "Next, water. The sea was everywhere, but Kai knew one rule: never drink seawater.", shots: [{ cam: { x: 1000, y: 520, z: 1.2 }, label: "NEVER DRINK SEAWATER", draw: () => (<><Island tide={0.3} /><K x={1050} expr="worried" pose="think" /></>) }] },
  {
    text: "It's so salty that your kidneys need more water to flush the salt out than the seawater gives you. It makes you thirstier.",
    shots: [{ cam: { x: 1200, y: 560, z: 1 }, bg: DARK, draw: () => (<Dark><Glass x={960} y={700} salt={34} label="SEAWATER" labelColor="#fff" /><Glass x={1440} y={700} salt={4} label="WHAT YOU NEED" color="#90e0ef" labelColor="#fff" /></Dark>) }],
  },
  {
    text: "So he looked up instead. Green coconuts are full of water, and they were hanging right above him.",
    shots: [{ cam: { x: 2050, y: 420, z: 1.0 }, to: { x: 2050, y: 520, z: 0.9 }, draw: () => (<><Island /><K x={1880} expr="happy" pose="point" /></>) }],
  },
  {
    text: "Coconut water helped. But drinking too much can upset your stomach, so it couldn't be his only source.",
    shots: [{ cam: { x: 1700, y: 540, z: 1.1 }, label: "IN MODERATION", draw: () => (<><Island /><K x={1600} expr="happy" /><Coconut x={1850} y={820} open /></>) }],
  },
  {
    text: "When the first rain came, he caught every drop with big leaves and an old bottle that had washed ashore.",
    shots: [{ cam: { x: 1650, y: 540, z: 1.0 }, label: "CATCH THE RAIN", draw: ({ d }) => (<><Island stormy /><Shelter x={ISLE.camp - 430} y={980} /><K x={1650} expr="happy" pose="cheer" /><Bucket x={1880} y={1000} dur={d} /></>) }],
  },
  { text: "Rainwater became his safest drink. And once he had fire, he could boil any water that looked questionable.", shots: [{ cam: { x: 1650, y: 520, z: 1.2 }, draw: () => (<><Island night /><Campfire x={1650} y={980} /><K x={1400} expr="determined" /></>) }] },

  /* ================= ACT 4: FIRE ================= */
  { text: "Fire was the hardest part. Rubbing sticks together looks easy in movies. It isn't.", shots: [{ cam: { x: 1650, y: 480, z: 1.6 }, label: "HARDER THAN IT LOOKS", draw: () => (<><Island /><K x={1650} expr="tired" pose="type" /><Sweat x={1730} y={430} /></>) }] },
  {
    text: "It took Kai three days of blisters and failed tries before the first thin wisp of smoke appeared.",
    shots: [
      { cam: { x: 2050, y: 500, z: 1.5 }, draw: () => (<><Island /><Tally x={2010} y={560} n={3} /></>) },
      { cam: { x: 1650, y: 600, z: 1.6 }, draw: () => (<><Island /><Campfire x={1650} y={980} s={0.5} /><K x={1450} expr="shocked" /></>) },
    ],
  },
  {
    text: "Fire changed everything. Warmth at night, boiled water, cooked food, and a way to be seen.",
    shots: [{ cam: { x: 1550, y: 540, z: 1.0 }, label: "FIRE = LIFE", draw: () => (<><Island night /><Shelter x={ISLE.camp + 350} y={980} /><Campfire x={1650} y={980} /><K x={1400} expr="happy" pose="cheer" /></>) }],
  },

  /* ================= ACT 5: THE FOOD LOOP ================= */
  { text: "Now, finally, food. At low tide, Kai noticed small fish trapped in pools between the rocks.", shots: [{ cam: { x: 760, y: 760, z: 1.15 }, draw: () => (<><Island tide={0} /><FishTrap x={600} tide={0} fish={2} /><K x={1050} expr="happy" pose="point" facing="left" /></>) }] },
  { text: "That gave him an idea people have used for thousands of years: a tidal fish trap.", shots: [{ cam: { x: 1050, y: 620, z: 1.2 }, label: "TIDAL FISH TRAP", draw: () => (<><Island tide={0.1} /><FishTrap x={600} tide={0.1} fish={3} /><K x={1050} expr="happy" pose="point" facing="left" /></>) }, { cam: TOP, to: { x: 1200, y: 640, z: 1.15 }, draw: () => <TrapTopDown tide={0.2} enter={1} fish={4} /> }] },
  {
    text: "He piled stones into a half circle in the shallow water. At high tide, the sea covers the wall, and fish swim in to feed.",
    shots: [
      { cam: TOP, label: "BUILD THE WALL", draw: ({ d }) => <TopBuild d={d} /> },
      { w: 1.4, cam: { x: 1200, y: 520, z: 0.95 }, label: "HIGH TIDE", draw: ({ d }) => <TopFlood d={d} /> },
    ],
  },
  {
    text: "When the tide goes out, the water drains through the gaps between the stones, and the fish stay behind.",
    shots: [
      { w: 1.3, cam: TOP, label: "LOW TIDE", draw: ({ d }) => <TopDrain d={d} /> },
      { cam: { x: 820, y: 760, z: 1.1 }, draw: () => (<><Island tide={0} /><FishTrap x={600} tide={0} fish={5} /><K x={1050} expr="happy" pose="cheer" facing="left" /></>) },
    ],
  },
  {
    text: "Two tides a day meant two chances at a meal, without fishing at all. A food loop the ocean refilled for him.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.95 }, label: "A FOOD LOOP", draw: ({ d }) => <TopCycle d={d} cycles={2} /> }],
  },
  {
    text: "With fish, coconuts, and crabs from the rocks, Kai finally had enough to eat. He kept one strict rule: if he didn't know a plant, he didn't eat it.",
    shots: [
      { cam: { x: 1560, y: 600, z: 1.2 }, draw: () => <Roast /> },
      { cam: { x: 2300, y: 560, z: 1.0 }, label: "UNKNOWN PLANT? DON'T.", draw: () => (<><Island /><K x={2150} expr="determined" pose="shrug" /></>) },
    ],
  },

  /* ================= ACT 6: LOW POINT ================= */
  { text: "By day thirty-five, the routine was working. But being alone was getting harder than being hungry.", shots: [{ cam: { x: 1550, y: 540, z: 1.1 }, draw: () => (<><Island night /><Campfire x={1650} y={980} s={0.7} /><K x={1400} expr="sad" pose="slump" /><DayCounter x={900} y={260} day={35} /></>) }] },
  { text: "Then, one morning, he saw a ship on the horizon.", shots: [{ cam: { x: 600, y: 520, z: 1.6 }, draw: () => (<><Island /><Ship x={500} s={0.5} /></>) }, { cam: { x: 1200, y: 460, z: 2.0 }, draw: () => (<><Island /><K x={1200} expr="shocked" /></>) }] },
  { text: "He waved, shouted, and jumped. The ship kept going.", shots: [{ cam: { x: 900, y: 540, z: 0.9 }, draw: () => (<><Island /><Ship x={500} s={0.5} moving={1.2} /><K x={1150} expr="happy" pose="wave" /></>) }] },
  { text: "From out there, one person on a beach is almost impossible to see.", shots: [{ cam: { x: 1200, y: 540, z: 1.3 }, to: { x: 1300, y: 540, z: 0.35 }, draw: () => (<><Island /><K x={1150} expr="sad" scale={0.9} /></>) }] },

  /* ================= ACT 7: SIGNAL & RESCUE ================= */
  { text: "So Kai stopped waiting and started signaling.", shots: [{ cam: { x: 1300, y: 500, z: 1.4 }, label: "SIGNAL", draw: () => (<><Island /><K x={1300} expr="determined" pose="point" /></>) }] },
  {
    text: "He spelled SOS in huge letters on the sand, using rocks and logs so the wind and tide couldn't erase it.",
    shots: [{ cam: { x: 1550, y: 760, z: 0.75 }, label: "SOS", draw: ({ d }) => (<><Island /><SOS x={1550} y={980} dur={d} /><K x={2100} expr="determined" pose="present" /></>) }],
  },
  {
    text: "Then he built three signal fires in a triangle. Three of anything, like fires or whistle blasts, is widely recognized as a call for help.",
    shots: [{ cam: { x: 1550, y: 600, z: 0.85 }, label: "3 FIRES = HELP", draw: () => (<><Island /><ThreeFires x={1550} y={980} /><K x={2050} expr="determined" /></>) }],
  },
  {
    text: "And he kept a pile of green leaves next to them. Green leaves on a fire make thick white smoke, which is much easier to spot in daylight.",
    shots: [{ cam: { x: 1550, y: 420, z: 0.7 }, label: "GREEN LEAVES = SMOKE", draw: () => (<><Island /><Campfire x={1550} y={980} smoke s={1.3} /></>) }],
  },
  { text: "On day sixty, a fishing boat came close enough to see the smoke.", shots: [{ cam: { x: 900, y: 540, z: 1.0 }, draw: () => (<><Island /><Ship x={700} s={0.8} /><DayCounter x={1350} y={260} day={60} /></>) }] },
  {
    text: "Kai lit all three fires at once, and this time, the boat turned toward the island.",
    shots: [
      { cam: { x: 1550, y: 560, z: 0.85 }, draw: () => (<><Island /><ThreeFires x={1550} y={980} /><K x={2050} expr="happy" pose="cheer" /></>) },
      { cam: { x: 900, y: 540, z: 1.0 }, draw: ({ d }) => { const f = useCurrentFrame(); return (<><Island /><Ship x={800} s={interpolate(f, [0, d], [0.8, 1.6])} /></>); } },
    ],
  },
  { text: "He was going home.", shots: [{ cam: { x: 1200, y: 520, z: 1.2 }, draw: () => (<><Island /><K x={1200} expr="happy" pose="cheer" /></>) }] },

  /* ================= OUTRO ================= */
  {
    text: "Kai survived because he learned the right order: shelter, water, fire, food, and signal. And because he fixed his mistakes fast.",
    shots: [{ cam: { x: 1200, y: 540, z: 1 }, bg: DARK, label: "SHELTER · WATER · FIRE · FOOD · SIGNAL", draw: () => (<Dark><K x={1200} expr="determined" pose="thumbsup" /></Dark>) }],
  },
  {
    text: "Which mistake would you have made first? Tell me in the comments, and subscribe for Kai's next adventure.",
    shots: [
      {
        cam: { x: 1200, y: 540, z: 1 },
        bg: DARK,
        label: "SUBSCRIBE",
        draw: () => (
          <Dark>
            <K x={700} expr="happy" pose="wave" />
            <rect x={1050} y={330} width={900} height={500} rx={30} fill="none" stroke="#ffffff66" strokeWidth={6} strokeDasharray="24 16" />
            <text x={1500} y={600} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={56} fill="#aab0d0">NEXT VIDEO</text>
          </Dark>
        ),
      },
    ],
  },
];

function insertAfter(after: string, line: Line) {
  const j = LINES.findIndex((l) => l.text.startsWith(after));
  if (j < 0) throw new Error(`anchor not found: ${after}`);
  LINES.splice(j + 1, 0, line);
}
insertAfter("This is how he survived sixty days.", {
  text: "And the mistake that almost ended it on the very first night.",
  shots: [{ cam: { x: 1150, y: 500, z: 1.4 }, shake: 6, draw: () => (<><Island night tide={0.9} /><Shelter x={1080} y={980} /></>) }],
});
insertAfter("Now he was hungry, thirsty, and scared.", {
  text: "He walked the beach for an hour looking for fruit, sweating out water he had no way to replace.",
  shots: [{ cam: { x: 1500, y: 540, z: 0.9 }, to: { x: 2000, y: 540, z: 0.9 }, draw: ({ d }) => (<><Island /><K x={1300} to={2200} start={0} end={d} expr="tired"><Sweat x={90} y={-560} /></K></>) }],
});
insertAfter("In bad weather, you can die in about three hours", {
  text: "Why shelter first? Because being cold and wet can lead to hypothermia, even on a tropical island. Wet skin loses heat much faster than dry skin, especially in wind.",
  shots: [{ cam: { x: 1250, y: 480, z: 1.5 }, label: "HYPOTHERMIA", draw: () => (<><Island night stormy /><K x={1250} expr="tired" pose="slump" /></>) }],
});
insertAfter("So the next morning, he rebuilt far up the beach", {
  text: "He also made a bed of dry leaves, so he wasn't lying on bare sand. The ground pulls heat out of your body all night long.",
  shots: [{ cam: { x: ISLE.camp + 130, y: 560, z: 1.15 }, label: "INSULATE FROM THE GROUND", draw: () => (<><Island night tide={0.2} /><Shelter x={ISLE.camp} y={980} /><K x={ISLE.camp + 330} expr="happy" pose="thumbsup" /></>) }],
});
insertAfter("Rainwater became his safest drink.", {
  text: "And he sipped water throughout the day instead of waiting to feel thirsty. In the heat, thirst can lag behind what your body actually needs.",
  shots: [{ cam: { x: 1700, y: 480, z: 1.6 }, label: "SIP, DON'T WAIT", draw: () => (<><Island /><K x={1700} expr="determined" pose="think" /></>) }],
});
insertAfter("Fire was the hardest part.", {
  text: "He learned that the secret isn't strength. It's dry material. Coconut husk fibers, dead grass, and tiny dry twigs catch a spark far more easily than green wood.",
  shots: [{ cam: { x: 1650, y: 600, z: 1.5 }, label: "DRY TINDER", draw: () => (<><Island /><Coconut x={1500} y={960} s={0.7} /><K x={1750} expr="determined" pose="present" /></>) }],
});
insertAfter("Fire changed everything.", {
  text: "So he never let it die again. At night, he covered the glowing embers with ash to keep them alive until morning.",
  shots: [{ cam: { x: 1650, y: 600, z: 1.6 }, label: "KEEP THE EMBERS", draw: () => (<><Island night /><Campfire x={1650} y={980} s={0.5} /><K x={1450} expr="happy" pose="type" /></>) }],
});
insertAfter("With fish, coconuts, and crabs", {
  text: "And he cooked every fish all the way through. Raw seafood can carry parasites and bacteria, and getting sick out there, with no doctor, could be deadly.",
  shots: [{ cam: { x: 1600, y: 560, z: 1.3 }, label: "COOK IT THROUGH", draw: () => (<><Island night /><Campfire x={1650} y={980} /><K x={1400} expr="determined" pose="present" /></>) }],
});
insertAfter("By day thirty-five", {
  text: "He talked to himself, gave names to the crabs, and scratched a mark on the palm tree every morning, just to keep track of the days.",
  shots: [{ cam: { x: 2120, y: 500, z: 1.3 }, draw: () => (<><Island /><Tally x={2010} y={480} n={35} /><K x={1850} expr="tired" pose="type" /></>) }],
});
insertAfter("He talked to himself", {
  text: "Survival experts say mindset matters as much as skills. A daily routine, small goals, and a reason to keep going help people last far longer.",
  shots: [{ cam: { x: 1200, y: 540, z: 1 }, bg: DARK, label: "MINDSET MATTERS", draw: () => (<Dark><K x={1200} expr="determined" pose="present" /></Dark>) }],
});
insertAfter("Kai lit all three fires at once", {
  text: "The crew said later they had spotted the smoke from miles away. Without those fires, they would have sailed right past.",
  shots: [{ cam: { x: 1500, y: 420, z: 0.6 }, draw: () => (<><Island /><ThreeFires x={1550} y={980} /><Ship x={700} s={1.2} /></>) }],
});

insertAfter("The tide had come in, right through his shelter.", {
  text: "He spent the rest of that night shivering on a rock, waiting for the sun to come up.",
  shots: [{ cam: { x: 1900, y: 560, z: 1.4 }, draw: () => (<><Island night tide={0.9} /><K x={1900} expr="sad" pose="slump" /></>) }],
});
insertAfter("And he sipped water throughout the day", {
  text: "On dry days with no rain, he built a simple solar still. The sun heats seawater under a cover, fresh water condenses on it and drips into a cup, and the salt stays behind.",
  shots: [{ cam: { x: 1200, y: 500, z: 1.0 }, label: "SOLAR STILL", draw: () => (<><Island /><SolarStill x={1200} y={720} /></>) }],
});
insertAfter("He was going home.", {
  text: "Back home, he was thinner, sunburned, and exhausted. But he was alive, because he did things in the right order.",
  shots: [{ cam: { x: 1200, y: 480, z: 1.6 }, bg: DARK, draw: () => (<Dark><K x={1200} expr="happy" /></Dark>) }],
});

/* ---------- shelter scenes, rebuilt: the shelter's open side faces the sea ---------- */
function setShots(prefix: string, shots: Line["shots"]) {
  const l = LINES.find((x) => x.text.startsWith(prefix));
  if (!l) throw new Error(`line not found: ${prefix}`);
  l.shots = shots;
}
/** First (doomed) shelter, below the high-tide line; and the camp shelter, safely up the beach. */
export const FIRST = 1420;
export const CAMP = 1760;
export const front = (x: number) => x - 280; // front post of a shelter at scale 2
export const Flooding: React.FC<{ d: number; from?: number; to?: number; children?: React.ReactNode; banner?: boolean }> = ({ d, from = 1120, to = 990, children }) => {
  const f = useCurrentFrame();
  const level = interpolate(f, [0, d * 0.85], [from, to], { extrapolateRight: "clamp" });
  return (
    <>
      <Island night tide={0.9} />
      <Shelter x={FIRST} y={980} />
      {children}
      <FloodFront level={level} toX={FIRST + 420} />
    </>
  );
};

setShots("He found long sticks", [
  { cam: { x: 1350, y: 560, z: 0.95 }, draw: ({ d }) => (<><Island tide={0.1} /><K x={2100} to={front(FIRST) - 120} start={0} end={Math.round(d * 0.7)} expr="determined" pose="present" /></>) },
  {
    cam: { x: 1350, y: 560, z: 0.95 },
    draw: ({ d }) => {
      const f = useCurrentFrame();
      return (<><Island tide={0.1} /><Shelter x={FIRST} y={980} build={interpolate(f, [0, d * 0.8], [0, 1])} /><K x={front(FIRST) - 120} expr="happy" pose="type" /></>);
    },
  },
]);
setShots("It looked perfect.", [
  { cam: { x: 1150, y: 560, z: 0.8 }, draw: () => (<><Island sunset tide={0.15} /><Shelter x={FIRST} y={980} /><K x={front(FIRST) + 110} y={975} scale={1.0} expr="happy" pose="sit" facing="left" /></>) },
  { cam: { x: 1230, y: 640, z: 1.5 }, draw: () => (<><Island sunset tide={0.15} /><Shelter x={FIRST} y={980} /><K x={front(FIRST) + 110} y={975} scale={1.0} expr="happy" pose="sit" facing="left" /></>) },
]);
setShots("And the mistake that almost ended it", [
  { cam: { x: 1300, y: 560, z: 0.75 }, shake: 6, draw: ({ d }) => <Flooding d={d} from={1060} to={985} /> },
]);
setShots("At two in the morning", [
  { w: 1.4, cam: { x: 1350, y: 600, z: 1.1 }, to: { x: 1300, y: 580, z: 0.8 }, label: "2:00 AM", draw: ({ d }) => (<Flooding d={d} from={1150} to={1010}><K x={FIRST + 80} y={985} scale={1.0} expr="asleep" pose="sleep" /></Flooding>) },
  { cam: { x: front(FIRST) + 150, y: 700, z: 1.6 }, shake: 12, draw: ({ d }) => (<Flooding d={d} from={1005} to={990}><K x={front(FIRST) + 110} y={985} scale={1.0} expr="shocked" pose="sit" facing="left" /></Flooding>) },
]);
setShots("The tide had come in", [
  {
    cam: { x: 1250, y: 560, z: 0.95 },
    to: { x: 1250, y: 540, z: 0.6 },
    shake: 8,
    overlay: () => <NobodyToldMe at={10} />,
    draw: ({ d }) => (<Flooding d={d} from={990} to={960}><K x={front(FIRST) - 60} y={1000} expr="shocked" pose="cheer" /></Flooding>),
  },
]);
setShots("He spent the rest of that night shivering", [
  {
    cam: { x: 1950, y: 600, z: 1.3 },
    draw: () => {
      const f = useCurrentFrame();
      return (<><Island night tide={0.85} /><Boulder x={1950} y={1000} s={1.1} /><K x={1950 + Math.sin(f * 1.3) * 3} y={880} scale={1.0} expr="sad" pose="sit" facing="left" /></>);
    },
  },
]);
setShots("Here's what nobody told him.", [
  { cam: { x: 1350, y: 700, z: 1.4 }, label: "THE SEAWEED LINE", draw: () => (<><Island tide={0.1} /><ellipse cx={ISLE.highTide} cy={900} rx={130} ry={240} fill="#ffcf5a" opacity={0.35} /><K x={ISLE.highTide + 230} expr="determined" pose="point" facing="left" /></>) },
  { cam: { x: 1500, y: 560, z: 0.8 }, label: "BUILD ABOVE IT", draw: () => (<><Island tide={0.1} /><Shelter x={CAMP} y={980} /><K x={front(CAMP) - 120} expr="happy" pose="thumbsup" /></>) },
]);
setShots("So the next morning, he rebuilt", [
  {
    cam: { x: 1650, y: 560, z: 0.95 },
    draw: ({ d }) => {
      const f = useCurrentFrame();
      return (<><Island tide={0.2} /><Shelter x={CAMP} y={980} build={interpolate(f, [0, d * 0.8], [0, 1])} /><K x={front(CAMP) - 120} expr="determined" pose="type" /></>);
    },
  },
]);
setShots("He also made a bed of dry leaves", [
  { cam: { x: CAMP - 80, y: 760, z: 1.5 }, label: "INSULATE FROM THE GROUND", draw: () => (<><Island night tide={0.2} /><Shelter x={CAMP} y={980} /><K x={CAMP + 230} y={975} scale={1.0} expr="asleep" pose="sleep" /></>) },
]);
setShots("When the first rain came", [
  { cam: { x: 1500, y: 540, z: 0.9 }, label: "CATCH THE RAIN", draw: ({ d }) => (<><Island stormy /><Shelter x={CAMP} y={980} /><K x={front(CAMP) - 150} expr="happy" pose="cheer" /><Bucket x={front(CAMP) - 380} y={1000} dur={d} /></>) },
]);

/* ---------- long static shots split into several, for movement and variety ---------- */
const Tinder: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(1650 990)">
      <ellipse cx={0} cy={0} rx={130} ry={26} fill="#00000022" />
      {Array.from({ length: 26 }).map((_, k) => (
        <path key={k} d={`M ${-90 + (k * 37) % 180} ${-4 - (k % 5) * 10} q ${20 - (k % 3) * 20} -26 ${40 - (k % 4) * 18} -6`} fill="none" stroke={k % 3 ? "#c9a66b" : "#a47148"} strokeWidth={6} strokeLinecap="round" />
      ))}
      <circle cx={0} cy={-30} r={10 + Math.sin(f / 3) * 3} fill="#ffb703" />
      <circle cx={0} cy={-30} r={22 + Math.sin(f / 4) * 4} fill="#fb8500" opacity={0.35} />
      {[0, 1, 2, 3].map((k) => {
        const p = ((f * 0.7 + k * 20) % 80) / 80;
        return <circle key={k} cx={Math.sin(f / 9 + k) * 14 + p * 20} cy={-50 - p * 220} r={10 + p * 30} fill="#ced4da" opacity={0.7 * (1 - p)} />;
      })}
    </g>
  );
};
const RecapIcons: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const items = ["SHELTER", "WATER", "FIRE", "FOOD", "SIGNAL"];
  return (
    <g>
      {items.map((name, i) => {
        const at = 6 + (i * d * 0.7) / items.length;
        const p = Math.max(0, Math.min(1, (f - at) / 12));
        const x = 560 + i * 320;
        return (
          <g key={name} transform={`translate(${x} 470) scale(${p})`}>
            <circle r={130} fill="#ffffff12" stroke="#ffcf5a" strokeWidth={6} />
            {i === 0 && <g transform="translate(20 70) scale(0.3)"><Shelter x={0} y={0} build={1} /></g>}
            {i === 1 && <path d="M 0 -95 Q 70 0 0 70 Q -70 0 0 -95 Z" fill="#4cc9f0" stroke="#0d1124" strokeWidth={6} transform="translate(0 10)" />}
            {i === 2 && <g transform="translate(0 70) scale(0.9)"><Campfire x={0} y={0} /></g>}
            {i === 3 && <g transform="scale(1.6)"><Fish i={0} t={f} /></g>}
            {i === 4 && <text x={0} y={30} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={84} fill="#e9ecef" stroke="#0d1124" strokeWidth={6} paintOrder="stroke">SOS</text>}
            <text x={0} y={200} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={40} fill="#fff">{`${i + 1}. ${name}`}</text>
          </g>
        );
      })}
    </g>
  );
};

setShots("Why shelter first?", [
  { cam: { x: 1250, y: 480, z: 1.6 }, label: "HYPOTHERMIA", draw: () => { const f = useCurrentFrame(); return (<><Island night stormy /><K x={1250 + Math.sin(f * 1.4) * 3} expr="tired" pose="slump" /></>); } },
  { cam: { x: 1300, y: 560, z: 0.85 }, draw: () => { const f = useCurrentFrame(); return (<><Island night stormy /><K x={1300 + Math.sin(f * 1.4) * 3} y={985} expr="sad" pose="sit" /></>); } },
]);
setShots("On dry days with no rain", [
  { cam: { x: 1700, y: 560, z: 0.95 }, label: "SOLAR STILL", draw: () => (<><Island /><SolarStill x={1600} y={960} /><K x={2010} expr="determined" pose="point" facing="left" /></>) },
  { cam: { x: 1600, y: 820, z: 2.2 }, draw: () => (<><Island /><SolarStill x={1600} y={960} /></>) },
  { cam: { x: 1550, y: 500, z: 1.7 }, draw: () => (<><Island /><K x={1550} expr="happy" pose="think"><Cup x={86} y={-318} s={0.32} /></K></>) },
]);
setShots("He learned that the secret isn't strength", [
  { cam: { x: 1600, y: 560, z: 1.2 }, label: "DRY TINDER", draw: () => (<><Island /><Coconut x={1400} y={960} s={0.8} /><K x={1750} expr="determined" pose="present" facing="left" /></>) },
  { cam: { x: 1650, y: 880, z: 2.6 }, draw: () => (<><Island /><Tinder /></>) },
  { cam: { x: 1760, y: 800, z: 1.5 }, draw: () => (<><Island /><Tinder /><K x={1860} y={995} scale={1.0} expr="determined" pose="sit" facing="left" /></>) },
]);
setShots("And he cooked every fish", [
  { cam: { x: 1660, y: 800, z: 2.4 }, label: "COOK IT THROUGH", draw: () => <Roast /> },
  { cam: { x: 1560, y: 600, z: 1.2 }, draw: () => <Roast /> },
]);
setShots("Survival experts say mindset matters", [
  { cam: { x: 1980, y: 540, z: 1.4 }, draw: () => (<><Island /><Tally x={2018} y={600} n={10} /><K x={1860} expr="determined" pose="type" /></>) },
  { cam: { x: 1200, y: 600, z: 1 }, draw: () => <TrapTopDown tide={0} enter={1} basket /> },
  { cam: { x: 1250, y: 520, z: 1.0 }, label: "MINDSET MATTERS", draw: () => (<><Island sunset tide={0.2} /><K x={1250} expr="happy" pose="cheer" /></>) },
]);
setShots("Back home, he was thinner", [
  {
    cam: { x: 1250, y: 520, z: 1.2 },
    draw: () => (<><Island sunset tide={0.4} /><Ship x={1150} y={720} s={3.2} /><K x={1500} y={722} scale={0.75} expr="happy" pose="wave" facing="left" /></>),
  },
]);
setShots("Kai survived because", [
  { cam: { x: 1200, y: 540, z: 1 }, bg: DARK, draw: ({ d }) => (<Dark><RecapIcons d={d} /></Dark>) },
]);

/* ---------- detail pass: rain bottle, coconut drinking, camera tilt up to the coconuts ---------- */
setShots("When the first rain came", [
  { cam: { x: 1500, y: 540, z: 0.9 }, label: "CATCH THE RAIN", draw: () => (<><Island stormy /><Shelter x={CAMP} y={980} /><K x={front(CAMP) - 150} expr="happy" pose="cheer" /><RainBottle x={front(CAMP) - 400} dur={300} /></>) },
  { cam: { x: front(CAMP) - 400, y: 760, z: 2.3 }, draw: ({ d }) => (<><Island stormy /><RainBottle x={front(CAMP) - 400} dur={d + 200} /></>) },
]);
setShots("So he looked up instead.", [
  { cam: { x: 1880, y: 560, z: 1.5 }, to: { x: 2080, y: 330, z: 1.8 }, draw: () => (<><Island /><K x={1880} expr="happy" pose="point" /></>) },
]);
setShots("Coconut water helped.", [
  { cam: { x: 1640, y: 560, z: 1.6 }, draw: () => (<><Island /><K x={1600} expr="happy" pose="think"><DrinkCoconut /></K></>) },
  { cam: { x: 1620, y: 560, z: 1.3 }, label: "IN MODERATION", draw: () => (<><Island /><K x={1600} expr="worried" pose="slump" /><Coconut x={1820} y={990} s={0.7} open /></>) },
]);

setShots("Fire was the hardest part.", [
  { cam: { x: 1250, y: 680, z: 1.15 }, label: "HARDER THAN IT LOOKS", draw: () => (<><Island seaweedLine={false} /><K x={1150} y={995} scale={1.1} expr="tired" pose="drill" /><HandDrill x={1150 + 206} y={1000} /><Sweat x={1220} y={600} /></>) },
  { cam: { x: 1300, y: 820, z: 2.1 }, draw: () => (<><Island seaweedLine={false} /><K x={1150} y={995} scale={1.1} expr="determined" pose="drill" /><HandDrill x={1150 + 206} y={1000} /></>) },
]);

/* ---------- realism pass ---------- */
setShots("Day one. Kai woke up", [
  { cam: { x: 1120, y: 760, z: 1.3 }, to: { x: 1300, y: 560, z: 0.75 }, draw: () => (<><Island tide={0.25} /><K x={1250} y={1010} scale={1.1} expr="tired" pose="sleep" /></>) },
]);

/* ---------- framing pass: close-ups only for small details (drinking, bottle, tinder, roast);
   every action and gesture is framed full body, feet clear of the captions ---------- */
/** Camera that keeps a standing actor (feet at y=1000) fully in frame above the captions. */
const full = (x: number, z: number, feet = 1000) => ({ x, y: Math.round(feet + (0.14 * 1080) / z + 10 - 540 / z), z });

/** Small wooden boat rocking in the storm, then capsizing with Kai in it. */
const Capsize: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [d * 0.6, d * 0.85], [0, -150], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rock = Math.sin(f / 9) * 10 * (flip === 0 ? 1 : 0.3);
  const bob = Math.sin(f / 13) * 14;
  const splash = interpolate(f, [d * 0.72, d * 1.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Island stormy tide={0.4} />
      <g transform={`translate(560 ${760 + bob}) rotate(${rock + flip})`}>
        {flip > -70 && <g transform="translate(0 -18) scale(0.55)"><PersonFigureKai /></g>}
        <path d="M -170 -40 L 170 -40 Q 150 40 90 50 L -100 50 Q -160 40 -170 -40 Z" fill="#a47148" stroke="#1b1b1b" strokeWidth={7} strokeLinejoin="round" />
        <path d="M -150 -10 L 150 -10" stroke="#7f5539" strokeWidth={6} />
      </g>
      {splash > 0 &&
        Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={560 + Math.cos(i * 0.63) * 160 * splash} cy={760 - Math.sin((i * 0.63) % Math.PI) * 150 * Math.sin(splash * Math.PI)} r={10 + (i % 3) * 5} fill="#e0fbfc" opacity={1 - splash} />
        ))}
      <FloodFront level={790} toX={1000} />
    </>
  );
};
const PersonFigureKai: React.FC = () => <Actor who="leo" look="headphones" x={0} y={0} scale={1} expr="shocked" pose="sit" />;

/** Kai swimming toward the shore, water up to his chest. */
const Swim: React.FC<{ d: number }> = ({ d }) => (
  <>
    <Island stormy tide={0.4} />
    <K x={520} to={820} start={0} end={d} y={1000} scale={1.0} expr="tired" pose="cheer" />
    <FloodFront level={735} toX={1080} />
  </>
);

/** A tin can of water boiling over the campfire, on two stones. */
const BoilCan: React.FC<{ x: number; y?: number }> = ({ x, y = 980 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* two tall stones either side of the flames hold the can above the fire */}
      <path d="M -120 0 Q -126 -110 -84 -122 Q -50 -116 -48 0 Z" fill="#8d99ae" stroke="#1b1b1b" strokeWidth={5} />
      <path d="M 120 0 Q 126 -110 84 -122 Q 50 -116 48 0 Z" fill="#8d99ae" stroke="#1b1b1b" strokeWidth={5} />
      <g transform="translate(0 -118)">
        <rect x={-62} y={-110} width={124} height={110} rx={6} fill="#adb5bd" stroke="#1b1b1b" strokeWidth={6} />
        <path d="M -62 -80 L 62 -80 M -62 -40 L 62 -40" stroke="#868e96" strokeWidth={3} />
        <ellipse cx={0} cy={-110} rx={62} ry={14} fill="#48cae4" stroke="#1b1b1b" strokeWidth={5} />
        {[0, 1, 2, 3].map((k) => {
          const p = ((f * 1.2 + k * 11) % 44) / 44;
          return <circle key={k} cx={-36 + k * 24} cy={-110 - p * 8} r={4 + p * 5} fill="#e0fbfc" opacity={1 - p} />;
        })}
        {[0, 1, 2].map((k) => {
          const p = ((f * 0.8 + k * 26) % 78) / 78;
          return <path key={`st${k}`} d={`M ${-30 + k * 30} ${-130 - p * 140} q 16 -20 0 -40 q -16 -20 0 -40`} fill="none" stroke="#f8f9fa" strokeWidth={6} strokeLinecap="round" opacity={0.75 * (1 - p)} />;
        })}
      </g>
    </g>
  );
};

/** Kai sipping from his rain bottle (actor-relative, like DrinkCoconut). */
const SipBottle: React.FC = () => (
  <g transform="translate(50 -396) rotate(-55)">
    <rect x={-8} y={-24} width={16} height={26} rx={3} fill="#dee2e6" stroke="#1b1b1b" strokeWidth={3.5} />
    <rect x={-24} y={0} width={48} height={120} rx={14} fill="#e9f5fb" stroke="#1b1b1b" strokeWidth={5} />
    <rect x={-20} y={8} width={40} height={60} rx={10} fill="#48cae4" opacity={0.85} />
    <rect x={-24} y={70} width={48} height={20} fill="#e63946" stroke="#1b1b1b" strokeWidth={3} />
    <path d="M -12 18 L -12 104" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** The fire banked for the night: a mound of ash with embers glowing through. */
const Embers: React.FC<{ x: number; y?: number; cover: number }> = ({ x, y = 985, cover }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={0} rx={130} ry={24} fill="#00000033" />
      {[-60, -20, 20, 60].map((dx, k) => <line key={k} x1={dx - 30} y1={-6} x2={dx + 30} y2={-26} stroke="#3d2a1e" strokeWidth={14} strokeLinecap="round" />)}
      {Array.from({ length: 9 }).map((_, k) => (
        <circle key={k} cx={-70 + k * 18} cy={-20 - (k % 3) * 8} r={9} fill="#ff7b00" opacity={0.6 + 0.4 * Math.sin(f / 6 + k)} />
      ))}
      <ellipse cx={0} cy={-20} rx={170} ry={60} fill="#ff7b00" opacity={0.18 + 0.06 * Math.sin(f / 7)} />
      <path d={`M -120 0 Q -60 ${-20 - 60 * cover} 0 ${-26 - 70 * cover} Q 60 ${-20 - 60 * cover} 120 0 Z`} fill="#6c757d" stroke="#1b1b1b" strokeWidth={5} opacity={Math.min(1, cover * 1.4)} />
      {cover > 0.5 && [[-70, -14, -40, -40], [-20, -30, 10, -60], [30, -40, 70, -18]].map(([x1, y1, x2, y2], k) => <path key={`c${k}`} d={`M ${x1} ${y1} L ${(x1 + x2) / 2} ${(y1 + y2) / 2 + 8} L ${x2} ${y2}`} fill="none" stroke="#ff9e00" strokeWidth={5} strokeLinecap="round" opacity={0.55 + 0.45 * Math.sin(f / 8 + k * 2)} />)}
      {[0, 1].map((k) => {
        const p = ((f * 0.6 + k * 40) % 80) / 80;
        return <circle key={`sm${k}`} cx={Math.sin(f / 10 + k) * 10} cy={-80 - p * 160} r={8 + p * 18} fill="#ced4da" opacity={0.45 * (1 - p)} />;
      })}
    </g>
  );
};

/** A pile of fresh green leaves kept by the signal fire. */
export const LeafPile: React.FC<{ x: number; y?: number }> = ({ x, y = 990 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={130} ry={20} fill="#00000022" />
    {Array.from({ length: 11 }).map((_, k) => (
      <ellipse key={k} cx={-90 + (k * 53) % 180} cy={-14 - (k % 4) * 16} rx={46} ry={16} fill={k % 2 ? "#2d6a4f" : "#40916c"} stroke="#1b1b1b" strokeWidth={4} transform={`rotate(${(k * 37) % 60 - 30} ${-90 + (k * 53) % 180} ${-14 - (k % 4) * 16})`} />
    ))}
  </g>
);

/** Music notes drifting up from his headphones. */
const Notes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((k) => {
        const p = ((f * 0.7 + k * 30) % 90) / 90;
        return (
          <text key={k} x={90 + k * 24 + Math.sin(f / 10 + k) * 12} y={-470 - p * 160} fontSize={46} fontWeight={900} fill="#1d2550" opacity={Math.sin(p * Math.PI)}>
            {k % 2 ? "♫" : "♪"}
          </text>
        );
      })}
    </>
  );
};

/** Roast close-up: only the fish on its stick over the flames. */
const RoastClose: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Island night />
      <Campfire x={1650} y={980} />
      <line x1={1480} y1={700} x2={1700} y2={850} stroke="#7f5539" strokeWidth={9} strokeLinecap="round" />
      <g transform="translate(1690 832) rotate(60)">
        <Fish i={0} t={0} s={0.9} />
      </g>
      {[0, 1, 2].map((k) => {
        const p = ((f * 0.9 + k * 25) % 75) / 75;
        return <path key={k} d={`M ${1680 + k * 14} ${790 - p * 120} q 10 -14 0 -28`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7 * (1 - p)} strokeLinecap="round" />;
      })}
    </>
  );
};

/** Day marks scratched into the palm trunk: groups of five, stacked up the trunk. */
const TrunkTally: React.FC<{ n: number; x?: number; y?: number }> = ({ n, x = 2048, y = 740 }) => (
  <g>
    {Array.from({ length: Math.ceil(n / 5) }).map((_, g) => {
      const k = Math.min(5, n - g * 5);
      const gy = y - g * 30;
      return (
        <g key={g} transform={`translate(${x + Math.sin(g) * 2} ${gy})`}>
          {Array.from({ length: Math.min(4, k) }).map((_, i) => <line key={i} x1={-10 + i * 6} y1={-11} x2={-10 + i * 6} y2={9} stroke="#3d2a1e" strokeWidth={3} strokeLinecap="round" />)}
          {k === 5 && <line x1={-14} y1={6} x2={12} y2={-8} stroke="#3d2a1e" strokeWidth={3} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);

setShots("No phone signal.", [
  { cam: full(1180, 1.25), draw: () => (<><Island /><K x={1150} expr="worried" pose="phone" /><WBubble x={1380} y={390} lines={["No signal..."]} thought size={50} at={6} /></>) },
  { cam: { x: 900, y: 540, z: 0.55 }, to: { x: 1700, y: 540, z: 0.55 }, draw: () => (<><Island /><K x={1150} expr="worried" scale={0.9} /></>) },
]);
setShots("His headphones still worked.", [
  { cam: { x: 1150, y: 440, z: 2.4 }, draw: () => (<><Island /><K x={1150} expr="tired"><Notes /></K></>) },
]);
setShots("The boat trip was supposed", [
  { w: 1.3, cam: { x: 760, y: 600, z: 1.1 }, shake: 8, draw: ({ d }) => <Capsize d={d} /> },
  { cam: { x: 700, y: 640, z: 1.3 }, to: { x: 820, y: 640, z: 1.3 }, shake: 4, draw: ({ d }) => <Swim d={d} /> },
]);
setShots("Now he was hungry", [
  { cam: full(1270, 1.25), draw: () => (<><Island /><K x={1250} expr="worried" pose="think" /><WBubble x={1470} y={390} lines={["Food first?"]} thought size={50} at={6} /></>) },
]);
setShots("Why shelter first?", [
  { cam: full(1250, 1.25), label: "HYPOTHERMIA", draw: () => { const f = useCurrentFrame(); return (<><Island night stormy /><K x={1250 + Math.sin(f * 1.4) * 3} expr="tired" pose="slump" /></>); } },
  { cam: { x: 1300, y: 560, z: 0.85 }, draw: () => { const f = useCurrentFrame(); return (<><Island night stormy /><K x={1300 + Math.sin(f * 1.4) * 3} y={985} expr="sad" pose="sit" /></>); } },
]);
setShots("It looked perfect.", [
  { cam: { x: 1150, y: 560, z: 0.8 }, draw: () => (<><Island sunset tide={0.15} /><Shelter x={FIRST} y={980} /><K x={front(FIRST) + 110} y={975} scale={1.0} expr="happy" pose="sit" facing="left" /></>) },
  { cam: { x: 1200, y: 760, z: 1.25 }, draw: () => (<><Island sunset tide={0.15} /><Shelter x={FIRST} y={980} /><K x={front(FIRST) + 110} y={975} scale={1.0} expr="happy" pose="sit" facing="left" /></>) },
]);
setShots("At two in the morning", [
  { w: 1.4, cam: { x: 1350, y: 600, z: 1.1 }, to: { x: 1300, y: 580, z: 0.8 }, label: "2:00 AM", draw: ({ d }) => (<Flooding d={d} from={1150} to={1010}><K x={FIRST + 80} y={985} scale={1.0} expr="asleep" pose="sleep" /></Flooding>) },
  { cam: { x: front(FIRST) + 150, y: 800, z: 1.5 }, shake: 12, draw: ({ d }) => (<Flooding d={d} from={1005} to={990}><K x={front(FIRST) + 110} y={985} scale={1.0} expr="shocked" pose="sit" facing="left" /></Flooding>) },
]);
setShots("He spent the rest of that night shivering", [
  {
    cam: { x: 1950, y: 690, z: 1.25 },
    draw: () => {
      const f = useCurrentFrame();
      return (<><Island night tide={0.85} /><Boulder x={1950} y={1000} s={1.1} /><K x={1950 + Math.sin(f * 1.3) * 3} y={880} scale={1.0} expr="sad" pose="sit" facing="left" /></>);
    },
  },
]);
setShots("Here's what nobody told him.", [
  { cam: full(1400, 1.2), label: "THE SEAWEED LINE", draw: () => (<><Island tide={0.1} /><ellipse cx={ISLE.highTide} cy={900} rx={130} ry={240} fill="#ffcf5a" opacity={0.35} /><K x={ISLE.highTide + 230} expr="determined" pose="point" facing="left" /></>) },
  { cam: { x: 1500, y: 560, z: 0.8 }, label: "BUILD ABOVE IT", draw: () => (<><Island tide={0.1} /><Shelter x={CAMP} y={980} /><K x={front(CAMP) - 120} expr="happy" pose="thumbsup" /></>) },
]);
setShots("Next, water.", [
  { cam: full(1020, 1.2), label: "NEVER DRINK SEAWATER", draw: () => (<><Island tide={0.3} /><K x={1050} expr="worried" pose="think" /></>) },
]);
setShots("So he looked up instead.", [
  { cam: full(1900, 1.15), to: { x: 2060, y: 380, z: 1.5 }, draw: () => (<><Island /><K x={1880} expr="happy" pose="point" /></>) },
]);
setShots("Coconut water helped.", [
  { cam: { x: 1640, y: 560, z: 1.6 }, draw: () => (<><Island /><K x={1600} expr="happy" pose="think"><DrinkCoconut /></K></>) },
  { cam: full(1660, 1.2), label: "IN MODERATION", draw: () => (<><Island /><K x={1600} expr="worried" pose="slump" /><Coconut x={1820} y={990} s={0.7} open /></>) },
]);
setShots("Rainwater became his safest drink.", [
  { cam: full(1560, 1.15), draw: () => (<><Island night /><Campfire x={1650} y={980} /><BoilCan x={1650} /><K x={1400} expr="determined" pose="present" /></>) },
]);
setShots("And he sipped water throughout the day", [
  { cam: { x: 1700, y: 480, z: 1.6 }, label: "SIP, DON'T WAIT", draw: () => (<><Island /><K x={1700} expr="happy" pose="think"><SipBottle /></K></>) },
]);
setShots("Fire was the hardest part.", [
  { cam: { x: 1250, y: 680, z: 1.15 }, label: "HARDER THAN IT LOOKS", draw: () => (<><Island seaweedLine={false} /><K x={1150} y={995} scale={1.1} expr="tired" pose="drill" /><HandDrill x={1150 + 206} y={1000} smoke={false} /><Sweat x={1220} y={600} /></>) },
  { cam: { x: 1290, y: 790, z: 1.5 }, draw: () => (<><Island seaweedLine={false} /><K x={1150} y={995} scale={1.1} expr="determined" pose="drill" /><HandDrill x={1150 + 206} y={1000} smoke={false} /><Sweat x={1220} y={600} /></>) },
]);
setShots("He learned that the secret isn't strength", [
  { cam: full(1600, 1.2), label: "DRY TINDER", draw: () => (<><Island /><Coconut x={1400} y={960} s={0.8} /><K x={1750} expr="determined" pose="present" facing="left" /></>) },
  { cam: { x: 1650, y: 880, z: 2.6 }, draw: () => (<><Island /><Tinder /></>) },
  { cam: { x: 1760, y: 800, z: 1.35 }, draw: () => (<><Island /><Tinder /><K x={1860} y={995} scale={1.0} expr="determined" pose="sit" facing="left" /></>) },
]);
setShots("It took Kai three days", [
  { cam: { x: 1420, y: 690, z: 1.15 }, draw: () => (<><Island seaweedLine={false} /><K x={1300} y={995} scale={1.1} expr="tired" pose="drill" /><HandDrill x={1300 + 206} y={1000} smoke={false} /><Sweat x={1370} y={600} /><DayCounter x={1850} y={390} day={3} /></>) },
  { cam: { x: 1440, y: 790, z: 1.5 }, draw: () => (<><Island seaweedLine={false} /><K x={1300} y={995} scale={1.1} expr="shocked" pose="drill" /><HandDrill x={1300 + 206} y={1000} /></>) },
]);
setShots("So he never let it die again.", [
  { cam: { x: 1560, y: 760, z: 1.3 }, label: "KEEP THE EMBERS", draw: ({ d }) => { const f = useCurrentFrame(); return (<><Island night /><Embers x={1650} cover={interpolate(f, [d * 0.15, d * 0.75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} /><K x={1475} y={990} scale={1.0} expr="happy" pose="drill" /></>); } },
]);
setShots("Now, finally, food.", [
  { cam: { x: 800, y: 700, z: 1.15 }, draw: () => (<><Island tide={0} /><FishTrap x={600} tide={0} fish={2} /><K x={1050} expr="happy" pose="point" facing="left" /></>) },
]);
setShots("With fish, coconuts, and crabs", [
  { cam: full(1540, 1.15), draw: () => <Roast /> },
  { cam: full(2280, 1.0), label: "UNKNOWN PLANT? DON'T.", draw: () => (<><Island /><K x={2150} expr="determined" pose="shrug" /></>) },
]);
setShots("And he cooked every fish", [
  { cam: { x: 1700, y: 840, z: 2.4 }, label: "COOK IT THROUGH", draw: () => <RoastClose /> },
  { cam: full(1540, 1.15), draw: () => <Roast /> },
]);
setShots("By day thirty-five", [
  { cam: full(1500, 1.1), draw: () => (<><Island night /><Campfire x={1650} y={980} s={0.7} /><K x={1400} expr="sad" pose="slump" /><DayCounter x={1000} y={330} day={35} /></>) },
]);
setShots("He talked to himself", [
  { cam: full(1980, 1.2), draw: () => (<><Island /><TrunkTally n={35} /><K x={1915} expr="tired" pose="type" /></>) },
]);
setShots("Survival experts say mindset matters", [
  { cam: full(1980, 1.2), draw: () => (<><Island /><TrunkTally n={36} /><K x={1915} expr="determined" pose="type" /></>) },
  { cam: { x: 1200, y: 600, z: 1 }, draw: () => <TrapTopDown tide={0} enter={1} basket /> },
  { cam: full(1250, 1.0), label: "MINDSET MATTERS", draw: () => (<><Island sunset tide={0.2} /><K x={1250} expr="happy" pose="cheer" /></>) },
]);
setShots("Then, one morning, he saw a ship", [
  { cam: { x: 600, y: 520, z: 1.6 }, draw: () => (<><Island /><Ship x={500} s={0.5} /></>) },
  { cam: { x: 1200, y: 600, z: 1.5 }, draw: () => (<><Island /><K x={1200} expr="shocked" /></>) },
]);
setShots("So Kai stopped waiting", [
  { cam: full(1320, 1.2), label: "SIGNAL", draw: () => (<><Island /><K x={1300} expr="determined" pose="point" /></>) },
]);
setShots("And he kept a pile of green leaves", [
  { cam: { x: 1640, y: 560, z: 0.8 }, label: "GREEN LEAVES = SMOKE", draw: () => (<><Island /><Campfire x={1550} y={980} smoke s={1.3} /><LeafPile x={1800} /><K x={2000} expr="determined" pose="present" facing="left" /></>) },
]);
setShots("He was going home.", [
  { cam: full(1200, 1.2), draw: () => (<><Island /><K x={1200} expr="happy" pose="cheer" /></>) },
]);

/* ---------- logic pass: everything Kai uses must be something a castaway could really have ---------- */

/** Bundle of sticks on his shoulder and a palm frond dragged behind him (actor-relative, he walks left). */
const Carry: React.FC = () => (
  <g>
    {[0, 1, 2, 3].map((k) => <line key={k} x1={-190} y1={-222 - k * 9} x2={170} y2={-250 - k * 9} stroke={k % 2 ? "#8d6e63" : "#a47148"} strokeWidth={11} strokeLinecap="round" />)}
    <path d="M 70 -190 Q 200 -120 330 -10" fill="none" stroke="#6a994e" strokeWidth={9} strokeLinecap="round" />
    {Array.from({ length: 9 }).map((_, k) => {
      const t = 0.15 + k * 0.1;
      const x = 70 + 260 * t;
      const y = -190 + 180 * t;
      return <path key={k} d={`M ${x} ${y} q ${-30} ${40} ${-10} ${80} M ${x} ${y} q ${40} ${0} ${70} ${30}`} fill="none" stroke="#57cc99" strokeWidth={8} strokeLinecap="round" />;
    })}
  </g>
);

/** A thick bed of dry leaves on the shelter floor. */
const LeafBed: React.FC<{ x: number; w?: number; y?: number }> = ({ x, w = 460, y = 990 }) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2 + 20} ry={26} fill="#00000022" />
    {Array.from({ length: 22 }).map((_, k) => {
      const cx = x - w / 2 + ((k * 89) % w);
      const cy = y - 8 - (k % 3) * 9;
      return <ellipse key={k} cx={cx} cy={cy} rx={34} ry={11} fill={["#c9a66b", "#a47148", "#d4a373"][k % 3]} stroke="#1b1b1b" strokeWidth={3} transform={`rotate(${(k * 41) % 50 - 25} ${cx} ${cy})`} />;
    })}
  </g>
);

/** Half a coconut shell used as a cup, tipped to Kai's mouth (actor-relative). */
const ShellCup: React.FC = () => (
  <g transform="translate(58 -380) rotate(-35)">
    <path d="M -48 -10 Q -46 50 0 54 Q 46 50 48 -10 Z" fill="#7f5539" stroke="#1b1b1b" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -30 10 Q -26 36 -6 42" fill="none" stroke="#5c4033" strokeWidth={4} strokeLinecap="round" />
    <ellipse cx={0} cy={-10} rx={48} ry={13} fill="#f8f9fa" stroke="#1b1b1b" strokeWidth={4} />
    <ellipse cx={0} cy={-8} rx={38} ry={8} fill="#90e0ef" />
  </g>
);

/**
 * A real solar still: a pit dug in damp sand with seawater in the bottom, a coconut-shell cup in the
 * middle, a washed-up plastic sheet over the top held down with sand, and one small stone in the centre
 * so the sheet sags into a V. Fresh water condenses under the sheet, runs down to the low point and drips
 * into the cup.
 */
const RealStill: React.FC<{ x: number; y?: number; label?: boolean }> = ({ x, y = 960, label = true }) => {
  const f = useCurrentFrame();
  const sheet = (t: number, side: number) => ({ x: side * 300 * (1 - t), y: -6 + t * 52 });
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* heat shimmer */}
      {[-140, 0, 140].map((dx, k) => (
        <path key={k} d={`M ${dx} -40 q 12 -20 0 -40 q -12 -20 0 -40`} fill="none" stroke="#ffffffaa" strokeWidth={5} strokeLinecap="round" transform={`translate(0 ${-((f * 0.8 + k * 20) % 60)})`} opacity={0.7} />
      ))}
      <path d="M -300 0 Q 0 260 300 0 Z" fill="#c9a66b" stroke="#1b1b1b" strokeWidth={5} />
      <path d="M -180 88 Q 0 230 180 88 Z" fill="#219ebc" stroke="#1b1b1b" strokeWidth={4} />
      {label && <text x={0} y={150} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={30} fill="#fff">SEAWATER</text>}
      {/* coconut-shell cup on a little sand mound in the middle */}
      <path d="M -50 70 Q -46 112 0 114 Q 46 112 50 70 Z" fill="#7f5539" stroke="#1b1b1b" strokeWidth={5} />
      <ellipse cx={0} cy={70} rx={50} ry={12} fill="#f8f9fa" stroke="#1b1b1b" strokeWidth={4} />
      <ellipse cx={0} cy={72} rx={40} ry={7} fill="#90e0ef" />
      {/* plastic sheet sagging to a V under the centre stone */}
      <path d="M -330 -6 L 0 46 L 330 -6" fill="none" stroke="#e9f5fb" strokeWidth={10} strokeLinejoin="round" opacity={0.9} />
      <path d="M -330 -6 L 0 46 L 330 -6" fill="none" stroke="#1b1b1b" strokeWidth={3} strokeLinejoin="round" />
      <ellipse cx={0} cy={36} rx={22} ry={14} fill="#8d99ae" stroke="#1b1b1b" strokeWidth={4} />
      {/* sand and stones holding the sheet's edges down */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={`M ${side * 360} 4 Q ${side * 310} -40 ${side * 260} 4 Z`} fill="#e9c46a" stroke="#1b1b1b" strokeWidth={4} />
          <ellipse cx={side * 318} cy={-18} rx={24} ry={16} fill="#8d99ae" stroke="#1b1b1b" strokeWidth={4} />
        </g>
      ))}
      {/* droplets run down the underside of the sheet to the low point, then drip into the cup */}
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ((f * 0.7 + i * 23) % 100) / 100;
        const pt = sheet(Math.min(1, p * 1.25), i % 2 ? 1 : -1);
        return <circle key={i} cx={pt.x} cy={pt.y + 8} r={7} fill="#90e0ef" stroke="#1b1b1b" strokeWidth={2} />;
      })}
      {[0, 1].map((i) => {
        const p = ((f * 1.2 + i * 35) % 70) / 70;
        return <ellipse key={`d${i}`} cx={0} cy={54 + p * 16} rx={6} ry={8} fill="#90e0ef" opacity={1 - p * 0.6} />;
      })}
    </g>
  );
};

/** Natural rocks at the waterline with little pools left by the falling tide (before any wall is built). */
const RockPools: React.FC = () => {
  const f = useCurrentFrame();
  const rocks = [[470, 990, 70], [600, 1010, 55], [720, 985, 80], [860, 1005, 60], [540, 950, 45], [800, 945, 50]];
  return (
    <g>
      {[[540, 1000, 70], [790, 995, 75]].map(([x, y, r], k) => (
        <g key={`p${k}`}>
          <ellipse cx={x} cy={y} rx={r} ry={22} fill="#48cae4" stroke="#1b1b1b" strokeWidth={4} />
          <g transform={`translate(${x - 14 + Math.sin(f / 20 + k) * 18} ${y - 4}) scale(${k ? -0.35 : 0.35} 0.35)`}><Fish i={k} t={f} /></g>
        </g>
      ))}
      {rocks.map(([x, y, r], k) => (
        <path key={k} d={`M ${x - r} ${y} Q ${x - r} ${y - r * 0.9} ${x - r * 0.2} ${y - r} Q ${x + r * 0.8} ${y - r * 0.95} ${x + r} ${y} Z`} fill={k % 2 ? "#6c757d" : "#5c677d"} stroke="#1b1b1b" strokeWidth={5} strokeLinejoin="round" />
      ))}
    </g>
  );
};

/** A bush with unknown berries: tempting, but he leaves it alone. */
const BerryBush: React.FC<{ x: number; y?: number }> = ({ x, y = 1000 }) => (
  <g transform={`translate(${x} ${y})`}>
    {[[-60, -70, 80], [40, -90, 90], [0, -150, 80], [90, -40, 60], [-100, -30, 55]].map(([cx, cy, r], k) => (
      <circle key={k} cx={cx} cy={cy} r={r} fill={k % 2 ? "#2d6a4f" : "#40916c"} stroke="#1b1b1b" strokeWidth={5} />
    ))}
    {Array.from({ length: 14 }).map((_, k) => (
      <circle key={`b${k}`} cx={-110 + ((k * 61) % 220)} cy={-30 - ((k * 37) % 170)} r={11} fill={k % 3 ? "#9d0208" : "#7b2cbf"} stroke="#1b1b1b" strokeWidth={3} />
    ))}
  </g>
);

/** A sharp shell held in his pointing hand, for scratching marks (actor-relative). */
const ScratchShell: React.FC = () => <ellipse cx={176} cy={-366} rx={14} ry={10} fill="#f1faee" stroke="#1b1b1b" strokeWidth={3} />;

setShots("Day one. Kai woke up", [
  { cam: { x: 1120, y: 760, z: 1.3 }, to: { x: 1300, y: 560, z: 0.75 }, draw: () => (<><Island tide={0.25} /><K x={1250} y={1010} scale={1.1} expr="tired" pose="sleep" /></>) },
]);
setShots("His headphones still worked.", [{ cam: { x: 1150, y: 440, z: 2.4 }, draw: () => (<><Island /><K x={1150} expr="tired" /></>) }]);
setShots("Most people in his position", [{ cam: wideIsle, label: "DAY 1", draw: () => (<><Island /><K x={1150} expr="neutral" pose="think" /></>) }]);
setShots("The boat trip was supposed", [
  { w: 1.3, cam: { x: 760, y: 600, z: 1.1 }, shake: 8, draw: ({ d }) => <Capsize d={d} /> },
  { cam: { x: 700, y: 640, z: 1.3 }, to: { x: 820, y: 640, z: 1.3 }, shake: 4, draw: ({ d }) => (<><Island stormy tide={0.4} /><K x={520} to={820} start={0} end={d} y={1000} scale={1.0} expr="tired" pose="swim" /><FloodFront level={720} toX={1080} /></>) },
]);
setShots("He found long sticks", [
  { cam: { x: 1350, y: 560, z: 0.95 }, draw: ({ d }) => (<><Island tide={0.1} /><K x={2100} to={front(FIRST) - 120} start={0} end={Math.round(d * 0.7)} expr="determined" pose="carry" facing="left" /></>) },
  {
    cam: { x: 1350, y: 560, z: 0.95 },
    draw: ({ d }) => {
      const f = useCurrentFrame();
      return (<><Island tide={0.1} /><Shelter x={FIRST} y={980} build={interpolate(f, [0, d * 0.8], [0, 1])} /><K x={front(FIRST) - 120} expr="happy" pose="type" /></>);
    },
  },
]);
setShots("He also made a bed of dry leaves", [
  { cam: { x: CAMP - 80, y: 760, z: 1.5 }, label: "INSULATE FROM THE GROUND", draw: () => (<><Island night tide={0.2} /><Shelter x={CAMP} y={980} /><LeafBed x={CAMP + 40} /><K x={CAMP + 230} y={968} scale={1.0} expr="asleep" pose="sleep" /></>) },
]);
setShots("Rainwater became his safest drink.", [
  { cam: full(1560, 1.15), draw: () => (<><Island night /><Campfire x={1650} y={980} /><BoilCan x={1650} /><K x={1400} expr="determined" pose="present" /></>) },
]);
setShots("On dry days with no rain", [
  { cam: { x: 1700, y: 600, z: 0.95 }, label: "SOLAR STILL", draw: () => (<><Island /><RealStill x={1560} y={905} /><K x={2050} expr="determined" pose="point" facing="left" /></>) },
  { cam: { x: 1560, y: 900, z: 2.0 }, draw: () => (<><Island /><RealStill x={1560} y={905} /></>) },
  { cam: { x: 1550, y: 500, z: 1.7 }, draw: () => (<><Island /><K x={1550} expr="happy" pose="think"><ShellCup /></K></>) },
]);
setShots("He learned that the secret isn't strength", [
  { cam: full(1600, 1.2), label: "DRY TINDER", draw: () => (<><Island /><Coconut x={1420} y={960} s={0.8} dry /><K x={1750} expr="determined" pose="present" facing="left" /></>) },
  { cam: { x: 1650, y: 880, z: 2.6 }, draw: () => (<><Island /><Tinder /></>) },
  { cam: { x: 1760, y: 800, z: 1.35 }, draw: () => (<><Island /><Tinder /><K x={1860} y={995} scale={1.0} expr="determined" pose="sit" facing="left" /></>) },
]);
setShots("Fire changed everything.", [
  { cam: { x: 1600, y: 540, z: 1.0 }, label: "FIRE = LIFE", draw: () => (<><Island night /><Shelter x={ISLE.camp + 560} y={980} /><Campfire x={1650} y={980} /><K x={1400} expr="happy" pose="cheer" /></>) },
]);
setShots("Now, finally, food.", [
  { cam: { x: 800, y: 700, z: 1.15 }, draw: () => (<><Island tide={0} /><RockPools /><K x={1050} expr="happy" pose="point" facing="left" /></>) },
]);
setShots("With fish, coconuts, and crabs", [
  { cam: full(1540, 1.15), draw: () => <Roast /> },
  { cam: full(2280, 1.0), label: "UNKNOWN PLANT? DON'T.", draw: () => (<><Island /><BerryBush x={2420} /><K x={2150} expr="determined" pose="shrug" /></>) },
]);
setShots("He talked to himself", [
  { cam: full(1960, 1.2), draw: () => (<><Island /><TrunkTally n={35} /><K x={1870} expr="tired" pose="point"><ScratchShell /></K></>) },
]);
setShots("Survival experts say mindset matters", [
  { cam: full(1960, 1.2), draw: () => (<><Island /><TrunkTally n={36} /><K x={1870} expr="determined" pose="point"><ScratchShell /></K></>) },
  { cam: { x: 1200, y: 600, z: 1 }, draw: () => <TrapTopDown tide={0} enter={1} basket /> },
  { cam: full(1250, 1.0), label: "MINDSET MATTERS", draw: () => (<><Island sunset tide={0.2} /><K x={1250} expr="happy" pose="cheer" /></>) },
]);
setShots("On day sixty, a fishing boat", [
  { cam: { x: 900, y: 540, z: 1.0 }, draw: () => (<><Island /><ThreeFires x={1550} y={980} /><Ship x={600} s={0.8} /><DayCounter x={1350} y={260} day={60} /></>) },
]);
setShots("He was going home.", [
  { cam: { x: 1050, y: 600, z: 1.0 }, draw: ({ d }) => { const f = useCurrentFrame(); return (<><Island /><Ship x={interpolate(f, [0, d], [520, 640])} y={600} s={1.5} /><K x={1300} expr="happy" pose="cheer" /></>); } },
]);
/** Back home: thinner and sunburned. */
const HomeKai: React.FC = () => (
  <g transform="translate(1300 1000) scale(0.86 1) translate(-1300 -1000)">
    <K x={1300} expr="tired" pose="slump" />
    <circle cx={1300} cy={1000 - 345 * 1.25 + 10} r={74} fill="#ff6b6b" opacity={0.22} />
  </g>
);
setShots("Back home, he was thinner", [
  { cam: full(1300, 1.0), draw: () => (<><Apartment /><HomeKai /></>) },
]);

/* ---------- storm at sea and the rescue, redrawn ---------- */

/** Height of one swell layer at x (open sea, framed for cam {x:960,y:540,z:1}). */
const swell = (x: number, f: number, base: number, amp: number, len: number, speed: number) =>
  base + Math.sin(x / len + f * speed) * amp + Math.sin(x / (len * 0.43) - f * speed * 1.7) * amp * 0.28;

const SwellLayer: React.FC<{ f: number; base: number; amp: number; len: number; speed: number; fill: string; foam?: boolean }> = ({ f, base, amp, len, speed, fill, foam }) => {
  let d = `M -300 1400 L -300 ${swell(-300, f, base, amp, len, speed)}`;
  for (let x = -300; x <= 2300; x += 20) d += ` L ${x} ${swell(x, f, base, amp, len, speed).toFixed(1)}`;
  d += " L 2300 1400 Z";
  // white caps where the swell peaks
  const caps: React.ReactNode[] = [];
  if (foam) {
    for (let x = -280; x <= 2280; x += 20) {
      const y = swell(x, f, base, amp, len, speed);
      if (y < swell(x - 20, f, base, amp, len, speed) && y < swell(x + 20, f, base, amp, len, speed)) {
        caps.push(<path key={x} d={`M ${x - 70} ${y + 14} Q ${x - 20} ${y - 18} ${x + 30} ${y + 4} Q ${x + 10} ${y - 4} ${x + 60} ${y + 16}`} fill="#e9f5fb" stroke="#1b1b1b" strokeWidth={3} />);
        for (let k = 0; k < 4; k++) caps.push(<circle key={`${x}-${k}`} cx={x - 30 + k * 22} cy={y - 12 - ((f * 2 + k * 9) % 30)} r={5} fill="#e9f5fb" opacity={1 - ((f * 2 + k * 9) % 30) / 30} />);
      }
    }
  }
  return (
    <g>
      <path d={d} fill={fill} stroke="#1b1b1b" strokeWidth={4} />
      {caps}
    </g>
  );
};

/** Open ocean in a storm: dark sky, rain, lightning, three layers of rolling swell. */
const StormSea: React.FC<{ f: number; children?: React.ReactNode; front?: React.ReactNode; island?: boolean; rough?: number }> = ({ f, children, front, island, rough = 1 }) => {
  const flash = f % 170 > 120 && f % 170 < 128;
  return (
    <>
      <defs>
        <linearGradient id="stormSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2030" />
          <stop offset="1" stopColor="#56607a" />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={2600} height={1000} fill="url(#stormSky)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={((i * 520 + f * 0.8) % 2600) - 300} cy={90 + (i % 2) * 70} rx={340} ry={90} fill="#2b2f3f" opacity={0.85} />
      ))}
      {flash && <path d="M 1380 40 L 1330 190 L 1380 190 L 1300 380" fill="none" stroke="#fff3b0" strokeWidth={10} strokeLinejoin="round" />}
      <rect x={-300} y={470} width={2600} height={900} fill="#2c3e50" />
      {island && (
        <g transform="translate(1620 486)">
          <path d="M -120 0 Q -60 -40 0 -44 Q 70 -40 130 0 Z" fill="#1f3b2d" />
          <path d="M -10 -40 Q 0 -80 6 -96 M 6 -96 q -30 4 -40 18 M 6 -96 q 30 0 40 16 M 6 -96 q -6 -20 -20 -26" fill="none" stroke="#1f3b2d" strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      <SwellLayer f={f} base={560} amp={18 * rough} len={90} speed={0.05} fill="#34495e" />
      <SwellLayer f={f} base={690} amp={38 * rough} len={150} speed={0.04} fill="#2f4a66" foam />
      {children}
      <SwellLayer f={f} base={900} amp={62 * rough} len={210} speed={0.035} fill="#1f3b57" foam />
      {front}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = ((i * 137 + f * 14) % 2400) - 200;
        const y = ((i * 251 + f * 26) % 1300) - 100;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#d0d7e5" strokeWidth={3} opacity={0.45} />;
      })}
      {flash && <rect x={-300} y={-300} width={2600} height={1800} fill="#fff" opacity={0.28} />}
    </>
  );
};

/** The small boat rides the middle swell, gets lifted by a big wave and flips. */
const Capsize2: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const rough = interpolate(f, [0, d * 0.6], [1, 1.9], { extrapolateRight: "clamp" });
  const flip = interpolate(f, [d * 0.62, d * 0.86], [0, -160], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bx = 820;
  const by = swell(bx, f, 690, 38 * rough, 150, 0.04);
  const slope = (swell(bx + 30, f, 690, 38 * rough, 150, 0.04) - swell(bx - 30, f, 690, 38 * rough, 150, 0.04)) / 60;
  const tilt = (Math.atan(slope) * 180) / Math.PI;
  const splash = interpolate(f, [d * 0.75, d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <StormSea
      f={f}
      rough={rough}
      front={
        splash > 0 ? (
          <>
            {Array.from({ length: 12 }).map((_, i) => (
              <circle key={i} cx={bx + Math.cos(i * 0.52) * 200 * splash} cy={by - Math.sin((i * 0.52) % Math.PI) * 170 * Math.sin(splash * Math.PI)} r={10 + (i % 3) * 6} fill="#e9f5fb" stroke="#1b1b1b" strokeWidth={2} opacity={1 - splash} />
            ))}
          </>
        ) : null
      }
    >
      <g transform={`translate(${bx} ${by - 6}) rotate(${tilt + flip})`}>
        {flip > -70 && <g transform="translate(0 -26)"><Actor who="leo" look="headphones" x={0} y={0} scale={0.6} expr="shocked" pose="sit" /></g>}
        <path d="M -170 -40 L 170 -40 Q 150 40 90 50 L -100 50 Q -160 40 -170 -40 Z" fill="#a47148" stroke="#1b1b1b" strokeWidth={7} strokeLinejoin="round" />
        <path d="M -150 -10 L 150 -10" stroke="#7f5539" strokeWidth={6} />
      </g>
    </StormSea>
  );
};

/** Kai swimming between swells, the island a dark shape far away. */
const Swim2: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const kx = interpolate(f, [0, d], [820, 1000]);
  const wy = swell(kx, f, 900, 62, 210, 0.035);
  return (
    <StormSea f={f} island>
      <K x={kx} y={wy + 150} scale={0.85} expr="tired" pose="swim" />
    </StormSea>
  );
};

/** A small fishing boat. view "side" faces right; view "bow" is coming straight at the camera. */
export const FishingBoat: React.FC<{ x: number; y?: number; s?: number; view?: "side" | "bow"; squash?: number; wave?: boolean }> = ({ x, y = 640, s = 1, view = "side", squash = 1, wave }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 18) * 4;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s * squash} ${s})`}>
      {view === "side" ? (
        <>
          <line x1={60} y1={-70} x2={60} y2={-330} stroke="#1b1b1b" strokeWidth={10} />
          <line x1={60} y1={-300} x2={240} y2={-160} stroke="#1b1b1b" strokeWidth={7} />
          <path d="M 240 -160 L 200 -70 L 280 -70 Z" fill="none" stroke="#6c757d" strokeWidth={4} />
          <path d="M 210 -140 L 270 -80 M 230 -150 L 260 -90 M 205 -110 L 275 -110" stroke="#6c757d" strokeWidth={3} />
          <rect x={-180} y={-190} width={150} height={120} rx={8} fill="#f8f9fa" stroke="#1b1b1b" strokeWidth={6} />
          {[0, 1, 2].map((k) => <rect key={k} x={-165 + k * 46} y={-170} width={34} height={34} rx={5} fill="#90e0ef" stroke="#1b1b1b" strokeWidth={4} />)}
          <rect x={-190} y={-206} width={170} height={20} rx={6} fill="#e63946" stroke="#1b1b1b" strokeWidth={5} />
          <path d="M -260 -70 L 300 -90 L 250 30 L -230 30 Z" fill="#1d4e89" stroke="#1b1b1b" strokeWidth={7} strokeLinejoin="round" />
          <path d="M -250 -52 L 292 -70" stroke="#f8f9fa" strokeWidth={8} />
          <path d="M -238 12 L 258 12 L 250 30 L -230 30 Z" fill="#c1121f" />
          {/* a crew member at the rail */}
          <g transform="translate(150 -78)"><Actor who="extraA" x={0} y={0} scale={0.32} expr="happy" pose={wave ? "wave" : "idle"} /></g>
        </>
      ) : (
        <>
          <line x1={0} y1={-70} x2={0} y2={-330} stroke="#1b1b1b" strokeWidth={10} />
          <rect x={-90} y={-200} width={180} height={130} rx={8} fill="#f8f9fa" stroke="#1b1b1b" strokeWidth={6} />
          {[0, 1, 2].map((k) => <rect key={k} x={-72 + k * 52} y={-178} width={40} height={36} rx={5} fill="#90e0ef" stroke="#1b1b1b" strokeWidth={4} />)}
          <rect x={-100} y={-216} width={200} height={20} rx={6} fill="#e63946" stroke="#1b1b1b" strokeWidth={5} />
          <g transform="translate(-130 -82)"><Actor who="extraA" x={0} y={0} scale={0.32} expr="happy" pose="wave" /></g>
          <path d="M -150 -70 L 150 -70 L 70 30 L -70 30 Z" fill="#1d4e89" stroke="#1b1b1b" strokeWidth={7} strokeLinejoin="round" />
          <path d="M 0 -70 L 0 30" stroke="#16416f" strokeWidth={5} />
          <path d="M -60 12 L 60 12 L 70 30 L -70 30 Z" fill="#c1121f" />
          {/* bow wave pushed out on both sides */}
          {[-1, 1].map((side) => (
            <path key={side} d={`M ${side * 60} 24 Q ${side * 150} ${10 + Math.sin(f / 5) * 6} ${side * 230} 34`} fill="none" stroke="#e9f5fb" strokeWidth={12} strokeLinecap="round" />
          ))}
        </>
      )}
      <ellipse cx={0} cy={30} rx={view === "side" ? 300 : 120} ry={10} fill="#e9f5fb" opacity={0.7} />
    </g>
  );
};

/** One signal fire that lights at `at` (0..1 of d), with thick white smoke once green leaves go on. */
export const SignalFire: React.FC<{ x: number; y?: number; lit: number; s?: number }> = ({ x, y = 990, lit, s = 0.8 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* unlit stack of wood with green leaves on top */}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -70 0 L 0 -90 L 70 0 Z" fill="#7f5539" stroke="#1b1b1b" strokeWidth={5} strokeLinejoin="round" />
        {[-40, 0, 40].map((dx, k) => <ellipse key={k} cx={dx} cy={-60 + Math.abs(dx) * 0.6} rx={34} ry={13} fill="#40916c" stroke="#1b1b1b" strokeWidth={3} opacity={1 - lit * 0.7} />)}
      </g>
      {lit > 0 && <g opacity={Math.min(1, lit * 3)}><Campfire x={x} y={y} s={s * Math.min(1, 0.4 + lit)} /></g>}
      {lit > 0.15 &&
        Array.from({ length: 9 }).map((_, i) => {
          const p = ((f * 0.55 + i * 15) % 135) / 135;
          return <circle key={i} cx={x + Math.sin(f / 15 + i) * 18 + p * 70} cy={y - 120 - p * 520} r={(26 + p * 60) * s} fill="#f1f3f5" stroke="#ced4da" strokeWidth={3} opacity={Math.min(1, (lit - 0.15) * 3) * 0.85 * (1 - p)} />;
        })}
    </g>
  );
};

export const FIRES = [2060, 2270, 2480];
export const fireSet = (lit: number[]) => (
  <>
    <SignalFire x={FIRES[0]} lit={lit[0]} />
    <SignalFire x={FIRES[2]} lit={lit[2]} />
    <SignalFire x={FIRES[1]} y={915} lit={lit[1]} />
  </>
);
/** Kai holding a burning torch (actor-relative, present pose). */
export const Torch: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* held low, the burning tip pushed into the wood */}
      <line x1={214} y1={-258} x2={300} y2={-96} stroke="#7f5539" strokeWidth={11} strokeLinecap="round" />
      <path d={`M 300 -96 Q ${276 + Math.sin(f / 3) * 6} -130 ${304 + Math.sin(f / 4) * 8} -170 Q 330 -126 300 -96 Z`} fill="#fb8500" stroke="#1b1b1b" strokeWidth={3} />
      <path d="M 300 -102 Q 292 -122 304 -140 Q 316 -122 300 -102 Z" fill="#ffd166" />
    </g>
  );
};

setShots("The boat trip was supposed", [
  { w: 1.3, cam: { x: 960, y: 540, z: 1.0 }, shake: 6, draw: ({ d }) => <Capsize2 d={d} /> },
  { cam: { x: 960, y: 600, z: 1.15 }, shake: 3, draw: ({ d }) => <Swim2 d={d} /> },
]);
setShots("He spelled SOS", [
  { cam: { x: 1550, y: 700, z: 0.8 }, label: "SOS", draw: ({ d }) => (<><Island /><SOS x={1490} y={880} dur={d} /><K x={2160} expr="determined" pose="present" facing="left" /></>) },
]);
setShots("Then he built three signal fires", [
  { cam: { x: 1900, y: 620, z: 0.85 }, label: "3 FIRES = HELP", draw: () => (<><Island /><SOS x={1490} y={880} done />{fireSet([0, 0, 0])}<K x={1900} expr="determined" pose="point" /></>) },
]);
setShots("And he kept a pile of green leaves", [
  { cam: { x: 2000, y: 560, z: 0.8 }, label: "GREEN LEAVES = SMOKE", draw: () => (<><Island /><SOS x={1490} y={880} done /><SignalFire x={2230} y={990} lit={1} s={1} /><LeafPile x={2470} /><K x={1940} expr="determined" pose="present" /></>) },
]);
setShots("On day sixty, a fishing boat", [
  { cam: { x: 1450, y: 560, z: 0.72 }, draw: ({ d }) => { const f = useCurrentFrame(); return (<><Island /><FishingBoat x={interpolate(f, [0, d], [250, 520])} y={600} s={0.55} /><SOS x={1490} y={880} done />{fireSet([0, 0, 0])}<K x={1900} expr="shocked" /><DayCounter x={760} y={300} day={60} /></>); } },
]);
setShots("Kai lit all three fires at once", [
  {
    cam: { x: 2120, y: 640, z: 0.95 },
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const lit = [0.1, 0.32, 0.54].map((a) => interpolate(f, [d * a, d * a + 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
      const kx = interpolate(f, [0, d * 0.1, d * 0.32, d * 0.54, d * 0.75], [1700, FIRES[0] - 300, FIRES[1] - 300, FIRES[2] - 300, 1860], { extrapolateRight: "clamp" });
      return (<><Island /><SOS x={1490} y={880} done />{fireSet(lit)}<K x={kx} expr="determined" pose="present"><Torch /></K></>);
    },
  },
  {
    cam: { x: 760, y: 560, z: 1.0 },
    draw: ({ d }) => {
      const f = useCurrentFrame();
      const turn = interpolate(f, [d * 0.15, d * 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const near = interpolate(f, [d * 0.45, d], [0.6, 1.15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const side = turn < 0.5;
      const squash = side ? 1 - turn * 2 : (turn - 0.5) * 2;
      return (<><Island />{side ? <FishingBoat x={700} y={620} s={0.6} squash={Math.max(0.02, squash)} /> : <FishingBoat x={760} y={interpolate(near, [0.6, 1.15], [620, 700])} s={near} view="bow" squash={Math.max(0.02, squash)} />}</>);
    },
  },
]);
setShots("The crew said later", [
  {
    cam: { x: 960, y: 540, z: 1.0 },
    draw: () => {
      const f = useCurrentFrame();
      return (
        <>
          <rect x={-300} y={-300} width={2600} height={800} fill="#bde0fe" />
          <rect x={-300} y={500} width={2600} height={900} fill="#0096c7" />
          {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${(i * 173) % 2000} ${560 + (i % 5) * 70} q 30 -10 60 0`} fill="none" stroke="#ffffff88" strokeWidth={4} />)}
          {/* the island, miles away, with three tall smoke columns */}
          <g transform="translate(1420 500)">
            <path d="M -170 0 Q -90 -46 0 -52 Q 100 -46 180 0 Z" fill="#2d6a4f" stroke="#1b1b1b" strokeWidth={4} />
            <path d="M -150 0 Q 0 -14 160 0" fill="none" stroke="#f1d08a" strokeWidth={8} />
            {[-40, 0, 40].map((dx, k) => (
              <g key={k}>
                {Array.from({ length: 8 }).map((_, i) => {
                  const p = ((f * 0.5 + i * 17 + k * 9) % 136) / 136;
                  return <circle key={i} cx={dx + p * 50 + Math.sin(f / 20 + i) * 6} cy={-50 - p * 330} r={10 + p * 26} fill="#f8f9fa" opacity={0.85 * (1 - p)} />;
                })}
              </g>
            ))}
          </g>
          {/* on deck: railing and a crew member pointing at the smoke */}
          <rect x={-300} y={930} width={2600} height={300} fill="#1d4e89" stroke="#1b1b1b" strokeWidth={6} />
          <line x1={-300} y1={860} x2={2300} y2={860} stroke="#adb5bd" strokeWidth={14} />
          {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 160} y1={860} x2={i * 160} y2={930} stroke="#adb5bd" strokeWidth={10} />)}
          <Actor who="extraA" x={560} y={1000} expr="shocked" pose="point" />
          <Actor who="extraB" x={300} y={1010} expr="happy" pose="think" />
        </>
      );
    },
  },
]);
/** Kai on deck under a blanket, the island falling behind. */
export const OnDeck: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const ix = interpolate(f, [0, d], [520, 360]);
  return (
    <>
      <rect x={-300} y={-300} width={2600} height={800} fill="#ffd6a5" />
      <circle cx={1500} cy={420} r={90} fill="#ffb703" opacity={0.85} />
      <rect x={-300} y={500} width={2600} height={900} fill="#5e8fb5" />
      <g transform={`translate(${ix} 500) scale(${interpolate(f, [0, d], [1, 0.8])})`}>
        <path d="M -150 0 Q -80 -40 0 -46 Q 90 -40 160 0 Z" fill="#2d6a4f" stroke="#1b1b1b" strokeWidth={4} />
        {[-30, 10, 50].map((dx, k) => <path key={k} d={`M ${dx} -46 q ${10 + k * 4} -60 ${-6} -130`} fill="none" stroke="#ffffffaa" strokeWidth={10} strokeLinecap="round" />)}
      </g>
      <rect x={-300} y={930} width={2600} height={300} fill="#1d4e89" stroke="#1b1b1b" strokeWidth={6} />
      <line x1={-300} y1={860} x2={2300} y2={860} stroke="#adb5bd" strokeWidth={14} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 160} y1={860} x2={i * 160} y2={930} stroke="#adb5bd" strokeWidth={10} />)}
      <K x={900} y={990} scale={1.15} expr="happy" pose="sit" />
      {/* grey blanket around his shoulders */}
      <path d="M 826 818 Q 900 790 974 818 L 1000 978 Q 900 998 800 978 Z" fill="#8d99ae" stroke="#1b1b1b" strokeWidth={6} strokeLinejoin="round" />
      <path d="M 900 806 L 900 990" stroke="#6c757d" strokeWidth={5} />
      <Actor who="extraA" x={1200} y={1000} expr="happy" pose="thumbsup" />
    </>
  );
};
setShots("He was going home.", [{ cam: { x: 960, y: 540, z: 1.0 }, draw: ({ d }) => <OnDeck d={d} /> }]);

export const EP04: ShortDef = { id: "ep04", lines: LINES, voice: voice as VoiceData, bg: "#48cae4", landscape: true };
export const Ep04Video: React.FC = () => (
  <AbsoluteFill>
    <ShortVideo def={EP04} />
  </AbsoluteFill>
);

/* ================= RELATED SHORT: the tidal fish trap ================= */
import trapVoice from "../../public/audio/s04-trap/voice.json";

const TRAP_LINES: Line[] = [
  {
    text: "This circle of rocks catches fish while you sleep.",
    shots: [{ cam: { x: 1200, y: 680, z: 1.6 }, to: { x: 1200, y: 700, z: 0.66 }, draw: () => <TrapTopDown tide={0} enter={1} basket /> }],
  },
  {
    text: "It's called a tidal fish trap, and people have used them for thousands of years.",
    shots: [{ cam: { x: 820, y: 880, z: 0.8 }, label: "TIDAL FISH TRAP", draw: () => (<><Island tide={0.1} /><FishTrap x={600} tide={0.1} fish={3} /><K x={1000} expr="happy" pose="point" facing="left" /></>) }],
  },
  {
    text: "Pile stones into a half circle in shallow water.",
    shots: [
      {
        cam: { x: 1200, y: 700, z: 0.66 },
        draw: ({ d }) => <TopBuild d={d} />,
      },
    ],
  },
  {
    text: "At high tide, the sea covers the wall, and fish swim in to feed.",
    shots: [
      {
        cam: { x: 1200, y: 600, z: 0.66 },
        label: "HIGH TIDE",
        draw: ({ d }) => <TopFlood d={d} />,
      },
    ],
  },
  {
    text: "When the tide goes out, the water drains through the gaps, and the fish stay behind.",
    shots: [
      {
        cam: { x: 1200, y: 700, z: 0.66 },
        label: "LOW TIDE",
        draw: ({ d }) => <TopDrain d={d} />,
      },
      { cam: { x: 820, y: 860, z: 1.0 }, draw: () => (<><Island tide={0} /><FishTrap x={600} tide={0} fish={4} /><K x={980} expr="happy" pose="cheer" facing="left" /></>) },
    ],
  },
  {
    text: "Many beaches get two high tides a day. That's two catches a day, without a fishing rod.",
    shots: [{ cam: { x: 1200, y: 700, z: 0.66 }, label: "2 CATCHES A DAY", draw: ({ d }) => <TopCycle d={d} cycles={2} /> }],
  },
  {
    text: "A food loop the ocean refills for you.",
    shots: [
      { cam: { x: 1560, y: 600, z: 1.25 }, draw: () => <Roast /> },
      { cam: { x: 1200, y: 700, z: 0.66 }, to: { x: 1200, y: 640, z: 1.6 }, draw: () => <TrapTopDown tide={0} enter={1} /> },
    ],
  },
];

export const S04_TRAP: ShortDef = { id: "s04-trap", lines: TRAP_LINES, voice: trapVoice as VoiceData, bg: "#48cae4" };
export const TrapShort: React.FC = () => <ShortVideo def={S04_TRAP} />;
