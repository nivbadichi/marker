/* Chapter 28: a query stream run one query at a time, greedy (worst case) against BALANCE.
   The lecture's example (advertising-web.pdf, pp. 24-25 greedy, p. 27 BALANCE): A bids on x, B on x and y, budgets $4,
   stream x x x x y y y y; BALANCE breaks ties for A there (A B A B B B _ _). */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="28-balance"]');
  if (!root) return;

  var B0 = 4;
  var STREAMS = ['xxxxyyyy', 'yyyyxxxx', 'xyxyxyxy'];
  var ALGS = [{ id: 'greedy', label: 'חמדן (המקרה הגרוע)' }, { id: 'balance', label: 'האלגוריתם BALANCE' }];
  var st = { alg: 'greedy', stream: STREAMS[0], step: 0 };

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

  /* who gets each query; '_' = no ad */
  function run(alg, stream) {
    var a = B0, b = B0;
    return stream.split('').map(function (q) {
      var canA = q === 'x' && a > 0, canB = b > 0, who = '_';
      if (canA && canB) who = alg === 'greedy' ? 'B' : (a >= b ? 'A' : 'B');
      else if (canA) who = 'A';
      else if (canB) who = 'B';
      if (who === 'A') a--;
      if (who === 'B') b--;
      return { q: q, who: who, a: a, b: b };
    });
  }
  /* offline optimum: A takes x, B takes y first and then the x that A could not */
  function optimum(stream) {
    var nx = stream.split('x').length - 1, ny = stream.length - nx;
    var forA = Math.min(B0, nx), bY = Math.min(B0, ny);
    return forA + bY + Math.min(B0 - bY, nx - forA);
  }

  function group(label, items, isOn, pick) {
    var btns = items.map(function (it) {
      var btn = h('button', { type: 'button', class: 'viz-btn', html: it.html });
      btn.addEventListener('click', function () { pick(it.id); st.step = 0; render(); });
      return { btn: btn, id: it.id };
    });
    return {
      el: h('div', { class: 'viz-controls', role: 'group', 'aria-label': label }, btns.map(function (x) { return x.btn; })),
      sync: function () { btns.forEach(function (x) { x.btn.setAttribute('aria-pressed', String(isOn(x.id))); }); }
    };
  }
  var algs = group('האלגוריתם', ALGS.map(function (a) { return { id: a.id, html: a.label }; }),
    function (id) { return st.alg === id; }, function (id) { st.alg = id; });
  var streams = group('זרם השאילתות', STREAMS.map(function (s) { return { id: s, html: '<span dir="ltr">' + s.split('').join(' ') + '</span>' }; }),
    function (id) { return st.stream === id; }, function (id) { st.stream = id; });

  var cells = h('div', { dir: 'ltr', 'aria-hidden': 'true' });
  cells.style.cssText = 'display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin-top:1rem;text-align:center;font-family:var(--font-mono)';

  function bar(name) {
    var fill = h('div');
    fill.style.cssText = 'height:100%;background:var(--dusty-blue);transition:width .2s var(--ease-out)';
    var track = h('div', { 'aria-hidden': 'true' }, [fill]);
    track.style.cssText = 'height:14px;border:1px solid var(--line);border-radius:7px;overflow:hidden';
    var label = h('div', { class: 'viz-label' });
    var row = h('div', null, [label, track]);
    row.style.marginTop = '.7rem';
    return { row: row, fill: fill, label: label, name: name };
  }
  var barA = bar('A'), barB = bar('B');
  barB.fill.style.background = 'var(--sage)';

  var btnNext = h('button', { type: 'button', class: 'viz-btn', text: 'השאילתה הבאה' });
  var btnAll = h('button', { type: 'button', class: 'viz-btn', text: 'עד הסוף' });
  var btnReset = h('button', { type: 'button', class: 'viz-btn', text: 'איפוס' });
  btnNext.addEventListener('click', function () { if (st.step < st.stream.length) st.step++; render(); });
  btnAll.addEventListener('click', function () { st.step = st.stream.length; render(); });
  btnReset.addEventListener('click', function () { st.step = 0; render(); });

  var note = h('p', { class: 'viz-note', 'aria-live': 'polite' });

  root.appendChild(algs.el);
  root.appendChild(streams.el);
  root.appendChild(cells);
  root.appendChild(barA.row);
  root.appendChild(barB.row);
  root.appendChild(h('div', { class: 'viz-controls' }, [btnNext, btnAll, btnReset]));
  root.appendChild(note);

  function render() {
    var res = run(st.alg, st.stream), n = st.step;
    cells.textContent = '';
    res.forEach(function (r, i) {
      var done = i < n;
      var cell = h('div', null, [h('div', { text: r.q }), h('strong', { text: done ? r.who : '·' })]);
      cell.style.cssText = 'border:1px solid var(--line);border-radius:6px;padding:.2rem 0';
      if (i === n - 1) cell.style.borderColor = 'var(--ink)';
      if (done && r.who !== '_') cell.style.background = 'var(--hl-soft)';
      cells.appendChild(cell);
    });
    var a = n ? res[n - 1].a : B0, b = n ? res[n - 1].b : B0;
    [[barA, a], [barB, b]].forEach(function (p) {
      p[0].fill.style.width = (p[1] / B0 * 100) + '%';
      p[0].label.innerHTML = 'היתרה של <span dir="ltr">' + p[0].name + ': $' + p[1] + '</span>';
    });
    var rev = res.slice(0, n).filter(function (r) { return r.who !== '_'; }).length;
    var opt = optimum(st.stream);
    var msg = 'שאילתות שטופלו: ' + n + ' מתוך ' + res.length + '. ההכנסה עד כה: ' + rev + '.';
    if (n) {
      var last = res[n - 1];
      msg += last.who === '_' ? ' האחרונה נשארה בלי מודעה.' : ' האחרונה הוקצתה ל-<span dir="ltr">' + last.who + '</span>.';
    }
    if (n === res.length) msg += ' האופטימום: ' + opt + ', ולכן היחס בקלט הזה הוא <span dir="ltr">' + rev + '/' + opt + '</span>.';
    note.innerHTML = msg;
    btnNext.disabled = btnAll.disabled = n >= res.length;
    algs.sync(); streams.sync();
  }

  render();
})();
