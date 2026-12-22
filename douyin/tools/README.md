# 渲染脚本（第 1 期）

- `ep1.py`：时间线和逐帧绘制（pycairo + PIL 文字），读 `src/vo/vo.json` 的逐句时间重新排画面、烧录字幕。
- `scene3d.py`：numpy 光线追踪：一个球、地面和一个圆盘面光源，用来实时演示光源大小和阴影边缘的关系。
- `sfx.py`：按时间线合成提示音。
- `cover.py`：三个比例的封面。
- 混音沿用 `render.yml` 的做法：旁白在前，We Never Remix（从私有仓库 huagemingbai-assets 的 `audio/remix.mp3` 取，不放进本仓库）音量 0.3 并随人声压低，音效 0.35，整体 -15 LUFS。

依赖：`pip install pycairo numpy pillow soundfile`，字体 `fonts-noto-cjk-extra`（思源黑体 Black）、`fonts-inter`。
用法：`python3 ep1.py chunk <起始帧> <结束帧> <输出.mkv>` 分段渲染，`python3 ep1.py snap <目录> <拍号…>` 抽帧。
