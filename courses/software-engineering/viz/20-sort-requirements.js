/* Chapter 20: sort the lecture's own sample requirements (lecture-03-requirements.pdf pp. 8, 12, 15, 17, 20).
   Pick a requirement, then the kind it belongs to. Only requirements whose kind a slide states are used.
   Works with mouse, touch and keyboard (all controls are real buttons); no drag. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="20-sort-requirements"]');
  if (!root) return;

  var BINS = [
    { id: 'fr', label: 'פונקציונלית' },
    { id: 'product', label: 'לא פונקציונלית: מוצר' },
    { id: 'org', label: 'לא פונקציונלית: ארגונית' },
    { id: 'ext', label: 'לא פונקציונלית: חיצונית' },
    { id: 'domain', label: 'דרישת תחום' }
  ];
  var ITEMS = [
    { text: 'משתמש יוכל לחפש ברשימות התורים של כל המרפאות.', cat: 'fr', page: 8,
      hint: 'הדרישה מתארת משהו שהמשתמש עושה במערכת, שירות שהיא נותנת.',
      why: 'עמ׳ 8 מביא אותה כדרישה פונקציונלית של מערכת ה-MHC-PMS: שירות שהמערכת נותנת.' },
    { text: 'המערכת תפיק בכל יום, לכל מרפאה, רשימה של המטופלים שצפויים להגיע לתור באותו יום.', cat: 'fr', page: 8,
      hint: 'זו פעולה שהמערכת מבצעת, לא אילוץ על האופן שבו היא עובדת.',
      why: 'עמ׳ 8: דרישה פונקציונלית, תוצר שהמערכת מפיקה.' },
    { text: 'כל איש צוות שמשתמש במערכת יזוהה באופן ייחודי לפי מספר העובד שלו, בן 8 ספרות.', cat: 'fr', page: 8,
      hint: 'זה נשמע כמו אבטחה, אבל בדקו באיזו רשימה השקף שם אותה.',
      why: 'זה נשמע כמו אבטחה, אבל עמ׳ 8 מונה אותה בין הדרישות הפונקציונליות של MHC-PMS.' },
    { text: 'המערכת תהיה זמינה לכל המרפאות בשעות העבודה הרגילות (שני עד שישי, 08:30–17:30). ההשבתה בשעות האלה לא תעלה על 5 שניות ביום.', cat: 'product', page: 15,
      hint: 'הדרישה קובעת איך המוצר שנמסר מתנהג, ולא מה הוא עושה.',
      why: 'עמ׳ 15: דרישת מוצר. היא קובעת איך המוצר שנמסר מתנהג (זמינות).' },
    { text: 'משתמשי המערכת יזדהו בעזרת כרטיס הזיהוי של רשות הבריאות.', cat: 'org', page: 15,
      hint: 'שאלו מאין הדרישה באה: מהמוצר, מנהלי הארגון, או מגורם מחוץ למערכת ולתהליך.',
      why: 'עמ׳ 15: דרישה ארגונית. היא נובעת מהמדיניות והנהלים של הארגון.' },
    { text: 'המערכת תיישם את הוראות הפרטיות שבתקן HStan-03-2006-priv.', cat: 'ext', page: 15,
      html: 'המערכת תיישם את הוראות הפרטיות שבתקן <span dir="ltr">HStan-03-2006-priv</span>.',
      hint: 'התקן לא נכתב בארגון ולא נוגע להתנהגות המוצר עצמו.',
      why: 'עמ׳ 15: דרישה חיצונית. היא באה מגורם מחוץ למערכת ולתהליך הפיתוח שלה.' },
    { text: 'אחרי 4 שעות הדרכה, צוות רפואי יוכל להשתמש בכל הפונקציות של המערכת, ומשתמשים מנוסים יעשו בממוצע לא יותר מ-2 שגיאות בשעה.', cat: 'product', page: 17,
      hint: 'זו דרישת שימושיות. חפשו בעץ שבעמ׳ 12 תחת איזה ענף שימושיות יושבת.',
      why: 'עמ׳ 17 מציג אותה כגרסה שאפשר לבדוק של דרישת שימושיות, ובעץ שבעמ׳ 12 שימושיות יושבת תחת דרישות מוצר.' },
    { text: 'מערכת הגנת הרכבות תחשב את התאוטה של הרכבת כך: Dtrain = Dcontrol + Dgradient.', cat: 'domain', page: 20,
      html: 'מערכת הגנת הרכבות תחשב את התאוטה של הרכבת כך: <span dir="ltr">D<sub>train</sub> = D<sub>control</sub> + D<sub>gradient</sub></span>.',
      hint: 'החישוב בא מעולם הרכבות עצמו, ולא מהלקוח או מהארגון.',
      why: 'עמ׳ 20: דרישת תחום. היא באה מתחום הפעולה של המערכת, ומי שלא מכיר את התחום יתקשה להבין אותה.' }
  ];
  var START = function () { return ITEMS.map(function () { return null; }); };
  var state = { pick: null, placed: START() };

  function html(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function binLabel(id) {
    for (var i = 0; i < BINS.length; i++) if (BINS[i].id === id) return BINS[i].label;
    return '';
  }

  /* ---- step 1: the requirements ---- */
  var step1 = html('p', 'viz-label', '1. בחרו דרישה מהשקפים');
  step1.style.margin = '0 0 .5rem';
  var list = html('div');
  list.setAttribute('role', 'group');
  list.setAttribute('aria-label', 'הדרישות מהשקפים');
  list.style.display = 'grid';
  list.style.gap = '.45rem';
  var itemBtns = ITEMS.map(function (it, i) {
    var b = html('button', 'viz-btn');
    b.type = 'button';
    b.style.display = 'flex';
    b.style.flexWrap = 'wrap';
    b.style.justifyContent = 'space-between';
    b.style.alignItems = 'baseline';
    b.style.gap = '.25rem .75rem';
    b.style.width = '100%';
    b.style.textAlign = 'start';
    b.style.whiteSpace = 'normal';
    b.style.fontFamily = 'var(--font-ui)';
    b.style.fontWeight = '500';
    b.style.lineHeight = '1.5';
    b.style.touchAction = 'manipulation';
    var t = html('span');
    if (it.html) t.innerHTML = it.html; else t.textContent = it.text;
    var tag = html('span');
    tag.style.fontSize = '.8rem';
    tag.style.fontWeight = '700';
    tag.style.fontFamily = 'var(--font-display)';
    b.appendChild(t);
    b.appendChild(tag);
    b.addEventListener('click', function () { state.pick = i; render(); });
    list.appendChild(b);
    return { btn: b, tag: tag };
  });

  /* ---- step 2: the kinds ---- */
  var step2 = html('p', 'viz-label', '2. בחרו לאיזה סוג היא שייכת');
  step2.style.margin = '1rem 0 0';
  var bins = html('div', 'viz-controls');
  bins.style.marginTop = '.5rem';
  bins.setAttribute('role', 'group');
  bins.setAttribute('aria-label', 'סוגי הדרישות');
  var binBtns = BINS.map(function (bin) {
    var b = html('button', 'viz-btn', bin.label);
    b.type = 'button';
    b.style.touchAction = 'manipulation';
    b.addEventListener('click', function () { place(bin.id); });
    bins.appendChild(b);
    return b;
  });

  var note = html('p', 'viz-note');
  note.setAttribute('aria-live', 'polite');
  var score = html('p', 'viz-label');
  score.style.margin = '.4rem 0 0';
  var actions = html('div', 'viz-controls');
  var showAll = html('button', 'viz-btn', 'הצגת כל התשובות');
  showAll.type = 'button';
  showAll.addEventListener('click', function () {
    state.placed = ITEMS.map(function (it) { return it.cat; });
    state.pick = null;
    note.textContent = 'כל הדרישות במקומן. שימו לב לשתי דרישות הזיהוי: מספר העובד (עמ׳ 8) פונקציונלי, וכרטיס הזיהוי (עמ׳ 15) ארגוני.';
    render();
  });
  var reset = html('button', 'viz-btn', 'איפוס');
  reset.type = 'button';
  reset.addEventListener('click', function () {
    state.pick = null;
    state.placed = START();
    note.textContent = '';
    render();
  });
  actions.appendChild(showAll);
  actions.appendChild(reset);

  root.appendChild(step1);
  root.appendChild(list);
  root.appendChild(step2);
  root.appendChild(bins);
  root.appendChild(note);
  root.appendChild(score);
  root.appendChild(actions);

  function place(binId) {
    if (state.pick == null) return;
    var it = ITEMS[state.pick];
    if (binId === it.cat) {
      state.placed[state.pick] = binId;
      note.textContent = 'נכון. ' + it.why;
      state.pick = null;
    } else {
      note.textContent = 'עוד לא. ' + it.hint;
    }
    render();
  }

  function render() {
    var done = 0;
    itemBtns.forEach(function (o, i) {
      var p = state.placed[i];
      o.btn.setAttribute('aria-pressed', String(state.pick === i));
      if (p) {
        done++;
        o.tag.textContent = binLabel(p) + ' · עמ׳ ' + ITEMS[i].page;
        o.tag.className = 'is-good';
        o.btn.style.borderColor = state.pick === i ? '' : 'var(--ok-line)';
      } else {
        o.tag.textContent = '';
        o.tag.className = '';
        o.btn.style.borderColor = '';
      }
    });
    binBtns.forEach(function (b) { b.disabled = state.pick == null; });
    score.textContent = 'במקום: ' + done + ' מתוך ' + ITEMS.length;
  }

  render();
})();
