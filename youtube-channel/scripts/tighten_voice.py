#!/usr/bin/env python3
"""
Remove dead air from a voice-over: every silence in the audio longer than MAX_GAP
is shortened to KEEP_GAP, and the word timings in voice.json are shifted to match.

The untouched ElevenLabs take is kept as voice.raw.mp3 / voice.raw.json, so this
script can be re-run with other settings without spending credits.

Usage: python3 scripts/tighten_voice.py <shortId> [<shortId> ...]
"""
import json
import os
import shutil
import subprocess
import sys

MAX_GAP = 0.18  # pauses longer than this get cut
KEEP_GAP = 0.12  # ...down to this (a short breath, not silence)
NOISE_DB = -40  # quieter than this counts as silence


def tighten(short_id: str) -> None:
    d = os.path.join("public", "audio", short_id)
    raw_mp3, raw_json = os.path.join(d, "voice.raw.mp3"), os.path.join(d, "voice.raw.json")
    if not os.path.exists(raw_mp3):
        shutil.copy(os.path.join(d, "voice.mp3"), raw_mp3)
        shutil.copy(os.path.join(d, "voice.json"), raw_json)
    data = json.load(open(raw_json))
    words = data["words"]

    # Find real silences in the audio (word timings include quiet tails after punctuation).
    out = subprocess.run(
        ["ffmpeg", "-nostdin", "-i", raw_mp3, "-af", f"silencedetect=noise={NOISE_DB}dB:d={MAX_GAP}", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    starts = [float(l.split("silence_start: ")[1].split()[0]) for l in out.splitlines() if "silence_start" in l]
    ends = [float(l.split("silence_end: ")[1].split()[0]) for l in out.splitlines() if "silence_end" in l]
    end = data.get("duration", words[-1]["end"]) + 0.05
    segs = []
    seg_start = 0.0
    for a, b in zip(starts, ends):
        if a < 0.05 or b > end - 0.05:
            continue  # leave the very start and end alone
        cut_from, cut_to = a + KEEP_GAP / 2, b - KEEP_GAP / 2
        if cut_to > cut_from:
            segs.append((seg_start, cut_from))
            seg_start = cut_to
    segs.append((seg_start, end))

    # Map a raw time to the tightened timeline.
    def remap(t: float) -> float:
        out = 0.0
        for s, e in segs:
            if t <= e:
                return out + max(0.0, t - s)
            out += e - s
        return out

    new_words = [{**w, "start": round(remap(w["start"]), 3), "end": round(remap(w["end"]), 3)} for w in words]
    new_dur = sum(e - s for s, e in segs)

    # Cut and join with ffmpeg; 8 ms crossfade-free joins are inaudible at word boundaries.
    parts = "".join(f"[0:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS[a{i}];" for i, (s, e) in enumerate(segs))
    concat = "".join(f"[a{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=0:a=1[out]"
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", raw_mp3, "-filter_complex", parts + concat, "-map", "[out]", "-b:a", "160k", os.path.join(d, "voice.mp3")],
        check=True,
    )
    json.dump({**data, "words": new_words, "duration": round(new_dur, 3), "tightened": {"max_gap": MAX_GAP, "keep_gap": KEEP_GAP}}, open(os.path.join(d, "voice.json"), "w"), indent=1)
    old = data.get("duration", words[-1]["end"])
    print(f"{short_id}: {old:.1f}s -> {new_dur:.1f}s ({len(segs) - 1} pauses shortened)")


if __name__ == "__main__":
    # Long stories keep natural pauses: --long shortens only pauses over 0.7 s, down to 0.45 s.
    args = sys.argv[1:]
    if "--long" in args:
        args.remove("--long")
        MAX_GAP, KEEP_GAP = 0.7, 0.45
    for sid in args:
        tighten(sid)
