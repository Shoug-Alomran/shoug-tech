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
  },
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
  for (const slug of fs.readdirSync(exams).sort()) {
    const file = path.join(exams, slug, slug + ".html");
    if (!fs.existsSync(file)) continue;
    const m = /<script type="application\/json" id="exam-data">([\s\S]*?)<\/script>/.exec(
      fs.readFileSync(file, "utf8"),
    );
    if (!m) continue;
    const exam = JSON.parse(m[1]);
    const marks = (q) => q.steps.reduce((n, s) => n + s.checks.length, 0);
    const all = exam.questions.reduce((n, q) => n + marks(q), 0);
    const mixed = (CHAPTERS[course] || {})[slug];
    const title = /Chapter (\d+)$/.exec(exam.title);
    if (mixed ? mixed.length !== exam.questions.length : !title)
      throw new Error(`${course}/${slug}: list its questions' chapters in scripts/mock-exam-code.js`);
    const s =
      sources.push({
        title: exam.title.replace(/^.*? · /, ""),
        url: pageUrl(path.join(exams, slug, "index.html")),
      }) - 1;
    exam.questions.forEach((q, i) => {
      const n = mixed ? mixed[i] : +title[1];
      const ch = chapters.find((c) => c.id.startsWith("chapter-" + String(n).padStart(2, "0")));
      const intro = q.intro.split("\n\n")[0];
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
  return report;
};
