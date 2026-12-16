/* Dot plot: compare sequence A (columns) with sequence B (rows), filtered by window and stringency. */
(function () {
  var root = document.querySelector('.viz[data-viz="33-dot-plot"]');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var presets = [
    { label: 'הרצף atacg מול עצמו', a: 'atacg', b: 'atacg' },
    { label: 'הרצפים acgcg ו-acacg', a: 'acgcg', b: 'acacg' },
    { label: 'רצף עם חזרות', a: 'gattacagatta', b: 'gattacagatta' }
  ];
  var MAX = 14;
  var st = { a: presets[0].a, b: presets[0].b, w: 1, t: 1 };

  function h(tag, attrs, text) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) el.setAttribute(k, attrs[k]);
    if (text != null) el.textContent = text;
    return el;
  }
  function svg(tag, attrs, text) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs || {}) el.setAttribute(k, attrs[k]);
    if (text != null) el.textContent = text;
    return el;
  }

  var controls = h('div', { 'class': 'viz-controls' });
  var buttons = presets.map(function (p) {
    var b = h('button', { type: 'button', 'class': 'viz-btn' }, p.label);
    b.addEventListener('click', function () {
      st.a = p.a; st.b = p.b; inA.value = p.a; inB.value = p.b; draw();
    });
    controls.appendChild(b);
    return b;
  });

  function field(label, value, key) {
    var row = h('div', { 'class': 'viz-row' });
    var lab = h('label', { 'class': 'viz-label' }, label);
    var inp = h('input', { type: 'text', value: value, maxlength: String(MAX), dir: 'ltr', autocomplete: 'off', spellcheck: 'false' });
    inp.style.cssText = 'font-family:var(--font-mono);font-size:1rem;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);min-width:0;width:16ch;max-width:100%';
    inp.addEventListener('input', function () {
      st[key] = inp.value.replace(/[^A-Za-z]/g, '').toLowerCase().slice(0, MAX);
      draw();
    });
    lab.appendChild(document.createTextNode(' '));
    lab.appendChild(inp);
    row.appendChild(lab);
    return { row: row, inp: inp };
  }
  function slider(label, key, min, max) {
    var row = h('div', { 'class': 'viz-row' });
    var lab = h('label', { 'class': 'viz-label' }, label);
    var inp = h('input', { type: 'range', 'class': 'viz-range', min: String(min), max: String(max), step: '1', value: String(st[key]), 'aria-label': label });
    var out = h('span', { dir: 'ltr' });
    inp.addEventListener('input', function () { st[key] = Number(inp.value); draw(); });
    row.appendChild(lab); row.appendChild(inp); row.appendChild(out);
    return { row: row, inp: inp, out: out };
  }

  var fa = field('רצף A (עמודות)', st.a, 'a');
  var fb = field('רצף B (שורות)', st.b, 'b');
  var inA = fa.inp, inB = fb.inp;
  var win = slider('אורך החלון', 'w', 1, 5);
  var thr = slider('הסף', 't', 1, 5);
  var stage = h('div', { 'class': 'viz-stage' });
  var readout = h('div', { 'class': 'viz-readout', 'aria-live': 'polite' });
  [controls, fa.row, fb.row, win.row, thr.row, stage, readout].forEach(function (el) { root.appendChild(el); });

  function draw() {
    if (st.t > st.w) st.t = st.w;
    win.inp.value = st.w; thr.inp.max = st.w; thr.inp.value = st.t;
    win.out.textContent = st.w; thr.out.textContent = st.t;
    buttons.forEach(function (b, i) {
      b.setAttribute('aria-pressed', String(presets[i].a === st.a && presets[i].b === st.b));
    });
    stage.textContent = '';
    var a = st.a, b = st.b, m = a.length, n = b.length;
    if (!m || !n) { readout.textContent = 'הקלידו אותיות בשני הרצפים.'; return; }

    var dots = [], cell = 26, pad = 26;
    for (var i = 0; i + st.w <= n; i++) {
      for (var j = 0; j + st.w <= m; j++) {
        var k = 0;
        for (var p = 0; p < st.w; p++) if (b[i + p] === a[j + p]) k++;
        if (k >= st.t) dots.push([i, j]);
      }
    }
    var has = {};
    dots.forEach(function (d) { has[d[0] + ',' + d[1]] = true; });

    var W = pad + m * cell + 4, H = pad + n * cell + 4;
    var s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'טבלת נקודות, ' + dots.length + ' נקודות' });
    s.style.cssText = 'direction:ltr;display:block;margin:0 auto;width:100%;max-width:' + Math.round(W * 1.3) + 'px';
    for (var x = 0; x <= m; x++) s.appendChild(svg('line', { x1: pad + x * cell, y1: pad, x2: pad + x * cell, y2: pad + n * cell, style: 'stroke:var(--line)' }));
    for (var y = 0; y <= n; y++) s.appendChild(svg('line', { x1: pad, y1: pad + y * cell, x2: pad + m * cell, y2: pad + y * cell, style: 'stroke:var(--line)' }));
    var txt = 'fill:var(--ink);font:600 13px var(--font-mono)';
    for (var c = 0; c < m; c++) s.appendChild(svg('text', { x: pad + c * cell + cell / 2, y: pad - 8, 'text-anchor': 'middle', style: txt }, a[c]));
    for (var r = 0; r < n; r++) s.appendChild(svg('text', { x: pad - 10, y: pad + r * cell + cell / 2 + 4, 'text-anchor': 'middle', style: txt }, b[r]));
    function cx(j) { return pad + j * cell + cell / 2; }
    function cy(i) { return pad + i * cell + cell / 2; }
    dots.forEach(function (d) {
      if (has[(d[0] + 1) + ',' + (d[1] + 1)]) {
        s.appendChild(svg('line', { x1: cx(d[1]), y1: cy(d[0]), x2: cx(d[1] + 1), y2: cy(d[0] + 1), style: 'stroke:var(--dusty-blue);stroke-width:3' }));
      }
    });
    dots.forEach(function (d) {
      s.appendChild(svg('circle', { cx: cx(d[1]), cy: cy(d[0]), r: 6, style: 'fill:var(--dusty-blue)' }));
    });
    stage.appendChild(s);
    readout.textContent = 'נקודות בטבלה: ' + dots.length + '. נקודה מסומנת בתחילת חלון שיש בו לפחות ' + st.t + ' התאמות מתוך ' + st.w + '.';
  }
  draw();
})();
