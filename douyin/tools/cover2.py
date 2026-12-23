import cairo, math, sys, numpy as np
sys.path.insert(0, '/home/user/ep1')
import ep1
from PIL import Image
C = ep1

def hero(c, sc):
    # cluttered wall fading out (sub colour outlines), window = accent, head lit from the window side
    c.save(); c.scale(sc, sc)
    for (x, y, w, h) in [(60, -170, 120, 90), (210, -150, 70, 110), (300, -120, 130, 60), (90, 10, 170, 130), (300, 30, 110, 170), (200, -40, 240, 14)]:
        c.save(); C.set_col(c, C.C_SUB, 0.35); c.set_line_width(6); c.rectangle(x, y, w, h); c.stroke(); c.restore()
    C.set_col(c, C.C_ACC); c.rectangle(-330, -200, 30, 380); c.fill()
    # head: lit half facing the window
    C.circle(c, -170, 0, 105, C.C_BG)
    c.save(); c.arc(-170, 0, 105, 0, 2 * math.pi); c.clip()
    C.set_col(c, C.C_INK); c.rectangle(-300, -110, 110, 220); c.fill()
    c.save(); c.translate(-190, 0); c.scale(0.45, 1); c.arc(0, 0, 105, -math.pi / 2, math.pi / 2); c.restore(); c.fill()
    c.restore()
    C.circle(c, -170, 0, 105, C.C_INK, fill=False, w=8)
    # one step arrow
    C.line(c, 40, 190, -120, 190, 1, 8, C.C_INK)
    C.line(c, -120, 190, -90, 170, 1, 8, C.C_INK); C.line(c, -120, 190, -90, 210, 1, 8, C.C_INK)
    c.restore()

def make(Wc, Hc, path, horiz=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, Wc, Hc)
    c = cairo.Context(s)
    C.set_col(c, C.C_BG); c.paint()
    oy = (Hc - 1440) / 2 if (not horiz and Hc > 1440) else 0
    C.circle(c, 74, oy + 72, 9, C.C_ACC)
    pm, _ = C.text_sprite(('拍个明白 · 用光 02',), 30, bold=True)
    C.paint_sprite(c, pm, 94, oy + 50)
    if not horiz:
        pm, (w, h) = C.text_sprite(('走一步',), 300, maxw=950); C.paint_sprite(c, pm, 56, oy + 130)
        pm, (w2, h2) = C.text_sprite(('家里再乱',), 84, maxw=950); C.paint_sprite(c, pm, 64, oy + 150 + h)
        pm, (w3, h3) = C.text_sprite(('背景也能变干净',), 84, maxw=950); C.paint_sprite(c, pm, 64, oy + 160 + h + h2)
        c.save(); c.translate(580, oy + 1120); hero(c, 1.0); c.restore()
    else:
        sc = Hc / 1080
        pm, (w, h) = C.text_sprite(('走一步',), int(240 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 90 * sc, 210 * sc)
        pm, (w2, h2) = C.text_sprite(('家里再乱',), int(76 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 96 * sc, 230 * sc + h)
        pm, (w3, h3) = C.text_sprite(('背景也能变干净',), int(76 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 96 * sc, 240 * sc + h + h2)
        c.save(); c.translate(Wc * 0.76, Hc * 0.6); hero(c, sc * 0.75); c.restore()
    buf = np.frombuffer(s.get_data(), np.uint8).reshape(Hc, Wc, 4)
    Image.fromarray(buf[..., [2, 1, 0]].copy()).save(path)

out = sys.argv[1]
make(1080, 1440, f'{out}/封面_走一步背景变干净_3x4.png')
make(1080, 1920, f'{out}/封面_走一步背景变干净_9x16.png')
make(1440, 1080, f'{out}/封面_走一步背景变干净_4x3.png', horiz=True)
