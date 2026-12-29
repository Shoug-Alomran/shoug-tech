/**
 * Coding questions for the mock exam banks (used by build-mock-exam-banks.js).
 *
 * The VS Code-style exams (scripts/build_se371_exams.py) keep their questions as JSON in the page.
 * Each becomes a bank question of type "code": x is the whole question for the workspace, w its
 * weight next to a one-mark question, min its share of the exam's time.
 */
"use strict";

const fs = require("fs");
const path = require("path");

const WEIGHT = 5;
// Chapter of each question, for exams that mix chapters. The others say it in their title.
const CHAPTERS = {
  se371: {
    "07-quiz-1-practice": [2, 3],
    "08-quiz-2-practice": [4, 5],
    "09-major-exam-practice": [5, 6, 5],
    "10-final-exam-practice": [2, 3, 5, 6, 7],
    "11-quiz-1-252-past-paper": [2, 2, 2, 2],
    "12-quiz-2-past-paper": [5],
    "13-final-222-past-paper": [6, 3, 5, 6, 7],
    "14-final-241-past-paper": [3, 5, 6, 7],
    "15-final-242-past-paper": [3, 5, 6, 7],
    "16-final-252-reconstructed": [3, 5, 6, 7],
  },
};

// Exam pages that hold several papers: each class section of the 252 quiz got one of its questions.
const PAPERS = { se371: { "11-quiz-1-252-past-paper": 4 } };
// The final's ready papers: the real ones, then papers in their format from the practice questions
// (one page, one script in the browser, one Express and EJS app, one database).
const VERSIONS = {
  se371: [
    { name: "Final 241", past: 1, exam: "14-final-241-past-paper" },
    { name: "Final 242", past: 1, exam: "15-final-242-past-paper" },
    { name: "Final 222", past: 1, exam: "13-final-222-past-paper" },
    { name: "Final 252 (rebuilt)", past: 1, note: "rebuilt by a student, not official", exam: "16-final-252-reconstructed" },
    { name: "Version A", titles: ["Class activity: one page built with a table", "Filter employees by city", "Pages with EJS", "Create and read"] },
    { name: "Version B", titles: ["Boxes and zebras", "Validate before submitting", "A small employees API", "Queries with operators"] },
    { name: "Version C", titles: ["Clinic booking page", "Focus, change and visibility", "An Express server", "Countries and employees"] },
    { name: "Version D", titles: ["Book cards with flex and grid", "Fill a table with the DOM", "Notes server", "Connect and define a model"] },
  ],
};

const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const rich = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

exports.addCodeQuestions = function ({ exams, course, chapters, sources, questions, hash, pageUrl }) {
  const report = [];
  const mine = [];
  for (const slug of fs.readdirSync(exams).sort()) {
    const file = path.join(exams, slug, slug + ".html");
    if (!fs.existsSync(file)) continue;
    const m = /<script type="application\/json" id="exam-data">([\s\S]*?)<\/script>/.exec(
      fs.readFileSync(file, "utf8"),
    );
    if (!m) continue;
    const exam = JSON.parse(m[1]);
    // A paper's own points say how long a question deserves; otherwise its marks do.
    const marks = (q) => q.points || q.steps.reduce((n, s) => n + s.checks.length, 0);
    const all = exam.questions.reduce((n, q) => n + marks(q), 0);
    const mixed = (CHAPTERS[course] || {})[slug];
    const title = /Chapter (\d+)$/.exec(exam.title);
    if (mixed ? mixed.length !== exam.questions.length : !title)
      throw new Error(`${course}/${slug}: list its questions' chapters in scripts/mock-exam-code.js`);
    const s =
      sources.push({
        title: exam.title.replace(/^.*? · /, ""),
        url: pageUrl(path.join(exams, slug, "index.html")),
        ...((PAPERS[course] || {})[slug] ? { papers: PAPERS[course][slug] } : {}),
      }) - 1;
    exam.questions.forEach((q, i) => {
      const n = mixed ? mixed[i] : +title[1];
      const ch = chapters.find((c) => c.id.startsWith("chapter-" + String(n).padStart(2, "0")));
      const intro = q.intro.split("\n\n")[0];
      mine.push({ slug, title: q.title, id: hash(`${course}|code|${slug}|${q.title}`) });
      questions.push({
        q: `<b>${esc(q.title)}:</b> ${rich(intro)}`,
        qc: esc(q.title + " " + q.steps.map((x) => x.text).join(" ")),
        t: "code",
        w: WEIGHT,
        min: Math.max(5, Math.round((exam.minutes * marks(q)) / all)),
        x: { ...q, skeleton: exam.skeleton },
        k: q.title, // named in the results page's "what to re-read" list, linked to its exam
        l: sources[s].url,
        id: hash(`${course}|code|${slug}|${q.title}`),
        c: ch ? ch.id : null,
        s,
      });
    });
    report.push(`  ${String(exam.questions.length).padStart(4)}  ${slug}  →  coding questions`);
  }
  const versions = (VERSIONS[course] || []).map(({ exam, titles, ...v }) => ({
    ...v,
    ids: exam
      ? mine.filter((q) => q.slug === exam).map((q) => q.id)
      : titles.map((title) => {
          const q = mine.find((x) => x.title === title);
          if (!q) throw new Error(`${course}: no question named "${title}" for ${v.name}`);
          return q.id;
        }),
  }));
  return { report, versions };
};
