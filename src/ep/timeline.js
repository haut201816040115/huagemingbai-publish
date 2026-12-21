// 造个明白 · 第 4 期 · 速冻饺子是怎么做的 · cobalt (冷、急冻) · ink = white line art, accent coral = the one hot / fast thing on screen · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'cobalt', name: '造个明白', dur: BUILD.dur || 170, vo: window.VO, amp });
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
  // captions are queued, then each one has left (0.38 s exit) before the next one rises (same slot), so two never stack
  const SAYS = [];
  const say = (id, kin, kout, lines, o) => SAYS.push([id, kin, kout, lines, o]);
  const flushSay = () => { SAYS.sort((a, b) => a[1].s - b[1].s); SAYS.forEach((x, i) => { const nx = SAYS[i + 1]; if (nx && x[2].s > nx[1].s - 0.45) x[2] = { s: +(nx[1].s - 0.45).toFixed(3) }; K.say(...x); }); };
  const rng = E.rng(20261221);
  const R = (a, b) => a + (b - a) * rng();
  const f1 = (v) => v.toFixed(1);

  // ---- a dumpling seen from the side, centred at 0,0, width w: crescent body + pleat ticks along the top edge
  const dump = (w, o = {}) => {
    const h = w * 0.56, top = (x) => -0.95 * h + Math.pow(Math.abs(x) / (w / 2), 2) * 1.1 * h;
    const body = `M${-w / 2} ${f1(h * 0.15)} Q${f1(-w * 0.42)} ${f1(-h * 0.95)} 0 ${f1(-h * 0.95)} Q${f1(w * 0.42)} ${f1(-h * 0.95)} ${w / 2} ${f1(h * 0.15)} Q0 ${f1(h * 0.62)} ${-w / 2} ${f1(h * 0.15)} Z`;
    const sw = o.sw || Math.max(5, Math.min(SW, w * 0.045));
    const pl = (o.pleats === false ? [] : [-0.3, -0.15, 0, 0.15, 0.3]).map((u) => { const x = u * w, y = top(x); return `<path d="M${f1(x)} ${f1(y)} q${f1(w * 0.035)} ${f1(h * 0.08)} ${f1(w * 0.025)} ${f1(h * 0.24)}" fill="none" stroke="${INK}" stroke-width="${f1(sw * 0.7)}" stroke-linecap="round"/>`; }).join('');
    const crack = o.crack ? `<path${o.crackId ? ` id="${o.crackId}"` : ''} d="M${f1(-w * 0.12)} ${f1(-h * 0.85)} l${f1(w * 0.06)} ${f1(h * 0.22)} l${f1(-w * 0.05)} ${f1(h * 0.18)} l${f1(w * 0.07)} ${f1(h * 0.22)}" fill="none" stroke="${o.crackCol || ACC}" stroke-width="${f1(sw)}" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/>` : '';
    return `<path d="${body}" fill="${o.fill || BG}" stroke="${INK}" stroke-width="${f1(sw)}" stroke-linejoin="round"/>${pl}${crack}`;
  };
  const waves = (id, x, y, n = 3, gap = 70, hgt = 110, col = ACC) => `<g id="${id}">${Array.from({ length: n }, (_, i) => P(`M${x + (i - (n - 1) / 2) * gap} ${y} q-18 ${-hgt / 4} 0 ${-hgt / 2} t0 ${-hgt / 2}`, { id: `${id}${i}`, w: 9, col, draw: 1 })).join('')}</g>`;
  const flake = (r, w = 8, col = INK) => [0, 60, 120].map((a) => `<g transform="rotate(${a})">${P(`M0 ${-r} V${r} M${-r * 0.28} ${-r * 0.72} L0 ${-r * 0.48} L${r * 0.28} ${-r * 0.72} M${-r * 0.28} ${r * 0.72} L0 ${r * 0.48} L${r * 0.28} ${r * 0.72}`, { w, col })}</g>`).join('');
  const drop = (sc = 1, col = INK, fill = 'none') => `<path d="M0 ${-40 * sc} C${-22 * sc} ${-8 * sc} ${-28 * sc} ${6 * sc} ${-28 * sc} ${16 * sc} a${28 * sc} ${28 * sc} 0 0 0 ${56 * sc} 0 C${28 * sc} ${6 * sc} ${22 * sc} ${-8 * sc} 0 ${-40 * sc} Z" fill="${fill}" stroke="${col}" stroke-width="8"/>`;
  // catmull-rom → cubic path through points
  const smooth = (pts) => { let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`; } return d; };

  // ============ A · hook: a plate of hot dumplings, close up ============
  svg(`<g id="rA">
    <ellipse cx="600" cy="560" rx="330" ry="90" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    ${G('dA1', 470, 500, dump(220))}${G('dA2', 730, 500, dump(220))}${G('dA3', 600, 440, dump(230))}
    ${waves('wvA', 600, 300, 3, 110, 150)}
    ${G('dA4', 1130, 470, dump(320, { crack: 1, crackId: 'crA' }))}
    ${G('juA', 1130, 610, drop(0.9, INK))}</g>`);
  const c0 = K.char('c0', 980, 760, 50);
  region('rA', [[-1, s(3, 0.4)]]); fade('c0', s(2, 0.2));
  hide('dA4'); hide('juA');
  K.cut(0, [300, 180, 900, 700], 'right');
  ['wvA0', 'wvA1', 'wvA2'].forEach((id, i) => drawIn(id, 0.2 + i * 0.18, 1.0));
  E.onFrame((t) => { if (t < 1.2) return; const u = (t - 1.2) * 0.9; ['wvA0', 'wvA1', 'wvA2'].forEach((id, i) => $(id).setAttribute('transform', `translate(${f1(Math.sin(u + i * 1.7) * 6)} ${f1(-((u * 20 + i * 12) % 24))})`)); });
  say('a0', S(0), EE(0, 0.4), [{ t: '好不好吃', size: 'M' }, { t: '看那几十分钟的急冻', size: 'L', col: 'acc' }], { stagger: 1.0 });
  c0.face(S(0, 1.2), 'surprised').emo(S(0, 1.4), 'q', 2.4);
  K.cam(S(1), S(1, 0.9), [300, 140, 1360, 820], 'right');
  pop('dA4', s(1, 0.3)); drawIn('crA', s(1, 0.9), 0.4); K.cue(K.k(s(1, 0.9)), 'tick', 0.6);
  pop('juA', s(1, 1.8)); to($('juA'), s(1, 2.0), 0.9, { y: [0, 90] }, 'inQuad'); to($('juA'), s(1, 2.7), 0.2, { opacity: 0 }, 'linear'); K.cue(K.k(s(1, 2.6)), 'drip', 0.6);
  say('a1', S(1), EE(1, -0.05), [{ t: '冻得慢', size: 'L' }, { t: '皮裂 汁留不住', size: 'M', col: 'sub' }], { stagger: 0.8 });
  say('a2', S(2), EE(2, 0.6), [{ t: '造个明白', size: 'XL' }, { t: '第 4 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  say('a3', S(3), EE(3, 0.3), [{ t: '一袋速冻饺子', size: 'M' }, { t: '怎么做出来？', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · 01 和面 ============
  const BX = 2050, BY = 480;
  svg(`<g id="rB">
    ${G('flB', BX - 170, BY, `<path d="M-120 80 Q-60 -60 0 -70 Q60 -60 120 80 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${T(0, 150, '面粉', 34, { w: 900 })}`)}
    ${G('wtB', BX + 170, BY - 20, drop(1.4) + T(0, 170, '水', 34, { w: 900 }))}
    ${G('doB', BX, BY + 40, `<path d="M-170 60 Q-180 -90 0 -100 Q180 -90 170 60 Q0 110 -170 60 Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>`)}
    ${G('clB', BX, BY - 50, P('M-210 30 Q-140 -30 -70 20 T70 20 T210 20', { w: 10, dash: '2 18' }) + P('M-200 50 Q-170 -140 0 -150 Q170 -140 200 50', { w: 10 }))}
    ${G('clkB', BX + 290, BY - 230, `<circle r="56" fill="none" stroke="${INK}" stroke-width="9"/><path id="clkBh" d="M0 0 V-36" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`)}
    ${G('sunB', BX - 300, BY - 260, `<circle r="44" fill="none" stroke="${INK}" stroke-width="9"/>${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45})">${P('M0 -64 V-84', { w: 9 })}</g>`).join('')}`)}
    ${G('cwB', BX + 300, BY - 250, drop(1.1, ACC) + `<g transform="translate(0 6)">${flake(16, 5, ACC)}</g>`)}</g>`);
  region('rB', [[s(4), s(7, -0.3)]]);
  ['doB', 'clB', 'clkB', 'sunB', 'cwB'].forEach(hide);
  K.chapter(S(4), 1, 6, '和面');
  K.cam(S(4), S(4, 1.0), [1640, 100, 2460, 780], 'right');
  say('b0', S(4), S(5, 0.4), [{ t: '第一步', size: 'M' }, { t: '和面', size: 'L' }], { stagger: 0.4 });
  pop('flB', s(4, 0.6)); pop('wtB', s(4, 0.9));
  to($('flB'), s(5, 0.1), 0.6, { x: 170, scale: [1, 0.4] }, 'inCubic'); to($('wtB'), s(5, 0.1), 0.6, { x: -170, scale: [1, 0.4] }, 'inCubic');
  fade('flB', s(5, 0.6), 0.1); fade('wtB', s(5, 0.6), 0.1); pop('doB', s(5, 0.7)); K.cue(K.k(s(5, 0.7)), 'thud', 0.5);
  to($('doB'), s(5, 1.1), 0.25, { sy: [1, 0.86], sx: [1, 1.08] }, 'outCubic'); to($('doB'), s(5, 1.35), 0.4, { sy: 1, sx: 1 }, 'outBack');
  show('clB', s(5, 2.0)); to($('clB'), s(5, 2.0), 0.5, { y: [-80, 0] }, 'outCubic'); pop('clkB', s(5, 2.6));
  E.onFrame((t) => { $('clkBh').setAttribute('transform', `rotate(${f1(Math.max(0, t - s(5, 2.6)) * 160)})`); });
  say('b1', S(5), EE(5, 0.4), [{ t: '揉成面团', size: 'L' }, { t: '盖湿布 醒一会儿', size: 'M', col: 'sub' }], { stagger: 1.6 });
  fade('clB', s(6)); fade('clkB', s(6)); pop('sunB', s(6, 0.2)); pop('cwB', s(6, 1.4)); K.cue(K.k(s(6, 1.4)), 'drip', 0.5);
  to($('doB'), s(6, 2.4), 0.5, { sy: [1, 1.08], sx: [1, 0.96] }, 'outBack');
  say('b2', S(6), EE(6, 0.4), [{ t: '天热', size: 'M' }, { t: '兑点冷水', size: 'L' }, { t: '面和得硬一些', size: 'M', col: 'sub' }], { stagger: 0.9 });

  // ============ C · 02 调馅 ============
  const CX = 3450, CY = 470;
  svg(`<g id="rC">
    ${G('meatC', CX - 180, CY - 60, `<rect x="-110" y="-80" width="220" height="160" rx="40" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-60 -30 Q0 -60 60 -20 M-70 20 Q0 -10 70 30', { w: 8 })}`)}
    <g id="barC"><rect x="${CX - 300}" y="${CY + 150}" width="600" height="60" rx="14" fill="none" stroke="${INK}" stroke-width="9"/><rect x="${CX - 300}" y="${CY + 150}" width="180" height="60" rx="14" fill="${INK}"/>${T(CX - 210, CY + 260, '肥 3', 34, { w: 900 })}${T(CX + 90, CY + 260, '瘦 7', 34, { w: 900 })}</g>
    <g id="mnC">${Array.from({ length: 22 }, () => `<circle cx="${f1(R(CX - 300, CX - 60))}" cy="${f1(R(CY - 120, CY + 40))}" r="${f1(R(8, 12))}" fill="${INK}"/>`).join('')}</g>
    ${G('leafC', CX + 190, CY - 60, `<path d="M-90 60 Q-90 -90 90 -80 Q90 60 -90 60 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${P('M-90 60 L40 -40', { w: 8 })}`)}
    <g id="chC">${Array.from({ length: 16 }, () => `<rect x="${f1(R(CX + 90, CX + 290))}" y="${f1(R(CY - 120, CY + 20))}" width="16" height="16" rx="3" fill="none" stroke="${INK}" stroke-width="5"/>`).join('')}</g>
    <g id="sqC">${[0, 1, 2].map((i) => G('sq' + i, CX + 150 + i * 60, CY + 60, drop(0.5))).join('')}</g>
    <g id="bowlC">${P(`M${CX - 260} ${CY - 20} H${CX + 260}`)}${P(`M${CX - 240} ${CY - 20} Q${CX - 220} ${CY + 220} ${CX} ${CY + 220} Q${CX + 220} ${CY + 220} ${CX + 240} ${CY - 20}`, { fill: BG })}
      ${Array.from({ length: 30 }, () => `<circle cx="${f1(R(CX - 190, CX + 190))}" cy="${f1(R(CY + 10, CY + 180))}" r="${f1(R(8, 12))}" fill="${INK}"/>`).join('')}
      ${G('spC', CX, CY - 40, P('M0 0 L120 -220', { w: 14 }) + `<ellipse cx="-8" cy="20" rx="34" ry="22" fill="${BG}" stroke="${INK}" stroke-width="10"/>`)}</g></g>`);
  region('rC', [[s(7), s(11, -0.3)]]);
  ['barC', 'mnC', 'leafC', 'chC', 'sqC', 'bowlC'].forEach(hide);
  K.chapter(S(7), 2, 6, '调馅');
  K.cam(S(7), S(7, 1.0), [3060, 120, 3840, 800], 'right');
  say('c0', S(7), S(8, 0.3), [{ t: '第二步', size: 'M' }, { t: '调馅', size: 'L' }], { stagger: 0.4 });
  pop('meatC', s(7, 0.6));
  fade('meatC', s(8, 0.8), 0.15); show('mnC', s(8, 0.85), 0.2); K.cue(K.k(s(8, 0.85)), 'pop', 0.4);
  show('barC', s(8, 1.4)); K.cue(K.k(s(8, 1.4)), 'tick', 0.5);
  say('c1', S(8), EE(8, 0.3), [{ t: '肥瘦', size: 'M' }, { t: '三七 或 二八', size: 'L' }], { stagger: 0.7 });
  pop('leafC', s(9, 0.1)); fade('leafC', s(9, 1.2), 0.15); show('chC', s(9, 1.25), 0.2); K.cue(K.k(s(9, 1.25)), 'tick', 0.5);
  show('sqC', s(9, 1.9), 0.1); [0, 1, 2].forEach((i) => to($('sq' + i), s(9, 1.9 + i * 0.12), 0.6, { opacity: [1, 0], y: [0, 70] }, 'inQuad'));
  say('c2', S(9), EE(9, 0.3), [{ t: '蔬菜', size: 'M', col: 'sub' }, { t: '剁碎 挤干', size: 'L' }], { stagger: 0.7 });
  ['mnC', 'chC', 'barC'].forEach((id) => fade(id, s(10, -0.1), 0.2)); show('bowlC', s(10, 0.2)); K.cue(K.k(s(10, 0.2)), 'thud', 0.4);
  E.onFrame((t) => { if (t < s(10, 0.6)) return; const a = (t - s(10, 0.6)) * 4; $('spC').setAttribute('transform', `translate(${f1(CX + Math.cos(a) * 80)} ${f1(CY - 40 + Math.sin(a) * 26)})`); });
  say('c3', S(10), EE(10, 0.4), [{ t: '先调料 后加水', size: 'M', col: 'sub' }, { t: '又黏又稠', size: 'L' }], { stagger: 1.2 });

  // ============ D · 03 成型: rollers → sheet → filling drops → finger mold pinches → dumpling ============
  const DX = 5000, DY = 420;
  svg(`<g id="rD">
    ${G('r1', DX - 330, DY - 70, `<circle r="70" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/><circle r="12" fill="${INK}"/>${P('M0 -70 V-40', { w: 8, id: 'r1s' })}`)}
    ${G('r2', DX - 330, DY + 80, `<circle r="70" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/><circle r="12" fill="${INK}"/>${P('M0 70 V40', { w: 8 })}`)}
    ${G('dgD', DX - 560, DY + 5, `<path d="M-90 -60 Q-100 60 0 60 Q80 50 80 10 V-10 Q80 -60 0 -60 Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`)}
    ${P(`M${DX - 260} ${DY + 5} H${DX + 420}`, { w: 12, id: 'shD', draw: 1 })}
    ${G('hopD', DX, DY - 280, `<path d="M-110 -70 H110 L36 30 H-36 Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>`)}
    <g id="fillD">${[0, 1, 2].map((i) => G('fd' + i, DX, DY - 220, `<circle r="26" fill="${INK}"/>`)).join('')}</g>
    ${G('fgD', DX + 260, DY - 200, `<path d="M-70 0 V-90 M-25 0 V-110 M25 0 V-110 M70 0 V-90" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M-90 0 H90" stroke="${INK}" stroke-width="${SW}" stroke-linecap="round"/>`)}
    ${G('dmD', DX + 260, DY - 10, dump(260))}
    ${P(`M${DX - 300} ${DY + 220} H${DX + 560}`, { w: 9, id: 'beltD' })}
    <g id="rowD">${[0, 1, 2, 3].map((i) => G('rw' + i, DX - 200 + i * 190, DY + 170, dump(150, i === 2 ? { crack: 1, crackCol: INK } : {}))).join('')}</g>
    ${G('xD', DX + 180, DY + 60, P('M-30 -30 L30 30 M30 -30 L-30 30', { w: 12, col: ACC }))}</g>`);
  region('rD', [[s(11), s(16, -0.3)]]);
  ['fillD', 'fgD', 'dmD', 'rowD', 'xD', 'hopD'].forEach(hide);
  K.chapter(S(11), 3, 6, '成型');
  K.cam(S(11), S(11, 1.0), [4500, 80, 5400, 760], 'right');
  say('d0', S(11), S(12, 0.3), [{ t: '第三步', size: 'M' }, { t: '成型', size: 'L' }], { stagger: 0.4 });
  const c1 = K.char('c1', 5330, 640, 44); hide('c1'); show('c1', s(12, 0.2)); c1.face(S(12, 0.4), 'surprised').emo(S(12, 0.6), 'ex', 1.6); fade('c1', s(13, -0.1));
  say('d1', S(12), EE(12, 0.3), [{ t: '饺子', size: 'M' }, { t: '大多是机器包的', size: 'L' }], { stagger: 0.6 });
  drawIn('shD', s(13, 0.2), 1.2);
  E.onFrame((t) => { const a = Math.max(0, t - s(13)) * 160; $('r1').setAttribute('transform', `translate(${DX - 330} ${DY - 70}) rotate(${f1(a)})`); $('r2').setAttribute('transform', `translate(${DX - 330} ${DY + 80}) rotate(${f1(-a)})`); });
  to($('dgD'), s(13, 0.2), 1.2, { sx: [1, 0.5] }, 'inOutSine');
  pop('hopD', s(13, 1.4));
  show('fillD', s(13, 1.6), 0.1); [0, 1, 2].forEach((i) => { set($('fd' + i), -10, { opacity: 0 }); to($('fd' + i), s(13, 1.6 + i * 0.45), 0.45, { opacity: [1, 1], y: [0, 195] }, 'inQuad'); to($('fd' + i), s(13, 1.6 + i * 0.45), 0.5, { x: [0, -i * 70] }, 'linear'); K.cue(K.k(s(13, 2.05 + i * 0.45)), 'drip', 0.35); });
  say('d2', S(13), EE(13, 0.3), [{ t: '压出面皮', size: 'L' }, { t: '馅一份份落上去', size: 'M', col: 'sub' }], { stagger: 1.2 });
  K.cam(S(14), S(14, 0.9), [4760, 60, 5560, 760], 'right');
  fade('fillD', s(14, 0.2));
  pop('fgD', s(14, 0.3)); to($('fgD'), s(14, 0.9), 0.25, { y: [0, 120] }, 'inQuad'); to($('fgD'), s(14, 1.2), 0.4, { y: 0 }, 'outCubic'); K.cue(K.k(s(14, 1.15)), 'thud', 0.6);
  pop('dmD', s(14, 1.2)); K.cue(K.k(s(14, 1.3)), 'pop_big', 0.5);
  say('d3', S(14), EE(14, 0.4), [{ t: '像手指的模具', size: 'M', col: 'sub' }, { t: '一捏一切', size: 'L' }], { stagger: 0.8 });
  fade('dmD', s(15, -0.1)); fade('fgD', s(15, -0.1));
  K.cam(S(15), S(15, 0.8), [4700, 260, 5560, 760], 'right');
  show('rowD', s(15, 0.1));
  E.onFrame((t) => { if (t < s(15)) return; const u = (t - s(15)) * 60; for (let i = 0; i < 4; i++) { let x = DX - 200 + i * 190 + u, y = DY + 170, rot = 0; if (i === 2 && t > s(15, 1.3)) { const v = Math.min(1, (t - s(15, 1.3)) / 0.6), ev = 1 - Math.pow(1 - v, 3); x = DX - 200 + i * 190 + 1.3 * 60 + ev * 60; y -= ev * 260; rot = -40 * ev; } $('rw' + i).setAttribute('transform', `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`); } });
  pop('xD', s(15, 1.0)); to($('rw2'), s(15, 1.7), 0.2, { opacity: 0 }, 'linear'); K.cue(K.k(s(15, 1.3)), 'swish', 0.6); fade('xD', s(15, 1.9));
  say('d4', S(15), EE(15, 0.5), [{ t: '包歪的 破皮的', size: 'M' }, { t: '挑出去', size: 'L' }], { stagger: 0.7 });

  // ============ E · 04 速冻: tunnel freezer → morph into the curve → 30 min, -18℃ ============
  const EX = 6700, EY = 460;
  svg(`<g id="rE">
    <g id="tunE"><rect x="${EX - 300}" y="${EY - 220}" width="600" height="360" rx="30" fill="none" stroke="${INK}" stroke-width="${SW}"/>
      ${P(`M${EX - 300} ${EY + 60} H${EX + 300}`, { w: 8, dash: '2 16' })}
      ${[-180, 0, 180].map((dx, i) => G('fl' + i, EX + dx, EY - 110, flake(42, 8))).join('')}
      ${T(EX, EY + 240, '-30 ~ -40℃', 64, { w: 900, num: 1 })}
      ${P(`M${EX - 560} ${EY + 150} H${EX + 560}`, { w: 9 })}</g></g>
    ${G('dmE', EX, EY + 100, dump(140))}`);
  // the freezing curve: x 0–30 min, y +10 … -25 ℃
  const GX0 = 8000, GY0 = 800, PXM = 24, PYC = 13;
  const gx = (m) => GX0 + m * PXM, gy = (c) => GY0 - (c + 25) * PYC;
  const fast = [[0, 8], [2, 2], [4, -0.8], [7, -2.6], [10, -5.2], [15, -10.5], [20, -15], [25, -18.3], [30, -20.5]].map(([m, c]) => [gx(m), gy(c)]);
  svg(`<g id="rE2">
    ${P(`M${GX0} ${gy(12)} V${GY0} H${gx(32)}`, { w: 9 })}
    <rect id="bandE" x="${GX0}" y="${f1(gy(-1))}" width="${30 * PXM}" height="${f1(gy(-5) - gy(-1))}" fill="${C.light}"/>
    ${P(`M${GX0} ${f1(gy(-18))} H${gx(31)}`, { w: 6, dash: '2 14', id: 'm18' })}
    <g id="m18t">${T(gx(31) + 16, gy(-18) + 14, '-18℃', 40, { w: 900, num: 1, a: 'start' })}</g>
    ${P(`M${gx(30)} ${GY0 - 14} V${GY0 + 14}`, { w: 8 })}
    ${T(gx(30), GY0 + 64, '30 分钟', 36, { w: 900 })}${T(GX0, GY0 + 64, '0', 36, { w: 900, num: 1 })}
    ${T(GX0 - 20, gy(0) + 12, '0℃', 34, { w: 900, num: 1, a: 'end' })}
    ${P(smooth(fast), { w: 12, col: ACC, id: 'cvE' })}
    ${G('dotE', fast[0][0], fast[0][1], `<circle r="18" fill="${ACC}"/>`)}</g>`);
  region('rE', [[s(16), s(18, 2.2)]]); region('rE2', [[s(18, 1.9), s(21, -0.3)]]);
  ['bandE', 'm18', 'm18t'].forEach(hide);
  K.chapter(S(16), 4, 6, '速冻');
  K.cam(S(16), S(16, 1.0), [6300, 160, 7140, 780], 'right');
  say('e0', S(16), S(17, 0.2), [{ t: '第四步', size: 'M' }, { t: '速冻', size: 'L' }], { stagger: 0.4 });
  const c2 = K.char('c2', 7060, 700, 46); hide('c2'); show('c2', s(17, 0.2)); c2.face(S(17, 0.3), 'determined').emo(S(17, 0.5), 'ex', 1.6); fade('c2', s(18, -0.1));
  say('e1', S(17), EE(17, 0.3), [{ t: '最关键的一步', size: 'L', col: 'acc' }], {});
  hide('dmE'); pop('dmE', s(18, 0.4)); K.cue(K.k(s(18, 0.4)), 'pop', 0.4);
  E.onFrame((t) => { for (let i = 0; i < 3; i++) $('fl' + i).setAttribute('transform', `translate(${EX + [-180, 0, 180][i]} ${EY - 110}) rotate(${f1(Math.max(0, t - s(16)) * 30 + i * 20)})`); });
  say('e2', S(18), EE(18, 0.2), [{ t: '速冻装置', size: 'M' }, { t: '-30 ~ -40℃', size: 'L', num: 1 }], { stagger: 0.6 });
  // match cut: the dumpling inside the tunnel flies to the start of the curve and becomes its dot
  K.cam(S(18, 1.9), S(18, 2.8), [7860, 220, 8900, 900], 'right');
  K.tr.morph(S(18, 1.9), S(18, 2.8), 'dmE', 'dotE');
  // the dot rides the curve; draw follows it
  const cvT0 = s(19, 0.3), cvT1 = s(20, 1.4);
  E.onFrame((t) => { const p = $('cvE'); const u = Math.min(1, Math.max(0, (t - cvT0) / (cvT1 - cvT0))); const L = p.getTotalLength(); const pt = p.getPointAtLength(L * u); p.style.strokeDasharray = `${L * u} ${L}`; if (t > s(18, 2.8)) $('dotE').setAttribute('transform', `translate(${f1(pt.x)} ${f1(pt.y)})`); });
  show('bandE', s(19, 1.2), 0.4); K.cue(K.k(s(19, 1.2)), 'whoosh_down', 0.5);
  say('e3', S(19), EE(19, 0.3), [{ t: '30 分钟内', size: 'L', num: 1 }, { t: '冲过一段关键温度', size: 'M', col: 'sub' }], { stagger: 0.9 });
  show('m18', s(20, 0.2)); show('m18t', s(20, 0.5)); K.cue(K.k(s(20, 1.4)), 'thud', 0.5);
  say('e4', S(20), EE(20, 0.5), [{ t: '中心', size: 'M' }, { t: '-18℃ 以下', size: 'L', num: 1 }], { stagger: 0.6 });
  K.shot(S(20));

  // ============ F · 05 包装 ============
  const FX = 9900, FY = 470;
  svg(`<g id="rF">
    <path d="M${FX - 200} ${FY - 200} V${FY + 200} Q${FX - 200} ${FY + 220} ${FX - 180} ${FY + 220} H${FX + 180} Q${FX + 200} ${FY + 220} ${FX + 200} ${FY + 200} V${FY - 200}" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
    <g id="inF">${[0, 1, 2, 3, 4, 5].map((i) => G('fp' + i, FX - 90 + (i % 3) * 90, FY - 520 - Math.floor(i / 3) * 70, dump(100))).join('')}</g>
    ${P(`M${FX - 210} ${FY - 200} H${FX + 210}`, { w: 22, id: 'topF', draw: 1 })}
    ${G('scF', FX, FY + 300, `<rect x="-260" y="-24" width="520" height="48" rx="10" fill="none" stroke="${INK}" stroke-width="9"/>${P('M-120 24 V70 M120 24 V70', { w: 9 })}`)}
    <g id="dtF">${T(FX + 330, FY - 60, '生产日期', 40, { w: 900, a: 'start' })}${P(`M${FX + 330} ${FY - 20} H${FX + 560}`, { w: 8, dash: '2 14' })}</g></g>`);
  region('rF', [[s(21), s(23, -0.3)]]);
  ['dtF'].forEach(hide);
  K.chapter(S(21), 5, 6, '包装');
  K.cam(S(21), S(21, 1.0), [9580, 140, 10420, 880], 'right');
  say('f0', S(21), S(22, 0.2), [{ t: '第五步', size: 'M' }, { t: '包装', size: 'L' }], { stagger: 0.4 });
  [0, 1, 2, 3, 4, 5].forEach((i) => { to($('fp' + i), s(22, 0.1 + i * 0.12), 0.55, { y: [0, i < 3 ? 600 : 560] }, 'inQuad'); });
  K.cue(K.k(s(22, 0.65)), 'pop', 0.4);
  to($('scF'), s(22, 1.3), 0.2, { y: [0, 10] }, 'outCubic'); to($('scF'), s(22, 1.5), 0.3, { y: 0 }, 'outBack'); K.cue(K.k(s(22, 1.3)), 'tick', 0.5);
  drawIn('topF', s(22, 1.9), 0.5); K.cue(K.k(s(22, 2.3)), 'thud', 0.5); show('dtF', s(22, 2.5));
  say('f1', S(22), EE(22, 0.6), [{ t: '装袋 称重', size: 'L' }, { t: '封口', size: 'M', col: 'sub' }], { stagger: 1.2 });

  // ============ G · 06 冷链 ============
  const HX = 11300, HY0 = 470;
  svg(`<g id="rG">
    ${G('stG', HX - 420, HY0, `<path d="M-130 110 V-50 L0 -130 L130 -50 V110 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${flake(40, 8)}${T(0, 190, '冷库', 36, { w: 900 })}`)}
    ${G('trG', HX, HY0, `<rect x="-150" y="-90" width="200" height="150" rx="14" fill="none" stroke="${INK}" stroke-width="${SW}"/><path d="M50 -40 H110 L150 10 V60 H50 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/><circle cx="-90" cy="80" r="26" fill="${BG}" stroke="${INK}" stroke-width="9"/><circle cx="100" cy="80" r="26" fill="${BG}" stroke="${INK}" stroke-width="9"/>${T(0, 190, '运输', 36, { w: 900 })}`)}
    ${G('frG', HX + 420, HY0, `<rect x="-130" y="-120" width="260" height="230" rx="16" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-130 -40 H130', { w: 8 })}${[-60, 0, 60].map((dx) => `<g transform="translate(${dx} 40)">${dump(48, { pleats: false, sw: 5 })}</g>`).join('')}${T(0, 190, '上架', 36, { w: 900 })}`)}
    ${P(`M${HX - 260} ${HY0 - 10} h80 m-24 -24 l24 24 l-24 24 M${HX + 180} ${HY0 - 10} h80 m-24 -24 l24 24 l-24 24`, { w: 9, id: 'arG' })}
    ${G('m18G', HX, HY0 - 280, T(0, 0, '-18℃', 90, { w: 900, num: 1, col: ACC }))}</g>`);
  region('rG', [[s(23), s(25, -0.4)]]);
  ['trG', 'frG', 'arG', 'm18G'].forEach(hide);
  K.chapter(S(23), 6, 6, '冷链');
  K.cam(S(23), S(23, 1.0), [10660, 120, 11940, 760], 'right');
  say('g0', S(23), S(24, 0.1), [{ t: '第六步', size: 'M' }, { t: '冷链', size: 'L' }], { stagger: 0.4 });
  pop('m18G', s(24, 0.3)); K.cue(K.k(s(24, 0.3)), 'pop_big', 0.5);
  show('arG', s(24, 1.6)); pop('trG', s(24, 1.6)); pop('frG', s(24, 2.4));
  to($('trG'), s(24, 1.9), 1.2, { x: [-20, 20] }, 'inOutSine');
  say('g1', S(24), EE(24, 0.5), [{ t: '-18℃ 以下', size: 'L', num: 1 }, { t: '一路都得冻着', size: 'M', col: 'sub' }], { stagger: 1.4 });

  // ============ H · 原理 ============
  const RY = 1800;
  // H1: why so hurried? a dumpling full of water
  svg(`<g id="rH1">
    ${G('dmH', 700, RY, dump(560))}
    <g id="wdH">${[[-140, -40], [-40, -120], [70, -60], [170, -10], [-60, 20], [40, 40]].map(([x, y], i) => G('wd' + i, 700 + x, RY + y, drop(0.7))).join('')}</g></g>`);
  region('rH1', [[s(25, -0.2), s(27, -0.4)]]);
  hide('wdH');
  const c3 = K.char('c3', 1080, RY + 260, 54); hide('c3');
  K.cut(S(25, -0.1), [300, RY - 360, 1260, RY + 340], 'right');
  show('c3', s(25, 0.1)); c3.face(S(25, 0.2), 'surprised').emo(S(25, 0.4), 'q', 2);
  say('h0', S(25), EE(25, 0.3), [{ t: '为什么', size: 'M' }, { t: '这么急？', size: 'XL' }], { stagger: 0.5 });
  show('wdH', s(26, 0.1), 0.1); [0, 1, 2, 3, 4, 5].forEach((i) => pop('wd' + i, s(26, 0.15 + i * 0.12))); K.cue(K.k(s(26, 0.2)), 'drip', 0.5);
  say('h1', S(26), EE(26, 0.3), [{ t: '饺子里', size: 'M' }, { t: '很多水', size: 'L' }], { stagger: 0.5 });
  fade('c3', s(27, -0.4));
  // H2: the band -1 … -5 ℃: slow lingers, fast dashes through (qualitative, no time axis numbers)
  const QX = 1900, QW = 900, qy = (c) => RY + 200 - (c + 12) * 34;
  const fastQ = [[0, 6], [80, 0.5], [150, -1.5], [230, -5.5], [330, -9], [QW, -11]].map(([x, c]) => [QX + x, qy(c)]);
  const slowQ = [[0, 6], [140, 0.5], [260, -1.2], [520, -2.6], [720, -4.6], [QW, -7]].map(([x, c]) => [QX + x, qy(c)]);
  svg(`<g id="rH2">
    <rect x="${QX}" y="${f1(qy(-1))}" width="${QW}" height="${f1(qy(-5) - qy(-1))}" fill="${C.light}"/>
    ${P(`M${QX} ${qy(7)} V${qy(-12)} H${QX + QW + 30}`, { w: 9 })}
    ${T(QX - 20, qy(-1) + 12, '-1℃', 34, { w: 900, num: 1, a: 'end' })}${T(QX - 20, qy(-5) + 12, '-5℃', 34, { w: 900, num: 1, a: 'end' })}
    ${T(QX + QW + 30, qy(-12) + 56, '时间', 32, { w: 900, a: 'end' })}
    ${P(smooth(slowQ), { w: 10, id: 'slQ', draw: 1, dash: '2 18' })}
    ${P(smooth(fastQ), { w: 12, col: ACC, id: 'faQ', draw: 1 })}
    <g id="lbQ">${T(QX + 640, qy(-2.2) - 30, '慢', 44, { w: 900 })}${T(QX + 330, qy(-9) + 70, '快', 44, { w: 900, col: ACC })}</g></g>`);
  region('rH2', [[s(27, -0.2), s(28, -0.3)]]);
  ['lbQ'].forEach(hide);
  K.cut(S(27, -0.1), [QX - 120, RY - 260, QX + QW + 60, RY + 280], 'right');
  drawIn('slQ', s(27, 0.3), 1.6); drawIn('faQ', s(27, 0.6), 0.9); show('lbQ', s(27, 1.8));
  say('h2', S(27), EE(27, 0.3), [{ t: '-1 ~ -5℃', size: 'L', num: 1 }, { t: '冰晶长得最快', size: 'M', col: 'acc' }], { stagger: 1.0 });
  // H3: slow → big jagged crystals tear the cells; thaw → juice runs out
  const cells = (cx, cy, id) => Array.from({ length: 9 }, (_, i) => `<rect id="${id}${i}" x="${cx - 270 + (i % 3) * 180}" y="${cy - 270 + Math.floor(i / 3) * 180}" width="170" height="170" rx="40" fill="none" stroke="${INK}" stroke-width="9"/>`).join('');
  const SX = 3500, FXc = 4700;
  const shard = (x, y, r, rot) => `<path d="M${x} ${y - r} L${x + r * 0.35} ${y - r * 0.1} L${x + r * 0.9} ${y + r * 0.1} L${x + r * 0.2} ${y + r * 0.35} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.25} L${x - r * 0.9} ${y - r * 0.05} L${x - r * 0.25} ${y - r * 0.2} Z" transform="rotate(${rot} ${x} ${y})" fill="${INK}"/>`;
  svg(`<g id="rH3">
    <g id="clS">${cells(SX, RY, 'cs')}</g>
    ${G('bgS', SX, RY, [[-90, -90, 95, 10], [90, 90, 110, -20], [-180, 120, 80, 30], [150, -160, 85, -10]].map(([x, y, r, rot]) => shard(x, y, r, rot)).join(''))}
    <g id="jcS">${[0, 1, 2, 3].map((i) => G('jc' + i, SX - 150 + i * 100, RY + 300, drop(0.8, ACC, ACC))).join('')}</g></g>`);
  region('rH3', [[s(28, -0.2), s(30, -0.3)]]);
  hide('bgS'); hide('jcS');
  K.cut(S(28, -0.1), [SX - 380, RY - 360, SX + 380, RY + 420], 'right');
  show('bgS', s(28, 1.2), 0.1); to($('bgS'), s(28, 1.2), 1.4, { scale: [0.2, 1] }, 'outCubic');
  K.cue(K.k(s(28, 2.2)), 'thud', 0.5);
  E.onFrame((t) => { const torn = t > s(28, 2.4); for (let i = 0; i < 9; i++) $('cs' + i).setAttribute('stroke-dasharray', torn && [0, 2, 4, 6, 8].includes(i) ? '40 26' : 'none'); });
  say('h3', S(28), EE(28, 0.3), [{ t: '冻得慢', size: 'M' }, { t: '冰晶大 撑破组织', size: 'L' }], { stagger: 0.9 });
  fade('bgS', s(29, 0.1), 0.6);
  show('jcS', s(29, 0.4), 0.1); [0, 1, 2, 3].forEach((i) => to($('jc' + i), s(29, 0.4 + i * 0.15), 0.9, { opacity: [1, 0], y: [-120, 120] }, 'inQuad')); K.cue(K.k(s(29, 0.6)), 'drip', 0.6);
  say('h4', S(29), EE(29, 0.4), [{ t: '一化冻', size: 'M' }, { t: '汁水流走', size: 'L', col: 'acc' }], { stagger: 0.5 });
  // H4: fast → small even crystals, cells intact
  svg(`<g id="rH4">
    <g id="clF">${cells(FXc, RY, 'cf')}</g>
    <g id="smF">${Array.from({ length: 9 }, (_, i) => Array.from({ length: 4 }, (_, j) => `<circle cx="${FXc - 270 + (i % 3) * 180 + 55 + (j % 2) * 60}" cy="${RY - 270 + Math.floor(i / 3) * 180 + 55 + Math.floor(j / 2) * 60}" r="11" fill="${INK}"/>`).join('')).join('')}</g>
    ${G('umF', FXc, RY + 360, T(0, 0, '&lt;100 微米', 60, { w: 900, num: 1, col: ACC }))}</g>`);
  region('rH4', [[s(30, -0.2), s(31, -0.3)]]);
  hide('smF'); hide('umF');
  K.cut(S(30, -0.1), [FXc - 380, RY - 360, FXc + 380, RY + 420], 'right');
  show('smF', s(30, 1.0), 0.5); K.cue(K.k(s(30, 1.0)), 'pop', 0.4); pop('umF', s(30, 2.6));
  say('h5', S(30), EE(30, 0.4), [{ t: '冻得快', size: 'M' }, { t: '冰晶小而匀', size: 'L' }], { stagger: 0.7 });
  // H5: liquid nitrogen vs ordinary quick-freezing: fewer cracked skins
  const LX = 6000;
  svg(`<g id="rH5">
    ${G('lnH', LX - 260, RY - 40, `<path d="M-50 -170 V-60 L-130 120 Q-140 150 -110 150 H110 Q140 150 130 120 L50 -60 V-170" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${P('M-70 -170 H70', { w: SW })}${T(0, 230, '液氮', 40, { w: 900 })}`)}
    ${G('dLN', LX + 120, RY - 120, dump(240))}
    ${G('dTU', LX + 120, RY + 180, dump(240, { crack: 1, crackCol: INK }))}
    <g id="lbH5">${T(LX + 300, RY - 110, '液氮', 40, { w: 900, a: 'start' })}${T(LX + 300, RY + 190, '普通速冻', 40, { w: 900, a: 'start' })}</g>
    ${G('okH5', LX + 120, RY - 290, `<circle r="40" fill="${ACC}"/>${P('M-18 2 L-5 15 L20 -14', { w: 9, col: BG })}`)}</g>`);
  region('rH5', [[s(31, -0.2), s(32, -0.3)]]);
  ['dLN', 'dTU', 'lbH5', 'okH5'].forEach(hide);
  K.cut(S(31, -0.1), [LX - 460, RY - 380, LX + 560, RY + 340], 'right');
  pop('lnH', s(31, 0.2)); pop('dLN', s(31, 1.2)); pop('dTU', s(31, 1.6)); show('lbH5', s(31, 1.8)); pop('okH5', s(31, 2.6)); K.cue(K.k(s(31, 2.6)), 'pop', 0.5);
  say('h6', S(31), EE(31, 0.3), [{ t: '液氮急冻', size: 'M' }, { t: '冻裂更少', size: 'L', col: 'acc' }], { stagger: 1.1 });
  // H6: the conclusion
  const ZX = 7400;
  svg(`<g id="rH6">${G('dmZ', ZX, RY, dump(460))}${waves('wvZ', ZX, RY - 300, 3, 100, 140)}</g>`);
  region('rH6', [[s(32, -0.2), null]]);
  K.cut(S(32, -0.1), [ZX - 360, RY - 460, ZX + 360, RY + 260], 'right');
  ['wvZ0', 'wvZ1', 'wvZ2'].forEach((id, i) => drawIn(id, s(32, 0.4 + i * 0.15), 0.9));
  const c4 = K.char('c4', ZX + 300, RY + 200, 50); hide('c4'); show('c4', s(32, 0.2)); c4.face(S(32, 1.0), 'happy').emo(S(32, 1.2), 'spark', 2);
  say('h7', S(32), EE(32, 0.6), [{ t: '不是冻得久', size: 'M', col: 'sub' }, { t: '是冻得快', size: 'XL', col: 'acc' }], { stagger: 1.4 });
  K.shot(S(32));
  // share frame
  K.tr.dot(EE(32, 0.3), EE(32, 0.7), [ZX, RY]);
  K.share(EE(32, 0.7), S(33, 0.4), {
    hook: '冻得快', line: '速冻饺子，不是冻得越久越好，是冻得越快越好', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + (y1 - y0) * 0.08, w = Math.min(x1 - x0, (y1 - y0) * 1.4) * 0.7, h = w * 0.56;
      g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = C.ink; g.lineWidth = Math.max(9, w * 0.03);
      g.beginPath(); g.moveTo(cx - w / 2, cy + h * 0.15); g.quadraticCurveTo(cx - w * 0.42, cy - h * 0.95, cx, cy - h * 0.95); g.quadraticCurveTo(cx + w * 0.42, cy - h * 0.95, cx + w / 2, cy + h * 0.15); g.quadraticCurveTo(cx, cy + h * 0.62, cx - w / 2, cy + h * 0.15); g.closePath(); g.stroke();
      g.lineWidth = Math.max(6, w * 0.02);
      [-0.3, -0.15, 0, 0.15, 0.3].forEach((u) => { const x = cx + u * w, y = cy - 0.95 * h + Math.pow(Math.abs(u) * 2, 2) * 1.1 * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.035, y + h * 0.08, x + w * 0.025, y + h * 0.24); g.stroke(); });
      // a fast downward arrow in the accent
      g.strokeStyle = C.acc; g.lineWidth = Math.max(9, w * 0.03);
      const ax = cx + w * 0.62, ay0 = cy - h * 0.9, ay1 = cy + h * 0.5;
      g.beginPath(); g.moveTo(ax, ay0); g.lineTo(ax, ay1); g.moveTo(ax - w * 0.06, ay1 - w * 0.07); g.lineTo(ax, ay1); g.lineTo(ax + w * 0.06, ay1 - w * 0.07); g.stroke();
    },
  });

  // ============ I · 用得上: how to pick a bag ============
  const IX = 9000;
  const bag = (inner) => `<path d="M-200 -220 V200 Q-200 220 -180 220 H180 Q200 220 200 200 V-220 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${P('M-210 -220 H210', { w: 22 })}${inner}`;
  const loose = [[-100, -80], [60, -100], [-40, 30], [110, 40], [-110, 140], [50, 150]].map(([x, y]) => `<g transform="translate(${x} ${y})">${dump(110, { sw: 6 })}</g>`).join('');
  const clump = `<g transform="translate(0 60)"><path d="M-150 60 Q-170 -80 -40 -110 Q60 -140 140 -60 Q190 10 130 90 Q0 140 -150 60 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${[-90, -10, 70].map((x, i) => `<path d="M${x} ${-60 + i * 30} q30 10 60 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>` + Array.from({ length: 10 }, () => { const x = R(-170, 170), y = R(-190, -110); return `<path d="M${f1(x)} ${f1(y - 12)} L${f1(x + 10)} ${f1(y)} L${f1(x)} ${f1(y + 12)} L${f1(x - 10)} ${f1(y)} Z" fill="${INK}"/>`; }).join('');
  svg(`<g id="rI">
    ${G('hdI', IX, RY, `<path d="M-160 120 Q-200 -60 -80 -110 L60 -150 Q110 -160 110 -110 Q110 -80 70 -70 L-10 -50 Q60 -40 90 0 Q120 50 70 110 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>`)}
    ${G('bgA', IX - 260, RY, bag(loose))}
    ${G('okI', IX - 260, RY - 330, `<circle r="46" fill="${ACC}"/>${P('M-20 2 L-6 16 L22 -16', { w: 10, col: BG })}`)}
    ${G('bgB', IX + 260, RY, bag(clump))}
    ${G('wnI', IX + 260, RY - 330, `<circle r="46" fill="none" stroke="${INK}" stroke-width="10"/>${P('M0 -22 V6', { w: 11 })}<circle cy="22" r="6" fill="${INK}"/>`)}</g>`);
  region('rI', [[s(33, 0.0), s(36, -0.4)]]);
  ['bgA', 'okI', 'bgB', 'wnI'].forEach(hide);
  K.cut(S(33, 0.0), [IX - 380, RY - 300, IX + 380, RY + 280], 'right');
  to($('hdI'), s(33, 0.6), 0.3, { sx: [1, 0.9] }, 'outCubic'); to($('hdI'), s(33, 0.9), 0.3, { sx: 1 }, 'outBack');
  say('i0', S(33), EE(33, 0.3), [{ t: '买的时候', size: 'M', col: 'sub' }, { t: '捏一捏', size: 'L' }], { stagger: 0.6 });
  fade('hdI', s(34, -0.2), 0.2);
  K.cam(S(34), S(34, 0.8), [IX - 620, RY - 420, IX + 620, RY + 300], 'right');
  pop('bgA', s(34, 0.2)); pop('okI', s(34, 1.4)); K.cue(K.k(s(34, 1.4)), 'pop', 0.5);
  say('i1', S(34), EE(34, 0.4), [{ t: '硬邦邦', size: 'L' }, { t: '一个个分得开', size: 'M', col: 'acc' }], { stagger: 0.8 });
  pop('bgB', s(35, 0.3)); pop('wnI', s(35, 2.0)); K.cue(K.k(s(35, 2.0)), 'thud', 0.5);
  say('i2', S(35), EE(35, 0.4), [{ t: '有冰碴 粘成坨', size: 'L' }, { t: '可能化过又冻上', size: 'M', col: 'sub' }], { stagger: 1.4 });
  K.shot(S(35));
  // freezer at home
  const JX = 10400;
  svg(`<g id="rJ">${G('fzJ', JX, RY, `<rect x="-180" y="-260" width="360" height="520" rx="26" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-180 -60 H180 M120 -200 V-120 M120 0 V80', { w: 9 })}<g transform="translate(-40 -160)">${flake(46, 8, ACC)}</g>`)}</g>`);
  region('rJ', [[s(36, -0.1), null]]);
  const c5 = K.char('c5', JX + 300, RY + 200, 50); hide('c5');
  K.cut(S(36, 0.0), [JX - 420, RY - 340, JX + 420, RY + 320], 'right');
  show('c5', s(36, 0.2)); c5.face(S(36, 0.3), 'relieved');
  say('i3', S(36), EE(36, 0.6), [{ t: '买回家', size: 'M', col: 'sub' }, { t: '尽快冷冻', size: 'L' }], { stagger: 0.6 });

  flushSay();

  // ============ end card ============
  K.end(EE(36, 1.0), {
    line: '挑硬邦邦、分得开的，买回家尽快冷冻',
    sources: '参考：《速冻食品生产许可证审查细则》 · 宋家臻《生产速冻水饺的工艺要求》肉类研究 1996 · 专利 CN202603494U · Zhu 等 Food Sci Nutr 2025 · 黄忠民等 农业工程学报 2015 · 中国质量新闻网 消费指南',
  });
  K.done();
};
