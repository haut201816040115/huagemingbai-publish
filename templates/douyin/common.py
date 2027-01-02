"""拍个明白 · Cairo 公共绘制。相对路径，不依赖某一期配音或本机绝对路径。"""
from __future__ import annotations

import functools
import math
import os
from pathlib import Path

import cairo
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def hexc(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255 for i in (0, 2, 4))


C_BG = hexc("0B0B0C")
C_INK = hexc("F4F4F2")
C_ACC = hexc("FFC23D")
C_SUB = hexc("8E8E8A")
C_DEEP = hexc("121214")
C_DEEPER = hexc("161619")


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease_out_cubic(x):
    return 1 - (1 - x) ** 3


def ease_in_out_cubic(x):
    return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2


def prog(t, t0, dur, ease=ease_in_out_cubic):
    if dur <= 0:
        return 1.0 if t >= t0 else 0.0
    return ease(clamp((t - t0) / dur))


def fade(t, tin, tout, d=0.3):
    if t < tin or t > tout + d:
        return 0.0
    a = clamp((t - tin) / d)
    b = 1 - clamp((t - tout) / d)
    return min(a, b)


def _first_font(candidates):
    for p in candidates:
        if p and os.path.exists(p):
            return p
    return candidates[-1]


FONT_CJK = _first_font([
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc",
])
FONT_CJK_B = _first_font([
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    FONT_CJK,
])
FONT_NUM = _first_font([
    "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
])

SIZES = {"S": 44, "M": 64, "L": 116, "XL": 188}


@functools.lru_cache(maxsize=None)
def font(path, size):
    idx = 2 if str(path).endswith(".ttc") else 0
    try:
        return ImageFont.truetype(path, size, index=idx)
    except OSError:
        return ImageFont.load_default()


@functools.lru_cache(maxsize=None)
def text_sprite(spec, size, maxw=836, bold=False):
    segs = []
    for s in spec:
        parts = s.split("*")
        for i, p in enumerate(parts):
            if p:
                segs.append((p, "acc" if i % 2 else "ink"))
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
    img = Image.new("RGBA", (int(math.ceil(tw)) + 8, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    x = 2
    for (p, c), w in zip(segs, widths):
        col = {"ink": C_INK, "acc": C_ACC, "sub": C_SUB}[c]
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


def load_vo(vo_dir: Path | None = None):
    import json
    d = Path(vo_dir or os.environ.get("VO_DIR", ROOT / "src" / "vo"))
    return json.loads((d / "vo.json").read_text(encoding="utf-8"))


def sentence_count(vo) -> int:
    n = len(vo.get("sentences") or [])
    if n <= 0:
        raise ValueError("配音句数为 0")
    return n
