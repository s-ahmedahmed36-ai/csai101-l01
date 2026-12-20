#!/usr/bin/env python3
"""Rebuild audio/<track>/cues.json from the narration sentences and the audio files.

    python3 make-cues.py            # Arabic track (default)
    python3 make-cues.py en         # a second language track

Sentence boundaries are found by measuring the pauses in each file with ffmpeg
silencedetect and snapping the expected boundary onto the nearest pause.
"""
import json, os, re, subprocess, sys

args = [a for a in sys.argv[1:] if not a.startswith('--')]
track = args[0] if args else 'ar'
proportional = '--proportional' in sys.argv
root = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(root, 'src', '03-narration.js'), encoding='utf-8').read()
N = json.loads(src[src.index('{'):src.rindex('}') + 1])

def silences(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', path,
                        '-af', 'silencedetect=noise=-33dB:d=0.16', '-f', 'null', '-'],
                       capture_output=True, text=True)
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r.stderr)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r.stderr)]
    return [(s + e) / 2 for s, e in zip(starts, ends) if e > s]

def duration(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                        '-of', 'csv=p=0', path], capture_output=True, text=True)
    return float(r.stdout.strip())

out = {}
for sid, lines in N.items():
    path = os.path.join(root, 'audio', track, sid + '.mp3')
    if not os.path.exists(path):
        continue
    D = duration(path)
    w = [len(l) for l in lines]
    tot, acc, expect = sum(w), 0, []
    for i in range(len(lines) - 1):
        acc += w[i]
        expect.append(D * acc / tot)
    mids = [] if proportional else silences(path)
    bounds = []
    for t in expect:
        cand = [m for m in mids if abs(m - t) <= 3.0]
        bounds.append(round(min(cand, key=lambda m: abs(m - t)) if cand else t, 3))
    for i in range(1, len(bounds)):
        if bounds[i] < bounds[i - 1] + 0.4:
            bounds[i] = round(bounds[i - 1] + 0.4, 3)
    edges = [0.0] + bounds + [round(D, 3)]
    out[sid] = {'dur': round(D, 3),
                'cues': [{'t0': edges[i], 't1': edges[i + 1], 'ar': lines[i]} for i in range(len(lines))]}

dest = os.path.join(root, 'audio', track, 'cues.json')
json.dump(out, open(dest, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('wrote', dest, '| sections:', len(out), '| total', round(sum(v['dur'] for v in out.values()), 1), 's')
