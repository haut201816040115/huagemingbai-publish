#!/usr/bin/env python3
"""逐字稿与 scenes.json：不限句数，场景必须连续覆盖每一句。"""
from __future__ import annotations

import json
import re
from pathlib import Path

PAUSE_RE = re.compile(r"~\s*[\d.]+")
HARDCODE_RE = re.compile(
    r"sentences\.length\s*(?:!==|!=|===|==)\s*(\d+)|"
    r"Expected\s+(\d+)\s+timed narration|"
    r"len\(\s*V\[.sentences.\]\s*\)\s*==\s*(\d+)|"
    r"assert\s+len\([^)]*sentences[^)]*\)\s*==\s*(\d+)",
    re.I,
)


def parse_script(path: Path | str) -> list[str]:
    lines = []
    for raw in Path(path).read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or PAUSE_RE.fullmatch(line):
            continue
        lines.append(line)
    return lines


def generate_scenes(n: int, pal: str = "pine", name: str = "话个明白") -> dict:
    if n <= 0:
        raise ValueError("逐字稿是空的：0 句不能生成场景")
    scenes = []
    i = 0
    sid = 0
    while i < n:
        # first scene is the hook (1 line if possible); later scenes take up to 4 lines
        take = 1 if sid == 0 else min(4, n - i)
        if n == 1:
            take = 1
        start, end = i, i + take - 1
        layout = "hook" if sid == 0 else ("end" if end == n - 1 and n > 1 else "explain")
        scenes.append({
            "id": f"s{sid}",
            "start_line": start,
            "end_line": end,
            "chapter": "开头" if sid == 0 else f"第{sid}场",
            "layout": layout,
            "visual": "subject" if sid == 0 else "diagram",
            "actions": ["show_subject"] if sid == 0 else ["explain"],
        })
        i = end + 1
        sid += 1
    return {"pal": pal, "name": name, "scenes": scenes}


def load_scenes(path: Path | str) -> dict:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    if isinstance(data, list):
        return {"scenes": data}
    return data


def validate_coverage(n_sentences: int, scenes_doc: dict) -> list[str]:
    errs = []
    if n_sentences <= 0:
        return ["逐字稿是空的：0 句应报错"]
    scenes = scenes_doc.get("scenes") or []
    if not scenes:
        return ["scenes.json 没有 scenes"]
    covered = [False] * n_sentences
    prev_end = -1
    for i, sc in enumerate(scenes):
        for key in ("id", "start_line", "end_line"):
            if key not in sc:
                errs.append(f"场景 {i} 缺少 {key}")
        try:
            a, b = int(sc["start_line"]), int(sc["end_line"])
        except (KeyError, TypeError, ValueError):
            errs.append(f"场景 {i} 的 start_line/end_line 无效")
            continue
        if a < 0 or b < a or b >= n_sentences:
            errs.append(f"场景 {sc.get('id', i)} 句号越界：{a}–{b}（共 {n_sentences} 句，从 0 起）")
            continue
        if a != prev_end + 1:
            if a <= prev_end:
                errs.append(f"场景 {sc.get('id', i)} 与上一场重叠或未按顺序：start={a}，上一场结束={prev_end}")
            else:
                errs.append(f"场景覆盖有遗漏：第 {prev_end + 1}–{a - 1} 句没有场景")
        for k in range(a, b + 1):
            if covered[k]:
                errs.append(f"第 {k} 句被多个场景覆盖")
            covered[k] = True
        prev_end = b
    missing = [i for i, ok in enumerate(covered) if not ok]
    if missing:
        errs.append("未覆盖的句子：" + "、".join(str(i) for i in missing[:12]))
    return errs


def find_hardcoded_counts(paths: list[Path]) -> list[str]:
    hits = []
    for p in paths:
        if not p.is_file():
            continue
        text = p.read_text(encoding="utf-8", errors="replace")
        for m in HARDCODE_RE.finditer(text):
            n = next(g for g in m.groups() if g)
            hits.append(f"{p}: 固定句数断言 {n}（{m.group(0)}）")
    return hits
