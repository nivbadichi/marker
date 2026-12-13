/* Chapter 02: the Patriot clock error. Uptime in hours on a slider; the error grows linearly at
   0.003433 s per hour of uptime when two parts of the calculation use two time representations, and
   stays at zero when all time samples use one timebase (lecture-01-introduction.pdf p. 18).
   No distances, speeds or miss sizes: the slides give only the time error.
   Plain script, no library. Colours only through the site's CSS tokens. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="02-patriot-drift"]');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var RATE = 0.003433;          // seconds of error per hour of uptime (slide p. 18)
  var MAXH = 240;               // ten days on the axis

  function svg(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag, cls, parent, content) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (content != null) e.innerHTML = content;
    if (parent) parent.appendChild(e);
    return e;
  }
  function ltr(t) { return '<span dir="ltr">' + t + '</span>'; }
  function f4(x) { return x.toFixed(4); }

  /* plot area */
  var W = 340, H = 210, L = 46, R = 325, T = 14, B = 168;
  var YMAX = 0.9;
  function X(h) { return L + (h / MAXH) * (R - L); }
  function Y(e) { return B - (e / YMAX) * (B - T); }

  var stage = html('div', 'viz-stage', root);
  var s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', direction: 'ltr',
    'aria-label': 'גרף של סטיית הזמן לפי שעות הפעולה הרצופות: קו עולה כשיש שני ייצוגים של זמן, וקו שטוח באפס כשיש ייצוג אחד' }, stage);
  var mono = 'font-family:var(--font-mono);font-size:11px;fill:var(--ink-soft)';

  /* grid and axes */
  [0, 0.3, 0.6, 0.9].forEach(function (e) {
    svg('line', { x1: L, x2: R, y1: Y(e), y2: Y(e), style: 'stroke:var(--line);stroke-width:1' }, s);
    svg('text', { x: L - 6, y: Y(e) + 3.5, 'text-anchor': 'end', style: mono }, s).textContent = e.toFixed(1);
  });
  [0, 48, 96, 144, 192, 240].forEach(function (h) {
    svg('line', { x1: X(h), x2: X(h), y1: B, y2: B + 4, style: 'stroke:var(--ink-soft);stroke-width:1' }, s);
    svg('text', { x: X(h), y: B + 15, 'text-anchor': 'middle', style: mono }, s).textContent = String(h);
  });
  svg('line', { x1: L, x2: R, y1: B, y2: B, style: 'stroke:var(--ink-soft);stroke-width:1.2' }, s);
  svg('line', { x1: L, x2: L, y1: T - 4, y2: B, style: 'stroke:var(--ink-soft);stroke-width:1.2' }, s);
  svg('text', { x: (L + R) / 2, y: B + 30, 'text-anchor': 'middle', style: mono }, s).textContent = 'זמן פעולה (שעות)';
  svg('text', { x: 11, y: (T + B) / 2, 'text-anchor': 'middle', transform: 'rotate(-90 11 ' + (T + B) / 2 + ')', style: mono }, s).textContent = 'סטייה (שניות)';

  /* the two lines: two representations (rising) and one timebase (flat at zero) */
  var lineTwo = svg('line', { x1: X(0), y1: Y(0), x2: X(MAXH), y2: Y(RATE * MAXH),
    style: 'stroke:var(--err);stroke-width:2.5;stroke-linecap:round;transition:opacity .2s var(--ease-out)' }, s);
  var lineOne = svg('line', { x1: X(0), y1: Y(0) - 1, x2: X(MAXH), y2: Y(0) - 1,
    style: 'stroke:var(--ok);stroke-width:2.5;stroke-linecap:round;transition:opacity .2s var(--ease-out)' }, s);

  /* the moving point */
  var guide = svg('line', { style: 'stroke:var(--ink-soft);stroke-width:1;stroke-dasharray:3 3' }, s);
  var dot = svg('g', {}, s);
  svg('circle', { r: 6.5, style: 'fill:var(--hl);stroke:var(--ink);stroke-width:2' }, dot);
  var tag = svg('text', { y: -12, 'text-anchor': 'middle',
    style: 'font-family:var(--font-mono);font-size:12.5px;font-weight:700;fill:var(--ink)' }, dot);

  /* mode: two representations, or one timebase */
  var modeRow = html('div', 'viz-controls', root);
  html('span', 'viz-label', modeRow, 'ייצוג הזמן בחישוב:');
  var modes = [
    { id: 'two', label: 'שני ייצוגים (כמו בפטריוט)' },
    { id: 'one', label: 'בסיס זמן אחד' }
  ];
  var mode = 'two';
  var modeBtns = modes.map(function (m) {
    var b = html('button', 'viz-btn', modeRow, m.label);
    b.type = 'button';
    b.addEventListener('click', function (e) { mode = m.id; draw(e.detail !== 0); });
    return b;
  });

  /* uptime slider and presets */
  var row = html('div', 'viz-row', root);
  row.style.marginTop = '.75rem';
  var lab = html('label', 'viz-label', row, '');
  var range = html('input', 'viz-range', row);
  range.type = 'range'; range.min = '0'; range.max = String(MAXH); range.step = '1';
  range.id = 'viz02-uptime'; lab.htmlFor = range.id;
  range.setAttribute('dir', 'ltr');

  var presetRow = html('div', 'viz-controls', root);
  html('span', 'viz-label', presetRow, 'זמן פעולה רצוף:');
  var presets = [
    { h: 1, label: 'שעה' },
    { h: 24, label: 'יום' },
    { h: 72, label: '3 ימים' },
    { h: 240, label: '10 ימים' }
  ];
  var presetBtns = presets.map(function (p) {
    var b = html('button', 'viz-btn', presetRow, p.label);
    b.type = 'button';
    b.addEventListener('click', function (e) { hours = p.h; draw(e.detail !== 0); });
    return b;
  });

  var readout = html('div', 'viz-readout viz-readout-prose', root);
  readout.setAttribute('aria-live', 'polite');
  var note = html('p', 'viz-note', root);

  var hours = 24;

  function draw(animate) {
    var err = mode === 'two' ? RATE * hours : 0;
    var x = X(hours), y = Y(err);
    dot.style.transition = animate ? 'transform .22s var(--ease-out)' : 'none';
    dot.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    tag.textContent = f4(err) + ' s';
    tag.setAttribute('text-anchor', hours > MAXH * 0.85 ? 'end' : hours < MAXH * 0.12 ? 'start' : 'middle');
    guide.setAttribute('x1', x); guide.setAttribute('x2', x);
    guide.setAttribute('y1', y); guide.setAttribute('y2', B);
    lineTwo.style.opacity = mode === 'two' ? '1' : '.25';
    lineOne.style.opacity = mode === 'one' ? '1' : '.25';

    range.value = String(hours);
    range.setAttribute('aria-valuetext', hours + ' שעות, סטייה ' + f4(err) + ' שניות');
    lab.textContent = 'שעות פעולה רצופות: ' + hours;
    modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(modes[i].id === mode)); });
    presetBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(presets[i].h === hours)); });

    var days = (hours / 24).toFixed(1);
    if (mode === 'two') {
      readout.innerHTML = 'זמן פעולה: ' + hours + ' שעות (' + days + ' ימים) · סטייה: ' +
        ltr('0.003433 × ' + hours + ' = ' + f4(err) + ' s');
      note.textContent = hours <= 1
        ? 'בזמן פעולה קצר הסטייה זעירה, והמטרות נמצאות במקום הצפוי. כך הבאג נשאר מוסתר.'
        : 'הסטייה גדלה באופן קווי עם זמן הפעולה: פי שניים שעות, פי שניים סטייה. היא לא תלויה בשעון מסוים או במערכת מסוימת.';
    } else {
      readout.innerHTML = 'זמן פעולה: ' + hours + ' שעות (' + days + ' ימים) · סטייה: ' + ltr('0 s');
      note.textContent = 'כשכל דגימות הזמן באותו בסיס, שתי דגימות המכ"ם שמשווים קרובות תמיד בזמן, והסטייה לא מצטברת עם זמן הפעולה.';
    }
  }

  range.addEventListener('input', function () { hours = Number(range.value); draw(false); });
  draw(false);
})();
