# "Nobody Told Me" YouTube channel — handoff for new Claude sessions

Read this first. It holds what earlier sessions learned with the channel owner (Deddy, Indonesia, UTC+7).
He works from his phone, uploads manually, and talks in a mix of English and Indonesian.

## The channel
- English channel "Nobody Told Me" (@NobodyToldMeeee). Goal: YouTube Partner Program (1,000 subs + 4,000 long-form watch hours; Shorts watch time does not count).
- Animated videos made in code with Remotion (this folder). Voice: ElevenLabs, voice "Chris" (`iP95p4xoKVk53GoZ742B`).
- Formats:
  - Long stories with recurring characters: Leo (money, ep03 "The $10,000 Mistake…"), Kai (survival, ep04 "How to Survive 60 Days Alone on an Island").
  - Absurd "WHO WINS?" / Animal Olympics universe: the sigma gym bro vs animals. Long video ep05 "I Tested Humans Against Animals. Humans Lost Every Round." (scheduled 2026-12-01 00:00 WIB) and Shorts pack 2 (h1–h8) that link to it.
  - Short facts Shorts (ocean, milk, coffee, scams, etc.).
- What the data said (Nov 2026): Shorts keep viewers well at 17–42 s (rock circle 24/24 s, ocean 41/42 s); the 56 s Short dropped to 31 s. The island long video loses people early (0:45 of 6:10), so its opening needs work. Ask for the retention graph before re-cutting.

## Owner's standing preferences (important)
- Small details must be logical and real: true scale between characters, correct anatomy and poses, people hold things properly, no floating objects, no 4-eyed snakes.
- Full body for actions; close-ups only for details. Zoom in on each character when it is introduced.
- Captions must never cover the subject. Vertical Shorts: keep subjects above screen y ~1150 (captions start at 1180).
- Captions in Shorts: karaoke style (words appear as spoken, current word yellow). Landscape uses `Captions`.
- Funny and absurd, but facts checked with sources in every description. Numbers rounded honestly.
- The gym bro stays sigma: confident, arms crossed, no injuries.
- Thumbnails: one big expressive subject, 2–4 words, high contrast, text in the safe area (landscape 1280x720; Short covers 1080x1920 with text at top 290 and content in y 150–1770 for the 2:3 grid crop).
- Don't edit the Animal Olympics long video any more ("this one so beautiful, don't touch").
- Shorts: 17–35 s; only add length when there's a real new fact.
- Style notes for future videos: `notes/style-references.md` (Rick Clip: simple characters on rich backgrounds, very smooth motion).
- Never ask him to paste API keys in chat.

## How things are built
- Remotion 4, 60 fps. Engine: `src/shorts/engine.tsx` (`ShortDef` → lines → shots with camera moves, overlays and sfx). Vertical camera helpers: `Z = 1080/1920`.
- Flat style kit: `src/shorts/flatstyle.tsx` (SCALE = 255 px per metre, GROUND = 1560, FlatBro front view).
- Animal Olympics world: `src/long/olympics-world.tsx` (stadium, scoreboard with HUMANS left / ANIMALS right, penguin referee, lab, desert, road…), characters `src/long/olympics-chars.tsx` (Runner side-view gym bro, Cheetah2, Chihuahua2, TRex2, Grandma2, Hippo2, Croc2, Kangaroo2, Kudu, Gorilla, KangarooFlex, River2), scenes `src/long/olympics-scenes.tsx`, script `src/long/olympics-script.ts`, thumbnails `src/long/olympics-thumb.tsx`.
- Shorts pack 2: `src/shorts/absurd2/` (scripts.ts, chars.tsx, shorts.tsx, covers.tsx).
- Register compositions in `src/Root.tsx`.

## Workflow
1. Script → add to a scripts file → `NODE_USE_ENV_PROXY=1 npx tsx scripts/voice.ts <id> iP95p4xoKVk53GoZ742B`
   (the ElevenLabs key is a saved network secret on the cloud environment; the proxy injects it; never put it in code).
2. `python3 scripts/tighten_voice.py <id>` (cuts dead air), `python3 scripts/add_pauses.py <id> <line>:<sec>` for beats after a line.
3. To change ONE line without re-recording everything: `scripts/replace_line.ts` or `scripts/insert_line.ts` (they pass neighbouring lines as context). To add lines at the END: `scripts/append_lines.ts <id> <voiceId> "<last line>" "<new 1>" "<new 2>" ...`.
   In pack 2, a script line only plays once it has voice timings, so new lines can be written before voicing.
- Cloud environment: "1stdeddy2nd" (personal) allows api.elevenlabs.io and holds the ElevenLabs key as a network secret. If a session is on "Default", ElevenLabs is blocked.
4. Bundle once, check stills: `npx remotion bundle src/index.ts --out-dir <dir>`, then `QA_AT=0.3,0.8 npx tsx scripts/qa-stills.ts <dir> <CompId> <outDir> [fromLine] [toLine]` and look at contact sheets (montage).
5. Render: `npx remotion render <bundle> <CompId> out/<id>.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell --concurrency=4`, then `bash scripts/finalize.sh out/<id>.mp4` → `out/final/` at -14 LUFS.
6. Covers/thumbnails: `npx remotion still <bundle> <StillId> out/brand/<StillId>.png`.
7. Upload text (title, description, sources, tags, pinned comment) goes in `upload/*.txt`. Send files to him in chat.
- ElevenLabs plan: Creator, resets monthly around the 1st (~07:55 WIB). Check credits before big voice jobs.
- Pending (2026-12-01): h1-race has 4 new lines in scripts.ts (sprint limit, marathon/sweat, Man v Horse Wales, punchline) with scenes ready but NOT voiced yet. ElevenLabs returned "failed or incomplete payment". Once paid, run:
  `NODE_USE_ENV_PROXY=1 npx tsx scripts/append_lines.ts h1-race iP95p4xoKVk53GoZ742B "It crosses the finish while the gym bro is still way behind." "<line 7>" "<line 8>" "<line 9>" "<line 10>"` (texts from scripts.ts), then QA and render.

## Not in git
`out/` (rendered videos, thumbnails, covers) is gitignored because it's large. Re-render from the code when needed; all audio (`public/audio/`) and source are committed.
