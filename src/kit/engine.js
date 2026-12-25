// Deterministic, seekable animation engine. render(t) fully defines the frame at time t.
(function () {
  const E = (window.E = {});
  const BEAT0 = 0.390, BEAT = 0.5319;
  E.B = (k) => BEAT0 + BEAT * k;
  E.BEAT = BEAT; E.BEAT0 = BEAT0;

  E.ease = {
    linear: (t) => t,
    outCubic: (t) => 1 - Math.pow(1 - t, 3),
    inCubic: (t) => t * t * t,
    inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    outQuart: (t) => 1 - Math.pow(1 - t, 4),
    outQuint: (t) => 1 - Math.pow(1 - t, 5),
    outExpo: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    inOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
    inOutQuart: (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2),
    outBack: (t) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    outBackSoft: (t) => { const c1 = 0.8, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    inQuad: (t) => t * t,
    inBack: (t) => { const c1 = 1.4, c3 = c1 + 1; return c3 * t * t * t - c1 * t * t; },
  };

  const DEF = { opacity: 1, x: 0, y: 0, scale: 1, sx: 1, sy: 1, rotate: 0, blur: 0, draw: 1, reveal: 1, revealY: 1, glow: 0, bright: 1 };
  const tracks = new Map();
  E.tracks = tracks;

  function track(el) {
    let tr = tracks.get(el);
    if (!tr) { tr = { el, segs: {}, bt: el.dataset.bt || '' }; tracks.set(el, tr); }
    return tr;
  }
  function valueAt(tr, prop, t) {
    const segs = tr.segs[prop];
    if (!segs || !segs.length) return DEF[prop];
    if (t < segs[0].t0) return segs[0].from;
    let s = segs[0];
    for (let i = 0; i < segs.length; i++) { if (segs[i].t0 <= t) s = segs[i]; else break; }
    if (t >= s.t0 + s.d) return s.to;
    const p = s.d <= 0 ? 1 : s.ease((t - s.t0) / s.d);
    return s.from + (s.to - s.from) * p;
  }
  // E.to(el, t0, dur, {prop: [from,to] | to}, ease)
  E.to = function (el, t0, d, props, ease) {
    if (!el) return;
    if (Array.isArray(el) || el instanceof NodeList) { Array.from(el).forEach((e) => E.to(e, t0, d, props, ease)); return; }
    const tr = track(el);
    const ez = typeof ease === 'function' ? ease : E.ease[ease || 'outCubic'];
    for (const k in props) {
      let v = props[k], from, to;
      if (Array.isArray(v)) { from = v[0]; to = v[1]; }
      else { from = valueAt(tr, k, t0); to = v; }
      (tr.segs[k] = tr.segs[k] || []).push({ t0, d, from, to, ease: ez });
      tr.segs[k].sort((a, b) => a.t0 - b.t0);
    }
  };
  E.set = (el, t, props) => E.to(el, t, 0, props, 'linear');
  E.base = (el, bt) => { track(el).bt = bt; };

  function apply(tr, t) {
    const el = tr.el, v = {};
    for (const k in tr.segs) v[k] = valueAt(tr, k, t);
    const g = (k) => (k in v ? v[k] : DEF[k]);
    const op = g('opacity');
    el.style.opacity = op;
    el.style.visibility = op <= 0.002 ? 'hidden' : '';
    if (op <= 0.002) return;
    const x = g('x'), y = g('y'), s = g('scale'), sx = g('sx') * s, sy = g('sy') * s, r = g('rotate');
    let tf = tr.bt;
    if (x || y) tf += ` translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`;
    if (r) tf += ` rotate(${r.toFixed(3)}deg)`;
    if (sx !== 1 || sy !== 1) tf += ` scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
    if (el instanceof SVGElement && !(el instanceof SVGSVGElement)) el.setAttribute('transform', svgTf(tf));
    else el.style.transform = tf;
    const b = g('blur'), br = g('bright');
    let f = '';
    if (b > 0.05) f += `blur(${b.toFixed(2)}px) `;
    if (br !== 1) f += `brightness(${br.toFixed(3)})`;
    el.style.filter = f;
    if ('draw' in v) { el.style.strokeDasharray = '1 1'; el.style.strokeDashoffset = (1 - v.draw).toFixed(4); }
    if ('reveal' in v) el.style.clipPath = v.reveal >= 1 ? '' : `inset(-20% ${((1 - v.reveal) * 100).toFixed(2)}% -20% -2%)`;
    if ('revealY' in v) el.style.clipPath = v.revealY >= 1 ? '' : `inset(0 -5% ${((1 - v.revealY) * 100).toFixed(2)}% -5%)`;
  }
  function svgTf(tf) {
    // convert css transform subset to svg attribute (translate/rotate/scale only)
    return tf.replace(/px/g, '').replace(/deg/g, '').trim();
  }

  // ---- scenes ----
  const scenes = [];
  E.scenes = scenes;
  E.updaters = [];
  E.scene = function (t0, t1, html, cls) {
    const root = document.createElement('div');
    root.className = 'scene ' + (cls || '');
    root.innerHTML = html;
    (document.getElementById('cam') || document.getElementById('stage')).appendChild(root);
    const sc = { t0, t1, root, q: (s) => root.querySelector(s), qa: (s) => Array.from(root.querySelectorAll(s)), up: [] };
    sc.update = (fn) => sc.up.push(fn);
    scenes.push(sc);
    return sc;
  };
  E.onFrame = (fn) => E.updaters.push(fn);

  // ---- text splitting ----
  E.split = function (el) {
    const out = [];
    (function walk(node) {
      Array.from(node.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const ch of Array.from(c.textContent)) {
            if (ch === '\n') continue;
            const sp = document.createElement('span');
            sp.className = 'ch';
            sp.textContent = ch === ' ' ? ' ' : ch;
            frag.appendChild(sp); out.push(sp);
          }
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== 'BR' && !c.classList.contains('nosplit')) walk(c);
        else if (c.nodeType === 1 && c.classList.contains('nosplit')) out.push(c);
      });
    })(el);
    return out;
  };
  // character reveal
  E.chars = function (el, t0, o = {}) {
    const spans = E.split(el);
    const st = o.stagger ?? 0.035, d = o.dur ?? 0.7, dy = o.y ?? 26, bl = o.blur ?? 10;
    spans.forEach((s, i) => E.to(s, t0 + i * st, d, { opacity: [0, 1], y: [dy, 0], blur: [bl, 0], ...(o.scale ? { scale: [o.scale, 1] } : {}) }, o.ease || 'outCubic'));
    return spans;
  };
  // common entrances
  E.inUp = (el, t, d = 0.8, dy = 40, bl = 10) => E.to(el, t, d, { opacity: [0, 1], y: [dy, 0], blur: [bl, 0] }, 'outCubic');
  E.inFade = (el, t, d = 0.8) => E.to(el, t, d, { opacity: [0, 1] }, 'inOutSine');
  E.pop = (el, t, d = 0.6, s0 = 0.6) => E.to(el, t, d, { opacity: [0, 1], scale: [s0, 1] }, 'outBack');
  E.out = (el, t, d = 0.5, dy = -30) => E.to(el, t, d, { opacity: 0, y: dy, blur: 8 }, 'inCubic');
  E.exitScene = (sc, d = 0.55) => E.to(sc.root, sc.t1 - d, d, { opacity: [1, 0], y: [0, -36], blur: [0, 10] }, 'inCubic');

  // seeded rng
  E.rng = function (seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };

  E.render = function (t) {
    for (const sc of scenes) {
      const on = t >= sc.t0 - 0.02 && t < sc.t1 + 0.02;
      sc.root.style.display = on ? '' : 'none';
    }
    for (const tr of tracks.values()) {
      // skip elements inside hidden scenes
      if (tr.sc === undefined) tr.sc = tr.el.closest ? tr.el.closest('.scene') : null;
      if (tr.sc && tr.sc.style.display === 'none') continue;
      apply(tr, t);
    }
    for (const sc of scenes) if (sc.root.style.display !== 'none') sc.up.forEach((f) => f(t));
    E.updaters.forEach((f) => f(t));
  };
})();
// kit additions
E.ease.inQuart = (t) => t * t * t * t;
E.ease.outBackSoft = E.ease.outBackSoft || ((t) => { const c1 = 0.8, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); });
