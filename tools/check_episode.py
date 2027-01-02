#!/usr/bin/env python3
"""检查一期的逐字稿、场景覆盖、开头、章节和固定句数断言。

用法：
  python tools/check_episode.py --script src/逐字稿.txt --scenes src/ep/scenes.json
  python tools/check_episode.py --script src/逐字稿.txt --generate src/ep/scenes.json
  python tools/check_episode.py --sentences 37 --generate /tmp/scenes.json
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

from episode_checks import (  # noqa: E402
    check_copy_consistency,
    check_silence_gaps,
    check_speech_rate,
    load_json,
    load_yaml,
)
from scenes import (  # noqa: E402
    find_hardcoded_counts,
    generate_scenes,
    load_scenes,
    parse_script,
    validate_coverage,
)

PREVIEW_OPENERS = ("这期我们把它讲明白", "今天我们来讲", "这期讲清楚")


def check_opening(lines: list[str]) -> list[str]:
    warns = []
    if not lines:
        return ["逐字稿是空的"]
    first = lines[0]
    if any(p in first for p in PREVIEW_OPENERS):
        warns.append(f"开头像预告句，建议第一句直接给反差：{first}")
    if len(first) > 40:
        warns.append("第一句偏长，3 秒内可能说不完")
    return warns


def check_chapters(path: Path | None, duration: float | None) -> list[str]:
    if not path or not path.is_file():
        return []
    text = path.read_text(encoding="utf-8")
    stamps = []
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        parts = line.split(None, 1)
        if len(parts) != 2 or ":" not in parts[0]:
            continue
        mm, ss = parts[0].split(":")[-2:]
        try:
            stamps.append(int(mm) * 60 + float(ss))
        except ValueError:
            return [f"章节时间无法解析：{line}"]
    errs = []
    if not stamps:
        return ["章节文件没有时间戳"]
    if abs(stamps[0]) > 0.05:
        errs.append("第一章必须是 00:00")
    for a, b in zip(stamps, stamps[1:]):
        if b <= a:
            errs.append(f"章节时间必须严格递增：{a} → {b}")
    if duration is not None and stamps[-1] >= duration:
        errs.append(f"最后一章 {stamps[-1]:.2f}s 不小于成片时长 {duration:.2f}s")
    return errs


def main() -> int:
    ap = argparse.ArgumentParser(description="检查一期逐字稿和场景")
    ap.add_argument("--script", help="逐字稿路径")
    ap.add_argument("--sentences", type=int, help="不读文件，直接给出句数（测试用）")
    ap.add_argument("--scenes", help="scenes.json")
    ap.add_argument("--generate", help="按句数生成 scenes.json 并写入该路径")
    ap.add_argument("--chapters", help="章节文本")
    ap.add_argument("--duration", type=float, help="成片时长（秒）")
    ap.add_argument("--timeline", action="append", default=[], help="要扫描固定句数断言的文件")
    ap.add_argument("--pal", default="")
    ap.add_argument("--vo", help="vo.json，用于语速和冷场检查")
    ap.add_argument("--build", help="build.json，读取 vo_rate")
    ap.add_argument("--format", default="169", choices=["169", "916"], help="语速口径：横版 169 / 竖版 916")
    ap.add_argument("--notes", help="制作说明.yaml")
    ap.add_argument("--publish", help="发布信息 yaml")
    a = ap.parse_args()

    if a.script:
        lines = parse_script(a.script)
    elif a.sentences is not None:
        lines = [f"句子{i}" for i in range(a.sentences)]
    else:
        print("需要 --script 或 --sentences", file=sys.stderr)
        return 2

    n = len(lines)
    errs, warns = [], []
    if n == 0:
        errs.append("逐字稿是空的：0 句应报错")
        print("✗ " + errs[0])
        return 1

    warns.extend(check_opening(lines))

    scenes_doc = None
    if a.generate:
        scenes_doc = generate_scenes(n, pal=a.pal)
        Path(a.generate).write_text(json.dumps(scenes_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"已生成 {n} 句、{len(scenes_doc['scenes'])} 场 → {a.generate}")
    elif a.scenes:
        scenes_doc = load_scenes(a.scenes)

    if scenes_doc is not None:
        errs.extend(validate_coverage(n, scenes_doc))

    scan = [Path(p) for p in a.timeline]
    if a.scenes:
        scan.append(Path(a.scenes).with_name("timeline.js"))
    errs.extend(find_hardcoded_counts(scan))
    if a.chapters:
        errs.extend(check_chapters(Path(a.chapters), a.duration))

    vo_rate = 1.0
    if a.build and Path(a.build).is_file():
        vo_rate = float(load_json(Path(a.build)).get("vo_rate") or 1)
    if a.vo and Path(a.vo).is_file():
        vo = load_json(Path(a.vo))
        errs.extend(check_speech_rate(vo, a.format, vo_rate))
        errs.extend(check_silence_gaps(vo, vo_rate))

    notes = load_yaml(Path(a.notes)) if a.notes and Path(a.notes).is_file() else None
    publish = load_yaml(Path(a.publish)) if a.publish and Path(a.publish).is_file() else None
    if notes or publish:
        errs.extend(check_copy_consistency(notes, publish, scenes_doc))

    for w in warns:
        print("⚠ " + w)
    for e in errs:
        print("✗ " + e)
    if errs:
        return 1
    print(f"✓ {n} 句检查通过" + (f"，{len(scenes_doc['scenes'])} 场" if scenes_doc else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
