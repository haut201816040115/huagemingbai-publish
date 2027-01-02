#!/usr/bin/env python3
"""话个明白 · B站自动投稿

用法：
    python bili_publish.py <本期文件夹>          # 预检：只检查、拼接、打印投稿命令，不上传
    python bili_publish.py <本期文件夹> --go     # 正式投稿

本期文件夹里放：
    - 发布信息.yaml                      （按模板填，或直接用 Claude 出的那份）
    - <视频名>_横版_原画质_第N段.mp4     （交付的切片，脚本会无损拼回整片）
      或一个完整的横版 mp4（在 yaml 的 video 字段指定）
    - 16:9 封面图                        （在 yaml 的 cover 字段指定）

依赖：Python 3.9+、PyYAML（pip install pyyaml）、ffmpeg/ffprobe、biliup（https://github.com/biliup/biliup/releases）
首次使用先登录一次：biliup -u ~/.biliup/cookies.json login
"""

import argparse
import datetime as dt
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path
from zoneinfo import ZoneInfo

try:
    import yaml
except ImportError:
    sys.exit("缺少 PyYAML，请先运行：pip install pyyaml")

TZ = ZoneInfo("Asia/Shanghai")
DEFAULT_COOKIE = Path.home() / ".biliup" / "cookies.json"
RECORD_NAME = "投稿记录.json"
SEG_RE = re.compile(r"^(?P<name>.+)_横版_原画质_第(?P<n>\d+)段\.mp4$")

# B站投稿限制（以投稿页实际提示为准）
TITLE_MAX = 80
TAG_MAX_COUNT = 10
TAG_MAX_LEN = 20
DESC_MAX = 2000


class Fail(Exception):
    pass


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)


def need(tool, hint):
    path = shutil.which(tool)
    if not path:
        raise Fail(f"找不到 {tool}。{hint}")
    return path


def probe(path):
    out = run([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height:format=duration",
        "-of", "json", str(path),
    ]).stdout
    info = json.loads(out)
    st = info["streams"][0]
    return int(st["width"]), int(st["height"]), float(info["format"]["duration"])


# ---------- 视频 ----------

def find_segments(folder):
    segs = {}
    for f in folder.iterdir():
        m = SEG_RE.match(f.name)
        if m:
            segs.setdefault(m["name"], []).append((int(m["n"]), f))
    if not segs:
        return None, []
    if len(segs) > 1:
        raise Fail("文件夹里有多期的横版切片：" + "、".join(segs) + "。请每期单独一个文件夹，或在 yaml 里写 video。")
    name, items = next(iter(segs.items()))
    items.sort()
    nums = [n for n, _ in items]
    if nums != list(range(1, len(nums) + 1)):
        raise Fail(f"横版切片编号不连续：{nums}，可能少下载了一段。")
    return name, [f for _, f in items]


def concat(segments, out):
    lst = out.with_suffix(".txt")
    lst.write_text("".join(f"file '{s.resolve().as_posix()}'\n" for s in segments), encoding="utf-8")
    try:
        run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
             "-i", str(lst), "-c", "copy", "-movflags", "+faststart", str(out)])
    finally:
        lst.unlink(missing_ok=True)
    total = sum(probe(s)[2] for s in segments)
    got = probe(out)[2]
    if abs(got - total) > 0.2:
        out.unlink(missing_ok=True)
        raise Fail(f"拼接后时长 {got:.2f}s 与切片合计 {total:.2f}s 不一致，已删除拼接文件。")
    return out


def resolve_video(folder, meta):
    if meta.get("video"):
        v = (folder / meta["video"]).resolve()
        if not v.is_file():
            raise Fail(f"找不到视频：{v}")
        return v, "yaml 指定"
    name, segs = find_segments(folder)
    if not segs:
        raise Fail("没找到横版视频：既没有 *_横版_原画质_第N段.mp4，yaml 里也没写 video。")
    if len(segs) == 1:
        return segs[0], "单段切片"
    out = folder / f"{name}_横版_B站投稿.mp4"
    if out.exists() and out.stat().st_mtime >= max(s.stat().st_mtime for s in segs):
        return out, f"复用已拼好的整片（{len(segs)} 段）"
    print(f"· 正在无损拼接 {len(segs)} 段横版切片 …")
    return concat(segs, out), f"由 {len(segs)} 段切片无损拼接"


# ---------- 元数据 ----------

DEFAULT_HOUR = 19  # B站晚高峰 18:00–21:00，默认定时到 19:00（账号主人 2026-12-05 要求）


def default_dtime():
    """最近一个离现在至少 2 小时 5 分的 19:00。"""
    now = dt.datetime.now(TZ)
    t = now.replace(hour=DEFAULT_HOUR, minute=0, second=0, microsecond=0)
    while t < now + dt.timedelta(hours=2, minutes=5):
        t += dt.timedelta(days=1)
    return t


def parse_dtime(value):
    # 不写 dtime：自动定时到最近的 19:00；写 now / false：审核通过后立即发布
    if value is None or (isinstance(value, str) and not value.strip()):
        return default_dtime()
    if value is False or str(value).strip().lower() in ("now", "立即", "立即发布"):
        return None
    if isinstance(value, dt.datetime):
        t = value if value.tzinfo else value.replace(tzinfo=TZ)
    else:
        try:
            t = dt.datetime.strptime(str(value).strip(), "%Y-%m-%d %H:%M").replace(tzinfo=TZ)
        except ValueError:
            raise Fail(f"定时发布 dtime 格式应为 \"2026-12-06 19:00\"，现在是：{value}")
    now = dt.datetime.now(TZ)
    if t < now + dt.timedelta(hours=2, minutes=5):
        raise Fail(f"定时发布至少要在 2 小时后（现在 {now:%m-%d %H:%M}，设的是 {t:%m-%d %H:%M}）。")
    if t > now + dt.timedelta(days=15):
        raise Fail("定时发布最多只能设在 15 天内。")
    return t


def check_meta(meta, folder):
    errs, warns = [], []

    title = str(meta.get("title") or "").strip()
    if not title:
        errs.append("title 不能为空")
    elif len(title) > TITLE_MAX:
        errs.append(f"标题 {len(title)} 字，超过 {TITLE_MAX} 字")

    tags = meta.get("tags") or []
    if isinstance(tags, str):
        tags = [t for t in re.split(r"[,，]", tags)]
    tags = [str(t).strip().lstrip("#") for t in tags if str(t).strip()]
    if not tags:
        errs.append("tags 至少要有 1 个")
    if len(tags) > TAG_MAX_COUNT:
        errs.append(f"标签 {len(tags)} 个，最多 {TAG_MAX_COUNT} 个")
    for t in tags:
        if len(t) > TAG_MAX_LEN:
            errs.append(f"标签「{t}」超过 {TAG_MAX_LEN} 字")
    if len(set(tags)) != len(tags):
        warns.append("标签有重复")

    desc = str(meta.get("desc") or "").rstrip()
    if len(desc) > DESC_MAX:
        errs.append(f"简介 {len(desc)} 字，超过 {DESC_MAX} 字")

    cover = None
    if meta.get("cover"):
        cover = (folder / meta["cover"]).resolve()
        if not cover.is_file():
            errs.append(f"找不到封面：{cover}")
        elif cover.stat().st_size > 5 * 1024 * 1024:
            warns.append(f"封面 {cover.stat().st_size/1048576:.1f} MiB，偏大，B站可能拒收，建议压到 2 MiB 以内")
    else:
        warns.append("没设封面，B站会自动截帧当封面")

    extra = meta.get("extra_fields")
    has_stmt = isinstance(extra, dict) and extra.get("creation_statement")
    if not has_stmt and meta.get("platform_ai_declared") is not True:
        warns.append("未写入 extra_fields.creation_statement。平台声明以创作中心为准，简介文字不能代替平台声明。")

    if extra is not None and not isinstance(extra, dict):
        errs.append("extra_fields 必须是键值对（会原样传给 biliup --extra-fields）")

    tid = int(meta.get("tid") or 201)
    copyright_ = int(meta.get("copyright") or 1)
    if copyright_ == 2 and not meta.get("source"):
        errs.append("转载（copyright: 2）必须写 source")

    return dict(
        title=title, tags=tags, desc=desc, cover=cover, tid=tid,
        copyright=copyright_, source=str(meta.get("source") or ""),
        dynamic=str(meta.get("dynamic") or ""), dtime=parse_dtime(meta.get("dtime")),
        extra=extra if isinstance(extra, dict) and extra else None,
    ), errs, warns


# ---------- 投稿 ----------

def build_cmd(biliup, cookie, video, m, line):
    cmd = [biliup, "-u", str(cookie), "upload"]
    if m["extra"] and "creation_statement" in m["extra"]:
        # 创作声明由 Web v3 投稿接口处理；biliup v1.3.8 默认 App，不能保证标注生效。
        cmd += ["--submit", "web"]
    if line:
        cmd += ["--line", line]
    cmd += [
        "--copyright", str(m["copyright"]),
        "--tid", str(m["tid"]),
        "--title", m["title"],
        "--tag", ",".join(m["tags"]),
        "--desc", m["desc"],
    ]
    if m["cover"]:
        cmd += ["--cover", str(m["cover"])]
    if m["source"]:
        cmd += ["--source", m["source"]]
    if m["dynamic"]:
        cmd += ["--dynamic", m["dynamic"]]
    if m["dtime"]:
        cmd += ["--dtime", str(int(m["dtime"].timestamp()))]
    if m["extra"]:
        cmd += ["--extra-fields", json.dumps(m["extra"], ensure_ascii=False)]
    cmd.append(str(video))
    return cmd


def upload(cmd):
    """边上传边把 biliup 的输出原样打出来，同时从中找 BV 号。"""
    bvid, tail = None, []
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                            text=True, encoding="utf-8", errors="replace", bufsize=1)
    for line in proc.stdout:
        sys.stdout.write(line)
        sys.stdout.flush()
        tail = (tail + [line])[-40:]
        m = re.search(r"BV[0-9A-Za-z]{10}", line)
        if m:
            bvid = m.group(0)
    code = proc.wait()
    return code, bvid, "".join(tail)


def main():
    for s in (sys.stdout, sys.stderr):  # Windows 控制台默认 GBK，打不出 ✓ ━ 这类字符
        try:
            s.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
    ap =argparse.ArgumentParser(description="话个明白 · B站自动投稿（基于 biliup）")
    ap.add_argument("folder", help="本期文件夹（里面有 发布信息.yaml 和横版切片）")
    ap.add_argument("--go", action="store_true", help="正式上传；不加只做预检")
    ap.add_argument("--meta", default="发布信息.yaml", help="发布信息文件名（默认 发布信息.yaml）")
    ap.add_argument("--cookie", default=os.environ.get("BILIUP_COOKIE", str(DEFAULT_COOKIE)),
                    help=f"biliup 登录文件（默认 {DEFAULT_COOKIE}，也可用环境变量 BILIUP_COOKIE）")
    ap.add_argument("--biliup", default=os.environ.get("BILIUP", "biliup"), help="biliup 可执行文件路径")
    ap.add_argument("--line", default=os.environ.get("BILIUP_LINE"), help="上传线路，如 bda2、ws、qn、tx；不填由 biliup 自选")
    ap.add_argument("--force", action="store_true", help="本期已有投稿记录时仍然再投一次")
    a = ap.parse_args()

    folder = Path(a.folder).expanduser().resolve()
    try:
        if not folder.is_dir():
            raise Fail(f"文件夹不存在：{folder}")
        meta_path = folder / a.meta
        if not meta_path.is_file():
            raise Fail(f"找不到 {meta_path.name}，请把发布信息放进本期文件夹。")
        meta = yaml.safe_load(meta_path.read_text(encoding="utf-8")) or {}

        record_path = folder / RECORD_NAME
        if record_path.exists() and not a.force:
            rec = json.loads(record_path.read_text(encoding="utf-8"))
            raise Fail(f"这期已经投过了（{rec.get('bvid') or '未取到BV号'}，{rec.get('time')}）。确认要重投请加 --force。")

        need("ffmpeg", "请安装 ffmpeg 并加入 PATH。")
        need("ffprobe", "请安装 ffmpeg 并加入 PATH。")
        biliup = need(a.biliup, "请从 https://github.com/biliup/biliup/releases 下载，或用 --biliup 指定路径。")

        m, errs, warns = check_meta(meta, folder)
        try:
            sys.path.insert(0, str(Path(__file__).resolve().parent / "tools"))
            from preflight_publish import run_preflight
            pref = run_preflight("bilibili", folder, a.meta)
            errs.extend(pref.errors)
            warns.extend(pref.warnings)
        except Exception as e:
            warns.append(f"统一预检未能运行：{e}")
        video, how = resolve_video(folder, meta)
        w, h, dur = probe(video)
        if (w, h) != (1920, 1080):
            msg = f"视频是 {w}×{h}，不是横版 1920×1080"
            (errs if h > w else warns).append(msg + ("，看起来是竖版，B站请投横版" if h > w else ""))

        cookie = Path(a.cookie).expanduser()
        if not cookie.is_file():
            errs.append(f"找不到登录文件 {cookie}，先运行：{a.biliup} -u \"{cookie}\" login")

        print("━━━━ 投稿预检 ━━━━")
        print(f"视频   {video.name}（{how}，{w}×{h}，{int(dur//60)}分{dur%60:04.1f}秒，{video.stat().st_size/1048576:.0f} MiB）")
        print(f"标题   {m['title']}（{len(m['title'])}/{TITLE_MAX}）")
        print(f"分区   tid={m['tid']}　{'自制' if m['copyright']==1 else '转载'}")
        print(f"标签   {' / '.join(m['tags'])}（{len(m['tags'])}/{TAG_MAX_COUNT}）")
        print(f"封面   {m['cover'].name if m['cover'] else '（无）'}")
        print(f"简介   {len(m['desc'])} 字")
        if m["extra"] and "creation_statement" in m["extra"]:
            print(f"创作声明 {json.dumps(m['extra']['creation_statement'], ensure_ascii=False)}（Web v3）")
        print(f"发布   {'定时 ' + m['dtime'].strftime('%Y-%m-%d %H:%M') if m['dtime'] else '审核通过后立即发布'}")
        for x in warns:
            print(f"⚠ {x}")
        for x in errs:
            print(f"✗ {x}")
        if errs:
            raise Fail("预检没通过，改好再来。")

        cmd = build_cmd(biliup, cookie, video, m, a.line)
        if not a.go:
            print("\n预检通过。确认无误后加 --go 正式投稿。")
            return 0

        print("\n━━━━ 开始上传 ━━━━")
        code, bvid, tail = upload(cmd)
        if code != 0 or (bvid is None and re.search(r"error|失败|\"code\":\s*-?[1-9]", tail, re.I)):
            print(f"\n✗ 投稿失败。常见原因：登录过期（运行 {a.biliup} -u \"{cookie}\" renew，不行就重新 login）、触发风控、标题或简介含敏感词。")
            print("  注意：失败也可能发生在稿件已提交之后，重投前先去创作中心确认一下，避免重复投稿。")
            return 1

        record = {
            "time": dt.datetime.now(TZ).strftime("%Y-%m-%d %H:%M:%S"),
            "bvid": bvid, "title": m["title"], "video": video.name,
            "dtime": m["dtime"].strftime("%Y-%m-%d %H:%M") if m["dtime"] else None,
        }
        record_path.write_text(json.dumps(record, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"\n✓ 投稿完成{('：https://www.bilibili.com/video/' + bvid) if bvid else '（没从输出里取到 BV 号，去创作中心看一下）'}")
        print("  稿件要过审核才会公开，审核结果在创作中心查看。")
        return 0

    except Fail as e:
        print(f"✗ {e}")
        return 1
    except subprocess.CalledProcessError as e:
        print(f"✗ 命令失败：{' '.join(map(str, e.cmd))}\n{e.stderr}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
