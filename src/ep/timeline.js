// 造个明白 · 第 7 期 · 一袋面粉是怎么做的 · cobalt (blue ground) · ink = white = flour / endosperm; accent orange = 麦皮 (bran), the one thing the whole film is about separating · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'cobalt', name: '造个明白', dur: BUILD.dur || 180, vo: window.VO, amp });
  const C = K.C, to = E.to, set = E.set, $ = K.$;
  // frame a little tighter than the boxes written below (the 9:16 picture area is short and wide)
  { const tight = (bx, f = 0.9) => { const cx = (bx[0] + bx[2]) / 2, cy = (bx[1] + bx[3]) / 2, hw = (bx[2] - bx[0]) / 2 * f, hh = (bx[3] - bx[1]) / 2 * f; return [cx - hw, cy - hh, cx + hw, cy + hh]; };
    const cam0 = K.cam, cut0 = K.cut; K.cam = (k0, k1, bx, ...r) => cam0(k0, k1, tight(bx), ...r); K.cut = (k, bx, ...r) => cut0(k, tight(bx), ...r); }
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
  const rng = E.rng(20261224);
  const R = (a, b) => a + (b - a) * rng();
  const f1 = (v) => v.toFixed(1);

  // ---- drawings. white = flour / endosperm; orange (ACC) = bran only.
  // a whole grain, outline only (bran shown only once it is cut open)
  const grain = (sc = 1, fill = BG) => `<ellipse rx="${f1(34 * sc)}" ry="${f1(20 * sc)}" fill="${fill}" stroke="${INK}" stroke-width="${f1(Math.max(4, 6 * sc))}"/><path d="M${f1(-22 * sc)} 0 Q0 ${f1(-7 * sc)} ${f1(22 * sc)} 0" fill="none" stroke="${INK}" stroke-width="${f1(Math.max(3, 4 * sc))}" stroke-linecap="round"/>`;
  // cross-section: orange bran ring, white endosperm, a small germ at one end, crease notch at the bottom
  const xsec = (rx, ry, o = {}) => `<ellipse rx="${rx}" ry="${ry}" fill="${ACC}"/><ellipse rx="${rx - (o.bw || 22)}" ry="${ry - (o.bw || 22)}" fill="${INK}"/>${o.germ === false ? '' : `<ellipse cx="${rx - (o.bw || 22) - 26}" cy="${ry * 0.35}" rx="26" ry="20" fill="${BG}" stroke="${INK}" stroke-width="6"/>`}`;
  const flake = (sc = 1, rot = 0) => `<path transform="rotate(${rot})" d="M${-40 * sc} 0 Q0 ${-26 * sc} ${40 * sc} 0 Q0 ${-12 * sc} ${-40 * sc} 0 Z" fill="${ACC}" stroke="${ACC}" stroke-width="6" stroke-linejoin="round"/>`;
  const bag = (w = 300, h = 380, lab = '小麦粉') => `<path d="M${-w / 2} ${-h / 2 + 30} L${-w / 2 + 10} ${h / 2 - 20} Q${-w / 2 + 14} ${h / 2} ${-w / 2 + 40} ${h / 2} H${w / 2 - 40} Q${w / 2 - 14} ${h / 2} ${w / 2 - 10} ${h / 2 - 20} L${w / 2} ${-h / 2 + 30} Z" fill="${INK}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${P(`M${-w / 2 + 6} ${-h / 2 + 30} ${Array.from({ length: 6 }, (_, i) => `L${f1(-w / 2 + 6 + (i + 0.5) * (w - 12) / 6)} ${-h / 2 + (i % 2 ? 30 : 4)}`).join(' ')} L${w / 2 - 6} ${-h / 2 + 30}`, { w: 10 })}${lab ? T(0, 24, lab, Math.round(w * 0.2), { w: 900, col: BG }) : ''}`;
  const pile = (w = 420, h = 160) => `<path d="M${-w / 2} 0 Q${-w / 4} ${-h * 0.3} ${-w * 0.08} ${-h} Q0 ${-h * 1.06} ${w * 0.08} ${-h} Q${w / 4} ${-h * 0.3} ${w / 2} 0 Z" fill="${INK}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>`;
  const drop = (sc = 1, col = INK, fill = 'none') => `<path d="M0 ${-40 * sc} C${-22 * sc} ${-8 * sc} ${-28 * sc} ${6 * sc} ${-28 * sc} ${16 * sc} a${28 * sc} ${28 * sc} 0 0 0 ${56 * sc} 0 C${28 * sc} ${6 * sc} ${22 * sc} ${-8 * sc} 0 ${-40 * sc} Z" fill="${fill}" stroke="${col}" stroke-width="8"/>`;
  const clock = (r, hid) => `<circle r="${r}" fill="none" stroke="${INK}" stroke-width="9"/><path id="${hid}" d="M0 0 V${-r * 0.65}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  // a fluted roll seen end-on: a ring with teeth; the inner group (id) is what turns
  const roll = (id, r = 120, teeth = 18, smooth = false) => `<g id="${id}"><circle r="${r}" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>${smooth ? '' : Array.from({ length: teeth }, (_, i) => `<path transform="rotate(${f1(i * 360 / teeth)})" d="M-9 ${-r + 2} L0 ${-r - 16} L9 ${-r + 2}" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`).join('')}<circle r="${r * 0.22}" fill="${INK}"/>${P(`M0 0 V${-r * 0.7}`, { w: 8 })}</g>`;
  const dots = (n, x0, y0, w, h, r = 7, col = INK, seed = 1) => { let o = ''; for (let i = 0; i < n; i++) { const u = ((i * 7919 + seed * 131) % 997) / 997, v = ((i * 6271 + seed * 71) % 991) / 991; o += `<circle cx="${f1(x0 + u * w)}" cy="${f1(y0 + v * h)}" r="${r}" fill="${col}"/>`; } return o; };
  const arrowR = (x, y, len, w = 10) => P(`M${x} ${y} H${x + len} M${x + len - 26} ${y - 22} L${x + len} ${y} L${x + len - 26} ${y + 22}`, { w });
  const arrowU = (x, y, len, w = 9) => P(`M${x} ${y} V${y - len} M${x - 18} ${y - len + 22} L${x} ${y - len} L${x + 18} ${y - len + 22}`, { w });
  const label = (t, fs = 48) => T(0, fs * 0.36, t, fs, { w: 900 });

  // ============ A · hook: a heap of flour and its bag, close up; a drop of water falls on the grains ============
  svg(`<g id="rA">
    ${G('bgA', 900, 380, bag(300, 400))}
    ${G('plA', 620, 640, pile(440, 200))}
    <g id="grA">${Array.from({ length: 9 }, (_, i) => G('ga' + i, 400 + (i % 5) * 80 + (i > 4 ? 40 : 0), 260 + (i > 4 ? 60 : 0), `<g transform="rotate(${(i * 47) % 60 - 30})">${grain(1.05)}</g>`)).join('')}</g>
    ${G('dpA', 560, 150, drop(1.1, INK, INK))}
    <g id="ckA">${G('ckAg', 980, 640, clock(56, 'ckAh'))}${T(980, 750, '十几个小时', 48, { w: 900 })}</g>
    ${G('qA', 360, 330, T(0, 50, '?', 160, { w: 900, num: 1 }))}</g>`);
  const c0 = K.char('c0', 380, 700, 54);
  region('rA', [[-1, e(3, 0.2)]]); fade('c0', s(2, 0.2));
  ['grA', 'dpA', 'ckA', 'qA'].forEach(hide);
  K.cut(0, [300, 140, 1100, 800], 'right');
  to($('plA'), 0.05, 0.6, { scale: [0.9, 1] }, 'outBack'); to($('bgA'), 0.15, 0.6, { scale: [0.9, 1] }, 'outBack');
  // the grains replace the heap: flour → back to wheat
  fade('plA', s(0, 1.4), 0.3); show('grA', s(0, 1.4), 0.1); for (let i = 0; i < 9; i++) pop('ga' + i, s(0, 1.45 + i * 0.05));
  show('dpA', s(0, 2.3), 0.1); to($('dpA'), s(0, 2.3), 0.7, { y: [0, 100] }, 'inQuad'); to($('dpA'), s(0, 3.0), 0.2, { opacity: 0 }, 'linear'); K.cue(K.k(s(0, 3.0)), 'drip', 0.7);
  pop('qA', s(0, 3.1)); K.cue(K.k(s(0, 3.1)), 'pop', 0.5);
  c0.face(S(0, 1.0), 'surprised').emo(S(0, 3.1), 'q', 2.2);
  say('a0', S(0), EE(0, 0.3), [{ t: '面粉是干的', size: 'M', col: 'sub' }, { t: '磨之前 先给麦子加水？', size: 'L' }], { stagger: 1.4 });
  fade('qA', s(1, 0.1));
  show('ckA', s(1, 0.8)); E.onFrame((t) => { $('ckAh').setAttribute('transform', `rotate(${f1(Math.max(0, t - s(1, 0.8)) * 300)})`); }); K.cue(K.k(s(1, 0.8)), 'tick', 0.5);
  c0.face(S(1, 1.0), 'worried');
  say('a1', S(1), EE(1, -0.05), [{ t: '加完水', size: 'M', col: 'sub' }, { t: '还要放十几个小时', size: 'L' }], { stagger: 0.8 });
  say('a2', S(2), EE(2, 0.6), [{ t: '造个明白', size: 'XL' }, { t: '第 7 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  say('a3', S(3), EE(3, 0.3), [{ t: '一粒麦子', size: 'M' }, { t: '怎么变成一袋面粉？', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · inside the grain: whole grain → cross-section (match cut); bran ring vs endosperm ============
  const BX = 1900, BY = 470;
  svg(`<g id="rB">
    ${G('gwB', BX - 20, BY - 20, `<g transform="rotate(-15)">${grain(6.2)}</g>`)}
    ${G('xsB', BX - 80, BY + 10, `<g id="xsBi">${xsec(260, 190)}</g>`)}
    <g id="lbB">${P(`M${BX + 140} ${BY - 150} L${BX + 250} ${BY - 240}`, { w: 7 })}${T(BX + 260, BY - 250, '麦皮', 52, { w: 900, a: 'start', col: ACC })}</g>
    <g id="leB">${T(BX - 80, BY + 30, '胚乳', 64, { w: 900, col: BG })}</g>
    <g id="pcB">${T(BX - 80, BY + 330, '约占八成', 56, { w: 900 })}</g>
    <g id="spB">${G('spL', BX - 80, BY + 10, `<path d="M0 -190 A260 190 0 0 0 0 190" fill="none" stroke="${ACC}" stroke-width="22"/>`)}${G('spR', BX - 80, BY + 10, `<path d="M0 -190 A260 190 0 0 1 0 190" fill="none" stroke="${ACC}" stroke-width="22"/>`)}</g></g>`);
  region('rB', [[s(4, -0.2), s(8, -0.3)]]);
  ['xsB', 'lbB', 'leB', 'pcB', 'spB'].forEach(hide);
  K.cam(S(4, -0.2), S(4, 0.6), [BX - 470, BY - 340, BX + 470, BY + 420], 'right');
  pop('gwB', s(4, 0.1));
  K.tr.morph(S(4, 1.0), S(4, 1.8), 'gwB', 'xsB'); show('xsB', s(4, 1.6), 0.3); K.cue(K.k(s(4, 1.2)), 'swish', 0.5);
  say('b0', S(4), EE(4, 0.3), [{ t: '先看麦粒里面', size: 'L' }], {});
  pop('lbB', s(5, 0.4)); K.cue(K.k(s(5, 0.4)), 'pop', 0.5);
  pop('leB', s(5, 1.6)); pop('pcB', s(5, 2.6)); K.cue(K.k(s(5, 2.6)), 'tick', 0.5);
  say('b1', S(5), EE(5, 0.3), [{ t: '外面是麦皮', size: 'M', col: 'acc' }, { t: '里面是胚乳', size: 'L' }, { t: '约占八成', size: 'M', col: 'sub' }], { stagger: 1.2 });
  to($('lbB'), s(6, 0.2), 0.4, { opacity: 0.3 }, 'linear');
  say('b2', S(6), EE(6, 0.3), [{ t: '面粉要的', size: 'M', col: 'sub' }, { t: '就是胚乳', size: 'L' }], { stagger: 0.6 });
  // 7: the bran ring tries to come off — two halves pull apart, the endosperm stays
  fade('pcB', s(7, 0.1)); fade('lbB', s(7, 0.1)); show('spB', s(7, 0.6), 0.1);
  to($('xsBi'), s(7, 0.6), 0.1, { opacity: 0 }, 'linear');
  svg(`<g id="enB">${G('enBi', BX - 80, BY + 10, `<ellipse rx="238" ry="168" fill="${INK}"/>`)}${T(BX - 80, BY + 40, '胚乳', 64, { w: 900, col: BG })}</g>`);
  set($('enB'), -10, { opacity: 0 }); set($('enB'), s(7, 0.6), { opacity: 1 }); to($('enB'), s(8, -0.3), 0.3, { opacity: 0 }, 'linear');
  fade('leB', s(7, 0.6), 0.05);
  to($('spL'), s(7, 0.7), 0.9, { x: [0, -90] }, 'outBackSoft'); to($('spR'), s(7, 0.7), 0.9, { x: [0, 90] }, 'outBackSoft'); K.cue(K.k(s(7, 0.7)), 'whoosh_up', 0.4);
  const c1 = K.char('c1', BX + 330, BY + 260, 46); hide('c1'); show('c1', s(7, 0.3)); c1.face(S(7, 0.5), 'determined'); fade('c1', s(8, -0.4));
  say('b3', S(7), EE(7, 0.4), [{ t: '难的是', size: 'M', col: 'sub' }, { t: '和麦皮分干净', size: 'L' }], { stagger: 0.6 });

  // ============ C · 01 清理: sieve, stone, magnet ============
  const CX = 3300, CY = 470;
  svg(`<g id="rC">
    ${G('svC', CX - 280, CY - 90, `<rect x="-150" y="-40" width="300" height="80" rx="14" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-130 0 H130', { w: 4, dash: '2 18' })}` + `<g id="svCg">${[-80, 0, 80].map((x) => `<g transform="translate(${x} -78)">${grain(0.8)}</g>`).join('')}</g>` + label('筛子', 44).replace('y="15.84"', 'y="120"'))}
    ${G('stC', CX + 10, CY - 90, `<path d="M-70 20 Q-80 -40 -10 -50 Q70 -60 70 0 Q70 50 0 50 Q-60 52 -70 20 Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${T(0, 130, '石子', 44, { w: 900 })}`)}
    ${G('mgC', CX + 290, CY - 90, `<path d="M-60 -60 V10 A60 60 0 0 0 60 10 V-60" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="butt"/><rect x="-75" y="-82" width="30" height="24" fill="${INK}"/><rect x="45" y="-82" width="30" height="24" fill="${INK}"/>${T(0, 130, '铁屑', 44, { w: 900 })}`)}
    <g id="feC">${[0, 1, 2, 3].map((i) => G('fe' + i, CX + 250 + i * 26, CY + 120, `<rect x="-8" y="-3" width="16" height="6" rx="2" fill="${INK}" transform="rotate(${i * 40})"/>`)).join('')}</g>
    <g id="cgC">${Array.from({ length: 10 }, (_, i) => G('cg' + i, CX - 300 + i * 66, CY + 260, `<g transform="rotate(${(i * 37) % 50 - 25})">${grain(0.9)}</g>`)).join('')}</g></g>`);
  region('rC', [[s(8, -0.1), s(10, -0.3)]]);
  ['svC', 'stC', 'mgC', 'feC', 'cgC'].forEach(hide);
  K.chapter(S(8), 1, 7, '清理');
  K.cam(S(8, -0.1), S(8, 0.8), [CX - 460, CY - 330, CX + 460, CY + 400], 'right');
  say('c0', S(8), S(9, 0.2), [{ t: '第一步', size: 'M' }, { t: '清理', size: 'L' }], { stagger: 0.4 });
  pop('svC', s(9, 0.1)); E.onFrame((t) => { const u = t - s(9, 0.3); $('svCg').setAttribute('transform', u > 0 && u < 1.6 ? `translate(${f1(Math.sin(u * 30) * 6)} 0)` : ''); }); K.cue(K.k(s(9, 0.3)), 'tick', 0.4);
  pop('stC', s(9, 1.7)); K.cue(K.k(s(9, 1.7)), 'pop', 0.4);
  pop('mgC', s(9, 3.0)); show('feC', s(9, 3.0)); for (let i = 0; i < 4; i++) to($('fe' + i), s(9, 3.3 + i * 0.08), 0.45, { x: [0, 40 - i * 26], y: [0, -150] }, 'inQuad'); K.cue(K.k(s(9, 3.6)), 'tick', 0.5);
  show('cgC', s(9, 4.0));
  say('c1', S(9), EE(9, 0.4), [{ t: '筛子 去石机 磁铁', size: 'M', col: 'sub' }, { t: '杂物挑干净', size: 'L' }], { stagger: 1.6 });

  // ============ D · 02 润麦: add water, wait; bran gets tough, endosperm loosens ============
  const DX = 4700, DY = 470;
  svg(`<g id="rD">
    <g id="gdD">${Array.from({ length: 12 }, (_, i) => G('gd' + i, DX - 300 + (i % 6) * 80, DY - 170 + Math.floor(i / 6) * 60, `<g transform="rotate(${(i * 41) % 60 - 30})">${grain(1)}</g>`)).join('')}</g>
    <g id="wdD">${[0, 1, 2, 3].map((i) => G('wd' + i, DX - 240 + i * 110, DY - 400, drop(0.7, INK, INK))).join('')}</g>
    <g id="ckD">${G('ckDg', DX + 300, DY - 140, clock(62, 'ckDh'))}${T(DX + 300, DY - 20, '十几小时~一天多', 40, { w: 900 })}</g>
    ${G('xsD', DX - 90, DY + 230, `<g id="xsDi">${xsec(170, 120, { bw: 16, germ: false })}</g><g id="lsD">${dots(26, -120, -80, 240, 160, 9, BG, 3)}</g>`)}
    <g id="tgD">${T(DX + 220, DY + 170, '麦皮', 46, { w: 900, a: 'start', col: ACC })}${T(DX + 220, DY + 230, '更韧 不易碎', 40, { w: 700, a: 'start' })}</g>
    <g id="loD">${T(DX + 220, DY + 320, '胚乳', 46, { w: 900, a: 'start' })}${T(DX + 220, DY + 380, '变松 好磨', 40, { w: 700, a: 'start' })}</g></g>`);
  region('rD', [[s(10, -0.1), s(14, -0.3)]]);
  ['gdD', 'wdD', 'ckD', 'xsD', 'tgD', 'loD'].forEach(hide); set($('lsD'), -10, { opacity: 0 });
  K.chapter(S(10), 2, 7, '润麦');
  K.cam(S(10, -0.1), S(10, 0.8), [DX - 440, DY - 420, DX + 480, DY + 120], 'right');
  show('gdD', s(10, 0.3));
  say('d0', S(10), S(11, 0.2), [{ t: '第二步', size: 'M' }, { t: '润麦', size: 'L' }], { stagger: 0.4 });
  show('wdD', s(11, 0.2), 0.1); for (let i = 0; i < 4; i++) to($('wd' + i), s(11, 0.2 + i * 0.15), 0.7, { y: [0, 230], opacity: [1, 0] }, 'inQuad'); K.cue(K.k(s(11, 0.7)), 'drip', 0.6);
  show('ckD', s(11, 1.6)); E.onFrame((t) => { $('ckDh').setAttribute('transform', `rotate(${f1(Math.max(0, t - s(11, 1.6)) * 360)})`); }); K.cue(K.k(s(11, 1.6)), 'tick', 0.5);
  say('d1', S(11), EE(11, 0.4), [{ t: '加水 再放上', size: 'M', col: 'sub' }, { t: '十几小时到一天多', size: 'L' }], { stagger: 0.8 });
  // 12–13: close on one cross-section
  K.cam(S(12, -0.3), S(12, 0.5), [DX - 400, DY - 40, DX + 560, DY + 470], 'right');
  to($('gdD'), s(12, -0.3), 0.3, { opacity: 0.2 }, 'linear'); fade('ckD', s(12, -0.3));
  pop('xsD', s(12, 0.1)); pop('tgD', s(12, 0.8)); K.cue(K.k(s(12, 0.8)), 'pop', 0.5);
  E.onFrame((t) => { const u = t - s(12, 1.0); const k = u > 0 && u < 1.6 ? 1 + 0.06 * Math.sin(u * 8) * (1 - u / 1.6) : 1; $('xsDi').setAttribute('transform', `scale(${f1(k * 100) / 100} ${f1((2 - k) * 100) / 100})`); });
  say('d2', S(12), EE(12, 0.3), [{ t: '麦皮吸了水', size: 'M', col: 'sub' }, { t: '更韧 不容易碎', size: 'L' }], { stagger: 0.8 });
  pop('loD', s(13, 0.6)); show('lsD', s(13, 0.6), 0.5); K.cue(K.k(s(13, 0.6)), 'pop', 0.4);
  say('d3', S(13), EE(13, 0.4), [{ t: '里面的胚乳', size: 'M', col: 'sub' }, { t: '反而变松 好磨', size: 'L' }], { stagger: 0.8 });

  // ============ E · 03 皮磨: two fluted rolls, fast and slow; the first pass only opens the grain ============
  const EX = 6200, EYc = 470;
  svg(`<g id="rE">
    ${G('r1E', EX - 125, EYc - 20, roll('r1Ei', 120, 18))}
    ${G('r2E', EX + 125, EYc - 20, roll('r2Ei', 120, 18))}
    ${G('fsE', EX - 125, EYc - 220, T(0, 0, '快', 50, { w: 900 }))}${G('slE', EX + 125, EYc - 220, T(0, 0, '慢', 50, { w: 900 }))}
    ${G('giE', EX, EYc - 330, `<g transform="rotate(90)">${grain(1.6)}</g>`)}
    <g id="opE">${G('opL', EX - 40, EYc + 290, `<path d="M0 -60 A90 60 0 0 0 0 60 Z" fill="${INK}" stroke="${ACC}" stroke-width="14" stroke-linejoin="round"/>`)}${G('opR', EX + 40, EYc + 290, `<path d="M0 -60 A90 60 0 0 1 0 60 Z" fill="${INK}" stroke="${ACC}" stroke-width="14" stroke-linejoin="round"/>`)}</g>
    <g id="nbE">${T(EX + 330, EYc + 300, '剥开', 60, { w: 900, col: ACC })}</g></g>`);
  region('rE', [[s(14, -0.1), s(17, -0.3)]]);
  ['fsE', 'slE', 'giE', 'opE', 'nbE'].forEach(hide);
  K.chapter(S(14), 3, 7, '皮磨');
  K.cam(S(14, -0.1), S(14, 0.8), [EX - 440, EYc - 420, EX + 520, EYc + 420], 'right');
  E.onFrame((t) => { const u = Math.max(0, t - s(14, 0.3)); $('r1Ei').setAttribute('transform', `rotate(${f1(u * 250)})`); $('r2Ei').setAttribute('transform', `rotate(${f1(-u * 100)})`); });
  say('e0', S(14), S(15, 0.2), [{ t: '第三步', size: 'M' }, { t: '皮磨', size: 'L' }], { stagger: 0.4 });
  pop('fsE', s(15, 1.0)); pop('slE', s(15, 1.5)); K.cue(K.k(s(15, 1.0)), 'tick', 0.4); K.cue(K.k(s(15, 1.5)), 'tick', 0.4);
  say('e1', S(15), EE(15, 0.4), [{ t: '两根带齿的钢辊', size: 'L' }, { t: '一快一慢', size: 'M', col: 'sub' }], { stagger: 1.0 });
  // 16: the grain drops through and comes out opened, not crushed
  show('giE', s(16, 0.1)); to($('giE'), s(16, 0.3), 0.7, { y: [0, 310] }, 'inQuad'); to($('giE'), s(16, 0.95), 0.1, { opacity: 0 }, 'linear');
  show('opE', s(16, 1.05), 0.1); to($('opL'), s(16, 1.05), 0.6, { x: [40, -30], rotate: [0, -12] }, 'outBackSoft'); to($('opR'), s(16, 1.05), 0.6, { x: [-40, 30], rotate: [0, 12] }, 'outBackSoft'); K.cue(K.k(s(16, 1.05)), 'pop_big', 0.6);
  pop('nbE', s(16, 2.0));
  say('e2', S(16), EE(16, 0.4), [{ t: '第一道 不是磨碎', size: 'M', col: 'sub' }, { t: '只是把它剥开', size: 'L' }], { stagger: 1.4 });
  // 17: scraping — a bran flake loses its white coat bit by bit
  const SXE = 7600;
  svg(`<g id="rE2">
    ${G('fkE', SXE - 60, EYc - 40, `<path d="M-260 40 Q0 -120 260 40" fill="none" stroke="${ACC}" stroke-width="34" stroke-linecap="round"/><g id="ctE">${Array.from({ length: 9 }, (_, i) => { const u = i / 8; const x = -230 + u * 460, y = 40 - Math.sin(u * Math.PI) * 80 + 34; return `<g id="ce${i}" data-bt="translate(${f1(x)} ${f1(y)})" transform="translate(${f1(x)} ${f1(y)})"><ellipse rx="30" ry="20" fill="${INK}"/></g>`; }).join('')}</g>`)}
    <g id="psE">${[1, 2, 3, 4, 5].map((n, i) => G('pn' + i, SXE - 280 + i * 120, EYc + 300, `<circle r="44" fill="none" stroke="${INK}" stroke-width="8"/>` + T(0, 16, n, 44, { w: 900, num: 1 }))).join('')}</g></g>`);
  region('rE2', [[s(17, -0.2), s(18, -0.3)]]);
  hide('psE');
  K.cut(S(17, -0.1), [SXE - 440, EYc - 300, SXE + 380, EYc + 420], 'right');
  for (let i = 0; i < 9; i++) to($('ce' + i), s(17, 0.8 + i * 0.22), 0.6, { y: [0, 240], opacity: [1, 0] }, 'inQuad');
  K.cue(K.k(s(17, 0.8)), 'swish', 0.4); K.cue(K.k(s(17, 1.8)), 'swish', 0.35);
  show('psE', s(17, 1.5), 0.1); for (let i = 0; i < 5; i++) pop('pn' + i, s(17, 1.5 + i * 0.35));
  say('e3', S(17), EE(17, 0.4), [{ t: '后面几道', size: 'M', col: 'sub' }, { t: '把胚乳一点点刮下来', size: 'L' }], { stagger: 0.8 });

  // ============ F · 04 筛理: a tall stack of sieve frames; four outputs ============
  const FX = 9000, FY = 470;
  const NL = 10, lh = 46;
  svg(`<g id="rF">
    <g id="skF">${Array.from({ length: NL }, (_, i) => `<g id="sl${i}" data-bt="translate(0 0)" transform="translate(0 0)"><rect x="${FX - 220}" y="${FY - 300 + i * lh}" width="440" height="${lh - 10}" rx="8" fill="${BG}" stroke="${INK}" stroke-width="7"/>${P(`M${FX - 200} ${FY - 300 + i * lh + 18} H${FX + 200}`, { w: 3, dash: '2 14' })}</g>`).join('')}</g>
    <g id="nmF">${T(FX + 290, FY - 120, '16~24', 76, { w: 900, num: 1, a: 'start' })}${T(FX + 290, FY - 40, '层筛格', 46, { w: 900, a: 'start' })}</g>
    <g id="ptF">${dots(30, FX - 200, FY - 360, 400, 40, 7, INK, 5)}</g>
    <g id="ouF">${[['麸片', 1], ['粗粒', 0], ['粗粉', 0], ['面粉', 0]].map(([n, a], i) => G('of' + i, FX - 330 + i * 220, FY + 300, `<path d="M-70 -50 L-55 50 H55 L70 -50" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${a ? flake(0.9, -8).replace('<path', '<path transform="translate(0 10)"') : `<g>${dots(i === 3 ? 26 : i === 2 ? 14 : 7, -45, -10, 90, 50, i === 3 ? 4 : i === 2 ? 7 : 11, INK, i)}</g>`}` + T(0, 120, n, 44, { w: 900, col: a ? ACC : INK }))).join('')}</g></g>`);
  region('rF', [[s(18, -0.1), s(22, -0.3)]]);
  ['nmF', 'ptF', 'ouF'].forEach(hide);
  K.chapter(S(18), 4, 7, '筛理');
  K.cam(S(18, -0.1), S(18, 0.8), [FX - 470, FY - 420, FX + 560, FY + 280], 'right');
  for (let i = 0; i < NL; i++) to($('sl' + i), s(18, 0.1 + i * 0.06), 0.4, { opacity: [0, 1], y: [-40, 0] }, 'outBackSoft');
  say('f0', S(18), S(19, 0.2), [{ t: '第四步', size: 'M' }, { t: '筛理', size: 'L' }], { stagger: 0.4 });
  // 19: shake and sift
  show('ptF', s(19, 0.2)); to($('ptF'), s(19, 0.2), 2.2, { y: [0, 480], opacity: [1, 0] }, 'inQuad');
  E.onFrame((t) => { const u = t - s(19, 0.1); const on = u > 0 && u < 6; $('skF').setAttribute('transform', on ? `translate(${f1(Math.sin(u * 14) * 7)} 0)` : ''); }); K.cue(K.k(s(19, 0.2)), 'whoosh_down', 0.4);
  say('f1', S(19), EE(19, 0.3), [{ t: '每磨一道', size: 'M', col: 'sub' }, { t: '就过一遍筛', size: 'L' }], { stagger: 0.6 });
  pop('nmF', s(20, 1.2)); K.cue(K.k(s(20, 1.2)), 'pop', 0.5);
  say('f2', S(20), EE(20, 0.3), [{ t: '高方筛一个筛仓', size: 'M', col: 'sub' }, { t: '16~24 层筛格', size: 'L', num: 1 }], { stagger: 1.2 });
  K.cam(S(21, -0.2), S(21, 0.6), [FX - 470, FY - 120, FX + 470, FY + 470], 'right'); fade('nmF', s(21, -0.2)); fade('skF', s(21, -0.2));
  show('ouF', s(21, 0.4), 0.1); for (let i = 0; i < 4; i++) { pop('of' + i, s(21, 0.5 + i * 0.5)); K.cue(K.k(s(21, 0.5 + i * 0.5)), 'tick', 0.4); }
  say('f3', S(21), EE(21, 0.4), [{ t: '分成四类', size: 'M', col: 'sub' }, { t: '麸片 粗粒 粗粉 面粉', size: 'L' }], { stagger: 0.8 });

  // ============ G · 05 清粉: a shaking sieve with air blowing up; layers sort themselves ============
  const GX = 10500, GY = 470;
  svg(`<g id="rG">
    <rect x="${GX - 330}" y="${GY - 60}" width="600" height="300" rx="18" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    ${P(`M${GX - 310} ${GY + 160} H${GX + 250}`, { w: 5, dash: '3 16' })}
    <g id="wnG">${[-220, -80, 60, 200].map((x) => arrowU(GX + x, GY + 360, 120)).join('')}${T(GX - 30, GY + 420, '风', 50, { w: 900 })}</g>
    <g id="mxG">${dots(18, GX - 290, GY - 40, 520, 180, 10, INK, 7)}${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${f1(GX - 250 + (i * 173) % 480)} ${f1(GY + 10 + (i * 61) % 140)})">${flake(0.6, (i * 50) % 90 - 45)}</g>`).join('')}</g>
    <g id="lyG"><g id="lyT">${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${GX - 250 + i * 90} ${GY - 10})">${flake(0.6, (i * 30) % 40 - 20)}</g>`).join('')}</g>
      <rect id="lyB" x="${GX - 300}" y="${GY + 120}" width="560" height="34" rx="10" fill="${INK}"/></g>
    <g id="lbG">${T(GX + 300, GY + 10, '麸皮', 46, { w: 900, a: 'start', col: ACC })}${T(GX + 300, GY + 150, '纯胚乳', 46, { w: 900, a: 'start' })}</g></g>`);
  region('rG', [[s(22, -0.1), s(25, -0.3)]]);
  ['wnG', 'lyG', 'lbG'].forEach(hide);
  K.chapter(S(22), 5, 7, '清粉');
  K.cam(S(22, -0.1), S(22, 0.8), [GX - 440, GY - 300, GX + 520, GY + 470], 'right');
  say('g0', S(22), S(23, 0.2), [{ t: '第五步', size: 'M' }, { t: '清粉', size: 'L' }], { stagger: 0.4 });
  show('wnG', s(23, 1.4)); E.onFrame((t) => { const u = Math.max(0, t - s(23, 1.4)); $('wnG').setAttribute('transform', `translate(0 ${f1(-((u * 60) % 24))})`); }); K.cue(K.k(s(23, 1.4)), 'whoosh_up', 0.5);
  E.onFrame((t) => { const u = t - s(23, 0.2); $('mxG').setAttribute('transform', u > 0 ? `translate(${f1(Math.sin(u * 16) * 8)} ${f1(u > 1.4 ? Math.sin(u * 9) * 5 : 0)})` : ''); });
  say('g1', S(23), EE(23, 0.4), [{ t: '一边抖筛面', size: 'M', col: 'sub' }, { t: '一边从下往上吹风', size: 'L' }], { stagger: 1.0 });
  fade('mxG', s(24, 0.6), 0.4); show('lyG', s(24, 0.6), 0.5); to($('lyT'), s(24, 0.6), 0.8, { y: [80, 0] }, 'outCubic'); K.cue(K.k(s(24, 0.7)), 'rise', 0.4);
  pop('lbG', s(24, 1.6));
  say('g2', S(24), EE(24, 0.4), [{ t: '上面是麸皮', size: 'M', col: 'acc' }, { t: '下面是纯胚乳', size: 'L' }], { stagger: 1.3 });

  // ============ H · 06 心磨: pure endosperm milled finer and finer; the old stone mill; a dozen-plus passes ============
  const HX = 12000, HY = 470;
  svg(`<g id="rH">
    ${G('r1H', HX - 115, HY - 60, roll('r1Hi', 110, 0, true))}${G('r2H', HX + 115, HY - 60, roll('r2Hi', 110, 0, true))}
    <g id="inH">${Array.from({ length: 6 }, (_, i) => G('ih' + i, HX - 20 + (i % 3) * 20, HY - 330 - Math.floor(i / 3) * 40, `<circle r="16" fill="${INK}"/>`)).join('')}</g>
    <g id="ouH">${dots(40, HX - 100, HY + 140, 200, 90, 4, INK, 9)}</g>
    <g id="stH">${[1, 2, 3].map((n, i) => G('sh' + i, HX + 330, HY - 180 + i * 130, `<rect x="-70" y="-46" width="140" height="92" rx="14" fill="none" stroke="${INK}" stroke-width="8"/>` + T(0, 18, i === 2 ? '筛' : '磨', 46, { w: 900 }))).join('')}</g></g>`);
  region('rH', [[s(25, -0.1), s(27, -0.3)]]);
  ['inH', 'ouH', 'stH'].forEach(hide);
  K.chapter(S(25), 6, 7, '心磨');
  K.cam(S(25, -0.1), S(25, 0.8), [HX - 440, HY - 420, HX + 480, HY + 300], 'right');
  E.onFrame((t) => { const u = Math.max(0, t - s(25, 0.3)); $('r1Hi').setAttribute('transform', `rotate(${f1(u * 220)})`); $('r2Hi').setAttribute('transform', `rotate(${f1(-u * 140)})`); });
  say('h0', S(25), S(26, 0.2), [{ t: '第六步', size: 'M' }, { t: '心磨', size: 'L' }], { stagger: 0.4 });
  show('inH', s(26, 0.1), 0.1); for (let i = 0; i < 6; i++) to($('ih' + i), s(26, 0.1 + i * 0.12), 0.6, { y: [0, 230], opacity: [1, 0] }, 'inQuad');
  show('ouH', s(26, 0.9), 0.4); K.cue(K.k(s(26, 0.9)), 'whoosh_down', 0.4);
  show('stH', s(26, 1.6), 0.1); for (let i = 0; i < 3; i++) { pop('sh' + i, s(26, 1.6 + i * 0.5)); K.cue(K.k(s(26, 1.6 + i * 0.5)), 'tick', 0.4); }
  say('h1', S(26), EE(26, 0.4), [{ t: '胚乳颗粒 一道道磨细', size: 'M', col: 'sub' }, { t: '磨一道 筛一道', size: 'L' }], { stagger: 1.4 });
  // 27: the old stone mill does the same — grind, sift, again
  const SMX = 13400;
  svg(`<g id="rH2">
    <path d="M${SMX - 240} ${HY + 60} V${HY + 140} Q${SMX} ${HY + 230} ${SMX + 240} ${HY + 140} V${HY + 60}" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
    <ellipse cx="${SMX}" cy="${HY + 60}" rx="240" ry="74" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
    <path d="M${SMX - 190} ${HY - 10} V${HY + 30} Q${SMX} ${HY + 100} ${SMX + 190} ${HY + 30} V${HY - 10}" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
    <ellipse cx="${SMX}" cy="${HY - 10}" rx="190" ry="60" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
    <path id="hdH" d="" stroke="${INK}" stroke-width="12" stroke-linecap="round" fill="none"/>
    ${G('loH', SMX, HY - 260, `<ellipse rx="150" ry="40" fill="none" stroke="${INK}" stroke-width="9"/>${P('M-150 0 V40 Q0 90 150 40 V0', { w: 9 })}${P('M-120 50 H120', { w: 3, dash: '2 12' })}` + T(0, -64, '罗', 50, { w: 900 }))}
    ${G('lpH', SMX + 330, HY - 20, `<path d="M-60 0 A60 60 0 1 1 0 60" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>${P('M-84 -24 L-60 0 L-36 -24', { w: 10 })}`)}</g>`);
  region('rH2', [[s(27, -0.2), s(28, -0.3)]]);
  hide('loH'); hide('lpH');
  K.cut(S(27, -0.1), [SMX - 420, HY - 400, SMX + 460, HY + 300], 'right');
  E.onFrame((t) => { const a = Math.max(0, t - s(27, 0)) * 2.4; const hx = SMX + Math.cos(a) * 150, hy = HY - 10 + Math.sin(a) * 48; $('hdH').setAttribute('d', `M${f1(hx)} ${f1(hy)} V${f1(hy - 100)}`); });
  pop('loH', s(27, 1.4)); E.onFrame((t) => { const u = t - s(27, 1.6); $('loH').setAttribute('transform', `translate(${f1(SMX + (u > 0 && u < 2.5 ? Math.sin(u * 12) * 14 : 0))} ${HY - 260})`); }); K.cue(K.k(s(27, 1.4)), 'pop', 0.4);
  pop('lpH', s(27, 2.6)); E.onFrame((t) => { $('lpH').setAttribute('transform', `translate(${SMX + 330} ${HY - 20}) rotate(${f1(Math.max(0, t - s(27, 2.8)) * 160)})`); });
  const c2 = K.char('c2', SMX - 330, HY - 230, 44); hide('c2'); show('c2', s(27, 0.4)); c2.face(S(27, 0.6), 'happy'); fade('c2', s(28, -0.4));
  say('h2', S(27), EE(27, 0.4), [{ t: '老石磨也是这个理', size: 'M', col: 'sub' }, { t: '磨一遍 罗一遍', size: 'L' }], { stagger: 1.0 });
  // 28: a row of a dozen-plus passes
  const DOX = 14800;
  svg(`<g id="rH3"><g id="rwH">${Array.from({ length: 13 }, (_, i) => G('dz' + i, DOX - 300 + (i % 5) * 150, HY - 160 + Math.floor(i / 5) * 150, `<circle r="40" fill="none" stroke="${INK}" stroke-width="8"/><circle r="40" fill="none" stroke="${INK}" stroke-width="8" transform="translate(56 0)"/>`)).join('')}</g>
    ${G('bnH', DOX, HY + 330, T(0, 0, '十几道', 80, { w: 900 }))}</g>`);
  region('rH3', [[s(28, -0.2), s(29, -0.3)]]);
  hide('bnH');
  K.cut(S(28, -0.1), [DOX - 440, HY - 300, DOX + 460, HY + 420], 'right');
  for (let i = 0; i < 13; i++) to($('dz' + i), s(28, 0.2 + i * 0.1), 0.35, { opacity: [0, 1], scale: [0.5, 1] }, 'outBack');
  K.cue(K.k(s(28, 0.2)), 'tick', 0.35); K.cue(K.k(s(28, 0.7)), 'tick', 0.35); K.cue(K.k(s(28, 1.2)), 'tick', 0.35);
  pop('bnH', s(28, 1.8)); K.cue(K.k(s(28, 1.8)), 'pop_big', 0.5);
  say('h3', S(28), EE(28, 0.4), [{ t: '大厂 皮磨加心磨', size: 'M', col: 'sub' }, { t: '能排上十几道', size: 'L' }], { stagger: 1.2 });

  // ============ I · 07 配粉 装袋: streams into one bag ============
  const IX = 16200, IY = 470;
  svg(`<g id="rI">
    ${[0, 1, 2].map((i) => G('st' + i, IX - 260 + i * 260, IY - 300, `<path d="M-60 -40 L-30 40 H30 L60 -40 Z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + T(0, -64, ['前路', '心磨', '中路'][i], 38, { w: 900 }))).join('')}
    <g id="flI">${[0, 1, 2].map((i) => `<path id="fl${i}" d="M${IX - 260 + i * 260} ${IY - 260} Q${IX - 260 + i * 260} ${IY - 120} ${IX} ${IY - 60}" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round" pathLength="1"/>`).join('')}</g>
    ${G('bgI', IX, IY + 170, bag(280, 360))}</g>`);
  region('rI', [[s(29, -0.1), s(31, -0.3)]]);
  hide('bgI'); [0, 1, 2].forEach((i) => set($('fl' + i), -10, { draw: 0 }));
  K.chapter(S(29), 7, 7, '配粉 装袋');
  K.cam(S(29, -0.1), S(29, 0.8), [IX - 460, IY - 420, IX + 460, IY + 400], 'right');
  say('i0', S(29), S(30, 0.2), [{ t: '第七步', size: 'M' }, { t: '配粉 装袋', size: 'L' }], { stagger: 0.4 });
  for (let i = 0; i < 3; i++) to($('fl' + i), s(30, 0.4 + i * 0.3), 0.9, { draw: [0, 1] }, 'outCubic'); K.cue(K.k(s(30, 0.5)), 'whoosh_down', 0.4);
  pop('bgI', s(30, 2.0)); K.cue(K.k(s(30, 2.0)), 'thud', 0.5);
  say('i1', S(30), EE(30, 0.4), [{ t: '各道的粉 筋力不一样', size: 'M', col: 'sub' }, { t: '按比例配好 装袋', size: 'L' }], { stagger: 1.4 });

  // ============ J · why so much trouble? ash ============
  const RY = 1900;
  const JX = 700;
  svg(`<g id="rJ1">
    ${G('gnJ', JX - 200, RY, `<g transform="rotate(-15)">${grain(3.4)}</g>`)}
    ${G('hmJ', JX + 120, RY - 220, `<rect x="-24" y="-10" width="48" height="230" rx="16" fill="${BG}" stroke="${INK}" stroke-width="9" transform="rotate(30)"/><rect x="-110" y="-70" width="220" height="100" rx="24" fill="${BG}" stroke="${INK}" stroke-width="${SW}" transform="rotate(30)"/>`)}</g>`);
  region('rJ1', [[s(31, -0.3), s(32, -0.3)]]);
  const c3 = K.char('c3', JX + 250, RY + 150, 50); hide('c3');
  K.cut(S(31, -0.2), [JX - 440, RY - 380, JX + 440, RY + 300], 'right');
  show('c3', s(31, 0.2)); c3.face(S(31, 0.3), 'surprised').emo(S(31, 0.5), 'q', 2); fade('c3', s(32, -0.4));
  to($('hmJ'), s(31, 0.8), 0.5, { rotate: [0, -20] }, 'inOutCubic');
  say('j0', S(31), S(32, 0.6), [{ t: '这么费劲', size: 'M' }, { t: '不一下磨碎？', size: 'XL' }], { stagger: 0.5 });
  // 32: two heaps: clean white vs flecked with bran
  const KX = 2100;
  svg(`<g id="rJ2">
    ${G('h1J', KX - 230, RY + 120, pile(360, 220))}
    ${G('h2J', KX + 230, RY + 120, pile(360, 220) + `<g>${Array.from({ length: 12 }, (_, i) => `<circle cx="${f1(-120 + (i * 97) % 240)}" cy="${f1(-20 - (i * 53) % 150 * (1 - Math.abs(((i * 97) % 240 - 120) / 200)))}" r="9" fill="${ACC}"/>`).join('')}</g>`)}
    ${T(KX - 230, RY + 210, '只要胚乳', 44, { w: 900 })}${T(KX + 230, RY + 210, '混进麦皮', 44, { w: 900, col: ACC })}</g>`);
  region('rJ2', [[s(32, -0.2), s(33, -0.3)]]);
  K.cut(S(32, -0.1), [KX - 460, RY - 320, KX + 460, RY + 320], 'right');
  say('j1', S(32), EE(32, 0.3), [{ t: '麦皮混进来多少', size: 'M', col: 'sub' }, { t: '测得出来', size: 'L' }], { stagger: 0.8 });
  // 33: a crucible over a flame: burn the flour, what is left is ash
  const LX = 3500;
  svg(`<g id="rJ3">
    <path d="M${LX - 130} ${RY - 60} L${LX - 100} ${RY + 80} H${LX + 100} L${LX + 130} ${RY - 60} Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path id="flJ" d="M${LX - 110} ${RY - 52} L${LX - 86} ${RY + 60} H${LX + 86} L${LX + 110} ${RY - 52} Z" fill="${INK}"/>
    <g id="fiJ">${[-70, 0, 70].map((x, i) => G('fj' + i, LX + x, RY + 190, `<path d="M0 -60 Q34 -14 20 24 Q0 46 -20 24 Q-34 -14 0 -60 Z" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`)).join('')}</g>
    <g id="asJ">${dots(10, LX - 60, RY + 40, 120, 30, 7, INK, 11)}</g>
    <g id="lbJ">${T(LX + 210, RY + 70, '灰分', 60, { w: 900, a: 'start' })}${T(LX + 210, RY + 140, '烧剩的矿物质', 38, { w: 700, a: 'start' })}</g></g>`);
  region('rJ3', [[s(33, -0.2), s(34, -0.3)]]);
  ['asJ', 'lbJ'].forEach(hide);
  K.cut(S(33, -0.1), [LX - 380, RY - 300, LX + 520, RY + 320], 'right');
  E.onFrame((t) => { for (let i = 0; i < 3; i++) $('fj' + i).setAttribute('transform', `translate(${LX + [-70, 0, 70][i]} ${RY + 190}) scale(1 ${f1(1 + 0.15 * Math.sin(t * 9 + i * 1.7))})`); });
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(33, 0.6)) / 1.8)); $('flJ').setAttribute('d', `M${LX - 110 + 24 * u} ${f1(RY - 52 + 92 * u)} L${LX - 86} ${RY + 60} H${LX + 86} L${f1(LX + 110 - 24 * u)} ${f1(RY - 52 + 92 * u)} Z`); $('flJ').setAttribute('opacity', f1(1 - u)); });
  show('asJ', s(33, 2.0)); pop('lbJ', s(33, 1.0)); K.cue(K.k(s(33, 1.0)), 'pop', 0.5);
  say('j2', S(33), EE(33, 0.4), [{ t: '指标叫灰分', size: 'L' }, { t: '面粉烧掉 剩下的矿物质', size: 'M', col: 'sub' }], { stagger: 1.0 });
  // 34–36: bars: endosperm ~0.3 % vs whole grain 1.5–2 %
  const MX = 4900;
  svg(`<g id="rJ4">
    ${P(`M${MX - 300} ${RY + 200} H${MX + 320}`, { w: 8 })}
    <rect id="b1J" x="${MX - 220}" y="${RY + 170}" width="160" height="30" fill="${INK}"/>
    <rect id="b2J" x="${MX + 80}" y="${RY - 200}" width="160" height="400" fill="${ACC}"/>
    <g id="t1J">${T(MX - 140, RY + 130, '0.3%', 64, { w: 900, num: 1 })}${T(MX - 140, RY + 270, '胚乳', 46, { w: 900 })}</g>
    <g id="t2J">${T(MX + 160, RY - 230, '1.5~2%', 64, { w: 900, num: 1, col: ACC })}${T(MX + 160, RY + 270, '整粒麦子', 46, { w: 900 })}</g></g>`);
  region('rJ4', [[s(34, -0.2), s(37, -0.3)]]);
  ['t1J', 't2J', 'b2J'].forEach(hide);
  K.cut(S(34, -0.1), [MX - 440, RY - 320, MX + 440, RY + 340], 'right');
  to($('b1J'), s(34, 0.3), 0.6, { opacity: [0, 1], sy: [0.1, 1] }, 'outCubic'); pop('t1J', s(34, 1.2)); K.cue(K.k(s(34, 1.2)), 'tick', 0.5);
  say('j3', S(34), EE(34, 0.3), [{ t: '胚乳的灰分', size: 'M', col: 'sub' }, { t: '约 0.3%', size: 'L', num: 1 }], { stagger: 0.8 });
  show('b2J', s(35, 0.2), 0.1); E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(35, 0.2)) / 1.0)), ev = 1 - Math.pow(1 - u, 3); $('b2J').setAttribute('y', f1(RY + 200 - 400 * ev)); $('b2J').setAttribute('height', f1(Math.max(1, 400 * ev))); });
  pop('t2J', s(35, 1.2)); K.cue(K.k(s(35, 1.2)), 'pop_big', 0.5);
  say('j4', S(35), EE(35, 0.3), [{ t: '整粒麦子', size: 'M', col: 'sub' }, { t: '1.5~2%', size: 'L', num: 1, col: 'acc' }], { stagger: 0.6 });
  const c4 = K.char('c4', MX - 300, RY - 160, 44); hide('c4'); show('c4', s(36, 0.1)); c4.face(S(36, 0.2), 'surprised').emo(S(36, 0.4), 'ex', 1.6); fade('c4', s(37, -0.4));
  say('j5', S(36), EE(36, 0.4), [{ t: '麦皮混得越多', size: 'M', col: 'sub' }, { t: '灰分越高', size: 'L' }], { stagger: 0.8 });
  // 37–38: three classes of the national standard; same quality, different milling
  const NX = 6400;
  svg(`<g id="rJ5">${[['精制粉', '≤0.70%'], ['标准粉', '≤1.10%'], ['普通粉', '≤1.60%']].map(([n, v], i) => G('cb' + i, NX - 300 + i * 300, RY - 40, bag(200, 260, '') + T(0, 4, n, 42, { w: 900, col: BG }) + T(0, 200, v, 44, { w: 900, num: 1 }))).join('')}
    <g id="eqJ">${T(NX, RY + 320, '只是加工精度不同', 54, { w: 900 })}</g></g>`);
  region('rJ5', [[s(37, -0.2), s(39, -0.3)]]);
  hide('eqJ');
  K.cut(S(37, -0.1), [NX - 460, RY - 320, NX + 460, RY + 400], 'right');
  for (let i = 0; i < 3; i++) { pop('cb' + i, s(37, 0.8 + i * 0.5)); K.cue(K.k(s(37, 0.8 + i * 0.5)), 'tick', 0.45); }
  say('j6', S(37), EE(37, 0.3), [{ t: '国家标准按灰分 分三类', size: 'M', col: 'sub' }, { t: '精制粉 标准粉 普通粉', size: 'L' }], { stagger: 1.2 });
  pop('eqJ', s(38, 0.8)); K.cue(K.k(s(38, 0.8)), 'pop', 0.5);
  say('j7', S(38), EE(38, 0.4), [{ t: '只是加工精度不同', size: 'M', col: 'sub' }, { t: '质量没有高低', size: 'L' }], { stagger: 0.9 });

  // ============ K · conclusion: not crushed — taken apart ============
  const ZX = 7900;
  svg(`<g id="rK">
    ${G('zcK', ZX, RY - 40, `<ellipse rx="200" ry="140" fill="${INK}"/>`)}
    ${G('zLK', ZX, RY - 40, `<path d="M0 -162 A222 162 0 0 0 0 162" fill="none" stroke="${ACC}" stroke-width="24"/>`)}
    ${G('zRK', ZX, RY - 40, `<path d="M0 -162 A222 162 0 0 1 0 162" fill="none" stroke="${ACC}" stroke-width="24"/>`)}
    ${G('zbK', ZX, RY + 180, bag(220, 280))}</g>`);
  region('rK', [[s(39, -0.2), s(40, -0.3)]]);
  hide('zbK');
  K.cut(S(39, -0.1), [ZX - 420, RY - 340, ZX + 420, RY + 360], 'right');
  to($('zLK'), s(39, 1.4), 0.8, { x: [0, -110], rotate: [0, -10] }, 'outBackSoft'); to($('zRK'), s(39, 1.4), 0.8, { x: [0, 110], rotate: [0, 10] }, 'outBackSoft'); K.cue(K.k(s(39, 1.4)), 'whoosh_up', 0.5);
  to($('zcK'), s(39, 2.4), 0.6, { y: [0, 150], scale: [1, 0.4], opacity: [1, 0] }, 'inCubic'); pop('zbK', s(39, 2.9)); K.cue(K.k(s(39, 2.9)), 'pop_big', 0.6);
  say('k0', S(39), EE(39, 0.6), [{ t: '面粉不是把麦子磨碎', size: 'M', col: 'sub' }, { t: '是把麦子拆开', size: 'L' }], { stagger: 1.4 });
  K.tr.dot(EE(39, 0.3), EE(39, 0.7), [ZX, RY]);
  K.share(EE(39, 0.7), S(40, 0.4), {
    hook: '拆开', line: '面粉不是把麦子磨碎，是把麦子拆开', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 20, rx = Math.min(x1 - x0, (y1 - y0) * 1.4) * 0.26, ry = rx * 0.7, lw = Math.max(14, rx * 0.12), gap = rx * 0.55;
      g.fillStyle = C.ink; g.beginPath(); g.ellipse(cx, cy, rx * 0.9, ry * 0.86, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.acc; g.lineWidth = lw;
      g.beginPath(); g.ellipse(cx - gap, cy, rx, ry, 0, Math.PI / 2, Math.PI * 1.5); g.stroke();
      g.beginPath(); g.ellipse(cx + gap, cy, rx, ry, 0, -Math.PI / 2, Math.PI / 2); g.stroke();
    },
  });

  // ============ M · 用得上: the standard number; low- vs medium-gluten ============
  const MX2 = 9400;
  svg(`<g id="rM">
    ${G('bgM', MX2 - 140, RY - 20, bag(300, 400, ''))}
    <g id="lbM">${T(MX2 - 140, RY - 40, '执行标准', 38, { w: 700, col: BG })}${T(MX2 - 140, RY + 20, 'GB/T 1355', 44, { w: 900, num: 1, col: BG })}</g>
    <g id="noM">${[['增白剂', 0], ['改良剂', 1]].map(([n, i]) => G('nm' + i, MX2 + 230, RY - 90 + i * 150, `<circle r="44" fill="none" stroke="${INK}" stroke-width="9"/>${P('M-30 30 L30 -30', { w: 9 })}` + T(66, 16, n, 46, { w: 900, a: 'start' }))).join('')}</g></g>`);
  region('rM', [[s(40, -0.1), s(41, -0.3)]]);
  ['lbM', 'noM'].forEach(hide);
  K.cut(S(40, 0.0), [MX2 - 440, RY - 340, MX2 + 460, RY + 320], 'right');
  pop('lbM', s(40, 1.4)); K.cue(K.k(s(40, 1.4)), 'tick', 0.5);
  show('noM', s(40, 3.2), 0.1); pop('nm0', s(40, 3.4)); pop('nm1', s(40, 3.9)); K.cue(K.k(s(40, 3.4)), 'pop', 0.4);
  say('m0', S(40), EE(40, 0.4), [{ t: '看执行标准 GB/T 1355', size: 'M', col: 'sub' }, { t: '不许加增白剂 改良剂', size: 'L' }], { stagger: 1.6 });
  const NX2 = 10900;
  const cake = `<path d="M-90 40 L0 -50 L90 40 Z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${P('M-60 10 H60', { w: 6, col: BG })}`;
  const bun = `<path d="M-90 40 Q-90 -50 0 -50 Q90 -50 90 40 Z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${P('M-30 -40 Q0 -10 30 -40', { w: 6, col: BG })}`;
  svg(`<g id="rN">
    ${G('lwN', NX2 - 220, RY - 40, cake + T(0, 140, '低筋粉', 54, { w: 900 }) + T(0, 210, '蛋糕 饼干', 40, { w: 700 }))}
    ${G('mdN', NX2 + 220, RY - 40, bun + T(0, 140, '中筋粉', 54, { w: 900 }) + T(0, 210, '包子 馒头 面条', 40, { w: 700 }))}</g>`);
  region('rN', [[s(41, -0.1), null]]);
  hide('lwN'); hide('mdN');
  const c5 = K.char('c5', NX2, RY - 260, 44); hide('c5');
  K.cut(S(41, 0.0), [NX2 - 460, RY - 360, NX2 + 460, RY + 300], 'right');
  show('c5', s(41, 0.2)); c5.face(S(41, 0.3), 'happy');
  pop('lwN', s(41, 0.5)); K.cue(K.k(s(41, 0.5)), 'pop', 0.4); pop('mdN', s(41, 2.0)); K.cue(K.k(s(41, 2.0)), 'pop', 0.4);
  say('m1', S(41), EE(41, 0.6), [{ t: '蛋糕饼干 低筋粉', size: 'L' }, { t: '包子馒头面条 中筋粉', size: 'M', col: 'sub' }], { stagger: 1.4 });

  flushSay();

  // ============ end card ============
  K.end(EE(41, 1.0), {
    line: '面粉看执行标准；蛋糕选低筋，包子馒头选中筋',
    sources: '参考：GB/T 1355—2021《小麦粉》 · 经济日报 2023-05-07 · 中国粮食博物馆 赵学敬《中国小麦磨粉学》2026 · 科普中国《石磨面粉的加工》2018 · 蝌蚪五线谱 2022-03-07 · 中华粮网 2024-07-05 · 蒙大拿州立大学 谷物品质实验室 灰分测定',
  });
  K.done();
};
