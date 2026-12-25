// 造个明白 · 第 9 期 · 柿饼上的白霜是怎么来的 · vermil (persimmon-red ground) · ink = white = the frost / sugar; accent black = water (what carries the sugar out) · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'vermil', name: '造个明白', dur: BUILD.dur || 180, vo: window.VO, amp });
  const C = K.C, to = E.to, set = E.set, $ = K.$;
  { const tight = (bx, f = 0.86) => { const cx = (bx[0] + bx[2]) / 2, cy = (bx[1] + bx[3]) / 2, hw = (bx[2] - bx[0]) / 2 * f, hh = (bx[3] - bx[1]) / 2 * f; return [cx - hw, cy - hh, cx + hw, cy + hh]; };
    const cam0 = K.cam, cut0 = K.cut; K.cam = (k0, k1, bx, ...r) => cam0(k0, k1, tight(bx), ...r); K.cut = (k, bx, ...r) => cut0(k, tight(bx), ...r); }
  const s = (i, d = 0) => K.vo(i).s + d, e = (i, d = 0) => K.vo(i).e + d;
  const S = K.S, EE = K.E;
  const INK = C.ink, ACC = C.acc, BG = C.bg, SW = 11;
  const svg = (h) => K.svg.insertAdjacentHTML('beforeend', h);
  const T = (x, y, t, fs = 36, o = {}) => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="${o.w || 700}" fill="${o.col || INK}" text-anchor="${o.a || 'middle'}" font-family="${o.num ? 'Inter Display, Inter, ' : ''}Noto Sans CJK SC">${t}</text>`;
  const P = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.col || INK}" stroke-width="${o.w || SW}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.id ? ` id="${o.id}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
  const G = (id, x, y, inner, extra = '') => `<g id="${id}" data-bt="translate(${x} ${y})" transform="translate(${x} ${y})"${extra}>${inner}</g>`;
  const hide = (id) => set($(id), -10, { opacity: 0 });
  const show = (id, t, d = 0.3) => to($(id), t, d, { opacity: [0, 1] }, 'outCubic');
  const fade = (id, t, d = 0.3) => to($(id), t, d, { opacity: 0 }, 'linear');
  const pop = (id, t) => { const el = $(id); if (el.dataset.bt) to(el, t, 0.35, { opacity: [0, 1], scale: [0.6, 1] }, 'outBack'); else to(el, t, 0.35, { opacity: [0, 1], y: [24, 0] }, 'outBackSoft'); };
  const region = (id, spans) => { const el = $(id); set(el, -10, { opacity: 0 }); for (const [a, b] of spans) { to(el, a, 0.3, { opacity: [0, 1] }, 'linear'); if (b != null) to(el, b, 0.3, { opacity: 0 }, 'linear'); } };
  const SAYS = [];
  const say = (id, kin, kout, lines, o) => SAYS.push([id, kin, kout, lines, o]);
  const flushSay = () => { SAYS.sort((a, b) => a[1].s - b[1].s); SAYS.forEach((x, i) => { const nx = SAYS[i + 1]; if (nx && x[2].s > nx[1].s - 0.45) x[2] = { s: +(nx[1].s - 0.45).toFixed(3) }; K.say(...x); }); };
  const f1 = (v) => v.toFixed(1);
  const fr = (x) => x - Math.floor(x);
  const hsh = (i, sd) => fr(Math.sin(i * 12.9898 + sd * 78.233) * 43758.5453);
  const hsv = (i, sd) => fr(Math.sin(i * 39.3468 + sd * 11.135) * 24634.6345);
  const DEEP = C.dark;

  // ---- drawings. white = the frost / the sugar; black accent = water.
  // a fresh persimmon: squat round body, four-leaf calyx, stem
  const calyx = (sc = 1, col = INK) => [0, 1, 2, 3].map((i) => `<path transform="rotate(${-60 + i * 40}) translate(0 ${-8 * sc})" d="M0 0 Q${18 * sc} ${-22 * sc} 0 ${-46 * sc} Q${-18 * sc} ${-22 * sc} 0 0 Z" fill="${col}"/>`).join('') + P(`M0 ${-10 * sc} V${-34 * sc}`, { w: f1(7 * sc), col });
  const kaki = (sc = 1, o = {}) => `<path d="M${-110 * sc} 0 Q${-112 * sc} ${-92 * sc} 0 ${-92 * sc} Q${112 * sc} ${-92 * sc} ${110 * sc} 0 Q${108 * sc} ${100 * sc} 0 ${100 * sc} Q${-108 * sc} ${100 * sc} ${-110 * sc} 0 Z" fill="${o.fill || 'none'}" stroke="${o.col || INK}" stroke-width="${f1(o.w || 10 * Math.max(0.6, sc))}"/>` + (o.nocal ? '' : `<g transform="translate(0 ${-88 * sc})">${calyx(sc, o.col || INK)}</g>`);
  // frost stipple inside an ellipse
  const frost = (n, rx, ry, sd, rmin = 3, rmax = 8, col = INK) => { let out = ''; for (let i = 0; i < n; i++) { const a = hsh(i, sd) * Math.PI * 2, rr = Math.sqrt(hsv(i, sd)); out += `<circle cx="${f1(Math.cos(a) * rr * rx)}" cy="${f1(Math.sin(a) * rr * ry)}" r="${f1(rmin + hsh(i, sd + 5) * (rmax - rmin))}" fill="${col}"/>`; } return out; };
  // a pressed persimmon cake (柿饼): flat disc, darker flesh, white rim; optional frost
  const cake = (sc = 1, o = {}) => `<ellipse rx="${f1(150 * sc)}" ry="${f1(128 * sc)}" fill="${DEEP}" stroke="${INK}" stroke-width="${f1(Math.max(5, 10 * sc))}"/>`
    + `<path d="M${f1(-70 * sc)} ${f1(-30 * sc)} Q0 ${f1(-60 * sc)} ${f1(70 * sc)} ${f1(-30 * sc)} M${f1(-90 * sc)} ${f1(30 * sc)} Q0 ${f1(0)} ${f1(90 * sc)} ${f1(30 * sc)}" fill="none" stroke="${INK}" stroke-width="${f1(Math.max(3, 5 * sc))}" stroke-linecap="round" opacity="0.5"/>`
    + `<circle r="${f1(14 * sc)}" fill="${INK}"/>`
    + (o.frost ? `<g${o.fid ? ` id="${o.fid}"` : ''}><ellipse rx="${f1(146 * sc)}" ry="${f1(124 * sc)}" fill="${INK}" opacity="0.28"/>${frost(o.n || Math.round(160 * sc * sc), 140 * sc, 118 * sc, o.sd || 1, 1.8 * Math.max(0.7, sc), 4.2 * Math.max(0.7, sc))}</g>` : '');
  // a water drop (black accent)
  const drop = (sc = 1, col = INK, fill = ACC) => `<path d="M0 ${-40 * sc} C${-22 * sc} ${-8 * sc} ${-28 * sc} ${6 * sc} ${-28 * sc} ${16 * sc} a${28 * sc} ${28 * sc} 0 0 0 ${56 * sc} 0 C${28 * sc} ${6 * sc} ${22 * sc} ${-8 * sc} 0 ${-40 * sc} Z" fill="${fill}" stroke="${col}" stroke-width="${f1(6 * sc)}"/>`;
  // a crystal (white diamond)
  const xtal = (sc = 1, col = INK) => `<path d="M0 ${-30 * sc} L${22 * sc} 0 L0 ${30 * sc} L${-22 * sc} 0 Z" fill="${col}"/><path d="M0 ${-30 * sc} L0 ${30 * sc}" stroke="${BG}" stroke-width="${f1(3 * sc)}" opacity="0.5"/>`;
  const thermo = (val, h = 260, col = INK) => `<rect x="-22" y="${-h / 2}" width="44" height="${h}" rx="22" fill="none" stroke="${INK}" stroke-width="9"/><circle cy="${h / 2 + 18}" r="36" fill="${col}" stroke="${INK}" stroke-width="9"/><rect id="${val}" x="-10" y="${-h / 2 + 18}" width="20" height="${h - 18}" rx="10" fill="${col}"/>`;
  const sun = (r = 60) => `<circle r="${r}" fill="${INK}"/>` + Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 ${-r - 22} V${-r - 52}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`).join('');
  const thumb = (rot = 0) => `<g transform="rotate(${rot})"><rect x="-38" y="-130" width="76" height="190" rx="38" fill="${BG}" stroke="${INK}" stroke-width="9"/><path d="M-22 -100 Q0 -118 22 -100" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`;
  const box = (w, h) => P(`M${-w / 2} ${-h / 2} V${h / 2} H${w / 2} V${-h / 2} M${-w / 2 - 20} ${-h / 2} L${-w / 2} ${-h / 2 + 30} M${w / 2 + 20} ${-h / 2} L${w / 2} ${-h / 2 + 30}`, { w: SW });

  // ============ A · hook: a persimmon cake close up, white frost; flour? mould? both struck out ============
  svg(`<g id="rA">
    ${G('ckA', 660, 470, cake(2.1, { frost: 1, sd: 3, n: 900 }))}
    ${G('flA', 1100, 250, `<rect x="-90" y="-80" width="180" height="160" rx="20" fill="${BG}" stroke="${INK}" stroke-width="9"/>${T(0, 18, '面粉？', 46, { w: 900 })}`)}
    ${G('mdA', 1100, 520, `<rect x="-90" y="-80" width="180" height="160" rx="20" fill="${BG}" stroke="${INK}" stroke-width="9"/>${T(0, 18, '发霉？', 46, { w: 900 })}`)}
    ${G('x1A', 1185, 175, `<circle r="34" fill="${ACC}"/>` + P('M-14 -14 L14 14 M14 -14 L-14 14', { w: 9, col: INK }))}
    ${G('x2A', 1185, 445, `<circle r="34" fill="${ACC}"/>` + P('M-14 -14 L14 14 M14 -14 L-14 14', { w: 9, col: INK }))}</g>`);
  region('rA', [[-1, e(3, 0.2)]]);
  ['flA', 'mdA', 'x1A', 'x2A'].forEach(hide);
  K.cut(0, [330, 120, 1280, 820], 'right');
  to($('ckA'), 0.05, 0.7, { scale: [0.86, 1] }, 'outBack');
  pop('flA', s(0, 0.5)); K.cue(K.k(s(0, 0.5)), 'pop', 0.5);
  pop('x1A', s(0, 1.2)); K.cue(K.k(s(0, 1.2)), 'thud', 0.5);
  pop('mdA', s(0, 1.9)); K.cue(K.k(s(0, 1.9)), 'pop', 0.5);
  pop('x2A', s(0, 2.5)); K.cue(K.k(s(0, 2.5)), 'thud', 0.5);
  say('a0', S(0), EE(0, 0.2), [{ t: '柿饼上这层白霜', size: 'M', col: 'sub' }, { t: '不是面粉 也不是发霉', size: 'L' }], { stagger: 1.0 });
  ['flA', 'mdA', 'x1A', 'x2A'].forEach((id) => fade(id, s(1, 0.0)));
  to($('ckA'), s(1, 0.0), 0.8, { x: [0, 180], scale: [1, 1.12] }, 'inOutCubic');
  const c0 = K.char('c0', 1180, 700, 54); hide('c0'); show('c0', s(1, 0.2)); c0.face(S(1, 0.3), 'surprised').emo(S(1, 0.5), 'q', 1.6); fade('c0', s(2, 0.0));
  say('a1', S(1), EE(1, 0.1), [{ t: '那它到底是什么？', size: 'XL' }], {});
  say('a2', S(2), EE(2, 0.6), [{ t: '造个明白', size: 'XL' }, { t: '第 9 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  say('a3', S(3), EE(3, 0.3), [{ t: '一个柿饼', size: 'M' }, { t: '是怎么做出来的？', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · the answer: it is sugar, coming out from inside ============
  const BX = 2000, BY = 470;
  svg(`<g id="rB">
    ${G('ckB', BX - 120, BY + 40, cake(1.8, {}))}
    <g id="dtB">${Array.from({ length: 14 }, (_, i) => { const a = -Math.PI * 0.9 + (i / 13) * Math.PI * 1.8 - Math.PI / 2; return G('bd' + i, f1(BX - 120 + Math.cos(a) * 60), f1(BY + 40 + Math.sin(a) * 50), `<circle r="14" fill="${INK}"/>`); }).join('')}</g>
    ${G('sgB', BX + 330, BY - 40, T(0, 40, '糖', 200, { w: 900 }))}
    <g id="nsB">${T(BX + 330, BY + 160, '不是撒上去的', 46, { w: 900, col: ACC })}</g></g>`);
  region('rB', [[s(4, -0.2), s(7, -0.3)]]);
  ['dtB', 'sgB', 'nsB'].forEach(hide);
  K.cam(S(4, -0.2), S(4, 0.6), [BX - 460, BY - 340, BX + 560, BY + 380], 'right');
  say('b0', S(4), EE(4, 0.2), [{ t: '先说答案', size: 'L' }], {});
  pop('sgB', s(5, 0.5)); K.cue(K.k(s(5, 0.5)), 'pop_big', 0.6);
  say('b1', S(5), EE(5, 0.3), [{ t: '这层霜', size: 'M', col: 'sub' }, { t: '是糖', size: 'XL' }], { stagger: 0.6 });
  pop('nsB', s(6, 0.4)); K.cue(K.k(s(6, 0.4)), 'tick', 0.5);
  show('dtB', s(6, 1.6), 0.1);
  for (let i = 0; i < 14; i++) { const a = -Math.PI * 0.9 + (i / 13) * Math.PI * 1.8 - Math.PI / 2; to($('bd' + i), s(6, 1.6 + i * 0.06), 1.0, { x: [0, Math.cos(a) * 200], y: [0, Math.sin(a) * 170] }, 'outCubic'); }
  K.cue(K.k(s(6, 1.7)), 'rise', 0.5);
  say('b2', S(6), EE(6, 0.3), [{ t: '不是撒上去的', size: 'M', col: 'sub' }, { t: '是从柿子里面 自己跑出来的', size: 'L' }], { stagger: 1.2 });

  // ============ C · 01 选果: big, juicy, sweet ============
  const CX = 3500, CY = 470;
  svg(`<g id="rC">
    ${G('k1C', CX - 300, CY + 120, kaki(0.7))}
    ${G('k2C', CX, CY + 60, kaki(1.25))}
    ${G('k3C', CX + 300, CY + 130, kaki(0.6))}
    <g id="tgC">${['个大', '水多', '甜'].map((w, i) => G('tg' + i, CX - 230 + i * 230, CY - 230, `<rect x="-90" y="-44" width="180" height="88" rx="44" fill="${INK}"/>` + T(0, 16, w, 44, { w: 900, col: BG }))).join('')}</g></g>`);
  region('rC', [[s(7, -0.1), s(9, -0.3)]]);
  ['tgC'].forEach(hide);
  K.chapter(S(7), 1, 6, '选果');
  K.cam(S(7, -0.1), S(7, 0.8), [CX - 480, CY - 340, CX + 480, CY + 300], 'right');
  pop('k1C', s(7, 0.3)); pop('k2C', s(7, 0.5)); pop('k3C', s(7, 0.7)); K.cue(K.k(s(7, 0.5)), 'pop', 0.4);
  say('c0', S(7), S(8, 0.2), [{ t: '第一步', size: 'M' }, { t: '选果', size: 'L' }], { stagger: 0.4 });
  to($('k1C'), s(8, 0.3), 0.4, { opacity: 0.3 }, 'linear'); to($('k3C'), s(8, 0.3), 0.4, { opacity: 0.3 }, 'linear');
  to($('k2C'), s(8, 0.3), 0.5, { scale: [1, 1.12] }, 'outBack');
  show('tgC', s(8, 0.8), 0.1); for (let i = 0; i < 3; i++) { pop('tg' + i, s(8, 0.9 + i * 0.45)); K.cue(K.k(s(8, 0.9 + i * 0.45)), 'tick', 0.45); }
  say('c1', S(8), EE(8, 0.4), [{ t: '做柿饼 要挑', size: 'M', col: 'sub' }, { t: '个大 水多 又甜', size: 'L' }], { stagger: 1.0 });

  // ============ D · 02 削皮: calyx leaves off, the peel comes off in a spiral; a peeler, 3 s each ============
  const DX = 5000, DY = 470;
  svg(`<g id="rD">
    ${G('kD', DX - 80, DY + 60, `<g id="kDs">${kaki(1.3, { nocal: 1 })}</g><g id="kDp">${kaki(1.3, { nocal: 1, fill: 'none', col: INK, w: 22 })}</g><g id="cDx" data-bt="translate(0 -114)" transform="translate(0 -114)">${calyx(1.3)}</g>`)}
    <path id="pD" d="M${DX + 60} ${DY - 40} Q${DX + 200} ${DY - 10} ${DX + 220} ${DY + 80} Q${DX + 240} ${DY + 180} ${DX + 340} ${DY + 200} Q${DX + 420} ${DY + 220} ${DX + 400} ${DY + 300}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round" pathLength="1"/>
    ${G('knD', DX + 120, DY - 60, `<g id="knDi"><path d="M0 0 L120 -30 L130 -10 L8 18 Z" fill="${INK}"/><rect x="-90" y="-6" width="90" height="34" rx="12" fill="${BG}" stroke="${INK}" stroke-width="7"/></g>`)}</g>`);
  region('rD', [[s(9, -0.1), s(11, -0.3)]]);
  ['knD'].forEach(hide); set($('pD'), -10, { draw: 0 });
  K.chapter(S(9), 2, 6, '削皮');
  K.cam(S(9, -0.1), S(9, 0.8), [DX - 440, DY - 360, DX + 520, DY + 360], 'right');
  say('d0', S(9), S(10, 0.2), [{ t: '第二步', size: 'M' }, { t: '削皮', size: 'L' }], { stagger: 0.4 });
  to($('cDx'), s(10, 0.4), 0.7, { y: [0, -160], rotate: [0, 40], opacity: [1, 0] }, 'inQuad'); K.cue(K.k(s(10, 0.4)), 'whoosh_up', 0.4);
  show('knD', s(10, 1.2)); E.onFrame((t) => { const u = t - s(10, 1.3); $('knDi').setAttribute('transform', u > 0 && u < 2.2 ? `translate(0 ${f1(Math.min(1, u / 2) * 200)}) rotate(${f1(Math.sin(u * 8) * 6)})` : (u >= 2.2 ? 'translate(0 200)' : '')); });
  to($('pD'), s(10, 1.4), 1.8, { draw: [0, 1] }, 'linear'); K.cue(K.k(s(10, 1.5)), 'swish', 0.4); K.cue(K.k(s(10, 2.3)), 'swish', 0.35);
  to($('kDp'), s(10, 1.4), 1.8, { opacity: 0 }, 'linear');
  say('d1', S(10), EE(10, 0.4), [{ t: '去掉萼片', size: 'M', col: 'sub' }, { t: '把皮削干净', size: 'L' }], { stagger: 0.8 });
  // 11: a peeler, a counter: 3 s each
  const D2X = 6400;
  svg(`<g id="rD2">
    ${G('mcD', D2X - 150, DY + 40, `<rect x="-200" y="-150" width="400" height="300" rx="30" fill="none" stroke="${INK}" stroke-width="${SW}"/><g id="mcDw"><circle r="80" fill="none" stroke="${INK}" stroke-width="9"/>${P('M0 -80 V80 M-80 0 H80', { w: 6 })}</g>${P('M-200 190 H200', { w: 8 })}`)}
    <g id="kkD">${[0, 1, 2].map((i) => G('kk' + i, D2X + 160 + i * 0, DY + 160, kaki(0.42, { nocal: 1, fill: INK }))).join('')}</g>
    <g id="tmD">${T(D2X + 330, DY - 80, '3 秒', 90, { w: 900, num: 1, a: 'start' })}${T(D2X + 330, DY + 0, '削好一个', 46, { w: 900, a: 'start' })}</g></g>`);
  region('rD2', [[s(11, -0.2), s(12, -0.3)]]);
  ['tmD'].forEach((id) => hide(id)); for (let i = 0; i < 3; i++) hide('kk' + i);
  K.cut(S(11, -0.1), [D2X - 440, DY - 320, D2X + 640, DY + 340], 'right');
  E.onFrame((t) => { const u = Math.max(0, t - s(11, 0.2)); $('mcDw').setAttribute('transform', `rotate(${f1(u * 240)})`); });
  for (let i = 0; i < 3; i++) { to($('kk' + i), s(11, 0.6 + i * 0.9), 0.9, { opacity: [0, 1], x: [0, 120 + i * 90] }, 'outCubic'); K.cue(K.k(s(11, 0.7 + i * 0.9)), 'tick', 0.4); }
  pop('tmD', s(11, 1.6)); K.cue(K.k(s(11, 1.6)), 'pop_big', 0.5);
  say('d2', S(11), EE(11, 0.4), [{ t: '有的工厂用削皮机', size: 'M', col: 'sub' }, { t: '三秒钟削好一个', size: 'L' }], { stagger: 1.0 });

  // ============ E · 03 晾晒: hung on racks or laid in sieves; the water leaves, they shrink ============
  const EX = 8000, EY = 470;
  const HANG = [-280, -140, 0, 140, 280];
  svg(`<g id="rE">
    ${P(`M${EX - 380} ${EY - 260} H${EX + 380} M${EX - 360} ${EY - 260} V${EY + 300} M${EX + 360} ${EY - 260} V${EY + 300}`, { w: SW })}
    ${HANG.map((x, i) => `<g id="hg${i}">${P(`M${EX + x} ${EY - 260} V${EY - 150 + (i % 2) * 40}`, { w: 5 })}${G('hk' + i, EX + x, EY - 70 + (i % 2) * 40, `<g id="hks${i}">${kaki(0.5, { nocal: 1, fill: INK })}</g>`)}</g>`).join('')}
    ${G('snE', EX + 420, EY - 330, sun(46))}
    <g id="wdE">${HANG.map((x, i) => G('we' + i, EX + x + 40, EY - 70 + (i % 2) * 40, drop(0.45))).join('')}</g>
    <g id="svE">${G('sv0', EX - 160, EY + 230, `<ellipse rx="190" ry="40" fill="none" stroke="${INK}" stroke-width="8"/>${P('M-150 0 H150 M-100 -24 V24 M-40 -30 V30 M20 -30 V30 M80 -26 V26', { w: 4 })}`)}${[-90, 0, 90].map((x) => `<ellipse cx="${EX - 160 + x}" cy="${EY + 200}" rx="40" ry="28" fill="${INK}"/>`).join('')}</g>
    ${G('ovE', EX + 220, EY + 210, `<rect x="-90" y="-70" width="180" height="140" rx="16" fill="none" stroke="${INK}" stroke-width="8"/>${T(0, 14, '烘房', 40, { w: 900 })}`)}</g>`);
  region('rE', [[s(12, -0.1), s(15, -0.3)]]);
  ['snE', 'wdE', 'svE', 'ovE'].forEach(hide); HANG.forEach((_, i) => hide('hg' + i));
  K.chapter(S(12), 3, 6, '晾晒');
  K.cam(S(12, -0.1), S(12, 0.8), [EX - 460, EY - 420, EX + 500, EY + 320], 'right');
  say('e0', S(12), S(13, 0.2), [{ t: '第三步', size: 'M' }, { t: '晾晒', size: 'L' }], { stagger: 0.4 });
  HANG.forEach((_, i) => { to($('hg' + i), s(13, 0.2 + i * 0.15), 0.4, { opacity: [0, 1], y: [-30, 0] }, 'outBack'); }); K.cue(K.k(s(13, 0.3)), 'tick', 0.4); K.cue(K.k(s(13, 0.8)), 'tick', 0.4);
  E.onFrame((t) => { const u = t - s(13, 1.0); for (let i = 0; i < 5; i++) $('hk' + i).setAttribute('transform', `translate(${EX + HANG[i]} ${EY - 70 + (i % 2) * 40}) rotate(${u > 0 ? f1(Math.sin(u * 2 + i) * 3) : 0} 0 -80)`); });
  pop('snE', s(13, 1.4)); show('svE', s(13, 2.4)); pop('ovE', s(13, 3.6)); K.cue(K.k(s(13, 2.4)), 'pop', 0.4); K.cue(K.k(s(13, 3.6)), 'pop', 0.4);
  say('e1', S(13), EE(13, 0.4), [{ t: '挂上架子 或者摆进筛子', size: 'M', col: 'sub' }, { t: '慢慢晾干', size: 'L' }], { stagger: 1.2 });
  show('wdE', s(14, 0.2), 0.1); HANG.forEach((_, i) => { to($('we' + i), s(14, 0.2 + i * 0.12), 1.2, { y: [0, -120], x: [0, 30], opacity: [1, 0] }, 'outCubic'); }); K.cue(K.k(s(14, 0.3)), 'whoosh_up', 0.4);
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(14, 0.4)) / 3)); for (let i = 0; i < 5; i++) $('hks' + i).setAttribute('transform', `scale(${f1((1 - 0.32 * u) * 100) / 100} ${f1((1 - 0.4 * u) * 100) / 100})`); });
  say('e2', S(14), EE(14, 0.4), [{ t: '水一点点跑出去', size: 'M', col: 'sub' }, { t: '越来越软 越来越小', size: 'L' }], { stagger: 1.0 });

  // ============ F · 04 捏饼: thumbs squeeze, several rounds; lumps broken, flesh even, a round cake ============
  const FX = 9500, FY = 470;
  svg(`<g id="rF">
    ${G('kF', FX, FY + 60, `<g id="kFi">${kaki(1.1, { nocal: 1, fill: DEEP })}</g>`)}
    ${G('tLF', FX - 230, FY + 40, thumb(70))}
    ${G('tRF', FX + 230, FY + 40, thumb(-70))}
    <g id="nF">${T(FX, FY - 220, '捏好几遍', 56, { w: 900 })}</g></g>`);
  region('rF', [[s(15, -0.1), s(17, -0.3)]]);
  ['tLF', 'tRF', 'nF'].forEach(hide);
  K.chapter(S(15), 4, 6, '捏饼');
  K.cam(S(15, -0.1), S(15, 0.8), [FX - 460, FY - 340, FX + 460, FY + 320], 'right');
  say('f0', S(15), S(16, 0.2), [{ t: '第四步', size: 'M' }, { t: '捏饼', size: 'L' }], { stagger: 0.4 });
  show('tLF', s(16, 0.1)); show('tRF', s(16, 0.1));
  E.onFrame((t) => { const u = t - s(16, 0.4); const p = u > 0 && u < 3.6 ? Math.max(0, Math.sin(u * Math.PI / 0.9)) : 0; $('tLF').setAttribute('transform', `translate(${f1(FX - 230 + p * 70)} ${FY + 40})`); $('tRF').setAttribute('transform', `translate(${f1(FX + 230 - p * 70)} ${FY + 40})`); const fl = Math.min(1, Math.max(0, u / 3.6)); $('kFi').setAttribute('transform', `scale(${f1((1 - 0.12 * p + 0.18 * fl) * 100) / 100} ${f1((1 + 0.08 * p - 0.3 * fl) * 100) / 100})`); });
  for (let i = 0; i < 4; i++) K.cue(K.k(s(16, 0.6 + i * 0.9)), 'thud', 0.35);
  pop('nF', s(16, 1.8));
  say('f1', S(16), EE(16, 0.4), [{ t: '晾到半干 用手捏', size: 'M', col: 'sub' }, { t: '前前后后捏好几遍', size: 'L' }], { stagger: 1.0 });
  // 17: inside: hard lumps → even flesh → round cake
  const F2X = 10900;
  svg(`<g id="rF2">
    ${G('inF', F2X - 220, FY + 40, `<ellipse rx="170" ry="140" fill="${DEEP}" stroke="${INK}" stroke-width="9"/><g id="lpF">${Array.from({ length: 7 }, (_, i) => `<circle cx="${f1(-110 + hsh(i, 6) * 220)}" cy="${f1(-80 + hsv(i, 6) * 160)}" r="${f1(16 + hsh(i, 2) * 14)}" fill="none" stroke="${INK}" stroke-width="7"/>`).join('')}</g><g id="evF">${frost(40, 150, 120, 9, 3, 6, BG)}</g>`)}
    ${G('arF', F2X + 20, FY + 40, P('M-40 0 H40 M18 -22 L40 0 L18 22', { w: 9 }))}
    ${G('ckF', F2X + 270, FY + 40, cake(1.05))}
    <g id="lbF">${T(F2X - 220, FY + 250, '捏散硬块', 46, { w: 900 })}${T(F2X + 270, FY + 250, '整成圆饼', 46, { w: 900 })}</g></g>`);
  region('rF2', [[s(17, -0.2), s(18, -0.3)]]);
  ['evF', 'arF', 'ckF', 'lbF'].forEach(hide);
  K.cut(S(17, -0.1), [F2X - 460, FY - 260, F2X + 500, FY + 340], 'right');
  to($('lpF'), s(17, 0.8), 0.6, { opacity: 0, scale: [1, 0.4] }, 'inCubic'); show('evF', s(17, 1.0), 0.5); K.cue(K.k(s(17, 0.9)), 'pop', 0.4);
  show('lbF', s(17, 0.6)); show('arF', s(17, 2.0)); pop('ckF', s(17, 2.4)); K.cue(K.k(s(17, 2.4)), 'pop_big', 0.5);
  say('f2', S(17), EE(17, 0.4), [{ t: '捏散硬块 让果肉匀开', size: 'M', col: 'sub' }, { t: '再整成一个圆饼', size: 'L' }], { stagger: 1.4 });

  // ============ G · 05 捂霜: stacked in the cold, 1–10 °C, 10–25 days; the frost comes out ============
  const GX = 12500, GY = 470;
  svg(`<g id="rG">
    ${G('bxG', GX - 150, GY + 120, box(420, 260))}
    <g id="ckG">${[0, 1, 2, 3, 4, 5].map((i) => G('cg' + i, GX - 150 + ((i % 3) - 1) * 130, GY + 60 + Math.floor(i / 3) * 110, cake(0.42, { frost: 1, fid: 'fg' + i, sd: 20 + i, n: 30 }))).join('')}</g>
    ${G('thG', GX + 250, GY + 20, thermo('thGv', 280, INK))}
    <g id="tvG">${T(GX + 310, GY - 90, '1~10℃', 64, { w: 900, num: 1, a: 'start' })}</g>
    <g id="dyG">${T(GX + 310, GY + 30, '10~25 天', 54, { w: 900, num: 1, a: 'start' })}</g></g>`);
  region('rG', [[s(18, -0.1), s(21, -0.3)]]);
  ['thG', 'tvG', 'dyG'].forEach(hide); for (let i = 0; i < 6; i++) { hide('cg' + i); hide('fg' + i); }
  K.chapter(S(18), 5, 6, '捂霜');
  K.cam(S(18, -0.1), S(18, 0.8), [GX - 460, GY - 300, GX + 580, GY + 340], 'right');
  say('g0', S(18), S(19, 0.2), [{ t: '第五步', size: 'M' }, { t: '捂霜', size: 'L' }], { stagger: 0.4 });
  for (let i = 0; i < 6; i++) { pop('cg' + i, s(19, 0.2 + i * 0.18)); } K.cue(K.k(s(19, 0.3)), 'tick', 0.4); K.cue(K.k(s(19, 0.9)), 'tick', 0.4);
  show('thG', s(19, 1.6)); E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(19, 1.7)) / 1.2)); const h = 262 * (0.75 - 0.55 * (1 - Math.pow(1 - u, 3))); $('thGv').setAttribute('y', f1(122 - h)); $('thGv').setAttribute('height', f1(h)); });
  pop('tvG', s(19, 2.6)); K.cue(K.k(s(19, 2.6)), 'fall', 0.5); pop('dyG', s(19, 3.8)); K.cue(K.k(s(19, 3.8)), 'tick', 0.5);
  say('g1', S(19), EE(19, 0.4), [{ t: '放进一到十度的低温里', size: 'M', col: 'sub' }, { t: '捂上十几二十天', size: 'L' }], { stagger: 1.6 });
  for (let i = 0; i < 6; i++) show('fg' + i, s(20, 0.4 + i * 0.2), 1.2); K.cue(K.k(s(20, 0.5)), 'rise', 0.6);
  say('g2', S(20), EE(20, 0.4), [{ t: '白霜', size: 'L' }, { t: '就是这时候慢慢冒出来的', size: 'M', col: 'sub' }], { stagger: 0.8 });

  // ============ H · 06 分级包装: sorted by size into boxes; 50-plus days in all ============
  const HX = 14100, HY = 470;
  svg(`<g id="rH">
    ${[[-280, 0.62, '大'], [0, 0.5, '中'], [280, 0.4, '小']].map(([x, sc, w], i) => `<g id="hb${i}">${G('hbx' + i, HX + x, HY + 150, box(220, 150))}${G('hc' + i, HX + x, HY - 90, cake(sc, { frost: 1, sd: 40 + i, n: 50 }))}${T(HX + x, HY + 290, w, 50, { w: 900 })}</g>`).join('')}</g>`);
  region('rH', [[s(21, -0.1), s(23, -0.3)]]);
  for (let i = 0; i < 3; i++) hide('hb' + i);
  K.chapter(S(21), 6, 6, '分级包装');
  K.cam(S(21, -0.1), S(21, 0.8), [HX - 480, HY - 300, HX + 480, HY + 340], 'right');
  say('h0', S(21), S(22, 0.2), [{ t: '第六步', size: 'M' }, { t: '分级包装', size: 'L' }], { stagger: 0.4 });
  for (let i = 0; i < 3; i++) { show('hb' + i, s(22, 0.1 + i * 0.3)); to($('hc' + i), s(22, 0.9 + i * 0.3), 0.6, { y: [0, 210], scale: [1, 0.9] }, 'inQuad'); K.cue(K.k(s(22, 1.4 + i * 0.3)), 'thud', 0.35); }
  say('h1', S(22), EE(22, 0.4), [{ t: '按大小分级', size: 'M', col: 'sub' }, { t: '再装袋装盒', size: 'L' }], { stagger: 0.8 });
  // 23: the whole journey: a timeline from picking to frost
  const H2X = 15700;
  const STEPS = ['选果', '削皮', '晾晒', '捏饼', '捂霜', '包装'];
  svg(`<g id="rH2">
    ${P(`M${H2X - 420} ${HY} H${H2X + 420}`, { w: 8, id: 'lnH' })}
    ${STEPS.map((w, i) => `<g id="st${i}"><circle cx="${H2X - 400 + i * 160}" cy="${HY}" r="18" fill="${INK}"/>${T(H2X - 400 + i * 160, HY + (i % 2 ? 90 : -50), w, 40, { w: 900 })}</g>`).join('')}
    <g id="dsH">${T(H2X, HY + 250, '50 多天', 110, { w: 900, num: 1 })}</g></g>`);
  region('rH2', [[s(23, -0.2), s(24, -0.3)]]);
  STEPS.forEach((_, i) => hide('st' + i)); hide('dsH'); set($('lnH'), -10, { draw: 0 });
  K.cut(S(23, -0.1), [H2X - 480, HY - 300, H2X + 480, HY + 360], 'right');
  to($('lnH'), s(23, 0.2), 2.0, { draw: [0, 1] }, 'linear');
  STEPS.forEach((_, i) => { pop('st' + i, s(23, 0.2 + i * 0.35)); K.cue(K.k(s(23, 0.2 + i * 0.35)), 'tick', 0.35); });
  pop('dsH', s(23, 2.6)); K.cue(K.k(s(23, 2.6)), 'pop_big', 0.6);
  say('h2', S(23), EE(23, 0.4), [{ t: '从选果到出霜', size: 'M', col: 'sub' }, { t: '前后要五十多天', size: 'L' }], { stagger: 1.0 });

  // ============ J · how does it come out? water carries sugar to the surface, water leaves, sugar stays and crystallises ============
  const RY = 1900, JX = 700;
  svg(`<g id="rJ1">
    ${G('ckJ', JX - 60, RY, cake(1.6, { frost: 1, sd: 7, n: 520 }))}</g>`);
  region('rJ1', [[s(24, -0.3), s(25, -0.3)]]);
  const c3 = K.char('c3', JX + 300, RY + 160, 50); hide('c3');
  K.cut(S(24, -0.2), [JX - 440, RY - 340, JX + 440, RY + 320], 'right');
  show('c3', s(24, 0.2)); c3.face(S(24, 0.3), 'surprised').emo(S(24, 0.5), 'q', 2); fade('c3', s(25, -0.4));
  say('j0', S(24), S(25, 0.4), [{ t: '那这层霜', size: 'M' }, { t: '是怎么跑出来的？', size: 'XL' }], { stagger: 0.5 });
  // 25–28: a slice through the cake; drops (black) rise, carrying sugar (white); at the top the water leaves, the sugar stays
  const KX = 2200, TOP = RY - 120;
  const NDR = 7;
  svg(`<g id="rJ2">
    <rect x="${KX - 420}" y="${TOP}" width="840" height="340" rx="30" fill="${DEEP}" stroke="${INK}" stroke-width="${SW}"/>
    ${T(KX - 380, TOP + 300, '果肉', 40, { w: 900, a: 'start' })}${T(KX + 440, TOP - 20, '表面', 40, { w: 900, a: 'start' })}
    ${Array.from({ length: NDR }, (_, i) => G('jd' + i, KX - 330 + i * 110, TOP + 250, `<g id="jw${i}">${drop(0.7)}</g><circle id="js${i}" cy="8" r="13" fill="${INK}"/>`)).join('')}
    <g id="vpJ">${Array.from({ length: NDR }, (_, i) => P(`M${KX - 330 + i * 110} ${TOP - 30} q-14 -24 0 -48 q14 -24 0 -48`, { w: 6, col: ACC })).join('')}</g>
    <g id="xtJ">${Array.from({ length: 22 }, (_, i) => G('xt' + i, KX - 390 + (i * 37) % 780 + (Math.floor(i / 21) * 18), TOP - 14 - Math.floor(i / 11) * 22 - (i % 3) * 6, xtal(0.55 + hsh(i, 4) * 0.35))).join('')}</g>
    <g id="lbJ">${T(KX, TOP - 170, '柿霜', 90, { w: 900 })}</g></g>`);
  region('rJ2', [[s(25, -0.2), s(29, -0.3)]]);
  ['vpJ', 'lbJ'].forEach(hide); for (let i = 0; i < NDR; i++) { hide('js' + i); hide('jd' + i); } for (let i = 0; i < 22; i++) hide('xt' + i);
  K.cut(S(25, -0.1), [KX - 480, RY - 420, KX + 560, RY + 320], 'right');
  for (let i = 0; i < NDR; i++) { show('jd' + i, s(25, 0.2 + i * 0.1)); to($('jd' + i), s(25, 0.6 + i * 0.12), 2.2, { y: [0, -150] }, 'inOutCubic'); }
  K.cue(K.k(s(25, 0.6)), 'rise', 0.5);
  say('j1', S(25), EE(25, 0.3), [{ t: '晾着的时候', size: 'M', col: 'sub' }, { t: '里面的水 一直往表面走', size: 'L' }], { stagger: 0.8 });
  for (let i = 0; i < NDR; i++) show('js' + i, s(26, 0.3 + i * 0.08), 0.2); K.cue(K.k(s(26, 0.4)), 'pop', 0.4);
  for (let i = 0; i < NDR; i++) to($('jd' + i), s(26, 0.9 + i * 0.05), 1.2, { y: [-150, -240] }, 'outCubic');
  say('j2', S(26), EE(26, 0.3), [{ t: '水带着糖', size: 'L' }, { t: '一起出来', size: 'M', col: 'sub' }], { stagger: 0.6 });
  for (let i = 0; i < NDR; i++) to($('jw' + i), s(27, 0.3 + i * 0.06), 0.6, { opacity: 0, scale: [1, 0.3] }, 'inCubic');
  show('vpJ', s(27, 0.5), 0.3); E.onFrame((t) => { const u = t - s(27, 0.5); $('vpJ').setAttribute('transform', u > 0 ? `translate(0 ${f1(-((u * 50) % 40))})` : ''); }); to($('vpJ'), s(27, 2.4), 0.6, { opacity: 0 }, 'linear');
  K.cue(K.k(s(27, 0.5)), 'whoosh_up', 0.5);
  for (let i = 0; i < NDR; i++) to($('jd' + i), s(27, 1.6), 0.3, { opacity: 0 }, 'linear');
  for (let i = 0; i < 22; i++) pop('xt' + i, s(27, 1.8 + i * 0.09)); K.cue(K.k(s(27, 1.9)), 'tick', 0.4); K.cue(K.k(s(27, 2.6)), 'tick', 0.4); K.cue(K.k(s(27, 3.3)), 'tick', 0.4);
  say('j3', S(27), EE(27, 0.3), [{ t: '水蒸发了 糖留下来', size: 'M', col: 'sub' }, { t: '越积越浓 结成晶体', size: 'L' }], { stagger: 1.4 });
  pop('lbJ', s(28, 0.2)); K.cue(K.k(s(28, 0.2)), 'pop_big', 0.6);
  say('j4', S(28), EE(28, 0.4), [{ t: '这就是', size: 'M', col: 'sub' }, { t: '柿霜', size: 'XL' }], { stagger: 0.4 });

  // ============ K · two sugars; sucrose splits; glucose crystallises more ============
  const LX = 3800;
  svg(`<g id="rK1">
    ${G('glK', LX - 220, RY - 20, `<g transform="scale(2.6)">${xtal(1)}</g>` + T(0, 160, '葡萄糖', 56, { w: 900 }))}
    ${G('fuK', LX + 220, RY - 20, `<circle r="70" fill="none" stroke="${INK}" stroke-width="12"/>` + T(0, 160, '果糖', 56, { w: 900 }))}
    ${G('suK', LX, RY - 260, `<rect x="-110" y="-50" width="220" height="100" rx="20" fill="${BG}" stroke="${INK}" stroke-width="9"/>${T(0, 16, '蔗糖', 48, { w: 900 })}`)}
    <g id="aKs">${P(`M${LX - 60} ${RY - 200} L${LX - 170} ${RY - 120} M${LX + 60} ${RY - 200} L${LX + 170} ${RY - 120}`, { w: 8 })}</g></g>`);
  region('rK1', [[s(29, -0.2), s(31, -0.3)]]);
  ['glK', 'fuK', 'suK', 'aKs'].forEach(hide);
  K.cut(S(29, -0.1), [LX - 460, RY - 360, LX + 460, RY + 260], 'right');
  pop('glK', s(29, 1.0)); K.cue(K.k(s(29, 1.0)), 'pop', 0.5); pop('fuK', s(29, 1.8)); K.cue(K.k(s(29, 1.8)), 'pop', 0.5);
  say('k0', S(29), EE(29, 0.3), [{ t: '霜里主要是两种糖', size: 'M', col: 'sub' }, { t: '葡萄糖和果糖', size: 'L' }], { stagger: 1.0 });
  pop('suK', s(30, 0.3)); K.cue(K.k(s(30, 0.3)), 'pop', 0.4);
  show('aKs', s(30, 2.2)); to($('suK'), s(30, 2.4), 0.5, { scale: [1, 1.1], opacity: [1, 0.35] }, 'outCubic'); K.cue(K.k(s(30, 2.3)), 'swish', 0.5);
  to($('glK'), s(30, 2.6), 0.4, { scale: [1, 1.12] }, 'outBack'); to($('fuK'), s(30, 2.6), 0.4, { scale: [1, 1.12] }, 'outBack');
  say('k1', S(30), EE(30, 0.3), [{ t: '原本还有蔗糖', size: 'M', col: 'sub' }, { t: '晒着晒着 也分解成这两种', size: 'L' }], { stagger: 1.0 });
  // 31: share of glucose, flesh vs frost (schematic)
  const MX = 5300;
  const bar = (x, gl, lab) => `<g transform="translate(${x} ${RY})"><rect x="-70" y="-220" width="140" height="440" rx="14" fill="none" stroke="${INK}" stroke-width="8"/><rect class="glb" x="-62" y="${f1(212 - 424 * gl)}" width="124" height="${f1(424 * gl)}" rx="8" fill="${INK}"/>${T(0, 290, lab, 50, { w: 900 })}</g>`;
  svg(`<g id="rK2">
    <g id="b1K">${bar(MX - 180, 0.52, '果肉')}</g>
    <g id="b2K">${bar(MX + 180, 0.68, '霜')}</g>
    <g id="lgK">${`<rect x="${MX + 320}" y="${RY - 200}" width="40" height="40" rx="6" fill="${INK}"/>` + T(MX + 376, RY - 166, '葡萄糖', 40, { w: 900, a: 'start' }) + `<rect x="${MX + 320}" y="${RY - 130}" width="40" height="40" rx="6" fill="none" stroke="${INK}" stroke-width="6"/>` + T(MX + 376, RY - 96, '果糖', 40, { w: 900, a: 'start' }) + T(MX + 320, RY + 40, '示意', 32, { w: 700, a: 'start', col: ACC })}</g></g>`);
  region('rK2', [[s(31, -0.2), s(32, -0.3)]]);
  ['b1K', 'b2K', 'lgK'].forEach(hide);
  K.cut(S(31, -0.1), [MX - 440, RY - 340, MX + 560, RY + 360], 'right');
  show('lgK', s(31, 0.2)); show('b1K', s(31, 0.4)); show('b2K', s(31, 1.6)); K.cue(K.k(s(31, 0.4)), 'tick', 0.4); K.cue(K.k(s(31, 1.6)), 'pop_big', 0.5);
  say('k2', S(31), EE(31, 0.3), [{ t: '葡萄糖更容易结晶', size: 'M', col: 'sub' }, { t: '霜里它的比例比果肉高', size: 'L' }], { stagger: 1.4 });

  // ============ L · why the cold? warm days melt the frost back in; three things decide thick or thin ============
  const NX = 6800;
  svg(`<g id="rL1">
    ${G('ckL', NX - 60, RY + 40, cake(1.4, { frost: 1, fid: 'frL', sd: 11, n: 400 }))}
    ${G('snL', NX + 300, RY - 230, sun(50))}
    <g id="mlL">${Array.from({ length: 6 }, (_, i) => G('ml' + i, NX - 200 + i * 60, RY - 80 + (i % 2) * 40, drop(0.4, INK, INK))).join('')}</g></g>`);
  region('rL1', [[s(32, -0.2), s(34, -0.3)]]);
  ['snL', 'mlL'].forEach(hide);
  const c4 = K.char('c4', NX + 330, RY + 200, 46); hide('c4');
  K.cut(S(32, -0.1), [NX - 440, RY - 360, NX + 460, RY + 320], 'right');
  show('c4', s(32, 0.2)); c4.face(S(32, 0.3), 'worried').emo(S(32, 0.5), 'q', 2); fade('c4', s(33, -0.3));
  say('l0', S(32), EE(32, 0.4), [{ t: '那为什么', size: 'M', col: 'sub' }, { t: '要放进低温里捂？', size: 'L' }], { stagger: 0.5 });
  pop('snL', s(33, 0.2)); K.cue(K.k(s(33, 0.2)), 'pop', 0.4);
  to($('frL'), s(33, 1.0), 1.4, { opacity: 0.2 }, 'linear'); show('mlL', s(33, 0.9), 0.2); for (let i = 0; i < 6; i++) to($('ml' + i), s(33, 1.0 + i * 0.1), 1.3, { y: [0, 120], opacity: [1, 0] }, 'inQuad'); K.cue(K.k(s(33, 1.1)), 'drip', 0.5);
  say('l1', S(33), EE(33, 0.3), [{ t: '天一暖 霜容易化开', size: 'L' }, { t: '又吸回柿饼里', size: 'M', col: 'sub' }], { stagger: 1.0 });
  // 34: three things
  const OX = 8300;
  svg(`<g id="rL2">${['甜不甜', '晾得够不够', '捂得对不对'].map((w, i) => G('fl' + i, OX, RY - 200 + i * 170, `<rect x="-260" y="-60" width="520" height="120" rx="60" fill="${i ? 'none' : INK}" stroke="${INK}" stroke-width="9"/>` + T(0, 20, w, 56, { w: 900, col: i ? INK : BG }))).join('')}</g>`);
  region('rL2', [[s(34, -0.2), s(35, -0.3)]]);
  for (let i = 0; i < 3; i++) hide('fl' + i);
  K.cut(S(34, -0.1), [OX - 460, RY - 340, OX + 460, RY + 300], 'right');
  [0.6, 2.4, 3.6].forEach((d, i) => { pop('fl' + i, s(34, d)); K.cue(K.k(s(34, d)), 'tick', 0.45); });
  say('l2', S(34), EE(34, 0.3), [{ t: '霜厚霜薄 看柿子甜不甜', size: 'M', col: 'sub' }, { t: '也看晾得够不够 捂得对不对', size: 'L' }], { stagger: 1.8 });

  // ============ M · conclusion ============
  const ZX = 9800;
  svg(`<g id="rM">${G('ckM', ZX, RY - 20, cake(1.9, { frost: 1, fid: 'frM', sd: 5, n: 760 }))}</g>`);
  region('rM', [[s(35, -0.2), s(36, -0.3)]]);
  hide('frM');
  K.cut(S(35, -0.1), [ZX - 420, RY - 340, ZX + 420, RY + 320], 'right');
  show('frM', s(35, 0.6), 2.0); K.cue(K.k(s(35, 0.8)), 'rise', 0.6);
  say('m0', S(35), EE(35, 0.6), [{ t: '不是外面撒的', size: 'M', col: 'sub' }, { t: '是柿子自己析出来的糖', size: 'L' }], { stagger: 1.8 });
  K.tr.dot(EE(35, 0.3), EE(35, 0.7), [ZX, RY - 20], C.ink);
  K.share(EE(35, 0.7), S(36, 0.4), {
    hook: '自己析出的糖', line: '柿饼上的白霜，是柿子自己析出来的糖', motif: (g, bx, C) => {
      const [x0, y0, x1, y1] = bx, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 20, rx = Math.min(x1 - x0, (y1 - y0) * 1.3) * 0.32, ry = rx * 0.85;
      g.fillStyle = 'rgba(0,0,0,0.22)'; g.strokeStyle = C.ink; g.lineWidth = 10; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = C.ink; for (let i = 0; i < 160; i++) { const a = ((i * 7919 + 31) % 997) / 997 * Math.PI * 2, r = Math.sqrt(((i * 6271 + 17) % 991) / 991), s2 = 2 + ((i * 131) % 6); g.beginPath(); g.arc(cx + Math.cos(a) * r * (rx - 8), cy + Math.sin(a) * r * (ry - 8), s2, 0, Math.PI * 2); g.fill(); }
    },
  });

  // ============ N · 用得上: sealed, cool and airy; fridge for longer; sticky frost → air it ============
  const PX = 11300;
  svg(`<g id="rN">
    ${G('bgN', PX - 220, RY, `<path d="M-130 -150 H130 V150 Q130 170 110 170 H-110 Q-130 170 -130 150 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${P('M-130 -110 H130', { w: 8 })}<g transform="translate(0 30)">${cake(0.6, { frost: 1, sd: 50, n: 40 })}</g>`)}
    ${G('clN', PX - 220, RY - 155, `<rect x="-150" y="-16" width="300" height="32" rx="12" fill="${INK}"/>`)}
    ${G('frN', PX + 230, RY, `<rect x="-120" y="-190" width="240" height="380" rx="24" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-120 -60 H120 M80 -150 V-100 M80 -20 V40', { w: 8 })}`)}
    <g id="tfN">${T(PX + 230, RY + 260, '冷藏', 52, { w: 900 })}</g></g>`);
  region('rN', [[s(36, -0.1), s(37, -0.3)]]);
  ['clN', 'frN', 'tfN'].forEach(hide);
  K.cut(S(36, 0.0), [PX - 460, RY - 320, PX + 460, RY + 320], 'right');
  pop('clN', s(36, 0.8)); K.cue(K.k(s(36, 0.8)), 'tick', 0.5);
  pop('frN', s(36, 2.6)); pop('tfN', s(36, 2.9)); K.cue(K.k(s(36, 2.6)), 'pop', 0.45);
  say('n0', S(36), EE(36, 0.4), [{ t: '密封 放阴凉通风处', size: 'L' }, { t: '想放久一点 就冷藏', size: 'M', col: 'sub' }], { stagger: 1.4 });
  const QX = 12800;
  svg(`<g id="rQ">
    ${G('ckQ', QX - 80, RY + 20, cake(1.3, { frost: 1, fid: 'frQ', sd: 13, n: 340 }))}
    <g id="stQ">${Array.from({ length: 5 }, (_, i) => G('sq' + i, QX - 200 + i * 60, RY - 40 + (i % 2) * 50, drop(0.32))).join('')}</g>
    <g id="wnQ">${[0, 1, 2].map((i) => P(`M${QX + 230} ${RY - 120 + i * 70} q40 -20 80 0 t80 0`, { w: 8 })).join('')}</g>
    <g id="okQ">${T(QX - 80, RY + 270, '晾一晾', 56, { w: 900 })}</g></g>`);
  region('rQ', [[s(37, -0.1), null]]);
  ['wnQ', 'okQ'].forEach(hide);
  const c5 = K.char('c5', QX + 300, RY + 200, 44); hide('c5');
  K.cut(S(37, 0.0), [QX - 460, RY - 320, QX + 520, RY + 340], 'right');
  to($('frQ'), s(37, -0.2), 0.1, { opacity: 0.5 }, 'linear');
  show('wnQ', s(37, 1.6)); E.onFrame((t) => { const u = t - s(37, 1.6); $('wnQ').setAttribute('transform', u > 0 ? `translate(${f1(-((u * 60) % 50))} 0)` : ''); }); K.cue(K.k(s(37, 1.6)), 'swish', 0.4);
  for (let i = 0; i < 5; i++) to($('sq' + i), s(37, 1.9 + i * 0.1), 0.8, { x: [0, -60], opacity: [1, 0] }, 'outCubic');
  to($('frQ'), s(37, 2.2), 0.8, { opacity: 1 }, 'linear'); pop('okQ', s(37, 2.6)); K.cue(K.k(s(37, 2.6)), 'pop', 0.45);
  show('c5', s(37, 2.4)); c5.face(S(37, 2.5), 'happy');
  say('n1', S(37), EE(37, 0.6), [{ t: '霜摸着发黏 多半是受了潮', size: 'M', col: 'sub' }, { t: '晾一晾就好', size: 'L' }], { stagger: 1.4 });

  flushSay();

  // ============ end card ============
  K.end(EE(37, 1.0), {
    line: '柿饼密封放阴凉通风处，想放久就冷藏；霜发黏，晾一晾就好',
    sources: '参考：中国消费者报《柿饼白霜的“秘密”》2026 · 中国消费者报 2025-10-11 柿霜报道 · Jia 等 Reviews in Agricultural Science 2020 · Jia 等 Food and Bioprocess Technology 2022 · DB45/T 2023—2019《柿饼加工技术规程》 · 人民网《富平柿饼，出海正当时》2026',
  });
  K.done();
};
