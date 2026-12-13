/* Chapter 16: sort activities into the four parts of phase 0 (sdlc.pdf p. 2-3) or into phase 1
   (sdlc.pdf p. 3-4). One card at a time; each answer gets its reason from the slides.
   Plain script, no library; colours only through the site's tokens; no motion. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="16-phase0-sort"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function css(n, o) { for (var k in o) n.style[k] = o[k]; return n; }

  var BINS = [
    { id: 'a', t: 'א. ניתוח מרחב הבעיה' },
    { id: 'b', t: 'ב. חלופות קונספטואליות' },
    { id: 'c', t: 'ג. פתרונות קיימים' },
    { id: 'd', t: 'ד. טכנולוגיות מאפשרות' },
    { id: 'r', t: 'שלב 1: הדרישות' }
  ];
  var CARDS = [
    { t: 'לתאר את המציאות העסקית של התחום: המונחים, הכללים והחוקים שלו, בלי להניח מראש איך מחשב יממש אותם.', a: 'a',
      why: 'זה מידול ידע התחום (Domain Knowledge Modeling), החלק הראשון של ניתוח מרחב הבעיה.' },
    { t: 'למפות איפה התהליך הידני הנוכחי נתקע: צווארי בקבוק, נקודות כאב וטיפול לקוי.', a: 'a',
      why: 'זיהוי הכשלים במצב הקיים (בתהליך ידני או במערכת ותיקה) שייך לניתוח מרחב הבעיה.' },
    { t: 'לשאול אם הבעיה מתאימה יותר לעיבוד מונחה-אירועים בזמן אמת, או לעיבוד באצוות (Batch).', a: 'b',
      why: 'זו בחינת פרדיגמות, הדוגמה שהשקף נותן לחלופות קונספטואליות.' },
    { t: 'להשוות בין שתי גישות שונות לגמרי לפי המורכבות, הסיכון וגבולות המערכת של כל אחת.', a: 'b',
      why: 'הערכת יתרונות וחסרונות והיתכנות של כל חלופה (Trade-off Assessment) היא חלק מניתוח החלופות.' },
    { t: 'לבדוק אילו מערכות דומות כבר קיימות בשוק או בספרות האקדמית, כדי לא להמציא את הגלגל מחדש.', a: 'c',
      why: 'זו השוואה לפתרונות קיימים (Prior Art): להבין את הסטנדרט המקובל ולזהות כישלונות עבר.' },
    { t: 'לחפש דפוסי עבודה מוכחים בתחומים סמוכים, כהשראה למבנה של הפתרון.', a: 'c',
      why: 'השקף מונה השראה ארכיטקטונית מדפוסים מוכחים בדיסציפלינות סמוכות כחלק מבחינת הפתרונות הקיימים.' },
    { t: 'לוודא שהספריות, הכלים ופרוטוקולי התקשורת שעליהם הפתרון יישען יציבים, עוד לפני בחירת ספק מסוים.', a: 'd',
      why: 'זו בחינת הטכנולוגיות המאפשרות (TRL): המטרה היא לוודא יציבות, לא לבחור ספק.' },
    { t: 'לזהות את כל בעלי העניין: משתמשי קצה, מנהלי מערכת, אנשי אבטחה, רגולטורים.', a: 'r',
      why: 'זיהוי בעלי העניין שייך לשלב הדרישות, שמגדיר באופן פורמלי את מרחב הפתרון.' },
    { t: 'לכתוב לכל פונקציה את הקלטים, תנאי הקדם, הפלטים ותנאי הקצה שלה.', a: 'r',
      why: 'אלה דרישות פונקציונליות, ליבת שלב הדרישות.' },
    { t: 'לקבוע גבול כמותי לזמן התגובה ולתפוקה של המערכת.', a: 'r',
      why: 'זו דרישה לא-פונקציונלית (גבולות ביצועים), גם היא חלק משלב הדרישות.' }
  ];

  var order = CARDS.map(function (_, i) { return i; });
  var cur = 0, score = 0, answered = false;

  var top = h('div', 'viz-row', root);
  var counter = h('span', 'viz-label', top, '');
  var tally = h('span', 'viz-label', top, '');
  tally.setAttribute('aria-live', 'polite');

  var card = h('div', null, root);
  css(card, { background: 'var(--surface-2)', border: '1.5px solid var(--line)', borderRadius: 'var(--radius-sm)',
    padding: '.9rem 1rem', margin: '.75rem 0', fontSize: '1rem', color: 'var(--ink)' });

  var bins = h('div', 'viz-controls', root);
  css(bins, { display: 'flex', flexWrap: 'wrap', gap: '.5rem' });
  bins.setAttribute('role', 'group');
  bins.setAttribute('aria-label', 'לאן שייכת הפעילות');
  var binBtns = BINS.map(function (b) {
    var btn = h('button', 'viz-btn', bins, b.t);
    btn.type = 'button';
    btn.addEventListener('click', function () { answer(b.id, btn); });
    return btn;
  });

  var note = h('div', 'viz-note', root);
  note.setAttribute('aria-live', 'polite');

  var nav = h('div', 'viz-controls', root);
  css(nav, { marginTop: '.75rem' });
  var next = h('button', 'viz-btn primary', nav, 'הפעילות הבאה'); next.type = 'button';
  var reset = h('button', 'viz-btn', nav, 'להתחיל מחדש'); reset.type = 'button';
  next.addEventListener('click', function () { if (cur < order.length - 1) { cur++; show(); binBtns[0].focus(); } });
  reset.addEventListener('click', function () { cur = 0; score = 0; show(); binBtns[0].focus(); });

  function binName(id) { for (var i = 0; i < BINS.length; i++) if (BINS[i].id === id) return BINS[i].t; return ''; }

  function answer(id, btn) {
    if (answered) return;
    answered = true;
    var c = CARDS[order[cur]];
    var ok = id === c.a;
    if (ok) score++;
    binBtns.forEach(function (b, k) {
      b.disabled = true;
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      if (BINS[k].id === c.a) { css(b, { background: 'var(--ok-bg)', borderColor: 'var(--ok-line)', color: 'var(--ok-ink)', opacity: '1' }); }
      else if (b === btn) { css(b, { background: 'var(--err-bg)', borderColor: 'var(--err-line)', color: 'var(--err-ink)', opacity: '1' }); }
    });
    note.innerHTML = (ok ? '<strong>נכון.</strong> ' : '<strong>לא בדיוק.</strong> המקום הנכון: ' + binName(c.a) + '. ') + c.why;
    next.disabled = cur >= order.length - 1;
    tally.textContent = 'נכונות: ' + score + ' מתוך ' + (cur + 1);
    (next.disabled ? reset : next).focus();
    if (cur >= order.length - 1) {
      note.innerHTML += '<br><span class="viz-label">סוף התרגיל: ' + score + ' מתוך ' + order.length + '. ההבחנה המרכזית: ארבעת החלקים של שלב 0 חוקרים את הבעיה ואת האפשרויות, ושלב 1 מגדיר מה המערכת חייבת לעשות.</span>';
    }
  }

  function show() {
    answered = false;
    var c = CARDS[order[cur]];
    card.textContent = c.t;
    counter.textContent = 'פעילות ' + (cur + 1) + ' מתוך ' + order.length;
    tally.textContent = cur === 0 ? '' : 'נכונות: ' + score + ' מתוך ' + cur;
    note.textContent = 'לאן שייכת הפעילות הזו?';
    binBtns.forEach(function (b) {
      b.disabled = false;
      b.setAttribute('aria-pressed', 'false');
      b.style.background = ''; b.style.borderColor = ''; b.style.color = ''; b.style.opacity = '';
    });
    next.disabled = true;
  }

  show();
})();
