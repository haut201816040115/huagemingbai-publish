---
name: "production-common"
description: "三个系列共用的制作交接、数据回流、周复盘和发布前检查。新一期从 main 复制 templates/，不绑定某个模型。"
---

# 公共制作流程

规范版本 `2027-01-02`。三个系列维持每天各 1 条。每一期都要人工确认后才发布。

## 新一期怎么开始

1. 从最新 `main` 建分支。
2. 复制 `templates/kit/` → `src/kit/`，`templates/svg/` → `src/ep/`，`templates/cover/cover.html` → `src/cover/`。
3. 填写 `src/制作说明.yaml`（用 `templates/制作说明.yaml`）。其中 `hooks` 是 A/B/C 三个版本的列表，选定结果写在同级字段 `chosen_hook`。`palette` 默认留空，必须另填并写 `palette_reason`。
4. 拍个明白：人像题可走 `templates/douyin/` 或 SVG；非人像题用公共 SVG 模板，不要套 V2 人像。路径用相对路径，不写 `/home/user/ep1` 这类本机路径。
5. 句数和场数由逐字稿和 `scenes.json` 决定，不要写死 100 句或 25 场。

发布信息模板在 `templates/publish/`，不要放进 `release/`。

## 实际发布位置

| 系列 | 平台 | 确认后做什么 |
|---|---|---|
| 话个明白 | B 站 | 手动运行「投稿到B站」 |
| 造个明白 | 视频号 | 把文件推到当期分支 `release/shipin-<三位期数>-<英文名>/`。脚本在云电脑，不在本仓库 |
| 拍个明白 | 抖音 | 把文件推到 `release/douyin-<三位期数>-<英文名>/`。脚本在 `douyin/publisher/` |

没确认之前不要建 `release/`。云电脑脚本扫到就会发。

视频号和抖音在创建 `release/` 前，先运行：

```
python tools/preflight_publish.py --platform shipinhao --folder <目录>
python tools/preflight_publish.py --platform douyin --folder <目录> --require-collection
```

## 数据回流

- 台账：`analytics/episodes.csv`、`analytics/metrics.csv`
- 公开后 48–72 小时采集；从实际公开时间起算
- 平台没有的指标留空
- 收入金额不写进公开仓库
- 每天选题前先列出到期但缺数据的条目
- 周复盘用 `analytics/weekly/README.md` 的模板

## 实拍

目前暂不实拍，继续纯动画。分镜仍可预留实拍插槽。没有素材时 `tools/compose_footage.py` 保留动画成片，检查脚本不得因缺少实拍报错。有素材时再插入，并保证字幕可见。

## 抖音 AI 声明

维持默认不开启：`ai_declaration: false`。需要时由主人手动改为 `true`。预检只检查该字段是不是布尔值。

## 合并后

抖音发布脚本是复制到云电脑运行的，合并本仓库不会自动更新云电脑。需要主人确认后再更新该副本，并先 `--dry-run`。
