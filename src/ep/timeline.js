// 话个明白 · 牛油火锅底料 · 第10期 / original Renji deterministic SVG motion kit.
window.buildAll=function(){
 const B=window.BUILD||{}, V=window.VO, dur=B.dur||V.dur+10;
 if(!V||V.sentences.length!==39)throw new Error("Expected 39 timed narration lines");
 const K=KIT.init({pal:'vermilion',name:'造个明白',dur,vo:V,amp:t=>t<18?.22:.29});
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
 const phone=(screen='on')=>rect(-103,-185,206,370,ink,13,screen==='off'?darker:bg,34)+rect(-81,-151,162,285,ink,5,screen==='off'?darker:deep,19)+p('M-32 -168 H32',ink,8)+cir(0,158,8)+ (screen==='off'?p('M-63 -43 L63 43 M-63 43 L63 -43',acc,14):'');
 const bell=(col=ink)=>p('M-54 28 Q-39 8 -39 -27 A39 39 0 0 1 39 -27 Q39 8 54 28 Z M-12 40 Q0 56 12 40',col,10)+cir(0,-71,6,col);
 const clock=(col=ink)=>ring(0,0,75,col,10)+p('M0 -47 V0 L38 26',col,10)+cir(0,0,6,col);
 const brain=()=>p('M-139 5 C-174 -63 -118 -116 -63 -117 C-43 -149 24 -156 64 -117 C127 -128 160 -89 149 -43 C191 1 167 75 114 91 C91 135 32 131 -5 108 C-45 139 -94 109 -101 78 C-138 74 -158 40 -139 5 Z',ink,12,bg)+p('M-90 -58 Q-37 -80 -15 -42 M15 -90 Q48 -43 97 -57 M-57 20 Q0 -4 50 40 M70 63 Q114 42 133 59',ink,8);
 const card=(label,col=ink,w=220)=>rect(-w/2,-50,w,100,col,8,bg,19)+t(0,16,label,label.length>6?31:39,col);
 const checkcard=(label,yes=false)=>rect(-155,-52,310,104,ink,8,bg,18)+rect(-130,-23,45,45,yes?acc:ink,7,'none',7)+(yes?'<g transform="translate(-107 0) scale(.55)">'+tick()+'</g>':'')+t(28,14,label,38);
 const bag=()=>rect(-90,-45,180,150,ink,10,bg,16)+p('M-45 -47 V-89 H45 V-47',ink,10)+p('M-90 10 H90',ink,6);
 const laptop=()=>rect(-145,-102,290,185,ink,11,bg,12)+p('M-182 96 H182 L149 126 H-149 Z',ink,10,deep)+p('M-80 -40 H70 M-80 -3 H45 M-80 34 H85',acc,8);
 const envelope=()=>rect(-112,-72,224,144,ink,10,bg,13)+p('M-108 -60 L0 15 L108 -60',ink,9);
 const calendar=()=>rect(-127,-112,254,224,ink,10,bg,16)+p('M-126 -52 H126 M-62 -134 V-89 M62 -134 V-89',ink,10)+t(0,60,'28',78,acc);
 const dots=(count=12,col=ink)=>Array.from({length:count},(_,j)=>cir((j%6)*47-118,Math.floor(j/6)*55-28,12,col)).join('');
 const tile=(num,col=ink)=>ring(0,0,48,col,10)+t(0,17,num,44,col);
 const divider=()=>p('M480 100 V670',ink,5);
 const focus=(label,col=acc)=>ring(0,0,123,col,11)+t(0,14,label,48,col);
 const chart=(label)=>p('M-200 -160 V130 H215',ink,9)+rect(-145,24,86,106,ink,0,ink,6)+rect(-17,-30,86,160,acc,0,acc,6)+rect(111,67,86,63,ink,0,ink,6)+t(0,196,label,33);
 const chapterNames=['原料准备','熔化炒制','灌装凝固','回到火锅'];
 const SPEC=[{"key":"brick","head":["一块砖？","放进锅里"],"chapter":0},{"key":"answer","head":["它不是冻住","而是油脂凝固"],"chapter":0},{"key":"ingredients","head":["第一步","原料准备"],"chapter":1},{"key":"process","head":["挑选 / 称量","先分开处理"],"chapter":0},{"key":"melt","head":["第二步","牛油熔化"],"chapter":2},{"key":"fry","head":["分批入锅","搅拌炒制"],"chapter":0},{"key":"aroma","head":["红色来自辣椒","香味进入油脂"],"chapter":0},{"key":"fill","head":["第三步","定量灌装"],"chapter":3},{"key":"cool","head":["降温","油脂开始结晶"],"chapter":0},{"key":"solid","head":["液体变成块","原料被固定"],"chapter":0},{"key":"pot","head":["倒进锅里","晶体网络融开"],"chapter":4},{"key":"contrast","head":["牛油底料","清油底料"],"chapter":0},{"key":"end","head":["固态一块","热锅一片红油"],"chapter":0}];
 const clamp=(x)=>Math.max(0,Math.min(1,x));
 function scene(spec,n,fn){
   let i=n*3,j=i+2,start=n===0?0:at(i)-.045,stop=n===12?V.dur:at(j+1)-.045,ox=n*1520+1300;
   const id='sc_'+spec.key, elId=x=>id+'_'+x;
   K.svg.insertAdjacentHTML('beforeend',g(id,ox,0,''));const root=$(id);
   set(root,-10,{opacity:0});set(root,start,{opacity:1});set(root,stop,{opacity:0});
   if(spec.chapter){K.chapter(sec(start),spec.chapter,4,chapterNames[spec.chapter-1]);K.tr.wipe(sec(Math.max(0,start-.28)),sec(start+.25),darker,1);}
   else if(n>0&&n%3===0){K.tr.wipe(sec(Math.max(0,start-.19)),sec(start+.17),darker,1);}
   K.cut(sec(start),[ox,35,ox+960,760],'right');K.shot(sec(start));
   const R={i,j,start,stop,n, id:elId};
   R.g=(name,x,y,html,a=0,delay=0,anim='pop')=>{
      root.insertAdjacentHTML('beforeend',g(elId(name),x,y,html));
      const el=$(elId(name));const s= a===0&&n===0?start:at(i+a,delay);
      set(el,-10,{opacity:0});
      if(anim==='static'){set(el,s,{opacity:1});}
      else if(anim==='fade'){to(el,s,.35,{opacity:[0,1]},'outCubic');}
      else{to(el,s,.42,{opacity:[0,1],scale:[.64,1]},'outBack');}
      return el;
   };
   R.char=(name,x,y,r,face='neutral',a=0)=>{const c=K.char(elId(name),x,y,r,{face});root.appendChild($(elId(name)));if(a){set($(elId(name)),-10,{opacity:0});to($(elId(name)),at(i+a),.36,{opacity:[0,1],scale:[.7,1]},'outBack');}return c};
   R.label=(name,x,y,s,fs=40,col=ink,a=0)=>R.g(name,x,y,t(0,0,s,fs,col),a,.04,'fade');
   R.draw=(name,d,a=1,col=acc,delay=0)=>{root.insertAdjacentHTML('beforeend','<path id="'+elId(name)+'" d="'+d+'" pathLength="1" fill="none" stroke="'+col+'" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>');const el=$(elId(name));set(el,-10,{opacity:0,draw:0});set(el,at(i+a,delay),{opacity:1});to(el,at(i+a,delay),.75,{draw:[0,1]},'outCubic')};
   R.move=(name,a,prop,d=.65,delay=0)=>to($(elId(name)),at(i+a,delay),d,prop,'inOutCubic');
   R.fade=(name,a,v=0,delay=0)=>to($(elId(name)),at(i+a,delay),.32,{opacity:v},'linear');
   R.cue=(s,a,delay=0)=>K.cue(sec(at(i+a,delay)),s,.42);
   R.mark=(a,coords)=>{K.cam(sec(at(i+a)),sec(at(i+a,.65)),[ox+coords[0],coords[1],ox+coords[2],coords[3]],'right',{quiet:true})};
   R.update=(f)=>E.onFrame(time=>{if(time>=start&&time<stop)f(time)});
   const first=spec.head[0], second=spec.head[1];
   const mid=at(i+1)-.06;
   K.say(elId('head0'),sec(start),sec(mid),[{t:first,size:first.length>7?'M':'L'}],{stagger:.3/E.BEAT});
   K.say(elId('head1'),sec(mid),sec(stop-.16),[{t:second,size:second.length>7?'M':'L',col:'acc'}],{stagger:.35/E.BEAT});
   fn(R);
 }
 const xform=(x,y,scale,content)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+content+'</g>';
 const bouncy=(R,name,a,delta=10)=>R.update(time=>{const el=$(R.id(name));if(el){const child=el.firstElementChild;if(child&&child.tagName.toLowerCase()==='g')child.setAttribute('transform','translate(0 '+(Math.sin(time*3)*delta).toFixed(2)+')')}});

const seed=(i,s=1)=>{let x=Math.sin(i*12.9898+s*78.23)*43758.5453;return x-Math.floor(x)};
const flecks=(n,w,h,sd=1,col=acc)=>Array.from({length:n},(_,i)=>{let x=(seed(i,sd)-.5)*w,y=(seed(i,sd+2)-.5)*h,r=4+seed(i,sd+5)*9;return cir(x,y,r,col,.88)}).join('');
const cube=(sc=1,flavor=true)=>'<g transform="scale('+sc+')">'+p('M-225 -115 L40 -197 L228 -65 L-28 32 Z',ink,10,deep)+p('M-225 -115 L-28 32 V193 L-225 44 Z',ink,10,darker)+p('M-28 32 L228 -65 V96 L-28 193 Z',ink,10,C.dark)+(flavor?'<g transform="translate(0 -80) scale(.9 .45)">'+flecks(48,335,195,2,acc)+'</g><g transform="translate(90 63) skewY(-21) scale(.64 .66)">'+flecks(37,255,175,4,ink)+'</g><g transform="translate(-124 38) skewY(32) scale(.47 .68)">'+flecks(25,220,170,7,acc)+'</g>':'')+'</g>';
const chili=()=>p('M-12 -80 Q-70 -59 -67 2 Q-59 68 80 68 Q3 32 33 -30 Q52 -64 -12 -80 Z',ink,8,darker)+p('M-13 -81 Q-2 -122 42 -113',ink,10)+p('M-40 -50 Q-60 -9 -23 24',ink,6);
const garlic=()=>p('M0 -93 Q-9 -57 -61 -24 Q-101 62 -20 78 Q-1 90 16 76 Q90 78 82 10 Q58 -58 16 -70 L24 -92 Z',ink,8,bg)+p('M0 -58 Q-30 8 -16 75 M17 -56 Q50 9 33 71',ink,7);
const pepper=()=>Array.from({length:12},(_,i)=>ring(Math.cos(i*1.38)*59,Math.sin(i*1.38)*47,13+seed(i)*8,ink,7)).join('');
const oilDrop=(col=ink)=>p('M0 -105 C-29 -48 -82 8 -82 55 C-82 156 82 156 82 55 C82 8 29 -48 0 -105 Z',ink,9,col);
const tray=(label='')=>p('M-175 -59 L175 -59 L137 95 H-137 Z',ink,10,deep)+p('M-175 -59 L-139 -101 H139 L175 -59',ink,8)+t(0,45,label,36);
const vat=(col=darker)=>p('M-270 -100 V108 Q0 205 270 108 V-100 M-310 -36 H-270 M270 -36 H310',ink,14,deep)+'<ellipse rx="270" ry="97" cy="-100" fill="'+col+'" stroke="'+ink+'" stroke-width="12"/>'+p('M-220 -100 Q0 -40 220 -100',ink,6);
const pot=(filled=true)=>p('M-270 -40 Q-232 172 -190 183 H190 Q233 172 270 -40 M-270 10 Q-365 -18 -344 68 Q-314 101 -249 66 M270 10 Q365 -18 344 68 Q314 101 249 66',ink,16,deep)+'<ellipse rx="270" ry="90" cy="-40" fill="'+(filled?C.dark:bg)+'" stroke="'+ink+'" stroke-width="12"/>'+ (filled?'<g transform="translate(0 -42) scale(1 .30)">'+flecks(47,432,160,6,ink)+'</g>':'')+p('M-178 122 Q0 170 178 122',ink,8);
const swirl=(col=ink)=>p('M-170 0 C-109 -96 131 -93 174 -10 C205 65 7 98 -95 52 C-160 4 -67 -42 45 -31 C113 -20 82 21 9 28',col,12);
const steam=()=>p('M-95 60 Q-135 10 -92 -40 Q-60 -88 -86 -126 M0 60 Q-43 9 0 -40 Q38 -88 10 -126 M93 60 Q55 7 95 -40 Q132 -80 108 -126',ink,9);
const packageBag=(filled=true)=>rect(-145,-190,290,380,ink,11,bg,19)+p('M-134 -152 H134 M-134 152 H134',ink,8)+rect(-116,-115,232,230,ink,7,filled?C.dark:deep,16)+(filled?flecks(35,190,178,7,ink):'')+t(0,146,'火锅底料',32);
const bottle=()=>rect(-72,-102,144,235,ink,9,bg,30)+rect(-40,-158,80,55,ink,8,deep,8)+rect(-48,-13,96,118,ink,5,darker,8)+t(0,61,'清油',34);
const scale=()=>rect(-150,45,300,110,ink,10,deep,22)+rect(-80,68,160,48,ink,6,bg,8)+t(0,104,'称量',34)+p('M-178 20 H178 V45 H-178 Z',ink,8,deep);
const thermometer=(low=false)=>rect(-21,-133,42,248,ink,9,bg,18)+cir(0,128,42,ink)+rect(-11,low?27:-115,22,low?98:240,acc,0,acc,10)+cir(0,128,31,acc);
const lattice=(ordered,sd=2)=>{let a='';for(let k=0;k<28;k++){let x=ordered?-204+k%7*68:(seed(k,sd)-.5)*440,y=ordered?-126+Math.floor(k/7)*84:(seed(k,sd+1)-.5)*340;if(ordered){if(k%7<6)a+=p('M'+x+' '+y+' H'+(x+68),acc,4);if(k<21)a+=p('M'+x+' '+y+' V'+(y+84),acc,4)};a+=ordered?'<path d="M'+x+' '+(y-19)+' L'+(x+15)+' '+y+' L'+x+' '+(y+19)+' L'+(x-15)+' '+y+' Z" fill="'+ink+'" stroke="'+acc+'" stroke-width="6"/>':cir(x,y,13,k%3?ink:acc)}return a};
const layouts={
brick(R){ 
 R.g('cube',320,310,cube(.95,true),0,0,'static');R.g('pot',650,550,xform(0,0,.88,pot()),0,.2);const ch=R.char('hero',805,168,77,'surprised',0);
 R.draw('down','M430 345 Q560 410 645 460',1,ink);R.move('cube',1,{x:220,y:230,scale:.4,opacity:0},.95,.15);R.g('steam',660,345,steam(),1,.45);ch.face(S(R.i+2),'happy');R.g('intro',290,650,card('第10期',acc,245),2);
},
answer(R){
 R.g('left',220,330,cube(.7,false),0);R.g('right',730,330,oilDrop(darker),1);R.draw('arrow','M385 350 H570',1,ink);R.g('cold',215,635,t(0,0,'常温',53),1);R.g('hot',730,635,t(0,0,'加热',53),1);
 R.g('crystal',480,151,ring(0,0,74,acc,10)+xform(0,0,.26,lattice(true)),2);R.label('lab',480,700,'脂肪晶体',40,acc,2);
},
ingredients(R){
 R.g('beef',175,300,xform(0,0,.55,cube(1,false)),0);R.label('b',175,475,'牛油',45,ink,0);
 R.g('pepper',475,300,chili(),0,.3);R.label('p',475,475,'辣椒',45,ink,0);
 R.g('flower',783,300,pepper(),0,.6);R.label('f',783,475,'花椒',45,ink,0);
 R.g('gar',320,620,xform(0,0,.68,garlic()),1);R.g('paste',640,620,rect(-92,-63,184,126,ink,9,deep,16)+t(0,16,'豆瓣酱',37),1,.25);
 R.g('mix',480,140,card('原料不同',acc,255),2);
},
process(R){
 R.g('raw',180,295,chili(),0);R.g('split',465,295,rect(-120,-115,240,230,ink,10,deep,12)+flecks(32,183,173,7,ink),0,.25);R.g('scale',770,430,scale(),1);
 R.draw('one','M270 295 H330',1,ink);R.draw('two','M600 295 Q680 310 710 405',1,acc,.3);
 R.g('ingredient',770,337,xform(0,0,.55,garlic()),2);R.g('tick',770,612,tick(),2,.3);R.label('lab',480,680,'标准化配料',45,ink,2);
},
melt(R){
 R.g('vat',480,450,vat(),0,0,'static');R.g('cube',480,160,cube(.68,false),0);
 R.move('cube',1,{y:245,scale:.46,opacity:0},.95);R.g('oil',480,350,'<ellipse rx="232" ry="75" fill="'+C.dark+'" stroke="'+acc+'" stroke-width="7"/>',1,.4);
 R.g('heat',480,685,p('M-163 15 Q-132 -68 -100 15 M-35 15 Q0 -68 35 15 M100 15 Q132 -68 163 15',acc,14),1);
 R.g('therm',815,235,xform(0,0,.8,thermometer(false)),2);R.g('glow',480,350,swirl(ink),2);
 R.update(time=>{$(R.id('glow')).firstElementChild.setAttribute('transform','rotate('+(Math.sin(time*2.0)*8)+')')});
},
fry(R){
 R.g('vat',485,490,vat(),0,0,'static');
 R.g('pep',180,150,xform(0,0,.68,chili()),0);R.g('gar',460,135,xform(0,0,.68,garlic()),0,.12);R.g('pepper',785,170,xform(0,0,.78,pepper()),0,.25);
 for(let [id,x,dt] of [['pep',280,.0],['gar',29,.18],['pepper',-240,.35]])R.move(id,1,{x,y:230,scale:.3,opacity:0},.85,dt);
 R.g('spice',485,390,'<g transform="scale(1 .28)">'+flecks(58,450,280,13,ink)+'</g>',1,.6);
 R.g('paddle',485,345,p('M-120 -225 L112 75 M58 61 L146 0',ink,21),1,.5);
 R.update(time=>{let angle=18*Math.sin(time*3);$(R.id('paddle')).firstElementChild.setAttribute('transform','rotate('+angle+')');});
 R.g('motor',795,620,rect(-100,-55,200,110,ink,10,bg,14)+t(0,14,'自动控制',35),2);R.g('steam',480,240,xform(0,0,.7,steam()),2);
},
aroma(R){
 R.g('left',200,345,xform(0,0,1.12,chili()),0);R.g('v',730,390,xform(0,0,.8,vat()),0,.4);
 R.draw('a','M310 345 Q480 230 605 310',1,ink);
 for(let j=0;j<9;j++)R.g('pig'+j,340+j*29,320-30*Math.sin(j),cir(0,0,10,acc),1,j*.09);
 R.g('red',730,310,'<ellipse rx="205" ry="75" fill="'+C.dark+'" stroke="'+ink+'" stroke-width="7"/>',1,.6);
 R.g('note',480,655,card('配方 × 工艺',acc,360),2);R.label('lab',480,149,'颜色与风味',51,ink,1);
},
fill(R){
 R.g('hopper',480,200,p('M-200 -108 H200 L100 55 H43 V130 H-43 V55 H-100 Z',ink,12,deep)+p('M-139 -47 H139',acc,18),0,0,'static');
 R.g('tray1',220,645,xform(0,0,.72,tray()),0);R.g('tray2',480,645,xform(0,0,.8,tray()),0,.2);R.g('tray3',740,645,xform(0,0,.72,tray()),0,.3);
 R.g('drip',480,375,xform(0,0,.42,oilDrop(darker)),1);R.move('drip',1,{y:190,scale:.85,opacity:0},.55,.12);
 R.g('fill',480,593,'<ellipse rx="127" ry="32" fill="'+C.dark+'" stroke="'+ink+'" stroke-width="8"/>'+flecks(25,220,55,8,ink),1,.55);
 R.g('seal',480,465,rect(-133,-30,266,60,ink,9,deep,12)+t(0,13,'封口',36),2);R.move('seal',2,{y:70},.45,.2);R.cue('tick',2);
},
cool(R){
 R.g('temp',165,365,xform(0,0,.85,thermometer(false)),0);R.g('jar',590,390,rect(-250,-205,500,410,ink,10,deep,28),0,0,'static');
 R.g('liquid',590,390,lattice(false,7),0);
 R.g('low',165,365,xform(0,0,.85,thermometer(true)),1,.1,'static');R.fade('temp',1);
 R.fade('liquid',1);R.g('crystals',590,390,lattice(true),1,.35);
 R.label('stage',590,690,'晶体连接成网络',44,ink,2);
},
solid(R){
 R.g('tray',330,470,xform(0,0,1.12,tray()),0);R.g('cube',330,365,cube(.83,true),0,.2);
 R.g('pkg',750,375,xform(0,0,.87,packageBag()),1);R.draw('path','M535 360 H610',1,ink);R.move('cube',1,{x:310,y:0,scale:.53,opacity:.18},.8,.15);
 R.g('check',750,635,tick(ink),2);R.label('qc',480,150,'冷却 · 检验 · 包装',44,acc,2);
},
pot(R){
 R.g('pot',480,555,pot(),0,0,'static');R.g('cube',315,204,cube(.8,true),0);R.draw('down','M350 320 Q410 380 480 430',1,ink);R.move('cube',1,{x:166,y:260,scale:.29,opacity:0},.9,.1);
 R.g('swirl',480,515,swirl(),1,.27);R.g('steam',480,305,steam(),2);R.update(time=>{$(R.id('swirl')).firstElementChild.setAttribute('transform','rotate('+(Math.sin(time*2.6)*7)+')');});
 R.label('word',770,166,'再加热',46,ink,2);
},
contrast(R){
 R.g('cube1',255,355,cube(.81,true),0);R.g('bottle',725,355,bottle(),1);
 R.g('line',480,390,p('M0 -240 V240',ink,5),1,.3);R.label('l',255,630,'牛油',65,ink,0);R.label('r',725,630,'清油',65,ink,1);R.g('sign',480,142,t(0,0,'不同油脂',61,acc),2);
},
end(R){
 R.g('cube',222,380,cube(.75,true),0);R.g('pot',735,440,xform(0,0,.76,pot()),1);R.draw('path','M410 380 H540',1,ink);
 R.g('steam',735,220,xform(0,0,.62,steam()),1,.4);const ch=R.char('hero',480,650,84,'happy',2);ch.hop(S(R.i+2,.25));R.label('tagline',480,145,'一锅味道的方块',53,ink,2);
}};
SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
K.end(sec(V.dur+.15),{line:'凝固成一块，融开是一锅。',sources:'参考：市场监管总局《火锅底料的消费提示》<br>重庆潼南生产线报道；Zhang 等，Food Chemistry: X，2025<br>各厂家配方与工艺参数不同。'});
K.done();
};