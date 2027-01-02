/* =====================================================================
   תכנות מדעי בשפת פייתון · מירי נודלמן · שנקר, תשפ"ז
   Built from the lecture decks and the Colab notebooks the lecturer shared (sent 2026-12-08;
   the pandas deck on 2026-12-15, the machine learning deck and the pandas notebook on 2027-01-02).
   The lecturer's files are numbered inconsistently (the functions deck is "1-", data structures
   "3-", the pandas deck "6-Pandas", and so on), so the site numbers the decks in teaching order,
   with no gaps:
     lecture-01 intro (data life cycle)   lecture-02 Python basics   lecture-03 functions & files
     lecture-04 data structures           lecture-05 exploring data  lecture-06 NumPy
     lecture-07 pandas (the deck named 6-Pandas)  lecture-08 Matplotlib + Seaborn (the 8-Matplotlib deck)
     lecture-09 intro to machine learning and classification (the 10-Intro to ML deck)
   Each deck's "Your turn" questions are kept as practice questions with the answer behind a reveal.
   The order comes from the decks themselves (e.g. the data-structures deck says unpacking was
   "already done with function returns").
   There is no syllabus in the materials, so there are no "soon" chapters: when the syllabus
   arrives, add the meetings not taught yet as soon: true (see CLAUDE.md).
   The course has no exam, so there is no exam-prep unit and no "important for the exam" callouts.
   The site is study material only: no assignments, final-project rules, submissions or grading
   (the owner's rule, 2026-12-15).
   The notebook's own "[Skip]" sections (array filtering, random walks) are left out.
   ===================================================================== */
window.COURSE = {
  id: 'scientific-python',
  title: 'תכנות מדעי בשפת פייתון',
  titleEn: 'Scientific Programming with Python',
  subtitle: 'שנקר · הנדסת תוכנה · תשפ״ז',
  lecturer: 'מירי נודלמן',
  intro: '<p>מהשאלה ועד הנתונים, ומהנתונים ועד התשובה: מחזור החיים של הנתונים, יסודות <span dir="ltr">Python</span>, פונקציות, מחלקות וקבצים, מבני נתונים, חקר נתונים אמיתיים עם <span dir="ltr">pandas</span> ו-<span dir="ltr">seaborn</span>, ביטויים רגולריים, <span dir="ltr">NumPy</span>, ו-<span dir="ltr">pandas</span> לעומק: <span dir="ltr">Series</span>, <span dir="ltr">DataFrame</span>, <span dir="ltr">groupby</span> וטבלאות ציר, גרפים עם <span dir="ltr">Matplotlib</span> ו-<span dir="ltr">Seaborn</span>, ומבוא ללמידת מכונה עם <span dir="ltr">sklearn</span>. הכול לפי המצגות והמחברות של הקורס.</p>',

  banner: null,

  units: [
    {
      title: 'נתונים ומחזור החיים שלהם',
      modules: [
        { id: '01-data-life-cycle', title: 'מחזור החיים של הנתונים: משאלה לנתונים', short: 'מחזור החיים של הנתונים',
          desc: 'ששת השלבים, שאלה שמובילה לנתונים ונתונים שמובילים לשאלה, דרכים לאסוף נתונים, ופרס נטפליקס', minutes: 25, sources: ['lecture-01.pdf'] },
        { id: '02-cleaning-and-data-types', title: 'ניקוי נתונים וסוגי תכונות', short: 'ניקוי וסוגי נתונים',
          desc: 'חמשת צעדי הניקוי, נרמול לטווח 0 עד 1, חריגים, ותכונות רציפות, בדידות, שמיות וסדורות', minutes: 25, sources: ['lecture-01.pdf'] },
        { id: '03-analysis-and-end-of-life', title: 'ניתוח, הצגה וסוף החיים של הנתונים', short: 'ניתוח וסוף החיים',
          desc: 'היסטוגרמה, box plot ופיזור, סיווג ואשכולות, הפרדוקס של סימפסון, ארכוב ומחיקה, ולמה פייתון', minutes: 25, sources: ['lecture-01.pdf'] }
      ]
    },
    {
      title: 'יסודות פייתון',
      modules: [
        { id: '04-variables-and-numbers', title: 'משתנים, טיפוסים ומספרים', short: 'משתנים ומספרים',
          desc: 'שפה שרצה שורה אחר שורה, טיפוסים דינמיים, שלוש דרכים לחלק, המרות, ו-== מול is', minutes: 25, sources: ['lecture-02.pdf'] },
        { id: '05-strings', title: 'מחרוזות: אינדקסים, חיתוך ועיצוב', short: 'מחרוזות',
          desc: 'מחרוזת כרצף, אי-שינוי, אינדקס וחיתוך עם צעד, חיבור וכפל, ו-format', minutes: 30, sources: ['lecture-02.pdf'] },
        { id: '06-flow-control', title: 'בקרת זרימה: if ו-while', short: 'בקרת זרימה',
          desc: 'הזחה כבלוק, if/elif/else, לולאת while, ה-else של לולאה ו-break', minutes: 20, sources: ['lecture-02.pdf'] }
      ]
    },
    {
      title: 'פונקציות, מחלקות וקבצים',
      modules: [
        { id: '07-functions', title: 'פונקציות', short: 'פונקציות',
          desc: 'def ו-return, None, החזרת כמה ערכים, ערכי ברירת מחדל, ארגומנטים לפי שם, ‎*args ו-docstring', minutes: 25, sources: ['lecture-03.pdf', 'notebook-functions.ipynb'] },
        { id: '08-exceptions', title: 'חריגות: try, except, else ו-finally', short: 'חריגות',
          desc: 'לתפוס שגיאה במקום לקרוס, מה רץ מתי, ופונקציה שממירה מספרים בבטחה', minutes: 20, sources: ['lecture-03.pdf', 'notebook-functions.ipynb'] },
        { id: '09-classes-and-dunders', title: 'מחלקות ומתודות dunder', short: 'מחלקות',
          desc: 'משתנה של המחלקה מול משתנה של האובייקט, ‎__init__ ו-self, ומתודות שמלמדות את פייתון טיפוס חדש', minutes: 30, sources: ['lecture-03.pdf', 'notebook-functions.ipynb'] },
        { id: '10-files-csv-json', title: 'קבצים, CSV ו-JSON', short: 'קבצים',
          desc: 'open ומצבי פתיחה, הסמן בקובץ, with, csv.reader ו-DictReader, ו-json.load ו-dump', minutes: 30, sources: ['lecture-03.pdf', 'notebook-files.ipynb'] }
      ]
    },
    {
      title: 'מבני נתונים',
      modules: [
        { id: '11-lists', title: 'רשימות', short: 'רשימות',
          desc: 'אינדקס וחיתוך, שני שמות לאותה רשימה, הוספה והסרה, ומיון עם key ו-reverse', minutes: 30, sources: ['lecture-04.pdf'] },
        { id: '12-tuples-and-loops', title: 'טאפלים ולולאות for', short: 'טאפלים ולולאות',
          desc: 'טאפל שלא משתנה, אריזה ופריקה, for עם enumerate ו-range, ו-list comprehension', minutes: 25, sources: ['lecture-04.pdf'] },
        { id: '13-sets-and-dicts', title: 'קבוצות ומילונים', short: 'קבוצות ומילונים',
          desc: 'קבוצה בלי סדר ובלי כפילויות, מילון של מפתח וערך, מה יכול להיות מפתח, ולולאה על מילון', minutes: 30, sources: ['lecture-04.pdf'] }
      ]
    },
    {
      title: 'חקר נתונים',
      modules: [
        { id: '14-log-transform', title: 'התפלגות מוטה והתמרת לוג', short: 'התמרת לוג',
          desc: 'מה זה לוג, למה הוא מושך זנב ארוך, ומשקל המוח מול משקל הגוף על שני צירי לוג', minutes: 25, sources: ['lecture-05.pdf', 'notebook-diamonds.ipynb'] },
        { id: '15-diamonds', title: 'חקר מאגר היהלומים', short: 'מאגר היהלומים',
          desc: 'info ו-describe, היסטוגרמות ומספר העמודות, ניקוי גדלים בלתי אפשריים, מתאם, ותכונות קטגוריות', minutes: 35, sources: ['lecture-05.pdf', 'notebook-diamonds.ipynb'] },
        { id: '16-regex', title: 'ביטויים רגולריים', short: 'ביטויים רגולריים',
          desc: 'תבניות חיפוש, findall, sub ו-search, חמדנות, קבוצות לכידה, ותיקון קובץ קרח הים', minutes: 30, sources: ['lecture-05.pdf', 'notebook-regex.ipynb'] }
      ]
    },
    {
      title: 'NumPy',
      modules: [
        { id: '17-numpy-arrays', title: 'מערכי NumPy: ממדים ואינדקסים', short: 'מערכים ואינדקסים',
          desc: 'למה NumPy מהירה, ממדים, אינדקס עם פסיקים, מה מוריד ממד, מעבר על איברים ושינוי ערכים', minutes: 30, sources: ['lecture-06.pdf', 'notebook-numpy.ipynb'] },
        { id: '18-numpy-types-and-shape', title: 'טיפוס, צורה ו-reshape', short: 'טיפוס וצורה',
          desc: 'טיפוס אחד לכל האיברים, קודי dtype, shape, reshape עם ‎-1, ומבט (view) שחולק זיכרון', minutes: 25, sources: ['lecture-06.pdf', 'notebook-numpy.ipynb'] },
        { id: '19-numpy-operations-sea-ice', title: 'פעולות על מערכים ונתוני קרח הים', short: 'פעולות וקרח הים',
          desc: 'אינדקס עם רשימה, חשבון על מערך שלם, תאריכים כמספרים, np.where, ערבוב ו-argsort', minutes: 35, sources: ['lecture-06.pdf', 'notebook-numpy.ipynb'] }
      ]
    },
    {
      title: 'pandas',
      modules: [
        { id: '20-pandas-series', title: 'pandas ו-Series: תוויות, loc ו-iloc', short: 'Series ו-loc/iloc',
          desc: 'Series עם אינדקס, תווית מול מיקום, loc ו-iloc, שינוי ערכים, Series ממילון, concat ו-sort_index', minutes: 30, sources: ['lecture-07.pdf', 'notebook-pandas.ipynb'] },
        { id: '21-pandas-dataframe', title: 'DataFrame: עמודות, מסכות ו-[שורה, עמודה]', short: 'DataFrame',
          desc: 'טבלה מ-Series, עמודה מול שורות, מסכה בוליאנית, head ו-T, Copy-on-Write, הוספה והורדה של עמודות, ו-loc/iloc עם שני מפתחות', minutes: 30, sources: ['lecture-07.pdf', 'notebook-pandas.ipynb'] },
        { id: '22-pandas-groupby-sea-ice', title: 'groupby ו-resample על נתוני קרח הים', short: 'groupby וקרח הים',
          desc: 'read_csv ו-to_datetime, פיצול-הפעלה-חיבור, גרף לכל קבוצה, resample, MultiIndex ו-unstack', minutes: 30, sources: ['lecture-07.pdf', 'notebook-pandas.ipynb', 'sea-ice-fixed.csv'] },
        { id: '23-pandas-pivot-titanic', title: 'טבלאות ציר: מי שרד בטיטניק', short: 'טבלאות ציר',
          desc: 'ממוצע של 0 ו-1, pivot_table ו-margins, תאים עם cut ו-qcut, וסיכום אחר לכל עמודה', minutes: 30, sources: ['lecture-07.pdf', 'notebook-pandas.ipynb'] },
        { id: '24-pandas-corr-one-hot', title: 'מתאם, one-hot ותכונה חדשה: הסיפון', short: 'מתאם ו-one-hot',
          desc: 'corr על עמודות מספריות, get_dummies, מה הולך יחד עם ההישרדות, ואות הסיפון מתוך Cabin', minutes: 25, sources: ['lecture-07.pdf', 'notebook-pandas.ipynb'] }
      ]
    },
    {
      title: 'ויזואליזציה: Matplotlib ו-Seaborn',
      modules: [
        { id: '25-matplotlib-pyplot', title: 'Matplotlib ו-pyplot: קווים, סגנונות ופאנלים', short: 'pyplot וקווים',
          desc: 'קנבס אחד, מחרוזות פורמט, שמירה לקובץ, ושתי דרכים לפאנלים: מצבית ומונחית עצמים', minutes: 25, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb'] },
        { id: '26-matplotlib-colors-axes', title: 'צבעים, סגנונות, גבולות צירים ומקרא', short: 'צבעים וצירים',
          desc: 'גיליונות סגנונות, Figure מול Axes, שש דרכים לצבע, xlim ו-ylim, כותרות ומקרא', minutes: 30, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb'] },
        { id: '27-matplotlib-scatter', title: 'פיזור נקודות: plot מול scatter', short: 'scatter',
          desc: 'סמנים, עיצוב סמנים, מתי plot ומתי scatter, וצבע וגודל ושקיפות לכל נקודה', minutes: 20, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb'] },
        { id: '28-matplotlib-real-data', title: 'נתונים אמיתיים: יהלומים וערי קליפורניה', short: 'יהלומים וערים',
          desc: 'סינון שורות, scatter עם גודל וצבע, קטגוריות בסדר, לוגריתם אוכלוסייה ומקרא לגדלים', minutes: 35, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb', 'diamonds.csv'] },
        { id: '29-matplotlib-3d-contour', title: 'תלת-ממד וקווי מתאר', short: 'תלת-ממד ומתאר',
          desc: 'meshgrid, משטח, זווית מצלמה, contour, contourf ו-imshow', minutes: 25, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb'] },
        { id: '30-matplotlib-histograms-layouts', title: 'היסטוגרמות ופריסת פאנלים', short: 'היסטוגרמות ופריסה',
          desc: 'bins ו-histtype, add_axes, subplot ו-sharex, ו-GridSpec שאפשר לחתוך', minutes: 30, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb'] },
        { id: '31-matplotlib-customizing', title: 'התאמה אישית: rc, rcParams וגיליונות סגנונות', short: 'התאמה אישית',
          desc: 'עיצוב ביד, plt.rc, שמירה ושחזור של rcParams, ו-plt.style.context', minutes: 20, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb'] },
        { id: '32-seaborn-basics', title: 'Seaborn: צפיפות, pairplot, FacetGrid ותרשים קופסה', short: 'Seaborn',
          desc: 'sns.set, kdeplot ו-histplot, jointplot, pairplot, FacetGrid וקריאת תרשים קופסה', minutes: 30, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb', 'titanic.csv'] },
        { id: '33-seaborn-marathon', title: 'Seaborn על נתונים אמיתיים: זמני מרתון', short: 'זמני מרתון',
          desc: 'timedelta ו-converters, שבר החצי, PairGrid, גברים מול נשים וכינור לפי עשורי גיל', minutes: 35, sources: ['lecture-08-matplotlib.pdf', 'lecture-08-matplotlib.ipynb'] }
      ]
    },
    {
      title: 'מבוא ללמידת מכונה',
      modules: [
        { id: '34-ml-intro', title: 'מבוא ללמידת מכונה', short: 'מבוא ל-ML',
          desc: 'ללמוד מניסיון, קו הריבועים הפחותים ביד, אימון מול בדיקה, התאמת חסר והתאמת יתר, ולמידה מונחית ולא מונחית', minutes: 30, sources: ['lecture-09-intro-to-ml.pdf'] },
        { id: '35-logistic-and-naive-bayes', title: 'רגרסיה לוגיסטית ו-Gaussian Naive Bayes', short: 'לוגיסטית ו-Bayes',
          desc: 'מקו ישר לעקומה בין 0 ל-1, one-vs-all, נוסחת בייס, ממוצע ושונות, וכלל ההחלטה עם מספרים', minutes: 35, sources: ['lecture-09-intro-to-ml.pdf'] },
        { id: '36-sklearn-pattern', title: 'דפוס אחד לכל מודל: sklearn', short: 'הדפוס של sklearn',
          desc: 'X ו-y, train_test_split, fit ו-predict, שמירה עם joblib, ורגרסיה לוגיסטית על heart.csv כתרגול', minutes: 30, sources: ['lecture-09-intro-to-ml.pdf', 'lecture-09-intro-to-ml.ipynb', 'heart.csv'] },
        { id: '37-kmeans', title: 'K-means: קבוצות בלי תוויות', short: 'K-means',
          desc: 'שני סבבים ביד עם K = 2, ואז פרחי iris ב-sklearn: כל פרמטר, crosstab, מספור שרירותי, inertia והמרפק', minutes: 40, sources: ['lecture-09-intro-to-ml.pdf', 'lecture-09-intro-to-ml.ipynb'] },
        { id: '38-decision-trees', title: 'עץ החלטה: Gini ביד, ואז בקוד', short: 'עץ החלטה',
          desc: 'איזו תכונה עולה לשורש, אימון על נתוני לב, קריאת העץ צומת אחרי צומת, ולמה עץ קטן מנצח', minutes: 45, sources: ['lecture-09-intro-to-ml.pdf', 'lecture-09-intro-to-ml.ipynb', 'heart.csv'] }
      ]
    }
  ],

  resources: [
    { group: 'מצגות', items: [
      { title: 'הרצאה 1: תכנות מדעי בפייתון, מחזור החיים של הנתונים', file: 'lecture-01.pdf', pages: 71 },
      { title: 'הרצאה 2: יסודות פייתון', file: 'lecture-02.pdf', pages: 69 },
      { title: 'הרצאה 3: פונקציות וקבצים', file: 'lecture-03.pdf', pages: 74 },
      { title: 'הרצאה 4: מבני נתונים', file: 'lecture-04.pdf', pages: 106 },
      { title: 'הרצאה 5: חקר נתונים', file: 'lecture-05.pdf', pages: 71 },
      { title: 'הרצאה 6: NumPy', file: 'lecture-06.pdf', pages: 90 },
      { title: 'הרצאה 7: pandas, groupby וטבלאות ציר', file: 'lecture-07.pdf', pages: 128 },
      { title: 'הרצאה 8: Matplotlib ו-Seaborn', file: 'lecture-08-matplotlib.pdf', pages: 121 },
      { title: 'הרצאה 9: מבוא ללמידת מכונה וסיווג', file: 'lecture-09-intro-to-ml.pdf', pages: 86 }
    ] },
    { group: 'מחברות Colab', items: [
      { title: 'פונקציות, חריגות ומחלקות', file: 'notebook-functions.ipynb' },
      { title: 'קבצים, CSV ו-JSON', file: 'notebook-files.ipynb' },
      { title: 'מבני נתונים', file: 'notebook-data-structures.ipynb' },
      { title: 'חקר נתונים: יהלומים, משקלי מוח ומשחקי וידאו', file: 'notebook-diamonds.ipynb' },
      { title: 'ביטויים רגולריים ותיקון קובץ קרח הים', file: 'notebook-regex.ipynb' },
      { title: 'NumPy ונתוני קרח הים', file: 'notebook-numpy.ipynb' },
      { title: 'pandas: קרח הים והטיטניק', file: 'notebook-pandas.ipynb' },
      { title: 'Matplotlib ו-Seaborn', file: 'lecture-08-matplotlib.ipynb' },
      { title: 'מבוא ללמידת מכונה: K-means, עץ החלטה ורגרסיה לוגיסטית', file: 'lecture-09-intro-to-ml.ipynb' }
    ] },
    { group: 'קובצי נתונים למחברות', items: [
      { title: 'טקסט לדוגמה לקריאת קבצים', file: 'lorem.txt', note: 'בקוד המחברת: Lorem.txt' },
      { title: 'מדינות העולם', file: 'world-countries.csv', note: 'בקוד המחברת: world_countries.csv' },
      { title: 'נתוני המשחק Half-Life 2', file: 'halflife.json' },
      { title: 'יהלומים', file: 'diamonds.csv' },
      { title: 'משקל גוף ומוח של בעלי חיים', file: 'brain.csv' },
      { title: 'מכירות משחקי וידאו', file: 'vgsales.csv' },
      { title: 'קרח הים, הקובץ המקורי', file: 'sea-ice.csv' },
      { title: 'קרח הים, אחרי התיקון', file: 'sea-ice-fixed.csv' },
      { title: 'הנוסעים בטיטניק', file: 'titanic.csv' },
      { title: 'נתוני לב: 303 מטופלים', file: 'heart.csv' }
    ] }
  ]
};
