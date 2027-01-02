/* See courses/_template/course.js for what every field means.
   This course links out: the lecturer's own course site holds all the material.
   Each chapter here is a short page of links to a unit there, or to part of one.
   Units follow the lecturer's numbering as read on 2027-01-02: 4 is regular expressions together
   with the pumping lemma, 5 is context-free languages and pushdown automata, 6 is terms and the formula sheet.
   Chapter ids u5 and u8 come from his earlier numbering and stay, because saved progress is kept by id.
   Unit 5 is open on his site but stays "soon" until it is taught; then give it an id and a page. */
window.COURSE = {
  id: 'automata',
  title: 'מבוא לאוטומטים ושפות פורמליות',
  titleEn: 'Introduction to Automata and Formal Languages',
  subtitle: 'שנקר · הנדסת תוכנה',
  lecturer: '',
  intro: '<p>איך מתארים שפה באופן פורמלי, ואילו מודלים חישוביים מסוגלים לזהות אותה. החומר של הקורס נמצא באתר הקורס של המרצה: שיעורים, כלי תרגול אינטראקטיביים, מילון מושגים ודף נוסחאות. הפרקים כאן מובילים ליחידות שם, ובסוף יש מבחן לדוגמה ומבחני עבר עם פתרונות.</p><p><a class="btn" href="https://dvirross.com/he/courses/automata-formal-languages" target="_blank" rel="noopener">לאתר הקורס של המרצה ↗</a></p>',
  banner: null,
  units: [
    { title: 'מילים ושפות פורמליות', modules: [ { id: 'u1-words-and-languages', title: 'מילים ושפות פורמליות', short: 'מילים ושפות', desc: 'מילים, הגדרות אינדוקטיביות ופעולות על מילים ועל שפות', minutes: 2, sources: [] } ] },
    { title: 'אוטומט סופי דטרמיניסטי ושפות רגולריות', modules: [ { id: 'u2-dfa', title: 'אוטומט סופי דטרמיניסטי ושפות רגולריות', short: 'אוטומט דטרמיניסטי', desc: 'הגדרה ותכנון של אוטומט סופי דטרמיניסטי, משלים ומכפלה, ומזעור', minutes: 2, sources: [] } ] },
    { title: 'אוטומט סופי לא דטרמיניסטי', modules: [ { id: 'u3-nfa', title: 'אוטומט סופי לא דטרמיניסטי', short: 'אוטומט לא דטרמיניסטי', desc: 'מסלול וקבלה, אוטומט החזקה, ומעברי ε', minutes: 2, sources: [] } ] },
    { title: 'ביטויים רגולריים ושפות רגולריות', modules: [
      { id: 'u4-regular-expressions', title: 'ביטויים רגולריים ושפות רגולריות', short: 'ביטויים רגולריים', desc: 'תבנית שמתארת שפה, מעבר בין ביטוי לאוטומט, וסגירות של השפות הרגולריות', minutes: 2, sources: [] },
      { id: 'u5-pumping-lemma', title: 'למת הניפוח', short: 'למת הניפוח', desc: 'הוכחה ששפה אינה רגולרית, משחק למת הניפוח ותרגול', minutes: 2, sources: [] }
    ] },
    { title: 'שפות חסרות הקשר', modules: [ { soon: true, title: 'שפות חסרות הקשר', desc: 'דקדוקים חסרי הקשר ואוטומט מחסנית. הקישורים ליחידה יופיעו כאן אחרי שהנושא יילמד.' } ] },
    { title: 'מושגים וסימונים', modules: [ { id: 'u8-terms-and-notation', title: 'מושגים וסימונים', short: 'מושגים וסימונים', desc: 'מילון מושגים וסימונים ודפי נוסחאות', minutes: 2, sources: ['formula-sheet.pdf'] } ] },
    { title: 'מבחנים לתרגול', modules: [ { id: 'u9-past-exams', title: 'מבחנים לתרגול', short: 'מבחנים', desc: 'מבחן לדוגמה ושלושה מבחני עבר עם פתרונות, ומה נשאל בכל אחד', minutes: 5, sources: ['sample-exam.pdf', 'sample-exam-solution.pdf', 'exam-5784-a-solution.pdf', 'exam-5785-a-solution.pdf', 'exam-5786-a-solution.pdf'] } ] }
  ],
  resources: [
    { group: 'דפי נוסחאות', items: [
      { title: 'דפי נוסחאות: אוטומטים ושפות פורמליות', file: 'formula-sheet.pdf', pages: 8 }
    ] },
    { group: 'מבחנים', items: [
      { title: 'מבחן לדוגמה, השאלות', file: 'sample-exam.pdf', pages: 3 },
      { title: 'מבחן לדוגמה עם פתרון', file: 'sample-exam-solution.pdf', pages: 8 },
      { title: 'תשפ״ד מועד א׳ עם פתרון', file: 'exam-5784-a-solution.pdf', pages: 7 },
      { title: 'תשפ״ה מועד א׳ עם פתרון', file: 'exam-5785-a-solution.pdf', pages: 7 },
      { title: 'תשפ״ו מועד א׳ עם פתרון', file: 'exam-5786-a-solution.pdf', pages: 9 }
    ] }
  ]
};
