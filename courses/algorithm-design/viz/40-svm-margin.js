/* Chapter 40: the four training points of svm.pdf p.15 and a separating line with a unit normal.
   Line: n·x + c = 0 with |n| = 1, so gamma_i = y_i (n·x_i + c) is a signed distance (pp. 8-12).
   The canonical weights are w = n / gamma, b = c / gamma, so |w| = 1 / gamma (pp. 13-14).
   Default = the slide's solution: w = [-1, 1], b = 0. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="40-svm-margin"]');
  if (!root) return;

  var NS = 'http://www.w3.org/2000/svg';
  var START = { ang: 135, c: 0 };
  var st = { ang: START.ang, c: START.c };
  var PTS = [
    { x: 1, y: 2, l: 1 }, { x: 3, y: 4, l: 1 },
    { x: 2, y: 1, l: -1 }, { x: 4, y: 3, l: -1 }
  ];

  function h(tag, props, kids) {
    var e = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (k === 'class') e.className = props[k];
      else if (k === 'text') e.textContent = props[k];
      else if (k === 'html') e.innerHTML = props[k];
      else e.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function svg(tag, attrs, style, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (style) e.setAttribute('style', style);
    if (parent) parent.appendChild(e);
    return e;
  }
  function num(x, d) {
    var s = Math.abs(x).toFixed(d == null ? 3 : d);
    return (x < 0 && Number(s) !== 0 ? '−' : '') + s;
  }

  /* ---------- plot: the square 0..5 in both axes, equal units so distances look true ---------- */
  var S = 52, PAD = 24, W = PAD * 2 + 5 * S, H = W;
  function X(x) { return PAD + x * S; }
  function Y(y) { return H - PAD - y * S; }
  var pic = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', direction: 'ltr',
    'aria-label': 'ארבע נקודות אימון, קו מפריד ושני קווי השוליים שלו' });
  var defs = svg('defs', {}, null, pic);
  var clip = svg('clipPath', { id: 'v40-clip' }, null, defs);
  svg('rect', { x: X(0), y: Y(5), width: 5 * S, height: 5 * S }, null, clip);
  var TXT = 'font-family:var(--font-mono);font-size:11px;fill:var(--ink-soft)';
  for (var g = 0; g <= 5; g++) {
    svg('line', { x1: X(g), x2: X(g), y1: Y(0), y2: Y(5) }, 'stroke:var(--line);stroke-width:1', pic);
    svg('line', { x1: X(0), x2: X(5), y1: Y(g), y2: Y(g) }, 'stroke:var(--line);stroke-width:1', pic);
    svg('text', { x: X(g), y: Y(0) + 15, 'text-anchor': 'middle' }, TXT, pic).textContent = g;
    if (g) svg('text', { x: X(0) - 7, y: Y(g) + 4, 'text-anchor': 'end' }, TXT, pic).textContent = g;
  }
  var area = svg('g', { 'clip-path': 'url(#v40-clip)' }, null, pic);
  var band = svg('path', {}, 'fill:var(--hl-soft)', area);
  var mPlus = svg('line', {}, 'stroke:var(--ink-soft);stroke-width:1.4;stroke-dasharray:6 5', area);
  var mMinus = svg('line', {}, 'stroke:var(--ink-soft);stroke-width:1.4;stroke-dasharray:6 5', area);
  var mid = svg('line', {}, 'stroke:var(--ink);stroke-width:2.4', area);
  var arrow = svg('path', {}, 'fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round', area);
  var wLab = svg('text', { 'text-anchor': 'middle' }, 'font-family:var(--font-mono);font-size:13px;font-weight:700;fill:var(--ink)', pic);
  wLab.textContent = 'w';

  var marks = PTS.map(function (p) {
    var ring = svg('circle', { cx: X(p.x), cy: Y(p.y), r: 13 }, 'fill:none', pic);
    if (p.l > 0) svg('circle', { cx: X(p.x), cy: Y(p.y), r: 7.5 }, 'fill:var(--dusty-blue);stroke:var(--ink);stroke-width:1.4', pic);
    else svg('rect', { x: X(p.x) - 7, y: Y(p.y) - 7, width: 14, height: 14 }, 'fill:var(--clay);stroke:var(--ink);stroke-width:1.4', pic);
    return ring;
  });

  var stage = h('div', { class: 'viz-stage' }, [pic]);
  stage.style.maxWidth = '22rem';
  stage.style.margin = '0 auto';

  var legend = h('p', { class: 'viz-label', html: 'עיגול הוא דוגמה <span dir="ltr">+1</span>, ריבוע הוא דוגמה <span dir="ltr">−1</span>. טבעת מלאה מסמנת את הנקודות הקרובות ביותר לקו, וטבעת אדומה מקווקוות מסמנת טעות.' });
  legend.style.textAlign = 'center';
  legend.style.margin = '.4rem 0 0';

  function slider(id, label, min, max, step) {
    var inp = h('input', { type: 'range', class: 'viz-range', id: id, min: min, max: max, step: step, dir: 'ltr' });
    inp.style.display = 'block';
    var out = h('output', { for: id, dir: 'ltr' });
    out.style.fontFamily = 'var(--font-mono)';
    out.style.fontSize = '.85rem';
    var head = h('div', null, [h('label', { class: 'viz-label', for: id, html: label }), out]);
    head.style.cssText = 'display:flex;gap:.6rem;align-items:baseline;flex-wrap:wrap';
    var row = h('div', null, [head, inp]);
    row.style.marginTop = '.6rem';
    return { inp: inp, out: out, row: row };
  }
  var sAng = slider('v40-ang', 'הכיוון של <span dir="ltr">w</span>', '90', '180', '1');
  var sC = slider('v40-c', 'ההזזה של הקו, <span dir="ltr">b/‖w‖</span>', '-1.5', '1.5', '0.05');

  var btnReset = h('button', { type: 'button', class: 'viz-btn', text: 'חזרה לפתרון של השקף' });
  var readout = h('div', { class: 'viz-readout' });
  var note = h('p', { class: 'viz-note', 'aria-live': 'polite' });

  root.appendChild(stage);
  root.appendChild(legend);
  root.appendChild(sAng.row);
  root.appendChild(sC.row);
  root.appendChild(h('div', { class: 'viz-controls' }, [btnReset]));
  root.appendChild(readout);
  root.appendChild(note);

  /* two far ends of the line n·x + k = 0 */
  function ends(nx, ny, k) {
    var px = -k * nx, py = -k * ny;
    return [px + ny * 12, py - nx * 12, px - ny * 12, py + nx * 12];
  }
  function setLine(el, e) {
    el.setAttribute('x1', X(e[0])); el.setAttribute('y1', Y(e[1]));
    el.setAttribute('x2', X(e[2])); el.setAttribute('y2', Y(e[3]));
  }

  function render() {
    var a = st.ang * Math.PI / 180, nx = Math.cos(a), ny = Math.sin(a), c = st.c;
    var gam = PTS.map(function (p) { return p.l * (nx * p.x + ny * p.y + c); });
    var min = Math.min.apply(null, gam);
    var ok = min > 1e-9;

    setLine(mid, ends(nx, ny, c));
    mPlus.style.display = mMinus.style.display = band.style.display = ok ? '' : 'none';
    if (ok) {
      var p = ends(nx, ny, c - min), m = ends(nx, ny, c + min);
      setLine(mPlus, p); setLine(mMinus, m);
      band.setAttribute('d', 'M' + X(p[0]) + ' ' + Y(p[1]) + ' L' + X(p[2]) + ' ' + Y(p[3]) +
        ' L' + X(m[2]) + ' ' + Y(m[3]) + ' L' + X(m[0]) + ' ' + Y(m[1]) + 'Z');
    }

    /* the normal arrow starts on the line, near the middle of the square */
    var d = nx * 2.5 + ny * 2.5 + c, bx = 2.5 - d * nx + ny * 1.6, by = 2.5 - d * ny - nx * 1.6;
    var tx = bx + nx * 0.8, ty = by + ny * 0.8;
    function P(x, y) { return X(x).toFixed(1) + ' ' + Y(y).toFixed(1); }
    arrow.setAttribute('d', 'M' + P(bx, by) + ' L' + P(tx, ty) +
      ' M' + P(tx - nx * 0.18 - ny * 0.11, ty - ny * 0.18 + nx * 0.11) + ' L' + P(tx, ty) +
      ' L' + P(tx - nx * 0.18 + ny * 0.11, ty - ny * 0.18 - nx * 0.11));
    wLab.setAttribute('x', X(tx + nx * 0.26).toFixed(1));
    wLab.setAttribute('y', (Y(ty + ny * 0.26) + 4).toFixed(1));

    gam.forEach(function (v, i) {
      var s = marks[i].style;
      if (v <= 1e-9) { s.stroke = 'var(--err)'; s.strokeWidth = '2.4'; s.strokeDasharray = '4 3'; }
      else if (ok && v - min < 0.01) { s.stroke = 'var(--ink)'; s.strokeWidth = '2'; s.strokeDasharray = 'none'; }
      else { s.stroke = 'none'; s.strokeDasharray = 'none'; }
    });

    sAng.inp.value = String(st.ang); sAng.out.textContent = st.ang + '°';
    sC.inp.value = String(st.c); sC.out.textContent = num(st.c, 2);

    var lines = PTS.map(function (p, i) {
      return '[' + p.x + ',' + p.y + '] ' + (p.l > 0 ? '+1' : '−1') + '   γ = ' + num(gam[i]);
    });
    lines.push('min γ = ' + num(min));
    if (ok) {
      lines.push('w = [' + num(nx / min, 2) + ', ' + num(ny / min, 2) + ']');
      lines.push('b = ' + num(c / min, 2));
      lines.push('‖w‖ = 1/γ = ' + num(1 / min));
    }
    readout.textContent = lines.join('\n');

    var best = 1 / Math.SQRT2;
    note.textContent = !ok
      ? 'הקו הזה לא מפריד: לפחות נקודה אחת בצד הלא נכון או על הקו, ולכן אין לו שוליים חיוביים.'
      : Math.abs(min - best) < 0.002
        ? 'אלה השוליים הגדולים ביותר האפשריים כאן: כל ארבע הנקודות תומכות.'
        : 'הקו מפריד, אבל השוליים קטנים מהמקסימום, ולכן נדרש וקטור w ארוך יותר כדי שלכל נקודה יהיה ערך 1 לפחות.';
  }

  sAng.inp.addEventListener('input', function () { st.ang = Number(sAng.inp.value); render(); });
  sC.inp.addEventListener('input', function () { st.c = Number(sC.inp.value); render(); });
  btnReset.addEventListener('click', function () { st = { ang: START.ang, c: START.c }; render(); });

  render();
})();
