// 话个明白 · motion kit v2 (templates/kit)
// One timeline → 16:9 (r=169) and 9:16 (r=916). Flat cover-matched look: episode colour, ink, one accent.
// Palettes must stay in sync with templates/palettes.json.
// Usage: KIT.init({ pal, name }) inside window.buildAll, then K.cam / K.say / K.char / K.tr / K.share / K.end ...
(function () {
  const { B, to, set } = E, EZ = E.ease;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, p) => a + (b - a) * p;

  // ---------- palettes (same as the cover system) ----------
  const PAL = {
    memory: { bg: '#E9DDBB', ink: '#3C2A24', acc: '#A34C2D' },
    caramel: { bg: '#F6EAD4', ink: '#43291D', acc: '#B94C20' },
    cobalt: { bg: '#2447F5', ink: '#FFFFFF', acc: '#FF8A5C' },
    ink: { bg: '#0B0B0C', ink: '#F4F4F2', acc: '#FF5A36' },
    mustard: { bg: '#F2C230', ink: '#0B0B0C', acc: '#E23D28' },
    vermil: { bg: '#E6452F', ink: '#FFFFFF', acc: '#0B0B0C' },
    pine: { bg: '#0E6B4F', ink: '#FFFFFF', acc: '#FFD23F' },
    dusk: { bg: '#6A30CF', ink: '#FFFFFF', acc: '#FFD23F' },
  };
  const hex2hsl = (h) => { let r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let H = 0, S = 0; const L = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; S = L > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H /= 6; } return [H, S, L]; };
  const hsl = (H, S, L) => `hsl(${(H * 360).toFixed(1)},${(S * 100).toFixed(1)}%,${(clamp(L) * 100).toFixed(1)}%)`;
  const tones = (bg) => { const [h, s, l] = hex2hsl(bg), dir = l > 0.55 ? -1 : 1; return { deep: hsl(h, s, l - 0.035), deeper: hsl(h, s, l - 0.075), light: hsl(h, s, l + 0.04 * dir), dark: hsl(h, s * 0.9, l * 0.35) }; };

  // ---------- ratio, safe areas, slots ----------
  const Q = new URLSearchParams(location.search);
  const V = Q.get('r') === '916';
  const W = V ? 1080 : 1920, H = V ? 1920 : 1080;
  // safe = where key content may go (B站 danmaku band on top; Douyin buttons on the right, caption/progress at the bottom)
  const SAFE = V ? { x0: 64, y0: 250, x1: 900, y1: 1390 } : { x0: 96, y0: 150, x1: 1824, y1: 930 };
  const AREA = V ? {
    full: [64, 250, 900, 1390], top: [64, 250, 900, 760], bottom: [64, 650, 900, 1390], center: [64, 560, 900, 1180],
  } : {
    full: [96, 150, 1824, 930], left: [96, 150, 900, 930], right: [980, 150, 1824, 930], center: [400, 150, 1520, 930],
  };
  const areaOf = (a) => (V ? ({ left: 'bottom', right: 'bottom', top: 'top', bottom: 'bottom' }[a] || a) : ({ top: 'full', bottom: 'full' }[a] || a));
  const SLOT = V ? {
    T: { x0: 64, x1: 900, y0: 270, y1: 760, va: 'top' }, C: { x0: 64, x1: 900, y0: 560, y1: 1240, va: 'mid' }, B: { x0: 64, x1: 900, y0: 1180, y1: 1380, va: 'bottom' },
  } : {
    L: { x0: 110, x1: 900, y0: 180, y1: 900, va: 'mid' }, R: { x0: 1060, x1: 1810, y0: 180, y1: 900, va: 'mid' }, C: { x0: 160, x1: 1760, y0: 180, y1: 900, va: 'mid' }, B: { x0: 110, x1: 1810, y0: 790, y1: 930, va: 'bottom' },
  };
  const slotOf = (s) => (V ? ({ L: 'T', R: 'T' }[s] || s) : ({ T: 'L' }[s] || s));
  const SIZE = V ? { S: 40, M: 64, L: 116, XL: 188 } : { S: 40, M: 72, L: 140, XL: 230 };

  const KIT = (window.KIT = {});
  KIT.PAL = PAL;
  KIT.init = function (o) {
    const C = { ...PAL[o.pal || 'pine'], ...tones(PAL[o.pal || 'pine'].bg) };
    const K = { C, V, W, H, SAFE, warnings: [], cues: [], name: o.name || '话个明白', B };
    // ---- narration (v2): o.vo = window.VO from vo.js. Content stays above the subtitle band.
    const VO = o.vo || null; K.VO = VO;
    const SUBY = V ? { y0: 1268, y1: 1392, fs: 60 } : { y0: 848, y1: 938, fs: 52 };
    if (VO) {
      const ymax = V ? 1262 : 842;
      for (const a of Object.values(AREA)) a[3] = Math.min(a[3], ymax);
      for (const sl of Object.values(SLOT)) { sl.y1 = Math.min(sl.y1, ymax); if (sl.y0 > sl.y1 - 160) sl.y0 = sl.y1 - 200; }
    }
    window.SFX_CUES = K.cues;
    const st = document.getElementById('stage');
    document.documentElement.style.cssText = `--bg:${C.bg};--ink:${C.ink};--acc:${C.acc}`;
    document.body.style.width = W + 'px'; document.body.style.height = H + 'px';
    st.style.width = W + 'px'; st.style.height = H + 'px';
    st.innerHTML = `<canvas id="bg" width="${W}" height="${H}"></canvas><div id="world"><svg id="ws" width="8000" height="4000"></svg></div>
      <canvas id="fx" width="${W}" height="${H}"></canvas><div id="type" style="width:${W}px;height:${H}px"></div><div id="share" style="width:${W}px;height:${H}px"></div><div id="end" style="width:${W}px;height:${H}px"></div>
      <div id="hud" style="width:${W}px;height:${H}px"></div><canvas id="fxt" width="${W}" height="${H}"></canvas><canvas id="guides" width="${W}" height="${H}"></canvas>
      <div id="shade" style="position:absolute;inset:0;background:#000;opacity:0"></div>`;
    const $ = (id) => document.getElementById(id);
    K.$ = $; K.svg = $('ws'); K.type = $('type'); K.hud = $('hud');
    const bgc = $('bg').getContext('2d'), fxL = $('fx').getContext('2d'), fxT = $('fxt').getContext('2d');
    K.beat = (t) => (t - E.BEAT0) / E.BEAT;
    K.cue = (k, name, gain = 1) => { K.cues.push({ t: +B(k).toFixed(3), name, gain }); };

    // ================= camera =================
    const cams = [];
    const solve = (box, area, pad = 0.07, lim = [0.3, 2.2]) => {
      const A = AREA[areaOf(area)] || AREA.full, aw = A[2] - A[0], ah = A[3] - A[1], bw = box[2] - box[0], bh = box[3] - box[1];
      const s = clamp(Math.min(aw * (1 - 2 * pad) / bw, ah * (1 - 2 * pad) / bh), lim[0], lim[1]);
      const ax = (A[0] + A[2]) / 2, ay = (A[1] + A[3]) / 2, bx = (box[0] + box[2]) / 2, by = (box[1] + box[3]) / 2;
      return { cx: bx - (ax - W / 2) / s, cy: by - (ay - H / 2) / s, s };
    };
    // K.cam(k0, k1, box, area): camera moves during beats k0→k1 to frame `box` (world rect) inside `area` of the current ratio.
    K.cam = (k0, k1, box, area = 'full', o = {}) => {
      const c = solve(box, area, o.pad, o.lim); cams.push({ k0, k1, ...c, ease: o.ease || 'inOutCubic' });
      cams.sort((a, b) => a.k0 - b.k0);
      if (cams.length > 1 && !o.quiet) { const p = cams[cams.length - 2]; const d = Math.hypot(c.cx - p.cx, c.cy - p.cy) * c.s; if ((d > 700 || Math.abs(c.s / p.s - 1) > 0.18) && k1 - k0 <= 3) K.cue(k0 + 0.1, 'swish', 0.5); }
    };
    K.cut = (k, box, area = 'full', o = {}) => K.cam(k, k + 0.001, box, area, { ...o, quiet: true });
    const camAt = (t) => {
      const k = K.beat(t); if (!cams.length) return { cx: W / 2, cy: H / 2, s: 1 };
      let cur = { cx: cams[0].cx, cy: cams[0].cy, s: cams[0].s };
      for (const c of cams) {
        if (k >= c.k1) { cur = { cx: c.cx, cy: c.cy, s: c.s }; continue; }
        if (k > c.k0) { const p = EZ[c.ease](clamp((k - c.k0) / (c.k1 - c.k0))); return { cx: lerp(cur.cx, c.cx, p), cy: lerp(cur.cy, c.cy, p), s: lerp(cur.s, c.s, p) }; }
        break;
      }
      return cur;
    };
    K.camAt = camAt;
    K.toScreen = (t, x, y) => { const c = camAt(t); return [W / 2 + (x - c.cx) * c.s, H / 2 + (y - c.cy) * c.s]; };

    // ================= background: flat tonal shapes, parallax, beat swell =================
    const R = Math.max(W, H);
    const SH = o.shapes || [
      { u: 0.78, v: 0.28, r: 0.33, f: 'deep', par: 0.22, pulse: 1 },
      { u: 0.14, v: 0.92, r: 0.23, ring: 0.015, f: 'light', par: 0.12 },
      { u: 0.42, v: 1.08, r: 0.19, f: 'deeper', par: 0.38 },
    ];
    const ampOf = o.amp || ((t) => (t < B(32) ? 0.35 : t < B(160) ? 1 : t < B(192) ? 0.25 : t < B(320) ? 1 : 0.3));
    const pulse = (t) => { const k = K.beat(t); if (k < 0) return 0; const kk = Math.floor(k), dt = (k - kk) * E.BEAT; return (kk % 4 === 0 ? 1 : 0.45) * Math.exp(-dt / 0.14) * ampOf(t); };
    K.pulse = pulse;

    // ================= kinetic type =================
    // K.say(id, k_in, k_out, lines, {slot}) — each line rises out of a mask; lines: [{t, size:'S|M|L|XL', col:'ink|acc|sub', num}]
    K.say = (id, kin, kout, lines, so = {}) => {
      const sl = SLOT[slotOf(so.slot || 'L')] || SLOT[V ? 'T' : 'L'];
      const box = document.createElement('div'); box.id = id; box.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px`; K.type.appendChild(box);
      const els = lines.map((ln, i) => {
        const fs = SIZE[ln.size || 'M'], col = ln.col === 'acc' ? C.acc : ln.col === 'sub' ? 'rgba(' + (C.ink === '#0B0B0C' ? '11,11,12' : C.ink === '#43291D' ? '67,41,29' : '255,255,255') + ',.66)' : C.ink;
        const w = document.createElement('div'); w.className = 'mw'; w.innerHTML = `<span class="mi ${ln.num ? 'num' : ''} ${ln.size === 'S' ? 'sub' : ''}" style="color:${col};font-size:${fs}px">${ln.t}</span>`;
        box.appendChild(w); return { w, inner: w.firstChild, fs, gap: ln.gap ?? (ln.size === 'S' ? 0.15 : 0.05) };
      });
      // fit width, then stack
      const maxW = sl.x1 - sl.x0; let y = 0;
      els.forEach((e) => { let fs = e.fs; while (e.inner.offsetWidth > maxW && fs > 24) { fs *= 0.94; e.inner.style.fontSize = fs + 'px'; } e.fs = fs; e.h = fs * 1.22; });
      const totalH = els.reduce((a, e, i) => a + e.h + (i ? e.fs * e.gap : 0), 0);
      let y0 = sl.va === 'top' ? sl.y0 : sl.va === 'bottom' ? sl.y1 - totalH : (sl.y0 + sl.y1) / 2 - totalH / 2;
      if (so.y != null) y0 = so.y;
      const align = so.align || (slotOf(so.slot || 'L') === 'C' ? 'center' : 'left');
      els.forEach((e, i) => {
        if (i) y += e.fs * e.gap;
        const wpx = e.inner.offsetWidth, x = align === 'center' ? (sl.x0 + sl.x1) / 2 - wpx / 2 : sl.x0;
        e.w.style.left = x + 'px'; e.w.style.top = (y0 + y) + 'px'; e.w.style.height = e.h + 'px'; y += e.h;
        const ki = kin + i * (so.stagger ?? 0.35);
        to(e.inner, B(ki), 0.62, { y: [e.h * 1.25, 0] }, 'outBackSoft'); // 1.25×: CJK glyph tops overflow the line box
        if (kout != null) to(e.inner, B(kout) + i * 0.04, 0.38, { y: -e.h * 1.25 }, 'inQuart');
        if (!so.silent) K.cue(ki + 0.05, e.fs > 150 ? 'pop_big' : 'pop', e.fs > 150 ? 0.9 : 0.6);
      });
      // pacing check: every line must stay readable for ≥ 2 beats (+0.35 per extra line)
      if (kout != null) { const need = 2 + 0.35 * (lines.length - 1); if (kout - kin < need) K.warnings.push(`say "${id}" visible ${(kout - kin).toFixed(1)} beats < ${need.toFixed(1)}`); }
      return box;
    };

    // ================= character =================
    const EXPR = ['neutral', 'happy', 'surprised', 'worried', 'dizzy', 'sleepy', 'relieved', 'determined'];
    const POSE = { idle: [[118, 98], [62, 82]], tuck: [[118, 98], [62, 82]], point: [[118, 98], [-4, -4]], wave: [[118, 98], [-35, -95]], shrug: [[195, 250], [-15, -70]], flex: [[200, 280], [-20, -100]], cheer: [[235, 250], [-55, -70]], hips: [[150, 40], [30, 140]] };
    const ARMS = { idle: [0, 0], tuck: [0, 0], point: [0, 1], wave: [0, 1], shrug: [1, 1], flex: [1, 1], cheer: [1, 1], hips: [1, 1] };
    K.char = (id, x, y, r = 110, co = {}) => {
      const f = C.bg, sw = r * 0.11;
      const P = (d) => d.replace(/(-?\d*\.?\d+)r/g, (_, n) => (+n * r).toFixed(1));
      const eye = (cx, cy, rr) => `<circle cx="${cx * r}" cy="${cy * r}" r="${rr * r}" fill="${f}"/>`;
      const ln = (d, w = 0.075) => `<path d="${P(d)}" stroke="${f}" stroke-width="${(w * r).toFixed(1)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      const FACES = {
        neutral: `<g class="eyes">${eye(-0.31, -0.15, 0.12)}${eye(0.31, -0.15, 0.12)}</g>${ln('M-0.16r 0.3r H0.16r')}`,
        happy: `${ln('M-0.43r -0.08r Q-0.31r -0.3r -0.19r -0.08r')}${ln('M0.19r -0.08r Q0.31r -0.3r 0.43r -0.08r')}${ln('M-0.22r 0.2r Q0r 0.44r 0.22r 0.2r')}`,
        surprised: `<g class="eyes">${eye(-0.31, -0.15, 0.14)}${eye(0.31, -0.15, 0.14)}</g><ellipse cx="0" cy="${0.33 * r}" rx="${0.1 * r}" ry="${0.13 * r}" fill="${f}"/>`,
        worried: `<g class="eyes">${eye(-0.31, -0.12, 0.11)}${eye(0.31, -0.12, 0.11)}</g>${ln('M-0.46r -0.36r L-0.2r -0.45r', 0.06)}${ln('M0.2r -0.45r L0.46r -0.36r', 0.06)}${ln('M-0.2r 0.34r Q-0.1r 0.24r 0r 0.33r Q0.1r 0.42r 0.2r 0.32r')}`,
        dizzy: `${ln('M-0.42r -0.26r L-0.2r -0.04r M-0.2r -0.26r L-0.42r -0.04r')}${ln('M0.2r -0.26r L0.42r -0.04r M0.42r -0.26r L0.2r -0.04r')}${ln('M-0.22r 0.32r Q-0.11r 0.22r 0r 0.32r Q0.11r 0.42r 0.22r 0.32r')}`,
        sleepy: `${ln('M-0.43r -0.12r H-0.19r')}${ln('M0.19r -0.12r H0.43r')}<circle cx="0" cy="${0.32 * r}" r="${0.065 * r}" fill="${f}"/>`,
        relieved: `${ln('M-0.43r -0.16r Q-0.31r -0.02r -0.19r -0.16r')}${ln('M0.19r -0.16r Q0.31r -0.02r 0.43r -0.16r')}${ln('M-0.16r 0.26r Q0r 0.4r 0.16r 0.26r')}`,
        determined: `<g class="eyes">${eye(-0.31, -0.12, 0.115)}${eye(0.31, -0.12, 0.115)}</g>${ln('M-0.47r -0.44r L-0.19r -0.33r', 0.07)}${ln('M0.19r -0.33r L0.47r -0.44r', 0.07)}${ln('M-0.18r 0.3r H0.18r', 0.09)}`,
      };
      const EMO = {
        sweat: `<path d="${P('M0.86r -0.82r C0.8r -0.66r 0.74r -0.58r 0.74r -0.5r a0.12r 0.12r 0 0 0 0.24r 0 C0.98r -0.58r 0.92r -0.66r 0.86r -0.82r Z')}" fill="${C.ink}" stroke="${f}" stroke-width="${0.04 * r}"/>`,
        spark: `<path d="${P('M-0.95r -1.18r L-0.88r -0.98r L-0.68r -0.91r L-0.88r -0.84r L-0.95r -0.64r L-1.02r -0.84r L-1.22r -0.91r L-1.02r -0.98r Z')}" fill="${C.acc}"/>`,
        q: `<text x="${0.78 * r}" y="${-0.82 * r}" font-size="${0.7 * r}" font-weight="900" fill="${C.acc}" font-family="Inter Display, Noto Sans CJK SC">?</text>`,
        ex: `<text x="${0.82 * r}" y="${-0.82 * r}" font-size="${0.7 * r}" font-weight="900" fill="${C.acc}" font-family="Inter Display, Noto Sans CJK SC">!</text>`,
        heart: `<path d="${P('M0.86r -0.6r C0.62r -0.76r 0.62r -1.04r 0.86r -0.98r C1.1r -1.04r 1.1r -0.76r 0.86r -0.6r Z')}" fill="${C.acc}"/>`,
      };
      K.svg.insertAdjacentHTML('beforeend', `<g id="${id}" data-bt="translate(${x} ${y})" transform="translate(${x} ${y})"><g class="ch-sq">
        <path class="arm-l" fill="none" stroke="${C.ink}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/><path class="arm-r" fill="none" stroke="${C.ink}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>
        <circle r="${r}" fill="${C.ink}"/><circle class="ch-tint" r="${r}" fill="${co.tint || C.acc}" opacity="0"/>
        ${EXPR.map((e) => `<g class="fx-${e}" opacity="${e === (co.face || 'neutral') ? 1 : 0}">${FACES[e]}</g>`).join('')}
        ${Object.keys(EMO).map((k) => `<g class="em-${k}" opacity="0">${EMO[k]}</g>`).join('')}</g></g>`);
      const g = $(id), sq = g.querySelector('.ch-sq'), armL = g.querySelector('.arm-l'), armR = g.querySelector('.arm-r');
      EXPR.forEach((n) => set(g.querySelector('.fx-' + n), -10, { opacity: n === (co.face || 'neutral') ? 1 : 0 }));
      g.querySelectorAll('[class^="em-"]').forEach((e) => set(e, -10, { opacity: 0 }));
      const tintEl = g.querySelector('.ch-tint'); set(tintEl, -10, { opacity: 0 });
      const faces = []; const poses = [{ k: -99, p: co.pose || 'idle' }]; const sqev = []; let faintK = null;
      const ch = { id, g, r, x, y };
      ch.face = (k, e) => { faces.push({ k, e }); EXPR.forEach((n) => to(g.querySelector('.fx-' + n), B(k), 0.12, { opacity: n === e ? 1 : 0 }, 'linear')); return ch; };
      ch.pose = (k, p) => { poses.push({ k, p }); poses.sort((a, b) => a.k - b.k); return ch; };
      ch.emo = (k, e, dur = 2.5) => { const el = g.querySelector('.em-' + e); to(el, B(k), 0.3, { opacity: [0, 1], y: [10, 0] }, 'outBack'); if (dur) to(el, B(k + dur), 0.25, { opacity: 0 }, 'linear'); K.cue(k, e === 'sweat' ? 'drip' : 'tick', 0.5); return ch; };
      // tint: body turns accent (to single out some figures in a group), and back
      ch.tint = (k, on = true) => { to(tintEl, B(k), 0.25, { opacity: on ? 1 : 0 }, 'linear'); if (on) K.cue(k, 'tick', 0.35); return ch; };
      ch.hop = (k) => { sqev.push({ k, type: 'hop' }); K.cue(k + 0.55, 'pop', 0.5); return ch; };
      ch.flinch = (k) => { sqev.push({ k, type: 'flinch' }); return ch; };
      ch.squash = (k) => { sqev.push({ k, type: 'land' }); return ch; };
      ch.faint = (k) => { faintK = k; sqev.push({ k: k - 0.8, type: 'pre' }, { k: k + 0.7, type: 'land' }); to(g, B(k), 0.7, { rotate: [0, -78], y: [0, r * 0.36] }, 'inBack'); ch.face(k, 'dizzy'); K.cue(k, 'whoosh_down', 0.7); K.cue(k + 0.7, 'thud', 1); return ch; };
      ch.getUp = (k) => { to(g, B(k), 0.6, { rotate: 0, y: 0 }, 'outBack'); sqev.push({ k: k + 0.55, type: 'land' }); K.cue(k + 0.5, 'pop', 0.5); return ch; };
      ch.move = (k0, k1, nx, ny) => { to(g, B(k0), B(k1) - B(k0), { x: nx - x, y: ny - y }, 'inOutCubic'); return ch; };
      const armPath = (side, a1, a2, lf = 1) => { if (lf < 0.03) return 'M0 0'; const sx = side * 0.92 * r, sy = 0.12 * r, L1 = 0.56 * r * lf, L2 = 0.5 * r * lf, d = Math.PI / 180;
        const ex = sx + Math.cos(a1 * d) * L1, ey = sy + Math.sin(a1 * d) * L1, hx = ex + Math.cos(a2 * d) * L2, hy = ey + Math.sin(a2 * d) * L2; return `M${sx.toFixed(1)} ${sy.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`; };
      E.onFrame((t) => {
        const k = K.beat(t);
        // pose blend
        let i = 0; while (i < poses.length - 1 && poses[i + 1].k <= k) i++;
        const cur = POSE[poses[i].p], prev = POSE[(poses[i - 1] || poses[i]).p], pb = i ? EZ.outBack(clamp((k - poses[i].k) / 0.6)) : 1;
        const A = [0, 1].map((s) => [0, 1].map((j) => lerp(prev[s][j], cur[s][j], pb)));
        if (poses[i].p === 'wave') A[1][1] += 22 * Math.sin(t * 9);
        if (poses[i].p === 'flex') { A[0][1] += 3 * Math.sin(t * 40); A[1][1] += 3 * Math.sin(t * 40 + 1); }
        // arms exist only while they gesture: a hanging arm reads as a leg, so it retracts into the body
        const ub = i ? EZ.outCubic(clamp((k - poses[i].k) / 0.45)) : 1, pp = (poses[i - 1] || poses[i]).p, cp = poses[i].p;
        const lf = [0, 1].map((s) => lerp((ARMS[pp] || [1, 1])[s], (ARMS[cp] || [1, 1])[s], ub));
        armL.setAttribute('d', armPath(-1, A[0][0], A[0][1], lf[0])); armR.setAttribute('d', armPath(1, A[1][0], A[1][1], lf[1]));
        // squash & stretch events + idle breathing
        let sx = 1, sy = 1, dy = 0, dx = 0;
        for (const ev of sqev) {
          const u = k - ev.k;
          if (ev.type === 'pre' && u > 0 && u < 0.8) { const s = Math.sin(Math.PI * u / 0.8); sx += 0.08 * s; sy -= 0.12 * s; }
          if (ev.type === 'land' && u > 0 && u < 1.2) { const s = Math.exp(-u * 3.2) * Math.cos(u * 9); sx += 0.14 * s; sy -= 0.18 * s; }
          if (ev.type === 'flinch' && u > 0 && u < 1) dx += r * 0.06 * Math.exp(-u * 5) * Math.sin(u * 30);
          if (ev.type === 'hop' && u > 0 && u < 1.1) { const h = u < 0.25 ? -Math.sin(u / 0.25 * Math.PI) * 0.1 : u < 0.85 ? Math.sin((u - 0.25) / 0.6 * Math.PI) : 0; dy -= r * 0.5 * Math.max(0, h); if (u < 0.25) { sx += 0.1 * Math.sin(u / 0.25 * Math.PI); sy -= 0.14 * Math.sin(u / 0.25 * Math.PI); } if (u > 0.85) { const s = Math.sin((u - 0.85) / 0.25 * Math.PI); sx += 0.12 * s; sy -= 0.16 * s; } }
        }
        const br = 0.018 * Math.sin(t * 2 * Math.PI / 2.2) + 0.025 * pulse(t);
        sq.setAttribute('transform', `translate(${dx.toFixed(2)} ${(dy + r).toFixed(2)}) scale(${(sx * (1 + br)).toFixed(4)},${(sy * (1 - br)).toFixed(4)}) translate(0 ${-r})`);
        // blink (dot-eyed faces only)
        const bl = (t % 3.3) < 0.12 && (faintK == null || k < faintK) ? 0.12 : 1;
        g.querySelectorAll('.eyes').forEach((e) => e.setAttribute('transform', `scale(1 ${bl})`));
      });
      return ch;
    };

    // ================= transitions (fx canvas, screen space) =================
    const FX = [];
    K.tr = {
      // iris: circle closes onto / opens from a world point, in the episode's dark tone
      iris: (k0, k1, pt, mode = 'close', col = C.dark, top = false) => { FX.push({ type: 'iris', k0, k1, pt, mode, col, top }); K.cue(k0, mode === 'close' ? 'whoosh_down' : 'whoosh_up', 0.6); },
      hold: (k0, k1, col = C.dark) => FX.push({ type: 'hold', k0, k1, col }),
      // dot: accent dot grows from a world point until it covers the screen
      dot: (k0, k1, pt, col = C.acc) => { FX.push({ type: 'dot', k0, k1, pt, col, top: true }); K.cue(k0, 'whoosh_up', 0.6); K.cue(k1 - 0.15, 'pop_big', 0.6); },
      // wipe: a colour panel slides across (cover), then off (reveal)
      wipe: (k0, k1, col = C.acc, dir = 1) => { FX.push({ type: 'wipe', k0, k1, col, dir, top: true }); K.cue(k0, 'swish', 0.7); },
      // morph (match cut): world element A flies into element B's place, shrinking to its size; A fades as B appears
      morph: (k0, k1, a, b) => {
        const A = $(a), Bb = $(b);
        const wbox = (el) => { const bb = el.getBBox(), m = el.getCTM(); const P = (x, y) => { const q = K.svg.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(m); }; const p1 = P(bb.x, bb.y), p2 = P(bb.x + bb.width, bb.y + bb.height); return { x: Math.min(p1.x, p2.x), y: Math.min(p1.y, p2.y), w: Math.abs(p2.x - p1.x), h: Math.abs(p2.y - p1.y) }; };
        const wa = wbox(A), wb = wbox(Bb), la = A.getBBox();
        const s = Math.max(0.03, Math.min(wb.w / wa.w || 1, wb.h / wa.h || 1));
        const lax = la.x + la.width / 2, lay = la.y + la.height / 2;
        const dx = (wb.x + wb.w / 2) - (wa.x + wa.w / 2), dy = (wb.y + wb.h / 2) - (wa.y + wa.h / 2);
        const bt = A.dataset.bt || A.getAttribute('transform') || '';
        // move A's children into a wrapper (keeps the same nodes, so animations already set on them keep working)
        const wrap = document.createElementNS('http://www.w3.org/2000/svg', 'g'); wrap.setAttribute('transform', `translate(${-lax} ${-lay})`);
        while (A.firstChild) wrap.appendChild(A.firstChild); A.appendChild(wrap);
        E.base(A, `${bt} translate(${lax} ${lay})`);
        to(A, B(k0), B(k1) - B(k0), { x: [0, dx], y: [0, dy], scale: [1, s] }, 'inOutCubic');
        to(A, B(k1) - 0.12, 0.15, { opacity: 0 }, 'linear'); set(Bb, 0, { opacity: 0 }); to(Bb, B(k1) - 0.12, 0.15, { opacity: [0, 1] }, 'linear');
        K.cue(k0, 'swish', 0.6);
      },
    };
    const drawFX = (t) => {
      fxL.clearRect(0, 0, W, H); fxT.clearRect(0, 0, W, H);
      const k = K.beat(t);
      for (const e of FX) {
        const fx = e.top ? fxT : fxL;
        if (k < e.k0 || (e.type !== 'dot' && k > e.k1 + 0.01) || (e.type === 'dot' && e.until != null && k > e.until)) continue;
        const p = clamp((k - e.k0) / (e.k1 - e.k0));
        if (e.type === 'hold') { fx.fillStyle = e.col; fx.fillRect(0, 0, W, H); }
        if (e.type === 'iris') {
          const c = typeof e.pt === 'function' ? e.pt(t) : e.pt.length === 3 ? e.pt : K.toScreen(t, e.pt[0], e.pt[1]);
          const rmax = Math.hypot(W, H), rad = e.mode === 'close' ? lerp(rmax, 0, EZ.inCubic(p)) : lerp(0, rmax, EZ.outCubic(p));
          fx.fillStyle = e.col; fx.fillRect(0, 0, W, H);
          if (rad > 0) { fx.globalCompositeOperation = 'destination-out'; fx.beginPath(); fx.arc(c[0], c[1], rad, 0, 6.2832); fx.fill(); fx.globalCompositeOperation = 'source-over'; }
        }
        if (e.type === 'dot') {
          if (k > e.k1 + (e.hold ?? 0.6)) continue;
          const c = typeof e.pt === 'function' ? e.pt(t) : K.toScreen(t, e.pt[0], e.pt[1]);
          fx.fillStyle = e.col; fx.beginPath(); fx.arc(c[0], c[1], lerp(18, Math.hypot(W, H), EZ.inCubic(p)), 0, 6.2832); fx.fill();
        }
        if (e.type === 'wipe') {
          const span = W + H; const u = EZ.inOutCubic(p) * 2; // 0..1 cover, 1..2 reveal
          fx.fillStyle = e.col; fx.save(); fx.translate(W / 2, H / 2); fx.rotate(-0.2 * e.dir);
          if (u < 1) fx.fillRect(-span, -span, span * u * 2, span * 2); else fx.fillRect(-span + span * 2 * (u - 1), -span, span * 2, span * 2);
          fx.restore();
        }
      }
    };
    K.fxHold = (e, beats) => { e.hold = beats; };

    // ================= HUD: small in-video corner mark (never on covers / share / end frames) + chapter marker =================
    const markPos = V ? [SAFE.x0, SAFE.y0 - 64] : [W - 96, 56];
    K.hud.insertAdjacentHTML('beforeend', `<div class="mark" id="hudmark" style="${V ? `left:${markPos[0]}px` : `right:96px`};top:${markPos[1]}px${o.mark === false ? ';color:transparent' : ''}"><i${o.mark === false ? ' style="opacity:0"' : ''}></i>${K.name}</div>`);
    K.chapter = (k, n, total, title) => {
      const id = 'chap' + n, pos = V ? (o.vo ? `right:${W - SAFE.x1}px;top:${SAFE.y0 - 70}px` : `left:${SAFE.x0}px;top:${SAFE.y1 - 40}px`) : `left:${SAFE.x0}px;top:${SAFE.y1 + 18}px`;
      K.hud.insertAdjacentHTML('beforeend', `<div class="chap" id="${id}" style="${pos}"><span class="n">${String(n).padStart(2, '0')}</span><span class="of">/ ${String(total).padStart(2, '0')}</span><span>${title}</span></div>`);
      const el = $(id); set(el, 0, { opacity: 0 }); to(el, B(k), 0.4, { opacity: [0, 1], x: [-16, 0] }, 'outCubic'); to(el, B(k + 6), 0.5, { opacity: 0 }, 'linear');
      K.cue(k, 'tick', 0.5);
    };

    // ================= share frame = the cover layout, moving =================
    // K.share(k0, k1, {hook, unit, line, motif(g, box)}) — full-screen cover-style frame meant to be screenshotted
    K.share = (k0, k1, so) => {
      lintCTA('share frame', so.hook || '', so.unit || '', so.line || '');
      const sh = $('share'); let hs = V ? 190 : 230; const ls = V ? 64 : 72;
      const box = V ? [64, 900, 900, 1360] : [W * 0.53, 200, W - 96, 880];
      const maxW = V ? 836 : box[0] - 96 - 50;
      sh.insertAdjacentHTML('beforeend', `<div id="shr" style="position:absolute;inset:0;background:${C.bg}">
        <canvas id="shm" width="${W}" height="${H}" style="position:absolute;inset:0"></canvas>
        <div class="mw" id="shh" style="left:${V ? 64 : 96}px"><span class="mi" style="letter-spacing:-0.04em">${so.hook}${so.unit ? `<span class="u" style="margin-left:10px">${so.unit}</span>` : ''}</span></div>
        <div class="mw" id="shl" style="left:${V ? 64 : 96}px"><span class="mi" style="line-height:1.2">${so.line}</span></div></div>`);
      const hh = $('shh').firstChild, ll = $('shl').firstChild;
      const fitH = () => { hh.style.fontSize = hs + 'px'; const u = hh.querySelector('.u'); if (u) u.style.fontSize = hs * 0.4 + 'px'; };
      fitH(); while (hh.offsetWidth > maxW && hs > 80) { hs *= 0.95; fitH(); }
      let lsz = ls; ll.style.fontSize = lsz + 'px'; while (ll.offsetWidth > maxW && lsz > 36) { lsz *= 0.95; ll.style.fontSize = lsz + 'px'; }
      const blockH = hs * 1.22 + 24 + ll.offsetHeight;
      const top = V ? 330 : 540 - blockH / 2;
      $('shh').style.top = top + 'px'; $('shh').style.height = hs * 1.22 + 'px';
      $('shl').style.top = (top + hs * 1.22 + 24) + 'px'; $('shl').style.height = ll.offsetHeight + 8 + 'px';
      const g2 = $('shm').getContext('2d'); g2.lineCap = 'round'; g2.lineJoin = 'round';
      if (so.motif) so.motif(g2, box, C);
      const shr = $('shr'); set(shr, 0, { opacity: 0 }); set(shr, B(k0), { opacity: 1 }); to(shr, B(k1), 0.3, { opacity: 0 }, 'linear');
      to(hh, B(k0) + 0.15, 0.6, { y: [hs * 1.22, 0] }, 'outBackSoft');
      to(ll, B(k0) + 0.4, 0.6, { y: [ll.offsetHeight + 8, 0] }, 'outBackSoft');
      to($('shm'), B(k0) + 0.3, 0.6, { opacity: [0, 1] }, 'linear');
      to($('hudmark'), B(k0), 0.1, { opacity: 0 }, 'linear'); to($('hudmark'), B(k1), 0.3, { opacity: 1 }, 'linear');
      K.cue(k0 + 0.2, 'pop_big', 0.8);
      if (k1 - k0 < 6) K.warnings.push(`share frame holds ${(k1 - k0).toFixed(1)} beats < 6 (give the screenshot time)`);
    };

    // ================= end card (fixed every episode) =================
    // the wordmark dot opens the end card: iris out of the HUD dot
    // Covers and cover-style frames (share, end) carry content only: no account name, no 评论/关注/点赞 prompts.
    const NO_CTA = /评论区|留言|关注我|关注看|点赞|收藏|转发|转给|一键三连|三连|私信|下期见|话个明白|造个明白|拍个明白|人机在画了/;
    const lintCTA = (where, ...txt) => { const hit = txt.join(' ').match(NO_CTA); if (hit) K.warnings.push(`${where}: "${hit[0]}" — no account name / induced interaction on cover-style frames (put them in 简介 / 置顶评论)`); };
    const EY = V ? { ch: 660, line: 900, src: 1150 } : { ch: 390, line: 610, src: 820 };
    K.end = (k0, eo = {}) => {
      lintCTA('end card', eo.line || '');
      const en = $('end'), cr = V ? 104 : 112, f = C.bg;
      const extra = [eo.question, eo.next].filter(Boolean).join('<br>');
      en.insertAdjacentHTML('beforeend', `<div id="endc" style="position:absolute;inset:0;background:${C.bg}">
        <svg id="endch" style="position:absolute;left:${W / 2 - 220}px;top:${EY.ch - 220}px;overflow:visible" width="440" height="440" viewBox="-220 -220 440 440">
          <g id="endbob"><g id="endarm"><path d="M${0.9 * cr} ${0.1 * cr} L${1.32 * cr} ${-0.42 * cr} L${1.28 * cr} ${-0.98 * cr}" fill="none" stroke="${C.ink}" stroke-width="${0.11 * cr}" stroke-linecap="round" stroke-linejoin="round"/></g>
          <circle r="${cr}" fill="${C.ink}"/>
          <path d="M${-0.43 * cr} ${-0.08 * cr} Q${-0.31 * cr} ${-0.3 * cr} ${-0.19 * cr} ${-0.08 * cr} M${0.19 * cr} ${-0.08 * cr} Q${0.31 * cr} ${-0.3 * cr} ${0.43 * cr} ${-0.08 * cr} M${-0.22 * cr} ${0.2 * cr} Q0 ${0.44 * cr} ${0.22 * cr} ${0.2 * cr}" fill="none" stroke="${f}" stroke-width="${0.075 * cr}" stroke-linecap="round"/></g></svg>
        <div id="enl" style="position:absolute;left:${V ? 64 : 160}px;width:${V ? 836 : 1600}px;top:${EY.line}px;text-align:center;font-size:${V ? 56 : 60}px;font-weight:900;line-height:1.3">${eo.line || ''}</div>
        <div id="enq" style="position:absolute;left:${V ? 64 : 160}px;width:${V ? 836 : 1600}px;top:${EY.line + (V ? 90 : 86)}px;text-align:center;font-size:${V ? 36 : 38}px;font-weight:700;line-height:1.35;opacity:.92">${extra}</div>
        <div class="src" id="enr" style="left:${V ? 64 : 160}px;top:${EY.src}px;white-space:normal;width:${V ? 836 : 1600}px;line-height:1.7;text-align:center">${eo.sources || ''}</div></div>`);
      const enl = $('enl'); enl.style.whiteSpace = 'nowrap'; enl.style.width = 'auto'; let es = V ? 56 : 60;
      while (enl.offsetWidth > (V ? 836 : 1600) && es > 44) { es *= 0.96; enl.style.fontSize = es + 'px'; }
      if (enl.offsetWidth > (V ? 836 : 1600)) { enl.style.whiteSpace = 'normal'; enl.style.textWrap = 'balance'; }
      enl.style.width = (V ? 836 : 1600) + 'px';
      const arm = $('endarm'), bob = $('endbob');
      E.onFrame((t) => { const k = K.beat(t); if (k < k0) return; arm.setAttribute('transform', `rotate(${(16 * Math.sin(t * 8)).toFixed(2)} ${0.9 * cr} ${0.1 * cr})`); bob.setAttribute('transform', `translate(0 ${(-6 * Math.abs(Math.sin(t * 4))).toFixed(2)})`); });
      const endc = $('endc'); set(endc, 0, { opacity: 0 }); set(endc, B(k0 + 1), { opacity: 1 });
      to($('endch'), B(k0 + 1), 0.7, { scale: [0.2, 1] }, 'outBackSoft');
      to($('enl'), B(k0 + 1.6), 0.5, { opacity: [0, 1], y: [16, 0] }, 'outCubic');
      to($('enr'), B(k0 + 2.4), 0.5, { opacity: [0, 0.62], y: [16, 0] }, 'outCubic');
      // iris closes onto the HUD dot, then opens out of the character: the dot becomes the character
      const dotScreen = () => { const r = $('hudmark').getBoundingClientRect(), s = document.getElementById('stage').getBoundingClientRect(); return [r.left - s.left + 5.5, r.top - s.top + r.height / 2, 1]; };
      FX.push({ type: 'iris', k0, k1: k0 + 1, pt: dotScreen(), mode: 'close', col: C.acc, top: true });
      FX.push({ type: 'iris', k0: k0 + 1, k1: k0 + 2.2, pt: [W / 2, EY.ch, 1], mode: 'open', col: C.acc, top: true });
      to($('hudmark'), B(k0 + 1), 0.2, { opacity: 0 }, 'linear');
      K.cue(k0, 'whoosh_down', 0.6); K.cue(k0 + 1, 'whoosh_up', 0.6); K.cue(k0 + 1.1, 'pop_big', 0.7);
      to($('shade'), (o.dur || 184) - 1.8, 1.7, { opacity: [0, 1] }, 'inOutSine');
    };

    // ================= frame loop =================
    const world = $('world');
    E.onFrame((t) => {
      const c = camAt(t), p = pulse(t);
      world.style.transform = `translate(${W / 2}px,${H / 2}px) scale(${c.s.toFixed(4)}) translate(${(-c.cx).toFixed(2)}px,${(-c.cy).toFixed(2)}px)`;
      bgc.fillStyle = C.bg; bgc.fillRect(0, 0, W, H);
      const c0 = cams[0] || c;
      for (const s of SH) {
        const rr = s.r * R * (1 + (s.pulse ? 0.025 * p : 0)), wrap = (v, L) => { const sp = L + 2 * s.r * R * 1.03; return ((v + s.r * R * 1.03) % sp + sp) % sp - s.r * R * 1.03; };
        // parallax with wrap-around: on long camera journeys the shapes leave one edge and come back on the other (never mid-screen)
        const x = wrap(s.u * W - (c.cx - c0.cx) * c.s * s.par, W), y = wrap(s.v * H - (c.cy - c0.cy) * c.s * s.par, H);
        bgc.beginPath(); bgc.arc(x, y, rr, 0, 6.2832);
        if (s.ring) { bgc.strokeStyle = C[s.f]; bgc.lineWidth = s.ring * R; bgc.stroke(); } else { bgc.fillStyle = C[s.f]; bgc.fill(); }
      }
      drawFX(t);
    });

    // ================= safe-area guides (?guides=1) =================
    if (Q.get('guides') === '1') {
      const gd = $('guides').getContext('2d'); gd.fillStyle = 'rgba(255,0,80,.22)';
      gd.fillRect(0, 0, W, SAFE.y0); gd.fillRect(0, SAFE.y1, W, H - SAFE.y1); gd.fillRect(0, 0, SAFE.x0, H); gd.fillRect(SAFE.x1, 0, W - SAFE.x1, H);
      gd.strokeStyle = 'rgba(255,0,80,.9)'; gd.lineWidth = 3; gd.strokeRect(SAFE.x0, SAFE.y0, SAFE.x1 - SAFE.x0, SAFE.y1 - SAFE.y0);
    }
    // ================= v2: seconds-based timing, subtitles, AI voice badge, pacing =================
    // K.vo(i) → {s,e,text}; K.S(i,d) / K.E(i,d) → {s: seconds} at sentence i start / end (+d s); K.k(sec) → beat number.
    // Every timing argument (k) of cam/cut/say/chapter/share/end/tr/cue/char methods also accepts {s: seconds}.
    K.k = (sec) => (sec - E.BEAT0) / E.BEAT;
    K.vo = (i) => { const x = VO && VO.sentences[i]; if (!x) throw new Error('K.vo: no sentence ' + i); return x; };
    K.S = (i, d = 0) => ({ s: +(K.vo(i).s + d).toFixed(3) });
    K.E = (i, d = 0) => ({ s: +(K.vo(i).e + d).toFixed(3) });
    const isSec = (v) => v && typeof v === 'object' && !Array.isArray(v) && typeof v.s === 'number' && Object.keys(v).length === 1;
    const kv = (v) => (isSec(v) ? K.k(v.s) : v);
    const wrap = (obj, names) => { for (const n of names) { const f = obj[n]; if (typeof f === 'function') obj[n] = (...a) => f(...a.map(kv)); } };
    const shots = [];
    const camRaw = K.cam; K.cam = (...a) => { a = a.map(kv); shots.push(a[0]); return camRaw(...a); };
    const cutRaw = K.cut; K.cut = (...a) => { a = a.map(kv); return cutRaw(...a); };
    const sayRaw = K.say; K.say = (id, kin, kout, ...rest) => { kin = kv(kin); kout = kv(kout); if (VO && (kout - kin) * E.BEAT < 2.95) K.warnings.push(`say ${id}: on screen ${((kout - kin) * E.BEAT).toFixed(1)} s < 3 s`); return sayRaw(id, kin, kout, ...rest); };
    wrap(K, ['chapter', 'cue', 'fxHold']); wrap(K.tr, ['iris', 'hold', 'dot', 'wipe', 'morph']);
    const shareRaw = K.share, endRaw = K.end, noSub = [];
    K.share = (k0, k1, so) => { k0 = kv(k0); k1 = kv(k1); noSub.push([B(k0), B(k1) + 0.3]); if (VO && (k1 - k0) * E.BEAT < 4) K.warnings.push(`share frame holds ${((k1 - k0) * E.BEAT).toFixed(1)} s < 4 s`); return shareRaw(k0, k1, so); };
    K.end = (k0, eo) => { k0 = kv(k0); noSub.push([B(k0) + 0.6, 1e9]); return endRaw(k0, eo); };
    const charRaw = K.char; K.char = (...a) => { const ch = charRaw(...a); wrap(ch, ['face', 'pose', 'emo', 'tint', 'hop', 'flinch', 'squash', 'faint', 'getUp', 'move', 'say']); return ch; };
    K.shot = (k) => shots.push(kv(k)); // mark a scene change that is not a camera move (e.g. a big reveal in place)

    if (VO) {
      // subtitles: ≤16 chars per cue, ≤9 chars/s, ink on the episode colour, numbers in the accent
      const subs = []; for (const x of VO.sentences) for (const c of x.subs || []) subs.push(c);
      const cx = V ? (SAFE.x0 + SAFE.x1) / 2 : W / 2;
      const subBg = C.ink === '#FFFFFF' || C.ink === '#F4F4F2' ? 'rgba(0,0,0,.42)' : 'rgba(255,255,255,.58)';
      const subStroke = C.ink === '#FFFFFF' || C.ink === '#F4F4F2' ? 'rgba(0,0,0,.85)' : 'rgba(255,255,255,.9)';
      K.hud.insertAdjacentHTML('beforeend', `<div id="subs" style="position:absolute;left:${cx - 520}px;width:1040px;top:${SUBY.y0}px;height:${SUBY.y1 - SUBY.y0}px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:${SUBY.fs}px;line-height:1.25;letter-spacing:.01em;color:${C.ink};text-shadow:0 0 3px ${subStroke},0 1px 0 ${subStroke};"><span id="subs-in" style="display:inline-block;max-width:100%;padding:6px 16px;border-radius:12px;background:${subBg}"></span></div>`);
      const subEl = $('subs'); let last = null;
      const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
      const fmt = (t) => esc(t).replace(/(\d[\d.,]*\s*(%|％)?)/g, `<span style="color:${C.acc};font-family:'Inter Display','Inter',sans-serif;font-weight:800">$1</span>`);
      for (const c of subs) {
        const n = c.t.replace(/\s/g, '').length, d = c.e - c.s;
        if (n > 16) K.warnings.push(`subtitle over 16 chars: "${c.t}"`);
        if (d > 0 && n / d > 9.05) K.warnings.push(`subtitle ${(n / d).toFixed(1)} chars/s > 9: "${c.t}"`);
      }
      E.onFrame((t) => {
        let cur = null;
        for (let i = 0; i < subs.length; i++) { const c = subs[i], nx = subs[i + 1]; const until = nx && nx.s - c.e < 0.35 ? nx.s : c.e + 0.12; if (t >= c.s - 0.04 && t < until) { cur = c; break; } }
        if (cur && noSub.some(([a, b]) => t >= a && t < b)) cur = null;
        if (cur !== last) { const inner = document.getElementById('subs-in'); if (inner) inner.innerHTML = cur ? fmt(cur.t) : ''; last = cur; }
      });
    }
    if (o.aiVoice) {
      // 「AI 配音」 for the first 5 s, small, never over content
      const pos = V ? `right:${W - SAFE.x1}px;top:${SAFE.y0 - 64}px` : `left:96px;top:56px`;
      K.hud.insertAdjacentHTML('beforeend', `<div class="mark" id="aiv" style="${pos};font-size:22px;opacity:.7">AI 配音</div>`);
      const el = $('aiv'); set(el, 0, { opacity: 0.7 }); to(el, 5, 0.4, { opacity: 0 }, 'linear');
    }
    const doneRaw = () => {
      if (VO) {
        const ts = [...new Set(shots.map((k) => +B(k).toFixed(2)))].sort((a, b) => a - b);
        for (let i = 1; i < ts.length; i++) if (ts[i] - ts[i - 1] < 2.95) K.warnings.push(`shot at ${ts[i - 1].toFixed(1)} s holds ${(ts[i] - ts[i - 1]).toFixed(1)} s < 3 s`);
        const endAt = VO.dur; const tail = (o.dur || 0) - endAt;
        if (tail < 2) K.warnings.push(`dur ${o.dur} leaves ${tail.toFixed(1)} s after the narration (shorts want 2–4 s, landscape 5–8 s)`);
      }
    };
    K.done = () => { doneRaw(); window.SFX_CUES = K.cues.sort((a, b) => a.t - b.t); if (K.warnings.length) console.warn('PACING:\n' + K.warnings.join('\n')); window.KIT_WARNINGS = K.warnings; };
    return K;
  };
})();
