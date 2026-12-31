// 话个明白 · 普通话题 / original Renji deterministic SVG motion kit.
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
 const chapterNames=['先聊再评价','两个人都无聊','拆开一次聊天','互动的价值','即使不换话题','回到今晚'];
 const SPEC=[{"key":"p0","head":["聚餐前的难题","我该聊什么？"],"chapter":0},{"key":"p1","head":["普通话题","也能聊得开心"],"chapter":0},{"key":"p2","head":["9 项预注册实验","1800 名参与者"],"chapter":1},{"key":"p3","head":["聊洋葱、数学","甚至普通小事"],"chapter":0},{"key":"p4","head":["先预测","再真的聊"],"chapter":0},{"key":"p5","head":["预测和体验","并不一样"],"chapter":0},{"key":"p6","head":["两个人都觉得无聊","还会有落差吗？"],"chapter":2},{"key":"p7","head":["实验2 · 190人","两种搭配"],"chapter":0},{"key":"p8","head":["两个人都不爱聊","也低估了体验"],"chapter":0},{"key":"p9","head":["熟人和陌生人","都会低估"],"chapter":0},{"key":"p10","head":["同样的内容","怎样才有意思？"],"chapter":3},{"key":"p11","head":["实验4 · 300人","三个各100人的组"],"chapter":0},{"key":"p12","head":["实时聊天","阅读/观看"],"chapter":0},{"key":"p13","head":["3.20 / 7","开聊之前"],"chapter":0},{"key":"p14","head":["4.62 / 7","实际体验"],"chapter":0},{"key":"p15","head":["看聊天和聊聊天","并不是一回事"],"chapter":4},{"key":"p16","head":["话题是静态的","互动是动态的"],"chapter":0},{"key":"p17","head":["一句话被听见","下一句接得住"],"chapter":0},{"key":"p18","head":["问、答、再回应","两个人共同完成"],"chapter":0},{"key":"p19","head":["不换话题","也可能更有趣"],"chapter":5},{"key":"p20","head":["参与本身","是重要的一部分"],"chapter":0},{"key":"p21","head":["不等于必然投缘","也不等于越聊越好"],"chapter":0},{"key":"p22","head":["今晚的第一句话","可以很普通"],"chapter":6},{"key":"p23","head":["不用表演","先听懂对方"],"chapter":0},{"key":"p24","head":["好聊的不是话题","是两个人接得住"],"chapter":0}];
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
 const bar=(R,id,x,y,v,col,a,label)=>{const ht=410*v/7;R.g(id,x,y,rect(-74,-ht,148,ht,col,0,col,10),a,0,'fade');R.label(id+'n',x,y-ht-35,v.toFixed(2),54,col,a);R.label(id+'l',x,y+62,label,39,col,a);};
 const pair=(R,face1='neutral',face2='neutral',a=0)=>{R.char('a',230,405,108,face1,a);R.char('b',730,405,108,face2,a);R.g('table',480,595,table(),0);R.g('plate',480,566,xform(0,0,.48,plate()),0);};
 const mark=(R,txt,a=3)=>R.label('caption',480,706,txt,txt.length>13?34:42,acc,a);
 const chain=(R,labels)=>labels.forEach((s,i)=>{const x=170+i*310;R.g('chain'+i,x,345,topicCard(s,i===2?acc:ink,244),i+1);if(i>0)R.draw('link'+i,'M'+(x-174)+' 345 H'+(x-132),i+1,acc);});
 const layouts={
 p0(R){pair(R,'neutral','neutral');R.g('b1',240,176,thought('聊点什么？',320),0,0,'static');R.g('b2',720,176,bubbleDots('R',ink),1);R.g('q',480,345,eq('？'),2);R.label('where',480,680,'年末聚会',42,acc,3);R.cue('tick',1);},
 p1(R){pair(R,'surprised','neutral');R.g('b1',250,173,bubble('天气真冷','L'),0);R.g('b2',710,173,bubble('是啊','R',acc,240),2);R.draw('link','M410 240 Q480 302 550 240',3,acc);mark(R,'普通话题，也能有来有回');},
 p2(R){R.g('n',480,205,t(0,0,'9',125,acc),0);R.label('lbl',480,280,'项预注册实验',53,ink,1);R.g('crowd',480,435,people(30),2);R.label('total',480,655,'1800 人',70,acc,3);},
 p3(R){R.g('onion',170,344,xform(0,0,.78,onion()),0);R.g('math',480,344,rect(-122,-130,244,260,ink,8,deep,20)+t(0,18,'x²',85),1);R.g('card',790,344,rect(-122,-130,244,260,ink,8,bg,20)+xform(0,0,.74,cup()),2);R.label('l',170,590,'洋葱',45);R.label('m',480,590,'数学',45,ink,1);R.label('r',790,590,'日常小事',40,acc,2);mark(R,'无聊与否，由参与者自己评价');},
 p4(R){R.g('before',172,360,xform(0,0,.76,scorecard('？','预测',ink)),0);R.g('talk',480,360,xform(0,0,.72,live()),1);R.g('after',788,360,xform(0,0,.76,scorecard('？','体验',acc)),3);R.draw('ar1','M325 360 H366',1,acc);R.draw('ar2','M594 360 H635',3,acc);mark(R,'谈前预测 → 谈后评分');},
 p5(R){R.g('a',255,352,scorecard('低','原先预期',ink),0);R.g('b',705,352,scorecard('更高','实际体验',acc),2);R.draw('go','M450 352 H511',2,acc);R.label('ctx',480,592,'无聊话题的平均体验',48,ink,3);mark(R,'趋势示意，非每次都如此');},
 p6(R){pair(R,'neutral','relieved');R.g('b1',230,175,thought('真无聊'),0);R.g('b2',730,175,bubble('我超喜欢！','R',acc),1);R.draw('ar','M385 240 Q480 310 565 240',2,acc);R.g('q',480,350,eq('？'),3);mark(R,'另一方的兴趣能否解释结果？');},
 p7(R){R.label('sample',480,105,'190 名参与者',56,acc,0);R.g('pair1',240,340,rect(-188,-158,376,316,ink,8,bg,20)+ring(-80,-30,56,ink,7)+ring(80,-30,56,ink,7)+t(-80,82,'无聊',36)+t(80,82,'无聊',36),1);R.g('pair2',720,340,rect(-188,-158,376,316,acc,8,bg,20)+ring(-80,-30,56,ink,7)+ring(80,-30,56,acc,7)+t(-80,82,'无聊',36)+t(80,82,'有趣',36,acc),2);R.g('clock',480,590,xform(0,0,.66,clock()),3);R.label('five',480,710,'5 分钟聊天',38,acc,3);},
 p8(R){pair(R,'neutral','neutral');R.g('b1',240,183,bubble('我不感兴趣','L'),0);R.g('b2',720,183,bubble('我也是','R'),1);R.g('after',480,331,eq('↑'),2);R.draw('l','M385 250 Q480 315 575 250',2,acc);R.label('caption',480,707,'两方都无聊 · 体验仍被低估',38,acc,3);},
 p9(R){R.g('left',240,350,rect(-202,-188,404,376,ink,8,bg,20)+ring(-80,-40,58,ink,8)+ring(80,-40,58,ink,8)+p('M-22 -40 H22',acc,9)+t(0,135,'朋友',44),1);R.g('right',720,350,rect(-202,-188,404,376,ink,8,bg,20)+ring(-102,-40,58,ink,8)+ring(102,-40,58,ink,8)+p('M-35 -40 H35',ink,5)+t(0,135,'陌生人',44),2);mark(R,'两种关系中都观察到低估');},
 p10(R){R.g('a',210,350,topicCard('主题变好？',ink,320),0);R.g('b',750,350,topicCard('互动有趣？',acc,320),2);R.g('q',480,350,eq('？'),1);R.draw('link','M400 350 H560',3,acc);mark(R,'把聊天内容与参与方式分开');},
 p11(R){R.g('n',480,145,t(0,0,'300 人',78,acc),0);['实时聊','读文字','看录像'].forEach((s,j)=>{const x=170+j*310;R.g('group'+j,x,345,rect(-136,-142,272,284,ink,7,bg,20)+xform(0,-29,.58,people(10,j===0?acc:ink))+t(0,81,'100人',43,j===0?acc:ink),j+1);R.label('l'+j,x,590,s,42,j===0?acc:ink,j+1)});mark(R,'实验4：三个参与方式');},
 p12(R){[live(),doc(),play()].forEach((im,j)=>{let x=170+j*310;R.g('icon'+j,x,338,xform(0,0,.80,im),j);R.label('name'+j,x,570,['实时聊天','阅读文字','观看录像'][j],40,j===0?acc:ink,j);});R.draw('link','M170 180 H790',3,acc);R.label('cap',480,706,'匹配同一段对话内容',42,acc,3);},
 p13(R){R.g('card',480,322,xform(0,0,1.33,scorecard('3.20','预期愉快度',ink)),0);R.g('scale',480,581,p('M-300 0 H300',ink,8)+Array.from({length:7},(_,i)=>cir(-300+i*100,0,10,ink)).join(''),2);R.label('1',180,647,'1',37,ink,2);R.label('7',780,647,'7',37,ink,2);mark(R,'实时聊天组 · 无聊话题');},
 p14(R){R.g('axis',480,590,p('M-321 -440 V0 H321',ink,8)+t(-345,-407,'7',30)+t(-345,-4,'0',30),0);bar(R,'before',309,590,3.20,ink,0,'预期');bar(R,'after',651,590,4.62,acc,1,'实际');R.label('delta',480,146,'+1.42 分',56,acc,2);mark(R,'1—7分量表，组平均值');R.cue('tick',2);},
 p15(R){['亲自聊天','读文字','看录像'].forEach((s,j)=>{const x=170+j*310;R.g('card'+j,x,305,rect(-135,-145,270,290,ink,7,bg,18)+xform(0,-35,.51,[live(),doc(),play()][j])+t(0,108,s,34),j);R.label('arrow'+j,x,557,['实际更高','差异不显著','预期更高'][j],35,j===0?acc:ink,j+1>3?3:j+1);});mark(R,'同样的内容，不同的参与感');},
 p16(R){R.g('topic',220,335,rect(-165,-155,330,310,ink,8,deep,20)+t(0,-25,'天气',60)+p('M-120 35 H120',ink,7)+t(0,103,'开聊前',37),0);R.g('b1',685,245,bubble('今天冷吧？','L',ink,365),1);R.g('b2',715,455,bubble('路上冻坏了','R',acc,365),2);R.draw('arrow','M410 350 H514',3,acc);mark(R,'话题固定，回应不可预知');},
 p17(R){pair(R,'neutral','neutral');R.g('sp1',250,146,bubble('今天真冷','L',ink,304,90),0);R.g('sp2',710,146,bubble('忘戴手套了','R',acc,320,90),1);R.fade('sp1',2);R.g('sp3',250,146,bubble('你怎么通勤？','L',ink,330,90),2);R.fade('sp2',3);R.g('sp4',710,146,bubble('我骑车','R',acc,280,90),3);R.draw('line','M415 249 Q480 302 545 249',3,acc);},
 p18(R){pair(R,'relieved','relieved');R.g('one',230,160,bubbleDots('L',ink),0);R.g('two',730,160,bubbleDots('R',acc),1);R.draw('wave','M345 220 Q480 110 615 220',2,acc);R.draw('back','M615 255 Q480 350 345 255',3,ink);mark(R,'来回回应 · 共同参与');},
 p19(R){R.g('l',240,360,rect(-188,-159,376,318,ink,8,bg,20)+t(0,-54,'固定话题',46)+ring(0,45,65,acc,9)+p('M-28 45 H28',acc,10),1);R.g('r',720,360,rect(-188,-159,376,318,ink,8,bg,20)+t(0,-54,'自由变化',46)+p('M-95 35 Q-30 -50 25 35 T95 35',acc,10),2);mark(R,'实验5：不换话题，低估仍存在');},
 p20(R){R.g('topic',175,235,topicCard('话题变有趣',ink,300),1);R.g('talk',175,475,topicCard('互动参与感',acc,300),2);R.g('end',755,355,scorecard('↑','体验落差',acc),3);R.draw('a','M335 235 Q443 235 555 302',2,ink);R.draw('b','M335 475 Q443 475 555 406',3,acc);mark(R,'统计关联示意，不是唯一机制');},
 p21(R){const a=R.char('hero',480,330,130,'neutral',0);R.g('a',195,125,topicCard('短时对话',ink,292),1);R.g('b',765,125,topicCard('不同情境',ink,292),2);R.g('c',195,580,topicCard('个人差异',ink,292),2);R.g('d',765,580,topicCard('尊重边界',acc,292),3);mark(R,'不是保证每次都聊得开心');},
 p22(R){R.g('dish',245,335,xform(0,0,1.16,plate()),1);R.g('cup',715,335,xform(0,0,1.04,cup()),1);R.g('b1',250,145,bubble('这道菜不错','L',ink,340,96),2);R.g('b2',710,145,bubble('刚才排队好久','R',acc,350,96),3);mark(R,'从身边发生的事开始');},
 p23(R){pair(R,'relieved','neutral');R.g('thought0',230,160,thought('我要有趣！',315),0);R.fade('thought0',2);R.g('prompt0',230,160,bubble('后来呢？','L',acc,300),2);R.g('reply',730,160,bubbleDots('R',ink),3);R.draw('l','M390 275 Q480 320 570 275',3,acc);mark(R,'把注意力放回对方');},
 p24(R){pair(R,'relieved','relieved');R.g('l',240,153,bubbleDots('L',ink),0);R.g('r',720,153,bubbleDots('R',acc),1);R.draw('a','M365 215 Q480 270 595 215',2,acc);R.g('heart',480,332,p('M0 72 C-100 12 -90 -69 -37 -69 C-10 -69 0 -44 0 -35 C10 -69 55 -82 80 -48 C114 6 30 60 0 72 Z',acc,8,acc),3);mark(R,'愿你今晚聊得轻松，被好好听见');}
 };

 SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
 K.end(sec(V.dur+.25),{line:'好聊的不是话题，是两个人一起把话接下去。',sources:'Trinh, Thio &amp; Klein · J Pers Soc Psychol 2026<br>doi:10.1037/pspi0000521 · 9 preregistered experiments, N=1800<br>APA 2026-04-13 · Experiment 4: N=300'});
 K.done();
};
