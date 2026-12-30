// 造个明白 · 冻干咖啡 · 第12期 / original Renji deterministic SVG motion kit.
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
 const chapterNames=['烘焙研磨','萃取浓缩','冻结与颗粒化','真空脱水'];
 const SPEC=[{"key":"hook","head":["咖啡粉有渣","冻干却能溶开"],"chapter":0},{"key":"extractIdea","head":["并非磨得更细","先变成咖啡液"],"chapter":0},{"key":"roast","head":["第一步","筛选 · 烘焙 · 研磨"],"chapter":1},{"key":"extract","head":["第二步","萃取与除渣"],"chapter":2},{"key":"concentrate","head":["一大桶咖啡液","先移走部分水"],"chapter":0},{"key":"methods","head":["浓缩有不同方法","回收部分香气"],"chapter":0},{"key":"freeze","head":["第三步","冻结浓缩咖啡液"],"chapter":3},{"key":"crush","head":["冷冻后破碎","有水的冰颗粒"],"chapter":0},{"key":"vacuum","head":["第四步","真空升华"],"chapter":4},{"key":"porous","head":["水蒸气被捕获","留下细小孔隙"],"chapter":0},{"key":"pack","head":["筛分与检查","防潮封装"],"chapter":0},{"key":"spray","head":["另一条路线","喷雾干燥"],"chapter":0},{"key":"end","head":["遇水之后","可溶物重新溶解"],"chapter":0}];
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
   const mid=Math.min(stop-3.7,Math.max(start+3.75,at(i+1)));
   K.say(elId('head0'),sec(start),sec(mid-.44),[{t:first,size:first.length>7?'M':'L'}],{stagger:.3/E.BEAT});
   K.say(elId('head1'),sec(mid+.02),sec(stop-.16),[{t:second,size:second.length>7?'M':'L',col:'acc'}],{stagger:.35/E.BEAT});
   fn(R);
 }
 const xform=(x,y,scale,content)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+content+'</g>';
 const bouncy=(R,name,a,delta=10)=>R.update(time=>{const el=$(R.id(name));if(el){const child=el.firstElementChild;if(child&&child.tagName.toLowerCase()==='g')child.setAttribute('transform','translate(0 '+(Math.sin(time*3)*delta).toFixed(2)+')')}});

const seed=(i,s=1)=>{let n=Math.sin(i*12.9898+s*78.23)*43758.5453;return n-Math.floor(n)};
const bean=(col=ink)=>'<ellipse cx="0" cy="0" rx="39" ry="55" fill="'+deep+'" stroke="'+col+'" stroke-width="7"/>'+p('M-5 -48 Q23 -22 -1 0 Q-21 28 5 48',col,6);
const beans=(n=16,sd=1,col=ink)=>Array.from({length:n},(_,i)=>xform((seed(i,sd)-.5)*245,(seed(i,sd+2)-.5)*154,.32+seed(i,sd+3)*.36,'<g transform="rotate('+Math.round(seed(i,sd+4)*260-130)+')">'+bean(col)+'</g>')).join('');
const granule=(col=ink,hollow=false)=>p('M-36 -10 L-22 -32 L13 -38 L37 -15 L32 19 L0 33 L-32 22 Z',col,6,deep)+(hollow?cir(-9,-10,7,acc)+cir(13,4,6,acc)+cir(-4,17,5,acc):p('M-18 -8 L13 -15 M-9 15 L18 9',col,4));
const gr=(n=12,col=ink,sd=7,hollow=false)=>Array.from({length:n},(_,i)=>xform((seed(i,sd)-.5)*236,(seed(i,sd+2)-.5)*125,.42+seed(i,sd+3)*.32,'<g transform="rotate('+Math.round(seed(i,sd+4)*200-100)+')">'+granule(col,hollow)+'</g>')).join('');
const cup=(fill=acc,amount=.65)=>p('M-137 -135 H137 L105 145 H-105 Z',ink,11,deep)+p('M138 -72 Q230 -81 217 12 Q209 76 122 75',ink,10,'none')+p('M-124 '+(125-amount*260)+' H124 L102 136 H-102 Z',fill,5,fill)+p('M-137 -135 H137 L105 145 H-105 Z',ink,9);
const drop=(col=ink)=>p('M0 -66 Q-55 -1 -55 36 A55 55 0 0 0 55 36 Q55 -1 0 -66 Z',col,8,deep);
const tank=(liq=.52,col=acc)=>rect(-142,-168,284,336,ink,11,deep,25)+rect(-127,155-315*liq,254,315*liq,col,0,col,13)+p('M-105 -192 H105 M-90 170 V196 M90 170 V196',ink,10)+p('M-110 -120 H-80 M-110 -60 H-80 M-110 0 H-80 M-110 60 H-80',ink,5);
const pipe=(d,col=ink)=>p(d,col,30)+p(d,bg,18);
const roast=()=>rect(-183,-159,366,318,ink,11,deep,24)+ring(0,-5,108,ink,10)+p('M-100 119 H100 M-150 -181 H150',ink,8)+p('M-64 137 Q-102 98 -66 68 M0 137 Q-30 97 0 68 M64 137 Q35 97 64 68',acc,9);
const grinder=()=>p('M-138 -178 H138 L69 -75 H-69 Z',ink,11,deep)+rect(-93,-75,186,170,ink,11,deep,15)+p('M-70 -45 L67 48 M-67 48 L70 -45',ink,11)+p('M-41 102 V170 H41 V102',ink,10);
const ice=(col=ink)=>p('M-80 -74 L48 -90 L89 -32 L70 72 L-54 86 L-92 10 Z',col,9,deep)+p('M-80 -74 L-12 -24 L48 -90 M-12 -24 L89 -32 M-12 -24 L-54 86 M-12 -24 L70 72',col,4);
const snow=(col=ink)=>[0,60,120].map(a=>'<g transform="rotate('+a+')">'+p('M0 -74 V74 M0 -40 L-18 -56 M0 -40 L18 -56 M0 40 L-18 56 M0 40 L18 56',col,7)+'</g>').join('');
const slab=()=>p('M-200 -35 L100 -99 L205 -27 L-81 54 Z M-200 -35 V24 L-81 109 L205 32 V-27 M-81 54 V109',ink,11,deep)+p('M-130 -20 L158 -76 M-68 17 L213 -33',ink,4);
const tray=(h=gr(13))=>p('M-205 -68 L205 -68 L168 107 H-168 Z',ink,10,deep)+xform(0,-5,1.16,h);
const vacuum=()=>rect(-300,-220,600,440,ink,13,deep,30)+rect(-268,-185,536,360,ink,5,bg,18)+p('M-250 92 H250 M-250 137 H250',ink,9)+ring(0,-225,47,ink,9)+p('M0 -225 L-22 -244',acc,8)+p('M300 -110 H350 V-215 H395',ink,12);
const filter=()=>rect(-100,-120,200,240,ink,10,deep,16)+Array.from({length:6},(_,i)=>p('M-75 '+(-80+i*32)+' H75',ink,6)).join('');
const bagCoffee=()=>p('M-142 -172 H142 L161 -115 V175 H-161 V-115 Z',ink,10,deep)+p('M-142 -139 H142 M-150 148 H150',ink,7)+rect(-112,-74,224,154,ink,6,bg,16)+xform(0,0,.65,gr(9,ink,8,true))+t(0,126,'冻干',37);
const mist=()=>Array.from({length:11},(_,i)=>cir((seed(i,5)-.5)*214,(seed(i,7)-.5)*145,5+seed(i,8)*8,ink)).join('');
const grainField=(n=14,col=ink,sd=2)=>Array.from({length:n},(_,i)=>cir((seed(i,sd)-.5)*220,(seed(i,sd+3)-.5)*140,5+seed(i,sd+9)*7,col)).join('');
const puff=(col=ink)=>p('M-78 15 Q-102 -30 -62 -46 Q-39 -97 0 -65 Q45 -93 66 -44 Q105 -34 81 17 Q19 56 -78 15',col,9,bg);
const layouts={
hook(R){
 R.g('left',220,390,xform(0,0,.88,cup(acc,.54)),0,0,'static');R.g('grounds',220,480,xform(0,0,.68,grainField(17,ink)),0);
 R.g('right',716,390,xform(0,0,.88,cup(acc,.54)),0,.2,'static');R.g('g',716,190,xform(0,0,.82,gr(8,ink,5,true)),1);
 R.move('g',1,{y:175},1.05,.3);R.fade('g',2,0);R.label('l',220,640,'现磨粉 · 有渣',39,ink,0);R.label('r',716,640,'冻干 · 可溶',40,acc,1);R.g('neq',480,350,t(0,0,'≠',82,ink),2);R.cue('tick',2);
},
extractIdea(R){
 R.g('bean',185,350,xform(0,0,1.5,bean()),0);R.g('filter',480,350,xform(0,0,.8,filter()),1);R.g('cup',782,350,xform(0,0,.79,cup(acc,.65)),2);
 R.draw('a','M278 350 H369',1,ink);R.draw('b','M580 350 H651',2,ink);R.label('l',185,595,'咖啡豆',43);R.label('m',480,595,'水萃取',40,ink,1);R.label('r',782,595,'咖啡液',42,acc,2);
 R.g('cap',480,710,card('留下可溶成分',acc,410),2);
},
roast(R){
 R.g('bean',150,230,xform(0,0,.9,beans(12,1)),0);R.g('roaster',460,335,xform(0,0,.83,roast()),1);R.g('grinder',790,340,xform(0,0,.8,grinder()),2);
 R.draw('a','M222 300 Q265 330 300 330',1,ink);R.draw('b','M616 330 H675',2,ink);
 for(let i=0;i<6;i++){R.g('b'+i,465,322,xform(0,0,.54,bean()),1,i*.12);R.move('b'+i,1,{x:(i%3-1)*47,y:(i%2)*50-25},.55,i*.1)}
 R.g('powder',790,515,xform(0,0,.76,grainField(18,acc)),2,.35);
 R.label('l',150,585,'清理筛选',40);R.label('m',460,585,'受控烘焙',40,ink,1);R.label('r',790,654,'研磨成粉',40,acc,2);
},
extract(R){
 R.g('col',300,342,rect(-150,-213,300,426,ink,11,deep,20)+xform(0,25,1.03,grainField(27,ink))+p('M-126 117 H126',ink,9),0,0,'static');
 R.g('water',300,115,xform(0,0,.68,drop()),1);R.move('water',1,{y:154},.9,.15);R.draw('flow','M300 150 V428',1,acc);
 R.g('pipe',550,480,pipe('M-100 -8 H110 V-60'),2);
 R.g('extract',748,385,xform(0,0,.88,tank(.57)),2);
 R.g('residue',281,574,card('咖啡渣',ink,235),2);R.label('output',748,654,'分离后的咖啡液',36,acc,2);
},
concentrate(R){
 R.g('before',245,370,xform(0,0,1.05,tank(.90)),0);
 R.g('after',735,370,xform(0,0,1.05,tank(.42)),2);
 R.g('vap',245,118,xform(0,0,.8,puff()),1);R.move('vap',1,{y:-46},1);
 R.draw('arrow','M412 370 H560',2,acc);R.label('l',245,637,'较多水分',42);R.label('r',735,637,'浓缩液',43,acc,2);
 R.g('note',480,714,t(0,0,'降低后续冻干的水负荷',39,ink),2);
},
methods(R){
 R.g('hot',240,340,xform(0,0,.86,tank(.56))+xform(0,-225,.63,puff()),0);
 R.g('cold',730,340,xform(0,0,.86,tank(.56))+xform(0,-225,.64,ice()),1);
 R.draw('d1','M240 150 V80',0,ink,.7);R.draw('d2','M730 150 V80',1,ink);
 R.g('a',230,615,card('蒸发浓缩',ink,300),0);R.g('b',730,615,card('冷冻浓缩',ink,300),1);
 R.g('cap',480,715,t(0,0,'部分产线回收并补入香气',40,acc),2);
},
freeze(R){
 R.g('belt',480,470,rect(-340,-65,680,132,ink,10,deep,18)+Array.from({length:7},(_,i)=>ring(-264+i*88,0,25,ink,6)).join(''),0,0,'static');
 R.g('liquid',230,350,xform(0,0,.86,tank(.64)),0);
 R.g('frozen',690,365,xform(0,0,.84,slab()),1);
 R.g('ice',700,155,xform(0,0,.9,snow(ink)),1);
 R.draw('arrow','M387 350 H501',1,acc);
 R.g('cap',480,654,card('水分结冰 · 液体固化',acc,520),2);R.cue('tick',2);
},
crush(R){
 R.g('slab',225,365,xform(0,0,.80,slab()),0);
 R.g('crusher',480,350,rect(-106,-120,212,240,ink,10,deep,14)+p('M-90 -80 L90 82 M90 -80 L-90 82',ink,12),1);
 R.draw('input','M385 350 H365',1,ink);R.g('grains',760,355,xform(0,0,.76,tray()),1,.2);
 R.g('ice',760,172,xform(0,0,.56,snow()),2);R.g('cap',480,660,card('冻结颗粒仍含冰',acc,490),2);
},
vacuum(R){
 R.g('machine',480,350,vacuum(),0,0,'static');
 R.g('tray',480,455,xform(0,0,.80,tray(gr(10,ink,6,false))),0);
 R.g('heat',480,578,p('M-190 0 Q-142 -21 -94 0 T2 0 T98 0 T194 0',acc,10),1);
 R.g('vap1',365,322,xform(0,0,.33,puff()),1);R.move('vap1',1,{y:-106},1.0,.25);
 R.g('vap2',595,327,xform(0,0,.33,puff()),1,.2);R.move('vap2',1,{y:-112},.95,.3);
 R.draw('pipe','M608 208 H788 V126 H855',2,acc);R.g('note',480,698,card('冰 → 水蒸气',acc,375),2);R.cue('tick',2);
},
porous(R){
 R.g('icegrain',243,320,xform(0,0,3.25,granule(ink,false)),0);
 for(let i=0;i<4;i++)R.g('i'+i,200+i%2*90,275+Math.floor(i/2)*80,xform(0,0,.43,ice()),0,i*.09);
 R.g('drygrain',720,320,xform(0,0,3.25,granule(ink,true)),1);
 R.draw('arrow','M382 320 H560',1,acc);
 R.g('vapor',720,145,xform(0,0,.53,puff()),1,.2);R.move('vapor',1,{y:-45},.9,.4);
 R.label('l',245,568,'冰晶占据空间',42);R.label('r',720,568,'脱水留下孔隙',42,acc,1);
 R.g('note',480,696,t(0,0,'必要时进一步干燥',48,ink),2);
},
pack(R){
 R.g('sieve',205,367,rect(-148,-130,296,260,ink,10,deep,15)+xform(0,-28,.9,gr(9))+p('M-130 63 H130',ink,9),0);
 R.g('pack',731,370,xform(0,0,1.01,bagCoffee()),1);
 R.draw('move','M365 365 H530',1,ink);
 R.g('verify',475,180,xform(0,0,.72,ring(0,0,70,ink,9)+tick(ink)),0);
 R.label('l',205,638,'筛分 / 质检',42);R.label('r',731,638,'防潮包装',42,acc,1);
 R.g('note',480,714,t(0,0,'工艺参数随厂家而异',43,ink),2);
},
spray(R){
 R.g('tower',480,360,p('M-210 -238 H210 V90 L96 220 H-96 L-210 90 Z',ink,12,deep),0,0,'static');
 R.g('spray',480,148,p('M0 -20 L-92 38 M0 -20 L-48 65 M0 -20 L48 65 M0 -20 L92 38',ink,9),1);
 for(let i=0;i<8;i++){R.g('spr'+i,365+i%4*74,248+Math.floor(i/4)*36,cir(0,0,11,ink),1,i*.12);R.move('spr'+i,1,{y:174,scale:.64},1.2,i*.1)}
 R.g('airL',290,400,p('M0 0 V-102 M-28 -74 L0 -102 L28 -74',acc,11),1);
 R.g('airR',670,400,p('M0 0 V-102 M-28 -74 L0 -102 L28 -74',acc,11),1);
 R.g('powder',480,560,xform(0,0,.8,grainField(22,ink)),2);
 R.label('cap',480,704,'液滴遇热风 · 可选造粒',42,acc,2);
},
end(R){
 R.g('bag',195,345,xform(0,0,.73,bagCoffee()),0);R.g('cup',733,350,xform(0,0,1.0,cup(acc,.63)),0);
 R.g('grain',485,220,xform(0,0,1.23,granule(ink,true)),1);R.move('grain',1,{x:200,y:105,scale:.5},1.15,.35);R.fade('grain',2);
 R.draw('arrow','M324 350 H540',1,ink);
 R.g('cap',480,696,card('萃取 → 干燥 → 复溶',acc,510),2);R.cue('tick',2);
 }
};
SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
K.end(sec(V.dur+.15),{line:'冻干保留下的，是可溶咖啡。',sources:'参考：Sucafina Instant Production Process<br>GEA Instant Coffee Process Technologies / CONRAD Freeze Dryers<br>工艺为示意，具体设备及参数因厂家不同。'});
K.done();
};
