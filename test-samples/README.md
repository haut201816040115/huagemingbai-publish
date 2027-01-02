# 三系列新规范测试（仅验收，不发布）

基线：cursor/three-series-upgrade-5597 @ 6236fa64ee63009a4dac72b92035dd5e2170e7f4。2027-01-02 用户定题 H01（金属与木头）、Z01（开心果）、P01（偏振镜），独立于当天正式生产计划。

每个目录的 src/ 由 templates/ 复制后制作，包含可复现的动态句数场数素材、三版标题封面钩子与置顶评论。preview/ 内的元数据只供离线预检，human_confirmed=false，不是发布授权。

仅测试工作流: .github/workflows/three-series-sample.yml。实际 MiniMax 配音、真实章节、校验封面像素和 check_episode.py/preflight_publish.py 后才渲染。产物位于各目录 outputs/。用户未批准发布，绝不创建 release/ 或实际投稿记录，绝不触发正式发布工作流。

评分详见 analytics/topic-scores.csv，模板缺陷和测试修正见 test-samples/ci/BASELINE-ISSUES.md。