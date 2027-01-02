#!/usr/bin/env python3
"""抖音自动发布脚本（在主人自己的电脑上运行）。

流程和视频号那套一样：
1. 制作任务在主人说「发」以后，把成片、封面和 publish.yaml 推到某个分支的
   release/douyin-<期数>-<名字>/ 目录。
2. 本脚本每 5 分钟运行一次（Windows 任务计划程序），发现新目录就建一个
   tag 为 douyin-<期数>-<名字> 的 prerelease Release，记一行「待发布」。
3. 对每个 prerelease 的 douyin-* Release：下载文件，打开抖音创作者中心
   （有界面的浏览器，登录状态存在本机），填标题、简介、话题、封面、合集、
   定时时间（publish.yaml 里 ai_declaration: true 时才选「内容由AI生成」声明），点「发布」。
4. 结果写回 Release 正文；成功后把 Release 改成正式版（非 prerelease）。

页面操作参考了 MIT 许可的 social-auto-upload（github.com/dreammis/social-auto-upload）
里抖音上传器的选择器写法。

用法：
  python douyin_publish.py --check                 只读：检查令牌、列出待发布
  python douyin_publish.py --login                 打开浏览器扫码登录，登录后关闭
  python douyin_publish.py --dry-run --local sample   用自带样片把表单填好，不点发布
  python douyin_publish.py --dry-run --tag douyin-001-xxx  用某个 Release 填表，不点发布
  python douyin_publish.py --once                  定时任务用：建 Release + 发布到点的期
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import logging
import os
import re
import socket
import sys
import time
import urllib.parse
from pathlib import Path

import requests
import yaml

try:
    from zoneinfo import ZoneInfo
    TZ = ZoneInfo("Asia/Shanghai")
except Exception:  # Windows 没装 tzdata 时退回固定 +8
    TZ = dt.timezone(dt.timedelta(hours=8))

HERE = Path(__file__).resolve().parent
UPLOAD_URL = "https://creator.douyin.com/creator-micro/content/upload"
MANAGE_URL_GLOB = "**/creator-micro/content/manage**"
TAG_RE = re.compile(r"^douyin-\d{3}-[a-z0-9][a-z0-9-]*$")
MAX_FAILS = 3
SCHEDULE_MIN = dt.timedelta(hours=2, minutes=10)   # 抖音定时最早 2 小时后，留 10 分钟余量
SCHEDULE_MAX = dt.timedelta(days=14)
WAIT_HUMAN = 600   # 扫码 / 短信验证最多等 10 分钟

log = logging.getLogger("douyin")


# ───────────────────────── 配置 ─────────────────────────

def load_env() -> dict:
    """读 .env（脚本同目录，或 DOUYIN_HOME 目录），环境变量优先。"""
    home = Path(os.environ.get("DOUYIN_HOME", HERE))
    env = {}
    f = home / ".env"
    if f.exists():
        for line in f.read_text(encoding="utf-8-sig").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    for k in ("GITHUB_TOKEN", "GITHUB_REPO", "MACHINE_NAME", "BROWSER_CHANNEL", "PROFILE_DIR", "HEADLESS"):
        if os.environ.get(k):
            env[k] = os.environ[k]
    env.setdefault("GITHUB_REPO", "haut201816040115/huagemingbai-publish")
    env.setdefault("MACHINE_NAME", os.environ.get("COMPUTERNAME") or socket.gethostname())
    env.setdefault("PROFILE_DIR", str(home / "profile"))
    env["HOME"] = str(home)
    return env


def setup_logging(home: Path) -> Path:
    logs = home / "logs"
    logs.mkdir(parents=True, exist_ok=True)
    fmt = logging.Formatter("%(asctime)s %(levelname)s %(message)s")
    fh = logging.FileHandler(logs / "douyin.log", encoding="utf-8")
    fh.setFormatter(fmt)
    log.setLevel(logging.INFO)
    log.addHandler(fh)
    if sys.stdout is not None:   # 任务计划用 pythonw 运行时没有控制台
        try:
            sys.stdout.reconfigure(encoding="utf-8")
        except Exception:
            pass
        sh = logging.StreamHandler(sys.stdout)
        sh.setFormatter(fmt)
        log.addHandler(sh)
    return logs


def now() -> dt.datetime:
    return dt.datetime.now(TZ)


def stamp() -> str:
    return now().strftime("%Y-%m-%d %H:%M:%S")


# ───────────────────────── GitHub ─────────────────────────

class GitHub:
    def __init__(self, token: str, repo: str):
        if not token:
            raise SystemExit(".env 里没有 GITHUB_TOKEN")
        self.repo = repo
        self.s = requests.Session()
        self.s.headers.update({
            "Authorization": f"Bearer {token}",
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "douyin-publisher",
        })

    def _url(self, path: str) -> str:
        return f"https://api.github.com/repos/{self.repo}/{path}"

    def get(self, path: str, **kw):
        r = self.s.get(self._url(path), timeout=60, **kw)
        r.raise_for_status()
        return r

    def branches(self) -> list[str]:
        out, page = [], 1
        while True:
            items = self.get(f"branches?per_page=100&page={page}").json()
            out += [b["name"] for b in items]
            if len(items) < 100:
                return out
            page += 1

    def list_dir(self, path: str, ref: str) -> list[dict]:
        r = self.s.get(self._url(f"contents/{urllib.parse.quote(path)}"),
                       params={"ref": ref}, timeout=60)
        if r.status_code == 404:
            return []
        r.raise_for_status()
        data = r.json()
        return data if isinstance(data, list) else []

    def download(self, path: str, ref: str, dest: Path) -> None:
        r = self.s.get(self._url(f"contents/{urllib.parse.quote(path)}"),
                       params={"ref": ref}, timeout=600, stream=True,
                       headers={"Accept": "application/vnd.github.raw"})
        r.raise_for_status()
        dest.parent.mkdir(parents=True, exist_ok=True)
        with open(dest, "wb") as f:
            for chunk in r.iter_content(1 << 20):
                f.write(chunk)

    def releases(self) -> list[dict]:
        out, page = [], 1
        while True:
            items = self.get(f"releases?per_page=100&page={page}").json()
            out += items
            if len(items) < 100 or page >= 5:
                return out
            page += 1

    def release(self, tag: str) -> dict | None:
        r = self.s.get(self._url(f"releases/tags/{tag}"), timeout=60)
        if r.status_code == 404:
            return None
        r.raise_for_status()
        return r.json()

    def tag_exists(self, tag: str) -> bool:
        r = self.s.get(self._url(f"git/ref/tags/{tag}"), timeout=60)
        return r.status_code == 200

    def create_release(self, tag: str, branch: str, body: str) -> dict:
        r = self.s.post(self._url("releases"), timeout=60, json={
            "tag_name": tag, "target_commitish": branch, "name": tag,
            "body": body, "prerelease": True, "draft": False,
        })
        r.raise_for_status()
        return r.json()

    def check(self) -> None:
        r = self.s.get(f"https://api.github.com/repos/{self.repo}", timeout=60)
        r.raise_for_status()

    def append_once(self, rel_id: int, line: str) -> None:
        """同一种提示（比如「需要扫码登录」）连续出现时只记一次。"""
        cur = self.get(f"releases/{rel_id}").json().get("body") or ""
        last = cur.strip().splitlines()[-1:] or [""]
        if last[0].split(" | ")[0] != line.split(" | ")[0]:
            self.append(rel_id, line)

    def append(self, rel_id: int, line: str, **fields) -> None:
        """在 Release 正文末尾追加一行（先取最新正文，避免覆盖别人的写入）。"""
        cur = self.get(f"releases/{rel_id}").json().get("body") or ""
        body = (cur.rstrip("\n") + "\n" + line).lstrip("\n")
        r = self.s.patch(self._url(f"releases/{rel_id}"), json={"body": body, **fields}, timeout=60)
        r.raise_for_status()


# ───────────────────────── 本机状态 ─────────────────────────

class State:
    """state.json：记录点过「发布」的 tag，防止崩溃后重复发。"""

    def __init__(self, home: Path):
        self.f = home / "state.json"
        self.d = json.loads(self.f.read_text(encoding="utf-8")) if self.f.exists() else {}

    def get(self, tag: str) -> str | None:
        return self.d.get(tag, {}).get("status")

    def set(self, tag: str, status: str) -> None:
        self.d[tag] = {"status": status, "at": stamp()}
        self.f.write_text(json.dumps(self.d, ensure_ascii=False, indent=2), encoding="utf-8")


class Lock:
    def __init__(self, home: Path):
        self.f = home / "run.lock"

    def __enter__(self):
        if self.f.exists() and time.time() - self.f.stat().st_mtime < 3 * 3600:
            log.info("上一次运行还没结束（run.lock），本次跳过")
            raise SystemExit(0)
        self.f.write_text(str(os.getpid()))
        return self

    def __exit__(self, *a):
        try:
            self.f.unlink()
        except FileNotFoundError:
            pass


# ───────────────────────── 一期的发布信息 ─────────────────────────

class Job:
    def __init__(self, folder: Path, tag: str = "local"):
        self.folder, self.tag = folder, tag
        meta = yaml.safe_load((folder / "publish.yaml").read_text(encoding="utf-8")) or {}
        self.meta = meta
        self.title = str(meta.get("title") or "").strip()
        self.description = str(meta.get("description") or "").strip()
        topics = meta.get("topics") or []
        if isinstance(topics, str):
            topics = re.split(r"[\s,，#]+", topics)
        self.topics = [t.strip().lstrip("#") for t in topics if t and t.strip().lstrip("#")]
        self.video = folder / str(meta.get("video") or "video.mp4")
        cv = meta.get("cover_vertical") or meta.get("cover")
        ch = meta.get("cover_horizontal")
        self.cover_v = folder / cv if cv else None
        self.cover_h = folder / ch if ch else None
        self.collection = str(meta.get("collection") or "").strip()
        raw_ai = meta.get("ai_declaration", False)   # 默认不声明，主人确认维持现状
        if not isinstance(raw_ai, bool):
            raise ValueError(f"ai_declaration 必须是布尔值，现在是 {type(raw_ai).__name__}: {raw_ai!r}")
        self.ai = raw_ai
        self.declaration = "内容由AI生成" if self.ai else ""
        pt = str(meta.get("publish_time") or "").strip()
        self.publish_time = (dt.datetime.strptime(pt, "%Y-%m-%d %H:%M").replace(tzinfo=TZ)
                             if pt and pt.lower() != "now" else None)

    def problems(self) -> list[str]:
        p = []
        if not self.title:
            p.append("publish.yaml 没有 title")
        if len(self.title) > 30:
            p.append(f"标题 {len(self.title)} 字，抖音最多 30 字")
        if not self.video.exists():
            p.append(f"找不到视频 {self.video.name}")
        for c in (self.cover_v, self.cover_h):
            if c and not c.exists():
                p.append(f"找不到封面 {c.name}")
        if self.publish_time and self.publish_time - now() > SCHEDULE_MAX + dt.timedelta(days=30):
            p.append("publish_time 太远，请检查年份")
        if "ai_declaration" in self.meta and not isinstance(self.meta.get("ai_declaration"), bool):
            p.append("ai_declaration 必须是布尔值")
        return p

    def plan(self) -> tuple[str, dt.datetime | None]:
        """返回 ('now'|'schedule'|'wait', 时间)。
        抖音只能定时到 2 小时后至 14 天内：不到 2 小时的就等到点再立即发，太远的先等。"""
        if not self.publish_time:
            return "now", None
        delta = self.publish_time - now()
        if delta <= dt.timedelta(0):
            return "now", None
        if delta < SCHEDULE_MIN:
            return "wait", self.publish_time
        if delta > SCHEDULE_MAX:
            return "wait", self.publish_time
        return "schedule", self.publish_time


# ───────────────────────── 浏览器操作 ─────────────────────────

class NeedHuman(Exception):
    """需要主人在电脑前操作（扫码、短信验证）且超时。"""


def open_browser(pw, env: dict):
    kw = dict(
        user_data_dir=env["PROFILE_DIR"],
        # 默认有界面（扫码、看进度方便，也更不容易被抖音风控）。
        # Linux 云电脑没有桌面时可以在 .env 里写 HEADLESS=1，扫码改看 logs/login-qr.png。
        headless=str(env.get("HEADLESS", "")).lower() in ("1", "true", "yes"),
        locale="zh-CN",
        timezone_id="Asia/Shanghai",
        viewport={"width": 1440, "height": 900},
        args=["--disable-blink-features=AutomationControlled"],
    )
    if env.get("BROWSER_CHANNEL"):
        kw["channel"] = env["BROWSER_CHANNEL"]   # 例如 chrome / msedge，用本机已装的浏览器
    ctx = pw.chromium.launch_persistent_context(**kw)
    ctx.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>undefined})")
    page = ctx.pages[0] if ctx.pages else ctx.new_page()
    page.set_default_timeout(20000)
    return ctx, page


def is_login_page(page) -> bool:
    if "login" in page.url or "passport" in page.url:
        return True
    for t in ("扫码登录", "手机号登录", "验证码登录"):
        try:
            if page.get_by_text(t, exact=True).first.is_visible(timeout=500):
                return True
        except Exception:
            pass
    return False


def upload_input(page):
    for sel in ("input.upload-btn-input",
                "div[class^='container'] input[accept]",
                "div[class^='container'] input[type='file']",
                "input[type='file'][accept*='video']"):
        loc = page.locator(sel).first
        try:
            if loc.count():
                return loc
        except Exception:
            pass
    return None


QR_SHOT: Path | None = None   # 扫码时的页面截图，main() 里设成 logs/login-qr.png


def save_qr(page) -> None:
    """把登录页截图存下来，没有桌面或远程看不到窗口时，把这张图给主人扫。"""
    if not QR_SHOT:
        return
    try:
        tab = page.get_by_text("扫码登录", exact=True).first
        if tab.count() and tab.is_visible():
            tab.click(timeout=3000)
            page.wait_for_timeout(1500)
        page.screenshot(path=str(QR_SHOT))
    except Exception:
        pass


def ensure_login(page, on_need=None) -> None:
    """打开上传页；没登录就等主人扫码，最多 10 分钟。"""
    page.goto(UPLOAD_URL, wait_until="domcontentloaded", timeout=90000)
    page.wait_for_timeout(4000)
    if upload_input(page) and not is_login_page(page):
        return
    save_qr(page)
    log.warning("需要扫码登录：请在浏览器窗口里用抖音 App 扫码，或扫截图 %s", QR_SHOT)
    if on_need:
        on_need("需要扫码登录")
    deadline = time.time() + WAIT_HUMAN
    last_shot = time.time()
    while time.time() < deadline:
        page.wait_for_timeout(3000)
        if time.time() - last_shot > 20 and is_login_page(page):
            save_qr(page)   # 二维码会过期刷新，截图跟着更新
            last_shot = time.time()
        if "creator.douyin.com/creator-micro" in page.url and not is_login_page(page):
            page.goto(UPLOAD_URL, wait_until="domcontentloaded", timeout=90000)
            page.wait_for_timeout(4000)
            if upload_input(page):
                log.info("登录成功")
                return
    raise NeedHuman("10 分钟内没有完成扫码登录")


def clear_overlays(page) -> None:
    try:
        page.keyboard.press("Escape")
    except Exception:
        pass
    page.evaluate("""() => {
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        document.querySelectorAll('.shepherd-element,.shepherd-modal-overlay-container').forEach(e=>e.remove());
        document.querySelectorAll('[class*="mention-wrapper"]').forEach(e=>{const p=e.closest('.semi-portal');(p||e).remove();});
        document.querySelectorAll('.semi-portal').forEach(e=>{ if(!e.querySelector('.semi-modal, .semi-modal-content')) e.remove(); });
    }""")
    page.wait_for_timeout(400)


def check_verify(page, on_need=None) -> None:
    """抖音有时弹短信/身份验证。脚本不填验证码，交给主人在窗口里完成。"""
    sel = 'input[placeholder*="验证码"], input[placeholder*="短信"]'
    try:
        if not (page.locator(sel).first.is_visible(timeout=500)
                or page.get_by_text("身份验证").first.is_visible(timeout=500)):
            return
    except Exception:
        return
    log.warning("抖音要求身份验证：请在浏览器窗口里按提示完成（脚本不会代填验证码）")
    if on_need:
        on_need("需要短信验证")
    deadline = time.time() + WAIT_HUMAN
    while time.time() < deadline:
        page.wait_for_timeout(3000)
        try:
            if not page.locator(sel).first.is_visible(timeout=500):
                return
        except Exception:
            return
    raise NeedHuman("10 分钟内没有完成身份验证")


def wait_publish_page(page) -> None:
    deadline = time.time() + 180
    while time.time() < deadline:
        if "/content/publish" in page.url or "/content/post/video" in page.url:
            return
        page.wait_for_timeout(1000)
    raise RuntimeError("上传视频后 3 分钟没进入发布页")


def wait_uploaded(page) -> None:
    deadline = time.time() + 30 * 60
    retried = 0
    while time.time() < deadline:
        if page.locator('[class^="long-card"] div:has-text("重新上传")').count() \
                or page.get_by_text("重新上传").count():
            log.info("视频上传完成")
            return
        if page.locator('div.progress-div > div:has-text("上传失败")').count():
            if retried >= 2:
                raise RuntimeError("视频上传失败（重试 2 次）")
            retried += 1
            log.warning("上传失败，重试")
            page.locator('div.progress-div [class^="upload-btn-input"]').set_input_files(str(JOB.video))
        page.wait_for_timeout(2000)
    raise RuntimeError("视频 30 分钟没传完")


def fill_text(page, job: Job) -> None:
    title = page.locator('input[placeholder*="填写作品标题"]').first
    title.wait_for(state="visible", timeout=120000)
    title.fill(job.title[:30])
    ed = page.locator('div.zone-container[contenteditable="true"]').first
    ed.wait_for(state="visible", timeout=120000)
    ed.click()
    page.keyboard.press("Control+KeyA")
    page.keyboard.press("Delete")
    if job.description:
        page.keyboard.type(job.description)
    for t in job.topics:
        page.keyboard.type(" #" + t)
        page.wait_for_timeout(800)
        page.keyboard.press("Space")
    clear_overlays(page)
    log.info("标题、简介、%d 个话题已填", len(job.topics))


def set_declaration(page, text: str) -> None:
    clear_overlays(page)
    entry = None
    for t in ("请选择自主声明", "请选择声明类型", "添加自主声明", "自主声明", "作品声明"):
        c = page.get_by_text(t).first
        if c.count():
            entry = c
            break
    if entry is None:
        raise RuntimeError("找不到「自主声明」入口")
    entry.scroll_into_view_if_needed()
    entry.click()
    page.wait_for_timeout(1200)
    dialog = page.locator(".semi-modal-content").filter(has_text="声明").first
    dialog.wait_for(state="visible", timeout=8000)
    opt = dialog.locator("label.semi-radio").filter(has_text=text).first
    if opt.count():
        opt.click()
    else:
        dialog.get_by_text(text, exact=True).first.click(force=True)
    page.wait_for_timeout(400)
    btn = dialog.get_by_role("button", name="确定").first
    btn.click()
    try:
        dialog.wait_for(state="hidden", timeout=6000)
    except Exception:
        pass
    if not page.get_by_text(text).count():
        raise RuntimeError(f"声明「{text}」没有选上")
    log.info("已选声明：%s", text)


def set_collection(page, name: str) -> None:
    clear_overlays(page)
    trig = page.locator('[class*="select-collection-"]').first
    if not trig.count():
        log.warning("没找到「添加合集」，跳过合集")
        return
    trig.locator(".semi-select-selection").click()
    page.wait_for_timeout(800)
    opt = page.locator(".semi-select-option").filter(has_text=name).first
    if not opt.count():
        page.keyboard.press("Escape")
        raise RuntimeError(f"抖音里还没有合集「{name}」，已停止发布。请先在抖音 App 里建好同名合集。")
    opt.click()
    log.info("已加入合集：%s", name)


def set_covers(page, job: Job) -> None:
    if not job.cover_v and not job.cover_h:
        return
    clear_overlays(page)
    modal_sel = "div.dy-creator-content-modal"
    area = page.locator('[class*="cover-"]').filter(has=page.locator("img")).first
    if not area.count():
        area = page.locator('[class*="cover"]').first
    opened = False
    for _ in range(5):
        try:
            area.hover(force=True)
        except Exception:
            pass
        page.wait_for_timeout(600)
        trig = area
        for t in ("编辑封面", "选择封面", "设置封面"):
            c = page.get_by_text(t, exact=True).first
            if c.count() and c.is_visible():
                trig = c
                break
        try:
            trig.click(timeout=5000)
        except Exception:
            pass
        try:
            page.wait_for_selector(modal_sel, timeout=5000)
            opened = True
            break
        except Exception:
            continue
    if not opened:
        raise RuntimeError("封面弹窗打不开")
    modal = page.locator(modal_sel).first
    page.wait_for_timeout(1500)

    def up(tab: str, f: Path):
        try:
            modal.get_by_text(tab, exact=True).first.click(timeout=3000)
            page.wait_for_timeout(800)
        except Exception:
            pass
        inp = modal.locator('.semi-upload:has(.semi-upload-drag-area-main-text) input.semi-upload-hidden-input').first
        if not inp.count():
            inp = modal.locator("input.semi-upload-hidden-input").last
        inp.set_input_files(str(f))
        page.wait_for_timeout(3000)
        log.info("%s已上传：%s", tab, f.name)

    if job.cover_v:
        up("设置竖封面", job.cover_v)
    if job.cover_h:
        try:
            up("设置横封面", job.cover_h)
        except Exception as e:
            log.warning("横封面没设上（抖音会从竖封面自动裁）：%s", e)

    for _ in range(30):
        b = modal.get_by_role("button", name="完成", exact=True).first
        if b.count() and "disabled" not in (b.get_attribute("class") or ""):
            break
        page.wait_for_timeout(500)
    for _ in range(4):
        b = modal.get_by_role("button", name="完成", exact=True).first
        if b.count():
            try:
                b.click(timeout=4000)
            except Exception:
                pass
        page.wait_for_timeout(1500)
        for c in ("确定", "确认", "仍然完成", "继续"):
            cb = page.locator(".semi-modal-content").get_by_role("button", name=c, exact=True).first
            if cb.count() and cb.is_visible():
                cb.click()
                page.wait_for_timeout(1200)
                break
        if not page.locator(modal_sel).count():
            log.info("封面设置完成")
            return
    raise RuntimeError("封面弹窗关不掉")


def set_schedule(page, when: dt.datetime) -> None:
    clear_overlays(page)
    page.locator("[class^='radio']:has-text('定时发布')").first.click()
    page.wait_for_timeout(1000)
    page.locator('.semi-input[placeholder="日期和时间"]').first.click()
    page.keyboard.press("Control+KeyA")
    page.keyboard.type(when.strftime("%Y-%m-%d %H:%M"))
    page.keyboard.press("Enter")
    page.wait_for_timeout(1000)
    val = page.locator('.semi-input[placeholder="日期和时间"]').first.input_value()
    if when.strftime("%Y-%m-%d %H:%M") not in val:
        raise RuntimeError(f"定时时间没填对（页面显示 {val!r}）")
    log.info("已设定时发布：%s", val)


def verify_form(page, job: Job, mode: str) -> list[str]:
    """点发布前再核对一遍。"""
    bad = []
    t = page.locator('input[placeholder*="填写作品标题"]').first.input_value()
    if t != job.title[:30]:
        bad.append(f"标题不一致：{t!r}")
    if job.declaration and not page.get_by_text(job.declaration).count():
        bad.append("AI 声明没显示")
    if job.collection:
        try:
            shown = page.locator('[class*="select-collection-"]').first.inner_text(timeout=2000)
        except Exception:
            shown = ""
        if job.collection not in (shown or ""):
            bad.append(f"合集未选上：期望「{job.collection}」，页面为 {shown!r}")
    if mode == "schedule":
        v = page.locator('.semi-input[placeholder="日期和时间"]').first.input_value()
        if job.publish_time.strftime("%Y-%m-%d %H:%M") not in v:
            bad.append(f"定时时间不对：{v!r}")
    return bad


def fill_all(page, job: Job, mode: str, on_need=None) -> None:
    global JOB
    JOB = job
    ensure_login(page, on_need)
    check_verify(page, on_need)
    inp = upload_input(page)
    if inp is None:
        raise RuntimeError("上传页找不到选择视频的入口")
    inp.set_input_files(str(job.video))
    log.info("开始上传 %s", job.video.name)
    wait_publish_page(page)
    page.wait_for_timeout(1500)
    fill_text(page, job)
    wait_uploaded(page)
    if job.declaration:
        set_declaration(page, job.declaration)
    if job.collection:
        set_collection(page, job.collection)
    set_covers(page, job)
    if mode == "schedule":
        set_schedule(page, job.publish_time)
    check_verify(page, on_need)


def click_publish(page, on_need=None) -> None:
    deadline = time.time() + 120
    while time.time() < deadline:
        clear_overlays(page)
        check_verify(page, on_need)
        if page.get_by_text("请设置封面后再发布").first.is_visible():
            rc = page.locator('[class^="recommendCover-"]').first
            if rc.count():
                rc.click()
                page.wait_for_timeout(1000)
                ok = page.get_by_role("button", name="确定")
                if ok.count():
                    ok.first.click()
        btn = page.get_by_role("button", name="发布", exact=True)
        if btn.count():
            btn.first.click()
        try:
            page.wait_for_url(MANAGE_URL_GLOB, timeout=8000)
            return
        except Exception:
            pass
    raise RuntimeError("点「发布」后 2 分钟没跳到作品管理页")


# ───────────────────────── 主流程 ─────────────────────────

def fetch_job(gh: GitHub, tag: str, home: Path) -> Job:
    folder = f"release/{tag}"
    dest = home / "downloads" / tag
    files = gh.list_dir(folder, tag)
    if not files:
        raise RuntimeError(f"tag {tag} 里没有 {folder}/ 目录")
    for f in files:
        if f.get("type") == "file":
            gh.download(f["path"], tag, dest / f["name"])
    return Job(dest, tag)


def discover(gh: GitHub, machine: str) -> None:
    """扫描各分支的 release/douyin-*/ 目录，没有 Release 的就建一个 prerelease。"""
    for br in gh.branches():
        for d in gh.list_dir("release", br):
            name = d.get("name", "")
            if d.get("type") != "dir" or not name.startswith("douyin-"):
                continue
            if not TAG_RE.match(name):
                log.warning("目录名不合规（要 douyin-三位数字-英文名）：%s/%s", br, name)
                continue
            if gh.release(name) or gh.tag_exists(name):
                continue
            if not any(x["name"] == "publish.yaml" for x in gh.list_dir(f"release/{name}", br)):
                continue
            gh.create_release(name, br, f"待发布 | {stamp()} | {machine}\n分支 {br}")
            log.info("新建 Release %s（分支 %s）", name, br)


def process(gh: GitHub, env: dict, state: State, only_tag: str | None = None) -> None:
    machine, home = env["MACHINE_NAME"], Path(env["HOME"])
    pending = [r for r in gh.releases()
               if r["tag_name"].startswith("douyin-") and r.get("prerelease") and not r.get("draft")
               and (only_tag is None or r["tag_name"] == only_tag)]
    pending.sort(key=lambda r: r["tag_name"])
    if not pending:
        log.info("没有待发布的抖音 Release")
        return
    from playwright.sync_api import sync_playwright
    ctx = page = None
    with sync_playwright() as pw:
        try:
            for rel in pending:
                tag, rid, body = rel["tag_name"], rel["id"], rel.get("body") or ""
                if "已发布 |" in body:
                    continue
                fails = sum(1 for ln in body.splitlines() if ln.startswith("发布失败"))
                if fails >= MAX_FAILS:
                    continue
                if state.get(tag) == "clicked":
                    if "需要人工确认" not in body:
                        gh.append(rid, f"需要人工确认 | {stamp()} | 上次已点发布但没收到结果，请到抖音作品管理里看一下；确认没发出去就删掉本机 state.json 里的 {tag}")
                    continue
                try:
                    job = fetch_job(gh, tag, home)
                    probs = job.problems()
                    if probs:
                        raise RuntimeError("；".join(probs))
                    mode, when = job.plan()
                    if mode == "wait":
                        log.info("%s 定在 %s，现在还不能设定时（抖音只能定 2 小时后到 14 天内），等下次", tag, when)
                        continue
                    if ctx is None:
                        ctx, page = open_browser(pw, env)
                    need = lambda what, rid=rid: gh.append_once(rid, f"{what} | {stamp()} | {machine}")
                    ensure_login(page, need)   # 先确认登录，再记「发布中」
                    gh.append_once(rid, f"发布中 | {stamp()} | {machine}")
                    fill_all(page, job, mode, need)
                    bad = verify_form(page, job, mode)
                    if bad:
                        raise RuntimeError("核对没通过：" + "；".join(bad))
                    state.set(tag, "clicked")
                    click_publish(page, need)
                    state.set(tag, "done")
                    when_txt = f"定时 {job.publish_time:%Y-%m-%d %H:%M}" if mode == "schedule" else "立即发布"
                    gh.append(rid, f"已发布 | {when_txt} | {stamp()} | {machine}", prerelease=False)
                    log.info("%s 发布完成（%s）", tag, when_txt)
                    page.goto("about:blank")
                except NeedHuman as e:
                    # 扫码 / 验证没人处理：不算失败，下次运行再等
                    # 正文最后一行保持「需要扫码登录 / 需要短信验证」，不重复记
                    log.warning("%s 暂停：%s，下次运行再等", tag, e)
                    break
                except Exception as e:
                    shot = home / "logs" / f"{tag}-{now():%Y%m%d-%H%M%S}.png"
                    try:
                        if page:
                            page.screenshot(path=str(shot), full_page=True)
                    except Exception:
                        pass
                    log.exception("%s 发布失败", tag)
                    if state.get(tag) != "clicked":
                        gh.append(rid, f"发布失败 | {stamp()} | {machine} | {str(e)[:300]}")
        finally:
            if ctx:
                ctx.close()


def dry_run(env: dict, job: Job) -> None:
    from playwright.sync_api import sync_playwright
    probs = job.problems()
    if probs:
        raise SystemExit("publish.yaml 有问题：" + "；".join(probs))
    mode, when = job.plan()
    if mode == "wait":
        mode = "schedule" if when and when - now() <= SCHEDULE_MAX else "now"
        log.info("试填：时间不在 2 小时到 14 天内，按 %s 填", mode)
    with sync_playwright() as pw:
        ctx, page = open_browser(pw, env)
        try:
            fill_all(page, job, mode)
            bad = verify_form(page, job, mode)
            shot = Path(env["HOME"]) / "logs" / f"dryrun-{now():%Y%m%d-%H%M%S}.png"
            page.screenshot(path=str(shot), full_page=True)
            print("\n==== 试填完成，没有点「发布」 ====")
            print("标题：", job.title)
            print("话题：", " ".join("#" + t for t in job.topics))
            print("声明：", job.declaration or "不声明")
            print("合集：", job.collection or "不加")
            print("发布：", f"定时 {job.publish_time:%Y-%m-%d %H:%M}" if mode == "schedule" else "立即")
            print("核对：", "全部一致" if not bad else "；".join(bad))
            print("截图：", shot)
            if sys.stdin is not None and sys.stdin.isatty():
                input("请在浏览器里检查，看完按回车关闭窗口（不会发布）……")
            else:   # 由 AI 助手或脚本调用时没有终端：看截图检查，保留窗口 KEEP_OPEN 秒
                page.wait_for_timeout(int(os.environ.get("KEEP_OPEN", "60")) * 1000)
        finally:
            ctx.close()


def main() -> None:
    ap = argparse.ArgumentParser(description="抖音自动发布")
    ap.add_argument("--once", action="store_true", help="建 Release 并发布到点的期（定时任务用）")
    ap.add_argument("--check", action="store_true", help="只读检查令牌和待发布列表")
    ap.add_argument("--login", action="store_true", help="打开浏览器扫码登录")
    ap.add_argument("--dry-run", action="store_true", help="只填表不发布")
    ap.add_argument("--local", help="试填用的本地文件夹（含 publish.yaml）")
    ap.add_argument("--tag", help="只处理这个 tag")
    a = ap.parse_args()

    env = load_env()
    home = Path(env["HOME"])
    setup_logging(home)
    global QR_SHOT
    QR_SHOT = home / "logs" / "login-qr.png"

    if a.login:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            ctx, page = open_browser(pw, env)
            try:
                ensure_login(page)
                print("已登录抖音创作者中心，登录状态保存在", env["PROFILE_DIR"])
                try:
                    QR_SHOT.unlink()
                except FileNotFoundError:
                    pass
            finally:
                ctx.close()
        return

    if a.dry_run and a.local:
        p = Path(a.local)
        dry_run(env, Job(p if p.is_absolute() else (Path.cwd() / p)))
        return

    gh = GitHub(env.get("GITHUB_TOKEN", ""), env["GITHUB_REPO"])

    if a.check:
        gh.check()
        print("令牌能读到仓库", env["GITHUB_REPO"])
        for br in gh.branches():
            for d in gh.list_dir("release", br):
                if d.get("name", "").startswith("douyin-"):
                    print("待建 Release 的目录：", br, d["name"])
        for r in gh.releases():
            if r["tag_name"].startswith("douyin-"):
                last = (r.get("body") or "").strip().splitlines()[-1:] or [""]
                print(r["tag_name"], "prerelease" if r["prerelease"] else "已发布", "|", last[0])
        return

    if a.dry_run:
        if not a.tag:
            raise SystemExit("--dry-run 需要 --local 文件夹 或 --tag")
        dry_run(env, fetch_job(gh, a.tag, home))
        return

    if a.once:
        with Lock(home):
            discover(gh, env["MACHINE_NAME"])
            process(gh, env, State(home), a.tag)
        return

    ap.print_help()


JOB: Job | None = None

if __name__ == "__main__":
    main()
