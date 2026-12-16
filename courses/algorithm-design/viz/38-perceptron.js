/* Chapter 38: the perceptron of large-scale-ml.pdf p. 32, one example at a time, theta = 0, eta = 1,
   w.x = 0 counts as +1 (p. 29). The points are practice points chosen for the site. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="38-perceptron"]');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var BASE = [
    { n: 'א', x: [1, 0], y: 1 }, { n: 'ב', x: [0, 1], y: -1 },
    { n: 'ג', x: [-0.6, 0.8], y: -1 }, { n: 'ד', x: [0.8, 0.6], y: 1 }
  ];
  var EXTRA = { n: 'ה', x: [-1, 0], y: 1 };   /* opposite to the first point: no line through the origin fits both */
  var st;
  function reset(extra) { st = { extra: extra, w: [0, 0], i: 0, mistakes: 0, clean: 0, steps: 0, last: null }; }
  function points() { return st.extra ? BASE.concat([EXTRA]) : BASE; }

  function h(tag, props, kids) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'class') e.className = props[k];
      else if (k === 'text') e.textContent = props[k];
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
  function num(v) { return String(Math.round(v * 100) / 100).replace('-', '−'); }

  var S = 90, C = 130;
  function X(v) { return C + v * S; }
  function Y(v) { return C - v * S; }
  var plot = svg('svg', { viewBox: '0 0 260 260', role: 'img', direction: 'ltr',
    'aria-label': 'נקודות האימון, וקטור המשקלים וקו ההפרדה' });
  var TXT = 'font-family:var(--font-ui);font-size:12px;fill:var(--ink)';
  svg('line', { x1: 8, x2: 252, y1: C, y2: C }, 'stroke:var(--line);stroke-width:1', plot);
  svg('line', { y1: 8, y2: 252, x1: C, x2: C }, 'stroke:var(--line);stroke-width:1', plot);
  var side = svg('path', {}, 'fill:var(--hl);opacity:.18', plot);
  var border = svg('line', {}, 'stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 4', plot);
  var arrow = svg('line', { x1: C, y1: C }, 'stroke:var(--accent);stroke-width:3;stroke-linecap:round', plot);
  var tip = svg('circle', { r: 4 }, 'fill:var(--accent)', plot);
  var layer = svg('g', {}, '', plot);

  var bStep = h('button', { type: 'button', class: 'viz-btn primary', text: 'דוגמה הבאה' });
  var bReset = h('button', { type: 'button', class: 'viz-btn', text: 'איפוס' });
  var bExtra = h('button', { type: 'button', class: 'viz-btn', text: 'הוספת הנקודה ה׳' });
  var readout = h('div', { class: 'viz-readout viz-readout-prose' });
  var note = h('p', { class: 'viz-note', 'aria-live': 'polite' });

  var stage = h('div', { class: 'viz-stage' }, [plot]);
  plot.style.maxWidth = '22rem';
  plot.style.margin = '0 auto';
  root.appendChild(stage);
  root.appendChild(h('div', { class: 'viz-controls' }, [bStep, bExtra, bReset]));
  root.appendChild(readout);
  root.appendChild(note);

  function ltr(text) { return h('span', { dir: 'ltr', text: text }); }
  function line(parts) {
    var p = h('div', {});
    parts.forEach(function (part) { p.appendChild(typeof part === 'string' ? document.createTextNode(part) : part); });
    return p;
  }

  function draw() {
    var w = st.w, len = Math.hypot(w[0], w[1]);
    if (len > 0) {
      var u = [w[0] / len, w[1] / len], t = [-u[1], u[0]], R = 3;
      var a = [X(t[0] * R), Y(t[1] * R)], b = [X(-t[0] * R), Y(-t[1] * R)];
      border.setAttribute('x1', a[0]); border.setAttribute('y1', a[1]);
      border.setAttribute('x2', b[0]); border.setAttribute('y2', b[1]);
      side.setAttribute('d', 'M' + a + ' L' + b + ' L' + [X((-t[0] + u[0]) * R), Y((-t[1] + u[1]) * R)] +
        ' L' + [X((t[0] + u[0]) * R), Y((t[1] + u[1]) * R)] + 'Z');
      border.style.display = side.style.display = arrow.style.display = tip.style.display = '';
    } else {
      border.style.display = side.style.display = arrow.style.display = tip.style.display = 'none';
    }
    arrow.setAttribute('x2', X(w[0])); arrow.setAttribute('y2', Y(w[1]));
    tip.setAttribute('cx', X(w[0])); tip.setAttribute('cy', Y(w[1]));
    while (layer.firstChild) layer.removeChild(layer.firstChild);
    var pts = points();
    pts.forEach(function (p, i) {
      var cur = st.last && st.last.i === i;
      var px = X(p.x[0]), py = Y(p.x[1]);
      if (cur) svg('circle', { cx: px, cy: py, r: 13 }, 'fill:none;stroke:var(--hl-deep);stroke-width:3', layer);
      svg('circle', { cx: px, cy: py, r: 8 }, p.y > 0 ? 'fill:var(--ok)' : 'fill:var(--err)', layer);
      svg('text', { x: px, y: py + 4, 'text-anchor': 'middle' }, 'font-family:var(--font-mono);font-size:12px;font-weight:700;fill:var(--surface)', layer)
        .textContent = p.y > 0 ? '+' : '−';
      svg('text', { x: px + (p.x[0] < 0 ? -14 : 14), y: py - 8, 'text-anchor': 'middle' }, TXT, layer).textContent = p.n;
    });

    readout.textContent = '';
    readout.appendChild(line(['וקטור המשקלים: ', ltr('w = (' + num(w[0]) + ', ' + num(w[1]) + ')')]));
    readout.appendChild(line(['טעויות עד עכשיו: ', ltr(String(st.mistakes))]));

    var done = st.clean >= pts.length;
    var looping = st.extra && st.steps >= 3 * pts.length;
    bStep.disabled = done;
    bExtra.textContent = st.extra ? 'הסרת הנקודה ה׳' : 'הוספת הנקודה ה׳';
    bExtra.setAttribute('aria-pressed', String(st.extra));

    note.textContent = '';
    if (!st.last) {
      note.textContent = 'בהתחלה w = 0. נקודה ירוקה היא +1, אדומה היא −1, והצד המוצלל הוא הצד שבו חוזים +1.';
    } else {
      var l = st.last;
      note.appendChild(document.createTextNode('נקודה ' + l.n + '׳: הערך '));
      note.appendChild(ltr('w · x = ' + num(l.dot)));
      note.appendChild(document.createTextNode(l.ok ? ', והחיזוי נכון. אין שינוי.' : ', והחיזוי שגוי. המשקלים עודכנו.'));
      if (done) note.appendChild(document.createTextNode(' מעבר שלם בלי טעות: האלגוריתם התכנס.'));
      else if (looping) note.appendChild(document.createTextNode(' עם הנקודה ה׳ אין קו מפריד, ולכן תמיד תהיה עוד טעות.'));
    }
  }

  bStep.addEventListener('click', function () {
    var pts = points(), p = pts[st.i];
    var dot = st.w[0] * p.x[0] + st.w[1] * p.x[1];
    if (Math.abs(dot) < 1e-9) dot = 0;
    var ok = (dot >= 0 ? 1 : -1) === p.y;
    if (!ok) {
      st.w = [st.w[0] + p.y * p.x[0], st.w[1] + p.y * p.x[1]];
      st.mistakes++;
      st.clean = 0;
    } else st.clean++;
    st.last = { i: st.i, n: p.n, dot: dot, ok: ok };
    st.i = (st.i + 1) % pts.length;
    st.steps++;
    draw();
  });
  bReset.addEventListener('click', function () { reset(st.extra); draw(); });
  bExtra.addEventListener('click', function () { reset(!st.extra); draw(); });
  reset(false);
  draw();
})();
