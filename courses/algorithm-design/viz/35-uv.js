/* Chapter 35: UV decomposition one element at a time (recommender-systems.pdf, pp. 42-68).
   Default = the lecture's M, U and V all ones. The first three steps are the slides' u11, v11, u31. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="35-uv"]');
  if (!root) return;

  var M = [[5, 2, 4, 4, 3], [3, 1, 2, 4, 1], [2, null, 3, 1, 4], [2, 5, 4, 3, 5], [4, 4, 5, 4, null]];
  var LECTURE = [['U', 0, 0], ['V', 0, 0], ['U', 2, 0]];
  var ORDER = [];                      /* row by row through U, then through V */
  (function () {
    var i, k, j;
    for (i = 0; i < 5; i++) for (k = 0; k < 2; k++) ORDER.push(['U', i, k]);
    for (k = 0; k < 2; k++) for (j = 0; j < 5; j++) ORDER.push(['V', k, j]);
  })();
  var U, V, step, next, hot;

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
  function P(i, j) { return U[i][0] * V[0][j] + U[i][1] * V[1][j]; }
  function sse() {
    var s = 0;
    M.forEach(function (row, i) { row.forEach(function (m, j) { if (m !== null) s += Math.pow(m - P(i, j), 2); }); });
    return s;
  }
  function optimal(kind, a, b) {
    var top = 0, bottom = 0, i, j, coef, rest, m;
    for (var t = 0; t < 5; t++) {
      if (kind === 'U') { i = a; j = t; coef = V[b][j]; rest = P(i, j) - U[i][b] * coef; }
      else { i = t; j = b; coef = U[i][a]; rest = P(i, j) - V[a][j] * coef; }
      m = M[i][j];
      if (m === null) continue;
      top += coef * (m - rest);
      bottom += coef * coef;
    }
    return bottom ? top / bottom : (kind === 'U' ? U[a][b] : V[a][b]);
  }
  function apply(el) {
    var T = el[0] === 'U' ? U : V, old = T[el[1]][el[2]], best = optimal(el[0], el[1], el[2]);
    T[el[1]][el[2]] = half.checked ? old + (best - old) / 2 : best;
    hot = el;
    step++;
    return { el: el, old: old, now: T[el[1]][el[2]] };
  }

  function num(x) { return String(Math.round(x * 1000) / 1000); }
  function short(x) { return String(Math.round(x * 100) / 100); }
  function name(el) { return el[0].toLowerCase() + (el[1] + 1) + (el[2] + 1); }
  function table(title, rows, cols, cell) {
    var t = h('table', { class: 'viz-table' });
    t.style.cssText = 'width:auto;margin:.25rem 0;font-size:.78rem';
    for (var i = 0; i < rows; i++) {
      var tr = h('tr');
      for (var j = 0; j < cols; j++) {
        var c = cell(i, j), td = h('td', { text: c[0] });
        if (c[1]) td.className = 'is-hot';
        td.style.padding = '.2rem .35rem';
        tr.appendChild(td);
      }
      t.appendChild(tr);
    }
    var box = h('div', null, [h('div', { class: 'viz-label', text: title }), t]);
    box.style.cssText = 'max-width:100%;overflow-x:auto';
    return box;
  }

  var stage = h('div', { dir: 'ltr' });
  stage.style.cssText = 'display:flex;flex-wrap:wrap;gap:.75rem 1.25rem;justify-content:center;align-items:flex-start';
  var readout = h('div', { class: 'viz-readout' });
  var note = h('p', { class: 'viz-note', 'aria-live': 'polite' });
  var half = h('input', { type: 'checkbox', id: 'v35-half' });
  var halfRow = h('label', { class: 'viz-label', for: 'v35-half' }, [half, document.createTextNode(' להזיז רק חצי מהדרך (נגד התאמת יתר)')]);
  halfRow.style.cssText = 'display:block;margin-top:.75rem';
  var bNext = h('button', { type: 'button', class: 'viz-btn primary', text: 'הצעד הבא' });
  var bRound = h('button', { type: 'button', class: 'viz-btn', text: 'סבב שלם' });
  var bReset = h('button', { type: 'button', class: 'viz-btn', text: 'איפוס' });

  root.appendChild(stage);
  root.appendChild(halfRow);
  root.appendChild(h('div', { class: 'viz-controls' }, [bNext, bRound, bReset]));
  root.appendChild(readout);
  root.appendChild(note);

  function draw(msg) {
    stage.textContent = '';
    stage.appendChild(table('U', 5, 2, function (i, k) { return [short(U[i][k]), hot && hot[0] === 'U' && hot[1] === i && hot[2] === k]; }));
    stage.appendChild(table('V', 2, 5, function (k, j) { return [short(V[k][j]), hot && hot[0] === 'V' && hot[1] === k && hot[2] === j]; }));
    stage.appendChild(table('U·V', 5, 5, function (i, j) {
      return [short(P(i, j)), hot && (hot[0] === 'U' ? hot[1] === i : hot[2] === j)];
    }));
    stage.appendChild(table('M', 5, 5, function (i, j) { return [M[i][j] === null ? '?' : String(M[i][j]), false]; }));
    var s = sse();
    readout.textContent = 'steps = ' + step + '\nSSE  = ' + num(s) + '\nRMSE = √(SSE / 23) = ' + num(Math.sqrt(s / 23));
    note.innerHTML = msg;
  }

  function reset() {
    U = [0, 1, 2, 3, 4].map(function () { return [1, 1]; });
    V = [[1, 1, 1, 1, 1], [1, 1, 1, 1, 1]];
    step = 0; next = 0; hot = null;
    draw('נקודת ההתחלה מהדוגמה: כל האיברים ב-<span dir="ltr">U</span> וב-<span dir="ltr">V</span> הם 1. שלושת הצעדים הבאים הם אלה שבשקפים.');
  }
  bNext.addEventListener('click', function () {
    var el = step < LECTURE.length ? LECTURE[step] : ORDER[next++ % ORDER.length];
    var r = apply(el);
    draw('עודכן האיבר <span dir="ltr">' + name(r.el) + '</span>: מ-<span dir="ltr">' + num(r.old) + '</span> ל-<span dir="ltr">' + num(r.now) + '</span>. ' +
      (r.el[0] === 'U' ? 'השתנתה רק שורה אחת של המכפלה.' : 'השתנתה רק עמודה אחת של המכפלה.'));
  });
  bRound.addEventListener('click', function () {
    var before = Math.sqrt(sse() / 23);
    ORDER.forEach(apply);
    hot = null;
    draw('סבב על כל 20 האיברים, שורה אחר שורה. השגיאה ירדה ב-<span dir="ltr">' + num(before - Math.sqrt(sse() / 23)) + '</span>.');
  });
  bReset.addEventListener('click', reset);
  reset();
})();
