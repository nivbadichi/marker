/* Chapter 26: a walk through a layered architecture (lecture-04-architecture.pdf pp. 23-27).
   Pick a layer whose interface changes; the layer above it, the one that uses its services, is marked.
   The bypass switch shows the disadvantage on p. 24: a high-level layer that talks to lower layers directly.
   The three systems are the lecture's own: the generic stack (p. 25), LIBSYS (p. 26), MHC-PMS (p. 27).
   Plain script, no library. Colours only through the site's CSS tokens. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="26-layer-walk"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function ltr(t) { return '<span dir="ltr">' + t + '</span>'; }

  var SYSTEMS = [
    { key: 'generic', label: 'המבנה הגנרי', src: 'עמ׳ 25', layers: [
      ['User interface'],
      ['User interface management', 'Authentication and authorization'],
      ['Core business logic / application functionality', 'System utilities'],
      ['System support (OS, database etc.)']
    ] },
    { key: 'libsys', label: 'LIBSYS', src: 'עמ׳ 26', layers: [
      ['Web browser interface'],
      ['LIBSYS login', 'Forms and query manager', 'Print manager'],
      ['Distributed search', 'Document retrieval', 'Rights manager', 'Accounting'],
      ['Library index'],
      ['DB1', 'DB2', 'DB3', 'DB4', 'DB5']
    ] },
    { key: 'mhc', label: 'MHC-PMS', src: 'עמ׳ 27', layers: [
      ['Web browser'],
      ['Login', 'Role checking', 'Form and menu manager', 'Data validation'],
      ['Security management', 'Patient info manager', 'Data import and export', 'Report generation'],
      ['Transaction management', 'Patient database']
    ] }
  ];
  var state = { sys: 0, pick: 2, bypass: false };

  /* scoped look: rows, chips, press feedback; hover only on real pointers */
  var css = h('style', null, root);
  var S = '.viz[data-viz="26-layer-walk"] ';
  css.textContent =
    S + '.lw-stack{display:flex;flex-direction:column;gap:.45rem;margin-top:1rem}' +
    S + '.lw-layer{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .6rem;width:100%;text-align:right;' +
      'font:inherit;color:var(--ink);background:var(--surface-2);border:1.5px solid var(--line);border-radius:var(--radius-sm);' +
      'padding:.55rem .75rem;cursor:pointer;transition:background-color .18s var(--ease-out),border-color .18s var(--ease-out),transform .16s var(--ease-out)}' +
    S + '.lw-layer:active{transform:scale(.99)}' +
    S + '.lw-layer:focus-visible{outline:2px solid var(--focus);outline-offset:2px}' +
    '@media (hover:hover) and (pointer:fine){' + S + '.lw-layer:hover{border-color:var(--ink-soft)}}' +
    S + '.lw-layer[aria-pressed="true"]{background:var(--hl-soft);border-color:var(--hl-deep)}' +
    S + '.lw-layer.is-hit{background:var(--err-bg);border-color:var(--err)}' +
    S + '.lw-num{font-family:var(--font-mono);font-size:.78rem;color:var(--ink-soft);min-width:4.2rem}' +
    S + '.lw-chip{font-family:var(--font-mono);font-size:.78rem;background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:.15rem .45rem}' +
    S + '.lw-tag{margin-inline-start:auto;font-size:.78rem;font-weight:600}' +
    S + '.lw-layer.is-hit .lw-tag{color:var(--err-ink)}' +
    S + '.lw-layer[aria-pressed="true"] .lw-tag{color:var(--ink)}' +
    S + '[data-kbd] .lw-layer{transition:none}';

  /* no motion when the change came from the keyboard */
  root.addEventListener('pointerdown', function () { delete root.dataset.kbd; });
  function fromKeys(e) { if (e.detail === 0) root.dataset.kbd = '1'; }

  /* controls: which system, and the bypass switch */
  var ctl = h('div', 'viz-controls', root);
  var sysRow = h('div', 'viz-row', ctl);
  sysRow.setAttribute('role', 'group');
  sysRow.setAttribute('aria-label', 'המערכת מההרצאה');
  h('span', 'viz-label', sysRow, 'מערכת:');
  var sysBtns = SYSTEMS.map(function (s, i) {
    var b = h('button', 'viz-btn', sysRow, s.key === 'generic' ? s.label : ltr(s.label));
    b.type = 'button';
    b.addEventListener('click', function (e) {
      fromKeys(e);
      state.sys = i;
      state.pick = Math.min(2, SYSTEMS[i].layers.length - 1);
      draw();
    });
    return b;
  });
  var byRow = h('div', 'viz-row', ctl);
  var byBtn = h('button', 'viz-btn', byRow, 'השכבה העליונה פונה ישירות לשכבות נמוכות');
  byBtn.type = 'button';
  byBtn.addEventListener('click', function (e) { fromKeys(e); state.bypass = !state.bypass; draw(); });

  h('p', 'viz-label', root, 'לחצו על שכבה כדי לשנות את הממשק שלה. השכבה העליונה בראש הרשימה.');
  var stack = h('div', 'lw-stack', root);
  var note = h('p', 'viz-note', root, '');
  note.setAttribute('aria-live', 'polite');

  function name(i, n) {
    if (i === 0) return 'שכבה 1 (עליונה)';
    if (i === n - 1) return 'שכבה ' + (i + 1) + ' (תחתונה)';
    return 'שכבה ' + (i + 1);
  }

  function draw() {
    var sys = SYSTEMS[state.sys];
    var L = sys.layers, n = L.length, p = state.pick;
    sysBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === state.sys ? 'true' : 'false'); });
    byBtn.setAttribute('aria-pressed', state.bypass ? 'true' : 'false');

    /* who is hit: the layer right above uses p's services; with the bypass, the top layer too */
    var hit = {};
    if (p > 0) hit[p - 1] = true;
    if (state.bypass && p > 1) hit[0] = true;

    stack.innerHTML = '';
    L.forEach(function (comps, i) {
      var row = h('button', 'lw-layer', stack);
      row.type = 'button';
      row.setAttribute('aria-pressed', i === p ? 'true' : 'false');
      if (hit[i]) row.classList.add('is-hit');
      h('span', 'lw-num', row, name(i, n));
      comps.forEach(function (c) { h('span', 'lw-chip', row, ltr(c)); });
      var tag = i === p ? 'הממשק משתנה' : (hit[i] ? 'מושפעת' : '');
      h('span', 'lw-tag', row, tag);
      row.setAttribute('aria-label', name(i, n) + ': ' + comps.join(', ') + (tag ? ' (' + tag + ')' : ''));
      row.addEventListener('click', function (e) { fromKeys(e); state.pick = i; draw(); });
    });

    var hitList = Object.keys(hit).map(Number).sort();
    if (p === 0) {
      note.innerHTML = 'אין בתרשים שכבה מעל השכבה העליונה, ולכן אף שכבה אחרת לא משתמשת בשירותים שלה ואף שכבה לא מושפעת.';
    } else if (hitList.length === 1) {
      note.innerHTML = 'הממשק של ' + name(p, n) + ' משתנה, ורק ' + name(p - 1, n) +
        ' מושפעת: היא השכבה היחידה שמשתמשת בשירותים שלה. זה היתרון שההרצאה מונה: שינוי בממשק של שכבה משפיע רק על השכבה הסמוכה.' +
        (state.bypass && p === 1 ? ' (כאן השכבה העליונה היא ממילא השכבה הסמוכה.)' : '');
    } else {
      note.innerHTML = 'הממשק של ' + name(p, n) + ' משתנה, ומושפעות שתי שכבות: ' + name(p - 1, n) +
        ', שמשתמשת בשירותים שלה, וגם השכבה העליונה, שעוקפת את השכבות שבאמצע ופונה אליה ישירות. זה החיסרון שההרצאה מציינת: בפועל קשה לשמור על הפרדה נקייה בין השכבות.';
    }
    note.innerHTML += ' <span class="viz-label">(' + (sys.key === 'generic' ? sys.label : ltr(sys.label)) + ', ' + sys.src + ')</span>';
  }

  draw();
})();
