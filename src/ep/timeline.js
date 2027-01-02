// 话个明白 · 老歌与回忆 / original Renji deterministic SVG motion kit.
window.buildAll=function(){
 const B=window.BUILD||{}, V=window.VO, dur=B.dur||V.dur+10;
 if(!V||V.sentences.length!==100)throw new Error("Expected 100 timed narration lines");
 const K=KIT.init({pal:'memory',name:'话个明白',dur,vo:V,amp:t=>t<18?.13:.18});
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
 const chapterNames=['一首老歌','音乐触发的回忆','两周听歌研究','音乐的第二层意义','给日常留一个记号'];
 const SPEC=[{"key":"p0","head":["一首老歌响起","那年突然回来了？"],"chapter":0},{"key":"p1","head":["同一段声音","不同的故事"],"chapter":0},{"key":"p2","head":["同一首歌","不同的人生"],"chapter":1},{"key":"p3","head":["声音和经历","一起经过大脑"],"chapter":0},{"key":"p4","head":["音乐是线索","记忆并不在歌里"],"chapter":0},{"key":"p5","head":["熟悉的旋律","与自己的故事"],"chapter":0},{"key":"p6","head":["2009年研究","13名筛选后的受试者"],"chapter":2},{"key":"p7","head":["30段 × 30秒","扫描中听歌"],"chapter":0},{"key":"p8","head":["56.2% 熟悉","42.3% 与经历有关"],"chapter":0},{"key":"p9","head":["音乐与回忆","内侧前额叶活动"],"chapter":0},{"key":"p10","head":["不是一个储存开关","多个脑区参与"],"chapter":0},{"key":"p11","head":["2026年研究","33名健康老年人"],"chapter":3},{"key":"p12","head":["个人歌单","每段有自己的意义"],"chapter":0},{"key":"p13","head":["两周 · 每天20分钟","每周至少5天"],"chapter":0},{"key":"p14","head":["重历感","12.88 → 14.42"],"chapter":0},{"key":"p15","head":["叙事连贯性","13.00 → 14.51"],"chapter":0},{"key":"p16","head":["都是熟悉的歌","不同的脑电变化"],"chapter":0},{"key":"p17","head":["前后测","不能确认因果"],"chapter":0},{"key":"p18","head":["此刻的声波","过去的自己"],"chapter":4},{"key":"p19","head":["放学路上的歌","联结曾经的朋友"],"chapter":0},{"key":"p20","head":["回忆不总是快乐","也可以是思念"],"chapter":0},{"key":"p21","head":["感受真实","细节不一定准确"],"chapter":0},{"key":"p22","head":["给今年留个记号","将音乐与日常相连"],"chapter":5},{"key":"p23","head":["每个人的线索不同","不用刻意制造记忆"],"chapter":0},{"key":"p24","head":["你怀念的不只是一首歌","是当时的自己"],"chapter":0}];
 const clamp=(x)=>Math.max(0,Math.min(1,x));
 function scene(spec,n,fn){
   let i=n*4,j=i+3,start=n===0?0:at(i)-.045,stop=n===24?V.dur:at(j+1)-.045,ox=n*1520+1300;
   const id='sc_'+spec.key, elId=x=>id+'_'+x;
   K.svg.insertAdjacentHTML('beforeend',g(id,ox,0,''));const root=$(id);
   set(root,-10,{opacity:0});set(root,start,{opacity:1});set(root,stop,{opacity:0});
   if(spec.chapter){K.chapter(sec(start),spec.chapter,5,chapterNames[spec.chapter-1]);K.tr.wipe(sec(Math.max(0,start-.28)),sec(start+.25),darker,1);}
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
   const mid=at(i+2)-.06;
   K.say(elId('head0'),sec(start),sec(mid),[{t:first,size:first.length>7?'M':'L'}],{stagger:.3/E.BEAT});
   K.say(elId('head1'),sec(mid),sec(stop-.16),[{t:second,size:second.length>7?'M':'L',col:'acc'}],{stagger:.35/E.BEAT});
   fn(R);
 }
 const xform=(x,y,scale,content)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+content+'</g>';
 const bouncy=(R,name,a,delta=10)=>R.update(time=>{const el=$(R.id(name));if(el){const child=el.firstElementChild;if(child&&child.tagName.toLowerCase()==='g')child.setAttribute('transform','translate(0 '+(Math.sin(time*3)*delta).toFixed(2)+')')}});


 const cream='#F9EBD1', amber='#C9873B', rust='#A34C2D', pine='#3C6259', mist='#C7BD9D', plum='#4E302A';
 const box=(s,w=300,col=ink)=>rect(-w/2,-53,w,106,col,7,cream,16)+t(0,17,s,s.length>7?34:43,col);
 const caption=(R,s,a=3)=>R.label('caption',480,700,s,s.length>15?30:38,acc,a);
 const disc=(R=130)=>cir(0,0,R,plum)+[.25,.4,.55,.7,.85].map(x=>ring(0,0,R*x,mist,2)).join('')+cir(0,0,R*.25,amber)+cir(0,0,8,ink);
 const player=()=>rect(-203,-150,406,300,ink,10,cream,28)+xform(-55,-10,.91,disc())+rect(100,-112,68,38,ink,5,pine,8)+p('M100 -38 V102 M100 -38 L43 19',ink,9)+cir(135,104,13,rust);
 const phones=()=>p('M-140 45 V-25 A140 140 0 0 1 140 -25 V45',ink,18)+p('M-120 42 V-20 A120 120 0 0 1 120 -20 V42',amber,10)+rect(-162,27,76,129,ink,10,rust,24)+rect(86,27,76,129,ink,10,rust,24);
 const waves=(col=rust)=>p('M-192 0 Q-166 -8 -150 0 T-115 0 T-80 0 M-68 0 Q-51 -62 -34 0 T0 0 T34 0 T68 0 M80 0 Q98 -29 115 0 T150 0 T185 0',col,10);
 const notes=(col=rust)=>t(-30,1,'♪',92,col)+t(58,-53,'♫',70,col);
 const polaroid=(kind='road')=>rect(-160,-176,320,360,ink,8,cream,14)+rect(-139,-155,278,251,ink,4,'#CBB990',6)+
  (kind==='road'?cir(80,-95,37,amber)+p('M-139 45 Q-47 -26 0 5 Q72 -43 139 -53 V96 H-139 Z',pine,5,pine)+p('M-75 96 L-8 8 L62 96',cream,6,'#9B7650')+rect(-92,-89,70,81,ink,4,rust,6)+p('M-102 -89 L-58 -125 L-13 -89',ink,5,amber):
  kind==='friends'?cir(-64,-64,42,plum)+cir(68,-64,42,pine)+p('M-122 54 Q-64 -30 -6 54 M10 54 Q68 -30 126 54',ink,9,cream)+p('M-29 24 Q0 2 29 24',rust,7):
  kind==='home'?rect(-100,-48,200,140,ink,6,cream,8)+p('M-115 -48 L0 -140 L115 -48',ink,7,rust)+rect(-34,18,68,75,ink,5,pine,5)+cir(91,-101,30,amber):
  cir(70,-85,44,amber)+p('M-137 66 Q-45 -85 30 20 Q86 -42 138 35 V96 H-137 Z',pine,6,pine))+
  t(0,147,kind==='road'?'放学路':kind==='friends'?'那个人':kind==='home'?'老地方':'那一天',35,plum);
 const ticket=(s='那一年')=>rect(-165,-80,330,160,ink,8,cream,13)+p('M64 -72 V72',mist,6)+Array.from({length:7},(_,i)=>p('M'+(86+i*8)+' -39 V39',ink,i%2?2:5)).join('')+t(-40,14,s,39,rust);
 const brain2=()=>brain()+cir(-64,-36,22,rust,.9)+cir(49,28,16,pine,.9)+cir(95,-42,16,amber,.9)+p('M-64 -36 Q-10 -112 95 -42 M-64 -36 Q-5 94 49 28 M49 28 Q110 20 95 -42',rust,5);
 const folder=()=>rect(-163,-116,326,232,ink,9,cream,14)+p('M-165 -53 H-32 L6 -95 H164',ink,7,amber)+rect(-137,-40,274,135,ink,6,amber,10)+t(0,40,'记忆',44,plum);
 const book2=()=>p('M0 -95 Q-85 -135 -165 -91 V108 Q-85 74 0 110 Q84 74 165 108 V-91 Q84 -135 0 -95 Z M0 -95 V110',ink,8,cream)+p('M-125 -40 H-35 M-125 0 H-35 M35 -40 H125 M35 0 H125',mist,7)+p('M92 -104 V20 L116 4 L140 20 V-95',rust,6,rust);
 const film=(kind='road')=>rect(-200,-151,400,302,ink,8,plum,15)+xform(0,-2,.62,polaroid(kind))+Array.from({length:10},(_,i)=>rect(-177+i*39,-143,19,15,cream,0,cream,4)+rect(-177+i*39,128,19,15,cream,0,cream,4)).join('');
 const screen=()=>rect(-169,-115,338,230,ink,9,cream,13)+rect(-151,-96,302,189,ink,4,plum,5)+p('M-126 36 L-98 36 L-72 -46 L-44 56 L-16 -8 L9 10 L31 -48 L54 34 H126',amber,7)+p('M-58 116 L-76 150 H76 L58 116',ink,8,cream);
 const scanner=()=>rect(-190,-120,380,240,ink,8,cream,25)+ring(0,-2,91,ink,10)+ring(0,-2,60,mist,7)+p('M-120 74 H120 M0 71 V141 H175',ink,9)+cir(0,5,35,rust);
 const people2=(n=13,col=plum)=>Array.from({length:n},(_,i)=>{const x=(i%11)*64-320,y=Math.floor(i/11)*60-60;return cir(x,y,17,col)+p('M'+(x-23)+' '+(y+35)+' Q'+x+' '+(y+14)+' '+(x+23)+' '+(y+35),col,8)}).join('');
 const calendar2=()=>rect(-153,-138,306,276,ink,8,cream,15)+p('M-153 -70 H153 M-71 -163 V-111 M71 -163 V-111',ink,10)+Array.from({length:14},(_,i)=>rect(-137+(i%7)*40,-45+Math.floor(i/7)*73,29,46,ink,3,i%7<5?amber:cream,6)).join('');
 const playlist=()=>rect(-158,-202,316,404,ink,9,cream,19)+[-135,-53,29,111].map((y,i)=>cir(-102,y,25,i%2?pine:rust)+p('M-52 '+(y-10)+' H124 M-52 '+(y+16)+' H82',mist,9)).join('');
 const gauge=(R,name,x,y,value,label,col,a)=>{R.g(name,x,y,rect(-178,-115,356,230,col,8,cream,23)+t(0,-50,label,41,col)+t(0,55,value,84,col),a);};
 const grain=Array.from({length:80},(_,i)=>cir((i*137)%895+30,(i*73)%620+60,i%3+1,mist,.17)).join('');
 const compare=(R,left,right,la,lb)=>{R.g('panelA',240,360,rect(-190,-190,380,380,ink,6,cream,23)+xform(0,-23,.65,left)+t(0,148,la,37,ink),0);R.g('panelB',720,360,rect(-190,-190,380,380,rust,6,cream,23)+xform(0,-23,.65,right)+t(0,148,lb,37,rust),1);};
 const layouts={
 p0(R){R.g('dust',0,0,grain,0,0,'static');R.char('hero',205,410,115,'relieved');R.g('headphones',205,359,xform(0,0,.9,phones()),0);R.g('photo',660,355,xform(0,0,1.25,polaroid()),1);R.draw('link','M340 385 Q420 230 510 352',2,rust);caption(R,'一段声音，一扇时光门');},
 p1(R){R.g('record',190,353,xform(0,0,1.03,player()),0);R.g('door',686,351,rect(-151,-216,302,432,ink,10,pine,19)+rect(-111,-181,222,362,ink,5,cream,10)+xform(0,-2,.59,polaroid('friends')),1);R.draw('link','M392 350 Q469 275 522 350',2,rust);caption(R,'歌是钥匙，不是时间机器');},
 p2(R){R.g('same',480,133,xform(0,0,.55,disc()),0);R.g('one',235,405,xform(0,0,.87,polaroid('friends')),1);R.g('two',725,405,xform(0,0,.87,polaroid('home')),2);R.draw('branches','M480 208 V240 M480 240 H235 V249 M480 240 H725 V249',2,acc);caption(R,'同一旋律，不同经历');},
 p3(R){R.g('sounds',220,312,xform(0,0,.55,player()),0);R.g('mind',695,312,brain2(),1);R.g('pic',220,545,xform(0,0,.45,polaroid('friends')),2);R.draw('l','M352 318 H510 M330 536 Q460 454 556 379',3,rust);caption(R,'声音与生活共同发生');},
 p4(R){R.g('book',480,350,xform(0,0,1.26,book2()),0);R.g('key',725,165,xform(0,0,.42,disc()),1);R.draw('link','M694 204 Q659 234 625 269',2,rust);caption(R,'音乐像记忆的书签');},
 p5(R){compare(R,disc(),polaroid('friends'),'只是熟悉','有个人意义');caption(R,'两种熟悉感不能混为一谈');},
 p6(R){R.g('year',480,135,t(0,14,'2009',90,rust),0);R.g('people',480,330,people2(13),1);R.g('mr',480,542,xform(0,0,.69,scanner()),2);caption(R,'13名参与者 · 已预筛选');},
 p7(R){R.g('mr',250,364,xform(0,0,.8,scanner()),0);R.g('music',730,351,xform(0,0,.75,playlist()),1);R.draw('link','M421 365 H580',2,rust);caption(R,'30段音乐 · 每段30秒');},
 p8(R){R.g('axis',480,331,rect(-388,-190,776,380,ink,7,cream,24),0);R.g('a',261,272,rect(-172,-21,344*.562,42,ink,0,pine,6)+t(0,83,'56.2%',57,pine)+t(0,-52,'熟悉的比例',36,ink),0);R.g('b',690,272,rect(-172,-21,344*.423,42,ink,0,rust,6)+t(0,83,'42.3%',57,rust)+t(0,-52,'有经历关联',36,ink),1);R.g('tag',480,570,box('不是互斥比例',400,rust),2);caption(R,'13人均值 · 不能外推全体');},
 p9(R){R.g('mind',480,347,xform(0,0,1.48,brain2()),0);R.g('lab',480,151,box('内侧前额叶',390,rust),1);R.draw('arr','M480 208 Q359 256 351 301',2,rust);caption(R,'脑活动与经历关联程度相关');},
 p10(R){R.g('mind',480,342,xform(0,0,1.43,brain2()),0);R.g('a',180,146,box('声音',220,pine),1);R.g('b',780,146,box('回忆',220,rust),2);R.draw('links','M290 180 Q367 218 406 271 M670 180 Q593 218 553 271',3,amber);caption(R,'脑成像不是精确读取记忆');},
 p11(R){R.g('y',480,133,t(0,10,'2026',90,rust),0);R.g('people',480,361,people2(33),1);R.g('tag',480,599,box('61—86岁 · 33人',495,pine),2);caption(R,'健康老年人研究');},
 p12(R){R.g('photo',235,357,xform(0,0,.9,polaroid('home')),0);R.g('music',730,357,xform(0,0,.84,playlist()),1);R.draw('arrow','M383 357 Q480 266 578 357',2,acc);caption(R,'个人歌单，而非随机流行歌');},
 p13(R){R.g('cal',260,355,xform(0,0,.98,calendar2()),0);R.g('clock',720,341,ring(0,0,125,ink,9)+p('M0 -79 V0 L75 22',rust,11)+t(0,172,'20分钟',45,rust),1);R.g('badge',480,603,box('两周，每周至少5天',545,pine),2);caption(R,'实验前后测量问卷与脑电');},
 p14(R){gauge(R,'old',235,346,'12.88','干预前',pine,0);gauge(R,'new',725,346,'14.42','干预后',rust,1);R.draw('go','M420 345 H540',2,rust);caption(R,'重历感 · 主观评分');},
 p15(R){gauge(R,'old',235,346,'13.00','干预前',pine,0);gauge(R,'new',725,346,'14.51','干预后',rust,1);R.draw('go','M420 345 H540',2,rust);caption(R,'叙事连贯性 · 总分未显著变化');},
 p16(R){R.g('a',240,290,xform(0,0,.49,polaroid('friends')),0);R.g('b',720,290,xform(0,0,.64,disc()),1);R.g('c',240,525,xform(0,0,.56,screen()),2);R.g('d',720,525,xform(0,0,.56,screen()),2);R.label('la',240,136,'个人故事',43,rust,0);R.label('lb',720,136,'仅熟悉',43,pine,1);caption(R,'部分脑电指标不同');},
 p17(R){R.g('time',480,170,box('自己的前后测',430,pine),0);R.g('l',236,368,xform(0,0,.67,playlist()),1);R.g('r',722,368,rect(-147,-162,294,324,mist,8,cream,18)+t(0,12,'无训练对照',37,plum),2);R.draw('div','M480 250 V578',2,rust);caption(R,'不能证明普遍疗效');},
 p18(R){R.g('music',230,347,xform(0,0,.68,phones()),0);R.g('pic',723,350,xform(0,0,1.02,polaroid('road')),1);R.draw('line','M374 348 Q445 275 557 348',2,rust);caption(R,'现在的声音，过去的经历');},
 p19(R){R.g('window',480,355,xform(0,0,1.1,film('friends')),0);R.g('ticket',171,160,xform(0,0,.65,ticket('放学')),1);R.g('ticket2',767,530,xform(0,0,.64,ticket('那年')),2);caption(R,'不一定怀念歌本身');},
 p20(R){R.char('hero',243,395,125,'neutral',0);R.g('memory',720,357,xform(0,0,.92,polaroid('friends')),1);R.g('line',480,151,box('想起、想念',400,rust),2);caption(R,'情绪可以是快乐，也可以难过');},
 p21(R){R.g('photo',240,360,xform(0,0,.9,polaroid('road')),0);R.g('edit',720,360,rect(-176,-170,352,340,ink,8,cream,18)+p('M-135 40 Q-50 -55 9 5 Q91 -62 135 5 V123 H-135 Z',pine,7,pine)+cir(65,-75,36,amber)+t(0,-113,'回忆示意',40),1);R.draw('line','M412 360 H548',2,rust);caption(R,'回忆不是逐帧录像');},
 p22(R){R.g('calendar',480,159,box('给今年留个记号',480,rust),0);R.g('trip',180,408,xform(0,0,.56,polaroid('road')),1);R.g('walk',480,408,xform(0,0,.56,polaroid('sun')),2);R.g('friend',780,408,xform(0,0,.56,polaroid('friends')),3);caption(R,'日常本来就值得留下');},
 p23(R){R.g('a',246,351,xform(0,0,.85,polaroid('home')),0);R.g('b',727,351,xform(0,0,.85,disc()),1);R.label('labela',246,585,'想起那一刻',39,pine,2);R.label('labelb',727,585,'只是好听',39,rust,3);caption(R,'两种体验都很正常');},
 p24(R){R.g('frame',480,338,xform(0,0,1.12,film('road')),0);R.g('phones',212,455,xform(0,0,.52,phones()),1);R.g('sm',747,430,xform(0,0,.52,disc()),2);R.g('line',480,595,box('那个听歌时的自己',585,rust),3);caption(R,'留给过去，也留给现在');}
 };
 SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
 K.end(sec(V.dur+.25),{line:'你怀念的也许不只是一首歌，而是听那首歌时的自己。',sources:'Vuong et al. · Ann NY Acad Sci 2026 · doi:10.1111/nyas.70444<br>Janata · Cerebral Cortex 2009 · doi:10.1093/cercor/bhp008'});
 K.done();
};