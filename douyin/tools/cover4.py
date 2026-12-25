import cairo, math, sys, numpy as np
sys.path.insert(0, '/home/user/ep1')
import ep1 as C
import os
os.environ.setdefault('VO_DIR', '/home/user/ep4/vo')
import ep4 as E
from PIL import Image

def hero(c, sc):
    c.save(); c.scale(sc, sc)
    E.face_front(c, 60, 0, 1.0, 1.0, glare=0.0, shoulders=True)
    # left lens keeps the glare, right lens is clean: before / after in one face
    c.save(); c.rectangle(-300, -200, 360, 400); c.clip()
    E.face_front(c, 60, 0, 1.0, 1.0, glare=1.0, shoulders=False)
    c.restore()
    E.lamp(c, -250, -40, 1.0, s=1.1)
    C.line(c, -250, -110, -250, -250, 1, 8, C.C_ACC)
    C.line(c, -250, -250, -278, -218, 1, 8, C.C_ACC); C.line(c, -250, -250, -222, -218, 1, 8, C.C_ACC)
    c.restore()

def make(Wc, Hc, path, horiz=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, Wc, Hc)
    c = cairo.Context(s)
    C.set_col(c, C.C_BG); c.paint()
    oy = (Hc - 1440) / 2 if (not horiz and Hc > 1440) else 0
    C.circle(c, 74, oy + 72, 9, C.C_ACC)
    pm, _ = C.text_sprite(('拍个明白 · 用光 04',), 30, bold=True)
    C.paint_sprite(c, pm, 94, oy + 50)
    if not horiz:
        pm, (w, h) = C.text_sprite(('镜片*反光*？',), 220, maxw=950); C.paint_sprite(c, pm, 56, oy + 130)
        pm, (w2, h2) = C.text_sprite(('不用摘眼镜',), 84, maxw=950); C.paint_sprite(c, pm, 64, oy + 150 + h)
        pm, (w3, h3) = C.text_sprite(('灯抬高一拳',), 84, maxw=950); C.paint_sprite(c, pm, 64, oy + 160 + h + h2)
        c.save(); c.translate(560, oy + 1020); hero(c, 1.1); c.restore()
    else:
        sc = Hc / 1080
        pm, (w, h) = C.text_sprite(('镜片*反光*？',), int(180 * sc), maxw=int(Wc * 0.55)); C.paint_sprite(c, pm, 90 * sc, 230 * sc)
        pm, (w2, h2) = C.text_sprite(('不用摘眼镜',), int(76 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 96 * sc, 250 * sc + h)
        pm, (w3, h3) = C.text_sprite(('灯抬高一拳',), int(76 * sc), maxw=int(Wc * 0.5)); C.paint_sprite(c, pm, 96 * sc, 260 * sc + h + h2)
        c.save(); c.translate(Wc * 0.8, Hc * 0.56); hero(c, sc * 0.9); c.restore()
    buf = np.frombuffer(s.get_data(), np.uint8).reshape(Hc, Wc, 4)
    Image.fromarray(buf[..., [2, 1, 0]].copy()).save(path)

out = sys.argv[1]
make(1080, 1440, f'{out}/封面_眼镜反光_3x4.png')
make(1080, 1920, f'{out}/封面_眼镜反光_9x16.png')
make(1440, 1080, f'{out}/封面_眼镜反光_4x3.png', horiz=True)
