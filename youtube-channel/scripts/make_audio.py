#!/usr/bin/env python3
"""
Generate the channel's own background music and sound effects from scratch (numpy only).
Everything is synthesized here, so there is no third-party copyright and no Content ID match.

Writes:
  public/audio/music/bed-upbeat.wav   34-second seamless loop, 112 BPM, C major (soft, low-passed so it stays under the voice)
  public/audio/sfx/whoosh.wav         shot-cut transition
  public/audio/sfx/pop.wav            label / bubble pop

Usage: python3 scripts/make_audio.py
"""
import os
import wave

import numpy as np

SR = 44100
rng = np.random.default_rng(7)  # fixed seed: the same track every time


def write_wav(path: str, stereo: np.ndarray) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    peak = np.max(np.abs(stereo)) or 1.0
    data = (stereo / peak * 0.89 * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.reshape(-1).tobytes())


def fft_filter(x: np.ndarray, lo: float = 0.0, hi: float = SR / 2) -> np.ndarray:
    """Band-pass by zeroing FFT bins (fine for synthesized material)."""
    spec = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(spec, len(x))


def midi(n: float) -> float:
    return 440.0 * 2 ** ((n - 69) / 12)


def tone(freq: float, dur: float, harmonics=(1.0, 0.5, 0.25, 0.12), decay: float = 5.0) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    out = sum(a * np.sin(2 * np.pi * freq * (k + 1) * t) for k, a in enumerate(harmonics))
    env = np.exp(-t * decay) * np.minimum(1, t / 0.004)
    return out * env


def saw_pad(freq: float, dur: float) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for det in (-0.004, 0.0, 0.004):  # slight detune for width
        f = freq * (1 + det)
        for k in range(1, 9):
            out += np.sin(2 * np.pi * f * k * t) / k
    att = np.minimum(1, t / 0.08)
    rel = np.minimum(1, (dur - t) / 0.12)
    return out * att * np.clip(rel, 0, 1) / 3


def kick(dur: float = 0.35) -> np.ndarray:
    t = np.arange(int(dur * SR)) / SR
    f = 50 + 90 * np.exp(-t * 30)
    phase = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(phase) * np.exp(-t * 9)


def noise_hit(dur: float, lo: float, hi: float, decay: float) -> np.ndarray:
    n = rng.standard_normal(int(dur * SR))
    t = np.arange(len(n)) / SR
    return fft_filter(n, lo, hi) * np.exp(-t * decay)


def place(buf: np.ndarray, sig: np.ndarray, at: float, gain: float = 1.0) -> None:
    i = int(at * SR)
    j = min(len(buf), i + len(sig))
    if i < len(buf):
        buf[i:j] += sig[: j - i] * gain


def make_music(path: str) -> None:
    bpm = 112
    beat = 60 / bpm
    bars = 16
    total = bars * 4 * beat
    n = int(total * SR)
    pluck_l, pluck_r = np.zeros(n), np.zeros(n)
    pad, bass, drums = np.zeros(n), np.zeros(n), np.zeros(n)
    duck = np.ones(n)

    # Cmaj7 – Am7 – Fmaj7 – G6, twice per 8 bars
    chords = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 64]]
    roots = [36, 33, 29, 31]
    arp_patterns = [[0, 1, 2, 3, 2, 1, 2, 3], [0, 2, 1, 3, 0, 2, 3, 2]]

    for bar in range(bars):
        c = bar % 4
        t0 = bar * 4 * beat
        chord = chords[c]
        # pad: whole bar
        for note in chord:
            place(pad, saw_pad(midi(note), 4 * beat), t0, 0.10)
        # pluck arpeggio in 8ths, an octave up; second half of the loop gets a busier pattern
        pat = arp_patterns[(bar // 8) % 2]
        for k in range(8):
            note = chord[pat[k]] + 12
            s = tone(midi(note), 0.45, harmonics=(1.0, 0.25, 0.08), decay=8.0)
            place(pluck_l, s, t0 + k * beat / 2, 0.22)
            place(pluck_r, s, t0 + k * beat / 2 + 0.012, 0.22)
        # bass: root on 1, 2.5, 3, 4.5
        for b, ln in ((0, 0.9), (1.5, 0.35), (2, 0.9), (3.5, 0.35)):
            place(bass, tone(midi(roots[c]), ln * beat * 1.6, harmonics=(1.0, 0.3, 0.1), decay=3.0), t0 + b * beat, 0.55)
        # drums (bar 0 of each 8 starts lighter so the loop breathes)
        for b in range(4):
            tb = t0 + b * beat
            if b in (0, 2) or (b == 3 and bar % 2):
                place(drums, kick(), tb, 0.9)
                i = int(tb * SR)
                L = int(0.22 * SR)
                duck[i : i + L] = np.minimum(duck[i : i + L], 0.55 + 0.45 * np.linspace(0, 1, len(duck[i : i + L])))
            if b in (1, 3):
                place(drums, noise_hit(0.18, 900, 4000, 26), tb, 0.15)
            for h in (0, 0.5):
                place(drums, noise_hit(0.04, 6000, 12000, 110), tb + h * beat, 0.025 if h else 0.015)

    pad *= duck
    left = fft_filter(pluck_l + pad + bass + drums, 0, 3500)
    right = fft_filter(pluck_r + pad + bass + drums, 0, 3500)
    # short fades at the loop seam to avoid clicks
    fade = int(0.01 * SR)
    for ch in (left, right):
        ch[:fade] *= np.linspace(0, 1, fade)
        ch[-fade:] *= np.linspace(1, 0, fade)
    write_wav(path, np.stack([left, right], axis=1))
    print(f"music: {total:.1f}s loop -> {path}")


def make_whoosh(path: str) -> None:
    dur = 0.38
    n = int(dur * SR)
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    chunks = 24
    size = n // chunks
    win = np.hanning(size * 2)
    for c in range(chunks - 1):
        seg = noise[c * size : c * size + size * 2]
        if len(seg) < size * 2:
            break
        cutoff = 400 + 5000 * np.sin(np.pi * c / chunks)  # sweep up then down
        out[c * size : c * size + size * 2] += fft_filter(seg, 150, cutoff) * win
    t = np.arange(n) / SR
    env = np.sin(np.pi * t / dur) ** 2
    s = out * env
    write_wav(path, np.stack([s, np.roll(s, 200)], axis=1))
    print(f"sfx: {path}")


def make_pop(path: str) -> None:
    dur = 0.14
    t = np.arange(int(dur * SR)) / SR
    f = 500 + 900 * (1 - np.exp(-t * 40))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 28)
    write_wav(path, np.stack([s, s], axis=1))
    print(f"sfx: {path}")


if __name__ == "__main__":
    make_music("public/audio/music/bed-upbeat.wav")
    make_whoosh("public/audio/sfx/whoosh.wav")
    make_pop("public/audio/sfx/pop.wav")
