/* =====================================================================
   תכנות מערכות (3503820) · יצחק נודלר · שנקר, תשפ"ז
   Built from the syllabus, lectures 1 to 5 and the processor-modes deck in sources/.
   The lecturer's files were numbered 1, 3, 4, 5; on 2026-12-03 he asked for no gaps, so the
   site numbers them 1, 2, 3, 4 (files renamed to match). Lecture 5 (FScalls.pdf, sent 2026-12-08)
   goes deeper into lecture 4's subject: kernel structures in RAM, a full trace of a copy program,
   lseek, dup2 and more file calls. Its chapters have ids 15-17 because 12-14 were already taken
   by the practice exams (ids never change once published).
   Chapters 18-21 (2026-12-22) come from the two decks of the processes segment, ProcessCreation.pdf
   (part 1) and Bash_TaskStruct.pdf (part 2), sent by the owner. Chapters 22-25 (2027-01-02) come from
   the next two parts, execve.pdf (part 3) and exit.pdf (part 4, kept here as exit-and-wait4.pdf).
   The course is still running: topics not taught yet are chapters with soon: true
   (see CLAUDE.md, "A course that is still running"). They are listed in syllabus order
   without meeting numbers, because the lecture order does not follow the syllabus:
   lectures 2 and 3 tell the "life of the system" story (syllabus meeting 2) and go on to
   inodes (meeting 5); lectures 4 and 5 are file system calls (meetings 5 and 6).
   ===================================================================== */
window.COURSE = {
  id: 'system-programming',
  title: 'תכנות מערכות',
  titleEn: 'System Programming',
  subtitle: 'שנקר · הנדסת תוכנה · תשפ״ז',
  lecturer: 'יצחק נודלר',
  intro: '<p>איך תוכנית מדברת ישירות עם ה-<span dir="ltr">kernel</span> של <span dir="ltr">Linux</span> ועם הספרייה <span dir="ltr">glibc</span>: מצבי המעבד, מסלול החיים של המערכת מהמחשב הריק ועד ההתקנה, מערכת הקבצים <span dir="ltr">EXT4</span> וקריאות המערכת לעבודה עם קבצים. הכול לפי ההרצאות של הקורס.</p>',

  banner: {
    title: 'הבחינה ותנאי המעבר',
    html: '<p>בחינה מסכמת על כל חומר הקורס. כדי לעבור צריך לפחות 60 בבחינה, וגם לפחות 60 בציון הסופי. הנוכחות חובה לפי תקנון שנקר.</p>' +
          '<p class="source-tag">מתוך סילבוס הקורס, תשפ״ז</p>'
  },

  units: [
    {
      title: 'מערכת ההפעלה והגרעין',
      modules: [
        { id: '01-os-and-kernel', title: 'מערכת הפעלה מול kernel', short: 'מערכת הפעלה ו-kernel',
          desc: 'מה זו מערכת הפעלה, מה זה ה-kernel, התפקידים שלו והשכבות בין החומרה לתוכניות', minutes: 25, sources: ['lecture-01.pdf'] },
        { id: '02-cpu-modes', title: 'מצבי המעבד: kernel mode ו-user mode', short: 'מצבי המעבד',
          desc: 'הוראות מיוחסות, ביט המצב, מעבר בין המצבים ומה מותר רק ל-kernel', minutes: 25, sources: ['cpu-modes.pdf', 'lecture-01.pdf'] }
      ]
    },
    {
      title: 'מהמחשב הריק למערכת מותקנת',
      modules: [
        { id: '03-distro-and-boot-media', title: 'הפצת Linux והכנת מדיה להתקנה', short: 'הפצה והכנת מדיה',
          desc: 'ממה בנויה הפצה, קובץ ה-ISO, אימות, וצריבה עם dd לעומת העתקה רגילה', minutes: 20, sources: ['lecture-02.pdf', 'lecture-03.pdf'] },
        { id: '04-boot-chain', title: 'שרשרת האתחול: מ-UEFI עד המתקין', short: 'שרשרת האתחול',
          desc: 'UEFI, GRUB2, ה-kernel ו-initramfs, ולמה צריך מערכת קבצים זמנית בזיכרון', minutes: 20, sources: ['lecture-02.pdf', 'lecture-03.pdf'] },
        { id: '05-partitions-and-memory', title: 'מחיצות בדיסק וזיכרון וירטואלי', short: 'מחיצות וזיכרון',
          desc: 'טבלת GPT, שלוש המחיצות, זיכרון וירטואלי, דפים ו-Swap', minutes: 25, sources: ['lecture-02.pdf', 'lecture-03.pdf'] }
      ]
    },
    {
      title: 'מערכת הקבצים EXT4 והמשתמשים',
      modules: [
        { id: '06-ext4-layout', title: 'מבנה EXT4: קבוצות בלוקים, inodes ובלוקי נתונים', short: 'מבנה EXT4',
          desc: 'Block Groups, מפות הביטים, טבלת ה-inodes, בלוקים לוגיים ו-Extents', minutes: 30, sources: ['lecture-02.pdf', 'lecture-03.pdf'] },
        { id: '07-directories-and-file-types', title: 'תיקיות, inode מספר 2 וסוגי הקבצים', short: 'תיקיות וסוגי קבצים',
          desc: 'תיקיית השורש, רשומות התיקייה, חיפוש נתיב, שבעת סוגי הקבצים, עץ התיקיות והיומן', minutes: 30, sources: ['lecture-02.pdf', 'lecture-03.pdf'] },
        { id: '08-users-and-ids', title: 'משתמשים, UID ו-GID והמשתמש root', short: 'משתמשים והרשאות',
          desc: 'מה זה חשבון, /etc/passwd ו-/etc/shadow, טווחי ה-UID ו-sudo', minutes: 20, sources: ['lecture-02.pdf', 'lecture-03.pdf'] }
      ]
    },
    {
      title: 'קריאות מערכת לעבודה עם קבצים',
      modules: [
        { id: '09-syscall-path-and-vfs', title: 'מתוכנית C אל הדיסק: SYSCALL ו-VFS', short: 'SYSCALL ו-VFS',
          desc: 'מה קורה כשקוראים ל-open, המעבר מ-Ring 3 ל-Ring 0, ושכבת ה-VFS', minutes: 20, sources: ['lecture-04.pdf'] },
        { id: '10-open-file-tables', title: 'שלוש הטבלאות שמאחורי כל קובץ פתוח', short: 'טבלאות הקבצים',
          desc: 'טבלת ה-FD, טבלת הקבצים הפתוחים וה-inode cache, צעד אחר צעד עם open, read ו-close', minutes: 30, sources: ['lecture-04.pdf'] },
        { id: '11-stdio-and-fork', title: 'FILE* מול fd, ומה קורה לקבצים ב-fork', short: 'FILE* ו-fork',
          desc: 'קריאות מערכת בלי חוצץ מול ספריית ה-stdio, וירושת קבצים פתוחים בין אב לבן', minutes: 20, sources: ['lecture-04.pdf'] }
      ]
    },
    {
      title: 'קריאות מערכת לקבצים לעומק',
      modules: [
        { id: '15-kernel-memory-structures', title: 'מבני ה-kernel בזיכרון: לכל תהליך ולכל המערכת', short: 'מבני ה-kernel בזיכרון',
          desc: 'task_struct, fs_struct ו-fdtable לכל תהליך; struct file, מטמון ה-inodes, ה-dentries ומטמון הדפים לכל המערכת', minutes: 30, sources: ['lecture-05.pdf'] },
        { id: '16-copy-program-trace', title: 'מעקב מלא: תוכנית ההעתקה my_cp_prog', short: 'מעקב: my_cp_prog',
          desc: 'open עם O_CREAT, קריאה מהדיסק ומהמטמון, קריאה קצרה, EOF, כתיבה נדחית ו-close צעד אחר צעד', minutes: 35, sources: ['lecture-05.pdf'] },
        { id: '17-lseek-dup2-and-metadata', title: 'lseek וקבצים דלילים, dup2, ועוד קריאות מערכת', short: 'lseek, dup2 ועוד',
          desc: 'שינוי המיקום בקובץ, חורים בקובץ, הפניית פלט עם dup2, ו-stat, unlink, fsync ו-fchmod', minutes: 25, sources: ['lecture-05.pdf'] }
      ]
    },
    {
      title: 'תהליכים ויצירתם',
      modules: [
        { id: '18-command-to-bash', title: 'מהמסוף אל bash: מה קורה כשמקלידים פקודה', short: 'מהמסוף אל bash',
          desc: 'סיום שורה ב-LF, פירוק הפקודה ל-argv, וכלל הנתיב המפורש מול builtins ו-PATH', minutes: 20, sources: ['process-creation.pdf'] },
        { id: '19-fork-vs-sys-clone', title: 'fork() של glibc מול SYS_clone, ו-task_struct', short: 'fork() מול SYS_clone',
          desc: 'העטיפה ב-glibc מול קריאת המערכת 56, kernel_clone(), ותהליך מול תהליכון לפי דגלי CLONE', minutes: 20, sources: ['process-creation.pdf'] },
        { id: '20-bash-elf-and-mm-struct', title: 'קובץ ה-ELF של bash וה-mm_struct', short: 'ELF ו-mm_struct',
          desc: 'מקטעי ELF64 בדיסק, task_struct של bash, mm_struct ועץ ה-VMA, והמיפוי מהקובץ לזיכרון', minutes: 30, sources: ['bash-task-struct.pdf'] },
        { id: '21-kernel-clone-and-cow', title: 'kernel_clone: איך נוצר הבן, ומה זה Copy-On-Write', short: 'kernel_clone ו-COW',
          desc: 'ששת צעדי היצירה, הקבצים הפתוחים של האב והבן, שני mm_struct על מסגרות משותפות, וכתיבה ראשונה', minutes: 30, sources: ['bash-task-struct.pdf'] },
        { id: '22-execve-point-of-no-return', title: 'execve: אותו תהליך, תוכנית חדשה ונקודת האל-חזור', short: 'execve ונקודת האל-חזור',
          desc: 'מה execve מחליפה ומה היא משאירה, הבדיקות שלפני, begin_new_exec(), ואילו קבצים פתוחים עוברים לתוכנית החדשה', minutes: 30, sources: ['execve.pdf'] },
        { id: '23-elf-loading-to-main', title: 'מה-ELF ועד main: מפות הזיכרון, המחסנית והמסירה', short: 'מה-ELF ועד main',
          desc: 'מיפוי sparse_copy לזיכרון, טעינה בעצלתיים, המחסנית הראשונה, והדרך דרך ld-linux ו-_start עד main', minutes: 25, sources: ['execve.pdf'] },
        { id: '24-sparse-copy-io', title: 'קוראים, מדלגים וכותבים: ה-IO של sparse_copy', short: 'ה-IO של sparse_copy',
          desc: 'openat ו-umask, הלולאה שמדלגת על אפסים עם lseek, הגודל ב-ls מול du, כתיבה חלקית, ומה close לא מבטיחה', minutes: 30, sources: ['exit-and-wait4.pdf'] },
        { id: '25-exit-zombie-wait4', title: 'exit, zombie ו-wait4: איך תהליך נגמר והפרומפט חוזר', short: 'exit, zombie ו-wait4',
          desc: 'מ-return 0 ועד EXIT_ZOMBIE, מה משתחרר ומה נשאר, zombie מול orphan, ואיך bash אוסף את קוד היציאה', minutes: 30, sources: ['exit-and-wait4.pdf'] }
      ]
    },
    {
      title: 'מבחני תרגול',
      modules: [
        { id: '12-mock-exam-easy', title: 'מבחן תרגול: רמה קלה', short: 'מבחן תרגול: קל',
          desc: 'מבחן תרגול שנכתב לאתר מתוך פרקים 1–11 ו-15–17: רעיון אחד על מקרה קטן בכל סעיף, עם פתרונות מאחורי כפתור', minutes: 73,
          sources: ['lecture-01.pdf', 'cpu-modes.pdf', 'lecture-02.pdf', 'lecture-03.pdf', 'lecture-04.pdf', 'lecture-05.pdf'] },
        { id: '13-mock-exam-medium', title: 'מבחן תרגול: רמה בינונית', short: 'מבחן תרגול: בינוני',
          desc: 'מבחן תרגול שנכתב לאתר מתוך פרקים 1–11 ו-15–17: חישובים ומעקב אחרי מצב בכמה צעדים, עם פתרונות מאחורי כפתור', minutes: 109,
          sources: ['lecture-01.pdf', 'cpu-modes.pdf', 'lecture-02.pdf', 'lecture-03.pdf', 'lecture-04.pdf', 'lecture-05.pdf'] },
        { id: '14-mock-exam-hard', title: 'מבחן תרגול: רמה קשה', short: 'מבחן תרגול: קשה',
          desc: 'מבחן תרגול שנכתב לאתר מתוך פרקים 1–11 ו-15–17: תרחישים שעוברים דרך כמה פרקים, עם פתרונות מאחורי כפתור', minutes: 150,
          sources: ['cpu-modes.pdf', 'lecture-02.pdf', 'lecture-03.pdf', 'lecture-04.pdf', 'lecture-05.pdf'] }
      ]
    },
    {
      title: 'בהמשך הסמסטר',
      modules: [
        { soon: true, title: 'קריאות מערכת: לב ליבו של הקורס',
          desc: 'מה זו קריאת מערכת, סוגי פסיקות, פסיקות תוכנה, טיפול בפסיקות והכניסה ל-kernel דרך ה-wrapper של glibc' },
        { soon: true, title: 'תכנות מערכות על ידי דוגמאות',
          desc: 'כבר באתר: bash מאחורי הקלעים, fork() ו-execve(), ושתי תוכניות העתקה, my_cp_prog ו-sparse_copy. עוד לא באתר: שאר הפונקציות של משפחת exec (execl, execvp ועוד) והדוגמה my_simple_foke.' },
        { soon: true, title: 'File I/O מעשי: קריאת תיקיות',
          desc: 'קריאת תיקיות. שאר הנושאים של המפגש בסילבוס (open, close, read, write, Partial I/O, lseek ו-stat) נלמדו בהרצאה 5' },
        { soon: true, title: 'תהליכים (Processes)',
          desc: 'כבר באתר: ייצוג התהליך ב-kernel (task_struct), fork() ו-execve(). עוד לא באתר: השיעור על Process מול Program, ושאר הפונקציות של משפחת exec.' },
        { soon: true, title: 'מחזור החיים של תהליך',
          desc: 'כבר באתר: יצירה, מסלול היציאה, zombies ו-orphans, והמתנה של האב ב-wait4(). עוד לא באתר: שאר המצבים של תהליך והמעברים ביניהם.' },
        { soon: true, title: 'תהליכונים (Threads)',
          desc: 'Process מול Thread, זיכרון משותף ונפרד, pthread_create() ו-pthread_join()' },
        { soon: true, title: 'תקשורת בין תהליכים (IPC)',
          desc: 'הצורך ב-IPC, pipe(), Named pipe (FIFO), והפניית קלט/פלט עם dup() ו-dup2()' },
        { soon: true, title: 'סנכרון תהליכונים',
          desc: 'משתנים משותפים מול מקומיים, Race Condition, וסנכרון עם Mutex (lock/unlock)' },
        { soon: true, title: 'סיגנלים (Signals)',
          desc: 'הגדרה, למה הם חייבים להיות ממומשים ב-kernel, SIGINT, SIGTERM ו-SIGCHLD, ו-sigaction()' },
        { soon: true, title: 'Sockets: יסודות',
          desc: 'סוקט כאובייקט של ה-kernel, Type ו-Port, socket() ו-bind(), והסוקט כ-FD' },
        { soon: true, title: 'שרת-לקוח מקבילי',
          desc: 'listen() ו-accept(), fork() אחרי accept(), סגירת FDs באב ובבן, וטיפול ב-zombies בשרת' }
      ]
    }
  ],

  resources: [
    { group: 'סילבוס', items: [
      { title: 'סילבוס הקורס, תשפ״ז', file: 'syllabus.pdf', pages: 5 }
    ] },
    { group: 'הרצאות', items: [
      { title: 'הרצאה 1: מבוא לתכנות מערכות', file: 'lecture-01.pdf', pages: 20 },
      { title: 'מצבי המעבד וה-kernel', file: 'cpu-modes.pdf', pages: 20 },
      { title: 'הרצאה 2: מהתקנה על מחשב ריק ועד EXT4', file: 'lecture-02.pdf', pages: 14 },
      { title: 'הרצאה 3: התקנה, ארכיטקטורת EXT4 וחשבונות משתמשים', file: 'lecture-03.pdf', pages: 16 },
      { title: 'הרצאה 4: VFS, טבלאות ה-kernel וקריאות מערכת לקבצים', file: 'lecture-04.pdf', pages: 15 },
      { title: 'הרצאה 5: קריאות מערכת לקבצים וארכיטקטורת ה-VFS, ומעקב אחרי my_cp_prog', file: 'lecture-05.pdf', pages: 22 },
      { title: 'תהליכים וקריאת המערכת clone, חלק 1: מפקודת משתמש לבקשת משימה', file: 'process-creation.pdf', pages: 8 },
      { title: 'תהליכים וקריאת המערכת clone, חלק 2: ELF64, task_struct, mm_struct ו-kernel_clone()', file: 'bash-task-struct.pdf', pages: 18 },
      { title: 'תהליכים וקריאת המערכת clone, חלק 3: SYS_execve וטעינת sparse_copy', file: 'execve.pdf', pages: 16 },
      { title: 'תהליכים וקריאת המערכת clone, חלק 4: קלט/פלט, קבצים דלילים, exit_group ו-wait4', file: 'exit-and-wait4.pdf', pages: 16 }
    ] }
  ]
};
