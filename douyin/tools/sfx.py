import numpy as np, sys, wave
sys.path.insert(0, '/home/user/ep1')
import ep1

SR = 48000
dur = ep1.DUR
out = np.zeros(int(SR * dur) + SR, np.float32)

def env(n, a=0.004, d=0.08):
    t = np.arange(n) / SR
    return np.minimum(t / a, 1) * np.exp(-t / d)

def pop(f0=900, f1=420, L=0.09, g=0.5):
    n = int(SR * L); t = np.arange(n) / SR
    f = f0 + (f1 - f0) * t / L
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.035) * g

def whoosh(L=0.5, up=True, g=0.35):
    n = int(SR * L); rng = np.random.default_rng(1)
    x = rng.standard_normal(n)
    # crude band sweep: moving average of varying width
    out = np.zeros(n)
    w = np.linspace(40, 6, n) if up else np.linspace(6, 40, n)
    cs = np.cumsum(x)
    idx = np.arange(n)
    wi = w.astype(int)
    out = (cs[idx] - cs[np.maximum(idx - wi, 0)]) / wi
    e = np.sin(np.pi * np.arange(n) / n) ** 2
    return out * e * g * 3

def rise(L=1.6, g=0.25):
    n = int(SR * L); t = np.arange(n) / SR
    f = 220 * (2 ** (t / L * 1.5))
    e = np.sin(np.pi * t / L * 0.5) ** 2 * np.exp(-np.maximum(t - L * 0.9, 0) * 20)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * e * g

def add(t, s):
    i = int(t * SR)
    out[i:i + len(s)] += s[:len(out) - i]

for s in ep1.SAYS:
    for j, L in enumerate(s.lines):
        add(L['t0'], pop(900 if j else 700, 400, g=0.32 if j else 0.42))
B = ep1.B
for k in (15.5, 30, 63.8, 79.5, 98.5):
    add(B(k) - 0.15, whoosh())
add(B(44), rise(B(50) - B(44)))
add(B(56), whoosh(1.2, up=False, g=0.25))
add(B(62.5), pop(300, 120, 0.15, 0.5))
for k in (25, 80.5, 86.5, 92.5, 102.5):
    add(B(k), pop(1300, 700, 0.07, 0.3))
out = np.clip(out, -1, 1)
st = np.stack([out, out], 1)
with wave.open('/home/user/ep1/sfx.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok', dur)
