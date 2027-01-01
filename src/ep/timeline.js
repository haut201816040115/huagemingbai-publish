// 话个明白 · 休闲负罪感 / original Renji deterministic SVG motion kit.
window.buildAll=function(){
 const B=window.BUILD||{}, V=window.VO, dur=B.dur||V.dur+10;
 if(!V||V.sentences.length!==100)throw new Error("Expected 100 timed narration lines");
 const K=KIT.init({pal:'caramel',name:'话个明白',dur,vo:V,amp:t=>t<18?.13:.18});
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
 const chapterNames=['放假也会内疚','一段随机实验','差异有多大','休闲为何变难','给假期留白'];
 const SPEC=[{"key":"p0","head":["难得放一天假","为什么还不安？"],"chapter":0},{"key":"p1","head":["你应该去做点什么","休息也像欠账"],"chapter":0},{"key":"p2","head":["休闲负罪感","休息时的内疚"],"chapter":1},{"key":"p3","head":["空闲时间","成了待办清单"],"chapter":0},{"key":"p4","head":["同样一段休息","为什么感觉不同？"],"chapter":0},{"key":"p5","head":["研究：四项实验","不只是一个故事"],"chapter":0},{"key":"p6","head":["先看日常休闲","再做随机实验"],"chapter":2},{"key":"p7","head":["实验4","351名大学生"],"chapter":0},{"key":"p8","head":["第一组","休闲是浪费"],"chapter":0},{"key":"p9","head":["第二组","中性文章"],"chapter":0},{"key":"p10","head":["同一段视频","两种感受"],"chapter":0},{"key":"p11","head":["59.21 / 100","浪费观念组"],"chapter":3},{"key":"p12","head":["67.14 / 100","对照组"],"chapter":0},{"key":"p13","head":["不是每个人都少8分","短期实验"],"chapter":0},{"key":"p14","head":["给休息贴标签","就可能改变感受"],"chapter":0},{"key":"p15","head":["在休息之外","又做了一份工作"],"chapter":0},{"key":"p16","head":["不是只有快乐才值得","休闲可以是目的"],"chapter":4},{"key":"p17","head":["把快乐当浪费","影响纯粹的享受"],"chapter":0},{"key":"p18","head":["2026年日常体验研究","14%的休闲场合"],"chapter":0},{"key":"p19","head":["一次休闲场合","不是14%的人"],"chapter":0},{"key":"p20","head":["先认识这种想法","不必给自己诊断"],"chapter":5},{"key":"p21","head":["反问自己","事情真的紧急吗？"],"chapter":0},{"key":"p22","head":["给假期留一点空白","不设考核指标"],"chapter":0},{"key":"p23","head":["不必证明休息有用","不等于逃避责任"],"chapter":0},{"key":"p24","head":["休息不需要","不必证明有用"],"chapter":0}];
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

 const bubble=(txt,side='L',col=ink,w=320,h=112)=>rect(-w/2,-h/2,w,h,col,8,bg,23)+p(side==='L'?'M-96 '+(h/2)+' L-128 '+(h/2+35)+' L-42 '+(h/2):'M96 '+(h/2)+' L128 '+(h/2+35)+' L42 '+(h/2),col,8,bg)+t(0,18,txt,txt.length>7?36:45,col);
 const thought=(txt,w=340)=>rect(-w/2,-65,w,130,ink,7,deep,45)+t(0,16,txt,txt.length>8?34:43)+cir(-100,90,12,ink)+cir(-126,117,8,ink);
 const plate=()=>ring(0,0,104,ink,8)+ring(0,0,70,ink,5)+p('M-36 3 Q-12 -36 24 -18 Q61 5 36 40 Q-10 68 -36 3',acc,8,deep);
 const cup=()=>rect(-64,-78,128,134,ink,9,deep,15)+p('M67 -45 Q128 -50 122 2 Q121 39 67 33',ink,9)+p('M-28 -107 Q-55 -143 -16 -170 M25 -107 Q-3 -143 36 -170',acc,8);
 const table=()=>rect(-360,-22,720,42,ink,7,deep,13)+p('M-280 21 V102 M280 21 V102',ink,12);
 const topicCard=(s,col=ink,w=260)=>rect(-w/2,-62,w,124,col,7,bg,20)+t(0,17,s,s.length>6?32:43,col);
 const doc=()=>rect(-108,-139,216,278,ink,10,bg,15)+p('M-80 -83 H78 M-80 -35 H78 M-80 13 H58 M-80 61 H78',ink,8);
 const play=()=>rect(-125,-93,250,186,ink,10,deep,18)+p('M-25 -50 L62 0 L-25 50 Z',acc,9,acc);
 const live=()=>rect(-145,-105,290,210,ink,9,bg,16)+ring(-73,-20,35,ink,7)+ring(73,-20,35,ink,7)+p('M-115 54 Q-73 12 -30 54 M32 54 Q73 12 115 54 M0 -105 V105',ink,7)+cir(120,-77,12,acc);
 const people=(n=20,col=ink)=>Array.from({length:n},(_,i)=>{let x=(i%10)*37-166,y=Math.floor(i/10)*54-27;return cir(x,y,11,col)+p('M'+(x-13)+' '+(y+27)+' Q'+x+' '+(y+9)+' '+(x+13)+' '+(y+27),col,7)}).join('');
 const scorecard=(v,label,col=acc)=>rect(-190,-122,380,244,col,9,bg,22)+t(0,-59,label,42,col)+t(0,63,v,105,col);
 const bubbleDots=(side='L',col=ink)=>rect(-115,-57,230,114,col,8,bg,20)+p(side==='L'?'M-70 57 L-93 85 L-20 57':'M70 57 L93 85 L20 57',col,8,bg)+[-48,0,48].map(x=>cir(x,0,12,col)).join('');
 const eq=(s,col=acc)=>t(0,16,s,75,col);
 const onion=()=>p('M0 -142 C-14 -105 -126 -62 -126 12 C-126 91 -64 130 0 130 C64 130 126 91 126 12 C126 -62 14 -105 0 -142 Z',ink,10,deep)+p('M0 -126 Q-85 -38 -53 91 M0 -126 Q85 -38 53 91 M0 130 V149 M-27 131 L-42 150 M27 131 L42 150',ink,7);

 const warm='#E3AD76', muted='#8C6857', pale='#FFF8E9', orange='#B94C20', sage='#52684A';
 const caption=(R,txt,a=3)=>R.label('caption',480,710,txt,txt.length>13?32:40,acc,a);
 const couch=()=>rect(-325,-40,650,255,ink,10,warm,40)+rect(-305,-142,610,202,ink,10,deep,48)+rect(-340,-48,130,208,ink,10,warm,35)+rect(210,-48,130,208,ink,10,warm,35)+p('M-255 212 V248 M255 212 V248 M0 -38 V140',ink,10)+rect(-185,-106,140,124,muted,5,pale,19)+rect(68,-106,140,124,muted,5,pale,19);
 const lamp=()=>p('M0 -165 V202 M-80 202 H80',ink,10)+p('M-77 -166 L-125 -39 H125 L77 -166 Z',ink,8,warm)+p('M-90 -22 L-132 30 M0 -13 V40 M90 -22 L132 30',orange,7);
 const tv=()=>rect(-170,-110,340,218,ink,13,pale,24)+rect(-145,-85,290,166,ink,5,deep,13)+p('M-62 112 L-90 151 H90 L62 112',ink,10,warm)+p('M-26 -47 L66 0 L-26 47 Z',orange,6,orange);
 const book=()=>p('M0 -93 Q-70 -128 -151 -90 V98 Q-70 64 0 99 Q70 64 151 98 V-90 Q70 -128 0 -93 Z M0 -89 V99',ink,10,pale)+p('M-117 -56 H-30 M-117 -17 H-30 M30 -56 H117 M30 -17 H117',muted,7);
 const checklist=()=>rect(-158,-200,316,400,ink,10,pale,22)+rect(-60,-223,120,48,ink,7,warm,10)+[-110,-20,70,160].map((y,i)=>rect(-113,y-24,45,45,ink,5,'none',5)+p('M-38 '+y+' H108',muted,7)+(i<2?p('M-106 '+(y-5)+' L-92 '+(y+9)+' L-72 '+(y-17),orange,8):'')).join('');
 const clock2=()=>cir(0,0,91,pale)+ring(0,0,91,ink,9)+p('M0 -61 V0 L47 32',orange,10)+cir(0,0,8,ink);
 const sun=()=>cir(0,0,88,warm)+ring(0,0,88,orange,6)+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return p('M'+(Math.cos(a)*112)+' '+(Math.sin(a)*112)+' L'+(Math.cos(a)*151)+' '+(Math.sin(a)*151),orange,8)}).join('');
 const page=(title,col=ink)=>rect(-175,-190,350,380,col,9,pale,17)+t(0,-112,title,title.length>6?37:46,col)+p('M-132 -48 H131 M-132 -5 H131 M-132 38 H90 M-132 82 H131 M-132 125 H70',muted,7);
 const mug=()=>rect(-88,-100,176,184,ink,9,pale,25)+p('M91 -65 Q164 -65 162 -4 Q160 48 89 40 M-44 -125 Q-70 -178 -24 -201 M39 -125 Q9 -169 49 -200',ink,9)+p('M-76 -59 Q0 -30 76 -59',orange,7);
 const film=()=>rect(-180,-130,360,260,ink,9,pale,18)+p('M-140 -100 H140 M-140 100 H140',muted,6)+p('M-38 -57 L72 0 L-38 57 Z',orange,8,orange)+[-132,-88,-44,44,88,132].map(x=>rect(x-10,-115,20,20,muted,0,muted,3)+rect(x-10,95,20,20,muted,0,muted,3)).join('');
 const group=(count,col=ink)=>Array.from({length:count},(_,j)=>{let x=j%10*46-207,y=Math.floor(j/10)*62-55;return cir(x,y,13,col)+p('M'+(x-19)+' '+(y+31)+' Q'+x+' '+(y+2)+' '+(x+19)+' '+(y+31),col,8)}).join('');
 const scoreCard=(v,label,col=ink)=>rect(-195,-129,390,258,col,9,pale,24)+t(0,-62,label,42,col)+t(0,63,v,98,col);
 const home=(R,face='neutral')=>{R.g('sun',758,133,xform(0,0,.65,sun()),0,0,'static');R.g('sofa',469,515,couch(),0,0,'static');R.g('lamp',100,445,xform(0,0,.7,lamp()),0,0,'static');R.char('hero',467,387,106,face,0);};
 const bar=(R,n,x,y,v,col,a,label)=>{let ht=v*3.52;R.g(n,x,y,rect(-89,-ht,178,ht,col,0,col,8),a,0,'fade');R.label(n+'num',x,y-ht-24,v.toFixed(2),52,col,a);R.label(n+'label',x,y+64,label,37,col,a);};
 const layouts={
 p0(R){home(R,'relieved');R.g('cal',180,145,rect(-100,-76,200,152,ink,7,pale,20)+p('M-95 -30 H95',ink,7)+t(0,40,'元旦',43,acc),0);R.g('tv',765,534,xform(0,0,.58,tv()),1);R.g('thought',490,158,thought('该做什么？',350),3);R.cue('tick',3);},
 p1(R){home(R,'neutral');R.g('todos',770,355,xform(0,0,.58,checklist()),0);R.g('time',160,240,xform(0,0,.64,clock2()),1);R.draw('arrow','M620 345 Q697 230 720 275',2,orange);R.g('q',465,185,t(0,0,'不开心？',57,acc),3);},
 p2(R){R.char('hero',480,365,132,'neutral');R.g('left',208,170,card('想休息',ink,310),0);R.g('right',752,170,card('该努力',acc,310),1);R.draw('loop','M365 170 Q480 100 595 170',2,orange);R.g('tag',480,638,card('休闲负罪感',acc,390),3);},
 p3(R){R.g('desk',235,375,xform(0,0,.9,checklist()),0);R.g('book',745,365,xform(0,0,.8,book()),1);R.g('clock',480,164,xform(0,0,.76,clock2()),2);R.draw('flow','M396 345 Q480 254 554 345',3,acc);caption(R,'空闲也被算成机会成本');},
 p4(R){R.g('a',230,330,rect(-192,-160,384,320,ink,7,pale,22)+xform(0,36,.52,mug())+t(0,-104,'自在',48),0);R.g('b',730,330,rect(-192,-160,384,320,acc,7,pale,22)+xform(0,36,.52,mug())+t(0,-104,'浪费？',48,acc),1);R.g('eq',480,332,t(0,0,'=',56,ink),2);caption(R,'事情没变，评价变了');},
 p5(R){R.g('date',480,135,t(0,0,'2021',106,acc),0);[1,2,3,4].forEach((x,i)=>R.g('card'+i,155+i*215,350,rect(-87,-103,174,206,ink,6,pale,17)+t(0,-24,'0'+x,57,acc)+t(0,64,i<2?'调查':'实验',34),i));caption(R,'四项研究 · 先相关，再检验');},
 p6(R){R.g('right',735,330,xform(0,0,.72,page('体验评分')),0);R.g('left',230,330,xform(0,0,.72,page('休闲观念')),1);R.draw('link','M365 330 Q480 225 600 330',2,acc);R.g('tag',480,570,card('相关 ≠ 因果',ink,360),3);},
 p7(R){R.g('n',480,165,t(0,0,'351',124,acc),0);R.g('crowd',480,354,group(30,ink),1);R.draw('stem','M480 480 V516 M480 516 H225 V568 M480 516 H735 V568',2,acc);R.label('a',225,650,'实验组',44,ink,3);R.label('b',735,650,'对照组',44,acc,3);},
 p8(R){R.g('doc',480,356,page('休闲是浪费',acc),0);R.g('tag',480,600,card('即使说有益',ink,352),2);caption(R,'实验组：先阅读文章');},
 p9(R){R.g('doc',230,352,xform(0,0,.8,page('中性文章')),0);R.g('vid',735,352,xform(0,0,.85,film()),1);R.draw('go','M395 352 H543',2,orange);caption(R,'都看同一段搞笑视频');},
 p10(R){R.g('a',230,345,rect(-180,-155,360,310,ink,7,pale,24)+xform(0,-15,.66,film())+t(0,112,'实验组',38),0);R.g('b',730,345,rect(-180,-155,360,310,ink,7,pale,24)+xform(0,-15,.66,film())+t(0,112,'对照组',38),1);R.g('eq',480,350,t(0,0,'=',56,acc),2);caption(R,'不同的是休闲的描述');},
 p11(R){R.g('score',480,355,xform(0,0,1.27,scoreCard('59.21','实验组',acc)),0);R.g('line',480,596,p('M-315 0 H315',ink,8)+Array.from({length:6},(_,j)=>cir(-315+j*126,0,10,muted)).join(''),2);R.label('0',165,658,'0',35,ink,3);R.label('100',795,658,'100',35,ink,3);},
 p12(R){R.g('axes',480,579,p('M-335 -395 V0 H335',ink,8)+t(-360,-345,'100',30)+p('M-335 -352 H-322',ink,5)+t(-355,8,'0',30),0);bar(R,'a',315,579,59.21,muted,0,'实验组');bar(R,'b',665,579,67.14,orange,1,'对照组');R.label('diff',480,119,'相差 7.93 分',52,acc,2);caption(R,'百分制 · 两组平均值');R.cue('tick',2);},
 p13(R){R.g('wide',480,340,rect(-391,-175,782,350,ink,8,pale,25)+p('M-329 100 H330',muted,6)+Array.from({length:14},(_,j)=>cir(-300+j*46,76-(j*73%190),10,j%2===0?orange:muted,.9)).join('')+t(0,-115,'个体差异示意',43),0);R.g('tag',480,612,card('短时实验，不是诊断',acc,570),3);R.label('illustrative',480,559,'点为示意，非原始数据',34,muted,0);},
 p14(R){R.g('sun',840,111,xform(0,0,.52,sun()),0);R.g('tea1',245,362,xform(0,0,.85,mug()),0);R.g('tea2',715,362,xform(0,0,.85,mug()),1);R.g('check',715,180,thought('效率？',266),3);R.label('lbl',240,570,'此刻的茶',42,ink,2);R.label('lbl2',715,570,'同时算账',42,acc,3);},
 p15(R){R.char('hero',480,366,122,'neutral');R.g('tea',180,446,xform(0,0,.66,mug()),0);R.g('todo',780,362,xform(0,0,.55,checklist()),1);R.draw('l','M355 367 Q282 315 240 390',1,muted);R.draw('r','M607 340 Q665 268 704 312',2,acc);R.g('tag',480,630,card('评价可能让人扫兴',acc,470),3);},
 p16(R){R.g('a',235,346,rect(-185,-162,370,324,ink,8,pale,24)+xform(0,-15,.64,film())+t(0,112,'为了开心',42),1);R.g('b',725,346,rect(-185,-162,370,324,ink,8,pale,24)+xform(0,-34,.57,sun())+t(0,112,'还有目标',42),2);caption(R,'休闲活动的两个动机');},
 p17(R){R.g('a',240,343,rect(-188,-160,376,320,acc,8,pale,24)+xform(0,0,.65,film())+t(0,-106,'纯粹享受',43,acc),0);R.g('b',725,343,rect(-188,-160,376,320,ink,8,pale,24)+xform(0,0,.64,book())+t(0,-106,'额外目标',43),2);R.g('tag',480,600,card('调查关联',ink,320),3);caption(R,'休闲无需只有一种价值');},
 p18(R){R.g('calendar',480,157,t(0,0,'2026',88,acc),0);R.g('hundred',480,372,Array.from({length:100},(_,j)=>cir(j%20*37-351,Math.floor(j/20)*52-104,12,j<14?orange:muted,j<14?1:.35)).join(''),1);R.label('stat',480,615,'约 14% 的休闲场合',61,acc,2);caption(R,'日常体验采样');},
 p19(R){R.g('one',224,345,rect(-175,-155,350,310,ink,8,pale,22)+ring(0,-22,70,ink,8)+t(0,111,'独自休闲',43),0);R.g('all',732,345,rect(-175,-155,350,310,ink,8,pale,22)+ring(-59,-22,51,ink,8)+ring(59,-22,51,ink,8)+t(0,111,'共同休闲',43),2);R.g('tag',480,600,card('不等于患病率',acc,380),3);},
 p20(R){R.char('hero',480,350,130,'relieved');R.g('a',190,160,card('一种体验',ink,268),0);R.g('b',770,160,card('不必诊断',acc,268),2);R.g('c',480,623,card('每个人的原因不同',ink,460),3);},
 p21(R){R.g('clock',480,310,xform(0,0,1.2,clock2()),0);R.g('a',207,525,card('有急事',ink,280),1);R.g('b',753,525,card('可留白',sage,280),2);R.draw('ar1','M394 445 Q292 420 228 468',3,ink);R.draw('ar2','M566 445 Q668 420 732 468',3,sage);caption(R,'先分清责任和休息');},
 p22(R){R.g('space',480,356,rect(-390,-212,780,424,muted,7,pale,28)+p('M-390 -120 H390 M-130 -120 V212 M130 -120 V212 M-390 0 H390 M-390 105 H390',muted,5)+rect(-129,1,258,103,sage,5,'#D6DFC7',12)+t(0,71,'留白',48,sage),0);R.g('sun',735,145,xform(0,0,.36,sun()),1);R.g('tag',480,632,card('不设考核指标',acc,420),3);},
 p23(R){R.g('a',215,375,xform(0,0,.67,checklist()),0);R.g('b',745,315,xform(0,0,.83,mug()),1);R.draw('div','M480 165 V628',2,muted);R.label('t1',215,645,'责任',48,ink,2);R.label('t2',745,645,'休息',48,sage,3);caption(R,'两者可以各有位置');},
 p24(R){home(R,'relieved');R.fade('sun',0,0);R.g('warm',480,130,rect(-368,-70,736,140,acc,6,pale,26)+t(0,15,'给自己留一点自在',54,acc),1);R.g('tea',745,540,xform(0,0,.48,mug()),2);R.draw('glow','M610 282 Q647 248 680 282',3,orange);caption(R,'休息不需要先证明自己有用');}
 };
 SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
 K.end(sec(V.dur+.25),{line:'休息不需要先证明自己有用。',sources:'Tonietto et al. · J Experimental Social Psychology 2021<br>doi:10.1016/j.jesp.2021.104198 · Study 4 N=351<br>Koo et al. · PSPB 2026 · doi:10.1177/01461672261462977'});
 K.done();
};