export type Expression =
  | "neutral"
  | "happy"
  | "sad"
  | "shocked"
  | "worried"
  | "determined"
  | "tired"
  | "asleep";

export type Pose =
  | "idle"
  | "cheer"
  | "wave"
  | "point"
  | "think"
  | "phone"
  | "shrug"
  | "slump"
  | "walk"
  | "present"
  | "type"
  | "run"
  | "thumbsup"
  | "sit"
  | "sleep"
  | "drill"
  | "swim"
  | "carry"
  | "text"
  | "seat"
  | "seattext"
  | "write"
  | "basket"
  | "hold";

export type Who = "leo" | "boss" | "coworker" | "extraA" | "extraB" | "extraC";

export type PersonSpec = {
  who: Who;
  expr?: Expression;
  pose?: Pose;
  /** Horizontal position, 0 = left edge, 1 = right edge */
  x: number;
  scale?: number;
  facing?: "left" | "right";
  enter?: "left" | "right" | "pop" | "none";
};

export type Setting = "office" | "home" | "bathroom" | "street" | "abstract";

export type PropName = "desk" | "paycheck" | "bills" | "notebook" | "plant";

export type Visual =
  | { kind: "title"; text: string; sub?: string }
  | { kind: "chapter"; number: number; title: string }
  | {
      kind: "scene";
      setting: Setting;
      people: PersonSpec[];
      props?: PropName[];
      label?: string;
      bubble?: { text: string; type: "speech" | "thought"; from: number; speaker?: number };
    }
  | {
      kind: "stat";
      value: number;
      prefix?: string;
      suffix?: string;
      label: string;
      source?: string;
      expr?: Expression;
    }
  | { kind: "checklist"; title: string; items: string[] }
  | {
      kind: "compare";
      left: { title: string; items: string[] };
      right: { title: string; items: string[] };
    }
  | {
      kind: "growth";
      title: string;
      monthly: number;
      rate: number;
      endAge: number;
      starts: number[];
      note?: string;
    }
  | { kind: "endcard"; question: string; next: string };

export type Scene = {
  /** Narration text. Becomes captions now and voice-over later. */
  text: string;
  visual: Visual;
  /** Optional fixed duration in seconds (otherwise estimated from words) */
  seconds?: number;
};

export type Episode = {
  id: string;
  title: string;
  scenes: Scene[];
};
