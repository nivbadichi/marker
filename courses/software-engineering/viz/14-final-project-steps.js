/* Chapter 14: the final-project life cycle as the project guide lists it (project-guide.pdf p. 7),
   step by step, with what the guide says about each step (p. 12 the supervisor's proposal,
   p. 15 the team, p. 16 the one pager). Steps 3 to 7 are the three parts of the
   pre-requirements phase. Plain script, no library; colours only through the site's tokens.
   No motion: the list and the card change in place, on click and on the keys alike. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="14-final-project-steps"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function css(n, o) { for (var k in o) n.style[k] = o[k]; return n; }

  var PRE = 'שלב הטרום-דרישות';
  var STEPS = [
    { t: 'הצעת פרויקט של המנחה', tag: 'נקודת הלידה',
      who: 'המנחה כותב את ההצעה. המרצה האחראית על סמינר פרויקטי הגמר מציגה אותה, לצד הצעות נוספות, לכל הסטודנטים שרשומים ל"סמינר פרויקטי גמר 1".',
      why: 'זו נקודת ההתחלה של ה-SDLC: נקודת "הלידה" של המערכת.', src: 'עמ׳ 7, 12' },
    { t: '"הקמת" צוות הפרויקט', tag: 'לפני השלב',
      who: 'הסטודנטים מתחלקים לצוותים. כל צוות בוחר 2 או 3 הצעות ומדרג אותן לפי סדר עדיפויות.',
      why: 'אם לפרויקט נרשמו כמה צוותים, המנחה מעודכן ובוחר את הצוות שנראה לו המתאים ביותר. אם נרשם רק צוות אחד, אין צורך בבחירה.', src: 'עמ׳ 7, 15' },
    { t: 'כתיבת one pager', tag: PRE + ' · חלק א׳', pre: true,
      who: 'צוות הסטודנטים מנסח את המסמך.',
      why: 'זה השלב הפורמלי הבא. המסמך מתאר בקווים מאוד כלליים וראשוניים את המערכת שהפרויקט אמור לתכנן ולפתח, ואת הגישה הכללית לתכנון ולפיתוח.', src: 'עמ׳ 7, 16', link: ['17-one-pager.html', 'הפרק על ה-one pager'] },
    { t: 'הגשה', tag: PRE + ' · חלק א׳', pre: true,
      who: 'המסמך מועבר לאישורו ולחתימתו של המנחה.',
      why: 'המדריך מציין את ההגשה לאישור ולחתימה של המנחה.', src: 'עמ׳ 7, 16' },
    { t: 'כתיבת הצעת פרויקט', tag: PRE + ' · חלק ב׳', pre: true,
      who: 'הצוות כותב את הצעת הפרויקט.',
      why: 'המדריך מפנה כאן לקובץ הצעות ורעיונות לפעילויות בשלב ("קובץ הפרומפטים") ולדוגמה להצעת פרויקט.', src: 'עמ׳ 7, 18, 20', link: ['18-project-proposal.html', 'הפרק על הצעת הפרויקט'] },
    { t: 'הגשה', tag: PRE + ' · חלק ב׳', pre: true,
      who: 'המדריך מציין את ההגשה, ולא מפרט למי היא מועברת.',
      why: 'ההגשה סוגרת את חלק ב׳ של שלב הטרום-דרישות.', src: 'עמ׳ 7' },
    { t: '"השלמת" שלב הטרום-דרישות', tag: PRE + ' · חלק ג׳', pre: true,
      who: 'הצוות משלים את הפעילויות של השלב.',
      why: 'החלק האחרון של השלב, לפני שעוברים לדרישות.', src: 'עמ׳ 7', link: ['16-pre-requirements.html', 'הפרק על שלב הטרום-דרישות'] },
    { t: 'כתיבת מסמך SRS', tag: 'שלב הדרישות',
      who: 'הצוות כותב את מסמך הדרישות.',
      why: 'כאן נגמר שלב הטרום-דרישות. אחרי הצעד הזה המדריך משאיר את הרשימה פתוחה ("...").', src: 'עמ׳ 7' }
  ];
  var cur = 0;

  var list = h('ol', null, root);
  css(list, { listStyle: 'none', margin: '0', padding: '0', display: 'grid', gap: '.4rem' });
  list.setAttribute('aria-label', 'שלבי פרויקט הגמר לפי המדריך');

  var rows = STEPS.map(function (s, i) {
    var li = h('li', null, list);
    var b = h('button', 'viz-btn', li);
    b.type = 'button';
    css(b, { width: '100%', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '.5rem', textAlign: 'start', padding: '.5rem .75rem' });
    var num = h('span', null, b, String(i + 1));
    css(num, { fontFamily: 'var(--font-mono)', minWidth: '1.6rem', height: '1.6rem', lineHeight: '1.6rem', textAlign: 'center',
      borderRadius: '999px', background: 'var(--surface)', border: '1px solid var(--line)', fontSize: '.8rem' });
    var title = h('span', null, b, s.t.replace('one pager', '<span dir="ltr">one pager</span>').replace('SRS', '<span dir="ltr">SRS</span>'));
    css(title, { flex: '1 1 10rem' });
    var tag = h('span', null, b, s.tag);
    css(tag, { fontFamily: 'var(--font-ui)', fontWeight: '500', fontSize: '.74rem', padding: '.1rem .5rem', borderRadius: '6px',
      color: s.pre ? 'var(--on-accent)' : 'var(--ink-soft)', background: s.pre ? 'var(--accent)' : 'transparent',
      border: s.pre ? '1px solid transparent' : '1px solid var(--line)' });
    b.addEventListener('click', function () { go(i); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        var j = i + (e.key === 'ArrowDown' ? 1 : -1);
        if (j >= 0 && j < STEPS.length) { go(j); rows[j].focus(); }
      }
    });
    return b;
  });

  var card = h('div', 'viz-note', root);
  css(card, { background: 'var(--surface-2)', borderRadius: 'var(--radius-sm)', padding: '.75rem .9rem', marginTop: '.9rem' });
  card.setAttribute('aria-live', 'polite');

  var ctl = h('div', 'viz-controls', root);
  var prev = h('button', 'viz-btn', ctl, 'הצעד הקודם'); prev.type = 'button';
  var next = h('button', 'viz-btn primary', ctl, 'הצעד הבא'); next.type = 'button';
  var where = h('span', 'viz-label', ctl, '');
  prev.addEventListener('click', function () { if (cur > 0) go(cur - 1); });
  next.addEventListener('click', function () { if (cur < STEPS.length - 1) go(cur + 1); });

  function go(i) {
    cur = i;
    var s = STEPS[i];
    rows.forEach(function (b, k) {
      b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
      b.setAttribute('aria-current', k === i ? 'step' : 'false');
    });
    var html = '<strong>צעד ' + (i + 1) + ': ' + rows[i].children[1].innerHTML + '</strong>' +
      '<br><span class="viz-label">' + s.tag + '</span>' +
      '<p style="margin:.45rem 0 0"><b>מי ומה:</b> ' + s.who + '</p>' +
      '<p style="margin:.35rem 0 0">' + s.why + '</p>';
    if (s.link) html += '<p style="margin:.35rem 0 0"><a href="' + s.link[0] + '">' + s.link[1] + '</a></p>';
    html += '<p class="viz-label" style="margin:.45rem 0 0">מקור: <span dir="ltr">project-guide.pdf</span>, ' + s.src + '</p>';
    card.innerHTML = html;
    prev.disabled = i === 0;
    next.disabled = i === STEPS.length - 1;
    var inPre = STEPS.filter(function (x) { return x.pre; }).length;
    where.textContent = 'צעד ' + (i + 1) + ' מתוך ' + STEPS.length + ' · ' + inPre + ' צעדים בתוך שלב הטרום-דרישות';
  }

  go(0);
})();
