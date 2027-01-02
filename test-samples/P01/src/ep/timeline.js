// Adapted from templates/svg/timeline.js, baseline 6236fa6. Scene coverage and timing are data-driven.
window.buildAll = function () {
  const B = window.BUILD || {};
  const V = window.VO;
  const spec = window.SCENES || {};
  if (!V || !V.sentences || !V.sentences.length) throw new Error('逐字稿配音为空');
  const scenes = spec.scenes || [];
  if (!scenes.length) throw new Error('scenes.json 没有 scenes');
  const n = V.sentences.length;
  let expect = 0;
  for (const sc of scenes) {
    if (sc.start_line !== expect) throw new Error('场景必须连续覆盖每一句，从 0 起');
    if (sc.end_line < sc.start_line || sc.end_line >= n) throw new Error('场景句号越界：' + sc.id);
    expect = sc.end_line + 1;
  }
  if (expect !== n) throw new Error('场景没有覆盖全部 ' + n + ' 句');

  const dur = B.dur || V.dur + 3;
  // renji-cover-system: explicit series brand exception ink + #FFC23D.
  KIT.PAL.ink.acc = '#FFC23D';
  const K = KIT.init({ pal: 'ink', name: '拍个明白 · 用光', dur, vo: V, mark: false, amp: t => t < 5 ? 0.18 : 0.24 });
  const { C, $ } = K, ink=C.ink, acc=C.acc, bg=C.bg;
  const mid='#242426', low='#18181A', silver='#878783';  // same monochrome ink family, by opacity
  const sec = t => ({s:t}), at=(i,d=0)=>K.vo(i).s+d;
  const p = (d, col = ink, w = 9, f = 'none', extra='') =>
    '<path d="'+d+'" fill="'+f+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
  const t = (x,y,txt,fs=40,col=ink,anchor='middle',extra='') =>
    '<text x="'+x+'" y="'+y+'" font-size="'+fs+'" font-family="Noto Sans CJK SC" font-weight="900" fill="'+col+'" text-anchor="'+anchor+'" '+extra+'>'+txt+'</text>';
  const g = (id,x,y,h) => '<g id="'+id+'" data-bt="translate('+x+' '+y+')" transform="translate('+x+' '+y+')">'+h+'</g>';
  const rr = (x,y,w,h,r=10,f=mid,s='none',sw=0,ex='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'" '+ex+'/>';
  const circ=(x,y,r,f=bg,s='none',w=0,ex='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" '+ex+'/>';
  const ln=(x1,y1,x2,y2,c=ink,w=7,ex='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+ex+'/>';
  const arrow=(x1,y1,x2,y2,col=acc, w=8,ex='')=>{
    const a=Math.atan2(y2-y1,x2-x1),r=23;
    return ln(x1,y1,x2,y2,col,w,ex)+p('M'+(x2-r*Math.cos(a-.55))+' '+(y2-r*Math.sin(a-.55))+' L'+x2+' '+y2+' L'+(x2-r*Math.cos(a+.55))+' '+(y2-r*Math.sin(a+.55)),col,w);
  };
  const visible=(root,start,stop)=>{E.set(root,-10,{opacity:0}); E.set(root,start,{opacity:1}); E.set(root,stop,{opacity:0});};
  const pop=(el,start)=>{E.set(el,-10,{opacity:0}); E.to(el,start,0.55,{opacity:[0,1],y:[18,0]},'outCubic');};
  const label=(str)=>rr(17,15,158,44,7,bg,ink,2)+t(96,46,str,24);
  const header=(title,kicker)=>t(50,48,kicker,26,ink,'start')+ln(50,72,850,72,ink,2,'opacity=".18"')+t(50,175,title,76,ink,'start')+rr(50,206,72,8,4,acc);
  const foot=(txt)=>t(450,1021,txt,27,ink);
  const ring=(r,rot=0,accent=acc)=>circ(0,0,r,low,ink,8)+circ(0,0,r-15,'none',silver,5)+circ(0,0,r-32,mid,accent,5)+
    Array.from({length:32},(_,i)=>{let z=i*Math.PI/16; return ln((r-13)*Math.cos(z),(r-13)*Math.sin(z),(r-3)*Math.cos(z),(r-3)*Math.sin(z),ink,3,'opacity=".55"')}).join('')+
    '<g transform="rotate('+rot+')">'+ln(-r+42,0,r-42,0,accent,10)+ln(-r+53,-26,r-53,-26,accent,4,'opacity=".55"')+ln(-r+53,26,r-53,26,accent,4,'opacity=".55"')+'</g>';
  function camera(x,y,scale=1,id=''){
    return g(id,x,y,'<g transform="scale('+scale+')">'+rr(-106,-58,212,125,20,mid,ink,7)+rr(-60,-83,80,31,8,mid,ink,5)+rr(66,-70,30,12,5,silver)+circ(0,3,47,bg,ink,8)+circ(0,3,33,mid,silver,5)+ln(70,-35,87,-35,acc,6)+'</g>');
  }
  // One visual asset for all comparisons: same cup, shelf, interior and reflected facade at each rotation.
  function windowArt(id,x,y,w,h,reflection,showLabel='',darken=false){
    const building = [
      p('M-22 240 V40 H74 V5 H126 V240 M170 240 V0 H265 V35 H319 V240',ink,8,'none'),
      ...Array.from({length:6},(_,i)=>ln(7,42+i*33,300,42+i*33,ink,6)),
      ...[34,92,205,278].map(q=>ln(q,12,q,238,ink,6)),
      p('M-20 236 L320 12',ink,24,'none')
    ].join('');
    const obj = rr(0,0,780,300,15,low,ink,5)+rr(24,26,732,247,3,'#202022')+
      '<g opacity=".45">'+[120,220,320,420,520,620].map(x=>ln(x,30,x,252,silver,3)).join('')+'</g>'+
      p('M27 235 H754',silver,7)+p('M24 273 H755',ink,5)+
      rr(265,203,250,28,6,mid,silver,3)+
      p('M355 87 H440 L431 185 Q426 203 398 203 H397 Q370 203 363 185 Z',ink,7,'#5F5F5D')+
      p('M441 114 Q499 107 493 147 Q487 176 439 172',ink,7)+
      p('M370 83 Q399 68 430 83',ink,5)+
      p('M388 66 Q371 42 389 28 M414 65 Q400 43 419 27',silver,4)+
      rr(66,108,98,126,9,mid,silver,4)+rr(79,94,73,22,6,mid,silver,3)+
      rr(605,125,106,109,7,mid,silver,4)+p('M620 163 H696 M620 185 H696',silver,4)+
      ln(390,27,390,272,ink,3,'opacity=".22"');
    // Clip the reflected architecture to actual glass pane. Tonal overlays, no photographic claim.
    const clip='<clipPath id="'+id+'clip"><rect x="25" y="27" width="730" height="245" rx="3"/></clipPath>';
    const ref='<g clip-path="url(#'+id+'clip)" id="'+id+'_reflection" opacity="'+reflection+'">'+
      '<g transform="translate(40 15) scale(2.25 1.08)">'+building+'</g></g>';
    const markup='<defs>'+clip+'</defs>'+obj+ref +(darken? rr(0,0,780,300,14,bg,'none',0,'opacity=".52"'):'')+
      (showLabel?label(showLabel):'');
    return '<g transform="translate('+x+' '+y+') scale('+w/780+' '+h/300+')">'+markup+'</g>';
  }
  function comparison(id,mode='compare'){
    const a=mode==='exposure'?'原曝光':'改之前',b=mode==='exposure'?'压低曝光':'改之后';
    return header(mode==='exposure'?'压暗不是答案':'拍玻璃，怕倒影？','同一扇橱窗 · 动画示意')+
      windowArt(id+'a',50,260,800,330,.73,a)+windowArt(id+'b',50,626,800,330,mode==='exposure'?.73:.18,b,mode==='exposure')+
      foot(mode==='exposure'?'整体压暗：倒影与主体一起暗':'固定机位和曝光，只旋转滤镜外圈');
  }
  function lamp(x,y){
    return g('lamp'+Math.round(x)+'_'+Math.round(y),x,y,circ(0,0,34,mid,ink,5)+circ(0,0,14,acc)+[0,45,90,135,180,225,270,315].map(a=>ln(46*Math.cos(a*Math.PI/180),46*Math.sin(a*Math.PI/180),63*Math.cos(a*Math.PI/180),63*Math.sin(a*Math.PI/180),ink,4)).join(''));
  }
  function polar(id){
    return header('反射有方向','偏振光 · 光路示意')+
      rr(56,267,788,589,24,low,ink,3,'opacity=".94"')+
      lamp(175,370)+t(175,455,'入射光',32)+
      rr(430,300,38,488,4,'#303033',ink,5)+t(450,830,'玻璃',31)+
      '<g id="'+id+'_incident">'+arrow(225,400,439,552,ink,8)+'</g>'+
      '<g id="'+id+'_reflect">'+arrow(439,552,160,742,acc,10)+'</g>'+
      '<g id="'+id+'_transmit">'+arrow(467,566,736,742,silver,7,'stroke-dasharray="16 15"')+'</g>'+
      t(171,790,'反射光',32,acc)+t(720,790,'透射光',32)+
      g(id+'_morphA',287,631,circ(0,0,42,bg,acc,5)+ln(-28,0,28,0,acc,7))+
      g(id+'_morphB',705,390,ring(76,90))+
      foot('反射光可能更偏向某个振动方向');
  }
  function rotate(id){
    return header('只转滤镜','机位固定 · 曝光固定 · 动画示意')+
      windowArt(id+'window',50,270,800,330,.7,'同一画面')+
      rr(75,675,750,280,22,low,ink,3)+
      g(id+'_rotor',450,800,ring(116,0))+
      t(110,722,'外圈',31,ink,'start')+
      p('M225 850 Q190 792 235 746',acc,8)+p('M214 752 L235 746 L239 769',acc,8)+
      t(615,760,'机位锁定',31,ink,'start')+t(615,810,'曝光锁定',31,ink,'start')+t(615,866,'反光变化',31,acc,'start')+
      foot('角度合适时，可减弱部分玻璃反光');
  }
  function angle(id){
    const cam=camera(215,825,.65,id+'_camera');
    return header('先挪半步','免费方法 · 顶视示意')+
      rr(52,270,796,680,24,low,ink,3)+rr(86,503,728,22,8,'#363638',ink,4)+
      t(730,482,'玻璃',32)+
      rr(353,306,180,113,14,mid,silver,4)+p('M402 340 H481 L469 394 H414 Z',ink,6,mid)+t(443,451,'主体',30)+
      lamp(702,814)+t(702,902,'亮源',31)+
      '<g id="'+id+'_ray">'+arrow(674,775,451,524,acc,9)+arrow(451,524,225,775,acc,9)+'</g>'+
      '<g id="'+id+'_subjectray">'+arrow(443,429,215,762,ink,5,'stroke-dasharray="9 14"')+'</g>'+
      cam+t(215,929,'相机',30)+g(id+'_avoid',116,890,p('M0 0 H68',ink,5,'none','stroke-dasharray="10 10"')+t(34,37,'移位',26))+
      foot('不站在亮倒影的反射路径上');
  }
  function fit(id){
    return header('认滤镜口径','常拍玻璃、水面再考虑配件')+
      rr(55,272,790,658,24,low,ink,3)+
      g(id+'_lens',450,492,circ(0,0,180,mid,ink,9)+circ(0,0,158,bg,silver,7)+circ(0,0,130,mid,ink,3)+circ(0,0,91,bg,silver,5)+circ(0,0,52,low,ink,3)+
      Array.from({length:44},(_,i)=>{let z=i*Math.PI/22;return ln(166*Math.cos(z),166*Math.sin(z),178*Math.cos(z),178*Math.sin(z),silver,3)}).join('')+
      t(0,-146,'Ø67',35,acc))+
      g(id+'_filter',450,741,ring(111,38))+
      arrow(450,695,450,649,ink,5)+
      t(50,760,'镜头前端',30,ink,'start')+t(635,760,'外圈口径',30,ink,'start')+
      t(450,892,'Ø67mm 仅为举例',32,ink)+
      foot('滤镜会减少进光量；口径 ≠ 焦距');
  }
  function question(id){
    const a=windowArt(id+'q',50,270,800,300,.33,'橱窗');
    const w=rr(50,624,800,300,20,low,ink,4)+rr(76,645,748,83,5,'#303034')+circ(670,685,28,ink)+
      p('M76 728 Q210 684 360 728 T824 728 V894 H76 Z',silver,6,mid)+
      [754,794,834,874].map((y,i)=>p('M'+(118+i*22)+' '+y+' Q270 '+(y-19)+' 424 '+y+' T786 '+y,ink,5,'none','opacity=".50"')).join('')+
      rr(68,645,158,44,7,bg,ink,2)+t(146,676,'水面',27);
    return header('你更常拍？','生活习惯 · 二选一')+a+w+foot('选你平时真的更常拍的');
  }
  function motif(ctx,box){
    const [l,top,r,b]=box,w=r-l,h=b-top;
    ctx.save();ctx.translate(l,top);ctx.scale(w/800,h/420);
    const rr0=(x,y,W,H,R,fill,stroke,sw=3)=>{ctx.beginPath();ctx.roundRect(x,y,W,H,R);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.stroke();}};
    for(let i=0;i<2;i++){
      const x=i*408;rr0(x+8,5,384,326,14,low,ink,4);rr0(x+25,31,350,280,4,mid,silver,2);
      ctx.save();ctx.translate(x+200,163);ctx.strokeStyle=ink;ctx.fillStyle=silver;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-52,-51);ctx.lineTo(52,-51);ctx.lineTo(41,50);ctx.quadraticCurveTo(39,66,0,66);ctx.quadraticCurveTo(-37,66,-43,49);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(52,-27);ctx.quadraticCurveTo(114,-38,98,11);ctx.quadraticCurveTo(92,43,46,38);ctx.stroke();ctx.restore();
      ctx.globalAlpha=i?.18:.68;ctx.strokeStyle=ink;ctx.lineWidth=6; for(let j=0;j<5;j++){ctx.beginPath();ctx.moveTo(x+35,65+j*41);ctx.lineTo(x+365,65+j*41);ctx.stroke();} for(let j=0;j<4;j++){ctx.beginPath();ctx.moveTo(x+67+j*88,35);ctx.lineTo(x+67+j*88,310);ctx.stroke();}ctx.globalAlpha=1;
      ctx.fillStyle=ink;ctx.font='bold 30px "Noto Sans CJK SC"';ctx.textAlign='center';ctx.fillText(i?'改之后':'改之前',x+200,379);
    }ctx.restore();
  }

  const views=[];
  scenes.forEach((sc,nsc)=>{
    const i=sc.start_line,j=sc.end_line;
    const start=nsc===0?0:at(i)-0.045;
    const stop=nsc===scenes.length-1?dur:at(Math.min(j+1,n-1))-.045;
    // World grid keeps all scenes inside the template's 8000×4000 SVG, no overlap when zoomed.
    const ox=200+(nsc%5)*1480, oy=100+Math.floor(nsc/5)*1300;
    const id='sc_'+sc.id;
    const renderers={
      compare:()=>comparison(id),
      exposure:()=>comparison(id,'exposure'),
      polar:()=>polar(id),
      rotate:()=>rotate(id),
      angle:()=>angle(id),
      fit:()=>fit(id),
      share:()=>comparison(id),
      question:()=>question(id)
    };
    if(!renderers[sc.render_key])throw Error('未知视觉 '+sc.render_key);
    K.svg.insertAdjacentHTML('beforeend',g(id,ox,oy,renderers[sc.render_key]()));
    const root=$(id);visible(root,start,stop);
    // All important visual details sit inside the central safe area and above subtitles.
    K.cut(sec(start),[ox,oy,ox+900,oy+1050],'full',{pad:.02});K.shot(sec(start));
    views.push({sc,start,stop,id});
    if(sc.render_key==='compare'){
      E.to($(id+'b_reflection'),start+.22,.85,{opacity:[.18,.10]},'inOutCubic');
      K.cue(sec(.9),'tick',.3);
    } else if(sc.render_key==='polar'){
      pop($(id+'_reflect'),at(i)+.45);pop($(id+'_transmit'),at(i)+.85);
      E.set($(id+'_morphB'),-10,{opacity:0});
      const m0=at(j)-.12,m1=Math.min(at(j)+1.0,stop-.35);
      K.tr.morph(sec(m0),sec(m1),id+'_morphA',id+'_morphB');
      K.cue(sec(m1),'tick',.35);
    } else if(sc.render_key==='rotate'){
      const r0=at(i+1),r1=Math.min(r0+1.6,at(j)-.12);
      E.to($(id+'_rotor'),r0,Math.max(.8,r1-r0),{rotate:[0,90]},'inOutCubic');
      E.to($(id+'window_reflection'),r0,Math.max(.8,r1-r0),{opacity:[.7,.18]},'inOutCubic');
      K.cue(sec(r1),'pop',.25);
    } else if(sc.render_key==='angle'){
      const m0=at(j), m1=Math.min(m0+1.1,stop-.15);
      E.to($(id+'_camera'),m0,Math.max(.7,m1-m0),{x:-112,y:8},'inOutCubic');
      E.to($(id+'_avoid'),m0+.1,.6,{opacity:[0,1]},'outCubic');
      E.to($(id+'_subjectray'),m0,.65,{opacity:[1,0]},'inOutSine');
    } else if(sc.render_key==='fit'){
      const m0=at(j)-.12;
      E.to($(id+'_filter'),m0,.85,{y:[36,0],scale:[.88,1]},'outBackSoft');
      K.cue(sec(m0+.65),'tick',.3);
    } else if(sc.render_key==='share'){
      K.share(sec(start),sec(stop-.34),{hook:'先避倒影',line:'先避倒影，再调曝光。',motif});
    }
  });
  // The tail is a static optical summary instead of a drawn person; the genuine question precedes it.
  // Sources remain legible for the short 3-second tail. Fade to black at the very end.
  const tail=V.dur+.02, cx=K.V?482:960;
  K.hud.insertAdjacentHTML('beforeend',
    '<div id="p01tail" style="position:absolute;inset:0;background:'+bg+';opacity:0;color:'+ink+';font-family:Noto Sans CJK SC"><svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:'+(cx-210)+'px;top:'+(K.V?410:180)+'px" width="420" height="420" viewBox="-210 -210 420 420">'+ring(158,90)+'</svg>'+
    '<div style="position:absolute;left:'+(K.V?64:96)+'px;top:'+(K.V?865:620)+'px;width:'+(K.V?836:1728)+'px;font-size:'+(K.V?54:56)+'px;text-align:center;font-weight:900">先避倒影，再调曝光。</div>'+
    '<div style="position:absolute;left:'+(K.V?64:96)+'px;top:'+(K.V?1050:755)+'px;width:'+(K.V?836:1728)+'px;font-size:32px;line-height:1.5;text-align:center;font-weight:700">参考：FUJIFILM / Nikon 官方摄影指南<br>全片动画示意</div></div>');
  // HUD after the subtitle div, tail starts once voice and subtitle have ended.
  E.set($('p01tail'),-10,{opacity:0}); E.set($('p01tail'),tail,{opacity:1});
  E.to($('shade'),dur-.9,.88,{opacity:[0,1]},'inOutSine');
  K.done();
};
