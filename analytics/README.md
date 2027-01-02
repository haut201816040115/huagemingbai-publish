# 数据回流台账

公开仓库只保留播放和互动数据。成交金额、收入、订单明细不写入本目录，由账号主人本地或私有素材库保存。观众评论去标识后再进选题池。

## 文件

| 文件 | 一行代表 |
|---|---|
| `episodes.csv` | 一条已发布视频或切片 |
| `metrics.csv` | 一次采样（`episode_id + platform + format + snapshot` 去重） |
| `topic-scores.csv` | 一道候选题的评分 |
| `weekly/YYYY-Www.md` | 一周复盘 |

## episodes.csv 字段

`episode_id, parent_episode_id, series, platform, format, published_at, url_or_id, title, category, collection, palette, hook_type, duration_sec, has_live_footage, product_category, commercial, source_commit, spec_version`

B 站横版和竖版切片分别记录。`parent_episode_id` 用于切片关联原片。平台没有的字段留空。

## metrics.csv 字段

`episode_id, platform, format, snapshot, captured_at, hours_since_publish, views, retention_3s, avg_watch_sec, completion_rate, likes, coins, favorites, shares, comments, danmaku, new_followers, search_views, product_clicks, orders, revenue, source, notes`

- `snapshot`：`48h` / `7d` / `manual`
- 从实际公开时间起算，发布公开后 48–72 小时采集；7 天可再补一次
- 平台没有的指标留空，不填 0
- **公开文件里 `revenue` 保持空**，不要把成交金额写进本仓库

第一阶段由账号主人上传平台截图或导出表格，制作流程只整理和提醒，不抓取登录凭据，也不自动评论。每天选题前先列出已到期但缺数据的条目。

历史 `records/*.json` 没有播放数据，对应字段留空即可，不要改写那些投稿记录。
