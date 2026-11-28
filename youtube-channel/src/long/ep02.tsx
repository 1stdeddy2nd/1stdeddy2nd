/**
 * Long video #1 for "Nobody Told Me" (16:9, ~9 min):
 * "10 Things Nobody Told You (That Actually Matter)"
 * Chapters 1, 4 and 7 expand the three Shorts, so each Short can link here as its Related Video.
 *
 * Fact notes:
 *  - Seawater ~3.5% salt; kidneys can only make urine less salty than seawater (NOAA).
 *  - Rule of threes is a rough teaching guideline (script says "about"/"around").
 *  - Aquaponics: fish waste ammonia -> nitrifying bacteria -> nitrates -> plants.
 *  - $5/day = $1,825/yr; 7%/yr, 30 yrs -> $172,391 (put in $54,750). $15/day -> $517,173.
 *  - $5,000 at 24% APR, min = 1% + interest ($25 floor): 234 months (~19.5 yrs), $8,887 interest;
 *    fixed $200/month: 36 months, ~$2,001 interest.
 *  - Left-digit bias in price perception (behavioral economics research).
 *  - Overbooking based on predicted no-shows; bumped passengers are compensated.
 *  - Great-circle routes look curved on flat (e.g. Mercator) maps.
 *  - Lithium-ion batteries deliver less power in the cold; capacity returns when warm.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import voice from "../../public/audio/ep02/voice.json";
import { Actor, Calendar, SpeedLines, Sweat, WBubble } from "../shorts/kit";
import { ShortVideo, type Line, type ShortDef, type VoiceData } from "../shorts/engine";
import {
  Basket,
  Bucket,
  CAFE,
  Cafe,
  Checkout,
  CountUp,
  Counter,
  Cup,
  DataBg,
  DizzyStars,
  Glass,
  GrowthPanel,
  Jar,
  Kidneys,
  LunchBox,
  Milk,
  OCEAN,
  Ocean,
  PriceTag,
  Raft,
  Rain,
  ShoppingList,
  SolarStill,
  Store,
  STORE,
  Truck,
  WaterMeter,
} from "../shorts/worlds";
import { AquaTank, CardDebt, ChapterCard, ColdPhone, LeftDigit, MapRoute, PlaneSeats, ThreeCards } from "./props";

const R = OCEAN.raft;
const G = OCEAN.ground;
const wide = { x: 1200, y: 540, z: 1 };
const DARK = "#0d1124";

const OnRaft: React.FC<{ expr?: any; pose?: any; children?: React.ReactNode }> = ({ expr = "tired", pose = "idle", children }) => (
  <>
    <Ocean />
    <Raft />
    <Actor who="leo" x={R} y={G} expr={expr} pose={pose}>
      {children}
    </Actor>
    <Sweat x={R + 80} y={G - 540} />
  </>
);
const CafeScene: React.FC<{ children?: React.ReactNode; leo?: any }> = ({ children, leo }) => (
  <>
    <Cafe />
    <Actor who="coworker" x={CAFE.barista} expr="happy" facing="left" />
    <Counter />
    {leo && <Actor who="leo" x={CAFE.leo - 150} y={1050} {...leo} />}
    {children}
  </>
);
const Chapter = (n: number, title: string, text: string): Line => ({
  text,
  shots: [{ cam: wide, bg: DARK, draw: () => (<><DataBg /><ChapterCard n={n} title={title} /></>) }],
});
const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <DataBg />
    {children}
  </>
);

const LINES: Line[] = [
  /* ---------------- intro ---------------- */
  { text: "Nobody told you that drinking seawater makes you thirstier.", shots: [{ cam: { x: R, y: 470, z: 1.8 }, to: { x: R, y: 540, z: 1 }, draw: () => <OnRaft /> }] },
  {
    text: "Or that your morning coffee could cost you a hundred and seventy-two thousand dollars.",
    shots: [{ cam: { x: 1200, y: 540, z: 1 }, shake: 10, draw: () => (<CafeScene><Cup x={1200} y={770} s={1.6} /><PriceTag x={1200} y={360} text="$172,391" at={4} /></CafeScene>) }],
  },
  { text: "Or that the milk is at the back of the supermarket on purpose.", shots: [{ cam: { x: 1700, y: 540, z: 1 }, to: { x: 2700, y: 520, z: 1 }, draw: () => <Store glowMilk /> }] },
  {
    text: "Today, Leo is learning ten things nobody told him. Some will save you money. One might save your life.",
    shots: [{ cam: wide, bg: DARK, label: "10 THINGS NOBODY TOLD YOU", draw: () => (<Dark><Actor who="leo" x={1200} y={1000} expr="happy" pose="wave" /></Dark>) }],
  },
  { text: "And stick around for number ten, because it's probably happening to your phone right now.", shots: [{ cam: wide, bg: "#a9d6e5", draw: ({ d }) => <ColdPhone dur={d * 2} /> }] },
  { text: "Let's start in the middle of the ocean.", shots: [{ cam: { x: R, y: 470, z: 2 }, to: { x: R, y: 500, z: 0.7 }, draw: () => <OnRaft expr="worried" /> }] },

  /* ---------------- 1: seawater ---------------- */
  Chapter(1, "Why seawater makes you thirstier", "Number one. Why seawater makes you thirstier."),
  { text: "Imagine you're stranded on a raft. Water everywhere, and you're dying of thirst.", shots: [{ cam: { x: R, y: 520, z: 1.3 }, to: { x: R, y: 540, z: 0.9 }, draw: () => <OnRaft /> }] },
  {
    text: "So why not just drink it?",
    shots: [{ cam: { x: R + 150, y: 520, z: 1.2 }, label: "WHY NOT?", draw: () => (<OnRaft expr="worried" pose="think"><WBubble x={260} y={-620} lines={["Just drink it?"]} thought size={48} at={4} /></OnRaft>) }],
  },
  { text: "Seawater is about three and a half percent salt.", shots: [{ cam: { x: R, y: 520, z: 1.2 }, label: "3.5% SALT", draw: () => (<><Ocean /><Glass x={R} y={720} salt={34} grow label="SEAWATER" /></>) }] },
  {
    text: "Your kidneys have to flush that salt out, but they can only make urine that's less salty than seawater.",
    shots: [
      { cam: { x: R, y: 560, z: 1.3 }, label: "KIDNEYS", draw: () => (<OnRaft expr="worried"><Kidneys /></OnRaft>) },
      {
        cam: { x: 1200, y: 560, z: 1 },
        bg: DARK,
        draw: () => (
          <Dark>
            <Glass x={960} y={700} salt={34} label="SEAWATER" labelColor="#fff" />
            <text x={1200} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={140} fill="#ffcf5a">&gt;</text>
            <Glass x={1440} y={700} salt={14} label="URINE" color="#ffd166" labelColor="#fff" />
          </Dark>
        ),
      },
    ],
  },
  {
    text: "So to get rid of the salt from one cup, your body has to spend more water than the cup gave you.",
    shots: [
      { cam: { x: R + 150, y: 540, z: 1 }, label: "+1 CUP IN", draw: ({ d }) => (<><OnRaft expr="neutral" pose="think"><Cup x={86} y={-318} s={0.32} /></OnRaft><WaterMeter x={R + 380} y={880} from={0.6} to={0.7} dur={d} /></>) },
      { w: 1.3, cam: { x: R + 150, y: 540, z: 1 }, label: "MORE THAN 1 CUP OUT", draw: ({ d }) => (<><OnRaft expr="worried" /><WaterMeter x={R + 380} y={880} from={0.7} to={0.4} dur={d} /></>) },
    ],
  },
  {
    text: "Every sip makes you more dehydrated, and too much salt in your blood can cause confusion, seizures, and even kidney failure.",
    shots: [
      { cam: { x: R + 150, y: 540, z: 1 }, draw: ({ d }) => (<><OnRaft expr="tired" pose="slump" /><WaterMeter x={R + 380} y={880} from={0.4} to={0.1} dur={d} /></>) },
      { cam: { x: R, y: 500, z: 1.3 }, label: "DANGER", shake: 8, draw: () => (<OnRaft expr="shocked" pose="slump"><DizzyStars /></OnRaft>) },
    ],
  },
  {
    text: "Castaways who survive catch rainwater with anything they have, or use a solar still. The sun evaporates seawater, and fresh water drips off the cover.",
    shots: [
      { cam: { x: R, y: 540, z: 1 }, label: "CATCH RAIN", draw: ({ d }) => (<><Ocean heat={false} /><Rain /><Raft /><Actor who="leo" x={R - 80} y={G} expr="happy" pose="cheer" /><Bucket x={R + 170} y={G + 5} dur={d} /></>) },
      { w: 1.4, cam: { x: R, y: 500, z: 1 }, label: "SOLAR STILL", draw: () => (<><Ocean /><SolarStill x={R} y={700} /></>) },
    ],
  },
  {
    text: "In nineteen eighty-two, sailor Steven Callahan survived seventy-six days adrift in the Atlantic, largely by using solar stills and catching rain.",
    shots: [{ cam: { x: R, y: 500, z: 1.4 }, label: "76 DAYS ADRIFT", draw: ({ d }) => (<><Ocean /><Calendar x={R} y={300} weeks={76} perWeek={Math.max(1, Math.floor((d * 0.8) / 76))} title="DAY" /></>) }],
  },

  /* ---------------- 2: rule of threes ---------------- */
  Chapter(2, "What kills you first", "Number two. What kills you first in a survival situation."),
  { text: "Most people think it's hunger. It's almost never hunger.", shots: [{ cam: { x: R, y: 520, z: 1.2 }, label: "HUNGER?", draw: () => <OnRaft expr="worried" pose="shrug" /> }] },
  { text: "Survival instructors teach a rough guide called the rule of threes.", shots: [{ cam: wide, bg: DARK, label: "THE RULE OF THREES", draw: ({ d }) => (<Dark><ThreeCards dur={d * 3} /></Dark>) }] },
  {
    text: "In harsh weather, you can die in about three hours without shelter. About three days without water. But around three weeks without food.",
    shots: [{ cam: wide, bg: DARK, draw: ({ d }) => (<Dark><ThreeCards dur={d} /></Dark>) }],
  },
  {
    text: "So the order is shelter first, then water, and food last. Get out of the wind and rain before you do anything else.",
    shots: [{ cam: { x: R, y: 540, z: 1 }, label: "SHELTER → WATER → FOOD", draw: () => (<><Ocean heat={false} /><Rain /><Raft /><Actor who="leo" x={R} y={G} expr="determined" pose="present" /></>) }],
  },
  {
    text: "Shelter doesn't mean a house. It means anything that keeps you dry and out of the wind, because being cold and wet can lead to hypothermia surprisingly fast.",
    shots: [{ cam: { x: R, y: 520, z: 1.2 }, label: "HYPOTHERMIA", draw: () => (<><Ocean heat={false} /><Rain /><Raft /><Actor who="leo" x={R} y={G} expr="worried" pose="slump" /></>) }],
  },
  {
    text: "Water comes next. Even mild dehydration can make you tired, confused, and worse at making decisions, exactly when you need to think clearly.",
    shots: [{ cam: { x: R + 150, y: 540, z: 1 }, draw: ({ d }) => (<><OnRaft expr="tired" /><WaterMeter x={R + 380} y={880} from={0.55} to={0.3} dur={d} /></>) }],
  },

  /* ---------------- 3: aquaponics ---------------- */
  Chapter(3, "A food loop that runs itself", "Number three. A food loop that almost runs itself."),
  { text: "It's called aquaponics, and it grows fish and vegetables together.", shots: [{ cam: { x: 1200, y: 560, z: 0.95 }, bg: "#dff3e4", label: "AQUAPONICS", draw: () => <AquaTank step={0} /> }] },
  { text: "Fish live in the tank. Their waste is full of ammonia, which is toxic to them.", shots: [{ cam: { x: 1200, y: 600, z: 0.95 }, bg: "#dff3e4", label: "AMMONIA", draw: () => <AquaTank step={1} /> }] },
  { text: "But bacteria turn that ammonia into nitrates, and nitrates are plant food.", shots: [{ cam: { x: 1200, y: 480, z: 1.05 }, bg: "#dff3e4", label: "BACTERIA → NITRATES", draw: () => <AquaTank step={2} /> }] },
  {
    text: "Pump the water up to the plants. The roots take in the nitrates and clean the water, and the clean water flows back to the fish.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.95 }, to: { x: 1200, y: 560, z: 0.85 }, bg: "#dff3e4", draw: () => <AquaTank step={2} /> }],
  },
  {
    text: "You add fish food, and you harvest both. Fish feed the plants, and the plants keep the fish alive.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.85 }, bg: "#dff3e4", draw: () => (<><AquaTank step={3} /><Actor who="leo" x={420} y={1000} expr="happy" pose="thumbsup" scale={0.9} /></>) }],
  },
  {
    text: "It also uses far less water than growing plants in soil, because the same water keeps getting reused instead of soaking into the ground.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.9 }, bg: "#dff3e4", label: "WATER REUSED", draw: () => <AquaTank step={2} /> }],
  },
  {
    text: "People build small systems in their backyards, and some farms use the same idea to grow food all year round.",
    shots: [{ cam: { x: 1100, y: 560, z: 0.85 }, bg: "#dff3e4", draw: () => (<><AquaTank step={3} /><Actor who="leo" x={420} y={1000} expr="happy" pose="cheer" scale={0.9} /></>) }],
  },

  /* ---------------- 4: coffee ---------------- */
  Chapter(4, "Your $172,000 coffee", "Number four. Your hundred and seventy-two thousand dollar coffee."),
  {
    text: "Five dollars a day is about eighteen hundred dollars a year.",
    shots: [
      { cam: wide, label: "EVERY DAY", draw: () => (<CafeScene leo={{ expr: "happy" }}><Cup x={1200} y={770} s={1.3} /><PriceTag x={1200} y={400} text="$5" /></CafeScene>) },
      { cam: wide, bg: DARK, draw: ({ d }) => (<Dark><CountUp x={1200} y={560} from={5} to={1825} prefix="$" size={200} dur={Math.round(d * 0.7)} caption="PER YEAR" /></Dark>) },
    ],
  },
  { text: "Invest that instead, every year for thirty years, at a seven percent average return,", shots: [{ cam: wide, bg: DARK, label: "7% A YEAR", draw: ({ d }) => (<Dark><Actor who="leo" x={950} y={1000} expr="determined" pose="present" /><Jar x={1350} y={860} dur={d} /></Dark>) }] },
  { text: "and you'd put in about fifty-five thousand dollars, but end up with over a hundred and seventy thousand.", shots: [{ cam: { x: 1200, y: 560, z: 0.95 }, bg: DARK, draw: ({ d }) => (<Dark><GrowthPanel x={1200} y={580} dur={d} /></Dark>) }] },
  {
    text: "A fifteen dollar lunch every day? With the same math, that's over half a million.",
    shots: [
      { cam: wide, label: "+ LUNCH", draw: () => (<CafeScene><LunchBox x={1200} y={770} s={1.3} /><PriceTag x={1200} y={430} text="$15" at={3} /></CafeScene>) },
      { cam: wide, bg: DARK, draw: ({ d }) => (<Dark><CountUp x={1200} y={560} to={517173} prefix="$" size={180} dur={Math.round(d * 0.75)} caption="30 YEARS, 7%/YR" /></Dark>) },
    ],
  },
  {
    text: "The trick is compound growth. Your money earns returns, and then those returns start earning returns too. That's why the line bends upward.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.95 }, bg: DARK, label: "COMPOUND GROWTH", draw: ({ d }) => (<Dark><GrowthPanel x={1200} y={580} dur={d * 0.5} /></Dark>) }],
  },
  {
    text: "This isn't about never buying coffee. It's about knowing the real price, so you can choose what's worth it.",
    shots: [{ cam: wide, bg: DARK, label: "YOUR CHOICE", draw: ({ d }) => (<Dark><Cup x={850} y={880} s={1} /><Actor who="leo" x={1200} y={1000} expr="determined" pose="shrug" /><Jar x={1560} y={880} dur={d} label="FUTURE" /></Dark>) }],
  },

  /* ---------------- 5: minimum payment ---------------- */
  Chapter(5, "The minimum payment trap", "Number five. The minimum payment trap."),
  { text: "Say you owe five thousand dollars on a credit card at twenty-four percent interest.", shots: [{ cam: wide, bg: DARK, label: "$5,000 AT 24%", draw: () => (<Dark><Actor who="leo" x={1200} y={1000} expr="worried" /><Sweat x={1290} y={480} /></Dark>) }] },
  {
    text: "Paying only a typical minimum payment, it would take about nineteen and a half years to clear it, and you'd pay almost nine thousand dollars in interest.",
    shots: [{ cam: wide, bg: DARK, draw: ({ d }) => (<Dark><CardDebt mode="min" dur={d} /></Dark>) }],
  },
  {
    text: "Why so slow? On a five thousand dollar balance, the first minimum payment is about a hundred and fifty dollars, and around a hundred of that is just interest.",
    shots: [
      {
        cam: wide,
        bg: DARK,
        draw: ({ d }) => (
          <Dark>
            <CountUp x={800} y={520} to={100} prefix="$" size={190} color="#e63946" dur={Math.round(d * 0.6)} caption="GOES TO INTEREST" />
            <CountUp x={1600} y={520} to={50} prefix="$" size={190} color="#80b918" dur={Math.round(d * 0.6)} caption="PAYS OFF DEBT" />
          </Dark>
        ),
      },
    ],
  },
  {
    text: "Pay a fixed two hundred dollars a month instead, and you're done in three years, with about two thousand in interest.",
    shots: [{ cam: wide, bg: DARK, draw: ({ d }) => (<Dark><CardDebt mode="fixed" dur={d} /></Dark>) }],
  },
  { text: "The minimum payment is designed to keep you paying, not to get you out.", shots: [{ cam: { x: 1200, y: 520, z: 1.3 }, bg: DARK, label: "PAY MORE THAN THE MINIMUM", draw: () => (<Dark><Actor who="leo" x={1200} y={1000} expr="determined" pose="point" /></Dark>) }] },

  /* ---------------- 6: .99 ---------------- */
  Chapter(6, "Why prices end in 99", "Number six. Why prices end in ninety-nine."),
  { text: "Two ninety-nine is basically three dollars. So why not just say three?", shots: [{ cam: wide, bg: "#fff1e6", draw: () => <LeftDigit /> }] },
  { text: "Because your brain reads prices left to right, and it locks onto the first digit.", shots: [{ cam: wide, bg: "#fff1e6", label: "LEFT TO RIGHT", draw: () => <LeftDigit /> }] },
  { text: "Two ninety-nine feels like two dollars. Researchers call it left-digit bias, and studies show it changes what people buy.", shots: [{ cam: wide, bg: "#fff1e6", label: "LEFT-DIGIT BIAS", draw: () => <LeftDigit /> }] },
  { text: "Next time you see a nine at the end, round it up in your head.", shots: [{ cam: { x: 1500, y: 540, z: 1 }, draw: () => (<><Store /><Actor who="leo" x={1500} y={1000} expr="determined" pose="think" /></>) }] },

  /* ---------------- 7: milk ---------------- */
  Chapter(7, "Why the milk is at the back", "Number seven. Why the milk is always at the back."),
  {
    text: "Part of it is practical. Milk arrives by truck at the back, and goes straight into the big fridges there.",
    shots: [
      { cam: { x: 3200, y: 600, z: 0.95 }, label: "#1 PRACTICAL", draw: () => (<><Store /><Truck x={3480} y={1040} /></>) },
      {
        cam: { x: 3250, y: 540, z: 1 },
        draw: ({ d }) => (
          <>
            <Store />
            <Actor who="coworker" x={3560} to={3330} start={0} end={Math.round(d * 0.8)} facing="left" pose="present" expr="happy">
              <g transform="translate(-130 -300)"><Milk x={0} y={0} s={0.9} /><Milk x={50} y={0} s={0.9} /></g>
            </Actor>
          </>
        ),
      },
    ],
  },
  { text: "That's why you see nine ninety-nine, nineteen ninety-nine, and ninety-nine ninety-nine everywhere.", shots: [{ cam: wide, bg: "#fff1e6", draw: () => (<><PriceTag x={700} y={400} text="$9.99" /><PriceTag x={1200} y={650} text="$19.99" /><PriceTag x={1700} y={400} text="$99.99" /></>) }] },
  {
    text: "But almost everyone needs milk, so to get it, you walk past everything else. Snacks. Offers. Things you didn't plan to buy.",
    shots: [
      { cam: { x: 900, y: 540, z: 1 }, to: { x: 2300, y: 540, z: 1 }, label: "#2 SNEAKY", draw: ({ d }) => (<><Store /><Actor who="leo" x={600} to={2400} start={0} end={d} expr="happy"><Basket items={9} at={10} every={Math.round(d / 10)} /></Actor></>) },
    ],
  },
  { text: "And the candy sits right next to the checkout, where you wait with nothing to do.", shots: [{ cam: { x: 1000, y: 540, z: 1 }, label: "IMPULSE ZONE", draw: () => (<><Store /><Actor who="leo" x={650} y={1000} expr="happy" pose="think"><Basket items={6} every={1} /></Actor><Checkout x={1300} glow /></>) }] },
  {
    text: "The fix is simple. Make a list, and walk straight to it.",
    shots: [{ cam: { x: 1600, y: 540, z: 1 }, to: { x: STORE.milk - 300, y: 540, z: 1 }, label: "THE FIX", draw: ({ d }) => (<><Store glowMilk /><Actor who="leo" x={1300} to={STORE.milk - 300} start={0} end={d} pose="run" expr="determined"><ShoppingList /><SpeedLines x={0} y={0} /></Actor></>) }],
  },
  {
    text: "Stores also often put pricier products at eye level, and cheaper options higher up or down near the floor. Look up and down before you grab.",
    shots: [{ cam: { x: 1460, y: 480, z: 1.5 }, label: "EYE LEVEL = BUY LEVEL", draw: () => (<><Store /><Actor who="leo" x={1300} y={1000} expr="determined" pose="point" /></>) }],
  },

  /* ---------------- 8: airlines ---------------- */
  Chapter(8, "Why airlines overbook", "Number eight. Why airlines sell more tickets than they have seats."),
  { text: "Every day, some passengers just don't show up. Missed connections, changed plans.", shots: [{ cam: { x: 1200, y: 560, z: 0.9 }, bg: "#e7f0f7", label: "NO-SHOWS", draw: () => <PlaneSeats extra={0} /> }] },
  {
    text: "An empty seat earns the airline nothing, so they use data to predict how many people won't come, and sell a few extra tickets.",
    shots: [{ cam: { x: 1200, y: 600, z: 0.85 }, bg: "#e7f0f7", label: "OVERBOOKING", draw: () => <PlaneSeats extra={5} /> }],
  },
  { text: "Most days it works out. But when everyone shows up, someone gets bumped, and the airline has to compensate them.", shots: [{ cam: { x: 1200, y: 600, z: 0.85 }, bg: "#e7f0f7", label: "BUMPED", draw: () => <PlaneSeats extra={5} bump /> }] },

  /* ---------------- 9: curved routes ---------------- */
  Chapter(9, "Why planes fly in a curve", "Number nine. Why planes seem to fly in a curve."),
  { text: "On a flat map, long flights look bent.", shots: [{ cam: wide, bg: "#e7f0f7", label: "FLAT MAP", draw: () => <MapRoute /> }] },
  { text: "But the Earth is round, and flat maps stretch it, especially near the top and bottom.", shots: [{ cam: wide, bg: "#e7f0f7", label: "MAPS STRETCH", draw: () => <MapRoute /> }] },
  {
    text: "On a globe, that curve is actually the shortest path between two cities. It's called a great circle route, and it saves time and fuel.",
    shots: [{ cam: wide, bg: DARK, label: "GREAT CIRCLE", draw: () => (<Dark><MapRoute globe /></Dark>) }],
  },
  { text: "That's why many flights from the US to Asia pass up near Alaska. It looks like a detour on a flat map, but it's the shortcut.", shots: [{ cam: wide, bg: DARK, label: "THE SHORTCUT", draw: () => (<Dark><MapRoute globe /></Dark>) }] },
  {
    text: "In the US, if you're bumped against your will, the airline generally owes you compensation based on how late you arrive. Sometimes that's hundreds of dollars or more.",
    shots: [{ cam: { x: 1200, y: 600, z: 0.85 }, bg: "#e7f0f7", label: "KNOW YOUR RIGHTS", draw: () => <PlaneSeats extra={5} bump /> }],
  },
  {
    text: "Tip: if you're not in a hurry, volunteering to take a later flight can earn you a voucher or even cash.",
    shots: [{ cam: wide, bg: "#e7f0f7", label: "VOLUNTEER", draw: () => (<><Actor who="leo" x={1200} y={1000} expr="happy" pose="cheer" /><PriceTag x={1650} y={420} text="$$$" color="#80b918" /></>) }],
  },

  /* ---------------- 10: cold phone ---------------- */
  Chapter(10, "Why your phone dies in the cold", "Number ten. Why your phone dies in the cold."),
  { text: "Your phone's battery runs on chemical reactions, and cold slows them down.", shots: [{ cam: wide, bg: "#a9d6e5", label: "COLD = SLOW", draw: ({ d }) => <ColdPhone dur={d * 3} /> }] },
  {
    text: "So in freezing weather, the battery can't deliver power fast enough, and the phone may shut down even when it showed plenty of charge.",
    shots: [{ cam: wide, bg: "#a9d6e5", draw: ({ d }) => (<><ColdPhone dur={d} /><Actor who="leo" x={1650} y={1000} expr="shocked" /></>) }],
  },
  { text: "The good news? It's usually not broken. Warm it up, and most of that charge comes back.", shots: [{ cam: wide, bg: "#ffe8d6", label: "WARM IT UP", draw: ({ d }) => (<><ColdPhone dur={d} recover /><Actor who="leo" x={1650} y={1000} expr="happy" pose="thumbsup" /></>) }] },

  /* ---------------- outro ---------------- */
  { text: "So, which one surprised you the most? Tell me in the comments.", shots: [{ cam: wide, bg: DARK, label: "WHICH ONE SURPRISED YOU?", draw: () => (<Dark><Actor who="leo" x={1200} y={1000} expr="happy" pose="think" /></Dark>) }] },
  {
    text: "And if you want more things nobody told you, subscribe, because Leo still has a lot to learn.",
    shots: [
      {
        cam: wide,
        bg: DARK,
        label: "SUBSCRIBE",
        draw: () => (
          <Dark>
            <Actor who="leo" x={700} y={1000} expr="happy" pose="wave" />
            <rect x={1050} y={330} width={900} height={500} rx={30} fill="none" stroke="#ffffff66" strokeWidth={6} strokeDasharray="24 16" />
            <text x={1500} y={600} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={56} fill="#aab0d0">NEXT VIDEO</text>
          </Dark>
        ),
      },
    ],
  },
  {
    text: "So in freezing weather, keep your phone in an inside pocket, close to your body heat. And avoid the other extreme too: leaving it in a hot car can permanently damage the battery.",
    shots: [{ cam: wide, bg: "#ffe8d6", label: "INSIDE POCKET", draw: ({ d }) => (<><ColdPhone dur={d} recover /><Actor who="leo" x={1650} y={1000} expr="determined" pose="point" /></>) }],
  },
];

/** Move a line (found by its opening words) to right after another line. */
function moveAfter(lines: Line[], what: string, after: string): Line[] {
  const i = lines.findIndex((l) => l.text.startsWith(what));
  if (i < 0) throw new Error(`line not found: ${what}`);
  const [item] = lines.splice(i, 1);
  const j = lines.findIndex((l) => l.text.startsWith(after));
  if (j < 0) throw new Error(`anchor not found: ${after}`);
  lines.splice(j + 1, 0, item);
  return lines;
}
moveAfter(LINES, "The trick is compound growth", "and you'd put in");
moveAfter(LINES, "That's why you see nine ninety-nine", "Two ninety-nine feels like");
moveAfter(LINES, "Stores also often", "And the candy sits");
moveAfter(LINES, "In the US, if you're bumped", "Most days it works out");
moveAfter(LINES, "Tip: if you're not in a hurry", "In the US, if you're bumped");
moveAfter(LINES, "So in freezing weather, keep", "The good news?");

export const EP02: ShortDef = { id: "ep02", lines: LINES, voice: voice as VoiceData, bg: DARK, landscape: true };

export const Ep02Video: React.FC = () => (
  <AbsoluteFill>
    <ShortVideo def={EP02} />
  </AbsoluteFill>
);
