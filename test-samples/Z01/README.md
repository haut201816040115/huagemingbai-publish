# Z01 · 造个明白（仅测试、不发布）

按照 cursor/three-series-upgrade-5597 @ 6236fa64ee63009a4dac72b92035dd5e2170e7f4 的 templates/ 复制 src/kit/、src/ep/、src/cover/、src/palettes.json、src/制作说明.yaml 和 preview/publish.yaml。制作说明模板的 YAML 原件 hooks 下混用序列和 chosen 键；本期复制件仅把 chosen 顶格为独立字段，保留 hooks 三项列表。未修改升级分支的生产模板。

用户选题 Z01「开心果一定要漂白吗？」；评分 15/18。当前全部动画示意；9:16，松绿底，品牌名不入封面。A/B/C 为测试钩子，主人未确定发布版，A 仅用作预览。未修改生产选题池/台账，无实际挂车。

## 入口（当前目录）
真实 MiniMax 语音输出至 src/vo/ 后：

    TOOLS_DIR=../../tools python prepare_test.py

TOOLS_DIR 指向仓库的 tools/；Node Playwright 安装路径与 Chromium 可通过 PW 和 CHROME 传入。
执行实际时长计算、make_chapters.py、check_episode.py、渲染三张 1080×1920 封面和 180px 缩略图、preflight_publish.py。其后通过独立渲染任务读取 build.json、scenes.json 和 src/vo，先抽帧再渲染竖版。发布预检使用 preview/，绝不创建 release/ 或触发发布工作流。

src/逐字稿.txt 逐字稿，src/ep/scenes.json 连续覆盖场景及英文提示词，src/ep/timeline.js 原创动态 SVG，src/标题与封面钩子.md 三版草稿，src/来源与边界.md 核实来源，src/置顶评论草稿.txt 草稿；prepare_test.py 生成实际时码分镜表与实际时长信息。无私有 BGM 或凭据信息入仓。
