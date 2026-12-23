// 造个明白 · 第 5 期 · 冻梨是怎么做的 · mustard (梨皮的黄) · ink = black line art and the black frozen pear, accent red = the one reacting / hot thing on screen · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'mustard', name: '造个明白', dur: BUILD.dur || 170, vo: window.VO, amp });
  const C = K.C, to = E.to, set = E.set, $ = K.$;
  const s = (i, d = 0) => K.vo(i).s + d, e = (i, d = 0) => K.vo(i).e + d;
  const S = K.S, EE = K.E;
  const INK = C.ink, ACC = C.acc, BG = C.bg, SW = 11;
  const svg = (h) => K.svg.insertAdjacentHTML('beforeend', h);
  const T = (x, y, t, fs = 36, o = {}) => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="${o.w || 700}" fill="${o.col || INK}" text-anchor="${o.a || 'middle'}" font-family="${o.num ? 'Inter Display, Inter, ' : ''}Noto Sans CJK SC">${t}</text>`;
  const P = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.col || INK}" stroke-width="${o.w || SW}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.draw ? ' pathLength="1"' : ''}${o.id ? ` id="${o.id}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
  const G = (id, x, y, inner, extra = '') => `<g id="${id}" data-bt="translate(${x} ${y})" transform="translate(${x} ${y})"${extra}>${inner}</g>`;
  const hide = (id) => set($(id), -10, { opacity: 0 });
  const show = (id, t, d = 0.3) => to($(id), t, d, { opacity: [0, 1] }, 'outCubic');
  const fade = (id, t, d = 0.3) => to($(id), t, d, { opacity: 0 }, 'linear');
  const pop = (id, t) => { const el = $(id); if (el.dataset.bt) to(el, t, 0.35, { opacity: [0, 1], scale: [0.6, 1] }, 'outBack'); else to(el, t, 0.35, { opacity: [0, 1], y: [24, 0] }, 'outBackSoft'); };
  const drawIn = (id, t, d = 0.8) => { set($(id), -10, { draw: 0 }); to($(id), t, d, { draw: [0, 1] }, 'outCubic'); };
  const region = (id, spans) => { const el = $(id); set(el, -10, { opacity: 0 }); for (const [a, b] of spans) { to(el, a, 0.3, { opacity: [0, 1] }, 'linear'); if (b != null) to(el, b, 0.3, { opacity: 0 }, 'linear'); } };
  const SAYS = [];
  const say = (id, kin, kout, lines, o) => SAYS.push([id, kin, kout, lines, o]);
  const flushSay = () => { SAYS.sort((a, b) => a[1].s - b[1].s); SAYS.forEach((x, i) => { const nx = SAYS[i + 1]; if (nx && x[2].s > nx[1].s - 0.45) x[2] = { s: +(nx[1].s - 0.45).toFixed(3) }; K.say(...x); }); };
  const rng = E.rng(20261222);
  const R = (a, b) => a + (b - a) * rng();
  const f1 = (v) => v.toFixed(1);

  // ---- a pear centred at 0,0 (bulb centre a little below), width w. o.fill = BG (fresh) or INK (frozen black); o.sx/o.sy reshape (round / pointed)
  const pearD = (w) => { const u = (x, y) => `${f1(x * w)} ${f1(y * w)}`; return `M${u(0, -0.62)} C${u(0.17, -0.62)} ${u(0.19, -0.36)} ${u(0.23, -0.2)} C${u(0.29, -0.02)} ${u(0.5, 0.1)} ${u(0.5, 0.36)} C${u(0.5, 0.63)} ${u(0.28, 0.73)} ${u(0, 0.73)} C${u(-0.28, 0.73)} ${u(-0.5, 0.63)} ${u(-0.5, 0.36)} C${u(-0.5, 0.1)} ${u(-0.29, -0.02)} ${u(-0.23, -0.2)} C${u(-0.19, -0.36)} ${u(-0.17, -0.62)} ${u(0, -0.62)} Z`; };
  const pear = (w, o = {}) => {
    const sw = o.sw || Math.max(5, Math.min(SW, w * 0.035));
    const body = `<path d="${pearD(w)}" fill="${o.fill || BG}" stroke="${INK}" stroke-width="${f1(sw)}" stroke-linejoin="round"/>`;
    const stem = `<path d="M0 ${f1(-0.6 * w)} q${f1(0.02 * w)} ${f1(-0.12 * w)} ${f1(0.09 * w)} ${f1(-0.19 * w)}" fill="none" stroke="${INK}" stroke-width="${f1(sw)}" stroke-linecap="round"/>`;
    const leaf = o.leaf === false ? '' : `<path d="M${f1(0.04 * w)} ${f1(-0.7 * w)} q${f1(0.2 * w)} ${f1(-0.14 * w)} ${f1(0.3 * w)} ${f1(-0.02 * w)} q${f1(-0.16 * w)} ${f1(0.12 * w)} ${f1(-0.3 * w)} ${f1(0.02 * w)} Z" fill="${o.fill === INK ? INK : BG}" stroke="${INK}" stroke-width="${f1(sw * 0.8)}" stroke-linejoin="round"/>`;
    const shine = o.fill === INK && o.shine !== false ? `<path d="M${f1(-0.3 * w)} ${f1(0.42 * w)} q${f1(-0.02 * w)} ${f1(-0.2 * w)} ${f1(0.1 * w)} ${f1(-0.3 * w)}" fill="none" stroke="${BG}" stroke-width="${f1(sw * 0.8)}" stroke-linecap="round"/>` : '';
    const inner = body + stem + leaf + shine + (o.extra || '');
    return o.sx || o.sy ? `<g transform="scale(${o.sx || 1} ${o.sy || 1})">${inner}</g>` : inner;
  };
  // a pear cut in half: thick black skin, pale flesh, a small core
  const halfPear = (w) => `<path d="${pearD(w)}" fill="${BG}" stroke="${INK}" stroke-width="${f1(w * 0.07)}" stroke-linejoin="round"/>
    <path d="M${f1(-0.07 * w)} ${f1(0.2 * w)} q${f1(0.07 * w)} ${f1(-0.14 * w)} ${f1(0.14 * w)} 0 q${f1(-0.07 * w)} ${f1(0.14 * w)} ${f1(-0.14 * w)} 0 Z" fill="none" stroke="${INK}" stroke-width="7"/>
    <path d="M0 ${f1(-0.6 * w)} q${f1(0.02 * w)} ${f1(-0.12 * w)} ${f1(0.09 * w)} ${f1(-0.19 * w)}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  const flake = (r, w = 8, col = INK) => [0, 60, 120].map((a) => `<g transform="rotate(${a})">${P(`M0 ${-r} V${r} M${-r * 0.28} ${-r * 0.72} L0 ${-r * 0.48} L${r * 0.28} ${-r * 0.72} M${-r * 0.28} ${r * 0.72} L0 ${r * 0.48} L${r * 0.28} ${r * 0.72}`, { w, col })}</g>`).join('');
  const drop = (sc = 1, col = INK, fill = 'none') => `<path d="M0 ${-40 * sc} C${-22 * sc} ${-8 * sc} ${-28 * sc} ${6 * sc} ${-28 * sc} ${16 * sc} a${28 * sc} ${28 * sc} 0 0 0 ${56 * sc} 0 C${28 * sc} ${6 * sc} ${22 * sc} ${-8 * sc} 0 ${-40 * sc} Z" fill="${fill}" stroke="${col}" stroke-width="8"/>`;
  const hexa = (r, w = 9, col = INK) => `<path d="${Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${i ? 'L' : 'M'}${f1(Math.cos(a) * r)} ${f1(Math.sin(a) * r)}`; }).join(' ')} Z" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const check = (r = 44) => `<circle r="${r}" fill="${ACC}"/>${P(`M${-r * 0.43} ${r * 0.04} L${-r * 0.13} ${r * 0.34} L${r * 0.47} ${-r * 0.34}`, { w: 10, col: BG })}`;
  const cross = (r = 40) => P(`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`, { w: 12 });
  const thermo = (h = 300) => `<rect x="-26" y="${-h / 2}" width="52" height="${h}" rx="26" fill="${BG}" stroke="${INK}" stroke-width="10"/><circle cy="${h / 2 + 20}" r="46" fill="${INK}"/>`;
  const basin = (w = 520) => `<path d="M${-w / 2} -40 L${-w / 2 + 40} 190 Q${-w / 2 + 46} 220 ${-w / 2 + 80} 220 H${w / 2 - 80} Q${w / 2 - 46} 220 ${w / 2 - 40} 190 L${w / 2} -40" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${P(`M${-w / 2 + 14} 10 ${Array.from({ length: Math.round((w - 28) / 60) }, () => 'q15 -14 30 0 t30 0').join(' ')}`, { w: 8 })}`;
  const cells = (cx, cy, id, sz = 170) => Array.from({ length: 9 }, (_, i) => `<rect id="${id}${i}" x="${cx - 1.5 * (sz + 10) + 5 + (i % 3) * (sz + 10)}" y="${cy - 1.5 * (sz + 10) + 5 + Math.floor(i / 3) * (sz + 10)}" width="${sz}" height="${sz}" rx="40" fill="none" stroke="${INK}" stroke-width="9"/>`).join('');

  // ============ A · hook: a black frozen pear, close up ============
  svg(`<g id="rA">
    <ellipse cx="600" cy="690" rx="300" ry="70" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    ${G('pA', 600, 430, pear(440, { fill: INK }))}
    ${G('snA', 1120, 260, flake(60, 9))}
    ${G('okA', 880, 170, check(46))}</g>`);
  const c0 = K.char('c0', 1000, 640, 52);
  region('rA', [[-1, e(3, 0.2)]]); fade('c0', s(2, 0.2));
  hide('snA'); hide('okA');
  K.cut(0, [260, 80, 1000, 780], 'right');
  to($('pA'), 0.1, 0.6, { scale: [0.9, 1] }, 'outBack');
  say('a0', S(0), EE(0, 0.3), [{ t: '黑成这样', size: 'L' }, { t: '还能吃吗？', size: 'M', col: 'sub' }], { stagger: 0.9 });
  c0.face(S(0, 0.6), 'worried').emo(S(0, 0.8), 'q', 2.2);
  K.cam(S(1), S(1, 0.9), [260, 40, 1300, 780], 'right');
  pop('okA', s(1, 0.2)); K.cue(K.k(s(1, 0.2)), 'pop', 0.5); c0.face(S(1, 0.3), 'surprised');
  pop('snA', s(1, 1.6)); E.onFrame((t) => { $('snA').setAttribute('transform', `translate(1120 260) rotate(${f1(Math.max(0, t - s(1, 1.6)) * 40)})`); });
  say('a1', S(1), EE(1, -0.05), [{ t: '能 不是坏了', size: 'L' }, { t: '是冬天冻黑的', size: 'M', col: 'acc' }], { stagger: 1.0 });
  say('a2', S(2), EE(2, 0.6), [{ t: '造个明白', size: 'XL' }, { t: '第 5 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  say('a3', S(3), EE(3, 0.3), [{ t: '黑乎乎的冻梨', size: 'M' }, { t: '怎么来的？', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · 01 选梨: three needs, then three kinds ============
  const BX = 2050, BY = 470;
  svg(`<g id="rB">
    <g id="ndB">
      ${G('nb1', BX - 260, BY - 120, flake(56, 9) + T(0, 130, '抗寒', 44, { w: 900 }))}
      ${G('nb2', BX, BY - 120, `<rect x="-60" y="-56" width="120" height="112" rx="14" fill="none" stroke="${INK}" stroke-width="9"/>${P('M-60 -20 H60 M-30 -76 V-40 M30 -76 V-40', { w: 9 })}${T(0, 40, '10', 44, { w: 900, num: 1 })}${T(0, 130, '晚熟', 44, { w: 900 })}`)}
      ${G('nb3', BX + 260, BY - 120, pear(120) + T(0, 130, '摘下还熟', 44, { w: 900 }))}</g>
    <g id="kdB">
      ${G('kb1', BX - 280, BY + 240, pear(200, { sx: 1.12, sy: 0.92 }) + T(0, 200, '花盖梨', 44, { w: 900 }))}
      ${G('kb2', BX, BY + 230, pear(190, { sx: 0.82, sy: 1.14 }) + T(0, 210, '尖把梨', 44, { w: 900 }))}
      ${G('kb3', BX + 280, BY + 260, pear(150) + T(0, 180, '南果梨', 44, { w: 900 }))}</g></g>`);
  region('rB', [[s(4), s(7, -0.3)]]);
  ['nb1', 'nb2', 'nb3', 'kb1', 'kb2', 'kb3'].forEach(hide);
  K.chapter(S(4), 1, 6, '选梨');
  K.cam(S(4), S(4, 1.0), [1620, 140, 2480, 860], 'right');
  say('b0', S(4), S(5, 0.3), [{ t: '第一步', size: 'M' }, { t: '选梨', size: 'L' }], { stagger: 0.4 });
  ['nb1', 'nb2', 'nb3'].forEach((id, i) => { pop(id, s(5, 0.5 + i * 0.9)); K.cue(K.k(s(5, 0.5 + i * 0.9)), 'pop', 0.4); });
  say('b1', S(5), EE(5, 0.3), [{ t: '不是什么梨都行', size: 'M', col: 'sub' }, { t: '抗寒 晚熟', size: 'L' }], { stagger: 1.2 });
  K.cam(S(6), S(6, 0.9), [1620, 260, 2480, 980], 'right');
  ['kb1', 'kb2', 'kb3'].forEach((id, i) => { pop(id, s(6, 0.3 + i * 0.7)); K.cue(K.k(s(6, 0.3 + i * 0.7)), 'tick', 0.5); });
  say('b2', S(6), EE(6, 0.4), [{ t: '常见的冻梨', size: 'M', col: 'sub' }, { t: '花盖 尖把 南果', size: 'L' }], { stagger: 0.8 });

  // ============ C · 02 放一放 (后熟): a cool shed, the pear softens ============
  const CX = 3450, CY = 480;
  svg(`<g id="rC">
    ${P(`M${CX - 300} ${CY + 240} V${CY - 80} L${CX} ${CY - 280} L${CX + 300} ${CY - 80} V${CY + 240} Z`, { w: SW })}
    ${P(`M${CX + 120} ${CY - 20} h110 M${CX + 120} ${CY + 20} h110 M${CX + 120} ${CY + 60} h110`, { w: 8 })}
    ${G('pC', CX - 70, CY + 110, pear(220))}
    ${G('clkC', CX + 175, CY - 160 + 0, `<circle r="44" fill="${BG}" stroke="${INK}" stroke-width="9"/><path id="clkCh" d="M0 0 V-28" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`)}
    <g id="sfC">${T(CX + 400, CY + 60, '硬', 64, { w: 900, a: 'start' })}${P(`M${CX + 400} ${CY + 110} h70 m-20 -18 l20 18 l-20 18`, { w: 8 })}${T(CX + 400, CY + 210, '软糯', 64, { w: 900, a: 'start' })}</g></g>`);
  region('rC', [[s(7), s(9, -0.3)]]);
  ['clkC', 'sfC'].forEach(hide);
  K.chapter(S(7), 2, 6, '放一放');
  K.cam(S(7), S(7, 1.0), [3040, 140, 3900, 820], 'right');
  say('c0', S(7), S(8, 0.3), [{ t: '第二步', size: 'M' }, { t: '放一放', size: 'L' }], { stagger: 0.4 });
  pop('clkC', s(8, 0.4));
  E.onFrame((t) => { $('clkCh').setAttribute('transform', `rotate(${f1(Math.max(0, t - s(8, 0.4)) * 200)})`); });
  K.cam(S(8, 1.8), S(8, 2.6), [3040, 140, 3980, 820], 'right');
  show('sfC', s(8, 2.6)); K.cue(K.k(s(8, 2.6)), 'tick', 0.4);
  to($('pC'), s(8, 2.8), 0.35, { sy: [1, 0.85], sx: [1, 1.1] }, 'outCubic'); to($('pC'), s(8, 3.15), 0.5, { sy: 1, sx: 1 }, 'outBack');
  say('c1', S(8), EE(8, 0.4), [{ t: '背阴 通风的屋里', size: 'M', col: 'sub' }, { t: '让梨接着熟', size: 'L' }, { t: '果肉变软糯', size: 'M', col: 'sub' }], { stagger: 1.1 });

  // ============ D · 03 冻: -20℃ outside, pears outdoors / under snow ============
  const DX = 4900, DY = 470;
  svg(`<g id="rD">
    <g id="thD">${G('tmD', DX - 280, DY - 30, thermo(320))}<rect id="mcD" x="${DX - 280 - 14}" y="${DY - 30 - 110}" width="28" height="290" rx="14" fill="${INK}"/>
      ${T(DX - 120, DY - 40, '-20℃', 96, { w: 900, num: 1, a: 'start' })}${T(DX - 120, DY + 40, '往下', 52, { w: 900, a: 'start' })}</g>
    <g id="snD">
      ${P(`M${DX - 360} ${DY + 260} H${DX + 380}`, { w: 9 })}
      ${[0, 1, 2].map((i) => G('pd' + i, DX - 200 + i * 200, DY + 180, pear(140))).join('')}
      <path id="mdD" d="M${DX - 340} ${DY + 260} Q${DX - 300} ${DY + 60} ${DX - 100} ${DY + 70} Q${DX + 10} ${DY + 20} ${DX + 140} ${DY + 70} Q${DX + 330} ${DY + 70} ${DX + 360} ${DY + 260} Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
      ${T(DX, DY + 360, '一冻好几天', 48, { w: 900 })}</g>
    <g id="flD">${Array.from({ length: 10 }, (_, i) => G('fd' + i, DX - 340 + i * 76, DY - 260, flake(20, 6))).join('')}</g></g>`);
  region('rD', [[s(9), s(12, -0.3)]]);
  ['snD', 'flD', 'mdD'].forEach(hide);
  K.chapter(S(9), 3, 6, '冻');
  K.cam(S(9), S(9, 1.0), [4500, 120, 5360, 800], 'right');
  say('d0', S(9), S(10, 0.2), [{ t: '第三步', size: 'M' }, { t: '冻', size: 'L' }], { stagger: 0.4 });
  // the mercury drops: shrink from the top (scale y about the bulb)
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(10, 0.3)) / 1.6)), ev = 1 - Math.pow(1 - u, 3); const h = 290 - ev * 210; const el = $('mcD'); el.setAttribute('y', f1(DY - 30 + 180 - h)); el.setAttribute('height', f1(h)); });
  K.cue(K.k(s(10, 0.4)), 'whoosh_down', 0.5);
  say('d1', S(10), EE(10, 0.3), [{ t: '东北屋外', size: 'M', col: 'sub' }, { t: '-20℃ 往下', size: 'L', num: 1 }, { t: '冷到第二年三四月', size: 'M', col: 'sub' }], { stagger: 1.0 });
  fade('thD', s(11, -0.1));
  K.cam(S(11), S(11, 0.9), [4480, 160, 5380, 900], 'right');
  show('snD', s(11, 0.1)); show('flD', s(11, 0.3));
  E.onFrame((t) => { for (let i = 0; i < 10; i++) { const u = Math.max(0, t - s(11, 0.3)); $('fd' + i).setAttribute('transform', `translate(${f1(DX - 340 + i * 76 + Math.sin(u * 1.3 + i) * 18)} ${f1(DY - 260 + ((u * 70 + i * 47) % 300))}) rotate(${f1(u * 40 + i * 20)})`); } });
  show('mdD', s(11, 2.0), 0.6); to($('mdD'), s(11, 2.0), 0.6, { y: [-60, 0] }, 'outCubic'); K.cue(K.k(s(11, 2.2)), 'thud', 0.5);
  say('d2', S(11), EE(11, 0.4), [{ t: '放屋外 靠天冷冻', size: 'L' }, { t: '或者直接埋进雪里', size: 'M', col: 'sub' }], { stagger: 1.4 });

  // ============ E · 04 变黑: yellow skin goes black ============
  const EX = 6400, EY = 470;
  svg(`<g id="rE">
    ${G('pE0', EX, EY, pear(380))}
    ${G('pE', EX, EY, pear(380, { fill: INK }))}
    ${G('arE', EX + 320, EY - 40, T(0, 0, '黄', 64, { w: 900 }) + P('M-10 40 V120 m-18 -20 l18 20 l18 -20', { w: 8 }) + T(0, 200, '黑', 64, { w: 900 }))}</g>`);
  region('rE', [[s(12), s(14, 0.9)]]);
  ['pE', 'arE'].forEach(hide);
  K.chapter(S(12), 4, 6, '变黑');
  K.cam(S(12), S(12, 1.0), [5980, 80, 6860, 820], 'right');
  say('e0', S(12), S(13, 0.2), [{ t: '第四步', size: 'M' }, { t: '变黑', size: 'L' }], { stagger: 0.4 });
  show('arE', s(13, 0.3)); to($('pE'), s(13, 0.4), 2.4, { opacity: [0, 1] }, 'inOutSine'); K.cue(K.k(s(13, 0.4)), 'rise', 0.4);
  const c1 = K.char('c1', EX + 300, EY + 300, 44); hide('c1'); show('c1', s(13, 0.6)); c1.face(S(13, 1.2), 'worried').emo(S(13, 1.6), 'sweat', 1.6); fade('c1', s(14, -0.2));
  say('e1', S(13), EE(13, 0.5), [{ t: '冻着冻着', size: 'M', col: 'sub' }, { t: '黄皮变黑皮', size: 'L' }], { stagger: 1.0 });

  // ============ H · 原理: why black ============
  const RY = 1800;
  // H1: why black? (match cut: the black pear flies down into this frame)
  svg(`<g id="rH1">${G('pH', 760, RY, pear(380, { fill: INK }))}</g>`);
  region('rH1', [[s(14, -0.2), s(15, -0.3)]]);
  const c2 = K.char('c2', 1110, RY + 260, 54); hide('c2');
  K.cam(S(14, -0.1), S(14, 0.8), [340, RY - 380, 1300, RY + 360], 'right');
  K.tr.morph(S(14, -0.1), S(14, 0.8), 'pE', 'pH');
  show('c2', s(14, 0.6)); c2.face(S(14, 0.7), 'surprised').emo(S(14, 0.9), 'q', 2);
  say('h0', S(14), S(15, 0.9), [{ t: '为什么', size: 'M' }, { t: '会黑？', size: 'XL' }], { stagger: 0.5 });
  fade('c2', s(15, -0.3));
  // H2: water in cells → ice swells → cells burst
  const QX = 2100;
  svg(`<g id="rH2">
    <g id="clQ">${cells(QX, RY, 'cq')}</g>
    <g id="wdQ">${Array.from({ length: 9 }, (_, i) => G('wq' + i, QX - 180 + (i % 3) * 180, RY - 180 + Math.floor(i / 3) * 180 + 10, drop(0.9))).join('')}</g>
    <g id="icQ">${Array.from({ length: 9 }, (_, i) => G('iq' + i, QX - 180 + (i % 3) * 180, RY - 180 + Math.floor(i / 3) * 180, flake(58, 9))).join('')}</g></g>`);
  region('rH2', [[s(15, -0.2), s(17, 1.0)]]);
  ['wdQ', 'icQ'].forEach(hide);
  K.cut(S(15, -0.1), [QX - 400, RY - 380, QX + 400, RY + 400], 'right');
  show('wdQ', s(15, 0.4), 0.1); for (let i = 0; i < 9; i++) pop('wq' + i, s(15, 0.4 + i * 0.08)); K.cue(K.k(s(15, 0.5)), 'drip', 0.5);
  say('h1', S(15, 1.0), EE(15, 0.4), [{ t: '梨里的水', size: 'M' }, { t: '装在细胞里', size: 'L' }], { stagger: 0.6 });
  fade('wdQ', s(16, 0.3), 0.2); show('icQ', s(16, 0.3), 0.1); for (let i = 0; i < 9; i++) to($('iq' + i), s(16, 0.3), 1.0, { scale: [0.3, 1.1] }, 'outCubic');
  K.cue(K.k(s(16, 1.3)), 'thud', 0.5);
  E.onFrame((t) => { const torn = t > s(16, 1.3); for (let i = 0; i < 9; i++) $('cq' + i).setAttribute('stroke-dasharray', torn ? '44 28' : 'none'); });
  say('h2', S(16), EE(16, 0.3), [{ t: '一结冰 变大', size: 'M' }, { t: '把细胞撑破', size: 'L' }], { stagger: 0.8 });
  // H3: the enzyme meets the polyphenol (and air) → quinone → brown pigment
  const MX = 3500;
  svg(`<g id="rH3">
    <g id="mtH">
    ${G('enz', MX - 280, RY - 40, `<path d="M-110 -70 Q0 -160 110 -70 Q160 0 110 70 L36 18 L-36 70 Q-160 0 -110 -70 Z" fill="${INK}"/>` + T(0, 170, '多酚氧化酶', 52, { w: 900 }))}
    ${G('phn', MX + 280, RY - 40, hexa(100, 12) + `<circle r="30" fill="${INK}"/>` + T(0, 170, '多酚', 52, { w: 900 }))}
    ${G('oxy', MX, RY - 330, `<circle r="56" fill="none" stroke="${INK}" stroke-width="10"/>` + T(0, 20, 'O₂', 54, { w: 900, num: 1 }) + T(0, 120, '空气', 46, { w: 900 }))}
    ${G('spk', MX, RY - 40, `<circle r="70" fill="${ACC}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g transform="rotate(${i * 45})">${P('M0 -96 V-136', { w: 12, col: ACC })}</g>`).join('')}`)}</g>
    <g id="chn">
      ${G('m1', MX - 360, RY, hexa(84, 11) + `<circle r="24" fill="${INK}"/>` + T(0, 160, '多酚', 52, { w: 900 }))}
      ${P(`M${MX - 240} ${RY} h100 m-26 -24 l26 24 l-26 24`, { w: 11, id: 'ar1' })}
      ${G('m2', MX, RY, hexa(84, 11) + T(0, -104, 'O', 50, { w: 900, num: 1 }) + T(0, 138, 'O', 50, { w: 900, num: 1 }) + T(0, 220, '醌', 52, { w: 900 }))}
      ${P(`M${MX + 140} ${RY} h100 m-26 -24 l26 24 l-26 24`, { w: 11, id: 'ar2' })}
      ${G('m3', MX + 400, RY, `<path d="M-130 -44 Q-90 -100 -14 -58 Q58 -116 116 -44 Q160 28 86 58 Q14 100 -58 58 Q-160 58 -130 -44 Z" fill="${INK}"/>` + T(0, 160, '褐色色素', 52, { w: 900 }))}</g></g>`);
  region('rH3', [[s(17, 0.8), s(19, -0.3)]]);
  ['oxy', 'spk', 'chn', 'm1', 'm2', 'm3', 'ar1', 'ar2'].forEach(hide); hide('enz'); hide('phn');
  K.cut(S(17, 0.8), [MX - 470, RY - 440, MX + 470, RY + 200], 'right');
  pop('enz', s(17, 1.0)); pop('phn', s(17, 1.4));
  to($('enz'), s(17, 2.2), 0.8, { x: [0, 150] }, 'inOutCubic'); to($('phn'), s(17, 2.2), 0.8, { x: [0, -150] }, 'inOutCubic');
  pop('oxy', s(17, 3.0)); to($('oxy'), s(17, 3.3), 0.6, { y: [0, 230] }, 'inCubic'); fade('oxy', s(17, 3.85), 0.15);
  show('spk', s(17, 3.9), 0.15); to($('spk'), s(17, 3.9), 0.4, { scale: [0.3, 1] }, 'outBack'); K.cue(K.k(s(17, 3.9)), 'pop_big', 0.6);
  say('h3', S(17), EE(17, 0.3), [{ t: '多酚氧化酶', size: 'L' }, { t: '碰上多酚 碰上空气', size: 'M', col: 'acc' }], { stagger: 1.4 });
  fade('mtH', s(18, -0.1), 0.3);
  K.cam(S(18), S(18, 0.6), [MX - 520, RY - 300, MX + 580, RY + 320], 'right');
  show('chn', s(18, 0.2), 0.1); pop('m1', s(18, 0.3)); show('ar1', s(18, 0.9)); pop('m2', s(18, 1.1)); K.cue(K.k(s(18, 1.1)), 'tick', 0.5); show('ar2', s(18, 2.0)); pop('m3', s(18, 2.2)); K.cue(K.k(s(18, 2.2)), 'pop', 0.5);
  say('h4', S(18), EE(18, 0.3), [{ t: '多酚 → 醌', size: 'M' }, { t: '褐色色素', size: 'L' }], { stagger: 1.0 });
  // H4: cut pear: black skin, pale flesh
  const NX = 4900;
  svg(`<g id="rH4">
    ${G('hpN', NX - 80, RY + 40, halfPear(460))}
    <g id="lbN">${T(NX + 240, RY - 80, '皮：酶多 酚多', 44, { w: 900, a: 'start' })}${T(NX + 240, RY + 10, '还贴着空气', 44, { w: 900, a: 'start' })}${P(`M${NX + 230} ${RY - 95} L${NX + 120} ${RY - 40}`, { w: 8 })}
      ${T(NX + 240, RY + 200, '肉：少', 44, { w: 900, a: 'start' })}${P(`M${NX + 230} ${RY + 185} L${NX} ${RY + 170}`, { w: 8 })}</g></g>`);
  region('rH4', [[s(19, -0.2), s(20, -0.3)]]);
  hide('lbN');
  K.cut(S(19, -0.1), [NX - 400, RY - 400, NX + 560, RY + 380], 'right');
  to($('hpN'), s(19, 0.0), 0.5, { scale: [0.9, 1] }, 'outBack'); show('lbN', s(19, 1.0)); K.cue(K.k(s(19, 1.0)), 'tick', 0.5);
  say('h5', S(19), EE(19, 0.3), [{ t: '酶和多酚 皮里多', size: 'M', col: 'sub' }, { t: '皮黑 肉白', size: 'L' }], { stagger: 1.6 });
  // H5: slow — cold alone is not enough, it needs time
  const OX = 6300;
  svg(`<g id="rH5">
    ${G('snO', OX - 260, RY - 100, flake(70, 10))}${T(OX - 260, RY + 40, '冷', 56, { w: 900 })}
    ${T(OX - 80, RY - 80, '+', 80, { w: 900, num: 1 })}
    ${G('ckO', OX + 120, RY - 100, `<circle r="70" fill="none" stroke="${INK}" stroke-width="10"/><path id="ckOh" d="M0 0 V-46" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`)}${T(OX + 120, RY + 40, '时间', 56, { w: 900 })}
    <rect x="${OX - 340}" y="${RY + 140}" width="620" height="60" rx="30" fill="none" stroke="${INK}" stroke-width="9"/>
    <rect id="pbO" x="${OX - 330}" y="${RY + 150}" width="600" height="40" rx="20" fill="${INK}"/></g>`);
  region('rH5', [[s(20, -0.2), s(21, -0.3)]]);
  K.cut(S(20, -0.1), [OX - 460, RY - 360, OX + 380, RY + 340], 'right');
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(20, 0.3)) / Math.max(1, e(20) - s(20, 0.3)))); $('pbO').setAttribute('width', f1(Math.max(1, 600 * u))); $('ckOh').setAttribute('transform', `rotate(${f1(u * 720)})`); });
  say('h6', S(20), EE(20, 0.4), [{ t: '反应很慢', size: 'L' }, { t: '光冷不够 还得给够时间', size: 'M', col: 'sub' }], { stagger: 1.0 });

  // ============ I · 05 缓梨: cold water, an ice shell grows ============
  const IX = 8000, IY = 470;
  svg(`<g id="rI">
    ${G('bsI', IX, IY + 120, basin(600))}
    ${G('pI', IX, IY + 60, pear(300, { fill: INK }) + `<g id="coI">${flake(70, 10, BG)}</g>`)}
    <path id="shI" d="${pearD(360)}" transform="translate(${IX} ${IY + 54})" data-bt="translate(${IX} ${IY + 54})" fill="none" stroke="${INK}" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round"/>
    <path id="shI2" d="${pearD(372)}" transform="translate(${IX} ${IY + 52})" data-bt="translate(${IX} ${IY + 52})" fill="none" stroke="${INK}" stroke-width="14" stroke-dasharray="2 12" stroke-linecap="round"/>
    <g id="tpI">${T(IX - 120, IY - 260, '梨 低于 0℃', 54, { w: 900, a: 'end' })}${T(IX, IY + 430, '水 高于 0℃', 54, { w: 900 })}</g>
    <g id="htI">${[[-260, 60, 0], [260, 60, 180], [-230, 280, -20], [230, 280, 200], [0, 420, -90]].map(([x, y, a], i) => `<g id="ht${i}" data-bt="translate(${IX + x} ${IY + y}) rotate(${a})" transform="translate(${IX + x} ${IY + y}) rotate(${a})">${P('M-40 0 H30 m-22 -20 l22 20 l-22 20', { w: 11, col: ACC })}</g>`).join('')}</g></g>`);
  region('rI', [[s(21), s(26, 1.7)]]);
  ['pI', 'shI', 'shI2', 'tpI', 'htI'].forEach(hide);
  K.chapter(S(21), 5, 6, '缓梨');
  K.cam(S(21), S(21, 1.0), [7560, 60, 8440, 820], 'right');
  say('i0', S(21), S(22, 0.2), [{ t: '第五步', size: 'M' }, { t: '缓梨', size: 'L' }], { stagger: 0.4 });
  show('pI', s(22, 0.3), 0.1); to($('pI'), s(22, 0.3), 0.6, { y: [-420, 0] }, 'inQuad'); K.cue(K.k(s(22, 0.9)), 'drip', 0.7);
  to($('bsI'), s(22, 0.9), 0.2, { sy: [1, 0.96] }, 'outCubic'); to($('bsI'), s(22, 1.1), 0.3, { sy: 1 }, 'outBack');
  say('i1', S(22), EE(22, 0.3), [{ t: '泡进冷水', size: 'L' }, { t: '东北话叫「缓」', size: 'M', col: 'sub' }], { stagger: 0.9 });
  show('shI', s(23, 0.3), 0.8); K.cue(K.k(s(23, 0.3)), 'rise', 0.4);
  const c3 = K.char('c3', IX + 350, IY + 330, 46); hide('c3'); show('c3', s(23, 0.5)); c3.face(S(23, 0.8), 'surprised').emo(S(23, 1.0), 'ex', 1.6); fade('c3', s(24, -0.2));
  say('i2', S(23), EE(23, 0.3), [{ t: '外面结出', size: 'M' }, { t: '一层冰壳', size: 'L' }], { stagger: 0.7 });
  K.cam(S(24), S(24, 0.9), [7460, 20, 8540, 920], 'right');
  show('tpI', s(24, 0.3)); K.cue(K.k(s(24, 0.3)), 'tick', 0.5);
  say('i3', S(24), EE(24, 0.3), [{ t: '冻梨比冷水还冷', size: 'L' }, { t: '贴着的水先结冰', size: 'M', col: 'sub' }], { stagger: 1.2 });
  fade('tpI', s(25, -0.1));
  show('htI', s(25, 0.4), 0.1); for (let i = 0; i < 5; i++) pop('ht' + i, s(25, 0.4 + i * 0.12)); K.cue(K.k(s(25, 0.4)), 'whoosh_up', 0.4);
  E.onFrame((t) => { const u = Math.max(0, t - s(25, 0.6)); for (let i = 0; i < 5; i++) { const el = $('ht' + i); const b = el.dataset.bt; el.setAttribute('transform', `${b} translate(${f1(Math.sin(u * 4 + i) * 10)} 0)`); } });
  to($('coI'), s(25, 1.2), Math.max(1, e(25) - s(25, 1.2)), { scale: [1, 0.15] }, 'inOutSine');
  say('i4', S(25), EE(25, 0.3), [{ t: '结冰放热', size: 'L' }, { t: '水往里送热 从外往里化', size: 'M', col: 'sub' }], { stagger: 1.0 });
  fade('htI', s(26, -0.1)); show('shI2', s(26, 0.1), 0.6); K.cue(K.k(s(26, 0.2)), 'thud', 0.4);
  // hot water does not work: a second, smaller basin with steam; outside soft, core still hard
  svg(`<g id="rI2">
    ${G('bsH', IX + 700, IY + 160, basin(560))}
    <g id="stH">${[-250, -190, 190, 250].map((x) => P(`M${IX + 700 + x} ${IY + 60} q-16 -30 0 -60 t0 -60`, { w: 9 })).join('')}</g>
    ${G('pHh', IX + 700, IY + 100, pear(280, { fill: INK, shine: false }) + `<g>${flake(60, 10, BG)}</g>`)}
    ${G('xH', IX + 1000, IY - 160, cross(40))}</g>`);
  region('rI2', [[s(26, 1.8), s(27, -0.3)]]);
  hide('xH');
  K.cam(S(26, 1.6), S(26, 2.4), [IX + 260, -40, IX + 1140, 780], 'right');
  pop('xH', s(26, 3.2)); K.cue(K.k(s(26, 3.2)), 'thud', 0.5);
  say('i5', S(26), EE(26, 0.4), [{ t: '冰壳厚了 差不多缓好', size: 'M', col: 'sub' }, { t: '热水反而不行', size: 'L' }, { t: '外面化了 里面还硬', size: 'M', col: 'sub' }], { stagger: 1.4 });

  // ============ J · 06 开吃 ============
  const JX = 9900, JY = 470;
  svg(`<g id="rJ">
    <g id="shJ">${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => G('sj' + i, JX + a * 120, JY + b * 150, P(`M${-a * 20} ${-60} Q${a * 70} ${-30} ${a * 40} ${60}`, { w: 22 }))).join('')}</g>
    ${G('pJ', JX, JY + 40, pear(320, { fill: INK }))}
    ${G('stJ', JX + 30, JY - 230, `<rect x="-14" y="-110" width="28" height="220" rx="10" fill="${BG}" stroke="${INK}" stroke-width="9"/>`)}
    ${G('dpJ', JX - 210, JY - 40, drop(0.9))}</g>`);
  region('rJ', [[s(27), s(29, -0.3)]]);
  ['stJ', 'dpJ'].forEach(hide);
  K.chapter(S(27), 6, 6, '开吃');
  K.cam(S(27), S(27, 1.0), [9480, 60, 10340, 820], 'right');
  say('j0', S(27), S(28, 0.2), [{ t: '第六步', size: 'M' }, { t: '开吃', size: 'L' }], { stagger: 0.4 });
  K.cue(K.k(s(28, 0.2)), 'tick', 0.7);
  for (let i = 0; i < 4; i++) { const a = [-1, 1, -1, 1][i], b = [-1, -1, 1, 1][i]; to($('sj' + i), s(28, 0.2), 0.7, { x: [0, a * 160], y: [0, b * 100], rotate: [0, a * 40], opacity: [1, 0] }, 'outCubic'); }
  pop('stJ', s(28, 1.6)); to($('stJ'), s(28, 1.6), 0.5, { y: [-80, 0] }, 'outCubic'); K.cue(K.k(s(28, 1.8)), 'pop', 0.5);
  pop('dpJ', s(28, 2.4));
  const c4 = K.char('c4', JX + 330, JY + 300, 50); hide('c4'); show('c4', s(28, 0.6)); c4.face(S(28, 1.8), 'happy').emo(S(28, 2.2), 'heart', 2);
  say('j1', S(28), EE(28, 0.5), [{ t: '敲开冰壳 皮一撕就下', size: 'M', col: 'sub' }, { t: '吸着吃', size: 'L' }], { stagger: 1.6 });

  // ============ K · sweeter? total sugar is the same ============
  const KX = 7600;
  svg(`<g id="rK1">
    ${G('pK0', KX - 200, RY, pear(260))}${G('pK1', KX + 200, RY, pear(260, { fill: INK }))}
    ${T(KX - 200, RY + 260, '鲜梨', 46, { w: 900 })}${T(KX + 200, RY + 260, '冻梨', 46, { w: 900 })}</g>`);
  region('rK1', [[s(29, -0.2), s(30, -0.3)]]);
  const c5 = K.char('c5', KX, RY - 260, 46); hide('c5');
  K.cut(S(29, -0.1), [KX - 440, RY - 400, KX + 440, RY + 360], 'right');
  show('c5', s(29, 0.3)); c5.face(S(29, 0.4), 'surprised').emo(S(29, 0.6), 'q', 2);
  fade('c4', s(29, -0.3));
  say('k0', S(29), EE(29, 0.3), [{ t: '冻梨', size: 'M' }, { t: '更甜？', size: 'XL' }], { stagger: 0.5 });
  // equal bars
  const LX = 8900;
  svg(`<g id="rK2">
    ${P(`M${LX - 300} ${RY + 200} H${LX + 300}`, { w: 9 })}
    <rect id="bk0" x="${LX - 220}" y="${RY - 140}" width="150" height="340" rx="14" fill="none" stroke="${INK}" stroke-width="10"/>
    <rect id="bk1" x="${LX + 70}" y="${RY - 136}" width="150" height="336" rx="14" fill="${INK}"/>
    ${T(LX - 145, RY + 270, '冻前', 46, { w: 900 })}${T(LX + 145, RY + 270, '冻后', 46, { w: 900 })}
    ${G('eqK', LX, RY - 230, T(0, 20, '≈', 90, { w: 900, num: 1 }))}</g>`);
  region('rK2', [[s(30, -0.2), s(31, -0.3)]]);
  hide('eqK');
  K.cut(S(30, -0.1), [LX - 420, RY - 380, LX + 420, RY + 340], 'right');
  E.onFrame((t) => { [['bk0', 0.4, 340], ['bk1', 0.8, 336]].forEach(([id, d, H]) => { const u = Math.min(1, Math.max(0, (t - s(30, d)) / 0.7)), ev = 1 - Math.pow(1 - u, 3), h = Math.max(1, H * ev); $(id).setAttribute('y', f1(RY + 200 - h)); $(id).setAttribute('height', f1(h)); }); }); pop('eqK', s(30, 1.8)); K.cue(K.k(s(30, 1.8)), 'tick', 0.5);
  fade('c5', s(30, -0.3));
  say('k1', S(30), EE(30, 0.3), [{ t: '有研究测过', size: 'M', col: 'sub' }, { t: '总糖差不多', size: 'L' }], { stagger: 0.8 });
  // colder → sweeter fructose
  const FX = 10200;
  svg(`<g id="rK3">
    ${G('tmF', FX - 200, RY - 20, thermo(280))}${P(`M${FX - 110} ${RY - 120} V${RY + 60} m-22 -22 l22 22 l22 -22`, { w: 10 })}
    ${T(FX - 200, RY + 250, '越凉', 50, { w: 900 })}
    ${G('swF', FX + 170, RY - 20, T(0, 30, '甜', 150, { w: 900 }) + P('M110 60 V-100 m-24 24 l24 -24 l24 24', { w: 12, col: ACC }))}
    ${T(FX + 170, RY + 250, '果糖', 50, { w: 900 })}</g>`);
  region('rK3', [[s(31, -0.2), s(32, -0.3)]]);
  hide('swF');
  K.cut(S(31, -0.1), [FX - 420, RY - 380, FX + 420, RY + 340], 'right');
  pop('swF', s(31, 1.8)); K.cue(K.k(s(31, 1.8)), 'pop', 0.5);
  say('k2', S(31), EE(31, 0.3), [{ t: '一是冰着吃', size: 'M', col: 'sub' }, { t: '果糖越凉越甜', size: 'L' }], { stagger: 1.0 });
  // broken cells release juice
  const UX = 11500;
  svg(`<g id="rK4">
    <g>${cells(UX, RY - 40, 'cu', 150)}</g>
    <g id="juK">${[0, 1, 2, 3, 4].map((i) => G('ju' + i, UX - 200 + i * 100, RY + 260, drop(0.8, INK, INK))).join('')}</g></g>`);
  region('rK4', [[s(32, -0.2), s(33, -0.3)]]);
  hide('juK');
  for (let i = 0; i < 9; i++) $('cu' + i).setAttribute('stroke-dasharray', '40 26');
  K.cut(S(32, -0.1), [UX - 420, RY - 380, UX + 420, RY + 400], 'right');
  show('juK', s(32, 0.4), 0.1); [0, 1, 2, 3, 4].forEach((i) => to($('ju' + i), s(32, 0.4 + i * 0.15), 1.0, { opacity: [1, 0], y: [-200, 100] }, 'inQuad')); K.cue(K.k(s(32, 0.6)), 'drip', 0.6);
  say('k3', S(32), EE(32, 0.4), [{ t: '二是细胞破了', size: 'M', col: 'sub' }, { t: '汁水都放出来', size: 'L' }], { stagger: 0.9 });

  // ============ L · conclusion ============
  const ZX = 12900;
  svg(`<g id="rL">${G('pZ', ZX, RY, pear(440, { fill: INK }))}</g>`);
  region('rL', [[s(33, -0.2), null]]);
  K.cut(S(33, -0.1), [ZX - 380, RY - 460, ZX + 380, RY + 320], 'right');
  const c6 = K.char('c6', ZX + 300, RY + 240, 50); hide('c6'); show('c6', s(33, 0.2)); c6.face(S(33, 1.0), 'relieved').emo(S(33, 1.2), 'spark', 2);
  say('l0', S(33), EE(33, 0.6), [{ t: '不是坏了', size: 'M', col: 'sub' }, { t: '是氧化了', size: 'XL', col: 'acc' }], { stagger: 1.2 });
  K.tr.dot(EE(33, 0.3), EE(33, 0.7), [ZX, RY]);
  K.share(EE(33, 0.7), S(34, 0.4), {
    hook: '是氧化了', line: '梨冻黑了，不是坏了，是皮里的多酚氧化了', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = Math.min(x1 - x0, (y1 - y0) * 0.85) * 0.62;
      const u = (x, y) => [cx + x * w, cy + y * w];
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(...u(0, -0.62));
      [[[0.17, -0.62], [0.19, -0.36], [0.23, -0.2]], [[0.29, -0.02], [0.5, 0.1], [0.5, 0.36]], [[0.5, 0.63], [0.28, 0.73], [0, 0.73]], [[-0.28, 0.73], [-0.5, 0.63], [-0.5, 0.36]], [[-0.5, 0.1], [-0.29, -0.02], [-0.23, -0.2]], [[-0.19, -0.36], [-0.17, -0.62], [0, -0.62]]].forEach(([a, b, c]) => g.bezierCurveTo(...u(...a), ...u(...b), ...u(...c)));
      g.closePath(); g.fillStyle = C.ink; g.fill(); g.strokeStyle = C.ink; g.lineWidth = Math.max(8, w * 0.035); g.stroke();
      g.beginPath(); g.moveTo(...u(0, -0.6)); g.quadraticCurveTo(...u(0.02, -0.72), ...u(0.09, -0.79)); g.stroke();
      g.strokeStyle = C.bg; g.lineWidth = Math.max(6, w * 0.028); g.beginPath(); g.moveTo(...u(-0.3, 0.42)); g.quadraticCurveTo(...u(-0.32, 0.22), ...u(-0.2, 0.12)); g.stroke();
      // the oxidation: one accent spark at the skin
      g.strokeStyle = C.acc; g.fillStyle = C.acc; g.lineWidth = Math.max(6, w * 0.025);
      const [sx, sy] = u(0.5, 0.0); g.beginPath(); g.arc(sx, sy, w * 0.05, 0, Math.PI * 2); g.fill();
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(sx + Math.cos(a) * w * 0.08, sy + Math.sin(a) * w * 0.08); g.lineTo(sx + Math.cos(a) * w * 0.13, sy + Math.sin(a) * w * 0.13); g.stroke(); }
    },
  });

  // ============ M · 用得上 ============
  const MX2 = 14400;
  svg(`<g id="rM">
    ${G('bcM', MX2 - 230, RY + 60, basin(380) + `<g transform="translate(0 -150)">${flake(40, 8)}</g>` + T(0, 300, '冷水', 48, { w: 900 }))}
    ${G('okM', MX2 - 230, RY - 230, check(44))}
    ${G('bhM', MX2 + 230, RY + 60, basin(380) + [-60, 0, 60].map((x) => P(`M${x} -70 q-12 -22 0 -44 t0 -44`, { w: 8 })).join('') + T(0, 300, '热水', 48, { w: 900 }))}
    ${G('xM', MX2 + 230, RY - 230, cross(34))}</g>`);
  region('rM', [[s(34, -0.1), s(35, -0.3)]]);
  ['okM', 'xM', 'bhM'].forEach(hide);
  K.cut(S(34, 0.0), [MX2 - 520, RY - 380, MX2 + 520, RY + 420], 'right');
  pop('okM', s(34, 0.6)); K.cue(K.k(s(34, 0.6)), 'pop', 0.5); pop('bhM', s(34, 0.9)); pop('xM', s(34, 1.3)); K.cue(K.k(s(34, 1.3)), 'thud', 0.4);
  say('m0', S(34), EE(34, 0.3), [{ t: '冷水缓', size: 'L' }, { t: '化多少 吃多少', size: 'M', col: 'acc' }], { stagger: 0.9 });
  const NX2 = 15700;
  svg(`<g id="rN">
    ${G('bxN', NX2 - 200, RY, `<rect x="-170" y="-140" width="340" height="280" rx="18" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-170 -60 H170', { w: 9 })}<g transform="translate(0 40)">${flake(50, 9)}</g>` + T(0, 230, '冷链包装', 46, { w: 900 }))}
    ${G('cyN', NX2 + 240, RY, `<path d="M-110 -30 A110 110 0 0 1 100 -50" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M110 30 A110 110 0 0 1 -100 50" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>${P('M80 -80 L100 -50 L66 -40 M-80 80 L-100 50 L-66 40', { w: 10 })}${T(0, -10, '化', 46, { w: 900 })}${T(0, 50, '又冻', 40, { w: 900 })}` + T(0, 230, '路上反复', 46, { w: 900 }))}
    ${G('xN', NX2 + 380, RY - 160, cross(30))}</g>`);
  region('rN', [[s(35, -0.1), null]]);
  ['cyN', 'xN'].forEach(hide);
  const c7 = K.char('c7', NX2 + 60, RY + 330, 44); hide('c7');
  K.cut(S(35, 0.0), [NX2 - 460, RY - 380, NX2 + 520, RY + 420], 'right');
  pop('cyN', s(35, 1.2)); pop('xN', s(35, 2.2)); K.cue(K.k(s(35, 2.2)), 'thud', 0.4);
  show('c7', s(35, 0.3)); c7.face(S(35, 0.4), 'relieved');
  say('m1', S(35), EE(35, 0.6), [{ t: '网购', size: 'M', col: 'sub' }, { t: '看冷链包装', size: 'L' }, { t: '别化了又冻', size: 'M', col: 'sub' }], { stagger: 0.9 });

  flushSay();

  // ============ end card ============
  K.end(EE(35, 1.0), {
    line: '冷水缓梨，化多少吃多少',
    sources: '参考：科普中国《东北的冻梨到底是怎么冻出来的？》2023 · 中科院物理所 科普中国 2024 · 中国消费者报 2024-01-17 · 科技日报 2025-02-13 · 封面新闻 2024-01-10 · Wang 等 Molecules 2019 · Shallenberger, Pure Appl Chem 1978',
  });
  K.done();
};
