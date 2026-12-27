// 话个明白 · 鸡尾酒会效应 — original Renji visual language, seconds locked to MiniMax narration.
window.buildAll = function(){
  const K=KIT.init({pal:'cobalt',name:'话个明白',dur:28,vo:window.VO,amp:()=>0.22});
  const { C, S, E:EE, $ }=K, {to,set}=E;
  const ss=(i,d=0)=>K.vo(i).s+d, sec=t=>({s:t});
  const p=(d,o={})=>`<path d="${d}" fill="${o.fill||'none'}" stroke="${o.col||C.ink}" stroke-width="${o.w||11}" stroke-linecap="round" stroke-linejoin="round" ${o.id?'id="'+o.id+'"':''}/>`;
  const g=(id,x,y,h)=>`<g id="${id}" data-bt="translate(${x} ${y})" transform="translate(${x} ${y})">${h}</g>`;
  const t=(x,y,label,fs=48,col=C.ink)=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="900" font-family="Noto Sans CJK SC" fill="${col}" text-anchor="middle">${label}</text>`;
  const add=h=>K.svg.insertAdjacentHTML('beforeend',h);
  const hide=(...ids)=>ids.forEach(id=>set($(id),-10,{opacity:0}));
  const show=(id,t,d=.34)=>to($(id),t,d,{opacity:[0,1]},'outCubic');
  const fade=(id,t,d=.32,v=0)=>to($(id),t,d,{opacity:v},'linear');
  const pop=(id,t,d=.38)=>to($(id),t,d,{opacity:[0,1],scale:[.62,1]},'outBack');
  const say=(id,a,b,ls,st=.6)=>K.say(id,sec(a),sec(b),ls,{stagger:st/E.BEAT});
  const frame=(a,box,d=.01)=>d<=.01?K.cut(sec(a),box,'right'):K.cam(sec(a),sec(a+d),box,'right');
  const voice=(id,x,y,tx,cl=C.ink)=>g(id,x,y,`<rect x="-132" y="-85" width="264" height="99" rx="25" fill="${C.bg}" stroke="${cl}" stroke-width="9"/> ${p('M-35 14 L-16 45 L7 14',{col:cl,w:9,fill:C.bg})}${t(0,-21,tx,39,cl)}`);
  // Physical scene: a round table in foreground, neighboring table behind it. A separate visual focus is the white mascot.
  add(g('table',480,510,`<ellipse rx="333" ry="158" fill="${C.deep}" stroke="${C.ink}" stroke-width="11"/> ${[-145,0,145].map(x=>`<circle cx="${x}" cy="0" r="43" fill="none" stroke="${C.ink}" stroke-width="6" opacity=".7"/>`).join('')}`));
  add(g('backTable',790,240,`<ellipse rx="160" ry="65" fill="${C.deep}" stroke="${C.ink}" stroke-width="9" opacity=".42"/>`));
  const a=K.char('a',400,455,110,{face:'happy'}), b=K.char('b',205,345,84,{face:'neutral'}), c=K.char('c',630,375,81,{face:'happy'}), d=K.char('d',790,160,63,{face:'neutral'});
  add(voice('speech1',205,210,'周末去哪？'));
  add(voice('speech2',630,235,'听我说！'));
  add(voice('murmur',790,65,'……'));
  add(g('ring',400,455,`<circle r="138" stroke="${C.ink}" opacity=".66" stroke-width="10" fill="none"/><circle r="176" stroke="${C.ink}" opacity=".31" stroke-width="6" fill="none"/>`));
  add(g('call',770,90,`<rect x="-123" y="-62" width="246" height="106" rx="30" fill="${C.acc}"/>${p('M-40 42 L-8 75 L14 42',{fill:C.acc,col:C.acc,w:8})}${t(0,13,'小明！',54,C.bg)}`));
  add(g('signal',400,455,`<circle r="135" fill="none" stroke="${C.acc}" stroke-width="14"/><circle r="180" fill="none" stroke="${C.acc}" opacity=".48" stroke-width="8"/>`));
  // The sound waves physically travel through crowded air; animate along a path.
  add(g('waves',0,0,`<path id="wire" d="M720 145 Q 640 215 605 277 T 510 400" stroke="${C.acc}" stroke-width="11" stroke-linecap="round" stroke-dasharray="13 20" fill="none"/><circle id="dot" cx="720" cy="145" r="18" fill="${C.acc}"/>`));
  hide('speech1','speech2','murmur','ring','call','signal','waves');
  frame(0,[40,0,1020,740]); 
  say('intro',0,5.86,[{t:'朋友聚餐',size:'L'},{t:'好多人说话',size:'M'}],1.5);
  // dialogue bubbles emerge alternately over the table, synchronized with context
  pop('speech1',ss(1,.02)); pop('speech2',ss(1,.7)); pop('murmur',ss(1,1.0));
  b.pose(S(1,.1),'point'); c.hop(S(1,.7)); a.face(S(2),'determined');
  fade('speech2',ss(2),.35,.22); fade('murmur',ss(2),.35,.18);
  fade('c',ss(2),.35,.4); fade('d',ss(2),.35,.4); fade('backTable',ss(2),.35,.45);
  show('ring',ss(2,.15)); 
  say('focus',6,11.4,[{t:'认真听',size:'L'},{t:'对面这个人',size:'M',col:'acc'}],.8);
  frame(6,[40,80,890,720],.72);
  // attention abruptly breaks when own name arrives; unchanged volume is expressed with equal wave size.
  fade('ring',ss(4,-.1),.22); fade('speech1',ss(4),.2,.22);
  to($('d'),ss(4),.25,{opacity:1},'linear'); pop('call',ss(4,.32)); show('waves',ss(4,.45),.15);
  E.onFrame(t0=>{const u=Math.max(0,Math.min(1,(t0-ss(4,.45))/.95)); const w=$('wire');const q=w.getPointAtLength(u*w.getTotalLength());$('dot').setAttribute('cx',q.x);$('dot').setAttribute('cy',q.y);});
  a.face(S(4,1.0),'surprised'); a.flinch(S(4,1.0)); a.hop(S(5,.05)); a.emo(S(5,.1),'ex',2); pop('signal',ss(5,.04));
  fade('waves',ss(5,.2)); fade('signal',ss(6,-.1));
  say('name',11.55,15.57,[{t:'突然听见',size:'M'},{t:'自己的名字',size:'L',col:'acc'}],.38);
  frame(11.45,[100,4,1010,730],.5);
  // second scene: identical-height waveforms; only semantic content differs
  const X=1520;
  add(g('meter',X+480,435,`<g id="meterNoise"><path id="w1" stroke="${C.ink}" fill="none" stroke-width="11" stroke-linecap="round"/>${t(0,-205,'别人的声音',48)}</g><g id="meterName"><path id="w2" stroke="${C.acc}" fill="none" stroke-width="11" stroke-linecap="round"/>${t(0,70,'你的名字',48,C.acc)}</g><path d="M-370 -142 H370 M-370 136 H370" stroke="${C.ink}" opacity=".24" stroke-width="5" stroke-dasharray="10 12"/>${t(0,265,'音量没有变化',56)}</g>`));
  hide('meter');
  E.onFrame(t0=>{for(let j=0;j<2;j++){let path='';for(let i=0;i<=100;i++){let x=-345+i*6.9;let y=(j?115:-154)+42*Math.sin(i*.48-t0*9+j*1.5)*(.65+.35*Math.cos(i*.15));path+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)+' ';}$(j?'w2':'w1').setAttribute('d',path);}});
  K.tr.wipe(sec(15.43),sec(16.1),C.deeper,1); frame(15.77,[X+40,55,X+940,770]); show('meter',15.86,.4);
  say('same',15.7,22.27,[{t:'声音没变大',size:'L'},{t:'耳朵没变灵',size:'M'}],3.7);
  // return to character, question mark and camera push.
  K.tr.iris(sec(22.25),sec(22.57),[X+480,435],'close'); frame(22.58,[150,135,805,735]); K.tr.iris(sec(22.58),sec(23.08),[400,455],'open');
  fade('call',22.3); a.face(sec(22.6),'worried'); a.emo(sec(22.78),'q',8);
  fade('b',22.6,.30,.25);fade('c',22.6,.30,.25);fade('d',22.6,.30,.25);fade('table',22.6,.30,.38);
  say('question',22.57,27.9,[{t:'到底是谁',size:'M'},{t:'听见了？',size:'XL',col:'acc'}],.8);
  frame(23.1,[185,200,650,725],2.3);
  K.done();
};
