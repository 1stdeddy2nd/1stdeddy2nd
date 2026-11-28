/**
 * One test Short per channel niche:
 *  A3 (survival)  "Why can't you drink the ocean?"
 *  B1 (money)     "This coffee costs $172,000"
 *  C2 (how life works) "Why is the milk always at the back?"
 * Every one opens on its strongest image and ends on the frame it started with (loop).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import oceanVoice from "../../public/audio/a3-ocean/voice.json";
import coffeeVoice from "../../public/audio/b1-coffee/voice.json";
import milkVoice from "../../public/audio/c2-milk/voice.json";
import { Actor, Sweat, WBubble, SpeedLines } from "./kit";
import { ShortVideo, type Line, type ShortDef, type VoiceData } from "./engine";
import {
  Basket,
  HeldMilk,
  HoldHands,
  CAFE,
  Cafe,
  CountUp,
  Counter,
  Cup,
  DataBg,
  Glass,
  GrowthPanel,
  Jar,
  Kidneys,
  Milk,
  OCEAN,
  Ocean,
  PriceTag,
  Raft,
  Receipt,
  STORE,
  Store,
  Truck,
  WaterMeter,
  Bucket,
  Checkout,
  DizzyStars,
  LunchBox,
  Rain,
  ShoppingList,
  SolarStill,
  BackDock,
} from "./worlds";

/* ============ A3: Why can't you drink the ocean? ============ */
const R = OCEAN.raft;
const G = OCEAN.ground;
const OnRaft: React.FC<{ expr?: any; pose?: any; children?: React.ReactNode; sweat?: boolean }> = ({ expr = "tired", pose = "idle", children, sweat = true }) => (
  <>
    <Ocean />
    <Raft />
    <Actor who="leo" x={R} y={G} expr={expr} pose={pose}>
      {children}
    </Actor>
    {sweat && <Sweat x={R + 80} y={G - 520} />}
  </>
);

const oceanLines: Line[] = [
  {
    text: "Surrounded by water, dying of thirst.",
    shots: [{ cam: { x: R, y: G - 430, z: 2.3 }, to: { x: R, y: 560, z: 0.38 }, draw: () => <OnRaft /> }],
  },
  {
    text: "Why can't you just drink the ocean?",
    shots: [
      {
        cam: { x: R + 80, y: 560, z: 1.0 },
        label: "WHY NOT?",
        draw: () => (
          <OnRaft expr="worried" pose="think">
            <WBubble x={70} y={-560} lines={["Just drink it?"]} thought size={46} at={6} />
          </OnRaft>
        ),
      },
    ],
  },
  {
    text: "Seawater is about three and a half percent salt.",
    shots: [
      {
        cam: { x: R, y: 520, z: 1.25 },
        label: "3.5% SALT",
        draw: () => (
          <>
            <Ocean />
            <Glass x={R} y={760} salt={34} grow label="SEAWATER" />
          </>
        ),
      },
    ],
  },
  {
    text: "Your kidneys have to flush that salt out,",
    shots: [
      {
        cam: { x: R, y: 570, z: 1.3 },
        label: "KIDNEYS",
        draw: () => (
          <OnRaft expr="worried" sweat={false}>
            <Kidneys />
          </OnRaft>
        ),
      },
    ],
  },
  {
    text: "but they can only make urine that's less salty than seawater.",
    shots: [
      {
        cam: { x: 1200, y: 620, z: 1.0 },
        draw: () => {
          const f = useCurrentFrame();
          return (
            <>
              <DataBg />
              <Glass x={1040} y={640} salt={34} label="SEAWATER" labelColor="#fff" />
              <Glass x={1360} y={640} salt={14} label="URINE" color="#ffd166" labelColor="#fff" />
              <text x={1200} y={640} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill="#ffcf5a" opacity={f > 20 ? 1 : 0} transform="translate(0 -120)">
                &gt;
              </text>
              <text x={1200} y={230} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={52} fill="#fff">
                SALTIER THAN
              </text>
              <text x={1200} y={290} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={52} fill="#fff">
                YOU CAN MAKE
              </text>
            </>
          );
        },
      },
    ],
  },
  {
    text: "So to get rid of the salt from one cup, your body has to spend more water than the cup gave you.",
    shots: [
      {
        cam: { x: R + 100, y: 560, z: 1.0 },
        label: "+1 CUP IN",
        draw: ({ d }) => (
          <>
            <OnRaft expr="neutral" pose="think" sweat={false}>
              {/* a glass of seawater, not a coffee cup */}
              <g transform="translate(96 -330)">
                <path d="M -26 -44 L 26 -44 L 20 30 L -20 30 Z" fill="#ffffff66" stroke="#1b1b1b" strokeWidth={4} />
                <path d="M -24 -20 L 24 -20 L 20 28 L -20 28 Z" fill="#219ebc" opacity={0.85} />
                {[0, 1, 2].map((k) => <rect key={k} x={-12 + k * 9} y={-6 + (k % 2) * 12} width={4} height={4} fill="#fff" />)}
              </g>
            </OnRaft>
            <WaterMeter x={R + 255} y={900} from={0.6} to={0.7} dur={d} />
          </>
        ),
      },
      {
        w: 1.3,
        cam: { x: R + 100, y: 560, z: 1.0 },
        label: "MORE THAN 1 CUP OUT",
        draw: ({ d }) => (
          <>
            <OnRaft expr="worried" />
            <WaterMeter x={R + 255} y={900} from={0.7} to={0.45} dur={d} />
          </>
        ),
      },
    ],
  },
  {
    text: "Every sip makes you more dehydrated.",
    shots: [
      {
        cam: { x: R + 100, y: 560, z: 1.0 },
        shake: 10,
        draw: ({ d }) => (
          <>
            <OnRaft expr="tired" pose="slump" />
            <WaterMeter x={R + 255} y={900} from={0.45} to={0.12} dur={d} />
          </>
        ),
      },
    ],
  },
  {
    text: "And it gets worse. Too much salt in your blood can cause confusion, seizures, and even kidney failure.",
    shots: [
      {
        cam: { x: R, y: 520, z: 1.15 },
        label: "DANGER",
        shake: 8,
        draw: () => (
          <OnRaft expr="shocked" pose="slump">
            <DizzyStars />
          </OnRaft>
        ),
      },
      {
        cam: { x: R, y: 640, z: 1.4 },
        label: "KIDNEYS FAIL",
        draw: () => (
          <OnRaft expr="tired" sweat={false}>
            <Kidneys flow={false} />
          </OnRaft>
        ),
      },
    ],
  },
  {
    text: "So what do castaways actually drink?",
    shots: [{ cam: { x: R, y: 560, z: 0.8 }, to: { x: R, y: 520, z: 1.0 }, label: "SO WHAT THEN?", draw: () => <OnRaft expr="worried" pose="think" /> }],
  },
  {
    text: "Rain. Catch every drop with a tarp, a shirt, anything.",
    shots: [
      {
        cam: { x: R + 60, y: 560, z: 0.95 },
        draw: ({ d }) => (
          <>
            <Ocean heat={false} />
            <Rain />
            <Raft />
            {/* a tarp held up behind him, sloping down so the rain runs into the bucket */}
            <path d={`M ${R - 200} ${G - 500} L ${R + 80} ${G - 510} L ${R + 215} ${G - 150} L ${R + 95} ${G - 150} Z`} fill="#2a9d8f" stroke="#1b1b1b" strokeWidth={6} strokeLinejoin="round" />
            {[0, 1, 2].map((k) => {
              const p = ((d > 0 ? 1 : 0) * 0 + ((k * 23) % 60)) / 60;
              return <line key={k} x1={R - 120 + k * 70} y1={G - 470} x2={R + 120 + k * 25} y2={G - 190} stroke="#ffffff66" strokeWidth={4} opacity={0.6 + p * 0.2} />;
            })}
            <Actor who="leo" x={R - 60} y={G} expr="happy" pose="cheer" />
            <Bucket x={R + 150} y={G + 5} dur={d} />
          </>
        ),
      },
    ],
  },
  {
    text: "No rain? Life raft kits can carry a solar still. The sun evaporates seawater, and fresh water drips off the cover. The salt stays behind.",
    shots: [
      { cam: { x: R, y: 560, z: 0.95 }, label: "NO RAIN?", draw: () => <OnRaft expr="worried" pose="shrug" /> },
      {
        w: 2.2,
        cam: { x: R, y: 520, z: 0.85 },
        label: "SOLAR STILL",
        draw: () => (
          <>
            <Ocean />
            <SolarStill x={R} y={540} />
          </>
        ),
      },
    ],
  },
  {
    text: "Because with seawater, the more you drink, the thirstier you get.",
    // ends on the same close-up the video opens with, so the loop is seamless
    shots: [{ cam: { x: R, y: 560, z: 0.38 }, to: { x: R, y: G - 430, z: 2.3 }, draw: () => <OnRaft /> }],
  },
];

/* ============ B1: This coffee costs $172,000 ============ */
const C = CAFE.counter;
const CafeScene: React.FC<{ leo?: any; children?: React.ReactNode; sam?: boolean }> = ({ leo, children, sam = true }) => (
  <>
    <Cafe />
    {sam && <Actor who="coworker" x={CAFE.barista} expr="happy" facing="left" />}
    <Counter />
    {leo && <Actor who="leo" x={CAFE.leo} y={1050} {...leo} />}
    {children}
  </>
);
const BIG = "$172,391";

const coffeeLines: Line[] = [
  {
    text: "This coffee costs a hundred and seventy-two thousand dollars.",
    shots: [
      {
        cam: { x: C, y: 560, z: 1.05 },
        shake: 12,
        draw: () => (
          <CafeScene sam={false}>
            <Cup x={C} y={770} s={1.7} />
            <PriceTag x={C} y={330} text={BIG} at={3} />
          </CafeScene>
        ),
      },
    ],
  },
  {
    text: "Here's how.",
    shots: [
      {
        cam: { x: 1150, y: 600, z: 0.85 },
        draw: () => (
          <CafeScene leo={{ expr: "shocked", pose: "idle" }}>
            <Cup x={1060} y={770} s={0.7} />
          </CafeScene>
        ),
      },
    ],
  },
  {
    text: "Five dollars a day is about eighteen hundred dollars a year.",
    shots: [
      {
        cam: { x: C, y: 560, z: 1.1 },
        label: "EVERY DAY",
        draw: () => (
          <CafeScene sam={false}>
            <Cup x={C} y={770} s={1.4} />
            <PriceTag x={C} y={380} text="$5" />
          </CafeScene>
        ),
      },
      {
        w: 1.3,
        cam: { x: 1200, y: 540, z: 1.0 },
        bg: "#0d1124",
        draw: ({ d }) => (
          <>
            <DataBg />
            <CountUp x={1200} y={560} from={5} to={1825} prefix="$" size={170} dur={Math.round(d * 0.7)} caption="PER YEAR" />
          </>
        ),
      },
    ],
  },
  {
    text: "Now imagine investing that instead, every year, for thirty years, at a seven percent average return.",
    shots: [
      {
        cam: { x: 1170, y: 560, z: 1.0 },
        label: "7% A YEAR",
        draw: ({ d }) => (
          <>
            <DataBg />
            <Actor who="leo" x={1000} expr="determined" pose="present" />
            <Jar x={1330} y={860} dur={d} />
          </>
        ),
      },
    ],
  },
  {
    text: "You'd put in about fifty-five thousand dollars.",
    shots: [
      {
        cam: { x: 1200, y: 540, z: 1.0 },
        draw: ({ d }) => (
          <>
            <DataBg />
            <CountUp x={1200} y={560} to={54750} prefix="$" size={118} color="#ffffff" dur={Math.round(d * 0.7)} caption="YOU PUT IN" />
          </>
        ),
      },
    ],
  },
  {
    text: "But compound growth turns it into over a hundred and seventy thousand.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.88 }, draw: ({ d }) => (<><DataBg /><GrowthPanel x={1200} y={580} dur={d} /></>) }],
  },
  {
    text: "And that's just coffee. A fifteen dollar lunch every day, with the same math, becomes over half a million.",
    shots: [
      {
        cam: { x: C, y: 560, z: 1.1 },
        label: "+ LUNCH",
        draw: () => (
          <CafeScene sam={false}>
            <LunchBox x={C} y={770} s={1.3} />
            <PriceTag x={C} y={420} text="$15" at={3} />
          </CafeScene>
        ),
      },
      {
        w: 1.3,
        cam: { x: 1200, y: 540, z: 1.0 },
        bg: "#0d1124",
        draw: ({ d }) => (
          <>
            <DataBg />
            <CountUp x={1200} y={560} to={517173} prefix="$" size={112} dur={Math.round(d * 0.75)} caption="30 YEARS, 7%/YR" />
          </>
        ),
      },
    ],
  },
  {
    text: "This isn't about never buying coffee.",
    shots: [
      {
        cam: { x: 1100, y: 600, z: 0.95 },
        draw: () => (
          <CafeScene leo={{ expr: "happy", pose: "think" }}>
            <g transform={`translate(${CAFE.leo + 86} ${1050 - 318})`}>
              <Cup x={0} y={0} s={0.32} />
            </g>
          </CafeScene>
        ),
      },
    ],
  },
  {
    text: "It's about knowing the real price, so you can choose what's actually worth it.",
    shots: [
      {
        cam: { x: 1210, y: 560, z: 0.85 },
        bg: "#0d1124",
        label: "YOUR CHOICE",
        draw: ({ d }) => (
          <>
            <DataBg />
            <Cup x={990} y={860} s={0.9} />
            <Actor who="leo" x={1170} expr="determined" pose="shrug" />
            <Jar x={1395} y={880} dur={d} label="FUTURE" />
          </>
        ),
      },
    ],
  },
  {
    text: "So the real price of a daily coffee isn't five dollars.",
    shots: [
      {
        cam: { x: C, y: 560, z: 1.1 },
        draw: () => (
          <CafeScene sam={false}>
            <Cup x={C} y={770} s={1.4} />
            <PriceTag x={C} y={380} text="$5" strike={30} />
          </CafeScene>
        ),
      },
    ],
  },
  {
    text: "It's what that five dollars could have become.",
    shots: [
      {
        cam: { x: C, y: 560, z: 1.05 },
        draw: () => (
          <CafeScene sam={false}>
            <Cup x={C} y={770} s={1.7} />
            <PriceTag x={C} y={330} text={BIG} at={8} />
          </CafeScene>
        ),
      },
    ],
  },
];

/* ============ C2: Why is the milk always at the back? ============ */
const M = STORE.milk;
const milkLines: Line[] = [
  {
    text: "Why is the milk always at the very back of the supermarket?",
    shots: [
      {
        cam: { x: 420, y: 560, z: 1.0 },
        to: { x: M, y: 520, z: 1.0 },
        draw: () => (
          <>
            <Store glowMilk />
            <Actor who="leo" x={330} expr="worried" pose="think" />
          </>
        ),
      },
    ],
  },
  {
    text: "There are two reasons, and one is sneaky.",
    shots: [
      {
        cam: { x: 520, y: 600, z: 1.05 },
        label: "2 REASONS",
        draw: () => (
          <>
            <Store />
            <Actor who="leo" x={520} expr="determined" pose="shrug" />
          </>
        ),
      },
    ],
  },
  {
    text: "The practical one: milk arrives by truck at the back, and goes straight into the big fridges there.",
    shots: [
      {
        cam: { x: 3420, y: 640, z: 0.72 },
        label: "#1 PRACTICAL",
        draw: ({ d }) => <BackDock d={d} />,
      },
      {
        w: 1.2,
        cam: { x: 3300, y: 560, z: 0.95 },
        draw: ({ d }) => (
          <>
            <Store />
            <Actor who="coworker" x={3560} to={3330} start={0} end={Math.round(d * 0.8)} facing="left" pose="hold" expr="happy">
              <g transform="translate(0 -150)">
                <Milk x={-26} y={0} s={0.7} />
                <Milk x={26} y={0} s={0.7} />
              </g>
              <HoldHands />
            </Actor>
          </>
        ),
      },
    ],
  },
  {
    text: "The sneaky one: almost everyone needs milk.",
    shots: [
      {
        cam: { x: 2000, y: 600, z: 0.62 },
        to: { x: 2400, y: 600, z: 0.62 },
        label: "#2 SNEAKY",
        draw: ({ d }) => (
          <>
            <Store glowMilk />
            {/* shoppers from all over the store heading for the dairy at different paces; one already walking back with milk */}
            {(
              [
                ["extraA", 700, 2700, 0, 1.0],
                ["boss", 1500, 2850, 0.15, 0.9],
                ["extraB", 2100, 2950, 0.05, 0.7],
                ["leo", 1050, 2400, 0.3, 1.0],
              ] as const
            ).map(([who, x, to, s0, s1]) => (
              <Actor key={who} who={who} x={x} to={to} start={Math.round(d * s0)} end={Math.round(d * s1)} expr="neutral" />
            ))}
            <Actor who="extraC" x={3000} to={1900} start={0} end={d} facing="left" expr="happy" pose="basket">
              <HeldMilk side={-1} />
            </Actor>
          </>
        ),
      },
    ],
  },
  {
    text: "So to get it, you walk past everything else.",
    shots: [
      {
        cam: { x: 500, y: 600, z: 0.95 },
        to: { x: 1500, y: 600, z: 0.95 },
        draw: ({ d }) => (
          <>
            <Store />
            <Actor who="leo" x={500} to={1500} start={0} end={d} expr="neutral" pose="basket">
              <Basket items={0} />
            </Actor>
          </>
        ),
      },
    ],
  },
  {
    text: "Snacks. Offers. Things you didn't plan to buy.",
    shots: [
      {
        cam: { x: 1500, y: 600, z: 1.05 },
        to: { x: 2500, y: 600, z: 1.05 },
        draw: ({ d }) => (
          <>
            <Store />
            <Actor who="leo" x={1500} to={2500} start={0} end={d} expr="happy" pose="basket">
              <Basket items={9} at={6} every={Math.max(10, Math.round(d / 10))} />
            </Actor>
          </>
        ),
      },
    ],
  },
  {
    text: "You came in for one thing, and you leave with ten.",
    shots: [
      {
        cam: { x: 3000, y: 560, z: 0.95 },
        to: { x: M, y: 520, z: 1.0 },
        draw: ({ d }) => (
          <>
            <Store glowMilk />
            <Actor who="leo" x={2950} expr="worried" pose="basket">
              <Basket items={10} every={1} />
            </Actor>
            <Receipt x={3250} y={250} dur={d} />
          </>
        ),
      },
    ],
  },
  {
    text: "And it's not just milk. Bread and eggs are often near the back too.",
    shots: [
      {
        cam: { x: 3150, y: 560, z: 0.8 },
        to: { x: 3800, y: 560, z: 0.8 },
        label: "ALSO AT THE BACK",
        draw: () => <Store glowMilk />,
      },
    ],
  },
  {
    text: "And the candy? Right next to the checkout, where you wait with nothing to do.",
    shots: [
      {
        cam: { x: 960, y: 600, z: 0.9 },
        label: "IMPULSE ZONE",
        draw: () => (
          <>
            <Store />
            {/* cashier behind the till, a customer being served, Leo waiting next to the candy */}
            <Actor who="extraB" x={1480} y={880} scale={1.1} expr="happy" facing="left" />
            <Actor who="extraA" x={1080} expr="neutral" facing="right" />
            <Actor who="leo" x={690} expr="happy" pose="basket">
              <Basket items={6} every={1} />
            </Actor>
            <Checkout x={1250} glow />
          </>
        ),
      },
    ],
  },
  {
    text: "Next time, make a list, and walk straight to it.",
    shots: [
      {
        cam: { x: 1400, y: 600, z: 0.95 },
        to: { x: 2600, y: 600, z: 0.95 },
        label: "THE FIX",
        draw: ({ d }) => (
          <>
            <Store />
            <Actor who="leo" x={1400} to={2600} start={0} end={d} pose="hold" expr="determined">
              <g transform="translate(-150 110)"><ShoppingList /></g>
              <HoldHands />
              <SpeedLines x={0} y={0} />
            </Actor>
          </>
        ),
      },
    ],
  },
  {
    text: "Now you know why the milk is always at the back.",
    shots: [{ cam: { x: 1500, y: 600, z: 0.95 }, to: { x: 700, y: 600, z: 0.95 }, draw: ({ d }) => (<><Store /><Actor who="leo" x={1600} to={600} start={0} end={d} expr="happy" facing="left" pose="basket"><HeldMilk side={-1} /></Actor></>) }],
  },
];

export const NICHE_SHORTS: ShortDef[] = [
  { id: "a3-ocean", lines: oceanLines, voice: oceanVoice as VoiceData, bg: "#023047" },
  { id: "b1-coffee", lines: coffeeLines, voice: coffeeVoice as VoiceData, bg: "#4a3428" },
  { id: "c2-milk", lines: milkLines, voice: milkVoice as VoiceData, bg: "#eef3f7" },
];

/** Composition component: takes only the id, because Remotion serializes props to JSON (functions would be lost). */
export const NicheShort: React.FC<{ id: string }> = ({ id }) => {
  const def = NICHE_SHORTS.find((d) => d.id === id);
  if (!def) throw new Error(`Unknown short ${id}`);
  return <ShortVideo def={def} />;
};
