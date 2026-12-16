/* Chapter 36: k-NN and kernel regression on the lecture's seven points (large-scale-ml.pdf, pp. 8-11).
   Weight as on the slide: w_i = exp(-d^2 / Kw). Ties in distance go to the smaller x. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="36-neighbors"]');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var PTS = [[1, 1], [2, 2], [3, 4], [4, 8], [5, 4], [6, 2], [7, 1]];
  var st = { mode: 'knn', k: 2, kw: 0.5, q: 3.8 };

  function h(tag, props, kids) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'class') e.className = props[k];
      else if (k === 'text') e.textContent = props[k];
      else if (k === 'html') e.innerHTML = props[k];
      else e.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }
  function svg(tag, attrs, style, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (style) e.setAttribute('style', style);
    if (parent) parent.appendChild(e);
    return e;
  }

  function weights(q) {
    if (st.mode === 'kernel') {
      return PTS.map(function (p) { return Math.exp(-Math.pow(p[0] - q, 2) / st.kw); });
    }
    var order = PTS.map(function (p, i) { return { i: i, d: Math.abs(p[0] - q) }; })
      .sort(function (a, b) { return Math.abs(a.d - b.d) < 1e-9 ? a.i - b.i : a.d - b.d; });
    var w = PTS.map(function () { return 0; });
    order.slice(0, st.k).forEach(function (o) { w[o.i] = 1; });
    return w;
  }
  function predict(q) {
    var w = weights(q), num = 0, den = 0;
    for (var i = 0; i < PTS.length; i++) { num += w[i] * PTS[i][1]; den += w[i]; }
    return num / den;
  }

  var W = 340, H = 230, X0 = 30, X1 = 330, Y0 = 204, Y1 = 12;
  function X(x) { return X0 + x / 8 * (X1 - X0); }
  function Y(y) { return Y0 - y / 9 * (Y0 - Y1); }
  var plot = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', direction: 'ltr',
    'aria-label': 'שבע נקודות האימון והחיזוי לכל ערך של q' });
  var TXT = 'font-family:var(--font-mono);font-size:10px;fill:var(--ink-soft)';
  for (var g = 0; g <= 8; g++) {
    svg('line', { x1: X(g), x2: X(g), y1: Y(0), y2: Y(9) }, 'stroke:var(--line);stroke-width:.7', plot);
    svg('text', { x: X(g), y: Y0 + 15, 'text-anchor': 'middle' }, TXT, plot).textContent = g;
  }
  for (var v = 0; v <= 8; v += 2) {
    svg('line', { x1: X(0), x2: X(8), y1: Y(v), y2: Y(v) }, 'stroke:var(--line);stroke-width:.7', plot);
    svg('text', { x: X0 - 6, y: Y(v) + 3.5, 'text-anchor': 'end' }, TXT, plot).textContent = v;
  }
  var curve = svg('path', {}, 'fill:none;stroke:var(--accent);stroke-width:2.2', plot);
  var qLine = svg('line', { y1: Y(0), y2: Y(9) }, 'stroke:var(--ink-soft);stroke-width:1;stroke-dasharray:3 3', plot);
  var dots = PTS.map(function (p) { return svg('circle', { cx: X(p[0]), cy: Y(p[1]) }, '', plot); });
  var pred = svg('circle', { r: 6 }, 'fill:var(--hl);stroke:var(--ink);stroke-width:1.6', plot);

  function slider(id, label, min, max, step) {
    var inp = h('input', { type: 'range', class: 'viz-range', id: id, min: min, max: max, step: step, dir: 'ltr' });
    inp.style.display = 'block';
    var out = h('output', { for: id, dir: 'ltr' });
    out.style.fontFamily = 'var(--font-mono)';
    var head = h('div', {}, [h('label', { class: 'viz-label', for: id, html: label }), out]);
    head.style.cssText = 'display:flex;gap:.6rem;align-items:baseline;flex-wrap:wrap';
    var row = h('div', {}, [head, inp]);
    row.style.marginTop = '.6rem';
    return { inp: inp, out: out, row: row };
  }
  var sq = slider('v36-q', 'השאילתה <span dir="ltr">q</span>', '0', '8', '0.05');
  var sk = slider('v36-k', 'מספר השכנים <span dir="ltr">k</span>', '1', '7', '1');
  var sw = slider('v36-kw', 'רוחב הגרעין <span dir="ltr">K<sub>w</sub></span>', '0.05', '8', '0.05');
  var bKnn = h('button', { type: 'button', class: 'viz-btn', html: '<span dir="ltr">k-NN</span>' });
  var bKer = h('button', { type: 'button', class: 'viz-btn', text: 'רגרסיית גרעין' });
  var note = h('p', { class: 'viz-note', 'aria-live': 'polite' });

  root.appendChild(h('div', { class: 'viz-controls', role: 'group', 'aria-label': 'בחירת שיטה' }, [bKnn, bKer]));
  root.appendChild(h('div', { class: 'viz-stage' }, [plot]));
  [sq, sk, sw].forEach(function (s) { root.appendChild(s.row); });
  root.appendChild(note);

  function draw() {
    var d = '', i, q, y;
    for (i = 0; i <= 320; i++) {
      q = i / 40; y = predict(q);
      if (!isFinite(y)) continue;
      d += (d ? ' L' : 'M') + X(q).toFixed(1) + ' ' + Y(y).toFixed(1);
    }
    curve.setAttribute('d', d);
    var w = weights(st.q), p = predict(st.q);
    var max = Math.max.apply(null, w);
    dots.forEach(function (c, j) {
      var share = max > 0 ? w[j] / max : 0;
      c.setAttribute('r', (3.5 + 3.5 * share).toFixed(2));
      c.setAttribute('style', share > 0.05 ? 'fill:var(--ink)' : 'fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.4');
    });
    qLine.setAttribute('x1', X(st.q)); qLine.setAttribute('x2', X(st.q));
    pred.setAttribute('cx', X(st.q)); pred.setAttribute('cy', Y(p));
    sq.inp.value = st.q; sq.out.textContent = 'q = ' + st.q.toFixed(2);
    sk.inp.value = st.k; sk.out.textContent = 'k = ' + st.k;
    sw.inp.value = st.kw; sw.out.textContent = 'Kw = ' + st.kw.toFixed(2);
    sk.row.hidden = st.mode !== 'knn';
    sw.row.hidden = st.mode !== 'kernel';
    bKnn.setAttribute('aria-pressed', String(st.mode === 'knn'));
    bKer.setAttribute('aria-pressed', String(st.mode === 'kernel'));
    var used = st.mode === 'knn'
      ? 'ממוצע הפלטים של השכנים המלאים בגרף'
      : 'ממוצע משוקלל של כל הנקודות, ונקודה גדולה יותר שוקלת יותר';
    note.innerHTML = 'החיזוי ב-<span dir="ltr">q = ' + st.q.toFixed(2) + '</span> הוא <span dir="ltr">' + p.toFixed(2) + '</span>: ' + used + '.';
  }

  bKnn.addEventListener('click', function () { st.mode = 'knn'; draw(); });
  bKer.addEventListener('click', function () { st.mode = 'kernel'; draw(); });
  sq.inp.addEventListener('input', function () { st.q = Number(sq.inp.value); draw(); });
  sk.inp.addEventListener('input', function () { st.k = Number(sk.inp.value); draw(); });
  sw.inp.addEventListener('input', function () { st.kw = Number(sw.inp.value); draw(); });
  draw();
})();
