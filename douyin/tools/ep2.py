"""拍个明白 · 用光 02 —— 家里太乱没法拍照？往窗户走一步就好了
Narration-driven: every scene starts at its sentence in vo/vo.json (MiniMax)."""
import math, os, sys, json
import numpy as np
import cairo
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import ep1 as K            # shared helpers: text sprites, Say-style easing, colours
import scene_room as R

W, H, FPS, SUB = 1080, 1920, 30, 3
VO_DIR = os.environ.get('VO_DIR', os.path.join(HERE, '..', 'ep02', 'vo'))
VOJ = json.load(open(os.path.join(VO_DIR, 'vo.json')))
T0 = 0.5
SEN = [(T0 + s['s'], T0 + s['e']) for s in VOJ['sentences']]
def S(i): return SEN[i][0]
def E(i): return SEN[i][1]
DUR = E(12) + 3.2

clamp, prog, fade = K.clamp, K.prog, K.fade
C_BG, C_INK, C_ACC, C_SUB = K.C_BG, K.C_INK, K.C_ACC, K.C_SUB

class Say:
    """like ep1.Say but with absolute times"""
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

# ---------------------------------------------------------------- room panel
PX, PY, PW, PH = 64, 640, 836, 700
X_FAR, X_MID, X_NEAR, X_BACK = 0.6, 0.3, -2.55, 1.0

def head_x(t):
    if t < S(2) + 0.2:
        return X_MID
    if t < S(8):
        return X_MID + (X_NEAR - X_MID) * prog(t, S(2) + 0.2, 4.2, K.ease_in_out_sine)
    return X_NEAR + (X_BACK - X_NEAR) * prog(t, S(8) + 0.3, 4.5, K.ease_in_out_sine)

_EDGE = None
def edge_alpha():
    global _EDGE
    if _EDGE is None:
        y = np.arange(PH)[:, None]; x = np.arange(PW)[None, :]
        a = np.minimum(np.minimum(y / 50.0, (PH - 1 - y) / 120.0), np.minimum(x / 30.0, (PW - 1 - x) / 50.0))
        _EDGE = np.clip(a, 0, 1).astype(np.float32)
    return _EDGE

_cache = {}
def room(hx):
    key = round(hx, 3)
    if key not in _cache:
        if len(_cache) > 40:
            _cache.clear()
        img, win, head = R.render(PW, PH, hx)
        a = edge_alpha()[..., None]
        pm = np.empty((PH, PW, 4), np.uint8)
        pm[..., 0] = (img[..., 2] * a[..., 0] * 255).astype(np.uint8)
        pm[..., 1] = (img[..., 1] * a[..., 0] * 255).astype(np.uint8)
        pm[..., 2] = (img[..., 0] * a[..., 0] * 255).astype(np.uint8)
        pm[..., 3] = (a[..., 0] * 255).astype(np.uint8)
        _cache[key] = (pm, win, head)
    return _cache[key]

def room_opacity(t):
    a = fade(t, -0.3, S(4) - 0.35, 0.3)
    b = fade(t, S(8) - 0.3, S(9) - 0.35, 0.3)
    return max(a, b)

def draw_room(ctx, t, tq):
    op = room_opacity(t)
    if op <= 0:
        return
    pm, (w0, w1), (hx, hy, hr) = room(head_x(tq))
    K.paint_sprite(ctx, pm, PX, PY, op)
    # window = the light: flat accent bar
    ctx.save(); K.set_col(ctx, C_ACC, op)
    ctx.rectangle(PX + w0[0] - 2, PY + w1[1], 18, w0[1] - w1[1]); ctx.fill(); ctx.restore()
    # metering square locked on the face (sentence 1 .. end of 3)
    ma = fade(t, S(1) + 0.3, E(3), 0.25) * op
    if ma > 0:
        s = hr * 1.35 * (1 + 0.25 * (1 - K.ease_out_back_soft(clamp((t - S(1) - 0.3) / 0.4))))
        cx, cy = PX + hx, PY + hy
        ctx.save(); ctx.set_line_width(5); K.set_col(ctx, C_INK, ma)
        for sx in (-1, 1):
            for sy in (-1, 1):
                ctx.move_to(cx + sx * s, cy + sy * s * 0.55); ctx.line_to(cx + sx * s, cy + sy * s)
                ctx.line_to(cx + sx * s * 0.55, cy + sy * s)
        ctx.stroke(); ctx.restore()

# ---------------------------------------------------------------- inverse-square cone
def draw_cone(ctx, t):
    op = fade(t, S(4) - 0.1, S(6) - 0.35, 0.3)
    if op <= 0:
        return
    lx, ly = 130, 1010
    xs = (400, 700)
    p = prog(t, S(4) + 0.6, 1.2, K.ease_out_cubic)
    K.circle(ctx, lx, ly, 16 * K.pop_scale(t, S(4)), C_ACC, op)
    for sgn in (-1, 1):
        K.line(ctx, lx, ly, 860, ly + sgn * 150 * (860 - lx) / (xs[1] - lx), p, 4, C_SUB, op)
    # squares: same light covers 1 then 4 squares
    for i, x in enumerate(xs):
        a = fade(t, S(4) + 1.4 + 0.5 * i, S(6) - 0.35, 0.3) * op
        if a <= 0:
            continue
        half = 150 * (x - lx) / (xs[1] - lx)
        n = 1 if i == 0 else 2
        ctx.save(); ctx.set_line_width(5); K.set_col(ctx, C_INK, a)
        for r in range(n):
            for c in range(n):
                cell = 2 * half / n
                ctx.rectangle(x - 18, ly - half + r * cell, 36, cell)
        ctx.stroke(); ctx.restore()
        if i == 1:
            ctx.save(); K.set_col(ctx, C_ACC, a * 0.9)
            ctx.rectangle(x - 18, ly - half, 36, half); ctx.fill(); ctx.restore()
        lab = ('距离 1 · 亮度 100%', '距离 2 · 亮度 25%')[i]
        la = fade(t, S(5) + 0.3 + 0.6 * i, S(6) - 0.35, 0.3) * op
        if la > 0:
            pm, (w, h) = K.text_sprite((lab,), 'S', bold=True)
            K.paint_sprite(ctx, pm, min(max(x - w / 2, 64), 900 - w), ly + half + 24, la)

# ---------------------------------------------------------------- face vs wall bars
def draw_bars(ctx, t):
    op = fade(t, S(6) - 0.1, S(8) - 0.35, 0.3)
    if op <= 0:
        return
    x0, maxw = 110, 760
    rows = [(910, '脸 · 离窗 1 米', 1.0, C_INK, S(6) + 0.3), (1090, '墙 · 离窗 4 米', 1 / 16, C_ACC, S(6) + 2.6)]
    for y, lab, frac, col, t0 in rows:
        a = fade(t, t0, S(8) - 0.35, 0.3) * op
        if a <= 0:
            continue
        pm, (w, h) = K.text_sprite((lab,), 'S', bold=True)
        K.paint_sprite(ctx, pm, x0, y - h - 12, a)
        p = prog(t, t0 + 0.2, 0.9, K.ease_out_cubic)
        ctx.save(); K.set_col(ctx, C_SUB, a * 0.35); ctx.rectangle(x0, y, maxw, 46); ctx.fill(); ctx.restore()
        ctx.save(); K.set_col(ctx, col, a); ctx.rectangle(x0, y, max(6, maxw * frac * p), 46); ctx.fill(); ctx.restore()
    # 1/16 label
    a = fade(t, S(7) + 0.3, S(8) - 0.35, 0.3) * op
    if a > 0:
        pm, (w, h) = K.text_sprite(('只有 1/16',), 'M')
        K.paint_sprite(ctx, pm, x0 + 80, 1150, a)

# ---------------------------------------------------------------- tips icons
def person(ctx, x, y, s, a):
    K.person(ctx, x, y, s, a)

def icon_window(ctx, t, t0, a):
    s = K.pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    ctx.save(); ctx.translate(260, 990); ctx.scale(s, s)
    ctx.set_line_width(8); K.set_col(ctx, C_ACC, a)
    ctx.rectangle(-110, -170, 220, 300); ctx.stroke()
    K.line(ctx, 0, -170, 0, 130, 1, 6, C_ACC, a); K.line(ctx, -110, -20, 110, -20, 1, 6, C_ACC, a)
    ctx.restore()
    p = prog(t, t0 + 0.5, 1.0)
    person(ctx, 720 - 290 * p, 950, 1.0, a)
    # arm-length bracket
    ba = fade(t, t0 + 1.6, 1e9, 0.3) * a
    if ba > 0:
        K.line(ctx, 375, 1120, 425, 1120, 1, 5, C_INK, ba)
        pm, (w, h) = K.text_sprite(('一臂远',), 'S', bold=True)
        K.paint_sprite(ctx, pm, 400 - w / 2, 1140, ba)

def icon_phone(ctx, t, t0, a):
    s = K.pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    ctx.save(); ctx.translate(482, 1000); ctx.scale(s, s)
    ctx.set_line_width(8); K.set_col(ctx, C_INK, a)
    r = 36; w2, h2 = 150, 270
    ctx.new_sub_path()
    ctx.arc(w2 - r, -h2 + r, r, -math.pi / 2, 0); ctx.arc(w2 - r, h2 - r, r, 0, math.pi / 2)
    ctx.arc(-w2 + r, h2 - r, r, math.pi / 2, math.pi); ctx.arc(-w2 + r, -h2 + r, r, math.pi, 3 * math.pi / 2)
    ctx.close_path(); ctx.stroke()
    ctx.restore()
    person(ctx, 482, 960, 1.15 * s, a)
    tp = prog(t, t0 + 0.9, 0.6, K.ease_out_cubic)
    if tp > 0:
        K.circle(ctx, 482, 960, 40 + 50 * tp, C_ACC, a * (1 - 0.6 * tp), fill=False, w=6)

def icon_lamp(ctx, t, t0, a):
    s = K.pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    ctx.save(); ctx.translate(482, 1000); ctx.scale(s, s)
    K.set_col(ctx, C_INK, a)
    ctx.move_to(-110, -60); ctx.line_to(110, -60); ctx.line_to(60, -200); ctx.line_to(-60, -200); ctx.close_path(); ctx.fill()
    ctx.restore()
    K.line(ctx, 482, 940, 482, 1180, s, 10, C_INK, a)
    K.line(ctx, 400, 1180, 564, 1180, s, 10, C_INK, a)
    xp = prog(t, t0 + 0.8, 0.4, K.ease_out_cubic)
    K.line(ctx, 330, 800, 634, 1104, xp, 12, C_SUB, a)
    K.line(ctx, 634, 800, 330, 1104, prog(t, t0 + 1.0, 0.4, K.ease_out_cubic), 12, C_SUB, a)

def draw_share(ctx, t):
    a = fade(t, S(12) - 0.1, DUR + 5, 0.3)
    if a <= 0:
        return
    s = K.pop_scale(t, S(12) + 0.5)
    ctx.save(); K.set_col(ctx, C_DEEPER, a)
    ctx.rectangle(330, 820, 520 * s, 380); ctx.fill(); ctx.restore()
    ctx.save(); K.set_col(ctx, C_ACC, a); ctx.rectangle(120, 840, 22, 300 * s); ctx.fill(); ctx.restore()
    K.circle(ctx, 240, 990, 80 * s, C_INK, a)

C_DEEPER = K.C_DEEPER

SAYS = [
    Say(S(0), S(1) - 0.2, [("家里太*乱*", 'L'), ("没法拍照？", 'M', 0.5)], y=330),
    Say(S(1), S(2) - 0.1, [("对着*脸*测光", 'L')], y=360),
    Say(S(2), S(4) - 0.3, [("往窗户走", 'M'), ("背景越来越*暗*", 'L', 0.5)], y=330),
    Say(S(4), S(5) - 0.15, [("光走得越远", 'M'), ("散得越*开*", 'L', 0.6)], y=330),
    Say(S(5), S(6) - 0.3, [("距离翻倍", 'M'), ("亮度只剩 *1/4*", 'L', 0.6)], y=330),
    Say(S(6), S(8) - 0.3, [("墙上的光", 'M'), ("只有脸的 *1/16*", 'L', S(7) - S(6))], y=330),
    Say(S(8), S(9) - 0.3, [("想要背景亮", 'M'), ("就离*远*一点", 'L', 0.6)], y=330),
    Say(S(9), S(10) - 0.2, [("*1* 站到窗边", 'L')], y=420),
    Say(S(10), S(11) - 0.2, [("*2* 对着脸测光", 'L')], y=420),
    Say(S(11), S(12) - 0.2, [("*3* 关掉屋里的灯", 'L')], y=420),
    Say(S(12), DUR + 5, [("离光越近", 'L'), ("背景越*暗*", 'L', 0.5)], y=420),
]

SUBS = []
for i, s in enumerate(VOJ['sentences']):
    if i == 12:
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
    draw_room(ctx, t, tq)
    draw_cone(ctx, t)
    draw_bars(ctx, t)
    icon_window(ctx, t, S(9) + 0.2, fade(t, S(9) + 0.2, S(10) - 0.35, 0.3))
    icon_phone(ctx, t, S(10) + 0.2, fade(t, S(10) + 0.2, S(11) - 0.35, 0.3))
    icon_lamp(ctx, t, S(11) + 0.2, fade(t, S(11) + 0.2, S(12) - 0.35, 0.3))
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
        print(DUR, [round(S(i), 2) for i in range(13)])
