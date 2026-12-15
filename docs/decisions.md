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
double-click (`file://`).

**Options considered.**
- *Copy per course (the original).* Simple to start; every later change multiplies. Rejected.
- *A static-site generator (Astro, Eleventy).* Clean templates, but adds a build step, Node packages
  and a deploy pipeline to a site that is plain pages. Not worth it at this size.
- *Shared engine with data files (chosen).* No build, no packages, one place for every change.
  Cost: the sidebar is drawn by JavaScript, so a page with scripts off shows only its content.

**Consequences.** Adding a module is one line in `course.js` plus its page. A design change is one
edit. `tools/check.mjs` guards the links between the data files and the pages.

## 2. Study material only, no assignments (2026-12-15)

**Status:** accepted

**Context.** Several courses showed homework tasks, an assignment chapter (cloud computing),
assignment deadlines and the grading weights of assignments. The owner: "האתר לא צריך לדבר על מטלות.
הוא נטו אתר של חומר. תעיף את הדברים האלה."

**Decision.** Remove all assignment talk from every course except שיטות בהנדסת תוכנה (his choice,
the same day: that course is built around its team project and stays as it is). Chapter ids of
removed chapters are not reused. Banners keep only what the exam is and what passing takes.

**Consequences.** A removed chapter's saved progress stays in a visitor's browser but no longer
counts. New lectures are taught without their homework slides. The rule is in CLAUDE.md.
