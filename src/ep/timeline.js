// 造个明白 · 第 1 期 · 雪饼仙贝是怎么做的 · vermil (年货) · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'vermil', name: '造个明白', dur: BUILD.dur || 150, vo: window.VO, amp });
  const C = K.C, to = E.to, set = E.set, $ = K.$;
  const s = (i, d = 0) => K.vo(i).s + d, e = (i, d = 0) => K.vo(i).e + d;
  const S = K.S, EE = K.E;
  const stag = (i, j) => K.k(s(j)) - K.k(s(i));
  const INK = C.ink, ACC = C.acc, BG = C.bg, SW = 11;
  const svg = (h) => K.svg.insertAdjacentHTML('beforeend', h);
  const T = (x, y, t, fs = 36, o = {}) => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="${o.w || 700}" fill="${o.col || INK}" text-anchor="${o.a || 'middle'}" font-family="${o.num ? 'Inter Display, Inter, ' : ''}Noto Sans CJK SC">${t}</text>`;
  const P = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.col || INK}" stroke-width="${o.w || SW}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.draw ? ' pathLength="1"' : ''}${o.id ? ` id="${o.id}"` : ''}/>`;
  const G = (id, x, y, inner, extra = '') => `<g id="${id}" data-bt="translate(${x} ${y})" transform="translate(${x} ${y})"${extra}>${inner}</g>`;
  const hide = (id) => set($(id), -10, { opacity: 0 });
  const show = (id, t, d = 0.3) => to($(id), t, d, { opacity: [0, 1] }, 'outCubic');
  const fade = (id, t, d = 0.3) => to($(id), t, d, { opacity: 0 }, 'linear');
  const pop = (id, t) => { const el = $(id); if (el.dataset.bt) to(el, t, 0.35, { opacity: [0, 1], scale: [0.6, 1] }, 'outBack'); else to(el, t, 0.35, { opacity: [0, 1], y: [24, 0] }, 'outBackSoft'); };
  const drawIn = (id, t, d = 0.8) => { set($(id), -10, { draw: 0 }); to($(id), t, d, { draw: [0, 1] }, 'outCubic'); };
  const region = (id, spans) => { const el = $(id); set(el, -10, { opacity: 0 }); for (const [a, b] of spans) { to(el, a, 0.3, { opacity: [0, 1] }, 'linear'); if (b != null) to(el, b, 0.3, { opacity: 0 }, 'linear'); } };
  const go = (i, box, d = 1.0, o = {}) => K.cam(S(i, o.at || 0), S(i, (o.at || 0) + d), box, o.area || 'right', o);
  const rng = E.rng(20261218);
  const R = (a, b) => a + (b - a) * rng();
  // a rice cracker seen from above: outline + a faint inner ring, centred at 0,0
  const cracker = (r, o = {}) => `<circle r="${r}" fill="${o.fill || 'none'}" stroke="${INK}" stroke-width="${o.w || SW}"/>` + (o.ring === false ? '' : `<circle r="${r * 0.86}" fill="none" stroke="${INK}" stroke-width="${Math.max(3, (o.w || SW) * 0.35)}" opacity=".35"/>`);
  // snow dots spread inside radius r (deterministic)
  const snowPts = (n, r, seed) => { const g = E.rng(seed), pts = []; let tries = 0; while (pts.length < n && tries++ < 4000) { const a = g() * 6.2832, d = Math.sqrt(g()) * r; const x = Math.cos(a) * d, y = Math.sin(a) * d; if (pts.every(([px, py]) => Math.hypot(px - x, py - y) > r * 0.17)) pts.push([x, y]); } return pts; };
  const grain = (x, y, rot, sc = 1, col = INK) => `<ellipse cx="0" cy="0" rx="${11 * sc}" ry="${20 * sc}" fill="${col}" transform="translate(${x} ${y}) rotate(${rot})"/>`;

  svg(`<defs><clipPath id="cpF"><circle r="200"/></clipPath></defs>`);
  // ============ A · hook: a finished cracker, close up ============
  const SA = snowPts(30, 200, 7);
  svg(`<g id="rA">
    ${G('ckA', 560, 430, cracker(250) + `<g id="snowA">${SA.map(([x, y], i) => `<circle class="snA" data-i="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R(7, 11).toFixed(1)}" fill="${INK}"/>`).join('')}</g>`)}
    <g id="nozA" data-bt="translate(190 120) rotate(-32)" transform="translate(190 120) rotate(-32)"><rect x="-34" y="-90" width="68" height="110" rx="14" fill="${ACC}"/><rect x="-14" y="18" width="28" height="34" rx="6" fill="${ACC}"/></g>
    <g id="mistA"></g>
    <g id="riceA">${grain(180, 650, -20, 1.4)}${P('M260 650 H420 M390 620 L424 650 L390 680', { w: 10 })}</g></g>`);
  const mistA = $('mistA');
  for (let i = 0; i < 26; i++) mistA.insertAdjacentHTML('beforeend', `<circle r="${R(3, 6).toFixed(1)}" fill="${INK}" opacity="0"/>`);
  const c0 = K.char('c0', 930, 660, 58);
  region('rA', [[-1, s(4, 0.6)]]); fade('c0', s(4, 0.6));
  hide('nozA'); hide('riceA');
  K.cut(0, [300, 170, 820, 690], 'right');                // 0–3 s: the product, close up
  K.say('a0', S(0), EE(0, 0.5), [{ t: '撒上去的？', size: 'L' }]);
  c0.face(S(1, 0.3), 'surprised').emo(S(1, 0.4), 'ex', 3);
  K.cam(S(1), S(1, 0.9), [60, 40, 1060, 800], 'right');
  pop('nozA', s(1, 0.2)); K.cue(K.k(s(1, 0.3)), 'swish', 0.5);
  K.say('a1', S(1), EE(1, 0.4), [{ t: '不是', size: 'M' }, { t: '是喷上去的', size: 'L', col: 'acc' }], { stagger: 0.5 });
  c0.face(S(2), 'happy');
  // mist: particles leave the nozzle and drift onto the cracker (s1 … s3)
  const mists = [...mistA.children];
  E.onFrame((t) => {
    const a = s(1, 0.4), b = e(3);
    mists.forEach((m, i) => {
      if (t < a || t > b) { m.setAttribute('opacity', 0); return; }
      const ph = ((t - a) * 0.9 + i / mists.length) % 1, sp = (i * 0.37) % 1 - 0.5;
      const x = 230 + ph * 300 + sp * ph * 260, y = 175 + ph * 230 + sp * ph * 90;
      m.setAttribute('cx', x.toFixed(1)); m.setAttribute('cy', y.toFixed(1)); m.setAttribute('opacity', (Math.sin(ph * Math.PI) * 0.9).toFixed(2));
    });
  });
  K.say('a2', S(2), EE(2, 0.5), [{ t: '造个明白', size: 'XL' }, { t: '第 1 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  pop('riceA', s(3, 0.2));
  K.say('a3', S(3), EE(3, 0.3), [{ t: '从一粒米', size: 'M' }, { t: '到一块饼', size: 'L' }], { stagger: 0.5 });
  c0.face(S(3), 'determined');
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · 01 泡米 磨粉 ============
  const grainsB = Array.from({ length: 22 }, (_, i) => grain(1820 + (i % 8) * 50 + R(-10, 10), 470 + Math.floor(i / 8) * 46 + R(-8, 8), R(-60, 60), 0.95)).join('');
  svg(`<g id="rB">
    <g id="bowlB">${P('M1760 420 H2240 A240 220 0 0 1 1760 420 Z')}<g id="grB">${grainsB}</g>
      ${P('M1790 452 q30 -18 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0', { id: 'waterB', col: ACC, w: 9 })}</g>
    <g id="mill">${G('rol1', 2440, 300, `<circle r="62" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M0 -40 V40', { w: 8 })}`)}${G('rol2', 2572, 300, `<circle r="62" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M0 -40 V40', { w: 8 })}`)}</g>
    <g id="powB">${Array.from({ length: 70 }, (_, i) => { const a = rng(), x = 2506 + (a - 0.5) * 300 * (1 - Math.pow(rng(), 0.7) * 0.4), h = 120 * (1 - Math.abs(a - 0.5) * 2); return `<circle cx="${x.toFixed(1)}" cy="${(660 - rng() * h).toFixed(1)}" r="${R(3, 6).toFixed(1)}" fill="${INK}"/>`; }).join('')}${P('M2320 664 H2700', { w: 9 })}</g>
    <g id="fallB">${Array.from({ length: 6 }, (_, i) => grain(2506, 170, 0, 0.8)).join('')}</g></g>`);
  region('rB', [[s(4), s(7, 0.6)]]);
  hide('mill'); hide('powB'); hide('waterB');
  K.chapter(S(4), 1, 6, '泡米 磨粉');
  go(4, [1700, 160, 2300, 740], 1.0);
  K.say('b0', S(4), EE(4, 0.3), [{ t: '第一步', size: 'M' }, { t: '泡米 磨粉', size: 'L' }], { stagger: 0.4 });
  show('waterB', s(5, 0.3), 0.4); drawIn('waterB', s(5, 0.3), 1.0);
  to($('waterB'), s(5, 0.3), 2.5, { y: [0, -14] }, 'inOutSine');
  K.say('b1', S(5), EE(5, 0.3), [{ t: '泡透水', size: 'L' }]);
  go(6, [1740, 140, 2720, 740], 1.0);
  show('mill', s(6)); show('powB', s(6, 0.9), 0.6);
  K.say('b2', S(6), EE(6, 0.4), [{ t: '碾成米粉', size: 'L' }]);
  E.onFrame((t) => { const r = Math.max(0, t - s(6)) * 260; $('rol1').setAttribute('transform', `translate(2440 300) rotate(${r.toFixed(1)})`); $('rol2').setAttribute('transform', `translate(2572 300) rotate(${(-r).toFixed(1)})`); });
  [...$('fallB').children].forEach((g, i) => { set(g, -10, { opacity: 0 }); const t0 = s(6, 0.2 + i * 0.3); to(g, t0, 0.1, { opacity: [0, 1] }, 'linear'); to(g, t0, 0.5, { y: [0, 120] }, 'inQuad'); to(g, t0 + 0.45, 0.1, { opacity: 0 }, 'linear'); });

  // ============ C · 02 蒸熟 捶打 ============
  svg(`<g id="rC">
    <g id="steamer">${P('M3330 420 H3690 V560 Q3690 590 3660 590 H3360 Q3330 590 3330 560 Z')}${P('M3310 420 Q3510 300 3710 420', { w: SW })}${P('M3330 500 H3690', { w: 7 })}
      ${[3420, 3510, 3600].map((x, i) => P(`M${x} 290 q-22 -30 0 -60 t0 -60`, { id: 'stm' + i, w: 9, draw: 1 })).join('')}</g>
    ${G('doughC', 3510, 650, `<ellipse rx="110" ry="58" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`)}
    <g id="board">${P('M3820 690 H4300')}</g>
    ${G('doughC2', 4060, 650, `<ellipse rx="120" ry="40" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`)}
    <g id="mallet" data-bt="translate(4060 600)" transform="translate(4060 600)"><g id="malletArm"><rect x="-70" y="-150" width="140" height="80" rx="18" fill="${INK}"/>${P('M60 -110 L230 -230', { w: 16 })}</g></g></g>`);
  region('rC', [[s(7), s(11, 0.6)]]);
  ['stm0', 'stm1', 'stm2'].forEach((id) => hide(id)); hide('board'); hide('doughC2'); hide('mallet');
  K.chapter(S(7), 2, 6, '蒸熟 捶打');
  go(7, [3260, 200, 3780, 740], 1.0);
  K.say('c0', S(7), EE(7, 0.3), [{ t: '第二步', size: 'M' }, { t: '蒸熟 捶打', size: 'L' }], { stagger: 0.4 });
  pop('doughC', s(8, 0.2));
  ['stm0', 'stm1', 'stm2'].forEach((id, i) => { show(id, s(8, 0.8 + i * 0.25), 0.2); drawIn(id, s(8, 0.8 + i * 0.25), 0.9); });
  K.say('c1', S(8), EE(8, 0.3), [{ t: '揉团 上锅蒸', size: 'L' }]);
  go(9, [3780, 260, 4340, 760], 1.0);
  fade('steamer', s(9)); fade('doughC', s(9)); show('board', s(9)); pop('doughC2', s(9, 0.2)); show('mallet', s(9, 0.3));
  // pounding: the mallet comes down about once a second (s9 … s10), the dough squashes on each hit
  const hits = []; for (let t = s(9, 0.7); t < e(10, -0.3); t += 0.95) hits.push(t);
  hits.forEach((t) => { to($('malletArm'), t - 0.45, 0.4, { rotate: [0, -24] }, 'outCubic'); to($('malletArm'), t - 0.05, 0.12, { rotate: 6 }, 'inQuad'); to($('malletArm'), t + 0.1, 0.3, { rotate: 0 }, 'outCubic'); to($('doughC2'), t + 0.05, 0.12, { sx: [1, 1.12], sy: [1, 0.8] }, 'outCubic'); to($('doughC2'), t + 0.17, 0.5, { sx: 1, sy: 1 }, 'outBack'); K.cue(K.k(t + 0.05), 'thud', 0.45); });
  K.say('c2', S(9), EE(9, 0.3), [{ t: '反复捶打', size: 'L' }]);
  K.say('c3', S(10), EE(10, 0.4), [{ t: '又软又韧', size: 'L' }, { t: '像年糕', size: 'M', col: 'acc' }], { stagger: 0.5 });

  // ============ D · 03 压片 印饼 ============
  const holes = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) holes.push([5010 + c * 170, 360 + r * 170]);
  svg(`<g id="rD">
    <g id="sheetD"><rect x="4910" y="270" width="900" height="350" rx="26" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/></g>
    <g id="holesD">${holes.map(([x, y], i) => `<circle id="hd${i}" cx="${x}" cy="${y}" r="62" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="14 12"/>`).join('')}</g>
    ${G('cutter', 5010, 360, `<circle r="70" fill="none" stroke="${ACC}" stroke-width="14"/><rect x="-12" y="-150" width="24" height="80" rx="8" fill="${ACC}"/>`)}
    <g id="discsD">${holes.map(([x, y], i) => G('dd' + i, x, y, cracker(58, { w: 9, ring: false }))).join('')}</g>
    ${P('M5860 620 Q5960 760 5600 760 H5000 Q4840 760 4870 640 M4840 690 L4870 640 L4920 680', { id: 'loopD', w: 9, dash: '1 20', col: ACC })}
    <g id="lblD">${T(5360, 712, '边角料', 40, { w: 900 })}</g></g>`);
  region('rD', [[s(11), s(15, 0.6)]]);
  hide('holesD'); hide('cutter'); hide('loopD'); hide('lblD'); holes.forEach((_, i) => hide('dd' + i));
  set($('sheetD'), -10, { sx: 0.05 }); E.base($('sheetD'), 'translate(4910 445)'); $('sheetD').firstChild.setAttribute('y', '-175'); $('sheetD').firstChild.setAttribute('x', '0');
  K.chapter(S(11), 3, 6, '压片 印饼');
  go(11, [4860, 180, 5860, 720], 1.0);
  K.say('d0', S(11), EE(11, 0.3), [{ t: '第三步', size: 'M' }, { t: '压片 印饼', size: 'L' }], { stagger: 0.4 });
  to($('sheetD'), s(12, 0.1), 1.3, { sx: [0.05, 1] }, 'outCubic'); K.cue(K.k(s(12, 0.1)), 'swish', 0.5);
  K.say('d1', S(12), EE(12, 0.3), [{ t: '碾成薄片', size: 'L' }]);
  // the cutter stamps the ten discs during s12 end … s13
  show('cutter', e(12, -0.6), 0.2); show('holesD', e(12, -0.4), 0.2);
  const stampT = (i) => e(12, -0.5) + (s(13, 0) - e(12, -0.5) + (e(13) - s(13)) * 0.85) * i / holes.length;
  holes.forEach(([x, y], i) => { const t = stampT(i); if (i) to($('cutter'), t - 0.2, 0.2, { x: x - holes[0][0], y: y - holes[0][1] }, 'inOutCubic'); to($('cutter'), t, 0.08, { scale: [1, 0.86] }, 'inQuad'); to($('cutter'), t + 0.08, 0.15, { scale: 1 }, 'outBack'); show('dd' + i, t + 0.05, 0.1); K.cue(K.k(t), 'tick', 0.4); });
  fade('cutter', e(13, -0.1));
  K.say('d2', S(13), EE(13, 0.3), [{ t: '印出小圆饼', size: 'L' }]);
  holes.forEach((_, i) => to($('dd' + i), s(14, 0.1 + i * 0.03), 0.6, { y: [0, -500], opacity: [1, 0] }, 'inCubic'));
  show('loopD', s(14, 0.5), 0.3); show('lblD', s(14, 0.6));
  K.say('d3', S(14), EE(14, 0.4), [{ t: '边角料', size: 'M' }, { t: '回收再用', size: 'L' }], { stagger: 0.45 });

  // ============ E · 04 烘干 ============
  svg(`<g id="rE">
    ${G('blankE', 380, 1800, `<g id="blankEin">${cracker(130, { fill: BG })}</g>`)}
    <g id="meterE"><rect x="640" y="1600" width="90" height="400" rx="24" fill="none" stroke="${INK}" stroke-width="${SW}"/>
      <g id="waterE" data-bt="translate(685 1992)" transform="translate(685 1992)"><rect x="-37" y="-384" width="74" height="384" rx="14" fill="${ACC}"/></g>
      ${T(685, 2070, '水分', 36, { w: 900 })}</g>
    <g id="windE">${[1660, 1760, 1860].map((y, i) => P(`M60 ${y} q60 -26 120 0 t120 0`, { id: 'wnd' + i, w: 9 })).join('')}</g>
    ${G('clockE', 930, 1720, `<circle r="80" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M0 0 V-50 M0 0 L36 18', { w: 10 })}`)}</g>`);
  const wE = $('waterE');
  set(wE, -10, { sy: 0.5 });
  region('rE', [[s(15), s(19, 0.6)]]);
  hide('windE'); hide('clockE'); hide('meterE');
  K.chapter(S(15), 4, 6, '烘干');
  go(15, [140, 1540, 1060, 2110], 1.1);
  K.say('e0', S(15), EE(15, 0.3), [{ t: '第四步', size: 'M' }, { t: '烘干', size: 'L' }], { stagger: 0.4 });
  show('meterE', s(16, 0.1));
  K.say('e1', S(16), EE(16, 0.4), [{ t: '一半是水', size: 'L' }]);
  show('windE', s(17)); show('clockE', s(17, 0.2));
  E.onFrame((t) => { const on = t > s(17) && t < e(18, 0.6); [0, 1, 2].forEach((i) => { const el = $('wnd' + i); if (!on) return; const ph = ((t - s(17)) * 0.8 + i * 0.33) % 1; el.setAttribute('transform', `translate(${(ph * 160).toFixed(1)} 0)`); el.style.opacity = Math.sin(ph * Math.PI).toFixed(2); }); });
  E.onFrame((t) => { const r = Math.max(0, Math.min(t, e(18)) - s(17)) * 120; $('clockE').querySelector('path').setAttribute('transform', `rotate(${r.toFixed(1)})`); });
  K.say('e2', S(17), EE(17, 0.3), [{ t: '4–5', size: 'XL', num: 1 }, { t: '小时 热风', size: 'M' }], { stagger: 0.4 });
  to(wE, s(18, 0.1), 1.4, { sy: [0.5, 0.13] }, 'inOutCubic');
  to($('blankEin'), s(18, 0.2), 1.3, { scale: [1, 0.8] }, 'inOutCubic');
  K.say('e3', S(18), EE(18, 0.4), [{ t: '只剩一成多', size: 'L' }, { t: '又小又硬', size: 'M', col: 'acc' }], { stagger: stag(18, 18) + 0.6 });

  // ============ F · 05 烤 ============
  // F1 oven: the hard blank goes in and puffs
  svg(`<g id="rF1">
    <rect x="1760" y="1520" width="1000" height="560" rx="40" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    ${P('M1820 1590 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30', { w: 9 })}
    ${P('M1820 2010 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30 l40 30 l40 -30', { w: 9 })}
    ${G('blankF', 2260, 1800, cracker(104, { fill: BG }))}
    <g id="burstF">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * 0.785; return P(`M${2260 + Math.cos(a) * 250} ${1800 + Math.sin(a) * 200} L${2260 + Math.cos(a) * 300} ${1800 + Math.sin(a) * 240}`, { w: 10, col: ACC }); }).join('')}</g></g>`);
  region('rF1', [[s(19, -0.2), s(23, 0.4)]]); hide('burstF');
  K.tr.morph(S(19, 0.1), S(19, 1.1), 'blankE', 'blankF');
  K.chapter(S(19), 5, 6, '烤');
  K.cam(S(19), S(19, 1.2), [1720, 1480, 2800, 2120], 'right');
  K.say('f0', S(19), EE(19, 0.3), [{ t: '第五步 烤', size: 'M' }, { t: '最神奇', size: 'L', col: 'acc' }], { stagger: 0.5 });
  K.say('f1', S(20), EE(20, 0.2), [{ t: '硬邦邦', size: 'L' }]);
  // puff on 噗 (start of s21)
  to($('blankF'), s(21, 0.05), 0.12, { scale: [1, 0.86] }, 'inQuad'); to($('blankF'), s(21, 0.17), 0.55, { scale: 1.9 }, 'outBack');
  show('burstF', s(21, 0.2), 0.1); to($('burstF'), s(21, 0.2), 0.6, { scale: [0.9, 1.06] }, 'outCubic'); fade('burstF', s(21, 0.9));
  K.cue(K.k(s(21, 0.15)), 'pop_big', 1);
  K.say('f2', S(21), EE(21, 0.05), [{ t: '噗！', size: 'XL' }]);
  const c1 = K.char('c1', 2640, 1990, 56); hide('c1'); show('c1', s(22)); fade('c1', s(23, 0.3));
  c1.face(S(22), 'surprised').emo(S(22, 0.1), 'q', 2.5);
  K.say('f3', S(22), EE(22, 0.4), [{ t: '为什么？', size: 'L' }]);
  K.shot(S(22));

  // F2 cross-section: soft slab, water dots → steam bubbles push it up
  const dotsF = Array.from({ length: 16 }, (_, i) => [1840 + i * 52 + R(-10, 10), 2830 + R(-24, 24)]);
  svg(`<g id="rF2">
    ${G('slabF', 2250, 2830, `<rect x="-460" y="-70" width="920" height="140" rx="70" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`)}
    <g id="dotsF">${dotsF.map(([x, y], i) => G('wd' + i, x, y, `<circle r="12" fill="${ACC}"/>`)).join('')}</g>
    <g id="arrF">${[-1, 1].map((d) => P(`M2250 ${2830 + d * 120} v${d * 120} M2220 ${2830 + d * 205} l30 ${d * 35} l30 ${-d * 35}`, { w: 10, col: ACC })).join('')}</g>
    <g id="keepF">${G('keepDrop', 2250, 2600, `<path d="M0 -60 C-34 -10 -44 14 -44 30 a44 44 0 0 0 88 0 C44 14 34 -10 0 -60 Z" fill="${ACC}"/>`)}</g></g>`);
  region('rF2', [[s(23), s(28, 0.4)]]); hide('arrF'); hide('keepF');
  K.cam(S(23), S(23, 1.0), [1720, 2560, 2780, 3100], 'right');
  to($('slabF'), s(23, 0.4), 0.8, { sy: [1, 0.86], sx: [1, 1.03] }, 'inOutSine'); to($('slabF'), s(23, 1.2), 0.6, { sy: 1, sx: 1 }, 'outBack');
  K.say('f4', S(23, 0.15), EE(23, 0.3), [{ t: '先变软', size: 'L' }]);
  // water dots become steam: they grow into hollow bubbles and the slab thickens
  dotsF.forEach((_, i) => { const t = s(24, 0.3 + i * 0.06); to($('wd' + i), t, 0.6, { scale: [1, 2.6] }, 'outBack'); });
  to($('slabF'), s(24, 0.6), 1.6, { sy: [1, 2.1] }, 'outBack'); show('arrF', s(24, 0.7));
  K.say('f5', S(24), EE(24, 0.3), [{ t: '水变蒸汽', size: 'L' }]);
  K.say('f6', S(25), EE(25, 0.4), [{ t: '又大又酥', size: 'L' }]);
  fade('arrF', s(26)); fade('dotsF', s(26)); fade('slabF', s(26));
  pop('keepF', s(26, 0.3)); to($('keepDrop'), s(26, 0.3), 1.2, { scale: [1, 0.55] }, 'inOutCubic');
  K.say('f7', S(26), EE(27, 0.4), [{ t: '不是全赶走', size: 'M' }, { t: '留一点水', size: 'L', col: 'acc' }], { stagger: stag(26, 27) });
  K.shot(S(26));

  // F3 press: a grill plate holds the cracker flat; without it, a blister and curled edges
  const gridLines = (x0, y0, w, h, step) => { let d = ''; for (let x = x0; x <= x0 + w; x += step) d += `M${x} ${y0} V${y0 + h} `; for (let y = y0; y <= y0 + h; y += step) d += `M${x0} ${y} H${x0 + w} `; return d; };
  svg(`<g id="rF3">
    <g id="pressF">${P(gridLines(1800, 3560, 560, 60, 40), { w: 6 })}${P('M2080 3560 V3460', { w: 16 })}</g>
    ${G('flatF', 2080, 3680, `<rect x="-280" y="-30" width="560" height="60" rx="30" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`)}
    <g id="lumpF">${P('M2420 3700 Q2440 3660 2480 3670 Q2540 3560 2640 3560 Q2740 3560 2790 3670 Q2830 3660 2850 3700', { w: SW })}${P('M2420 3700 Q2640 3730 2850 3700', { w: SW })}
      ${P('M2380 3640 l30 30 M2410 3640 l-30 30', { w: 9, col: ACC })}</g>
    ${G('topF', 2480, 4040, `<circle r="200" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/><g id="gridF" clip-path="url(#cpF)">${P(gridLines(-220, -220, 440, 440, 44), { w: 5 })}</g>`)}</g>`);
  region('rF3', [[s(28), s(33, 0.6)]]); hide('lumpF'); hide('topF'); set($('pressF'), -10, { y: -80 });
  K.cam(S(28), S(28, 1.0), [1740, 3380, 2900, 3800], 'right');
  to($('pressF'), s(28, 0.4), 0.5, { y: [-80, 0] }, 'inQuad'); K.cue(K.k(s(28, 0.9)), 'thud', 0.6);
  K.say('f8', S(28), EE(28, 0.3), [{ t: '压着烤', size: 'L' }]);
  show('lumpF', s(29, 0.2));
  K.say('f9', S(29), EE(29, 0.4), [{ t: '不压', size: 'M' }, { t: '鼓泡 翘边', size: 'L' }], { stagger: 0.5 });
  K.cam(S(30), S(30, 1.0), [2200, 3780, 2760, 4300], 'right');
  fade('pressF', s(30)); fade('flatF', s(30)); fade('lumpF', s(30)); pop('topF', s(30, 0.2));
  K.say('f10', S(30), EE(31, 0.3), [{ t: '格子纹', size: 'L' }, { t: '烤架的网格', size: 'M', col: 'acc' }], { stagger: stag(30, 31) });
  // flip: squeeze to an edge, swap to the plain side, open again
  to($('topF'), s(32, 0.05), 0.3, { sx: [1, 0.02] }, 'inCubic'); set($('gridF'), s(32, 0.35), { opacity: 0 }); to($('topF'), s(32, 0.36), 0.35, { sx: 1 }, 'outBack'); K.cue(K.k(s(32, 0.05)), 'swish', 0.5);
  K.say('f11', S(32), EE(32, 0.5), [{ t: '另一面 平的', size: 'L' }]);

  // ============ G · 06 喷雪 ============
  const SG = snowPts(30, 190, 11);
  svg(`<g id="rG">
    ${G('ckG', 3960, 1880, cracker(240) + `<g id="oilG">${P('M-150 -60 Q0 -110 150 -60 M-170 20 Q0 -30 170 20 M-150 100 Q0 50 150 100', { w: 6, dash: '2 16' })}</g>` + `<g id="snowG">${SG.map(([x, y], i) => `<circle id="sg${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R(7, 11).toFixed(1)}" fill="${INK}"/>`).join('')}</g>`)}
    ${G('brushG', 3700, 1760, `<rect x="-20" y="-150" width="40" height="120" rx="10" fill="${INK}"/><rect x="-46" y="-34" width="92" height="56" rx="10" fill="none" stroke="${INK}" stroke-width="9"/>${P('M-30 26 V50 M-10 26 V54 M10 26 V54 M30 26 V50', { w: 7 })}`)}
    <g id="nozG" data-bt="translate(3620 1490) rotate(-36)" transform="translate(3620 1490) rotate(-36)"><rect x="-38" y="-100" width="76" height="120" rx="16" fill="${ACC}"/><rect x="-15" y="18" width="30" height="38" rx="6" fill="${ACC}"/></g>
    <g id="mistG"></g>
    <g id="mixG">${T(4520, 1690, '白砂糖', 52, { w: 900 })}${T(4520, 1780, '+', 52, { w: 900, num: 1 })}${T(4520, 1870, '明胶', 52, { w: 900 })}</g></g>`);
  const mistG = $('mistG'); for (let i = 0; i < 34; i++) mistG.insertAdjacentHTML('beforeend', `<circle r="${R(3, 6).toFixed(1)}" fill="${INK}" opacity="0"/>`);
  region('rG', [[s(33), null]]);
  hide('oilG'); hide('brushG'); hide('nozG'); hide('mixG'); SG.forEach((_, i) => hide('sg' + i));
  K.chapter(S(33), 6, 6, '喷雪');
  K.cam(S(33), S(33, 1.2), [3560, 1440, 4700, 2160], 'right');
  K.say('g0', S(33), EE(33, 0.3), [{ t: '第六步', size: 'M' }, { t: '喷雪', size: 'L' }], { stagger: 0.4 });
  show('brushG', s(34)); to($('brushG'), s(34, 0.2), 1.4, { x: [0, 520], y: [0, 160] }, 'inOutSine'); fade('brushG', s(34, 1.7));
  show('oilG', s(34, 0.5), 1.0);
  K.say('g1', S(34), EE(34, 0.3), [{ t: '刷一层油', size: 'L' }]);
  pop('mixG', s(35, 0.2));
  K.say('g2', S(35), EE(35, 0.3), [{ t: '调成糖液', size: 'L' }]);
  fade('mixG', s(36)); pop('nozG', s(36, 0.1)); fade('oilG', s(37));
  const mg = [...mistG.children];
  E.onFrame((t) => {
    const a = s(36, 0.3), b = e(38);
    mg.forEach((m, i) => {
      if (t < a || t > b) { m.setAttribute('opacity', 0); return; }
      const ph = ((t - a) * 0.85 + i / mg.length) % 1, sp = (i * 0.41) % 1 - 0.5;
      const x = 3680 + ph * 280 + sp * ph * 380, y = 1560 + ph * 300 + sp * ph * 120;
      m.setAttribute('cx', x.toFixed(1)); m.setAttribute('cy', y.toFixed(1)); m.setAttribute('opacity', (Math.sin(ph * Math.PI) * 0.9).toFixed(2));
    });
  });
  K.say('g3', S(36), EE(36, 0.3), [{ t: '喷成细雾', size: 'L' }]);
  SG.forEach((_, i) => { const t = s(37, 0.2) + (e(38) - s(37, 0.2)) * i / SG.length; pop('sg' + i, t); });
  K.say('g4', S(37), EE(38, 0.05), [{ t: '一干', size: 'M' }, { t: '小白点', size: 'L' }], { stagger: stag(37, 38) });
  fade('nozG', e(38));
  K.cam(S(39), S(39, 0.8), [3640, 1560, 4280, 2200], 'right', { quiet: true });
  K.say('g5', S(39), EE(39, 0.55), [{ t: '雪', size: 'XL', col: 'acc' }]);
  // share frame: the cover layout, while the label line is read
  K.tr.dot(EE(39, 0.05), EE(39, 0.65), [3960, 1880]);
  K.share(EE(39, 0.65), EE(40, 0.5), {
    hook: '是喷的', line: '白砂糖加明胶，喷成雾，一干就是雪', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 20, r = Math.min(x1 - x0, y1 - y0) * 0.36;
      g.strokeStyle = C.ink; g.lineWidth = Math.max(8, r * 0.05); g.beginPath(); g.arc(cx, cy, r, 0, 6.2832); g.stroke();
      g.fillStyle = C.ink; snowPts(22, r * 0.8, 11).forEach(([x, y]) => { g.beginPath(); g.arc(cx + x, cy + y, r * 0.04, 0, 6.2832); g.fill(); });
      g.save(); g.translate(cx - r * 1.05, cy - r * 1.0); g.rotate(-0.62); g.fillStyle = C.acc; g.beginPath(); g.roundRect(-r * 0.16, -r * 0.42, r * 0.32, r * 0.5, r * 0.07); g.fill(); g.beginPath(); g.roundRect(-r * 0.065, r * 0.08, r * 0.13, r * 0.16, r * 0.03); g.fill(); g.restore();
    },
  });

  // ============ H · 筛、装袋；仙贝；封口 ============
  const crumbs = Array.from({ length: 14 }, (_, i) => [5180 + i * 55 + R(-14, 14), R(1560, 1600)]);
  svg(`<g id="rH">
    <g id="sieveH" data-bt="translate(5560 1580)" transform="translate(5560 1580)">${P(gridLines(-440, -40, 880, 80, 40), { w: 6 })}
      ${[-300, -100, 100, 300].map((x, i) => G('sv' + i, x, -80, cracker(70, { fill: BG, w: 9, ring: false }))).join('')}</g>
    <g id="crumbH">${crumbs.map(([x, y], i) => `<circle id="cr${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R(5, 9).toFixed(1)}" fill="${INK}"/>`).join('')}</g>
    ${G('bagH', 5560, 1960, `${P('M-170 -190 L-140 -230 L-110 -190 L-80 -230 L-50 -190 L-20 -230 L10 -190 L40 -230 L70 -190 L100 -230 L130 -190 L160 -230 L170 -190 V190 Q170 220 140 220 H-140 Q-170 220 -170 190 Z', { w: SW })}${cracker(80, { w: 9, ring: false })}`)}
    ${G('bigH', 5380, 1900, cracker(170, { w: SW }) + snowPts(12, 130, 3).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${INK}"/>`).join(''))}
    ${G('smallH', 5800, 1940, cracker(100, { w: SW }))}
    <g id="eqH">${T(5610, 1960, '≈', 110, { w: 900, num: 1, col: ACC })}</g>
    ${G('clipH', 5560, 1745, `<rect x="-200" y="-26" width="400" height="52" rx="18" fill="${ACC}"/>`)}
    ${G('dropH', 5900, 1760, `<path d="M0 -56 C-32 -8 -40 14 -40 28 a40 40 0 0 0 80 0 C40 14 32 -8 0 -56 Z" fill="none" stroke="${INK}" stroke-width="9"/>`)}</g>`);
  region('rH', [[e(40, 0.4), null]]);
  hide('crumbH'); hide('bagH'); hide('bigH'); hide('smallH'); hide('eqH'); hide('clipH'); hide('dropH');
  K.cut(EE(40, 0.5), [5060, 1380, 6060, 2260], 'right');
  E.onFrame((t) => { const on = t > s(41) && t < s(41, 2.4); const dx = on ? 14 * Math.sin((t - s(41)) * 22) : 0; $('sieveH').setAttribute('transform', `translate(${(5560 + dx).toFixed(1)} 1580)`); });
  show('crumbH', s(41)); crumbs.forEach((_, i) => to($('cr' + i), s(41, 0.3 + i * 0.08), 0.8, { y: [0, 380], opacity: [1, 0] }, 'inQuad'));
  pop('bagH', s(41, 1.4));
  K.say('h0', S(41), EE(41, 0.3), [{ t: '过筛 装袋', size: 'L' }]);
  fade('bagH', s(42)); fade('sieveH', s(42)); pop('bigH', s(42, 0.1)); pop('smallH', s(42, 0.4)); pop('eqH', s(42, 0.7));
  K.say('h1', S(42), EE(42, 0.4), [{ t: '仙贝', size: 'L' }, { t: '大差不差', size: 'M', col: 'acc' }], { stagger: 0.5 });
  K.shot(S(42));
  K.say('h2', S(43), EE(43, 0.4), [{ t: '干', size: 'XL' }]);
  fade('bigH', s(44)); fade('smallH', s(44)); fade('eqH', s(44)); pop('bagH', s(44, 0.1)); pop('clipH', s(44, 0.6)); K.cue(K.k(s(44, 0.7)), 'tick', 0.6);
  K.say('h3', S(44), EE(45, 0.4), [{ t: '开袋封紧', size: 'L' }, { t: '受潮就不脆', size: 'M', col: 'acc' }], { stagger: stag(44, 45) });
  pop('dropH', s(45, 0.1));
  K.shot(S(44));

  // ============ end card ============
  K.end(EE(45, 0.7), {
    line: '开袋记得封紧，受潮就不脆了',
    sources: '参考：全国米菓工業組合《あられ・おせんべいができるまで》 · 新潟県農業総合研究所 食品研究センター《熱機械分析装置を用いた米菓生地の膨張過程の分析》 · 果壳·吃货研究所 雪饼制作流程科普 2022 · 雪饼包装配料表',
  });
  K.done();
};
