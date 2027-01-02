#!/usr/bin/env python3
"""拍个明白单期动画模板：不限句数，时间轴跟 vo.json。无实拍时纯动画。"""
from __future__ import annotations

import argparse
import json
import math
import os
import subprocess
from pathlib import Path

import cairo

import common as K

W, H, FPS = 1080, 1920, 30
HERE = Path(__file__).resolve().parent


def times(vo, rate):
    s = lambda i: vo["sentences"][i]["s"] / rate
    e = lambda i: vo["sentences"][i]["e"] / rate
    return s, e


def draw_frame(ctx, t, vo, rate, title):
    K.draw_bg(ctx, t)
    n = K.sentence_count(vo)
    S, E = times(vo, rate)
    idx = 0
    for i in range(n):
        if t >= S(i):
            idx = i
    text = vo["sentences"][idx]["text"]
    pm, (w, h) = K.text_sprite((text[:16],), "M", maxw=900, bold=True)
    K.paint_sprite(ctx, pm, (W - w) / 2, 420)
    pm2, _ = K.text_sprite(("拍个明白 · 用光",), 30, bold=True)
    K.paint_sprite(ctx, pm2, 74, 80)
    # simple light-path hint
    p = K.prog(t, S(idx), 0.8)
    K.circle(ctx, 540, 980, 70, K.C_ACC, 0.9)
    K.line(ctx, 200, 980, 470, 980, p, 8, K.C_ACC)
    K.line(ctx, 610, 980, 880, 1100, p, 8, K.C_INK)


def render(vo_dir: Path, out: Path, title: str, rate: float):
    vo = K.load_vo(vo_dir)
    n = K.sentence_count(vo)
    dur = vo["dur"] / rate + 3.0
    frames = int(math.ceil(dur * FPS))
    tmp = out.with_suffix(".silent.mp4")
    cmd = [
        "ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", str(tmp),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    ctx = cairo.Context(surf)
    for f in range(frames):
        t = f / FPS
        draw_frame(ctx, t, vo, rate, title)
        buf = surf.get_data()
        import numpy as np
        from PIL import Image
        arr = np.frombuffer(buf, np.uint8).reshape(H, W, 4)[..., [2, 1, 0]]
        proc.stdin.write(arr.tobytes())
    proc.stdin.close()
    proc.wait()
    wav = vo_dir / "vo.wav"
    if wav.is_file():
        subprocess.run([
            "ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-i", str(wav),
            "-c:v", "copy", "-c:a", "aac", "-shortest", str(out),
        ], check=True)
        tmp.unlink(missing_ok=True)
    else:
        tmp.replace(out)
    print(f"rendered {n} sentences → {out}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--vo", default=os.environ.get("VO_DIR", "src/vo"))
    ap.add_argument("--out", default="deliver/video.mp4")
    ap.add_argument("--title", default="拍个明白")
    ap.add_argument("--rate", type=float, default=float(os.environ.get("VO_RATE", "1")))
    a = ap.parse_args()
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    render(Path(a.vo), Path(a.out), a.title, a.rate)


if __name__ == "__main__":
    main()
