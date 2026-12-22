#!/usr/bin/env -S uv run --script
"""Compile data.json -> timeline.json + manifest.json (filmkit canvas project).

Usage: uv run --quiet --script build_sources.py
The shot script, audio generator and timeline all read data.json.
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
D = json.loads((HERE / "data.json").read_text())

fmt, music = D["format"], D["music"]
beat = 60.0 / music["bpm"]
duration = fmt["duration"]
slides = D["slides"]
errs = []
if (fmt["width"], fmt["height"]) != (1080, 1920):
    errs.append("format must be 1080x1920")
if not (20.0 <= duration <= 30.0):
    errs.append("duration must be 20-30 s")
if not (6 <= len(slides) <= 8):
    errs.append("need 6-8 slides")
prev = 0.0
for i, s in enumerate(slides):
    for k in ("id", "kind", "start", "end", "palette"):
        if k not in s:
            errs.append(f"slide {i}: missing {k}")
    if s["palette"] not in D["palettes"]:
        errs.append(f"slide {s.get('id')}: unknown palette {s.get('palette')}")
    if abs(s["start"] - prev) > 1e-6:
        errs.append(f"slide {s['id']}: start {s['start']} != previous end {prev}")
    if s["end"] <= s["start"]:
        errs.append(f"slide {s['id']}: end must exceed start")
    for edge in (s["start"], s["end"]):
        if abs(edge / beat - round(edge / beat)) > 1e-6:
            errs.append(f"slide {s['id']}: {edge}s is not on the {beat}s beat grid")
    prev = s["end"]
if abs(prev - duration) > 1e-6:
    errs.append(f"last slide ends at {prev}, duration is {duration}")
if slides and slides[-1]["kind"] != "share":
    errs.append("last slide must be a share card")
if len(music.get("chords", [])) != round(duration):
    errs.append("music.chords needs one chord per second")
if errs:
    sys.exit("data.json: " + "; ".join(errs))

timeline = {
    "fps": fmt["fps"],
    "w": fmt["width"],
    "h": fmt["height"],
    "duration": duration,
    "cues": {s["id"]: s["start"] for s in slides},
    "shots": [
        {
            "id": s["id"],
            "start": s["start"],
            "end": s["end"],
            "draw": "shots/wrapped.js",
            "in": {"type": "cut"},
        }
        for s in slides
    ],
}
# picture slots: any "image": "path" (or "images": [...]) on a slide becomes a preloaded asset
images = {}
for s in slides:
    for n, p in enumerate([s.get("image"), *s.get("images", [])]):
        if not p:
            continue
        if not (HERE / p).is_file():
            sys.exit(f"data.json: slide {s['id']}: no such picture {p}")
        images[p] = {"file": p}
manifest = {"helpers": [], "images": images, "cycles": {}, "clips": {}, "libs": ["lib/wrapped.js"]}
(HERE / "timeline.json").write_text(json.dumps(timeline, indent=1) + "\n")
(HERE / "manifest.json").write_text(json.dumps(manifest, indent=1) + "\n")
print(f"compiled {len(slides)} slides, {duration}s, {music['bpm']} bpm, beat {beat}s")
for s in slides:
    print(f"  {s['start']:5.2f}s  beat {int(round(s['start'] / beat)) + 1:2d}  {s['id']}"
          f" ({s['kind']}) -> {s['end']:.2f}s")
