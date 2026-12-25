"""拍个明白 · 用光 04 —— 拍戴眼镜的人，把灯抬高一拳
Narration-driven (vo/vo.json from the MiniMax workflow).
Side / top diagrams use exact mirror reflection (angle in = angle out)."""
import math, os, sys, json
import numpy as np
import cairo
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import ep1 as K

W, H, FPS, SUB = 1080, 1920, 30, 3
VO_DIR = os.environ.get('VO_DIR', os.path.join(HERE, '..', 'ep04', 'vo'))
VOJ = json.load(open(os.path.join(VO_DIR, 'vo.json')))
T0 = 0.5
SEN = [(T0 + s['s'], T0 + s['e']) for s in VOJ['sentences']]
NS = len(SEN)
def S(i): return SEN[i][0]
def E(i): return SEN[i][1]
DUR = E(NS - 1) + 3.2
# sentence 0: the lamp lifts when the narration says 把灯往上抬高一拳
T_LIFT = T0 + VOJ['sentences'][0]['subs'][-1]['s']

clamp, prog, fade = K.clamp, K.prog, K.fade
C_BG, C_INK, C_ACC, C_SUB, C_DEEPER = K.C_BG, K.C_INK, K.C_ACC, K.C_SUB, K.C_DEEPER
LENS = (0.55, 0.70, 0.88)
WHITE = (1.0, 1.0, 1.0)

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

def label(ctx, txt, x, y, a, size='S', center=True):
    if a <= 0:
        return
    pm, (w, h) = K.text_sprite((txt,), size, bold=(size == 'S'))
    K.paint_sprite(ctx, pm, x - w / 2 if center else x, y, a)

# ---------------------------------------------------------------- geometry
def norm(v):
    l = math.hypot(*v); return (v[0] / l, v[1] / l)

def reflect(L, P, n):
    d = norm((P[0] - L[0], P[1] - L[1]))
    k = d[0] * n[0] + d[1] * n[1]
    return (d[0] - 2 * k * n[0], d[1] - 2 * k * n[1])

def ray_to_x(P, r, x):
    s = (x - P[0]) / r[0]
    return (x, P[1] + r[1] * s)

# ---------------------------------------------------------------- icons
def lamp(ctx, x, y, a, s=1.0, stand_to=None):
    if a <= 0:
        return
    if stand_to is not None:
        K.line(ctx, x, y + 30 * s, x, stand_to, 1, 6, C_SUB, a)
        for dx in (-40, 40):
            K.line(ctx, x, stand_to - 40, x + dx, stand_to, 1, 6, C_SUB, a)
    K.circle(ctx, x, y, 26 * s, C_ACC, a)
    for i in range(8):
        ang = i * math.pi / 4
        K.line(ctx, x + 40 * s * math.cos(ang), y + 40 * s * math.sin(ang),
               x + 58 * s * math.cos(ang), y + 58 * s * math.sin(ang), 1, 6 * s, C_ACC, a)

def camera(ctx, x, y, a, flash=0.0):
    """camera facing left, body centred at (x, y)"""
    if a <= 0:
        return
    ctx.save(); K.set_col(ctx, C_INK, a)
    ctx.rectangle(x - 40, y - 28, 80, 56); ctx.fill()
    ctx.rectangle(x - 66, y - 16, 28, 32); ctx.fill()
    ctx.rectangle(x - 10, y - 40, 30, 14); ctx.fill()
    ctx.restore()
    K.circle(ctx, x - 52, y, 9, C_BG, a)
    if flash > 0:
        for i in range(10):
            ang = i * math.pi / 5 + 0.3
            K.line(ctx, x - 66 + 30 * math.cos(ang), y + 30 * math.sin(ang),
                   x - 66 + (30 + 40 * flash) * math.cos(ang), y + (30 + 40 * flash) * math.sin(ang), 1, 6, WHITE, a * flash)

def glasses_front(ctx, cx, cy, s, a, glare=0.0, gdy=0.0, window=0.0):
    lens = []
    for side in (-1, 1):
        lx = cx + side * 62 * s
        lens.append((lx - 50 * s, cy - 36 * s, 100 * s, 72 * s))
    for (x, y, w, h) in lens:
        ctx.save(); rr(ctx, x, y, w, h, 18 * s); ctx.clip()
        K.set_col(ctx, LENS, a * 0.85); ctx.paint()
        K.circle(ctx, x + w / 2, y + h / 2 + 2 * s, 11 * s, C_BG, a)
        if window > 0:
            wx, wy, ww, wh = x + w * 0.26, y + h * 0.16, w * 0.46, h * 0.66
            K.set_col(ctx, WHITE, a * window * 0.85); ctx.rectangle(wx, wy, ww, wh); ctx.fill()
            K.set_col(ctx, LENS, a * window); ctx.set_line_width(4 * s)
            ctx.move_to(wx + ww / 2, wy); ctx.line_to(wx + ww / 2, wy + wh)
            ctx.move_to(wx, wy + wh / 2); ctx.line_to(wx + ww, wy + wh / 2); ctx.stroke()
        if glare > 0:
            gx, gy = x + w * 0.5, y + h * 0.45 + gdy * s
            K.set_col(ctx, WHITE, a * glare * 0.55); ctx.paint()
            g = cairo.RadialGradient(gx, gy, 0, gx, gy, 52 * s)
            g.add_color_stop_rgba(0, 1, 1, 1, a * glare)
            g.add_color_stop_rgba(0.55, 1, 1, 1, a * glare * 0.9)
            g.add_color_stop_rgba(1, 1, 1, 1, 0)
            ctx.set_source(g); ctx.arc(gx, gy, 52 * s, 0, 2 * math.pi); ctx.fill()
        ctx.restore()
    if glare > 0.05:
        for (x, y, w, h) in lens:
            sx, sy = x + w * 0.78, y + h * 0.22 + gdy * s * 0.5
            for ang in (0, math.pi / 2):
                L1 = 30 * s * glare
                K.line(ctx, sx - L1 * math.cos(ang), sy - L1 * math.sin(ang), sx + L1 * math.cos(ang), sy + L1 * math.sin(ang), 1, 5 * s, WHITE, a * glare)
    ctx.save(); K.set_col(ctx, C_BG, a); ctx.set_line_width(9 * s)
    for (x, y, w, h) in lens:
        rr(ctx, x, y, w, h, 18 * s); ctx.stroke()
    ctx.move_to(cx - 12 * s, cy - 8 * s); ctx.curve_to(cx - 4 * s, cy - 18 * s, cx + 4 * s, cy - 18 * s, cx + 12 * s, cy - 8 * s); ctx.stroke()
    ctx.restore()

def rr(ctx, x, y, w, h, r):
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0); ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi); ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    ctx.close_path()

def face_front(ctx, cx, cy, s, a, glare=0.0, gdy=0.0, window=0.0, shoulders=True):
    if a <= 0 or s <= 0:
        return
    if shoulders:
        ctx.save(); K.set_col(ctx, C_INK, a)
        ctx.arc(cx, cy + 330 * s, 230 * s, math.pi, 2 * math.pi); ctx.fill(); ctx.restore()
    K.circle(ctx, cx, cy, 150 * s, C_INK, a)
    glasses_front(ctx, cx, cy - 10 * s, s, a, glare, gdy, window)
    ctx.save(); K.set_col(ctx, C_BG, a); ctx.set_line_width(7 * s); ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.arc(cx, cy + 58 * s, 34 * s, 0.25 * math.pi, 0.75 * math.pi); ctx.stroke(); ctx.restore()

# ---------------------------------------------------------------- side / top diagram
HEAD = (215, 930); HR = 86
PIVOT = (215, 1025)
LENS_OFF = (110, -6)          # lens centre relative to head centre (untilted)
CAM_X = 690
SHOT = (805, 930)             # photographer head

def rot(p, c, th):
    x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(th) - y * math.sin(th), c[1] + x * math.sin(th) + y * math.cos(th))

def subject_side(ctx, a, th):
    ctx.save(); K.set_col(ctx, C_INK, a)
    ctx.arc(PIVOT[0], 1160, 118, math.pi, 2 * math.pi); ctx.fill(); ctx.restore()
    ctx.save(); ctx.translate(*PIVOT); ctx.rotate(th); ctx.translate(-PIVOT[0], -PIVOT[1])
    hx, hy = HEAD
    K.circle(ctx, hx, hy, HR, C_INK, a)
    ctx.save(); K.set_col(ctx, C_INK, a)
    ctx.move_to(hx + HR - 10, hy - 20); ctx.line_to(hx + HR + 26, hy + 22); ctx.line_to(hx + HR - 6, hy + 30); ctx.fill()
    ctx.rectangle(hx - 40, hy + 40, 70, 70); ctx.fill(); ctx.restore()
    K.circle(ctx, hx + 52, hy - 10, 7, C_BG, a)
    lx, ly = hx + LENS_OFF[0], hy + LENS_OFF[1]
    K.line(ctx, lx, ly - 30, hx - 20, hy - 14, 1, 6, C_BG, a)
    K.line(ctx, lx, ly - 34, lx, ly + 34, 1, 12, LENS, a)
    ctx.restore()

def lens_side(th):
    P = rot((HEAD[0] + LENS_OFF[0], HEAD[1] + LENS_OFF[1]), PIVOT, th)
    return P, (math.cos(th), math.sin(th))

def photographer_side(ctx, a, cam_y=960):
    ctx.save(); K.set_col(ctx, C_INK, a)
    ctx.arc(SHOT[0], 1160, 112, math.pi, 2 * math.pi); ctx.fill(); ctx.restore()
    K.circle(ctx, SHOT[0], SHOT[1], 80, C_INK, a)
    K.line(ctx, SHOT[0] - 60, 1080, CAM_X + 20, cam_y + 20, 1, 16, C_INK, a)
    camera(ctx, CAM_X, cam_y, a)

def draw_rays(ctx, L, P, n, a, p1, p2, end_x=770, col=C_ACC):
    K.line(ctx, L[0], L[1], P[0], P[1], p1, 6, col, a)
    r = reflect(L, P, n)
    E2 = ray_to_x(P, r, end_x)
    if p1 >= 1:
        K.line(ctx, P[0], P[1], E2[0], E2[1], p2, 8, col, a * 0.85)
        if p2 >= 1:
            K.circle(ctx, E2[0], E2[1], 12, col, a)
    return r

def hit_amount(P, r, cam_x, cam_y):
    yy = ray_to_x(P, r, cam_x - 66)[1]
    return clamp(1 - abs(yy - cam_y) / 34)

def side_scene(ctx, t, a, lamp_y, th=0.0, t_rays=None, view_top=False, cam_y=960, show_flash=True):
    """returns glare amount reaching the camera"""
    if a <= 0:
        return 0.0
    if view_top:
        # seen from above: head circle, nose to the right, glasses bar
        hx, hy = HEAD
        K.circle(ctx, hx, hy, HR, C_INK, a)
        ctx.save(); K.set_col(ctx, C_INK, a)
        ctx.move_to(hx + HR - 8, hy - 16); ctx.line_to(hx + HR + 22, hy); ctx.line_to(hx + HR - 8, hy + 16); ctx.fill(); ctx.restore()
        for dy in (-70, 70):
            ctx.save(); ctx.translate(hx, hy + dy); ctx.scale(0.5, 1); K.circle(ctx, 0, 0, 22, C_INK, a); ctx.restore()
        P, n = (hx + 108, hy), (1.0, 0.0)
        K.line(ctx, P[0], P[1] - 70, P[0], P[1] + 70, 1, 12, LENS, a)
        K.line(ctx, P[0], P[1] - 70, hx, hy - 82, 1, 6, LENS, a * 0.7)
        K.line(ctx, P[0], P[1] + 70, hx, hy + 82, 1, 6, LENS, a * 0.7)
        # photographer from above
        px, py = SHOT[0], cam_y - 20
        ctx.save(); ctx.translate(px + 20, py); ctx.scale(0.55, 1); K.circle(ctx, 0, 0, 120, C_INK, a); ctx.restore()
        K.circle(ctx, px, py, 58, C_INK, a)
        K.circle(ctx, px, py, 58, C_BG, a, fill=False, w=6)
        camera(ctx, CAM_X, cam_y, a)
        lamp(ctx, 600, lamp_y, a)
    else:
        subject_side(ctx, a, th)
        P, n = lens_side(th)
        photographer_side(ctx, a, cam_y)
        lamp(ctx, 600, lamp_y, a, stand_to=1250)
    L = (600, lamp_y)
    if t_rays is None:
        p1 = p2 = 1.0
    else:
        p1 = prog(t, t_rays, 0.7, K.ease_out_cubic); p2 = prog(t, t_rays + 0.7, 0.7, K.ease_out_cubic)
    r = draw_rays(ctx, L, P, n, a, p1, p2, end_x=(760 if not view_top else 760))
    hit = hit_amount(P, r, CAM_X, cam_y) * (1.0 if p2 >= 1 else 0.0)
    if show_flash and hit > 0:
        camera(ctx, CAM_X, cam_y, a, flash=hit)
    return hit

def viewfinder(ctx, a, glare):
    if a <= 0:
        return
    x, y, w, h = 470, 600, 300, 230
    ctx.save(); K.set_col(ctx, C_DEEPER, a); ctx.rectangle(x, y, w, h); ctx.fill(); ctx.restore()
    ctx.save(); ctx.rectangle(x, y, w, h); ctx.clip()
    face_front(ctx, x + w / 2, y + 120, 0.6, a, glare=glare)
    ctx.restore()
    ctx.save(); K.set_col(ctx, C_INK, a); ctx.set_line_width(4)
    for (cx, cy, dx, dy) in ((x, y, 1, 1), (x + w, y, -1, 1), (x, y + h, 1, -1), (x + w, y + h, -1, -1)):
        ctx.move_to(cx + dx * 34, cy); ctx.line_to(cx, cy); ctx.line_to(cx, cy + dy * 34)
    ctx.stroke(); ctx.restore()
    K.circle(ctx, x + w - 26, y + 24, 8, (0.95, 0.25, 0.2), a)

# ---------------------------------------------------------------- scenes
def fist_bracket(ctx, x, y0, y1, a):
    if a <= 0:
        return
    K.line(ctx, x, y0, x, y1, 1, 5, C_INK, a)
    K.line(ctx, x - 14, y0, x + 14, y0, 1, 5, C_INK, a)
    K.line(ctx, x - 14, y1, x + 14, y1, 1, 5, C_INK, a)

def draw_hook(ctx, t):
    op = fade(t, -0.3, S(1) - 0.35, 0.3)
    if op <= 0:
        return
    lift = prog(t, T_LIFT, 1.0, K.ease_in_out_cubic)
    s = K.pop_scale(t, 0.2)
    face_front(ctx, 600, 880, 1.1 * s, op, glare=1 - prog(t, T_LIFT + 0.3, 0.9), gdy=60 * prog(t, T_LIFT + 0.1, 1.0))
    ly = 880 - 130 * lift
    lamp(ctx, 190, ly, op)
    fist_bracket(ctx, 270, ly, 880, fade(t, T_LIFT, 1e9, 0.3) * op * (1 if lift > 0.05 else 0))

def draw_mirror(ctx, t):
    op = fade(t, S(1) - 0.1, S(2) - 0.35, 0.3)
    if op <= 0:
        return
    gs = K.pop_scale(t, S(1))
    ctx.save(); K.set_col(ctx, LENS, op); ctx.rectangle(482 - 330 * gs, 1110, 660 * gs, 16); ctx.fill(); ctx.restore()
    p1 = prog(t, S(1) + 0.6, 0.9, K.ease_out_cubic)
    K.line(ctx, 220, 760, 482, 1108, p1, 7, C_ACC, op)
    p2 = prog(t, S(1) + 1.6, 0.9, K.ease_out_cubic)
    K.line(ctx, 482, 1108, 744, 760, p2, 8, C_ACC, op)
    if p2 >= 1:
        K.line(ctx, 744, 760, 706, 768, 1, 8, C_ACC, op); K.line(ctx, 744, 760, 738, 798, 1, 8, C_ACC, op)
    na = fade(t, S(1) + 2.2, S(2) - 0.35, 0.3) * op
    if na > 0:
        K.line(ctx, 482, 1100, 482, 800, 1, 4, C_SUB, na, dash=[10, 12])
        ang = math.atan2(348, 262)          # angle of ray from normal
        for sgn in (-1, 1):
            ctx.save(); K.set_col(ctx, C_INK, na); ctx.set_line_width(5)
            base = -math.pi / 2
            if sgn < 0:
                ctx.arc_negative(482, 1108, 120, base, base - (math.pi / 2 - ang))
            else:
                ctx.arc(482, 1108, 120, base, base + (math.pi / 2 - ang))
            ctx.stroke(); ctx.restore()
        label(ctx, '进来多斜，出去就多斜', 482, 1180, na)

LAMP_EYE, LAMP_UP = 895, 790

def draw_side(ctx, t):
    op = fade(t, S(2) - 0.1, S(4) - 0.35, 0.3)
    if op <= 0:
        return
    up = prog(t, S(3) + 0.3, 1.4, K.ease_in_out_cubic)
    up = round(up * 24) / 24
    ly = LAMP_EYE + (LAMP_UP - LAMP_EYE) * up
    hit = side_scene(ctx, t, op, ly, t_rays=S(2) + 0.4)
    fist_bracket(ctx, 540, ly, LAMP_EYE, fade(t, S(3) + 0.3, 1e9, 0.3) * op * (1 if up > 0.05 else 0))
    va = fade(t, S(2) + 1.6, S(4) - 0.35, 0.3) * op
    viewfinder(ctx, va, hit)
    if up >= 1:
        label(ctx, '镜头看不到', 450, 1190, fade(t, S(3) + 1.9, 1e9, 0.3) * op)

def draw_top(ctx, t):
    op = fade(t, S(4) - 0.1, S(5) - 0.35, 0.3)
    if op <= 0:
        return
    side = prog(t, S(4) + 1.0, 1.4, K.ease_in_out_cubic)
    side = round(side * 24) / 24
    ly = 915 + (770 - 915) * side
    side_scene(ctx, t, op, ly, view_top=True, t_rays=S(4) + 0.3, cam_y=950)
    label(ctx, '从上往下看', 300, 640, op * 0.8)

def draw_window(ctx, t):
    op = fade(t, S(5) - 0.1, S(6) - 0.35, 0.3)
    if op <= 0:
        return
    s = K.pop_scale(t, S(5))
    face_front(ctx, 482, 880, 1.1 * s, op, window=fade(t, S(5) + 1.4, 1e9, 0.4))

def tip_lift(ctx, t, t0, a):
    if a <= 0:
        return
    s = K.pop_scale(t, t0)
    lift = prog(t, t0 + 0.7, 0.9)
    face_front(ctx, 600, 900, 1.05 * s, a, glare=1 - prog(t, t0 + 1.0, 0.8), gdy=60 * prog(t, t0 + 0.8, 0.9))
    lamp(ctx, 190, 900 - 130 * lift, a)
    fist_bracket(ctx, 270, 900 - 130 * lift, 900, a * clamp(lift * 3))

def tip_chin(ctx, t, t0, a):
    if a <= 0:
        return
    th = 0.21 * prog(t, t0 + 0.8, 1.2, K.ease_in_out_cubic)
    th = round(th / 0.21 * 24) / 24 * 0.21
    side_scene(ctx, t, a, LAMP_EYE, th=th)

def tip_step(ctx, t, t0, a):
    if a <= 0:
        return
    st = prog(t, t0 + 0.9, 1.1, K.ease_in_out_cubic)
    st = round(st * 24) / 24
    side_scene(ctx, t, a, 870, view_top=True, cam_y=1010 - 150 * st)
    label(ctx, '从上往下看', 300, 640, a * 0.8)

def draw_share(ctx, t):
    a = fade(t, S(NS - 1) - 0.1, DUR + 5, 0.3)
    if a <= 0:
        return
    s = K.pop_scale(t, S(NS - 1) + 0.4)
    face_front(ctx, 600, 890, 1.05 * s, a)
    lamp(ctx, 190, 760, a)
    fist_bracket(ctx, 270, 760, 890, a)

SAYS = [
    Say(S(0), S(1) - 0.2, [("把灯抬高", 'M'), ("*一拳*", 'XL', 0.45)], y=330),
    Say(S(1), S(2) - 0.2, [("镜片是", 'M'), ("一面小*镜子*", 'L', 0.5)], y=330),
    Say(S(2), S(3) - 0.1, [("灯和眼睛一样高", 'M'), ("镜片*白*一片", 'L', 0.6)], y=330),
    Say(S(3), S(4) - 0.3, [("灯抬高", 'M'), ("反光往*下*走", 'L', 0.5)], y=330),
    Say(S(4), S(5) - 0.3, [("灯往旁边挪", 'M'), ("反光去*另一边*", 'L', 0.5)], y=330),
    Say(S(5), S(6) - 0.3, [("窗户也算灯", 'M'), ("镜片里一扇*窗*", 'L', 0.6)], y=330),
    Say(S(6), S(7) - 0.2, [("*1* 灯抬高一拳", 'L')], y=420),
    Say(S(7), S(8) - 0.2, [("*2* 下巴收一点", 'L')], y=420),
    Say(S(8), S(9) - 0.2, [("*3* 自己站偏半步", 'L')], y=420),
    Say(S(9), DUR + 5, [("不用摘眼镜", 'M'), ("挪一挪*灯*", 'L', 0.5)], y=330),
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
    draw_hook(ctx, t)
    draw_mirror(ctx, t)
    draw_side(ctx, t)
    draw_top(ctx, t)
    draw_window(ctx, t)
    tip_lift(ctx, t, S(6) + 0.2, fade(t, S(6) + 0.2, S(7) - 0.35, 0.3))
    tip_chin(ctx, t, S(7) + 0.2, fade(t, S(7) + 0.2, S(8) - 0.35, 0.3))
    tip_step(ctx, t, S(8) + 0.2, fade(t, S(8) + 0.2, S(9) - 0.35, 0.3))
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
