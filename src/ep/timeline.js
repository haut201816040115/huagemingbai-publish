// 话个明白 · 自我邀请与社交预测 / original Renji deterministic SVG motion kit.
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
 const chapterNames=['两种视角','实验现场','猜错了什么','把猜测放下','从两边开口','回到那条消息'];
 const SPEC=[{"key":"hook","head":["跨年那天","你想问一句"],"chapter":0},{"key":"delete","head":["消息打了又删","你怕被拒绝"],"chapter":0},{"key":"twoMinds","head":["同一件事","两个人的想法"],"chapter":0},{"key":"study","head":["一个心理学问题","八项研究"],"chapter":1},{"key":"roles","head":["你的视角","组织者的视角"],"chapter":0},{"key":"museum","head":["周末去博物馆","159个人"],"chapter":2},{"key":"joiner","head":["想加入的人","会不会开口？"],"chapter":0},{"key":"host","head":["已有计划的人","希望对方开口吗？"],"chapter":0},{"key":"result","head":["57%","79%"],"chapter":0},{"key":"irritation","head":["预想的反感","比实际报告更高"],"chapter":0},{"key":"replica","head":["不是一次巧合","另一次实验"],"chapter":0},{"key":"limits","head":["数字说明什么","只在实验场景里"],"chapter":0},{"key":"why","head":["我们怕的","究竟是什么？"],"chapter":3},{"key":"twoCases","head":["没被想到","还是被排除？"],"chapter":0},{"key":"spur","head":["误会的起点","一件事两种解释"],"chapter":0},{"key":"guess","head":["你猜他的心","他却不知道"],"chapter":0},{"key":"known","head":["不确定减少","差异也减小"],"chapter":0},{"key":"turn","head":["不是被拒绝","可能只是没想到"],"chapter":4},{"key":"ask","head":["给自己一点空间","也给别人选择"],"chapter":0},{"key":"respect","head":["真诚表达","接受答案"],"chapter":0},{"key":"boundary","head":["活动的边界","不是所有邀请都一样"],"chapter":0},{"key":"other","head":["另一边的你","也可以少一点猜测"],"chapter":5},{"key":"returnText","head":["那条消息","可以不用删"],"chapter":0},{"key":"seat","head":["一个空座位","不必先判定结果"],"chapter":0},{"key":"end","head":["没被邀请","不等于被拒绝"],"chapter":6}];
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

 const bubble=(label,col=ink,w=330)=>rect(-w/2,-56,w,112,col,8,bg,18)+p('M-65 53 L-92 87 L-18 54',col,8,bg)+t(0,16,label,label.length>8?30:40,col);
 const chat=(name,txt,side=0)=>rect(-180,-225,360,450,ink,10,deep,24)+p('M-175 -155 H175',ink,6)+t(0,-179,name,42)+rect(side?-145:-5,-122,150,75,ink,5,bg,15)+t(side?-70:70,-74,'周末',33)+rect(-154,-10,306,95,acc,8,bg,15)+t(0,47,txt,txt.length>8?25:31,acc)+rect(-155,144,310,53,ink,5,bg,12)+p('M105 159 L135 171 L105 184 Z',ink,5);
 const chair=(col=ink)=>rect(-80,-130,160,158,col,10,deep,18)+rect(-99,32,198,40,col,10,bg,10)+p('M-72 76 V140 M72 76 V140',col,12);
 const table=()=>rect(-305,-42,610,84,ink,10,deep,24)+p('M-235 44 V144 M235 44 V144',ink,12);
 const plate=()=>ring(0,0,54,ink,8)+ring(0,0,28,ink,5);
 const museum=()=>p('M-205 -87 L0 -196 L205 -87 Z M-200 -70 H200 M-197 122 H197 M-224 151 H224',ink,11,deep)+[-136,-46,46,136].map(x=>p('M'+x+' -62 V117',ink,20)).join('')+t(0,210,'博物馆',48);
 const calendar31=()=>rect(-127,-103,254,206,ink,10,bg,18)+p('M-126 -43 H126 M-62 -128 V-80 M62 -128 V-80',ink,10)+t(0,65,'31',88,acc);
 const message=(txt,col=ink)=>rect(-168,-57,336,114,col,8,bg,18)+t(0,15,txt,txt.length>8?32:39,col);
 const personIcon=(col=ink)=>cir(0,-32,35,col)+p('M-60 85 Q-60 12 0 12 Q60 12 60 85',col,9,col);
 const groupIcons=(num,highlight=-1)=>Array.from({length:num},(_,i)=>xform((i%5)*117-234,Math.floor(i/5)*110-55,.57,personIcon(i===highlight?acc:ink))).join('');
 const bar=(pct,label,col=ink)=>rect(-149,-88,298,176,ink,6,'none',15)+rect(-139,-78,278*pct/100,156,col,0,col,10)+t(0,-112,pct+'%',66,col)+t(0,153,label,38);
 const lineChart=(value,label,col=ink)=>p('M-92 105 H92',ink,5)+rect(-73,105-value*67,146,value*67,col,0,col,9)+t(0,90-value*67,value.toFixed(2),53,col)+t(0,163,label,38);
 const door=()=>rect(-100,-178,200,356,ink,12,deep,15)+p('M-65 170 V-139 H65 V170',ink,8)+cir(43,20,9,acc);
 const scenePeople=(R,left='worried',right='happy')=>{const a=R.char('left',232,385,113,left),b=R.char('right',728,385,113,right);R.label('ll',232,625,'想加入的人',38,ink,0);R.label('lr',728,625,'已有计划的人',38,ink,1);return [a,b]};
 const layouts={
 hook(R){
  R.g('cal',170,180,xform(0,0,.67,calendar31()),0);
  R.g('phone',700,345,xform(0,0,.95,chat('朋友群','跨年吃饭')),0,.1);
  const a=R.char('hero',260,450,126,'happy');R.g('typed',490,640,bubble('能带我一个吗？',acc,430),2,.12);a.face(S(R.i+3),'worried');R.cue('tick',2);
 },
 delete(R){
  R.g('phone',480,375,xform(0,0,1.28,chat('朋友群','能带我一个吗')),0);
  R.g('delete',720,554,cross(),1);R.move('delete',1,{scale:1.24},.34);R.g('erase',480,382,rect(-192,-62,384,124,ink,6,deep,18)+t(0,14,'……',45),1,.22,'static');
  R.g('question',480,100,t(0,0,'没叫我？',62,acc),2);R.g('warn',480,714,t(0,0,'怕打扰',46,acc),3);
 },
 twoMinds(R){
  const [a,b]=scenePeople(R,'worried','neutral');R.g('leftBubble',220,144,bubble('他们不想叫我',acc,390),0);R.g('rightBubble',740,144,bubble('他也想去吗？',ink,390),2);
  R.draw('split','M480 220 V600',1,ink);R.label('neq',480,680,'≠',85,acc,3);b.face(S(R.i+2),'surprised');
 },
 study(R){
  R.g('year',480,165,t(0,0,'2025',100,acc),0);R.g('paper',480,365,rect(-315,-106,630,212,ink,9,deep,20)+t(0,-18,'自我邀请',66)+t(0,51,'Self-invitation',36),1);
  for(let i=0;i<8;i++)R.g('s'+i,155+i%4*216,550+Math.floor(i/4)*104,ring(0,0,38,i===7?ink:acc,9)+t(0,14,i+1,37),2,i*.085);
  R.cue('tick',3);
 },
 roles(R){
  const [a,b]=scenePeople(R,'neutral','neutral');R.g('pl',235,145,bubble('想问能否加入',acc,370),2);
  R.g('pr',725,145,bubble('已经约好活动',ink,370),3);R.draw('split','M480 238 V600',1,ink);
  a.pose(S(R.i+2),'point');b.pose(S(R.i+3),'wave');
 },
 museum(R){
  R.g('map',480,345,museum(),1);
  R.g('n',480,105,t(0,0,'159 人',75,acc),0);R.g('week',790,580,xform(0,0,.52,calendar31()),2);
  R.char('one',194,615,70,'happy',3);R.char('two',325,615,70,'happy',3);R.char('third',550,615,70,'worried',3);
  R.draw('route','M378 608 Q430 535 478 608',3,acc);
 },
 joiner(R){
  const a=R.char('hero',480,356,118,'worried');R.g('ask',480,138,bubble('我可以一起去吗？',acc,460),1);
  R.g('face',210,580,card('会不会烦',ink,270),2);R.g('face2',750,580,card('会不会尴尬',acc,310),3);R.draw('l','M410 434 Q325 460 245 525',2,ink);R.draw('r','M550 434 Q640 460 720 525',3,acc);a.emo(S(R.i+3),'q',2);
 },
 host(R){
  const b=R.char('hero',480,350,119,'neutral');R.g('invite',480,139,bubble('朋友想一起去',ink,430),0);
  R.g('optionA',250,581,card('希望他问',acc,285),2);R.g('optionB',730,581,card('会反感吗？',ink,285),3);
  R.draw('l','M415 450 L295 526',2,acc);R.draw('r','M545 450 L685 526',3,ink);b.face(S(R.i+2),'happy');
 },
 result(R){
  R.g('label',480,134,t(0,0,'159 人 · 情景实验',42),0);
  R.g('left',246,375,bar(57,'愿意开口',ink),1);R.g('right',716,375,bar(79,'希望他问',acc),2);
  R.g('gap',480,672,t(0,0,'相差 22 个百分点',47,acc),3);R.draw('connector','M402 575 H560',3,acc);R.cue('tick',3);
 },
 irritation(R){
  R.g('title',480,126,t(0,0,'主观烦恼评分',46),0);
  R.g('left',250,482,lineChart(2.52,'预想',acc),2);R.g('right',730,482,lineChart(1.49,'自报',ink),3);
  R.draw('base','M100 590 H860',1,ink);R.g('compare',480,700,t(0,0,'预想比自报更高',42,acc),3);R.cue('tick',3);
 },
 replica(R){
  R.g('head',480,116,t(0,0,'另一项实验 · 159 人',45),0);
  R.g('left',245,370,bar(59,'愿意开口',ink),1);R.g('right',715,370,bar(92,'希望他问',acc),2);
  R.g('again',480,665,t(0,0,'视角差异再次出现',48,acc),3);R.cue('tick',3);
 },
 limits(R){
  R.g('survey',246,350,rect(-130,-160,260,320,ink,9,deep,16)+t(0,-90,'问卷',48)+p('M-90 -35 H80 M-90 20 H80 M-90 75 H62',ink,7),0);
  R.g('party',720,355,xform(0,0,.82,table())+xform(0,-90,.6,plate()),1);R.char('ch1',600,200,62,'neutral',1);R.char('ch2',835,200,62,'neutral',1);
  R.g('neq',480,350,t(0,0,'≠',100,acc),2);R.label('l',246,605,'情景意愿',42);R.label('r',720,605,'真实接纳率',40,ink,2);
  R.g('limits',480,703,t(0,0,'并非每次都会被接受',39,acc),3);
 },
 why(R){
  const a=R.char('hero',480,385,132,'worried');R.g('head',480,125,bubble('怕让朋友不舒服',acc,450),2);
  R.g('left',170,525,t(0,0,'尴尬',52),1);R.g('right',790,525,t(0,0,'打扰',52),3);
  R.draw('a','M240 483 Q320 420 353 410',1,ink);R.draw('b','M720 483 Q640 420 607 410',3,acc);a.emo(S(R.i+3),'q',3);
 },
 twoCases(R){
  R.g('list',245,322,rect(-154,-182,308,364,ink,9,deep,18)+t(0,-95,'邀请名单',42)+p('M-110 -35 H72 M-110 25 H72 M-110 85 H72',ink,8),0);
  R.g('cross',245,409,xform(0,0,.6,cross()),1);R.g('quick',725,322,rect(-150,-140,300,280,ink,9,deep,18)+t(0,-54,'临时约饭',45)+xform(0,52,.7,plate()),2);
  R.label('one',245,580,'想过但没叫',40,ink,1);R.label('two',725,580,'尚未想到你',40,acc,3);R.g('neq',480,345,t(0,0,'≠',90,acc),3);
 },
 spur(R){
  const a=R.char('a',235,320,98,'happy'),b=R.char('b',625,320,98,'happy',0);
  R.g('l',480,125,bubble('一起吃饭？',ink,320),1);R.g('desk',480,515,xform(0,0,.90,table()),1);R.g('p1',335,510,xform(0,0,.7,plate()),1);R.g('p2',650,510,xform(0,0,.7,plate()),1);
  R.char('c',840,620,71,'worried',2);R.g('thought',480,700,t(0,0,'未必存在完整名单',44,acc),3);R.cue('tick',3);
 },
 guess(R){
  const [a,b]=scenePeople(R,'worried','neutral');R.g('ba',230,154,bubble('他会不好意思拒绝',acc,410),0);R.g('bb',730,154,bubble('他也喜欢这个吗',ink,400),2);
  R.draw('dash','M370 370 H588',1,ink);R.g('unclear',480,370,t(0,0,'？',87,acc),2);a.face(S(R.i+3),'surprised');b.face(S(R.i+3),'worried');R.cue('tick',3);
 },
 known(R){
  R.g('old',480,245,rect(-320,-92,640,184,ink,8,deep,24)+t(0,-14,'同一次活动',38)+t(0,50,'原本就邀请你',48,acc),0);
  R.char('hero',238,540,103,'worried',1);const b=R.char('friend',730,540,103,'happy',1);R.draw('path','M350 510 Q480 420 615 510',2,acc);
  R.g('note',480,690,card('猜测变少',acc,300),3);b.pose(S(R.i+3),'wave');
 },
 turn(R){
  R.g('left',250,358,chair(),0);R.g('right',725,358,chair(acc),1);
  R.g('no',250,148,bubble('没收到邀请',ink,330),1);R.g('yes',725,148,bubble('被拒绝',acc,330),2);
  R.g('neq',480,357,t(0,0,'≠',115,acc),3);R.label('cap',480,681,'两者不是同一件事',48,acc,3);R.cue('tick',3);
 },
 ask(R){
  R.g('phone',480,377,xform(0,0,1.22,chat('朋友','我也想去')),0);
  R.g('light',480,122,bubble('你们方便的话',acc,460),2);
  R.g('ok',480,696,t(0,0,'不方便也没关系',46,acc),3);R.cue('tick',3);
 },
 respect(R){
  const a=R.char('hero',238,375,117,'happy');const b=R.char('friend',728,375,117,'neutral',1);R.g('ask',230,150,bubble('我也挺想去',ink,350),0);
  R.g('yes',730,150,bubble('可以',acc,300),2);R.g('respect',480,668,card('也尊重“不方便”',ink,450),3);b.face(S(R.i+3),'happy');R.draw('link','M360 370 H600',1,acc);
 },
 boundary(R){
  R.g('private',245,350,door(),0);R.g('stop',245,350,ring(0,0,84,acc,11)+p('M-55 55 L55 -55',acc,13),1);
  R.g('open',728,360,xform(0,0,.84,table()),2);R.char('p1',620,205,65,'happy',2);R.char('p2',835,205,65,'happy',2);
  R.label('l',245,655,'私人空间',44);R.label('r',728,655,'日常聚会',44,acc,2);R.g('neq',480,350,t(0,0,'≠',96,acc),3);
 },
 other(R){
  const [a,b]=scenePeople(R,'neutral','happy');R.g('bubble',730,151,bubble('你有兴趣吗？',acc,390),2);
  R.draw('arrow','M610 375 H365',2,acc);a.face(S(R.i+3),'happy');a.hop(S(R.i+3,.35));R.g('answer',235,152,bubble('好啊！',ink,300),3);
 },
 returnText(R){
  R.g('phone',480,360,xform(0,0,1.08,chat('朋友','能带我一个吗')),0);
  R.g('del',714,476,cross(),1);R.fade('del',2);
  R.g('send',480,648,rect(-170,-49,340,98,acc,8,acc,19)+t(0,12,'发送',48,bg),3);R.cue('tick',3);
 },
 seat(R){
  R.g('tbl',480,450,table(),0,0,'static');R.g('plate',480,433,plate(),0);
  R.char('one',208,253,88,'happy');R.char('two',752,253,88,'happy');R.g('chair',480,590,xform(0,0,.73,chair(acc)),1);
  R.char('new',480,240,94,'relieved',2);R.g('cap',480,115,t(0,0,'先问，再知道',52,acc),3);R.cue('tick',3);
 },
 end(R){
  R.g('chair',710,405,chair(acc),0);const a=R.char('hero',260,380,132,'relieved');
  R.g('thought',260,142,bubble('别替他回答',ink,380),1);
  R.draw('path','M400 380 Q480 304 590 380',2,acc);R.g('ok',710,643,tick(),3);a.pose(S(R.i+3),'wave');a.face(S(R.i+3),'happy');
 }
 };
 SPEC.forEach((s,n)=>scene(s,n,layouts[s.key]));
 K.end(sec(V.dur+.25),{line:'没被想到，不等于被拒绝。',sources:'参考：Givi, Grossman, Kirk & Sedikides, 2025/2026<br>Personality and Social Psychology Bulletin · 10.1177/01461672251324232<br>八项研究；情景意愿并非现实接纳率。完整文献见简介。'});
 K.done();
};