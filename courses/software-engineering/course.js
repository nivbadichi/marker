/* =====================================================================
   שיטות בהנדסת תוכנה (3503141) · שנקר, תשפ"ז
   Built from the syllabus and its appendix, the lecture decks (introduction, planning,
   requirements engineering, architecture design, design and implementation, design patterns), the Hebrew decks on the life cycle (sdlc.pdf,
   process-models.pdf), the process-architecture deck, the Agile deck (agile-development.pdf, added 2027-01-02), the project guide, the three project
   topics, the SRS template, and the lecturer's worked documents for the companion system
   ("המערכת המלווה": a multi-agent AI ecosystem for academic courses): one pager, project proposal,
   stakeholders and user classes, architecture alternative 01.
   The course is mostly a team project that runs through the semester, so the units follow the
   life-cycle phases the course adopts (the project guide, p6): for each phase, the theory from the
   lectures, then what the phase hands in, then the lecturer's example from the companion system.
   Rules for this course (public site, and the appendix fails any teams that collaborate):
     - the graded documents and the three project topics are shown as the task only, never solved:
       no example one pager, survey, SRS or architecture for the three topics;
     - worked examples come only from the lecturer's companion-system documents;
     - nothing from any student team's own work.
   Slide figures (figures/<module-id>/) are cut with tools/render-pages.ps1.
   There is no exam: grading is five documents at 10% and a one-hour presentation at 50%, so no
   "important for the exam" callouts. The last unit is practice for the presentation's questions on
   course topics; its questions are the site's own.
   The course is still running: meetings not taught yet are chapters with soon: true.
   ===================================================================== */
window.COURSE = {
  id: 'software-engineering',
  title: 'שיטות בהנדסת תוכנה',
  titleEn: 'Software Engineering Methods',
  subtitle: 'שנקר · הנדסת תוכנה · תשפ״ז',
  lecturer: 'ד״ר מיכל חלמיש, יצחק נודלר',
  intro: '<p>מחזור החיים של מערכת תוכנה, שלב אחרי שלב: מהטרום-דרישות, דרך הדרישות ומסמך ה-<span dir="ltr">SRS</span>, דרך הארכיטקטורה והתיכון, ועד המימוש ותבניות העיצוב. הקורס בנוי סביב פרויקט צוות שמתקדם לאורך הסמסטר, ולכן כל שלב באתר מראה את התיאוריה, את מה שמגישים בסוף השלב, ואת הדוגמה של המרצה מהמערכת המלווה. הכול לפי השקפים והמסמכים של הקורס.</p>',

  banner: {
    title: 'הרכב הציון והפרויקט',
    html: '<p>אין מבחן. הציון כולו מהפרויקט: מסמך סקירת התחום, בחינת טכנולוגיות וחלופות פתרון <b>10%</b> · מסמך <span dir="ltr">SRS</span> <b>10%</b> · מסמך <span dir="ltr">SDD</span> <b>10%</b> · מסמך <span dir="ltr">Validation</span> <b>10%</b> · ספר מערכת <b>10%</b> · הצגת הפרויקט <b>50%</b>.</p>' +
          '<p>צוותים של 3, קבועים לכל הקורס; כל צוות בוחר אחד משלושה נושאים. ההצגה נמשכת שעה, ובה נשאלות שאלות על המערכת, על השלבים, על המסמכים ועל נושאי הקורס. בהצגה כל סטודנט מקבל ציון אישי; בשאר השלבים הציון זהה לכל הצוות. צריך לפחות 60 בציון הסופי ובכל מטלה. כל שיתוף פעולה בין צוותים, גם הקטן ביותר, גורר ציון נכשל לכל הצוותים המעורבים.</p>' +
          '<p class="source-tag">מתוך הסילבוס, תשפ״ז, ונספח הסילבוס "דרישות הקורס"</p>'
  },

  units: [
    {
      title: 'מבוא להנדסת תוכנה',
      modules: [
        { id: '01-what-is-se', title: 'מה זו הנדסת תוכנה ולמה צריך אותה', short: 'מה זו הנדסת תוכנה',
          desc: 'תוכנה גנרית ותוכנה בהזמנה, הגדרות ההנדסה, משבר התוכנה, ולמה שיטות של אדם אחד לא גדלות', minutes: 20, sources: ['lecture-01-introduction.pdf'] },
        { id: '02-software-failures', title: 'כשתוכנה נכשלת: ארבעה מקרים', short: 'כשלי תוכנה',
          desc: 'Therac-25, Knight Capital, הפטריוט בדהרן ו-Ariane 5: מה קרה ומה גרם לכשל, לפי השקפים', minutes: 25, sources: ['lecture-01-introduction.pdf'] },
        { id: '03-problems-and-quality', title: 'סוגי בעיות, מורכבות ותכונות של תוכנה טובה', short: 'בעיות ואיכות',
          desc: 'בעיות מוגדרות, בעיות מהעולם ובעיות "מרושעות", המורכבות, שלבי העבודה, ארבע תכונות האיכות ושלושת האתגרים', minutes: 25, sources: ['lecture-01-introduction.pdf'] },
        { id: '04-case-systems', title: 'שלוש מערכות לדוגמה', short: 'מערכות לדוגמה',
          desc: 'משאבת האינסולין, מערכת ניהול המטופלים בבריאות הנפש ותחנת מזג האוויר בשטח פתוח', minutes: 25, sources: ['lecture-01-introduction.pdf'] }
      ]
    },
    {
      title: 'תהליכי פיתוח ומחזור החיים',
      modules: [
        { id: '05-process-models', title: 'מודלי תהליך: מפל המים, פיתוח מצטבר ושימוש חוזר', short: 'מודלי תהליך',
          desc: 'מה זה תהליך תוכנה, מונחה תוכנית מול זריז, ושלושת המודלים הכלליים', minutes: 25, sources: ['lecture-02-planning.pdf'] },
        { id: '06-coping-with-change', title: 'התמודדות עם שינוי: אבות טיפוס ומסירה מצטברת', short: 'התמודדות עם שינוי',
          desc: 'הימנעות משינוי מול סבילות לשינוי, אב טיפוס ולמה זורקים אותו, פיתוח מצטבר מול מסירה מצטברת', minutes: 25, sources: ['lecture-02-planning.pdf'] },
        { id: '07-spiral-and-rup', title: 'המודל הספירלי ו-RUP', short: 'ספירלה ו-RUP',
          desc: 'פיתוח מונחה סיכונים, ארבעת הרבעים, וארבעת השלבים והפרקטיקות של RUP', minutes: 20, sources: ['lecture-02-planning.pdf'] },
        { id: '08-sdlc-phases', title: 'מחזור החיים של מערכת: מהטרום-דרישות ועד הפרישה', short: 'שלבי ה-SDLC',
          desc: 'השלבים שהקורס מאמץ, מה עושים בכל שלב ומה יוצא ממנו', minutes: 30, sources: ['sdlc.pdf'] },
        { id: '09-process-layers', title: 'שלוש שכבות של ארכיטקטורת תהליך, ומודלים מונחי תוכנית', short: 'שכבות התהליך',
          desc: 'מודל מחזור חיים, מסגרת עבודה ופרדיגמה הנדסית, ואז מפל המים, מודל ה-V, עקומת עלות השינוי והספירלה', minutes: 30, sources: ['process-architecture.pdf', 'process-models.pdf'] },
        { id: '10-agile', title: 'Agile, Scrum ו-XP', short: 'Agile',
          desc: 'למה Agile נולד, הערכים והעקרונות, איטרטיבי מול מצטבר, Scrum מההתחלה ועד הסגירה, מתי זריזות מתאימה, ומה קורה במערכות גדולות', minutes: 50, sources: ['process-architecture.pdf', 'process-models.pdf', 'agile-development.pdf'] },
        { id: '37-extreme-programming', title: 'Extreme Programming: סיפורים, בדיקות לפני הקוד ועבודה בזוגות', short: 'XP לעומק',
          desc: 'מחזור הגרסה, סיפורי משתמש ומשימות, שיפור קוד מתמיד, כתיבת הבדיקה לפני הקוד, תכנות בזוגות וכללי הצוות', minutes: 40, sources: ['agile-development.pdf', 'process-models.pdf'] },
        { id: '11-devops-and-ai', title: 'DevOps, אספקה רציפה ופיתוח בעידן ה-AI', short: 'DevOps ו-AI',
          desc: 'CALMS, שלוש הדרכים, CI ו-CD, מדדי DORA, ומה AI משנה בתהליך', minutes: 30, sources: ['process-architecture.pdf', 'process-models.pdf'] },
        { id: '12-choosing-a-process', title: 'איך בוחרים תהליך לפרויקט', short: 'בחירת תהליך',
          desc: 'הגורמים שמכריעים בין משמעת לזריזות, והמציאות ההיברידית', minutes: 20, sources: ['process-architecture.pdf', 'process-models.pdf', 'lifecycle-models.pdf', 'agile-development.pdf'] }
      ]
    },
    {
      title: 'הפרויקט: המסגרת',
      modules: [
        { id: '13-course-project-rules', title: 'דרישות הקורס: צוותים, מסמכים, ציון והצגה', short: 'דרישות הקורס',
          desc: 'איך הקורס בנוי סביב פרויקט, מה מגישים, איך נקבע הציון, ומה אסור', minutes: 15, sources: ['syllabus.pdf', 'syllabus-appendix.pdf'] },
        { id: '14-final-project-sdlc', title: 'מחזור החיים של פרויקט גמר, והמערכת המלווה', short: 'הפרויקט והמערכת המלווה',
          desc: 'מהצעת המנחה ועד ה-SRS, ולמה מערכת אחת מלווה את כל הקורס', minutes: 20, sources: ['project-guide.pdf'] },
        { id: '15-project-options', title: 'שלושת נושאי הפרויקט', short: 'נושאי הפרויקט',
          desc: 'משחק אסטרטגיה עם AI לומד, ניטור רפואי בקצה, וזיהוי חולשות באחסון ענן: מה כל נושא מבקש', minutes: 15, sources: ['project-option-game.pdf', 'project-option-healthcare.pdf', 'project-option-cloud.pdf'] }
      ]
    },
    {
      title: 'שלב הטרום-דרישות',
      modules: [
        { id: '16-pre-requirements', title: 'שלב הטרום-דרישות: מרחב הבעיה, חלופות וטכנולוגיות', short: 'הטרום-דרישות',
          desc: 'ניתוח התחום, חלופות רעיוניות, השוואה למה שקיים, הערכת טכנולוגיות, ומסמך סקירת התחום', minutes: 25, sources: ['sdlc.pdf', 'project-guide.pdf'] },
        { id: '17-one-pager', title: 'ה-one pager: מבנה ודוגמה מהמערכת המלווה', short: 'ה-one pager',
          desc: 'מה המסמך הראשון אומר על המערכת, סעיף אחר סעיף, לפי הדוגמה של המרצה', minutes: 20, sources: ['example-one-pager.pdf', 'project-guide.pdf'] },
        { id: '18-project-proposal', title: 'הצעת הפרויקט: מבנה ודוגמה', short: 'הצעת הפרויקט',
          desc: 'ממה בנויה הצעת פרויקט ומה היא מוסיפה על ה-one pager', minutes: 20, sources: ['example-project-proposal.pdf', 'project-guide.pdf'] }
      ]
    },
    {
      title: 'שלב הדרישות ומסמך ה-SRS',
      modules: [
        { id: '19-requirements-basics', title: 'מה זו דרישה: משתמש ומערכת, פונקציונלית ולא פונקציונלית', short: 'מה זו דרישה',
          desc: 'הנדסת דרישות, דרישות משתמש ודרישות מערכת, דרישות פונקציונליות, ניסוח מדויק, שלמות ועקביות', minutes: 25, sources: ['lecture-03-requirements.pdf'] },
        { id: '20-non-functional', title: 'דרישות לא פונקציונליות ודרישות תחום', short: 'דרישות לא פונקציונליות',
          desc: 'מוצר, ארגון וחיצוני, מטרה מול דרישה שאפשר לבדוק, ומדדים', minutes: 25, sources: ['lecture-03-requirements.pdf'] },
        { id: '21-requirements-process', title: 'ניסוח, אימות וניהול של דרישות', short: 'תהליך הדרישות',
          desc: 'דרישות בשיטות זריזות, דרכים לכתוב דרישות, דרישות מול תכן, מקרי שימוש, אימות הדרישות וניהול השינויים בהן', minutes: 25, sources: ['lecture-03-requirements.pdf'] },
        { id: '22-srs-template', title: 'מסמך ה-SRS של הקורס: התבנית, סעיף אחר סעיף', short: 'תבנית ה-SRS',
          desc: 'מה כל כותרת בתבנית נשענת עליו בקבצי הקורס, ואילו כותרות לא מוסברות בהם', minutes: 20, sources: ['srs-template-2027.docx', 'lecture-03-requirements.pdf'] },
        { id: '23-stakeholders-user-classes', title: 'בעלי עניין ומחלקות משתמשים: הדוגמה של המערכת המלווה', short: 'בעלי עניין ומשתמשים',
          desc: 'מי מושפע מהמערכת ומי עובד איתה, ואיך מסווגים אותם לפני שכותבים דרישות', minutes: 30, sources: ['example-user-classes.pdf'] },
        { id: '24-deriving-requirements', title: 'מהמשתמשים לדרישות SHALL: גזירת הדרישות הפונקציונליות', short: 'גזירת דרישות',
          desc: 'איך כל מחלקת משתמשים הופכת לדרישות שאפשר לבדוק, לפי הדוגמה של המרצה', minutes: 20, sources: ['example-user-classes.pdf'] }
      ]
    },
    {
      title: 'ארכיטקטורה ותיכון ברמה גבוהה',
      modules: [
        { id: '25-architecture-basics', title: 'מה זו ארכיטקטורה ולמה היא חשובה', short: 'מה זו ארכיטקטורה',
          desc: 'רכיבים, קשרים ותכונות, ארכיטקטורה מול תיכון, דיאגרמות בלוקים, וההחלטות שכל תכנון עובר', minutes: 25, sources: ['lecture-04-architecture.pdf'] },
        { id: '26-patterns-mvc-layered', title: 'תבניות ארכיטקטורה: MVC, לוח שחור ושכבות', short: 'MVC, לוח שחור ושכבות',
          desc: 'מה זו תבנית, גלגל הסגנונות, MVC (גם באינטרנט), הלוח השחור, וארכיטקטורת שכבות על LIBSYS ו-MHC-PMS.', minutes: 30, sources: ['lecture-04-architecture.pdf'] },
        { id: '27-patterns-distributed', title: 'תבניות ארכיטקטורה: מאגר, שרת-לקוח, צינור ומסננים ואפיק אירועים', short: 'מאגר, שרת-לקוח, צינור, אפיק',
          desc: 'ארבע תבניות שעונות על השאלה איך רכיבים חולקים נתונים ועבודה, המהדר בשתי ארכיטקטורות, ותרגול בחירה בין שבע התבניות.', minutes: 30, sources: ['lecture-04-architecture.pdf'] },
        { id: '28-architecture-more', title: 'הנדסת תוכנה מבוזרת: מאפיינים, סוגיות ותבניות', short: 'מערכות מבוזרות',
          desc: 'מה מרוויחים מפיזור, מה זה עולה (שקיפות, פתיחות, סקיילביליות, אבטחה, איכות שירות ותקלות), וחמש תבניות: אדון-עבד, דו-שכבתי (לקוח רזה ושמן), רב-שכבתי, רכיבים מבוזרים ועמית לעמית.', minutes: 40, sources: ['lecture-04-architecture.pdf'] },
        { id: '29-alternative-01-overview', title: 'חלופה 01 למערכת המלווה: מונולית מודולרי מונחה אירועים', short: 'חלופה 01: התמונה',
          desc: 'הבעיה, האילוצים, והפילוסופיה של "מורכבות בגודל הנכון"', minutes: 25, sources: ['example-architecture-alternative-01.pdf'] },
        { id: '30-alternative-01-components', title: 'חלופה 01: הרכיבים, הזרימות וההחלטות', short: 'חלופה 01: הרכיבים',
          desc: 'ששת הרכיבים של חלופה 01, שתי זרימות מקצה לקצה, החוזקות מול המגבלות, מטריצת תכונות האיכות והמסקנה.', minutes: 30, sources: ['example-architecture-alternative-01.pdf'] }
      ]
    },
    {
      title: 'תיכון, מימוש ותבניות עיצוב',
      modules: [
        { soon: true, when: 'מפגשים 6–7', title: 'SDD: תיכון מפורט (Low-Level Design)', desc: 'SDD – Low-Level Design' },
        { id: '32-implementation', title: 'תכן ומימוש: לקנות או לבנות, קוד פתוח ורישוי', short: 'מימוש וקוד פתוח',
          desc: 'תכן ומימוש ששזורים זה בזה, מערכות מדף, פיתוח בקוד פתוח, רישיונות GPL, LGPL ו-BSD, ומודלים בתכן מונחה עצמים', minutes: 20, sources: ['lecture-05-implementation.pdf'] },
        { id: '33-design-patterns-intro', title: 'תבניות עיצוב: יסודות מונחי עצמים וקטלוג GoF', short: 'מבוא לתבניות עיצוב',
          desc: 'כימוס, ירושה, פולימורפיזם, מחלקות מופשטות וממשקים, 23 התבניות, מרכיבי תבנית ושני עקרונות־העל', minutes: 30, sources: ['design-patterns-1-intro.pdf', 'design-patterns-2-iterator-singleton.pdf'] },
        { id: '34-iterator-singleton', title: 'התבניות Iterator ו-Singleton', short: 'Iterator ו-Singleton',
          desc: 'מעבר על אוסף בלי לחשוף את המבנה שלו, ומחלקה עם מופע אחד ונקודת גישה גלובלית', minutes: 25, sources: ['design-patterns-2-iterator-singleton.pdf'] },
        { id: '35-observer', title: 'התבנית Observer', short: 'Observer',
          desc: 'תלות של אחד לרבים, צימוד רופף, תחנת מזג האוויר ותרגיל המסעדה', minutes: 35, sources: ['design-patterns-3-observer.pdf'] },
        { id: '36-strategy', title: 'התבנית Strategy', short: 'Strategy',
          desc: 'סימולציית הברווזים: למה ירושה וממשקים לא מספיקים, האצלה, והעדפת הרכבה על ירושה', minutes: 25, sources: ['design-patterns-4-strategy.pdf'] }
      ]
    },
    {
      title: 'המשך הפרויקט',
      modules: [
        { soon: true, when: 'מפגש 10', title: 'תכנון ה-Validation', desc: 'Validation Design' },
        { soon: true, when: 'מפגשים 11–12', title: 'תוצאות ה-Validation ודיון', desc: 'Validation Results and Discussion' },
        { soon: true, when: 'מפגש 13', title: 'שדרוגים לפרויקט', desc: 'Upgrades to Project' },
        { soon: true, when: 'מפגש 14', title: 'סיכום הקורס', desc: 'Course wrap-up' }
      ]
    },
    {
      title: 'הכנה להצגת הפרויקט',
      modules: [
        { id: '31-presentation-practice', title: 'שאלות תרגול לקראת ההצגה', short: 'תרגול להצגה',
          desc: '30 שאלות תרגול מכל נושאי הקורס, בתרחישים, השוואות וזיהוי טעויות, לפי יחידות הקורס', minutes: 40, sources: ['syllabus-appendix.pdf'] }
      ]
    }
  ],

  resources: [
    { group: 'סילבוס ודרישות הקורס', items: [
      { title: 'סילבוס, תשפ״ז', file: 'syllabus.pdf', pages: 4 },
      { title: 'נספח לסילבוס: דרישות הקורס', file: 'syllabus-appendix.pdf', pages: 2 }
    ] },
    { group: 'הרצאות', items: [
      { title: 'מבוא (Introduction)', file: 'lecture-01-introduction.pdf', pages: 44 },
      { title: 'תכנון ותהליכי פיתוח (Planning)', file: 'lecture-02-planning.pdf', pages: 40 },
      { title: 'מחזור החיים של מערכת (SDLC)', file: 'sdlc.pdf', pages: 12 },
      { title: 'מודלים של תהליכי פיתוח', file: 'process-models.pdf', pages: 11 },
      { title: 'המודלים של מחזור החיים: טבלת השוואה', file: 'lifecycle-models.pdf', pages: 1 },
      { title: 'ארכיטקטורת תהליך הפיתוח (Process Architecture)', file: 'process-architecture.pdf', pages: 23 },
      { title: 'פיתוח תוכנה זריז (Agile Software Development)', file: 'agile-development.pdf', pages: 66 },
      { title: 'הנדסת דרישות (Requirements Engineering)', file: 'lecture-03-requirements.pdf', pages: 32 },
      { title: 'תכנון ארכיטקטורה (Architecture Design)', file: 'lecture-04-architecture.pdf', pages: 75 },
      { title: 'תכן ומימוש (Design and Implementation)', file: 'lecture-05-implementation.pdf', pages: 12 },
      { title: 'תבניות עיצוב: מבוא', file: 'design-patterns-1-intro.pdf', pages: 23 },
      { title: 'תבניות עיצוב: Iterator ו-Singleton', file: 'design-patterns-2-iterator-singleton.pdf', pages: 16 },
      { title: 'תבניות עיצוב: Observer', file: 'design-patterns-3-observer.pdf', pages: 24 },
      { title: 'תבניות עיצוב: Strategy', file: 'design-patterns-4-strategy.pdf', pages: 18 }
    ] },
    { group: 'הפרויקט', items: [
      { title: 'מדריך למידה לפרויקט המלווה', file: 'project-guide.pdf', pages: 20 },
      { title: 'נושא פרויקט: משחק אסטרטגיה עם AI לומד', file: 'project-option-game.pdf', pages: 2 },
      { title: 'נושא פרויקט: ניטור רפואי בקצה', file: 'project-option-healthcare.pdf', pages: 2 },
      { title: 'נושא פרויקט: חולשות באחסון ענן', file: 'project-option-cloud.pdf', pages: 2 },
      { title: 'תבנית מסמך SRS', file: 'srs-template-2027.docx' }
    ] },
    { group: 'המערכת המלווה: מסמכים לדוגמה', items: [
      { title: 'one pager לדוגמה', file: 'example-one-pager.pdf', pages: 4 },
      { title: 'הצעת פרויקט לדוגמה', file: 'example-project-proposal.pdf', pages: 7 },
      { title: 'בעלי עניין ומחלקות משתמשים', file: 'example-user-classes.pdf', pages: 20 },
      { title: 'חלופת ארכיטקטורה 01', file: 'example-architecture-alternative-01.pdf', pages: 22 }
    ] }
  ]
};
