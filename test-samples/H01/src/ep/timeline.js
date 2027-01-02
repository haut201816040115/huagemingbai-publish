// Adapted from templates/svg/timeline.js. One dynamic narration-driven world for 169 and 916.
// Original scene art for H01; each scene draws a mechanistic object/diagram, not narration cards.
window.buildAll = function () {
  const B=window.BUILD||{}, V=window.VO, spec=window.SCENES||{};
  if(!V||!V.sentences||!V.sentences.length)throw new Error('逐字稿配音为空');
  const scenes=spec.scenes||[], n=V.sentences.length;
  let expect=0;
  for(const sc of scenes){
    if(sc.start_line!==expect||sc.end_line<sc.start_line||sc.end_line>=n)throw new Error('分镜覆盖错误 '+sc.id);
    expect=sc.end_line+1;
  }
  if(!scenes.length||expect!==n)throw new Error('场景未完整覆盖旁白');
  const dur=B.dur||V.dur+7;
  const K=KIT.init({pal:spec.pal||B.pal||'pine',name:spec.name,dur,vo:V,amp:t=>t<15?0.23:0.28});
  const {C,$}=K,{ink,acc,bg}=C;
  const sec=t=>({s:t}), at=i=>K.vo(i).s;
  const path=(d,col=ink,w=11,f='none',id='')=>`<path ${id?'id="'+id+'"':''} d="${d}" fill="${f}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/>`;
  const rect=(x,y,w,h,r=16,f='none',s=ink,sw=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const circle=(x,y,r,f=ink,s='none',sw=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const text=(x,y,txt,fs=48,col=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-family="Noto Sans CJK SC" font-size="${fs}" font-weight="900" fill="${col}" text-anchor="${anchor}">${txt}</text>`;
  const g=(id,x,y,html)=>`<g id="${id}" data-bt="translate(${x} ${y})" transform="translate(${x} ${y})">${html}</g>`;
  const arrow=(x,y,dx,dy,w=12,col=acc)=>{
    const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,head=Math.max(19,Math.min(28,w*1.5));
    const ex=x+dx,ey=y+dy, bx=ex-ux*head,by=ey-uy*head;
    return path(`M${x} ${y} L${bx} ${by}`,col,w)+`<polygon points="${ex},${ey} ${bx-uy*head*.68},${by+ux*head*.68} ${bx+uy*head*.68},${by-ux*head*.68}" fill="${col}"/>`;
  };
  function label(x,y,s) {return text(x,y,s,43)}
  function woodgrain(x,y,w,h){
    return [0,1,2,3].map(i=>path(`M${x+12} ${y+25+i*h*.2} Q${x+w*.32} ${y+5+i*h*.2} ${x+w*.52} ${y+30+i*h*.2} T${x+w-12} ${y+25+i*h*.2}`,C.light,7)).join('');
  }
  function block(x,y,w,h,type,caption=true){
    const f=type==='wood'?C.deep:C.deeper;
    return rect(x,y,w,h,14,f,ink,9)+(type==='wood'?woodgrain(x,y,w,h):path(`M${x+18} ${y+h*.2} H${x+w-18} M${x+18} ${y+h*.45} H${x+w-18}`,C.light,8))+
      (caption?label(x+w/2,y+h+57,type==='wood'?'木头':'金属'):'');
  }
  const fingerShape=()=>path('M-94 -130 H8 Q40 -130 40 -94 V-70 H84 Q108 -70 109 -46 V-24 Q109 -2 85 6 Q75 18 64 45 Q50 64 26 64 H-28 Q-62 64 -75 38 Q-95 4 -110 -20 Q-127 -50 -101 -63 L-72 -47 V-99 Q-72 -130 -94 -130 Z',ink,10,bg)+path('M-20 -92 V-12 Q-20 4 -5 4 H71',ink,8)+path('M17 -54 V-12 M46 -51 V-12',C.light,7);
  const finger=(id,x,y,scale=1)=>g(id,x,y,`<g transform="scale(${scale})">${fingerShape()}</g>`);
  function thermometer(x,y,temp='20℃',size=1){
    return `<g transform="translate(${x} ${y}) scale(${size})">${rect(-19,-90,38,158,18,bg,ink,8)}${circle(0,81,34,bg,ink,8)}${path('M0 60 V-39',acc,16)}${circle(0,81,19,acc)}${text(49,16,temp,49,ink,'start')}</g>`;
  }
  function holder(x,y,grain){
    return rect(x-145,y-205,290,402,18,C.deep,ink,9)+(grain?woodgrain(x-145,y-205,290,402):path(`M${x-120} ${y+155} H${x+120}`,C.light,7))+
       rect(x-56,y-60,114,119,57,bg,ink,11)+path(`M${x} ${y} H${x+110}`,ink,24)+circle(x+108,y,12,ink);
  }
  const part=(id,html)=>`<g id="${id}">${html}</g>`;
  const show=(el,t,d=.45)=>{E.set(el,-10,{opacity:0});E.to(el,t,d,{opacity:[0,1]},'outCubic')};
  const appear=(el,t,d=.55)=>{E.set(el,-10,{opacity:0});E.to(el,t,d,{opacity:[0,1],y:[14,0]},'outBackSoft')};
  function drawDoor(id,includeHand=true) {
    return holder(224,278,false)+holder(674,278,true)+label(224,537,'金属把手')+label(674,537,'木把手')+(includeHand?finger(id+'_hand',390,256,.68):'');
  }
  function twoBlocks(id,opts={}){
    const y=320,w=330,h=154;
    const a=block(35,y,w,h,'metal'),b=block(535,y,w,h,'wood');
    let htm=a+b;
    if(opts.temps) htm+=part(id+'_temps',thermometer(95,186,'20℃',.82)+thermometer(595,186,'20℃',.82));
    if(opts.hands) htm+=finger(id+'_mhand',199,209,.84)+finger(id+'_whand',699,209,.84);
    if(opts.arrows) htm+=part(id+'_heat',arrow(165,263,0,151,20)+arrow(237,263,0,151,20)+arrow(700,263,0,90,9));
    return htm;
  }
  function graph(id,zoom=false){
    return path('M116 78 V478 H833',ink,9)+text(90,63,'皮肤温度',36,ink,'start')+text(828,539,'接触时间',37,ink,'end')+
      path('M116 111 C245 138 420 184 770 211',ink,13,'none',id+'_slow')+
      path('M116 111 C174 255 265 351 770 375',acc,15,'none',id+'_fast')+
      text(778,200,'较慢',39,ink,'end')+text(778,423,'较快',39,ink,'end')+text(451,593,'趋势示意 · 非实验数据',32,ink)+
      (zoom?part(id+'_guide',circle(217,232,105,'none',ink,7)+path('M292 312 L343 363',ink,8)+text(468,128,'初始变化',40)):'');
  }
  function grid(x,y,cols,rows,dx,dy,f){
    let out='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)out+=circle(x+c*dx,y+r*dy,11,typeof f==='function'?f(c,r):f);return out;
  }
  function sceneArt(sc,id,atLine){
    const s=sc.id;
    switch(s){
      case 'door':
        return drawDoor(id)+part(id+'_shock',arrow(349,133,-48,55,14)+arrow(373,134,0,52,11));
      case 'question':
        return drawDoor(id,false)+part(id+'_balance',path('M385 296 H510',ink,9)+circle(449,296,37,acc)+text(449,310,'？',40,bg));
      case 'equal':
        return twoBlocks(id,{temps:true})+part(id+'_symbol',circle(450,285,45,bg,ink,8)+text(450,301,'=',53));
      case 'skin': return block(277,359,346,144,'metal',false)+finger(id+'_hand',450,245,1.35)+part(id+'_temperature',thermometer(95,236,'30+℃',.8)+thermometer(652,340,'20℃',.78))
        +part(id+'_heat',arrow(421,324,0,114,18)+arrow(490,324,0,114,18))+label(450,568,'示例温度');
      case 'choose':
        return twoBlocks(id,{temps:true,hands:false})+part(id+'_choice',circle(450,227,49,acc)+text(450,245,'？',60,bg));
      case 'flux': return twoBlocks(id,{hands:true,arrows:true})+part(id+'_deep',arrow(200,399,-94,23,17)+arrow(200,399,94,23,17)+arrow(700,399,18,12,8));
      case 'wood': return twoBlocks(id,{hands:true})+part(id+'_heat',rect(544,321,312,34,4,acc,'none',0)+arrow(700,270,0,76,13)+arrow(199,270,0,151,17));
      case 'front':
        return block(51,119,339,373,'metal',false)+block(510,119,339,373,'wood',false)+part(id+'_metalfront',rect(63,132,315,290,9,acc,'none',0))+part(id+'_woodfront',rect(522,132,315,78,9,acc,'none',0))+
          text(450,58,'热量进入内部 · 剖面示意',36)+label(220,559,'金属 · 较快')+label(680,559,'木头 · 较慢');
      case 'storage':return rect(88,118,280,343,10,C.deeper,ink,9)+rect(532,118,280,343,10,C.deeper,ink,9)+
        part(id+'_capacity',grid(133,174,5,6,45,48,acc)+grid(580,174,5,6,45,48,(c,r)=>r<3?acc:C.light))+
        text(450,65,'相同大小 · 储热能力未必相同',35)+label(228,524,'容纳更多')+label(672,524,'容纳较少')+text(450,586,'仅为概念示意',31);
      case 'effusivity':
        return [ ['导热',152],['密度',450],['比热',748] ].map(([s,x])=>circle(x,160,115,C.deep,ink,9)+text(x,177,s,45)+arrow(x,281,450-x,96,10,ink)).join('')+
          part(id+'_sum',rect(196,398,507,120,28,acc,'none',0)+text(450,478,'热感受率',59,bg))+text(450,586,'三个因素共同影响',36);
      case 'experiment': return graph(id);
      case 'rate': return graph(id,true);
      case 'share': case 'wrap': return twoBlocks(id,{temps:true,hands:false})+part(id+'_heat',arrow(165,265,0,159,22)+arrow(237,265,0,159,22)+arrow(700,265,0,84,10));
      case 'cold':
        return block(49,215,375,225,'metal',false)+block(501,382,375,58,'metal',false)+finger(id+'_thickhand',237,129,.67)+finger(id+'_thinhand',688,297,.67)+
          part(id+'_heat',arrow(237,167,0,208,20)+arrow(688,335,0,79,20))+label(237,512,'厚金属')+label(688,512,'薄金属片');
      case 'surface':
        return path('M80 350 H384 V477 H80 Z M516 350 L548 312 L580 350 L612 312 L644 350 L676 312 L708 350 L740 312 L772 350 L804 312 L836 350 V477 H516 Z',ink,10,C.deep)+
          rect(80,230,304,103,25,bg,ink,9)+rect(516,210,320,103,25,bg,ink,9)+part(id+'_heat',rect(95,334,274,16,3,acc,'none',0)+[548,612,676,740,804].map(x=>circle(x,313,9,acc)).join(''))+label(232,547,'平整表面')+label(676,547,'粗糙表面');
      case 'hot':
        return circle(450,84,57,acc)+path('M450 7 V-10 M450 175 V202 M363 84 H336 M536 84 H563 M389 23 L370 3 M511 145 L528 164',acc,10)+
          block(46,375,340,115,'metal')+block(514,375,340,115,'wood')+finger(id+'_mhand',215,267,.72)+finger(id+'_whand',685,267,.72)+
          part(id+'_heat',arrow(215,372,0,-83,19)+arrow(685,372,0,-70,9))+text(450,586,'高温物体 · 只做示意',33);
      case 'handle':
        return path('M59 165 H475 L421 410 Q388 474 269 474 Q146 474 112 410 Z',ink,13,C.deep)+rect(472,246,362,97,38,bg,ink,11)+rect(712,246,122,97,38,C.deep,ink,10)+
          part(id+'_heat',arrow(224,340,234,-48,18)+arrow(468,290,133,0,13)+arrow(628,290,41,0,7))+label(264,538,'锅身')+label(666,538,'隔热手柄');
      case 'home':
        return path('M64 476 H836 M120 476 V579 M780 476 V579',ink,13)+twoBlocks(id,{temps:true})+text(450,76,'同一房间 · 充分平衡',40)+part(id+'_result',circle(450,246,49,acc)+text(450,262,'=',55,bg));
      default: throw new Error('Unknown art '+s);
    }
  }
  function motif(ctx,box,cl){
    const [x,y,r,b]=box,w=r-x,h=b-y;
    ctx.save();ctx.translate(x+w/2,y+h/2);const S=Math.min(w/900,h/500);ctx.scale(S,S);ctx.translate(-450,-250);
    ctx.lineWidth=10;ctx.strokeStyle=cl.ink;ctx.fillStyle=cl.bg;ctx.lineJoin='round';ctx.lineCap='round';
    function boxy(x,y,w,h,wood){ctx.fillStyle=cl.deep;ctx.beginPath();ctx.roundRect(x,y,w,h,16);ctx.fill();ctx.stroke();if(wood){ctx.strokeStyle=cl.ink;ctx.globalAlpha=.6;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x+16,y+25+i*33);ctx.quadraticCurveTo(x+w/2,y+10+i*33,x+w-16,y+25+i*33);ctx.stroke()}ctx.globalAlpha=1}}
    function af(x,y,len,width){ctx.fillStyle=cl.acc;ctx.fillRect(x-width/2,y,width,len-23);ctx.beginPath();ctx.moveTo(x-width*1.5,y+len-26);ctx.lineTo(x+width*1.5,y+len-26);ctx.lineTo(x,y+len);ctx.closePath();ctx.fill()}
    boxy(40,257,340,137,false);boxy(520,257,340,137,true);
    ctx.fillStyle=cl.ink;ctx.font='900 48px Noto Sans CJK SC';ctx.textAlign='center';ctx.fillText('20℃',210,83);ctx.fillText('20℃',690,83);
    af(167,127,207,19);af(247,127,207,19);af(690,127,158,10);ctx.fillStyle=cl.ink;ctx.font='900 44px Noto Sans CJK SC';ctx.fillText('金属',210,462);ctx.fillText('木头',690,462);ctx.restore();
  }
  const chapters=[...new Set(scenes.map(s=>s.chapter))];
  K.svg.setAttribute('width',String(Math.max(8000,scenes.length*1520+2200)));
  scenes.forEach((sc,idx)=>{
    const start=idx===0?0:at(sc.start_line)-.05;
    const stop=idx===scenes.length-1?V.dur:at(scenes[idx+1].start_line)-.05;
    const ox=idx*1520+1300,id='sc_'+sc.id;
    const times=V.sentences.slice(sc.start_line,sc.end_line+1).map(q=>q.s);
    const q=k=>times[Math.min(k,times.length-1)]||start+.2;
    K.svg.insertAdjacentHTML('beforeend',g(id,ox,0,sceneArt(sc,id,times)));
    const root=$(id);
    E.set(root,-10,{opacity:0});
    E.set(root,start,{opacity:1});
    E.set(root,stop,{opacity:0});
    // Chapter cards use actual scene starts and do not obscure subject.
    const ch=chapters.indexOf(sc.chapter)+1;
    if(idx===0||scenes[idx-1].chapter!==sc.chapter)K.chapter(sec(start),ch,chapters.length,sc.chapter);
    K.cut(sec(start),[ox,0,ox+920,630],'right',{pad:.015});
    if(sc.layout==='share'){
      if(sc.id==='share'){
        K.share(sec(start),sec(stop-.12),{hook:'同温不同感',line:spec.line,motif});
      } else {
        // K.share uses singleton IDs; reuse the illustration rather than duplicate IDs for the final recap.
        K.say(id+'_title',sec(start),sec(stop-.2),[{t:'同温不同感',size:'L'},{t:'热交换的快慢不同',size:'S'}],{slot:'L',silent:true});
        E.onFrame(t=>{if(t>=start&&t<stop){$('subs').style.visibility='hidden';$('hudmark').style.opacity=0;}else{$('subs').style.visibility='';}});
      }
    }else{
      K.say(id+'_title',sec(start+.02),sec(stop-.12),[{t:sc.heading,size:sc.heading.length>6?'M':'L'}],{slot:'L',silent:true});
    }
    // Animate actual object evidence at narration boundaries. Avoid gratuitous tick every sentence.
    ['temps','symbol','temperature','heat','deep','choice','balance','capacity','sum','guide','result'].forEach((suffix,k)=>{
      const el=$(id+'_'+suffix); if(el) appear(el,q(Math.min(1+k%2,times.length-1)),.55);
    });
    if(sc.id==='door'){
      const hand=$(id+'_hand');E.to(hand,.15, .7,{x:[28,-22]},'inOutCubic');E.to(hand,.95,.4,{x:[-22,22],y:[0,-15]},'outCubic');
      show($(id+'_shock'),.75,.35); K.cue(sec(.9),'tick',.25);
      E.to(hand,q(2),1.2,{x:[22,445],y:[-15,0]},'inOutCubic'); E.to($(id+'_shock'),q(2),.35,{opacity:0},'outCubic');
    }
    if(sc.id==='question'){
      // Match cut: door's circular hardware becomes the equal-sign comparison point.
      const a=g(id+'_morphA',400,90,circle(0,0,39,bg,ink,11));
      const b=g(id+'_morphB',480,90,circle(0,0,28,acc));
      root.insertAdjacentHTML('beforeend',a+b);
      const bstart=q(1);K.tr.morph(sec(bstart),sec(bstart+.85),id+'_morphA',id+'_morphB');
    }
    if(sc.id==='skin') { const el=$(id+'_hand'); E.to(el,start+.25,.85,{y:[-30,0]},'inOutCubic'); }
    if(sc.id==='flux'||sc.id==='wood'){const t=q(2);K.cue(sec(t),'tick',.18)}
    if(sc.id==='front'){
      const fast=$(id+'_metalfront'),slow=$(id+'_woodfront');
      for(const el of [fast,slow]) E.set(el,-10,{opacity:0});
      E.to(fast,q(1),1.15,{opacity:[0,.68]},'outCubic');
      E.to(slow,q(2),1.15,{opacity:[0,.68]},'outCubic');
    }
    if(sc.id==='experiment'||sc.id==='rate'){
      for (const [suffix,t] of [['slow',q(1)],['fast',q(2)]]){
        const el=$(id+'_'+suffix);E.set(el,-10,{draw:0});E.to(el,t,Math.min(2.5,Math.max(.65,stop-t-.2)),{draw:[0,1]},'inOutCubic');
      }
    }
    // Rare camera detail zoom; scene boundaries are the actual timings, not fixed sentence groups.
    if(['flux','front','rate','handle','surface'].includes(sc.id)&&stop-start>8.4){
      const zm=Math.max(start+4.1,Math.min(stop-4.2,q(2)));
      K.cam(sec(zm),sec(zm+.9),[ox+12,12,ox+908,618],'right',{pad:.01,quiet:true});
    }
  });
  const endStart=V.dur+.12;
  K.end(sec(endStart),{line:'同温，不等于同感。',sources:'Bergmann Tiest & Kappers · 2009 · Percept Psychophys<br>University of Illinois · Physics Van'});
  K.done();
};
