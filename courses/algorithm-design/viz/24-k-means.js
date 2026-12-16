/* Chapter 24: k-means with k = 2, one half-step per press (assign, then update).
   The coordinates are approximated from the pictures on clustering.pdf pp. 21-23 (the slides give no numbers):
   11 points, both first centroids on data points, and the pink cluster grows 3, 4, 5, 6 points. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="24-k-means"]');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var P = [[1, 2], [3, 2], [4, 1.95], [5.3, 1.85], [5.9, 1.8], [6.5, 1.95], [8.1, 3], [8.8, 3.8], [9.3, 4.6], [9.9, 5.4], [10.4, 6.2]];
  var START = [P[0], P[7]];
  var COL = ['var(--err)', 'var(--dusty-blue)'];   /* fixed hues: --accent changes with the unit colour */
  var st;

  function svg(tag, attrs, style, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (style) e.setAttribute('style', style);
    if (parent) parent.appendChild(e);
    return e;
  }
  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  function X(x) { return 14 + (x - 0.5) * 30; }
  function Y(y) { return 196 - (y - 1) * 32; }

  var stage = el('div', 'viz-stage', root);
  var plot = svg('svg', { viewBox: '0 0 330 220', role: 'img', direction: 'ltr',
    'aria-label': 'נקודות במישור, שני מרכזי כובד כריבועים, וצבע לפי האשכול של כל נקודה' }, '', stage);
  var dots = P.map(function (p) {
    return svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: 6 }, '', plot);
  });
  var squares = [0, 1].map(function (k) {
    return svg('rect', { width: 18, height: 18, rx: 2 }, 'fill:none;stroke:' + COL[k] + ';stroke-width:2.6', plot);
  });

  var controls = el('div', 'viz-controls', root);
  var next = el('button', 'viz-btn primary', controls);
  next.type = 'button';
  var reset = el('button', 'viz-btn', controls);
  reset.type = 'button';
  reset.textContent = 'איפוס';
  var note = el('p', 'viz-note', root);
  note.setAttribute('aria-live', 'polite');

  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function assign() { return P.map(function (p) { return dist(p, st.c[0]) <= dist(p, st.c[1]) ? 0 : 1; }); }
  function means() {
    return [0, 1].map(function (k) {
      var q = P.filter(function (_, i) { return st.a[i] === k; });
      return [0, 1].map(function (d) { return q.reduce(function (s, p) { return s + p[d]; }, 0) / q.length; });
    });
  }
  function counts() {
    var n = st.a.filter(function (v) { return v === 0; }).length;
    return 'באשכול האדום ' + n + ' נקודות, ובאשכול הכחול ' + (P.length - n) + '.';
  }

  function draw(message) {
    P.forEach(function (_, i) {
      var k = st.a ? st.a[i] : -1;
      dots[i].setAttribute('style', 'fill:' + (k < 0 ? 'var(--ink-soft)' : COL[k]) + ';stroke:var(--surface);stroke-width:1.5');
    });
    st.c.forEach(function (c, k) {
      squares[k].setAttribute('x', X(c[0]) - 9);
      squares[k].setAttribute('y', Y(c[1]) - 9);
    });
    next.textContent = st.done ? 'הסתיים' : st.next === 'assign' ? 'שיוך נקודות' : 'עדכון מרכזים';
    next.disabled = st.done;
    note.textContent = message;
  }

  function start() {
    st = { c: [START[0].slice(), START[1].slice()], a: null, next: 'assign', round: 0, done: false };
    draw('שני מרכזים התחלתיים יושבים על נקודות נתונים. הנקודות עוד לא משויכות.');
  }

  next.addEventListener('click', function () {
    if (st.next === 'assign') {
      var a = assign();
      var moved = st.a ? a.filter(function (v, i) { return v !== st.a[i]; }).length : a.length;
      var first = !st.a;
      st.a = a;
      if (!moved) {
        st.done = true;
        draw('אף נקודה לא עברה אשכול: האלגוריתם התכנס. ' + counts());
        return;
      }
      st.round++;
      st.next = 'update';
      draw('סיבוב ' + st.round + ': ' + (first ? 'כל נקודה שויכה למרכז הקרוב. ' : 'מספר הנקודות שעברו אשכול: ' + moved + '. ') + counts());
    } else {
      st.c = means();
      st.next = 'assign';
      draw('כל מרכז עבר לממוצע של הנקודות באשכול שלו.');
    }
  });
  reset.addEventListener('click', start);
  start();
})();
