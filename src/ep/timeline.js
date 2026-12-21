// 造个明白 · 第 3 期 · 暖宝宝是怎么做的 · mustard (暖、冬天手里那点热) · ink = iron powder (black), accent red = rust / heat · timed by the narration (src/vo/vo.js).
// Written for 16:9 (text in slot L, pictures in area 'right'); 9:16 (the main version) puts text on top and pictures below.
// Sentence index → see src/逐字稿.txt (comment lines, blank lines and ~pauses are not counted).
window.buildAll = function () {
  const BUILD = window.BUILD || {};
  const ORDER = BUILD.bgm_order ? BUILD.bgm_order.split(',').map(Number) : [];
  const amp = (t) => { const n = Math.floor((t - 0.390) / 0.5319 / 32); if (t < 0.39) return 0.3; if (n >= ORDER.length) return 0.3; return [0, 5].includes(ORDER[n]) ? 0.3 : 1; };
  const K = KIT.init({ pal: 'mustard', name: '造个明白', dur: BUILD.dur || 175, vo: window.VO, amp });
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
  const rng = E.rng(20261220);
  const R = (a, b) => a + (b - a) * rng();
  const f1 = (v) => v.toFixed(1);
  const sm = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

  // ---- a heat pad seen from the front, centred at 0,0: rounded rect, two quilting seams, powder dots (ids prefix+i so they can rust)
  const padDots = (w, h, n, pre) => { const out = []; const cols = Math.round(Math.sqrt(n * w / h)), rows = Math.ceil(n / cols); let i = 0; for (let r = 0; r < rows; r++) for (let c = 0; c < cols && i < n; c++, i++) { const x = -w / 2 + 40 + (c + 0.5) * (w - 80) / cols + R(-6, 6), y = -h / 2 + 40 + (r + 0.5) * (h - 80) / rows + R(-6, 6); out.push(`<circle${pre ? ` id="${pre}${i}"` : ''} cx="${f1(x)}" cy="${f1(y)}" r="${f1(R(7, 10))}" fill="${INK}"/>`); } return out.join(''); };
  const pad = (w, h, o = {}) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${o.rx || 34}" fill="${BG}" stroke="${INK}" stroke-width="${o.sw || SW}"/>` +
    P(`M${f1(-w / 6)} ${-h / 2 + 18} V${h / 2 - 18} M${f1(w / 6)} ${-h / 2 + 18} V${h / 2 - 18}`, { w: 6, dash: '2 16' }) + (o.n ? padDots(w, h, o.n, o.pre) : '');
  const waves = (id, x, y, n = 3, gap = 70, hgt = 110) => `<g id="${id}">${Array.from({ length: n }, (_, i) => P(`M${x + (i - (n - 1) / 2) * gap} ${y} q-18 ${-hgt / 4} 0 ${-hgt / 2} t0 ${-hgt / 2}`, { id: `${id}${i}`, w: 9, col: ACC, draw: 1 })).join('')}</g>`;
  const rustIn = (pre, n, t0, d) => E.onFrame((t) => { for (let i = 0; i < n; i++) { const el = $(pre + i); if (!el) continue; const th = t0 + d * ((i * 0.618) % 1); el.setAttribute('fill', t >= th ? ACC : INK); } });
  const thermo = (id, x, y, hgt = 380, fillId) => `<g id="${id}"><rect x="${x - 34}" y="${y - hgt}" width="68" height="${hgt}" rx="34" fill="none" stroke="${INK}" stroke-width="${SW}"/><circle cx="${x}" cy="${y + 30}" r="56" fill="${ACC}"/>${G(fillId, x, y + 10, `<rect x="-16" y="${-hgt + 20}" width="32" height="${hgt - 20}" rx="12" fill="${ACC}"/>`)}</g>`;

  // ============ A · hook: tearing the outer bag open, close up ============
  svg(`<g id="rA">
    ${G('padA', 600, 420, pad(420, 300, { n: 24, pre: 'ra' }))}
    <g id="bagA"><path d="M360 250 H840 V700 Q840 720 820 720 H380 Q360 720 360 700 Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/></g>
    ${G('stripA', 600, 240, `<path d="M-240 -40 H240 V0 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>`)}
    ${waves('wvA', 600, 230, 3, 90, 120)}
    ${G('bagA2', 1130, 450, `<rect x="-170" y="-230" width="340" height="460" rx="18" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M-170 -190 H170', { w: 7, dash: '2 14' })}<rect x="-120" y="-140" width="240" height="180" rx="24" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="2 14"/>`)}
    ${G('coldA', 1130, 610, P('M0 -60 V60 M-52 -30 L52 30 M-52 30 L52 -30', { w: 9 }))}</g>`);
  const c0 = K.char('c0', 1000, 760, 52);
  region('rA', [[-1, s(3, 0.4)]]); fade('c0', s(2, 0.2));
  hide('wvA'); hide('bagA2'); hide('coldA');
  K.cut(0, [330, 150, 870, 820], 'right');                 // 0–3 s: the bag being torn open, close up
  to($('stripA'), 0.35, 0.7, { x: [0, 260], y: [0, -220], rotate: [0, 24] }, 'inCubic'); to($('stripA'), 0.85, 0.25, { opacity: 0 }, 'linear'); K.cue(K.k(0.35), 'swish', 0.9);
  rustIn('ra', 24, s(0, 1.4), 2.4);
  ['wvA0', 'wvA1', 'wvA2'].forEach((id, i) => { set($('wvA'), s(0, 1.0), { opacity: 1 }); drawIn(id, s(0, 1.0 + i * 0.15), 0.9); });
  say('a0', S(0), EE(0, 0.5), [{ t: '暖宝宝', size: 'M' }, { t: '在生锈', size: 'L', col: 'acc' }], { stagger: 0.9 });
  c0.face(S(0, 1.2), 'surprised').emo(S(0, 1.3), 'q', 2.5);
  K.cam(S(1), S(1, 0.9), [300, 120, 1360, 860], 'right');
  pop('bagA2', s(1, 1.4)); show('coldA', s(1, 1.8));
  say('a1', S(1), EE(1, -0.05), [{ t: '撕开 就热', size: 'L' }, { t: '不拆 一直凉', size: 'M', col: 'sub' }], { stagger: e(1) - s(1) - 1.4 > 0.6 ? 1.3 : 0.6 });
  say('a2', S(2), EE(2, 0.6), [{ t: '造个明白', size: 'XL' }, { t: '第 3 期', size: 'M', col: 'acc' }], { stagger: 0.45 });
  say('a3', S(3), EE(3, 0.3), [{ t: '一包暖宝宝', size: 'M' }, { t: '怎么做出来？', size: 'L' }], { stagger: 0.5 });
  K.tr.wipe(EE(3, 0.05), S(4, 0.35), C.deeper, 1);

  // ============ B · 01 配料 ============
  const ICX = [1820, 1935, 2050, 2165, 2280], ICY = 250;
  svg(`<g id="rB">
    <g id="bowlB">${P('M1790 440 H2310')}${P('M1810 440 Q1830 700 2050 700 Q2270 700 2290 440', { fill: BG })}
      <g id="mixB">${Array.from({ length: 40 }, () => `<circle cx="${f1(R(1860, 2240))}" cy="${f1(R(470, 670))}" r="${f1(R(8, 12))}" fill="${INK}"/>`).join('')}</g></g>
    ${G('icFe', ICX[0], ICY, Array.from({ length: 10 }, (_, i) => `<circle cx="${[-30, -10, 10, 30, -20, 0, 20, -10, 10, 0][i]}" cy="${[20, 20, 20, 20, 2, 2, 2, -16, -16, -32][i]}" r="10" fill="${INK}"/>`).join('') + T(0, 80, '铁粉', 30, { w: 900 }))}
    ${G('icW', ICX[1], ICY, `<path d="M0 -40 C-22 -8 -28 6 -28 16 a28 28 0 0 0 56 0 C28 6 22 -8 0 -40 Z" fill="none" stroke="${INK}" stroke-width="8"/>` + T(0, 80, '水', 30, { w: 900 }))}
    ${G('icS', ICX[2], ICY, `<rect x="-26" y="-4" width="22" height="22" fill="none" stroke="${INK}" stroke-width="6"/><rect x="4" y="-4" width="22" height="22" fill="none" stroke="${INK}" stroke-width="6"/><rect x="-11" y="-30" width="22" height="22" fill="none" stroke="${INK}" stroke-width="6"/>` + T(0, 80, '盐', 30, { w: 900 }))}
    ${G('icC', ICX[3], ICY, `<path d="M-28 -16 L-4 -34 L28 -22 L32 14 L6 32 L-26 20 Z" fill="${INK}"/>` + T(0, 80, '活性炭', 30, { w: 900 }))}
    ${G('icV', ICX[4], ICY, P('M-34 -24 H30 M-30 -8 H34 M-34 8 H28 M-28 24 H32', { w: 7 }) + T(0, 80, '蛭石', 30, { w: 900 }))}</g>`);
  region('rB', [[s(4), s(9, 0.4)]]);
  ['icFe', 'icW', 'icS', 'icC', 'icV', 'mixB'].forEach(hide);
  K.chapter(S(4), 1, 6, '配料');
  K.cam(S(4), S(4, 1.0), [1720, 120, 2380, 760], 'right');
  say('b0', S(4), S(5, 0.6), [{ t: '第一步', size: 'M' }, { t: '配料', size: 'L' }], { stagger: 0.4 });
  pop('icFe', s(5, 0.2));
  say('b1', S(5, 0.9), EE(5, 0.4), [{ t: '铁粉', size: 'M' }, { t: '约六成', size: 'L', col: 'acc' }], { stagger: 0.6 });
  pop('icW', s(6, 0.2)); pop('icS', s(6, 1.2)); pop('icC', s(6, 2.0));
  [0, 1, 2].forEach((i) => K.cue(K.k(s(6, [0.2, 1.2, 2.0][i])), 'pop', 0.4));
  say('b2', S(6), EE(6, 0.3), [{ t: '水 约两成', size: 'L' }, { t: '盐 活性炭', size: 'M', col: 'sub' }], { stagger: 0.9 });
  pop('icV', s(7, 1.5)); K.cue(K.k(s(7, 1.5)), 'pop', 0.4);
  say('b3', S(7), EE(7, 0.4), [{ t: '很轻 很吸水', size: 'M', col: 'sub' }, { t: '蛭石', size: 'L' }], { stagger: 1.2 });
  ['icFe', 'icW', 'icS', 'icC', 'icV'].forEach((id, i) => { const t0 = s(8, 0.1 + i * 0.12); to($(id), t0, 0.55, { x: 2050 - ICX[i], y: 340, scale: [1, 0.3] }, 'inCubic'); to($(id), t0 + 0.45, 0.1, { opacity: 0 }, 'linear'); });
  show('mixB', s(8, 0.75), 0.4); K.cue(K.k(s(8, 0.7)), 'thud', 0.5);
  say('b4', S(8), EE(8, 0.5), [{ t: '湿乎乎的', size: 'M' }, { t: '黑粉', size: 'L' }], { stagger: 0.6 });

  // ============ C · 02 定量: magnet, then the magnetic metering drum ============
  const DX = 3620, DY = 470, DR = 180;
  svg(`<g id="rC">
    ${G('magC', 3300, 300, P('M-70 -60 V20 A70 70 0 0 0 70 20 V-60', { w: 40, col: ACC }) + P('M-70 -60 V-30 M70 -60 V-30', { w: 40 }))}
    <g id="filC">${Array.from({ length: 9 }, (_, i) => G('fc' + i, 3300 + (i - 4) * 34, 620, `<circle r="9" fill="${INK}"/>`)).join('')}</g>
    <g id="drumC">
      ${G('hopC', DX - 40, DY - 300, `<path d="M-120 -80 H120 L40 40 H-40 Z" fill="${BG}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>` + Array.from({ length: 12 }, () => `<circle cx="${f1(R(-80, 80))}" cy="${f1(R(-60, -10))}" r="8" fill="${INK}"/>`).join(''))}
      ${G('drum', DX, DY, `<g id="drumRot"><circle r="${DR}" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/><circle r="26" fill="${INK}"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.2832; return `<g transform="rotate(${f1(a * 57.2958)})"><rect x="-26" y="${-DR}" width="52" height="40" rx="6" fill="${i % 2 ? INK : INK}" stroke="${INK}" stroke-width="6" id="pk${i}"/></g>`; }).join('')}</g>`)}
      ${P(`M${DX - 120} ${DY - 230} L${DX - 20} ${DY - 186}`, { w: 12, id: 'scrC' })}
      ${P(`M${DX - 300} ${DY + 250} H${DX + 360}`, { w: 9 })}
      <g id="beltC">${Array.from({ length: 6 }, (_, i) => G('bp' + i, DX - 240 + i * 110, DY + 226, `<rect x="-24" y="-18" width="48" height="36" rx="6" fill="${INK}"/>`)).join('')}</g></g></g>`);
  region('rC', [[s(9), s(13, 0.4)]]);
  hide('drumC'); hide('filC'); hide('magC');
  K.chapter(S(9), 2, 6, '定量');
  K.cam(S(9), S(9, 1.0), [3060, 120, 3560, 760], 'right');
  say('c0', S(9), S(10, 0.5), [{ t: '第二步', size: 'M' }, { t: '定量', size: 'L' }], { stagger: 0.4 });
  show('filC', s(9, 0.6)); pop('magC', s(10, 0.1)); K.cue(K.k(s(10, 0.1)), 'pop', 0.5);
  [...Array(9).keys()].forEach((i) => { const t0 = s(10, 0.7 + i * 0.06); to($('fc' + i), t0, 0.35, { x: (4 - i) * 34 * 0.6 + (i % 2 ? 6 : -6), y: -250 + (i % 3) * 14 }, 'inCubic'); K.cue(K.k(t0 + 0.3), 'tick', 0.25); });
  say('c1', S(10, 0.8), EE(10, 0.6), [{ t: '铁粉', size: 'M' }, { t: '能被磁铁吸住', size: 'L' }], { stagger: 0.5 });
  // match cut: the magnet becomes the drum
  show('drumC', s(11, 0.6), 0.15);
  K.tr.morph(S(11, 0.05), S(11, 0.9), 'magC', 'drum');
  fade('filC', s(11, 0.1));
  K.cam(S(11), S(11, 1.0), [3260, 80, 4040, 800], 'right');
  E.onFrame((t) => { if (t < s(11)) return; $('drumRot').setAttribute('transform', `rotate(${f1((t - s(11)) * 40)})`); });
  E.onFrame((t) => { if (t < s(11)) return; for (let i = 0; i < 6; i++) { const u = ((t - s(11)) * 0.12 + i / 6) % 1; $('bp' + i).setAttribute('transform', `translate(${f1(DX - 300 + u * 660)} ${DY + 226})`); $('bp' + i).setAttribute('opacity', (Math.min(1, u * 8, (1 - u) * 8)).toFixed(2)); } });
  say('c2', S(11), EE(11, 0.4), [{ t: '磁铁滚筒', size: 'L' }, { t: '一份一份吸进格子', size: 'M', col: 'sub' }], { stagger: 1.2 });
  to($('scrC'), s(12, 0.2), 0.12, { x: [0, -8] }, 'outCubic'); to($('scrC'), s(12, 0.32), 0.3, { x: 0 }, 'outBack'); K.cue(K.k(s(12, 0.2)), 'tick', 0.7);
  say('c3', S(12), EE(12, 0.6), [{ t: '刮掉多余', size: 'M' }, { t: '每份一样多', size: 'L' }], { stagger: 0.7 });

  // ============ D · 03 装袋: powder into the non-woven inner bag; film with tiny holes ============
  const MX = 5120, MY = 250;
  svg(`<g id="rD">
    ${G('padD', 4760, 470, pad(400, 290))}
    <g id="powD">${G('pd', 4760, 120, `<rect x="-60" y="-40" width="120" height="80" rx="10" fill="${INK}"/>`)}</g>
    <g id="dotsD">${G('dd', 4760, 470, padDots(400, 290, 24))}</g>
    <g id="magD"><circle cx="${MX}" cy="${MY}" r="170" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>${P(`M${MX - 120} ${MY + 120} L${MX - 210} ${MY + 210}`, { w: 22 })}
      ${Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, (_, c) => { const x = MX - 120 + c * 40 + (r % 2) * 20, y = MY - 120 + r * 40; return Math.hypot(x - MX, y - MY) < 150 ? `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${INK}" stroke-width="4"/>` : ''; }).join('')).join('')}</g></g>`);
  region('rD', [[s(13), s(16, 0.4)]]);
  hide('powD'); hide('dotsD'); hide('magD');
  K.chapter(S(13), 3, 6, '装袋');
  K.cam(S(13), S(13, 1.0), [4480, 60, 5040, 760], 'right');
  say('d0', S(13), S(14, 0.6), [{ t: '第三步', size: 'M' }, { t: '装袋', size: 'L' }], { stagger: 0.4 });
  show('powD', s(14, 0.1), 0.1); to($('pd'), s(14, 0.2), 0.55, { y: [0, 330], scale: [1, 0.6] }, 'inQuad'); fade('powD', s(14, 0.7), 0.1); show('dotsD', s(14, 0.72), 0.15); K.cue(K.k(s(14, 0.72)), 'thud', 0.5);
  say('d1', S(14, 0.9), EE(14, 0.5), [{ t: '无纺布', size: 'M', col: 'sub' }, { t: '内袋', size: 'L' }], { stagger: 0.5 });
  K.cam(S(15, 0.6), S(15, 1.6), [4520, 40, 5340, 700], 'right');
  pop('magD', s(15, 1.0));
  say('d2', S(15), EE(15, 0.5), [{ t: '一层膜', size: 'M' }, { t: '扎满小孔', size: 'L', col: 'acc' }], { stagger: 1.1 });

  // ============ E · 04 封口、切开 ============
  const EX = 6400, EY0 = 470;
  svg(`<g id="rE">
    ${[-1, 0, 1].map((k) => G('ep' + (k + 1), EX + k * 300, EY0, `<rect x="-140" y="-130" width="280" height="260" fill="${BG}" stroke="none"/>${padDots(280, 260, 12)}`)).join('')}
    <rect id="stripE" x="${EX - 450}" y="${EY0 - 130}" width="900" height="260" rx="20" fill="none" stroke="${INK}" stroke-width="${SW}"/>
    <g id="sealE">${[-150, 150].map((dx) => P(`M${EX + dx} ${EY0 - 130} V${EY0 + 130}`, { w: 22 })).join('')}${P(`M${EX - 440} ${EY0 - 112} H${EX + 440} M${EX - 440} ${EY0 + 112} H${EX + 440}`, { w: 10, dash: '3 14' })}</g>
    ${G('barE1', EX - 150, EY0 - 330, `<rect x="-30" y="-100" width="60" height="200" rx="10" fill="${ACC}"/>`)}${G('barE2', EX + 150, EY0 - 330, `<rect x="-30" y="-100" width="60" height="200" rx="10" fill="${ACC}"/>`)}
    <g id="cutE">${[-150, 150].map((dx, i) => P(`M${EX + dx} ${EY0 - 200} V${EY0 + 200}`, { w: 7, dash: '14 14', id: 'cl' + i, draw: 1 })).join('')}</g>
    <g id="sepE">${[-1, 0, 1].map((k) => G('es' + (k + 1), EX + k * 300, EY0, `<rect x="-140" y="-130" width="280" height="260" rx="30" fill="none" stroke="${INK}" stroke-width="${SW}"/>`)).join('')}</g></g>`);
  region('rE', [[s(16), s(18, 0.4)]]);
  hide('sealE'); hide('cutE'); hide('sepE');
  K.chapter(S(16), 4, 6, '封口');
  K.cam(S(16), S(16, 1.0), [5920, 60, 6880, 800], 'right');
  say('e0', S(16), S(17, -0.1), [{ t: '第四步', size: 'M' }, { t: '封口 切开', size: 'L' }], { stagger: 0.4 });
  ['barE1', 'barE2'].forEach((id) => { to($(id), s(17, 0.1), 0.35, { y: [0, 200] }, 'inQuad'); to($(id), s(17, 1.1), 0.4, { y: 0 }, 'inOutCubic'); });
  K.cue(K.k(s(17, 0.45)), 'thud', 0.7); show('sealE', s(17, 0.45), 0.15);
  say('e1', S(17, 0.2), S(17, 2.2), [{ t: '加热压紧', size: 'L' }], {});
  show('cutE', s(17, 2.2), 0.1); ['cl0', 'cl1'].forEach((id) => drawIn(id, s(17, 2.25), 0.4)); K.cue(K.k(s(17, 2.3)), 'swish', 0.6);
  set($('stripE'), s(17, 2.9), { opacity: 0 }); set($('sealE'), s(17, 2.9), { opacity: 0 }); set($('cutE'), s(17, 2.9), { opacity: 0 }); set($('sepE'), s(17, 2.9), { opacity: 1 });
  [1, 2, 3].forEach((k) => { to($('ep' + k), s(17, 2.95), 0.5, { x: (k - 2) * 40 }, 'outBack'); to($('es' + k), s(17, 2.95), 0.5, { x: (k - 2) * 40 }, 'outBack'); });
  say('e2', S(17, 2.4), EE(17, 0.6), [{ t: '一片一片', size: 'M', col: 'sub' }, { t: '切开', size: 'L' }], { stagger: 0.4 });

  // ============ F · 05 背胶: side view layers ============
  const FX0 = 7800, FY = 420;
  svg(`<g id="rF">
    <g id="layF"><rect x="${FX0 - 280}" y="${FY - 60}" width="560" height="110" rx="24" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${FX0 - 240 + i * 37}" cy="${FY - 5 + (i % 2 ? 14 : -14)}" r="9" fill="${INK}"/>`).join('')}</g>
    ${P(`M${FX0 - 270} ${FY + 72} H${FX0 + 270}`, { w: 12, dash: '1 18', id: 'glueF', draw: 1 })}
    ${G('relF', FX0, FY + 104, `<rect x="-290" y="-12" width="580" height="24" rx="6" fill="${INK}"/>`)}
    <g id="lblF">${T(FX0 + 310, FY + 86, '不干胶', 44, { w: 900, a: 'start' })}${T(FX0 + 310, FY + 150, '离型纸', 44, { w: 900, a: 'start' })}</g></g>`);
  region('rF', [[s(18), s(20, 0.4)]]);
  hide('relF'); hide('lblF');
  K.chapter(S(18), 5, 6, '背胶');
  K.cam(S(18), S(18, 1.0), [7440, 120, 8320, 720], 'right');
  say('f0', S(18), S(19, 0.3), [{ t: '第五步', size: 'M' }, { t: '背胶', size: 'L' }], { stagger: 0.4 });
  drawIn('glueF', s(19, 0.2), 1.0);
  show('relF', s(19, 1.5), 0.1); to($('relF'), s(19, 1.5), 0.6, { x: [-700, 0] }, 'outCubic'); K.cue(K.k(s(19, 1.5)), 'swish', 0.5);
  show('lblF', s(19, 2.0));
  say('f1', S(19, 0.6), EE(19, 0.6), [{ t: '不干胶', size: 'L' }, { t: '盖离型纸', size: 'M', col: 'sub' }], { stagger: 1.0 });

  // ============ G · 06 装外袋 + the switch ============
  const GX = 9200, GY = 470;
  svg(`<g id="rG">
    <path id="bagG" d="M${GX - 240} ${GY - 220} V${GY + 220} Q${GX - 240} ${GY + 240} ${GX - 220} ${GY + 240} H${GX + 220} Q${GX + 240} ${GY + 240} ${GX + 240} ${GY + 220} V${GY - 220}" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>
    ${G('padG', GX, GY - 560, pad(380, 280, { n: 20 }))}
    ${P(`M${GX - 250} ${GY - 220} H${GX + 250}`, { w: 22, id: 'topG', draw: 1 })}
    <g id="swG"><rect x="${GX + 330}" y="${GY - 60}" width="220" height="120" rx="60" fill="none" stroke="${INK}" stroke-width="${SW}"/>${G('knobG', GX + 390, GY, `<circle r="44" fill="${ACC}"/>`)}${T(GX + 440, GY + 130, 'OFF', 40, { w: 900, num: 1 })}</g></g>`);
  region('rG', [[s(20), s(23, -0.1)]]);
  hide('swG');
  K.chapter(S(20), 6, 6, '装外袋');
  K.cam(S(20), S(20, 1.0), [8880, 120, 9520, 800], 'right');
  say('g0', S(20), S(21, 0.1), [{ t: '第六步', size: 'M' }, { t: '装外袋', size: 'L' }], { stagger: 0.4 });
  to($('padG'), s(20, 0.6), 0.9, { y: [0, 600] }, 'inOutCubic');
  drawIn('topG', s(21, 0.6), 0.6); K.cue(K.k(s(21, 1.1)), 'thud', 0.6);
  say('g1', S(21, 0.4), EE(21, 0.5), [{ t: '不透气', size: 'L' }, { t: '封口', size: 'M', col: 'sub' }], { stagger: 0.6 });
  K.cam(S(22), S(22, 1.0), [8880, 120, 9640, 840], 'right');
  pop('swG', s(22, 0.6)); K.cue(K.k(s(22, 0.6)), 'pop_big', 0.6);
  say('g2', S(22), EE(22, 0.9), [{ t: '外袋', size: 'M' }, { t: '才是开关', size: 'L', col: 'acc' }], { stagger: 0.6 });
  K.shot(S(22));

  // ============ H · 原理: rust ============
  // H1 equation: Fe + O2 + H2O → rust + heat
  const HY = 1700;
  svg(`<g id="rH1">
    ${G('hFe', 360, HY, `<circle r="70" fill="${INK}"/>${T(0, 16, 'Fe', 46, { w: 900, num: 1, col: BG })}`)}
    ${G('hO', 590, HY, `<circle cx="-26" r="34" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="26" r="34" fill="none" stroke="${INK}" stroke-width="9"/>${T(0, 100, '氧气', 32, { w: 900 })}`)}
    ${G('hW', 790, HY, `<path d="M0 -50 C-28 -10 -34 8 -34 20 a34 34 0 0 0 68 0 C34 8 28 -10 0 -50 Z" fill="none" stroke="${INK}" stroke-width="9"/>${T(0, 100, '水', 32, { w: 900 })}`)}
    ${G('hAr', 960, HY, P('M-50 0 H50 M20 -30 L52 0 L20 30', { w: 12 }))}
    ${G('hRu', 1150, HY, `<path d="M-60 -40 Q-20 -80 30 -60 Q80 -40 66 10 Q60 60 0 66 Q-70 64 -70 10 Q-80 -20 -60 -40 Z" fill="${ACC}"/>${T(0, 130, '铁锈', 32, { w: 900 })}`)}
    ${waves('wvH', 1150, HY - 100, 3, 60, 100)}
    ${P(`M455 ${HY} h50 M480 ${HY - 25} v50 M680 ${HY} h50 M705 ${HY - 25} v50`, { w: 9, id: 'plusH' })}</g>`);
  region('rH1', [[s(23, -0.2), s(25, -0.4)]]);
  ['hO', 'hW', 'hAr', 'hRu', 'wvH', 'plusH'].forEach(hide);
  const c1 = K.char('c1', 260, 1990, 54); hide('c1');
  K.cut(S(23, -0.1), [220, 1500, 1300, 2060], 'right');
  say('h0', S(23), EE(23, 0.3), [{ t: '靠的就是', size: 'M' }, { t: '生锈', size: 'XL', col: 'acc' }], { stagger: 0.7 });
  show('c1', s(23, 0.2)); c1.face(S(23, 0.3), 'surprised').emo(S(23, 0.5), 'ex', 2);
  show('plusH', s(24, 0.4)); pop('hO', s(24, 0.4)); pop('hW', s(24, 0.9)); show('hAr', s(24, 1.6)); pop('hRu', s(24, 2.1)); K.cue(K.k(s(24, 2.1)), 'pop', 0.5);
  set($('wvH'), s(24, 2.8), { opacity: 1 }); ['wvH0', 'wvH1', 'wvH2'].forEach((id, i) => drawIn(id, s(24, 2.8 + i * 0.15), 0.8));
  say('h1', S(24), EE(24, 0.3), [{ t: '铁 + 氧气 + 水', size: 'M' }, { t: '铁锈 + 热', size: 'L' }], { stagger: 1.9 });
  // H2: a nail rusting slowly
  svg(`<g id="rH2">
    ${G('nail', 2050, HY + 40, P('M-260 0 H200 L250 0', { w: 26 }) + P('M-260 -60 V60', { w: 34 }) + Array.from({ length: 6 }, (_, i) => `<circle id="ns${i}" cx="${-180 + i * 70}" cy="${(i % 2 ? -8 : 8)}" r="${10 + (i % 3) * 3}" fill="${ACC}"/>`).join(''))}
    ${G('clkH', 2050, HY - 200, `<circle r="70" fill="none" stroke="${INK}" stroke-width="${SW}"/><path id="clkHand" d="M0 0 V-46" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`)}
    ${waves('wvN', 2050, HY - 40, 3, 80, 80)}</g>`);
  region('rH2', [[s(25, -0.1), s(26, -0.4)]]);
  K.cut(S(25, -0.1), [1760, 1400, 2340, 1920], 'right');
  [...Array(6).keys()].forEach((i) => { set($('ns' + i), -10, { opacity: 0 }); to($('ns' + i), s(25, 0.5 + i * 0.5), 0.6, { opacity: [0, 1] }, 'linear'); });
  E.onFrame((t) => { $('clkHand').setAttribute('transform', `rotate(${f1(Math.max(0, t - s(25)) * 200)})`); });
  set($('wvN'), -10, { opacity: 0 }); set($('wvN'), s(25, 1.2), { opacity: 0.35 }); ['wvN0', 'wvN1', 'wvN2'].forEach((id) => drawIn(id, s(25, 1.2), 1.0)); fade('wvN', s(25, 2.6), 0.8);
  say('h2', S(25), EE(25, 0.3), [{ t: '平时生锈', size: 'M' }, { t: '慢悠悠', size: 'L' }, { t: '摸不出热', size: 'M', col: 'sub' }], { stagger: 0.9 });
  // H3: grains + salt water + carbon = tiny batteries; then spread apart by vermiculite
  const GX3 = 3100, GY3 = HY;
  const grains = Array.from({ length: 12 }, (_, i) => [GX3 - 250 + (i % 4) * 160 + (Math.floor(i / 4) % 2) * 50, GY3 - 150 + Math.floor(i / 4) * 150]);
  svg(`<g id="rH3">
    ${grains.map(([x, y], i) => `<circle id="gr${i}" cx="${x}" cy="${y}" r="44" fill="${INK}"/>`).join('')}
    <g id="carbH">${grains.slice(0, 8).map(([x, y], i) => `<circle cx="${x + 78}" cy="${y + 60}" r="16" fill="none" stroke="${INK}" stroke-width="7"/>`).join('')}</g>
    <g id="batH">${grains.slice(0, 9).map(([x, y], i) => G('bt' + i, x + 70, y - 60, `<rect x="-20" y="-12" width="40" height="24" rx="4" fill="${BG}" stroke="${INK}" stroke-width="5"/><rect x="20" y="-5" width="6" height="10" fill="${INK}"/>`)).join('')}</g>
    <g id="vermH">${grains.slice(0, 10).map(([x, y], i) => P(`M${x + 64} ${y - 14} h36 M${x + 60} ${y + 2} h44 M${x + 64} ${y + 18} h36`, { w: 5 })).join('')}</g>
    ${waves('wvG', GX3, GY3 - 260, 3, 120, 90)}</g>`);
  region('rH3', [[s(26, -0.1), s(29, -0.4)]]);
  hide('batH'); hide('vermH'); hide('wvG');
  K.cut(S(26, -0.1), [GX3 - 420, GY3 - 380, GX3 + 500, GY3 + 300], 'right');
  say('h3', S(26), EE(26, 0.2), [{ t: '盐水 活性炭', size: 'M', col: 'sub' }, { t: '挨着铁粉', size: 'L' }], { stagger: 0.8 });
  show('batH', s(27, 0.2), 0.1); [...Array(9).keys()].forEach((i) => { to($('bt' + i), s(27, 0.2 + i * 0.07), 0.35, { opacity: [0, 1], scale: [0.3, 1] }, 'outBack'); });
  K.cue(K.k(s(27, 0.2)), 'pop', 0.5);
  E.onFrame((t) => { grains.forEach((_, i) => $('gr' + i).setAttribute('fill', t >= s(27, 1.6) + ((i * 0.618) % 1) * 1.2 && t < s(28, 0.2) + 99 ? ACC : INK)); });
  say('h4', S(27), EE(27, 0.3), [{ t: '无数小电池', size: 'L' }, { t: '生锈快很多', size: 'M', col: 'acc' }], { stagger: 1.4 });
  fade('batH', s(28)); show('vermH', s(28, 0.4));
  grains.forEach(([x, y], i) => to($('gr' + i), s(28, 0.4), 1.0, { x: (x - GX3) * 0.12, y: (y - GY3) * 0.12 }, 'inOutCubic'));
  set($('wvG'), s(28, 1.6), { opacity: 1 }); ['wvG0', 'wvG1', 'wvG2'].forEach((id, i) => drawIn(id, s(28, 1.6 + i * 0.3), 1.6));
  say('h5', S(28), EE(28, 0.4), [{ t: '蛭石隔开', size: 'L' }, { t: '热量慢慢放', size: 'M', col: 'sub' }], { stagger: 1.4 });
  // H4: tear → air in → rust; holes decide heat; foot warmer
  const H4X = 4400;
  svg(`<g id="rH4">
    ${G('padH', H4X, HY, pad(420, 300, { n: 24, pre: 'rh' }))}
    ${G('stripH', H4X, HY - 190, `<rect x="-220" y="-30" width="440" height="50" rx="8" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`)}
    <g id="airH">${[-140, 0, 140].map((dx, i) => P(`M${H4X + dx} ${HY - 360} v120 m-26 -30 l26 30 l26 -30`, { w: 9, id: 'ar' + i, draw: 1 })).join('')}</g>
    <g id="filmH"><rect x="${H4X + 330}" y="${HY - 170}" width="300" height="300" rx="20" fill="none" stroke="${INK}" stroke-width="${SW}"/>${Array.from({ length: 25 }, (_, i) => `<circle id="ho${i}" cx="${H4X + 390 + (i % 5) * 45}" cy="${HY - 110 + Math.floor(i / 5) * 45}" r="9" fill="none" stroke="${INK}" stroke-width="5"/>`).join('')}</g>
    ${thermo('thH', H4X + 760, HY + 90, 300, 'thHf')}</g>`);
  region('rH4', [[s(29, -0.1), s(31, -0.4)]]);
  hide('airH'); hide('filmH'); hide('thH');
  K.cut(S(29, -0.1), [H4X - 320, HY - 420, H4X + 320, HY + 220], 'right');
  to($('stripH'), s(29, 0.6), 0.6, { x: [0, 260], y: [0, -200], rotate: [0, 20] }, 'inCubic'); to($('stripH'), s(29, 1.1), 0.2, { opacity: 0 }, 'linear'); K.cue(K.k(s(29, 0.6)), 'swish', 0.8);
  show('airH', s(29, 1.2), 0.1); ['ar0', 'ar1', 'ar2'].forEach((id, i) => drawIn(id, s(29, 1.2 + i * 0.12), 0.6));
  rustIn('rh', 24, s(29, 2.0), 1.6);
  say('h6', S(29), EE(29, 0.3), [{ t: '空气进来', size: 'L' }, { t: '生锈开始', size: 'M', col: 'acc' }], { stagger: 1.2 });
  fade('airH', s(30)); K.cam(S(30), S(30, 1.0), [H4X - 300, HY - 380, H4X + 900, HY + 260], 'right');
  show('filmH', s(30, 0.6)); show('thH', s(30, 0.6));
  set($('thHf'), -10, { sy: 0.2 });
  E.onFrame((t) => { const n = t < s(30, 0.8) ? 6 : Math.round(6 + 19 * sm(s(30, 1.0), s(30, 2.6), t)); for (let i = 0; i < 25; i++) $('ho' + i).setAttribute('opacity', [0, 12, 4, 20, 8, 16, 2, 22, 10, 14, 6, 24, 1, 18, 11, 3, 21, 7, 15, 9, 23, 5, 13, 19, 17].indexOf(i) < n ? 1 : 0); });
  to($('thHf'), s(30, 1.0), 1.6, { sy: [0.2, 0.85] }, 'inOutSine');
  say('h7', S(30), EE(30, 0.4), [{ t: '孔', size: 'L' }, { t: '决定进多少氧 多热', size: 'M', col: 'sub' }], { stagger: 0.8 });
  // foot warmer: a shoe
  svg(`<g id="rH5">
    ${P(`M5900 ${HY + 120} H6700 Q6760 ${HY + 120} 6760 ${HY + 60} Q6760 ${HY - 20} 6620 ${HY - 40} L6420 ${HY - 80} Q6380 ${HY - 200} 6280 ${HY - 200} H5980 Q5900 ${HY - 200} 5900 ${HY - 120} Z`, { id: 'shoeH' })}
    ${G('insH', 6280, HY + 70, `<rect x="-300" y="-26" width="600" height="52" rx="26" fill="${BG}" stroke="${INK}" stroke-width="9"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${-240 + i * 54}" cy="0" r="11" fill="none" stroke="${ACC}" stroke-width="6"/>`).join('')}`)}</g>`);
  region('rH5', [[s(31, -0.1), null]]);
  K.cut(S(31, -0.1), [5860, HY - 260, 6800, HY + 160], 'right');
  say('h8', S(31), EE(31, 0.2), [{ t: '脚底暖贴', size: 'M' }, { t: '孔更多', size: 'L', col: 'acc' }, { t: '鞋里空气少', size: 'M', col: 'sub' }], { stagger: 1.0 });
  // share frame
  K.tr.dot(EE(31, 0.2), EE(31, 0.6), [6280, HY + 70]);
  K.share(EE(31, 0.6), S(32, 0.4), {
    hook: '在生锈', line: '撕开外袋，空气进来，铁粉就开始生锈发热', motif: (g, box, C) => {
      const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = Math.min(x1 - x0, (y1 - y0) * 1.3) * 0.62, h = w * 0.72;
      g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = C.ink; g.lineWidth = Math.max(9, w * 0.025);
      g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, w * 0.08); g.stroke();
      const gg = E.rng(9);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { g.fillStyle = gg() < 0.45 ? C.acc : C.ink; g.beginPath(); g.arc(cx - w / 2 + w * (c + 0.5) / 6, cy - h / 2 + h * (r + 0.5) / 4, w * 0.026, 0, 6.2832); g.fill(); }
      g.strokeStyle = C.acc; g.lineWidth = Math.max(7, w * 0.02);
      for (let i = -1; i <= 1; i++) { const x = cx + i * w * 0.22, y = cy - h / 2 - w * 0.06; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - w * 0.04, y - w * 0.06, x, y - w * 0.12); g.quadraticCurveTo(x + w * 0.04, y - w * 0.18, x, y - w * 0.24); g.stroke(); }
    },
  });
  // spent: all rusted, the heat is gone
  svg(`<g id="rH6">${G('padS', 7700, HY, pad(420, 300, { n: 24, pre: 'rs' }))}</g>`);
  region('rH6', [[s(32, 0.0), s(33, -0.3)]]);
  K.cut(S(32, 0.4), [7380, HY - 330, 8020, HY + 330], 'right'); set($('rH5'), s(32, 0.4), { opacity: 0 });
  E.onFrame((t) => { for (let i = 0; i < 24; i++) $('rs' + i).setAttribute('fill', ACC); });
  const c2 = K.char('c2', 7980, HY + 230, 50); hide('c2'); show('c2', s(32, 0.4)); c2.face(S(32, 0.5), 'sleepy'); fade('c2', s(33));
  say('h9', S(32, 0.4), EE(32, 0.6), [{ t: '锈完了', size: 'L' }, { t: '就凉了', size: 'M', col: 'sub' }], { stagger: 0.6 });

  // ============ I · 低温烫伤 ============
  const IX = 9000;
  svg(`<g id="rI">
    ${thermo('thI', IX - 200, HY + 140, 440, 'thIf')}
    <g id="t44">${T(IX + 30, HY - 140, '44℃', 96, { w: 900, num: 1, a: 'start', col: ACC })}</g>
    <g id="skinI">${P(`M${IX - 380} ${HY - 120} q60 -30 120 0 t120 0 t120 0 t120 0 t120 0 t120 0`, { w: 12 })}${P(`M${IX - 380} ${HY + 10} q60 -24 120 0 t120 0 t120 0 t120 0 t120 0 t120 0`, { w: 8 })}${P(`M${IX - 380} ${HY + 150} q60 -24 120 0 t120 0 t120 0 t120 0 t120 0 t120 0`, { w: 8 })}
      ${G('padI', IX, HY - 200, `<rect x="-160" y="-36" width="320" height="72" rx="20" fill="${BG}" stroke="${INK}" stroke-width="${SW}"/>`)}
      <path id="burnI" d="M${IX - 70} ${HY - 120} Q${IX - 40} ${HY + 120} ${IX} ${HY + 200} Q${IX + 40} ${HY + 120} ${IX + 70} ${HY - 120} Z" fill="${ACC}"/></g></g>`);
  region('rI', [[s(33, 0.0), s(36, -0.4)]]);
  hide('t44'); hide('skinI'); set($('thIf'), -10, { sy: 0.15 });
  const c3 = K.char('c3', IX + 280, HY + 200, 54); hide('c3');
  K.cut(S(33, 0.0), [IX - 420, HY - 300, IX + 420, HY + 270], 'right');
  show('c3', s(33, 0.3)); c3.face(S(33, 0.3), 'happy'); c3.face(S(33, 2.6), 'worried').emo(S(33, 2.7), 'sweat', 2);
  to($('thIf'), s(33, 0.6), 2.0, { sy: [0.15, 0.55] }, 'inOutSine');
  say('i0', S(33), EE(33, 0.3), [{ t: '温温的', size: 'M', col: 'sub' }, { t: '最要小心', size: 'L' }], { stagger: 1.6 });
  K.cue(K.k(s(34, 0.3)), 'pop_big', 0.6);
  to($('thIf'), s(34, 0.4), 1.2, { sy: 0.72 }, 'inOutSine');
  say('i1', S(34), EE(34, 0.4), [{ t: '44℃', size: 'XL', num: 1, col: 'acc' }, { t: '久贴会低温烫伤', size: 'M' }], { stagger: 1.2 });
  K.shot(S(34));
  fade('thI', s(35)); fade('c3', s(35));
  show('skinI', s(35, 0.1)); set($('burnI'), -10, { sy: 0.05 }); to($('burnI'), s(35, 0.8), 1.2, { sy: [0.05, 1] }, 'inOutCubic');
  say('i2', S(35), EE(35, 0.8), [{ t: '不觉得疼', size: 'M' }, { t: '伤得深', size: 'L', col: 'acc' }], { stagger: 0.9 });
  // I2: on the shirt, not on the skin; not while sleeping; 4 h
  const JX = 10500;
  svg(`<g id="rJ">
    ${P(`M${JX - 250} ${HY - 260} L${JX - 380} ${HY - 140} L${JX - 300} ${HY - 60} L${JX - 240} ${HY - 110} V${HY + 260} H${JX + 240} V${HY - 110} L${JX + 300} ${HY - 60} L${JX + 380} ${HY - 140} L${JX + 250} ${HY - 260} Q${JX} ${HY - 180} ${JX - 250} ${HY - 260} Z`, { id: 'shirtJ' })}
    ${G('padJ', JX, HY + 40, pad(220, 160, { n: 8, rx: 22 }))}
    ${G('okJ', JX + 200, HY + 180, `<circle r="50" fill="${ACC}"/>${P('M-22 2 L-6 18 L24 -16', { w: 10, col: BG })}`)}
    ${G('moonJ', JX + 760, HY - 120, `<path d="M20 -70 A80 80 0 1 0 70 40 A62 62 0 1 1 20 -70 Z" fill="${INK}"/>`)}
    ${G('noJ', JX + 760, HY - 120, P('M-90 -90 L90 90', { w: 14, col: ACC }))}
    ${G('clkJ', JX + 760, HY + 160, `<circle r="80" fill="none" stroke="${INK}" stroke-width="${SW}"/>${P('M0 0 V-50 M0 0 L36 20', { w: 10 })}${T(130, 20, '4 h', 64, { w: 900, num: 1, a: 'start' })}`)}</g>`);
  region('rJ', [[s(36, -0.1), null]]);
  hide('okJ'); hide('moonJ'); hide('noJ'); hide('clkJ');
  K.cut(S(36, 0.0), [JX - 440, HY - 340, JX + 440, HY + 320], 'right');
  pop('okJ', s(36, 1.6)); K.cue(K.k(s(36, 1.6)), 'pop', 0.5);
  say('i3', S(36), EE(36, 0.4), [{ t: '贴衣服外面', size: 'L' }, { t: '别直接贴皮肤', size: 'M', col: 'acc' }], { stagger: 1.4 });
  K.cam(S(37), S(37, 1.0), [JX - 420, HY - 360, JX + 1000, HY + 320], 'right');
  pop('moonJ', s(37, 0.4)); show('noJ', s(37, 0.8), 0.1); to($('noJ'), s(37, 0.8), 0.3, { scale: [0.4, 1] }, 'outBack'); K.cue(K.k(s(37, 0.8)), 'thud', 0.5);
  pop('clkJ', s(37, 2.0));
  say('i4', S(37), EE(37, 0.6), [{ t: '别贴着睡', size: 'L' }, { t: '超过 4 小时 风险大', size: 'M', col: 'sub' }], { stagger: 1.6 });
  K.shot(S(37));

  flushSay();

  // ============ end card ============
  K.end(EE(37, 1.0), {
    line: '贴在衣服外面，别贴皮肤，别贴着睡',
    sources: '参考：Mycoal 专利 US5046479 · 东亚机工专利 JP3917552 · 中国数字科技馆《“暖宝宝”的化学奥秘》 · 澎湃新闻《暖宝宝为什么会自动发热》 · HowStuffWorks · 京报网 2026-11-13 低温烫伤',
  });
  K.done();
};
