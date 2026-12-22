"""拍个明白 · 用光 01 —— 太阳那么大，为什么是硬光？
Vertical 1080x1920 renderer (pycairo + PIL text + numpy ray-traced sphere)."""
import math, os, sys, functools
import numpy as np
import cairo
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(__file__))
import scene3d as S3

W, H = 1080, 1920
FPS = 30
SUB = 3  # motion-blur subframes

def B0(k):
    return 0.390 + 0.5319 * k

# ---- voice-driven retiming: stretch each narrated section so the voice fits
import json as _json, wave as _wave
_VO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vo')
SEGS = _json.load(open(os.path.join(_VO, 'segs.json')))
LEAD, TAIL = 0.35, 0.55
def _wav_dur(p):
    with _wave.open(p) as w:
        return w.getnframes() / w.getframerate()
VO_DUR = [_wav_dur(os.path.join(_VO, f's{i:02d}.wav')) for i in range(len(SEGS))]
_anchors = [(0.0, 0.0)]
_t = 0.0
_kprev = 0.0
for (ka, kb, _txt), vd in zip(SEGS, VO_DUR):
    if ka > _kprev:
        _t += B0(ka) - B0(_kprev)
        _anchors.append((ka, _t))
    _t += max(B0(kb) - B0(ka), LEAD + vd + TAIL)
    _anchors.append((kb, _t))
    _kprev = kb
_t += B0(130) - B0(_kprev)
_anchors.append((130, _t))
_AK = np.array([a for a, _ in _anchors]); _AT = np.array([b for _, b in _anchors])
_AT = _AT + B0(0)
def B(k):
    return float(np.interp(k, _AK, _AT))
VO_START = [B(ka) + LEAD for (ka, kb, _x) in SEGS]

DUR = B(111.5)

def hexc(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

C_BG = hexc('0B0B0C')
C_INK = hexc('F4F4F2')
C_ACC = hexc('FFC23D')
C_SUB = hexc('8E8E8A')
C_DEEP = hexc('121214')
C_DEEPER = hexc('161619')

# ---------------------------------------------------------------- easing
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))

def ease_out_cubic(x): return 1 - (1 - x) ** 3
def ease_in_out_cubic(x): return 4 * x ** 3 if x < .5 else 1 - (-2 * x + 2) ** 3 / 2
def ease_in_quart(x): return x ** 4
def ease_out_back_soft(x):
    c1 = 1.2; c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2
def ease_in_out_sine(x): return -(math.cos(math.pi * x) - 1) / 2

def prog(t, t0, dur, ease=ease_in_out_cubic):
    return ease(clamp((t - t0) / dur))

def fade(t, tin, tout, d=0.3):
    """opacity: fade in at tin, out at tout"""
    if t < tin or t > tout + d:
        return 0.0
    a = clamp((t - tin) / d)
    b = 1 - clamp((t - tout) / d)
    return min(a, b)

# ---------------------------------------------------------------- text
FONT_CJK = '/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
FONT_CJK_B = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
FONT_NUM = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
SIZES = {'S': 44, 'M': 64, 'L': 116, 'XL': 188}

@functools.lru_cache(maxsize=None)
def font(path, size):
    idx = 2 if path.endswith('.ttc') else 0
    return ImageFont.truetype(path, size, index=idx)

@functools.lru_cache(maxsize=None)
def text_sprite(spec, size, maxw=836, bold=False):
    """spec: tuple of (text, colorname). '*' marks accent inside a plain string
    e.g. '却这么*硬*？'. Returns premultiplied BGRA numpy + (w,h)."""
    segs = []
    for s in spec:
        parts = s.split('*')
        for i, p in enumerate(parts):
            if p:
                segs.append((p, 'acc' if i % 2 else 'ink'))
    px = SIZES[size] if isinstance(size, str) else size
    while True:
        f = font(FONT_CJK_B if bold else FONT_CJK, px)
        widths = [f.getlength(p) for p, _ in segs]
        tw = sum(widths)
        if tw <= maxw or px < 20:
            break
        px = int(px * 0.94)
    asc, desc = f.getmetrics()
    h = int((asc + desc) * 1.08)
    img = Image.new('RGBA', (int(math.ceil(tw)) + 8, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    x = 2
    for (p, c), w in zip(segs, widths):
        col = {'ink': C_INK, 'acc': C_ACC, 'sub': C_SUB}[c]
        d.text((x, int(h * 0.02)), p, font=f, fill=tuple(int(v * 255) for v in col) + (255,))
        x += w
    a = np.asarray(img).astype(np.float32) / 255
    pm = np.empty(a.shape, np.uint8)
    pm[..., 0] = (a[..., 2] * a[..., 3] * 255).astype(np.uint8)
    pm[..., 1] = (a[..., 1] * a[..., 3] * 255).astype(np.uint8)
    pm[..., 2] = (a[..., 0] * a[..., 3] * 255).astype(np.uint8)
    pm[..., 3] = (a[..., 3] * 255).astype(np.uint8)
    return pm, img.size

def paint_sprite(ctx, pm, x, y, alpha=1.0, clip=None):
    h, w = pm.shape[:2]
    surf = cairo.ImageSurface.create_for_data(memoryview(np.ascontiguousarray(pm)), cairo.FORMAT_ARGB32, w, h, w * 4)
    ctx.save()
    if clip:
        ctx.rectangle(*clip)
        ctx.clip()
    ctx.set_source_surface(surf, x, y)
    ctx.paint_with_alpha(alpha)
    ctx.restore()

class Say:
    """A group of lines that rise from masks (staggered) and leave upward."""
    def __init__(self, kin, kout, lines, x=80, y=300, gap=14, align='left', stagger=None, cx=482):
        self.lines = []
        self.tin = B(kin)
        self.tout = B(kout)
        yy = y
        for i, item in enumerate(lines):
            txt, size = item[0], item[1]
            kk = item[2] if len(item) > 2 else kin + i * (stagger if stagger is not None else 1.0)
            spec = (txt,) if isinstance(txt, str) else tuple(txt)
            pm, (w, h) = text_sprite(spec, size, bold=(size == 'S'))
            xx = x if align == 'left' else cx - w / 2
            self.lines.append(dict(pm=pm, x=xx, y=yy, w=w, h=h, t0=B(kk)))
            yy += h + gap
        self.bottom = yy

    def draw(self, ctx, t):
        for L in self.lines:
            if t < L['t0'] or t > self.tout + 0.4:
                continue
            p_in = ease_out_back_soft(clamp((t - L['t0']) / 0.45))
            p_out = ease_in_quart(clamp((t - self.tout) / 0.32))
            dy = (1 - p_in) * L['h'] * 1.05 - p_out * L['h'] * 1.05
            paint_sprite(ctx, L['pm'], L['x'], L['y'] + dy, 1.0, clip=(L['x'] - 10, L['y'] - 6, L['w'] + 40, L['h'] + 12))

# ---------------------------------------------------------------- 3D panel
PX, PY, PW, PH = 64, 640, 836, 700
NEAR = 4.0
FAR = 12.0
T_NEAR = np.array([-1.01, 1.465, -0.169])

def target_far(dist):
    _, _ = 0, 0
    lc = S3.SPH_C + S3.light_dir() * dist
    return (S3.SPH_C + lc) / 2 + np.array([0.0, 0.25, 0.0])

@functools.lru_cache(maxsize=64)
def panel(key):
    dist, R, scale, tx, ty, tz = key
    img, alpha, lsc = S3.render(PW, PH, dist, R, target=(tx, ty, tz), scale=scale)
    rgb = np.clip(img, 0, 1)
    yy = np.arange(PH)[:, None]
    alpha = alpha * np.clip((PY + PH - 90 - (PY + yy)) / 140.0, 0, 1) ** 1.5
    a = alpha[..., None]
    pm = np.empty((PH, PW, 4), np.uint8)
    pm[..., 0] = (rgb[..., 2] * a[..., 0] * 255).astype(np.uint8)
    pm[..., 1] = (rgb[..., 1] * a[..., 0] * 255).astype(np.uint8)
    pm[..., 2] = (rgb[..., 0] * a[..., 0] * 255).astype(np.uint8)
    pm[..., 3] = (a[..., 0] * 255).astype(np.uint8)
    return pm, lsc

def scene_params(t):
    """light radius, distance, scale, target for time t; None if panel hidden"""
    R_small, R_big = 0.06, 1.35
    # default (hook): tiny sun
    R, dist, scale, tgt = R_small, NEAR, 130.0, T_NEAR
    if t >= B(36):
        # grow light k44..k50
        R = R_small + (R_big - R_small) * prog(t, B(44), B(50) - B(44), ease_in_out_sine)
    if t >= B(56):
        p = prog(t, B(56), B(61) - B(56), ease_in_out_cubic)
        dist = NEAR + (FAR - NEAR) * p
        # zoom out: scale and target follow
        zt = math.sin(math.pi * clamp(p * 1.0)) if False else p
        scale = 130 + (52 - 130) * zt
        tgt = T_NEAR + (target_far(dist) - T_NEAR) * zt
    if t >= B(62.5):
        # cut back to close-up: far light, hard shadow
        dist, scale, tgt = FAR, 130.0, T_NEAR
    return R, dist, scale, tgt

def panel_opacity(t):
    a = fade(t, B(0) - 0.3, B(15.5)) if t < B(30) else 0
    b = fade(t, B(31.5), B(63.5), 0.3) if t >= B(30) else 0
    return max(a, b)

def draw_panel(ctx, t, tq):
    op = panel_opacity(t)
    if op <= 0:
        return
    R, dist, scale, tgt = scene_params(tq)
    key = (round(dist, 3), round(R, 4), round(scale, 2), round(float(tgt[0]), 3), round(float(tgt[1]), 3), round(float(tgt[2]), 3))
    pm, (lx, ly, lr) = panel(key)
    paint_sprite(ctx, pm, PX, PY, op)
    # the light itself: flat accent disc
    lx, ly = PX + lx, PY + ly
    if lr < 7:
        lr = 7
    # morph-in: pea flies to light at k30..k32
    ctx.save()
    ctx.arc(lx, ly, lr, 0, 2 * math.pi)
    ctx.set_source_rgba(*C_ACC, op)
    ctx.fill()
    ctx.restore()
    # zoomed-out label
    if B(59) <= t < B(62.5):
        a = fade(t, B(59), B(62.0), 0.25)
        pm2, (w2, h2) = text_sprite(('远处',), 'S', bold=True)
        paint_sprite(ctx, pm2, lx - w2 / 2, ly + lr + 12, a)

# ---------------------------------------------------------------- shapes helpers
def set_col(ctx, c, a=1.0):
    ctx.set_source_rgba(c[0], c[1], c[2], a)

def line(ctx, x0, y0, x1, y1, p=1.0, w=6, col=C_INK, a=1.0, dash=None):
    if p <= 0:
        return
    ctx.save()
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.set_line_width(w)
    if dash:
        ctx.set_dash(dash)
    set_col(ctx, col, a)
    ctx.move_to(x0, y0)
    ctx.line_to(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p)
    ctx.stroke()
    ctx.restore()

def circle(ctx, x, y, r, col, a=1.0, fill=True, w=6):
    if r <= 0 or a <= 0:
        return
    ctx.save()
    ctx.arc(x, y, r, 0, 2 * math.pi)
    set_col(ctx, col, a)
    if fill:
        ctx.fill()
    else:
        ctx.set_line_width(w)
        ctx.stroke()
    ctx.restore()

def pop_scale(t, t0, d=0.4):
    if t < t0:
        return 0.0
    return ease_out_back_soft(clamp((t - t0) / d))

# ---------------------------------------------------------------- scene 2: pea diagram
EYE = (120, 1010)
PEA = (330, 1010)
PEA_R = 10
SUN = (790, 1010)
SUN_R = PEA_R * (SUN[0] - EYE[0]) / (PEA[0] - EYE[0])

def draw_eye(ctx, x, y, s, a):
    if s <= 0:
        return
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    ctx.set_line_width(6)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    set_col(ctx, C_INK, a)
    ctx.move_to(-46, 0)
    ctx.curve_to(-20, -34, 20, -34, 46, 0)
    ctx.curve_to(20, 34, -20, 34, -46, 0)
    ctx.stroke()
    ctx.arc(4, 0, 13, 0, 2 * math.pi)
    ctx.fill()
    ctx.restore()

def morph_pea(t):
    """position/radius of pea during morph k30..k32 -> light (hook setup R small)"""
    p = prog(t, B(30), B(32) - B(30), ease_in_out_cubic)
    # light target in screen (near, small R)
    R, dist, scale, tgt = 0.06, NEAR, 130.0, T_NEAR
    lc = S3.SPH_C + S3.light_dir() * dist
    lx, ly = S3.project(lc, tgt, scale, PW, PH)
    tx, ty = PX + lx, PY + ly
    return PEA[0] + (tx - PEA[0]) * p, PEA[1] + (ty - PEA[1]) * p, PEA_R + (max(7, R * scale) - PEA_R) * p, p

def draw_scene2(ctx, t):
    if t < B(15.5) or t > B(33):
        return
    reg = fade(t, B(16), B(29.5), 0.3)
    # eye
    draw_eye(ctx, *EYE, 1.3 * pop_scale(t, B(16)), reg)
    # sun outline + rays
    ss = pop_scale(t, B(19))
    if ss > 0:
        circle(ctx, *SUN, SUN_R * ss, C_INK, reg, fill=False, w=6)
        for i in range(8):
            ang = i * math.pi / 4
            r0, r1 = (SUN_R + 14) * ss, (SUN_R + 34) * ss
            line(ctx, SUN[0] + r0 * math.cos(ang), SUN[1] + r0 * math.sin(ang),
                 SUN[0] + r1 * math.cos(ang), SUN[1] + r1 * math.sin(ang), 1, 6, C_INK, reg)
    # sight lines k23..k25
    p = prog(t, B(23), B(25) - B(23), ease_out_cubic)
    if p > 0:
        for sgn in (-1, 1):
            line(ctx, EYE[0] + 50, EYE[1] + sgn * PEA_R * 50 / (PEA[0] - EYE[0]), SUN[0], SUN[1] + sgn * SUN_R, p, 4, C_SUB, reg)
    # labels
    for k0, txt, xy in ((20, '太阳 · 1.5 亿公里外', (SUN[0] - 40, SUN[1] + SUN_R + 70)),
                        (25.5, '手臂伸直 · 一颗豌豆', (PEA[0] + 20, PEA[1] - 130))):
        a = fade(t, B(k0), B(29.5), 0.3)
        if a > 0:
            pm, (w, h) = text_sprite((txt,), 'S', bold=True)
            x = min(max(xy[0] - w / 2, 64), 900 - w)
            paint_sprite(ctx, pm, x, xy[1], a)
    # pea (accent), then morph to the light
    ps = pop_scale(t, B(25))
    if ps > 0:
        if t < B(30):
            circle(ctx, *PEA, PEA_R * ps * 1.0, C_ACC, 1)
        else:
            x, y, r, p = morph_pea(t)
            if p < 1:
                circle(ctx, x, y, r, C_ACC, 1)

# ---------------------------------------------------------------- scene 4/5 icons
def person(ctx, x, y, s, a, col=C_INK):
    circle(ctx, x, y, 40 * s, col, a)
    ctx.save()
    set_col(ctx, col, a)
    ctx.arc(x, y + 120 * s, 70 * s, math.pi, 2 * math.pi)
    ctx.fill()
    ctx.restore()

def icon_window(ctx, t, t0, a):
    s = pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    cx, cy = 300, 1010
    ctx.save()
    ctx.translate(cx, cy); ctx.scale(s, s)
    ctx.set_line_width(8); set_col(ctx, C_ACC, a)
    ctx.rectangle(-110, -170, 220, 300); ctx.stroke()
    line(ctx, 0, -170, 0, 130, 1, 6, C_ACC, a)
    line(ctx, -110, -20, 110, -20, 1, 6, C_ACC, a)
    ctx.restore()
    # person moves toward window
    p = prog(t, t0 + 0.6, 1.0)
    person(ctx, 700 - 230 * p, 970, 1.0, a)

def icon_wall(ctx, t, t0, a):
    s = pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    ctx.save()
    set_col(ctx, C_ACC, a)
    ctx.rectangle(150, 1020 - 260 * s, 210, 380 * s)
    ctx.fill()
    ctx.restore()
    # sun rays hitting the wall
    for i in range(3):
        p = prog(t, t0 + 0.2 + 0.1 * i, 0.5, ease_out_cubic)
        line(ctx, 120 - 0, 700 + i * 70, 150, 780 + i * 70, p, 5, C_SUB, a)
    person(ctx, 620, 1000, 1.0, a)
    # bounce arrows
    for i in range(3):
        p = prog(t, t0 + 0.6 + 0.1 * i, 0.5, ease_out_cubic)
        line(ctx, 375, 920 + i * 60, 545, 960 + i * 20, p, 5, C_INK, a, dash=None)

def icon_cloud(ctx, t, t0, a):
    s = pop_scale(t, t0)
    if s <= 0 or a <= 0:
        return
    ctx.save()
    ctx.translate(480, 960); ctx.scale(s, s)
    set_col(ctx, C_ACC, a)
    for (x, y, r) in ((-250, 30, 90), (-120, -30, 130), (40, -50, 150), (200, 0, 110), (320, 40, 70)):
        ctx.arc(x, y, r, 0, 2 * math.pi); ctx.fill()
    ctx.rectangle(-250, 30, 570, 90); ctx.fill()
    ctx.restore()
    person(ctx, 480, 1150, 1.0, a)

# ---------------------------------------------------------------- background circles
def draw_bg(ctx, t):
    set_col(ctx, C_BG)
    ctx.paint()
    beat = t / (60 / 88)
    amp = 0.5
    ph = beat - math.floor(beat)
    bump = 1 + 0.018 * amp * math.exp(-ph * 7) * (1 if int(math.floor(beat)) % 2 == 0 else 0.6)
    circles = [(900, 260, 260, C_DEEP, 0.08), (120, 1760, 300, C_DEEPER, 0.05), (1010, 1640, 150, C_DEEP, 0.12)]
    for (x, y, r, col, par) in circles:
        dx = math.sin(t * 0.21 + r) * 30 * par * 6
        dy = math.cos(t * 0.17 + r) * 24 * par * 6
        circle(ctx, x + dx, y + dy, r * bump, col, 1)

# ---------------------------------------------------------------- timeline
SAYS = [
    # hook
    Say(1, 14, [("太阳那么大", 'L'), ("拍出来的影子", 'M', 3), ("却这么*硬*？", 'L', 4.5)], y=330),
    # pea
    Say(16, 21.5, [("因为在你眼里", 'M'), ("太阳很*小*", 'L', 17.5)], y=360),
    Say(23, 29.5, [("手臂伸直", 'M'), ("一颗*豌豆*", 'L', 24.5), ("就能把它挡住", 'M', 26)], y=330),
    # principle
    Say(32, 38, [("柔光还是硬光", 'M'), ("只看一件事", 'L', 33.5)], y=360),
    Say(39, 45.5, [("光源比被照的东西", 'M'), ("*大*，还是小", 'L', 40.5)], y=360),
    Say(47, 54.5, [("光源变大", 'M'), ("影子边缘变*柔*", 'L', 48.5)], y=360),
    Say(56, 63.5, [("同一盏灯拉远", 'M'), ("在它眼里又变小", 'M', 57.2), ("影子又*硬*了", 'L', 58.5)], y=300),
    # rule
    Say(64.5, 78.5, [("越大", 'XL'), ("越近", 'XL', 66.5), ("越*柔*", 'XL', 68.5)], y=400, align='center'),
    # tips
    Say(80, 85.5, [("*1* 让人离窗户近一点", 'L')], y=420),
    Say(86, 91.5, [("*2* 找一面被晒亮的白墙", 'L')], y=420),
    Say(92, 97.5, [("*3* 阴天别躲", 'L'), ("整片云 = 柔光箱", 'M', 93.5)], y=420),
    # share
    Say(99, 109.5, [("光柔不柔", 'L'), ("不看灯有多大", 'M', 100.5), ("看它比*人*大多少", 'M', 101.5)], y=420),
]


def draw_share_motif(ctx, t):
    a = fade(t, B(99), B(109.5), 0.3)
    if a <= 0:
        return
    s = pop_scale(t, B(102.5))
    # big accent light + small subject + soft shadow hint
    circle(ctx, 300, 1070, 190 * s, C_ACC, a)
    circle(ctx, 650, 1130, 80 * s, C_INK, a)
    ctx.save()
    set_col(ctx, C_SUB, a * 0.6)
    ctx.scale(1, 0.25)
    ctx.arc(700, 1230 / 0.25, 95 * s, 0, 2 * math.pi)
    ctx.fill()
    ctx.restore()
    circle(ctx, 650, 1130, 80 * s, C_INK, a)

def draw_rule_motif(ctx, t):
    pass

VOJ = _json.load(open(os.path.join(_VO, 'vo.json')))
SUBS = []
for _i, _s in enumerate(VOJ['sentences']):
    if _i == len(VOJ['sentences']) - 1:
        continue  # share frame: no subtitles
    off = VO_START[_i] - _s['s']
    for _c in _s['subs']:
        SUBS.append((_c['s'] + off, _c['e'] + off + 0.08, _c['t']))
SUB_Y = 1300

def draw_subs(ctx, t):
    for a, b, txt in SUBS:
        if a <= t < b:
            pm, (w, h) = text_sprite((txt,), 48, bold=True)
            op = min(clamp((t - a) / 0.08), clamp((b - t) / 0.08))
            paint_sprite(ctx, pm, 482 - w / 2, SUB_Y, op)

def frame(t, tq):
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    ctx = cairo.Context(surf)
    draw_bg(ctx, t)
    draw_panel(ctx, t, tq)
    draw_scene2(ctx, t)
    # tips icons
    icon_window(ctx, t, B(80.5), fade(t, B(80.5), B(85.5), 0.3))
    icon_wall(ctx, t, B(86.5), fade(t, B(86.5), B(91.5), 0.3))
    icon_cloud(ctx, t, B(92.5), fade(t, B(92.5), B(97.5), 0.3))
    draw_share_motif(ctx, t)
    for s in SAYS:
        s.draw(ctx, t)
    draw_subs(ctx, t)
    # fade to black at the end
    fo = clamp((t - (DUR - 1.4)) / 1.2)
    if fo > 0:
        set_col(ctx, (0, 0, 0), fo)
        ctx.paint()
    buf = np.frombuffer(surf.get_data(), np.uint8).reshape(H, W, 4)
    return buf[..., [2, 1, 0]].astype(np.float32)

def render_frame(i):
    t0 = i / FPS
    acc = None
    for s in range(SUB):
        t = t0 + s / (FPS * SUB)
        f = frame(t, t0)
        acc = f if acc is None else acc + f
    return (acc / SUB + 0.5).astype(np.uint8)

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'snap':
        out = sys.argv[2]
        os.makedirs(out, exist_ok=True)
        for kk in sys.argv[3:]:
            t = B(float(kk))
            img = render_frame(int(round(t * FPS)))
            Image.fromarray(img).save(f'{out}/k{kk}.png')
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
