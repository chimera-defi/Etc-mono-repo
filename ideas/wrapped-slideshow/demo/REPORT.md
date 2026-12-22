# Sealdrop Wrapped demo

All numbers and pictures are made up and drawn in code.

- Video: wrapped-demo.mp4, 1080x1920, 30 fps, h264 + aac, ffprobe duration 24.000000 s, 720 frames, 8,933,296 bytes
- Contact sheet: sheet.png (2 frames per slide, from the mp4)
- Render time: final took 1 min 55 s wall (kit timings: frames 24 s, audio 3 s, finish 65 s, checks 23 s)
- Re-encode for the size limit: ffmpeg -i out/final.mp4 -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -c:a copy -movflags +faststart wrapped-demo.mp4

## Beat grid
120 bpm, 0.5 s = 15 frames per beat, 48 beats. Scene detection on the mp4 finds cuts at exactly 3, 6, 9, 12, 15, 18, 21 s;
the audio onset at each cut is 5 ms early (1 kHz envelope, 5 ms bins).

| time (s) | beat | slide |
|---|---|---|
| 0 | 1 | cover |
| 3 | 7 | countries |
| 6 | 13 | kilometres |
| 9 | 19 | pictures sent |
| 12 | 25 | star stop (picture slot) |
| 15 | 31 | biggest month |
| 18 | 37 | word of the year |
| 21 | 43 | share card |

## Build
    python3 build_sources.py          # data.json -> timeline.json, manifest.json
    cd ~/workspace/film-kit && python3 -m filmkit render <this dir> --preset final
audio/make.sh (run by the kit) synthesises the track from data.json.
The kit overwrites REPORT.md on each render.

## Your own pictures
Put files in this folder (for example pics/a.jpg), set paths in data.json, run the two build commands.
Slots are cover-cropped; an empty slot keeps the drawn art. Tested in stills with a generated PNG on cover, objects, topdrop and share.
- cover: "image" (faded background)
- objects: "images": up to 12 paths
- topdrop: "image" (the polaroid)
- share: "image" (replaces the drawn code square)

## Picture and travel variants
Copy this folder and edit its data.json: the timeline, drawing code and track are reused.
- Picture variant: fill the image slots; change the words on objects, topdrop and share.
- Keep repeated figures in step: cover.stampTop and stampBottom repeat the country and picture counts; word.count must match the number in word.sub.
- Travel variant: change countries.codes and value, km, topdrop title and caption, month.tripDays, share.stats.
Slide order and length come from slides[].start/end (on the 0.5 s grid; build_sources.py checks it).
music.chords needs one entry per second. The lead melody in audio/make.py is always 3 s per slide: a longer slide
runs without it at the end and a shorter one overlaps the next.

## Kit checks
Passed: duration, video, frames, audio, loudness (-15.9 LUFS), black frames, frame 0.
Flagged: "pops" (40) and "continuity" (7 cuts with a palette jump). These are the beat pulses and the deliberate colour change on each cut.

## Weak
- Every slide is a centred stack, so the rhythm is similar from slide to slide.
- The stand-in snapshots and the Lisbon art are very simple; real pictures would carry more.
- The stats (distance, month, word) are not data Sealdrop records today; a real version needs the sender to supply them.
- The share card's code square does not scan and the URL is a placeholder.
- Sound was checked by level and timing only, not by ear.
