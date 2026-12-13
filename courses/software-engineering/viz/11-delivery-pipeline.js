/* 11-delivery-pipeline: the three stages of process-architecture.pdf, p. 20 (CI, Continuous
   Delivery, Continuous Deployment), as one pipeline a change travels through. Pick a mode, send a
   change, and see where it stops: after the automated tests (CI), in staging waiting for a human
   trigger (Continuous Delivery), or in production with no human step (Continuous Deployment).
   A failing test stops the change at the tests in every mode. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="11-delivery-pipeline"]');
  if (!root) return;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var STAGES = [
    { he: 'מיזוג לענף הראשי', sub: 'לפחות פעם ביום' },
    { he: 'בנייה אוטומטית', sub: 'build ו-lint' },
    { he: 'בדיקות אוטומטיות', sub: 'יחידה ואינטגרציה' },
    { he: 'סביבת הכנה', sub: 'staging: מוכן לפריסה' },
    { he: 'סביבת הייצור', sub: 'production' }
  ];
  var MODES = [
    { key: 'ci', btn: 'CI', name: 'אינטגרציה רציפה (Continuous Integration)', last: 2,
      def: 'לפי השקף: מפתחים ממזגים קוד לענף הראשי לפחות פעם ביום, וכל commit מפעיל אוטומטית בנייה, בדיקות סגנון ובדיקות יחידה ואינטגרציה.' },
    { key: 'cdel', btn: 'Continuous Delivery', name: 'אספקה רציפה (Continuous Delivery)', last: 4, gate: true,
      def: 'לפי השקף: התוכנה נשמרת כל הזמן במצב שאפשר לפרוס אותו, בסביבת ההכנה. הדחיפה לייצור מחכה להחלטה מפורשת של אדם או של העסק.' },
    { key: 'cdep', btn: 'Continuous Deployment', name: 'פריסה רציפה (Continuous Deployment)', last: 4,
      def: 'לפי השקף: כל commit שעובר את כל השערים האוטומטיים בצינור נפרס לייצור לבד, בלי שום התערבות אנושית.' }
  ];

  // ---- the pipeline, drawn top to bottom so it reads at phone width
  var stage = el('div', 'viz-stage');
  var list = el('ol', null);
  list.style.cssText = 'list-style:none;margin:0 auto;padding:0;max-width:30rem;display:flex;flex-direction:column;gap:.35rem';
  var rows = STAGES.map(function (st, i) {
    var li = el('li', null);
    li.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.55rem .8rem;border:1px solid var(--line);border-radius:10px;background:var(--surface-2);transition:background-color .2s var(--ease-out),border-color .2s var(--ease-out),opacity .2s var(--ease-out)';
    var names = el('span', null);
    var n = el('span', null, st.he); n.style.fontWeight = '600'; n.style.display = 'block';
    var sub = el('span', 'viz-label', st.sub); sub.style.display = 'block';
    names.appendChild(n); names.appendChild(sub);
    var status = el('span', 'viz-label', '');
    status.style.whiteSpace = 'nowrap';
    li.appendChild(names); li.appendChild(status);
    list.appendChild(li);
    var gate = null;
    if (i === 3) {   // the human trigger sits between staging and production
      gate = el('li', 'viz-label', '');
      gate.style.cssText = 'text-align:center;padding:.1rem 0;transition:opacity .2s var(--ease-out)';
      list.appendChild(gate);
    }
    return { li: li, status: status, gate: gate };
  });
  var gateRow = rows[3].gate;
  stage.appendChild(list);

  var readout = el('div', 'viz-readout viz-readout-prose');
  readout.setAttribute('aria-live', 'polite');
  var head = el('p', null); head.style.margin = '0 0 .35rem'; head.style.fontWeight = '600';
  var body = el('p', null); body.style.margin = '0';
  readout.appendChild(head); readout.appendChild(body);
  var note = el('p', 'viz-note');

  var controls = el('div', 'viz-controls');
  var modeRow = el('div', 'viz-row');
  modeRow.appendChild(el('span', 'viz-label', 'רמה:'));
  var modeBtns = MODES.map(function (m, i) {
    var b = el('button', 'viz-btn', m.btn); b.type = 'button'; b.setAttribute('dir', 'ltr');
    b.addEventListener('click', function () { setMode(i); });
    modeRow.appendChild(b);
    return b;
  });
  var actRow = el('div', 'viz-row');
  var send = el('button', 'viz-btn primary', 'שליחת שינוי'); send.type = 'button';
  var approve = el('button', 'viz-btn', 'אישור פריסה לייצור'); approve.type = 'button';
  var fail = el('button', 'viz-btn', 'בדיקה שנכשלת'); fail.type = 'button';
  actRow.appendChild(send); actRow.appendChild(approve); actRow.appendChild(fail);
  controls.appendChild(modeRow); controls.appendChild(actRow);

  root.appendChild(stage);
  root.appendChild(readout);
  root.appendChild(note);
  root.appendChild(controls);

  var mode = 0, failing = false, pos = -1, state = 'idle', timer = null;
  // state: idle | moving | done-ci | waiting | deployed | failed

  send.addEventListener('click', run);
  approve.addEventListener('click', function () {
    if (state !== 'waiting') return;
    state = 'moving';
    stepTo(4, 4);
  });
  fail.addEventListener('click', function () { failing = !failing; reset(); });

  function setMode(i) { mode = i; reset(); }
  function reset() { clearTimeout(timer); pos = -1; state = 'idle'; draw(); }

  function run() {
    clearTimeout(timer);
    pos = -1; state = 'moving';
    var M = MODES[mode];
    var stopAt = failing ? 2 : (M.gate ? 3 : M.last);
    stepTo(0, stopAt);
  }

  // walk one stage at a time; with reduced motion, land on the end at once
  function stepTo(from, to) {
    if (reduce) { pos = to; finish(); return; }
    pos = from; draw();
    if (from >= to) { finish(); return; }
    timer = setTimeout(function () { stepTo(from + 1, to); }, 340);
  }

  function finish() {
    var M = MODES[mode];
    if (failing && pos === 2) state = 'failed';
    else if (pos === 4) state = 'deployed';
    else if (M.gate && pos === 3) state = 'waiting';
    else state = 'done-ci';
    draw();
  }

  function draw() {
    var M = MODES[mode];
    modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); });
    fail.setAttribute('aria-pressed', failing ? 'true' : 'false');
    approve.disabled = state !== 'waiting';
    send.disabled = state === 'moving';

    rows.forEach(function (r, i) {
      var outside = i > M.last;
      var hot = i === pos && (state === 'moving' || state === 'waiting');
      var passed = i < pos || (i === pos && (state === 'deployed' || state === 'done-ci'));
      var bad = state === 'failed' && i === pos;
      r.li.style.opacity = outside ? '0.45' : '1';
      r.li.style.background = bad ? 'var(--surface-2)' : hot ? 'var(--hl-soft)' : 'var(--surface-2)';
      r.li.style.borderColor = hot || bad ? 'var(--hl-deep)' : 'var(--line)';
      r.status.className = 'viz-label' + (bad ? ' is-bad' : passed ? ' is-good' : '');
      r.status.textContent = outside ? 'מחוץ לצינור'
        : bad ? '✗ נכשלה, השינוי נעצר'
        : passed ? '✓ עבר'
        : hot && state === 'waiting' ? 'מוכן, ממתין'
        : hot ? 'כאן עכשיו'
        : '';
    });
    gateRow.style.opacity = M.gate ? '1' : '0.45';
    gateRow.textContent = M.gate ? 'עצירה: החלטה אנושית או עסקית' : M.key === 'cdep' ? '↓ בלי התערבות אנושית' : '↓';

    head.textContent = M.name;
    note.textContent = M.def;
    if (state === 'idle') body.textContent = failing
      ? 'בשינוי הבא אחת הבדיקות האוטומטיות תיכשל. אפשר לשלוח אותו ולראות איפה הוא נעצר.'
      : 'אפשר לשלוח שינוי ולראות עד לאן הוא מגיע ברמה הזו.';
    else if (state === 'moving') body.textContent = 'השינוי עובר בצינור: ' + STAGES[Math.max(0, pos)].he + '.';
    else if (state === 'failed') body.textContent = 'בדיקה אוטומטית נכשלה, והשינוי לא ממשיך הלאה. זה תפקיד השערים בצינור: הפגם נתפס מוקדם, לפני הייצור.';
    else if (state === 'done-ci') body.textContent = 'השינוי מוזג, נבנה ונבדק. כאן ה-CI נגמר: איך ומתי מגיעים לייצור כבר לא חלק ממנו.';
    else if (state === 'waiting') body.textContent = 'השינוי עבר את כל הבדיקות ומחכה בסביבת ההכנה, במצב שאפשר לפרוס. הפריסה לייצור מחכה לאישור אנושי.';
    else if (state === 'deployed') body.textContent = M.gate
      ? 'אדם אישר, והשינוי נפרס לייצור.'
      : 'השינוי עבר את כל השערים ונפרס לייצור לבד, בלי שאף אדם לחץ על כפתור.';
  }

  root.tabIndex = -1;
  draw();
})();
