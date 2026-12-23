import numpy as np, sys, wave
sys.path.insert(0, '/home/user/ep1')
import ep2, sfx as base  # reuse synth voices (base runs ep1 sfx on import; harmless)
SR = 48000
out = np.zeros(int(SR * ep2.DUR) + SR, np.float32)
def add(t, s):
    i = int(t * SR); out[i:i + len(s)] += s[:len(out) - i]
for s in ep2.SAYS:
    for j, L in enumerate(s.lines):
        add(L['t0'], base.pop(900 if j else 700, 400, g=0.28 if j else 0.36))
S = ep2.S
for t in (S(4) - 0.3, S(6) - 0.3, S(8) - 0.3, S(9) - 0.3, S(12) - 0.3):
    add(t, base.whoosh())
add(S(2) + 0.2, base.whoosh(1.2, up=False, g=0.22))
add(S(8) + 0.3, base.rise(1.6, g=0.18))
add(S(10) + 1.1, base.pop(1300, 700, 0.07, 0.3))
st = np.stack([np.clip(out, -1, 1)] * 2, 1)
with wave.open('/home/user/ep1/sfx2.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok')
