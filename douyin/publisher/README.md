# 抖音自动发布脚本

在你自己的电脑（云电脑）上运行，和视频号那套一样：仓库里出现新的 `release/douyin-*/` 目录，脚本就自动建 Release、打开抖音创作者中心填好发布，结果写回 Release。

| 文件 | 用途 |
|---|---|
| `douyin_publish.py` | 发布脚本 |
| `requirements.txt` | Python 依赖（Playwright、requests、PyYAML、tzdata） |
| `install_task.ps1` | Windows 上注册计划任务（每 5 分钟一次，只在登录时运行）；Linux/Mac 用 cron 或和视频号相同的定时方式 |
| `.env.example` | 配置模板，复制成 `.env` |
| `sample/` | 试填用的 6 秒测试样片和封面，只给 `--dry-run` 用 |

## 命令

```
python douyin_publish.py --check                    # 只读：令牌能不能读仓库、有哪些待发布
python douyin_publish.py --login                    # 弹出浏览器，用抖音 App 扫码登录
python douyin_publish.py --dry-run --local sample   # 用测试样片把发布页填好，不点「发布」
python douyin_publish.py --dry-run --tag douyin-001-xxx   # 用某一期的 Release 试填，不点「发布」
python douyin_publish.py --once                     # 计划任务跑的就是这个
```

没有桌面的 Linux 云电脑可以在 `.env` 里写 `HEADLESS=1`，需要扫码时脚本会把登录页截图存到 `logs/login-qr.png`，每 20 秒更新一次；试填完也会存一张整页截图。

本机会生成这些文件，都不进仓库：`.env`（令牌）、`profile/`（浏览器登录状态）、`logs/`（日志和失败截图）、`downloads/`、`state.json`（点过「发布」的期，防止重复发）。

## 交给 Muse（或 Codex / ChatGPT）安装

视频号发布脚本装在哪台电脑、用什么方式定时，抖音就照着装。把下面整段发给那台电脑上的 Muse。中途只有两件事要你自己来：用抖音 App 扫码登录，以及看一眼试填截图。Windows、Linux、Mac 都能用。

```
请在这台电脑上安装「抖音自动发布」脚本，做法照你之前装的「视频号自动发布」脚本来。不要改动视频号脚本、它的令牌和它的定时任务。

【先看视频号那套】
找到视频号发布脚本的安装位置（Windows 上可能在 %LOCALAPPDATA%\ShipinPublisher），弄清楚：GitHub 令牌放在哪个 .env 里、用的哪个 Python、定时任务是怎么配的（Windows 任务计划 / cron / systemd / 你自己的定时功能）、浏览器是有界面还是无界面、写进 Release 的机器名是什么。抖音脚本全部照这个来。

【脚本从哪来】
GitHub 仓库 haut201816040115/huagemingbai-publish，目录 douyin/publisher/，分支用 main（如果 main 上还没有这个目录，就用分支 claude/douyin-publisher）。需要的文件：
douyin_publish.py、requirements.txt、install_task.ps1、.env.example、README.md、
sample/publish.yaml、sample/video.mp4、sample/cover_3x4.png、sample/cover_4x3.png
用 GitHub API 下载：GET https://api.github.com/repos/haut201816040115/huagemingbai-publish/contents/douyin/publisher/<文件>?ref=<分支>，请求头 Authorization: Bearer <令牌>、Accept: application/vnd.github.raw。保持 sample 子目录结构。

【步骤】
1. 在视频号脚本旁边建一个同级文件夹 DouyinPublisher（Windows 用 %LOCALAPPDATA%\DouyinPublisher，Linux/Mac 用 ~/DouyinPublisher），把上面的文件下载进去。
2. 把 .env.example 复制成 .env：GITHUB_TOKEN 填视频号脚本用的那个令牌（那边的变量名可能不一样）；MACHINE_NAME 填视频号脚本写进 Release 的机器名；HEADLESS 照视频号：有界面就留空，这台电脑没有桌面才填 1。全程不要在屏幕、聊天或日志里打印令牌。
3. 在 DouyinPublisher 里建虚拟环境 .venv（Python 3.10 以上），pip install -r requirements.txt，然后 python -m playwright install chromium（Linux 上用 python -m playwright install --with-deps chromium，并确认装了中文字体，比如 fonts-noto-cjk，不然截图里的中文是方块）。
4. 运行 douyin_publish.py --check（用 .venv 里的 python），应该看到「令牌能读到仓库」。
5. 运行 douyin_publish.py --login，它会打开抖音创作者中心的登录页。如果我能看到浏览器窗口，就让我在窗口里扫；看不到的话，把 logs/login-qr.png 这张截图发给我，我用抖音 App 扫。二维码过期后截图会自动更新，隔一两分钟发我最新的一张。等命令打印「已登录抖音创作者中心」再继续。抖音如果要短信或身份验证，停下来让我自己处理，不要代填验证码。
6. 运行 douyin_publish.py --dry-run --local sample。它会上传 6 秒的测试样片，填好标题、简介、话题和竖横封面（不选自主声明），但不会点「发布」。完成后把它打印出来的截图（logs/dryrun-*.png）和「核对」那一行发给我看。
   如果中途哪一步报错（抖音改了页面），请看 logs/douyin.log 和失败截图找原因，只改 douyin_publish.py 里对应的页面选择器，改完再试；把改动另存成 logs/selector-fix.diff，告诉我改了哪里。绝对不要为了测试点「发布」。
7. 我确认试填没问题以后，再配定时任务：每 5 分钟在 DouyinPublisher 文件夹里运行一次 「.venv 里的 python douyin_publish.py --once」，方式和视频号的定时任务一样（如果视频号需要 DISPLAY 之类的环境变量，这里也照抄）。Windows 可以直接运行 install_task.ps1；Linux 的 cron 例子：*/5 * * * * cd ~/DouyinPublisher && .venv/bin/python douyin_publish.py --once >/dev/null 2>&1。在我确认之前不要配。

【规则】
- 不要点任何「发布」按钮，不要自己建或改 GitHub Release，不要往仓库提交任何文件。
- 令牌、.env、profile 文件夹都不要上传或发给任何人。
- 装好后告诉我：安装位置、定时方式、是有界面还是无界面。
```

## 装好以后

- 抖音默认每天 20:00 发：publish.yaml 里写 `publish_time: "当天日期 20:00"`。离 20:00 不到 2 小时才推上来的，脚本等到 20:00 立即发布，这时云电脑要开着。
- `ai_declaration` 默认 `false`，维持现状；需要声明时由主人手动改为 `true`。该字段必须是布尔值。
- 填写了 `collection` 但抖音里还没有同名合集时，脚本会停止并提示，不再跳过合集继续发。
- 本脚本是复制到云电脑运行的。仓库 `main` 合并更新后，需要主人确认，再把 `douyin/publisher/` 同步到云电脑，并先运行 `--dry-run --local sample`。
- 制作任务在你说「发」以后，把这一期的 `video.mp4`、封面和 `publish.yaml` 推到 `release/douyin-<三位期数>-<英文名>/`，几分钟内脚本会建 Release 并发布。
- Release 正文会依次出现「待发布」「发布中」「已发布 | 定时/立即」，出问题会写「需要扫码登录」「需要短信验证」「发布失败 | 原因」或「需要人工确认」。看到需要扫码或验证，在云电脑的浏览器窗口里处理，或者扫 `logs/login-qr.png`。
- 同一期失败 3 次后不再自动重试。
- 卸载计划任务：`Unregister-ScheduledTask -TaskName DouyinPublisher -Confirm:$false`
