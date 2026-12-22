# python3 sfx.py <cues.json> <duration_s> <out.wav>  — synthesised sound effects (no samples, no licensing)
import json, sys, wave
import numpy as np
SR = 48000
rng = np.random.default_rng(7)

def env(n, a=0.005, r=0.1):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / r)

def lp(x, cut):
    cut = np.broadcast_to(np.asarray(cut, dtype=float), x.shape)
    a = np.exp(-2 * np.pi * cut / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y

def whoosh(d, f0, f1, g=0.5):
    n = int(SR * d); t = np.arange(n) / SR; x = rng.standard_normal(n); cut = np.geomspace(f0, f1, n)
    y = lp(x, cut) - lp(x, cut * 0.25); return g * y * np.sin(np.pi * t / d) ** 1.6 / (np.abs(y).max() + 1e-9)

def tone(f0, f1, d, a=0.002, r=0.035, g=0.35, h=0.0):
    n = int(SR * d); ph = 2 * np.pi * np.cumsum(np.geomspace(f0, f1, n)) / SR
    return g * (np.sin(ph) + h * np.sin(2 * ph)) * env(n, a, r)

def thud(f0=95, f1=42, d=0.45, g=0.9):
    n = int(SR * d); body = tone(f0, f1, d, 0.003, 0.12, 1.0)
    click = lp(rng.standard_normal(n), 1800) * env(n, 0.001, 0.012) * 0.6; return g * (body + click)

def mix(*xs):  # sum sounds of different lengths
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[: len(x)] += x
    return y

LIB = {
    'pop': lambda: tone(820, 420, 0.09),
    'pop_big': lambda: mix(tone(620, 260, 0.14, r=0.06, g=0.45), 0.4 * thud(120, 60, 0.2, 0.5)),
    'tick': lambda: tone(2200, 1800, 0.03, r=0.008, g=0.25),
    'drip': lambda: tone(1400, 2600, 0.08, r=0.03, g=0.2),
    'swish': lambda: whoosh(0.5, 600, 5000, 0.28),
    'whoosh_up': lambda: whoosh(0.9, 200, 5000, 0.45),
    'whoosh_down': lambda: whoosh(0.9, 5000, 200, 0.45),
    'thud': lambda: thud(),
    'heart': lambda: np.concatenate([thud(70, 40, 0.2, 0.55), thud(70, 40, 0.3, 0.4)]),
    'rise': lambda: tone(180, 520, 2.8, a=1.2, r=1.2, g=0.12, h=0.3),
    'fall': lambda: tone(620, 110, 1.6, a=0.2, r=0.9, g=0.14, h=0.3),
}

if __name__ == '__main__':
    cues = json.load(open(sys.argv[1]))['cues']; T = float(sys.argv[2])
    out = np.zeros(int(SR * (T + 3)))
    for c in cues:
        if c['name'] not in LIB or c['t'] >= T: continue
        x = LIB[c['name']]() * c.get('gain', 1); i = int(c['t'] * SR); out[i:i + len(x)] += x[: len(out) - i]
    out = out[: int(SR * T)]; out = out / max(1e-9, np.abs(out).max()) * 0.9
    pcm = (np.stack([out, out], 1) * 32767).astype(np.int16)
    with wave.open(sys.argv[3], 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print('sfx', len(cues), 'cues →', sys.argv[3])
