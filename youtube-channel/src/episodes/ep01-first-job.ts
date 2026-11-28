import type { Episode } from "../types";

/**
 * Episode 1: What Nobody Tells You About Your First Job
 * Each scene = one narration line + one visual.
 * Facts used:
 *  - Gallup (onboarding perspective paper): only 12% of employees strongly agree their organization does a great job onboarding new employees.
 *  - NACE Job Outlook 2025: problem-solving 88.3%, teamwork 81.0%, written communication 77.1% of employers.
 *  - BLS Employee Tenure (Jan 2026, released Sep 2026): median 4.1 years overall, 3.0 years for ages 25-34.
 *  - $200/month, 7% average annual return: age 22->65 ≈ $595k, age 32->65 ≈ $285k (annual compounding).
 */
export const ep01: Episode = {
  id: "Ep01",
  title: "What Nobody Tells You About Your First Job",
  scenes: [
    // ---------- HOOK ----------
    {
      text: "At twenty-two, Leo got the call. He got the job. He celebrated like his life was finally starting.",
      visual: {
        kind: "scene",
        setting: "home",
        people: [{ who: "leo", expr: "happy", pose: "cheer", x: 0.5, enter: "pop" }],
        label: "AGE 22",
      },
    },
    {
      text: "Six months later, he was sitting in a bathroom stall at work, wondering why he felt so lost.",
      visual: {
        kind: "scene",
        setting: "bathroom",
        people: [{ who: "leo", expr: "sad", pose: "slump", x: 0.5 }],
        label: "6 MONTHS LATER",
      },
    },
    {
      text: "He wasn't lazy. He wasn't stupid. He just didn't know the rules.",
      visual: {
        kind: "scene",
        setting: "bathroom",
        people: [{ who: "leo", expr: "worried", pose: "shrug", x: 0.5 }],
        bubble: { text: "What am I doing wrong?", type: "thought", from: 0.2 },
      },
    },
    {
      text: "Because there are rules to your first job. Unwritten ones. And nobody tells you what they are.",
      visual: {
        kind: "title",
        text: "What Nobody Tells You About Your First Job",
        sub: "The unwritten rules",
      },
    },
    // ---------- PROMISE ----------
    {
      text: "In this video, we'll follow Leo through his first year at work, and look at the five things nobody tells you. The things school skipped, your parents forgot, and your boss assumes you already know.",
      visual: {
        kind: "checklist",
        title: "5 Unwritten Rules",
        items: [
          "Nobody will tell you what to do",
          "Your degree won't move you up",
          "Your boss is not your teacher",
          "The first paycheck trap",
          "It's not your forever job",
        ],
      },
    },
    {
      text: "By the end, you'll know how to survive your first job, and how to use it to build the life you actually want.",
      visual: {
        kind: "scene",
        setting: "street",
        people: [{ who: "leo", expr: "determined", pose: "walk", x: 0.5, enter: "left" }],
      },
    },

    // ---------- CHAPTER 1 ----------
    {
      text: "Rule number one. Nobody will tell you what to do.",
      visual: { kind: "chapter", number: 1, title: "Nobody Will Tell You What To Do" },
    },
    {
      text: "On his first day, Leo expected a plan. A manual. Maybe a mentor who would walk him through everything.",
      visual: {
        kind: "scene",
        setting: "office",
        people: [{ who: "leo", expr: "happy", pose: "idle", x: 0.45, enter: "left" }],
        bubble: { text: "So... where's the manual?", type: "thought", from: 0.3 },
        label: "DAY 1",
      },
    },
    {
      text: "Instead, he got a laptop, a password, and a manager who said: let me know if you need anything. Then she disappeared into meetings.",
      visual: {
        kind: "scene",
        setting: "office",
        props: ["desk"],
        people: [
          { who: "leo", expr: "neutral", pose: "idle", x: 0.32 },
          { who: "boss", expr: "happy", pose: "wave", x: 0.7, facing: "left", enter: "right" },
        ],
        bubble: { text: "Let me know if you need anything!", type: "speech", from: 0.15, speaker: 1 },
      },
    },
    {
      text: "This is normal. In one Gallup study, only twelve percent of employees strongly agreed that their company did a great job onboarding new people.",
      visual: {
        kind: "stat",
        value: 12,
        suffix: "%",
        label: "of employees strongly agree their company onboards new people well",
        source: "Source: Gallup",
        expr: "shocked",
      },
    },
    {
      text: "In school, someone always told you what to study, when the test was, and what a good grade looked like.",
      visual: {
        kind: "compare",
        left: { title: "School", items: ["Clear syllabus", "Test dates known", "Grades show your progress"] },
        right: { title: "Work", items: ["No syllabus", "Deadlines appear suddenly", "Feedback is rare"] },
      },
    },
    {
      text: "At work, nobody hands you the test. You have to figure out what good looks like by yourself.",
      visual: {
        kind: "scene",
        setting: "office",
        props: ["desk"],
        people: [{ who: "leo", expr: "worried", pose: "think", x: 0.4 }],
        bubble: { text: "Is this... good?", type: "thought", from: 0.3 },
      },
    },
    {
      text: "So here's the first rule. Ask better questions. Not just, what should I do? But, what does success look like for this task, and when do you need it?",
      visual: {
        kind: "scene",
        setting: "office",
        people: [
          { who: "leo", expr: "determined", pose: "present", x: 0.32 },
          { who: "boss", expr: "happy", pose: "idle", x: 0.7, facing: "left" },
        ],
        bubble: { text: "What does 'done' look like?", type: "speech", from: 0.35 },
      },
    },
    {
      text: "Leo started writing down three things every time he got a task. What, by when, and what done looks like. His mistakes dropped almost overnight.",
      visual: {
        kind: "checklist",
        title: "Every new task",
        items: ["What exactly?", "By when?", "What does 'done' look like?"],
      },
    },
    {
      text: "And here's the part most new hires get wrong. They're afraid that asking questions makes them look stupid. So they stay quiet, guess, and waste days going in the wrong direction.",
      visual: {
        kind: "scene",
        setting: "office",
        props: ["desk"],
        people: [{ who: "leo", expr: "worried", pose: "idle", x: 0.4 }],
        bubble: { text: "I'll just figure it out alone...", type: "thought", from: 0.25 },
      },
    },
    {
      text: "But a question in week one looks curious. The same question in month six looks careless. Ask early, while you're new.",
      visual: {
        kind: "compare",
        left: { title: "Week 1", items: ["Asking = curious"] },
        right: { title: "Month 6", items: ["Asking = careless"] },
      },
    },

    // ---------- CHAPTER 2 ----------
    {
      text: "Rule number two. Your degree got you in. It won't move you up.",
      visual: { kind: "chapter", number: 2, title: "Your Degree Won't Move You Up" },
    },
    {
      text: "Leo was proud of his grades. He assumed they would make him stand out.",
      visual: {
        kind: "scene",
        setting: "office",
        people: [{ who: "leo", expr: "happy", pose: "point", x: 0.45 }],
        props: ["notebook"],
        label: "GPA 3.8",
      },
    },
    {
      text: "But at work, nobody asked about his GPA. Not once.",
      visual: {
        kind: "scene",
        setting: "office",
        props: ["desk"],
        people: [
          { who: "leo", expr: "shocked", pose: "idle", x: 0.3 },
          { who: "coworker", expr: "neutral", pose: "phone", x: 0.72, facing: "left" },
        ],
      },
    },
    {
      text: "What people noticed was simpler. Did he reply to messages? Did he finish things when he said he would? Was he easy to work with?",
      visual: {
        kind: "checklist",
        title: "What people actually notice",
        items: ["Do you reply?", "Do you deliver on time?", "Are you easy to work with?"],
      },
    },
    {
      text: "Employer surveys keep finding the same thing. The skills they want most are not just technical. They are problem solving, teamwork, and communication.",
      visual: {
        kind: "compare",
        left: { title: "What you studied", items: ["Theory", "Exams", "Grades"] },
        right: { title: "What employers want", items: ["Problem solving", "Teamwork", "Communication"] },
      },
    },
    {
      text: "Think about it. If two people are equally smart, but one always delivers on time and keeps everyone updated, who gets the next opportunity?",
      visual: {
        kind: "scene",
        setting: "office",
        people: [
          { who: "leo", expr: "determined", pose: "cheer", x: 0.32 },
          { who: "coworker", expr: "tired", pose: "slump", x: 0.68, facing: "left" },
        ],
        label: "WHO GETS PROMOTED?",
      },
    },
    {
      text: "Being reliable sounds boring. But in your first job, boring is a superpower.",
      visual: { kind: "title", text: "Reliable is a superpower", sub: "Boring wins in year one" },
    },
    {
      text: "Leo started a simple habit. Every Friday, he sent his manager a three line update. What he finished, what he was working on, and where he was stuck. It took five minutes. And his manager started trusting him with bigger work.",
      visual: {
        kind: "checklist",
        title: "The Friday Update",
        items: ["Done this week", "Working on next", "Where I'm stuck"],
      },
    },

    // ---------- CHAPTER 3 ----------
    {
      text: "Rule number three. Your boss is not your teacher.",
      visual: { kind: "chapter", number: 3, title: "Your Boss Is Not Your Teacher" },
    },
    {
      text: "Leo treated his boss like a teacher. He waited for instructions, waited for feedback, waited for praise.",
      visual: {
        kind: "scene",
        setting: "office",
        props: ["desk"],
        people: [{ who: "leo", expr: "neutral", pose: "idle", x: 0.4 }],
        bubble: { text: "Any feedback...?", type: "thought", from: 0.3 },
        label: "WAITING...",
      },
    },
    {
      text: "But your boss isn't grading you. Your boss has their own boss, their own deadlines, and their own stress.",
      visual: {
        kind: "scene",
        setting: "office",
        people: [{ who: "boss", expr: "tired", pose: "phone", x: 0.5 }],
        label: "37 UNREAD EMAILS",
      },
    },
    {
      text: "And many managers were never trained to manage. They were simply good at their old job, and got promoted.",
      visual: {
        kind: "scene",
        setting: "office",
        people: [{ who: "boss", expr: "worried", pose: "shrug", x: 0.5 }],
        bubble: { text: "Nobody taught me this either.", type: "thought", from: 0.3 },
      },
    },
    {
      text: "So instead of waiting, Leo flipped the question. Not, what does my boss think of me? But, what is my boss worried about, and how can I make that easier?",
      visual: {
        kind: "compare",
        left: { title: "Old question", items: ["What does my boss think of me?"] },
        right: { title: "Better question", items: ["What is my boss worried about?", "How can I make it easier?"] },
      },
    },
    {
      text: "When his manager was stressed about a report, Leo offered to prepare the first draft. When she looked overloaded, he asked which task he could take off her plate.",
      visual: {
        kind: "scene",
        setting: "office",
        props: ["desk"],
        people: [
          { who: "leo", expr: "happy", pose: "present", x: 0.32 },
          { who: "boss", expr: "happy", pose: "idle", x: 0.7, facing: "left" },
        ],
        bubble: { text: "I can draft the report.", type: "speech", from: 0.2 },
      },
    },
    {
      text: "He also asked for a short check-in every week or two. Fifteen minutes. No surprises, no guessing what she thought of his work.",
      visual: {
        kind: "scene",
        setting: "office",
        people: [
          { who: "leo", expr: "happy", pose: "idle", x: 0.32 },
          { who: "boss", expr: "happy", pose: "present", x: 0.7, facing: "left" },
        ],
        label: "15-MIN CHECK-IN",
      },
    },
    {
      text: "This is called managing up. It's not about being a suck up. It's about being useful to the person who shapes your future.",
      visual: { kind: "title", text: "Managing Up", sub: "Be useful, not a suck-up" },
    },
    {
      text: "And if your boss is truly toxic? Document everything, protect your health, and quietly start planning your exit. Some jobs aren't worth surviving.",
      visual: {
        kind: "checklist",
        title: "If your boss is toxic",
        items: ["Document everything", "Protect your health", "Plan your exit quietly"],
      },
    },

    // ---------- CHAPTER 4 ----------
    {
      text: "Rule number four. The first paycheck trap.",
      visual: { kind: "chapter", number: 4, title: "The First Paycheck Trap" },
    },
    {
      text: "Then came the first paycheck. Leo saw the number and felt rich.",
      visual: {
        kind: "scene",
        setting: "home",
        props: ["paycheck"],
        people: [{ who: "leo", expr: "happy", pose: "cheer", x: 0.4 }],
        label: "PAYDAY!",
      },
    },
    {
      text: "Then he noticed the tax. Then the rent. Then the phone bill, the subscriptions, the food delivery.",
      visual: {
        kind: "scene",
        setting: "home",
        props: ["bills"],
        people: [{ who: "leo", expr: "shocked", pose: "idle", x: 0.4 }],
      },
    },
    {
      text: "This is the trap. When your income goes up, your spending quietly goes up with it. It's called lifestyle creep.",
      visual: { kind: "title", text: "Lifestyle Creep", sub: "Earn more, spend more, save nothing" },
    },
    {
      text: "Leo got a raise in his second year. He spent all of it. He felt no richer than before.",
      visual: {
        kind: "scene",
        setting: "home",
        props: ["bills"],
        people: [{ who: "leo", expr: "tired", pose: "shrug", x: 0.45 }],
        label: "YEAR 2: +10% SALARY",
      },
    },
    {
      text: "Here's what nobody tells you. The cheapest your life will ever be is probably right now. Every habit you build at your first salary follows you for years.",
      visual: {
        kind: "scene",
        setting: "street",
        people: [{ who: "leo", expr: "neutral", pose: "think", x: 0.5 }],
        bubble: { text: "Habits follow me...", type: "thought", from: 0.4 },
      },
    },
    {
      text: "A simple rule. On payday, before you spend anything, move a fixed amount into savings. Even ten percent. You can't spend what you never see.",
      visual: {
        kind: "stat",
        value: 10,
        suffix: "%",
        label: "Save it first, on payday, before you spend anything",
        expr: "determined",
      },
    },
    {
      text: "Your first savings goal is not investing. It's an emergency fund. A common rule of thumb is three to six months of basic expenses, so one surprise bill doesn't become a crisis.",
      visual: {
        kind: "checklist",
        title: "Money order for year one",
        items: ["Save on payday first", "Build an emergency fund", "Then start investing"],
      },
    },
    {
      text: "Here's why it matters. If Leo saves two hundred dollars a month from age twenty-two, at a seven percent average return, he could have almost six hundred thousand dollars by sixty-five. He only put in about one hundred thousand. The rest is compound growth.",
      visual: {
        kind: "growth",
        title: "$200 / month at 7% a year",
        monthly: 200,
        rate: 0.07,
        endAge: 65,
        starts: [22],
        note: "Illustration only. Returns are not guaranteed.",
      },
    },
    {
      text: "If he waits until thirty-two to start, he ends up with less than half of that. Time is the one thing young people have more of than anyone.",
      visual: {
        kind: "growth",
        title: "Starting at 22 vs 32",
        monthly: 200,
        rate: 0.07,
        endAge: 65,
        starts: [22, 32],
        note: "Illustration only. Returns are not guaranteed.",
      },
    },

    // ---------- CHAPTER 5 ----------
    {
      text: "Rule number five. Your first job is not your forever job.",
      visual: { kind: "chapter", number: 5, title: "It's Not Your Forever Job" },
    },
    {
      text: "By the end of the year, Leo felt something strange. He wasn't lost anymore. But he wasn't sure he wanted to stay either.",
      visual: {
        kind: "scene",
        setting: "street",
        people: [{ who: "leo", expr: "neutral", pose: "think", x: 0.5 }],
        label: "1 YEAR LATER",
      },
    },
    {
      text: "And that's okay. Your first job is not a life sentence. It's a training ground.",
      visual: { kind: "title", text: "Not a life sentence", sub: "A training ground" },
    },
    {
      text: "In the US, the typical worker has been with their current employer for about four years. For people aged twenty-five to thirty-four, it's about three.",
      visual: {
        kind: "stat",
        value: 3,
        suffix: " years",
        label: "typical time with current employer, ages 25 to 34",
        source: "Source: U.S. Bureau of Labor Statistics, January 2026",
        expr: "neutral",
      },
    },
    {
      text: "So stop asking, is this my dream job? Ask, what is this job teaching me, and who is it connecting me to?",
      visual: {
        kind: "compare",
        left: { title: "Stop asking", items: ["Is this my dream job?"] },
        right: { title: "Start asking", items: ["What is it teaching me?", "Who is it connecting me to?"] },
      },
    },
    {
      text: "Skills and relationships come with you to the next job. The title, the desk, the free coffee? Those stay behind.",
      visual: {
        kind: "compare",
        left: { title: "You keep", items: ["Skills", "Relationships", "Reputation"] },
        right: { title: "You leave", items: ["Job title", "The desk", "Free coffee"] },
      },
    },
    {
      text: "Leo started keeping a simple file. Every win, every problem he solved, every skill he learned. A year later, that file became his resume, and his best interview answers.",
      visual: {
        kind: "scene",
        setting: "home",
        props: ["notebook"],
        people: [{ who: "leo", expr: "determined", pose: "point", x: 0.45 }],
        label: "THE WIN FILE",
      },
    },
    {
      text: "And when it's time to leave, leave well. Give proper notice, finish what you started, and thank the people who helped you. The working world is smaller than you think, and your old manager might be your best reference.",
      visual: {
        kind: "checklist",
        title: "How to leave well",
        items: ["Give proper notice", "Finish what you started", "Thank the people who helped"],
      },
    },

    // ---------- PAYOFF ----------
    {
      text: "So let's go back to Leo in that bathroom stall. He wasn't failing. He was just learning rules nobody had taught him.",
      visual: {
        kind: "scene",
        setting: "bathroom",
        people: [{ who: "leo", expr: "happy", pose: "idle", x: 0.5 }],
      },
    },
    {
      text: "Ask better questions. Be reliable. Make your boss's life easier. Protect your first paycheck. And treat your first job as a stepping stone, not a cage.",
      visual: {
        kind: "checklist",
        title: "The 5 Rules",
        items: [
          "Ask better questions",
          "Be reliable",
          "Make your boss's life easier",
          "Protect your first paycheck",
          "Stepping stone, not a cage",
        ],
      },
    },
    {
      text: "Your first job won't define your life. But the habits you build there will.",
      visual: {
        kind: "scene",
        setting: "street",
        people: [{ who: "leo", expr: "happy", pose: "walk", x: 0.5, enter: "left" }],
      },
    },
    {
      text: "If you're in your first job right now, tell me in the comments. What's one thing you wish someone had told you? And if you want to see what happens to Leo next, watch this video about why your twenties feel so lost.",
      visual: {
        kind: "endcard",
        question: "What do you wish someone had told you?",
        next: "Why Your 20s Feel So Lost",
      },
      seconds: 20,
    },
  ],
};
