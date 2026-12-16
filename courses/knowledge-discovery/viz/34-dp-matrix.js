/* Dynamic-programming matrix: global (Needleman-Wunsch) or local; click a cell to see its Max(...). */
(function () {
  var root = document.querySelector('.viz[data-viz="34-dp-matrix"]');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var MATCH = 2, MISMATCH = -1, GAP = -2;
  /* top sequence = columns, side sequence = rows */
  var presets = [
    { label: 'הרצפים ACG ו-ATC', top: 'ACG', side: 'ATC' },
    { label: 'הרצפים ACGTG ו-ATCGC', top: 'ACGTG', side: 'ATCGC' }
  ];
  var st = { p: 0, local: false, cell: null };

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
  function fmt(v) { return v < 0 ? '−' + (-v) : String(v); }
  function plus(a, b) { return fmt(a) + (b < 0 ? '−' + (-b) : '+' + b); }

  function fill() {
    var top = presets[st.p].top, side = presets[st.p].side;
    var n = side.length, m = top.length, S = [], from = [], opts = [];
    for (var i = 0; i <= n; i++) {
      S.push([]); from.push([]); opts.push([]);
      for (var j = 0; j <= m; j++) {
        var list = [];
        if (i > 0 && j > 0) {
          var s = side[i - 1] === top[j - 1] ? MATCH : MISMATCH;
          list.push({ d: 'diag', a: S[i - 1][j - 1], b: s, v: S[i - 1][j - 1] + s, name: 'אלכסון' });
        }
        if (i > 0 && (!st.local || j > 0)) list.push({ d: 'up', a: S[i - 1][j], b: GAP, v: S[i - 1][j] + GAP, name: 'מלמעלה' });
        if (j > 0 && (!st.local || i > 0)) list.push({ d: 'left', a: S[i][j - 1], b: GAP, v: S[i][j - 1] + GAP, name: 'משמאל' });
        var best = list.length ? Math.max.apply(null, list.map(function (o) { return o.v; })) : 0;
        if (st.local) best = Math.max(best, 0);
        S[i].push(best);
        from[i].push(st.local && best === 0 ? [] : list.filter(function (o) { return o.v === best; }).map(function (o) { return o.d; }));
        opts[i].push(list);
      }
    }
    return { top: top, side: side, S: S, from: from, opts: opts };
  }

  /* every optimal alignment that ends in cell (i, j) */
  function walk(M, i, j, a, b, path, out) {
    if (out.length >= 6) return;
    var f = M.from[i][j];
    if (!f.length) { out.push({ top: a, side: b, path: path.concat([[i, j]]) }); return; }
    f.forEach(function (d) {
      var di = d === 'left' ? 0 : 1, dj = d === 'up' ? 0 : 1;
      walk(M, i - di, j - dj,
        (dj ? M.top[j - 1] : '-') + a,
        (di ? M.side[i - 1] : '-') + b,
        path.concat([[i, j]]), out);
    });
  }

  function toggle(items, onPick) {
    var row = h('div', { 'class': 'viz-controls' });
    var btns = items.map(function (label, k) {
      var b = h('button', { type: 'button', 'class': 'viz-btn' }, label);
      b.addEventListener('click', function () { onPick(k); st.cell = null; draw(); });
      row.appendChild(b);
      return b;
    });
    root.appendChild(row);
    return btns;
  }

  var presetBtns = toggle(presets.map(function (p) { return p.label; }), function (k) { st.p = k; });
  var modeBtns = toggle(['יישור גלובלי', 'יישור לוקלי'], function (k) { st.local = k === 1; });
  var stage = h('div', { 'class': 'viz-stage' });
  var readout = h('div', { 'class': 'viz-readout', 'aria-live': 'polite' });
  var note = h('div', { 'class': 'viz-note' }, 'התאמה 2+, אי-התאמה 1−, רווח 2−. המסלול המודגש הוא אחד היישורים האופטימליים.');
  root.appendChild(stage); root.appendChild(readout); root.appendChild(note);

  function draw() {
    var M = fill(), n = M.side.length, m = M.top.length;
    presetBtns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === st.p)); });
    modeBtns.forEach(function (b, k) { b.setAttribute('aria-pressed', String((k === 1) === st.local)); });

    var ends = [];
    if (st.local) {
      var max = Math.max.apply(null, M.S.map(function (r) { return Math.max.apply(null, r); }));
      M.S.forEach(function (r, i) { r.forEach(function (v, j) { if (v === max) ends.push([i, j]); }); });
    } else ends.push([n, m]);
    var results = [];
    ends.forEach(function (e) { walk(M, e[0], e[1], '', '', [], results); });

    var sel = st.cell;
    var shown = results[0];
    if (sel) { var own = []; walk(M, sel[0], sel[1], '', '', [], own); shown = own[0]; }
    var onPath = {};
    (shown ? shown.path : []).forEach(function (p) { onPath[p[0] + ',' + p[1]] = true; });

    var cell = 44, pad = 30;
    var W = pad + (m + 1) * cell + 2, H = pad + (n + 1) * cell + 2;
    var s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': 'מטריצת הניקוד' });
    s.style.cssText = 'direction:ltr;display:block;margin:0 auto;width:100%;max-width:' + Math.round(W * 1.15) + 'px';
    var txt = 'fill:var(--ink);font:600 14px var(--font-mono);pointer-events:none';
    for (var c = 0; c <= m; c++) s.appendChild(svg('text', { x: pad + c * cell + cell / 2, y: pad - 10, 'text-anchor': 'middle', style: txt }, c ? M.top[c - 1] : '−'));
    for (var r = 0; r <= n; r++) s.appendChild(svg('text', { x: pad - 14, y: pad + r * cell + cell / 2 + 5, 'text-anchor': 'middle', style: txt }, r ? M.side[r - 1] : '−'));

    M.S.forEach(function (row, i) {
      row.forEach(function (v, j) {
        var x = pad + j * cell, y = pad + i * cell;
        var isSel = sel && sel[0] === i && sel[1] === j;
        var rect = svg('rect', {
          x: x, y: y, width: cell, height: cell, tabindex: '0', role: 'button',
          'aria-label': 'שורה ' + i + ', עמודה ' + j + ', ערך ' + v,
          style: 'cursor:pointer;fill:' + (onPath[i + ',' + j] ? 'var(--hl-soft)' : 'var(--surface)') +
            ';stroke:' + (isSel ? 'var(--ink)' : 'var(--line)') + ';stroke-width:' + (isSel ? 3 : 1)
        });
        function pick() {
          st.cell = [i, j]; draw();
          var again = stage.querySelector('[data-at="' + i + ',' + j + '"]');
          if (again) again.focus({ preventScroll: true });
        }
        rect.setAttribute('data-at', i + ',' + j);
        rect.addEventListener('click', pick);
        rect.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
        });
        s.appendChild(rect);
        s.appendChild(svg('text', { x: x + cell / 2, y: y + cell / 2 + 7, 'text-anchor': 'middle', style: txt }, fmt(v)));
        var arrows = { diag: ['↖', x + 8, y + 12], up: ['↑', x + cell / 2, y + 12], left: ['←', x + 8, y + cell - 4] };
        M.from[i][j].forEach(function (d) {
          s.appendChild(svg('text', { x: arrows[d][1], y: arrows[d][2], 'text-anchor': 'middle', style: 'fill:var(--ink-soft);font-size:11px;pointer-events:none' }, arrows[d][0]));
        });
      });
    });
    stage.textContent = '';
    stage.appendChild(s);

    readout.textContent = '';
    function line(label, code) {
      var p = h('p', {}, label);
      if (code) {
        var span = h('pre', { dir: 'ltr' });
        span.appendChild(h('code', {}, code));
        readout.appendChild(p); readout.appendChild(span);
      } else readout.appendChild(p);
    }
    if (sel) {
      var i = sel[0], j = sel[1], list = M.opts[i][j];
      if (!list.length) line(st.local ? 'תא אתחול: ביישור לוקלי הערך הוא 0.' : 'תא ההתחלה: הערך 0.');
      else {
        var parts = list.map(function (o) { return plus(o.a, o.b); });
        if (st.local) parts.push('0');
        line('חישוב התא: ', 'max(' + parts.join(', ') + ') = ' + fmt(M.S[i][j]));
        line('סדר האפשרויות: ' + list.map(function (o) { return o.name; }).join(', ') + (st.local ? ', אפס.' : '.'));
      }
    } else {
      line((st.local ? 'הציון הלוקלי הגבוה ביותר: ' : 'ציון היישור הגלובלי: ') + fmt(M.S[ends[0][0]][ends[0][1]]) + '. יישורים אופטימליים:');
      var seen = {};
      var blocks = results.map(function (a) { return a.side + '\n' + a.top; }).filter(function (k) {
        if (seen[k]) return false; seen[k] = true; return true;
      });
      line('בכל זוג: למעלה רצף הצד, למטה הרצף העליון.');
      var pre = h('pre', { dir: 'ltr' });
      pre.appendChild(h('code', {}, blocks.join('\n\n')));
      readout.appendChild(pre);
    }
  }
  draw();
})();
