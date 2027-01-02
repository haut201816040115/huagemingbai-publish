# 制作规范（2027-01-02 起）

每日选题和制作任务从本目录读规则。规范版本：`2027-01-02`。

冲突时按这个顺序，前者覆盖后者：

1. 合规规则（人工确认后才发布、不提交密钥和私有 BGM、不把私人原图写入公开仓库）
2. 系列专项规范 `skills/series/*/SKILL.md`
3. 公共规范 `renji-hit-formula`、`renji-motion-system`、`renji-cover-system`、`production-common`
4. 历史样例和旧分支上的说明

## 阅读顺序

1. `production-common/SKILL.md`：跨模型交接、数据回流、周复盘、发布前检查
2. `renji-hit-formula/SKILL.md`：选题评分、标题、逐字稿、互动、合规底线
3. `renji-cover-system/SKILL.md`：封面版式、尺寸、调色板、防撞色
4. `renji-motion-system/SKILL.md`：动画、配音、字幕、BGM、交付
5. 对应系列：`series/huagemingbai`、`series/zaogemingbai`、`series/paigemingbai`

动画套件和模板在仓库内的 `templates/`，新一期从最新 `main` 建分支并复制。不要再从 Claude Artifact 或固定本机路径取套件。

三个系列维持**每天各 1 条**。只升级内容质量、规范和模板。

封面规则以本仓库 `renji-cover-system` 为准。

改规则就改这里的文件。合并后请把三个系列的定时任务确认指向 `main`（定时任务本身不在仓库里）。
