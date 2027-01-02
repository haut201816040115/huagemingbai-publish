// node render.js <episode_dir> <out.mp4> <f0> <f1> <fps> <169|916>
// Renders frames [f0,f1) at <fps>; also writes <out>.cues.json (sound cues + pacing warnings) on the first chunk.
const { chromium } = require(process.env.PW || 'playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
(async () => {
  const [ep, out, s, e, fpsA, r] = process.argv.slice(2);
  const fps = +fpsA, f0 = +s, f1 = +e, V = r === '916', W = V ? 1080 : 1920, H = V ? 1920 : 1080;
  const launch = { args: ['--allow-file-access-from-files'] };
  if (process.env.CHROME) launch.executablePath = process.env.CHROME;
  const browser = await chromium.launch(launch);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const errs = []; page.on('pageerror', (er) => errs.push(String(er)));
  await page.goto('file://' + path.resolve(ep, 'index.html') + '?r=' + r);
  await page.evaluate(() => window.ready);
  await page.evaluate(() => window.renderAt(0));
  if (f0 === 0) fs.writeFileSync(out + '.cues.json', JSON.stringify(await page.evaluate(() => ({ cues: window.SFX_CUES || [], warnings: window.KIT_WARNINGS || [] })), null, 1));
  // default: lossless chain (PNG frames -> x264 qp 0 yuv444p), so the only lossy step is the final delivery encode.
  // FAST=1 keeps the old quick preview path (JPEG q94 -> crf 12 yuv420p).
  const FAST = process.env.FAST === '1';
  const ff = spawn('ffmpeg', FAST
    ? ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', '-pix_fmt', 'yuv420p', out]
    : ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'ultrafast', '-qp', '0', '-pix_fmt', 'yuv444p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = f0; f < f1; f++) {
    await page.evaluate((t) => window.renderAt(t), f / fps);
    const buf = await page.screenshot(FAST ? { type: 'jpeg', quality: 94 } : { type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise((res) => ff.stdin.once('drain', res));
    if ((f - f0) % 600 === 0) console.log(`[${path.basename(out)}] ${f}/${f1} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise((res) => ff.on('close', res));
  if (errs.length) console.log('PAGE ERRORS:', errs.slice(0, 5).join('\n'));
  console.log(`[${path.basename(out)}] done ${f1 - f0} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  await browser.close();
})();
