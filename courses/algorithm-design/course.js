/* =====================================================================
   שיטות בתכנון אלגוריתמים (3520100) · פרופ' אביבית לוי · שנקר, תשפ"ז
   Built from the syllabus and the decks in sources/: approximation-algorithms, lp-approximation,
   finding-similar-items (two parts; part 2 continues part 1), clustering, advertising-web, and
   recommender-systems up to page 37 (part 1; latent factors, page 38 on, not taught yet).
   Not taught yet, from the syllabus: dimensionality reduction (11-12) and large-scale machine learning (13-14).
   The course is still running: meetings not taught yet are chapters with
   soon: true (see CLAUDE.md, "A course that is still running").
   Exercises 1-2 carry student-written solutions (owner's order 2026-12-24, no names); 3-4 are questions only.
   ===================================================================== */
window.COURSE = {
  id: 'algorithm-design',
  title: 'שיטות בתכנון אלגוריתמים',
  titleEn: 'Methods in Algorithm Design',
  subtitle: 'שנקר · הנדסת תוכנה · תשפ״ז',
  lecturer: 'פרופ׳ אביבית לוי',
  intro: '<p>שיטות לתכנון אלגוריתמים כשאין דרך מהירה למצוא את הפתרון המדויק או כשהנתונים עצומים או מגיעים בהדרגה: אלגוריתמי קירוב, קירוב בעזרת תכנון ליניארי, מציאת פריטים דומים עם <span dir="ltr">Minhash</span> ו-<span dir="ltr">LSH</span>, אשכולות (<span dir="ltr">Clustering</span>), פרסום ברשת ומערכות המלצה. הכול לפי השקפים של הקורס.</p>',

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
          desc: 'הקלט הגרוע שנותן ⁦1−1/e⁩, ומה משנים כשההצעות והתקציבים שונים', minutes: 30, sources: ['advertising-web.pdf'] },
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
          desc: 'משלבים גישות, מודדים ניבויים עם RMSE, ספירמן ו-ROC, ומבינים מה יקר בחישוב', minutes: 25, sources: ['recommender-systems.pdf'] }
      ]
    },
    {
      title: 'תרגילים ופתרונות',
      modules: [
        { id: '43-ex1-approximation', title: 'תרגיל 1: אלגוריתמי קירוב', short: 'תרגיל 1: קירוב',
          desc: 'שש שאלות על כיסוי צמתים, הסוכן הנוסע, כיסוי קבוצות וסכום תת-קבוצה, עם פתרונות מאחורי כפתור', minutes: 60, sources: ['approximation-algorithms.pdf'] },
        { id: '44-ex2-lp-approximation', title: 'תרגיל 2: קירוב בעזרת תכנון ליניארי', short: 'תרגיל 2: תכנון ליניארי',
          desc: 'ארבע שאלות על עיגול, עיגול אקראי, דוגמה נגדית ותנאי המשלימות המרוככים, עם פתרונות מאחורי כפתור', minutes: 50, sources: ['lp-approximation.pdf'] },
        { id: '45-ex3-similar-items', title: 'תרגיל 3: מציאת פריטים דומים', short: 'תרגיל 3: פריטים דומים',
          desc: 'ארבע שאלות על Minhash, הגברה, סקיצות לקוסינוס ו-LSH אוקלידי (שאלות בלבד)', minutes: 40, sources: ['finding-similar-items-1.pdf', 'finding-similar-items-2.pdf'] },
        { id: '46-ex4-clustering', title: 'תרגיל 4: אשכולות', short: 'תרגיל 4: אשכולות',
          desc: 'ארבע שאלות על אשכול היררכי, נציג מרכזי, K-means ו-BFR (שאלות בלבד)', minutes: 40, sources: ['clustering.pdf'] }
      ]
    },
    {
      title: 'מבחני תרגול',
      modules: [
        { id: '42-review-checklists', title: 'רשימות בדיקה לחזרה, לפי יחידה', short: 'רשימות חזרה',
          desc: 'לכל אחת משש היחידות: מה כדאי שתדעו לכתוב או לחשב בעצמכם, עם קישור לפרק', minutes: 20, sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf', 'advertising-web.pdf', 'recommender-systems.pdf'] },
        { id: '19-mock-exam-easy', title: 'מבחן תרגול: רמה קלה', short: 'מבחן תרגול: קל',
          desc: 'מבחן תרגול שנכתב לאתר: הפעלה של רעיון אחד מפרק על מקרה קטן וחדש, עם פתרונות מאחורי כפתור', minutes: 135,
          sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf'] },
        { id: '20-mock-exam-medium', title: 'מבחן תרגול: רמה בינונית', short: 'מבחן תרגול: בינוני',
          desc: 'מבחן תרגול שנכתב לאתר: להסביר, להשוות ולהריץ דוגמאות קטנות עד הסוף, עם פתרונות מאחורי כפתור', minutes: 210,
          sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf'] },
        { id: '21-mock-exam-hard', title: 'מבחן תרגול: רמה קשה', short: 'מבחן תרגול: קשה',
          desc: 'מבחן תרגול שנכתב לאתר: תרחישים שמחברים כמה פרקים וחישובים במספרים חדשים, עם פתרונות מאחורי כפתור', minutes: 270,
          sources: ['approximation-algorithms.pdf', 'lp-approximation.pdf', 'finding-similar-items-1.pdf', 'finding-similar-items-2.pdf', 'clustering.pdf'] }
      ]
    },
    {
      title: 'בהמשך הסמסטר',
      modules: [
        { soon: true, when: 'מפגשים 11-12', title: 'צמצום ממדים (Dimensionality Reduction)',
          desc: 'החלק שנותר מהמפגשים על מערכות המלצה. המודל, שיטות מבוססות תוכן וסינון שיתופי כבר באתר.' },
        { soon: true, when: 'מפגשים 13-14', title: 'למידת מכונה בקנה מידה גדול (Large-Scale Machine Learning)',
          desc: 'המודל של למידת מכונה, Perceptrons, SVM, ולמידה מהשכנים הקרובים (Learning from Nearest Neighbors)' }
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
      { title: 'מערכות המלצה (Recommender Systems)', file: 'recommender-systems.pdf', pages: 69 },
    ] }
  ]
};
