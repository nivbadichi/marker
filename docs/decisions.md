# Decisions

## 1. One shared engine, courses as data (2026-12-02)

**Status:** accepted

**Context.** The site this is modelled on keeps a full copy of the stylesheet and script inside every
course, and pastes the whole sidebar into every page. Adding a module means editing every page of the
course; fixing the design means editing every course. This site will keep growing for several years.

**Decision.** One stylesheet and one script at the root (`assets/`). Each course is a folder with a
small `course.js` (units, modules, materials) and `glossary.js`; lesson pages hold content only. The
engine builds the sidebar, headers, previous/next, course map, glossary and materials pages.
Course data is loaded with `<script>` tags rather than `fetch`, so pages also work when opened by
double-click (`file://`). (Since 2026-12-22 review by topic and mixed practice read the chapter pages with
`fetch`; under `file://` they are hidden.)

**Options considered.**
- *Copy per course (the original).* Simple to start; every later change multiplies. Rejected.
- *A static-site generator (Astro, Eleventy).* Clean templates, but adds a build step, Node packages
  and a deploy pipeline to a site that is plain pages. Not worth it at this size.
- *Shared engine with data files (chosen).* No build, no packages, one place for every change.
  Cost: the sidebar is drawn by JavaScript, so a page with scripts off shows only its content.

**Consequences.** Adding a module is one line in `course.js` plus its page. A design change is one
edit. `tools/check.mjs` guards the links between the data files and the pages.

## 2. Study material only, no assignments (2026-12-15)

**Status:** accepted; algorithm design has a later exception, see 4

**Context.** Several courses showed homework tasks, an assignment chapter (cloud computing),
assignment deadlines and the grading weights of assignments. The owner: "האתר לא צריך לדבר על מטלות.
הוא נטו אתר של חומר. תעיף את הדברים האלה."

**Decision.** Remove all assignment talk from every course except שיטות בהנדסת תוכנה (his choice,
the same day: that course is built around its team project and stays as it is). Chapter ids of
removed chapters are not reused. Banners keep only what the exam is and what passing takes.

**Consequences.** A removed chapter's saved progress stays in a visitor's browser but no longer
counts. New lectures are taught without their homework slides. The rule is in CLAUDE.md.

## 3. Real chapters only for topics already taught (2026-12-24)

**Status:** accepted

**Context.** Algorithm design had 15 chapters on advertising, recommender systems, large-scale machine
learning and SVM, written from decks whose lectures had not been given yet.

**Decision.** Take those chapters, their decks and their practice-exam questions off the site.

**Consequences.** The chapters are in git before commit 88658b0 (ids 27-41) and can come back when the
lectures are given. Chapters 27-34 (web advertising, first part of recommender systems) came back on
2027-01-02, corrected from the lecturer's new decks; 35-41 stay off.

## 4. Exercises in algorithm design (2026-12-24)

**Status:** accepted, an exception to 2

**Context.** Decision 2 removed homework questions from every course but one.

**Decision.** On the owner's order, algorithm design has a unit with the questions of exercises 1-4, and for
1-2 also solutions written by students. No names; the pages say these are not the lecturer's solutions.

**Consequences.** Decision 2 stands for every other course. Exercises 3-4 are questions only.

## 5. One general example in cloud computing (2026-12-26)

**Status:** accepted, an exception to "only the course's own material"

**Context.** Chapter 28, a secure file upload to S3, is not in the slides.

**Decision.** Keep it, on the owner's word, as a general worked example: checked against the official AWS
documentation, marked in its source tags, with no real bucket names, people or outside links.

**Consequences.** It is the only chapter of its kind. Another one needs the owner's word.

## 6. Review tools read the chapters, they do not copy them (2026-12-22)

**Status:** accepted

**Context.** Review by topic and mixed practice need the key ideas and questions of a whole course.

**Decision.** The engine reads the chapter pages when a tool is opened, and picks out the boxes and
questions. No second copy is kept in the course files.

**Consequences.** A new or corrected chapter shows up by itself. The tools need a server, so they are hidden
when a page is opened by double-click.
