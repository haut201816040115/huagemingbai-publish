// 话个明白 · 人脸错视 / original Renji deterministic SVG motion kit.
window.buildAll=function(){
 const B=window.BUILD||{}, V=window.VO, dur=B.dur||V.dur+10;
 if(!V||V.sentences.length!==100)throw new Error("Expected 100 timed narration lines");
 const K=KIT.init({pal:'cobalt',name:'话个明白',dur,vo:V,amp:t=>t<18?.22:.29});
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
 const chapterNames=['图形里的脸','脑成像实验','四分之一秒','同图不同任务','瞳孔的线索','回到那个插座'];
 const SPEC=[{"key":"p0","head":["明明是插座","为什么看见脸？"],"chapter":0},{"key":"p1","head":["汽车也会有表情？","木头也会惊讶"],"chapter":0},{"key":"p2","head":["你当然知道","它不是真的脸"],"chapter":0},{"key":"p3","head":["只用三个点","脸就浮现了"],"chapter":0},{"key":"p4","head":["人脸错视","图形里的第二种意义"],"chapter":1},{"key":"p5","head":["真实人脸","熟悉的结构"],"chapter":0},{"key":"p6","head":["信息太多","先找候选"],"chapter":0},{"key":"p7","head":["快速检测","再精细辨认"],"chapter":0},{"key":"p8","head":["灵敏的雷达","偶尔误报"],"chapter":0},{"key":"p9","head":["2020 年","三类图像"],"chapter":2},{"key":"p10","head":["成对比较","同类物体"],"chapter":0},{"key":"p11","head":["脑成像","追踪时间变化"],"chapter":0},{"key":"p12","head":["首先像脸","后来像物体"],"chapter":3},{"key":"p13","head":["约 250 毫秒","群体脑信号"],"chapter":0},{"key":"p14","head":["物体已认出","为什么脸还在？"],"chapter":0},{"key":"p15","head":["2025 年","三个判断任务"],"chapter":4},{"key":"p16","head":["同一张照片","不同任务"],"chapter":0},{"key":"p17","head":["2026 年 12 月","这次观察瞳孔"],"chapter":5},{"key":"p18","head":["40 人 · 300 张图","三类各 100 张"],"chapter":0},{"key":"p19","head":["瞳孔受多因素影响","控制亮度与情绪"],"chapter":0},{"key":"p20","head":["普通物体与真脸","错视人脸的反差"],"chapter":0},{"key":"p21","head":["一种可能解释","并非唯一机制"],"chapter":0},{"key":"p22","head":["物体和人脸","两种理解共存"],"chapter":0},{"key":"p23","head":["换个位置","再看看表情"],"chapter":0},{"key":"p24","head":["不是插座长了脸","是大脑先看见脸"],"chapter":6}];
 const clamp=(x)=>Math.max(0,Math.min(1,x));
 function scene(spec,n,fn){
   let i=n*4,j=i+3,start=n===0?0:at(i)-.045,stop=n===24?V.dur:at(j+1)-.045,ox=n*1520+1300;
   const id='sc_'+spec.key, elId=x=>id+'_'+x;
   K.svg.insertAdjacentHTML('beforeend',g(id,ox,0,''));const root=$(id);
   set(root,-10,{opacity:0});set(root,start,{opacity:1});set(root,stop,{opacity:0});
   if(spec.chapter){K.chapter(sec(start),spec.chapter,6,chapterNames[spec.chapter-1]);K.tr.wipe(sec(Math.max(0,start-.28)),sec(start+.25),darker,1);}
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


 const socket=(col=ink,face=false)=>rect(-170,-178,340,356,col,11,deep,28)+rect(-147,-155,294,310,col,5,bg,18)+rect(-90,-83,32,80,col,0,col,6)+rect(58,-83,32,80,col,0,col,6)+p('M-28 70 Q0 34 28 70 V104 H-28 Z',col,6,col)+(face?ring(-74,-45,66,acc,8)+ring(74,-45,66,acc,8)+ring(0,75,51,acc,8):'');
 const car=(col=ink,face=false)=>p('M-220 25 L-189 -38 L-119 -127 H119 L189 -38 L220 25 V133 H-220 Z',col,11,deep)+p('M-136 -31 L-91 -100 H91 L136 -31 Z',col,8,bg)+rect(-185,7,117,63,col,9,bg,15)+rect(68,7,117,63,col,9,bg,15)+rect(-40,63,80,30,col,7,bg,12)+p('M-179 134 V164 M179 134 V164',col,20)+(face?ring(-126,37,74,acc,8)+ring(126,37,74,acc,8)+ring(0,78,55,acc,8):'');
 const wood=(col=ink,face=false)=>rect(-128,-169,256,338,col,9,deep,20)+p('M-95 -145 Q-46 -100 -100 9 T-86 145 M95 -145 Q42 -100 93 7 T86 145 M-12 -144 V-89 M17 89 L40 139',col,5)+ring(-55,-44,24,col,10)+ring(62,-43,25,col,10)+ring(3,66,35,col,9)+(face?ring(-55,-44,43,acc,7)+ring(62,-43,43,acc,7)+ring(3,66,54,acc,7):'');
 const human=(col=ink)=>ring(0,0,136,col,11)+cir(-48,-26,18,col)+cir(48,-26,18,col)+p('M-43 45 Q0 77 43 45',col,11)+p('M-143 -55 Q-85 -165 0 -142 Q90 -158 143 -55',col,12);
 const plain=(col=ink)=>rect(-170,-178,340,356,col,10,deep,28)+rect(-147,-155,294,310,col,5,bg,18)+rect(-65,-53,130,106,col,6,deep,12)+p('M-48 0 H48',col,8);
 const eye=(r=42,col=ink)=>p('M-130 0 Q0 -105 130 0 Q0 105 -130 0 Z',col,10,bg)+cir(0,0,57,col)+cir(0,0,r,bg)+cir(-15,-20,9,acc);
 const dotface=(col=ink)=>cir(-96,-64,25,col)+cir(96,-64,25,col)+cir(0,82,25,col);
 const scrambled=(col=ink)=>cir(-140,70,25,col)+cir(40,-96,25,col)+cir(135,0,25,col);
 const panel=(label,img,col=ink)=>rect(-140,-170,280,354,col,7,bg,20)+xform(0,-10,.66,img)+t(0,155,label,label.length>5?31:40,col);
 const paper=(label)=>rect(-135,-155,270,310,ink,9,bg,18)+t(0,-87,label,38)+p('M-87 -22 H87 M-87 22 H76 M-87 70 H91',ink,7);
 const phoneCam=()=>rect(-95,-145,190,290,ink,10,bg,22)+rect(-70,-111,140,202,ink,5,deep,9)+xform(0,-8,.35,socket())+cir(0,117,10);
 const faceChart=(name,img,col=ink)=>xform(0,-90,.65,img)+t(0,110,name,38,col);
 const choice=(label,col=ink)=>rect(-155,-47,310,94,col,8,bg,17)+t(0,14,label,39,col);
 const eq=(s,col=acc)=>t(0,16,s,80,col);
 const reasonIcon=(label)=>ring(0,0,70,ink,10)+t(0,14,label,34);
 const clockDial=(label)=>ring(0,0,140,ink,10)+p('M0 -105 V0 L103 0',acc,14)+cir(0,0,11,acc)+t(0,205,label,48,acc);
 const layouts={
 p0(R){
   R.g('socket',480,355,xform(0,0,1.35,socket()),0,0,'static');
   R.g('highlight',480,355,xform(0,0,1.35,ring(-74,-45,59,acc,9)+ring(74,-45,59,acc,9)+ring(0,75,49,acc,9)),1);
   R.char('hero',180,620,72,'surprised',2);R.label('question',670,685,'你先看到的是？',45,acc,3);R.cue('tick',1);
 },
 p1(R){
   R.g('car',260,345,xform(0,0,.86,car()),0);
   R.g('wood',720,345,xform(0,0,.92,wood()),1);
   R.g('cface',260,345,xform(0,0,.86,ring(-126,37,68,acc,8)+ring(126,37,68,acc,8)+ring(0,78,48,acc,8)),1,.24);
   R.g('wface',720,345,xform(0,0,.92,ring(-55,-44,40,acc,7)+ring(62,-43,40,acc,7)+ring(3,66,49,acc,7)),2);
   R.label('left',260,590,'汽车',42);R.label('right',720,590,'木头',42);R.label('cap',480,704,'其实都不是人',45,acc,3);
 },
 p2(R){
   R.g('socket',270,330,xform(0,0,.91,socket()),0);
   const hero=R.char('hero',730,353,130,'surprised',1);
   R.g('thought',730,145,choice('它没有生命',ink),1);
   R.draw('look','M427 330 H562',2,acc);
   R.g('face',270,330,xform(0,0,.91,ring(-74,-45,61,acc,8)+ring(74,-45,61,acc,8)+ring(0,75,48,acc,8)),2);
   R.label('cap',480,676,'知道 ≠ 看不见',52,acc,3);hero.face(S(R.i+3),'neutral');
 },
 p3(R){
   R.g('paper',239,355,rect(-170,-190,340,380,ink,9,deep,20)+dotface(),0);
   R.g('paper2',721,355,rect(-170,-190,340,380,ink,9,deep,20)+scrambled(),3);
   R.draw('face','M143 291 H335 M239 303 V435',2,acc);
   R.label('l',239,615,'两个在上',42);R.label('r',721,615,'位置打乱',42,ink,3);R.g('neq',480,355,eq('≠'),3);
 },
 p4(R){
   R.g('object',270,350,xform(0,0,.92,socket()),0);
   R.g('brain',720,350,xform(0,0,1.05,brain()),1);
   R.draw('input','M437 350 H540',2,acc);
   R.g('f',720,350,xform(0,0,.59,dotface(acc)),2);
   R.label('capt',480,668,'普通图形 → 人脸线索',49,acc,3);R.cue('tick',2);
 },
 p5(R){
   R.g('face',480,360,xform(0,0,1.35,human()),0);
   R.g('eyes',480,360,xform(0,0,1.35,ring(-48,-26,33,acc,8)+ring(48,-26,33,acc,8)),1);
   R.draw('mouth','M420 420 Q480 464 540 420',2,acc);
   R.fade('eyes',3);R.fade('face',3);R.g('arr',480,360,xform(0,0,1.3,dotface(acc)),3,.15);
   R.label('label',480,685,'少量线索，也可能像脸',45,acc,3);
 },
 p6(R){
   const entries=[[196,215,plain()],[480,215,wood()],[764,215,car()],[196,506,socket()],[480,506,human()],[764,506,plain()]];
   entries.forEach(([x,y,im],j)=>R.g('tile'+j,x,y,rect(-123,-120,246,240,ink,5,deep,15)+xform(0,0,.53,im),j<3?0:1,(j%3)*.12));
   R.g('focus',480,506,ring(0,0,114,acc,9),2);
   R.label('cap',480,707,'视觉搜索：从众多物体中找脸',39,acc,3);
 },
 p7(R){
   R.g('candidate',240,355,xform(0,0,.82,socket()),0);
   R.g('detect',720,355,xform(0,0,1.05,brain()),1);
   R.draw('arrow','M390 350 H545',1,acc);
   R.g('scan',240,355,ring(0,0,152,acc,10),2);
   R.g('decision',720,355,xform(0,0,.64,dotface(acc)),2);
   R.label('l',240,638,'快速候选',42);R.label('r',720,638,'进一步区分',42,acc,3);
 },
 p8(R){
   R.g('radar',480,350,ring(0,0,195,ink,10)+ring(0,0,125,ink,5)+ring(0,0,56,ink,5)+p('M0 -195 V195 M-195 0 H195',ink,5),0);
   R.g('beam',480,350,p('M0 0 L-20 -190 L110 -151 Z',acc,4,acc),1);
   R.update(time=>{const a=$(R.id('beam'));if(a)a.setAttribute('transform','translate(480 350) rotate('+((time-R.start)*78%360)+')')});
   R.g('dot',387,275,cir(0,0,18,acc),2);R.g('dot2',570,421,cir(0,0,18,ink),3);
   R.label('cap',480,681,'示意：灵敏度与误报',47,acc,3);
 },
 p9(R){
   R.g('p1',175,360,panel('真人脸',human()),1);
   R.g('p2',480,360,panel('像脸物体',socket(),acc),2);
   R.g('p3',785,360,panel('普通物体',plain()),3);
   R.label('title',480,107,'三类视觉刺激',55,ink,0);R.label('cap',480,665,'每张图都用于比较脑信号',39,acc,3);
 },
 p10(R){
   R.g('a',247,335,xform(0,0,.99,socket()),0);
   R.g('b',713,335,xform(0,0,.99,plain()),1);
   R.g('mid',480,335,eq('≈',ink),2);
   R.label('aL',247,585,'像脸的物品',42,acc,0);R.label('bL',713,585,'同类普通物品',42,ink,1);
   R.g('outline',247,335,ring(0,0,188,acc,8),3);R.label('cap',480,697,'尽量分离人脸线索与物体类型',36,ink,3);
 },
 p11(R){
   R.g('mri',240,350,ring(0,0,150,ink,15)+ring(0,0,90,ink,8)+rect(-165,110,330,40,ink,7,deep,12)+xform(0,0,.4,brain()),0);
   R.g('meg',720,350,ring(0,0,146,ink,10)+xform(0,0,.55,human())+p('M-120 -89 Q0 -180 120 -89 M-145 -45 Q0 -180 145 -45',acc,8)+p('M-135 120 H135',ink,8),2);
   R.label('m',240,600,'功能磁共振',44,ink,1);R.label('n',720,600,'脑磁图',44,acc,2);R.label('cap',480,701,'一个看位置，一个追踪时间',42,ink,3);
 },
 p12(R){
   R.g('stim',480,160,xform(0,0,.48,socket()),0);
   R.g('g1',245,475,panel('早期像脸',human(),acc),1);
   R.g('g2',715,475,panel('后来像物体',plain()),2);
   R.draw('progress','M400 475 H560',2,acc);R.label('cap',480,714,'表征转换（示意）',38,ink,3);
 },
 p13(R){
   R.g('clock',480,333,clockDial('250 ms'),0);
   R.draw('time','M185 632 H775',1,ink);
   R.g('d1',185,632,cir(0,0,12,ink),1);R.g('d2',775,632,cir(0,0,18,acc),1);
   R.label('t1',185,691,'0',39);R.label('t2',775,691,'约250毫秒',39,acc,2);
   R.label('small',480,116,'不是主观反应时间',39,ink,3);
 },
 p14(R){
   R.g('obj',250,350,xform(0,0,1.0,socket()),0);
   const a=R.char('viewer',730,365,124,'neutral',0);
   R.g('label',730,145,choice('我知道是插座'),1);
   R.g('highlight',250,350,ring(0,0,190,acc,9),2);
   R.draw('arrow','M430 352 H550',2,acc);
   R.label('q',480,678,'为什么仍然看得见脸？',45,acc,3);a.face(S(R.i+3),'surprised');
 },
 p15(R){
   R.g('a',170,335,paper('相似程度'),1);
   R.g('b',480,335,paper('脸或物体'),2);
   R.g('c',790,335,paper('像脸多少'),3);
   R.g('n1',170,525,t(0,0,'比较',40),1);R.g('n2',480,525,t(0,0,'分类',40),2);R.g('n3',790,525,t(0,0,'打分',40,acc),3);
   R.label('cap',480,683,'同一刺激，不同任务',48,acc,3);
 },
 p16(R){
   R.g('stim',480,208,xform(0,0,.60,socket()),0);
   R.g('left',230,514,choice('介于两类之间',ink),1);
   R.g('right',730,514,choice('大多选物体',acc),2);
   R.draw('l','M443 337 Q350 380 230 460',1,ink);R.draw('r','M517 337 Q610 380 730 460',2,acc);
   R.label('cap',480,700,'看法会随任务变化',48,acc,3);
 },
 p17(R){
   R.g('object',220,340,xform(0,0,.83,socket()),0);
   R.g('eye',730,340,xform(0,0,1.3,eye(36)),1);
   R.draw('ray','M390 342 H552',2,acc);
   R.g('zoom',730,340,ring(0,0,123,acc,9),3);
   R.label('cap',480,680,'瞳孔会留下线索吗？',48,acc,3);
 },
 p18(R){
   R.g('top',480,103,t(0,0,'40 名参与者',59,acc),0);
   for(let j=0;j<3;j++){const im=[human(),socket(),plain()][j],x=170+j*310;
      R.g('p'+j,x,352,panel(['真人脸','错视人脸','普通物体'][j],im,j===1?acc:ink),1+j%3);
      R.label('num'+j,x,650,'100 张',45,j===1?acc:ink,2,j*.1);}
   R.label('cap',480,724,'记录观看时的瞳孔变化',34,ink,3);
 },
 p19(R){
   R.g('eye',480,355,xform(0,0,1.16,eye(39)),0);
   const q=[[225,155,'亮度'],[735,155,'情绪'],[225,570,'注意'],[735,570,'新奇']];
   q.forEach(([x,y,txt],i)=>R.g('f'+i,x,y,reasonIcon(txt),i<2?1:2,i*.09));
   R.draw('light','M283 203 L366 290',3,acc);
   R.draw('affect','M677 203 L594 290',3,acc);
   R.label('cap',480,711,'分析中控制亮度与情绪评价',39,acc,3);
 },
 p20(R){
   R.g('head',480,105,t(0,0,'三类图片 · 平均反应方向',43),0);
   [170,480,790].forEach((x,j)=>{
     const im=[human(),socket(),plain()][j];
     R.g('o'+j,x,250,xform(0,0,.51,im),0,j*.13);
     R.g('e'+j,x,474,xform(0,0,.82,eye(j===1?48:24,j===1?acc:ink)),j===1?2:1);
     R.label('l'+j,x,650,j===1?'扩张 ↑':'收缩 ↓',43,j===1?acc:ink,j===1?2:1);
   });
   R.label('cap',480,721,'方向示意，非实际瞳孔尺寸',33,ink,3);
 },
 p21(R){
   R.g('face',245,233,xform(0,0,.66,human()),0);
   R.g('obj',715,233,xform(0,0,.65,plain()),0);
   R.draw('l','M245 382 Q330 450 429 486',1,ink);
   R.draw('r','M715 382 Q630 450 531 486',1,ink);
   R.g('eye',480,505,xform(0,0,1.02,eye(47)),2);
   R.g('q',480,300,eq('？'),2);
   R.label('cap',480,709,'竞争是一种解释，不是唯一原因',38,acc,3);
 },
 p22(R){
   R.g('socket',480,345,xform(0,0,1.15,socket()),0);
   R.g('face',480,345,xform(0,0,1.15,ring(-74,-45,59,acc,8)+ring(74,-45,59,acc,8)+ring(0,75,48,acc,8)),1);
   R.label('little',480,122,'同时成立',49,ink,2);
   R.label('l',240,666,'它是物体',43,ink,2);R.label('r',720,666,'它也像脸',43,acc,3);
 },
 p23(R){
   R.g('a',220,325,xform(0,0,.78,car()),0);
   R.g('b',740,325,rect(-144,-140,288,280,ink,9,deep,18)+p('M0 -140 V140 M-144 0 H144',ink,8)+cir(-72,-70,17)+cir(72,-70,17)+p('M-36 60 Q0 95 36 60',acc,10),1);
   R.g('dots',480,585,dotface(acc),2);
   R.update(time=>{const el=$(R.id('dots'));if(el){let x=Math.max(0,Math.min(1,(time-at(R.i+3))/.85));const cs=el.querySelectorAll('circle');if(cs.length>=3){cs[0].setAttribute('cx',-96-44*x);cs[0].setAttribute('cy',-64+134*x);cs[1].setAttribute('cx',96-56*x);cs[1].setAttribute('cy',-64-32*x);cs[2].setAttribute('cx',135*x);cs[2].setAttribute('cy',82-82*x)}}});
   R.label('cap',480,710,'挪动形状，观察错视',38,ink,3);
 },
 p24(R){
   R.g('socket',700,354,xform(0,0,1.01,socket()),0);
   const a=R.char('hero',240,372,132,'relieved',0);
   R.draw('look','M380 365 H512',1,acc);
   R.g('face',700,354,xform(0,0,1.01,ring(-74,-45,59,acc,8)+ring(74,-45,59,acc,8)+ring(0,75,48,acc,8)),2);
   R.label('cap',480,696,'是大脑先看见了脸',52,acc,3);
   a.pose(S(R.i+3),'point');R.cue('tick',3);
 }
 };
 SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
 K.end(sec(V.dur+.25),{line:'不是插座长了脸，是大脑先看见了脸。',sources:'Wardle et al., Nat Commun 2020 · 10.1038/s41467-020-18325-8<br>Robinson et al., Commun Psychol 2025 · 10.1038/s44271-025-00308-4<br>Psychophysiology 2026 · 10.1111/psyp.70478'});
 K.done();
};
