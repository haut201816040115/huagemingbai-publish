#!/usr/bin/env python3
"""离线单元测试：句数、调色板、章节、预检、实拍回退。"""
from __future__ import annotations

import json
import sys
import tempfile
import unittest
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "douyin" / "publisher"))

from check_episode import check_chapters  # noqa: E402
from make_chapters import chapter_rows, validate_rows  # noqa: E402
from palette import (  # noqa: E402
    check_contrast,
    collision_errors,
    contrast_ratio,
    kit_matches_json,
    load_palettes,
    text_color_for,
    unsafe_small_text_pairs,
)
from preflight_publish import run_preflight  # noqa: E402
from scenes import generate_scenes, parse_script, validate_coverage  # noqa: E402


def write_script(path: Path, n: int) -> None:
    path.write_text("\n".join(f"这是第{i}句完整的话。" for i in range(n)) + ("\n" if n else ""), encoding="utf-8")


class SceneCountTests(unittest.TestCase):
    def test_zero_sentences_error(self):
        with self.assertRaises(ValueError):
            generate_scenes(0)
        self.assertEqual(validate_coverage(0, {"scenes": []})[0], "逐字稿是空的：0 句应报错")

    def test_generate_1_37_100(self):
        for n in (1, 37, 100):
            doc = generate_scenes(n)
            self.assertEqual(validate_coverage(n, doc), [], msg=f"{n} 句应能生成并覆盖")
            covered = []
            for sc in doc["scenes"]:
                covered.extend(range(sc["start_line"], sc["end_line"] + 1))
            self.assertEqual(covered, list(range(n)))

    def test_parse_script_ignores_comments_and_pauses(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "a.txt"
            p.write_text("# 注释\n第一句。\n\n~1.5\n第二句。\n", encoding="utf-8")
            self.assertEqual(parse_script(p), ["第一句。", "第二句。"])

    def test_template_timeline_has_no_hardcoded_count(self):
        text = (ROOT / "templates" / "svg" / "timeline.js").read_text(encoding="utf-8")
        self.assertNotIn("sentences.length!==100", text)
        self.assertNotIn("Expected 100", text)
        self.assertIn("scenes.json", (ROOT / "templates" / "svg" / "index.html").read_text(encoding="utf-8"))


class PaletteTests(unittest.TestCase):
    def test_kit_matches_json(self):
        self.assertEqual(kit_matches_json(), [])

    def test_title_contrast(self):
        data = load_palettes()
        for pid in data["palettes"]:
            self.assertEqual(check_contrast(pid, data), [], msg=pid)
            title = text_color_for(pid, "title", data)
            self.assertGreaterEqual(contrast_ratio(title, data["palettes"][pid]["bg"]), 4.5)

    def test_known_unsafe_accent_pairs(self):
        pairs = {(p, role) for p, role, _ in unsafe_small_text_pairs()}
        self.assertIn(("cobalt", "acc"), pairs)
        self.assertIn(("mustard", "acc"), pairs)
        self.assertIn(("vermil", "ink"), pairs)

    def test_collision_rules(self):
        self.assertTrue(collision_errors(["pine"], "pine"))
        self.assertTrue(collision_errors(["caramel"], "memory"))
        self.assertFalse(collision_errors(["pine"], "cobalt"))
        self.assertTrue(collision_errors(["pine", "cobalt", "mustard", "pine"], "pine"))


class ChapterTests(unittest.TestCase):
    def test_increasing_chapters(self):
        scenes = {
            "scenes": [
                {"id": "a", "start_line": 0, "end_line": 0, "chapter": "开头"},
                {"id": "b", "start_line": 1, "end_line": 2, "chapter": "机制"},
                {"id": "c", "start_line": 3, "end_line": 3, "chapter": "收尾"},
            ]
        }
        vo = {
            "dur": 20,
            "sentences": [
                {"s": 0.4, "e": 2.0, "text": "a"},
                {"s": 2.2, "e": 4.0, "text": "b"},
                {"s": 4.2, "e": 6.0, "text": "c"},
                {"s": 6.2, "e": 8.0, "text": "d"},
            ],
        }
        rows = chapter_rows(scenes, vo, vo_rate=1)
        self.assertEqual(rows[0][0], 0.0)
        self.assertEqual(validate_rows(rows, 20), [])
        times = [t for t, _ in rows]
        self.assertEqual(times, sorted(times))
        self.assertTrue(all(b > a for a, b in zip(times, times[1:])))

    def test_chapter_file_parser(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "ch.txt"
            p.write_text("00:00 开头\n00:12 机制\n00:40 收尾\n", encoding="utf-8")
            self.assertEqual(check_chapters(p, 50), [])
            p.write_text("00:00 开头\n00:12 机制\n00:10 回收\n", encoding="utf-8")
            self.assertTrue(check_chapters(p, 50))


class PreflightTests(unittest.TestCase):
    def _douyin_folder(self, meta: str) -> Path:
        d = Path(tempfile.mkdtemp())
        (d / "publish.yaml").write_text(meta, encoding="utf-8")
        (d / "cover_3x4.png").write_bytes(b"png")
        (d / "video.mp4").write_bytes(b"mp4")
        return d

    def test_douyin_ai_false_passes(self):
        d = self._douyin_folder(
            "title: 测试标题不超过三十字\n"
            "description: 简介\n"
            "cover_vertical: cover_3x4.png\n"
            "collection: 拍个明白·用光\n"
            "ai_declaration: false\n"
        )
        r = run_preflight("douyin", d, "publish.yaml", require_collection=True)
        self.assertEqual(r.errors, [])

    def test_douyin_ai_illegal_type_blocked(self):
        d = self._douyin_folder(
            "title: 测试标题不超过三十字\n"
            "description: 简介\n"
            "cover_vertical: cover_3x4.png\n"
            "collection: 拍个明白·用光\n"
            "ai_declaration: \"false\"\n"
        )
        r = run_preflight("douyin", d, "publish.yaml")
        self.assertTrue(any("布尔" in e for e in r.errors))

    def test_missing_collection_blocked(self):
        d = self._douyin_folder(
            "title: 测试标题不超过三十字\n"
            "description: 简介\n"
            "cover_vertical: cover_3x4.png\n"
            "collection: \"\"\n"
            "ai_declaration: false\n"
        )
        r = run_preflight("douyin", d, "publish.yaml", require_collection=True)
        self.assertTrue(any("合集" in e for e in r.errors))

    def test_named_collection_missing_on_platform(self):
        d = self._douyin_folder(
            "title: 测试标题不超过三十字\n"
            "description: 简介\n"
            "cover_vertical: cover_3x4.png\n"
            "collection: 拍个明白·用光\n"
            "collection_exists: false\n"
            "ai_declaration: false\n"
        )
        r = run_preflight("douyin", d, "publish.yaml", require_collection=True)
        self.assertTrue(any("找不到指定合集" in e for e in r.errors))

    def test_sample_ai_declaration_still_false(self):
        text = (ROOT / "douyin" / "publisher" / "sample" / "publish.yaml").read_text(encoding="utf-8")
        self.assertIn("ai_declaration: false", text)
        pub = (ROOT / "douyin" / "publisher" / "douyin_publish.py").read_text(encoding="utf-8")
        self.assertIn('meta.get("ai_declaration", False)', pub)
        self.assertIn("已停止发布", pub)


class FootageTests(unittest.TestCase):
    def test_missing_footage_keeps_animation(self):
        import subprocess
        from compose_footage import main as compose_main
        with tempfile.TemporaryDirectory() as d:
            d = Path(d)
            src = d / "anim.mp4"
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=c=black:s=320x240:d=1",
                 "-f", "lavfi", "-i", "sine=d=1", "-c:v", "libx264", "-c:a", "aac", "-shortest", str(src)],
                check=True,
            )
            slots = d / "制作说明.yaml"
            slots.write_text("footage_slots:\n  - file: missing.mp4\n    start: 0\n    end: 1\n", encoding="utf-8")
            out = d / "out.mp4"
            sys.argv = ["compose_footage.py", "--video", str(src), "--slots", str(slots), "--out", str(out)]
            self.assertEqual(compose_main(), 0)
            self.assertTrue(out.is_file())
            self.assertGreater(out.stat().st_size, 0)


class VoLeadTests(unittest.TestCase):
    def test_default_lead_constant_present(self):
        text = (ROOT / "tools" / "vo.py").read_text(encoding="utf-8")
        self.assertIn("VO_LEAD", text)
        self.assertIn("'0.4'", text)


class TemplateParseTests(unittest.TestCase):
    def test_all_template_yaml_and_json_parse(self):
        root = ROOT / "templates"
        files = sorted(
            p for p in root.rglob("*")
            if p.is_file() and p.suffix.lower() in {".yaml", ".yml", ".json"}
        )
        self.assertTrue(files, "templates/ 下应有 yaml/json 模板")
        for path in files:
            text = path.read_text(encoding="utf-8")
            with self.subTest(path=str(path.relative_to(ROOT))):
                if path.suffix.lower() == ".json":
                    json.loads(text)
                else:
                    yaml.safe_load(text)

    def test_production_sheet_hooks_shape(self):
        data = yaml.safe_load((ROOT / "templates" / "制作说明.yaml").read_text(encoding="utf-8"))
        self.assertIsInstance(data["hooks"], list)
        self.assertEqual([h["version"] for h in data["hooks"]], ["A", "B", "C"])
        self.assertIn("chosen_hook", data)
        self.assertNotIn("chosen", data)


if __name__ == "__main__":
    unittest.main()
