# Where we are (2027-01-02)

Counts below were read from the repo with a script on 2027-01-02. How to build
and extend courses is in `CLAUDE.md`; why things are built this way is in `docs/decisions.md`.

## The site today

- Marker (מרקר) is a free, static study site for software engineering courses at Shenkar: Hebrew,
  right-to-left, no sign-up. Progress is kept only in each visitor's own browser.
- 8 public courses, 287 chapters, 31 more topics shown as "בקרוב" (coming soon), 1,945 quiz and
  practice-exam questions with one right answer each, and 74 interactive examples.
- **Served** by GitHub Pages at https://nivbadichi.github.io/marker/ from the `main` branch of
  https://github.com/nivbadichi/marker. No build step and no packages.
- **Publishing:** a push to `main` updates the live site. There is no staging copy, so look at the
  pages locally first (`START-HERE.bat`, or any static file server at the repo root).
- **Checking:** `node tools/check.mjs` must end with 0 errors (now: 0 errors, 0 warnings, with the
  template course included). The GitHub action "check courses" runs it on every push and pull
  request, but it does not hold back publishing, so run it before the push.
- The course files in `courses/<slug>/sources/` are public together with the site.

## The courses

"Study aids" below means that a chapter has all three of: a think-first question, a hint ladder and a
fill-in summary table. 226 chapters have them.

### B.Sc., year 3, semester A, תשפ״ז

**תכנות מערכות** · `system-programming` · יצחק נודלר
- 21 chapters, 11 soon. Glossary 159 terms, 4 interactive examples, 3 practice exams.
- Covers lectures 1-5, the processor-modes deck, and the two process-creation decks (chapters 18-21:
  bash, fork against SYS_clone, ELF and mm_struct, kernel_clone and copy-on-write).
- Missing: the practice exams stop at chapter 17, so nothing in them is about chapters 18-21.
- Holds: lectures are numbered 1-5 with no gap (the first files were numbered 1, 3, 4, 5). Soon topics
  follow the syllabus order and carry no meeting numbers, because the lectures do not follow it.

**הנדסת אבטחה** · `security-engineering` · ד״ר ערן קאופמן
- 86 chapters, 1 soon. Glossary 377 terms, 34 interactive examples.
- Covers every deck in `sources/`: introduction, C1-C4 cryptography, N1-N4 network, S1-S2 system,
  malware. The last unit has the two 2024 exams, the sample exam, questions by topic, a map of what
  the exams ask, and three practice exams written for the site.
- Missing: server-side security (meeting 11), no deck yet.
- Holds: units follow the syllabus order (decks N3 and N4 are swapped against it); malware comes after
  the secure-code and OS units it builds on.

**תכנות מדעי בשפת פייתון** · `scientific-python` · מירי נודלמן
- 38 chapters, no soon. Glossary 136 terms. No exam in this course, so no practice exams.
- Covers lectures 1-9, up to the introduction to machine learning (chapters 34-38: train and test sets, logistic
  regression and Gaussian naive Bayes, sklearn, K-means, decision trees), with the Colab notebooks and data files
  on the materials page. The pandas notebook is there too, and chapters 20-24 were extended from it.
- Missing: there is no syllabus in the materials, so later topics are not listed. Left out: the
  notebook sections marked "[Skip]" (array filtering, random walks, resampling).
- Holds: the site numbers the decks in teaching order; the mapping is at the top of `course.js`. It is not on
  record whether the machine learning lecture was already given; the owner approved adding it (2027-01-02).
- Numbers printed on the machine learning pages were run again with sklearn; where a slide or the notebook's saved
  output disagrees with its own code or data, the page keeps the slide's value with a note beside it.

**מחשוב ענן** · `cloud-computing` · עמית דונסקי
- 27 chapters, 9 soon. Glossary 131 terms, 1 interactive example, 3 practice exams.
- Covers lectures 1-6, the Linux part of lecture 7, and lecture 8 (chapters 24-26). The student decks
  are a unit of their own, and their numbers are marked as the students' own.
- Missing: slides 21-46 of lecture 7 (information security, high availability). The practice exams
  cover chapters 1-13 and 22, nothing from lecture 8. Chapters 1-17, 22 and 23 have no study aids.
- Holds: the slides are view-only, so there are no slide files or pictures and every diagram is
  described in words. The syllabus file stays off the site and the materials page is empty.
- Chapter 28 (secure upload to S3) is a general worked example, not course material, and says so in
  its source tags. It is the only one (`docs/decisions.md`, 5).

**שיטות בהנדסת תוכנה** · `software-engineering` · ד״ר מיכל חלמיש, יצחק נודלר
- 36 chapters, 5 soon. Glossary 178 terms, 13 interactive examples.
- Covers the lecture decks from the introduction to design and implementation, the life-cycle decks,
  the lecturer's example documents, and design patterns (Iterator, Singleton, Observer, Strategy).
- No exam: the last unit is 30 practice questions for the project presentation.
- Missing: detailed design (SDD) and the later project meetings.
- Holds: the course is built around its team project, so it keeps the project's rules and grading,
  the one course that does. The three project topics are shown as the task only, never solved.

**מבוא לאוטומטים ושפות פורמליות** · `automata` · ד״ר דביר רוס
- 7 chapters, 1 soon. A map of links to the lecturer's own course site, which holds the material; so no
  quizzes or glossary here. The files here are the exam material: a sample exam, its solution, three past exams
  with solutions and the formula sheets, with a chapter that says what each question asks.
- Holds: units follow the lecturer's site as read on 2027-01-02, when he had renumbered it: 4 is regular
  expressions and the pumping lemma, 5 context-free languages and pushdown automata, 6 terms. The chapter ids `u5-` and
  `u8-` are from the earlier numbering and stay, because progress is saved by id.
- Missing: unit 5 is open on his site but stays a soon chapter until it is taught. His site can change again, so
  compare the numbers and links when touching this course.

### M.Sc., semester A, תשפ״ז

**שיטות בגילוי ידע** · `knowledge-discovery` · ד״ר שולה שצמן
- 41 chapters, 4 soon. Glossary 388 terms, 12 interactive examples, 3 practice exams that cover
  lectures 1-9, and a list of calculations to be able to do by hand.
- Covers lectures 1-9, up to phylogenetic trees, genome assembly and biological networks.
- Missing: meetings 10-13 of the syllabus (ethics and law, time series, spatial data, fake news).
- Holds: where a slide has a mistake, the page keeps the slide's value with a warning box beside it.

**שיטות בתכנון אלגוריתמים** · `algorithm-design` · פרופ׳ אביבית לוי
- 31 chapters, no soon. Glossary 107 terms, 10 interactive examples, 3 practice exams, a checklist
  per unit.
- Covers approximation, LP-based approximation, similar items (two decks) and clustering.
- Four exercises: 1-2 with solutions written by students (the pages say they are not the lecturer's),
  3-4 as questions only.
- Taken off on 2026-12-24 because they were not taught yet: 15 chapters on web advertising,
  recommender systems, large-scale machine learning and SVM, with their four decks. They are in git
  before commit 88658b0, under chapter ids 27-41.

## The shared engine

One stylesheet and one script (`assets/style.css`, `assets/hub.js`) serve every page.

- **Home page:** courses by degree and semester; each card has its own progress and its own "continue
  where you stopped"; a greeting by time of day with no name; a strip of this week's study days. No
  search and no overall progress.
- **Course map:** units as a path, "next up", progress by chapter, soon topics greyed and not counted.
- **Review by topic** (`index.html#review`): the key ideas, exam points, warnings or solved examples of
  chosen units in one scroll.
- **Mixed practice** (`index.html#practice`): 10 random questions from the course's quizzes and practice
  exams; missed questions are kept until answered correctly. Both tools read the chapter pages when
  opened, so a new chapter joins them by itself. They are hidden when a page is opened by double-click.
- **Lesson page:** contents list at the side on wide screens and as a bottom sheet on narrow ones;
  quizzes with feedback on every option and a tally; think-first questions, hint ladders, fill-in
  tables, hidden solutions; glossary words with a pop-up; printing with solutions or as a clean
  practice sheet; mark as done.
- **Glossary** as a list or as flashcards with "I knew it"; **practice exams** graded on submit, best
  score kept; **search** inside a course (Ctrl+K or "/"); **dark mode**; reduced motion respected.
- **Packed content:** a folder of the same shape can be kept as one encrypted file in `assets/`. See
  `CLAUDE.md`, "Packed content".

## The owner's decisions that still hold

- For everyone, not for one person: "make it more global" (2026-12-02). No name in the greeting, no
  "my courses", no first person anywhere; the checker refuses it.
- Progress belongs to a course: "drop the search bar, and the global progress bar, a progress bar is
  individual for each course" (2026-12-02).
- Free hosting, "which ever doesnt cost money", with the course files public, chosen knowingly
  (2026-12-02).
- The name is מרקר, Marker (2026-12-03: "Marker is nice"), and the address matches it since 2026-12-05.
  Links to the old address (study-map) do not work.
- Questions test understanding, never memory (2026-12-02). Practice exams come at three levels and are
  marked as the site's own where the course published no sample.
- Only the course's own material (2026-12-03), with one marked exception (`docs/decisions.md`, 5).
- Each lecturer is named once, on the course card and header; the lessons say "המרצה" (2026-12-08).
- One credit to niv1999, in the box at the bottom of the home page; the README has its own thanks
  section (2026-12-13).
- Study material only: "האתר לא צריך לדבר על מטלות. הוא נטו אתר של חומר" (2026-12-15). What was removed
  is in `docs/removed-assignments-2026-12-15.md`; the exceptions are in `docs/decisions.md`, 2 and 4.

## Open

1. `courses/software-engineering/index.html` has no link preview tags; the other seven courses do.
2. Algorithm design shows no soon chapters for syllabus meetings 9-14, though the rule in `CLAUDE.md`
   asks for them.
3. Practice exams to extend: system programming (chapters 18-21) and cloud computing (lecture 8).
4. Exercises 3-4 in algorithm design have no solutions.
5. Card texts in `courses.js` lag behind the content: Matplotlib and Seaborn (Python), process creation
   (system programming), key pairs and high availability (cloud).
6. The header comment of `courses/cloud-computing/course.js` does not mention lecture 8.
7. Every course map ends with "נבנה מתוך חומרי הקורס בלבד", which cloud computing's chapter 28 no longer
   fits.
8. `START-HERE.bat` still shows the first working name, "Study Hub".
9. No test is on record for: a real phone, Safari, opening pages by double-click, building the Docker image.

## Log, newest first

- **2027-01-02** Python: lecture 9, introduction to machine learning (34-38), the pandas notebook added and chapters
  20-24 extended from it. Automata: the lecturer's new unit numbers, a chapter on regular expressions, the full
  links for the pumping lemma, and the past exams with the formula sheets.
- **12-30** Security: in 51, the Unicode escapes for the JavaScript string context show as on the slide
  (they had turned into plain angle brackets).
- **12-29** Home page assets, the pack tool and a packed file updated; the checker accepts a folder outside the
  repo. README, CLAUDE.md, the decisions and this page brought up to date.
- **12-28** Security: which domain a cookie may be set for (48), XSS without a script tag (51). Cloud:
  lecture 8 completed (24-26), page numbers in chapter 25 corrected.
- **12-27** Cloud: chapter 28, the secure S3 upload example, and the shared flow figure. Leftover `{{ }}`
  markers removed from 16 chapters; the checker refuses them from now on.
- **12-24** Algorithm design: moved to the M.Sc. area, untaught topics taken off, exercises 1-4 added.
  Engine: no layout jump on quiz options, hover effects only with a mouse, lesson blocks rise in once.
- **12-23** Review aids: unit checklists (algorithm design), calculations by hand (knowledge discovery),
  topic map (cloud), short concept practice (security, 83).
- **12-22** Engine: printing, page map on narrow screens, review by topic, mixed practice; think-first,
  hints and fill-in tables, first as a pilot in algorithm design and then in the lesson chapters of five more
  courses. New chapters: system programming 18-21, Python 25-33, cloud 24-26.
- **12-20** Knowledge discovery lecture 9 (36-40); software engineering 32-36, implementation and design
  patterns; more practice-exam questions in algorithm design, knowledge discovery and cloud. Home page
  assets and the pack tool added.
- **12-16** Algorithm design: clustering and the topics later taken off. Knowledge discovery lecture 8,
  bioinformatics (31-35).
- **12-15** Study material only: assignment content removed from six courses. Python lecture 7, pandas
  (20-24). Cloud class 7 (22, 23). Fixed: the materials page was blank in every course.
- **12-13** Automata and software engineering added; a separate area for each degree; one credit box.
- **12-09** Knowledge discovery lecture 7, anomalies and clustering exercises (27-30).
- **12-08** Cloud computing and scientific Python added. System programming lecture 5 (15-17).
- **12-05** The site moved to its present address.
- **12-03** Named מרקר. Practice exams in three more courses; 75 boxes of outside material removed; first
  person removed everywhere.
- **12-02** First version: engine, template, checker, and four courses (knowledge discovery, system
  programming, algorithm design, security). Went public the same day.
