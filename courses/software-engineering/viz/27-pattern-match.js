/* Chapter 27: match a case to an architectural pattern by the "When used" row of each pattern table
   (lecture-04-architecture.pdf: MVC p. 16, blackboard pp. 19-20, layered p. 24, repository p. 29,
   client-server p. 32, pipe and filter pp. 34-35, event bus p. 41).
   The cases are the lecture's own systems or neutral new ones. Plain script, no library.
   Colours only through the site's CSS tokens. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="27-pattern-match"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function ltr(t) { return '<span dir="ltr">' + t + '</span>'; }

  /* the "When used" row of each table, in Hebrew, with its page */
  var P = {
    mvc:   { name: ltr('MVC'), when: 'יש כמה דרכים להציג את הנתונים ולעבוד איתם, או שהדרישות העתידיות לאינטראקציה ולהצגה לא ידועות', pg: 16 },
    board: { name: 'לוח שחור', when: 'אין אסטרטגיית פתרון דטרמיניסטית ידועה, ומודולים מתמחים עובדים כל אחד על חלק מהבעיה', pg: 19 },
    layer: { name: 'שכבות', when: 'בונים יכולות חדשות מעל מערכות קיימות, הפיתוח מפוזר בין צוותים שכל אחד אחראי על שכבה, או שיש דרישה לאבטחה רב-שכבתית', pg: 24 },
    repo:  { name: 'מאגר', when: 'נוצרות כמויות גדולות של מידע שצריך לשמור לאורך זמן, או שהמערכת מונחית נתונים והכנסת נתון למאגר מפעילה פעולה', pg: 29 },
    cs:    { name: 'שרת-לקוח', when: 'צריך לגשת לנתונים בבסיס נתונים משותף ממגוון מקומות, או שהעומס משתנה ואפשר לשכפל שרתים', pg: 32 },
    pipe:  { name: 'צינור ומסננים', when: 'יש עיבוד נתונים (באצוות או בטרנזקציות) שבו הקלט עובר שלבים נפרדים עד שנוצר פלט; לא ממש מתאים למערכות אינטראקטיביות', pg: 35 },
    bus:   { name: ltr('Event bus'), when: 'מקורות מפרסמים הודעות לערוצים, ומאזינים שנרשמו לערוץ מקבלים הודעה; ההרצאה מונה פיתוח לאנדרואיד ושירותי התראות', pg: 41 }
  };
  var ORDER = ['mvc', 'board', 'layer', 'repo', 'cs', 'pipe', 'bus'];

  var CASES = [
    { text: 'ספריית סרטים: קטלוג, סרטים ותמונות נשמרים בשרתים נפרדים, ולקוחות בכמה מקומות ניגשים אליהם דרך האינטרנט. בערבים העומס גדל.',
      ok: 'cs', why: 'נתונים משותפים שניגשים אליהם ממקומות שונים, ושרתים שאפשר לשכפל כשהעומס משתנה. זו בדיוק דוגמת ספריית הסרטים מההרצאה.' },
    { text: 'סביבת פיתוח: עורכי תרשימים, מחוללי קוד ומנתח תכנון. כל כלי מייצר מידע על התכנון, והמידע צריך להיות זמין לכל הכלים האחרים לאורך כל חיי הפרויקט.',
      ok: 'repo', why: 'כמויות גדולות של מידע שנשמר לאורך זמן, וכלים שלא מדברים זה עם זה אלא דרך המאגר. זו דוגמת ה-' + ltr('IDE') + ' מההרצאה.' },
    { text: 'הנהלת חשבונות: פעם בלילה קוראים את החשבוניות שהוצאו, מזהים תשלומים, מנפיקים קבלות, ולמי שלא שילם מנפיקים תזכורת.',
      ok: 'pipe', why: 'עיבוד נתונים באצווה, בשלבים נפרדים, כשכל שלב מבצע טרנספורמציה אחת ומעביר את התוצאה הלאה. זו דוגמת החשבוניות מההרצאה.' },
    { text: 'פענוח אותות סונאר: כמה מודולים מתמחים מנסים לזהות חלקים באות, אין סדר ידוע מראש שבו כדאי להפעיל אותם, והפתרונות החלקיים נבנים בהדרגה.',
      ok: 'board', why: 'אין אסטרטגיית פתרון דטרמיניסטית, ומודולים מתמחים עובדים על חלקים ומשתפים מבנה נתונים. פענוח סונאר הוא אחד השימושים שההרצאה מונה.' },
    { text: 'אפליקציה לטלפון: כשמגיעה הודעה חדשה, כמה רכיבים שונים צריכים לדעת על כך (המונה על הסמל, רשימת ההודעות, הצליל). הרכיב שמקבל את ההודעה לא אמור להכיר אותם.',
      ok: 'bus', why: 'מקור מפרסם הודעה לערוץ, וכל מי שנרשם לערוץ מקבל אותה, בלי שהמקור יכיר את המאזינים. ההרצאה מונה פיתוח לאנדרואיד ושירותי התראות.' },
    { text: 'לוח מכירות: אותם נתונים מוצגים כטבלה, כגרף וכמפה, וההנהלה עוד לא יודעת אילו תצוגות תבקש בשנה הבאה.',
      ok: 'mvc', why: 'כמה דרכים להציג את אותם נתונים, ודרישות תצוגה עתידיות שלא ידועות. שתי הסיבות שבשורה "מתי משתמשים" של ' + ltr('MVC') + '.' },
    { text: 'ארגון בונה פורטל עובדים חדש מעל מערכת שכר ותיקה. צוות אחד אחראי על הממשק, צוות אחר על ההרשאות וצוות שלישי על החיבור למערכת הישנה. יש רמות סיווג שונות למידע.',
      ok: 'layer', why: 'בנייה מעל מערכת קיימת, צוות לכל שכבה ואבטחה רב-שכבתית: שלוש הסיבות שבשורה "מתי משתמשים" של ארכיטקטורת שכבות.' },
    { text: 'מערכת מסמכים: כשמסמך חדש נכנס למאגר המרכזי, הכנסתו עצמה מפעילה כלי שמפיק ממנו תקציר.',
      ok: 'repo', why: 'מערכת מונחית נתונים, שבה הכנסת נתון למאגר מפעילה פעולה או כלי. זו השורה השנייה ב"מתי משתמשים" של המאגר.' },
    { text: 'תוכנת ציור: המשתמש גורר צורות ורואה מיד את התוצאה, גם בקנבס וגם ברשימת השכבות שבצד.',
      ok: 'mvc', why: 'מערכת אינטראקטיבית עם שתי תצוגות של אותם נתונים. ' + ltr('MVC') + ' מתאים לזה, וצינור ומסננים, לפי ההרצאה, לא ממש מתאים למערכות אינטראקטיביות.' }
  ];

  var state = { i: 0, picked: null, tried: {}, firstRight: 0, done: {} };

  /* scoped look */
  var css = h('style', null, root);
  var S = '.viz[data-viz="27-pattern-match"] ';
  css.textContent =
    S + '.pm-case{margin:0;padding:.8rem .95rem;background:var(--surface-2);border:1.5px solid var(--line);border-radius:var(--radius-sm);line-height:1.7}' +
    S + '.pm-head{display:flex;justify-content:space-between;align-items:center;gap:.5rem}' +
    S + '.pm-opts{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.8rem}' +
    S + '.viz-btn.is-right{background:var(--ok-bg);border-color:var(--ok);color:var(--ok-ink)}' +
    S + '.viz-btn.is-wrong{background:var(--err-bg);border-color:var(--err);color:var(--err-ink)}' +
    S + '.viz-btn:active{transform:scale(.97)}' +
    S + '.pm-fb{margin-top:.8rem;min-height:3.2em}' +
    S + '[data-kbd] .viz-btn{transition:none}';

  root.addEventListener('pointerdown', function () { delete root.dataset.kbd; });
  function fromKeys(e) { if (e.detail === 0) root.dataset.kbd = '1'; }

  var head = h('div', 'pm-head', root);
  var count = h('span', 'viz-label', head, '');
  var tally = h('span', 'viz-label', head, '');
  var card = h('p', 'pm-case', root, '');
  h('p', 'viz-label', root, 'איזו תבנית מתאימה? בחרו לפי השורה "מתי משתמשים" של כל טבלה.');
  var opts = h('div', 'pm-opts', root);
  opts.setAttribute('role', 'group');
  opts.setAttribute('aria-label', 'התבניות');
  var btns = {};
  ORDER.forEach(function (k) {
    var b = h('button', 'viz-btn', opts, P[k].name);
    b.type = 'button';
    b.addEventListener('click', function (e) { fromKeys(e); pick(k); });
    btns[k] = b;
  });
  var fb = h('p', 'viz-note pm-fb', root, '');
  fb.setAttribute('aria-live', 'polite');
  var nav = h('div', 'viz-controls', root);
  var prev = h('button', 'viz-btn', nav, 'המקרה הקודם');
  prev.type = 'button';
  var next = h('button', 'viz-btn primary', nav, 'המקרה הבא');
  next.type = 'button';
  prev.addEventListener('click', function (e) { fromKeys(e); go(-1); });
  next.addEventListener('click', function (e) { fromKeys(e); go(1); });

  function go(d) {
    state.i = (state.i + d + CASES.length) % CASES.length;
    state.picked = null;
    draw();
  }

  function pick(k) {
    var c = CASES[state.i];
    state.picked = k;
    var t = state.tried[state.i] || (state.tried[state.i] = {});
    if (!state.done[state.i]) {
      if (k === c.ok && !Object.keys(t).length) state.firstRight++;
      if (k === c.ok) state.done[state.i] = true;
    }
    t[k] = true;
    draw();
  }

  function draw() {
    var c = CASES[state.i];
    var t = state.tried[state.i] || {};
    count.textContent = 'מקרה ' + (state.i + 1) + ' מתוך ' + CASES.length;
    tally.textContent = 'נכון בניסיון ראשון: ' + state.firstRight;
    card.innerHTML = c.text;
    ORDER.forEach(function (k) {
      var b = btns[k];
      b.classList.toggle('is-right', !!t[k] && k === c.ok);
      b.classList.toggle('is-wrong', !!t[k] && k !== c.ok);
      b.setAttribute('aria-pressed', state.picked === k ? 'true' : 'false');
    });
    var k = state.picked;
    if (!k) {
      fb.innerHTML = state.done[state.i] ? '<span class="is-good">המקרה הזה כבר נפתר.</span> ' + c.why : '';
    } else if (k === c.ok) {
      fb.innerHTML = '<b class="is-good">נכון.</b> ' + c.why + ' <span class="viz-label">(עמ׳ ' + P[k].pg + ')</span>';
    } else {
      fb.innerHTML = '<b class="is-bad">לא מתאים.</b> ' + 'לפי ההרצאה, התבנית ' + P[k].name + ' מתאימה כאשר ' + P[k].when +
        '. המקרה הזה לא מתאר את זה. נסו שוב. <span class="viz-label">(עמ׳ ' + P[k].pg + ')</span>';
    }
  }

  draw();
})();
