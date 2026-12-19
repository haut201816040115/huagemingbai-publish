// 造个明白 · 第 2 期 · 苹果糖是怎么做的 · cobalt (冷、透：玻璃) · accent coral = the candy shell / syrup · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'cobalt', name: '造个明白', dur: BUILD.dur || 150, vo: window.VO, amp });
  const C = K.C, to = E.to, set = E.set, $ = K.$;
  const s = (i, d = 0) => K.vo(i).s + d, e = (i, d = 0) => K.vo(i).e + d;
  const S = K.S, EE = K.E;
  const stag = (i, j) => K.k(s(j)) - K.k(s(i));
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
  const go = (i, box, d = 1.0, o = {}) => K.cam(S(i, o.at || 0), S(i, (o.at || 0) + d), box, o.area || 'right', o);
  const rng = E.rng(20261219);
  const R = (a, b) => a + (b - a) * rng();
  const f1 = (v) => v.toFixed(1);

  // ---- an apple seen from the side, centred at 0,0, body radius r. parts: body, stem, leaf; optional candy shell (accent) + glass shine
  const appleD = (r, k = 1) => { const q = r * k; return `M0 ${f1(-0.62 * q)} C${f1(0.35 * q)} ${f1(-0.95 * q)} ${f1(1.05 * q)} ${f1(-0.8 * q)} ${f1(1.0 * q)} ${f1(-0.05 * q)} C${f1(0.98 * q)} ${f1(0.6 * q)} ${f1(0.55 * q)} ${f1(1.0 * q)} 0 ${f1(0.86 * q)} C${f1(-0.55 * q)} ${f1(1.0 * q)} ${f1(-0.98 * q)} ${f1(0.6 * q)} ${f1(-1.0 * q)} ${f1(-0.05 * q)} C${f1(-1.05 * q)} ${f1(-0.8 * q)} ${f1(-0.35 * q)} ${f1(-0.95 * q)} 0 ${f1(-0.62 * q)} Z`; };
  const apple = (r, o = {}) => {
    const w = o.w || SW;
    let h = `<path d="${appleD(r)}" fill="${o.fill || BG}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
    h += P(`M0 ${f1(-0.6 * r)} Q${f1(0.04 * r)} ${f1(-0.85 * r)} ${f1(0.16 * r)} ${f1(-1.02 * r)}`, { w });
    if (o.leaf !== false) h += `<ellipse cx="${f1(0.42 * r)}" cy="${f1(-0.92 * r)}" rx="${f1(0.24 * r)}" ry="${f1(0.11 * r)}" transform="rotate(-24 ${f1(0.42 * r)} ${f1(-0.92 * r)})" fill="${INK}"/>`;
    return h;
  };
  const shell = (r, o = {}) => `<path${o.id ? ` id="${o.id}"` : ''} d="${appleD(r, 1.1)}" fill="none" stroke="${o.col || ACC}" stroke-width="${o.w || 18}" stroke-linejoin="round"/>`;
  const shine = (r, o = {}) => P(`M${f1(-0.66 * r)} ${f1(-0.12 * r)} Q${f1(-0.64 * r)} ${f1(-0.56 * r)} ${f1(-0.28 * r)} ${f1(-0.66 * r)}`, { w: o.w || 12, id: o.id });
  const stick = (r, len = 1.0, o = {}) => P(`M0 ${f1(0.7 * r)} V${f1((0.9 + len) * r)}`, { w: o.w || 16, id: o.id });

  // ============ A · hook: a finished apple candy, close up ============
  svg(`<g id="rA">
    ${G('apA', 600, 400, stick(220, 1.0) + apple(220) + shell(220) + shine(220) +
      `<g id="crackA">${P('M-120 -150 L-70 -90 L-110 -40 L-40 10 M-70 -90 L-10 -110', { w: 8 })}</g>`)}
    <g id="glassA">${G('paneA', 1060, 300, `<rect x="-60" y="-110" width="120" height="220" rx="10" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-34 -70 L-8 -96 M-34 -30 L22 -86', { w: 8 })}`)}</g></g>`);
  const c0 = K.char('c0', 1010, 640, 58);
  region('rA', [[-1, s(4, 0.6)]]); fade('c0', s(3, 0.4));
  hide('crackA'); hide('glassA');
  K.cut(0, [330, 120, 870, 730], 'right');                 // 0–3 s: the product, close up
  K.say('a0', S(0), EE(0, 0.5), [{ t: '像玻璃？', size: 'L' }]);
  c0.face(S(0, 0.6), 'surprised').emo(S(0, 0.7), 'q', 2.5);
  K.cam(S(1), S(1, 0.9), [300, 80, 1240, 760], 'right');
  pop('glassA', s(1, 0.4));
  show('crackA', s(1, 1.2), 0.1); drawIn('crackA', s(1, 1.2), 0.3); K.cue(K.k(s(1, 1.2)), 'tick', 0.8);
  K.say('a1', S(1), EE(1, 0.4), [{ t: '就是玻璃', size: 'L' }, { t: '糖做的', size: 'M', col: 'acc' }], { stagger: 0.6 });
  c0.face(S(1, 0.8), 'happy');
  K.say('a2', S(2), EE(2, 0.5), [{ t: '造个明白', size: 'XL' }, { t: '第 2 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  K.say('a3', S(3), EE(3, 0.3), [{ t: '一颗苹果', size: 'M' }, { t: '穿上玻璃', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · 01 去蜡 ============
  svg(`<g id="rB">
    ${G('apB', 2050, 440, apple(200) + `<path id="waxB" d="${appleD(200, 1.1)}" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/>`)}
    <g id="lblB">${T(2050, 790, '果蜡', 44, { w: 900 })}</g>
    <g id="dropB">${[[-90, -230], [10, -250], [110, -225]].map(([x, y], i) => G('db' + i, 2050 + x, 440 + y, `<path d="M0 -30 C-18 -4 -22 8 -22 16 a22 22 0 0 0 44 0 C22 8 18 -4 0 -30 Z" fill="${ACC}"/>`)).join('')}</g>
    <g id="potB">${P('M2420 360 H2800 V560 Q2800 600 2760 600 H2460 Q2420 600 2420 560 Z')}${P('M2440 420 q30 -16 60 0 t60 0 t60 0 t60 0 t60 0 t60 0', { w: 8 })}
      ${[2530, 2610, 2690].map((x, i) => P(`M${x} 330 q-20 -28 0 -56 t0 -56`, { id: 'stB' + i, w: 8, draw: 1 })).join('')}</g>
    ${G('clothB', 2050, 200, `<rect x="-90" y="-36" width="180" height="72" rx="16" fill="none" stroke="${INK}" stroke-width="9"/>${P('M-60 -12 H60 M-60 12 H40', { w: 7 })}`)}</g>`);
  region('rB', [[s(4), s(8, 0.4)]]);
  hide('waxB'); hide('lblB'); hide('dropB'); hide('potB'); hide('clothB');
  K.chapter(S(4), 1, 6, '去蜡');
  go(4, [1800, 160, 2300, 800], 1.0);
  K.say('b0', S(4), S(5, 1.0), [{ t: '第一步', size: 'M' }, { t: '去蜡', size: 'L' }], { stagger: 0.4 });
  show('waxB', s(5, 1.3), 0.6); show('lblB', s(5, 1.5));
  E.onFrame((t) => { if (t < s(5) || t > s(8)) return; $('waxB').setAttribute('stroke-dashoffset', f1(-(t - s(5)) * 30)); });
  K.say('b1', S(5, 1.3), EE(5, 0.3), [{ t: '一层果蜡', size: 'L' }, { t: '锁住水分', size: 'M', col: 'sub' }], { stagger: 0.5 });
  // sugar drops land on the wax and slide off
  fade('lblB', s(6));
  show('dropB', s(6), 0.1);
  [0, 1, 2].forEach((i) => { const t0 = s(6, 0.1 + i * 0.25); to($('db' + i), t0, 0.35, { y: [-60, 0] }, 'inQuad'); to($('db' + i), t0 + 0.5, 0.9, { x: (i - 1) * 160 + 70, y: 380 }, 'inCubic'); K.cue(K.k(t0 + 0.35), 'drip', 0.5); });
  fade('dropB', e(6, 0.2));
  K.say('b2', S(6), EE(6, 0.5), [{ t: '糖挂不牢', size: 'L', col: 'acc' }]);
  go(7, [1800, 120, 2860, 800], 1.0);
  show('potB', s(7));
  ['stB0', 'stB1', 'stB2'].forEach((id, i) => drawIn(id, s(7, 0.3 + i * 0.2), 0.9));
  to($('apB'), s(7, 0.6), 0.6, { x: [0, 560], y: [0, -60] }, 'inOutCubic');
  to($('apB'), s(7, 1.3), 0.5, { y: 60 }, 'inOutSine'); fade('waxB', s(7, 1.6), 0.4);
  to($('apB'), s(7, 2.1), 0.6, { x: 0, y: 0 }, 'inOutCubic');
  show('clothB', s(7, 2.6)); to($('clothB'), s(7, 2.7), 0.9, { x: [-140, 140] }, 'inOutSine'); fade('clothB', s(7, 3.6));
  K.say('b3', S(7), EE(7, 0.4), [{ t: '开水烫一烫', size: 'L' }, { t: '再擦干', size: 'M', col: 'sub' }], { stagger: 1.2 });

  // ============ C · 02 插签 ============
  svg(`<g id="rC">
    ${G('apC', 3500, 420, apple(200))}
    ${G('stickC', 3500, 420, stick(200, 1.1, { w: 18 }))}</g>`);
  region('rC', [[s(8, -0.2), s(10, 0.4)]]);
  K.tr.morph(S(8, 0.05), S(8, 0.9), 'apB', 'apC');
  set($('stickC'), -10, { y: 260 }); hide('stickC');
  K.chapter(S(8), 2, 6, '插签');
  K.cam(S(8), S(8, 1.0), [3240, 140, 3760, 820], 'right');
  K.say('c0', S(8), EE(8, 0.4), [{ t: '第二步', size: 'M' }, { t: '插签', size: 'L' }], { stagger: 0.4 });
  show('stickC', s(9), 0.2); to($('stickC'), s(9, 0.1), 0.7, { y: [260, 0] }, 'outBack'); K.cue(K.k(s(9, 0.5)), 'thud', 0.5);
  to($('apC'), s(9, 0.6), 0.12, { sy: [1, 0.94] }, 'outCubic'); to($('apC'), s(9, 0.72), 0.4, { sy: 1 }, 'outBack');
  K.say('c1', S(9), EE(9, 0.6), [{ t: '竹签', size: 'L' }, { t: '当把手', size: 'M', col: 'sub' }], { stagger: 0.5 });

  // ============ D · 03 熬糖  + E · 04 调色 ============
  // pot of syrup on a burner, a thermometer beside it (tube fill rises), bubbles
  svg(`<g id="rD">
    <g id="potD">${P('M4760 360 H5260 V600 Q5260 650 5210 650 H4810 Q4760 650 4760 600 Z')}${P('M4720 360 H5300', { w: SW })}
      <path id="syrD" d="M4778 420 H5242 V600 Q5242 632 5210 632 H4810 Q4778 632 4778 600 Z" fill="${INK}" opacity=".18"/>
      ${P('M4800 700 l30 -24 l30 24 l30 -24 l30 24 M5100 700 l30 -24 l30 24 l30 -24 l30 24', { w: 9, id: 'fireD' })}</g>
    <g id="bubD">${Array.from({ length: 12 }, (_, i) => `<circle id="bb${i}" r="${f1(R(8, 16))}" fill="none" stroke="${INK}" stroke-width="5"/>`).join('')}</g>
    <g id="therD"><rect x="5420" y="160" width="70" height="460" rx="35" fill="none" stroke="${INK}" stroke-width="${SW}"/><circle cx="5455" cy="650" r="58" fill="${INK}"/>
      ${G('therFill', 5455, 640, `<rect x="-17" y="-460" width="34" height="460" rx="12" fill="${INK}"/>`)}
      ${[0, 1, 2, 3].map((i) => P(`M5500 ${600 - i * 140} h28`, { w: 7 })).join('')}
      <g id="tick100">${T(5600, 476, '100', 40, { num: 1, w: 900, a: 'start' })}</g><g id="tick150">${T(5600, 196, '150', 40, { num: 1, w: 900, a: 'start' })}</g></g>
    <g id="dropE">${G('dyeE', 5010, 160, `<path d="M0 -44 C-26 -6 -32 12 -32 24 a32 32 0 0 0 64 0 C32 12 26 -6 0 -44 Z" fill="${ACC}"/>`)}</g></g>`);
  const syr = $('syrD'), fill = $('therFill');
  set(fill, -10, { sy: 0.12 });
  region('rD', [[s(10), s(19, 0.6)]]);
  hide('therD'); hide('bubD'); hide('dropE'); hide('tick100'); hide('tick150');
  K.chapter(S(10), 3, 6, '熬糖');
  K.cam(S(10), S(10, 1.1), [4700, 260, 5320, 760], 'right');
  K.say('d0', S(10), EE(10, 0.3), [{ t: '第三步 熬糖', size: 'M' }, { t: '最关键', size: 'L', col: 'acc' }], { stagger: 0.5 });
  K.say('d1', S(11), EE(11, 0.4), [{ t: '白砂糖', size: 'L' }, { t: '加一点水', size: 'M', col: 'sub' }], { stagger: 0.5 });
  // bubbles rise from s11 on; syrup level drops a little as water boils off (s12)
  const bubs = Array.from({ length: 12 }, (_, i) => [4820 + (i * 37) % 400, (i * 0.137) % 1]);
  E.onFrame((t) => {
    const on = t > s(11, 0.4) && t < s(19), hot = Math.min(1, Math.max(0, (t - s(12)) / (e(14) - s(12))));
    bubs.forEach(([x, ph], i) => {
      const el = $('bb' + i); if (!on) { el.setAttribute('opacity', 0); return; }
      const u = ((t - s(11)) * (0.5 + hot * 0.9) + ph) % 1; el.setAttribute('cx', f1(x + Math.sin(u * 9 + i) * 8)); el.setAttribute('cy', f1(620 - u * (200 - hot * 30)));
      el.setAttribute('opacity', (Math.sin(u * Math.PI) * 0.9).toFixed(2));
    });
  });
  show('bubD', s(11, 0.4));
  go(12, [4700, 140, 5700, 760], 1.0);
  show('therD', s(12, 0.2)); show('tick100', s(12, 0.4));
  to(syr, s(12, 0.6), 2.4, { y: [0, 40] }, 'inOutSine');
  to(fill, s(12, 0.5), (e(14) - s(12, 0.5)), { sy: [0.12, 0.92] }, 'inOutSine');
  K.say('d2', S(12), EE(12, 0.4), [{ t: '水蒸发', size: 'L' }, { t: '温度往上走', size: 'M', col: 'sub' }], { stagger: 0.6 });
  K.say('d3', S(13), EE(13, 0.1), [{ t: '110 → 130', size: 'L', num: 1 }], {});
  show('tick150', s(14, 0.1));
  K.say('d4', S(14), EE(14, 0.6), [{ t: '150℃', size: 'XL', num: 1, col: 'acc' }]);
  K.shot(S(14));
  K.say('d5', S(15), EE(15, 0.5), [{ t: '99%', size: 'XL', num: 1 }, { t: '都是糖', size: 'M' }], { stagger: 0.4 });
  K.say('d6', S(16), EE(16, 0.4), [{ t: '比开水高 50℃', size: 'L' }, { t: '交给熟手', size: 'M', col: 'sub' }], { stagger: 0.7 });
  // E · 04 调色: a drop falls in, the syrup turns accent
  K.chapter(S(17), 4, 6, '调色');
  fade('therD', s(17)); go(17, [4700, 60, 5320, 760], 1.0);
  K.say('e0', S(17), EE(17, 0.3), [{ t: '第四步', size: 'M' }, { t: '调色', size: 'L' }], { stagger: 0.4 });
  show('dropE', s(18), 0.1); to($('dyeE'), s(18, 0.05), 0.45, { y: [0, 330] }, 'inQuad'); fade('dropE', s(18, 0.5), 0.1); K.cue(K.k(s(18, 0.5)), 'drip', 0.7);
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(18, 0.5)) / 0.9)); if (t < s(18, 0.5)) { syr.setAttribute('fill', INK); syr.style.opacity = '0.18'; return; } syr.setAttribute('fill', ACC); syr.style.opacity = (0.18 + 0.82 * u).toFixed(2); });
  K.say('e1', S(18), EE(18, 0.6), [{ t: '红得透亮', size: 'L', col: 'acc' }]);

  // ============ F · 05 蘸糖 · 06 冷却 ============
  svg(`<g id="rF">
    <g id="potF">${P('M260 1880 H940 V2060 Q940 2110 890 2110 H310 Q260 2110 260 2060 Z')}<path d="M278 1930 H922 V2060 Q922 2092 890 2092 H310 Q278 2092 278 2060 Z" fill="${ACC}"/></g>
    <g id="apF" data-bt="translate(600 1560)" transform="translate(600 1560)"><g id="apFr">${stick(170, 1.1) + apple(170)}<g id="shF">${shell(170)}</g><g id="shineF">${shine(170)}</g></g></g>
    <g id="dripF">${[0, 1, 2].map((i) => G('df' + i, 560 + i * 40, 1740, `<path d="M0 -20 C-12 -3 -15 5 -15 11 a15 15 0 0 0 30 0 C15 5 12 -3 0 -20 Z" fill="${ACC}"/>`)).join('')}</g>
    <g id="coolF">${[0, 1, 2].map((i) => P(`M${430 + i * 120} 1300 q-18 -26 0 -52 t0 -52`, { id: 'cf' + i, w: 8, draw: 1 })).join('')}</g></g>`);
  region('rF', [[s(19), s(24, 0.4)]]);
  hide('shF'); hide('shineF'); hide('dripF'); hide('coolF');
  K.chapter(S(19), 5, 6, '蘸糖');
  K.cut(S(19), [180, 1180, 1020, 2140], 'right');
  K.say('f0', S(19), EE(19, 0.4), [{ t: '第五步', size: 'M' }, { t: '蘸糖', size: 'L' }], { stagger: 0.4 });
  // dip (down into the syrup), turn, lift with the coat on
  to($('apF'), s(20, 0.0), 0.7, { y: [0, 330] }, 'inOutCubic'); K.cue(K.k(s(20, 0.6)), 'drip', 0.6);
  to($('apFr'), s(20, 0.8), 1.2, { sx: [1, -1] }, 'inOutSine'); to($('apFr'), s(20, 2.0), 0.6, { sx: 1 }, 'inOutSine');
  set($('shF'), s(20, 1.4), { opacity: 1 });
  to($('apF'), s(21, 0.0), 0.8, { y: 0 }, 'inOutCubic'); show('shineF', s(21, 0.7), 0.2);
  K.say('f1', S(20), EE(20, 0.3), [{ t: '一浸 转一圈', size: 'L' }]);
  show('dripF', s(21, 0.8), 0.1);
  [0, 1, 2].forEach((i) => { const t0 = s(21, 0.9 + i * 0.35); to($('df' + i), t0, 0.6, { y: [0, 230] }, 'inQuad'); to($('df' + i), t0 + 0.5, 0.1, { opacity: [1, 0] }, 'linear'); K.cue(K.k(t0 + 0.55), 'drip', 0.4); });
  K.say('f2', S(21), EE(21, 0.4), [{ t: '多余的', size: 'M' }, { t: '滴回锅里', size: 'L' }], { stagger: 0.5 });
  // 06 冷却
  K.chapter(S(22), 6, 6, '冷却');
  fade('potF', s(22));
  K.cam(S(22), S(22, 1.0), [300, 1160, 900, 1960], 'right');
  ['cf0', 'cf1', 'cf2'].forEach((id, i) => { drawIn(id, s(22, 0.4 + i * 0.2), 0.9); fade(id, e(23, -0.2), 0.6); });
  K.say('f3', S(22), EE(22, 0.4), [{ t: '第六步', size: 'M' }, { t: '冷却', size: 'L' }], { stagger: 0.4 });
  to($('apF'), s(23, 0.6), 0.1, { scale: [1, 1.02] }, 'outCubic'); to($('apF'), s(23, 0.7), 0.3, { scale: 1 }, 'outBack'); K.cue(K.k(s(23, 0.6)), 'tick', 0.6);
  K.say('f4', S(23), EE(23, 0.5), [{ t: '很快变硬', size: 'L' }]);

  // ============ G · 原理：晶体 vs 玻璃 ============
  // 30 sugar "molecules": ordered (crystal) positions and messy (glass) positions
  const N = 30, gx0 = 1980, gy0 = 1560;
  const ord = Array.from({ length: N }, (_, i) => [gx0 + (i % 6) * 110, gy0 + Math.floor(i / 6) * 110]);
  const mess = Array.from({ length: N }, (_, i) => { const [x, y] = ord[i]; return [x + R(-40, 40) + (Math.floor(i / 6) % 2 ? 30 : -20), y + R(-38, 38)]; });
  svg(`<g id="rG">
    <g id="molG">${ord.map(([x, y], i) => `<circle id="m${i}" cx="${x}" cy="${y}" r="24" fill="${INK}"/>`).join('')}</g>
    <g id="raysG">${[1600, 1720, 1840].map((y, i) => P(`M1800 ${y} H2780 M2750 ${y - 22} L2782 ${y} L2750 ${y + 22}`, { id: 'ray' + i, w: 8, draw: 1, op: 0.85 })).join('')}</g>
    <g id="crackG">${P('M2050 1500 L2150 1640 L2090 1720 L2230 1840 L2180 1920 L2260 2040', { w: 12, draw: 1, id: 'crk' })}</g>
    <g id="dopG">${[[2150, 1610], [2370, 1720], [2260, 1840], [2480, 1630], [2050, 1890]].map(([x, y], i) => G('dp' + i, x, y, `<path d="M0 -26 L24 16 H-24 Z" fill="${ACC}"/>`)).join('')}</g>
    <g id="xG">${P('M2690 1500 l70 70 M2760 1500 l-70 70', { w: 14 })}</g></g>`);
  const c1 = K.char('c1', 1880, 2120, 56); hide('c1');
  region('rG', [[s(24, -0.2), s(34, 0.4)]]);
  hide('raysG'); hide('crackG'); hide('dopG'); hide('xG');
  K.cam(S(24), S(24, 1.0), [1760, 1400, 2820, 2200], 'right');
  show('c1', s(24, 0.3)); c1.face(S(24, 0.3), 'surprised').emo(S(24, 0.5), 'q', 3);
  K.say('g0', S(24), EE(24, 0.4), [{ t: '为什么', size: 'M' }, { t: '不是白砂糖？', size: 'L' }], { stagger: 0.6 });
  // molecule motion: ordered (≤ s25) → liquid, jiggling (s26) → frozen in place (end s27) → stays messy; s33 snaps back to order (crystallised)
  const tLiq = s(26), tFrz = e(27), tCry = s(33, 0.3);
  const sm = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  set($('molG'), -10, { opacity: 0 }); show('molG', s(25), 0.4);
  E.onFrame((t) => {
    const toMess = sm(tLiq, tLiq + 0.9, t), back = sm(tCry, tCry + 0.8, t);
    const jig = t < tLiq ? 0 : t < tFrz ? 1 - sm(tFrz - 1.2, tFrz, t) : 0;
    ord.forEach(([ox, oy], i) => {
      const [mx, my] = mess[i]; let x = ox + (mx - ox) * toMess, y = oy + (my - oy) * toMess;
      x += (ox - x) * back; y += (oy - y) * back;
      if (jig) { x += Math.sin(t * 3.1 + i * 1.7) * 14 * jig; y += Math.cos(t * 2.7 + i * 2.3) * 12 * jig; }
      const el = $('m' + i); el.setAttribute('cx', f1(x)); el.setAttribute('cy', f1(y));
    });
  });
  K.say('g1', S(25), EE(25, 0.4), [{ t: '排整齐', size: 'M' }, { t: '= 晶体', size: 'L' }], { stagger: stag(25, 25) + 0.9 });
  c1.face(S(26), 'worried');
  K.say('g2', S(26), EE(26, 0.3), [{ t: '又稠又黏', size: 'L' }]);
  K.say('g3', S(27), EE(27, 0.4), [{ t: '来不及排队', size: 'M' }, { t: '原地冻住', size: 'L', col: 'acc' }], { stagger: 0.7 });
  K.cue(K.k(tFrz), 'tick', 0.8);
  c1.face(S(28), 'happy').emo(S(28, 0.1), 'spark', 2);
  K.say('g4', S(28), EE(28, 0.5), [{ t: '玻璃', size: 'XL' }]);
  K.shot(S(28));
  fade('c1', s(29));
  show('raysG', s(29), 0.1); ['ray0', 'ray1', 'ray2'].forEach((id, i) => drawIn(id, s(29, 0.1 + i * 0.15), 0.9));
  K.say('g5', S(29), EE(29, 0.5), [{ t: '光穿过去', size: 'L' }, { t: '所以透亮', size: 'M', col: 'sub' }], { stagger: 0.6 });
  fade('raysG', s(30));
  show('crackG', s(30, 0.3), 0.05); drawIn('crk', s(30, 0.3), 0.25); K.cue(K.k(s(30, 0.3)), 'tick', 1);
  to($('molG'), s(30, 0.3), 0.08, { x: [0, 6] }, 'outCubic'); to($('molG'), s(30, 0.38), 0.3, { x: 0 }, 'outBack');
  K.say('g6', S(30), EE(30, 0.2), [{ t: '一敲就裂', size: 'L' }]);
  // share frame: the cover layout, right after the glass reveal (during the pause after s30)
  K.tr.dot(EE(30, 0.05), EE(30, 0.45), [2230, 1780]);
  K.share(EE(30, 0.45), S(31, 0.15), {
    hook: '是玻璃', line: '糖分子来不及排队，就被冻成了玻璃', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - 10, r = Math.min(x1 - x0, y1 - y0) * 0.3;
      const ap = (k) => { const q = r * k; g.beginPath(); g.moveTo(cx, cy - 0.62 * q); g.bezierCurveTo(cx + 0.35 * q, cy - 0.95 * q, cx + 1.05 * q, cy - 0.8 * q, cx + q, cy - 0.05 * q); g.bezierCurveTo(cx + 0.98 * q, cy + 0.6 * q, cx + 0.55 * q, cy + q, cx, cy + 0.86 * q); g.bezierCurveTo(cx - 0.55 * q, cy + q, cx - 0.98 * q, cy + 0.6 * q, cx - q, cy - 0.05 * q); g.bezierCurveTo(cx - 1.05 * q, cy - 0.8 * q, cx - 0.35 * q, cy - 0.95 * q, cx, cy - 0.62 * q); g.closePath(); };
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = C.ink; g.lineWidth = Math.max(9, r * 0.07); g.beginPath(); g.moveTo(cx, cy + 0.7 * r); g.lineTo(cx, cy + 1.9 * r); g.stroke();
      ap(1); g.stroke();
      g.beginPath(); g.moveTo(cx, cy - 0.6 * r); g.quadraticCurveTo(cx + 0.04 * r, cy - 0.85 * r, cx + 0.16 * r, cy - 1.02 * r); g.stroke();
      g.strokeStyle = C.acc; g.lineWidth = Math.max(12, r * 0.1); ap(1.1); g.stroke();
      g.strokeStyle = C.ink; g.lineWidth = Math.max(8, r * 0.06); g.beginPath(); g.moveTo(cx - 0.66 * r, cy - 0.12 * r); g.quadraticCurveTo(cx - 0.64 * r, cy - 0.56 * r, cx - 0.28 * r, cy - 0.66 * r); g.stroke();
      g.fillStyle = C.ink; const gg = E.rng(5); for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(cx - 0.35 * r + gg() * 0.8 * r, cy - 0.1 * r + gg() * 0.6 * r, r * 0.06, 0, 6.2832); g.fill(); }
    },
  });
  // additives: glucose syrup / acid sneak in between the molecules
  K.cut(S(31, 0.2), [1760, 1400, 2820, 2200], 'right'); set($('crackG'), s(31, 0.2), { opacity: 0 });
  show('dopG', s(31, 0.6), 0.1); [0, 1, 2, 3, 4].forEach((i) => to($('dp' + i), s(31, 0.6 + i * 0.12), 0.4, { opacity: [0, 1], scale: [0.3, 1] }, 'outBack'));
  K.say('g7', S(31, 0.2), EE(31, 0.3), [{ t: '葡萄糖浆', size: 'L', col: 'acc' }, { t: '或一点酸', size: 'M', col: 'sub' }], { stagger: 0.6 });
  E.onFrame((t) => { if (t < s(32) || t > e(32)) return; [0, 1, 2, 3, 4].forEach((i) => $('dp' + i).setAttribute('transform', `translate(${[2150, 2370, 2260, 2480, 2050][i]} ${[1610, 1720, 1840, 1630, 1890][i]}) rotate(${f1(Math.sin(t * 5 + i) * 18)})`)); });
  K.say('g8', S(32), EE(32, 0.4), [{ t: '专门捣乱', size: 'L' }]);
  fade('dopG', s(33));
  show('xG', s(33, 1.0)); K.cue(K.k(s(33, 1.0)), 'thud', 0.5);
  K.say('g9', S(33), EE(33, 0.5), [{ t: '一结晶', size: 'M' }, { t: '起沙 发白', size: 'L' }], { stagger: 0.5 });

  // ============ H · 切块装杯 ============
  svg(`<g id="rH">
    <g id="cupH">${P('M3640 1620 L3700 2060 Q3706 2100 3746 2100 H4054 Q4094 2100 4100 2060 L4160 1620')}${P('M3600 1620 H4200', { w: SW })}</g>
    <g id="chunkH">${[[3770, 2010], [3900, 2010], [4030, 2010], [3835, 1916], [3965, 1916], [3900, 1822]].map(([x, y], i) => G('ch' + i, x, y, `<path d="M-60 -40 H60 V40 H-60 Z" fill="${BG}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>${P('M-60 -40 H60', { w: 14, col: ACC })}`, ` data-r="${i}"`)).join('')}</g>
    ${G('creamH', 3900, 1590, P('M-150 40 Q-160 -20 -90 -30 Q-110 -100 -20 -100 Q0 -170 70 -120 Q150 -110 120 -40 Q180 -20 150 40 Z', { w: SW, fill: BG }))}</g>`);
  region('rH', [[s(34, -0.2), s(36, 0.4)]]);
  hide('creamH'); [0, 1, 2, 3, 4, 5].forEach((i) => hide('ch' + i));
  K.cam(S(34), S(34, 1.0), [3580, 1440, 4220, 2130], 'right');
  [0, 1, 2, 3, 4, 5].forEach((i) => { const t0 = s(34, 0.5 + i * 0.22); to($('ch' + i), t0, 0.5, { opacity: [0, 1], y: [-260, 0] }, 'outBack'); K.cue(K.k(t0 + 0.4), 'pop', 0.35); });
  K.say('h0', S(34), EE(34, 0.4), [{ t: '今年冬天', size: 'M', col: 'sub' }, { t: '切块装杯', size: 'L' }], { stagger: 0.5 });
  pop('creamH', s(35, 0.2));
  K.say('h1', S(35), EE(35, 0.6), [{ t: '挤一团奶油', size: 'L' }]);

  // ============ I · 怕潮 ============
  svg(`<g id="rI">
    ${G('apI', 5560, 1780, stick(200, 0.9) + apple(200) + `<g id="shI">${shell(200)}</g>` + shine(200))}
    <g id="wetI">${Array.from({ length: 9 }, (_, i) => { const a = -2.6 + i * 0.65; return G('w' + i, 5560 + Math.cos(a) * 420, 1760 + Math.sin(a) * 330, `<path d="M0 -26 C-16 -4 -19 6 -19 13 a19 19 0 0 0 38 0 C19 6 16 -4 0 -26 Z" fill="none" stroke="${INK}" stroke-width="7"/>`); }).join('')}</g>
    <g id="stickyI">${P('M5440 1990 q10 40 0 70 M5560 2010 q10 50 0 90 M5680 1985 q10 36 0 64', { w: 12, col: ACC })}</g>
    ${G('clockI', 5960, 1560, `<circle r="70" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M0 0 V-44 M0 0 L30 16', { w: 10 })}`)}</g>`);
  region('rI', [[s(36, -0.1), null]]);
  hide('wetI'); hide('stickyI'); hide('clockI');
  K.cut(S(36), [5180, 1440, 6100, 2260], 'right');
  K.say('i0', S(36), EE(36, 0.6), [{ t: '最怕', size: 'M' }, { t: '潮', size: 'XL', col: 'acc' }], { stagger: 0.7 });
  K.shot(S(36));
  show('wetI', s(37)); [...Array(9).keys()].forEach((i) => { const a = -2.6 + i * 0.65; to($('w' + i), s(37, 0.1 + i * 0.1), 1.0, { x: [0, -Math.cos(a) * 170], y: [0, -Math.sin(a) * 140] }, 'inOutCubic'); to($('w' + i), s(37, 1.0 + i * 0.1), 0.2, { opacity: [1, 0] }, 'linear'); });
  show('stickyI', e(37, -0.6), 0.4); to($('stickyI'), e(37, -0.6), 1.2, { sy: [0.4, 1] }, 'outCubic');
  K.say('i1', S(37), EE(37, 0.4), [{ t: '吸水', size: 'M' }, { t: '发黏', size: 'L' }], { stagger: 0.6 });
  pop('clockI', s(38, 0.2));
  E.onFrame((t) => { const r = Math.max(0, t - s(38)) * 140; $('clockI').querySelector('path').setAttribute('transform', `rotate(${f1(r)})`); });
  K.say('i2', S(38), EE(38, 0.6), [{ t: '趁早吃', size: 'L' }, { t: '别闷着放', size: 'M', col: 'sub' }], { stagger: 0.6 });
  K.shot(S(38));

  // ============ end card ============
  K.end(EE(38, 0.9), {
    line: '糖壳怕潮，买回来趁早吃',
    sources: '参考：Exploratorium《Candy-making stages》 · Lehigh University 玻璃研究所《Candy Glass》 · Discover《Sugar Chemistry of Hard Candies》 2014 · Ergun, Lietha, Hartel《Moisture and Shelf Life in Sugar Confections》 · McGill OSS 苹果打蜡 · 天下网商 2026-12-15',
  });
  K.done();
};
