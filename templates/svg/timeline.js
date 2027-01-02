// 不限句数：场景由 scenes.json 驱动，句号从 0 起，对应 K.vo(i)。
window.buildAll = function () {
  const B = window.BUILD || {};
  const V = window.VO;
  const spec = window.SCENES || {};
  if (!V || !V.sentences || !V.sentences.length) throw new Error('逐字稿配音为空');
  const scenes = spec.scenes || [];
  if (!scenes.length) throw new Error('scenes.json 没有 scenes');
  const n = V.sentences.length;
  let expect = 0;
  for (const sc of scenes) {
    if (sc.start_line !== expect) throw new Error('场景必须连续覆盖每一句，从 0 起');
    if (sc.end_line < sc.start_line || sc.end_line >= n) throw new Error('场景句号越界：' + sc.id);
    expect = sc.end_line + 1;
  }
  if (expect !== n) throw new Error('场景没有覆盖全部 ' + n + ' 句');

  const dur = B.dur || V.dur + 6;
  const pal = spec.pal || B.pal || 'pine';
  const K = KIT.init({ pal, name: spec.name || B.name || '话个明白', dur, vo: V, amp: (t) => (t < 8 ? 0.18 : 0.28) });
  const { C, $ } = K;
  const ink = C.ink, acc = C.acc, bg = C.bg;
  const sec = (t) => ({ s: t });
  const at = (i, d = 0) => K.vo(i).s + d;
  const p = (d, col = ink, w = 10, f = 'none') =>
    '<path d="' + d + '" fill="' + f + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const t = (x, y, txt, fs = 50, col = ink) =>
    '<text x="' + x + '" y="' + y + '" font-size="' + fs + '" font-family="Noto Sans CJK SC" font-weight="900" fill="' + col + '" text-anchor="middle">' + txt + '</text>';
  const g = (id, x, y, h) =>
    '<g id="' + id + '" data-bt="translate(' + x + ' ' + y + ')" transform="translate(' + x + ' ' + y + ')">' + h + '</g>';

  const chapters = [];
  scenes.forEach((sc) => {
    if (sc.chapter && !chapters.includes(sc.chapter)) chapters.push(sc.chapter);
  });

  const roots = [];
  scenes.forEach((sc, nsc) => {
    const i = sc.start_line, j = sc.end_line;
    const start = nsc === 0 ? 0 : at(i);
    const stop = nsc === scenes.length - 1 ? V.dur : at(j + 1);
    const ox = nsc * 1520 + 1300;
    const id = 'sc_' + sc.id;
    K.svg.insertAdjacentHTML('beforeend', g(id, ox, 0, ''));
    const root = $(id);
    roots.push(root);
    E.set(root, -10, { opacity: 0 });
    // 先让上一场退干净，再显示本场，避免新旧标题叠在一起
    if (nsc > 0) E.set(roots[nsc - 1], start - 0.04, { opacity: 0 });
    E.set(root, start, { opacity: 1 });
    E.set(root, stop, { opacity: 0 });
    const chapIdx = sc.chapter ? chapters.indexOf(sc.chapter) + 1 : 0;
    if (chapIdx && (nsc === 0 || scenes[nsc - 1].chapter !== sc.chapter)) {
      K.chapter(sec(start), chapIdx, chapters.length, sc.chapter);
    }
    K.cut(sec(start), [ox, 35, ox + 960, 760], 'right');
    K.shot(sec(start));
    const head = (V.sentences[i] && V.sentences[i].text) || sc.visual || sc.id;
    const label = String(head).slice(0, 12);
    root.insertAdjacentHTML('beforeend', g(id + '_card', 480, 280,
      p('M-220 -90 H220 V90 H-220 Z', ink, 10, bg) + t(0, 16, label, label.length > 8 ? 36 : 48, acc)));
    const card = $(id + '_card');
    E.set(card, -10, { opacity: 0 });
    E.to(card, start + 0.05, 0.42, { opacity: [0, 1], scale: [0.7, 1] }, 'outBack');
    E.set(card, stop, { opacity: 0 });
    if (sc.layout === 'hook') {
      K.char(id + '_hero', ox + 220, 520, 90, { face: 'surprised' });
    }
    for (let k = i; k <= j; k++) {
      K.cue(sec(at(k)), 'tick', 0.35);
    }
  });

  const last = V.sentences[n - 1];
  const share0 = Math.max(0, last.s);
  const share1 = Math.min(V.dur, last.e + 3.2);
  K.share(sec(share0), sec(share1), {
    hook: (spec.hook || last.text || '讲明白').slice(0, 8),
    line: spec.line || last.text,
  });
  const endAt = Math.max(share1 + 0.05, V.dur + 0.2);
  // 片尾提问前先清掉所有场景和标题，避免闪回首帧
  roots.forEach((root) => E.set(root, endAt - 0.02, { opacity: 0 }));
  if (K.type) E.set(K.type, endAt - 0.02, { opacity: 0 });
  K.end(sec(endAt), {
    line: spec.line || last.text,
    question: spec.question || '',
    next: spec.next || '',
    sources: spec.sources || '',
  });
  K.done();
};
