// 造个明白 · 腊八蒜 · 第13期 / original Renji deterministic SVG motion kit.
window.buildAll=function(){
 const B=window.BUILD||{}, V=window.VO, dur=B.dur||V.dur+1;
 if(!V||V.sentences.length!==10)throw new Error("Expected 10 timed narration lines");
 const K=KIT.init({pal:'vermil',name:'造个明白',dur,vo:V,amp:t=>t<4?.18:.23});
 const {C,S,$}=K, {to,set}=E, ink=C.ink, acc=C.acc, bg=C.bg, deep=C.deep, darker=C.deeper;
 const sec=t=>({s:t}), at=(i,d=0)=>K.vo(i).s+d, end=i=>K.vo(i).e;
 const p=(d,col=ink,w=10,f='none')=>'<path d="'+d+'" fill="'+f+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const t=(x,y,txt,fs=50,col=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+fs+'" font-family="Noto Sans CJK SC" font-weight="900" fill="'+col+'" text-anchor="middle">'+txt+'</text>';
 const rect=(x,y,w,h,col=ink,sw=9,fill='none',r=20)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+col+'" stroke-width="'+sw+'"/>';
 const cir=(x,y,r,col=ink,op=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" opacity="'+op+'"/>';
 const ring=(x,y,r,col=ink,w=9)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>';
 const g=(id,x,y,h)=>'<g id="'+id+'" data-bt="translate('+x+' '+y+')" transform="translate('+x+' '+y+')">'+h+'</g>';
 const arrow=(x,y,xx,yy,col=ink,w=10)=>{const a=Math.atan2(yy-y,xx-x),l=28;return p('M'+x+' '+y+' L'+xx+' '+yy+' M'+(xx-l*Math.cos(a-.6))+' '+(yy-l*Math.sin(a-.6))+' L'+xx+' '+yy+' L'+(xx-l*Math.cos(a+.6))+' '+(yy-l*Math.sin(a+.6)),col,w)};
 const tick=(col=acc)=>p('M-35 0 L-9 31 L46 -39',col,15);
 const cross=(col=acc)=>p('M-34 -34 L34 34 M34 -34 L-34 34',col,14);

 const CREAM='#FFF5D6', WARM='#E5C998', LIGHT='#F9EAC1', GREEN='#9BCD69', G2='#46964D', G3='#2A693E', BLUE='#426AC5', YELLOW='#F0C850', VINEGAR='#F6D7A2', DARK='#93412C';
 K.svg.insertAdjacentHTML('beforeend','<defs><linearGradient id="labaWhite" x1="0%" y1="8%" x2="90%" y2="80%"><stop offset="0" stop-color="#FFFCE9"/><stop offset="0.52" stop-color="#F4E5B9"/><stop offset="1" stop-color="#CBAF75"/></linearGradient><linearGradient id="labaGreen" x1="5%" y1="0%" x2="95%" y2="90%"><stop offset="0" stop-color="#C7E39A"/><stop offset="0.48" stop-color="#79B660"/><stop offset="1" stop-color="#2F7548"/></linearGradient><linearGradient id="labaYellow" x1="0%" x2="100%" y1="0%" y2="100%"><stop stop-color="#E9DC92"/><stop offset="1" stop-color="#A6A34E"/></linearGradient></defs>');
 const heads=["蒜绿了，不是染的","白蒜＋米醋","挑选 · 去皮 · 洗净 · 沥干","装罐，醋浸没","蒜瓣内部的变化","酶促与后续反应","蓝＋黄，显绿色","冷藏影响变色","绿色也会褪去","配饺子？还是拌面？"];
 const xform=(x,y,sc,content,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+sc+')">'+content+'</g>';
 const clove=(c='white')=>{const fill='url(#laba'+({white:'White',green:'Green',yellow:'Yellow'}[c]||'White')+')';const stroke=c==='green'?G3:c==='yellow'?'#77763D':'#A58350';return p('M-8 -111 Q39 -81 60 -36 Q87 20 67 66 Q47 107 -8 110 Q-56 104 -69 63 Q-83 18 -39 -38 Q-15 -72 -8 -111 Z',stroke,7,fill)+p('M-5 -83 Q30 -36 33 8 Q34 55 5 86',c==='green'?'#DCEDB0':'#FFFBE0',6)+p('M-37 88 Q-4 103 32 89',stroke,5)};
 const bulb=()=>xform(-49,0,.75,clove('white'),-18)+xform(51,0,.75,clove('white'),18)+xform(0,2,.92,clove('white'),0)+p('M-8 -97 Q-6 -129 13 -144',WARM,11);
 const drop=(col=VINEGAR)=>p('M0 -62 Q-49 -4 -49 28 A49 49 0 0 0 49 28 Q49 -4 0 -62 Z',ink,7,col);
 const vinegarBottle=()=>rect(-42,-169,84,58,ink,7,deep,11)+p('M-43 -114 V-74 Q-91 -53 -91 -15 V144 Q-91 167 -65 167 H65 Q91 167 91 144 V-15 Q91 -53 43 -74 V-114 Z',ink,9,VINEGAR)+rect(-75,-20,150,102,DARK,5,CREAM,12)+t(0,43,'米醋',42,DARK);
 const jarOutline=()=>p('M-161 -142 H161 L173 -106 V141 Q173 181 133 181 H-133 Q-173 181 -173 141 V-106 Z',ink,9,'rgba(255,250,228,.14)')+p('M-148 -100 H148 M-152 -64 V127',ink,5)+p('M145 -91 V128',ink,5);
 const jar=(c='white',fill=.7)=>jarOutline()+rect(-160,166-272*fill,320,272*fill,DARK,0,'rgba(246,215,162,.43)',21)+[[-91,73,.65,-27],[0,84,.66,18],[87,71,.60,22],[-100,-15,.59,-20],[8,-11,.67,-10],[95,-22,.57,26]].map(z=>xform(z[0],z[1],z[2],clove(c),z[3])).join('')+p('M-154 -116 H154 M-152 -75 V134',ink,5)+rect(-170,-164,340,46,ink,8,DARK,14);
 const snow=()=>[0,60,120].map(x=>'<g transform="rotate('+x+')">'+p('M0 -71 V71 M0 -42 L-18 -58 M0 -42 L18 -58 M0 42 L-18 58 M0 42 L18 58',ink,7)+'</g>').join('');
 const clock=()=>ring(0,0,62,ink,8)+p('M0 -42 V0 L30 20',ink,8);
 const plate=()=>ring(0,0,139,ink,9)+ring(0,0,108,ink,4);
 const dumpling=()=>p('M-72 18 Q-63 -38 0 -56 Q61 -38 72 18 Q37 52 0 53 Q-34 52 -72 18 Z',WARM,5,CREAM)+p('M-53 9 L-29 -28 M-21 -41 L-7 0 M21 -41 L33 1 M53 9 L42 -23',WARM,4);
 const dishDumplings=()=>plate()+[[-57,-47,-20],[59,-46,23],[-60,50,-23],[54,53,12]].map(z=>xform(z[0],z[1],.70,dumpling(),z[2])).join('');
 const noodles=()=>ring(0,0,142,ink,9)+cir(0,0,119,CREAM)+Array.from({length:10},(_,i)=>p('M-92 '+(-75+i*17)+' Q-47 '+(-120+i*17)+' 0 '+(-75+i*17)+' T92 '+(-75+i*17),i%2?'#D1A44A':'#A97035',8)).join('')+cir(-30,18,19,'#7B9E45')+cir(28,-18,14,'#7B9E45');
 const capsule=(txt,col=ink,w=270)=>rect(-w/2,-40,w,80,col,6,'rgba(255,250,228,.12)',14)+t(0,13,txt,38,col);
 const check=()=>ring(0,0,57,ink,7)+p('M-28 0 L-7 20 L33 -25',ink,10);
 function scene(n,fn){
   const q=V.sentences[n],start=n===0?0:q.s-.06,stop=n===9?dur:V.sentences[n+1].s-.06,ox=n*1520+1300;
   const id='lb'+n, elId=x=>id+'_'+x;K.svg.insertAdjacentHTML('beforeend',g(id,ox,0,''));const root=$(id);
   set(root,-10,{opacity:0});set(root,start,{opacity:1});set(root,stop,{opacity:0});
   K.cut(sec(start),[ox+15,25,ox+945,760],'right');K.shot(sec(start));
   const f=(u)=>start+(Math.max(0,Math.min(.98,u)))*(stop-start),R={n,start,stop,id:elId,at:f};
   R.g=(name,x,y,html,u=0,anim='pop')=>{root.insertAdjacentHTML('beforeend',g(elId(name),x,y,html));const e=$(elId(name)),s=f(u);set(e,-10,{opacity:0});if(anim==='static')set(e,s,{opacity:1});else if(anim==='fade')to(e,s,.20,{opacity:[0,1]},'outCubic');else to(e,s,.30,{opacity:[0,1],scale:[.80,1]},'outCubic');return e;};
   R.label=(name,x,y,txt,fs=42,col=ink,u=0)=>R.g(name,x,y,t(0,0,txt,fs,col),u,'fade');
   R.draw=(name,d,u=.25,col=ink,w=9)=>{root.insertAdjacentHTML('beforeend','<path id="'+elId(name)+'" d="'+d+'" pathLength="1" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>');const e=$(elId(name));set(e,-10,{opacity:0,draw:0});set(e,f(u),{opacity:1});to(e,f(u),.5,{draw:[0,1]},'outCubic')};
   R.move=(name,u,prop,d=.5)=>to($(elId(name)),f(u),d,prop,'inOutCubic');
   R.fade=(name,u,v=0)=>to($(elId(name)),f(u),.28,{opacity:v},'linear');
   R.cue=(name,u=.1)=>K.cue(sec(f(u)),name,.24);
   R.on=(ff)=>E.onFrame(time=>{if(time>=start&&time<stop)ff(time,Math.max(0,Math.min(1,(time-start)/(stop-start))))});
   // One short title per shot, no lengthy chapter cards interrupting the 76-second edit.
   K.say(elId('headline'),sec(start),sec(stop-.33),[{t:heads[n],size:heads[n].length>8?'M':'L'}],{silent:true});
   fn(R);
 }
 const layouts=[
 R=>{
   R.g('ivory',232,368,xform(0,0,2.04,clove('white'),-10),0,'static');
   R.g('jade',728,368,xform(0,0,2.04,clove('green'),10),0,'static');
   R.g('a',480,356,arrow(-87,0,87,0,ink,12),0,'static');R.label('l',232,647,'白蒜',55,ink,0);R.label('r',728,647,'腊八蒜',55,CREAM,0);
   R.on((time,u)=>{const e=$(R.id('jade'));if(e){const c=e.firstElementChild;if(c)c.setAttribute('transform','translate(0 0) rotate(10) scale('+(2.04+.07*Math.sin(u*Math.PI))+')')}});
 },
 R=>{
   R.g('raw',162,360,xform(0,0,1.24,bulb()),0);R.g('bottle',470,350,xform(0,0,1.03,vinegarBottle()),.18);
   R.g('finished',779,367,xform(0,0,.82,jar('green',.8)),.52);R.label('l',162,637,'白蒜',45,ink,.08);R.label('m',470,637,'米醋',45,ink,.22);R.label('r',779,637,'翡翠绿',46,CREAM,.6);
   R.draw('ar','M568 350 H629',.48,ink);
 },
 R=>{
   const panel=(h)=>rect(-191,-127,382,254,ink,6,'rgba(255,248,218,.10)',21)+h;
   R.g('pick',235,225,panel(xform(0,-25,.92,bulb())+xform(125,-65,.46,check())),0);
   R.g('peel',725,225,panel(xform(-55,-13,.81,clove('white'),-14)+p('M55 -93 Q118 0 70 82 Q95 31 55 -93',WARM,7,LIGHT)),.24);
   R.g('wash',235,545,panel(xform(0,23,.64,clove('white'))+xform(-75,-67,.36,drop('#A9DDE1'))+xform(75,-67,.36,drop('#A9DDE1'))),.49);
   R.g('dry',725,545,panel(xform(0,-18,.65,clove('white'))+p('M-115 51 H115 L75 94 H-75 Z',ink,6)+[-65,0,65].map(x=>p('M'+x+' 54 V82',ink,4)).join('')), .73);
   ['挑选','剥皮','洗净','沥干'].forEach((s,i)=>R.label('l'+i,i%2===0?235:725,i<2?346:666,s,43,ink,[0,.24,.49,.73][i]));
 },
 R=>{
   R.g('jar',585,400,jarOutline(),0,'static');
   const liquid=R.g('liq',585,400,rect(-160,20,320,146,DARK,0,'rgba(246,215,162,.52)',17),0,'static');
   const rc=liquid.querySelector('rect');R.on((_,u)=>{if(rc){const v=Math.max(.05,Math.min(.83,(u-.12)/.48*.83));rc.setAttribute('y',String(166-272*v));rc.setAttribute('height',String(272*v));}});
   [[-91,73,.65,-27],[0,84,.66,18],[87,71,.6,22],[-100,-15,.59,-20],[8,-11,.67,-10],[95,-22,.57,26]].forEach((z,i)=>R.g('cl'+i,585+z[0],400+z[1],xform(0,0,z[2],clove('white'),z[3]),.03*i,'static'));
   R.g('bottle',275,185,xform(0,0,.83,vinegarBottle(),61),.08);R.draw('pour','M361 188 Q455 221 472 281 L472 324',.23,VINEGAR,18);
   R.g('cap',585,239,rect(-170,-24,340,48,ink,8,DARK,14),.70);R.fade('bottle',.70);R.fade('pour',.70);R.label('sub',585,665,'醋汁浸没蒜瓣',46,CREAM,.68);
   R.g('clock',174,575,xform(0,0,.85,clock()),.82);
 },
 R=>{
   R.g('clove',220,374,xform(0,0,1.8,clove('white')),0);
   R.draw('line','M356 366 H480',.22,ink);
   R.g('cross',710,360,cir(0,0,196,CREAM)+ring(0,0,196,ink,9)+Array.from({length:15},(_,i)=>{const ang=i*Math.PI*2/15,rr=88+(i%2)*43;return '<ellipse cx="'+(Math.cos(ang)*rr).toFixed(1)+'" cy="'+(Math.sin(ang)*rr).toFixed(1)+'" rx="27" ry="43" fill="'+LIGHT+'" stroke="'+WARM+'" stroke-width="4" transform="rotate('+(ang*180/Math.PI)+' '+(Math.cos(ang)*rr)+' '+(Math.sin(ang)*rr)+')"/>'}).join('')+ring(0,0,173,'#CC8F45',9),.30);
   R.g('acid',710,360,ring(0,0,157,'#DA9149',12),.58);R.label('acidtxt',710,605,'酸性反应环境',43,CREAM,.62);R.label('caption',480,719,'蒜组织剖面（原理示意）',35,ink,.48);
 },
 R=>{
   const tri=(x,y,col)=>p('M'+x+' '+(y-26)+' L'+(x-28)+' '+(y+23)+' L'+(x+28)+' '+(y+23)+' Z',ink,5,col);
   R.g('substrate',230,246,ring(0,0,105,ink,8)+[-45,0,45].map((x,i)=>tri(x,(i%2)*48-30,'#F5CD66')).join(''),0);R.label('s',230,407,'含硫物质',44,ink,.08);
   R.g('enzyme',730,246,ring(0,0,105,ink,8)+p('M-62 -25 Q-37 -78 8 -43 Q24 -22 61 -27 L62 40 Q18 74 -41 41 Z',ink,6,'#F2BC83'),.13);R.label('e',730,407,'蒜酶',44,ink,.18);
   R.draw('path1','M265 362 Q333 477 452 491',.34,ink);R.draw('path2','M695 362 Q627 477 508 491',.37,ink);
   R.g('products',480,535,ring(0,0,101,ink,8)+cir(-39,-12,27,BLUE)+cir(41,16,32,YELLOW)+cir(-8,37,14,BLUE),.58);
   R.label('p',480,706,'形成有色反应产物（示意）',36,CREAM,.76);
 },
 R=>{
   R.g('blue',220,245,cir(0,0,104,BLUE)+ring(0,0,104,ink,9),0);R.label('b',220,412,'蓝色产物',45,ink,.08);
   R.g('yellow',720,245,cir(0,0,104,YELLOW)+ring(0,0,104,ink,9),.22);R.label('y',720,412,'黄色产物',45,ink,.24);R.g('plus',480,247,t(0,25,'＋',92,ink),.26);
   R.draw('down','M480 354 V457',.45,ink);R.g('result',480,536,xform(0,0,1.48,clove('green'),7),.56);
   R.label('out',480,729,'共同存在 · 显现绿色',43,CREAM,.72);
 },
 R=>{
   R.g('cold',175,193,xform(0,0,1.2,snow()),0);R.g('g',410,193,xform(0,0,1.10,bulb()),.14);R.label('coldl',728,195,'低温储蒜',49,ink,.17);
   const colors=['white','green','yellow'];[170,480,790].forEach((x,i)=>R.g('jar'+i,x,461,xform(0,0,.68,jar(colors[i],.78)),.30+.17*i));
   R.label('t',480,713,'品种、储存和腌渍条件不同',40,CREAM,.80);R.draw('line','M230 283 H730',.25,ink);
 },
 R=>{
   R.g('g',235,338,xform(0,0,2.0,clove('green'),-9),0);R.g('y',725,338,xform(0,0,2.0,clove('yellow'),9),.24);
   R.g('arrow',480,345,arrow(-72,0,72,0,ink,12),.27);R.label('l',235,608,'偏绿',50,ink,.05);R.label('r',725,608,'偏黄',50,ink,.28);
   R.g('warn',480,685,capsule('颜色 ≠ 食品安全',ink,630),.64);R.label('small',480,742,'不以颜色单独判断',31,ink,.76);
 },
 R=>{
   R.g('dumplings',221,370,xform(0,0,1.22,dishDumplings()),0,'static');R.g('noodles',739,370,xform(0,0,1.20,noodles()),0,'static');
   R.g('smallplate',480,490,xform(0,0,.65,plate())+xform(-38,15,.63,clove('green'),-14)+xform(37,19,.63,clove('green'),15),0);
   R.g('sticks',480,173,p('M-38 -101 L10 55 M3 -110 L46 39',CREAM,12),.22);R.move('sticks',.28,{y:116},.7);R.label('a',221,675,'配饺子',58,ink,.12);R.label('b',739,675,'拌面',58,ink,.31);R.label('or',480,675,'还是',39,CREAM,.30);
   R.label('comment',480,747,'说说你家怎么吃？',32,CREAM,.48);
 }
 ];
 layouts.forEach((f,n)=>scene(n,f));
 K.done();
 };
