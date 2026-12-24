"""拍个明白 · 用光 03 —— 在草地上拍人，脸怎么发绿了？
Narration-driven (vo/vo.json from the MiniMax workflow)."""
import math, os, sys, json
import numpy as np
import cairo
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import ep1 as K
import scene_grass as G

W, H, FPS, SUB = 1080, 1920, 30, 3
VO_DIR = os.environ.get('VO_DIR', os.path.join(HERE, '..', 'ep03', 'vo'))
VOJ = json.load(open(os.path.join(VO_DIR, 'vo.json')))
T0 = 0.5
SEN = [(T0 + s['s'], T0 + s['e']) for s in VOJ['sentences']]
NS = len(SEN)
def S(i): return SEN[i][0]
def E(i): return SEN[i][1]
DUR = E(NS - 1) + 3.2

clamp, prog, fade = K.clamp, K.prog, K.fade
C_BG, C_INK, C_ACC, C_SUB, C_DEEPER = K.C_BG, K.C_INK, K.C_ACC, K.C_SUB, K.C_DEEPER
GREEN = (0.16, 0.58, 0.12)
GRAY = (0.52, 0.52, 0.52)
YELLOW = (0.96, 0.78, 0.22)
RED = (0.88, 0.26, 0.20)
C_GREEN = tuple(v ** (1 / 1.5) for v in GREEN)

class Say:
    def __init__(self, tin, tout, lines, x=80, y=330, gap=14, align='left', cx=482):
        self.tout = tout; self.lines = []; yy = y
        for i, item in enumerate(lines):
            txt, size = item[0], item[1]
            t0 = tin + (item[2] if len(item) > 2 else 0.35 * i)
            pm, (w, h) = K.text_sprite((txt,), size, bold=(size == 'S'))
            xx = x if align == 'left' else cx - w / 2
            self.lines.append(dict(pm=pm, x=xx, y=yy, w=w, h=h, t0=t0)); yy += h + gap
    def draw(self, ctx, t):
        for L in self.lines:
            if t < L['t0'] or t > self.tout + 0.4:
                continue
            p_in = K.ease_out_back_soft(clamp((t - L['t0']) / 0.45))
            p_out = K.ease_in_quart(clamp((t - self.tout) / 0.32))
            dy = (1 - p_in) * L['h'] * 1.05 - p_out * L['h'] * 1.05
            K.paint_sprite(ctx, L['pm'], L['x'], L['y'] + dy, 1.0, clip=(L['x'] - 10, L['y'] - 6, L['w'] + 40, L['h'] + 12))

# ---------------------------------------------------------------- 3D panel
PX, PY, PW, PH = 64, 600, 836, 700
TGT = (0.0, 1.15, 0.0)
STAND, SIT = 1.6, 0.78

def head_y(t):
    if t < S(3) + 0.8:
        return STAND
    if t < S(5):
        return STAND + (SIT - STAND) * prog(t, S(3) + 0.8, 2.6, K.ease_in_out_cubic)
    return STAND

def ground(t):
    if t < S(5):
        return GREEN
    p = prog(t, S(5) + 0.6, 1.6, K.ease_in_out_sine)
    p = round(p * 12) / 12
    return tuple(g + (q - g) * p for g, q in zip(GREEN, GRAY))

_EDGE = None
def edge():
    global _EDGE
    if _EDGE is None:
        y = np.arange(PH)[:, None]
        _EDGE = (np.clip((PH - 1 - y) / 260.0, 0, 1) ** 1.3).astype(np.float32) * np.ones((1, PW), np.float32)
    return _EDGE

_cache = {}
def panel(hy, col):
    key = (round(hy, 2), tuple(round(c, 3) for c in col))
    if key not in _cache:
        if len(_cache) > 60:
            _cache.clear()
        img, a, sun, head = G.render(PW, PH, hy, col, target=TGT)
        a = a * edge()
        pm = np.empty((PH, PW, 4), np.uint8)
        pm[..., 0] = (img[..., 2] * a * 255).astype(np.uint8)
        pm[..., 1] = (img[..., 1] * a * 255).astype(np.uint8)
        pm[..., 2] = (img[..., 0] * a * 255).astype(np.uint8)
        pm[..., 3] = (a * 255).astype(np.uint8)
        _cache[key] = (pm, sun, head)
    return _cache[key]

def panel_op(t):
    a = fade(t, -0.3, S(1) - 0.35, 0.3)
    b = fade(t, S(2) - 0.3, S(4) - 0.35, 0.3)
    c = fade(t, S(5) - 0.3, S(6) - 0.35, 0.3)
    return max(a, b, c)

SUN_XY = (PX + 120, PY + 70)

def draw_panel(ctx, t, tq):
    op = panel_op(t)
    if op <= 0:
        return
    pm, sun, (hx, hy, hr) = panel(head_y(tq), ground(tq))
    K.paint_sprite(ctx, pm, PX, PY, op)
    K.circle(ctx, *SUN_XY, 26, C_ACC, op)
    for i in range(8):
        a = i * math.pi / 4
        K.line(ctx, SUN_XY[0] + 40 * math.cos(a), SUN_XY[1] + 40 * math.sin(a),
               SUN_XY[0] + 60 * math.cos(a), SUN_XY[1] + 60 * math.sin(a), 1, 6, C_ACC, op)
    # sentence 2: light path sun -> grass -> face
    ra = fade(t, S(2) + 0.2, S(3) + 0.6, 0.3) * op
    if ra > 0:
        gx, gy = PX + 250, PY + 560
        p1 = prog(t, S(2) + 0.3, 0.9, K.ease_out_cubic)
        p2 = prog(t, S(2) + 1.3, 0.9, K.ease_out_cubic)
        K.line(ctx, SUN_XY[0] + 30, SUN_XY[1] + 40, gx, gy, p1, 6, C_ACC, ra)
        K.line(ctx, gx, gy, PX + hx - hr * 0.35, PY + hy + hr * 0.9, p2, 8, C_GREEN, ra)

# ---------------------------------------------------------------- bounce diagram (sentence 1)
def draw_bounce(ctx, t):
    op = fade(t, S(1) - 0.1, S(2) - 0.35, 0.3)
    if op <= 0:
        return
    K.circle(ctx, 170, 760, 26 * K.pop_scale(t, S(1)), C_ACC, op)
    gs = K.pop_scale(t, S(1) + 0.3)
    ctx.save(); K.set_col(ctx, C_GREEN, op); ctx.rectangle(110, 1150, 740 * gs, 60); ctx.fill(); ctx.restore()
    p1 = prog(t, S(1) + 0.6, 0.9, K.ease_out_cubic)
    K.line(ctx, 190, 790, 470, 1145, p1, 6, C_ACC, op)
    p2 = prog(t, S(1) + 1.6, 0.9, K.ease_out_cubic)
    K.line(ctx, 470, 1145, 750, 790, p2, 8, C_GREEN, op)
    if p2 >= 1:
        K.line(ctx, 750, 790, 712, 800, 1, 8, C_GREEN, op); K.line(ctx, 750, 790, 742, 828, 1, 8, C_GREEN, op)
    la = fade(t, S(1) + 2.0, S(2) - 0.35, 0.3) * op
    if la > 0:
        pm, (w, h) = K.text_sprite(('弹回来的光，变绿了',), 'S', bold=True)
        K.paint_sprite(ctx, pm, 482 - w / 2, 1240, la)

# ---------------------------------------------------------------- coloured walls (sentence 4)
def tinted_face(ctx, x, y, r, side, col, a, s):
    K.circle(ctx, x, y, r * s, C_INK, a)
    ctx.save(); ctx.arc(x, y, r * s, 0, 2 * math.pi); ctx.clip()
    K.set_col(ctx, col, a * 0.55)
    ctx.arc(x + side * r * s * 0.9, y, r * s * 1.05, 0, 2 * math.pi); ctx.fill()
    ctx.restore()

def draw_walls(ctx, t):
    op = fade(t, S(4) - 0.1, S(5) - 0.35, 0.3)
    if op <= 0:
        return
    for i, (col, t0) in enumerate(((YELLOW, S(4) + 0.6), (RED, S(4) + 2.0))):
        a = fade(t, t0, S(5) - 0.35, 0.3) * op
        if a <= 0:
            continue
        s = K.pop_scale(t, t0)
        x0 = 90 + i * 420
        ctx.save(); K.set_col(ctx, col, a); ctx.rectangle(x0, 780, 110, 420 * s); ctx.fill(); ctx.restore()
        tinted_face(ctx, x0 + 240, 980, 90, -1, col, a, K.pop_scale(t, t0 + 0.3))

# ---------------------------------------------------------------- tips
def person(ctx, x, y, s, a):
    K.person(ctx, x, y, s, a)

def tip_ground(ctx, t, t0, a):
    s = K.pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    ctx.save(); K.set_col(ctx, C_GREEN, a); ctx.rectangle(90, 1120, 800, 60); ctx.fill(); ctx.restore()
    ctx.save(); K.set_col(ctx, C_SUB, a); ctx.rectangle(330, 1120, 300 * s, 60); ctx.fill(); ctx.restore()
    cl = prog(t, t0 + 1.2, 0.5, K.ease_out_cubic)
    ctx.save(); K.set_col(ctx, C_INK, a); ctx.rectangle(400, 1105, 160 * cl, 18); ctx.fill(); ctx.restore()
    person(ctx, 480, 960, 1.2, a)

def tip_reflector(ctx, t, t0, a):
    s = K.pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    K.circle(ctx, 480, 900, 110, C_INK, a)
    ta = a * (1 - prog(t, t0 + 1.2, 0.8))
    if ta > 0:
        ctx.save(); ctx.arc(480, 900, 110, 0, 2 * math.pi); ctx.clip()
        K.set_col(ctx, GREEN, ta * 0.55); ctx.arc(480, 1000, 115, 0, 2 * math.pi); ctx.fill(); ctx.restore()
    ctx.save(); ctx.translate(480, 1160); ctx.scale(1, 0.28); K.set_col(ctx, C_INK, a)
    ctx.arc(0, 0, 200 * s, 0, 2 * math.pi); ctx.fill(); ctx.restore()
    for i in (-1, 0, 1):
        p = prog(t, t0 + 0.7 + 0.1 * (i + 1), 0.5, K.ease_out_cubic)
        K.line(ctx, 480 + i * 90, 1110, 480 + i * 50, 1030, p, 5, C_INK, a)

def tip_scan(ctx, t, t0, a):
    if a <= 0:
        return
    blocks = [((110, 800, 200, 300), YELLOW), ((370, 950, 260, 140), RED), ((690, 820, 170, 330), (0.25, 0.45, 0.85))]
    for i, ((x, y, w, h), col) in enumerate(blocks):
        s = K.pop_scale(t, t0 + 0.25 * i)
        ctx.save(); K.set_col(ctx, col, a); ctx.rectangle(x, y + h * (1 - s), w, h * s); ctx.fill(); ctx.restore()
    pm, (w, h) = K.text_sprite(('墙 · 车 · 衣服',), 'S', bold=True)
    la = fade(t, t0 + 1.0, 1e9, 0.3) * a
    K.paint_sprite(ctx, pm, 482 - w / 2, 1180, la)

def draw_share(ctx, t):
    a = fade(t, S(NS - 1) - 0.1, DUR + 5, 0.3)
    if a <= 0:
        return
    s = K.pop_scale(t, S(NS - 1) + 0.5)
    ctx.save(); K.set_col(ctx, C_GREEN, a); ctx.rectangle(110, 1160, 740 * s, 50); ctx.fill(); ctx.restore()
    tinted_face(ctx, 480, 990, 120, 0, GREEN, a, s)

SAYS = [
    Say(S(0), S(1) - 0.2, [("在草地上拍人", 'M'), ("脸发*绿*？", 'L', 0.5)], y=330),
    Say(S(1), S(2) - 0.2, [("光会弹回来", 'M'), ("还带着*颜色*", 'L', 0.6)], y=330),
    Say(S(2), S(3) - 0.1, [("草把绿光", 'M'), ("反到*脸上*", 'L', 0.6)], y=330),
    Say(S(3), S(4) - 0.3, [("一坐下", 'M'), ("脸更*绿*", 'L', 2.0)], y=330),
    Say(S(4), S(5) - 0.3, [("黄墙发黄", 'M', 0.4), ("红墙发*红*", 'L', 1.8)], y=330),
    Say(S(5), S(6) - 0.3, [("白色和灰色", 'M'), ("不带*颜色*", 'L', 0.6)], y=330),
    Say(S(6), S(7) - 0.2, [("*1* 站到灰色路面", 'L')], y=420),
    Say(S(7), S(8) - 0.2, [("*2* 白面从下往上托", 'L')], y=420),
    Say(S(8), S(9) - 0.2, [("*3* 看看身边的颜色", 'L')], y=420),
    Say(S(9), DUR + 5, [("光会带着", 'L'), ("周围的*颜色*", 'L', 0.5)], y=420),
]

SUBS = []
for i, s in enumerate(VOJ['sentences']):
    if i == NS - 1:
        continue
    for c in s['subs']:
        SUBS.append((T0 + c['s'], T0 + c['e'] + 0.08, c['t']))

def draw_subs(ctx, t):
    for a, b, txt in SUBS:
        if a <= t < b:
            pm, (w, h) = K.text_sprite((txt,), 48, bold=True)
            op = min(clamp((t - a) / 0.08), clamp((b - t) / 0.08))
            K.paint_sprite(ctx, pm, 482 - w / 2, 1300, op)

def frame(t, tq):
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    ctx = cairo.Context(surf)
    K.draw_bg(ctx, t)
    draw_panel(ctx, t, tq)
    draw_bounce(ctx, t)
    draw_walls(ctx, t)
    tip_ground(ctx, t, S(6) + 0.2, fade(t, S(6) + 0.2, S(7) - 0.35, 0.3))
    tip_reflector(ctx, t, S(7) + 0.2, fade(t, S(7) + 0.2, S(8) - 0.35, 0.3))
    tip_scan(ctx, t, S(8) + 0.2, fade(t, S(8) + 0.2, S(9) - 0.35, 0.3))
    draw_share(ctx, t)
    for s in SAYS:
        s.draw(ctx, t)
    draw_subs(ctx, t)
    fo = clamp((t - (DUR - 1.4)) / 1.2)
    if fo > 0:
        K.set_col(ctx, (0, 0, 0), fo); ctx.paint()
    buf = np.frombuffer(surf.get_data(), np.uint8).reshape(H, W, 4)
    return buf[..., [2, 1, 0]].astype(np.float32)

def render_frame(i):
    t0 = i / FPS
    acc = None
    for s in range(SUB):
        f = frame(t0 + s / (FPS * SUB), t0)
        acc = f if acc is None else acc + f
    return (acc / SUB + 0.5).astype(np.uint8)

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'snap':
        out = sys.argv[2]; os.makedirs(out, exist_ok=True)
        for tt in sys.argv[3:]:
            Image.fromarray(render_frame(int(round(float(tt) * FPS)))).save(f'{out}/t{tt}.png')
    elif mode == 'chunk':
        a, b, path = int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
        import subprocess
        p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                              '-c:v', 'libx264', '-preset', 'medium', '-qp', '0', '-pix_fmt', 'yuv444p', path], stdin=subprocess.PIPE)
        for i in range(a, b):
            p.stdin.write(render_frame(i).tobytes())
        p.stdin.close(); p.wait()
    elif mode == 'nframes':
        print(int(math.ceil(DUR * FPS)))
    elif mode == 'times':
        print(DUR, [round(S(i), 2) for i in range(NS)])
