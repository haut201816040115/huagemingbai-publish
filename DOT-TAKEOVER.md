# 奥特曼接管「明白」系列（2026-12-27）

迁移验收分支：`dot/migration-smoke`。这是安全测试/迁移参考，不是待发布分支。不要在本分支创建 release/、触发投稿或合并历史成片到 main。

## 已核验
- main 的 README、skills 和选题池；B站每日选题由 Dot 云端负责，北京时间每日 11:40（B站）、12:20（视频号）、13:00（抖音）分别推送，每天推荐三题并维护选题池。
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
 

## 12-27 首集风格复盘（用户明确不接受 Canvas 信息图版）
- 直接复用 B站 12-25 正式成片 `65082a6cae2962fd11c5051e0657a0b867ffd0e3` 的 `src/kit/engine.js`、`kit.js`、`kit.css`、`render.js`（原发布后删除分支，Git 对象仍可访问），另一参考是 12-24 `072cdb8fdcab657f16831c98bcfd8fa5ac0364c2`。可从这两个提交查看 `src/snaps` 和 `episode` 的实际画面；旧视频仅用于风格对照。不要改用自写纯 Canvas/PPT 信息图。
- 原版 A+ 会动封面：cobalt 等高饱和三色主题、超粗动态大字、圆脸角色表情/肢体动作、白色 SVG 线条、强调色表示核心因果、角落小 HUD、低对比视差圆形背景。大字不是字幕复读，图形随着旁白逐句揭示机制。
- 底层 `E.to`/`E.set` 是确定性关键帧与缓动、`E.render(t)` 可任意跳帧；`K.cam`/`K.cut` 镜头、`K.say` 文字遮罩、`K.char` 角色、`K.tr` 转场、`K.S/E/vo` 音频时间锚定；`E.onFrame` 实现真实机制运动与路径。`timeline.js` 需要逐句设计图形动作、状态变化，不只换文案或展示静图。
- GitHub 原 `render.yml` 以 Chromium/Playwright 90fps 无损取帧并通过 FFmpeg 三合一至 30fps，横竖双版；先做 15–30 秒连续有声风格样片（手机静音看动作是否自解释、低音量看旁白能否听清），用户认可后再出整集。抽帧是布局检查而不是动态质量验收。首次修订小样独立分支 `dot/cocktail-style-preview`，不发布、不写 release、不覆盖上一版。保持低响度原创音效及现有 MiniMax；正式版若无授权可用音乐文件，不取旧曲。平台投稿时确认 AI 声明实际设置，不因未在视频内显示 AI 字样而遗漏。

## 12-27 原配乐接续验收
用户在 17:22（北京时间）认可原版引擎的 15 秒动画，明确指出原工作流连接其私有 GitHub 素材库，并希望继续使用既存 BGM。连接器确认 `huagemingbai-assets` 是用户的私有素材库，指定原始文件存在；原有 GitHub Actions `ASSETS_TOKEN` 只读连接执行成功，[混音验收运行](https://github.com/haut201816040115/huagemingbai-publish/actions/runs/52087735689) 读取该用户保存文件，原样片画面不变。BGM 0.24、音效 0.12、旁白驱动 sidechain（阈值 0.012、比率 12、起 100ms、回 400ms），实际整体 -15.3 LUFS、真峰值 -1.5 dBFS。15 秒加 BGM 小样已发用户试听。原始音乐、私有文件和凭证不提交公开仓库或传送给第三方；只用用户授权的现有素材编辑混音，不从外部网站取曲或生成缺失段落。仅在用户认可后完成整期，仍需投稿前明确批准。

## 12-28 视频号 Muse 交付链路验收
- 已证实：第010期牛油火锅底料在新的 `ep-20261228-shipin-hotpot` 生产分支创建正确 `release/shipin-010-hotpot/` 后，Muse 仍只识别第009期。迁移到此前第009期已实际成功发布的 `claude/project-thread-nto49y` 分支后，Muse 于北京时间17:20创建回执并开始投稿，17:22提示扫码登录。这证实旧分支可消费，不证明 Muse 具体过滤实现。
- 后续视频号独立制作分支仅留源文件和 `deliver/` 原画质；确认发布后，在原可识别的 `claude/project-thread-nto49y` 分支单次提交 `release/shipin-<NNN>-<slug>/{video.mp4,cover_9x16.png,publish.yaml}`，保留既有期数与文件。完整无损拼接的成片、封面、YAML 一次提交，正确填写实际 AI 声明，勿在多个活动分支放同名待发布目录。抖音用既有 `claude/douyin-paigemingbai`。不创建假回执、不替代 Muse 登录、不重复提交。
- GitHub 发布包成功不是平台投稿成功，须以同一 tag 的 Muse Release 最新状态反馈。`需要扫码登录` 仅通知用户去 Muse 扫其新二维码；`已发布` 才确认发布。第010期回执：https://github.com/haut201816040115/huagemingbai-publish/releases/tag/shipin-010-hotpot 。
- B站12月28日 `dot/reminder-memory-master` 已归档最终原画质横竖切片与源文件（634a79a6db54bb28a23fac03a5c86f32ba671ca1），原发布工作流已成功提交并19:00定时（BV1NG1fzuEHv）；避免分支自动删除时遗失母版。
