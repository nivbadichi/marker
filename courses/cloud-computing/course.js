/* =====================================================================
   מחשוב ענן (3500867) · שנקר, תשפ"ז
   Built from the syllabus (sources/syllabus.pdf) and the lecturer's slide files, which are
   view-only on Google Drive (download disabled), so they are not in sources/ and no slide
   pictures are copied: every diagram is described in words. Page numbers in the source tags
   are the Drive viewer's page numbers ("דף N מתוך M"), not the number printed on the slide.
     cloud-computing-2027-L1        meeting 1  (76 pages)
     cloud-computing-2027-L2.pdf    meeting 2  (50 pages)
     cloud-computing-2027-L3.pdf    meeting 3  (43 pages; pages 6-24 are a student deck)
     cloud-computing-2027-L4-L5-L6.pdf  meetings 4-6 (62 pages; pages 5-11, 13-26 and 28-38 are
                                    student decks; the information-security part is only an agenda line)
     cloud-computing-2027-L7        meeting 7  (32 pages in the Drive viewer; the printed numbers jump from 20 to 47,
                                    so slides 21-46 are not in it. Their subjects, key pairs and high availability,
                                    come from the L8 and L9 decks.)
     cloud-computing-2027-L8        meeting 8  (key pairs, high availability, and a student deck on secrets)
     cloud-computing-2027-L9        meeting 9  (36 pages, "High Availability Part 2"; pages 4-15 are a student deck,
                                    16-22 repeat the information-security part)
   Student "What's new" segments open each meeting and are not about that meeting's topic, so they are
   one course-wide unit, ordered by the course thread they belong to (storage, compute, serverless, data),
   and each lecture chapter they touch links to them. The meeting-7 segment (RDS vs Vultr) is from the
   students' own final deck, read in full; its slide numbers are that deck's.
   The site is study material only: no homework, assignment briefs, submissions or grading
   (the owner's rule, 2026-12-15).
   Chapter 28-secure-s3-upload is the one chapter that is not from the slides: a general worked example
   added on the owner's word (2026-12-26). Its S3 facts were checked against the official AWS docs, and
   the page says so in its source tags. Keep it general: no real bucket names, people or outside links.
   Student presentations are their own unit and are marked as such: their numbers are the
   students' own figures, not the lecturer's.
   The course is still running: meetings not taught yet are chapters with soon: true
   (see CLAUDE.md, "A course that is still running"). Information security (meeting 4) was taught,
   but its slides are not in the files yet, so it stays a soon chapter until they arrive.
   ===================================================================== */
window.COURSE = {
  id: 'cloud-computing',
  title: 'מחשוב ענן',
  titleEn: 'Cloud Computing',
  subtitle: 'שנקר · הנדסת תוכנה · תשפ״ז',
  lecturer: 'עמית דונסקי',
  intro: '<p>מה זה ענן ולמה ארגונים עוברים אליו, מודלי השירות (<span dir="ltr">IaaS</span>, <span dir="ltr">PaaS</span>, <span dir="ltr">SaaS</span>), התשתית הגלובלית של <span dir="ltr">AWS</span>, רשתות בענן, אחסון ומחשוב, ו-<span dir="ltr">Linux</span>. הכול לפי השקפים והסילבוס של הקורס, ועוד דוגמה מעשית כללית אחת על העלאה מאובטחת ל-<span dir="ltr">S3</span>.</p>',

  banner: null,

  units: [
    {
      title: 'מבוא למחשוב ענן',
      modules: [
        { id: '01-what-is-cloud', title: 'מה זה מחשוב ענן: מודל אספקה ומודל עסקי', short: 'מה זה מחשוב ענן',
          desc: 'שתי ההגדרות של הענן, CapEx מול OpEx, והמכונית כשירות', minutes: 20, sources: ['cloud-computing-2027-L1'] },
        { id: '02-service-and-deployment-models', title: 'מודלי שירות, מודלי מימוש ותכונות הענן', short: 'SaaS, PaaS, IaaS',
          desc: 'שלוש שכבות השירות, ענן ציבורי, פרטי, קהילתי והיברידי, וחמש התכונות', minutes: 25, sources: ['cloud-computing-2027-L1'] },
        { id: '03-case-study-challenges', title: 'סיפור לקוח: מדרישות לאתגרים', short: 'סיפור לקוח',
          desc: 'אפליקציית חשבוניות אחרי מתקפת DDoS: מה הלקוח באמת צריך, ואיך כל דרישה הופכת לאתגר', minutes: 30, sources: ['cloud-computing-2027-L1'] },
        { id: '04-global-infrastructure', title: 'התשתית הגלובלית: Regions, Availability Zones ו-Edge', short: 'Regions ו-AZ',
          desc: 'אזורים, אזורי זמינות, Local Zones, Wavelength Zones, נקודות קצה ו-PoP', minutes: 25, sources: ['cloud-computing-2027-L1'] },
        { id: '05-shared-responsibility-and-limits', title: 'מודל האחריות המשותפת, ומגבלות רכות וקשות', short: 'אחריות משותפת ומגבלות',
          desc: 'מה באחריות הלקוח ומה באחריות AWS, ולמה יש מגבלות על משאבים', minutes: 20, sources: ['cloud-computing-2027-L1'] },
        { id: '06-dns-and-serverless', title: 'DNS ו-Route53, ומבוא ל-Serverless', short: 'DNS ו-Serverless',
          desc: 'תרגום שם לכתובת IP בתשעה צעדים, ומה הופך ארכיטקטורה ל-Serverless', minutes: 25, sources: ['cloud-computing-2027-L1'] }
      ]
    },
    {
      title: 'רשתות בענן',
      modules: [
        { id: '07-tcp-ip-and-addresses', title: 'TCP/IP וכתובות IP: מ-IPv4 ל-IPv6', short: 'TCP/IP וכתובות IP',
          desc: 'חבילות ופרוטוקולים, תפקידי TCP ו-IP, כתובת של 32 ביט, ולמה IPv4 נגמר', minutes: 30, sources: ['cloud-computing-2027-L2.pdf'] },
        { id: '08-subnets-and-private-addresses', title: 'Subnetting, כתובות ציבוריות ופרטיות ו-Loopback', short: 'Subnets וכתובות פרטיות',
          desc: 'חלוקת רשת גדולה לקטנות, CIDR, טווחי הכתובות הפרטיות ו-127.0.0.1', minutes: 25, sources: ['cloud-computing-2027-L2.pdf'] },
        { id: '09-ports-and-osi', title: 'פורטים ומודל ה-OSI', short: 'פורטים ו-OSI',
          desc: 'איך מידע מגיע לאפליקציה הנכונה, פורטים מוכרים, ושבע השכבות', minutes: 15, sources: ['cloud-computing-2027-L2.pdf'] },
        { id: '10-planning-a-vpc', title: 'תכנון רשת בענן: VPC, Subnets ו-Gateways', short: 'תכנון VPC',
          desc: 'שלוש רשתות VPC עם תת-רשתות ציבוריות ופרטיות, Internet Gateway, NAT ו-Elastic IP', minutes: 25, sources: ['cloud-computing-2027-L2.pdf', 'cloud-computing-2027-L1'] }
      ]
    },
    {
      title: 'אבני הבניין: אחסון ומחשוב',
      modules: [
        { id: '11-cloud-storage', title: 'אחסון בענן: S3, EBS, EFS ו-FSx', short: 'אחסון בענן',
          desc: 'אחסון אובייקטים מול אחסון קבצים, ארבעת שירותי האחסון, ולמה Windows צריך FSx', minutes: 25, sources: ['cloud-computing-2027-L3.pdf', 'cloud-computing-2027-L4-L5-L6.pdf'] },
        { id: '12-compute-ec2', title: 'מחשוב בענן: EC2, LightSail ו-AMI', short: 'EC2 ו-AMI',
          desc: 'Instance מול Server, חמשת סוגי ה-AMI, משפחות המכונות, ו-EC2 מול LightSail', minutes: 20, sources: ['cloud-computing-2027-L3.pdf', 'cloud-computing-2027-L4-L5-L6.pdf'] },
        { id: '13-linux-and-bash', title: 'היכרות עם Linux ו-Bash', short: 'Linux ו-Bash',
          desc: 'הפצות, המעטפת Bash, הכנת השרת וחיבור SSH, מבנה התיקיות וניהול קבצים', minutes: 25, sources: ['cloud-computing-2027-L4-L5-L6.pdf'] },
        { id: '22-linux-permissions-and-scripting', title: 'Linux לעומק: הרשאות וסקריפטים ב-Bash', short: 'הרשאות וסקריפטים',
          desc: 'מי רשאי לעשות מה (u, g, o ו-r, w, x), chmod במספרים, הרחבת סוגריים, ולולאה שמשנה שמות בפקודה אחת', minutes: 25, sources: ['cloud-computing-2027-L7'] }
      ]
    },
    {
      title: 'אבטחה וזמינות',
      modules: [
        { id: '24-information-security-keys', title: 'אבטחת מידע: זוג מפתחות והצפנה', short: 'זוג מפתחות',
          desc: 'Keypair, קריפטוגרפיה של מפתח ציבורי, יצירת זוג מפתחות ואקראיות אמיתית', minutes: 20, sources: ['cloud-computing-2027-L8'] },
        { id: '28-secure-s3-upload', title: 'דוגמה מעשית: העלאה מאובטחת של קבצים ל-S3', short: 'העלאה מאובטחת ל-S3',
          desc: 'קובץ אחד מההעלאה ועד אישור או בידוד: מדיניות חתומה, דליים פרטיים, ארבע בדיקות, והעברה שלא מאבדת קבצים', minutes: 25, sources: [] },
        { id: '25-high-availability', title: 'זמינות גבוהה: צמתים, אשכולות ו-Bastion Host', short: 'זמינות גבוהה',
          desc: 'חיסול נקודות כשל בודדות, צמתים ואשכולות, Active/Passive ו-Active/Active, Bastion Host ו-SSH Tunnel', minutes: 25, sources: ['cloud-computing-2027-L8'] },
        { id: '30-ha-architecture', title: 'לתכנן ולבנות ארכיטקטורה בזמינות גבוהה', short: 'ארכיטקטורה זמינה',
          desc: 'השרטוט המלא בשני צדדים: Load Balancer, Auto Scaling Group, NAT ו-Bastion, ושלוש הדרכים ברשת: בקשה, מנהל ועדכון', minutes: 30, sources: ['cloud-computing-2027-L9'] }
      ]
    },
    {
      title: 'מה חדש: מצגות הסטודנטים',
      modules: [
        { id: '14-students-object-storage', title: 'מצגת סטודנטים: Spaces, S3 ו-R2', short: 'מצגת: Spaces, S3, R2',
          desc: 'שלושה שירותי אחסון אובייקטים, שלושה מודלי תמחור, ומתי לבחור בכל אחד', minutes: 20, sources: ['cloud-computing-2027-L3.pdf'] },
        { id: '15-students-ec2-vs-gce', title: 'מצגת סטודנטים: EC2 מול Google Compute Engine', short: 'מצגת: EC2 מול GCE',
          desc: 'מכונות וירטואליות בענן הציבורי: אותו רעיון, שמות אחרים, הנחות שונות', minutes: 15, sources: ['cloud-computing-2027-L4-L5-L6.pdf'] },
        { id: '16-students-workers-vs-lambda', title: 'מצגת סטודנטים: Cloudflare Workers מול AWS Lambda', short: 'מצגת: Workers מול Lambda',
          desc: 'שני מנועים ל-Serverless: microVM מול V8 isolate, cold start, מגבלות ותמחור', minutes: 20, sources: ['cloud-computing-2027-L4-L5-L6.pdf'] },
        { id: '17-students-dynamodb-vs-kv', title: 'מצגת סטודנטים: DynamoDB מול Workers KV', short: 'מצגת: DynamoDB מול KV',
          desc: 'איפה שומרים מידע כשהקוד רץ בלי שרת קבוע: אזור אחד מול עותק ליד המשתמש', minutes: 15, sources: ['cloud-computing-2027-L4-L5-L6.pdf'] },
        { id: '23-students-rds-vs-vultr', title: 'מצגת סטודנטים: AWS RDS מול Vultr Managed Databases', short: 'מצגת: RDS מול Vultr',
          desc: 'בסיסי נתונים מנוהלים: מי אחראי על מה, Multi-AZ מול עותקי קריאה, מחיר, אחסון, אבטחה ואיך בוחרים', minutes: 20, sources: ['cloud-computing-2027-L7'] },
        { id: '26-students-secrets-manager', title: 'מצגת סטודנטים: AWS Secrets Manager מול Cloudflare Secrets Store', short: 'מצגת: Secrets Manager',
          desc: 'איפה שומרים סיסמאות ומפתחות: כספת מרכזית, רוטציה אוטומטית מול ידנית, וגישה לפי מדיניות מול תפקידים', minutes: 15, sources: ['cloud-computing-2027-L8'] },
        { id: '29-students-cloudfront-vs-cloudflare', title: 'מצגת סטודנטים: CloudFront מול Cloudflare', short: 'מצגת: CloudFront מול Cloudflare',
          desc: 'שתי רשתות הפצת תוכן: פגיעה והחטאה, מה שומרים במטמון ומה אף פעם לא, והחשבון החודשי בשלושה מצבים', minutes: 25, sources: ['cloud-computing-2027-L9'] }
      ]
    },
    {
      title: 'מבחני תרגול',
      modules: [
        { id: '27-review-topics', title: 'מפת חזרה: מה לדעת מכל נושא', short: 'מפת חזרה',
          desc: 'לכל נושא בקורס: מה צריך לדעת ואיפה באתר, ואילו נושאים עוד לא נלמדו', minutes: 15, sources: [] },
        { id: '19-mock-exam-easy', title: 'מבחן תרגול: רמה קלה', short: 'מבחן תרגול: קל',
          desc: 'מבחן תרגול שנכתב לאתר מתוך פרקים 1–13 ו-22: רעיון אחד על מקרה קטן בכל סעיף, עם פתרונות מאחורי כפתור', minutes: 55,
          sources: ['cloud-computing-2027-L1', 'cloud-computing-2027-L2.pdf', 'cloud-computing-2027-L3.pdf', 'cloud-computing-2027-L4-L5-L6.pdf', 'cloud-computing-2027-L7'] },
        { id: '20-mock-exam-medium', title: 'מבחן תרגול: רמה בינונית', short: 'מבחן תרגול: בינוני',
          desc: 'מבחן תרגול שנכתב לאתר מתוך פרקים 1–13 ו-22: חישובים ותכנון בכמה צעדים, עם פתרונות מאחורי כפתור', minutes: 75,
          sources: ['cloud-computing-2027-L1', 'cloud-computing-2027-L2.pdf', 'cloud-computing-2027-L3.pdf', 'cloud-computing-2027-L4-L5-L6.pdf', 'cloud-computing-2027-L7'] },
        { id: '21-mock-exam-hard', title: 'מבחן תרגול: רמה קשה', short: 'מבחן תרגול: קשה',
          desc: 'מבחן תרגול שנכתב לאתר מתוך פרקים 1–13 ו-22: תרחישים שעוברים דרך כמה פרקים, עם פתרונות מאחורי כפתור', minutes: 90,
          sources: ['cloud-computing-2027-L1', 'cloud-computing-2027-L2.pdf', 'cloud-computing-2027-L3.pdf', 'cloud-computing-2027-L4-L5-L6.pdf', 'cloud-computing-2027-L7'] }
      ]
    },
    {
      title: 'בהמשך הסמסטר',
      modules: [
        { soon: true, when: 'מפגש 4', title: 'אבטחת מידע',
          desc: 'מודלים ותקנים של אבטחת מידע: GDPR ו-HIPAA, מודל ה-PKI, ניהול זהויות, הקשחת שרתים, מתקפות DDoS, והצפנה At Rest ו-On Transit. יסודות הקריפטוגרפיה וה-Keypair כבר בפרק על זוג מפתחות, הצפנה במנוחה ובתנועה מופיעה בדוגמה על העלאה מאובטחת ל-S3, והשאר בהכנה.' },
        { soon: true, when: 'מפגש 7', title: 'זמינות ושרידות',
          desc: 'ממדי Scaling ושיטות Scaling לעומק, ו-Load Balancing בשכבה 4 מול שכבה 7. זמינות גבוהה, אשכולות ו-Multi AZ כבר בפרק על זמינות גבוהה, והשרטוט המלא עם Load Balancer ו-Auto Scaling Group בפרק על תכנון ובנייה של ארכיטקטורה זמינה.' },
        { soon: true, when: 'מפגש 8', title: 'להריץ קוד בלי שרתים',
          desc: 'היכרות עם עולם ה-Serverless, מודל ה-Stateless Architecture, אבטחת מידע בסביבת Serverless, פרקטיקות Multitenancy, וארכיטקטורה מונוליטית מול Micro Services' },
        { soon: true, when: 'מפגש 9', title: 'שירותים מנוהלים',
          desc: 'עקרונות והבדלים בין Serverless ל-Managed Services, בסיסי נתונים (RDS), הפצת תוכן (CDN) וניהול תשתיות (System Manager). שתי מצגות סטודנטים כבר נוגעות בנושא: RDS מול Vultr בבסיסי נתונים, ו-CloudFront מול Cloudflare בהפצת תוכן.' },
        { soon: true, when: 'מפגש 10', title: 'אוגמנטציה של הענן',
          desc: 'ענן Messaging, מודל ה-Multi Cloud ומוטיב ה-Vendor Lock-In, איגום משאבים מקומיים ומשאבי ענן, מודל ה-ESB, ו-IoT בענן' },
        { soon: true, when: 'מפגש 11', title: 'אוטומציה',
          desc: 'כלי Configuration Management, שיטות לאוטומציה של הקמת שרתים, Immutable Infrastructure ופרדיגמת Infrastructure as a Code' },
        { soon: true, when: 'מפגש 12', title: 'מתודות וטכנולוגיות לתחקור אירועים',
          desc: 'איסוף לוגים למקום מרכזי, תחקור אירועים בשרתים ובשירותים אחרי שהם כבר אינם קיימים, והגישה הפרואקטיבית (The Proactive Approach)' },
        { soon: true, when: 'מפגש 13', title: 'גיבויים',
          desc: 'האם גיבוי = שחזור? גיבוי Data ו-Metadata, גיבוי שירותי Serverless ומערכות מבוזרות, מחזור החיים של גיבויים, ושחזור מערכת מבוזרת' },
        { soon: true, when: 'מפגש 14', title: 'הכנה למבחן סיום הקורס',
          desc: 'חזרה על החומר, שאלות ותשובות, ומבחן דוגמה בכיתה עם מעבר על פתרון השאלות' }
      ]
    }
  ],

  /* The syllabus PDF shows the lecturer's name and email on page 1, so it stays off the public
     site (the owner's ruling of 2026-12-08: the name is on the card only). Slides are view-only on Drive. */
  resources: []
};
