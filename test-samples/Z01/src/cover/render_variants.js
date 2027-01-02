// Adaptation of templates/kit/cover.js. The requested platform is 9:16 only;
// deviceScaleFactor 1 ensures exact 1080×1920 and we still run 180px glance checks.
const {chromium} = require(process.env.PW || 'playwright');
const fs=require('fs'),path=require('path');
(async()=>{
 const out=process.argv[2]||'preview'; fs.mkdirSync(out,{recursive:true});
 const opts={args:['--allow-file-access-from-files','--no-sandbox']};
 if(process.env.CHROME)opts.executablePath=process.env.CHROME;
 const browser=await chromium.launch(opts);
 try{
  const errors=[];
  for(const v of ['A','B','C']){
   const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
   page.on('pageerror',e=>errors.push(String(e)));
   await page.goto('file://'+path.resolve(__dirname,'cover.html')+'?w=1080&h=1920&pal=pine&v='+v);
   await page.evaluate(()=>window.ready);
   const f=path.join(out,'cover_'+v+'_9x16.png');
   await page.screenshot({path:f});
   const g=await browser.newPage({viewport:{width:180,height:320},deviceScaleFactor:1});
   const gh=path.join(out,'_glance_'+v+'.html');
   fs.writeFileSync(gh,'<html><body style="margin:0"><img src="'+path.basename(f)+'" style="width:180px;height:320px;display:block"></body></html>');
   await g.goto('file://'+path.resolve(gh));await g.locator('img').evaluate(img=>img.decode());await g.screenshot({path:path.join(out,'glance_'+v+'.png')});
   fs.unlinkSync(gh);await g.close();await page.close();
  }
  fs.copyFileSync(path.join(out,'cover_A_9x16.png'),path.join(out,'cover_9x16.png'));
  if(errors.length)throw Error(errors.join('\n'));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
