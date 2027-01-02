#!/usr/bin/env python3
"""检查混音结果：本应有 BGM 时不得完全静音，结尾应有淡出空间。"""
from __future__ import annotations

import argparse
import sys
import wave
from pathlib import Path

import numpy as np


def read_wav(path: Path) -> tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        ch = w.getnchannels()
        sw = w.getsampwidth()
        raw = w.readframes(n)
    if sw == 2:
        data = np.frombuffer(raw, np.int16).astype(np.float32) / 32767.0
    else:
        raise SystemExit(f"暂只检查 16-bit WAV：{path}")
    if ch > 1:
        data = data.reshape(-1, ch).mean(1)
    return data, sr


def peak(x: np.ndarray) -> float:
    return float(np.max(np.abs(x))) if len(x) else 0.0


def rms(x: np.ndarray) -> float:
    return float(np.sqrt(np.mean(x * x))) if len(x) else 0.0


def check_mix(mix: Path, bgm: Path | None, require_bgm: bool) -> list[str]:
    errs = []
    if not mix.is_file():
        return [f"找不到混音文件：{mix}"]
    audio, sr = read_wav(mix)
    if peak(audio) < 0.01 or rms(audio) < 0.001:
        errs.append("混音结果几乎完全静音")
    fade_n = min(len(audio) - 1, max(1, int(1.0 * sr)))
    tail = audio[-max(1, int(0.25 * sr)) :]
    body = audio[: max(1, len(audio) - fade_n)]
    if peak(body) > 0.05 and rms(tail) > rms(body) * 0.75:
        errs.append("成片结尾音频缺少平滑淡出，存在硬切风险")
    if require_bgm:
        if not bgm or not bgm.is_file():
            errs.append("本应混入 BGM，但找不到 BGM 文件")
        else:
            bgm_audio, _ = read_wav(bgm)
            if peak(bgm_audio) < 0.01:
                errs.append("BGM 文件完全静音")
    return errs


def main() -> int:
    ap = argparse.ArgumentParser(description="检查混音是否静音或硬切")
    ap.add_argument("--mix", required=True)
    ap.add_argument("--bgm", default="")
    ap.add_argument("--require-bgm", action="store_true")
    a = ap.parse_args()
    errs = check_mix(Path(a.mix), Path(a.bgm) if a.bgm else None, a.require_bgm)
    for e in errs:
        print("✗ " + e)
    if errs:
        return 1
    print("✓ 混音检查通过")
    return 0


if __name__ == "__main__":
    sys.exit(main())
