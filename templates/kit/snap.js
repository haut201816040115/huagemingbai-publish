// node snap.js <episode_dir> <out_dir> <169|916> [guides] kNN|seconds ...   → PNG stills + pacing warnings
const { chromium } = require(process.env.PW || 'playwright');
const fs = require('fs'), path = require('path');
(async () => {
  let [ep, out, r, ...ts] = process.argv.slice(2); const guides = ts[0] === 'guides'; if (guides) ts = ts.slice(1);
  const V = r === '916', W = V ? 1080 : 1920, H = V ? 1920 : 1080; fs.mkdirSync(out, { recursive: true });
  const launch = { args: ['--allow-file-access-from-files'] };
  if (process.env.CHROME) launch.executablePath = process.env.CHROME;
  const browser = await chromium.launch(launch);
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
  await page.goto('file://' + path.resolve(ep, 'index.html') + `?r=${r}${guides ? '&guides=1' : ''}`);
  await page.evaluate(() => window.ready);
  await page.evaluate(() => window.renderAt(0));
  for (const a of ts) { const t = a[0] === 'k' ? 0.390 + 0.5319 * parseFloat(a.slice(1)) : parseFloat(a); await page.evaluate((t) => window.renderAt(t), t); await page.screenshot({ path: `${out}/t_${t.toFixed(2).padStart(7, '0')}.png` }); }
  if (errs.length) console.log(errs.join('\n'));
  await browser.close();
})();
