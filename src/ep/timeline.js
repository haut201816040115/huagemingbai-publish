// 造个明白 · 第 8 期 · 牛轧糖是怎么做的 · ink (near-black ground) · ink = off-white = sugar mass / egg-white foam; accent orange-red = heat (the hot syrup), the one thing that sets the foam · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'ink', name: '造个明白', dur: BUILD.dur || 180, vo: window.VO, amp });
  const C = K.C, to = E.to, set = E.set, $ = K.$;
  { const tight = (bx, f = 0.9) => { const cx = (bx[0] + bx[2]) / 2, cy = (bx[1] + bx[3]) / 2, hw = (bx[2] - bx[0]) / 2 * f, hh = (bx[3] - bx[1]) / 2 * f; return [cx - hw, cy - hh, cx + hw, cy + hh]; };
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
  const hsh = (i, sd) => (((i * 7919 + sd * 131) % 997) / 997);
  const hsv = (i, sd) => (((i * 6271 + sd * 71) % 991) / 991);

  // ---- drawings. off-white = the candy (sugar mass, foam); accent = heat only.
  // a peanut in outline (dark line on the white candy, or white line on the ground)
  const nut = (sc = 1, col = BG, rot = 0) => `<path transform="rotate(${rot})" d="M${f1(-30 * sc)} ${f1(-12 * sc)} Q${f1(-34 * sc)} ${f1(-26 * sc)} ${f1(-18 * sc)} ${f1(-24 * sc)} Q${f1(-6 * sc)} ${f1(-22 * sc)} 0 ${f1(-14 * sc)} Q${f1(6 * sc)} ${f1(-22 * sc)} ${f1(18 * sc)} ${f1(-24 * sc)} Q${f1(34 * sc)} ${f1(-26 * sc)} ${f1(30 * sc)} ${f1(-12 * sc)} Q${f1(36 * sc)} ${f1(10 * sc)} ${f1(14 * sc)} ${f1(12 * sc)} Q0 ${f1(8 * sc)} ${f1(-14 * sc)} ${f1(12 * sc)} Q${f1(-36 * sc)} ${f1(10 * sc)} ${f1(-30 * sc)} ${f1(-12 * sc)} Z" fill="none" stroke="${col}" stroke-width="${f1(Math.max(3, 5 * sc))}" stroke-linejoin="round"/>`;
  // the cut face of a nougat bar: white block, peanuts in dark outline, tiny dark bubbles
  const block = (w, h, o = {}) => {
    let inner = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${o.rx ?? 18}" fill="${INK}"/>`;
    const nn = o.nuts ?? Math.round(w * h / 22000);
    for (let i = 0; i < nn; i++) inner += `<g transform="translate(${f1(-w / 2 + 40 + hsh(i, o.sd || 1) * (w - 80))} ${f1(-h / 2 + 34 + hsv(i, o.sd || 1) * (h - 68))})">${nut(o.ns || 1, BG, (i * 67) % 180 - 90)}</g>`;
    const nb = o.bub ?? Math.round(w * h / 2600);
    for (let i = 0; i < nb; i++) inner += `<circle cx="${f1(-w / 2 + 14 + hsh(i, (o.sd || 1) + 7) * (w - 28))}" cy="${f1(-h / 2 + 12 + hsv(i, (o.sd || 1) + 7) * (h - 24))}" r="${f1(2 + hsh(i, 3) * (o.br || 4))}" fill="${BG}" opacity="0.55"/>`;
    return inner;
  };
  // a wrapped piece: pillow with folded paper ends
  const wrapped = (sc = 1) => `<rect x="${-60 * sc}" y="${-34 * sc}" width="${120 * sc}" height="${68 * sc}" rx="${12 * sc}" fill="none" stroke="${INK}" stroke-width="${f1(8 * sc)}"/>${P(`M${-60 * sc} ${-20 * sc} L${-92 * sc} ${-38 * sc} V${38 * sc} L${-60 * sc} ${20 * sc} M${60 * sc} ${-20 * sc} L${92 * sc} ${-38 * sc} V${38 * sc} L${60 * sc} ${20 * sc}`, { w: f1(7 * sc) })}`;
  // cow head, outline only
  const cow = (sc = 1) => P(`M-70 -40 Q-80 30 -40 70 Q0 96 40 70 Q80 30 70 -40 Q60 -90 0 -92 Q-60 -90 -70 -40 Z`, { w: 10 })
    + P('M-64 -70 Q-110 -110 -100 -150 M64 -70 Q110 -110 100 -150', { w: 10 })
    + P('M-72 -44 Q-130 -40 -140 -10 Q-110 0 -74 -16 M72 -44 Q130 -40 140 -10 Q110 0 74 -16', { w: 9 })
    + `<ellipse cy="48" rx="52" ry="30" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="-20" cy="48" r="7" fill="${INK}"/><circle cx="20" cy="48" r="7" fill="${INK}"/><circle cx="-34" cy="-24" r="9" fill="${INK}"/><circle cx="34" cy="-24" r="9" fill="${INK}"/>`;
  const pot = (w = 300, h = 170) => P(`M${-w / 2} ${-h / 2} V${h / 2 - 30} Q${-w / 2} ${h / 2} ${-w / 2 + 30} ${h / 2} H${w / 2 - 30} Q${w / 2} ${h / 2} ${w / 2} ${h / 2 - 30} V${-h / 2} M${-w / 2 - 40} ${-h / 2 + 24} H${-w / 2} M${w / 2} ${-h / 2 + 24} H${w / 2 + 40}`, { w: SW });
  const bowl = (w = 340, h = 160) => P(`M${-w / 2} ${-h / 2} Q${-w / 2} ${h / 2} 0 ${h / 2} Q${w / 2} ${h / 2} ${w / 2} ${-h / 2} Z`, { w: SW });
  const foam = (n, x0, y0, w, h, sd, rmin = 12, rmax = 30, col = INK, sw = 6) => { let o = ''; for (let i = 0; i < n; i++) o += `<circle cx="${f1(x0 + hsh(i, sd) * w)}" cy="${f1(y0 + hsv(i, sd) * h)}" r="${f1(rmin + hsh(i, sd + 3) * (rmax - rmin))}" fill="${BG}" stroke="${col}" stroke-width="${sw}"/>`; return o; };
  const thermo = (val, h = 260) => `<rect x="-22" y="${-h / 2}" width="44" height="${h}" rx="22" fill="none" stroke="${INK}" stroke-width="9"/><circle cy="${h / 2 + 18}" r="36" fill="${ACC}" stroke="${INK}" stroke-width="9"/><rect id="${val}" x="-10" y="${-h / 2 + 18}" width="20" height="${h - 18}" rx="10" fill="${ACC}"/>`;
  const drop = (sc = 1, col = INK, fill = 'none') => `<path d="M0 ${-40 * sc} C${-22 * sc} ${-8 * sc} ${-28 * sc} ${6 * sc} ${-28 * sc} ${16 * sc} a${28 * sc} ${28 * sc} 0 0 0 ${56 * sc} 0 C${28 * sc} ${6 * sc} ${22 * sc} ${-8 * sc} 0 ${-40 * sc} Z" fill="${fill}" stroke="${col}" stroke-width="8"/>`;
  const steam = (x, y, n = 3, gap = 60) => Array.from({ length: n }, (_, i) => P(`M${x + (i - (n - 1) / 2) * gap} ${y} q-18 -30 0 -60 q18 -30 0 -60`, { w: 7, col: ACC })).join('');

  // ============ A · hook: a nougat bar cut open, close; a cow appears and gets struck out ============
  svg(`<g id="rA">
    ${G('bkA', 700, 420, block(620, 330, { sd: 2, nuts: 8, bub: 70, ns: 1.5, br: 5 }))}
    ${G('cwA', 1060, 330, cow(), ' opacity="1"')}
    <g id="xA">${P('M940 200 L1180 460', { w: 18, col: ACC, id: 'x1A' })}${P('M1180 200 L940 460', { w: 18, col: ACC, id: 'x2A' })}</g>
    <g id="fmA">${foam(22, 420, 640, 520, 140, 5, 14, 34)}</g>
    <g id="lbA">${T(680, 860, '打发的蛋白', 52, { w: 900 })}</g></g>`);
  region('rA', [[-1, e(3, 0.2)]]);
  ['cwA', 'xA', 'fmA', 'lbA'].forEach(hide);
  K.cut(0, [340, 160, 1260, 900], 'right');
  to($('bkA'), 0.05, 0.7, { scale: [0.86, 1] }, 'outBack');
  pop('cwA', s(0, 0.5)); K.cue(K.k(s(0, 0.5)), 'pop', 0.5);
  show('xA', s(0, 1.1), 0.1); to($('cwA'), s(0, 1.1), 0.3, { opacity: 0.35 }, 'linear'); K.cue(K.k(s(0, 1.1)), 'thud', 0.6);
  say('a0', S(0), EE(0, 0.3), [{ t: '牛轧糖里', size: 'M', col: 'sub' }, { t: '没有牛', size: 'XL' }], { stagger: 0.6 });
  fade('cwA', s(1, 0.0)); fade('xA', s(1, 0.0));
  show('fmA', s(1, 1.0), 0.4); E.onFrame((t) => { const u = t - s(1, 1.0); $('fmA').setAttribute('transform', u > 0 ? `translate(0 ${f1(Math.sin(u * 3) * 6)})` : ''); }); K.cue(K.k(s(1, 1.0)), 'rise', 0.5);
  pop('lbA', s(1, 1.8));
  const c0 = K.char('c0', 1130, 700, 54); hide('c0'); show('c0', s(1, 0.2)); c0.face(S(1, 0.3), 'surprised').emo(S(1, 0.6), 'ex', 1.6);
  say('a1', S(1), EE(1, -0.05), [{ t: '咬得动', size: 'M', col: 'sub' }, { t: '全靠一团打发的蛋白', size: 'L' }], { stagger: 0.8 });
  say('a2', S(2), EE(2, 0.6), [{ t: '造个明白', size: 'XL' }, { t: '第 8 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  say('a3', S(3), EE(3, 0.3), [{ t: '一块牛轧糖', size: 'M' }, { t: '是怎么做出来的？', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · the name: nougat ← noga (nut); milk powder is not where the 牛 comes from ============
  const BX = 2000, BY = 470;
  svg(`<g id="rB">
    ${G('n1B', BX, BY - 200, T(0, 0, '牛轧', 120, { w: 900 }))}
    ${G('n2B', BX, BY - 40, T(0, 0, 'nougat', 110, { w: 900, num: 1, col: ACC }))}
    ${G('arB', BX, BY + 40, P('M0 0 V80 M-22 58 L0 80 L22 58', { w: 9 }))}
    ${G('n3B', BX - 120, BY + 220, T(0, 0, 'noga', 80, { w: 900, num: 1 }))}
    ${G('nuB', BX + 140, BY + 200, nut(2.6, INK, -10))}
    ${G('n4B', BX, BY + 340, T(0, 0, '坚果', 60, { w: 900 }))}
</g>`);
  region('rB', [[s(4, -0.2), s(7, -0.3)]]);
  ['n2B', 'arB', 'n3B', 'nuB', 'n4B'].forEach(hide);
  K.cam(S(4, -0.2), S(4, 0.6), [BX - 460, BY - 360, BX + 460, BY + 420], 'right');
  pop('n1B', s(4, 0.1));
  pop('n2B', s(5, 1.2)); K.cue(K.k(s(5, 1.2)), 'pop_big', 0.5);
  say('b1', S(4), EE(5, 0.3), [{ t: '先说名字', size: 'M', col: 'sub' }, { t: '牛轧 是 nougat 的音译', size: 'L' }], { stagger: 1.0 });
  show('arB', s(6, 0.4)); pop('n3B', s(6, 1.0)); pop('nuB', s(6, 1.8)); pop('n4B', s(6, 2.0)); K.cue(K.k(s(6, 1.8)), 'pop', 0.5);
  say('b2', S(6), EE(6, 0.3), [{ t: '往上追 词根是', size: 'M', col: 'sub' }, { t: '“坚果”', size: 'L' }], { stagger: 1.2 });
  // 7: a milk-powder can next to the cow: the milk is real, the name is not about it
  const B2X = 3400;
  svg(`<g id="rB2">
    ${G('caB', B2X - 200, BY + 40, `<rect x="-110" y="-150" width="220" height="300" rx="24" fill="none" stroke="${INK}" stroke-width="${SW}"/><rect x="-120" y="-180" width="240" height="44" rx="12" fill="${INK}"/>` + T(0, 30, '奶粉', 64, { w: 900 }))}
    ${G('cwB', B2X + 210, BY - 20, cow(0.9))}
    ${G('nmB', B2X + 210, BY + 250, T(0, 0, '≠ 名字里的“牛”', 50, { w: 900, col: ACC }))}</g>`);
  region('rB2', [[s(7, -0.2), s(8, -0.3)]]);
  ['caB', 'cwB', 'nmB'].forEach(hide);
  K.cut(S(7, -0.1), [B2X - 440, BY - 340, B2X + 460, BY + 380], 'right');
  pop('caB', s(7, 0.3)); K.cue(K.k(s(7, 0.3)), 'pop', 0.5); pop('cwB', s(7, 1.4)); pop('nmB', s(7, 2.6)); K.cue(K.k(s(7, 2.6)), 'tick', 0.5);
  say('b3', S(7), EE(7, 0.4), [{ t: '很多会加奶粉', size: 'M', col: 'sub' }, { t: '但名字跟奶没关系', size: 'L' }], { stagger: 1.4 });

  // ============ C · 01 熬糖: sugar + glucose syrup into the pot, heat to 130–140 °C, water leaves ============
  const CX = 4900, CY = 470;
  svg(`<g id="rC">
    ${G('ptC', CX - 80, CY + 120, `<path id="syC" d="M-135 10 V55 Q-135 70 -105 70 H105 Q135 70 135 55 V10 Z" fill="${ACC}"/>` + pot(300, 170))}
    <g id="fiC">${[-80, 0, 80].map((x, i) => G('fc' + i, CX - 80 + x, CY + 260, `<path d="M0 -40 Q26 -10 16 18 Q0 34 -16 18 Q-26 -10 0 -40 Z" fill="none" stroke="${ACC}" stroke-width="8" stroke-linejoin="round"/>`)).join('')}</g>
    ${G('suC', CX - 220, CY - 220, `<rect x="-70" y="-60" width="140" height="120" rx="14" fill="none" stroke="${INK}" stroke-width="8"/>${T(0, 14, '白砂糖', 36, { w: 900 })}`)}
    ${G('glC', CX + 40, CY - 220, `<path d="M-50 -70 H50 V40 Q50 70 20 70 H-20 Q-50 70 -50 40 Z" fill="none" stroke="${INK}" stroke-width="8"/>${T(0, 10, '葡萄', 30, { w: 900 })}${T(0, 46, '糖浆', 30, { w: 900 })}`)}
    ${G('thC', CX + 260, CY + 20, thermo('thCv', 300))}
    <g id="tvC">${T(CX + 330, CY - 120, '130~140℃', 60, { w: 900, num: 1, a: 'start', col: ACC })}</g>
    <g id="stC">${steam(CX - 80, CY + 20, 3, 70)}</g>
    <g id="hwC">${T(CX + 330, CY + 120, '开水 100℃', 44, { w: 700, num: 1, a: 'start' })}</g></g>`);
  region('rC', [[s(8, -0.1), s(12, -0.3)]]);
  ['fiC', 'suC', 'glC', 'thC', 'tvC', 'stC', 'hwC'].forEach(hide);
  K.chapter(S(8), 1, 6, '熬糖');
  K.cam(S(8, -0.1), S(8, 0.8), [CX - 440, CY - 360, CX + 600, CY + 340], 'right');
  say('c0', S(8), S(9, 0.2), [{ t: '第一步', size: 'M' }, { t: '熬糖', size: 'L' }], { stagger: 0.4 });
  pop('suC', s(9, 0.1)); pop('glC', s(9, 0.9)); K.cue(K.k(s(9, 0.1)), 'pop', 0.4); K.cue(K.k(s(9, 0.9)), 'pop', 0.4);
  to($('suC'), s(9, 1.6), 0.6, { x: [0, 140], y: [0, 260], opacity: [1, 0] }, 'inQuad'); to($('glC'), s(9, 1.8), 0.6, { x: [0, -120], y: [0, 260], opacity: [1, 0] }, 'inQuad'); K.cue(K.k(s(9, 2.2)), 'drip', 0.5);
  show('fiC', s(9, 2.2)); E.onFrame((t) => { for (let i = 0; i < 3; i++) $('fc' + i).setAttribute('transform', `translate(${CX - 80 + [-80, 0, 80][i]} ${CY + 260}) scale(1 ${f1(1 + 0.15 * Math.sin(t * 9 + i * 1.7))})`); });
  show('thC', s(9, 2.4)); E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(9, 2.5)) / 1.6)); const h = 282 * (0.2 + 0.8 * (1 - Math.pow(1 - u, 3))); $('thCv').setAttribute('y', f1(132 - h)); $('thCv').setAttribute('height', f1(h)); });
  pop('tvC', s(9, 3.6)); K.cue(K.k(s(9, 3.6)), 'pop_big', 0.5);
  say('c1', S(9), EE(9, 0.4), [{ t: '白砂糖 + 葡萄糖浆', size: 'M', col: 'sub' }, { t: '熬到一百三四十度', size: 'L' }], { stagger: 1.4 });
  show('stC', s(10, 0.1)); E.onFrame((t) => { const u = Math.max(0, t - s(10, 0.1)); $('stC').setAttribute('transform', `translate(0 ${f1(-((u * 50) % 40))})`); }); K.cue(K.k(s(10, 0.2)), 'whoosh_up', 0.4);
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(10, 0.3)) / 1.5)); $('syC').setAttribute('d', `M-135 ${f1(10 + 26 * u)} V55 Q-135 70 -105 70 H105 Q135 70 135 55 V${f1(10 + 26 * u)} Z`); });
  say('c2', S(10), EE(10, 0.4), [{ t: '大部分水分', size: 'M', col: 'sub' }, { t: '都熬走了', size: 'L' }], { stagger: 0.7 });
  pop('hwC', s(11, 1.2)); K.cue(K.k(s(11, 1.2)), 'tick', 0.5);
  const c1 = K.char('c1', CX + 380, CY + 250, 46); hide('c1'); show('c1', s(11, 0.3)); c1.face(S(11, 0.4), 'worried').emo(S(11, 0.6), 'sweat', 2); fade('c1', s(12, -0.4));
  say('c3', S(11), EE(11, 0.4), [{ t: '这个温度的糖浆', size: 'M', col: 'sub' }, { t: '比开水烫得多', size: 'L', col: 'acc' }], { stagger: 0.9 });

  // ============ D · 02 打发蛋白: powder + water, whisk into a big bowl of foam; film around each bubble ============
  const DX = 6400, DY = 470;
  svg(`<g id="rD">
    ${G('pwD', DX - 260, DY - 180, `<rect x="-80" y="-90" width="160" height="180" rx="18" fill="none" stroke="${INK}" stroke-width="8"/>${T(0, -10, '蛋白', 40, { w: 900 })}${T(0, 40, '粉', 40, { w: 900 })}`)}
    <g id="wdD">${[0, 1, 2].map((i) => G('wd' + i, DX - 100 + i * 70, DY - 320, drop(0.6, INK, INK))).join('')}</g>
    ${G('bwD', DX, DY + 170, bowl(420, 200))}
    <g id="fmD">${foam(30, DX - 190, DY + 20, 380, 90, 11, 14, 32)}</g>
    ${G('wkD', DX + 60, DY - 60, `<g id="wkDi">${P('M0 -200 V-40', { w: 10 })}${[-1, 0, 1].map((k) => P(`M0 -40 Q${k * 46} 40 0 110 Q${-k * 46} 40 0 -40`, { w: 6 })).join('')}</g>`)}</g>`);
  region('rD', [[s(12, -0.1), s(14, -0.3)]]);
  ['pwD', 'wdD', 'fmD', 'wkD'].forEach(hide);
  K.chapter(S(12), 2, 6, '打发蛋白');
  K.cam(S(12, -0.1), S(12, 0.8), [DX - 440, DY - 400, DX + 440, DY + 320], 'right');
  say('d0', S(12), S(13, 0.2), [{ t: '第二步', size: 'M' }, { t: '打发蛋白', size: 'L' }], { stagger: 0.4 });
  pop('pwD', s(13, 0.1)); show('wdD', s(13, 1.0), 0.1); for (let i = 0; i < 3; i++) to($('wd' + i), s(13, 1.0 + i * 0.15), 0.6, { y: [0, 330], opacity: [1, 0] }, 'inQuad'); K.cue(K.k(s(13, 1.4)), 'drip', 0.6);
  show('wkD', s(13, 2.0)); E.onFrame((t) => { const u = t - s(13, 2.0); $('wkDi').setAttribute('transform', u > 0 ? `rotate(${f1(Math.sin(u * 14) * 18)} 0 -200)` : ''); }); K.cue(K.k(s(13, 2.1)), 'swish', 0.5); K.cue(K.k(s(13, 2.8)), 'swish', 0.4);
  show('fmD', s(13, 2.6), 0.2); to($('fmD'), s(13, 2.6), 1.6, { y: [80, -40], sy: [0.3, 1.3] }, 'outCubic');
  say('d1', S(13), EE(13, 0.4), [{ t: '蛋白粉用水泡开', size: 'M', col: 'sub' }, { t: '打成一大盆白泡沫', size: 'L' }], { stagger: 1.4 });
  // 14: zoom into one bubble: a film wraps the air
  const D2X = 7800;
  svg(`<g id="rD2">
    <g id="bbD">${[[-150, -30, 120], [110, 40, 150], [-60, 190, 90]].map(([x, y, r], i) => `<g id="bd${i}"><circle cx="${D2X + x}" cy="${DY + y}" r="${r}" fill="${BG}" stroke="${INK}" stroke-width="16"/>${T(D2X + x, DY + y + 16, '空气', r > 100 ? 46 : 36, { w: 900 })}</g>`).join('')}</g>
    <g id="flD">${P(`M${D2X + 110 + 150 * Math.cos(-0.6)} ${DY + 40 + 150 * Math.sin(-0.6)} L${D2X + 330} ${DY - 230}`, { w: 7 })}${T(D2X + 340, DY - 240, '蛋白质薄膜', 46, { w: 900, a: 'start' })}</g></g>`);
  region('rD2', [[s(14, -0.2), s(15, -0.3)]]);
  hide('flD'); for (let i = 0; i < 3; i++) hide('bd' + i);
  K.cut(S(14, -0.1), [D2X - 420, DY - 340, D2X + 640, DY + 360], 'right');
  for (let i = 0; i < 3; i++) to($('bd' + i), s(14, 0.2 + i * 0.3), 0.4, { opacity: [0, 1] }, 'outCubic');
  pop('flD', s(14, 1.4)); K.cue(K.k(s(14, 1.4)), 'pop', 0.5);
  say('d2', S(14), EE(14, 0.4), [{ t: '蛋白质结成薄膜', size: 'M', col: 'sub' }, { t: '把空气一个个包住', size: 'L' }], { stagger: 1.4 });

  // ============ E · 03 冲浆: hot syrup poured into the foam while beating; the foam holds ============
  const EX = 9300, EYc = 470;
  svg(`<g id="rE">
    ${G('ptE', EX - 220, EYc - 250, `<g transform="rotate(-28)"><path d="M-110 10 V40 Q-110 60 -90 60 H90 Q110 60 110 40 V10 Z" fill="${ACC}"/>${pot(240, 130)}</g>`)}
    <path id="srE" d="M${EX - 90} ${EYc - 250} Q${EX - 40} ${EYc - 120} ${EX - 30} ${EYc + 20}" fill="none" stroke="${ACC}" stroke-width="22" stroke-linecap="round" pathLength="1"/>
    ${G('bwE', EX, EYc + 180, bowl(460, 210))}
    <g id="fmE">${foam(34, EX - 200, EYc + 30, 400, 100, 13, 14, 30)}</g>
    <g id="tpE">${T(EX + 260, EYc - 220, '130 多℃', 60, { w: 900, num: 1, a: 'start', col: ACC })}</g>
    ${G('wkE', EX + 80, EYc - 40, `<g id="wkEi">${P('M0 -200 V-40', { w: 10 })}${[-1, 0, 1].map((k) => P(`M0 -40 Q${k * 46} 40 0 110 Q${-k * 46} 40 0 -40`, { w: 6 })).join('')}</g>`)}</g>`);
  region('rE', [[s(15, -0.1), s(17, -0.3)]]);
  ['ptE', 'fmE', 'tpE', 'wkE'].forEach(hide); set($('srE'), -10, { draw: 0 });
  K.chapter(S(15), 3, 6, '冲浆');
  K.cam(S(15, -0.1), S(15, 0.8), [EX - 440, EYc - 400, EX + 540, EYc + 330], 'right');
  show('fmE', s(15, 0.2)); show('wkE', s(15, 0.2));
  E.onFrame((t) => { const u = t - s(15, 0.2); $('wkEi').setAttribute('transform', u > 0 ? `rotate(${f1(Math.sin(u * 12) * 16)} 0 -200)` : ''); });
  say('e0', S(15), S(16, 0.2), [{ t: '第三步', size: 'M' }, { t: '冲浆', size: 'L' }], { stagger: 0.4 });
  pop('ptE', s(16, 0.1)); pop('tpE', s(16, 0.6)); K.cue(K.k(s(16, 0.6)), 'tick', 0.5);
  to($('srE'), s(16, 1.4), 0.8, { draw: [0, 1] }, 'inQuad'); K.cue(K.k(s(16, 1.4)), 'whoosh_down', 0.5);
  say('e1', S(16), EE(16, 0.4), [{ t: '130 多度的糖浆', size: 'M', col: 'sub', num: 1 }, { t: '一边搅 一边冲进去', size: 'L' }], { stagger: 1.2 });
  // 17: will it collapse? — 18: no; 19: the heat makes the film stronger
  const E2X = 10800;
  svg(`<g id="rE2">
    <g id="bbE">${[[-140, 0, 120], [120, 40, 140], [-20, 210, 90]].map(([x, y, r], i) => `<circle id="be${i}" cx="${E2X + x}" cy="${EYc + y}" r="${r}" fill="${BG}" stroke="${INK}" stroke-width="12"/>`).join('')}</g>
    <g id="hzE">${[[-140, 0, 120], [120, 40, 140], [-20, 210, 90]].map(([x, y, r], i) => `<circle id="bh${i}" cx="${E2X + x}" cy="${EYc + y}" r="${r}" fill="none" stroke="${ACC}" stroke-width="8"/>`).join('')}</g>
    <g id="okE">${T(E2X + 330, EYc - 60, '水很少', 52, { w: 900, a: 'start' })}${T(E2X + 330, EYc + 10, '冲不破', 52, { w: 900, a: 'start' })}</g>
    <g id="stE">${T(E2X + 330, EYc + 150, '膜更结实', 56, { w: 900, a: 'start', col: ACC })}</g></g>`);
  region('rE2', [[s(17, -0.2), s(20, -0.3)]]);
  ['okE', 'stE', 'hzE'].forEach(hide);
  K.cut(S(17, -0.1), [E2X - 420, EYc - 340, E2X + 640, EYc + 400], 'right');
  const c2 = K.char('c2', E2X + 450, EYc - 220, 48); hide('c2'); show('c2', s(17, 0.1)); c2.face(S(17, 0.2), 'worried').emo(S(17, 0.4), 'q', 2.0);
  E.onFrame((t) => { const u = t - s(17, 0.6); for (let i = 0; i < 3; i++) $('be' + i).setAttribute('transform', u > 0 && u < 1.8 ? `translate(${f1(E2X)} ${f1(EYc)}) scale(${f1(1 + 0.05 * Math.sin(u * 20 + i))}) translate(${-E2X} ${-EYc})` : ''); });
  say('e2', S(17), EE(17, 0.4), [{ t: '这么烫', size: 'M', col: 'sub' }, { t: '泡沫不会塌吗？', size: 'L' }], { stagger: 0.6 });
  pop('okE', s(18, 0.4)); c2.face(S(18, 0.3), 'relieved'); K.cue(K.k(s(18, 0.4)), 'pop', 0.5);
  say('e3', S(18), EE(18, 0.4), [{ t: '不会', size: 'L' }, { t: '糖浆水少 冲不破气泡', size: 'M', col: 'sub' }], { stagger: 0.8 });
  show('hzE', s(19, 0.3), 0.6); for (let i = 0; i < 3; i++) to($('be' + i), s(19, 0.3), 0.8, { opacity: 1 }, 'linear');
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(19, 0.3)) / 1.0)); for (let i = 0; i < 3; i++) $('be' + i).setAttribute('stroke-width', f1(12 + 14 * u)); });
  pop('stE', s(19, 1.4)); c2.face(S(19, 0.3), 'determined'); K.cue(K.k(s(19, 1.4)), 'pop_big', 0.5); fade('c2', s(20, -0.4));
  say('e4', S(19), EE(19, 0.4), [{ t: '蛋白受了热', size: 'M', col: 'sub' }, { t: '那层膜反而更结实', size: 'L' }], { stagger: 0.8 });

  // ============ F · 04 奶粉和果仁: folded in gently; stir too hard and the bubbles go ============
  const FX = 12300, FY = 470;
  svg(`<g id="rF">
    ${G('bwF', FX, FY + 180, bowl(480, 210))}
    <g id="msF">${foam(30, FX - 210, FY + 40, 420, 90, 17, 12, 26)}</g>
    <g id="mpF">${Array.from({ length: 16 }, (_, i) => `<circle id="mp${i}" cx="${f1(FX - 200 + hsh(i, 4) * 140)}" cy="${f1(FY - 300 + hsv(i, 4) * 60)}" r="6" fill="${INK}"/>`).join('')}</g>
    <g id="ntF">${Array.from({ length: 5 }, (_, i) => G('nt' + i, FX + 60 + i * 40, FY - 300 - (i % 2) * 40, nut(1.2, INK, i * 40))).join('')}</g>
    <g id="lbF">${T(FX - 130, FY - 360, '奶粉', 46, { w: 900 })}${T(FX + 140, FY - 380, '果仁', 46, { w: 900 })}</g>
    <path id="spF" d="M${FX - 150} ${FY - 40} Q${FX} ${FY - 120} ${FX + 150} ${FY - 40}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" pathLength="1"/></g>`);
  region('rF', [[s(20, -0.1), s(21, -0.3)]]);
  ['mpF', 'ntF', 'lbF'].forEach(hide); set($('spF'), -10, { draw: 0 });
  K.chapter(S(20), 4, 6, '加奶粉和果仁');
  K.cam(S(20, -0.1), S(20, 0.8), [FX - 440, FY - 440, FX + 440, FY + 320], 'right');
  show('lbF', s(20, 0.6)); show('mpF', s(20, 0.6), 0.1); for (let i = 0; i < 16; i++) to($('mp' + i), s(20, 0.7 + i * 0.04), 0.7, { y: [0, 360], opacity: [1, 0] }, 'inQuad');
  show('ntF', s(20, 1.4), 0.1); for (let i = 0; i < 5; i++) to($('nt' + i), s(20, 1.5 + i * 0.1), 0.6, { y: [0, 380], opacity: [1, 0.2] }, 'inQuad'); K.cue(K.k(s(20, 1.6)), 'drip', 0.5);
  to($('spF'), s(20, 2.4), 0.9, { draw: [0, 1] }, 'outCubic'); K.cue(K.k(s(20, 2.4)), 'swish', 0.4);
  say('f0', S(20), EE(20, 0.4), [{ t: '第四步', size: 'M' }, { t: '加奶粉和果仁', size: 'L' }], { stagger: 0.4 });
  // 21: gentle fold — then hard stirring pops the bubbles
  const F2X = 13700;
  svg(`<g id="rF2">
    ${G('gnF', F2X - 220, FY + 40, `<circle r="170" fill="none" stroke="${INK}" stroke-width="8" stroke-dasharray="2 18"/>` + foam(12, -110, -110, 220, 220, 21, 16, 32))}
    ${G('hdF', F2X + 220, FY + 40, `<circle r="170" fill="none" stroke="${ACC}" stroke-width="8" stroke-dasharray="2 18"/><g id="hfF">${foam(12, -110, -110, 220, 220, 21, 16, 32)}</g><g id="hpF">${Array.from({ length: 10 }, (_, i) => `<circle cx="${f1(-100 + hsh(i, 8) * 200)}" cy="${f1(-90 + hsv(i, 8) * 180)}" r="5" fill="${INK}"/>`).join('')}</g>`)}
    ${T(F2X - 220, FY + 290, '轻轻拌', 50, { w: 900 })}${T(F2X + 220, FY + 290, '搅太狠', 50, { w: 900, col: ACC })}</g>`);
  region('rF2', [[s(21, -0.2), s(22, -0.3)]]);
  hide('hpF');
  K.cut(S(21, -0.1), [F2X - 460, FY - 260, F2X + 460, FY + 360], 'right');
  E.onFrame((t) => { const u = Math.max(0, t - s(21, 0.2)); $('gnF').setAttribute('transform', `translate(${F2X - 220} ${FY + 40}) rotate(${f1(u * 25)})`); const v = Math.max(0, t - s(21, 1.6)); $('hdF').setAttribute('transform', `translate(${F2X + 220} ${FY + 40}) rotate(${f1(v * 220)})`); });
  to($('hfF'), s(21, 2.4), 0.6, { opacity: 0, scale: [1, 0.3] }, 'inCubic'); show('hpF', s(21, 2.6)); K.cue(K.k(s(21, 2.5)), 'pop', 0.4); K.cue(K.k(s(21, 2.7)), 'pop', 0.35);
  say('f1', S(21), EE(21, 0.4), [{ t: '要拌得轻', size: 'L' }, { t: '搅狠了 气泡就压没了', size: 'M', col: 'sub' }], { stagger: 1.4 });

  // ============ G · 05 压平 冷却 切块: roll the slab, through the cooling tunnel to ~35 °C, cut ============
  const GX = 15300, GY = 470;
  svg(`<g id="rG">
    ${G('slG', GX - 60, GY + 120, `<g id="slGi">${block(560, 90, { sd: 5, nuts: 6, bub: 30, ns: 0.9, rx: 10 })}</g>`)}
    ${G('rlG', GX - 300, GY + 10, `<g id="rlGi"><circle r="70" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>${P('M0 0 V-50', { w: 8 })}</g>`)}
    ${P(`M${GX - 400} ${GY + 175} H${GX + 300}`, { w: 8 })}</g>`);
  region('rG', [[s(22, -0.1), s(24, -0.3)]]);
  K.chapter(S(22), 5, 6, '压平 冷却 切块');
  K.cam(S(22, -0.1), S(22, 0.8), [GX - 440, GY - 300, GX + 440, GY + 360], 'right');
  say('g0', S(22), EE(22, 0.4), [{ t: '第五步', size: 'M' }, { t: '压平 冷却 切块', size: 'L' }], { stagger: 0.4 });
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(23, 0.2)) / 2.2)); const x = -300 + 520 * u; $('rlG').setAttribute('transform', `translate(${f1(GX + x)} ${GY + 10})`); $('rlGi').setAttribute('transform', `rotate(${f1(u * 420)})`); const k = 1 - 0.25 * Math.min(1, Math.max(0, (t - s(23, 0.3)) / 2)); $('slGi').setAttribute('transform', `scale(${f1(1 / k * 100) / 100} ${f1(k * 100) / 100})`); });
  K.cue(K.k(s(23, 0.3)), 'whoosh_down', 0.4);
  say('g1', S(23), EE(23, 0.4), [{ t: '趁软', size: 'M', col: 'sub' }, { t: '压成一整块平板', size: 'L' }], { stagger: 0.6 });
  // 24: the tunnel, the thermometer falls, the knife cuts a grid
  const G2X = 16800;
  svg(`<g id="rG2">
    <path d="M${G2X - 380} ${GY + 60} V${GY - 120} Q${G2X - 380} ${GY - 180} ${G2X - 320} ${GY - 180} H${G2X + 120} Q${G2X + 180} ${GY - 180} ${G2X + 180} ${GY - 120} V${GY + 60}" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    ${P(`M${G2X - 460} ${GY + 70} H${G2X + 420}`, { w: 8 })}
    <g id="snG">${[-260, -100, 60].map((x) => `<g transform="translate(${G2X + x} ${GY - 110})">${P('M0 -26 V26 M-22 -13 L22 13 M-22 13 L22 -13', { w: 6 })}</g>`).join('')}</g>
    ${G('tbG', G2X - 100, GY + 30, `<g id="tbGi">${block(420, 70, { sd: 6, nuts: 5, bub: 24, ns: 0.8, rx: 8 })}</g>`)}
    <g id="tpG">${T(G2X + 260, GY - 120, '35℃上下', 54, { w: 900, num: 1, a: 'start' })}</g>
    <g id="kfG">${G('kfGi', G2X + 230, GY - 160, `<path d="M-10 -120 H10 V0 L0 30 L-10 0 Z" fill="${INK}"/>`)}</g>
    <g id="cuG">${Array.from({ length: 6 }, (_, i) => G('cp' + i, G2X + 210 + (i % 3) * 70, GY + 190 + Math.floor(i / 3) * 60, `<rect x="-28" y="-22" width="56" height="44" rx="6" fill="${INK}"/>`)).join('')}</g></g>`);
  region('rG2', [[s(24, -0.2), s(25, -0.3)]]);
  ['tpG', 'kfG', 'cuG'].forEach(hide);
  K.cut(S(24, -0.1), [G2X - 480, GY - 300, G2X + 520, GY + 330], 'right');
  to($('tbG'), s(24, 0.0), 2.2, { x: [-200, 320] }, 'inOutCubic'); K.cue(K.k(s(24, 0.2)), 'whoosh_up', 0.4);
  pop('tpG', s(24, 1.4)); K.cue(K.k(s(24, 1.4)), 'tick', 0.5);
  show('kfG', s(24, 2.6), 0.1); E.onFrame((t) => { const u = t - s(24, 2.6); $('kfGi').setAttribute('transform', `translate(${G2X + 230} ${f1(GY - 160 + (u > 0 ? Math.abs(Math.sin(u * 6)) * 120 : 0))})`); });
  K.cue(K.k(s(24, 2.75)), 'tick', 0.5); K.cue(K.k(s(24, 3.25)), 'tick', 0.5);
  show('cuG', s(24, 3.2), 0.1); for (let i = 0; i < 6; i++) pop('cp' + i, s(24, 3.2 + i * 0.12));
  say('g2', S(24), EE(24, 0.4), [{ t: '过冷却隧道 降到 35℃上下', size: 'M', col: 'sub' }, { t: '再切成小块', size: 'L' }], { stagger: 1.6 });

  // ============ H · 06 包装: humidity kept under 50 %; pieces wrapped ============
  const HX = 18300, HY = 470;
  svg(`<g id="rH">
    ${G('hgH', HX - 230, HY - 60, `<circle r="130" fill="none" stroke="${INK}" stroke-width="${SW}"/><path d="M-100 40 A110 110 0 0 1 100 40" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="2 14"/><path id="hnH" d="M0 0 V-90" stroke="${ACC}" stroke-width="10" stroke-linecap="round"/><circle r="14" fill="${INK}"/>` + T(0, 80, '湿度', 40, { w: 900 }))}
    <g id="hvH">${T(HX - 230, HY + 160, '< 50%', 70, { w: 900, num: 1, col: ACC })}</g>
    <g id="wpH">${Array.from({ length: 6 }, (_, i) => G('wp' + i, HX + 120 + (i % 2) * 230, HY - 200 + Math.floor(i / 2) * 140, wrapped(0.9))).join('')}</g></g>`);
  region('rH', [[s(25, -0.1), s(27, -0.3)]]);
  ['hvH', 'wpH'].forEach(hide);
  K.chapter(S(25), 6, 6, '包装');
  K.cam(S(25, -0.1), S(25, 0.8), [HX - 440, HY - 320, HX + 520, HY + 280], 'right');
  say('h0', S(25), S(26, 0.2), [{ t: '第六步', size: 'M' }, { t: '包装', size: 'L' }], { stagger: 0.4 });
  E.onFrame((t) => { const u = Math.min(1, Math.max(0, (t - s(26, 0.4)) / 1.2)); const a = -70 + 50 * (1 - Math.pow(1 - u, 3)) + Math.sin(t * 3) * 2; $('hnH').setAttribute('transform', `rotate(${f1(a)})`); });
  pop('hvH', s(26, 1.6)); K.cue(K.k(s(26, 1.6)), 'pop_big', 0.5);
  show('wpH', s(26, 2.8), 0.1); for (let i = 0; i < 6; i++) { pop('wp' + i, s(26, 2.8 + i * 0.2)); } K.cue(K.k(s(26, 2.8)), 'tick', 0.4); K.cue(K.k(s(26, 3.4)), 'tick', 0.4);
  say('h1', S(26), EE(26, 0.4), [{ t: '车间湿度 控制在 50% 以下', size: 'M', col: 'sub' }, { t: '再一块块包好', size: 'L' }], { stagger: 1.8 });

  // ============ J · why can you bite it? the bubbles ============
  const RY = 1900;
  const JX = 700;
  svg(`<g id="rJ1">
    ${G('pcJ', JX - 60, RY, wrapped(2.4))}
    ${G('tqJ', JX + 260, RY - 180, `<path d="M-60 -40 Q0 -90 60 -40 L50 30 Q0 50 -50 30 Z" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>${P('M-40 -20 V10 M-14 -26 V12 M14 -26 V12 M40 -20 V10', { w: 6 })}`)}</g>`);
  region('rJ1', [[s(27, -0.3), s(28, -0.3)]]);
  const c3 = K.char('c3', JX + 280, RY + 160, 50); hide('c3');
  K.cut(S(27, -0.2), [JX - 440, RY - 340, JX + 440, RY + 320], 'right');
  show('c3', s(27, 0.2)); c3.face(S(27, 0.3), 'surprised').emo(S(27, 0.5), 'q', 2); fade('c3', s(28, -0.4));
  say('j0', S(27), S(28, 0.6), [{ t: '为什么一块糖', size: 'M' }, { t: '能咬得动？', size: 'XL' }], { stagger: 0.5 });
  // 28–29: cut face, the bubbles light up; three words
  const KX = 2100;
  svg(`<g id="rJ2">
    ${G('bkJ', KX - 120, RY, block(560, 400, { sd: 9, nuts: 7, bub: 0, ns: 1.4 }))}
    <g id="bsJ">${Array.from({ length: 40 }, (_, i) => `<circle cx="${f1(KX - 380 + hsh(i, 12) * 520)}" cy="${f1(RY - 180 + hsv(i, 12) * 360)}" r="${f1(6 + hsh(i, 5) * 12)}" fill="${BG}" stroke="${ACC}" stroke-width="4"/>`).join('')}</g>
    <g id="wsJ">${['更软', '更轻', '更好嚼'].map((w, i) => G('ws' + i, KX + 300, RY - 140 + i * 130, T(0, 20, w, 60, { w: 900, a: 'start' }))).join('')}</g></g>`);
  region('rJ2', [[s(28, -0.2), s(30, -0.3)]]);
  hide('bsJ'); hide('wsJ');
  K.cut(S(28, -0.1), [KX - 460, RY - 320, KX + 560, RY + 320], 'right');
  show('bsJ', s(28, 0.5), 0.6); K.cue(K.k(s(28, 0.5)), 'rise', 0.5);
  say('j1', S(28), EE(28, 0.3), [{ t: '靠的就是', size: 'M', col: 'sub' }, { t: '那些气泡', size: 'L' }], { stagger: 0.6 });
  show('wsJ', s(29, 0.6), 0.1); for (let i = 0; i < 3; i++) { pop('ws' + i, s(29, 0.9 + i * 0.5)); K.cue(K.k(s(29, 0.9 + i * 0.5)), 'tick', 0.45); }
  say('j2', S(29), EE(29, 0.3), [{ t: '打进空气', size: 'M', col: 'sub' }, { t: '更软 更轻 更好嚼', size: 'L' }], { stagger: 0.8 });
  // 30: the trade name
  const LX = 3500;
  svg(`<g id="rJ3">
    ${G('tgJ', LX, RY, `<path d="M-300 -90 H240 L300 0 L240 90 H-300 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/><circle cx="230" r="16" fill="${INK}"/>` + T(-30, 24, '充气糖果', 76, { w: 900 }))}</g>`);
  region('rJ3', [[s(30, -0.2), s(31, -0.3)]]);
  K.cut(S(30, -0.1), [LX - 420, RY - 300, LX + 420, RY + 300], 'right');
  pop('tgJ', s(30, 1.0)); K.cue(K.k(s(30, 1.0)), 'pop_big', 0.6);
  say('j3', S(30), EE(30, 0.4), [{ t: '在行业里 牛轧糖算', size: 'M', col: 'sub' }, { t: '“充气糖果”', size: 'L' }], { stagger: 1.2 });
  // 31–33: soft vs crisp: water content
  const MX = 4900;
  svg(`<g id="rJ4">
    ${G('sfJ', MX - 230, RY - 20, `<g id="sfJi">${block(300, 140, { sd: 14, nuts: 3, bub: 16, ns: 1 })}</g>`)}
    ${G('crJ', MX + 230, RY - 20, `<g id="crL">${block(150, 140, { sd: 15, nuts: 2, bub: 8, ns: 1, rx: 8 })}</g>`)}
    ${G('ckJ', MX + 230, RY - 20, P('M-6 -80 L12 -30 L-10 10 L8 80', { w: 8, col: BG }))}
    <g id="w1J">${T(MX - 230, RY + 140, '水分 6~9%', 54, { w: 900, num: 1 })}${T(MX - 230, RY + 210, '软中带弹', 44, { w: 700 })}</g>
    <g id="w2J">${T(MX + 230, RY + 140, '水分 < 4%', 54, { w: 900, num: 1, col: ACC })}${T(MX + 230, RY + 210, '酥脆', 44, { w: 700 })}</g>
    ${G('dpJ', MX, RY - 260, drop(1.3, INK, 'none'))}</g>`);
  region('rJ4', [[s(31, -0.2), s(34, -0.3)]]);
  ['sfJ', 'crJ', 'ckJ', 'w1J', 'w2J'].forEach(hide);
  K.cut(S(31, -0.1), [MX - 460, RY - 360, MX + 460, RY + 320], 'right');
  pop('dpJ', s(31, 0.2)); K.cue(K.k(s(31, 0.2)), 'drip', 0.5);
  say('j4', S(31), EE(31, 0.3), [{ t: '软还是脆', size: 'M', col: 'sub' }, { t: '看水', size: 'XL' }], { stagger: 0.6 });
  fade('dpJ', s(32, -0.1)); pop('sfJ', s(32, 0.2)); pop('w1J', s(32, 1.2)); K.cue(K.k(s(32, 1.2)), 'tick', 0.5);
  E.onFrame((t) => { const u = t - s(32, 2.2); const k = u > 0 && u < 2 ? 1 + 0.08 * Math.sin(u * 7) * Math.exp(-u * 1.2) : 1; $('sfJi').setAttribute('transform', `scale(${f1((2 - k) * 100) / 100} ${f1(k * 100) / 100})`); });
  say('j5', S(32), EE(32, 0.3), [{ t: '普通的 水分 6~9%', size: 'M', col: 'sub', num: 1 }, { t: '软中带弹', size: 'L' }], { stagger: 1.0 });
  pop('crJ', s(33, 0.2)); pop('w2J', s(33, 1.0)); show('ckJ', s(33, 1.8), 0.1); to($('crL'), s(33, 1.9), 0.4, { rotate: [0, -6] }, 'outBack'); K.cue(K.k(s(33, 1.8)), 'thud', 0.6);
  say('j6', S(33), EE(33, 0.3), [{ t: '酥脆的', size: 'M', col: 'sub' }, { t: '水分压到 4% 以下', size: 'L', num: 1 }], { stagger: 0.6 });

  // ============ K · conclusion: a foam held still by sugar ============
  const ZX = 6400;
  svg(`<g id="rK">
    <g id="fzK">${foam(26, ZX - 260, RY - 220, 520, 380, 23, 18, 44)}</g>
    ${G('bzK', ZX, RY - 30, block(600, 400, { sd: 3, nuts: 7, bub: 80, ns: 1.4, br: 6 }))}</g>`);
  region('rK', [[s(34, -0.2), s(35, -0.3)]]);
  hide('bzK');
  K.cut(S(34, -0.1), [ZX - 420, RY - 340, ZX + 420, RY + 340], 'right');
  E.onFrame((t) => { const u = t - s(34, 0.2); $('fzK').setAttribute('transform', u > 0 && u < 2.4 ? `translate(0 ${f1(Math.sin(u * 4) * 8)})` : ''); });
  to($('fzK'), s(34, 2.4), 0.4, { opacity: 0 }, 'linear'); show('bzK', s(34, 2.3), 0.5); K.cue(K.k(s(34, 2.4)), 'pop_big', 0.6);
  say('k0', S(34), EE(34, 0.6), [{ t: '牛轧糖不只是一块糖', size: 'M', col: 'sub' }, { t: '是一块被糖定住的泡沫', size: 'L' }], { stagger: 1.6 });
  K.tr.dot(EE(34, 0.3), EE(34, 0.7), [ZX, RY]);
  K.share(EE(34, 0.7), S(35, 0.4), {
    hook: '定住的泡沫', line: '牛轧糖，是一块被糖定住的泡沫', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 20, w = Math.min(x1 - x0, (y1 - y0) * 1.5) * 0.62, h = w * 0.55;
      g.fillStyle = C.ink; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, 18); g.fill();
      for (let i = 0; i < 46; i++) { const u = ((i * 7919 + 31) % 997) / 997, v = ((i * 6271 + 17) % 991) / 991, r = 5 + ((i * 131) % 13); g.fillStyle = C.bg; g.beginPath(); g.arc(cx - w / 2 + 20 + u * (w - 40), cy - h / 2 + 18 + v * (h - 36), r, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = C.acc; g.lineWidth = 6; for (let i = 0; i < 5; i++) { const u = ((i * 3301 + 7) % 997) / 997, v = ((i * 2203 + 11) % 991) / 991; g.beginPath(); g.arc(cx - w / 2 + 40 + u * (w - 80), cy - h / 2 + 34 + v * (h - 68), 16, 0, Math.PI * 2); g.stroke(); }
    },
  });

  // ============ M · 用得上: soft or crisp; seal it ============
  const MX2 = 7900;
  svg(`<g id="rM">
    ${G('m1M', MX2 - 220, RY - 40, `<g id="m1Mi">${block(300, 150, { sd: 31, nuts: 3, bub: 18, ns: 1 })}</g>` + T(0, 150, '软', 64, { w: 900 }))}
    ${G('m2M', MX2 + 220, RY - 40, block(300, 150, { sd: 32, nuts: 3, bub: 10, ns: 1 }) + P('M-20 -75 L0 -20 L-16 20 L4 75', { w: 8, col: BG }) + T(0, 150, '脆', 64, { w: 900, col: ACC }))}</g>`);
  region('rM', [[s(35, -0.1), s(36, -0.3)]]);
  ['m1M', 'm2M'].forEach(hide);
  K.cut(S(35, 0.0), [MX2 - 460, RY - 300, MX2 + 460, RY + 260], 'right');
  pop('m1M', s(35, 0.4)); K.cue(K.k(s(35, 0.4)), 'pop', 0.4); pop('m2M', s(35, 2.0)); K.cue(K.k(s(35, 2.0)), 'thud', 0.5);
  say('m0', S(35), EE(35, 0.4), [{ t: '喜欢软的 挑普通款', size: 'M', col: 'sub' }, { t: '喜欢一咬就碎 挑酥脆款', size: 'L' }], { stagger: 1.4 });
  const NX2 = 9400;
  svg(`<g id="rN">
    ${G('bgN', NX2 - 120, RY - 10, `<path d="M-150 -170 H150 V170 Q150 190 130 190 H-130 Q-150 190 -150 170 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>${P('M-150 -130 H150', { w: 8 })}` + Array.from({ length: 4 }, (_, i) => `<g transform="translate(${-70 + (i % 2) * 140} ${-30 + Math.floor(i / 2) * 120})">${wrapped(0.75)}</g>`).join(''))}
    ${G('clN', NX2 - 120, RY - 175, `<rect x="-170" y="-18" width="340" height="36" rx="12" fill="${ACC}"/>`)}
    <g id="wdN">${[0, 1, 2].map((i) => G('wn' + i, NX2 + 160 + i * 60, RY - 60 + (i % 2) * 40, drop(0.6, INK, 'none'))).join('')}</g>
    <g id="hdN">${T(NX2 + 230, RY + 150, '会变硬', 52, { w: 900, a: 'middle', col: ACC })}</g></g>`);
  region('rN', [[s(36, -0.1), null]]);
  ['clN', 'wdN', 'hdN'].forEach(hide);
  const c5 = K.char('c5', NX2 - 120, RY - 330, 44); hide('c5');
  K.cut(S(36, 0.0), [NX2 - 460, RY - 420, NX2 + 460, RY + 280], 'right');
  pop('clN', s(36, 0.5)); K.cue(K.k(s(36, 0.5)), 'tick', 0.5);
  show('c5', s(36, 0.3)); c5.face(S(36, 0.4), 'happy');
  show('wdN', s(36, 1.6), 0.1); for (let i = 0; i < 3; i++) to($('wn' + i), s(36, 1.6 + i * 0.15), 0.9, { x: [0, 80], y: [0, -60], opacity: [1, 0] }, 'outCubic');
  pop('hdN', s(36, 2.2)); K.cue(K.k(s(36, 2.2)), 'pop', 0.4);
  say('m1', S(36), EE(36, 0.6), [{ t: '买回来记得密封', size: 'L' }, { t: '水分跑了 糖会变硬', size: 'M', col: 'sub' }], { stagger: 1.2 });

  flushSay();

  // ============ end card ============
  K.end(EE(36, 1.0), {
    line: '喜欢软的挑普通款，喜欢脆的挑酥脆款；买回来记得密封',
    sources: '参考：余祖春《酥脆牛轧糖生产工艺的探讨》现代食品科技 2012 · 刘静 邢建华《糖果巧克力：设计、配方与工艺》 · Merriam-Webster「nougat」词源 · G. Godfrey「Air supply」Confectionery Production 2014 · Candy Mentor「Nougat」',
  });
  K.done();
};
