// 造个明白 · 腊八粥 · 第14期 / original Renji deterministic SVG motion kit.
window.buildAll=function(){
 const B=window.BUILD||{}, V=window.VO, dur=B.dur||V.dur+1;
 if(!V||V.sentences.length!==10)throw new Error("Expected 10 timed narration lines");
 const K=KIT.init({pal:'vermil',name:'造个明白',dur,vo:V,amp:t=>t<4?.18:.23});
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


 const CREAM='#FFF5D6', WARM='#E5C998', LIGHT='#F9EAC1', RED='#BB493C', DARK='#672823', BROWN='#93412C', WATER='#B4DFE1', GOLD='#FFC877';
 K.svg.insertAdjacentHTML('beforeend','<defs><linearGradient id="beanRed" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#E99A78"/><stop offset=".45" stop-color="#BD5542"/><stop offset="1" stop-color="#642523"/></linearGradient><linearGradient id="beanFlesh" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFFCE5"/><stop offset="1" stop-color="#DDBE85"/></linearGradient></defs>');
 const heads=['泡胀了，也能煮不软','米开花，豆还硬','挑选 · 清洗 · 浸泡','吸水不等于变软','果胶连接细胞','加热后组织软化','部分储存菜豆：钙与果胶','软化速度各有不同','充分加热 · 煮熟煮透','软糯？还是颗粒感？'];
 const xform=(x,y,sc,content,rot=0)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+sc+')">'+content+'</g>';
 const beanShape='M-90 -115 C-9 -165 107 -95 116 -21 C125 67 49 139 -26 128 C-93 123 -147 72 -113 20 C-99 -4 -64 -11 -57 -35 C-50 -63 -105 -81 -90 -115 Z';
 const bean=(fill='url(#beanRed)')=>p(beanShape,DARK,8,fill)+p('M-68 -104 C-15 -126 58 -87 73 -57', '#F4B093',6)+p('M-102 5 Q-85 -17 -60 -20',CREAM,7);
 const cutBean=(soft=false)=>p(beanShape,DARK,9,'url(#beanFlesh)')+Array.from({length:17},(_,i)=>{let a=i*2.4,r=25+(i%4)*18; return cir(Math.cos(a)*r+8,Math.sin(a)*r+3,soft?16:19,soft?WARM:BROWN,.75)}).join('');
 const panel=(html,w=360,h=260)=>rect(-w/2,-h/2,w,h,ink,6,'rgba(255,248,218,.13)',24)+html;
 const bowl=(intact=true)=>p('M-185 -32 Q-170 153 0 174 Q170 153 185 -32 Z',DARK,9,CREAM)+'<ellipse cx="0" cy="-32" rx="185" ry="78" fill="#F4D39D" stroke="'+DARK+'" stroke-width="8"/>'+Array.from({length:32},(_,i)=>{const a=i*2.399,r=8+((i*17)%135);return '<ellipse cx="'+(Math.cos(a)*r).toFixed(1)+'" cy="'+(-32+Math.sin(a)*r*.36).toFixed(1)+'" rx="'+(i%3?10:15)+'" ry="6" fill="'+(i%4===0?BROWN:CREAM)+'" transform="rotate('+(i*31)+' '+(Math.cos(a)*r).toFixed(1)+' '+(-32+Math.sin(a)*r*.36).toFixed(1)+')"/>'}).join('')+(intact?xform(-50,-37,.31,bean(),-28)+xform(53,-17,.28,bean(),30):cir(25,-42,26,BROWN,.62)+cir(-51,-24,22,BROWN,.55));
 const spoon=()=>p('M-300 70 Q-115 37 -63 -1 Q-58 -75 70 -82 Q205 -78 215 5 Q210 93 73 91 Q-13 84 -51 41 L-294 105 Z',DARK,9,'#DCE2DB')+'<ellipse cx="73" cy="6" rx="115" ry="67" fill="#F4D9A7"/>'+Array.from({length:28},(_,i)=>cir(72+Math.cos(i*2.4)*(20+i*3),6+Math.sin(i*2.4)*(9+i*1.3),8,CREAM)).join('')+xform(91,0,.47,bean(),27);
 const hex=(x,y,r,fill,col=BROWN,w=5)=>p(Array.from({length:6},(_,j)=>(j?'L':'M')+(x+Math.cos(j*Math.PI/3)*r).toFixed(2)+' '+(y+Math.sin(j*Math.PI/3)*r).toFixed(2)).join(' ')+'Z',col,w,fill);
 const cells=(loose=false)=>Array.from({length:12},(_,i)=>{let row=Math.floor(i/4),j=i%4,x=(j-1.5)*(loose?109:89)+(row%2?40:0),y=(row-1)*(loose?111:82);return hex(x,y,loose?39:50,LIGHT,BROWN,5)+cir(x,y,12,GOLD)}).join('');
 const pot=()=>p('M-170 -75 H170 L151 118 Q151 142 120 142 H-120 Q-151 142 -151 118 Z',DARK,9,CREAM)+p('M-170 -39 H170 M-170 -30 H-216 V20 H-164 M170 -30 H216 V20 H164',DARK,9)+'<ellipse cx="0" cy="-75" rx="168" ry="45" fill="'+WATER+'" stroke="'+DARK+'" stroke-width="8"/>'+[-80,0,80].map(x=>xform(x,-74,.27,bean(),20)).join('');
 const drop=()=>p('M0 -36 Q-35 4 -35 19 A35 35 0 0 0 35 19 Q35 4 0 -36 Z',ink,5,WATER);
  function scene(n,fn){
   const q=V.sentences[n],start=n===0?0:q.s-.06,stop=n===9?dur:V.sentences[n+1].s-.06,ox=n*1520+1300;
   const id='lb'+n, elId=x=>id+'_'+x;K.svg.insertAdjacentHTML('beforeend',g(id,ox,0,''));const root=$(id);
   set(root,-10,{opacity:0});set(root,start,{opacity:1});set(root,stop,{opacity:0});
   K.cut(sec(start),[ox+15,25,ox+945,760],'right');K.shot(sec(start));
   const f=(u)=>start+(Math.max(0,Math.min(.98,u)))*(stop-start),R={n,start,stop,id:elId,at:f};
   R.g=(name,x,y,html,u=0,anim='pop')=>{root.insertAdjacentHTML('beforeend',g(elId(name),x,y,html));const e=$(elId(name)),s=f(u);set(e,-10,{opacity:0});if(anim==='static')set(e,s,{opacity:1});else if(anim==='fade')to(e,s,.20,{opacity:[0,1]},'outCubic');else to(e,s,.30,{opacity:[0,1],scale:[.80,1]},'outCubic');return e;};
   R.label=(name,x,y,txt,fs=42,col=ink,u=0)=>R.g(name,x,y,t(0,0,txt,fs,col),u,'fade');
   R.draw=(name,d,u=.25,col=ink,w=9)=>{root.insertAdjacentHTML('beforeend','<path id="'+elId(name)+'" d="'+d+'" pathLength="1" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>');const e=$(elId(name));set(e,-10,{opacity:0,draw:0});set(e,f(u),{opacity:1});to(e,f(u),.5,{draw:[0,1]},'outCubic')};
   R.move=(name,u,prop,d=.5)=>to($(elId(name)),f(u),d,prop,'inOutCubic');
   R.fade=(name,u,v=0)=>to($(elId(name)),f(u),.28,{opacity:v},'linear');
   R.cue=(name,u=.1)=>K.cue(sec(f(u)),name,.24);
   R.on=(ff)=>E.onFrame(time=>{if(time>=start&&time<stop)ff(time,Math.max(0,Math.min(1,(time-start)/(stop-start))))});
   // One short title per shot, no lengthy chapter cards interrupting the 76-second edit.
   K.say(elId('headline'),sec(start),sec(stop-.33),[{t:heads[n],size:heads[n].length>8?'M':'L'}],{silent:true});
   fn(R);
 }

 const layouts=[
 R=>{R.g('a',240,360,xform(0,0,1.54,cutBean(true),-12),0,'static');R.g('b',720,360,xform(0,0,1.54,cutBean(false),12),0,'static');R.label('a1',240,630,'软糯',52);R.label('b1',720,630,'硬实',52);R.label('note',480,728,'剖面原理示意',33,CREAM);},
 R=>{R.g('sp',495,360,xform(0,0,1.37,spoon(),-14),0,'static');R.draw('line','M620 275 Q780 200 830 184',.25,ink);R.label('l',750,173,'豆子仍硬',44,CREAM,.28);R.label('l2',480,710,'米粒已煮开',48,ink,.5);R.move('sp',.3,{y:-24},.7);},
 R=>{let pl=[[-72,-10,.52,-20],[48,-20,.55,10],[0,48,.45,35]].map(z=>xform(z[0],z[1],z[2],bean(),z[3])).join('');R.g('pick',240,225,panel(pl,340,240),0);R.g('wash',720,225,panel(pl+xform(0,-85,.64,drop()),340,240),.25);R.g('soak',480,520,panel('<ellipse cx="0" cy="0" rx="140" ry="75" fill="'+WATER+'" stroke="'+ink+'" stroke-width="7"/>'+pl,430,230),.55);R.label('l1',240,385,'挑拣',42);R.label('l2',720,385,'清洗',42,ink,.25);R.label('l3',480,671,'充分浸泡',45,CREAM,.6);},
 R=>{R.g('dry',225,350,xform(0,0,1.08,bean(),-12),0);R.g('wet',730,350,xform(0,0,1.6,cutBean(),12),.3);R.draw('ar','M360 350 H530',.18,ink);[-55,0,55].forEach((x,i)=>R.g('drop'+i,730+x,188,xform(0,0,.55,drop()),.3+i*.09));R.label('l',225,650,'干豆',45);R.label('r',730,650,'吸水膨胀',45,CREAM,.32);R.label('n',480,728,'吸水 ≠ 组织变软',36,CREAM,.68);},
 R=>{R.g('bean',183,345,xform(0,0,1.05,cutBean()),0);R.draw('ln','M300 345 H420',.2);R.g('cell',680,340,cir(0,0,203,CREAM)+xform(-20,0,.83,cells(false))+ring(0,0,203,ink,8),.3);R.label('l',187,590,'豆瓣剖面',42);R.label('r',675,590,'细胞之间的果胶',45,CREAM,.45);R.label('note',480,730,'原理示意 · 非实际显微照片',34,CREAM,.7);},
 R=>{R.g('a',245,360,panel(xform(-17,0,.72,cells(false)),410,345),0);R.g('b',730,360,panel(xform(-17,0,.66,cells(true)),410,345),.35);R.draw('line','M454 360 H514',.25,ink);R.label('l',245,592,'果胶连接紧',42);R.label('r',730,592,'细胞更易分离',42,CREAM,.45);R.label('note',480,720,'淀粉糊化 ＋ 果胶溶解',41,CREAM,.64);},
 R=>{const net=(tight)=>Array.from({length:4},(_,i)=>p('M-150 '+(-125+i*83)+' Q-70 '+(-150+i*83)+' 0 '+(-125+i*83)+' T150 '+(-125+i*83),CREAM,14)).join('')+(tight?Array.from({length:9},(_,i)=>{let x=-91+(i%3)*91,y=-84+Math.floor(i/3)*83;return p('M'+x+' '+(y-40)+' V'+(y+41),GOLD,8)+cir(x,y,17,GOLD)+t(x,y+7,'Ca',17,DARK)}).join(''):'');R.g('a',245,340,panel(net(false),410,350),0);R.g('b',730,340,panel(net(true),410,350),.31);R.label('l',245,565,'果胶链',46);R.label('r',730,565,'钙桥连接',46,CREAM,.4);R.label('note',480,703,'部分储存菜豆 · 机制示意',37,CREAM,.6);},
 R=>{const variety=(col)=>xform(-68,-15,.68,bean(col),15)+xform(50,8,.59,bean(col),-30)+xform(2,65,.47,bean(col),15);R.g('a',250,330,panel(variety('url(#beanRed)'),390,315),0);R.g('b',725,330,panel(variety('#85643B'),390,315),.21);R.label('l',250,555,'豆种不同',43);R.label('r',725,555,'储存不同',43,ink,.26);R.label('note',480,699,'不设统一泡煮时长',43,CREAM,.58);},
 R=>{R.g('water',220,270,panel(xform(0,-10,.80,pot()),375,300),0);R.g('boil',720,270,panel(xform(0,-10,.80,pot()),375,300),.23);[-80,-20,40,90].forEach((x,i)=>{R.g('bub'+i,720+x,183,ring(0,0,13+i*2,ink,4),.34);R.move('bub'+i,.4+i*.03,{y:-28,opacity:0},.8)});R.label('l',220,465,'换清水',47);R.label('r',720,465,'充分煮沸煮透',43,CREAM,.36);R.g('porridge',480,586,xform(0,0,.72,bowl()),.55);R.label('note',480,743,'夹生 ≠ 颗粒感',39,CREAM,.75);},
 R=>{R.g('a',229,350,xform(0,0,1.1,bowl(false)),0,'static');R.g('b',731,350,xform(0,0,1.1,bowl(true)),0,'static');R.label('l',229,630,'软糯',56);R.label('r',731,630,'颗粒感',56,CREAM,.25);R.label('n',480,730,'两碗都煮熟煮透',36,CREAM,.55);}
 ];layouts.forEach((f,n)=>scene(n,f));K.done();};
