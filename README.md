# 话个明白 · 造个明白 · 抖音 发布仓库

三个短视频频道的制作和发布流水线：

| 频道 | 平台 | 内容 | 画幅 |
|---|---|---|---|
| **话个明白** | B站 | 生活里的科学问题，带旁白和字幕的动画，5–7 分钟 | 横版 16:9（同时出竖版 9:16） |
| **造个明白** | 微信视频号 | 日常吃的、用的东西是怎么做出来的，2–3 分钟 | 竖版 9:16 |
| **摄影用光系列**（暂名「拍个明白」） | 抖音 | 拍人像和日常照片时光是怎么起作用的，带旁白和字幕的动画，1–1.5 分钟 | 竖版 9:16 |

视频由 AI（Claude）按 `skills/` 里的规范写逐字稿、做动画，再用 GitHub Actions 合成配音、渲染成片。**每一期都要人工确认后才会发布**，推分支、渲染、配音这些步骤都不会自动投稿。

## 一期是怎么做出来的

```
选题 → 逐字稿和分镜 → 合成配音（tts） → 抽帧检查 / 渲染成片（render） → 人工确认 → 发布
```

1. **选题**：每天推荐几个选题，选中后记进 `选题池.md`，已做过的不再推荐。
2. **制作**：每一期在单独的分支上做（如 `ep-20261222-stuffy-room`），源文件放在分支的 `src/` 下。
3. **配音和渲染**：在 Actions 里手动运行「合成配音」和「渲染成片」，结果提交回这一期的分支。
4. **发布**：确认后再发。
   - B站：手动运行「投稿到B站」工作流。
   - 视频号：把成片和 `publish.yaml` 放进 `release/shipin-<期数>-<名字>/`，由仓库外的本地发布脚本读取并发表，结果写回对应的 Release。
   - 抖音：把成片、封面和 `publish.yaml` 放进 `release/douyin-<期数>-<名字>/`，由本地运行的 `douyin/publisher/douyin_publish.py` 读取并发布，结果写回对应的 Release（见下文「抖音」）。

## 目录

| 路径 | 内容 |
|---|---|
| `.github/workflows/` | 四个工作流，见下表 |
| `skills/` | 制作规范：`renji-motion-system`（动画、配音、交付规格）、`renji-hit-formula`（选题、标题、逐字稿、分镜） |
| `tools/vo.py` | 用 MiniMax 语音合成生成旁白、字幕和时间轴 |
| `bili_publish.py` | B站投稿脚本，读一期的 `发布信息.yaml`，调用 biliup 上传 |
| `check_login.py` | 只读检查 B站登录是否有效 |
| `records/` | 每期 B站投稿记录（时间、BV 号、标题） |
| `douyin/publisher/` | 抖音发布脚本、计划任务安装脚本、试填用的测试样片和安装说明 |
| `选题池.md` | 选题和状态 |

每一期分支里的目录：

| 路径 | 内容 |
|---|---|
| `src/逐字稿.txt` | 旁白逐字稿 |
| `src/kit/`、`src/ep/` | 动画套件和这一期的时间线 |
| `src/vo/` | 合成好的旁白（vo.wav、字幕、时间轴） |
| `src/snaps/` | 抽帧联系表和封面 |
| `episode/` | 横版成片切片和 `发布信息.yaml`（B站投稿用） |
| `deliver/` | 竖版成片切片 |

## 工作流

都只能在 Actions 页面手动运行（Run workflow），不会被推送、PR 或评论触发。

| 工作流 | 做什么 | 会不会发布 |
|---|---|---|
| 合成配音（`tts.yml`） | 读分支上的逐字稿，合成旁白，提交到 `src/vo/` | 不会 |
| 渲染成片（`render.yml`） | `snap` 抽帧检查；`full` 渲染横竖两版并混音；`mux` 只重新混音 | 不会 |
| 自检（`selftest.yml`） | 检查 biliup 能否安装、B站登录是否有效，跑一遍投稿预检 | 不会 |
| 投稿到B站（`publish.yml`） | 用 [biliup](https://github.com/biliup/biliup) 把 `episode/` 里的成片投到 B站，记下 BV 号，删掉这一期的分支 | 会 |

### 逐字稿格式

- 每行一句，空行表示分段。
- `~1.5` 单独一行，表示在这里多停 1.5 秒。
- 读法可能出错的地方写成 `{一九九二|1992}`：配音念前面，字幕显示后面。

### B站发布时间

默认定时到最近的 19:00（至少 2 小时后，17:00 以后才投稿就顺延到第二天）。在 `发布信息.yaml` 里写 `dtime: "YYYY-MM-DD HH:MM"` 可以指定时间，写 `dtime: now` 则审核通过后立即发布。同一期重复运行会被拦下，确实要重投请勾选 force。

### 视频号 `publish.yaml`

```yaml
description: "简介和 #话题"
short_title: "短标题"
cover: "cover_9x16.png"
collection: 造个明白
original: true
publish_time: "YYYY-MM-DD HH:MM"   # 留空表示马上发
```

附件文件名请用英文（如 `video.mp4`、`cover_9x16.png`），GitHub Release 会把中文文件名改成下划线。

## 抖音

抖音没有给个人号的发布接口，发布靠本地电脑上的浏览器自动化，整体做法和视频号一样：

```
确认「发」 → 推 release/douyin-<期数>-<名字>/ → 本地脚本建 Release → 打开抖音创作者中心填好并发布 → 结果写回 Release
```

1. **制作**：每一期在单独的分支上做，系列的源文件和渲染脚本放在分支的 `douyin/` 下（第 1 期在 `claude/douyin-paigemingbai`）。配音和配乐沿用「话个明白」：合成配音工作流读 `douyin/epNN/逐字稿.txt`。
2. **触发发布**：确认要发以后，才把这一期的文件推到分支的 `release/douyin-<三位期数>-<英文名>/`（如 `release/douyin-001-taiyang/`）。没确认之前不要建这个目录，脚本看到它就会发。
3. **本地脚本**：`douyin/publisher/douyin_publish.py` 在装视频号脚本的那台电脑上每 5 分钟运行一次（Windows 计划任务或 cron）。它扫描各分支的 `release/douyin-*/`，没有 Release 的就建一个同名 tag 的 prerelease；再逐个处理 prerelease 的 `douyin-*` Release，从 tag 下载文件，用保存了登录状态的浏览器上传、填写、点「发布」。
4. **结果**：正文依次追加「待发布」「发布中」「已发布 | 定时或立即」，成功后 Release 改成正式版。出问题会写「需要扫码登录」「需要短信验证」「发布失败 | 原因」或「需要人工确认」，同一期失败 3 次后不再重试。

安装步骤和可以直接交给 Muse 的安装提示词见 [`douyin/publisher/README.md`](douyin/publisher/README.md)。

### 抖音 `publish.yaml`

```yaml
title: "标题，最多 30 字"
description: "简介正文，不带话题"
topics: [摄影, 人像摄影, 摄影用光]   # 不带 #，脚本会逐个加成话题
video: video.mp4
cover_vertical: cover_3x4.png       # 竖封面 3:4
cover_horizontal: cover_4x3.png     # 横封面 4:3，可省略
collection: ""                       # 合集名，要先在抖音里建好；留空不加
ai_declaration: false                # 默认不选自主声明；写 true 才勾选「内容由AI生成」
publish_time: "YYYY-MM-DD 20:00"     # 北京时间；抖音默认每天 20:00 发，写 now 或留空表示马上发
```

抖音只能定时到 2 小时后至 14 天内：时间不到 2 小时的，脚本等到点后立即发布；超过 14 天的先等着。所以定时发布要求那台电脑到时候开着、已登录。

## 自己部署

需要在仓库的 Settings → Secrets and variables → Actions 里加两个 Secret：

| 名字 | 内容 | 用在哪 |
|---|---|---|
| `BILIUP_COOKIES` | 在自己电脑上运行 `biliup login` 扫码登录后得到的 `cookies.json` 全部内容 | 投稿、自检 |
| `MINIMAX_API_KEY` | MiniMax 开放平台的 API key | 合成配音 |

视频号和抖音的发布脚本不在 Actions 里跑，而是在本地电脑上运行，用的是一个只管本仓库、权限为 Contents 读写的 Fine-grained 令牌，存在本机的 `.env` 里；抖音的登录状态存在本机的浏览器资料夹里。

密钥只放在 Secret 里，脚本不会打印，也不会写进文件。**不要把 `cookies.json`、`.env` 或任何令牌提交到仓库。** 登录过期时（「检查登录」一步报错），重新登录并覆盖 Secret 即可。

## 注意

- GitHub 的服务器在海外，B站可能把它当成异地登录，第一次投稿后留意 B站 App 的安全提醒。
- 投稿用的是 B站非公开接口，biliup 失效时等它更新；工作流每次都会下载最新版。
- 视频号没有开放发布接口，本地脚本靠浏览器自动化，登录失效时需要重新扫码。
- 抖音同样靠浏览器自动化：登录过期要用抖音 App 重新扫码；换网络或在云电脑上登录时，抖音可能要求短信或身份验证，脚本不会代填，会停在窗口里等人处理。
- 抖音改版后页面选择器可能失效，先用 `--dry-run --local sample` 试填定位问题，确认之前不要点「发布」。
