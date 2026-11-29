"""Insert silence after given lines of a tightened voice (for dramatic beats), shifting word timings.
Usage: python3 scripts/add_pauses.py <id> <line>:<seconds> [<line>:<seconds> ...]"""
import json, os, subprocess, sys
sid = sys.argv[1]
pauses = {int(a.split(":")[0]): float(a.split(":")[1]) for a in sys.argv[2:]}
d = os.path.join("public", "audio", sid)
data = json.load(open(os.path.join(d, "voice.json")))
words = data["words"]
cuts = []  # (time, pause)
for ln, p in sorted(pauses.items()):
    last = max(w["end"] for w in words if w["line"] == ln)
    nxt = min(w["start"] for w in words if w["line"] == ln + 1)
    t = (last + nxt) / 2 if nxt - last > 0.06 else nxt - 0.03
    cuts.append((t, p))
src = os.path.join(d, "voice.mp3")
tmp = os.path.join(d, "voice.pad.mp3")
# build filter: split at cut times, insert silence segments, concat
parts, labels, prev = [], [], 0.0
for i, (t, p) in enumerate(cuts):
    parts.append(f"[0:a]atrim={prev}:{t},asetpts=PTS-STARTPTS[s{i}];")
    parts.append(f"anullsrc=r=44100:cl=mono,atrim=0:{p}[z{i}];")
    labels += [f"[s{i}]", f"[z{i}]"]
    prev = t
parts.append(f"[0:a]atrim=start={prev},asetpts=PTS-STARTPTS[s{len(cuts)}];")
labels.append(f"[s{len(cuts)}]")
fc = "".join(parts) + "".join(labels) + f"concat=n={len(labels)}:v=0:a=1[out]"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-filter_complex", fc, "-map", "[out]", "-ac", "1", "-b:a", "160k", tmp], check=True)
os.replace(tmp, src)
for w in words:
    shift = sum(p for t, p in cuts if w["start"] >= t)
    w["start"] += shift
    w["end"] += shift
if "duration" in data:
    data["duration"] += sum(p for _, p in cuts)
json.dump(data, open(os.path.join(d, "voice.json"), "w"))
print(sid, "added", sum(p for _, p in cuts), "s of pauses")
