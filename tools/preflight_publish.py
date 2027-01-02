#!/usr/bin/env python3
"""三平台统一发布预检。预检通过不等于发布授权，每期仍须人工确认。

用法：
  python tools/preflight_publish.py --platform bilibili --folder episode/
  python tools/preflight_publish.py --platform shipinhao --folder path/ --meta publish.yaml
  python tools/preflight_publish.py --platform douyin --folder path/ --meta publish.yaml

抖音 ai_declaration 默认 false；本脚本只校验其为布尔值，false 不阻断。
指定了合集但预检无法访问平台时，只要求合集名非空；真正找不到合集由发布脚本报错。
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

try:
    import yaml
except ImportError:
    sys.exit("缺少 PyYAML，请先运行：pip install pyyaml")

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from episode_checks import check_copy_consistency, load_yaml  # noqa: E402
from palette import check_contrast, collision_errors, load_palettes  # noqa: E402

ABS_WORDS = re.compile(r"(最[好佳大高强]|第一|绝对|根治|包治|100%有效)")
MEDICAL = re.compile(r"医|药|病|症状|治疗|感冒|血压|睡眠")
FINANCE = re.compile(r"理财|股票|基金|投资|收益")
PRIVATE = re.compile(r"\d{16,19}|身份证|银行卡|住址|家庭地址")


class Report:
    def __init__(self):
        self.errors: list[str] = []
        self.warnings: list[str] = []

    def err(self, msg: str) -> None:
        self.errors.append(msg)

    def warn(self, msg: str) -> None:
        self.warnings.append(msg)


def load_meta(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    if path.suffix.lower() in {".yaml", ".yml"}:
        return yaml.safe_load(text) or {}
    return json.loads(text)


def as_tags(value) -> list[str]:
    if not value:
        return []
    if isinstance(value, str):
        return [t.strip().lstrip("#") for t in re.split(r"[,，\s]+", value) if t.strip()]
    return [str(t).strip().lstrip("#") for t in value if str(t).strip()]


def check_bool_field(meta: dict, key: str, report: Report, required: bool = False) -> None:
    if key not in meta:
        if required:
            report.err(f"{key} 必须是布尔值")
        return
    if not isinstance(meta[key], bool):
        report.err(f"{key} 必须是布尔值，现在是 {type(meta[key]).__name__}: {meta[key]!r}")


def check_cover(folder: Path, name: str | None, report: Report) -> None:
    if not name:
        report.warn("没设封面")
        return
    p = folder / name
    if not p.is_file():
        report.err(f"找不到封面：{name}")


def find_notes(folder: Path) -> Path | None:
    for cand in (folder / "制作说明.yaml", folder.parent / "src" / "制作说明.yaml", folder.parent / "制作说明.yaml"):
        if cand.is_file():
            return cand
    return None


def check_palette(meta: dict, report: Report, series: str, notes: dict | None = None) -> None:
    pal = str((notes or {}).get("palette") or meta.get("palette") or "").strip()
    reason = str((notes or {}).get("palette_reason") or meta.get("palette_reason") or "").strip()
    spec = str((notes or {}).get("spec_version") or meta.get("spec_version") or "")
    if not pal:
        if notes is not None or spec:
            report.err("palette 不能为空，并须记录选色理由")
        return
    if (notes is not None or spec) and not reason:
        report.err("必须填写 palette_reason 选色理由")
    data = load_palettes()
    if series == "paigemingbai":
        if pal not in data["palettes"] and pal not in ("ink",):
            report.err(f"未知调色板：{pal}")
        return
    if pal not in data["palettes"]:
        report.err(f"未知调色板：{pal}")
        return
    for e in check_contrast(pal, data):
        report.err(e)
    history = meta.get("palette_history") or (notes or {}).get("palette_history") or []
    if isinstance(history, str):
        history = [x.strip() for x in history.split(",") if x.strip()]
    for e in collision_errors(list(history), pal, data):
        report.err(e)


def check_chapters_in_desc(desc: str, duration: float | None, report: Report) -> None:
    stamps = []
    for line in desc.splitlines():
        m = re.match(r"^\s*(\d{1,2}:)?\d{1,2}:\d{2}\b", line)
        if not m:
            continue
        parts = [int(x) for x in re.findall(r"\d+", m.group(0))]
        if len(parts) == 2:
            stamps.append(parts[0] * 60 + parts[1])
        elif len(parts) == 3:
            stamps.append(parts[0] * 3600 + parts[1] * 60 + parts[2])
    if not stamps:
        return
    if stamps[0] != 0:
        report.err("简介章节第一章必须是 00:00")
    for a, b in zip(stamps, stamps[1:]):
        if b <= a:
            report.err("简介章节时间必须严格递增")
            break
    if duration is not None and stamps[-1] >= duration:
        report.err("最后一章时间必须小于成片时长")


def check_common_text(title: str, desc: str, report: Report) -> None:
    blob = f"{title}\n{desc}"
    if ABS_WORDS.search(blob):
        report.warn("标题或简介含绝对化用语，商业内容尤其要改掉")
    if PRIVATE.search(blob):
        report.err("文案里疑似出现证件号、银行卡或住址")
    if MEDICAL.search(title) and "不构成医疗建议" not in desc and "医疗建议" not in desc:
        report.warn("医学相关选题建议在简介加「不构成医疗建议」")
    if FINANCE.search(title) and "不构成投资建议" not in desc and "投资建议" not in desc:
        report.warn("财经相关选题建议在简介加「不构成投资建议」")


def preflight_bilibili(folder: Path, meta: dict, report: Report) -> None:
    title = str(meta.get("title") or "").strip()
    if not title:
        report.err("title 不能为空")
    elif len(title) > 80:
        report.err(f"标题 {len(title)} 字，超过 80 字")
    tags = as_tags(meta.get("tags"))
    if not tags:
        report.err("tags 至少要有 1 个")
    if len(tags) > 10:
        report.err(f"标签 {len(tags)} 个，最多 10 个")
    for t in tags:
        if len(t) > 20:
            report.err(f"标签「{t}」超过 20 字")
    desc = str(meta.get("desc") or "")
    if len(desc) > 2000:
        report.err(f"简介 {len(desc)} 字，超过 2000 字")
    check_cover(folder, meta.get("cover"), report)
    check_common_text(title, desc, report)
    check_palette(meta, report, "huagemingbai", meta.get("_notes"))
    check_chapters_in_desc(desc, meta.get("duration"), report)
    extra = meta.get("extra_fields")
    spec = str(meta.get("spec_version") or "")
    if spec:
        has_stmt = isinstance(extra, dict) and extra.get("creation_statement")
        manual = meta.get("platform_ai_declared") is True
        if not has_stmt and not manual:
            report.warn("新规范期建议在 extra_fields 写入 creation_statement，或记录已在平台手动声明")
    if extra is not None and not isinstance(extra, dict):
        report.err("extra_fields 必须是键值对")


def preflight_shipinhao(folder: Path, meta: dict, report: Report) -> None:
    title = str(meta.get("short_title") or meta.get("title") or "").strip()
    if not title:
        report.err("short_title 不能为空")
    elif not (6 <= len(title) <= 16):
        report.warn(f"短标题 {len(title)} 字，建议 6–16 字")
    desc = str(meta.get("description") or "")
    if not desc:
        report.err("description 不能为空")
    check_cover(folder, meta.get("cover") or "cover_9x16.png", report)
    check_bool_field(meta, "ai_declaration", report, required=False)
    check_common_text(title, desc, report)
    check_palette(meta, report, "zaogemingbai", meta.get("_notes"))
    pc = meta.get("product_category")
    if pc is not None and not isinstance(pc, str):
        report.err("product_category 必须是字符串")


def preflight_douyin(folder: Path, meta: dict, report: Report, require_collection: bool) -> None:
    title = str(meta.get("title") or "").strip()
    if not title:
        report.err("title 不能为空")
    elif len(title) > 30:
        report.err(f"标题 {len(title)} 字，抖音最多 30 字")
    desc = str(meta.get("description") or "")
    check_cover(folder, meta.get("cover_vertical") or meta.get("cover"), report)
    if meta.get("cover_horizontal"):
        check_cover(folder, meta.get("cover_horizontal"), report)
    # 只校验类型；默认 false 且 false 不阻断（主人 2026-12-22 / 本次确认维持现状）
    if "ai_declaration" in meta:
        check_bool_field(meta, "ai_declaration", report, required=True)
    collection = str(meta.get("collection") or "").strip()
    if require_collection and not collection:
        report.err("缺失合集：拍个明白发布前须填写已在抖音建好的合集名")
    if collection and meta.get("collection_exists") is False:
        report.err(f"找不到指定合集「{collection}」，请先在抖音创建同名合集")
    check_common_text(title, desc, report)
    check_palette(meta, report, "paigemingbai", meta.get("_notes"))
    pc = meta.get("product_category")
    if pc is not None and not isinstance(pc, str):
        report.err("product_category 必须是字符串")


def run_preflight(platform: str, folder: Path, meta_name: str, require_collection: bool = False) -> Report:
    report = Report()
    meta_path = folder / meta_name
    if not meta_path.is_file():
        report.err(f"找不到 {meta_name}")
        return report
    meta = load_meta(meta_path)
    notes = None
    notes_path = find_notes(folder)
    if notes_path:
        notes = load_yaml(notes_path)
        meta["_notes"] = notes
        scenes = None
        for cand in (folder / "scenes.json", folder.parent / "src" / "ep" / "scenes.json"):
            if cand.is_file():
                scenes = json.loads(cand.read_text(encoding="utf-8"))
                break
        for e in check_copy_consistency(notes, meta, scenes):
            report.err(e)
    if platform == "bilibili":
        preflight_bilibili(folder, meta, report)
    elif platform == "shipinhao":
        preflight_shipinhao(folder, meta, report)
    elif platform == "douyin":
        preflight_douyin(folder, meta, report, require_collection=require_collection)
    else:
        report.err(f"未知平台：{platform}")
    return report


def main() -> int:
    ap = argparse.ArgumentParser(description="三平台发布预检（不上传）")
    ap.add_argument("--platform", required=True, choices=["bilibili", "shipinhao", "douyin"])
    ap.add_argument("--folder", required=True)
    ap.add_argument("--meta", default="")
    ap.add_argument("--require-collection", action="store_true", help="抖音：合集名为空则阻断")
    a = ap.parse_args()
    folder = Path(a.folder).expanduser().resolve()
    meta_name = a.meta or {
        "bilibili": "发布信息.yaml",
        "shipinhao": "publish.yaml",
        "douyin": "publish.yaml",
    }[a.platform]
    report = run_preflight(a.platform, folder, meta_name, require_collection=a.require_collection)
    print("━━━━ 发布预检 ━━━━")
    for w in report.warnings:
        print("⚠ " + w)
    for e in report.errors:
        print("✗ " + e)
    if report.errors:
        print("预检没通过。预检通过也不等于发布授权。")
        return 1
    print("预检通过。仍须人工确认后才可发布。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
