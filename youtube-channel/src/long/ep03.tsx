/**
 * Long video: "Leo Got $10,000. Six Months Later, He Owed $3,000."
 * One continuous story (16:9). Real personal-finance facts are woven into what happens to Leo.
 *
 * Money trail (shown in the on-screen "LEO'S MONEY" pill):
 *   +10,000 bonus → phone -1,200 → deposit + furniture -3,500 → trip -1,800 → delivery/subscriptions -600/mo
 *   → scam -2,000 → car repair -800  =  -2,900 (credit card debt)
 * Facts:
 *   - Lifestyle creep: spending rises with income.
 *   - Studies find people tend to spend more paying by card than cash (e.g. Prelec & Simester 2001).
 *   - $2,000 at 24% APR, min payment = 1% + interest ($25 floor): 143 months (~11.9 yrs), ~$2,887 interest.
 *   - Banks don't ask for passwords by text; call the number on the back of your card.
 *   - Emergency fund rule of thumb: 3–6 months of basic expenses.
 *   - Paying off a 20%+ card is like a guaranteed 20%+ return (you stop paying that interest).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import voice from "../../public/audio/ep03/voice.json";
import { Actor, Calendar, SpeedLines, Sweat, WBubble } from "../shorts/kit";
import { ShortVideo, type Line, type ShortDef, type Shot, type VoiceData } from "../shorts/engine";
import { Cafe, CountUp, Counter, Cup, DataBg, Jar, PriceTag, Ocean, Store } from "../shorts/worlds";
import { NobodyToldMe } from "../shorts/CatchphrasePreview";
import { Apartment, BalanceHUD, BrokenCar, Confetti, CreepChart, DebtBar, Envelope, OfficeRoom, PhoneScreen, PhoneStore } from "./story";

const DARK = "#0d1124";
const wide = { x: 1200, y: 540, z: 1 };
/** Shorthand: a shot whose HUD animates from → to. */
const hud = (from: number, to = from): Pick<Shot, "overlay"> => ({ overlay: ({ d }) => <BalanceHUD from={from} to={to} dur={d} /> });
const CountUpLine: React.FC = () => <CountUp x={1200} y={560} to={2600} prefix="$" size={190} dur={80} caption="IN ONE YEAR" />;
const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    <DataBg />
    {children}
  </>
);

/* ---------- detail pass helpers ---------- */
/** Dollar signs floating up around him: the feeling of being rich (no confetti in an office). */
const DollarFloat: React.FC<{ x: number }> = ({ x }) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: 7 }).map((_, i) => {
        const p = ((f * 0.7 + i * 26) % 180) / 180;
        return (
          <text key={i} x={x - 300 + ((i * 97) % 600)} y={820 - p * 600} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={54 + (i % 3) * 14} fill="#2a9d8f" stroke="#1b1b1b" strokeWidth={4} paintOrder="stroke" opacity={Math.sin(p * Math.PI)}>
            $
          </text>
        );
      })}
    </>
  );
};
/** The new store credit card, held out by the clerk (actor-relative, present pose, facing left). */
const NewCard: React.FC = () => (
  <g transform="translate(-232 -268) rotate(-12)">
    <rect x={-48} y={-30} width={96} height={60} rx={8} fill="#3a0ca3" stroke="#1b1b1b" strokeWidth={4} />
    <rect x={-36} y={-12} width={22} height={16} rx={3} fill="#ffd166" />
    <line x1={-36} y1={16} x2={30} y2={16} stroke="#ffffffaa" strokeWidth={4} />
  </g>
);
/** His bank card in his free hand while he calls the number on the back (actor-relative, phone pose). */
export const HeldCard: React.FC = () => (
  <g transform="translate(-100 -160) rotate(8)">
    <rect x={-44} y={-28} width={88} height={56} rx={8} fill="#1d4e89" stroke="#1b1b1b" strokeWidth={4} />
    <rect x={-44} y={-16} width={88} height={12} fill="#1b1b1b" />
    <line x1={-30} y1={14} x2={20} y2={14} stroke="#ffffffaa" strokeWidth={4} />
  </g>
);
/** Leo sitting on his couch, looking at the phone in his hands. */
export const COUCH_CAM = { x: 1820, y: 560, z: 1.4 };
export const OnCouch: React.FC<{ expr: React.ComponentProps<typeof Actor>["expr"]; sweat?: boolean }> = ({ expr, sweat }) => (
  <>
    <Actor who="leo" x={1820} y={765} scale={0.95} expr={expr} pose="seattext" />
    {sweat && <Sweat x={1880} y={430} />}
  </>
);


const LINES: Line[] = [
  /* ================= COLD OPEN ================= */
  {
    text: "Six months ago, Leo had ten thousand dollars in the bank.",
    shots: [{ cam: { x: 1200, y: 540, z: 1.15 }, to: { x: 1200, y: 540, z: 1.0 }, bg: DARK, draw: ({ d }) => (<Dark><PhoneScreen kind="bank" from={10000} to={10000} dur={d} /></Dark>) }],
  },
  {
    text: "Today, he owes almost three thousand.",
    shots: [
      { cam: wide, bg: DARK, shake: 12, draw: ({ d }) => (<Dark><PhoneScreen kind="bank" from={10000} to={-2900} dur={d * 0.8} /></Dark>) },
      { cam: { x: 1800, y: 600, z: 1.5 }, draw: () => (<><Apartment night rain upgraded /><Actor who="leo" x={1800} y={1000} expr="shocked" /></>) },
    ],
  },
  {
    text: "He didn't gamble it. He didn't lose his job. He made the same mistakes almost everyone makes, and nobody warned him.",
    shots: [{ cam: { x: 1800, y: 520, z: 1.6 }, to: { x: 1300, y: 540, z: 0.85 }, ...hud(-2900), draw: () => (<><Apartment night rain upgraded boxes={9} /><Actor who="leo" x={1800} y={1000} expr="sad" pose="slump" /></>) }],
  },
  {
    text: "So let's go back, and watch exactly where it went.",
    shots: [{ cam: wide, bg: DARK, label: "6 MONTHS EARLIER", draw: () => (<Dark><Calendar x={1200} y={380} weeks={6} perWeek={8} title="MONTHS AGO" /></Dark>) }],
  },

  /* ================= ACT 1: THE BONUS ================= */
  {
    text: "It started on a Friday. Leo's manager called him into her office.",
    shots: [{ cam: { x: 1400, y: 560, z: 0.95 }, to: { x: 1500, y: 560, z: 1.05 }, ...hud(312), draw: ({ d }) => (<><OfficeRoom /><Actor who="leo" x={800} to={1250} start={0} end={Math.round(d * 0.8)} expr="worried" /><Actor who="boss" x={1780} expr="happy" facing="left" pose="wave" /></>) }],
  },
  {
    text: "Great year, Leo. Here's your bonus.",
    shots: [
      {
        cam: { x: 1500, y: 520, z: 1.25 },
        ...hud(312),
        draw: () => (
          <>
            <OfficeRoom />
            <Actor who="leo" x={1250} expr="happy" />
            <Actor who="boss" x={1720} expr="happy" facing="left" pose="present">
              <Envelope dx={-170} dy={-330} />
            </Actor>
            <WBubble x={1760} y={150} lines={["Great year, Leo!"]} size={50} tail="right" at={3} />
          </>
        ),
      },
    ],
  },
  {
    text: "After taxes, ten thousand dollars landed in his account. More money than he'd ever had at once.",
    shots: [
      { cam: wide, bg: DARK, ...hud(312, 10000), draw: ({ d }) => (<Dark><PhoneScreen kind="bank" from={312} to={10000} dur={d} /></Dark>) },
    ],
  },
  {
    text: "And for the first time in his life, Leo felt rich.",
    shots: [{ cam: { x: 1300, y: 540, z: 1.05 }, ...hud(10000), draw: () => (<><OfficeRoom /><DollarFloat x={1300} /><Actor who="leo" x={1300} expr="happy" pose="cheer" /></>) }],
  },
  {
    text: "He told himself he'd save most of it. Probably. Eventually.",
    shots: [{ cam: { x: 1360, y: 680, z: 1.2 }, ...hud(10000), draw: () => (<><OfficeRoom /><Actor who="leo" x={1300} expr="happy" pose="think" /><WBubble x={1500} y={380} lines={["I'll save... later."]} thought size={46} at={6} /></>) }],
  },

  /* ================= ACT 2: LIFESTYLE CREEP ================= */
  {
    text: "Month one. His phone was a little slow, so he upgraded. Twelve hundred dollars.",
    shots: [
      { cam: { x: 1200, y: 540, z: 0.95 }, label: "MONTH 1", ...hud(10000), draw: ({ d }) => (<><PhoneStore /><Actor who="leo" x={500} to={1100} start={0} end={Math.round(d * 0.8)} expr="happy" /></>) },
      { cam: { x: 1200, y: 520, z: 1.2 }, ...hud(10000, 8800), draw: () => (<><PhoneStore /><Actor who="leo" x={1080} expr="happy" pose="cheer" /><PriceTag x={1420} y={300} text="$1,200" at={4} /></>) },
    ],
  },
  {
    text: "Month two. A nicer apartment, closer to work. Just four hundred more a month, plus a deposit and new furniture.",
    shots: [
      { cam: { x: 1250, y: 540, z: 0.9 }, label: "MONTH 2", ...hud(8800), draw: () => (<><Apartment /><Actor who="leo" x={1300} expr="neutral" pose="shrug" /></>) },
      { cam: { x: 1300, y: 540, z: 0.9 }, to: { x: 1400, y: 540, z: 1.0 }, ...hud(8800, 5300), draw: () => (<><Apartment upgraded /><Actor who="leo" x={1300} expr="happy" pose="cheer" /><PriceTag x={700} y={220} text="+$400/mo" at={6} s={0.7} /><PriceTag x={1850} y={330} text="-$3,500" at={20} s={0.7} /></>) },
    ],
  },
  {
    text: "Month three. A weekend trip with friends. Eighteen hundred dollars, but the photos looked amazing.",
    shots: [
      {
        cam: { x: 1200, y: 520, z: 1.0 },
        label: "MONTH 3",
        ...hud(5300, 3500),
        draw: () => (
          <>
            <Ocean heat={false} />
            <rect x={-3000} y={760} width={9000} height={400} fill="#f4d58d" />
            <Actor who="coworker" x={850} y={1000} expr="happy" pose="cheer" />
            <Actor who="leo" x={1200} y={1000} expr="happy" pose="cheer" />
            <Actor who="extraA" x={1550} y={1000} expr="happy" pose="wave" facing="left" />
            <PriceTag x={1200} y={220} text="$1,800" at={20} />
          </>
        ),
      },
    ],
  },
  {
    text: "And almost every night, food delivery. Plus streaming, music, and a gym he never went to. About six hundred dollars a month, quietly.",
    shots: [
      { cam: { x: 600, y: 540, z: 1.05 }, ...hud(3500, 2900), draw: ({ d }) => (<><Apartment night upgraded boxes={3} /><Actor who="extraB" x={250} to={420} start={0} end={Math.round(d * 0.5)} expr="happy" facing="right" /><Actor who="leo" x={820} expr="happy" facing="left" pose="wave" /></>) },
      { cam: { x: 900, y: 540, z: 0.85 }, ...hud(2900, 1700), draw: ({ d }) => (<><Apartment night upgraded boxes={12} growBoxes={[0, Math.round(d * 0.9)]} /><Actor who="leo" x={1800} expr="happy" pose="idle" /></>) },
    ],
  },
  {
    text: "None of these felt big. That's the trap. Economists call it lifestyle creep. When your income goes up, your spending quietly rises to match it.",
    shots: [
      { cam: wide, bg: DARK, label: "LIFESTYLE CREEP", ...hud(1700), draw: ({ d }) => (<Dark><CreepChart dur={d} /></Dark>) },
    ],
  },
  {
    text: "Each upgrade made the last one feel normal. The old apartment now felt small. The old phone felt ancient.",
    shots: [{ cam: { x: 1500, y: 520, z: 1.2 }, to: { x: 1400, y: 540, z: 0.95 }, ...hud(1700), draw: () => (<><Apartment upgraded boxes={6} /><Actor who="leo" x={1800} expr="neutral" pose="phone" /></>) }],
  },

  /* ================= ACT 3: THE CARD ================= */
  {
    text: "By month four, money was running low. So when a store offered ten percent off for opening a credit card, Leo signed up.",
    shots: [
      { cam: { x: 1100, y: 540, z: 1.0 }, label: "MONTH 4", ...hud(1700), draw: () => (<><Store /><Actor who="extraA" x={1400} expr="happy" facing="left" pose="present" /><Actor who="leo" x={1000} expr="neutral" /><WBubble x={1480} y={330} lines={["10% off today!"]} size={48} tail="right" at={6} /></>) },
      { cam: { x: 1200, y: 670, z: 1.15 }, ...hud(1700), draw: () => (<><Store /><Actor who="leo" x={1000} expr="happy" pose="thumbsup" /><Actor who="extraA" x={1400} expr="happy" facing="left" pose="present"><NewCard /></Actor></>) },
    ],
  },
  {
    text: "And something strange happened. Paying with a card didn't feel like spending. Studies have found people tend to spend more with cards than with cash.",
    shots: [
      { cam: { x: 1300, y: 540, z: 0.95 }, to: { x: 1700, y: 540, z: 0.95 }, ...hud(1700), draw: ({ d }) => (<><Store /><Actor who="leo" x={1000} to={1900} start={0} end={d} expr="happy" /></>) },
      { cam: wide, bg: DARK, label: "CARD > CASH", ...hud(1700), draw: () => (<Dark><PriceTag x={800} y={500} text="CASH" color="#80b918" /><PriceTag x={1600} y={500} text="CARD" color="#3a0ca3" s={1.4} /></Dark>) },
    ],
  },
  {
    text: "Then the first statement arrived. Minimum payment: forty dollars. Easy, he thought.",
    shots: [{ cam: wide, bg: DARK, ...hud(1700), draw: () => (<Dark><PhoneScreen kind="statement" /><Actor who="leo" x={1750} y={1000} expr="happy" pose="thumbsup" /></Dark>) }],
  },
  {
    text: "But that card charged almost twenty-five percent interest. At that rate, paying only the minimum on two thousand dollars could take almost twelve years, and cost nearly three thousand dollars in interest.",
    shots: [
      { cam: wide, bg: DARK, label: "MINIMUM ONLY", ...hud(1700), draw: ({ d }) => (<Dark><DebtBar from={2000} to={1950} dur={d} label="Card debt after a year of minimums" /></Dark>) },
      { cam: wide, bg: DARK, draw: ({ d }) => (<Dark><Calendar x={800} y={300} weeks={12} perWeek={Math.max(2, Math.floor(d / 14))} title="YEARS" /><PriceTag x={1550} y={540} text="+$2,887" /></Dark>) },
    ],
  },

  /* ================= ACT 4: THE SCAM ================= */
  {
    text: "Month five. Leo got a text.",
    shots: [{ cam: COUCH_CAM, label: "MONTH 5", ...hud(1100), draw: () => (<><Apartment night upgraded boxes={10} /><OnCouch expr="neutral" /></>) }],
  },
  {
    text: "Your bank account has been locked. Verify your details now.",
    shots: [{ cam: { x: 1200, y: 540, z: 1.05 }, bg: DARK, ...hud(1100), draw: () => (<Dark><PhoneScreen kind="text" /></Dark>) }],
  },
  {
    text: "He panicked, clicked, and typed in his login. Within an hour, two thousand dollars was gone.",
    shots: [
      { cam: COUCH_CAM, ...hud(1100), draw: () => (<><Apartment night upgraded boxes={10} /><OnCouch expr="worried" sweat /></>) },
      { cam: wide, bg: DARK, shake: 14, ...hud(1100, -900), draw: ({ d }) => (<Dark><PhoneScreen kind="bank" from={1100} to={-900} dur={d} /></Dark>) },
    ],
  },
  {
    text: "Here's what nobody told him. Real banks don't ask for your password by text. If you get a message like that, don't click. Call the number on the back of your card instead.",
    shots: [
      { cam: wide, bg: DARK, label: "NEVER CLICK", ...hud(-900), draw: () => (<Dark><PhoneScreen kind="text" scam /></Dark>) },
      { cam: { x: 1200, y: 640, z: 1.25 }, bg: DARK, label: "CALL YOUR BANK", draw: () => (<Dark><Actor who="leo" x={1200} y={1000} expr="determined" pose="phone"><HeldCard /></Actor></Dark>) },
    ],
  },

  /* ================= ACT 5: ROCK BOTTOM ================= */
  {
    text: "Month six. On the way to work, his car broke down.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.95 }, to: { x: 1350, y: 560, z: 1.1 }, label: "MONTH 6", shake: 6, ...hud(-1500), draw: () => (<><BrokenCar /><Actor who="leo" x={850} y={1000} expr="shocked" /></>) }],
  },
  {
    text: "The repair cost eight hundred dollars. He had no savings left, so it went on the credit card too.",
    shots: [{ cam: { x: 1200, y: 560, z: 1.0 }, ...hud(-1500, -2300), draw: () => (<><BrokenCar /><Actor who="leo" x={850} y={1000} expr="sad" pose="slump" /><PriceTag x={1300} y={250} text="$800" at={6} /></>) }],
  },
  {
    text: "Add the last month of delivery and subscriptions, and that's how Leo went from ten thousand dollars to owing almost three thousand, in six months.",
    shots: [
      { cam: { x: 900, y: 540, z: 0.85 }, ...hud(-2300, -2900), draw: () => (<><Apartment night rain upgraded boxes={14} /><Actor who="leo" x={1800} expr="sad" pose="slump" /></>) },
    ],
  },
  {
    text: "He sat in his nice apartment, holding his new phone, and realized he couldn't afford any of it.",
    // The story's peak: Leo finally realizes what happened. This is the only "Nobody told me!" moment.
    shots: [
      { cam: COUCH_CAM, to: { x: 1650, y: 540, z: 1.0 }, ...hud(-2900), draw: () => (<><Apartment night rain upgraded boxes={14} /><OnCouch expr="sad" /></>) },
      {
        w: 1.2,
        cam: { x: 1800, y: 500, z: 1.6 },
        shake: 10,
        overlay: ({ d }) => (<><BalanceHUD from={-2900} to={-2900} dur={d} /><NobodyToldMe at={6} /></>),
        draw: () => (<><Apartment night rain upgraded boxes={14} /><Actor who="leo" x={1800} expr="shocked" pose="cheer" /></>),
      },
    ],
  },

  /* ================= ACT 6: THE TURNAROUND ================= */
  {
    text: "That weekend, he met his friend Sam for coffee. Sam was the only person Leo knew who never seemed stressed about money.",
    shots: [{ cam: { x: 1150, y: 560, z: 0.95 }, ...hud(-2900), draw: () => (<><Cafe /><Counter /><Actor who="leo" x={900} y={1050} expr="sad" /><Actor who="coworker" x={1400} y={1050} expr="happy" facing="left" /><Cup x={1150} y={770} s={0.6} /></>) }],
  },
  {
    text: "Money isn't about how much you earn, Sam said. It's about how much you keep. Here are four rules.",
    shots: [{ cam: { x: 1250, y: 500, z: 1.3 }, draw: () => (<><Cafe /><Counter /><Actor who="coworker" x={1400} y={1050} expr="happy" facing="left" pose="present" /><WBubble x={1320} y={170} lines={["It's not what you earn.", "It's what you keep."]} size={44} tail="right" at={6} /></>) }],
  },
  {
    text: "Rule one: track every dollar for thirty days. When Leo did, he found over four hundred dollars a month going to delivery and subscriptions he barely noticed.",
    shots: [
      { cam: wide, bg: DARK, label: "RULE 1: TRACK IT", ...hud(-2900), draw: () => (<Dark><PhoneScreen kind="subs" /><Actor who="leo" x={1750} y={1000} expr="shocked" /></Dark>) },
    ],
  },
  {
    text: "Rule two: kill high-interest debt first. Every dollar you pay toward a card charging twenty-five percent saves you twenty-five percent. That's a better return than almost any investment.",
    shots: [{ cam: wide, bg: DARK, label: "RULE 2: KILL THE DEBT", ...hud(-2900, -1500), draw: ({ d }) => (<Dark><DebtBar from={2900} to={1500} dur={d} label="Card debt" /></Dark>) }],
  },
  {
    text: "Rule three: build an emergency fund. Aim for three to six months of basic expenses, so the next broken car doesn't turn into new debt.",
    shots: [{ cam: wide, bg: DARK, label: "RULE 3: EMERGENCY FUND", draw: ({ d }) => (<Dark><Actor who="leo" x={900} y={1000} expr="determined" pose="present" /><Jar x={1350} y={860} dur={d} label="EMERGENCY" showYear={false} /></Dark>) }],
  },
  {
    text: "Rule four: pay yourself first. On payday, move money into savings automatically, before you have the chance to spend it.",
    shots: [{ cam: wide, bg: DARK, label: "RULE 4: PAY YOURSELF FIRST", draw: ({ d }) => (<Dark><PriceTag x={700} y={450} text="PAYDAY" color="#2a9d8f" /><SpeedLines x={1150} y={760} /><Jar x={1450} y={860} dur={d} label="SAVINGS" showYear={false} /></Dark>) }],
  },
  {
    text: "So Leo canceled what he didn't use, cooked at home, and sold the big TV. Eight months later, the card was paid off.",
    shots: [
      { cam: { x: 700, y: 540, z: 0.95 }, ...hud(-1500, -400), draw: ({ d }) => (<><Apartment upgraded tv={false} /><Actor who="leo" x={1300} to={300} start={0} end={d} expr="determined" pose="present" /></>) },
      { cam: wide, bg: DARK, label: "8 MONTHS LATER", ...hud(-400, 0), draw: () => (<Dark><Confetti /><Actor who="leo" x={1200} y={1000} expr="happy" pose="cheer" /></Dark>) },
    ],
  },
  {
    text: "A year after that, he had a full emergency fund, and money invested for the long run.",
    shots: [{ cam: wide, bg: DARK, label: "1 YEAR LATER", ...hud(0, 9000), draw: ({ d }) => (<Dark><Actor who="leo" x={850} y={1000} expr="happy" pose="thumbsup" /><Jar x={1300} y={860} dur={d} label="EMERGENCY" showYear={false} /><Jar x={1700} y={860} dur={d} label="INVEST" showYear={false} /></Dark>) }],
  },
  {
    text: "Leo didn't need more money. He needed a plan for the money he already had.",
    shots: [{ cam: { x: 1000, y: 560, z: 1.0 }, to: { x: 1400, y: 560, z: 1.0 }, ...hud(9000), draw: ({ d }) => (<><BrokenCar x={-2000} /><Actor who="leo" x={800} to={1600} start={0} end={d} expr="happy" /></>) }],
  },
  {
    text: "And if another ten thousand dollars ever lands in his account? This time, he knows exactly what to do.",
    shots: [{ cam: wide, bg: DARK, ...hud(9000, 19000), draw: ({ d }) => (<Dark><PhoneScreen kind="bank" x={900} from={9000} to={19000} dur={d} /><Actor who="leo" x={1550} y={1000} expr="determined" pose="thumbsup" /></Dark>) }],
  },
  {
    text: "Which of these mistakes have you made? Be honest in the comments. And subscribe, because next time, Leo gets offered his dream job, with a catch.",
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
];

/* ---------- extra story beats, inserted after the line that starts with the given words ---------- */
function insertAfter(after: string, line: Line) {
  const j = LINES.findIndex((l) => l.text.startsWith(after));
  if (j < 0) throw new Error(`anchor not found: ${after}`);
  LINES.splice(j + 1, 0, line);
}
const leoWalkOffice: Line = {
  text: "Leo was twenty-four, two years into his first real job, and he'd never had more than a few hundred dollars saved.",
  shots: [{ cam: { x: 1000, y: 520, z: 1.3 }, to: { x: 1100, y: 520, z: 1.15 }, ...hud(312), draw: () => (<><OfficeRoom /><Actor who="leo" x={1000} expr="neutral" pose="idle" /><WBubble x={1200} y={170} lines={["$312"]} thought size={56} at={8} /></>) }],
};
insertAfter("It started on a Friday", leoWalkOffice);
insertAfter("Month one. His phone", {
  text: "The old phone worked fine. But the new one had a better camera, and everyone at work seemed to have one.",
  shots: [{ cam: { x: 1200, y: 520, z: 1.2 }, ...hud(8800), draw: () => (<><PhoneStore /><Actor who="leo" x={1000} expr="happy" pose="phone" /><Actor who="extraA" x={1450} expr="happy" facing="left" pose="phone" /></>) }],
});
insertAfter("Month two. A nicer apartment", {
  text: "His rent went from twelve hundred to sixteen hundred a month. That's almost five thousand dollars more every year, and it felt like nothing.",
  shots: [{ cam: wide, bg: DARK, label: "+$4,800 A YEAR", ...hud(5300), draw: ({ d }) => (<Dark><PriceTag x={750} y={420} text="$1,200" color="#8d99ae" strike={20} /><PriceTag x={1600} y={420} text="$1,600" at={25} /><Calendar x={1200} y={620} weeks={12} perWeek={Math.max(2, Math.floor(d / 14))} title="MONTHS" /></Dark>) }],
});
insertAfter("Month three. A weekend trip", {
  text: "He didn't regret it. Experiences matter. But he didn't plan for it either, and that's the difference.",
  shots: [{ cam: { x: 1200, y: 640, z: 1.35 }, ...hud(3500), draw: () => (<><Ocean heat={false} /><rect x={-3000} y={760} width={9000} height={400} fill="#f4d58d" /><Actor who="leo" x={1200} y={1000} expr="happy" pose="think" /></>) }],
});
insertAfter("And almost every night, food delivery", {
  text: "Twenty dollars here, fifteen dollars there. It never felt like real money, because it never left his account all at once.",
  shots: [{ cam: { x: 700, y: 540, z: 1.0 }, ...hud(1700), draw: () => (<><Apartment night upgraded boxes={12} /><PriceTag x={500} y={230} text="$20" s={0.7} at={4} /><PriceTag x={900} y={330} text="$15" s={0.7} at={14} /><PriceTag x={1300} y={220} text="$18" s={0.7} at={24} /><Actor who="leo" x={1800} expr="happy" pose="phone" /></>) }],
});
insertAfter("None of these felt big", {
  text: "And it's not just people like Leo. Plenty of people with big incomes, even doctors and lawyers, still live paycheck to paycheck.",
  shots: [{ cam: wide, bg: DARK, label: "BIG INCOME ≠ RICH", ...hud(1700), draw: () => (<Dark><Actor who="boss" x={800} y={1000} expr="worried" pose="shrug" /><Actor who="extraA" x={1200} y={1000} expr="tired" /><Actor who="extraB" x={1600} y={1000} expr="worried" pose="phone" /></Dark>) }],
});
insertAfter("Then the first statement arrived", {
  text: "So Leo paid the forty dollars, felt responsible, and kept swiping. Here's the catch: most of a minimum payment goes to interest, so the balance barely moves.",
  shots: [{ cam: { x: 1300, y: 540, z: 1.0 }, ...hud(1700), draw: ({ d }) => (<><Store /><Actor who="leo" x={900} to={1700} start={0} end={d} expr="happy"><SpeedLines x={0} y={0} /></Actor></>) }],
});
insertAfter("Your bank account has been locked", {
  text: "The message looked real. It used his bank's name, and it had a deadline. Scammers count on panic, because people in a panic don't stop to think.",
  shots: [{ cam: { ...COUCH_CAM, z: 1.6, y: 520 }, ...hud(1100), draw: () => (<><Apartment night upgraded boxes={10} /><OnCouch expr="shocked" sweat /></>) }],
});
insertAfter("He panicked, clicked", {
  text: "He called his bank right away. They opened a case and froze the account, but there was no guarantee he'd get that money back.",
  shots: [{ cam: { x: 1500, y: 520, z: 1.2 }, ...hud(-900), draw: () => (<><Apartment night upgraded boxes={10} /><Actor who="leo" x={1500} expr="sad" pose="phone" /></>) }],
});
insertAfter("Here's what nobody told him. Real banks", {
  text: "And turn on two-factor authentication, so a stolen password alone isn't enough to get into your account.",
  shots: [{ cam: wide, bg: DARK, label: "TURN ON 2FA", ...hud(-900), draw: () => (<Dark><PhoneScreen kind="bank" x={1200} from={-900} to={-900} dur={60} /></Dark>) }],
});
insertAfter("The repair cost eight hundred", {
  text: "That's the real danger of having no savings. Every surprise becomes debt, and every debt comes with interest.",
  shots: [{ cam: wide, bg: DARK, label: "NO SAVINGS = NEW DEBT", ...hud(-2300), draw: ({ d }) => (<Dark><DebtBar from={2300} to={2300} dur={d} label="Card debt" /></Dark>) }],
});
insertAfter("That weekend, he met his friend Sam", {
  text: "I don't get it, Leo said. I make more money than ever. That's exactly why, Sam said.",
  shots: [
    { cam: { x: 1000, y: 500, z: 1.4 }, ...hud(-2900), draw: () => (<><Cafe /><Counter /><Actor who="leo" x={900} y={1050} expr="worried" pose="shrug" /><WBubble x={1050} y={170} lines={["I make more", "than ever!"]} size={46} at={4} /></>) },
    { cam: { x: 1350, y: 500, z: 1.4 }, draw: () => (<><Cafe /><Counter /><Actor who="coworker" x={1400} y={1050} expr="happy" facing="left" pose="present" /><WBubble x={1350} y={190} lines={["That's exactly why."]} size={46} tail="right" at={4} /></>) },
  ],
});
insertAfter("Rule one: track every dollar", {
  text: "No fancy budget app. Just writing down every single purchase for a month. The hardest part wasn't the math. It was admitting where the money really went.",
  shots: [{ cam: { x: 1500, y: 680, z: 1.2 }, ...hud(-2900), draw: () => (<><Apartment upgraded boxes={14} /><Actor who="leo" x={1500} expr="worried" pose="write" /></>) }],
});
insertAfter("Rule two: kill high-interest debt", {
  text: "He paid every minimum on time, and put everything extra toward the card with the highest interest. It's called the avalanche method.",
  shots: [{ cam: wide, bg: DARK, label: "AVALANCHE METHOD", ...hud(-1500), draw: ({ d }) => (<Dark><DebtBar from={1500} to={900} dur={d} label="Highest-interest debt first" color="#ffb703" /></Dark>) }],
});
insertAfter("Rule three: build an emergency fund", {
  text: "He started small. Fifty dollars a week. That's twenty-six hundred dollars a year, without noticing much.",
  shots: [{ cam: wide, bg: DARK, label: "$50 A WEEK", draw: () => (<Dark><CountUpLine /></Dark>) }],
});
insertAfter("Rule four: pay yourself first", {
  text: "That's it, Leo asked? That's it, Sam said. Simple isn't the same as easy.",
  shots: [{ cam: { x: 1150, y: 520, z: 1.05 }, draw: () => (<><Cafe /><Counter /><Actor who="leo" x={900} y={1050} expr="determined" /><Actor who="coworker" x={1400} y={1050} expr="happy" facing="left" pose="thumbsup" /><WBubble x={1350} y={190} lines={["Simple isn't easy."]} size={46} tail="right" at={6} /></>) }],
});

insertAfter("His rent went from twelve hundred", {
  text: "And the furniture? He split it into four interest-free payments with buy now, pay later. It felt free. Until three different payment plans were due in the same week.",
  shots: [
    { cam: { x: 1500, y: 540, z: 1.0 }, label: "BUY NOW, PAY LATER", ...hud(5300), draw: () => (<><Apartment upgraded /><Actor who="leo" x={1300} expr="happy" pose="thumbsup" /><PriceTag x={1850} y={300} text="4 x $375" s={0.75} at={6} /></>) },
    { cam: wide, bg: DARK, shake: 8, ...hud(5300), draw: () => (<Dark><PriceTag x={700} y={360} text="DUE FRI" at={2} /><PriceTag x={1200} y={560} text="DUE FRI" at={12} /><PriceTag x={1700} y={360} text="DUE FRI" at={22} /><Actor who="leo" x={1200} y={1050} expr="shocked" scale={0.8} /></Dark>) },
  ],
});
insertAfter("A year after that, he had a full emergency fund", {
  text: "So what should Leo have done with that ten thousand dollars on day one? Here's the do-over plan.",
  shots: [{ cam: wide, bg: DARK, label: "THE DO-OVER PLAN", draw: ({ d }) => (<Dark><PhoneScreen kind="bank" x={1200} from={10000} to={10000} dur={d} /></Dark>) }],
});
insertAfter("So what should Leo have done", {
  text: "First, if you have any high-interest debt, pay it off. Then put enough aside to cover three to six months of basic expenses.",
  shots: [{ cam: wide, bg: DARK, label: "1. DEBT  2. EMERGENCY FUND", draw: ({ d }) => (<Dark><DebtBar from={2000} to={0} dur={d * 0.5} label="High-interest debt" color="#e63946" /><Jar x={1960} y={900} dur={d} label="EMERGENCY" showYear={false} /></Dark>) }],
});
insertAfter("First, if you have any high-interest debt", {
  text: "Next, spend a small part on something you actually enjoy, guilt-free. Plans that ban all fun usually fail.",
  shots: [{ cam: { x: 1200, y: 540, z: 1.0 }, label: "3. GUILT-FREE FUN", draw: () => (<><Ocean heat={false} /><rect x={-3000} y={760} width={9000} height={400} fill="#f4d58d" /><Actor who="leo" x={1200} y={1000} expr="happy" pose="cheer" /><PriceTag x={1600} y={260} text="10%" color="#2a9d8f" /></>) }],
});
insertAfter("Next, spend a small part on something", {
  text: "And invest the rest for the long run, in something simple and diversified, and leave it alone. Time does most of the work.",
  shots: [{ cam: wide, bg: DARK, label: "4. INVEST FOR THE LONG RUN", draw: ({ d }) => (<Dark><Actor who="leo" x={800} y={1000} expr="determined" pose="present" /><Jar x={1350} y={880} dur={d} label="INVEST" showYear={false} /><text x={1350} y={1040} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={30} fill="#8d99ae">Not financial advice</text></Dark>) }],
});


export const EP03: ShortDef = { id: "ep03", lines: LINES, voice: voice as VoiceData, bg: DARK, landscape: true };

export const Ep03Video: React.FC = () => (
  <AbsoluteFill>
    <ShortVideo def={EP03} />
  </AbsoluteFill>
);
