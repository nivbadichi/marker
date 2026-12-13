/* Chapter 30: walk the two end-to-end flows of Alternative 01 step by step over its six-part topology
   (example-architecture-alternative-01.pdf: topology p. 8, components pp. 9-14, Flow A pp. 16-17,
   Flow B p. 18). Each step lights the component(s) whose slide describes the mechanism the step names.
   Plain script, no library. Colours only through the site's CSS tokens. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="30-flow-walk"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function ltr(t) { return '<span dir="ltr">' + t + '</span>'; }

  var COMP = {
    c1: { n: '01', t: ltr('Presentation &amp; Adapters'), say: 'רכיב 1' },
    c2: { n: '02', t: ltr('Core Business Modules'), say: 'רכיב 2' },
    c3: { n: '03', t: ltr('Orchestrator &amp; Guardrails') + ' · בתוך 02', say: 'רכיב 3' },
    c4: { n: '04', t: ltr('Postgres + Redis'), say: 'רכיב 4' },
    c5: { n: '05', t: ltr('Worker Pools'), say: 'רכיב 5' },
    c6: { n: '06', t: ltr('vLLM Server'), say: 'רכיב 6' }
  };

  var FLOWS = {
    a: {
      name: 'זרימה A: תמיכה סוקרטית בקוד',
      steps: [
        { t: ltr('Step 1: Student Submits Bug'), d: 'סטודנט שולח באג. המגבלות שלפני ההסקה מאמתות הרשאות (' + ltr('RBAC') + ') ומנקות את הבקשה.',
          on: ['c3'], why: 'רכיב 3 מתאר את ' + ltr('Pre-Inference Guardrails') + ': סינון של מתקפות הזרקה לבקשה, השחרה של מידע אישי (' + ltr('PII') + ') והזרקת היקף ההרשאות של הקורס.', pg: '11, 16' },
        { t: ltr('Step 2: Sandbox Execution'), d: 'מכולה מהדרת את הקוד ולוכדת את פלט השגיאות (' + ltr('stderr') + ').',
          on: ['c5'], why: 'רכיב 5 מתאר את מאגר הרצת הקוד: מכולות חד-פעמיות בלי רשת, עם תקרות זיכרון ומעבד וזמן קצוב של 10 שניות.', pg: '13, 16' },
        { t: ltr('Step 3: Socratic SSE Stream'), d: 'רמז מעוגן נשלח בזרימה, בלי לחשוף את קוד הפתרון.',
          on: ['c3', 'c1'], why: 'רכיב 3 מתאר את ' + ltr('Constrained Socratic Decoding') + ', שאוסר ייצור של קוד פתרון מלא. רכיב 1 מתאר את הצ׳אט של הסטודנטים בפורטל, שמוזרם ב-' + ltr('SSE') + '.', pg: '9, 11, 17' }
      ]
    },
    b: {
      name: 'זרימה B: בדיקת מטלות אסינכרונית ושער אישור',
      steps: [
        { t: ltr('01. Ingest: Moodle Pull'), d: 'ההגשות נמשכות מ-' + ltr('Moodle') + ', והאצווה נכנסת לתור ב-' + ltr('Redis') + '.',
          on: ['c2', 'c4'], why: 'רכיב 2 מתאר סנכרון דו-כיווני עם ה-' + ltr('API') + ' של ' + ltr('Moodle') + ', כולל הגשות. רכיב 4 מתאר את ' + ltr('Redis') + ' כמתווך משימות שמנהל תורי עבודה אסינכרוניים.', pg: '10, 12, 18' },
        { t: ltr('02. Test: Unit Tests'), d: 'בדיקות יחידה רצות בסביבה המבודדת ומפיקות מדדי עבר/נכשל.',
          on: ['c5'], why: 'לפי שקף הרכיב, הקוד של הסטודנטים רץ במאגר ההרצה המבודד (' + ltr('Code Execution Sandbox Pool') + ').', pg: '13, 18' },
        { t: ltr('03. Evaluate: Rubric AI'), d: 'הבינה המלאכותית בודקת לפי המחוון ומחזירה הצעת ציון ב-' + ltr('JSON') + '.',
          on: ['c6', 'c5'], why: 'רכיב 6 מציין את ' + ltr('Qwen2.5-Coder-32B') + ' לקוד ולבדיקה. רכיב 5 מתאר מאגר שמפריד בדיקה המונית של מטלות מהבקשות האינטראקטיביות.', pg: '13–14, 18' },
        { t: ltr('04. HITL Gate: Lecturer Sign-off'), d: 'אישור חובה של המרצה, לפני שהציון מסונכרן ל-' + ltr('Moodle') + '.',
          on: ['c2'], why: 'רכיב 2 מתאר את מודול ' + ltr('HITL Grading Workflow') + ': מכונת מצבים דטרמיניסטית שחוסמת פרסום ציון עד לחתימה מפורשת של המרצה.', pg: '10, 18' }
      ]
    }
  };
  var state = { f: 'a', i: 0 };

  var css = h('style', null, root);
  var S = '.viz[data-viz="30-flow-walk"] ';
  css.textContent =
    S + '.fw-topo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem;margin:.9rem 0}' +
    S + '.fw-box{border:1.5px solid var(--line);border-radius:var(--radius-sm);background:var(--surface-2);padding:.5rem .55rem;font-size:.86rem;line-height:1.4;min-width:0;overflow-wrap:break-word;transition:background-color 160ms var(--ease-out),border-color 160ms var(--ease-out)}' +
    S + '.fw-box.wide{grid-column:1 / -1}' +
    S + '.fw-n{display:block;font-family:var(--font-mono);font-size:.78rem;color:var(--ink-soft)}' +
    S + '.fw-box.is-hot{background:var(--hl-soft);border-color:var(--hl-deep);font-weight:600}' +
    S + '.fw-steps{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .6rem;padding:0;list-style:none}' +
    S + '.fw-card{border-inline-start:3px solid var(--hl-deep);padding:.2rem .8rem}' +
    S + '.fw-card p{margin:.3rem 0}' +
    S + '.viz-btn:active{transform:scale(.97)}' +
    S + '[data-kbd] .fw-box,[data-kbd] .viz-btn{transition:none}';

  root.addEventListener('pointerdown', function () { delete root.dataset.kbd; });
  function fromKeys(e) { if (e.detail === 0) root.dataset.kbd = '1'; }

  var row = h('div', 'viz-controls', root);
  var fBtns = {};
  ['a', 'b'].forEach(function (k) {
    var b = h('button', 'viz-btn', row, FLOWS[k].name);
    b.type = 'button';
    b.addEventListener('click', function (e) { fromKeys(e); state.f = k; state.i = 0; draw(); });
    fBtns[k] = b;
  });

  var steps = h('ol', 'fw-steps', root);
  steps.setAttribute('aria-label', 'השלבים');

  var topo = h('div', 'fw-topo', root);
  topo.setAttribute('aria-hidden', 'true');
  var boxes = {};
  ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].forEach(function (k) {
    boxes[k] = h('div', 'fw-box' + (k === 'c1' || k === 'c2' || k === 'c3' ? ' wide' : ''), topo, '<span class="fw-n">' + COMP[k].n + '</span>' + COMP[k].t);
  });

  var card = h('div', 'fw-card', root);
  card.setAttribute('aria-live', 'polite');

  var nav = h('div', 'viz-controls', root);
  var prev = h('button', 'viz-btn', nav, 'השלב הקודם');
  prev.type = 'button';
  var next = h('button', 'viz-btn primary', nav, 'השלב הבא');
  next.type = 'button';
  prev.addEventListener('click', function (e) { fromKeys(e); if (state.i > 0) { state.i--; draw(); } });
  next.addEventListener('click', function (e) { fromKeys(e); if (state.i < FLOWS[state.f].steps.length - 1) { state.i++; draw(); } });

  function draw() {
    var F = FLOWS[state.f], s = F.steps[state.i];
    ['a', 'b'].forEach(function (k) { fBtns[k].setAttribute('aria-pressed', state.f === k ? 'true' : 'false'); });
    steps.innerHTML = '';
    F.steps.forEach(function (st, j) {
      var li = h('li', null, steps);
      var b = h('button', 'viz-btn', li, st.t);
      b.type = 'button';
      b.setAttribute('aria-pressed', j === state.i ? 'true' : 'false');
      b.addEventListener('click', function (e) { fromKeys(e); state.i = j; draw(); });
    });
    Object.keys(boxes).forEach(function (k) { boxes[k].classList.toggle('is-hot', s.on.indexOf(k) >= 0); });
    var names = s.on.map(function (k) { return COMP[k].say; }).join(' ו');
    card.innerHTML = '<p><b>שלב ' + (state.i + 1) + ' מתוך ' + F.steps.length + ':</b> ' + s.d + '</p>' +
      '<p><b>איפה זה קורה:</b> ' + names + '. ' + s.why + '</p>' +
      '<p class="viz-label">עמ׳ ' + s.pg + '</p>';
    prev.disabled = state.i === 0;
    next.disabled = state.i === F.steps.length - 1;
  }

  draw();
})();
