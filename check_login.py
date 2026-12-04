#!/usr/bin/env python3
"""只读检查 biliup 的 cookies.json 是否还处于登录状态（不刷新、不修改任何东西）。

用法：python check_login.py cookies.json
"""

import json
import sys
import urllib.request


def main():
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    cookies = (data.get("cookie_info") or {}).get("cookies") or []
    pairs = {c["name"]: c["value"] for c in cookies if "name" in c and "value" in c}
    if "SESSDATA" not in pairs:
        sys.exit("✗ cookies.json 里没有 SESSDATA，可能不是 biliup 登录生成的文件")
    req = urllib.request.Request(
        "https://api.bilibili.com/x/web-interface/nav",
        headers={
            "Cookie": "; ".join(f"{k}={v}" for k, v in pairs.items()),
            "User-Agent": "Mozilla/5.0",
            "Referer": "https://www.bilibili.com/",
        },
    )
    resp = json.load(urllib.request.urlopen(req, timeout=30))
    d = resp.get("data") or {}
    if resp.get("code") == 0 and d.get("isLogin"):
        print(f"✓ 登录有效：{d.get('uname')}（UID {d.get('mid')}，等级 {(d.get('level_info') or {}).get('current_level')}）")
        return 0
    sys.exit(f"✗ 登录已失效（code={resp.get('code')}，{resp.get('message')}）。请重新 biliup login 并更新 Secret BILIUP_COOKIES。")


if __name__ == "__main__":
    sys.exit(main())
