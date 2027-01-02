// 不限句数：场景由 scenes.json 驱动，句号从 0 起，对应 K.vo(i)。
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

  const dur = B.dur || V.dur + 6;
  const pal = spec.pal || B.pal || 'pine';
  const K = KIT.init({ pal, name: spec.name || B.name || '话个明白', dur, vo: V, mark: false, amp: (t) => (t < 8 ? 0.18 : 0.28) });
  const { C, $ } = K;
  const ink = C.ink, acc = C.acc, bg = C.bg;
  const sec = (t) => ({ s: t });
  const at = (i, d = 0) => K.vo(i).s + d;
  const p = (d, col = ink, w = 10, f = 'none') =>
    '<path d="' + d + '" fill="' + f + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const t = (x, y, txt, fs = 50, col = ink) =>
    '<text x="' + x + '" y="' + y + '" font-size="' + fs + '" font-family="Noto Sans CJK SC" font-weight="900" fill="' + col + '" text-anchor="middle">' + txt + '</text>';
  const g = (id, x, y, h) =>
    '<g id="' + id + '" data-bt="translate(' + x + ' ' + y + ')" transform="translate(' + x + ' ' + y + ')">' + h + '</g>';

  // Episode-specific original SVG ingredient and manufacturing illustrations.
  // The factory drawings explain the process, not any actual factory or product certification.
  const S='http://www.w3.org/2000/svg';
  const text=(x,y,a,fs=36,fill=ink,anchor='middle',weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Noto Sans CJK SC,sans-serif" font-weight="${weight}" font-size="${fs}" fill="${fill}">${a}</text>`;
  const rr=(x,y,w,h,r=22,f='none',stroke=ink,sw=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const dot=(x,y,r,f=acc,s='none',w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const group=(id,x,y,h,tf='')=>`<g id="${id}" data-bt="translate(${x} ${y}) ${tf}" transform="translate(${x} ${y}) ${tf}">${h}</g>`;
  const atLines=(i)=>at(i);
  const arrow=(x1,y1,x2,y2,col=ink,w=9)=>{
    const a=Math.atan2(y2-y1,x2-x1), l=24, dx=Math.cos(a),dy=Math.sin(a);
    return p(`M${x1} ${y1} L${x2} ${y2} M${x2-l*dx+l*.55*dy} ${y2-l*dy-l*.55*dx} L${x2} ${y2} L${x2-l*dx-l*.55*dy} ${y2-l*dy+l*.55*dx}`,col,w);
  };
  const outline='M0 -156 C-85 -151 -140 -74 -143 13 C-146 100 -90 159 -11 165 C80 173 141 105 145 17 C149 -66 83 -150 0 -156 Z';
  const kernel='M0 -128 C-50 -110 -81 -49 -78 17 C-73 93 -42 126 0 138 C45 130 76 103 83 16 C83 -54 45 -106 0 -128 Z';
  const shellL='M-4 -155 C-71 -153 -140 -80 -143 20 C-146 107 -88 162 -11 165 C-25 115 -52 57 -43 2 C-35 -52 -19 -108 -4 -155 Z';
  const shellR='M9 -153 C84 -145 146 -70 145 17 C141 105 80 173 6 165 C22 112 48 53 39 -2 C32 -62 20 -116 9 -153 Z';
  const shell=(id,x,y,s=1,tone='white',a=0,stain=false)=>{
    const f=tone==='pale'?acc:ink, op=tone==='pale'?'.67':tone==='dim'?'.6':'1';
    let marks=stain?'<g opacity=".75">'+dot(-100,18,13,C.deep)+dot(-93,49,9,C.deep)+dot(105,40,12,C.deep)+'</g>':'';
    return group(id,x,y,`<g opacity="${op}">${p(shellL,bg,7,f)}${p(shellR,bg,7,f)}</g>${p(kernel,C.dark,7,C.dark)}${p('M0 -85 C-17 -48 -21 52 -6 104',bg,7)}${p(shellL,bg,8,'none')}${p(shellR,bg,8,'none')}${marks}`,'rotate('+a+') scale('+s+')');
  };
  const flesh=(id,x,y,s=1)=>group(id,x,y,p(outline,ink,9,C.light)+p('M-2 -150 C-23 -66 -19 47 -6 154',ink,7)+p('M-22 -157 L-7 -178 L21 -173',ink,9),'scale('+s+')');
  const bare=(id,x,y,s=1)=>group(id,x,y,p(kernel,ink,9,C.dark)+p('M0 -89 C-22 -38 -21 47 -6 102',C.light,8),'scale('+s+')');
  const check=(x,y,col=acc)=>p(`M${x-21} ${y} l15 16 l34 -38`,col,11);
  const bad=(x,y,col=ink)=>p(`M${x-18} ${y-18} l36 36 M${x-18} ${y+18} l36 -36`,col,10);
  const label=(x,y,a)=>text(x,y,a,32,ink);
  const badge=(x,y,a)=>rr(x-92,y-35,184,55,22,C.deep,'none',0)+text(x,y+2,a,31,ink);
  const packageArt=(id,x,y,s=1,damaged=false)=>{
    const top=damaged?'M-106 -169 L-52 -169 L-20 -148 L12 -169 H112':'M-106 -169 H112';
    const body=p(top+' L127 149 Q125 174 96 178 H-96 Q-128 172 -126 149 Z',ink,10,C.deep)+p('M-104 -142 H110 M-100 143 H98',ink,6)+rr(-89,-99,178,160,13,bg,ink,6)+p('M-62 -66 H57 M-62 -39 H35 M-62 -11 H65',ink,7)+dot(0,109,24,acc)+(damaged?p('M-11 98 L11 120 M11 98 L-11 120',C.dark,6):p('M-12 109 L-3 118 L13 99',C.dark,6));
    return group(id,x,y,body,'scale('+s+')');
  };
  const magnifier=(id,x,y,s=1)=>group(id,x,y,dot(0,0,70,'none',acc,12)+p('M53 53 L114 114',acc,16),'scale('+s+')');
  const animated=(id,t0,props,d=.65,ease='outCubic')=>E.to($(id),t0,d,props,ease);
  const appear=(id,t0,props={opacity:[0,1],y:[20,0]},d=.55)=>{E.set($(id),-10,{opacity:0});animated(id,t0,props,d,'outBackSoft');};
  const chapters = [];
  scenes.forEach(sc=>{if(sc.chapter&&!chapters.includes(sc.chapter))chapters.push(sc.chapter);});
  const shareScene=scenes.find(sc=>sc.layout==='share');
  const shareStart=shareScene?at(shareScene.start_line)-.04:Math.max(0,V.dur-6);
  const afterShare=shareScene&&shareScene.end_line+1<n?at(shareScene.end_line+1)-.05:V.dur;
  scenes.forEach((sc,nsc)=>{
    const i=sc.start_line,j=sc.end_line;
    const start=nsc===0?0:at(i)-.045;
    const stop=nsc===scenes.length-1?V.dur:at(j+1)-.045;
    const ox=1000+nsc*1450,id='sc_'+sc.id;
    K.svg.insertAdjacentHTML('beforeend',group(id,ox,0,''));
    const root=$(id),add=h=>root.insertAdjacentHTML('beforeend',h), q=(s)=>id+'_'+s;
    E.set(root,-10,{opacity:0}); E.set(root,start,{opacity:1}); E.set(root,stop,{opacity:0});
    // Stable camera zones keep the artwork out of the subtitle band and side UI.
    K.cut(sec(start),[ox,0,ox+840,560],'right',{pad:.04});
    if(nsc===0 || sc.chapter!==scenes[nsc-1].chapter)K.chapter(sec(start),chapters.indexOf(sc.chapter)+1,chapters.length,sc.chapter);
    if(sc.layout!=='share'&&(stop-start>3.5||nsc===0)){
      K.say(q('headline'),sec(nsc===0?-.66:start+.02),sec(stop-.38),[{t:sc.headline,size:sc.headline.length>6?'M':'L',col:'ink'}],{slot:'L',align:'center',y:K.V?374:undefined,silent:true});
    }
    switch(sc.id){
      case 'market':
        add(rr(35,75,346,365,30,C.deep,'none',0)+rr(459,75,346,365,30,C.deep,'none',0)+
          shell(q('left'),207,245,.95,'white',-16)+shell(q('right'),632,245,.95,'pale',16)+
          badge(207,487,'浅色外壳')+badge(632,487,'原色示意')+
          magnifier(q('mag'),174,198,.95));
        // First frame is the two visible nuts, not an intro slate.
        animated(q('mag'),start+.30,{x:[0,425],y:[0,12]},1.04,'inOutCubic');
        K.cue(sec(start+.33),'swish',.30);
        break;
      case 'color':
        add(shell(q('left'),225,225,.95,'white',-15)+shell(q('right'),614,225,.95,'pale',13)+
          group(q('neq'),420,225,p('M-37 -25 H37 M-37 30 H37 M-28 57 L28 -57',acc,12))+
          text(420,485,'色泽不是安全标签',39,ink));
        appear(q('neq'),at(j)+.04,{opacity:[0,1],scale:[.65,1]},.65);
        break;
      case 'anatomy':
        add(group(q('section'),420,274,dot(0,0,239,C.deep))+flesh(q('hull'),230,260,.96)+
          shell(q('shell'),425,260,.91,'white',0)+bare(q('kernel'),596,260,.92)+
          group(q('hullLabel'),230,492,label(0,0,'肉质果皮'))+
          group(q('shellLabel'),425,492,label(0,0,'硬壳'))+
          group(q('kernelLabel'),596,492,label(0,0,'果仁')));
        animated(q('hull'),at(i)+.2,{x:[165,0]},.85);
        animated(q('shell'),at(i+1)+.15,{opacity:[.45,1]},.65);
        appear(q('hullLabel'),at(i+1)+.15);
        animated(q('kernel'),at(j)+.12,{x:[-176,0],opacity:[0,1]},.88);
        appear(q('shellLabel'),at(j)+.08);appear(q('kernelLabel'),at(j)+.6);
        break;
      case 'hull':
        add(rr(56,52,728,392,36,C.deep,ink,8)+p('M116 105 H725 M116 393 H725',ink,7)+
          group(q('rollerL'),255,235,dot(0,0,112,bg,ink,9)+p('M0 -86 V86 M-86 0 H86 M-62 -62 L62 62 M62 -62 L-62 62',ink,7))+
          group(q('rollerR'),565,235,dot(0,0,112,bg,ink,9)+p('M0 -86 V86 M-86 0 H86 M-62 -62 L62 62 M62 -62 L-62 62',ink,7))+
          shell(q('peeled'),420,248,.68,'white')+
          group(q('outer'),420,216,p('M-96 -92 Q-148 15 -58 105 Q-75 30 -17 -87 Z',acc,8,C.light))+
          group(q('collection'),665,382,p('M-61 -29 Q-96 12 -21 48 Q-39 3 -14 -32 Z',acc,7,C.light))+
          label(420,506,'脱果皮示意'));
        animated(q('rollerL'),start+.18,{rotate:[0,100]},2.2,'inOutSine');
        animated(q('rollerR'),start+.18,{rotate:[0,-100]},2.2,'inOutSine');
        // Same object in the next processing position: a shape-matched cut.
        K.tr.morph(sec(at(i)+.45),sec(Math.min(stop-.9,at(i)+1.55)),q('outer'),q('collection'));
        break;
      case 'stain':
        add(shell(q('nut'),287,235,1.15,'white',-14)+
          group(q('hull'),183,195,p('M-88 -120 Q-183 30 -87 142 Q-112 46 -19 -116 Z',ink,8,C.light))+
          group(q('stain'),342,246,dot(-34,-10,18,C.deep,acc,7)+dot(0,24,11,C.deep,acc,6)+dot(-61,36,10,C.deep,acc,5))+
          group(q('good'),640,280,shell(q('goodNut'),0,0,.68,'white',12)+label(0,171,'及时脱皮'))+
          arrow(420,260,520,260,ink,10)+label(250,490,'局部染色示意'));
        appear(q('stain'),at(i)+.25,{opacity:[0,1],scale:[.7,1]},.8);
        appear(q('good'),at(i+1)+.12);
        animated(q('hull'),at(i+1)+.08,{x:[0,-70],y:[0,-40]},1);
        break;
      case 'dry':
        add(rr(55,100,730,340,28,'none',ink,9)+p('M91 328 H748 M91 348 H748',ink,7)+
          [177,337,497,657].map((x,k)=>shell(q('dry'+k),x,262,.55,'white',k%2?18:-15)).join('')+
          group(q('flow'),85,80,arrow(0,0,185,0,acc,11)+arrow(241,0,426,0,acc,11)+arrow(481,0,666,0,acc,11))+
          [235,414,587].map((x,k)=>group(q('drop'+k),x,189,p('M0 -29 C-22 4 -25 10 -19 24 Q0 44 19 24 C25 10 22 4 0 -29 Z',ink,6,bg))).join('')+
          label(420,501,'气流带走水分'));
        animated(q('flow'),start+.3,{x:[-30,15],opacity:[.4,1]},1.2);
        for(let k=0;k<3;k++)animated(q('drop'+k),start+.4+k*.5,{y:[0,-104],opacity:[1,0]},1.65,'inOutSine');
        break;
      case 'clock':{
        let ticks='';for(let a=0;a<12;a++){let v=a*Math.PI/6;ticks+=p(`M${Math.sin(v)*142} ${Math.cos(v)*142} L${Math.sin(v)*162} ${Math.cos(v)*162}`,ink,7);}
        add(group(q('clock'),420,220,dot(0,0,185,C.deep,ink,9)+ticks+group(q('hand'),0,0,p('M0 0 V-106 M0 0 L74 48',acc,14))+dot(0,0,11,ink))+
          text(420,466,'加州大学采收指南',38)+text(420,516,'非所有产区统一时限',30));
        animated(q('hand'),start+.2,{rotate:[0,78]},1.65,'inOutSine');
        break;}
      case 'sort':
        add(rr(55,114,730,183,42,C.deep,ink,9)+p('M86 267 H755',ink,10)+
          shell(q('full'),180,188,.48,'white',-12)+
          group(q('empty'),420,188,p(outline,ink,9,'none'),'scale(.48)')+
          shell(q('defect'),655,188,.48,'white',14,true)+
          arrow(180,292,180,360,ink,9)+arrow(420,292,420,360,ink,9)+arrow(655,292,655,360,ink,9)+
          rr(72,358,214,140,22,C.deep,ink,7)+rr(311,358,214,140,22,C.deep,ink,7)+rr(549,358,214,140,22,C.deep,ink,7)+
          label(180,445,'完整')+label(420,445,'空壳')+label(655,445,'明显缺陷'));
        for(let k=0;k<3;k++)animated(q(['full','empty','defect'][k]),start+.38+k*.16,{x:[-45,0]},.9,'inOutCubic');
        break;
      case 'range':
        add(shell(q('a'),157,242,.78,'white',-18)+shell(q('b'),420,211,.86,'pale',-2)+shell(q('c'),684,232,.78,'dim',20)+
          p('M90 432 H750',ink,8)+text(420,502,'不按壳色判断是否漂白',36));
        animated(q('b'),at(i)+.3,{y:[20,-16]},1.16);
        break;
      case 'pack':
        add(packageArt(q('good'),220,246,1.05,false)+packageArt(q('bad'),615,262,.90,true)+
          group(q('details'),220,240,rr(-135,-88,270,176,21,bg,ink,8)+text(0,-34,'生产日期',32)+p('M-98 -3 H99',ink,5)+text(0,49,'保质期',32))+
          magnifier(q('seal'),223,65,.63)+
          group(q('no'),615,480,bad(0,0,acc)+label(0,53,'破损受潮不选')));
        E.set($(q('details')),-10,{opacity:0});
        appear(q('details'),at(i+2)+.10,{opacity:[0,1],scale:[.72,1]},.65);
        animated(q('seal'),at(i+1)+.15,{x:[0,-25],y:[0,100]},.92,'inOutCubic');
        appear(q('no'),at(j)+.10,{opacity:[0,1],scale:[.6,1]},.55);
        break;
      case 'label':
        add(rr(75,34,690,480,26,bg,ink,9)+text(420,100,'配料表',43)+p('M108 135 H730 M108 177 H654',ink,7)+
          p('M108 211 H732',ink,5)+text(420,271,'营养成分表',42)+text(190,323,'项目',30)+text(615,323,'每100克',30)+
          rr(115,350,610,74,11,C.deep,ink,5)+text(210,398,'钠',37)+text(614,398,'比较数值',33)+
          group(q('em'),420,385,rr(-313,-42,626,84,16,'none',acc,9))+
          text(420,477,'看每百克 不比口味名',31));
        appear(q('em'),at(i+1)+.06,{opacity:[0,1],scale:[.94,1]},.65);
        break;
      case 'quality':
        add(group(q('odor'),204,204,p('M-85 -37 C-38 -96 -5 -62 -2 -17 C1 14 28 26 44 52 C18 64 -9 67 -23 48 C-39 112 -89 67 -86 23',ink,11)+p('M51 -82 Q78 -116 90 -83 M51 -25 Q80 -55 102 -17',ink,8)+badge(0,196,'明显异味'))+
          group(q('mold'),610,208,bare(q('bare'),0,0,.8)+dot(-37,-15,16,C.light,ink,6)+dot(0,-38,11,C.light,ink,6)+dot(32,25,19,C.light,ink,6)+badge(0,192,'异常霉变'))+
          group(q('shield'),420,249,p('M0 -78 L81 -39 V32 Q70 87 0 121 Q-70 87 -81 32 V-39 Z',ink,10,bg)+
          p('M-38 -3 H38 M-38 29 H38 M-31 57 L31 -31',acc,10))+text(420,512,'感官不能替代检测',39));
        appear(q('shield'),at(i+2)+.08,{opacity:[0,1],scale:[.75,1]},.75);
        break;
      case 'checklist':
        // K.share below takes over for a stable screenshot (subtitles automatically hidden).
        add(shell(q('proof'),420,270,1.1,'white',-12));
        break;
      case 'choice':
        add(shell(q('shell'),210,235,.89,'white',-11)+bare(q('kernel'),628,248,1.04)+
          badge(210,484,'带壳')+badge(628,484,'果仁')+
          text(420,251,'或',47));
        animated(q('kernel'),start+.12,{x:[-36,0]},.75);
        break;
      default: throw Error('Unknown visual: '+sc.id);
    }
  });
  K.share(sec(shareStart),sec(afterShare-.34),{
    hook:'别只看白壳',
    line:'白壳不是品质或安全的证明',
    motif(g,box,C){
      const [x0,y0,x1,y1]=box, W=x1-x0,H=y1-y0;
      const items=[['渠道·包装','正规来源与封口完好'],['日期·配料','看标签和保质期'],['每百克钠','比较数值 异常果仁别吃']];
      g.textBaseline='middle'; g.lineCap='round';g.lineJoin='round';
      items.forEach(([headline,sub],i)=>{
        const y=y0+H*(.16+i*.32);
        g.strokeStyle=C.ink;g.lineWidth=3;g.beginPath();g.moveTo(x0+12,y+H*.13);g.lineTo(x1-15,y+H*.13);g.stroke();
        g.strokeStyle=C.acc;g.lineWidth=9;g.beginPath();g.moveTo(x0+31,y-4);g.lineTo(x0+48,y+13);g.lineTo(x0+77,y-21);g.stroke();
        g.fillStyle=C.ink;g.font='900 42px Noto Sans CJK SC';g.fillText(headline,x0+104,y-17);
        g.font='700 30px Noto Sans CJK SC';g.fillText(sub,x0+104,y+38);
      });
    }
  });
  K.end(sec(V.dur+.04),{line:'买开心果 先看包装和配料',sources:'主要来源：USDA AMS · UC IPM · 湖南省市场监督管理局'});
  K.done();
};
