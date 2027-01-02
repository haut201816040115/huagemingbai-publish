# 本轮验证发现（仅测试分支，不修改主生产分支）
- 升级分支 `6236fa64ee63009a4dac72b92035dd5e2170e7f4`：`python -m unittest discover -s tests -v` 17 个用例全部通过；缺实拍按规范回退纯动画。
- `templates/制作说明.yaml` 模板未通过 PyYAML 解析：`hooks` 序列下面混入同级 `chosen:` 键。三份制作单的复制件采用合法 YAML 数据结构，并记录推荐版本；生产模板不动。
- `templates/kit/cover.js` 的 deviceScaleFactor=2 会生成目标尺寸的两倍像素。本轮按平台尺寸输出及 180px 缩略检查，预检再独立核实实际 PNG 尺寸。
- `templates/kit/{render,cover,snap}.js` 的旧绝对路径 fallback 已在测试复制件中移除，CI 通过环境变量定位 Playwright/Chromium。未改上游模板。
- 所有检查和渲染仅针对测试目录；不创建 `release/`、不运行正式投稿工作流、不触发 Muse、不生成公开投稿台账。
