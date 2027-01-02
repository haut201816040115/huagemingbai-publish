// 造个明白 · 糖瓜 · 第15期 / original Renji deterministic SVG motion kit.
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



 const CREAM='#FFF5D6', IVORY='#FFF0CA', RED='#AF392D', DARK='#612720', AMBER='#D48A32', G='#F2B55F', WATER='#B4DFE1', BROWN='#884526';
 K.svg.insertAdjacentHTML('beforeend','<defs><linearGradient id="sugar" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFFAE8"/><stop offset=".62" stop-color="#F3DDA6"/><stop offset="1" stop-color="#C79A5C"/></linearGradient><linearGradient id="syrup" x2="1" y2="1"><stop stop-color="#F6CE7E"/><stop offset=".5" stop-color="#DA8C30"/><stop offset="1" stop-color="#A85B22"/></linearGradient></defs>');
 const heads=['脆，也能粘牙','咔嚓 · 又粘住','蒸米 · 拌麦芽','麦芽酶将淀粉分解','过滤 · 熬浓','反复牵拉 · 折叠','气腔与脆感','水分使糖结构变软','口腔黏附 · 原理示意','先咬？还是慢慢含？'];
 const xform=(x,y,sc,content,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+sc+')">'+content+'</g>';
 const melonShape='M-181 -7 C-182 -102 -94 -158 0 -156 C94 -158 182 -102 181 -7 C185 93 110 140 0 141 C-110 140 -185 93 -181 -7 Z';
 const melon=(cut=false)=>p(melonShape,DARK,9,'url(#sugar)')+(!cut?[-122,-73,0,73,122].map((x,i)=>p('M'+(x*.54)+' -139 Q'+(x*1.27)+' -27 '+(x*.83)+' 129', '#CB9F6C',6)).join('')+p('M-123 -87 Q-72 -137 -5 -130',CREAM,10):'<ellipse cx="0" cy="0" rx="125" ry="101" fill="#EDC582" stroke="'+DARK+'" stroke-width="6"/><ellipse cx="0" cy="0" rx="71" ry="53" fill="#C88644" stroke="'+DARK+'" stroke-width="6"/>'+Array.from({length:22},(_,i)=>{const a=i*2.4,r=80+(i%3)*16;return cir(Math.cos(a)*r,Math.sin(a)*r*.75,5+i%7,CREAM,.95)}).join(''));
 const fragment=(right=false)=>p(right?'M-15 -148 Q134 -149 157 -49 Q193 54 101 119 L-12 128 L18 62 L-26 14 L25 -35 L-17 -97 Z':'M15 -148 Q-134 -149 -157 -49 Q-193 54 -101 119 L12 128 L-18 62 L26 14 L-25 -35 L17 -97 Z',DARK,9,'url(#sugar)')+p(right?'M15 -96 L56 -73 M44 21 L111 9 M28 76 L84 60':'M-15 -96 L-56 -73 M-44 21 L-111 9 M-28 76 L-84 60','#D1A365',8);
 const panel=(html,w=390,h=300)=>rect(-w/2,-h/2,w,h,ink,6,'rgba(255,248,218,.13)',24)+html;
 const millet=()=>Array.from({length:45},(_,i)=>{const a=i*2.399,r=8+(i*17)%148;return '<ellipse cx="'+(Math.cos(a)*r)+'" cy="'+(Math.sin(a)*r*.51)+'" rx="12" ry="7" fill="'+(i%3===0?G:CREAM)+'" stroke="'+DARK+'" stroke-width="1.5"/>'}).join('');
 const bowl=(grain=true)=>p('M-176 -22 Q-156 150 0 167 Q156 150 176 -22 Z',DARK,9,IVORY)+'<ellipse cx="0" cy="-25" rx="176" ry="75" fill="'+(grain?G:AMBER)+'" stroke="'+DARK+'" stroke-width="7"/>'+xform(0,-24,.97,millet());
 const sprout=()=>p('M-2 97 Q-15 33 -6 -26 Q23 -86 6 -130 M-6 -38 Q-93 -108 -113 -49 Q-68 -19 -6 -38 M2 -8 Q76 -71 106 -20 Q67 19 2 -8',DARK,8,'#E4B568')+Array.from({length:7},(_,i)=>'<ellipse cx="'+(i%2?-22:22)+'" cy="'+(55-i*19)+'" rx="17" ry="29" fill="#D09B56" stroke="'+DARK+'" stroke-width="4"/>').join('');
 const pot=()=>p('M-170 -75 H170 L151 118 Q151 142 120 142 H-120 Q-151 142 -151 118 Z',DARK,9,CREAM)+p('M-170 -30 H-216 V20 H-164 M170 -30 H216 V20 H164',DARK,9)+'<ellipse cx="0" cy="-75" rx="168" ry="45" fill="url(#syrup)" stroke="'+DARK+'" stroke-width="8"/>';
 const steam=()=>p('M-81 -4 Q-113 -55 -76 -99 M0 -7 Q31 -55 -3 -99 M79 -4 Q48 -55 84 -99',CREAM,12);
 const drop=()=>p('M0 -36 Q-35 4 -35 19 A35 35 0 0 0 35 19 Q35 4 0 -36 Z',DARK,5,WATER);
 const tooth=()=>p('M-145 -69 C-139 -174 -47 -184 0 -150 C50 -187 137 -171 145 -69 C156 27 106 64 80 134 C58 203 18 149 0 91 C-18 149 -58 203 -80 134 C-106 64 -156 27 -145 -69 Z',DARK,10,CREAM)+p('M-110 -96 Q-60 -125 -18 -96', '#FFFDFC',8);
 const strands=(n=5,col=G)=>Array.from({length:n},(_,i)=>p('M-150 '+(-50+i*22)+' Q0 '+(-100+i*22)+' 150 '+(-50+i*22),col,11)).join('');
 const chain=(x,y,wet=false)=>Array.from({length:8},(_,i)=>{const xx=x+i*50, yy=y+Math.sin(i*(wet?1.7:0.8)+(wet?3:0))*(wet?37:7);return cir(xx,yy,17,wet?G:CREAM)+ (i<7?p('M'+xx+' '+yy+' L'+(xx+50)+' '+(y+Math.sin((i+1)*(wet?1.7:.8)+(wet?3:0))*(wet?37:7)),wet?G:CREAM,8):'')}).join('');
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
 R=>{R.g('left',305,354,xform(0,0,1.45,fragment(false)),0,'static');R.g('right',655,354,xform(0,0,1.45,fragment(true)),0,'static');R.move('left',.12,{x:-48},.4);R.move('right',.12,{x:48},.4);R.g('strand',480,360,xform(0,0,.6,strands(4)),.36);R.label('a',240,644,'脆断',58,CREAM);R.label('b',720,644,'黏住',58,CREAM,.35);R.cue('tick',.12);},
 R=>{R.g('dry',238,335,panel(xform(0,0,.82,fragment(false)),398,365),0);R.g('wet',724,335,panel(xform(0,0,.8,fragment(true))+xform(-142,0,.44,strands()),398,365),.26);R.label('a',238,570,'酥脆',54);R.label('b',724,570,'发黏',54,CREAM,.32);R.label('n',480,714,'同一种糖果的质地反差',38,CREAM,.6);},
 R=>{R.g('rice',235,335,xform(0,0,.94,bowl()),0);R.g('malt',727,335,xform(0,0,1.13,sprout()),.22);R.label('l',235,610,'蒸熟糜米',48);R.label('r',727,610,'碾碎麦芽',48,CREAM,.3);R.draw('mix','M386 340 Q480 246 574 340',.43,CREAM);R.label('n',480,714,'庄浪传统做法示例',35,CREAM,.6);},
 R=>{R.g('starch',480,248,panel(chain(-175,10),830,200),0);R.label('l',480,146,'淀粉长链',44,CREAM);R.draw('go','M480 363 V444',.28,CREAM);R.g('sugars',480,525,panel(Array.from({length:6},(_,i)=>cir(-160+i*64,0,22,i%2?G:CREAM)+cir(-133+i*64,0,15,G)).join(''),820,185),.38);R.label('n',480,705,'麦芽酶作用 · 糖化示意',40,CREAM,.62);},
 R=>{R.g('filter',235,280,panel(p('M-146 -88 H146 L57 16 V91 H-57 V16 Z',DARK,8,CREAM)+xform(0,-47,.56,millet())+xform(0,107,.61,drop()),390,320),0);R.g('kettle',724,300,xform(0,0,.82,pot()),.26);R.g('steam',724,185,xform(0,0,.8,steam()),.36);R.move('steam',.42,{y:-30,opacity:0},.9);R.label('l',235,515,'过滤米渣',43);R.label('r',724,515,'熬浓糖水',43,CREAM,.3);R.g('tag',480,650,rect(-320,-48,640,96,DARK,6,G,15)+t(0,15,'水分减少 → 黏度上升',42,DARK),.65);},
 R=>{R.g('hook',480,130,p('M-88 -80 H88 V30 Q88 105 12 105',DARK,22,CREAM),0);R.g('rope',480,347,p('M-340 100 Q-200 50 -120 -82 Q-29 -207 13 -65 Q45 70 127 -38 Q218 -145 338 88',DARK,42)+p('M-340 100 Q-200 50 -120 -82 Q-29 -207 13 -65 Q45 70 127 -38 Q218 -145 338 88',G,27),.08);R.g('fold',480,350,xform(0,0,.94,strands(6)),.42);R.fade('rope',.42,.18);R.g('air',480,520,Array.from({length:12},(_,i)=>ring((i%6)*82-205,Math.floor(i/6)*56-30,14+i%3*4,CREAM,5)).join(''),.58);R.label('n',480,712,'反复牵拉、折叠 · 裹入空气',35,CREAM,.65);},
 R=>{R.g('whole',240,340,xform(0,0,1.08,melon()),0);R.g('cross',727,340,xform(0,0,1.08,melon(true)),.28);R.draw('arrow','M437 341 H524',.32,CREAM);R.label('a',240,596,'冷却定型',48);R.label('b',727,596,'小气腔',48,CREAM,.4);R.label('n',480,720,'剖面示意 · 不是实物显微照片',33,CREAM,.58);},
 R=>{R.g('a',240,338,panel(chain(-175,-55)+chain(-175,41),390,325),0);R.g('b',725,338,panel(chain(-175,-55,true)+chain(-175,41,true)+xform(0,-109,.62,drop()),390,325),.25);R.label('l',240,550,'干燥 · 硬脆',42);R.label('r',725,550,'吸湿 · 变软',42,CREAM,.4);R.label('n',480,720,'低水分糖果的原理示意',36,CREAM,.62);},
 R=>{R.g('tooth',480,390,xform(0,0,1.47,tooth()),0);R.g('sugar',480,190,p('M-177 -72 Q-94 -46 0 -61 Q94 -76 177 -45 L160 5 Q89 27 7 12 Q-96 36 -164 0 Z',DARK,7,'url(#syrup)'),.15);R.move('sugar',.36,{y:83},.65);[-70,70].forEach((x,i)=>R.g('drop'+i,480+x,100,xform(0,0,.56,drop()),.3+i*.08));R.label('n',480,682,'可能附在牙面 · 配方不同',39,CREAM,.68);},
 R=>{R.g('a',236,330,xform(0,0,1.03,fragment(false)),0,'static');R.g('b',724,330,xform(0,0,1.02,melon()),0,'static');R.label('l',236,585,'先咬一口',51);R.label('r',724,585,'含着慢慢吃',45,CREAM,.3);R.label('n',480,720,'你习惯哪一种？',44,CREAM,.58);}
 ];layouts.forEach((f,n)=>scene(n,f));K.done();};
