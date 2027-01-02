// node cover.js <cover.html> <out_dir> [name]
// 输出平台实际像素：3:4 / 9:16 / 4:3 / 16:9，deviceScaleFactor=1，另附 180px 缩略检查。
// Playwright 用环境变量 PW，或从 node_modules 解析 playwright；Chromium 用 CHROME，否则走 Playwright 默认路径。
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PW || 'playwright');
(async () => {
  const [src, out, nameArg] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const launch = { args: ['--allow-file-access-from-files'] };
  if (process.env.CHROME) launch.executablePath = process.env.CHROME;
  const browser = await chromium.launch(launch);
  const sizes = [['3比4', 1080, 1440], ['9比16', 1080, 1920], ['4比3', 1440, 1080], ['16比9', 1920, 1080]];
  const errs = [];
  for (const [tag, w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
    await page.goto('file://' + path.resolve(src) + `?w=${w}&h=${h}`);
    await page.evaluate(() => window.ready || document.fonts.ready);
    const name = nameArg || (await page.evaluate(() => window.COVER_NAME || document.title || 'cover'));
    const f = path.join(out, `封面_${name}_${tag}.png`);
    await page.screenshot({ path: f });
    const g = await browser.newPage({ viewport: { width: 180, height: Math.round(180 * h / w) }, deviceScaleFactor: 1 });
    const gh = path.join(out, `_glance_${tag}.html`);
    fs.writeFileSync(gh, `<body style="margin:0"><img src="${encodeURI(path.basename(f))}" style="width:180px;display:block"></body>`);
    await g.goto('file://' + path.resolve(gh)); await g.waitForTimeout(150);
    await g.screenshot({ path: path.join(out, `glance_${tag}.png`) }); await g.close(); fs.unlinkSync(gh);
    console.log('cover', f); await page.close();
  }
  if (errs.length) console.log(errs.join('\n'));
  await browser.close();
})();
