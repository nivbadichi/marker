/* =====================================================================
   תכנות מדעי בשפת פייתון · מירי נודלמן · שנקר, תשפ"ז
   Built from the six lecture decks and the Colab notebooks the lecturer shared (sent 2026-12-08).
   The lecturer's files are numbered inconsistently (the functions deck is "1-", data structures
   "3-", and so on), so the site numbers the decks in teaching order, with no gaps:
     lecture-01 intro (data life cycle)   lecture-02 Python basics   lecture-03 functions & files
     lecture-04 data structures           lecture-05 exploring data  lecture-06 NumPy
   The order comes from the decks themselves (e.g. the data-structures deck says unpacking was
   "already done with function returns").
   There is no syllabus in the materials, so there are no "soon" chapters: when the syllabus
   arrives, add the meetings not taught yet as soon: true (see CLAUDE.md).
   The course has no exam (assignments 70%, final project 30%), so there is no exam-prep unit and
   no "important for the exam" callouts.
   The notebook's own "[Skip]" sections (array filtering, random walks) are left out.
   ===================================================================== */
window.COURSE = {
  id: 'scientific-python',
  title: 'תכנות מדעי בשפת פייתון',
  titleEn: 'Scientific Programming with Python',
  subtitle: 'שנקר · הנדסת תוכנה · תשפ״ז',
  lecturer: 'מירי נודלמן',
  intro: '<p>מהשאלה ועד הנתונים, ומהנתונים ועד התשובה: מחזור החיים של הנתונים, יסודות <span dir="ltr">Python</span>, פונקציות, מחלקות וקבצים, מבני נתונים, חקר נתונים אמיתיים עם <span dir="ltr">pandas</span> ו-<span dir="ltr">seaborn</span>, ביטויים רגולריים ו-<span dir="ltr">NumPy</span>. הכול לפי המצגות והמחברות של הקורס.</p>',

  banner: {
    title: 'הרכב הציון ופרויקט הגמר',
    html: '<p>מטלות <b>70%</b> · פרויקט גמר <b>30%</b>.</p>' +
          '<p>המטלות לפי השקף: <span dir="ltr">Point 2D</span>, <span dir="ltr">Dataset Selection</span>, <span dir="ltr">DataSummary API</span>, <span dir="ltr">Mobile Prices 1</span> ו-<span dir="ltr">2</span>, <span dir="ltr">Dataset Preparation</span>, <span dir="ltr">Penguins</span>.</p>' +
          '<p>בפרויקט בוחרים מאגר נתונים עם <b>לפחות 10 תכונות</b>: לפחות 5 מספריות, לפחות 2 קטגוריות, ותכונת מחלקה (<span dir="ltr">class</span>) אחת. הצגת המאגר בכיתה: 26/11 ו-1/12. מועד הגשת הניתוח עוד לא נקבע בשקף.</p>' +
          '<p class="source-tag">מתוך מצגת הפתיחה, <span dir="ltr">lecture-01.pdf</span>, עמ׳ 4, 54–55</p>'
  },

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
    }
  ],

  resources: [
    { group: 'מצגות', items: [
      { title: 'הרצאה 1: תכנות מדעי בפייתון, מחזור החיים של הנתונים', file: 'lecture-01.pdf', pages: 71 },
      { title: 'הרצאה 2: יסודות פייתון', file: 'lecture-02.pdf', pages: 69 },
      { title: 'הרצאה 3: פונקציות וקבצים', file: 'lecture-03.pdf', pages: 74 },
      { title: 'הרצאה 4: מבני נתונים', file: 'lecture-04.pdf', pages: 106 },
      { title: 'הרצאה 5: חקר נתונים', file: 'lecture-05.pdf', pages: 71 },
      { title: 'הרצאה 6: NumPy', file: 'lecture-06.pdf', pages: 90 }
    ] },
    { group: 'מחברות Colab', items: [
      { title: 'פונקציות, חריגות ומחלקות', file: 'notebook-functions.ipynb' },
      { title: 'קבצים, CSV ו-JSON', file: 'notebook-files.ipynb' },
      { title: 'מבני נתונים', file: 'notebook-data-structures.ipynb' },
      { title: 'חקר נתונים: יהלומים, משקלי מוח ומשחקי וידאו', file: 'notebook-diamonds.ipynb' },
      { title: 'ביטויים רגולריים ותיקון קובץ קרח הים', file: 'notebook-regex.ipynb' },
      { title: 'NumPy ונתוני קרח הים', file: 'notebook-numpy.ipynb' }
    ] },
    { group: 'קובצי נתונים למחברות', items: [
      { title: 'טקסט לדוגמה לקריאת קבצים', file: 'lorem.txt', note: 'בקוד המחברת: Lorem.txt' },
      { title: 'מדינות העולם', file: 'world-countries.csv', note: 'בקוד המחברת: world_countries.csv' },
      { title: 'נתוני המשחק Half-Life 2', file: 'halflife.json' },
      { title: 'יהלומים', file: 'diamonds.csv' },
      { title: 'משקל גוף ומוח של בעלי חיים', file: 'brain.csv' },
      { title: 'מכירות משחקי וידאו', file: 'vgsales.csv' },
      { title: 'קרח הים, הקובץ המקורי', file: 'sea-ice.csv' },
      { title: 'קרח הים, אחרי התיקון', file: 'sea-ice-fixed.csv' }
    ] }
  ]
};
