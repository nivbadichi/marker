/* Chapter 28: where the four layers of a client-server system run, in the three models of the lecture
   (lecture-04-architecture.pdf: two-tier thin and fat client pp. 60-63, multi-tier pp. 64-65,
   the use tables pp. 66-67). Every consequence shown is the slide's own; where a slide is silent the
   readout says so. Plain script, no library. Colours only through the site's CSS tokens. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="28-client-split"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function ltr(t) { return '<span dir="ltr">' + t + '</span>'; }

  var L = {
    pres: 'הצגה (' + ltr('Presentation') + ')',
    app:  'עיבוד היישום (' + ltr('Application processing') + ')',
    dm:   'ניהול נתונים (' + ltr('Data management') + ')',
    db:   'בסיס נתונים (' + ltr('Database') + ')'
  };

  var MODELS = {
    thin: {
      name: 'לקוח רזה',
      cols: [
        { side: 'client', title: 'לקוח', items: ['pres'] },
        { side: 'server', title: 'שרת', items: ['app', 'dm', 'db'] }
      ],
      gist: 'רק שכבת ההצגה רצה אצל הלקוח. כל השאר (עיבוד היישום, ניהול הנתונים ובסיס הנתונים) רץ על השרת.',
      load: 'החיסרון הגדול לפי ההרצאה: עומס עיבוד כבד גם על השרת וגם על הרשת.',
      version: 'ההרצאה מציינת את בעיית ההתקנה רק עבור לקוח שמן. על לקוח רזה היא לא אומרת כאן דבר.',
      uses: ['מערכות ותיקות (' + ltr('legacy') + ') שבהן לא מעשי להפריד בין עיבוד היישום לניהול הנתונים; המערכת הוותיקה משמשת כשרת, וממשק גרפי מותקן אצל הלקוח',
             'יישומים עתירי חישוב עם מעט ניהול נתונים או בלי, כמו מהדרים',
             'יישומים עתירי נתונים (עיון ושאילתות) עם עיבוד קל; גלישה ברשת היא הדוגמה הנפוצה ביותר'],
      pg: '60–61, 63, 66'
    },
    fat: {
      name: 'לקוח שמן',
      cols: [
        { side: 'client', title: 'לקוח', items: ['pres', 'app'] },
        { side: 'server', title: 'שרת', items: ['dm', 'db'] }
      ],
      gist: 'חלק מעיבוד היישום או כולו רץ אצל הלקוח. ניהול הנתונים ובסיס הנתונים נשארים על השרת.',
      load: 'לפי ההרצאה, יותר עיבוד מועבר ללקוח, כי עיבוד היישום רץ אצלו מקומית.',
      version: 'מורכב יותר מלקוח רזה, בעיקר בניהול: כל גרסה חדשה של היישום צריכה להיות מותקנת אצל כל הלקוחות.',
      uses: ['יישומים שבהם תוכנת מדף אצל הלקוח מבצעת את עיבוד היישום (ההרצאה נותנת ' + ltr('Microsoft Excel') + ' כדוגמה)',
             'יישומים שדורשים עיבוד חישובי כבד של נתונים, כמו הדמיית נתונים',
             'אפליקציות לנייד שבהן אין ודאות שיהיה חיבור לאינטרנט, ולכן אפשר עיבוד מקומי על מידע שמור מבסיס הנתונים'],
      pg: '60, 62–63, 67'
    },
    multi: {
      name: 'רב-שכבתי (שלוש שכבות)',
      cols: [
        { side: 'client', title: 'שכבה 1: לקוחות', items: ['pres'] },
        { side: 'web', title: 'שכבה 2: שרת ' + ltr('Web'), items: ['app', 'dm'] },
        { side: 'dbs', title: 'שכבה 3: שרת בסיס נתונים', items: ['db'] }
      ],
      gist: 'כל שכבה היא תהליך נפרד שיכול לרוץ על מעבד אחר. בדוגמת הבנק: הלקוחות מדברים עם שרת ה-' + ltr('Web') + ' ב-' + ltr('HTTPS') + ', והוא שולח שאילתות ' + ltr('SQL') + ' לשרת בסיס הנתונים.',
      load: 'לפי ההרצאה, ההפרדה הזו נמנעת מבעיות הסקיילביליות והביצועים של לקוח רזה דו-שכבתי.',
      version: 'לפי ההרצאה, ההפרדה הזו נמנעת גם מבעיות ניהול המערכת של לקוח שמן.',
      uses: ['יישומים בקנה מידה גדול, עם מאות או אלפי לקוחות',
             'יישומים שבהם גם הנתונים וגם היישום משתנים לעיתים קרובות',
             'יישומים שמשלבים נתונים מכמה מקורות'],
      pg: '64–65, 67'
    }
  };
  var ORDER = ['thin', 'fat', 'multi'];
  var state = { m: 'thin', q: 'load', from: null };

  var css = h('style', null, root);
  var S = '.viz[data-viz="28-client-split"] ';
  css.textContent =
    S + '.cs-stage{display:grid;gap:.6rem;margin:.9rem 0}' +
    S + '.cs-col{border:1.5px solid var(--line);border-radius:var(--radius-sm);background:var(--surface-2);padding:.6rem .7rem;min-width:0}' +
    S + '.cs-col h4{margin:0 0 .45rem;font-size:.92rem;color:var(--ink-soft);font-weight:600}' +
    S + '.cs-chip{display:block;margin:.3rem 0;padding:.35rem .55rem;border-radius:var(--radius-sm);background:var(--surface);border:1.5px solid var(--line);font-size:.92rem;transition:background-color 160ms var(--ease-out),border-color 160ms var(--ease-out)}' +
    S + '.cs-chip.is-moved{background:var(--hl-soft);border-color:var(--hl-deep)}' +
    S + '.cs-out{border-inline-start:3px solid var(--hl-deep);padding:.2rem .8rem;margin:.6rem 0}' +
    S + '.cs-out p{margin:.3rem 0}' +
    S + '.cs-uses{margin:.3rem 0 0;padding-inline-start:1.2rem}' +
    S + '.viz-btn:active{transform:scale(.97)}' +
    S + '[data-kbd] .cs-chip,[data-kbd] .viz-btn{transition:none}' +
    '@media (min-width:560px){' + S + '.cs-stage{grid-auto-flow:column;grid-auto-columns:1fr}}';

  root.addEventListener('pointerdown', function () { delete root.dataset.kbd; });
  function fromKeys(e) { if (e.detail === 0) root.dataset.kbd = '1'; }

  var row1 = h('div', 'viz-controls', root);
  h('span', 'viz-label', row1, 'המודל:');
  var mBtns = {};
  ORDER.forEach(function (k) {
    var b = h('button', 'viz-btn', row1, MODELS[k].name);
    b.type = 'button';
    b.addEventListener('click', function (e) { fromKeys(e); if (k !== state.m) { state.from = state.m; state.m = k; } draw(); });
    mBtns[k] = b;
  });

  var stage = h('div', 'cs-stage', root);
  var gist = h('p', 'viz-note', root, '');

  var row2 = h('div', 'viz-controls', root);
  h('span', 'viz-label', row2, 'מה קורה כש...');
  var Q = { load: 'מספר הלקוחות גדל', version: 'יוצאת גרסה חדשה של היישום', uses: 'מתי משתמשים בזה' };
  var qBtns = {};
  ['load', 'version', 'uses'].forEach(function (k) {
    var b = h('button', 'viz-btn', row2, Q[k]);
    b.type = 'button';
    b.addEventListener('click', function (e) { fromKeys(e); state.q = k; draw(); });
    qBtns[k] = b;
  });
  var out = h('div', 'cs-out', root);
  out.setAttribute('aria-live', 'polite');

  function where(m, item) {
    for (var i = 0; i < MODELS[m].cols.length; i++) {
      if (MODELS[m].cols[i].items.indexOf(item) >= 0) return MODELS[m].cols[i].side;
    }
    return '';
  }

  function draw() {
    var M = MODELS[state.m];
    ORDER.forEach(function (k) { mBtns[k].setAttribute('aria-pressed', state.m === k ? 'true' : 'false'); });
    Object.keys(qBtns).forEach(function (k) { qBtns[k].setAttribute('aria-pressed', state.q === k ? 'true' : 'false'); });
    stage.innerHTML = '';
    M.cols.forEach(function (c) {
      var col = h('div', 'cs-col', stage);
      h('h4', null, col, c.title);
      c.items.forEach(function (it) {
        var chip = h('span', 'cs-chip', col, L[it]);
        /* mark a layer that runs somewhere else than in the model shown before */
        if (state.from && where(state.from, it) !== c.side) {
          chip.classList.add('is-moved');
          h('span', 'viz-label', chip, ' · עבר מקום');
        }
      });
    });
    gist.innerHTML = M.gist;
    if (state.q === 'uses') {
      out.innerHTML = '<p><b>לפי טבלת השימושים:</b></p><ul class="cs-uses"><li>' + M.uses.join('</li><li>') + '</li></ul>' +
        '<p class="viz-label">עמ׳ ' + M.pg + '</p>';
    } else {
      out.innerHTML = '<p>' + M[state.q] + '</p><p class="viz-label">עמ׳ ' + M.pg + '</p>';
    }
  }

  draw();
})();
