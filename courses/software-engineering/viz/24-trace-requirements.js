/* Chapter 24: trace the lecturer's example in both directions (example-user-classes.pdf p. 19, the
   "from classes to requirements" table). Pick a requirement group to see the classes it comes from,
   or a class to see the groups derived from it. Only the links the slide states are used.
   All controls are real buttons; nothing moves, only highlighting changes. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="24-trace-requirements"]');
  if (!root) return;

  var GROUPS = [
    { id: 'TEN', code: 'REQ-TEN', label: 'דיירים מבודדים', from: ['UC-02'] },
    { id: 'COD', code: 'REQ-COD', label: 'עזרה סוקרטית בקוד', from: ['UC-01'] },
    { id: 'GRD', code: 'REQ-GRD', label: 'משוב, טיוטת ציון ושער חתימה', from: ['UC-01', 'UC-03'] },
    { id: 'SEC', code: 'REQ-SEC / REQ-PRF', label: 'מודלים מקומיים, עטיפת קלט, מכסות', from: ['UC-04', 'AA-01', 'AA-02'] }
  ];
  var CLASSES = [
    { id: 'UC-01', label: 'סטודנט' },
    { id: 'UC-02', label: 'מרצה' },
    { id: 'UC-03', label: 'מתרגל' },
    { id: 'UC-04', label: 'מנהל המערכת' },
    { id: 'AA-01', label: 'הזרקת הוראות' },
    { id: 'AA-02', label: 'מיצוי משאבים' }
  ];
  var state = { kind: null, id: null };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function ltr(text) {
    var s = el('span', null, text);
    s.setAttribute('dir', 'ltr');
    s.style.fontFamily = 'var(--font-display)';
    s.style.fontWeight = '700';
    return s;
  }
  function makeBtn(code, label) {
    var b = el('button', 'viz-btn');
    b.type = 'button';
    b.style.display = 'flex';
    b.style.flexDirection = 'column';
    b.style.alignItems = 'flex-start';
    b.style.gap = '.15rem';
    b.style.textAlign = 'start';
    b.style.whiteSpace = 'normal';
    b.style.lineHeight = '1.4';
    b.style.touchAction = 'manipulation';
    b.style.fontFamily = 'var(--font-ui)';
    b.appendChild(ltr(code));
    var l = el('span', null, label);
    l.style.fontWeight = '500';
    b.appendChild(l);
    return b;
  }
  function column(title, aria) {
    var wrap = el('div');
    var h = el('p', 'viz-label', title);
    h.style.margin = '0 0 .5rem';
    var g = el('div');
    g.setAttribute('role', 'group');
    g.setAttribute('aria-label', aria);
    g.style.display = 'grid';
    g.style.gap = '.45rem';
    wrap.appendChild(h);
    wrap.appendChild(g);
    return { wrap: wrap, group: g };
  }

  var grid = el('div');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(15rem, 1fr))';
  grid.style.gap = '1rem';

  var left = column('קבוצות הדרישות', 'קבוצות הדרישות');
  var right = column('המחלקות שמהן הן נגזרות', 'מחלקות המשתמשים');
  grid.appendChild(left.wrap);
  grid.appendChild(right.wrap);

  var groupBtns = GROUPS.map(function (g) {
    var b = makeBtn(g.code, g.label);
    b.addEventListener('click', function () { select('group', g.id); });
    left.group.appendChild(b);
    return b;
  });
  var classBtns = CLASSES.map(function (c) {
    var b = makeBtn(c.id, c.label);
    b.addEventListener('click', function () { select('class', c.id); });
    right.group.appendChild(b);
    return b;
  });

  var note = el('p', 'viz-note', 'בחרו קבוצת דרישות או מחלקה, בכל צד.');
  note.setAttribute('aria-live', 'polite');
  var actions = el('div', 'viz-controls');
  var clear = el('button', 'viz-btn', 'ניקוי הבחירה');
  clear.type = 'button';
  clear.addEventListener('click', function () { state.kind = null; state.id = null; render(); });
  actions.appendChild(clear);

  root.appendChild(grid);
  root.appendChild(note);
  root.appendChild(actions);

  function select(kind, id) {
    if (state.kind === kind && state.id === id) { state.kind = null; state.id = null; }
    else { state.kind = kind; state.id = id; }
    render();
  }

  function linked(groupId, classId) {
    for (var i = 0; i < GROUPS.length; i++) {
      if (GROUPS[i].id === groupId) return GROUPS[i].from.indexOf(classId) !== -1;
    }
    return false;
  }

  function mark(b, on, chosen) {
    b.setAttribute('aria-pressed', String(chosen));
    b.style.borderColor = on && !chosen ? 'var(--ok-line)' : '';
    b.classList.toggle('is-good', on && !chosen);
    b.style.opacity = state.kind && !on && !chosen ? '.55' : '';
  }

  function render() {
    GROUPS.forEach(function (g, i) {
      var chosen = state.kind === 'group' && state.id === g.id;
      var on = state.kind === 'class' && linked(g.id, state.id);
      mark(groupBtns[i], on, chosen);
    });
    CLASSES.forEach(function (c, i) {
      var chosen = state.kind === 'class' && state.id === c.id;
      var on = state.kind === 'group' && linked(state.id, c.id);
      mark(classBtns[i], on, chosen);
    });
    if (!state.kind) {
      note.textContent = 'בחרו קבוצת דרישות או מחלקה, בכל צד.';
    } else if (state.kind === 'group') {
      var g = GROUPS.filter(function (x) { return x.id === state.id; })[0];
      note.textContent = g.code + ' נגזרת מ: ' + g.from.join(', ') + ' (עמ׳ 19).';
    } else {
      var hits = GROUPS.filter(function (x) { return x.from.indexOf(state.id) !== -1; })
        .map(function (x) { return x.code; });
      note.textContent = 'מ-' + state.id + ' נגזרות בשקף: ' + hits.join(', ') + ' (עמ׳ 19).';
    }
  }

  render();
})();
