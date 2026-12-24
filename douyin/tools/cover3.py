import cairo, math, sys, numpy as np
sys.path.insert(0, '/home/user/ep1')
import ep1
from PIL import Image
C = ep1

GREEN = (0.16 ** (1 / 1.5), 0.58 ** (1 / 1.5), 0.12 ** (1 / 1.5))
def hero(c, sc):
    c.save(); c.scale(sc, sc)
    C.set_col(c, GREEN); c.rectangle(-330, 180, 660, 46); c.fill()
    C.circle(c, 0, 0, 140, C.C_INK)
    c.save(); c.arc(0, 0, 140, 0, 2 * math.pi); c.clip()
    C.set_col(c, GREEN, 0.75); c.arc(0, 150, 150, 0, 2 * math.pi); c.fill(); c.restore()
    for dx in (-60, 0, 60):
        C.line(c, dx * 1.6, 175, dx * 0.6, 155, 1, 7, GREEN)
    sx, sy = -250, -170
    C.circle(c, sx, sy, 24, C.C_ACC)
    for i in range(8):
        a = i * math.pi / 4
        C.line(c, sx + 40 * math.cos(a), sy + 40 * math.sin(a), sx + 60 * math.cos(a), sy + 60 * math.sin(a), 1, 7, C.C_ACC)
    c.restore()

def make(Wc, Hc, path, horiz=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, Wc, Hc)
    c = cairo.Context(s)
    C.set_col(c, C.C_BG); c.paint()
    oy = (Hc - 1440) / 2 if (not horiz and Hc > 1440) else 0
    C.circle(c, 74, oy + 72, 9, C.C_ACC)
    pm, _ = C.text_sprite(('拍个明白 · 用光 03',), 30, bold=True)
    C.paint_sprite(c, pm, 94, oy + 50)
    if not horiz:
        pm, (w, h) = C.text_sprite(('脸发绿？',), 300, maxw=950); C.paint_sprite(c, pm, 56, oy + 130)
        pm, (w2, h2) = C.text_sprite(('不怪相机',), 84, maxw=950); C.paint_sprite(c, pm, 64, oy + 150 + h)
        pm, (w3, h3) = C.text_sprite(('怪脚下那片草',), 84, maxw=950); C.paint_sprite(c, pm, 64, oy + 160 + h + h2)
        c.save(); c.translate(580, oy + 1120); hero(c, 1.0); c.restore()
    else:
        sc = Hc / 1080
        pm, (w, h) = C.text_sprite(('脸发绿？',), int(240 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 90 * sc, 210 * sc)
        pm, (w2, h2) = C.text_sprite(('不怪相机',), int(76 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 96 * sc, 230 * sc + h)
        pm, (w3, h3) = C.text_sprite(('怪脚下那片草',), int(76 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 96 * sc, 240 * sc + h + h2)
        c.save(); c.translate(Wc * 0.76, Hc * 0.6); hero(c, sc * 0.75); c.restore()
    buf = np.frombuffer(s.get_data(), np.uint8).reshape(Hc, Wc, 4)
    Image.fromarray(buf[..., [2, 1, 0]].copy()).save(path)

out = sys.argv[1]
make(1080, 1440, f'{out}/封面_草地脸发绿_3x4.png')
make(1080, 1920, f'{out}/封面_草地脸发绿_9x16.png')
make(1440, 1080, f'{out}/封面_草地脸发绿_4x3.png', horiz=True)
