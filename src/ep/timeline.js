/* 话个明白 · 谁在叫我？  Deterministic canvas timeline driven by original MiniMax VO.
 * No external visual assets or music. Every diagram is an original schematic.
 * Same safe-area intent as the A+ kit; renderAt supports arbitrary frame seeking.
 */
(() => {
'use strict';
const V=new URLSearchParams(location.search).get('r')==='916';
const guides=new URLSearchParams(location.search).has('guides');
const W=V?1080:1920,H=V?1920:1080;
const cv=document.getElementById('stage'); cv.width=W;cv.height=H;
const g=cv.getContext('2d'), BG='#F1EEE5',INK='#14354D',ACC='#E26531',LIGHT='#E9E4D9',MID='#DAD5C9';
const vo=window.VO;if(!vo||vo.sentences.length!==90)throw Error('Expected 90 verified narration sentences');
const S=vo.sentences, END=vo.dur+11;
const chapters=[0,9,23,38,49,61,71,81];
const chapterNames=['聚餐现场','声音的地图','两只耳朵','一个名字','大脑的选择','虚拟咖啡馆','回到生活','最后一句'];
const states=[
 [0,'谁在叫我？','年末聚餐，突然听见自己的名字','dinner',2],
 [3,'你没在听','隔壁的谈话','dinner',1],
 [5,'谁在叫我？','音量没有变','dinner',2],
 [8,'谁发现了它？','听觉的选择性','ear',0],
 [9,'一张声音地图','不同音高、节奏、方位','map',0],
 [12,'声音叠在一起','耳朵收到的是混合信号','mix',0],
 [15,'从混合中找人','物理线索帮助组织声音','mix',1],
 [18,'关注这一条','跟着朋友的声音走','map',1],
 [21,'没有消失','背景只是没得到同等注意','map',2],
 [23,'两路语音实验','鸡尾酒会效应','headphone',0],
 [25,'只听左耳','另一边同时播放','headphone',1],
 [29,'边听边复述','忽略另外一路信息','headphone',2],
 [32,'自己的名字','会察觉吗？','headphone',3],
 [35,'完全过滤？','如果真的被全部挡掉','filter',0],
 [38,'29%','2021 年预注册复现实验','stat',0],
 [42,'注意被抢走','复述任务更容易出错','stat',1],
 [44,'并非人人如此','71% 没有报告听到自己的名字','stat',2],
 [46,'实验，不是定律','不等于聚餐中的固定概率','filter',1],
 [49,'两个人说话','2012 · Nature 听觉皮层研究','brain',0],
 [52,'输入一样','关注对象改变，表征也改变','brain',1],
 [55,'注意力调音台','帮助理解的比喻','mixer',0],
 [58,'并非真的静音','动态选择与组织','mixer',1],
 [61,'虚拟咖啡馆','2023 · 50 名参与者','cafe',0],
 [64,'名字藏在订单里','关注桌前的人，背景在报单','cafe',1],
 [66,'反应已经发生','脑电和皮肤电的条件差异示意','neuro',0],
 [69,'不等于听懂一切','不一定发生明显的转头','neuro',1],
 [71,'靠近一点','让目标声音更易分离','life',0],
 [74,'面向对方','嘴形协助语音识别','life',1],
 [76,'先叫名字','等注意转过来','life',2],
 [78,'再说重要的事','听见和听懂是两回事','life',3],
 [81,'回到餐桌','从许多声音中作选择','dinner',2],
 [84,'名字的意义','有时会触发注意切换','filter',2],
 [87,'你没在听','不代表大脑没在处理','quote',0],
];
const stateTime=states.map((x,i)=>i===0?0:S[x[0]].s);
const subtitles=S.flatMap(x=>x.subs);
const font='Noto Sans CJK SC, Source Han Sans SC, sans-serif';
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>1-Math.pow(1-clamp(x),3);
const lerp=(a,b,p)=>a+(b-a)*p;
function fill(c){g.fillStyle=c;return g}
function rect(x,y,w,h,r=0,c=INK){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
function strokeRect(x,y,w,h,r=0,c=INK,l=5){g.beginPath();g.roundRect(x,y,w,h,r);g.strokeStyle=c;g.lineWidth=l;g.stroke()}
function dot(x,y,r,c=INK){g.beginPath();g.arc(x,y,Math.max(0,r),0,Math.PI*2);g.fillStyle=c;g.fill()}
function line(x1,y1,x2,y2,c=INK,w=7,dash=[]){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.setLineDash(dash);g.stroke();g.setLineDash([])}
function path(pts,c=INK,w=6){if(pts.length<2)return;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';g.lineWidth=w;g.stroke()}
function txt(s,x,y,size=30,c=INK,align='left',weight=700,max=900){g.textAlign=align;g.textBaseline='middle';g.font=weight+' '+size+'px '+font;while(g.measureText(s).width>max&&size>16){size-=2;g.font=weight+' '+size+'px '+font}g.fillStyle=c;g.fillText(s,x,y)}
function label(s,x,y,c=INK,size=34){txt(s,x,y,size,c,'center',700,350)}
function bubble(s,x,y,w=260,accent=false){const c=accent?ACC:INK;rect(x,y,w,80,24,c);g.beginPath();g.moveTo(x+40,y+74);g.lineTo(x+65,y+99);g.lineTo(x+90,y+74);fill(c).fill();txt(s,x+w/2,y+39,32,BG,'center',900,w-26)}
function person(x,y,s=1,col=INK,face='normal',flip=1){g.save();g.translate(x,y);g.scale(s*flip,s);dot(0,-55,56,col);rect(-53,8,106,116,44,col);dot(-18,-62,4,BG);dot(18,-62,4,BG);if(face==='surprise'){g.beginPath();g.arc(0,-38,9,0,Math.PI*2);g.fillStyle=BG;g.fill()}else{g.beginPath();g.arc(0,-45,13,0.2,Math.PI-0.2);g.strokeStyle=BG;g.lineWidth=4;g.stroke()}g.restore()}
function arrow(x1,y1,x2,y2,c=INK,w=7,dash=[]){line(x1,y1,x2,y2,c,w,dash);let a=Math.atan2(y2-y1,x2-x1);path([[x2-22*Math.cos(a-0.56),y2-22*Math.sin(a-0.56)],[x2,y2],[x2-22*Math.cos(a+0.56),y2-22*Math.sin(a+0.56)]],c,w)}
function wave(x,y,w,a,f,t,c=INK,lw=6,opacity=1){g.save();g.globalAlpha=opacity;const p=[];for(let i=0;i<=80;i++){let u=i/80;p.push([x+w*u,y+a*Math.sin(u*f*Math.PI*2-t*5)*(.65+.35*Math.sin(u*10+t)**2)])}path(p,c,lw);g.restore()}
function ring(x,y,r,c=ACC,width=5,opacity=1){g.save();g.globalAlpha=opacity;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle=c;g.lineWidth=width;g.stroke();g.restore()}
function panel(x,y,w,h,title){rect(x,y,w,h,24,LIGHT);strokeRect(x,y,w,h,24,MID,3);if(title)txt(title,x+25,y+30,24,INK,'left',700,w-50)}
function miniEar(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-18,75);g.bezierCurveTo(-15,30,43,30,52,-20);g.bezierCurveTo(73,-108,-71,-105,-63,-16);g.bezierCurveTo(-60,17,-25,12,-33,-20);g.bezierCurveTo(-38,-62,23,-58,19,-16);g.strokeStyle=INK;g.lineWidth=13;g.lineCap='round';g.stroke();g.restore()}
function brainShape(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-84,0);g.bezierCurveTo(-126,-105,-37,-151,27,-100);g.bezierCurveTo(104,-129,146,-52,99,15);g.bezierCurveTo(114,88,29,104,1,63);g.bezierCurveTo(-46,104,-104,63,-84,0);g.closePath();g.fillStyle=INK;g.fill();for(let i=0;i<3;i++){g.beginPath();g.arc(-49+i*45,-23,25,0,Math.PI*1.4);g.strokeStyle=BG;g.lineWidth=8;g.stroke()}g.restore()}
function dinner(m,t,p){rect(93,324,570,128,64,LIGHT);strokeRect(93,324,570,128,64,INK,5);person(188,245,.82);person(420,236,.88,m===2?ACC:INK,m===2?'surprise':'normal');person(790,230,.74);rect(715,325,185,90,35,LIGHT);g.globalAlpha=m===1?.38:1;bubble(m===2?'小明！':'最近怎么样',688,95,240,m===2);g.globalAlpha=1;bubble('周末去哪里？',68,107,278,false);for(let i=0;i<3;i++){dot(252+i*110,380,17,BG);ring(252+i*110,380,18,INK,4)};wave(488,230,220,18,3,t,m===2?ACC:INK,5,m===1?.3:.75);if(m===2){for(let i=0;i<3;i++)ring(420,190,60+((t*55+i*27)%77),ACC,4,.6*(1-((t*55+i*27)%77)/77))}label('主桌',350,490);label('隔壁桌',790,464)}
function map(m,t){const y=[120,296,470];for(let i=0;i<3;i++){let active=m!==0&&i===1;g.save();g.globalAlpha=m===2&&!active?.34:1;person(100,y[i],.56,active?ACC:INK);wave(185,y[i]-30,420,22+7*i,4+i,t+i,active?ACC:INK,5);label(['高音','朋友','低音'][i],102,y[i]+77,active?ACC:INK,23);g.restore();arrow(620,y[i]-30,760,295,active?ACC:INK,5,m&&!active?[9,12]:[])}miniEar(818,293,1.08);if(m){ring(818,293,114,ACC,4,.4);label('注意的方向',800,460,ACC)}else label('方向、音高、节奏',480,570)}
function mixDiagram(m,t){for(let i=0;i<3;i++){let y=112+i*90;wave(30,y,310,24,3+i,t+i,INK,5,.8);label('声道 '+(i+1),180,y+43,INK,23);arrow(345,y,440,245,INK,4)}panel(460,127,185,260,'混合');wave(475,255,155,48,7,t,ACC,5);arrow(665,255,760,255,INK,6);if(m){miniEar(820,245,.85);wave(700,430,220,30,5,t,ACC,6);label('目标说话者',810,497,ACC,28)}else{miniEar(820,245,1);label('耳朵接收',815,417)}}
function headphone(m,t){person(476,316,1.2,m===3?ACC:INK,m===3?'surprise':'normal');g.beginPath();g.arc(476,245,88,Math.PI,0);g.strokeStyle=INK;g.lineWidth=11;g.stroke();rect(369,220,26,86,12,INK);rect(557,220,26,86,12,INK);panel(15,100,310,345,'左耳 · 复述');panel(635,100,310,345,'右耳 · 忽略');let ls=['苹果','毛衣','雨伞'],rs=['杯子','窗户',m===3?'自己的名字':'石头'];for(let i=0;i<3;i++){let hit=m===3&&i===2;rect(35,170+i*77,270,58,14,i===Math.floor(t*1.6)%3?INK:MID);txt(ls[i],170,199+i*77,29,i===Math.floor(t*1.6)%3?BG:INK,'center');rect(655,170+i*77,270,58,14,hit?ACC:MID);txt(rs[i],790,199+i*77,29,hit?BG:INK,'center')}arrow(325,300,360,300,INK,5);arrow(635,300,593,300,m===3?ACC:INK,5,[8,8]);label(m===3?'注意力突然转移':m===2?'复述左耳的词':'两路同时输入',480,520,m===3?ACC:INK)}
function filter(m,t){miniEar(148,294,1.3);arrow(250,290,350,290,INK,7);rect(365,95,140,410,45,LIGHT);strokeRect(365,95,140,410,45,INK,5);for(let i=0;i<4;i++)line(393,160+i*87,478,160+i*87,i===1&&m?ACC:INK,9);arrow(520,190,750,190,INK,8);arrow(520,383,750,383,m?ACC:INK,7,m?[]:[9,12]);person(815,284,1,m===2?ACC:INK,m?'surprise':'normal');if(!m){line(620,353,670,413,ACC,8);line(670,353,620,413,ACC,8)}label('注意筛选',436,560);label(m?'相关信息有时通过':'全部阻挡？',785,460,m?ACC:INK)}
function stat(m,t,p){if(m===1){panel(30,92,900,375,'复述任务：注意切换的代价');for(let i=0;i<8;i++){let x=64+i*105;rect(x,240,88,88,18,i===4?ACC:MID);txt(i===4?'×':'✓',x+44,284,43,i===4?BG:INK,'center',900);if(i===4)arrow(x+44,160,x+44,228,ACC,6)}txt('名字出现',526,153,32,ACC,'center',900);label('示意：出错增加，不代表固定错误率',480,510,INK,28);return}
let n=m===2?71:29;const xx=113,yy=130;for(let i=0;i<100;i++){let row=Math.floor(i/10),col=i%10;let active=m===2?i>=29:i<29;dot(xx+col*42,yy+row*42,14,active?ACC:MID)}txt(n+'%',660,240,126,ACC,'center',900,370);txt(m===2?'未报告听见':'报告听见名字',660,365,39,INK,'center',900,360);txt('实验比例 · 不是现实固定概率',480,570,23,INK,'center')}
function brain(m,t){panel(15,70,405,450,'相同声音组合');for(let i=0;i<2;i++){person(85,200+180*i,.48,i===m?ACC:INK);wave(142,190+i*180,230,23,4+i,t+i,i===m?ACC:INK,5)}arrow(435,296,530,296,INK,6);brainShape(650,276,1.05);ring(650,276,105,ACC,5,.7);bubble(m?'关注 B':'关注 A',685,74,235,true);label('听觉皮层',650,440);label('表征偏向当前目标',710,510,ACC,30)}
function mixer(m,t){panel(36,76,888,443,'调音台 · 比喻');for(let i=0;i<3;i++){let x=215+i*260;let y=i===(m?2:0)?196:345;line(x,175,x,420,INK,10);for(let j=0;j<5;j++)line(x+30,185+j*53,x+49,185+j*53,INK,3);rect(x-36,y-24,72,48,15,i===(m?2:0)?ACC:BG);strokeRect(x-36,y-24,72,48,15,INK,4);label(['朋友 A','其他人','朋友 B'][i],x,468,INK,29)}txt('注意会改变，输入仍存在',480,572,29,INK,'center')}
function cafe(m,t){rect(66,335,400,116,57,LIGHT);strokeRect(66,335,400,116,57,INK,5);person(160,262,.75);person(365,261,.75,INK);rect(550,236,380,145,24,INK);rect(568,253,344,45,13,BG);person(742,190,.65,m?ACC:INK);bubble(m?'小明，咖啡！':'三号咖啡！',625,53,280,m===1);bubble('我跟你说…',65,110,265,false);if(m)arrow(610,211,464,261,ACC,6,[10,15]);label('虚拟桌前',270,500);label('背景店员',748,442)}
function neuro(m,t){panel(18,78,925,240,'脑电反应（示意，不是原论文曲线）');const px=[];for(let i=0;i<100;i++){let u=i/99;px.push([45+870*u,210+10*Math.sin(u*60)+24*Math.exp(-(((u-.48)*6)**2))*Math.sin(u*16)])}path(px,INK,5);let px2=px.map(([x,y],i)=>[x,y-54*Math.exp(-(((i/99-.53)*9)**2))]);path(px2,ACC,5);line(480,138,480,278,ACC,4,[7,8]);panel(18,345,925,185,m?'无明显转头也可能有反应':'神经和生理指标');person(125,449,.48);ring(125,422,45,ACC,3,.5);wave(245,442,645,20,6,t,ACC,5);label('有反应 ≠ 完整听懂',480,572,INK,27)}
function life(m,t){if(m===0){person(170,288,1);person(lerp(740,435,.7+.3*Math.sin(t*.8)),288,1,ACC);arrow(340,270,565,270,INK,6,[8,9]);label('距离更近',480,515,ACC,42)}else if(m===1){g.save();g.translate(480,270);dot(0,0,138,INK);dot(-36,-29,9,BG);dot(36,-29,9,BG);g.beginPath();g.ellipse(0,54,33,12+10*Math.sin(t*6)**2,0,0,Math.PI*2);fill(ACC).fill();g.restore();wave(30,265,270,26,5,t,INK,6);wave(660,265,255,25,5,t,ACC,6);label('嘴形 + 声音',480,493,ACC,40)}else{person(195,290,1.0);person(730,290,1.0,m===2?ACC:INK,m===2?'surprise':'normal');bubble(m===2?'小明！':'我们七点见',125,83,320,m===2);arrow(460,223,570,223,ACC,7);if(m===2){ring(730,230,90,ACC,5,.5)}else{rect(630,448,210,65,18,ACC);txt('好，我听清了',735,480,25,BG,'center',900)}label(m===2?'等他转过来':'重要信息',480,542,ACC,36)}}
function drawScene(type,m,t,p){switch(type){case'dinner':dinner(m,t,p);break;case'ear':miniEar(250,300,1.6);brainShape(710,300,1.45);arrow(390,300,535,300,ACC,8);label('谁在选择?',480,550,ACC,40);break;case'map':map(m,t);break;case'mix':mixDiagram(m,t);break;case'headphone':headphone(m,t);break;case'filter':filter(m,t);break;case'stat':stat(m,t,p);break;case'brain':brain(m,t);break;case'mixer':mixer(m,t);break;case'cafe':cafe(m,t);break;case'neuro':neuro(m,t);break;case'life':life(m,t);break;case'quote':person(480,285,1.78,ACC,'surprise');for(let i=0;i<5;i++)ring(480,186,110+i*25,ACC,4,.27-i*.04);label('注意的开关',480,540,ACC,36);break;}}
function base(t){rect(0,0,W,H,0,BG);dot(W*.79+Math.sin(t*.08)*40,H*.20,Math.min(W,H)*.44,LIGHT);ring(W*.16,H*.83,Math.min(W,H)*.33,MID,8,.55);dot(W*.87,H*.88,Math.min(W,H)*.14,LIGHT)}
function drawCredits(t){let cx=V?470:960,cy=V?800:500;txt('谁在叫我？',cx,cy-220,V?82:104,ACC,'center',900,V?810:1500);txt('你没在听，不代表大脑没在处理',cx,cy-72,V?44:56,INK,'center',900,V?800:1500);const refs=['Röer & Cowan · JEP:LMC (2021)','Mesgarani & Chang · Nature (2012)','Brown et al. · J Neurosci (2023)','完整参考文献见简介'];refs.forEach((s,i)=>txt(s,cx,cy+60+i*(V?64:53),V?30:33,INK,'center',700,V?840:1400));if(t>END-1.8){g.globalAlpha=clamp((t-(END-1.8))/1.8);rect(0,0,W,H,0,'#000');g.globalAlpha=1}}
window.renderAt=t=>{g.clearRect(0,0,W,H);base(t);if(t>=vo.dur){drawCredits(t);return true}
let i=stateTime.findLastIndex(s=>s<=t);i=Math.max(i,0);let [start,headline,detail,type,m]=states[i];const p=ease((t-stateTime[i])/.45);const chap=chapters.findLastIndex(v=>v<=start);
if(type!=='quote'){let hx=V?80:110,hy=V?335:245;dot(hx,hy-70,8,ACC);txt('话个明白 / '+String(chap+1).padStart(2,'0')+'  '+chapterNames[chap],hx+20,hy-70,26,INK,'left',700,V?810:600);g.save();g.globalAlpha=.25+.75*p;g.translate(0,(1-p)*24);txt(headline,hx,hy,V?89:110,INK,'left',900,V?830:600);txt(detail,hx,hy+(V?91:112),V?36:42,ACC,'left',700,V?830:610);g.restore()}
else{txt(headline,V?470:345,V?310:350,V?86:100,INK,'center',900,V?820:620);txt(detail,V?470:345,V?420:480,V?42:54,ACC,'center',900,V?830:640)}
g.save();const box=V?[70,485,820,600]:[760,180,1040,650];const sc=Math.min(box[2]/960,box[3]/600);g.translate(box[0]+(box[2]-960*sc)/2,box[1]+(box[3]-600*sc)/2);g.scale(sc,sc);g.translate(0,8*(1-p));g.globalAlpha=.35+.65*p;drawScene(type,m,t,p);g.restore();
// Bottom captions are timed by the actual voice metadata, not estimated character counts.
const sub=subtitles.find(x=>x.s<=t&&t<x.e);
if(sub){const cx=V?485:960,cy=V?1330:903;txt(sub.t,cx,cy,V?47:46,INK,'center',700,V?850:1700)}
rect(V?80:98,V?1390:955,V?830:1724,5,3,MID);rect(V?80:98,V?1390:955,(V?830:1724)*clamp(t/vo.dur),5,3,ACC);
if(guides){strokeRect(V?64:96,V?250:150,V?836:1728,V?1140:780,0,ACC,2)}
return true};
window.SFX_CUES=states.filter((s,i)=>[2,8,13,14,17,21,22,25,27,31,32].includes(i)).map((s)=>({t:Math.max(.05,S[s[0]].s-.09),name:s[3]==='stat'?'pop_big':'pop',gain:.6}));
window.KIT_WARNINGS=[];
window.ready=(async()=>{await document.fonts.ready;window.renderAt(0);return true;})();
})();
