// Adapted from templates/kit/cover.js; true 1x dimensions, three editorial variants.
const { chromium } = require(process.env.PW || 'playwright');
const fs=require('fs'), path=require('path'), {pathToFileURL}=require('url');
(async()=>{
  const out=path.resolve('preview'); fs.mkdirSync(out,{recursive:true});
  const options={args:['--allow-file-access-from-files','--no-sandbox']};
  if(process.env.CHROME)options.executablePath=process.env.CHROME;
  const browser=await chromium.launch(options);
  const sizes=[['3比4',1080,1440],['9比16',1080,1920],['4比3',1440,1080],['16比9',1920,1080]];
  for(const v of ['A','B','C'])for(const [tag,w,h] of sizes){
    const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    const errs=[];page.on('pageerror',e=>errs.push(String(e)));
    await page.goto(pathToFileURL(path.resolve('src/cover/cover.html')).href+`?w=${w}&h=${h}&v=${v}`);
    await page.evaluate(()=>window.ready);
    if(errs.length)throw new Error(errs.join('\n'));
    const name=v==='A'?`封面_金属木头_${tag}.png`:`备选_${v}_${tag}.png`;
    const dest=path.join(out,name);
    await page.screenshot({path:dest});
    const glance=await browser.newPage({viewport:{width:180,height:Math.round(180*h/w)},deviceScaleFactor:1});
    await glance.goto(pathToFileURL(dest).href);
    await glance.evaluate(()=>{document.body.style.cssText='margin:0;overflow:hidden;background:transparent'; const im=document.querySelector('img'); im.style.cssText='display:block;width:180px;height:auto;margin:0';});
    await glance.screenshot({path:path.join(out,'glance_'+name)});
    await glance.close();await page.close();
    console.log('cover '+name);
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
