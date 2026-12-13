/* See courses/_template/course.js for what every field means.
   This course links out: the lecturer's own course site holds all the material.
   Each chapter here is a short page of links to one unit there. When a unit marked
   "soon" is published on that site, give it an id and a page like the others. */
window.COURSE = {
  id: 'automata',
  title: 'מבוא לאוטומטים ושפות פורמליות',
  titleEn: 'Introduction to Automata and Formal Languages',
  subtitle: 'שנקר · הנדסת תוכנה',
  lecturer: '',
  intro: '<p>איך מתארים שפה באופן פורמלי, ואילו מודלים חישוביים מסוגלים לזהות אותה. החומר של הקורס נמצא באתר הקורס של המרצה: שיעורים, כלי תרגול אינטראקטיביים, מילון מושגים ודף נוסחאות. כל פרק כאן מוביל ליחידה אחת שם.</p><p><a class="btn" href="https://dvirross.com/he/courses/automata-formal-languages" target="_blank" rel="noopener">לאתר הקורס של המרצה ↗</a></p><p>יחידות 4, 6 ו-7 עדיין בהכנה באתר המרצה, ויופיעו כאן כשיתפרסמו.</p>',
  banner: null,
  units: [
    { title: 'מילים ושפות פורמליות', modules: [ { id: 'u1-words-and-languages', title: 'מילים ושפות פורמליות', short: 'מילים ושפות', desc: 'מילים, הגדרות אינדוקטיביות ופעולות על מילים ועל שפות', minutes: 2, sources: [] } ] },
    { title: 'אוטומט סופי דטרמיניסטי ושפות רגולריות', modules: [ { id: 'u2-dfa', title: 'אוטומט סופי דטרמיניסטי ושפות רגולריות', short: 'אוטומט דטרמיניסטי', desc: 'הגדרה ותכנון של אוטומט סופי דטרמיניסטי, משלים ומכפלה, ומזעור', minutes: 2, sources: [] } ] },
    { title: 'אוטומט סופי לא דטרמיניסטי', modules: [ { id: 'u3-nfa', title: 'אוטומט סופי לא דטרמיניסטי', short: 'אוטומט לא דטרמיניסטי', desc: 'מסלול וקבלה, אוטומט החזקה, ומעברי ε', minutes: 2, sources: [] } ] },
    { title: 'ביטויים רגולריים', modules: [ { soon: true, title: 'ביטויים רגולריים', when: 'בהכנה באתר המרצה', desc: 'היחידה עדיין בהכנה באתר המרצה. כשתתפרסם, הקישור אליה יופיע כאן.' } ] },
    { title: 'למת הניפוח', modules: [ { id: 'u5-pumping-lemma', title: 'למת הניפוח', short: 'למת הניפוח', desc: 'משחק למת הניפוח: הפרכת רגולריות', minutes: 2, sources: [] } ] },
    { title: 'שפות חסרות הקשר', modules: [ { soon: true, title: 'שפות חסרות הקשר', when: 'בהכנה באתר המרצה', desc: 'היחידה עדיין בהכנה באתר המרצה. כשתתפרסם, הקישור אליה יופיע כאן.' } ] },
    { title: 'אוטומט מחסנית', modules: [ { soon: true, title: 'אוטומט מחסנית', when: 'בהכנה באתר המרצה', desc: 'היחידה עדיין בהכנה באתר המרצה. כשתתפרסם, הקישור אליה יופיע כאן.' } ] },
    { title: 'מושגים וסימונים', modules: [ { id: 'u8-terms-and-notation', title: 'מושגים וסימונים', short: 'מושגים וסימונים', desc: 'מילון מושגים וסימונים ודף נוסחאות', minutes: 2, sources: [] } ] }
  ],
  resources: []
};
