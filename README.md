# 话个明白 · B站投稿中转

私有仓库。每期成片由 Claude 推到一个单独的分支（如 `ep-20261204-ai-small-tasks`），文件放在分支的 `episode/` 目录：横版切片、16:9 封面、`发布信息.yaml`。推分支不会投稿。账号主人确认后，Claude 手动运行「投稿到B站」工作流并填上分支名，GitHub Actions 用 [biliup](https://github.com/biliup/biliup) 投稿到 B站。

## 一次性设置

1. 在任意一台电脑上下载 biliup，执行 `biliup login` 扫码登录，得到 `cookies.json`。
2. 本仓库 → Settings → Secrets and variables → Actions → New repository secret
   - Name：`BILIUP_COOKIES`
   - Secret：`cookies.json` 的全部内容，原样粘贴
3. 登录过期时（工作流的「检查登录」一步报错），重新做第 1、2 步，覆盖这个 Secret。

## 每期

- 发布时间：默认定时到最近的 19:00（B站晚高峰，且至少 2 小时后；17:00 以后才投稿就顺延到第二天 19:00）。`发布信息.yaml` 里写 `dtime: "YYYY-MM-DD HH:MM"` 可指定时间，写 `dtime: now` 则审核通过后立即发布。
- 投稿：Actions → 投稿到B站 → Run workflow，填分支名。勾选「只预检」则不上传。
- 成功后在 `records/<分支名>.json` 记下 BV 号，并删掉这一期的分支。同一期再次运行会被拦下，确实要重投请勾选 force。
- 失败时 GitHub 会给你发邮件。
- 自检（不上传）：Actions → 自检（不投稿）→ Run workflow。

## 配音和渲染（2026-12-15 起）

- 「合成配音」工作流：读这一期分支上的 `src/逐字稿.txt`，用 MiniMax 系统音色「真诚青年」合成旁白，结果提交回分支的 `src/vo/`。密钥放在 Secret `MINIMAX_API_KEY`，只在这一步里用。逐字稿每行一句，空行分段，`~1.5` 单独一行表示多停 1.5 秒；年份这类读法可能不对的地方写成 `{一九九二|1992}`，配音念前面，字幕显示后面。
- 「渲染成片」工作流：`snap` 抽帧检查（联系表和封面提交到 `src/snaps/`）；`full` 分块渲染横竖两版并混音，横版切片进 `episode/`（投稿用），竖版切片进 `deliver/`；`mux` 只重新混音。
- 这两个工作流都不会投稿。投稿仍然只在账号主人点头后，手动运行「投稿到B站」。

## 注意

- GitHub 的服务器在海外，B站可能把它当成异地登录。第一次投稿后留意手机上 B站的安全提醒。
- 投稿用的是 B站非公开接口，biliup 失效时等它更新即可，工作流每次都会下载 biliup 最新版。
