/* 07-spiral-loops: Boehm's spiral as drawn in lecture-02-planning.pdf, p. 32, with the four
   sectors of p. 33. Walk it sector by sector: each step lights the stretch of the spiral already
   travelled and lists what the slide places in that sector on that loop. The slide's own items
   only; the first sector carries no per-loop items on the slide, so it shows the sector's role. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="07-spiral-loops"]');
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

  // The four sectors, in the order the spiral passes them (clockwise from top left).
  var SECTORS = [
    { he: 'קביעת מטרות, חלופות ואילוצים', en: 'Determine objectives, alternatives and constraints',
      role: 'מגדירים את המטרות של השלב הזה, את החלופות ואת האילוצים.' },
    { he: 'הערכת חלופות, זיהוי סיכונים וטיפול בהם', en: 'Evaluate alternatives, identify, resolve risks',
      role: 'מעריכים את הסיכונים ומקטינים אותם, למשל בעזרת אב טיפוס.' },
    { he: 'פיתוח ואימות של המוצר ברמה הבאה', en: 'Develop and verify next-level product',
      role: 'בוחרים מודל פיתוח לשלב (כל אחד מהמודלים הכלליים) ומפתחים.' },
    { he: 'תכנון השלב הבא', en: 'Plan next phase',
      role: 'סוקרים את הפרויקט (REVIEW) ומתכננים את הסיבוב הבא.' }
  ];
  // What the slide's drawing puts in sectors 2, 3 and 4 on each loop, from the centre outward.
  var LOOPS = [
    { risk: ['Risk analysis', 'Prototype 1'], dev: ['Concept of Operation'], plan: ['Requirements plan', 'Life-cycle plan'] },
    { risk: ['Risk analysis', 'Prototype 2'], dev: ['S/W requirements', 'Requirement validation'], plan: ['Development plan'] },
    { risk: ['Risk analysis', 'Prototype 3'], dev: ['Product design', 'Design V&V'], plan: ['Integration and test plan'] },
    { risk: ['Risk analysis', 'Operational prototype'], dev: ['Detailed design', 'Code', 'Unit test', 'Integration test', 'Acceptance test', 'Service'], plan: [] }
  ];
  var STEPS = LOOPS.length * 4;   // 16 stops: loop 1 sector 1 ... loop 4 sector 4
  var step = 0;

  // ---- geometry: an Archimedean spiral, clockwise, starting at the top-left diagonal
  var W = 340, H = 340, CX = W / 2, CY = H / 2, R0 = 16, RSTEP = 34; // radius grows RSTEP per loop
  var A0 = -Math.PI;   // pointing left; a quarter-turn clockwise sweeps the top-left sector (y grows downward)
  function pt(t) {               // t in quarter-turns from the start
    var ang = A0 + t * Math.PI / 2, r = R0 + RSTEP * t / 4;
    return [CX + r * Math.cos(ang), CY + r * Math.sin(ang)];
  }
  function pathTo(t1) {
    var d = '', n = Math.max(2, Math.round(t1 * 24));
    for (var i = 0; i <= n; i++) {
      var p = pt(t1 * i / n);
      d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    }
    return d;
  }

  var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'המודל הספירלי: ארבעה רבעים וארבעה סיבובים' });
  svg.setAttribute('dir', 'ltr');
  // quadrant fields; the current one is filled
  var quads = [];
  var QPOS = [[0, 0], [CX, 0], [CX, CY], [0, CY]];
  for (var q = 0; q < 4; q++) {
    var r = s('rect', { x: QPOS[q][0] + 2, y: QPOS[q][1] + 2, width: CX - 4, height: CY - 4, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
    r.style.transition = 'fill .2s var(--ease-out)';
    quads.push(r); svg.appendChild(r);
  }
  svg.appendChild(s('line', { x1: CX, y1: 6, x2: CX, y2: H - 6, stroke: 'var(--line)' }));
  svg.appendChild(s('line', { x1: 6, y1: CY, x2: W - 6, y2: CY, stroke: 'var(--line)' }));
  var QLAB = [['1', 16, 22], ['2', W - 16, 22], ['3', W - 16, H - 12], ['4', 16, H - 12]];
  QLAB.forEach(function (l) {
    svg.appendChild(s('text', { x: l[1], y: l[2], 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--ink-soft)' }, l[0]));
  });
  svg.appendChild(s('path', { d: pathTo(STEPS), fill: 'none', stroke: 'var(--line)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }));
  var done = s('path', { d: pathTo(1), fill: 'none', stroke: 'var(--hl-deep)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  svg.appendChild(done);
  var dot = s('circle', { r: 7, fill: 'var(--hl)', stroke: 'var(--hl-deep)', 'stroke-width': 2 });
  svg.appendChild(dot);

  var stage = el('div', 'viz-stage');
  stage.style.maxWidth = '360px';
  stage.style.margin = '0 auto';
  stage.appendChild(svg);

  var readout = el('div', 'viz-readout viz-readout-prose');
  readout.setAttribute('aria-live', 'polite');
  var head = el('p', null); head.style.margin = '0 0 .35rem'; head.style.fontWeight = '600';
  var role = el('p', null); role.style.margin = '0 0 .35rem';
  var items = el('ul', null); items.style.margin = '0'; items.setAttribute('dir', 'ltr'); items.style.textAlign = 'left';
  readout.appendChild(head); readout.appendChild(role); readout.appendChild(items);

  var note = el('p', 'viz-note');

  var controls = el('div', 'viz-controls');
  var prev = el('button', 'viz-btn', 'הקודם'); prev.type = 'button';
  var next = el('button', 'viz-btn primary', 'הבא ברבע הבא'); next.type = 'button';
  var loopRow = el('div', 'viz-row');
  var loopLab = el('span', 'viz-label', 'קפיצה לסיבוב:');
  loopRow.appendChild(loopLab);
  var loopBtns = [];
  for (var i = 0; i < LOOPS.length; i++) {
    var b = el('button', 'viz-btn', String(i + 1)); b.type = 'button';
    b.setAttribute('aria-label', 'סיבוב ' + (i + 1));
    (function (k) { b.addEventListener('click', function () { go(k * 4); }); })(i);
    loopBtns.push(b); loopRow.appendChild(b);
  }
  controls.appendChild(prev); controls.appendChild(next); controls.appendChild(loopRow);

  root.appendChild(stage);
  root.appendChild(readout);
  root.appendChild(note);
  root.appendChild(controls);

  prev.addEventListener('click', function () { go(step - 1); });
  next.addEventListener('click', function () { go(step + 1); });
  root.addEventListener('keydown', function (e) {
    // arrow keys walk the spiral; in a right-to-left page "left" means forward
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { go(step + 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { go(step - 1); e.preventDefault(); }
  });

  function go(n) { step = Math.max(0, Math.min(STEPS - 1, n)); draw(); }

  function draw() {
    var loop = Math.floor(step / 4), sec = step % 4, L = LOOPS[loop];
    done.setAttribute('d', pathTo(step + 1));
    var p = pt(step + 0.5);
    dot.setAttribute('cx', p[0].toFixed(1)); dot.setAttribute('cy', p[1].toFixed(1));
    quads.forEach(function (r, k) { r.setAttribute('fill', k === sec ? 'var(--hl-soft)' : 'var(--surface-2)'); });
    loopBtns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === loop ? 'true' : 'false'); });
    prev.disabled = step === 0;
    next.disabled = step === STEPS - 1;

    var S = SECTORS[sec];
    head.textContent = 'סיבוב ' + (loop + 1) + ' מתוך 4 · רבע ' + (sec + 1) + ': ' + S.he;
    role.textContent = S.role;
    items.textContent = '';
    var list = sec === 1 ? L.risk : sec === 2 ? L.dev : sec === 3 ? L.plan : [S.en];
    var empty = sec === 3 && !list.length;
    list.forEach(function (t) { items.appendChild(el('li', null, t)); });

    if (sec === 1) note.textContent = 'בכל סיבוב יש ניתוח סיכונים לפני שמפתחים: הסיכונים מוערכים ומטופלים לאורך כל הפרויקט.';
    else if (sec === 2 && loop === 3) note.textContent = 'רק בסיבוב החיצוני מופיעים הקוד, הבדיקות והשירות. הסיבובים הפנימיים עסקו בתפיסה, בדרישות ובתיכון.';
    else if (sec === 2) note.textContent = 'הסיבוב לא קבוע מראש: הלולאות נבחרות לפי מה שנדרש.';
    else if (empty) note.textContent = 'בתרשים אין תוכנית נוספת בסיבוב החיצוני: הוא מסתיים בשירות (Service).';
    else if (sec === 3) note.textContent = 'סוף הסיבוב: סקירה, ותוכנית לסיבוב הבא.';
    else note.textContent = 'כל סיבוב של הספירלה הוא שלב בתהליך.';
  }

  root.tabIndex = -1;
  draw();
})();
