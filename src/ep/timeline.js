// 造个明白 · 鹅绒筛选 · 第11期 / original Renji deterministic SVG motion kit.
window.buildAll=function(){
 const B=window.BUILD||{}, V=window.VO, dur=B.dur||V.dur+10;
 if(!V||V.sentences.length!==39)throw new Error("Expected 39 timed narration lines");
 const K=KIT.init({pal:'vermil',name:'造个明白',dur,vo:V,amp:t=>t<18?.22:.29});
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
 const chapterNames=['预分除杂','风力分选','水洗干燥','检测充填'];
 const SPEC=[{"key":"hook","head":["一团鹅毛","怎么变成羽绒？"],"chapter":0},{"key":"shape","head":["毛片","绒朵"],"chapter":0},{"key":"sorting","head":["第一步","预分与除杂"],"chapter":1},{"key":"fan","head":["第二步","风力分选"],"chapter":2},{"key":"suspend","head":["重的落下","轻绒被带走"],"chapter":0},{"key":"grades","head":["不同档次","分别收集"],"chapter":0},{"key":"wash","head":["第三步","清洗与漂洗"],"chapter":3},{"key":"dry","head":["脱水烘干","恢复蓬松"],"chapter":0},{"key":"inspect","head":["第四步","检验羽绒"],"chapter":4},{"key":"labels","head":["绒子含量","充绒量"],"chapter":0},{"key":"loft","head":["同样重量","蓬松度不同"],"chapter":0},{"key":"fill","head":["装进衣服","分格固定"],"chapter":0},{"key":"end","head":["一朵绒","一层安静的空气"],"chapter":0}];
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

const seed=(i,s=1)=>{let n=Math.sin(i*12.9898+s*78.23)*43758.5453;return n-Math.floor(n)};
const feather=(col=ink)=>p('M-14 119 Q22 4 26 -110 M-14 119 Q-102 28 -81 -31 Q-62 -83 26 -110 Q91 -66 83 -18 Q60 62 -14 119',col,8,bg)+p('M5 40 L-70 -14 M13 16 L-61 -37 M21 -7 L-44 -64 M2 63 L66 13 M16 27 L75 -14 M24 -12 L66 -47',col,6);
const cluster=(col=ink)=>{let h=cir(0,0,8,col);for(let j=0;j<13;j++){let a=j*2*Math.PI/13,xx=88*Math.cos(a),yy=88*Math.sin(a),qx=xx*.55-13*Math.sin(a),qy=yy*.55+13*Math.cos(a);h+=p('M0 0 Q'+qx+' '+qy+' '+xx+' '+yy,col,4);for(let k=1;k<=3;k++){let f=k/4,px=xx*f,py=yy*f,d=17*(1-f*.45);h+=p('M'+px+' '+py+' L'+(px-xx*.12+d*Math.sin(a))+' '+(py-yy*.12-d*Math.cos(a))+' M'+px+' '+py+' L'+(px-xx*.12-d*Math.sin(a))+' '+(py-yy*.12+d*Math.cos(a)),col,3)}}return h};
const raw=(n=15,sd=1)=>Array.from({length:n},(_,i)=>xform((seed(i,sd)-.5)*300,(seed(i,sd+2)-.5)*230,.25+seed(i,sd+3)*.22,'<g transform="rotate('+Math.round(seed(i,sd+4)*260-130)+')">'+(i%3?feather():cluster())+'</g>')).join('');
const pile=(n=9,col=ink,sd=7)=>Array.from({length:n},(_,i)=>xform((seed(i,sd)-.5)*245,(seed(i,sd+2)-.5)*158,.30+seed(i,sd+3)*.15,cluster(col))).join('');
const jacket=()=>p('M-160 -220 L-72 -258 L-48 -190 H48 L72 -258 L160 -220 L281 -105 L218 18 L157 -39 V235 H-157 V-39 L-218 18 L-281 -105 Z',ink,13,deep)+p('M0 -185 V235 M-156 -82 H156 M-157 -9 H157 M-157 67 H157 M-157 143 H157 M-157 219 H157 M-216 -166 L-154 -39 M216 -166 L154 -39',ink,8);
const bagDown=(lbl='绒朵')=>p('M-110 -139 Q-123 -109 -146 -79 V127 Q0 167 146 127 V-79 Q130 -109 110 -139 Z',ink,10,deep)+p('M-114 -137 H114 M-121 -105 H121',ink,9)+xform(0,8,.65,pile(8))+t(0,116,lbl,39,ink);
const fan=()=>ring(0,0,86,ink,11)+cir(0,0,11,acc)+[0,120,240].map(a=>'<g transform="rotate('+a+')">'+p('M0 -12 Q23 -96 56 -66 Q67 -18 14 5 Z',ink,6,bg)+'</g>').join('');
const duct=(w=460,h=470)=>rect(-w/2,-h/2,w,h,ink,12,deep,18)+p('M-'+(w/2-20)+' '+(h/2-52)+' H'+(w/2-20),ink,7);
const wind=(col=ink)=>p('M-160 43 H95 M50 0 H185 M-130 -45 H84 M110 -21 L185 0 L110 21',col,9);
const washer=()=>rect(-228,-220,456,440,ink,12,deep,24)+rect(-198,-188,396,64,ink,6,bg,10)+cir(155,-157,19,acc)+ring(0,42,143,ink,12)+ring(0,42,115,ink,6)+p('M-97 58 Q-43 15 8 58 T99 58',ink,8);
const dryer=()=>rect(-218,-215,436,430,ink,12,deep,22)+rect(-183,-185,366,70,ink,6,bg,12)+t(0,-139,'热风烘干',38)+ring(0,45,135,ink,12)+p('M-75 10 Q-30 -21 15 10 T90 10 M-75 63 Q-30 32 15 63 T90 63',acc,10);
const meter=()=>rect(-113,-180,226,360,ink,9,deep,15)+p('M-100 110 H100 M-97 -104 H-68 M-97 -44 H-68 M-97 16 H-68 M-97 76 H-68',ink,6)+t(0,151,'体积',30);
const scale=()=>rect(-170,30,340,105,ink,10,deep,20)+rect(-90,54,180,55,ink,6,bg,10)+t(0,91,'重量',37)+p('M-202 2 H202 V32 H-202 Z',ink,8,deep);
const tag=(label,num)=>rect(-150,-160,300,320,ink,10,deep,15)+cir(0,-130,11,ink)+t(0,-42,label,42)+t(0,67,num,75,acc)+p('M-110 108 H110',ink,6);
const belt=()=>rect(-330,-42,660,84,ink,10,deep,14)+Array.from({length:7},(_,i)=>ring(-264+i*88,0,24,ink,6)).join('');
const filterBar=()=>rect(-118,-65,236,130,ink,8,bg,12)+Array.from({length:7},(_,i)=>p('M'+(-90+i*30)+' -49 V49',ink,5)).join('');
const layouts={
hook(R){
 R.g('raw',250,345,rect(-180,-156,360,312,ink,10,deep,18)+raw(18),0,0,'static');R.g('jacket',730,362,xform(0,0,.67,jacket()),0,.25);
 R.draw('flow','M440 350 H527',1,ink);R.g('single',730,335,ring(0,0,103,acc,10)+xform(0,0,.85,cluster()),1,.2);
 R.g('cap',480,670,card('靠风来分毛',acc,410),2);R.cue('tick',2);
},
shape(R){
 R.g('f',245,355,xform(0,0,1.42,feather()),0);R.g('c',730,355,xform(0,0,1.38,cluster()),1);
 R.draw('shaft','M245 353 Q270 300 296 220',1,acc);R.label('left',245,610,'有明显硬梗',41,ink,0);R.label('right',730,610,'立体绒朵',43,ink,1);
 R.g('air',730,355,ring(0,0,151,acc,8),2);R.g('note',480,710,t(0,0,'结构不同',44,acc),2);
},
sorting(R){
 R.g('belt',480,526,belt(),0,0,'static');R.g('raw',205,384,raw(12),0);
 R.g('sieve',480,337,filterBar(),1);R.draw('flow','M310 393 H360',1,ink);
 R.g('dust',350,643,xform(0,0,.56,raw(4,4)),1,.2);R.label('d',605,660,'粗梗 / 杂质',35,ink,1);
 R.g('clean',760,348,bagDown('预处理'),2);R.draw('next','M607 385 H645',2,acc);R.cue('tick',2);
},
fan(R){
 R.g('chamber',480,367,duct(680,555),0,0,'static');R.g('fan',480,618,xform(0,0,.65,fan()),0);
 R.g('flow',480,369,xform(0,0,1.15,p('M-140 130 V-170 M-30 135 V-182 M85 130 V-175 M-168 -135 L-140 -170 L-112 -135 M-60 -147 L-30 -182 L0 -147 M55 -140 L85 -175 L115 -140',ink,10)),1);
 for(let i=0;i<5;i++){R.g('c'+i,295+i*94,457,xform(0,0,.42,cluster()),1,i*.12);R.move('c'+i,1,{y:-260+(i%2)*35},1.05,i*.09)}
 for(let i=0;i<3;i++){R.g('f'+i,330+i*140,442,xform(0,0,.43,feather()),1,.18+i*.14);R.move('f'+i,2,{y:110,scale:.9},.8,i*.08)}
 R.g('top',480,95,card('气流分选',acc,315),2);
},
suspend(R){
 R.g('tower',480,394,duct(660,560),0,0,'static');R.g('line',480,382,p('M-315 0 H315',ink,6),0);R.g('fan',480,618,xform(0,0,.73,fan()),0);
 R.g('low',480,510,xform(0,0,.65,feather())+xform(-138,20,.44,feather())+xform(138,20,.44,feather()),0);R.g('high',480,305,xform(0,0,.57,cluster())+xform(-150,-35,.55,cluster())+xform(145,-50,.48,cluster()),1);
 R.move('high',1,{y:-106},.9);R.g('label1',785,507,card('毛片',ink,170),0);R.g('label2',785,207,card('绒朵',acc,170),1);
 R.draw('up','M230 540 V180',1,ink);R.g('why',480,735,t(0,0,'形态 · 重量 · 气流',37,acc),2);
},
grades(R){
 R.g('separator',480,208,p('M-270 -115 H270 V100 H-270 Z M-90 -115 V100 M90 -115 V100',ink,11,deep),0);
 R.g('p1',295,205,xform(0,0,.55,feather()),0);R.g('p2',480,205,xform(0,0,.48,cluster())+xform(60,40,.34,feather()),0,.2);R.g('p3',666,205,xform(0,0,.6,cluster()),0,.4);
 for(let i=0;i<3;i++){let x=190+i*290;R.draw('path'+i,'M'+(295+i*185)+' 310 V360 Q'+x+' 380 '+x+' 425',1,ink,i*.13);R.g('bag'+i,x,540,xform(0,0,.78,bagDown(['毛片','混合规格','高绒规格'][i])),1,i*.18)}
 R.label('note',480,712,'按规格分级 · 工艺有差异',37,acc,2);
},
wash(R){
 R.g('machine',480,385,washer(),0,0,'static');R.g('raw',480,420,xform(0,0,.75,pile(5)),0,.15);
 R.g('drop',185,262,p('M0 -78 Q-67 4 -67 50 A67 67 0 0 0 67 50 Q67 4 0 -78 Z',ink,7,bg),1);
 R.draw('pour','M257 262 H315',1,ink);R.g('drain',785,537,p('M-63 -93 V30 H65 V92',ink,13),1,.2);
 R.update(time=>{const q=$(R.id('raw'));if(q?.firstElementChild)q.firstElementChild.setAttribute('transform','rotate('+(time*25%360)+') scale(.62)')});
 R.g('clean',480,665,card('水洗 · 漂洗',acc,370),2);R.cue('tick',2);
},
dry(R){
 R.g('left',232,370,xform(0,0,.65,washer()),0);R.g('right',730,370,xform(0,0,.68,dryer()),1);
 R.draw('move','M390 370 H545',1,ink);R.g('wet',232,408,xform(0,0,.38,pile(6)),0);
 R.g('fluff',730,405,xform(0,0,.64,cluster()),1,.3);R.move('fluff',1,{scale:1.25},1.0,.35);
 R.label('l',232,622,'脱去水分',44);R.label('r',730,622,'烘干散开',44,ink,2);R.g('note',480,704,t(0,0,'冷却 / 可再次分选',37,acc),2);
},
inspect(R){
 R.g('sample',480,350,ring(0,0,164,ink,9)+xform(0,0,1.05,cluster()),0);
 R.g('one',186,162,card('清洁程度',acc,260),1);R.g('two',756,162,card('绒子含量',acc,270),1,.24);
 R.g('three',480,628,card('蓬松度',acc,280),1,.48);
 R.draw('oneLine','M280 190 Q330 215 365 270',1,ink);R.draw('twoLine','M660 190 Q620 215 583 270',1,ink,.2);
 R.draw('threeLine','M480 520 V575',2,ink);R.g('check',790,600,tick(ink),2);R.cue('tick',2);
},
labels(R){
 R.g('a',245,330,tag('绒子含量','90%'),0);R.g('b',730,330,tag('充绒量','g'),1);
 R.g('p1',245,588,t(0,0,'质量占比',41,ink),0);R.g('p2',730,588,t(0,0,'填充物重量',41,ink),1);
 R.g('neq',480,330,t(0,0,'≠',93,acc),2);R.label('note',480,705,'两个不同指标',42,acc,2);
},
loft(R){
 R.g('l',250,370,meter(),0,0,'static');R.g('r',730,370,meter(),0,.2,'static');
 R.g('small',250,422,xform(0,0,.75,pile(4)),1);R.g('big',730,358,xform(0,0,.55,cluster())+xform(-38,58,.6,cluster())+xform(38,-55,.65,cluster()),1,.2);
 R.g('cap1',250,390,rect(-85,-12,170,24,ink,6,bg,6),1);R.g('cap2',730,246,rect(-85,-12,170,24,ink,6,bg,6),1,.2);
 R.draw('up','M865 438 V245',2,ink);R.g('same',480,155,card('同质量 · 规定压力',acc,470),1);R.label('cap',480,697,'体积越大，越蓬松',45,ink,2);
},
fill(R){
 R.g('jacket',600,384,xform(0,0,1.02,jacket()),0,0,'static');
 R.g('bag',130,202,xform(0,0,.66,bagDown()),0);R.draw('tube','M215 195 Q285 193 328 250 L444 330',1,ink);
 for(let i=0;i<5;i++){R.g('f'+i,130,202,xform(0,0,.28,cluster()),1,i*.09);R.move('f'+i,1,{x:420+(i%2)*95,y:95+i*48,scale:1.25},.75,i*.13)}
 R.g('seam',600,386,p('M-155 -82 H155 M-155 -9 H155 M-155 67 H155 M-155 143 H155',acc,13),1,.7);
 R.g('conclusion',485,708,card('填充量 × 结构 × 面料',acc,520),2);R.cue('tick',2);
},
end(R){
 R.g('cluster',235,355,xform(0,0,1.36,cluster()),0);R.g('jacket',730,375,xform(0,0,.77,jacket()),1);
 R.draw('flow','M389 360 H530',1,ink);R.g('air',235,355,ring(0,0,148,acc,8),1,.35);
 R.label('l',235,645,'立体绒朵',45);R.label('r',730,645,'减慢散热',45,ink,2);R.g('note',480,140,card('保暖 ≠ 主动发热',acc,460),2);
 }
};
SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
K.end(sec(V.dur+.15),{line:'筛出绒朵，留住一层空气。',sources:'参考：浙江宏泰羽绒制品项目环评；六安羽毛绒加工项目<br>GB/T 14272—2021《羽绒服装》；北京市消协 2026年比较试验<br>示意流程，具体设备与工艺因厂家不同。'});
K.done();
};