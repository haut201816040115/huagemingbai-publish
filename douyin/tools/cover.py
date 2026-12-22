import cairo, math, sys, numpy as np
sys.path.insert(0, '/home/user/ep1')
import ep1
from PIL import Image

def make(Wc, Hc, path, horiz=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, Wc, Hc)
    c = cairo.Context(s)
    ep1.set_col(c, ep1.C_BG); c.paint()
    oy = (Hc - 1440) / 2 if (not horiz and Hc > 1440) else 0
    # tag
    ep1.circle(c, 74, oy + 72, 9, ep1.C_ACC)
    pm, _ = ep1.text_sprite(('拍个明白 · 用光 01',), 30, bold=True)
    ep1.paint_sprite(c, pm, 94, oy + 50)
    if not horiz:
        pm, (w, h) = ep1.text_sprite(('硬光？',), 330, maxw=950)
        ep1.paint_sprite(c, pm, 56, oy + 120)
        pm, (w2, h2) = ep1.text_sprite(('太阳那么大',), 84, maxw=950)
        ep1.paint_sprite(c, pm, 64, oy + 140 + h)
        pm, (w3, h3) = ep1.text_sprite(('影子为什么这么硬',), 84, maxw=950)
        ep1.paint_sprite(c, pm, 64, oy + 150 + h + h2)
        hx, hy, sc = 640, oy + 1180, 1.0
    else:
        sc = Hc / 1080
        pm, (w, h) = ep1.text_sprite(('硬光？',), int(300 * sc), maxw=int(Wc * 0.5))
        ep1.paint_sprite(c, pm, 90 * sc, 200 * sc)
        pm, (w2, h2) = ep1.text_sprite(('太阳那么大',), int(76 * sc), maxw=int(Wc * 0.5))
        ep1.paint_sprite(c, pm, 96 * sc, 220 * sc + h)
        pm, (w3, h3) = ep1.text_sprite(('影子为什么这么硬',), int(76 * sc), maxw=int(Wc * 0.5))
        ep1.paint_sprite(c, pm, 96 * sc, 230 * sc + h + h2)
        hx, hy = Wc * 0.72, Hc * 0.62
        sc = sc * 0.95
    # hero: line-art sphere, hard shadow, tiny accent sun with rays
    c.save(); c.translate(hx, hy); c.scale(sc, sc)
    # hard-edged cast shadow: hatched ellipse
    c.save(); c.translate(170, 175); c.scale(1, 0.28)
    c.arc(0, 0, 240, 0, 2 * math.pi); c.restore()
    c.save(); c.clip_preserve(); ep1.set_col(c, ep1.C_INK); c.set_line_width(7); c.stroke_preserve()
    for i in range(-12, 13):
        c.move_to(170 + i * 34 - 60, 260); c.line_to(170 + i * 34 + 60, 90)
    c.set_line_width(5); c.stroke(); c.restore()
    ep1.circle(c, 0, 0, 170, ep1.C_BG)
    # lit side: filled with a hard terminator facing the sun
    c.save(); c.arc(0, 0, 170, 0, 2 * math.pi); c.clip()
    c.save(); c.rotate(math.radians(-27)); c.translate(-60, 0); c.scale(0.9, 1.05)
    c.arc(0, 0, 175, 0, 2 * math.pi); c.restore()
    ep1.set_col(c, ep1.C_INK); c.fill(); c.restore()
    ep1.circle(c, 0, 0, 170, ep1.C_INK, fill=False, w=9)
    sx, sy = -340, -170
    ep1.circle(c, sx, sy, 22, ep1.C_ACC)
    for i in range(8):
        a = i * math.pi / 4
        ep1.line(c, sx + 40 * math.cos(a), sy + 40 * math.sin(a), sx + 62 * math.cos(a), sy + 62 * math.sin(a), 1, 7)
    c.restore()
    buf = np.frombuffer(s.get_data(), np.uint8).reshape(Hc, Wc, 4)
    Image.fromarray(buf[..., [2, 1, 0]].copy()).save(path)

out = sys.argv[1]
make(1080, 1440, f'{out}/封面_太阳是小光源_3x4.png')
make(1080, 1920, f'{out}/封面_太阳是小光源_9x16.png')
make(1440, 1080, f'{out}/封面_太阳是小光源_4x3.png', horiz=True)
