# P01 拍个明白 · 偏振镜｜测试样片
规范基线 6236fa64ee63009a4dac72b92035dd5e2170e7f4。
独立测试目录，不发布、不建立 release。src 是从升级分支模板真实复制并编辑，墨黑暖金（品牌例外），不使用任何私人照片。测试封面编号 07 只是样片构图，非正式期号。
- src/逐字稿.txt、src/ep/scenes.json、src/制作说明.yaml、src/置顶评论草稿.md：稿件和元数据。
- src/kit、src/ep、src/cover、src/palettes.json：升级模板复制件。timeline.js 改成真实的橱窗、光路、偏振镜旋转及机位移动动画。视觉均为示意，不冒充实拍。
- preview/publish.yaml：仅本地预检用，真实封面尺寸由 prepare_test.py 生成。没有 publish_time，未确认发布；合集名称存在于配置，未核验平台是否已建。
- prepare_test.py：真实 MiniMax 旁白生成后，根据 src/vo/vo.json 计算时间，生成封面、分镜明细、预检。由仓库根设置 TOOLS_DIR；需要 Playwright、Chromium、PyYAML、Pillow。之后按模板引擎只渲 916。抖音短片无章节要求，不运行 make_chapters.py。
- 仅修正在复制件制作说明中，模板原有 YAML 的 hooks 列表后误放同级 chosen 导致解析错误；本期将其写成顶层 hook_chosen，未修改上游模板。
- 预检通过也不等于授权投稿。
