# 话个明白 · B站投稿中转

私有仓库。每期成片由 Claude 打成一个 zip（横版切片 + 16:9 封面 + `发布信息.yaml`），作为**草稿 Release** 推到这里。账号主人确认后草稿被发布，GitHub Actions 自动用 [biliup](https://github.com/biliup/biliup) 投稿到 B站，结果写回 Release 说明。

## 一次性设置

1. 在任意一台电脑上下载 biliup，执行 `biliup login` 扫码登录，得到 `cookies.json`。
2. 本仓库 → Settings → Secrets and variables → Actions → New repository secret
   - Name：`BILIUP_COOKIES`
   - Secret：`cookies.json` 的全部内容，原样粘贴
3. 登录过期时（投稿失败、日志提示登录失效），重新做第 1、2 步，覆盖这个 Secret。

## 每期

- Claude 推送草稿 Release，标签形如 `ep-20261205-yunzhen`。
- 发布草稿 → 自动投稿（约 5–15 分钟）。失败时 GitHub 会给你发邮件。
- 成功后 Release 说明里会写上 B站链接，并附一个 `publish-record.json`；同一期再次发布会被拦下，确实要重投请在 Actions 里手动运行并勾选 force。
- 只想预检：Actions → 投稿到B站 → Run workflow，填标签并勾选「只预检」。

## 注意

- GitHub 的服务器在海外，B站可能把它当成异地登录。第一次投稿后留意手机上 B站的安全提醒。
- 投稿用的是 B站非公开接口，biliup 失效时等它更新即可，工作流每次都会下载 biliup 最新版。
