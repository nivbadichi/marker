/* =====================================================================
   The list of courses on the home page.
   Adding a course: create courses/<slug>/ (copy courses/_template),
   then add one entry below under its semester. Newest semester first.

   Course entry fields:
     slug     folder name under courses/ (must equal `id` in that course's course.js)
     title    Hebrew name            titleEn  English name (optional)
     mark     one letter on the card (optional; default: the title's first letter)
     color    the cover colour (optional): dusty-blue = blue, clay = coral, sage = mint,
              mustard = amber, rose = pink, plum = violet, teal = sky, slate = steel
     desc     one or two sentences   chips    short labels, e.g. lecturer and size
     soon     true = shown greyed out, not clickable yet
   Semester fields: degree (optional; e.g. first or second degree: each degree gets its own area on the
   home page, headed by a band), title, courses.
     chapters how many chapters the course has now (not the "soon" ones), so the card can show
              its own progress before the course was first opened; the checker keeps it honest
   ===================================================================== */
window.STUDY_HUB = {
  school: 'שנקר · הנדסת תוכנה',
  semesters: [
    {
      degree: 'תואר ראשון בהנדסת תוכנה',
      title: 'שנה ג׳ · סמסטר א׳ · תשפ״ז',
      courses: [
        { slug: 'system-programming', title: 'תכנות מערכות', titleEn: 'System Programming',
          mark: 'ת', color: 'clay', chapters: 25,
          desc: 'מערכת ההפעלה וה-kernel, מצבי המעבד, מהמחשב הריק עד מערכת מותקנת, מערכת הקבצים EXT4, קריאות מערכת לעבודה עם קבצים, ויצירת תהליכים מ-fork ועד execve ו-wait4.',
          chips: ['יצחק נודלר', 'בהמשך הסמסטר: עוד 11 נושאים'] },
        { slug: 'security-engineering', title: 'הנדסת אבטחה', titleEn: 'Security Engineering',
          mark: 'ה', color: 'teal', chapters: 86,
          desc: 'קריפטוגרפיה, תקיפות רשת ו-TLS, אבטחת אפליקציות ווב, קוד מאובטח, אבטחת מערכת ההפעלה ובידוד, ונוזקות, עם מבחני תרגול בשלוש רמות קושי.',
          chips: ['ד״ר ערן קאופמן', 'בהמשך הסמסטר: עוד נושא 1'] },
        { slug: 'scientific-python', title: 'תכנות מדעי בשפת פייתון', titleEn: 'Scientific Programming with Python',
          mark: 'פ', color: 'mustard', chapters: 38,
          desc: 'מחזור החיים של הנתונים, יסודות פייתון, פונקציות, מחלקות וקבצים, מבני נתונים, חקר נתונים, ביטויים רגולריים, NumPy, pandas עם groupby וטבלאות ציר, גרפים עם Matplotlib ו-Seaborn, ומבוא ללמידת מכונה.',
          chips: ['מירי נודלמן', 'בלי מבחן'] },
        { slug: 'cloud-computing', title: 'מחשוב ענן', titleEn: 'Cloud Computing',
          mark: 'ע', color: 'plum', chapters: 29,
          desc: 'מה זה ענן, מודלי שירות ומימוש, התשתית הגלובלית של AWS, רשתות בענן, אחסון ומחשוב, Linux, זוגות מפתחות, זמינות גבוהה ומצגות הסטודנטים, עם מבחני תרגול בשלוש רמות קושי.',
          chips: ['עמית דונסקי', 'בהמשך הסמסטר: עוד 9 נושאים'] },
        { slug: 'software-engineering', title: 'שיטות בהנדסת תוכנה', titleEn: 'Software Engineering Methods',
          mark: 'ש', color: 'rose', chapters: 37,
          desc: 'מחזור החיים של מערכת תוכנה דרך פרויקט צוות שמתקדם לאורך הסמסטר: תהליכי פיתוח, הטרום-דרישות, הנדסת דרישות ומסמך ה-SRS, ארכיטקטורה, מימוש ותבניות עיצוב, עם המסמכים לדוגמה של המרצה.',
          chips: ['ד״ר מיכל חלמיש, יצחק נודלר', 'בהמשך הסמסטר: עוד 5 נושאים'] },
        { slug: 'automata', title: 'מבוא לאוטומטים ושפות פורמליות', titleEn: 'Introduction to Automata and Formal Languages',
          mark: 'ט', color: 'slate', chapters: 7,
          desc: 'מילים ושפות, אוטומטים סופיים דטרמיניסטיים ולא דטרמיניסטיים, מזעור, ביטויים רגולריים ולמת הניפוח. החומר נמצא באתר הקורס של המרצה, ומכאן יש קישורים ליחידות שנלמדו, וגם מבחנים לתרגול.',
          chips: ['ד״ר דביר רוס', 'באתר המרצה'] }
      ]
    },
    {
      degree: 'תואר שני בהנדסת תוכנה',
      title: 'סמסטר א׳ · תשפ״ז',
      courses: [
        { slug: 'knowledge-discovery', title: 'שיטות בגילוי ידע', titleEn: 'Methods of Knowledge Discovery',
          mark: 'ג', color: 'dusty-blue', chapters: 46,
          desc: 'תהליך ה-KDD, עצי החלטה, הערכת מודלים, אשכולות, ייצוג ידע, טקסט ותמונה, רשתות נוירונים, רשתות חברתיות, אבטחת סייבר, זיהוי חריגות, ביואינפורמטיקה, אחסון ב-DNA וסדרות עתיות.',
          chips: ['ד״ר שולה שצמן', 'בהמשך הסמסטר: עוד 4 נושאים'] },
        { slug: 'algorithm-design', title: 'שיטות בתכנון אלגוריתמים', titleEn: 'Methods in Algorithm Design',
          mark: 'א', color: 'sage', chapters: 39,
          desc: 'אלגוריתמי קירוב, קירוב בעזרת תכנון ליניארי ודואליות, מציאת פריטים דומים עם Minhash ו-LSH, אשכולות, פרסום ברשת, מערכות המלצה, ותרגילים עם פתרונות.',
          chips: ['פרופ׳ אביבית לוי', 'בהמשך הסמסטר: עוד 2 נושאים'] }
      ]
    }
    // {
    //   title: 'סמסטר א׳ · תשפ״ז',
    //   courses: [
    //     { slug: 'algorithms', title: 'מבוא לאלגוריתמים', titleEn: 'Introduction to Algorithms',
    //       desc: 'גרפים, עצים פורשים, מסלולים קצרים וזרימה ברשתות.', chips: ['מרצה: …', '14 פרקים'] }
    //   ]
    // }
  ]
};
