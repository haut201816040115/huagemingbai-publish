# Huagemingbai · Zaogemingbai · Paigemingbai — publishing repo

[中文](README.md) | **English**

Production and publishing pipeline for three short-video channels. Scripts and animations follow `skills/` and are not tied to one model. GitHub Actions synthesise the voice-over and render the videos. Publishing goes through a Bilibili workflow and through browser-automation scripts running on a local machine. Each series still publishes one video per day. Spec version `2027-01-02`.

| Channel | Platform | Content | Format | How it is published |
|---|---|---|---|---|
| **话个明白** (Huagemingbai) | Bilibili | Everyday science questions, narrated animation with subtitles, 5–7 min | Landscape 16:9 (portrait too) | Actions workflow "投稿到B站" |
| **造个明白** (Zaogemingbai) | WeChat Channels (视频号) | How everyday food and objects are made, 2–3 min | Portrait 9:16 | Channels publisher script on a local machine |
| **拍个明白** (Paigemingbai) | Douyin | How light works when photographing people, 1–1.5 min | Portrait 9:16 | Douyin publisher script on a local machine (`douyin/publisher/`) |

**Every episode is published only after a human confirms it.** Pushing branches, voice-over and rendering never publish anything; only after confirmation is the Bilibili workflow run, or the files pushed into a `release/` folder.

## Contents

- [How an episode is made](#how-an-episode-is-made)
- [Voice-over and rendering](#voice-over-and-rendering)
- [Publishing: Bilibili (话个明白)](#publishing-bilibili-话个明白)
- [Publishing: WeChat Channels (造个明白)](#publishing-wechat-channels-造个明白)
- [Publishing: Douyin (拍个明白)](#publishing-douyin-拍个明白)
- [Status lines in the Release body](#status-lines-in-the-release-body)
- [Workflows](#workflows)
- [Repository layout](#repository-layout)
- [Secrets and local config](#secrets-and-local-config)
- [Notes](#notes)

## How an episode is made

```
topic → script and storyboard → voice-over (tts) → frame check / render (render) → human confirmation → publish
```

1. **Topic**: a few topics are suggested every day; the chosen one goes into a topic pool and is not suggested again. The Bilibili pool is `选题池.md` in this repo.
2. **Production**: each episode lives on its own branch, e.g. `ep-20261222-stuffy-room` (Bilibili) or `claude/...` (Channels, Douyin). Sources go under `src/`; the Douyin series lives under `douyin/`.
3. **Voice-over and rendering**: run "合成配音" (tts) and "渲染成片" (render) by hand in Actions; results are committed back to the episode branch.
4. **Publish after confirmation**: see the three publishing lines below.

## Voice-over and rendering

- **Voice-over** (`tts.yml`): reads the script on the branch (default `src/逐字稿.txt`; Douyin uses `douyin/epNN/逐字稿.txt`), synthesises narration with MiniMax TTS (voice "真诚青年"), and commits narration, subtitles and timing to `src/vo/`.
- **Rendering** (`render.yml`): `snap` renders a contact sheet of a few frames; `full` renders landscape and portrait versions and mixes audio; `mux` only remixes audio.
- **Background music**: We Never (Remix). It is **not stored in this repo**. At mix time the workflow fetches `audio/remix.mp3` from the private assets repo `haut201816040115/huagemingbai-assets` using the `ASSETS_TOKEN` secret.

### Script format

- One sentence per line; a blank line starts a new paragraph.
- A line containing only `~1.5` adds a 1.5-second pause.
- Write tricky readings as `{一九九二|1992}`: the voice reads the first part, the subtitle shows the second.

## Publishing: Bilibili (话个明白)

After confirmation, run "投稿到B站" (`publish.yml`) in Actions with the episode branch name. It uploads the landscape video in `episode/` with [biliup](https://github.com/biliup/biliup), records the BV id in `records/`, then deletes the episode branch. Tick "只预检" (dry run) to check first.

Upload info lives in `episode/发布信息.yaml` on the branch:

```yaml
title: "Title, up to 80 characters"
desc: "Description"
tags: [科普, 冷知识]          # 1–10 tags
cover: "cover_16x9.png"       # 16:9 cover
tid: 201                      # category id
dtime: "YYYY-MM-DD HH:MM"     # optional, see below
```

- **Publish time**: defaults to the next 19:00 (at least 2 hours ahead; after 17:00 it moves to the next day). Set `dtime: "YYYY-MM-DD HH:MM"` for a specific time, or `dtime: now` to publish as soon as it passes review.
- Running the same episode twice is blocked; tick force to re-upload on purpose.

## Publishing: WeChat Channels (造个明白)

WeChat Channels has no upload API for personal accounts, so a browser-automation script on an always-on cloud PC (Muse) publishes. That script is not in this repo.

1. After confirmation, push the video, cover and `publish.yaml` to `release/shipin-<3-digit number>-<english-name>/` on the episode branch (e.g. `release/shipin-005-dongli/`).
2. The script on the cloud PC scans every branch for `release/shipin-*/`, creates a Release with the same tag name, publishes in the Channels assistant, and writes the result back to the Release body.

```yaml
description: "Opens with a question, plus 2–3 #topics"
short_title: "Short title, 6–16 characters"
cover: "cover_9x16.png"
collection: 造个明白
original: true
ai_declaration: false
location: none
publish_time: "YYYY-MM-DD HH:MM"   # empty = publish now
product_category: "Product category for this episode (reference for the owner only)"
```

## Publishing: Douyin (拍个明白)

Same approach as WeChat Channels. The publisher script lives in this repo under `douyin/publisher/` and runs on the same cloud PC. The series sources are under `douyin/` on branch `claude/douyin-paigemingbai`.

1. After confirmation, push `video.mp4`, the covers and `publish.yaml` to `release/douyin-<3-digit number>-<english-name>/` on the branch (e.g. `release/douyin-001-taiyang/`). **Do not create this folder before confirmation** — the script publishes whatever it finds there.
2. `douyin_publish.py` runs on a schedule on the cloud PC: for each new folder it creates a prerelease Release with the same tag, downloads the files from that tag, opens Douyin Creator Center in a browser with a saved login, fills in title, description, topics and both covers, publishes now or schedules it, writes the result back to the Release, and turns it into a full release on success.

```yaml
title: "Title, up to 30 characters"
description: "Description text, without topics"
topics: [摄影, 人像摄影, 摄影用光]   # without #, added one by one as topics
video: video.mp4
cover_vertical: cover_3x4.png       # portrait cover 3:4
cover_horizontal: cover_4x3.png     # landscape cover 4:3, optional
collection: ""                       # collection name, must already exist on Douyin; empty = none
ai_declaration: false                # default: no declaration; true ticks "内容由AI生成"
publish_time: "YYYY-MM-DD 20:00"     # Beijing time, default 20:00 daily; empty or now = publish now
```

- Douyin can only schedule between 2 hours and 14 days ahead. If a folder arrives less than 2 hours before its time, the script waits and publishes right at that time; times more than 14 days ahead wait. The machine must be on at publish time.
- Installation, QR login, the dry run (`--dry-run`, never clicks publish) and a ready-made install prompt for Muse are in [`douyin/publisher/README.md`](douyin/publisher/README.md) (Chinese).

## Status lines in the Release body

Both the Channels and Douyin publishers append one line per step to the Release body, as `status | time | machine`:

| Status | Meaning |
|---|---|
| 待发布 (queued) | The script found a `release/` folder and created the Release |
| 发布中 (publishing) | Uploading and filling in the form |
| 已发布 (published) | Done (Douyin says whether it was scheduled or immediate); the Release becomes a full release |
| 需要扫码登录 (QR login needed) | Login expired; scan the QR code in the cloud PC browser (headless Douyin setups: scan `logs/login-qr.png`) |
| 需要短信验证 (SMS check needed) | The platform asks for identity verification; the script never types codes, finish it in the browser window |
| 发布失败 (failed) | Followed by the step that failed; after 3 failures the episode is not retried |
| 需要人工确认 (check by hand) | Publish was clicked but no result came back; the script will not retry, check the platform dashboard |

## Workflows

All are manual only (Run workflow in Actions); none run on push, PR or comments.

| Workflow | What it does | Publishes? |
|---|---|---|
| 合成配音 (`tts.yml`) | Synthesises narration from the branch script, commits to `src/vo/` | No |
| 渲染成片 (`render.yml`) | `snap` frame check; `full` renders both formats and mixes; `mux` remixes audio only | No |
| 自检 (`selftest.yml`) | Checks biliup installs, the Bilibili login is valid, and runs an upload dry run | No |
| 自检：从素材仓库取 BGM (`bgm-check.yml`) | Only checks that `ASSETS_TOKEN` can fetch the music and build the soundtrack; no render, no commit | No |
| 投稿到B站 (`publish.yml`) | Uploads the video in `episode/` to Bilibili, records the BV id, deletes the episode branch | Yes |

## Repository layout

| Path | Contents |
|---|---|
| `.github/workflows/` | The five workflows above |
| `skills/` | Production rules: `renji-motion-system` (animation, voice, delivery specs), `renji-hit-formula` (topics, titles, scripts, storyboards) |
| `tools/vo.py` | Narration, subtitles and timing via MiniMax |
| `bili_publish.py` | Bilibili upload script; reads `发布信息.yaml`, calls biliup |
| `check_login.py` | Read-only check that the Bilibili login is valid |
| `douyin/publisher/` | Douyin publisher, Windows scheduled-task script, test sample for dry runs, install guide |
| `records/` | Bilibili upload records (time, BV id, title) |
| `选题池.md` | Bilibili topic pool and status |

Common folders on an episode branch:

| Path | Contents |
|---|---|
| `src/逐字稿.txt` | Narration script |
| `src/kit/`, `src/ep/` | Animation kit and this episode's timeline |
| `src/vo/` | Synthesised narration (vo.wav, subtitles, timing) |
| `src/snaps/` | Frame contact sheets and covers |
| `episode/` | Bilibili landscape video and `发布信息.yaml` |
| `deliver/` | Portrait video |
| `douyin/` | Douyin series notes, season plan, per-episode scripts and render scripts |
| `release/shipin-*/`, `release/douyin-*/` | Created only after confirmation; files to publish on Channels or Douyin |

## Secrets and local config

Three secrets under Settings → Secrets and variables → Actions (names and purposes only; never put the values in any file):

| Name | Purpose | Used by |
|---|---|---|
| `BILIUP_COOKIES` | Bilibili login: the full `cookies.json` produced by `biliup login` on your own machine | Bilibili upload, self-test |
| `MINIMAX_API_KEY` | MiniMax platform API key | Voice-over |
| `ASSETS_TOKEN` | Fine-grained token with read-only Contents access to the private repo `huagemingbai-assets` only | Rendering, music self-test |

The Channels and Douyin publishers run on the cloud PC and do not use Actions secrets:

- They use a fine-grained token limited to this repo with Contents read and write, stored in a local `.env`.
- Platform logins are kept in a local browser profile; scan again when they expire.
- `.env`, browser profiles and logs never go into the repo.

## Notes

- **Never commit songs or other assets here.** Music lives only in the private repo `huagemingbai-assets`; `.gitignore` blocks `remix.mp3` and `.assets/`.
- **Never commit `cookies.json`, `.env` or any token.** Secrets live only in Actions secrets or a local `.env`, and the scripts never print them.
- **Use English file names in release folders** (`video.mp4`, `cover_9x16.png`, `cover_3x4.png`); GitHub turns Chinese file names into underscores. Folder names follow `platform-3digitnumber-englishname`.
- **Do not create a `release/` folder before confirmation.** The cloud PC script publishes whatever it finds.
- On 2026-12-22 the whole history was rewritten to remove the music file, so every commit id changed. Re-clone old local copies; do not pull or merge old branches, or the song comes back.
- GitHub runners are overseas, so Bilibili may treat uploads as a login from elsewhere; watch for security notices in the Bilibili app. biliup uses unofficial APIs; the workflow pins a tested version.
- Channels and Douyin rely on browser automation, so page selectors can break when the platforms change. For Douyin, use `--dry-run --local sample` to find the problem first; a dry run never clicks publish.
