// 话个明白 · 手机提醒与记忆外包 / original Renji deterministic SVG motion kit.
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
 const chapterNames=['记住将来','把任务交出去','可靠提醒实验','大脑改变分工','返回日常','回到手机'];
 const SPEC=[{"key":"hook","head":["明明怕忘","设个提醒"],"chapter":0},{"key":"question","head":["手机没响","你还记得吗？"],"chapter":0},{"key":"future","head":["记住过去","记住将来"],"chapter":1},{"key":"two","head":["记住要做","及时想起"],"chapter":0},{"key":"interference","head":["想做的事","和眼前的事"],"chapter":0},{"key":"outside","head":["大脑的任务","交给环境"],"chapter":0},{"key":"study1","head":["1196人","4项实验"],"chapter":2},{"key":"drag","head":["普通圆片 ↓","特殊圆片 ↑"],"chapter":0},{"key":"drag2","head":["先做记号","就不必全记"],"chapter":0},{"key":"benefit","head":["外部提示","任务完成率改善"],"chapter":0},{"key":"metacog","head":["知道可能忘","才会做提醒"],"chapter":0},{"key":"new","head":["320名学生","两轮实验"],"chapter":3},{"key":"reliability","head":["0%","50% / 100%"],"chapter":0},{"key":"early","head":["第一轮","提醒提供帮助"],"chapter":0},{"key":"late","head":["第二轮","信任发生变化"],"chapter":0},{"key":"withdraw","head":["突然撤掉提醒","取回表现下降"],"chapter":0},{"key":"turn","head":["不是多了备份","而是换了分工"],"chapter":4},{"key":"limit","head":["实验表现 ≠","脑力永久下降"],"chapter":0},{"key":"other","head":["提醒能帮你","但不会替你学习"],"chapter":0},{"key":"real","head":["回到生活","分清两件事"],"chapter":5},{"key":"action","head":["什么时候","做什么"],"chapter":0},{"key":"complete","head":["提醒出现","不等于已经做了"],"chapter":0},{"key":"learn","head":["需要学会的事","自己练习取回"],"chapter":0},{"key":"return","head":["不是记性差","是改变了分工"],"chapter":6},{"key":"end","head":["把事情记牢","不必全靠硬记"],"chapter":0}];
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
 const layouts={
 hook(R){
   R.g('desk',470,615,rect(-410,-42,820,84,ink,9,deep,18)+p('M-345 42 V112 M345 42 V112',ink,12),0,0,'static');
   const ch=R.char('hero',235,370,121,'worried');R.g('lap',245,557,xform(0,0,.76,laptop()),0,.2);
   R.g('thought',290,135,card('回家别忘！',acc,310),0,.2);R.g('phone',715,355,phone(),1,.1);
   R.g('alert',715,340,rect(-128,-40,256,95,acc,8,acc,20)+t(0,15,'19:00 提醒',37,bg),2,.1);
   R.draw('flow','M430 132 Q565 132 620 285',2,acc);
   R.move('thought',2,{x:220,y:130,scale:.48,opacity:0},.85);ch.face(S(R.i+3),'relieved');ch.hop(S(R.i+3,.45));R.g('ok',715,500,tick(),3,.12);R.cue('tick',3);
 },
 question(R){
   const ch=R.char('hero',260,395,135,'happy');R.g('phone',690,335,phone(),0);
   R.g('bell',690,325,bell(acc),0,.2);R.g('bat',690,124,rect(-53,-20,106,40,ink,8,'none',8)+rect(54,-9,11,18,ink,4,ink,2)+rect(-43,-10,7,20,acc,0,acc,3),1);
   R.fade('bell',2);R.g('dark',690,335,phone('off'),2,.05,'static');ch.face(S(R.i+2,.2),'surprised');ch.flinch(S(R.i+2,.4));ch.emo(S(R.i+3),'q',3);
   R.g('mark',520,640,t(0,0,'？',100,acc),3);R.cue('tick',2);
 },
 future(R){
   R.g('line',480,430,p('M-370 0 H370',ink,13)+arrow(260,0,370,0,acc,13),0,0,'static');
   R.g('past',170,430,ring(0,0,95,ink,9)+xform(0,0,.55,calendar()),0);
   R.g('now',480,430,cir(0,0,24,acc)+t(0,92,'现在',45,acc),1);
   R.g('future',790,430,ring(0,0,95,ink,9)+xform(0,0,.55,envelope()),2);
   R.label('p',170,259,'曾经发生',40,ink,0);R.label('f',790,259,'尚未发生',40,acc,2);
   R.g('intent',480,630,card('到时记得做',acc,350),3);
 },
 two(R){
   const ch=R.char('hero',480,320,120,'determined');R.g('idea',220,560,card('做什么',ink,260),0);R.g('clock',740,560,xform(0,0,.8,clock(acc)),1);R.label('when',740,704,'什么时候',38,acc,1);
   R.draw('link1','M310 540 Q420 505 440 455',1,ink);R.draw('link2','M665 540 Q550 505 520 455',2,acc);
   R.g('miss',740,560,cross(),3,.2);ch.face(S(R.i+3),'worried');ch.emo(S(R.i+3,.2),'q',2);
 },
 interference(R){
   const ch=R.char('ch',485,365,116,'worried');R.g('mail',210,165,xform(0,0,.78,envelope()),0);R.g('clock',760,165,clock(),1);
   R.g('lap',200,580,xform(0,0,.72,laptop()),1,.3);R.g('note',760,580,card('还有一件事',acc,270),0,.3);
   R.draw('a','M300 215 L410 310',1,ink);R.draw('b','M670 215 L560 310',2,ink);R.draw('c','M300 540 L410 430',2,ink);
   R.move('note',3,{opacity:.15,scale:.75},.55);ch.face(S(R.i+3),'surprised');ch.emo(S(R.i+3,.5),'ex',2);
 },
 outside(R){
   R.g('door',290,410,rect(-120,-240,240,480,ink,12,deep,8)+cir(78,42,12,ink),0);
   R.g('bag',250,615,xform(0,0,.82,bag()),1);R.g('phone',730,390,xform(0,0,.95,phone()),2);
   R.g('note',730,352,card('带文件',acc,225),2,.45);R.draw('path','M395 615 Q475 555 610 460',3,acc);
   R.g('ok',730,625,tick(),3);R.cue('tick',3);
 },
 study1(R){
   R.g('n',480,148,t(0,0,'1196',105,acc)+t(0,68,'人 · 四项在线实验',45),1);
   for(let z=0;z<10;z++)R.g('d'+z,140+(z%5)*169,360+Math.floor(z/5)*135,tile(z+1,z===3||z===8?acc:ink),2,z*.11);
   R.g('box',480,652,p('M-390 -28 H390 M-390 -28 V-58 M390 -28 V-58',ink,8)+t(0,46,'模拟实验界面',35),3);
 },
 drag(R){
   R.g('box',480,392,rect(-373,-305,746,610,ink,10,deep,16),0,0,'static');
   const coords=[[260,300],[460,275],[655,315],[365,490],[595,475]];
   coords.forEach((v,j)=>R.g('p'+j,v[0],v[1],tile(j+1,j===2?acc:ink),0,j*.07));
   R.draw('down','M260 353 V640',1,ink);R.move('p0',1,{y:280,opacity:.3},.7);
   R.draw('up','M655 260 V105',2,acc);R.move('p2',2,{y:-175},.65);R.label('label',485,710,'特殊编号要换方向',38,acc,3);
 },
 drag2(R){
   R.g('box',480,392,rect(-373,-305,746,610,ink,10,deep,16),0,0,'static');
   R.g('tile1',280,360,tile(1),0);R.g('tile2',480,395,tile(2),0,.12);R.g('tile3',690,375,tile(3,acc),0,.25);
   R.g('marker',690,125,ring(0,0,61,acc,9),1);R.draw('move','M690 315 V175',1,acc);R.move('tile3',1,{y:-247},.95,.2);
   R.draw('hint','M480 450 V640',2,ink);R.move('tile2',2,{y:245},.7);R.g('tick',815,150,tick(),3);R.cue('tick',3);
 },
 benefit(R){
   R.g('head',235,260,xform(0,0,.72,brain()),0);R.g('notes',720,260,card('外部提醒',acc,290),1);
   R.draw('arrow','M365 260 H560',1,acc);R.g('loads',235,509,card('多件待办',ink,280),2);R.g('inter',720,509,card('减少忘记',acc,280),3);
   R.draw('a','M235 370 V440',2,ink);R.draw('b','M720 340 V440',3,acc);R.g('check',720,645,tick(),3,.4);
 },
 metacog(R){
   const ch=R.char('hero',480,310,111,'worried');R.g('b',255,525,card('记得住',ink,248),1);R.g('a',705,525,card('可能会忘',acc,268),2);
   R.draw('bline','M425 390 Q360 450 255 465',1,ink);R.draw('aline','M535 390 Q610 450 705 465',2,acc);
   R.g('phone',705,675,xform(0,0,.32,phone()),3);ch.face(S(R.i+3),'relieved');ch.pose(S(R.i+3,.2),'point');
 },
 new(R){
   R.g('head',480,143,t(0,0,'320',120,acc)+t(0,77,'名学生',48),1);
   for(let k=0;k<32;k++)R.g('person'+k,127+k%8*102,310+Math.floor(k/8)*72,cir(0,0,24,k%3?ink:acc),2,k*.035);
   R.g('stage1',260,650,card('建立信任',ink,290),3);R.g('stage2',710,650,card('测试变化',acc,290),3,.3);R.draw('flow','M420 650 H540',3,acc,.5);
 },
 reliability(R){
   for(let k=0;k<3;k++){let x=175+305*k,col=k===2?acc:ink;R.g('p'+k,x,358,xform(0,0,.77,phone(k===0?'off':'on')),0,k*.1);R.label('v'+k,x,135,['0%','50%','100%'][k],65,col,1);if(k>0)R.g('b'+k,x,345,xform(0,0,.7,bell(col)),1,k*.12);}
   R.g('word',480,650,card('词汇判断任务',ink,390),2);R.g('q',810,630,t(0,0,'想什么？',38,acc),3);
 },
 early(R){
   const ch=R.char('hero',260,400,118,'determined');R.g('p',735,365,xform(0,0,.84,phone()),0);
   R.g('l',245,160,card('目标意图',ink,245),1);R.g('m',735,350,card('同一目标',acc,220),1,.2);
   R.draw('link','M380 160 Q550 155 650 275',2,acc);R.label('lab',480,650,'两边都保留',55,ink,3);ch.face(S(R.i+3),'happy');R.g('tick',735,580,tick(),3);
 },
 late(R){
   const ch=R.char('hero',245,350,105,'determined');R.g('thought',245,143,card('目标意图',ink,255),0);R.g('p',727,365,xform(0,0,.84,phone()),1);
   R.g('notice',727,345,card('可靠提醒',acc,250),1,.3);R.g('lap',245,585,xform(0,0,.85,laptop()),2);
   R.move('thought',2,{x:450,y:150,scale:.68,opacity:.2},.8);R.draw('transfer','M380 145 Q570 156 685 255',2,acc);
   ch.face(S(R.i+3),'relieved');R.g('beam',245,585,ring(0,0,213,acc,9),3);R.label('lab',610,665,'注意力转移',40,acc,3);
 },
 withdraw(R){
   R.g('p',710,350,phone(),0);R.g('notice',710,335,card('目标提示',acc,245),0,.2);
   const ch=R.char('hero',250,350,128,'neutral');R.g('broken',480,350,p('M-111 0 H-43 M43 0 H111',ink,12)+cross(),1);
   R.fade('notice',1);R.g('off',710,350,phone('off'),1,.3,'static');
   ch.face(S(R.i+2),'surprised');ch.emo(S(R.i+2,.3),'q',3);
   R.g('missing',480,640,card('记取表现下降',acc,350),2,.5);R.g('q',250,135,t(0,0,'？',88,acc),3);R.cue('tick',1);
 },
 turn(R){
   R.g('brain',245,360,brain(),0);R.g('p',720,360,phone(),0,.2);
   R.g('c1',245,150,card('待办',acc,200),1);R.g('c2',720,345,card('待办',acc,200),1,.2);
   R.draw('flow','M383 350 H585',2,acc);R.move('c1',2,{x:477,y:195,opacity:0,scale:.7},.9);
   R.label('l',245,645,'大脑',48,ink,1);R.label('r',720,645,'环境',48,acc,3);
   R.g('equal',480,160,t(0,0,'≠',105,acc),3);
 },
 limit(R){
   R.g('brain',250,370,brain(),0);R.g('time',735,370,clock(acc),1);R.g('bar',480,370,t(0,0,'≠',100,acc),2);
   R.label('left',250,585,'特定实验',48,ink,1);R.label('right',735,585,'多年变化',48,ink,2);
   R.g('limit',480,150,card('不能外推',acc,300),3);
 },
 other(R){
   R.g('taskA',245,180,card('任务 A',ink,280),0);R.g('taskB',735,180,card('任务 B',acc,280),0,.2);
   R.g('brain',245,410,xform(0,0,.8,brain()),1);R.g('p',735,410,xform(0,0,.7,phone()),1,.35);
   R.g('rem',735,407,card('外部提醒',acc,240),1,.6);R.fade('rem',2);R.g('off',735,407,xform(0,0,.7,phone('off')),2,.15,'static');
   R.g('minus',735,650,t(0,0,'取回 ↓',55,acc),2);R.g('vs',480,640,t(0,0,'≠',90,acc),3);R.label('left',245,650,'练习记忆',44,ink,3);
 },
 real(R){
   R.g('calendar',180,285,xform(0,0,.8,calendar()),0);R.g('card',480,285,rect(-117,-75,234,150,ink,10,bg,18)+p('M-95 -20 H95',acc,12)+t(0,38,'缴费',40),1);
   R.g('bag',780,285,xform(0,0,.85,bag()),1,.3);R.g('phone',480,580,xform(0,0,.6,phone()),2);R.draw('a','M180 390 Q255 490 395 550',2,ink);R.draw('b','M780 390 Q690 490 565 550',2,ink);R.g('mark',480,570,tick(),3);
 },
 action(R){
   R.g('p',480,400,xform(0,0,1.25,phone()),0);R.g('vague',480,245,card('别忘了！',ink,310),1);
   R.g('cross',730,245,cross(),1,.65);R.fade('vague',2);R.fade('cross',2);
   R.g('specific',480,245,rect(-190,-75,380,150,acc,9,acc,20)+t(0,-19,'18:30 下班',46,bg)+t(0,39,'回家带文件',46,bg),2,.1);
   R.g('bell',480,495,bell(acc),3);R.cue('tick',3);
 },
 complete(R){
   R.g('p',240,370,xform(0,0,.8,phone()),0);R.g('alert',240,365,card('该做了',acc,225),0,.4);
   R.g('neq',480,370,t(0,0,'≠',112,acc),1);R.g('todo',745,350,checkcard('任务完成'),1);
   R.g('todo2',745,350,checkcard('任务完成',true),2,.25,'static');R.g('tick',745,540,tick(),3);R.label('tag',480,675,'记录完成状态',48,acc,3);
 },
 learn(R){
   R.g('notes',262,395,rect(-145,-192,290,384,ink,11,bg,14)+p('M-93 -108 H93 M-93 -49 H68 M-93 10 H93 M-93 70 H48 M-93 133 H93',ink,9),0);
   const ch=R.char('hero',720,400,121,'determined');R.draw('line','M425 395 H580',1,acc);R.g('cover',262,395,rect(-150,-195,300,390,acc,9,deep,15)+t(0,13,'合上笔记',46,acc),2);
   ch.face(S(R.i+2),'worried');ch.face(S(R.i+3),'happy');R.g('bubble',720,155,card('我想起来了',acc,300),3);R.g('tick',720,650,tick(),3,.3);
 },
 return(R){
   const ch=R.char('hero',250,360,127,'relieved');R.g('p',735,360,phone(),0);R.g('alert',735,350,card('19:00 提醒',acc,260),1);
   R.draw('line','M390 360 Q480 270 590 360',1,acc);R.g('brain',250,155,xform(0,0,.55,brain()),2);
   R.g('shield',735,585,ring(0,0,67,acc,10)+tick(),3);ch.face(S(R.i+3),'happy');R.label('words',480,705,'合理分工',52,acc,3);
 },
 end(R){
   R.g('p',730,355,xform(0,0,.84,phone()),0);const ch=R.char('hero',245,360,135,'determined');
   R.g('note',735,345,card('提醒',acc,200),1);R.draw('go','M580 360 H425',2,acc);R.g('done',245,600,tick(),3);
   ch.face(S(R.i+3),'happy');ch.pose(S(R.i+3,.15),'wave');R.label('endline',480,718,'人决定怎样行动',52,acc,3);
 }};
 SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
 K.end(sec(V.dur+.25),{line:'记住该做什么，不必每时每刻都惦记。',sources:'参考：Gilbert, 2015 · Dupre & Ball, 2026<br>Fellers & Storm, 2026 · Dupre 等, 2026<br>实验不代表使用手机使记忆长期衰退；完整文献见简介。'});
 K.done();
};