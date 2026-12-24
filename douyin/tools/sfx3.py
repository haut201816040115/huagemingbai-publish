import numpy as np, sys, wave
sys.path.insert(0, '/home/user/ep1')
import ep3, sfx as base
SR = 48000
out = np.zeros(int(SR * ep3.DUR) + SR, np.float32)
def add(t, s):
    i = int(t * SR); out[i:i + len(s)] += s[:len(out) - i]
for s in ep3.SAYS:
    for j, L in enumerate(s.lines):
        add(L['t0'], base.pop(900 if j else 700, 400, g=0.28 if j else 0.36))
S = ep3.S
for i in (1, 2, 4, 5, 6, 9):
    add(S(i) - 0.3, base.whoosh())
add(S(3) + 0.8, base.whoosh(1.0, up=False, g=0.22))
add(S(5) + 0.6, base.rise(1.6, g=0.16))
st = np.stack([np.clip(out, -1, 1)] * 2, 1)
with wave.open('/home/user/ep1/sfx3.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok')
