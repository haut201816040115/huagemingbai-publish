#!/usr/bin/env python3
"""调色板读取、对比度和防撞色。数据源：templates/palettes.json。"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PALETTE_PATH = ROOT / "templates" / "palettes.json"
KIT_JS = ROOT / "templates" / "kit" / "kit.js"


def load_palettes(path: Path | None = None) -> dict:
    return json.loads((path or PALETTE_PATH).read_text(encoding="utf-8"))


def hex_to_rgb(h: str) -> tuple[float, float, float]:
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255 for i in (0, 2, 4))


def _lin(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def relative_luminance(hex_color: str) -> float:
    r, g, b = hex_to_rgb(hex_color)
    return 0.2126 * _lin(r) + 0.7152 * _lin(g) + 0.0722 * _lin(b)


def contrast_ratio(fg: str, bg: str) -> float:
    l1, l2 = relative_luminance(fg), relative_luminance(bg)
    lighter, darker = max(l1, l2), min(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)


def palette_ids(data: dict | None = None) -> list[str]:
    data = data or load_palettes()
    return list(data["palettes"])


def family_of(pid: str, data: dict | None = None) -> str:
    data = data or load_palettes()
    pal = data["palettes"][pid]
    if pid in data.get("light_group", []):
        return "light"
    return pal.get("family") or pid


def text_color_for(pid: str, role: str = "title", data: dict | None = None) -> str:
    """role: title | small. Returns a hex colour that meets 4.5:1 when possible."""
    data = data or load_palettes()
    pal = data["palettes"][pid]
    key = pal.get("small_text" if role == "small" else "text_on_bg") or "ink"
    return pal[key]


def check_contrast(pid: str, data: dict | None = None) -> list[str]:
    data = data or load_palettes()
    pal = data["palettes"][pid]
    min_c = float(data.get("min_contrast", 4.5))
    errs = []
    title = text_color_for(pid, "title", data)
    small = text_color_for(pid, "small", data)
    if contrast_ratio(title, pal["bg"]) < min_c:
        errs.append(f"{pid} 主标题对比度 {contrast_ratio(title, pal['bg']):.2f}:1 < {min_c}")
    if contrast_ratio(small, pal["bg"]) < min_c:
        errs.append(f"{pid} 小字对比度 {contrast_ratio(small, pal['bg']):.2f}:1 < {min_c}")
    return errs


def unsafe_small_text_pairs(data: dict | None = None) -> list[tuple[str, str, float]]:
    """Original accent-on-bg pairs that fail 4.5:1 (kept for graphics, not small text)."""
    data = data or load_palettes()
    min_c = float(data.get("min_contrast", 4.5))
    out = []
    for pid, pal in data["palettes"].items():
        r = contrast_ratio(pal["acc"], pal["bg"])
        if r < min_c:
            out.append((pid, "acc", r))
        r2 = contrast_ratio(pal["ink"], pal["bg"])
        if r2 < min_c:
            out.append((pid, "ink", r2))
    return out


def collision_errors(history: list[str], candidate: str, data: dict | None = None) -> list[str]:
    """history is oldest → newest previous palettes for the same series+platform."""
    data = data or load_palettes()
    errs = []
    if candidate not in data["palettes"]:
        return [f"未知调色板：{candidate}"]
    if history and history[-1] == candidate:
        errs.append(f"相邻两期不得使用同一调色板：{candidate}")
    light = set(data.get("light_group") or [])
    if history and history[-1] in light and candidate in light:
        errs.append(f"浅色组 {sorted(light)} 不连续使用：上一期 {history[-1]}，本期 {candidate}")
    last3 = history[-2:] + [candidate] if history else [candidate]
    if len(history) >= 2:
        families = {family_of(p, data) for p in last3 if p in data["palettes"]}
        if len(families) < 2:
            errs.append("任意连续 3 期至少用 2 种明显不同的色系")
    last5 = (history[-4:] + [candidate]) if history else [candidate]
    if len(history) >= 4:
        used = {p for p in last5 if p in data["palettes"]}
        if len(used) < 3:
            errs.append("连续 5 期至少出现 3 种调色板")
    return errs


def recommend(history: list[str], data: dict | None = None) -> list[str]:
    data = data or load_palettes()
    recent = set(history[-3:])
    unused = [p for p in palette_ids(data) if p not in recent]
    pool = unused or palette_ids(data)
    ranked = []
    for pid in pool:
        if collision_errors(history, pid, data):
            continue
        ranked.append(pid)
    return ranked or pool


def parse_kit_pal(js_path: Path | None = None) -> dict:
    text = (js_path or KIT_JS).read_text(encoding="utf-8")
    block = re.search(r"const PAL = \{(.+?)\n  \};", text, re.S)
    if not block:
        raise ValueError("kit.js 里找不到 PAL")
    pals = {}
    for m in re.finditer(
        r"(\w+):\s*\{\s*bg:\s*'([^']+)',\s*ink:\s*'([^']+)',\s*acc:\s*'([^']+)'\s*\}",
        block.group(1),
    ):
        pals[m.group(1)] = {"bg": m.group(2), "ink": m.group(3), "acc": m.group(4)}
    return pals


def kit_matches_json(data: dict | None = None) -> list[str]:
    data = data or load_palettes()
    kit = parse_kit_pal()
    errs = []
    for pid, pal in data["palettes"].items():
        if pid not in kit:
            errs.append(f"kit.js 缺少调色板 {pid}")
            continue
        for k in ("bg", "ink", "acc"):
            if kit[pid][k].upper() != pal[k].upper():
                errs.append(f"{pid}.{k} kit.js={kit[pid][k]} json={pal[k]}")
    extra = set(kit) - set(data["palettes"])
    if extra:
        errs.append("kit.js 多出调色板：" + "、".join(sorted(extra)))
    return errs
