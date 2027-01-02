#!/usr/bin/env python3
"""语速、冷场、跨文件文案一致性。"""
from __future__ import annotations

import json
import re
from pathlib import Path

RATE_LIMITS = {
    "169": (240.0, 270.0),
    "916": (260.0, 290.0),
}


def speech_chars(sentences: list[dict]) -> int:
    n = 0
    for s in sentences:
        text = str(s.get("text") or "")
        n += len(re.sub(r"[\s，、；：。！？,;:!?…“”\"‘’「」]", "", text))
    return n


def speech_window(vo: dict, vo_rate: float = 1.0) -> tuple[float, float]:
    sents = vo.get("sentences") or []
    if not sents:
        return 0.0, 0.0
    rate = vo_rate or 1.0
    start = float(sents[0]["s"]) / rate
    end = float(sents[-1]["e"]) / rate
    return start, end


def chars_per_min(vo: dict, vo_rate: float = 1.0) -> float:
    sents = vo.get("sentences") or []
    start, end = speech_window(vo, vo_rate)
    dur = max(0.01, end - start)
    return speech_chars(sents) / (dur / 60.0)


def check_speech_rate(vo: dict, fmt: str, vo_rate: float = 1.0) -> list[str]:
    lo, hi = RATE_LIMITS.get(fmt, RATE_LIMITS["169"])
    cpm = chars_per_min(vo, vo_rate)
    if cpm < lo:
        return [f"语速 {cpm:.1f} 字/分，低于{fmt}下限 {lo:.0f}（不含片尾静默；不得靠整条降速凑单场时长）"]
    if cpm > hi:
        return [f"语速 {cpm:.1f} 字/分，高于{fmt}上限 {hi:.0f}"]
    return []


def check_silence_gaps(vo: dict, vo_rate: float = 1.0, limit: float = 2.5) -> list[str]:
    sents = vo.get("sentences") or []
    rate = vo_rate or 1.0
    errs = []
    for a, b in zip(sents, sents[1:]):
        gap = float(b["s"]) / rate - float(a["e"]) / rate
        if gap > limit:
            errs.append(f"第 {a.get('i', '?')} 句后有 {gap:.2f}s 无旁白冷场，超过 {limit}s")
    return errs


def load_yaml(path: Path) -> dict:
    import yaml
    return yaml.safe_load(path.read_text(encoding="utf-8")) or {}


def chosen_hook_entry(notes: dict) -> dict | None:
    chosen = str(notes.get("chosen_hook") or "").strip()
    if not chosen:
        return None
    for h in notes.get("hooks") or []:
        if str(h.get("version") or "").strip() == chosen:
            return h
    return None


def check_copy_consistency(notes: dict | None, publish: dict | None, scenes: dict | None) -> list[str]:
    errs = []
    if notes:
        pal = str(notes.get("palette") or "").strip()
        reason = str(notes.get("palette_reason") or "").strip()
        if not pal:
            errs.append("制作说明 palette 不能为空")
        if pal and not reason:
            errs.append("制作说明必须填写 palette_reason 选色理由")
        chosen = str(notes.get("chosen_hook") or "").strip()
        if chosen and chosen_hook_entry(notes) is None:
            errs.append(f"chosen_hook={chosen} 在 hooks 里找不到对应版本")
    hook = chosen_hook_entry(notes) if notes else None
    if hook and publish:
        title = str(publish.get("title") or publish.get("short_title") or "").strip()
        hook_title = str(hook.get("title") or "").strip()
        if title and hook_title and title != hook_title and hook_title not in title and title not in hook_title:
            errs.append(f"发布标题与 chosen_hook 标题不一致：{title} vs {hook_title}")
    if hook and scenes:
        cover = str(hook.get("cover_hook") or "").strip()
        scene_hook = str(scenes.get("hook") or "").strip()
        if cover and scene_hook and cover != scene_hook:
            errs.append(f"scenes.json hook 与 chosen_hook 封面钩子不一致：{scene_hook} vs {cover}")
    if notes and scenes:
        npal = str(notes.get("palette") or "").strip()
        spal = str(scenes.get("pal") or "").strip()
        if npal and spal and npal != spal:
            errs.append(f"制作说明 palette={npal} 与 scenes.json pal={spal} 不一致")
    return errs


def load_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))
