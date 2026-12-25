import numpy as np, sys, wave
sys.path.insert(0, '/home/user/ep1')
import ep4, sfx as base
SR = 48000
out = np.zeros(int(SR * ep4.DUR) + SR, np.float32)
def add(t, s):
    i = int(t * SR); out[i:i + len(s)] += s[:len(out) - i]
for s in ep4.SAYS:
    for j, L in enumerate(s.lines):
        add(L['t0'], base.pop(900 if j else 700, 400, g=0.28 if j else 0.36))
S = ep4.S
for i in (1, 2, 4, 5, 6, 9):
    add(S(i) - 0.3, base.whoosh())
add(ep4.T_LIFT, base.rise(1.0, g=0.16))
add(S(3) + 0.3, base.rise(1.4, g=0.16))
add(S(4) + 1.0, base.whoosh(1.0, up=False, g=0.22))
add(S(7) + 1.0, base.whoosh(1.0, up=False, g=0.2))
add(S(8) + 1.1, base.whoosh(1.0, up=False, g=0.2))
st = np.stack([np.clip(out, -1, 1)] * 2, 1)
with wave.open('/home/user/ep1/sfx4.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok')
