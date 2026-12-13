/* Chapter 29: sort the parts of Alternative 01 by the deck's own rule of "right-sized complexity"
   (example-architecture-alternative-01.pdf p. 7: logical isolation for domain modules, physical
   isolation only where security or hardware demands it; placement from the topology on p. 8 and the
   component slides pp. 10-11, 13-14). Plain script, no library. Colours only through CSS tokens. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="29-isolation-sort"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function ltr(t) { return '<span dir="ltr">' + t + '</span>'; }

  var ITEMS = [
    { name: 'מודול ההזדהות וריבוי הדיירים (' + ltr('Auth &amp; Multi-Tenancy') + ')', ok: 'log',
      why: 'מודול עסקי. בטופולוגיה הוא יושב בתוך שרת היישום המרכזי (רכיב 02), והפילוסופיה משאירה את ה-' + ltr('RBAC') + ' בתוך יחידת הפריסה האחת.', pg: '7–8, 10' },
    { name: 'מודול הסנכרון עם הקורס וה-' + ltr('LMS') + ' (' + ltr('Course &amp; LMS Sync') + ')', ok: 'log',
      why: 'מודול עסקי בתוך שרת היישום המרכזי (רכיב 02). אין בו קוד לא מהימן ואין דרישת חומרה, ולכן מספיק בידוד לוגי.', pg: '7–8, 10' },
    { name: 'תהליך הבדיקה עם אישור אנושי (' + ltr('HITL Grading Workflow') + ')', ok: 'log',
      why: 'מודול עסקי בתוך שרת היישום המרכזי (רכיב 02). זו לוגיקה עסקית ומצב, והפילוסופיה משאירה אותם ביחידה האחת.', pg: '7–8, 10' },
    { name: 'המתזמר ומעטפת המגבלות (' + ltr('Agentic Orchestrator &amp; Guardrails') + ')', ok: 'log',
      why: 'בטופולוגיה הוא רכיב 03, אבל הוא מצויר בתוך המסגרת של שרת היישום המרכזי, לא כקופסה נפרדת.', pg: '8, 11' },
    { name: 'מאגר הרצת קוד הסטודנטים (' + ltr('Code Execution Sandbox Pool') + ')', ok: 'phys',
      why: 'קוד לא מהימן: הפילוסופיה מבודדת פיזית "' + ltr('Untrusted code sandboxes') + '". הקוד רץ במכולות חד-פעמיות בלי רשת, עם תקרות זיכרון ומעבד וזמן קצוב של 10 שניות.', pg: '7, 13' },
    { name: 'שרת ההסקה המקומי (' + ltr('vLLM Inference Server') + ')', ok: 'phys',
      why: 'דרישת חומרה: הפילוסופיה מבודדת פיזית את שרתי ההסקה על ה-' + ltr('GPU') + '. בטופולוגיה הוא רכיב 06, קופסה נפרדת.', pg: '7–8, 14' }
  ];
  var PLACE = { log: 'בתוך יחידת הפריסה (בידוד לוגי)', phys: 'מבודד פיזית' };
  var picks = {};

  var css = h('style', null, root);
  var S = '.viz[data-viz="29-isolation-sort"] ';
  css.textContent =
    S + '.is-list{list-style:none;margin:.8rem 0 0;padding:0;display:grid;gap:.55rem}' +
    S + '.is-item{border:1.5px solid var(--line);border-radius:var(--radius-sm);background:var(--surface-2);padding:.6rem .75rem}' +
    S + '.is-item.is-good{border-color:var(--ok);background:var(--ok-bg)}' +
    S + '.is-item.is-bad{border-color:var(--err);background:var(--err-bg)}' +
    S + '.is-name{margin:0 0 .4rem;font-weight:600}' +
    S + '.is-btns{display:flex;flex-wrap:wrap;gap:.4rem}' +
    S + '.is-why{margin:.45rem 0 0}' +
    S + '.viz-btn:active{transform:scale(.97)}' +
    S + '[data-kbd] .viz-btn{transition:none}';

  root.addEventListener('pointerdown', function () { delete root.dataset.kbd; });
  function fromKeys(e) { if (e.detail === 0) root.dataset.kbd = '1'; }

  h('p', 'viz-note', root, 'הכלל של החלופה: לוגיקה עסקית, מצב והרשאות נשארים ביחידת פריסה אחת מחולקת למודולים, ומבודדים פיזית רק במקום שאבטחה או חומרה מחייבות. לכל חלק, בחרו איפה הוא יושב.');
  var tally = h('p', 'viz-label', root, '');
  tally.setAttribute('aria-live', 'polite');
  var list = h('ul', 'is-list', root);
  var rows = ITEMS.map(function (it, i) {
    var li = h('li', 'is-item', list);
    h('p', 'is-name', li, it.name);
    var g = h('div', 'is-btns', li);
    g.setAttribute('role', 'group');
    var bs = {};
    ['log', 'phys'].forEach(function (k) {
      var b = h('button', 'viz-btn', g, PLACE[k]);
      b.type = 'button';
      b.addEventListener('click', function (e) { fromKeys(e); picks[i] = k; draw(); });
      bs[k] = b;
    });
    var why = h('p', 'viz-note is-why', li, '');
    return { li: li, bs: bs, why: why };
  });
  var reset = h('button', 'viz-btn', h('div', 'viz-controls', root), 'להתחיל מחדש');
  reset.type = 'button';
  reset.addEventListener('click', function (e) { fromKeys(e); picks = {}; draw(); });

  function draw() {
    var right = 0, done = 0;
    ITEMS.forEach(function (it, i) {
      var r = rows[i], p = picks[i];
      r.bs.log.setAttribute('aria-pressed', p === 'log' ? 'true' : 'false');
      r.bs.phys.setAttribute('aria-pressed', p === 'phys' ? 'true' : 'false');
      r.li.classList.toggle('is-good', p != null && p === it.ok);
      r.li.classList.toggle('is-bad', p != null && p !== it.ok);
      if (p == null) { r.why.innerHTML = ''; return; }
      done++;
      if (p === it.ok) right++;
      r.why.innerHTML = (p === it.ok ? '<b>נכון.</b> ' : '<b>לא לפי החלופה.</b> ') + it.why +
        ' <span class="viz-label">(עמ׳ ' + it.pg + ')</span>';
    });
    tally.textContent = 'מוינו ' + done + ' מתוך ' + ITEMS.length + ', מהם ' + right + ' לפי החלופה';
  }

  draw();
})();
