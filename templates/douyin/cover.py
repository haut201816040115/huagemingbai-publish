#!/usr/bin/env python3
"""拍个明白封面：相对路径，墨黑暖金，左上角栏目标。不读取私人参考图。"""
from __future__ import annotations

import argparse
from pathlib import Path

import cairo
import numpy as np
from PIL import Image

import common as K


def make(Wc, Hc, path, hook, line, episode, horiz=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, Wc, Hc)
    c = cairo.Context(s)
    K.set_col(c, K.C_BG)
    c.paint()
    oy = (Hc - 1440) / 2 if (not horiz and Hc > 1440) else 0
    K.circle(c, 74, oy + 72, 9, K.C_ACC)
    pm, _ = K.text_sprite((f"拍个明白 · 用光 {episode:02d}",), 30, bold=True)
    K.paint_sprite(c, pm, 94, oy + 50)
    if not horiz:
        pm, (w, h) = K.text_sprite((hook,), 160, maxw=950)
        K.paint_sprite(c, pm, 56, oy + 160)
        pm, (w2, h2) = K.text_sprite((line,), 64, maxw=950)
        K.paint_sprite(c, pm, 64, oy + 180 + h)
        K.circle(c, 540, oy + 980, 180, K.C_ACC, 0.95)
    else:
        sc = Hc / 1080
        pm, (w, h) = K.text_sprite((hook,), int(120 * sc), maxw=int(Wc * 0.55))
        K.paint_sprite(c, pm, 90 * sc, 230 * sc)
        pm, (w2, h2) = K.text_sprite((line,), int(56 * sc), maxw=int(Wc * 0.5))
        K.paint_sprite(c, pm, 96 * sc, 250 * sc + h)
        K.circle(c, Wc * 0.78, Hc * 0.56, 140 * sc, K.C_ACC, 0.95)
    buf = np.frombuffer(s.get_data(), np.uint8).reshape(Hc, Wc, 4)
    Image.fromarray(buf[..., [2, 1, 0]].copy()).save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=".")
    ap.add_argument("--hook", default="光为什么这样")
    ap.add_argument("--line", default="现场马上能用的一招")
    ap.add_argument("--episode", type=int, default=1)
    a = ap.parse_args()
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    make(1080, 1440, out / "cover_3x4.png", a.hook, a.line, a.episode)
    make(1080, 1920, out / "cover_9x16.png", a.hook, a.line, a.episode)
    make(1440, 1080, out / "cover_4x3.png", a.hook, a.line, a.episode, horiz=True)
    print("covers written to", out)


if __name__ == "__main__":
    main()
