# 奥特曼接管「明白」系列（2026-12-27）

迁移验收分支：`dot/migration-smoke`。这是安全测试/迁移参考，不是待发布分支。不要在本分支创建 release/、触发投稿或合并历史成片到 main。

## 已核验
- main 的 README、skills 和选题池；B站每日选题由 Dot 云端负责，默认早晨约 9 点，每天推荐三题并维护选题池。
- B站最近一条投稿记录为 2026-12-25「喝一口水就不渴」，BV1D1SMz7E7B。视频号第9期柿饼、抖音第4期眼镜在 GitHub Release 中均由 Muse 写入已发布（12月25日）；这是脚本记录，不是平台公开状态独立核验。
- 原版 SVG kit 从 `claude/project-thread-nto49y`（5c5eafb）恢复，抽帧测试 GitHub Actions [#82](https://github.com/haut201816040115/huagemingbai-publish/actions/runs/52075690537) 成功；横竖各五帧、四比例封面已提交，日志有旧片节奏警告。没有运行 mux、full、投稿或配音。
- 摄影第4期 `claude/douyin-paigemingbai` 的 ep4.py 原先 import ep1，后者依赖未入库的第1期配音 segs.json 和 sNN.wav。迁移分支的 `douyin/tools/common.py` 将原版绘图辅助函数与旧期配音解耦；试验时复制第4期代码并将 import ep1 as K 改为 import common as K，使用原 ep04/vo/vo.json，在 Linux Python3/Pycairo 真实抽出 1/8/25/45 秒竖版画面。没有更改线上生产分支。主字体缺失时用 Noto Bold 临时替代，正式制作应安装 Black 字体。封面脚本也有旧环境绝对路径，后续按本期相对路径修正并验收。

## 制作交接
- 话个明白：按 main 最新选题池和 skill；先查原始科研证据、评分、三套钩子。选题获选后新建独立分支，沿用原版 5–7 分钟横竖双版、三色/口播/字幕、原画质切片。
- 造个明白：竖版 2–3 分钟；kit、cover、build.json 和 timeline.js 可参考历史分支柿饼；原发布脚本在 Muse 电脑，源码不在该仓库。不要更改既有发布机制。
- 拍个明白：沿用 `claude/douyin-paigemingbai` 的系列规划和脚本，第5期候选是白墙/白车反光；已做的是相对大小、平方反比、颜色反射、眼镜反光。新期使用 common.py 或经过验证的等价辅助模块，而不是依赖第1期未提交的私有文件。
- 配音：原 GitHub Actions tts.yml，MiniMax 系统音色「真诚青年」，已有 Secret 不读取、不重设；正式新一期运行时核验实际输出。
- 先运行 render.yml mode=snap；检查横竖安全区、字幕、封面、日志；正式渲染与混音需单独通过验收。原曲素材不复制到公开仓库；音乐必须确认为用户提供或授权文件库内可用的素材，否则用原创或无 BGM。避免假定既存的全渲染流程在新环境已成功。
- 发布：每一期必须主人明确确认；B站调用原投稿工作流；视频号/抖音只有确认才写 release/shipin-* 或 release/douyin-*；已有 Muse 消费端不重装、不重复推送；发布前核对 AI 标识要求、重复投稿防护、时间及发布文案。未确认绝不发布。
- 当前 main 中封面规范仍引用不可访问 Claude Artifact，已有历史封面源文件可作真实版式参考；原独立 cover skill 尚未完全恢复。若需逐字复刻原规范，请补存原文。
