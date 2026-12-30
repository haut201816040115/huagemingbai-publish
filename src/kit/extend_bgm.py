# python3 extend_bgm.py <in.mp3> <out.wav> "0,1,2,3,4,6,7,5,6,7,8,9"
# Lengthens We Never Remix for episodes that need more than 184 s, without breaking the beat grid.
# The song is eleven 32-beat phrases (o0 intro · o1–o4 drop1 · o5 breakdown · o6–o7 drop2 · o8–o9 C · o10 outro), all in one key,
# so whole phrases can be reordered/repeated. ORDER lists the phrases to play (o10, the outro, is always appended).
# Beat k of the result stays at B(k) = 0.390 + 0.5319·k, so the kit's timing, cues and K.say pacing work unchanged.
# Prints the video length to pass to build.sh, the music map for KIT.init({ amp }), and a click check at every join.
import subprocess, sys, wave
import numpy as np

sr = 44100
B = lambda k: 0.390 + 0.5319 * k
src, dst = sys.argv[1], sys.argv[2]
ORDER = [int(v) for v in sys.argv[3].split(',')]
raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', src, '-ac', '2', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32).reshape(-1, 2)
h = int(0.006 * sr); N = len(ORDER)
d_out = int(round(B(32 * N) * sr)); s_out = int(round(B(320) * sr))
out = np.zeros((d_out + len(x) - s_out + h, 2), np.float32)

def fade(n, fi, fo):
    w = np.ones(n)
    if fi: w[:2 * h] = np.sqrt(np.linspace(0, 1, 2 * h))
    if fo: w[-2 * h:] = np.sqrt(np.linspace(1, 0, 2 * h))
    return w[:, None]

for n, o in enumerate(ORDER):  # equal-power 12 ms crossfades centred on each phrase boundary: no drift
    s0 = 0 if n == 0 else int(round(B(32 * o) * sr)); s1 = int(round(B(32 * o + 32) * sr))
    d0 = 0 if n == 0 else int(round(B(32 * n) * sr))
    a = s0 if n == 0 else s0 - h; seg = x[a:s1 + h]
    out[d0 - (s0 - a):d0 - (s0 - a) + len(seg)] += seg * fade(len(seg), n > 0, True)
seg = x[s_out - h:]; out[d_out - h:d_out - h + len(seg)] += seg * fade(len(seg), True, False)
end_k = 32 * N + 25; out = out[:int(round((B(end_k) + 0.3) * sr))]
with wave.open(dst, 'wb') as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(sr); wv.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())

m, om = out.mean(1), x.mean(1)
hf = lambda s, i: float(np.sqrt((np.diff(np.diff(s[i - 441:i + 441])) ** 2).mean()))
seq = ORDER + [10]; worst = 0
for n in range(1, len(seq)):
    i = int(round(B(32 * n) * sr)); r = int(round(B(32 * seq[n]) * sr)); a, b = hf(m, i), hf(om, r); worst = max(worst, a / max(b, 1e-4))
name = {0: 'intro', 1: 'drop1', 2: 'drop1', 3: 'drop1', 4: 'drop1', 5: 'breakdown', 6: 'drop2', 7: 'drop2', 8: 'C', 9: 'C'}
quiet = {0, 5}
print(f'video length: {B(end_k):.1f} s ({end_k} beats) -> bash kit/build.sh <ep> <名> {B(end_k):.1f} with BGM={dst}')
print('music map (k, section):', ', '.join(f'k{32 * n}:{name[o]}' for n, o in enumerate(ORDER)), f', k{32 * N}:outro')
print('quiet phrases for amp():', [f'k{32 * n}-{32 * n + 32}' for n, o in enumerate(ORDER) if o in quiet])
print(f'join check: worst high-frequency ratio vs the original at the same musical position = {worst:.2f} (≈1 is seamless; a drop→drop join after a quiet one can read ~4 and is still clean)')
