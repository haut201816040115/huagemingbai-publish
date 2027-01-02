# 话个明白 · 造个明白 · 拍个明白 发布仓库

**中文** | [English](README.en.md)

三个短视频频道的制作和发布流水线。制作按 `skills/` 里的规范写逐字稿、做动画，不绑定某一个模型；再用 GitHub Actions 合成配音、渲染成片。发布分别走 B站工作流和本地电脑上的浏览器自动化脚本。三个系列维持每天各 1 条。规范版本 `2027-01-02`。

| 频道 | 平台 | 内容 | 画幅 | 发布方式 |
|---|---|---|---|---|
| **话个明白** | B站 | 生活物理、身体现象和日常工程，旁白加字幕的动画，默认 4–6 分钟 | 横版 16:9（同时出竖版；可另做竖版切片） | Actions 工作流「投稿到B站」 |
| **造个明白** | 微信视频号 | 日常吃的、用的东西怎么造、怎么选，约 90–150 秒 | 竖版 9:16 | 本地电脑上的视频号发布脚本 |
| **拍个明白** | 抖音 | 拍人像和日常照片时光是怎么起作用的，45–60 秒 | 竖版 9:16 | 本地电脑上的抖音发布脚本（`douyin/publisher/`） |

**每一期都要人工确认后才会发布。** 推分支、配音、渲染都不会发布；只有确认后才运行 B站投稿工作流，或者把文件推进 `release/` 目录。

## 目录

- [一期是怎么做出来的](#一期是怎么做出来的)
- [配音和渲染](#配音和渲染)
- [发布：B站「话个明白」](#发布b站话个明白)
- [发布：视频号「造个明白」](#发布视频号造个明白)
- [发布：抖音「拍个明白」](#发布抖音拍个明白)
- [Release 正文里的状态](#release-正文里的状态)
- [工作流一览](#工作流一览)
- [仓库结构](#仓库结构)
- [Secrets 和本地配置](#secrets-和本地配置)
- [注意事项](#注意事项)

## 一期是怎么做出来的

```
选题 → 逐字稿和分镜 → 合成配音（tts） → 抽帧检查 / 渲染成片（render） → 人工确认 → 发布
```

1. **选题**：每天每个系列推荐 3 题，选中后记进对应选题池。先读 `analytics/` 和周复盘。话个明白用 `选题池.md`，造个明白用 `选题池-造个明白.md`，拍个明白用 `选题池-拍个明白.md`。
2. **制作**：从最新 `main` 建分支，复制 `templates/`。源文件放在 `src/` 下。场景由 `scenes.json` 驱动，不限句数。目前继续纯动画；实拍插槽可留空。
3. **配音和渲染**：在 Actions 里手动运行「合成配音」和「渲染成片」，结果提交回这一期的分支。
4. **确认后发布**：见下面三条发布线。

## 配音和渲染

- **配音**（`tts.yml`）：读分支上的逐字稿（默认 `src/逐字稿.txt`，抖音是 `douyin/epNN/逐字稿.txt`），用 MiniMax 语音合成（音色「真诚青年」）生成旁白、字幕和时间轴，默认提交到 `src/vo/`。可改输出目录和开头留白。
- **渲染**（`render.yml`）：`snap` 抽几帧拼成联系表检查画面；`full` 默认渲染横竖两版并混音；`mux` 只重新混音。可用 `ratios` 只渲其中一个比例。`build.json` 可写 `vo_rate`。没有实拍素材时保持纯动画。
- **BGM**：We Never (Remix)，**不放在本仓库**。混音时用 Secret `ASSETS_TOKEN` 从私有素材仓库 `haut201816040115/huagemingbai-assets` 取 `audio/remix.mp3`。

### 逐字稿格式

- 每行一句，空行表示分段。
- `~1.5` 单独一行，表示在这里多停 1.5 秒。
- 读法容易出错的地方写成 `{一九九二|1992}`：配音念前面，字幕显示后面。

## 发布：B站「话个明白」

确认后在 Actions 页面手动运行「投稿到B站」（`publish.yml`），填这一期的分支名。它用 [biliup](https://github.com/biliup/biliup) 上传 `episode/` 里的横版成片，把 BV 号记进 `records/`，然后删掉这一期的分支。可以先勾「只预检」看一遍。

投稿信息写在分支的 `episode/发布信息.yaml`：

```yaml
title: "标题，最多 80 字"
desc: "简介"
tags: [科普, 冷知识]          # 1–10 个
cover: "cover_16x9.png"       # 16:9 封面
tid: 201                      # 分区
dtime: "YYYY-MM-DD HH:MM"     # 可选，见下
```

- **发布时间**：默认定时到最近的 19:00（至少 2 小时后；17:00 以后才投就顺延到第二天）。写 `dtime: "YYYY-MM-DD HH:MM"` 指定时间，写 `dtime: now` 则审核通过后立即发布。
- 同一期重复运行会被拦下，确实要重投请勾选 force。

## 发布：视频号「造个明白」

视频号没有给个人号的发布接口，由一台常开的云电脑（Muse）上的浏览器自动化脚本发布。这个脚本不在本仓库里。

1. 确认后，把成片、封面和 `publish.yaml` 推到这一期分支的 `release/shipin-<三位期数>-<英文名>/`（如 `release/shipin-005-dongli/`）。
2. 云电脑上的脚本定时扫描各分支的 `release/shipin-*/`，建一个同名 tag 的 Release，打开视频号助手发表，把结果写回 Release 正文。

```yaml
description: "一句问句开头，加 2–3 个 #话题"
short_title: "短标题，6–16 字"
cover: "cover_9x16.png"
collection: 造个明白
original: true
ai_declaration: false
location: none
publish_time: "YYYY-MM-DD HH:MM"   # 留空表示马上发
product_category: "这期对应的带货品类（只给主人参考）"
```

## 发布：抖音「拍个明白」

做法和视频号一样，发布脚本在本仓库的 `douyin/publisher/`，装在同一台云电脑上运行。系列的源文件在分支 `claude/douyin-paigemingbai` 的 `douyin/` 下。

1. 确认后，把 `video.mp4`、封面和 `publish.yaml` 推到分支的 `release/douyin-<三位期数>-<英文名>/`（如 `release/douyin-001-taiyang/`）。**没确认之前不要建这个目录**，脚本看到它就会发。
2. 云电脑上的 `douyin_publish.py` 定时运行：发现新目录就建一个同名 tag 的 prerelease Release，从这个 tag 下载文件，用保存了登录状态的浏览器打开抖音创作者中心，填标题、简介、话题、竖横封面，按设置立即发布或定时，结果写回 Release，成功后改成正式版。

```yaml
title: "标题，最多 30 字"
description: "简介正文，不带话题"
topics: [摄影, 人像摄影, 摄影用光]   # 不带 #，脚本逐个加成话题
video: video.mp4
cover_vertical: cover_3x4.png       # 竖封面 3:4
cover_horizontal: cover_4x3.png     # 横封面 4:3，可省略
collection: ""                       # 合集名，要先在抖音里建好；留空不加
ai_declaration: false                # 默认不选自主声明（维持现状）；写 true 才勾选「内容由AI生成」
publish_time: "YYYY-MM-DD 20:00"     # 北京时间，默认每天 20:00；留空或写 now 表示马上发
```

- 抖音只能定时到 2 小时后至 14 天内。离发布时间不到 2 小时才推上来的，脚本等到点后立即发布；超过 14 天的先等着。所以到时候那台电脑要开着。
- 安装、扫码登录、试填（`--dry-run`，不点发布）和交给 Muse 的安装提示词，见 [`douyin/publisher/README.md`](douyin/publisher/README.md)。

## Release 正文里的状态

视频号和抖音的发布脚本都把进度逐行追加到 Release 正文，格式是「状态 | 时间 | 机器」：

| 状态 | 意思 |
|---|---|
| 待发布 | 脚本发现了 `release/` 目录，刚建好 Release |
| 发布中 | 正在上传和填写 |
| 已发布 | 发表成功（抖音会写明「定时」还是「立即发布」），Release 改成正式版 |
| 需要扫码登录 | 登录过期，去云电脑的浏览器窗口扫码（抖音没有桌面时扫 `logs/login-qr.png`） |
| 需要短信验证 | 平台要求身份验证，脚本不代填验证码，去窗口里自己完成 |
| 发布失败 | 后面写着卡在哪一步；同一期失败 3 次后不再重试 |
| 需要人工确认 | 上次已点「发布」但没收到结果，脚本不会重发，去平台后台看一眼 |

## 工作流一览

都只能在 Actions 页面手动运行（Run workflow），不会被推送、PR 或评论触发。

| 工作流 | 做什么 | 会不会发布 |
|---|---|---|
| 合成配音（`tts.yml`） | 读分支上的逐字稿，合成旁白，提交到 `src/vo/` | 不会 |
| 渲染成片（`render.yml`） | `snap` 抽帧检查；`full` 渲染横竖两版并混音；`mux` 只重新混音 | 不会 |
| 自检（`selftest.yml`） | 检查 biliup 能否安装、B站登录是否有效，跑一遍投稿预检 | 不会 |
| 自检：从素材仓库取 BGM（`bgm-check.yml`） | 只检查 `ASSETS_TOKEN` 能不能取到 BGM 并拼出配乐，不渲染不提交 | 不会 |
| 投稿到B站（`publish.yml`） | 把 `episode/` 里的成片投到 B站，记下 BV 号，删掉这一期的分支 | 会 |

## 仓库结构

| 路径 | 内容 |
|---|---|
| `.github/workflows/` | 上面五个工作流 |
| `skills/` | 制作规范入口，含封面、三系列专项和公共流程。版本 `2027-01-02` |
| `templates/` | 动画套件、不限句数的时间线、封面、发布信息和制作说明 |
| `tools/` | `vo.py`、`check_episode.py`、`make_chapters.py`、`preflight_publish.py`、`compose_footage.py` |
| `analytics/` | 发布台账、指标和周复盘。收入金额不写进本仓库 |
| `bili_publish.py` | B站投稿脚本，读 `发布信息.yaml`，调用 biliup 上传 |
| `check_login.py` | 只读检查 B站登录是否有效 |
| `douyin/publisher/` | 抖音发布脚本、Windows 计划任务脚本、试填用的测试样片和安装说明 |
| `records/` | 每期 B站投稿记录（时间、BV 号、标题） |
| `选题池.md` | B站选题和状态 |

每一期分支里常见的目录：

| 路径 | 内容 |
|---|---|
| `src/逐字稿.txt` | 旁白逐字稿 |
| `src/kit/`、`src/ep/` | 动画套件和这一期的时间线 |
| `src/vo/` | 合成好的旁白（vo.wav、字幕、时间轴） |
| `src/snaps/` | 抽帧联系表和封面 |
| `episode/` | B站横版成片和 `发布信息.yaml` |
| `deliver/` | 竖版成片 |
| `douyin/` | 抖音系列的读书笔记、系列规划、每期逐字稿和渲染脚本 |
| `release/shipin-*/`、`release/douyin-*/` | 确认发布后才建，放视频号或抖音要发的文件 |

## Secrets 和本地配置

仓库 Settings → Secrets and variables → Actions 里有三个 Secret。这里只写名字和用途，值不要写进任何文件：

| 名字 | 用途 | 用在哪 |
|---|---|---|
| `BILIUP_COOKIES` | B站登录信息：在自己电脑上运行 `biliup login` 扫码后得到的 `cookies.json` 全部内容 | 投稿到B站、自检 |
| `MINIMAX_API_KEY` | MiniMax 开放平台的 API key | 合成配音 |
| `ASSETS_TOKEN` | 只读私有素材仓库 `huagemingbai-assets` 的细粒度令牌（只勾这一个仓库，Contents 只读） | 渲染成片、BGM 自检 |

视频号和抖音的发布脚本在云电脑上运行，不用 Actions Secret：

- 用一个只管本仓库、权限为 Contents 读写的细粒度令牌，存在云电脑本机的 `.env` 里。
- 平台登录状态存在云电脑本机的浏览器资料夹里，登录过期时重新扫码。
- `.env`、浏览器资料夹、日志都不进仓库。

## 注意事项

- **不要把歌曲和素材提交进本仓库。** BGM 只放在私有仓库 `huagemingbai-assets`，`.gitignore` 已经挡住 `remix.mp3` 和 `.assets/`。
- **不要提交 `cookies.json`、`.env` 或任何令牌。** 密钥只放 Secret 或本机 `.env`，脚本不会打印。
- **发布目录里的文件名用英文**（`video.mp4`、`cover_9x16.png`、`cover_3x4.png`），GitHub 会把中文文件名改成下划线。目录名用「平台-三位期数-英文名」。
- **没确认就不要建 `release/` 目录。** 云电脑上的脚本扫到就会发。
- 2026-12-22 为了去掉 BGM 重写过全部历史，提交编号都变了。旧的本地克隆请重新克隆，不要 pull 或 merge 旧分支，否则会把歌带回来。
- GitHub 服务器在海外，B站可能当成异地登录，投稿后留意 B站 App 的安全提醒。biliup 用的是非公开接口，工作流里固定了实测可用的版本。
- 视频号和抖音靠浏览器自动化，平台改版后页面选择器可能失效。抖音可以先用 `--dry-run --local sample` 试填定位问题，试填不会点「发布」。
