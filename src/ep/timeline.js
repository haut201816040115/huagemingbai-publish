// 造个明白 · 第 6 期 · 年糕是怎么做的（宁波水磨年糕） · vermil (年味的红) · ink = white = the rice cake / rice; accent black = the one key thing (粳米 tag, straight chains) · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'vermil', name: '造个明白', dur: BUILD.dur || 180, vo: window.VO, amp });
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
  const rng = E.rng(20261223);
  const R = (a, b) => a + (b - a) * rng();
  const f1 = (v) => v.toFixed(1);

  // ---- drawings. Ink is white here (vermil palette): a white-filled shape = the rice cake / rice; accent black = the one key thing (粳米 / straight chains).
  const cake = (w, h, o = {}) => { const r = Math.min(h * 0.42, 60); const pat = o.pat ? Array.from({ length: Math.max(1, Math.floor((w - 60) / 110)) }, (_, i) => { const x = -w / 2 + 70 + i * 110; return `<g transform="translate(${x} 0)"><circle r="${h * 0.16}" fill="none" stroke="${BG}" stroke-width="6"/><circle r="${h * 0.05}" fill="${BG}"/></g>`; }).join('') : '';
    return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}" fill="${o.fill || INK}" stroke="${INK}" stroke-width="${o.sw || 10}"/>${pat}`; };
  const slice = (rx, ry) => `<ellipse rx="${rx}" ry="${ry}" fill="${INK}" stroke="${INK}" stroke-width="9"/><ellipse rx="${rx * 0.72}" ry="${ry * 0.72}" fill="none" stroke="${BG}" stroke-width="5" opacity="0.6"/>`;
  const grain = (sc = 1, fill = INK) => `<ellipse rx="${f1(30 * sc)}" ry="${f1(18 * sc)}" fill="${fill}" stroke="${INK}" stroke-width="${f1(Math.max(4, 6 * sc))}"/><path d="M${f1(-12 * sc)} ${f1(-4 * sc)} q${f1(12 * sc)} ${f1(-8 * sc)} ${f1(24 * sc)} 0" fill="none" stroke="${fill === INK ? BG : INK}" stroke-width="${f1(Math.max(3, 4 * sc))}" stroke-linecap="round"/>`;
  const tag = (t, w = 220, fs = 64) => `<rect x="${-w / 2}" y="${-fs * 0.85}" width="${w}" height="${fs * 1.7}" rx="${fs * 0.4}" fill="${ACC}"/>` + T(0, fs * 0.36, t, fs, { w: 900, col: BG });
  const drop = (sc = 1, col = INK, fill = 'none') => `<path d="M0 ${-40 * sc} C${-22 * sc} ${-8 * sc} ${-28 * sc} ${6 * sc} ${-28 * sc} ${16 * sc} a${28 * sc} ${28 * sc} 0 0 0 ${56 * sc} 0 C${28 * sc} ${6 * sc} ${22 * sc} ${-8 * sc} 0 ${-40 * sc} Z" fill="${fill}" stroke="${col}" stroke-width="8"/>`;
  const check = (r = 44) => `<circle r="${r}" fill="${ACC}"/>${P(`M${-r * 0.43} ${r * 0.04} L${-r * 0.13} ${r * 0.34} L${r * 0.47} ${-r * 0.34}`, { w: 10, col: INK })}`;
  const basin = (w = 520, waves = true) => `<path d="M${-w / 2} -40 L${-w / 2 + 40} 190 Q${-w / 2 + 46} 220 ${-w / 2 + 80} 220 H${w / 2 - 80} Q${w / 2 - 46} 220 ${w / 2 - 40} 190 L${w / 2} -40" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${waves ? P(`M${-w / 2 + 14} 10 ${Array.from({ length: Math.round((w - 28) / 60) }, () => 'q15 -14 30 0 t30 0').join(' ')}`, { w: 8 }) : ''}`;
  const clock = (r, hid) => `<circle r="${r}" fill="none" stroke="${INK}" stroke-width="9"/><path id="${hid}" d="M0 0 V${-r * 0.65}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  const steam = (x, y, n = 3, gap = 60, h = 60) => Array.from({ length: n }, (_, i) => P(`M${x + (i - (n - 1) / 2) * gap} ${y} q-14 ${-h / 2} 0 ${-h} t0 ${-h}`, { w: 9 })).join('');
  const mallet = () => `<rect x="-14" y="-330" width="28" height="300" rx="12" fill="${BG}" stroke="${INK}" stroke-width="9"/><rect x="-80" y="-40" width="160" height="90" rx="26" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`;
  // a branched starch (amylopectin): a little tree of beads; a straight chain (amylose): a row of beads
  const beads = (pts, r = 11, col = INK) => pts.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}"/>`).join('');
  const tree = (sc = 1) => { const segs = [[[0, 160], [0, 40]], [[0, 40], [-90, -40]], [[0, 40], [80, -30]], [[-90, -40], [-150, -120]], [[-90, -40], [-40, -140]], [[80, -30], [40, -130]], [[80, -30], [160, -100]], [[0, 100], [90, 80]], [[0, 100], [-80, 110]]];
    let out = ''; for (const [[x0, y0], [x1, y1]] of segs) { out += P(`M${x0 * sc} ${y0 * sc} L${x1 * sc} ${y1 * sc}`, { w: 6 }); const n = 4; const pts = []; for (let i = 0; i <= n; i++) pts.push([(x0 + (x1 - x0) * i / n) * sc, (y0 + (y1 - y0) * i / n) * sc]); out += beads(pts, 10 * Math.max(0.7, sc)); } return out; };
  const chainPts = (n, len, a = 0, wav = 0, ph = 0) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1) - 0.5; return [Math.cos(a) * u * len - Math.sin(a) * Math.sin(u * 6 + ph) * wav, Math.sin(a) * u * len + Math.cos(a) * Math.sin(u * 6 + ph) * wav]; });

  // ============ A · hook: a white stick of 年糕, close up ============
  svg(`<g id="rA">
    ${G('kA', 560, 420, cake(620, 170, { pat: 1 }))}
    ${G('slA', 980, 540, slice(130, 82))}
    ${G('tgA', 600, 180, tag('粳米', 220, 70))}
    ${G('qA', 1000, 240, T(0, 40, '?', 150, { w: 900, num: 1 }))}</g>`);
  const c0 = K.char('c0', 360, 690, 54);
  region('rA', [[-1, e(3, 0.2)]]); fade('c0', s(2, 0.2));
  hide('tgA'); hide('qA');
  K.cut(0, [180, 80, 1180, 800], 'right');
  to($('kA'), 0.1, 0.6, { scale: [0.9, 1] }, 'outBack');
  pop('qA', s(0, 1.6)); K.cue(K.k(s(0, 1.6)), 'pop', 0.5);
  say('a0', S(0), EE(0, 0.3), [{ t: '吃了这么多年的年糕', size: 'M', col: 'sub' }, { t: '不是糯米做的？', size: 'L' }], { stagger: 1.0 });
  c0.face(S(0, 0.6), 'surprised').emo(S(0, 0.9), 'q', 2.2);
  fade('qA', s(1, 0.1));
  pop('tgA', s(1, 1.8)); K.cue(K.k(s(1, 1.8)), 'pop_big', 0.6); c0.face(S(1, 2.0), 'worried');
  say('a1', S(1), EE(1, -0.05), [{ t: '宁波水磨年糕', size: 'M', col: 'sub' }, { t: '用的是粳米', size: 'L' }], { stagger: 1.2 });
  say('a2', S(2), EE(2, 0.6), [{ t: '造个明白', size: 'XL' }, { t: '第 6 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  say('a3', S(3), EE(3, 0.3), [{ t: '白白的年糕', size: 'M' }, { t: '怎么来的？', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ A2 · 各地年糕不同 → 宁波水磨年糕, 浙江省非遗 ============
  const AX = 1900, AY = 470;
  svg(`<g id="rA2">
    ${G('ka1', AX - 300, AY - 60, `<ellipse rx="130" ry="80" fill="none" stroke="${INK}" stroke-width="${SW}"/>` + T(0, 160, '各地', 44, { w: 900 }))}
    ${G('ka2', AX, AY - 60, `<rect x="-110" y="-90" width="220" height="180" rx="22" fill="none" stroke="${INK}" stroke-width="${SW}"/>` + T(0, 160, '各样', 44, { w: 900 }))}
    ${G('ka3', AX + 300, AY - 60, `<g transform="rotate(-90)">${cake(240, 90)}</g>` + T(0, 170, '宁波', 44, { w: 900 }))}
    ${G('bdA', AX + 300, AY + 260, `<circle r="74" fill="none" stroke="${INK}" stroke-width="9"/><circle r="58" fill="none" stroke="${INK}" stroke-width="4"/>` + T(0, 14, '非遗', 40, { w: 900 }) + T(0, 140, '浙江省', 40, { w: 900 }))}</g>`);
  region('rA2', [[s(4, -0.1), s(5, -0.3)]]);
  ['ka1', 'ka2', 'ka3', 'bdA'].forEach(hide);
  K.cam(S(4, -0.1), S(4, 0.7), [AX - 480, AY - 300, AX + 480, AY + 400], 'right');
  ['ka1', 'ka2', 'ka3'].forEach((id, i) => { pop(id, s(4, 0.2 + i * 0.4)); K.cue(K.k(s(4, 0.2 + i * 0.4)), 'tick', 0.4); });
  to($('ka1'), s(4, 2.0), 0.4, { opacity: 0.35 }, 'linear'); to($('ka2'), s(4, 2.0), 0.4, { opacity: 0.35 }, 'linear');
  pop('bdA', s(4, 3.4)); K.cue(K.k(s(4, 3.4)), 'pop', 0.5);
  say('a4', S(4), EE(4, 0.3), [{ t: '各地年糕不同', size: 'M', col: 'sub' }, { t: '宁波水磨年糕', size: 'L' }, { t: '手工做法 浙江省非遗', size: 'M', col: 'sub' }], { stagger: 1.1 });

  // ============ B · 01 选米 ============
  const BX = 3200, BY = 470;
  svg(`<g id="rB">
    ${P(`M${BX - 260} ${BY + 300} Q${BX - 250} ${BY - 40} ${BX - 120} ${BY - 220}`, { w: 10, id: 'stB', draw: 1 })}
    <g id="grB">${Array.from({ length: 7 }, (_, i) => { const u = i / 6; const x = BX - 250 + u * 120 + 34, y = BY + 140 - u * 340; return G('gb' + i, x, y, `<g transform="rotate(${-50 + u * 20})">${grain(1.1)}</g>`); }).join('')}</g>
    ${G('bgB', BX + 140, BY + 40, `<g transform="rotate(-20)">${grain(5)}</g>`)}
    ${G('tgB', BX + 140, BY - 210, tag('晚稻 粳米', 340, 60))}
    ${G('nwB', BX + 140, BY + 290, `<rect x="-90" y="-70" width="180" height="150" rx="16" fill="none" stroke="${INK}" stroke-width="9"/>${P('M-90 -30 H90 M-50 -90 V-54 M50 -90 V-54', { w: 9 })}` + T(0, 50, '新米', 50, { w: 900 }))}</g>`);
  region('rB', [[s(5), s(7, -0.3)]]);
  ['grB', 'bgB', 'tgB', 'nwB'].forEach(hide);
  K.chapter(S(5), 1, 7, '选米');
  K.cam(S(5), S(5, 1.0), [BX - 420, BY - 330, BX + 420, BY + 400], 'right');
  say('b0', S(5), S(6, 0.2), [{ t: '第一步', size: 'M' }, { t: '选米', size: 'L' }], { stagger: 0.4 });
  drawIn('stB', s(5, 0.3), 0.8); show('grB', s(5, 0.9), 0.1); for (let i = 0; i < 7; i++) pop('gb' + i, s(5, 0.9 + i * 0.08));
  pop('bgB', s(6, 0.2)); pop('tgB', s(6, 0.7)); K.cue(K.k(s(6, 0.7)), 'pop', 0.5); pop('nwB', s(6, 2.0)); K.cue(K.k(s(6, 2.0)), 'tick', 0.5);
  say('b1', S(6), EE(6, 0.4), [{ t: '晚稻的粳米', size: 'L' }, { t: '讲究当年新收的', size: 'M', col: 'sub' }], { stagger: 1.4 });

  // ============ C · 02 泡米: 7–10 days, change the water once ============
  const CX = 4600, CY = 470;
  svg(`<g id="rC">
    ${G('bsC', CX - 120, CY + 80, basin(520) + Array.from({ length: 12 }, (_, i) => `<g transform="translate(${-180 + (i % 6) * 72} ${110 + Math.floor(i / 6) * 50}) rotate(${(i * 37) % 60 - 30})">${grain(0.9)}</g>`).join(''))}
    <g id="dyC">${T(CX + 300, CY - 120, '7~10', 110, { w: 900, num: 1 })}${T(CX + 300, CY - 20, '天', 64, { w: 900 })}</g>
    ${G('rwC', CX + 300, CY + 200, `<path d="M-80 0 A80 80 0 1 1 0 80" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>${P('M-104 -24 L-80 0 L-56 -24', { w: 10 })}` + T(0, 20, '换水', 40, { w: 900 }))}
    ${G('sfC', CX - 120, CY - 220, T(0, 0, '不泡酸', 56, { w: 900 }))}</g>`);
  region('rC', [[s(7), s(9, -0.3)]]);
  ['dyC', 'rwC', 'sfC'].forEach(hide);
  K.chapter(S(7), 2, 7, '泡米');
  K.cam(S(7), S(7, 1.0), [CX - 440, CY - 300, CX + 480, CY + 360], 'right');
  say('c0', S(7), S(8, 0.2), [{ t: '第二步', size: 'M' }, { t: '泡米', size: 'L' }], { stagger: 0.4 });
  show('dyC', s(8, 0.3)); K.cue(K.k(s(8, 0.3)), 'tick', 0.5);
  pop('rwC', s(8, 1.6)); K.cue(K.k(s(8, 1.6)), 'drip', 0.6);
  E.onFrame((t) => { const u = Math.max(0, t - s(8, 1.9)); $('rwC').setAttribute('transform', `translate(${CX + 300} ${CY + 200}) rotate(${f1(Math.min(u, 1.2) * 300)})`); });
  pop('sfC', s(8, 2.8));
  say('c1', S(8), EE(8, 0.4), [{ t: '传统泡 7~10 天', size: 'L', num: 1 }, { t: '中间换一次水 免得泡酸', size: 'M', col: 'sub' }], { stagger: 1.0 });

  // ============ D · 03 水磨: stone mill, rice + water → white slurry ============
  const DX = 6000, DY = 470;
  svg(`<g id="rD">
    <path d="M${DX - 260} ${DY + 60} V${DY + 150} Q${DX} ${DY + 250} ${DX + 260} ${DY + 150} V${DY + 60}" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
    <ellipse cx="${DX}" cy="${DY + 60}" rx="260" ry="80" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
    <g id="tpD"><ellipse cx="${DX}" cy="${DY - 20}" rx="210" ry="66" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
      <path d="M${DX - 210} ${DY - 20} V${DY + 30} Q${DX} ${DY + 110} ${DX + 210} ${DY + 30} V${DY - 20}" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
      <ellipse cx="${DX}" cy="${DY - 20}" rx="210" ry="66" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
      <ellipse cx="${DX - 60}" cy="${DY - 24}" rx="34" ry="14" fill="${INK}"/></g>
    <g id="hdD"><path id="hdDl" d="" stroke="${INK}" stroke-width="12" stroke-linecap="round" fill="none"/></g>
    <g id="inD">${[0, 1, 2].map((i) => G('ig' + i, DX - 60, DY - 300, `<g transform="rotate(${i * 50})">${grain(0.9)}</g>`)).join('')}${G('iw', DX - 60, DY - 320, drop(0.8))}</g>
    <path id="spD" d="M${DX + 250} ${DY + 120} q60 10 70 80 V${DY + 330}" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round" pathLength="1"/>
    ${G('bkD', DX + 320, DY + 390, `<path d="M-90 -60 L-70 70 H70 L90 -60" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/><path id="lvD" d="M-82 10 H82 L72 66 H-72 Z" fill="${INK}"/>`)}
    ${G('fnD', DX - 320, DY - 230, `<g>${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i % 7) * 26 - 78}" cy="${Math.floor(i / 7) * 26}" r="7" fill="${INK}"/>`).join('')}</g>` + T(0, 100, '越细越好', 52, { w: 900 }))}</g>`);
  region('rD', [[s(9), s(12, -0.3)]]);
  ['inD', 'fnD'].forEach(hide); set($('spD'), -10, { draw: 0 }); set($('lvD'), -10, { opacity: 0 });
  K.chapter(S(9), 3, 7, '水磨');
  K.cam(S(9), S(9, 1.0), [DX - 460, DY - 330, DX + 460, DY + 470], 'right');
  say('d0', S(9), S(10, 0.2), [{ t: '第三步', size: 'M' }, { t: '水磨', size: 'L' }], { stagger: 0.4 });
  // the top stone turns: a handle goes round on the top face
  E.onFrame((t) => { const a = Math.max(0, t - s(9, 0.4)) * 2.2; const hx = DX + Math.cos(a) * 170, hy = DY - 20 + Math.sin(a) * 54; $('hdDl').setAttribute('d', `M${f1(hx)} ${f1(hy)} V${f1(hy - 110)}`); });
  show('inD', s(10, 0.2), 0.1); ['ig0', 'ig1', 'ig2', 'iw'].forEach((id, i) => to($(id), s(10, 0.2 + i * 0.25), 0.6, { y: [0, 280], opacity: [1, 0] }, 'inQuad')); K.cue(K.k(s(10, 0.9)), 'drip', 0.5);
  to($('spD'), s(10, 1.5), 1.0, { draw: [0, 1] }, 'outCubic'); to($('lvD'), s(10, 2.2), 0.8, { opacity: [0, 1] }, 'linear'); K.cue(K.k(s(10, 1.6)), 'whoosh_down', 0.4);
  say('d1', S(10), EE(10, 0.4), [{ t: '米加着水 一起磨', size: 'M', col: 'sub' }, { t: '雪白的米浆', size: 'L' }], { stagger: 1.2 });
  pop('fnD', s(11, 0.6)); K.cue(K.k(s(11, 0.6)), 'tick', 0.5);
  const c1 = K.char('c1', DX + 330, DY - 200, 48); hide('c1'); show('c1', s(11, 0.3)); c1.face(S(11, 0.5), 'determined'); fade('c1', s(12, -0.4));
  say('d2', S(11), EE(11, 0.4), [{ t: '老师傅说', size: 'M', col: 'sub' }, { t: '越细越好', size: 'L' }, { t: '水磨年糕的魂', size: 'M', col: 'acc' }], { stagger: 1.0 });

  // ============ E · 04 压干: cloth bag under wood ash; now a press; then crumble ============
  const FX = 7500, FY = 470;
  svg(`<g id="rE">
    <g id="bgE"><path d="M${FX - 230} ${FY - 20} Q${FX - 250} ${FY + 230} ${FX} ${FY + 240} Q${FX + 250} ${FY + 230} ${FX + 230} ${FY - 20} Z" fill="${INK}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
      ${P(`M${FX - 230} ${FY - 20} Q${FX} ${FY + 30} ${FX + 230} ${FY - 20}`, { w: 7, col: BG })}</g>
    <g id="asE">${P(`M${FX - 270} ${FY - 40} Q${FX} ${FY - 200} ${FX + 270} ${FY - 40}`, { w: 10 })}${Array.from({ length: 22 }, (_, i) => `<circle cx="${f1(FX - 220 + (i % 11) * 44)}" cy="${f1(FY - 70 - Math.floor(i / 11) * 34 - Math.sin((i % 11) / 10 * Math.PI) * 70)}" r="8" fill="${INK}"/>`).join('')}${T(FX, FY - 220, '草木灰', 52, { w: 900 })}</g>
    <g id="drE">${[0, 1, 2, 3].map((i) => G('de' + i, FX - 120 + i * 80, FY - 60, drop(0.55))).join('')}</g>
    <g id="clE">${G('ckE', FX + 360, FY + 160, clock(60, 'ckEh'))}${T(FX + 360, FY + 280, '一天一夜', 46, { w: 900 })}</g></g>`);
  region('rE', [[s(12), s(14, -0.3)]]);
  ['asE', 'drE', 'clE'].forEach(hide);
  K.chapter(S(12), 4, 7, '压干');
  K.cam(S(12), S(12, 1.0), [FX - 420, FY - 320, FX + 480, FY + 380], 'right');
  say('e0', S(12), S(13, 0.2), [{ t: '第四步', size: 'M' }, { t: '压干', size: 'L' }], { stagger: 0.4 });
  show('asE', s(13, 0.8)); to($('asE'), s(13, 0.8), 0.5, { y: [-60, 0] }, 'outCubic'); K.cue(K.k(s(13, 1.0)), 'thud', 0.4);
  show('drE', s(13, 1.6), 0.1); for (let i = 0; i < 4; i++) to($('de' + i), s(13, 1.6 + i * 0.2), 0.8, { y: [120, -60], opacity: [1, 0] }, 'outCubic');
  to($('bgE'), s(13, 1.8), 1.6, { sy: [1, 0.82] }, 'inOutSine');
  show('clE', s(13, 2.6)); E.onFrame((t) => { $('ckEh').setAttribute('transform', `rotate(${f1(Math.max(0, t - s(13, 2.6)) * 300)})`); });
  say('e1', S(13), EE(13, 0.4), [{ t: '布袋装浆 盖草木灰', size: 'M', col: 'sub' }, { t: '吸水 一天一夜', size: 'L' }], { stagger: 1.2 });
  const PX = 8800;
  svg(`<g id="rE2">
    <rect x="${PX - 230}" y="${FY - 330}" width="460" height="40" rx="10" fill="none" stroke="${INK}" stroke-width="9"/>
    ${P(`M${PX - 190} ${FY - 290} V${FY + 300} M${PX + 190} ${FY - 290} V${FY + 300}`, { w: 10 })}
    <g id="plE">${P(`M${PX} ${FY - 290} V${FY - 150}`, { w: 14 })}<rect x="${PX - 170}" y="${FY - 150}" width="340" height="40" rx="10" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/></g>
    <rect id="blE" x="${PX - 150}" y="${FY - 100}" width="300" height="300" rx="20" fill="${INK}"/>
    <rect x="${PX - 220}" y="${FY + 200}" width="440" height="36" rx="10" fill="none" stroke="${INK}" stroke-width="9"/>
    <g id="crE">${Array.from({ length: 16 }, (_, i) => G('cr' + i, PX - 150 + (i % 4) * 100, FY + 20 + Math.floor(i / 4) * 60, `<rect x="-26" y="-22" width="52" height="44" rx="10" fill="${INK}"/>`)).join('')}</g></g>`);
  region('rE2', [[s(14, -0.2), s(16, -0.3)]]);
  hide('crE');
  K.cut(S(14, -0.1), [PX - 380, FY - 380, PX + 380, FY + 330], 'right');
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(14, 0.3)) / 1.2)), ev = 1 - Math.pow(1 - u, 3); $('plE').setAttribute('transform', `translate(0 ${f1(ev * 120)})`); const h = 300 - ev * 120; $('blE').setAttribute('y', f1(FY + 200 - h)); $('blE').setAttribute('height', f1(h)); });
  K.cue(K.k(s(14, 0.5)), 'thud', 0.6);
  say('e2', S(14), EE(14, 0.4), [{ t: '现在', size: 'M', col: 'sub' }, { t: '机器压榨', size: 'L' }], { stagger: 0.6 });
  fade('blE', s(15, 0.4), 0.2); show('crE', s(15, 0.4), 0.1); for (let i = 0; i < 16; i++) { const a = (i % 4 - 1.5) * 70, b = -60 - (i * 37) % 90; to($('cr' + i), s(15, 0.5), 0.8, { x: [0, a], y: [0, b], rotate: [0, (i * 53) % 90 - 45] }, 'outCubic'); }
  K.cue(K.k(s(15, 0.5)), 'pop', 0.5);
  say('e3', S(15), EE(15, 0.4), [{ t: '不干不湿的粉块', size: 'M', col: 'sub' }, { t: '再搓散', size: 'L' }], { stagger: 1.0 });

  // ============ F · 05 蒸 ============
  const SX = 10200, SY = 470;
  svg(`<g id="rF">
    ${[0, 1, 2].map((i) => `<rect x="${SX - 260}" y="${SY - 60 + i * 110}" width="520" height="100" rx="18" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>${P(`M${SX - 220} ${SY - 10 + i * 110} H${SX + 220}`, { w: 5, op: 0.5 })}`).join('')}
    <path d="M${SX - 280} ${SY - 70} Q${SX} ${SY - 200} ${SX + 280} ${SY - 70} Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
    <circle cx="${SX}" cy="${SY - 150}" r="20" fill="${INK}"/>
    <g id="stF">${steam(SX, SY - 200, 4, 90, 60)}</g>
    <g id="flF">${[-140, -50, 40, 130].map((x, i) => G('fl' + i, SX + x, SY + 330, `<path d="M0 -50 Q30 -10 18 20 Q0 40 -18 20 Q-30 -10 0 -50 Z" fill="${ACC}"/>`)).join('')}</g></g>`);
  region('rF', [[s(16), s(18, -0.3)]]);
  hide('stF'); hide('flF');
  K.chapter(S(16), 5, 7, '蒸');
  K.cam(S(16), S(16, 1.0), [SX - 420, SY - 380, SX + 420, SY + 400], 'right');
  say('f0', S(16), S(17, 0.2), [{ t: '第五步', size: 'M' }, { t: '蒸', size: 'L' }], { stagger: 0.4 });
  show('flF', s(17, 0.1)); E.onFrame((t) => { for (let i = 0; i < 4; i++) $('fl' + i).setAttribute('transform', `translate(${SX + [-140, -50, 40, 130][i]} ${SY + 330}) scale(1 ${f1(1 + 0.15 * Math.sin(t * 9 + i * 1.7))})`); });
  show('stF', s(17, 0.6)); E.onFrame((t) => { $('stF').setAttribute('transform', `translate(0 ${f1(-((t * 40) % 30))})`); }); K.cue(K.k(s(17, 0.6)), 'whoosh_up', 0.4);
  say('f1', S(17), EE(17, 0.5), [{ t: '粉进蒸笼', size: 'M', col: 'sub' }, { t: '大火蒸透', size: 'L' }], { stagger: 0.8 });

  // ============ G · 06 打: stone mortar, the mallet falls again and again ============
  const GX = 11600, GY = 470;
  svg(`<g id="rG">
    <path d="M${GX - 260} ${GY + 20} L${GX - 200} ${GY + 300} H${GX + 200} L${GX + 260} ${GY + 20}" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
    <ellipse cx="${GX}" cy="${GY + 20}" rx="260" ry="60" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>
    <ellipse id="dgG" cx="${GX}" cy="${GY + 24}" rx="170" ry="38" fill="${INK}"/>
    ${G('mlG', GX + 40, GY - 20, `<g id="mlGi">${mallet()}</g>`)}
    <g id="hitG">${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="translate(${GX + 40} ${GY + 10}) rotate(${i * 60 - 150})">${P('M70 0 H110', { w: 9 })}</g>`).join('')}</g>
    <g id="mcG">${G('gearG', GX + 380, GY - 200, `<circle r="60" fill="none" stroke="${INK}" stroke-width="${SW}"/><circle r="18" fill="${INK}"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-14" y="-86" width="28" height="30" rx="6" fill="${INK}" transform="rotate(${i * 45})"/>`).join('')}`)}${T(GX + 380, GY - 70, '机器', 46, { w: 900 })}</g></g>`);
  hide('mcG'); hide('hitG');
  K.chapter(S(18), 6, 7, '打');
  K.cam(S(18), S(18, 1.0), [GX - 420, GY - 400, GX + 560, GY + 360], 'right');
  say('g0', S(18), S(19, 0.2), [{ t: '第六步', size: 'M' }, { t: '打', size: 'L' }], { stagger: 0.4 });
  // pounding: a hit every 0.9 s from s(19)+0.6 to the end of s(21) (and again at 33)
  const hits = []; for (let t0 = s(19, 0.6); t0 < e(21, -0.2); t0 += 0.9) hits.push(t0);
  for (let t0 = s(33, 0.2); t0 < e(33, 0.2); t0 += 0.6) hits.push(t0);
  hits.forEach((h, i) => K.cue(K.k(h), 'thud', i % 2 ? 0.45 : 0.6));
  E.onFrame((t) => { let lift = 0, flash = 0; for (const h of hits) { const d = t - h; if (d > -0.45 && d <= 0) lift = Math.max(lift, Math.sin((d + 0.45) / 0.45 * Math.PI) * (d > -0.12 ? (-d / 0.12) : 1)); if (d > 0 && d < 0.18) flash = 1; }
    $('mlGi').setAttribute('transform', `translate(0 ${f1(-lift * 170)})`); $('hitG').setAttribute('opacity', flash ? 1 : 0); $('dgG').setAttribute('ry', f1(flash ? 30 : 38)); });
  set($('hitG'), -10, { opacity: 1 });
  say('g1', S(19), EE(19, 0.3), [{ t: '倒进石臼', size: 'M', col: 'sub' }, { t: '一下一下地舂', size: 'L' }], { stagger: 1.0 });
  say('g2', S(20), EE(20, 0.3), [{ t: '舂得越多 力气越大', size: 'M', col: 'sub' }, { t: '越实 越有嚼劲', size: 'L' }], { stagger: 1.4 });
  show('mcG', s(21, 0.8)); E.onFrame((t) => { $('gearG').setAttribute('transform', `translate(${GX + 380} ${GY - 200}) rotate(${f1(Math.max(0, t - s(21, 0.8)) * 120)})`); }); K.cue(K.k(s(21, 0.8)), 'pop', 0.5);
  say('g3', S(21), EE(21, 0.4), [{ t: '最累的一步', size: 'M', col: 'sub' }, { t: '现在多交给机器', size: 'L' }], { stagger: 1.0 });

  // ============ H · 07 成型: roll into a stick, print the board's pattern, dry 2–3 days ============
  const HX = 13000, HY = 470;
  svg(`<g id="rH">
    ${G('dgH', HX - 40, HY - 40, `<ellipse rx="140" ry="90" fill="${INK}"/>`)}
    ${G('stH', HX - 40, HY - 40, cake(520, 120))}
    ${G('ptH', HX - 40, HY - 40, cake(520, 120, { pat: 1 }))}
    ${G('bdH', HX - 40, HY - 250, `<rect x="-280" y="-60" width="560" height="120" rx="14" fill="none" stroke="${INK}" stroke-width="${SW}"/>${[-180, -60, 60, 180].map((x) => `<circle cx="${x}" r="26" fill="none" stroke="${INK}" stroke-width="7"/>`).join('')}` + T(330, 18, '年糕板', 44, { w: 900, a: 'start' }))}
    <g id="drH">${[0, 1, 2].map((i) => G('dh' + i, HX - 40, HY + 160 + i * 90, cake(460, 70, { pat: 1 }))).join('')}${G('ckH', HX + 330, HY + 250, clock(56, 'ckHh'))}${T(HX + 330, HY + 370, '两三天', 46, { w: 900 })}</g></g>`);
  region('rH', [[s(22), s(24, -0.4)]]);
  ['stH', 'ptH', 'bdH', 'drH'].forEach(hide);
  K.chapter(S(22), 7, 7, '成型');
  K.cam(S(22), S(22, 1.0), [HX - 420, HY - 360, HX + 460, HY + 420], 'right');
  say('h0', S(22), S(23, 0.2), [{ t: '第七步', size: 'M' }, { t: '成型', size: 'L' }], { stagger: 0.4 });
  fade('dgH', s(23, 0.4), 0.2); show('stH', s(23, 0.4), 0.2); to($('stH'), s(23, 0.4), 0.7, { sx: [0.3, 1] }, 'outBack');
  show('bdH', s(23, 1.2)); to($('bdH'), s(23, 1.6), 0.3, { y: [0, 160] }, 'inQuad'); to($('bdH'), s(23, 1.9), 0.4, { y: 0, opacity: 0 }, 'outCubic'); K.cue(K.k(s(23, 1.9)), 'thud', 0.5);
  show('ptH', s(23, 1.9), 0.1); fade('stH', s(23, 2.0), 0.1);
  show('drH', s(23, 3.0)); K.cue(K.k(s(23, 3.0)), 'tick', 0.5); E.onFrame((t) => { $('ckHh').setAttribute('transform', `rotate(${f1(Math.max(0, t - s(23, 3.0)) * 360)})`); });
  say('h1', S(23), EE(23, 0.4), [{ t: '搓条 印花', size: 'L' }, { t: '晾两三天 变硬', size: 'M', col: 'sub' }], { stagger: 1.6 });

  // ============ I · 原理: why 粳米 ============
  const RY = 1800;
  const IX = 700;
  svg(`<g id="rI1">
    ${G('gnI', IX - 220, RY - 40, `<g transform="rotate(-20)">${grain(4)}</g>` + T(0, 170, '糯米', 52, { w: 900 }))}
    ${G('gjI', IX + 220, RY - 40, `<g transform="rotate(-20)">${grain(4, BG)}</g>` + T(0, 170, '粳米', 52, { w: 900 }))}</g>`);
  region('rI1', [[s(24, -0.3), s(25, -0.3)]]);
  const c2 = K.char('c2', IX, RY - 260, 50); hide('c2');
  K.cut(S(24, -0.2), [IX - 440, RY - 380, IX + 440, RY + 300], 'right');
  show('c2', s(24, 0.2)); c2.face(S(24, 0.3), 'surprised').emo(S(24, 0.5), 'q', 2); fade('c2', s(25, -0.4));
  say('i0', S(24), S(25, 0.8), [{ t: '为什么', size: 'M' }, { t: '不用糯米？', size: 'XL' }], { stagger: 0.5 });
  // two kinds of starch: branched (tree) and straight chains
  const JX = 2100;
  svg(`<g id="rI2">
    ${G('trI', JX - 230, RY - 30, tree(1.15) + T(0, 260, '支链淀粉', 50, { w: 900 }))}
    <g id="chI">${[0, 1, 2].map((i) => G('ch' + i, JX + 240, RY - 100 + i * 80, beads(chainPts(9, 300), 11, ACC) + P('M-150 0 H150', { w: 5, col: ACC }))).join('')}${T(JX + 240, RY + 230, '直链淀粉', 50, { w: 900 })}</g>
    ${G('skI', JX - 230, RY - 30, P('M-120 -60 Q-40 40 60 -20 Q140 -80 120 60', { w: 7, dash: '4 16' }))}</g>`);
  region('rI2', [[s(25, -0.2), s(27, -0.3)]]);
  ['trI', 'chI', 'skI'].forEach(hide);
  K.cut(S(25, -0.1), [JX - 470, RY - 340, JX + 470, RY + 320], 'right');
  pop('trI', s(25, 0.6)); K.cue(K.k(s(25, 0.6)), 'pop', 0.5); pop('chI', s(25, 1.2)); K.cue(K.k(s(25, 1.2)), 'pop', 0.5);
  say('i1', S(25, 0.9), EE(25, 0.5), [{ t: '米里的淀粉', size: 'M', col: 'sub' }, { t: '分两种', size: 'L' }], { stagger: 0.7 });
  K.cam(S(26, 0.6), S(26, 1.4), [JX - 480, RY - 300, JX + 40, RY + 300], 'right');
  to($('chI'), s(26, 0.1), 0.4, { opacity: 0.25 }, 'linear');
  show('skI', s(26, 2.0)); E.onFrame((t) => { const u = Math.max(0, t - s(26, 2.0)); $('trI').setAttribute('transform', `translate(${JX - 230} ${RY - 30}) rotate(${f1(Math.sin(u * 3) * 4)})`); });
  say('i2', S(26), EE(26, 0.3), [{ t: '支链淀粉', size: 'L' }, { t: '像树 枝杈缠在一起 特别黏', size: 'M', col: 'sub' }], { stagger: 1.0 });
  // bars: 糯米 >90% branched; 粳米 10–20% straight
  const LX = 3600;
  const bar = (id, y, lab) => `<g id="${id}"><rect x="${LX - 300}" y="${y}" width="600" height="90" rx="16" fill="none" stroke="${INK}" stroke-width="9"/>${T(LX - 330, y + 64, lab, 50, { w: 900, a: 'end' })}</g>`;
  svg(`<g id="rI3">
    ${bar('bn', RY - 220, '糯米')}<rect id="bnF" x="${LX - 292}" y="${RY - 212}" width="560" height="74" rx="12" fill="${INK}"/>
    <g id="bnT">${T(LX, RY - 260, '九成以上 支链', 46, { w: 900 })}</g>
    <g id="bjG">${bar('bj', RY + 60, '粳米')}<rect id="bjF" x="${LX - 292}" y="${RY + 68}" width="584" height="74" rx="12" fill="${INK}"/><rect id="bjA" x="${LX + 292 - 90}" y="${RY + 68}" width="90" height="74" rx="12" fill="${ACC}"/>
    ${T(LX + 160, RY + 230, '一到两成 直链', 46, { w: 900, col: ACC })}</g></g>`);
  region('rI3', [[s(27, -0.2), s(30, -0.3)]]);
  ['bnT', 'bjG'].forEach(hide);
  K.cut(S(27, -0.1), [LX - 520, RY - 360, LX + 380, RY + 300], 'right');
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(27, 0.3)) / 1.0)), ev = 1 - Math.pow(1 - u, 3); $('bnF').setAttribute('width', f1(Math.max(1, 560 * ev))); });
  show('bnT', s(27, 1.3)); K.cue(K.k(s(27, 1.3)), 'tick', 0.5);
  say('i3', S(27), EE(27, 0.3), [{ t: '糯米', size: 'M', col: 'sub' }, { t: '九成以上都是它', size: 'L' }], { stagger: 0.6 });
  // 28: straight chains, big
  const MX = 5000;
  svg(`<g id="rI4">${[0, 1, 2, 3].map((i) => G('sc' + i, MX, RY - 150 + i * 90, beads(chainPts(13, 520), 13, ACC) + P('M-260 0 H260', { w: 6, col: ACC }))).join('')}${T(MX, RY + 270, '一根根长链', 50, { w: 900 })}</g>`);
  region('rI4', [[s(28, -0.2), s(29, -0.3)]]);
  K.cut(S(28, -0.1), [MX - 400, RY - 330, MX + 400, RY + 330], 'right');
  [0, 1, 2, 3].forEach((i) => to($('sc' + i), s(28, 0.2 + i * 0.15), 0.6, { opacity: [0, 1], x: [-120, 0] }, 'outCubic')); K.cue(K.k(s(28, 0.3)), 'whoosh_up', 0.4);
  say('i4', S(28), EE(28, 0.3), [{ t: '直链淀粉', size: 'L', col: 'acc' }, { t: '一根根长链', size: 'M', col: 'sub' }], { stagger: 0.8 });
  // 29: back to the bars, 粳米
  K.cut(S(29, -0.1), [LX - 520, RY - 360, LX + 380, RY + 300], 'right');
  show('bjG', s(29, 0.1)); to($('bjA'), s(29, 0.6), 0.5, { opacity: [0, 1] }, 'linear'); K.cue(K.k(s(29, 0.6)), 'pop', 0.5);
  say('i5', S(29), EE(29, 0.4), [{ t: '粳米里', size: 'M', col: 'sub' }, { t: '大约一到两成', size: 'L' }], { stagger: 0.6 });
  // 30: cooled, the long chains line up → firm
  const NX = 6400;
  svg(`<g id="rI5"><rect x="${NX - 280}" y="${RY - 240}" width="560" height="440" rx="40" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    <g id="lnI">${Array.from({ length: 7 }, (_, i) => `<g id="ln${i}"></g>`).join('')}</g>
    ${G('ckI', NX + 380, RY - 160, `<g>${Array.from({ length: 3 }, (_, i) => `<g transform="rotate(${i * 60})">${P('M0 -40 V40', { w: 8 })}</g>`).join('')}</g>` + T(0, 100, '放凉', 44, { w: 900 }))}</g>`);
  region('rI5', [[s(30, -0.2), s(31, -0.3)]]);
  hide('ckI');
  K.cut(S(30, -0.1), [NX - 400, RY - 330, NX + 480, RY + 300], 'right');
  pop('ckI', s(30, 0.5));
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(30, 1.0)) / 2.2)), ev = u * u * (3 - 2 * u);
    for (let i = 0; i < 7; i++) { const a0 = ((i * 67) % 180 - 90) * Math.PI / 180, a = a0 * (1 - ev); const cx = NX + (((i * 113) % 300) - 150) * (1 - ev), cy = RY - 20 + (i - 3) * 56 * ev + (((i * 71) % 240) - 120) * (1 - ev);
      const pts = chainPts(9, 300, a, 26 * (1 - ev), i).map(([x, y]) => [x + cx, y + cy]); $('ln' + i).innerHTML = beads(pts, 11, ACC); } });
  K.cue(K.k(s(30, 1.0)), 'rise', 0.4);
  say('i6', S(30), EE(30, 0.4), [{ t: '蒸熟放凉', size: 'M', col: 'sub' }, { t: '长链重新排整齐', size: 'L' }, { t: '年糕变紧实', size: 'M', col: 'acc' }], { stagger: 1.1 });
  // 31: slices, into the pan
  const OX = 7900;
  svg(`<g id="rI6">${G('stO', OX - 60, RY - 160, cake(480, 120))}
    <g id="slO">${[0, 1, 2, 3, 4].map((i) => G('so' + i, OX - 220 + i * 100, RY - 160, slice(44, 60))).join('')}</g>
    ${G('knO', OX + 260, RY - 300, `<path d="M0 -40 L0 120 L60 120 Q60 0 0 -40 Z" fill="${BG}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><rect x="-8" y="-130" width="16" height="90" rx="6" fill="${INK}"/>`)}
    ${G('pnO', OX - 40, RY + 170, `<path d="M-260 -30 Q-250 70 -170 80 H170 Q250 70 260 -30" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linecap="round"/>${P('M260 -10 H420', { w: 18 })}` + steam(0, -60, 3, 90, 40))}</g>`);
  region('rI6', [[s(31, -0.2), s(32, -0.3)]]);
  ['slO', 'pnO'].forEach(hide);
  K.cut(S(31, -0.1), [OX - 400, RY - 400, OX + 460, RY + 320], 'right');
  to($('knO'), s(31, 0.3), 0.8, { x: [0, -480] }, 'inOutCubic'); K.cue(K.k(s(31, 0.5)), 'swish', 0.5); fade('knO', s(31, 1.1), 0.2);
  fade('stO', s(31, 1.0), 0.1); show('slO', s(31, 1.0), 0.1); K.cue(K.k(s(31, 1.0)), 'tick', 0.5);
  show('pnO', s(31, 1.9)); for (let i = 0; i < 5; i++) to($('so' + i), s(31, 2.0 + i * 0.1), 0.6, { y: [0, 280], scale: [1, 0.7] }, 'inQuad');
  say('i7', S(31), EE(31, 0.4), [{ t: '能切成片', size: 'L' }, { t: '炒 煮 软而不糊', size: 'M', col: 'sub' }], { stagger: 1.2 });

  // ============ J · 嚼劲? — pounded out (match: back to the mortar) ============
  const c3 = K.char('c3', GX - 380, GY + 200, 50); hide('c3');
  K.cut(S(32, -0.1), [GX - 560, GY - 400, GX + 420, GY + 360], 'right');
  region('rG', [[s(18), s(22, -0.3)], [s(32, -0.15), s(34, -0.3)]]);
  show('c3', s(32, 0.1)); c3.face(S(32, 0.2), 'surprised').emo(S(32, 0.4), 'q', 1.8); c3.face(S(33, 0.3), 'happy');
  say('j0', S(32), EE(32, 0.3), [{ t: '软糯和嚼劲', size: 'M', col: 'sub' }, { t: '哪来的？', size: 'L' }], { stagger: 0.6 });
  say('j1', S(33), EE(33, 0.4), [{ t: '一下一下', size: 'M', col: 'sub' }, { t: '舂出来的', size: 'L' }], { stagger: 0.6 });
  fade('c3', s(34, -0.3));

  // ============ K · conclusion ============
  const ZX = 9400;
  svg(`<g id="rK">${G('kZ', ZX, RY, cake(560, 160, { pat: 1 }))}${G('tgZ', ZX, RY - 220, tag('粳米', 240, 76))}</g>`);
  region('rK', [[s(34, -0.2), null]]);
  hide('tgZ');
  K.cut(S(34, -0.1), [ZX - 400, RY - 400, ZX + 400, RY + 280], 'right');
  pop('tgZ', s(34, 1.6)); K.cue(K.k(s(34, 1.6)), 'pop_big', 0.6);
  const c4 = K.char('c4', ZX + 300, RY + 200, 48); hide('c4'); show('c4', s(34, 0.3)); c4.face(S(34, 1.0), 'relieved').emo(S(34, 1.2), 'spark', 2);
  say('k0', S(34), EE(34, 0.6), [{ t: '年糕不一定是糯米', size: 'M', col: 'sub' }, { t: '宁波水磨年糕', size: 'L' }, { t: '用粳米', size: 'L', col: 'acc' }], { stagger: 1.2 });
  K.tr.dot(EE(34, 0.3), EE(34, 0.7), [ZX, RY]);
  K.share(EE(34, 0.7), S(35, 0.4), {
    hook: '不是糯米', line: '宁波水磨年糕，用的是粳米', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 30, w = Math.min(x1 - x0, (y1 - y0) * 1.6) * 0.82, h = w * 0.26;
      const rr = (x, y, ww, hh, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + ww, y, x + ww, y + hh, r); g.arcTo(x + ww, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + ww, y, r); g.closePath(); };
      rr(cx - w / 2, cy - h / 2, w, h, h * 0.42); g.fillStyle = C.ink; g.fill();
      g.strokeStyle = C.bg; g.lineWidth = Math.max(5, w * 0.008);
      for (let i = 0; i < 5; i++) { const x = cx - w / 2 + w * (0.14 + i * 0.18); g.beginPath(); g.arc(x, cy, h * 0.16, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(x, cy, h * 0.05, 0, Math.PI * 2); g.fillStyle = C.bg; g.fill(); }
      // the one accent: a black tag on top
      const tw = w * 0.34, th = h * 0.62; rr(cx - tw / 2, cy - h / 2 - th - h * 0.25, tw, th, th * 0.3); g.fillStyle = C.acc; g.fill();
      g.fillStyle = C.ink; g.font = `900 ${Math.round(th * 0.62)}px "Noto Sans CJK SC"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('粳米', cx, cy - h / 2 - th / 2 - h * 0.25);
    },
  });

  // ============ M · 用得上 ============
  const MX2 = 10900;
  svg(`<g id="rM">
    <rect x="${MX2 - 300}" y="${RY - 270}" width="600" height="440" rx="24" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    ${T(MX2, RY - 180, '配料表', 56, { w: 900 })}${P(`M${MX2 - 260} ${RY - 140} H${MX2 + 260}`, { w: 6 })}
    <g id="r1M">${T(MX2 - 240, RY - 50, '粳米', 54, { w: 900, a: 'start' })}${T(MX2 + 240, RY - 50, '有嚼劲', 50, { w: 700, a: 'end' })}</g>
    <g id="r2M">${T(MX2 - 240, RY + 70, '糯米', 54, { w: 900, a: 'start' })}${T(MX2 + 240, RY + 70, '更黏软', 50, { w: 700, a: 'end' })}</g></g>`);
  region('rM', [[s(35, -0.1), s(36, -0.3)]]);
  ['r1M', 'r2M'].forEach(hide);
  K.cut(S(35, 0.0), [MX2 - 420, RY - 380, MX2 + 420, RY + 320], 'right');
  show('r1M', s(35, 1.4)); K.cue(K.k(s(35, 1.4)), 'tick', 0.5); show('r2M', s(35, 2.6)); K.cue(K.k(s(35, 2.6)), 'tick', 0.5);
  say('m0', S(35), EE(35, 0.4), [{ t: '看配料表', size: 'L' }, { t: '粳米有嚼劲 糯米更黏软', size: 'M', col: 'sub' }], { stagger: 1.0 });
  const NX2 = 12300;
  svg(`<g id="rN">
    ${G('bsN', NX2 - 80, RY + 20, basin(560) + [0, 1, 2, 3].map((i) => `<g transform="translate(${-150 + i * 100} ${130}) rotate(${i * 17 - 20})">${slice(40, 54)}</g>`).join(''))}
    ${G('rwN', NX2 + 330, RY - 200, `<path d="M-70 0 A70 70 0 1 1 0 70" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>${P('M-94 -24 L-70 0 L-46 -24', { w: 10 })}` + T(0, 16, '换水', 38, { w: 900 }))}</g>`);
  region('rN', [[s(36, -0.1), null]]);
  hide('rwN');
  const c5 = K.char('c5', NX2 - 360, RY - 200, 44); hide('c5');
  K.cut(S(36, 0.0), [NX2 - 440, RY - 360, NX2 + 460, RY + 320], 'right');
  show('c5', s(36, 0.3)); c5.face(S(36, 0.4), 'happy');
  pop('rwN', s(36, 1.6)); K.cue(K.k(s(36, 1.6)), 'drip', 0.5); E.onFrame((t) => { $('rwN').setAttribute('transform', `translate(${NX2 + 330} ${RY - 200}) rotate(${f1(Math.max(0, t - s(36, 1.8)) * 120)})`); });
  say('m1', S(36), EE(36, 0.6), [{ t: '吃不完', size: 'M', col: 'sub' }, { t: '泡清水', size: 'L' }, { t: '过几天换一次水', size: 'M', col: 'sub' }], { stagger: 0.9 });

  flushSay();

  // ============ end card ============
  K.end(EE(36, 1.0), {
    line: '粳米的有嚼劲，糯米的更黏软',
    sources: '参考：澎湃新闻《慈城年糕，“打”不倒的江南好味道》2021-02-17 · 钱江晚报《慈城水磨年糕》2025-01-28 · 经济日报《宁波年糕年年高》2025-01-05 · 当代中国《宁波年糕》2022-04-13 · 江北区文化馆 2022-06-14 · 朱国茵等 现代食品科技 2023 · 胡文萱等 食品科学 2019',
  });
  K.done();
};
