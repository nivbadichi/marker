/* =====================================================================
   שיטות בגילוי ידע (3520102) · ד"ר שולה שצמן · שנקר, תשפ"ז
   Built from the syllabus and the lecture decks in sources/.
   The course is still running: meetings not taught yet are chapters with
   soon: true (see CLAUDE.md, "A course that is still running").
   ===================================================================== */
window.COURSE = {
  id: 'knowledge-discovery',
  title: 'שיטות בגילוי ידע',
  titleEn: 'Methods of Knowledge Discovery',
  subtitle: 'שנקר · תואר שני בהנדסת תוכנה · תשפ״ז',
  lecturer: 'ד״ר שולה שצמן',
  intro: '<p>איך מפיקים ידע מכמויות גדולות של נתונים: תהליך ה-<span dir="ltr">KDD</span>, עצי החלטה, הערכת מודלים, אשכולות, ייצוג ידע, טקסט ותמונה, רשתות נוירונים, רשתות חברתיות, אבטחת סייבר, זיהוי חריגות וביואינפורמטיקה. הכול לפי ההרצאות של הקורס.</p>',

  banner: {
    title: 'הבחינה ותנאי המעבר',
    html: '<p>כדי לעבור את הקורס צריך ציון 60 ומעלה בבחינה.</p>' +
          '<p class="source-tag">מתוך סילבוס הקורס, תשפ״ז</p>'
  },

  units: [
    {
      title: 'מבוא לגילוי ידע',
      modules: [
        { id: '01-kdd-intro', title: 'מהו גילוי ידע ותהליך ה-KDD', short: 'תהליך ה-KDD',
          desc: 'כריית נתונים, ששת שלבי ה-KDD, יתרונות וחסרונות ו-AgileKDD', minutes: 25, sources: ['intro-kdd.pdf'] },
        { id: '02-mining-tasks', title: 'משימות של כריית נתונים', short: 'משימות כרייה',
          desc: 'סיווג, אשכולות, חוקי קשר, רגרסיה וזיהוי חריגות', minutes: 25, sources: ['intro-kdd.pdf'] },
        { id: '03-weka-practice', title: 'תרגול מעשי: לקוחות, גולף ו-WEKA', short: 'תרגול ו-WEKA',
          desc: 'התרגילים מהשיעור הראשון ועץ החלטה ראשון ב-WEKA', minutes: 30, sources: ['intro-kdd.pdf'] }
      ]
    },
    {
      title: 'עצי החלטה והכנת נתונים',
      modules: [
        { id: '04-entropy', title: 'תורת האינפורמציה ואנטרופיה', short: 'אנטרופיה',
          desc: 'מדידת אי-ודאות: מטבע, קובייה ותכונות האנטרופיה', minutes: 20, sources: ['lecture-02.pdf'] },
        { id: '05-decision-trees', title: 'בניית עץ החלטה: האם לשחק גולף היום?', short: 'עצי החלטה',
          desc: 'רווח מידע, בחירת השורש וענפי העץ, צעד אחר צעד', minutes: 35, sources: ['lecture-02.pdf'] },
        { id: '06-data-cleaning', title: 'סוגי נתונים וניקוי נתונים', short: 'סוגי נתונים וניקוי',
          desc: 'סוגי תכונות, ערכים חסרים ושגויים, רעש והחלקה בחלוקה לסלים', minutes: 30, sources: ['lecture-02.pdf'] }
      ]
    },
    {
      title: 'הערכת מודלים',
      modules: [
        { id: '07-evaluation-metrics', title: 'מטריצת בלבול ומדדי הערכה', short: 'מדדי הערכה',
          desc: 'Accuracy, Precision, Recall, F1, ROC ו-AUC עם דוגמה מחושבת', minutes: 30, sources: ['lecture-02.pdf'] },
        { id: '08-cross-validation', title: 'אימות צולב ובדיקת ביצועים', short: 'אימות צולב',
          desc: 'K-fold ושאר השיטות לבדוק מודל על נתונים שלא ראה', minutes: 20, sources: ['lecture-02.pdf', 'lecture-03.pdf'] }
      ]
    },
    {
      title: 'אשכולות וייצוג ידע',
      modules: [
        { id: '09-kmeans', title: 'אשכולות ו-K-means', short: 'K-means',
          desc: 'פונקציות מרחק, האלגוריתם של Lloyd, בחירת K ושיטת המרפק', minutes: 30, sources: ['lecture-03.pdf'] },
        { id: '10-knowledge-representation', title: 'ייצוג ידע: רשתות סמנטיות, לוגיקה ואונטולוגיות', short: 'ייצוג ידע',
          desc: 'איך מחשב מחזיק ידע: רשתות סמנטיות, ייצוג לוגי, מסגרות ואונטולוגיות', minutes: 35, sources: ['lecture-03.pdf'] },
        { id: '11-complex-data', title: 'נתונים מורכבים: טקסט, JSON, XML ו-RDF', short: 'נתונים מורכבים',
          desc: 'TF-IDF, PageRank, מודלי נתונים, RDF ו-SPARQL', minutes: 30, sources: ['lecture-03.pdf'] }
      ]
    },
    {
      title: 'טקסט, תמונה ולמידה עמוקה',
      modules: [
        { id: '12-nlp-sentiment', title: 'עיבוד שפה: טוקניזציה וניתוח סנטימנט', short: 'NLP וסנטימנט',
          desc: 'מה זה NLP, סוגי טוקניזציה, ניתוח סנטימנט ודוגמה בפייתון', minutes: 30, sources: ['lecture-04.pdf'] },
        { id: '13-image-analysis', title: 'ניתוח תמונה', short: 'ניתוח תמונה',
          desc: 'תמונות אפורות וצבעוניות, ערוצי RGB, סף ופעולות מורפולוגיות', minutes: 25, sources: ['lecture-04.pdf'] },
        { id: '14-perceptron', title: 'מנוירון ביולוגי לפרספטרון', short: 'פרספטרון',
          desc: 'נוירון McCulloch-Pitts, פרספטרון, הפרדה ליניארית ובעיית ה-XOR', minutes: 35, sources: ['lecture-04.pdf'] },
        { id: '15-backpropagation', title: 'רשת רב-שכבתית ו-Backpropagation', short: 'Backpropagation',
          desc: 'פונקציות אקטיבציה, ירידה במורד הגרדיאנט ודוגמת למידה מחושבת', minutes: 35, sources: ['lecture-04.pdf'] },
        { id: '16-cnn', title: 'רשתות נוירונים קונבולוציוניות (CNN)', short: 'CNN',
          desc: 'סינון, קונבולוציה, Pooling ו-ReLU על דוגמת ה-X וה-O', minutes: 30, sources: ['lecture-04.pdf'] }
      ]
    },
    {
      title: 'רשתות חברתיות וניתוח רשתות',
      modules: [
        { id: '17-sna-basics', title: 'רשתות חברתיות: מושגי יסוד', short: 'יסודות SNA',
          desc: 'צמתים וקשתות, דרגה, ייצוגי גרף, התפלגות דרגות, קוטר ומקדם אשכול', minutes: 30, sources: ['lecture-05.pdf'] },
        { id: '18-centrality', title: 'מדדי מרכזיות ו-PageRank', short: 'מרכזיות',
          desc: 'דרגה, קרבה, תיווך, וקטור עצמי ו-PageRank, עם התרגילים מהשיעור', minutes: 35, sources: ['lecture-05.pdf'] },
        { id: '19-bipartite-signed', title: 'גרפים דו-צדדיים ואיזון מבני', short: 'איזון מבני',
          desc: 'גרף דו-צדדי, רשתות עם סימנים ותורת האיזון של Heider', minutes: 25, sources: ['lecture-05.pdf'] },
        { id: '20-similarity-cores', title: 'דמיון בין צמתים, קליקות ו-k-core', short: 'דמיון ו-k-core',
          desc: 'Jaccard ו-Cosine, קליקות ופירוק לליבות', minutes: 30, sources: ['lecture-06.pdf'] },
        { id: '21-communities', title: 'זיהוי קהילות', short: 'קהילות',
          desc: 'Newman-Girvan, קהילות חופפות ו-Label propagation', minutes: 35, sources: ['lecture-06.pdf'] }
      ]
    },
    {
      title: 'אבטחת סייבר וניתוח סיבתי',
      modules: [
        { id: '22-cybersecurity', title: 'גילוי ידע באבטחת סייבר', short: 'אבטחת סייבר',
          desc: 'מערכות לזיהוי חדירות (IDS) וניתוח נוזקות עם למידת מכונה', minutes: 20, sources: ['lecture-06.pdf'] },
        { id: '23-causal-analysis', title: 'ניתוח סיבתי ו-DAG', short: 'ניתוח סיבתי',
          desc: 'גרפים מכוונים ללא מעגלים, מתווכים ומשתנים מבלבלים, ניתוח מדיניות', minutes: 25, sources: ['lecture-06.pdf'] }
      ]
    },
    {
      title: 'חריגות בנתונים ותרגול אשכולות',
      modules: [
        { id: '27-anomalies-statistical', title: 'אנומליות בנתונים: ערכים חריגים, רעש והפתעות', short: 'ערכים חריגים',
          desc: 'שלושה סוגי ערכים חריגים, רעש והפתעות, Z-Score, IQR ותרשימי קופסה ופיזור', minutes: 25, sources: ['lecture-07.pdf'] },
        { id: '28-density-anomalies', title: 'חריגות לפי מרחק וצפיפות: KNN, LOF ו-DBSCAN', short: 'KNN, LOF ו-DBSCAN',
          desc: 'שכנים קרובים, צפיפות מקומית, נקודות ליבה, גבול ורעש, ותרגילי DBSCAN מהשיעור', minutes: 30, sources: ['lecture-07.pdf'] },
        { id: '29-clustering-exercises', title: 'תרגול אשכולות: אשכול היררכי ו-K-means', short: 'תרגול אשכולות',
          desc: 'קישור יחיד וקישור מלא, דנדרוגרמות, שאלת מבחן במרחק מנהטן ו-K-means צעד אחר צעד', minutes: 40, sources: ['lecture-07.pdf'] },
        { id: '30-model-based-anomalies', title: 'זיהוי אנומליות במודלים: Isolation Forest, One-Class SVM ו-Autoencoders', short: 'אנומליות במודלים',
          desc: 'מודלים לזיהוי חריגות, סדרות זמן, נתונים רב-משתניים ולא מאוזנים, יישומים ואתגרים', minutes: 30, sources: ['lecture-07.pdf'] }
      ]
    },
    {
      title: 'ביואינפורמטיקה וביולוגיה חישובית',
      modules: [
        { id: '31-bioinformatics-cell', title: 'ביואינפורמטיקה והתא: המפגש בין ביולוגיה למחשבים', short: 'ביואינפורמטיקה והתא',
          desc: 'מהי ביואינפורמטיקה, שלושה כיווני מפגש בין ביולוגיה למחשבים, ומבנה התא וסדרי הגודל שלו', minutes: 20, sources: ['lecture-08.pdf'] },
        { id: '32-dna-proteins', title: 'מדנ״א לחלבון: שעתוק, תרגום ואנטיביוטיקה', short: 'מדנ״א לחלבון',
          desc: 'תפקידי החלבונים, השעתוק והתרגום, ואנטיביוטיקה שפוגעת בריבוזום', minutes: 20, sources: ['lecture-08.pdf'] },
        { id: '33-sequence-alignment-dotplot', title: 'יישור רצפים ומטריצות נקודות', short: 'מטריצות נקודות',
          desc: 'מדוע מיישרים רצפים, תרשים נקודות, סינון בחלון וסף, והתוכנות dottup ו-dotmatcher', minutes: 30, sources: ['lecture-08.pdf'] },
        { id: '34-dynamic-programming-alignment', title: 'יישור בתכנות דינמי ומטריצות PAM ו-BLOSUM', short: 'תכנות דינמי ביישור',
          desc: 'יישור גלובלי ולוקלי, ניקוד, מילוי המטריצה וחזרה אחורה, ומטריצות PAM ו-BLOSUM', minutes: 40, sources: ['lecture-08.pdf'] },
        { id: '35-msa-hierarchical', title: 'יישור מרובה ואשכול היררכי: ClustalW, AGNES ו-DIANA', short: 'יישור מרובה ועצים',
          desc: 'יישור של שלושה רצפים ויותר, שיטות פרוגרסיביות, ובניית עצים בשיטות AGNES ו-DIANA', minutes: 35, sources: ['lecture-08.pdf'] },
        { id: '36-phylogeny-trees', title: 'פילוגניה: עצים, קבוצות ושורש', short: 'עצים פילוגנטיים',
          desc: 'חלקי העץ, קבוצות מונופילטיות ופרהפילטיות, עצים עם שורש ובלעדיו, עץ מינים ועץ גנים ופורמט Newick', minutes: 25, sources: ['lecture-09.pdf'] },
        { id: '37-upgma', title: 'שחזור עצים לפי מרחקים: UPGMA', short: 'UPGMA',
          desc: 'שיטות מרחקים מול שיטות עמדה, שעון מולקולרי ובניית עץ צעד אחר צעד', minutes: 20, sources: ['lecture-09.pdf'] },
        { id: '38-fitch-parsimony', title: 'חיסכון מרבי ואלגוריתם Fitch', short: 'אלגוריתם Fitch',
          desc: 'ציון החיסכון, חיתוך ואיחוד מהעלים לשורש, ולמה מקום השורש אינו משנה את הציון', minutes: 25, sources: ['lecture-09.pdf'] },
        { id: '39-genome-assembly', title: 'הרכבת גנום מחדש: המילטון, אוילר ו-de Bruijn', short: 'הרכבת גנום',
          desc: 'קריאות וקונטיגים, מעגל המילטון מול מעגל אוילר וגרפי de Bruijn', minutes: 35, sources: ['lecture-09.pdf'] },
        { id: '40-biological-networks', title: 'ביולוגיה של מערכות וניתוח רשתות', short: 'רשתות ביולוגיות',
          desc: 'רשתות ביולוגיות, דרגה וקוטר, עולם קטן, רשתות חסרות קנה מידה וחוסן', minutes: 25, sources: ['lecture-09.pdf'] },
        { id: '42-dna-storage', title: 'אחסון מידע ב-DNA: מביטים לבסיסים ובחזרה', short: 'אחסון ב-DNA',
          desc: 'הצפת המידע, חמשת שלבי האחסון, קידוד ושחזור בשיטת DNA Fountain, יתרונות ואתגרים', minutes: 30, sources: ['lecture-10.pdf'] }
      ]
    },
    {
      title: 'סדרות עתיות ונתוני רצף',
      modules: [
        { id: '43-time-series', title: 'סדרות עתיות: מרכיבים, מודלים ויישומים', short: 'סדרות עתיות',
          desc: 'מגמה, עונתיות, מחזוריות ורעש, ARIMA מול LSTM, ויישומים בפיננסים, IoT ובריאות', minutes: 20, sources: ['lecture-10.pdf'] },
        { id: '44-arima', title: 'מודל ARIMA: נוסחה, פרמטרים וחישוב ביד', short: 'ARIMA ו-SARIMA',
          desc: 'הפרמטרים p, d, q, הפרשים וסטציונריות, דוגמאות מחושבות וסיפור המעלית', minutes: 35, sources: ['lecture-10.pdf'] },
        { id: '45-protein-sequence-ml', title: 'למידת מכונה על נתוני רצף: חלבונים ואזורים לא מסודרים', short: 'חלבונים ו-IDRs',
          desc: 'סדרה לאורך חלבון, אזורים לא מסודרים, הקשר ל-ASD ולמה ייצוג עשיר משפר סיווג', minutes: 25, sources: ['lecture-10.pdf'] },
        { id: '46-pdtd-framework', title: 'מסגרת PDTD: מדדים, PCA ומרחק Wasserstein', short: 'מסגרת PDTD',
          desc: 'וקטור טופולוגיה, DAI, DCC, דיברגנס KL, PCA פונקציונלי ומרחק Wasserstein, עם חישובים', minutes: 35, sources: ['lecture-10.pdf'] }
      ]
    },
    {
      title: 'מבחני תרגול',
      modules: [
        { id: '41-hand-calculations', title: 'חישובים שצריך לדעת לעשות ביד', short: 'חישובים ביד',
          desc: 'עשרים סוגי חישובים, מאנטרופיה ועד מרחק Wasserstein, עם קישור לפרק שמלמד כל אחד', minutes: 15, sources: [] },
        { id: '24-mock-exam-easy', title: 'מבחן תרגול: רמה קלה', short: 'מבחן תרגול: קל',
          desc: 'מבחן תרגול שנכתב לאתר: רעיון אחד מהשיעורים בכל סעיף, על מקרה קטן וחדש, עם פתרונות מאחורי כפתור', minutes: 90,
          sources: ['intro-kdd.pdf', 'lecture-02.pdf', 'lecture-03.pdf', 'lecture-04.pdf', 'lecture-05.pdf', 'lecture-06.pdf', 'lecture-07.pdf', 'lecture-08.pdf', 'lecture-09.pdf'] },
        { id: '25-mock-exam-medium', title: 'מבחן תרגול: רמה בינונית', short: 'מבחן תרגול: בינוני',
          desc: 'מבחן תרגול שנכתב לאתר: להסביר, להשוות ולחשב בשיטות של השקפים, על מספרים חדשים', minutes: 130,
          sources: ['intro-kdd.pdf', 'lecture-02.pdf', 'lecture-03.pdf', 'lecture-04.pdf', 'lecture-05.pdf', 'lecture-06.pdf', 'lecture-07.pdf', 'lecture-08.pdf', 'lecture-09.pdf'] },
        { id: '26-mock-exam-hard', title: 'מבחן תרגול: רמה קשה', short: 'מבחן תרגול: קשה',
          desc: 'מבחן תרגול שנכתב לאתר: תרחישים שמחברים כמה פרקים, עם החלטה על השיטה וחישובים במספרים חדשים', minutes: 165,
          sources: ['intro-kdd.pdf', 'lecture-02.pdf', 'lecture-03.pdf', 'lecture-04.pdf', 'lecture-05.pdf', 'lecture-06.pdf', 'lecture-07.pdf', 'lecture-08.pdf', 'lecture-09.pdf'] }
      ]
    },
    {
      title: 'בהמשך הסמסטר',
      modules: [
        { soon: true, when: 'מפגש 10', title: 'סוגיות אתיות ומשפטיות בכריית נתונים',
          desc: 'פרטיות, הסכמה, שקיפות, בעלות על נתונים, GDPR ו-HIPAA' },
        { soon: true, when: 'מפגש 11', title: 'נתוני סדרות עתיות: המשך',
          desc: 'ההמשך של סדרות עתיות, אחרי הפרקים על ARIMA ו-LSTM מהרצאה 10' },
        { soon: true, when: 'מפגש 12', title: 'כריית נתונים מרחביים',
          desc: 'סוגי נתונים מרחביים, טכניקות כרייה ויישומים' },
        { soon: true, when: 'מפגש 13', title: 'חדשות כזב, מידע מוטעה ודיסאינפורמציה',
          desc: 'השפעה וטכניקות זיהוי' }
      ]
    }
  ],

  resources: [
    { group: 'סילבוס', items: [
      { title: 'סילבוס הקורס, תשפ״ז', file: 'syllabus.pdf', pages: 4 }
    ] },
    { group: 'הרצאות', items: [
      { title: 'מפגש 1: מבוא לגילוי ידע ו-KDD', file: 'intro-kdd.pdf', pages: 86 },
      { title: 'הרצאה 2: עצי החלטה, סוגי נתונים והערכת מודלים', file: 'lecture-02.pdf', pages: 94 },
      { title: 'הרצאה 3: אימות צולב, אשכולות וייצוג ידע', file: 'lecture-03.pdf', pages: 126 },
      { title: 'הרצאה 4: טקסט, תמונה ורשתות נוירונים', file: 'lecture-04.pdf', pages: 194 },
      { title: 'הרצאה 5: רשתות חברתיות ומדדי מרכזיות', file: 'lecture-05.pdf', pages: 149 },
      { title: 'הרצאה 6: קהילות, אבטחת סייבר וניתוח סיבתי', file: 'lecture-06.pdf', pages: 122 },
      { title: 'הרצאה 7: חריגות בנתונים ותרגול אשכולות', file: 'lecture-07.pdf', pages: 83 },
      { title: 'הרצאה 8: ביואינפורמטיקה, יישור רצפים ואשכול היררכי', file: 'lecture-08.pdf', pages: 107 },
      { title: 'הרצאה 9: עצים פילוגנטיים, הרכבת גנום ורשתות ביולוגיות', file: 'lecture-09.pdf', pages: 116 },
      { title: 'הרצאה 10: אחסון ב-DNA, סדרות עתיות ומסגרת PDTD', file: 'lecture-10.pdf', pages: 79 }
    ] },
    { group: 'כלים', items: [
      { title: 'מדריך לשימוש ב-Google Colab', file: 'colab-guide.docx' }
    ] }
  ]
};
