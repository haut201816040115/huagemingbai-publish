#!/usr/bin/env python3
"""把实拍片段插入指定时间区间。没有素材时原样保留动画成片，不报错。

字幕方案：渲染阶段 SVG 字幕已烧进画面。实拍层只覆盖字幕带以上的内容区，
底部字幕带保持动画原画面，因此旁白字幕仍然可见。音轨始终用原片。

用法：
  python tools/compose_footage.py --video in.mp4 --slots src/制作说明.yaml --out out.mp4
  python tools/compose_footage.py --video in.mp4 --out out.mp4   # 无插槽 → 复制动画
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    yaml = None


def probe(path: Path) -> tuple[int, int, float]:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0",
         "-show_entries", "stream=width,height:format=duration", "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    ).stdout
    info = json.loads(out)
    st = info["streams"][0]
    return int(st["width"]), int(st["height"]), float(info["format"]["duration"])


def load_slots(path: Path | None) -> list[dict]:
    if not path or not path.is_file():
        return []
    text = path.read_text(encoding="utf-8")
    if path.suffix.lower() == ".json":
        data = json.loads(text)
    else:
        if yaml is None:
            raise SystemExit("缺少 PyYAML")
        data = yaml.safe_load(text) or {}
    if isinstance(data, list):
        return data
    return list(data.get("footage_slots") or data.get("slots") or [])


def existing_clips(slots: list[dict], base: Path) -> list[dict]:
    ready = []
    for sl in slots:
        src = sl.get("file") or sl.get("src")
        if not src:
            continue
        p = Path(src)
        if not p.is_file():
            p = base / src
        if p.is_file():
            item = dict(sl)
            item["_path"] = p
            ready.append(item)
    return ready


def subtitle_band(h: int) -> int:
    # 9:16 字幕约在 y 1280–1380；16:9 约在 y 860–930。留出底部字幕带。
    if h >= 1600:
        return 1280
    if h >= 1000:
        return 850
    return int(h * 0.82)


def compose(video: Path, clips: list[dict], out: Path) -> None:
    w, h, dur = probe(video)
    band = subtitle_band(h)
    inputs = ["-i", str(video)]
    filters = []
    last = "[0:v]"
    for i, sl in enumerate(clips, start=1):
        inputs += ["-i", str(sl["_path"])]
        t0 = float(sl.get("start") or sl.get("t0") or 0)
        t1 = float(sl.get("end") or sl.get("t1") or (t0 + 4))
        t1 = min(t1, dur)
        filters.append(
            f"[{i}:v]scale={w}:{band}:force_original_aspect_ratio=decrease,"
            f"pad={w}:{band}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30[fv{i}]"
        )
        filters.append(
            f"{last}[fv{i}]overlay=0:0:enable='between(t,{t0:.3f},{t1:.3f})'[v{i}]"
        )
        last = f"[v{i}]"
    fc = ";".join(filters)
    cmd = ["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", fc,
           "-map", last, "-map", "0:a?", "-c:v", "libx264", "-preset", "fast", "-crf", "18",
           "-c:a", "copy", "-movflags", "+faststart", str(out)]
    subprocess.run(cmd, check=True)


def main() -> int:
    ap = argparse.ArgumentParser(description="实拍插槽合成；缺素材时走纯动画")
    ap.add_argument("--video", required=True)
    ap.add_argument("--slots", default="", help="制作说明.yaml 或 slots.json")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    video = Path(a.video)
    out = Path(a.out)
    if not video.is_file():
        print(f"找不到动画成片：{video}", file=sys.stderr)
        return 1
    slots_path = Path(a.slots) if a.slots else None
    slots = load_slots(slots_path)
    base = slots_path.parent if slots_path else video.parent
    clips = existing_clips(slots, base)
    out.parent.mkdir(parents=True, exist_ok=True)
    if not clips:
        if video.resolve() != out.resolve():
            shutil.copy2(video, out)
        print("没有可用实拍素材，保留纯动画成片。")
        return 0
    compose(video, clips, out)
    print(f"已插入 {len(clips)} 段实拍，字幕带保持原动画，音轨沿用原片。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
