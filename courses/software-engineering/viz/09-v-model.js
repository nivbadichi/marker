/* 09-v-model: the V-Model slide of process-architecture.pdf, p. 9. Each definition stage on the
   left arm is paired with the test level on the right arm that checks it; the apex pairs coding
   with unit testing. A toggle folds the same eight stages into a plain waterfall staircase, where
   the tests come only at the end (process-models.pdf, p. 2), so the pairing is lost. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="09-v-model"]');
  if (!root) return;

  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function s(tag, attrs, text) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  // The slide's four pairs, top of the V first. Wording of the slide in "en".
  var PAIRS = [
    { btn: 'דרישות',
      def: { he: 'ניתוח דרישות', en: 'Requirements Analysis' },
      base: 'System & Software Requirements Spec (SRS)',
      test: { he: 'בדיקות קבלה', en: 'Acceptance Testing (Validation)' },
      note: 'הקצה העליון: הדרישות נבדקות בבדיקות הקבלה, וזה התיקוף.' },
    { btn: 'ארכיטקטורה',
      def: { he: 'ארכיטקטורת מערכת', en: 'System Architecture' },
      base: 'System Architecture & Interface Control (ICD)',
      test: { he: 'בדיקות מערכת', en: 'System Testing (NFR & End-to-End)' },
      note: 'הארכיטקטורה נבדקת בבדיקות מערכת: מקצה לקצה, ומול הדרישות הלא פונקציונליות.' },
    { btn: 'תכן מפורט',
      def: { he: 'תכן מפורט של המודולים', short: 'תכן מפורט', en: 'Detailed Module Design' },
      base: 'Software Design Description (SDD) & Schemas',
      test: { he: 'בדיקות אינטגרציה', en: 'Integration Testing (API & Component)' },
      note: 'התכן המפורט נבדק בבדיקות אינטגרציה: האם הרכיבים והממשקים עובדים יחד.' },
    { btn: 'מימוש',
      def: { he: 'מימוש', en: 'Coding & Static Analysis' },
      base: null,
      test: { he: 'בדיקות יחידה', en: 'Unit Testing (Component Verification)' },
      note: 'בקודקוד ה-V: הקוד נכתב ונבדק ברמת הרכיב הבודד.' }
  ];

  // ---- geometry (viewBox units)
  var W = 400, H = 262, NW = 120, NH = 28, AW = 88;
  // V layout: [left x-centre, right x-centre, y-centre] per pair
  var VPOS = [[70, 330, 26], [100, 300, 84], [130, 270, 142], [152, 248, 214]];
  // waterfall staircase: the eight stages in the order a pure waterfall runs them
  var ORDER = [['d', 0], ['d', 1], ['d', 2], ['d', 3], ['t', 3], ['t', 2], ['t', 1], ['t', 0]];
  function stairPos(i) { return [64 + i * 39, 18 + i * 32]; }

  var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img',
    'aria-label': 'מודל ה-V: כל שלב הגדרה מול רמת הבדיקה שבודקת אותו' });
  svg.setAttribute('dir', 'ltr');

  var arms = s('polyline', { points: '40,26 200,232 360,26', fill: 'none', stroke: 'var(--line)', 'stroke-width': 10,
    'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: 0.55 });
  arms.style.transition = 'opacity .24s var(--ease-out)';
  svg.appendChild(arms);
  var armLabL = s('text', { x: 8, y: 252, direction: 'ltr', 'font-size': 11, fill: 'var(--ink-soft)' }, 'הגדרה ותכן');
  var armLabR = s('text', { x: W - 8, y: 252, direction: 'ltr', 'text-anchor': 'end', 'font-size': 11, fill: 'var(--ink-soft)' }, 'אינטגרציה ובדיקות');
  [armLabL, armLabR].forEach(function (t) { t.style.transition = 'opacity .24s var(--ease-out)'; svg.appendChild(t); });

  // pairing lines (one per pair, drawn under the nodes)
  var links = PAIRS.map(function (p, i) {
    var v = VPOS[i], w = i === 3 ? AW : NW;
    var line = s('line', { x1: v[0] + w / 2, y1: v[2], x2: v[1] - w / 2, y2: v[2],
      stroke: 'var(--line)', 'stroke-width': 2, 'stroke-dasharray': '4 4' });
    line.style.transition = 'opacity .24s var(--ease-out)';
    svg.appendChild(line);
    return line;
  });

  function node(label, w, pairIndex) {
    var g = s('g', { 'data-pair': pairIndex });
    g.style.transition = 'none';
    g.style.cursor = 'pointer';
    var r = s('rect', { x: -w / 2, y: -NH / 2, width: w, height: NH, rx: 8,
      fill: 'var(--surface-2)', stroke: 'var(--line)', 'stroke-width': 1.5 });
    r.style.transition = 'fill .2s var(--ease-out), stroke .2s var(--ease-out)';
    var t = s('text', { x: 0, y: 4.5, 'text-anchor': 'middle', 'font-size': 12.5, fill: 'var(--ink)' }, label);
    g.appendChild(r); g.appendChild(t);
    g.addEventListener('click', function () { select(pairIndex); });
    svg.appendChild(g);
    return { g: g, r: r };
  }
  var defs = PAIRS.map(function (p, i) { return node(p.def.short || p.def.he, i === 3 ? AW : NW, i); });
  var tests = PAIRS.map(function (p, i) { return node(p.test.he, i === 3 ? AW : NW, i); });

  var stage = el('div', 'viz-stage');
  stage.style.maxWidth = '460px';
  stage.style.margin = '0 auto';
  stage.appendChild(svg);

  var readout = el('div', 'viz-readout viz-readout-prose');
  readout.setAttribute('aria-live', 'polite');
  var head = el('p', null); head.style.margin = '0 0 .35rem'; head.style.fontWeight = '600';
  var lines = el('ul', null); lines.style.margin = '0';
  readout.appendChild(head); readout.appendChild(lines);
  var note = el('p', 'viz-note');

  var controls = el('div', 'viz-controls');
  var pairRow = el('div', 'viz-row');
  pairRow.appendChild(el('span', 'viz-label', 'שלב:'));
  var pairBtns = PAIRS.map(function (p, i) {
    var b = el('button', 'viz-btn', p.btn); b.type = 'button';
    b.addEventListener('click', function () { select(i); });
    pairRow.appendChild(b);
    return b;
  });
  var modeRow = el('div', 'viz-row');
  modeRow.appendChild(el('span', 'viz-label', 'צורה:'));
  var vBtn = el('button', 'viz-btn', 'מודל ה-V'); vBtn.type = 'button';
  var wBtn = el('button', 'viz-btn', 'מפל מים'); wBtn.type = 'button';
  vBtn.addEventListener('click', function () { setMode('v'); });
  wBtn.addEventListener('click', function () { setMode('w'); });
  modeRow.appendChild(vBtn); modeRow.appendChild(wBtn);
  controls.appendChild(pairRow); controls.appendChild(modeRow);

  root.appendChild(stage);
  root.appendChild(readout);
  root.appendChild(note);
  root.appendChild(controls);

  root.addEventListener('keydown', function (e) {
    if (e.target && e.target.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { select(Math.min(PAIRS.length - 1, cur + 1)); e.preventDefault(); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { select(Math.max(0, cur - 1)); e.preventDefault(); }
  });

  var cur = 0, mode = 'v';

  function place(n, x, y) { n.g.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }

  function layout() {
    if (mode === 'v') {
      PAIRS.forEach(function (p, i) { place(defs[i], VPOS[i][0], VPOS[i][2]); place(tests[i], VPOS[i][1], VPOS[i][2]); });
    } else {
      ORDER.forEach(function (o, k) { var q = stairPos(k); place(o[0] === 'd' ? defs[o[1]] : tests[o[1]], q[0], q[1]); });
    }
    var on = mode === 'v' ? '1' : '0';
    arms.style.opacity = mode === 'v' ? '0.55' : '0';
    armLabL.style.opacity = on; armLabR.style.opacity = on;
    links.forEach(function (l, i) { l.style.opacity = mode === 'v' ? (i === cur ? '1' : '0.6') : '0'; });
  }

  function li(label, text, ltr) {
    var item = el('li', null);
    item.appendChild(document.createTextNode(label + ' '));
    var sp = el('span', null, text);
    if (ltr) sp.setAttribute('dir', 'ltr');
    item.appendChild(sp);
    return item;
  }

  function draw() {
    var P = PAIRS[cur];
    PAIRS.forEach(function (p, i) {
      var hot = i === cur;
      [defs[i], tests[i]].forEach(function (n) {
        n.r.setAttribute('fill', hot ? 'var(--hl-soft)' : 'var(--surface-2)');
        n.r.setAttribute('stroke', hot ? 'var(--hl-deep)' : 'var(--line)');
      });
      links[i].setAttribute('stroke', hot ? 'var(--hl-deep)' : 'var(--line)');
      pairBtns[i].setAttribute('aria-pressed', hot ? 'true' : 'false');
    });
    vBtn.setAttribute('aria-pressed', mode === 'v' ? 'true' : 'false');
    wBtn.setAttribute('aria-pressed', mode === 'w' ? 'true' : 'false');
    layout();

    head.textContent = P.def.he + ' מול ' + P.test.he;
    lines.textContent = '';
    lines.appendChild(li('שלב ההגדרה:', P.def.en, true));
    lines.appendChild(li('התוצר שעליו נשען השלב:', P.base || 'בשקף אין תוצר נפרד לקודקוד', !!P.base));
    lines.appendChild(li('רמת הבדיקה שמולו:', P.test.en, true));

    if (mode === 'v') note.textContent = P.note;
    else note.textContent = 'במפל המים השלבים עוברים בזה אחר זה, והבדיקות נדחות לסוף התהליך. שני השלבים המסומנים רחוקים זה מזה, ואין ביניהם קשר ישיר.';
  }

  function select(i) { cur = i; draw(); }
  function setMode(m) { mode = m; draw(); }

  root.tabIndex = -1;
  draw();
  // place the nodes once without motion, then let later changes animate
  void root.offsetWidth;
  defs.concat(tests).forEach(function (n) { n.g.style.transition = 'transform .32s var(--ease-io)'; });
})();
