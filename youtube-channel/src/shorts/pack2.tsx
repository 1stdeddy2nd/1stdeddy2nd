/**
 * Shorts pack 2: four Shorts cut from the two long stories.
 *  - d1-scam, d2-minimum: Leo's money story ("He Turned a $10,000 Bonus Into Debt in 6 Months")
 *  - e1-tide, e2-signal: Kai's island story ("How to Survive 60 Days Alone on an Island")
 *
 * Fact notes:
 *  - Banks don't ask for passwords or one-time codes by text; call the number on the back of the card.
 *  - Minimum-payment math (illustration): $2,000 at 24.9% APR, minimum = 1% of balance + interest ($25 floor):
 *    ~145 months (~12 years) and ~$3,017 interest. Adding $50/month: ~31 months (~2.6 years), ~$662 interest.
 *    First month: interest ≈ $41.50 of a ≈ $61.50 minimum.
 *  - The seaweed/debris line marks roughly how far the last high tide reached; many coasts get two high tides a day.
 *  - Three of anything (fires, whistle blasts) is a widely recognized distress signal; green leaves make thick white smoke.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Actor, Calendar } from "./kit";
import { ShortVideo, type Line, type ShortDef, type VoiceData } from "./engine";
import { DataBg, PriceTag } from "./worlds";
import { Apartment, PhoneScreen } from "../long/story";
import { HeldCard, OnCouch } from "../long/ep03";
import { CAMP, FIRES, FIRST, Flooding, FishingBoat, K, LeafPile, OnDeck, SignalFire, Torch, fireSet, front } from "../long/ep04";
import { Island, SOS, Shelter } from "../long/island";
import scamVoice from "../../public/audio/d1-scam/voice.json";
import minVoice from "../../public/audio/d2-minimum/voice.json";
import tideVoice from "../../public/audio/e1-tide/voice.json";
import signalVoice from "../../public/audio/e2-signal/voice.json";

const DARK = "#0d1124";
const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Leo = (p: Omit<React.ComponentProps<typeof Actor>, "who">) => <Actor who="leo" {...p} />;
const PHONE = { x: 1200, y: 560, z: 0.95 };
const COUCH = { x: 1820, y: 600, z: 1.0 };

/* ================= d1: the scam text ================= */
const scamLines: Line[] = [
  { text: "If your bank texts you this, don't click.", shots: [{ cam: PHONE, bg: DARK, label: "DON'T CLICK", draw: () => (<><DataBg /><PhoneScreen kind="text" /></>) }] },
  { text: "Your account has been locked. Verify now.", shots: [{ cam: { ...PHONE, z: 1.25 }, bg: DARK, shake: 8, draw: () => (<><DataBg /><PhoneScreen kind="text" /></>) }] },
  { text: "It looks real. It has your bank's name, and a deadline.", shots: [{ cam: COUCH, draw: () => (<><Apartment night upgraded boxes={10} /><OnCouch expr="shocked" /></>) }] },
  {
    text: "That deadline is the trick. Scammers want you to panic, so you don't stop to think.",
    shots: [{ cam: COUCH, label: "PANIC = MISTAKES", draw: () => (<><Apartment night upgraded boxes={10} /><OnCouch expr="worried" sweat /></>) }],
  },
  { text: "Real banks won't ask for your password or a one-time code in a text.", shots: [{ cam: PHONE, bg: DARK, label: "BANKS DON'T ASK", draw: () => (<><DataBg /><PhoneScreen kind="text" scam /></>) }] },
  {
    text: "So don't click the link. Call the number on the back of your card, and ask if it's real.",
    shots: [{ cam: { x: 1200, y: 640, z: 0.95 }, bg: DARK, label: "CALL YOUR BANK", draw: () => (<><DataBg /><Leo x={1200} y={1000} expr="determined" pose="phone"><HeldCard /></Leo></>) }],
  },
  { text: "And turn on two-factor authentication, so a stolen password alone isn't enough.", shots: [{ cam: PHONE, bg: DARK, label: "TURN ON 2FA", draw: () => (<><DataBg /><PhoneScreen kind="bank" from={1100} to={1100} dur={60} /></>) }] },
  {
    text: "Leo learned this the hard way. One click cost him two thousand dollars.",
    shots: [{ cam: PHONE, bg: DARK, shake: 10, draw: ({ d }) => (<><DataBg /><PhoneScreen kind="bank" from={1100} to={-900} dur={d} /></>) }],
  },
];

/* ================= d2: the minimum-payment trap ================= */
export const Bill: React.FC = () => (
  <g transform="translate(1200 450)">
    <rect x={-300} y={-360} width={600} height={620} rx={30} fill="#fff" stroke="#1b1b1b" strokeWidth={8} />
    <rect x={-300} y={-360} width={600} height={110} rx={30} fill="#3a0ca3" />
    <text x={0} y={-290} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={46} fill="#fff">CARD STATEMENT</text>
    <text x={0} y={-180} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={36} fill="#6c757d">Balance</text>
    <text x={0} y={-100} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={84} fill="#1b1b1b">$2,000</text>
    <rect x={-220} y={-40} width={440} height={170} rx={20} fill="#fff3b0" stroke="#e9c46a" strokeWidth={5} />
    <text x={0} y={10} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={34} fill="#6c757d">Minimum due</text>
    <text x={0} y={100} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={88} fill="#2a9d8f">$61</text>
    <text x={0} y={210} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill="#e63946">APR 24.9%</text>
  </g>
);
/** Where one $61 payment goes: about $41 interest, about $20 off the debt. */
const PaymentSplit: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [10, d * 0.6], [0, 1], { ...ease });
  return (
    <g transform="translate(1200 560)">
      <text x={0} y={-300} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={60} fill="#fff">YOUR $61 PAYMENT</text>
      <rect x={-420} y={-200} width={840} height={150} rx={24} fill="#2b2f3f" stroke="#fff" strokeWidth={5} />
      <rect x={-420} y={-200} width={840 * 0.675 * p} height={150} rx={24} fill="#e63946" />
      <rect x={-420 + 840 * 0.675} y={-200} width={840 * 0.325 * Math.max(0, p * 2 - 1)} height={150} rx={0} fill="#2a9d8f" />
      <text x={-140} y={60} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={64} fill="#ff6b6b" opacity={p}>$41 INTEREST</text>
      <text x={0} y={170} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={56} fill="#52b788" opacity={Math.max(0, p * 2 - 1)}>$20 OFF THE DEBT</text>
    </g>
  );
};
const minLines: Line[] = [
  { text: "This sixty dollar payment is a trap.", shots: [{ cam: { x: 1200, y: 560, z: 0.8 }, bg: DARK, draw: () => (<><DataBg /><Bill /></>) }] },
  {
    text: "Leo owed two thousand dollars on his credit card, and the minimum payment was only about sixty.",
    shots: [{ cam: { x: 1200, y: 640, z: 0.95 }, bg: DARK, draw: () => (<><DataBg /><Leo x={1200} y={1000} expr="happy" pose="thumbsup" /><PriceTag x={1200} y={230} text="$61 / month" at={6} s={0.8} /></>) }],
  },
  {
    text: "Easy, he thought. But the card charged almost twenty-five percent interest.",
    shots: [{ cam: { x: 1200, y: 640, z: 0.95 }, bg: DARK, draw: () => (<><DataBg /><Leo x={1200} y={1000} expr="shocked" /><PriceTag x={1200} y={230} text="24.9% APR" at={6} s={0.8} /></>) }],
  },
  { text: "So about forty dollars of every payment was just interest. The balance barely moved.", shots: [{ cam: { x: 1200, y: 560, z: 0.62 }, bg: DARK, draw: ({ d }) => (<><DataBg /><PaymentSplit d={d} /></>) }] },
  {
    text: "Paying only the minimum, it takes about twelve years, and around three thousand dollars in interest.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.62 }, bg: DARK, label: "MINIMUM ONLY", draw: ({ d }) => (<><DataBg /><Calendar x={1200} y={300} weeks={12} perWeek={Math.max(2, Math.floor(d / 14))} title="YEARS" /><PriceTag x={1200} y={590} text="+$3,000" at={Math.round(d * 0.5)} /></>) }],
  },
  {
    text: "But just fifty dollars extra a month clears it in under three years, and saves over two thousand dollars.",
    shots: [{ cam: { x: 1200, y: 560, z: 0.62 }, bg: DARK, label: "+$50 A MONTH", draw: ({ d }) => (<><DataBg /><Calendar x={1200} y={300} weeks={3} perWeek={Math.max(2, Math.floor(d / 5))} title="YEARS" /><PriceTag x={1200} y={590} text="SAVE $2,350" color="#2a9d8f" at={Math.round(d * 0.5)} /></>) }],
  },
  { text: "Pay more than the minimum. Every single month.", shots: [{ cam: { x: 1200, y: 640, z: 0.95 }, bg: DARK, label: "THE FIX", draw: () => (<><DataBg /><Leo x={1200} y={1000} expr="determined" pose="thumbsup" /></>) }] },
];

/* ================= e1: never build your shelter here ================= */
const RisingTide: React.FC<{ d: number; peaks: number[] }> = ({ d, peaks }) => {
  const f = useCurrentFrame();
  const n = peaks.length;
  const ph = (f / d) * n;
  const i = Math.min(n - 1, Math.floor(ph));
  const tide = 0.1 + (peaks[i] - 0.1) * Math.sin((ph - i) * Math.PI);
  return <Island tide={tide} />;
};
const XMark: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) scale(1 0.5)`}>
    <line x1={-70} y1={-70} x2={70} y2={70} stroke="#e63946" strokeWidth={24} strokeLinecap="round" />
    <line x1={70} y1={-70} x2={-70} y2={70} stroke="#e63946" strokeWidth={24} strokeLinecap="round" />
  </g>
);
const tideLines: Line[] = [
  { text: "Never build your shelter here.", shots: [{ cam: { x: 1400, y: 640, z: 0.85 }, label: "NOT HERE", draw: () => (<><Island tide={0.1} /><XMark x={FIRST - 120} y={960} /><K x={FIRST + 150} expr="determined" pose="point" facing="left" /></>) }] },
  {
    text: "This flat, soft sand near the water looks perfect. That's exactly the problem.",
    shots: [{ cam: { x: 1200, y: 640, z: 0.85 }, draw: () => (<><Island tide={0.1} /><Shelter x={FIRST} y={980} /><K x={front(FIRST) - 120} expr="happy" pose="thumbsup" /></>) }],
  },
  { text: "It's flat because the sea covers it at high tide.", shots: [{ cam: { x: 1250, y: 640, z: 0.75 }, shake: 6, draw: ({ d }) => <Flooding d={d} from={1060} to={985} /> }] },
  {
    text: "Look for this instead. A line of dried seaweed and debris.",
    shots: [{ cam: { x: 1420, y: 760, z: 1.0 }, label: "THE SEAWEED LINE", draw: () => (<><Island tide={0.1} /><ellipse cx={1350} cy={900} rx={130} ry={240} fill="#ffcf5a" opacity={0.35} /><K x={1580} expr="determined" pose="point" facing="left" /></>) }],
  },
  { text: "That's roughly where the last high tide reached.", shots: [{ cam: { x: 1250, y: 640, z: 0.7 }, label: "LAST HIGH TIDE", draw: ({ d }) => <RisingTide d={d * 2} peaks={[0.75]} /> }] },
  { text: "Many beaches get two high tides a day, and some reach even higher.", shots: [{ cam: { x: 1250, y: 640, z: 0.7 }, label: "2 HIGH TIDES A DAY", draw: ({ d }) => <RisingTide d={d} peaks={[0.7, 0.85]} /> }] },
  { text: "So build well above it, close to the trees and out of the wind.", shots: [{ cam: { x: 1620, y: 640, z: 0.8 }, label: "BUILD ABOVE IT", draw: () => (<><Island tide={0.1} /><Shelter x={CAMP} y={980} /><K x={front(CAMP) - 120} expr="happy" pose="thumbsup" /></>) }] },
  {
    text: "Kai learned that the hard way, at two in the morning.",
    shots: [{ cam: { x: front(FIRST) + 150, y: 760, z: 1.1 }, shake: 10, draw: ({ d }) => (<Flooding d={d} from={1005} to={990}><K x={front(FIRST) + 110} y={985} scale={1.0} expr="shocked" pose="sit" facing="left" /></Flooding>) }],
  },
];

/* ================= e2: the rule of three ================= */
const signalLines: Line[] = [
  {
    text: "From a ship, one person on a beach is almost impossible to see.",
    shots: [{ cam: { x: 1250, y: 640, z: 1.1 }, to: { x: 1300, y: 560, z: 0.3 }, draw: () => (<><Island /><K x={1250} expr="sad" scale={0.9} /></>) }],
  },
  { text: "So survivors use the rule of three.", shots: [{ cam: { x: 2230, y: 640, z: 0.72 }, label: "RULE OF THREE", draw: () => (<><Island />{fireSet([0, 0, 0])}<K x={1990} expr="determined" pose="point" /></>) }] },
  {
    text: "Three fires in a triangle is a widely recognized call for help.",
    shots: [{ cam: { x: 2270, y: 600, z: 0.72 }, label: "3 FIRES = HELP", draw: ({ d }) => { const f = useCurrentFrame(); const lit = [0.05, 0.25, 0.45].map((a) => interpolate(f, [d * a, d * a + 30], [0, 1], ease)); return (<><Island />{fireSet(lit)}</>); } }],
  },
  {
    text: "In daylight, add green leaves. They make thick white smoke that's easy to spot.",
    shots: [{ cam: { x: 2300, y: 520, z: 0.72 }, label: "GREEN LEAVES = SMOKE", draw: () => (<><Island /><SignalFire x={2230} y={990} lit={1} s={1} /><LeafPile x={2470} /><K x={1990} expr="determined" pose="present" /></>) }],
  },
  {
    text: "And spell S O S on the sand. Huge, with rocks and logs, so the wind and waves can't erase it.",
    shots: [{ cam: { x: 1490, y: 720, z: 0.62 }, label: "SOS", draw: ({ d }) => (<><Island /><SOS x={1490} y={880} dur={d} /></>) }],
  },
  {
    text: "Then the moment a boat appears, light everything at once.",
    shots: [
      { w: 0.6, cam: { x: 820, y: 560, z: 0.8 }, draw: ({ d }) => { const f = useCurrentFrame(); return (<><Island /><FishingBoat x={interpolate(f, [0, d], [560, 700])} y={600} s={0.5} /></>); } },
      {
        cam: { x: 2200, y: 600, z: 0.75 },
        draw: ({ d }) => {
          const f = useCurrentFrame();
          const lit = [0.1, 0.35, 0.6].map((a) => interpolate(f, [d * a, d * a + 30], [0, 1], ease));
          const kx = interpolate(f, [0, d * 0.1, d * 0.35, d * 0.6, d], [1700, FIRES[0] - 300, FIRES[1] - 300, FIRES[2] - 300, 1900], ease);
          return (<><Island />{fireSet(lit)}<K x={kx} expr="determined" pose="present"><Torch /></K></>);
        },
      },
    ],
  },
  { text: "That's how Kai got rescued on day sixty.", shots: [{ cam: { x: 900, y: 560, z: 0.6 }, draw: ({ d }) => <OnDeck d={d} /> }] },
];

export const PACK2: ShortDef[] = [
  { id: "d1-scam", lines: scamLines, voice: scamVoice as VoiceData, bg: DARK },
  { id: "d2-minimum", lines: minLines, voice: minVoice as VoiceData, bg: DARK },
  { id: "e1-tide", lines: tideLines, voice: tideVoice as VoiceData, bg: "#48cae4" },
  { id: "e2-signal", lines: signalLines, voice: signalVoice as VoiceData, bg: "#48cae4" },
];

export const Pack2Short: React.FC<{ id: string }> = ({ id }) => {
  const def = PACK2.find((d) => d.id === id)!;
  return (
    <AbsoluteFill>
      <ShortVideo def={def} />
    </AbsoluteFill>
  );
};
