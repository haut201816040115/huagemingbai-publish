# 抖音自动发布脚本

在你自己的电脑（云电脑）上运行，和视频号那套一样：仓库里出现新的 `release/douyin-*/` 目录，脚本就自动建 Release、打开抖音创作者中心填好发布，结果写回 Release。

| 文件 | 用途 |
|---|---|
| `douyin_publish.py` | 发布脚本 |
| `requirements.txt` | Python 依赖（Playwright、requests、PyYAML、tzdata） |
| `install_task.ps1` | 注册 Windows 计划任务（每 5 分钟一次，只在登录时运行） |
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

本机会生成这些文件，都不进仓库：`.env`（令牌）、`profile/`（浏览器登录状态）、`logs/`（日志和失败截图）、`downloads/`、`state.json`（点过「发布」的期，防止重复发）。

## 交给 Codex / ChatGPT 安装

把下面整段发给云电脑上的 Codex（或 ChatGPT），照它的步骤做。中途只有两件事要你自己来：扫码登录抖音，以及看一眼试填结果。

```
请帮我在这台 Windows 电脑上安装「抖音自动发布」脚本。这台电脑上已经装好了一个视频号自动发布脚本（在 %LOCALAPPDATA%\ShipinPublisher），不要改动它。

【脚本从哪来】
GitHub 仓库 haut201816040115/huagemingbai-publish，目录 douyin/publisher/，分支用 main（如果 main 上还没有这个目录，就用分支 claude/douyin-publisher）。需要的文件：
douyin_publish.py、requirements.txt、install_task.ps1、.env.example、README.md、
sample/publish.yaml、sample/video.mp4、sample/cover_3x4.png、sample/cover_4x3.png
用 GitHub API 下载：GET https://api.github.com/repos/haut201816040115/huagemingbai-publish/contents/douyin/publisher/<文件>?ref=<分支>，请求头 Authorization: Bearer <令牌>、Accept: application/vnd.github.raw。保持 sample 子目录结构。

【步骤】
1. 建文件夹 %LOCALAPPDATA%\DouyinPublisher，把上面的文件下载进去。
2. 令牌：复用 %LOCALAPPDATA%\ShipinPublisher\.env 里的 GitHub 令牌（变量名可能不叫 GITHUB_TOKEN）。把 .env.example 复制成 .env，填 GITHUB_TOKEN=<那个令牌>，MACHINE_NAME 填这台电脑在视频号脚本里用的名字（没有就填 Muse）。全程不要在屏幕或日志里打印令牌。
3. 在 DouyinPublisher 里建虚拟环境 .venv（Python 3.10 以上），pip install -r requirements.txt，然后 python -m playwright install chromium。
4. 运行 .venv\Scripts\python.exe douyin_publish.py --check，应该看到「令牌能读到仓库」。
5. 运行 .venv\Scripts\python.exe douyin_publish.py --login，会弹出浏览器打开抖音创作者中心。停下来让我用抖音 App 扫码，等我说扫好了再继续。登录状态存在 profile 文件夹里，以后不用每次扫。
6. 运行 .venv\Scripts\python.exe douyin_publish.py --dry-run --local sample。它会上传 6 秒的测试样片，填好标题、简介、话题、竖横封面、「内容由AI生成」声明，但不会点「发布」，停在页面上等我检查，我按回车后关闭。
   如果中途哪一步报错（抖音改了页面），请打开 logs\douyin.log 和失败截图找原因，只改 douyin_publish.py 里对应的页面选择器，改完再试；把改动另存成 logs\selector-fix.diff，告诉我改了哪里。绝对不要为了测试点「发布」。
7. 试填我确认没问题后，再运行 .\install_task.ps1 注册计划任务（每 5 分钟一次，只在我登录电脑时运行）。在我确认之前不要注册。

【规则】
- 不要点任何「发布」按钮，不要自己建或改 GitHub Release，不要往仓库提交任何文件。
- 抖音弹短信或身份验证时，停下来让我自己在浏览器里完成，不要代填验证码。
- 令牌、.env、profile 文件夹都不要上传或发给任何人。
```

## 装好以后

- 制作任务在你说「发」以后，把这一期的 `video.mp4`、封面和 `publish.yaml` 推到 `release/douyin-<三位期数>-<英文名>/`，几分钟内脚本会建 Release 并发布。
- Release 正文会依次出现「待发布」「发布中」「已发布 | 定时/立即」，出问题会写「需要扫码登录」「需要短信验证」「发布失败 | 原因」或「需要人工确认」。看到需要扫码或验证，打开云电脑在弹出的浏览器窗口里处理就行。
- 同一期失败 3 次后不再自动重试。
- 卸载计划任务：`Unregister-ScheduledTask -TaskName DouyinPublisher -Confirm:$false`
