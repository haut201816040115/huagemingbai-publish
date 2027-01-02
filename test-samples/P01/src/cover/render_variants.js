// Variant renderer for the copied HTML cover template. No publishing side effects.
const {chromium}=require(process.env.PW || 'playwright');
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
 const [out='preview']=process.argv.slice(2);
 fs.mkdirSync(out,{recursive:true});
 const opts={args:['--allow-file-access-from-files','--no-sandbox']};
 if(process.env.CHROME)opts.executablePath=process.env.CHROME;
 const browser=await chromium.launch(opts);
 let errs=[];
 for(const version of ['A','B','C']){
   const sizes=version==='A'?[['3x4',1080,1440],['4x3',1440,1080],['9x16',1080,1920],['16x9',1920,1080]]:[['3x4',1080,1440]];
   for(const [name,w,h] of sizes){
    const p=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    p.on('pageerror',e=>errs.push(String(e)));
    const url=pathToFileURL(path.join(__dirname,'cover.html')).href + '?w='+w+'&h='+h+'&version='+version;
    await p.goto(url); await p.evaluate(()=>window.ready);
    const dest=path.join(out,version==='A'?'cover_'+name+'.png':'cover_'+version+'_'+name+'.png');
    await p.screenshot({path:dest});await p.close();
    console.log(dest);
   }
 }
 await browser.close();
 if(errs.length)throw Error(errs.join('\n'));
})().catch(e=>{console.error(e);process.exit(1)});
