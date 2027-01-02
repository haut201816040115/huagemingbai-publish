#!/usr/bin/env python3
"""从 scenes.json 和最终配音时间轴生成 B 站章节文本。

第一章固定 00:00。若 build.json 含 vo_rate，时间会换算到最终成片。
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from scenes import load_scenes, parse_script, validate_coverage  # noqa: E402


def fmt(sec: float) -> str:
    sec = max(0.0, sec)
    m, s = divmod(int(sec), 60)
    h, m = divmod(m, 60)
    if h:
        return f"{h:d}:{m:02d}:{s:02d}"
    return f"{m:02d}:{s:02d}"


def chapter_rows(scenes_doc: dict, vo: dict, vo_rate: float = 1.0) -> list[tuple[float, str]]:
    sentences = vo.get("sentences") or []
    rows = []
    seen = set()
    for i, sc in enumerate(scenes_doc.get("scenes") or []):
        title = str(sc.get("chapter") or sc.get("id") or f"第{i+1}章").strip()
        if title in seen and i:
            continue
        seen.add(title)
        idx = int(sc["start_line"])
        if idx >= len(sentences):
            raise ValueError(f"场景 {sc.get('id')} 的 start_line={idx} 超出配音句数 {len(sentences)}")
        t = float(sentences[idx]["s"]) / (vo_rate or 1.0)
        rows.append((t, title))
    if not rows:
        raise ValueError("没有场景，无法生成章节")
    rows[0] = (0.0, rows[0][1])
    # keep strictly increasing
    cleaned = [rows[0]]
    for t, title in rows[1:]:
        if t <= cleaned[-1][0]:
            t = cleaned[-1][0] + 0.5
        cleaned.append((t, title))
    return cleaned


def render(rows: list[tuple[float, str]]) -> str:
    return "\n".join(f"{fmt(t)} {title}" for t, title in rows) + "\n"


def validate_rows(rows: list[tuple[float, str]], duration: float | None) -> list[str]:
    errs = []
    if not rows:
        return ["没有章节"]
    if abs(rows[0][0]) > 1e-6:
        errs.append("第一章必须是 00:00")
    for (t0, _), (t1, _) in zip(rows, rows[1:]):
        if t1 <= t0:
            errs.append(f"章节时间必须严格递增：{t0} → {t1}")
    if duration is not None and rows[-1][0] >= duration:
        errs.append("最后一章时间必须小于成片时长")
    return errs


def main() -> int:
    ap = argparse.ArgumentParser(description="生成章节时间戳")
    ap.add_argument("--scenes", required=True)
    ap.add_argument("--vo", required=True, help="vo.json")
    ap.add_argument("--script", help="可选，用来核对句数")
    ap.add_argument("--build", help="build.json，读取 vo_rate 和 dur")
    ap.add_argument("--out", help="输出路径，默认打印到 stdout")
    a = ap.parse_args()

    scenes_doc = load_scenes(a.scenes)
    vo = json.loads(Path(a.vo).read_text(encoding="utf-8"))
    vo_rate = 1.0
    duration = float(vo.get("dur") or 0)
    if a.build:
        b = json.loads(Path(a.build).read_text(encoding="utf-8"))
        vo_rate = float(b.get("vo_rate") or 1)
        duration = float(b.get("dur") or duration / vo_rate)
    if a.script:
        n = len(parse_script(a.script))
        cov = validate_coverage(n, scenes_doc)
        if cov:
            print("\n".join("✗ " + e for e in cov), file=sys.stderr)
            return 1
        if n != len(vo.get("sentences") or []):
            print(f"✗ 逐字稿 {n} 句，配音 {len(vo.get('sentences') or [])} 句", file=sys.stderr)
            return 1
    rows = chapter_rows(scenes_doc, vo, vo_rate)
    errs = validate_rows(rows, duration if duration else None)
    if errs:
        print("\n".join("✗ " + e for e in errs), file=sys.stderr)
        return 1
    text = render(rows)
    if a.out:
        Path(a.out).write_text(text, encoding="utf-8")
    else:
        sys.stdout.write(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
