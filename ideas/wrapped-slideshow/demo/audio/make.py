#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["numpy"]
# ///
"""Code-made 120 bpm pop track for the Sealdrop wrapped demo.

Usage: uv run --quiet --script audio/make.py data.json out/track.wav
Reads timing and chords from data.json; writes 48 kHz stereo 16-bit WAV.
No samples, no paid generation: every sound is synthesised below.
"""
import json
import math
import pathlib
import sys
import wave

import numpy as np

SR = 48000
TAU = 2 * math.pi
D = json.loads(pathlib.Path(sys.argv[1]).read_text())
OUT = pathlib.Path(sys.argv[2])
FMT, MUS = D["format"], D["music"]
DUR = float(FMT["duration"])
BPM = float(MUS["bpm"])
BEAT = 60.0 / BPM
N = int(round(DUR * SR))
rng_root = int(MUS.get("seed", 1222))

L = np.zeros(N, dtype=np.float64)
R = np.zeros(N, dtype=np.float64)
PAD_L = np.zeros(N, dtype=np.float64)
PAD_R = np.zeros(N, dtype=np.float64)
BASS = np.zeros(N, dtype=np.float64)
ARP_L = np.zeros(N, dtype=np.float64)
ARP_R = np.zeros(N, dtype=np.float64)
LEAD = np.zeros(N, dtype=np.float64)


def place(bl, br, t, sig, gain=1.0, pan=0.5):
    i = int(round(t * SR))
    if i >= N or i + len(sig) <= 0:
        return
    if i < 0:
        sig = sig[-i:]
        i = 0
    n = min(len(sig), N - i)
    if n <= 0:
        return
    s = sig[:n] * gain
    a = pan * math.pi / 2
    bl[i:i + n] += s * math.cos(a) * math.sqrt(2)
    br[i:i + n] += s * math.sin(a) * math.sqrt(2)


def mono_place(buf, t, sig, gain=1.0):
    i = int(round(t * SR))
    if i >= N or i + len(sig) <= 0:
        return
    if i < 0:
        sig = sig[-i:]
        i = 0
    n = min(len(sig), N - i)
    if n > 0:
        buf[i:i + n] += sig[:n] * gain


def band_noise(dur, lo, hi, seed):
    n = max(2, int(round(dur * SR)))
    rng = np.random.default_rng(seed)
    x = rng.standard_normal(n)
    spec = np.fft.rfft(x)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    mask = ((freqs >= lo) & (freqs <= hi)).astype(np.float64)
    edges = (freqs - lo) / max(1.0, lo * 0.15)
    mask *= np.clip(edges, 0, 1) * np.clip((hi - freqs) / max(1.0, hi * 0.08), 0, 1)
    y = np.fft.irfft(spec * mask, n)
    return y / (np.max(np.abs(y)) + 1e-9)


def tt(dur):
    n = max(1, int(round(dur * SR)))
    return np.arange(n) / SR


def kick(accent=1.0, seed=1):
    x = tt(0.44)
    f = 46.0 + 125.0 * np.exp(-x * 30.0)
    ph = TAU * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-x * 8.0) * np.minimum(1.0, x / 0.002)
    click = band_noise(0.012, 2200, 9000, seed) * np.exp(-tt(0.012) * 380.0)
    body[:len(click)] += click * 0.32
    return body * accent


def clap(seed=1):
    x = tt(0.30)
    env = np.exp(-x * 20.0)
    env += 0.65 * np.exp(-np.maximum(0, x - 0.018) * 85.0) * (x >= 0.018)
    env += 0.45 * np.exp(-np.maximum(0, x - 0.036) * 95.0) * (x >= 0.036)
    nz = band_noise(0.30, 1100, 5200, seed)
    body = np.sin(TAU * 185.0 * x) * np.exp(-x * 26.0)
    return (nz * env * 0.72 + body * 0.4)


def hat(open_=False, seed=1):
    dur = 0.22 if open_ else 0.055
    x = tt(dur)
    nz = band_noise(dur, 7200, 15500, seed)
    return nz * np.exp(-x * (15.0 if open_ else 78.0)) * np.minimum(1.0, x / 0.0015)


def crash(seed=1):
    x = tt(1.25)
    nz = band_noise(1.25, 3600, 15500, seed)
    return nz * (0.8 * np.exp(-x * 4.4) + 0.25 * np.exp(-x * 15.0)) * np.minimum(1.0, x / 0.003)


def impact(seed=1):
    x = tt(0.55)
    f = 42.0 + 55.0 * np.exp(-x * 19.0)
    ph = TAU * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-x * 9.5)
    nz = band_noise(0.55, 70, 650, seed) * np.exp(-x * 28.0) * 0.35
    return (body + nz) * np.minimum(1.0, x / 0.002)


def riser(dur=0.5, seed=1):
    x = tt(dur)
    p = x / max(1e-9, x[-1])
    nz = band_noise(dur, 650, 9500, seed)
    f = 240.0 * np.exp(np.log(6.0) * p)
    ph = TAU * np.cumsum(f) / SR
    env = np.power(p, 2.2) * np.clip((1.0 - p) / 0.04, 0.0, 1.0)
    return (nz * 0.78 + np.sin(ph) * 0.32) * env


CHORDS = {
    "C": {
        "bass": 65.41,
        "pad": [261.63, 329.63, 392.00, 523.25],
        "arp": [523.25, 659.25, 783.99, 1046.50],
    },
    "G": {
        "bass": 98.00,
        "pad": [196.00, 246.94, 293.66, 392.00],
        "arp": [392.00, 493.88, 587.33, 783.99],
    },
    "Am": {
        "bass": 110.00,
        "pad": [220.00, 261.63, 329.63, 440.00],
        "arp": [440.00, 523.25, 659.25, 880.00],
    },
    "F": {
        "bass": 87.31,
        "pad": [174.61, 220.00, 261.63, 349.23],
        "arp": [349.23, 440.00, 523.25, 698.46],
    },
}
NOTE = {
    "C5": 523.25, "D5": 587.33, "E5": 659.25, "G5": 783.99,
    "A5": 880.00, "C6": 1046.50, "D6": 1174.66, "E6": 1318.51,
}
MOTIFS = [
    ["E5", "G5", "A5", "G5", "E5", "D5", "C5", "E5", "G5", "A5", "C6", "A5"],
    ["E5", "G5", "A5", "G5", "E5", "D5", "C5", "D5", "E5", "G5", "A5", "G5"],
    ["A5", "G5", "E5", "G5", "A5", "C6", "A5", "G5", "E5", "D5", "E5", "G5"],
    ["C6", "A5", "G5", "A5", "C6", "D6", "C6", "A5", "G5", "E5", "G5", "A5"],
    ["E5", "G5", "C6", "A5", "G5", "A5", "C6", "D6", "C6", "A5", "G5", "E5"],
    ["A5", "C6", "A5", "G5", "E5", "G5", "A5", "G5", "E5", "D5", "C5", "E5"],
    ["G5", "A5", "C6", "D6", "C6", "A5", "G5", "A5", "C6", "A5", "G5", "E5"],
    ["E5", "G5", "A5", "C6", "D6", "C6", "A5", "G5", "A5", "G5", "E5", "C5"],
]
ARP_PAT = [0, 1, 2, 3, 2, 1, 2, 3]

# chords: one chord per second = two beats; each slide is three chords on the beat grid
chords = MUS["chords"]
slot = 1.0
for idx, name in enumerate(chords):
    t0 = idx * slot
    c = CHORDS[name]
    # pad: warm detuned chord, stereo spread, later pumped by the kick
    dur = 1.02
    x = tt(dur)
    env = np.minimum(1.0, x / 0.045) * np.clip((dur - x) / 0.16, 0.0, 1.0)
    for j, f in enumerate(c["pad"]):
        osc_l = np.sin(TAU * f * 0.9985 * x) + 0.22 * np.sin(TAU * 2 * f * x)
        osc_r = np.sin(TAU * f * 1.0015 * x + 0.4) + 0.22 * np.sin(TAU * 2 * f * x + 0.2)
        pan_l = 0.25 + 0.12 * j
        place(PAD_L, PAD_R, t0, osc_l * env, 0.042, pan_l)
        place(PAD_L, PAD_R, t0, osc_r * env, 0.042, 1.0 - pan_l)
    # bass: four 8th-note hits per chord (root, root, octave, fifth)
    notes = [(0.0, 1.0, 0.22), (0.25, 1.0, 0.16), (0.5, 2.0, 0.18), (0.75, 1.5, 0.16)]
    for off, mult, d in notes:
        xb = tt(d)
        f = c["bass"] * mult
        e = np.minimum(1.0, xb / 0.004) * np.exp(-xb * 9.5)
        sig = (np.sin(TAU * f * xb) + 0.38 * np.sin(TAU * 2 * f * xb)
               + 0.16 * np.sin(TAU * 3 * f * xb)) * e
        mono_place(BASS, t0 + off, sig, 0.27)
    # arp: sparkling 16th plucks
    for j in range(8):
        off = j * 0.125
        f = c["arp"][ARP_PAT[j]]
        xa = tt(0.145)
        e = np.minimum(1.0, xa / 0.002) * np.exp(-xa * 22.0)
        sig = (np.sin(TAU * f * xa) + 0.3 * np.sin(TAU * 2 * f * xa)
               + 0.12 * np.sin(TAU * 3 * f * xa)) * e
        pan = 0.25 if j % 2 == 0 else 0.75
        place(ARP_L, ARP_R, t0 + off, sig, 0.105, pan)

# lead hook: 12 eighth notes per slide (three chords = six beats)
for si in range(len(D["slides"])):
    t0 = D["slides"][si]["start"]
    motif = MOTIFS[si % len(MOTIFS)]
    for j, nn in enumerate(motif):
        f = NOTE[nn]
        x = tt(0.29)
        e = np.minimum(1.0, x / 0.004) * np.exp(-x * 9.0)
        sig = (np.sin(TAU * f * x) + 0.25 * np.sin(TAU * 2 * f * x)
               + 0.08 * np.sin(TAU * 3 * f * x)) * e
        gain = 0.145 if si < 7 else 0.12
        mono_place(LEAD, t0 + j * 0.25, sig, gain)
# dotted-eighth echo on the lead (0.25 s = one eighth at 120 bpm)
echo = np.zeros(N)
for delay, g in ((0.25, 0.28), (0.50, 0.12), (0.75, 0.05)):
    k = int(round(delay * SR))
    if k < N:
        echo[k:] += LEAD[:-k] * g
LEAD[:] += echo

# sidechain pump from the four-on-the-floor kick
ts = np.arange(N) / SR
pump = np.zeros(N)
for k in range(int(round(DUR / BEAT))):
    i0 = int(round(k * BEAT * SR))
    if i0 < N:
        x = ts[i0:] - k * BEAT
        pump[i0:] = np.maximum(pump[i0:], np.exp(-x / 0.10))
pump_env = 1.0 - 0.58 * pump
pump_bass = 1.0 - 0.42 * pump
L += PAD_L * pump_env * 0.65 + PAD_R * pump_env * 0.65 * 0.0
R += PAD_R * pump_env * 0.65 + PAD_L * pump_env * 0.65 * 0.0
# NOTE: PAD_L/PAD_R above were already panned into shared buffers; keep stereo width
BASS_GAIN = 0.92
L += BASS * pump_bass * BASS_GAIN
R += BASS * pump_bass * BASS_GAIN
L += ARP_L * (1.0 - 0.25 * pump)
R += ARP_R * (1.0 - 0.25 * pump)
L += LEAD * 0.72
R += LEAD * 0.72

# drums
for k in range(int(round(DUR / BEAT))):
    t = k * BEAT
    is_cut = any(abs(t - s["start"]) < 1e-6 for s in D["slides"])
    place(L, R, t, kick(1.0 if not is_cut else 1.08, 100 + k), 0.78, 0.5)
    if k % 4 in (1, 3):
        place(L, R, t, clap(300 + k), 0.5, 0.5)
    # offbeat hat and quiet 16th ticks
    place(L, R, t + BEAT * 0.5, hat(False, 500 + k), 0.2, 0.58)
    if k % 2 == 1:
        place(L, R, t + BEAT * 0.5, hat(True, 600 + k), 0.09, 0.42)
    place(L, R, t + BEAT * 0.25, hat(False, 700 + k), 0.065, 0.38)
    place(L, R, t + BEAT * 0.75, hat(False, 800 + k), 0.065, 0.62)

# cuts: riser into each slide, then crash + impact on the beat
for si, s in enumerate(D["slides"]):
    t = s["start"]
    if t > 0:
        place(L, R, t - 0.5, riser(0.5, rng_root + 40 + si), 0.24, 0.5)
    place(L, R, t, crash(rng_root + 80 + si), 0.26 if t > 0 else 0.2, 0.5)
    place(L, R, t, impact(rng_root + 120 + si), 0.42, 0.5)

# master: gentle saturation, peak normalise, tiny edge fades
L = np.tanh(L * 1.12)
R = np.tanh(R * 1.12)
peak = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-9)
L *= 0.88 / peak
R *= 0.88 / peak
fade = int(0.06 * SR)
ramp = np.linspace(0.0, 1.0, fade)
L[:fade] *= ramp
R[:fade] *= ramp
L[-fade:] *= ramp[::-1]
R[-fade:] *= ramp[::-1]
stereo = np.stack([L, R], axis=1)
pcm = np.clip(np.round(stereo * 32767.0), -32768, 32767).astype("<i2")
OUT.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(OUT), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(f"wrote {OUT} ({DUR:.2f}s, {BPM:g} bpm, beat {BEAT:g}s, {len(chords)} chords)")
