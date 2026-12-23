/* =====================================================================
   שיטות בתכנון אלגוריתמים (3520100) · פרופ' אביבית לוי · שנקר, תשפ"ז
   Built from the syllabus, the decks approximation-algorithms, lp-approximation and
   finding-similar-items (two parts; part 2 continues part 1) in sources/.
   The course is still running: meetings not taught yet are chapters with
   soon: true (see CLAUDE.md, "A course that is still running").
   Homework sheets ex1 and ex2 are graded: chapters show their questions, never solutions.
   ===================================================================== */
window.COURSE = {
  id: 'algorithm-design',
  title: 'שיטות בתכנון אלגוריתמים',
  titleEn: 'Methods in Algorithm Design',
  subtitle: 'שנקר · הנדסת תוכנה · תשפ״ז',
  lecturer: 'פרופ׳ אביבית לוי',
  intro: '<p>שיטות לתכנון אלגוריתמים כשאין דרך מהירה למצוא את הפתרון המדויק או כשהנתונים עצומים או מגיעים בהדרגה: אלגוריתמי קירוב, קירוב בעזרת תכנון ליניארי, מציאת פריטים דומים עם <span dir="ltr">Minhash</span> ו-<span dir="ltr">LSH</span>, אשכולות (<span dir="ltr">Clustering</span>), פרסום ברשת, מערכות המלצה ולמידת מכונה בקנה מידה גדול, כולל <span dir="ltr">SVM</span>. הכול לפי השקפים של הקורס.</p>',

  banner: {
    title: 'הבחינה ותנאי המעבר',
    html: '<p>כדי לעבור צריך ציון סופי של לפחות 65. הנוכחות חובה לפי תקנון שנקר.</p>' +
          '<p class="source-tag">מתוך סילבוס הקורס, תשפ״ז</p>'
  },

  units: [
    {
      title: 'אלגוריתמי קירוב',
      modules: [
        { id: '01-intro-approximation', title: 'מבוא לאלגוריתמי קירוב: P, NP, רדוקציה ויחס קירוב', short: 'מבוא לקירוב',
          desc: 'למה מסתפקים בפתרון כמעט אופטימלי, ואיך מודדים כמה הוא קרוב לאופטימום', minutes: 20, sources: ['approximation-algorithms.pdf'] },
        { id: '02-vertex-cover', title: 'כיסוי צמתים (Vertex Cover) וקירוב-2', short: 'כיסוי צמתים',
          desc: 'בוחרים צלע, לוקחים את שני הקצוות, ומקבלים כיסוי לכל היותר כפול מהאופטימום', minutes: 20, sources: ['approximation-algorithms.pdf'] },
        { id: '03-tsp-triangle', title: 'הסוכן הנוסע עם אי-שוויון המשולש', short: 'TSP עם אי-שוויון המשולש',
          desc: 'עץ פורש מינימלי ומעבר preorder נותנים סיור שעולה לכל היותר פי 2 מהאופטימום', minutes: 25, sources: ['approximation-algorithms.pdf'] },
        { id: '04-tsp-general', title: 'הסוכן הנוסע הכללי: אין קירוב בקבוע', short: 'TSP כללי',
          desc: 'בלי אי-שוויון המשולש, קירוב ביחס קבוע היה פותר מעגל המילטוני, ולכן אינו אפשרי אלא אם P=NP', minutes: 20, sources: ['approximation-algorithms.pdf'] },
        { id: '05-set-cover', title: 'כיסוי קבוצות (Set Cover) והאלגוריתם החמדן', short: 'כיסוי קבוצות',
          desc: 'בכל צעד בוחרים את הקבוצה שמכסה הכי הרבה איברים חדשים, וההוכחה שהיחס הוא לכל היותר ln n + 1', minutes: 30, sources: ['approximation-algorithms.pdf'] },
        { id: '06-subset-sum-fptas', title: 'סכום תת-קבוצה (Subset Sum): PTAS ו-FPTAS', short: 'סכום תת-קבוצה',
          desc: 'אלגוריתם מדויק בזמן מעריכי, ואיך גיזום רשימות הופך אותו לסכמת קירוב פולינומית במלואה', minutes: 35, sources: ['approximation-algorithms.pdf'] }
      ]
    },
    {
      title: 'קירוב בעזרת תכנון ליניארי',
      modules: [
        { id: '07-lp-duality', title: 'תכנון ליניארי ודואליות (LP-Duality)', short: 'דואליות',
          desc: 'איך בונים את התוכנית הדואלית, ולמה כל פתרון דואלי נותן חסם תחתון לאופטימום', minutes: 30, sources: ['lp-approximation.pdf'] },
        { id: '08-set-cover-dual-fitting', title: 'כיסוי קבוצות בשיטת התאמת הדואלי (Dual Fitting)', short: 'התאמת הדואלי',
          desc: 'ניתוח החמדן לכיסוי קבוצות דרך התוכנית הדואלית, ומשם יחס H(n)', minutes: 35, sources: ['lp-approximation.pdf'] },
        { id: '09-set-cover-lp-rounding', title: 'עיגול (Rounding) לכיסוי קבוצות', short: 'עיגול',
          desc: 'פותרים את הרלקסציה ולוקחים כל קבוצה שערכה לפחות 1/f, וזה נותן קירוב f', minutes: 15, sources: ['lp-approximation.pdf'] },
        { id: '10-randomized-rounding', title: 'עיגול אקראי (Randomized Rounding) לכיסוי קבוצות', short: 'עיגול אקראי',
          desc: 'ערכי ה-LP כהסתברויות, חוזרים O(log n) פעמים, ומקבלים כיסוי במחיר O(log n)·OPT', minutes: 30, sources: ['lp-approximation.pdf'] },
        { id: '11-primal-dual-schema', title: 'סכמת הפרימל-דואל (The Primal-Dual Schema)', short: 'סכמת פרימל-דואל',
          desc: 'תנאי משלימות מרוככים עם α ו-β, ולמה הם נותנים יחס קירוב αβ', minutes: 25, sources: ['lp-approximation.pdf'] },
        { id: '12-set-cover-primal-dual', title: 'כיסוי קבוצות בסכמת הפרימל-דואל', short: 'כיסוי בפרימל-דואל',
          desc: 'מעלים משתנה דואלי עד שקבוצה נעשית הדוקה (tight), ומקבלים קירוב f', minutes: 25, sources: ['lp-approximation.pdf'] }
      ]
    },
    {
      title: 'מציאת פריטים דומים',
      modules: [
        { id: '13-jaccard-shingling', title: 'דמיון ז׳קאר ושינגלים (Shingling)', short: 'ז׳קאר ושינגלים',
          desc: 'למה השוואת כל הזוגות יקרה מדי, איך מודדים דמיון בין קבוצות, ואיך הופכים מסמך לקבוצה', minutes: 20, sources: ['finding-similar-items-1.pdf'] },
        { id: '14-minhash', title: 'סיכומים שומרי-דמיון: Minhash וחתימות', short: 'Minhash',
          desc: 'מחליפים קבוצה ענקית בחתימה קטנה שעדיין מעריכה את דמיון ז׳קאר', minutes: 30, sources: ['finding-similar-items-1.pdf'] },
        { id: '15-minhash-practice', title: 'חישוב חתימות Minhash בפועל', short: 'Minhash בפועל',
          desc: 'גיבוב שורות במקום תמורות, האלגוריתם במעבר אחד, דוגמה מלאה והאצה בקבוצות שורות', minutes: 30, sources: ['finding-similar-items-1.pdf'] },
        { id: '16-lsh-bands', title: 'LSH למסמכים: שיטת הרצועות (Bands)', short: 'LSH ורצועות',
          desc: 'מוצאים זוגות מועמדים בלי להשוות את כל החתימות, ובוחרים b ו-r', minutes: 35, sources: ['finding-similar-items-1.pdf'] },
        { id: '17-ls-families', title: 'מדדי מרחק ותורת הפונקציות הרגישות-מקום', short: 'משפחות רגישות-מקום',
          desc: 'הכללת Minhash: מטריקה, משפחה (d1,d2,p1,p2)-רגישה, והגברה בבניות AND ו-OR', minutes: 30, sources: ['finding-similar-items-2.pdf'] },
        { id: '18-lsh-cosine-euclidean', title: 'LSH למדדי מרחק אחרים: קוסינוס ואוקלידי', short: 'LSH לקוסינוס ואוקלידי',
          desc: 'על-מישורים אקראיים למרחק קוסינוס, והטלה על ישרים למרחק אוקלידי', minutes: 30, sources: ['finding-similar-items-2.pdf'] }
      ]
    },
    {
      title: 'אשכולות (Clustering)',
      modules: [
        { id: '22-clustering-intro', title: 'אשכולות (Clustering): הבעיה וקללת הממדיות', short: 'מבוא לאשכולות',
          desc: 'מה זה אשכול, למה קשה לאשכל נתונים רב-ממדיים, ואילו שיטות קיימות', minutes: 20, sources: ['clustering.pdf'] },
        { id: '23-hierarchical', title: 'אשכול היררכי: מרכז כובד ונציג מרכזי', short: 'אשכול היררכי',
          desc: 'ממזגים שוב ושוב את שני האשכולות הקרובים, במרחב אוקלידי ולא-אוקלידי', minutes: 25, sources: ['clustering.pdf'] },
        { id: '24-k-means', title: 'אלגוריתם K-means ובחירת k', short: 'אלגוריתם K-means',
          desc: 'שיוך נקודות ועדכון מרכזים עד התכנסות, ושיטת המרפק לבחירת מספר האשכולות', minutes: 20, sources: ['clustering.pdf'] },
        { id: '25-bfr', title: 'אלגוריתם BFR: אשכול נתונים גדולים', short: 'אלגוריתם BFR',
          desc: 'סיכום אשכולות בכמה מספרים, שלוש קבוצות נקודות ומרחק מהלנוביס', minutes: 30, sources: ['clustering.pdf'] },
        { id: '26-cure-streams', title: 'אלגוריתם CURE ואשכול בזרמי נתונים', short: 'אלגוריתם CURE וזרמים',
          desc: 'אשכולות בכל צורה בעזרת נקודות מייצגות, ואשכול של החלק האחרון בזרם בעזרת דליים', minutes: 30, sources: ['clustering.pdf'] }
      ]
    },
    {
      title: 'פרסום ברשת (Advertising on the Web)',
      modules: [
        { id: '27-online-matching', title: 'אלגוריתמים מקוונים ושידוך מקוון (Online Matching)', short: 'שידוך מקוון',
          desc: 'פרסום לפי ביצועים, אלגוריתמים מקוונים, יחס תחרותי, ולמה החמדן לשידוך מקוון מגיע לפחות לחצי', minutes: 30, sources: ['advertising-web.pdf'] },
        { id: '28-adwords-balance', title: 'בעיית AdWords והאלגוריתם BALANCE', short: 'AdWords ו-BALANCE',
          desc: 'דירוג לפי הצעה כפול CTR, תקציבים, החמדן מול BALANCE, וההוכחה ליחס 3/4 בשני מפרסמים', minutes: 35, sources: ['advertising-web.pdf'] },
        { id: '29-balance-general', title: 'האלגוריתם BALANCE במקרה הכללי', short: 'BALANCE הכללי',
          desc: 'הקלט הגרוע שנותן 1−1/e, ומה משנים כשההצעות והתקציבים שונים', minutes: 30, sources: ['advertising-web.pdf'] },
        { id: '30-adwords-implementation', title: 'מימוש AdWords: התאמת הצעות', short: 'מימוש AdWords',
          desc: 'טבלאות גיבוב להצעות, זיכרון, והתאמת זרם מסמכים בעזרת סטטוס וסדר מילים', minutes: 30, sources: ['advertising-web.pdf'] }
      ]
    },
    {
      title: 'מערכות המלצה (Recommendation Systems)',
      modules: [
        { id: '31-recommender-model', title: 'מערכות המלצה: המודל ומטריצת התועלת', short: 'מודל ההמלצה',
          desc: 'למה צריך מסננים כשיש שפע, איך מתארים העדפות במטריצה דלילה, ואילו בעיות צריך לפתור', minutes: 20, sources: ['recommender-systems.pdf'] },
        { id: '32-content-based', title: 'המלצה מבוססת תוכן (Content-based) ו-TF-IDF', short: 'מבוסס תוכן',
          desc: 'פרופילים של פריטים ושל משתמשים, ניקוד TF-IDF וניבוי לפי קוסינוס', minutes: 25, sources: ['recommender-systems.pdf'] },
        { id: '33-collaborative-filtering', title: 'סינון שיתופי (Collaborative Filtering)', short: 'סינון שיתופי',
          desc: 'מוצאים משתמשים או פריטים דומים ומנבאים דירוג בממוצע משוקלל', minutes: 35, sources: ['recommender-systems.pdf'] },
        { id: '34-hybrid-evaluation', title: 'שיטות משולבות, הערכת המלצות וסיבוכיות', short: 'הערכה וסיבוכיות',
          desc: 'משלבים גישות, מודדים את איכות הניבויים, ומבינים מה יקר בחישוב', minutes: 20, sources: ['recommender-systems.pdf'] },
        { id: '35-uv-decomposition', title: 'הורדת ממדים: פירוק UV', short: 'פירוק UV',
          desc: 'מקרבים את מטריצת התועלת במכפלה של שתי מטריצות דקות, איבר אחר איבר', minutes: 45, sources: ['recommender-systems.pdf'] }
      ]
    },
    {
      title: 'למידת מכונה בקנה מידה גדול',
      modules: [
        { id: '36-ml-intro-knn', title: 'למידת מכונה ולמידה מהשכנים הקרובים', short: 'מבוא ושכנים קרובים',
          desc: 'למידה מונחית ולא מונחית, אימון ומבחן, ואיך חוזים לפי הנקודות הקרובות', minutes: 30, sources: ['large-scale-ml.pdf'] },
        { id: '37-decision-trees', title: 'עצי החלטה ומדדי אי-טוהר', short: 'עצי החלטה',
          desc: 'ג׳יני, אנטרופיה ובחירת המבחן שבכל צומת, למאפיין מספרי ולמאפיין קטגוריאלי', minutes: 35, sources: ['large-scale-ml.pdf'] },
        { id: '38-perceptron', title: 'פרספטרון: מסווג ליניארי שלומד מטעויות', short: 'פרספטרון',
          desc: 'כלל העדכון, התכנסות וחסם טעויות, מתי לעצור, וסיווג לכמה מחלקות', minutes: 35, sources: ['large-scale-ml.pdf'] },
        { id: '39-winnow', title: 'אלגוריתם Winnow, מפריד עבה והשוואה לפרספטרון', short: 'Winnow',
          desc: 'עדכון כפלי במקום חיבורי, גרסה מאוזנת, שוליים, ומתי לבחור בכל אלגוריתם', minutes: 30, sources: ['large-scale-ml.pdf'] },
        { id: '40-svm-margin', title: 'מכונת וקטורים תומכים (SVM): השוליים הגדולים ביותר', short: 'שוליים ב-SVM',
          desc: 'למה בוחרים את המפריד עם השוליים הרחבים ביותר, איך γ = 1/‖w‖, ומהם וקטורים תומכים', minutes: 30, sources: ['svm.pdf'] },
        { id: '41-svm-training', title: 'אימון SVM: קנסות, ירידה בגרדיאנט ומחלקות מרובות', short: 'אימון SVM',
          desc: 'משתני רפיון, הפרמטר C, הפסד ציר, ירידה בגרדיאנט רגילה וסטוכסטית, וסיווג ליותר משתי מחלקות', minutes: 35, sources: ['svm.pdf'] }
      ]
    },
    {
      title: 'מבחני תרגול',
      modules: [
        { id: '42-review-checklists', title: 'רשימות בדיקה לחזרה, לפי יחידה', short: 'רשימות חזרה',
          desc: 'לכל אחת מתשע היחידות: מה כדאי שתדעו לכתוב או לחשב בעצמכם, עם קישור לפרק', minutes: 20, sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf', 'advertising-web.pdf', 'recommender-systems.pdf', 'large-scale-ml.pdf', 'svm.pdf'] },
        { id: '19-mock-exam-easy', title: 'מבחן תרגול: רמה קלה', short: 'מבחן תרגול: קל',
          desc: 'מבחן תרגול שנכתב לאתר: הפעלה של רעיון אחד מפרק על מקרה קטן וחדש, עם פתרונות מאחורי כפתור', minutes: 135,
          sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf', 'advertising-web.pdf', 'recommender-systems.pdf', 'large-scale-ml.pdf', 'svm.pdf'] },
        { id: '20-mock-exam-medium', title: 'מבחן תרגול: רמה בינונית', short: 'מבחן תרגול: בינוני',
          desc: 'מבחן תרגול שנכתב לאתר: להסביר, להשוות ולהריץ דוגמאות קטנות עד הסוף, עם פתרונות מאחורי כפתור', minutes: 210,
          sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf', 'advertising-web.pdf', 'recommender-systems.pdf', 'large-scale-ml.pdf', 'svm.pdf'] },
        { id: '21-mock-exam-hard', title: 'מבחן תרגול: רמה קשה', short: 'מבחן תרגול: קשה',
          desc: 'מבחן תרגול שנכתב לאתר: תרחישים שמחברים כמה פרקים וחישובים במספרים חדשים, עם פתרונות מאחורי כפתור', minutes: 270,
          sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf', 'advertising-web.pdf', 'recommender-systems.pdf', 'large-scale-ml.pdf', 'svm.pdf'] }
      ]
    }
  ],

  resources: [
    { group: 'סילבוס', items: [
      { title: 'סילבוס הקורס, תשפ״ז', file: 'syllabus.pdf', pages: 3 }
    ] },
    { group: 'מצגות', items: [
      { title: 'אלגוריתמי קירוב', file: 'approximation-algorithms.pdf', pages: 51 },
      { title: 'קירוב מבוסס תכנון ליניארי (LP)', file: 'lp-approximation.pdf', pages: 55 },
      { title: 'מציאת פריטים דומים, חלק א׳: מסמכים, Minhash ו-LSH', file: 'finding-similar-items-1.pdf', pages: 50 },
      { title: 'מציאת פריטים דומים, חלק ב׳: מדדי מרחק ומשפחות LSH', file: 'finding-similar-items-2.pdf', pages: 30 },
      { title: 'אשכולות (Clustering)', file: 'clustering.pdf', pages: 60 },
      { title: 'פרסום ברשת (Advertising on the Web)', file: 'advertising-web.pdf', pages: 45 },
      { title: 'מערכות המלצה (Recommender Systems)', file: 'recommender-systems.pdf', pages: 68 },
      { title: 'למידת מכונה בקנה מידה גדול', file: 'large-scale-ml.pdf', pages: 45 },
      { title: 'מכונות וקטורים תומכים (SVM)', file: 'svm.pdf', pages: 30 }
    ] }
  ]
};
