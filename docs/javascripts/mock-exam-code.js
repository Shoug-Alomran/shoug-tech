/* Coding questions (type "code") in the Mock Exam builder, for SE371.
 *
 * The workspace is the one the SE371 exams use (code-exam.js), opened in a frame with one question.
 * During the exam it runs the code but gives no verdicts. When the exam ends every answer is graded
 * line by line by code-exam-check.js, and the review opens the same workspace with the results.
 * mock-exam.js calls in here through window.MockCode; it owns the exam (answers, marks, saving). */
(function () {
  "use strict";
  var V = "?v=1";
  var CHECKER = ["/javascripts/vendor/acorn-8.js", "/javascripts/code-exam-check.js" + V];
  var onChange = null;

  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function total(q) {
    return q.x.steps.reduce(function (n, s) {
      return n + s.checks.length;
    }, 0);
  }
  function same(q, files) {
    return q.x.files.every(function (f) {
      return f.locked || files[f.name] === f.content;
    });
  }

  /* One question in the VS Code-style workspace. mode: "exam" (no verdicts) or "review". */
  function frame(q, files, mode) {
    var data = {
      id: "mock-exam",
      title: q.x.title,
      minutes: 0,
      embed: mode,
      saved: files || null,
      skeleton: q.x.skeleton,
      questions: [q.x],
    };
    // While you work, the model answer is only there for questions that show the expected page.
    if (mode === "exam" && !q.x.target) data.questions = [Object.assign({}, q.x, { solution: {} })];
    var f = make("iframe", "code-frame");
    f.title = "Code editor: " + q.x.title;
    f.srcdoc =
      '<!DOCTYPE html><html lang="en" data-theme="' +
      (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark") +
      '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">' +
      '<link rel="stylesheet" href="/styles/code-exam.css' + V + '"></head><body><main id="app"></main>' +
      '<script type="application/json" id="exam-data">' +
      JSON.stringify(data).replace(/</g, "\\u003c") +
      "<\/script>" +
      CHECKER.concat("/javascripts/vendor/emmet-monaco-5.5.0.min.js", "/javascripts/code-exam.js" + V)
        .map(function (s) {
          return '<script src="' + s + '"><\/script>';
        })
        .join("") +
      "</body></html>";
    return f;
  }

  function render(card, q, files, changed) {
    onChange = function (next) {
      changed(same(q, next) ? null : Object.assign({}, next));
    };
    card.appendChild(frame(q, files, "exam"));
    card.appendChild(
      make(
        "p",
        "hint",
        "Your code is saved as you type. Run shows errors and console output; every line is checked when you finish the exam. In an empty HTML file, type ! and press Enter for the page skeleton.",
      ),
    );
  }

  var loading = null;
  function checker() {
    if (window.CodeCheck) return Promise.resolve();
    if (loading) return loading;
    loading = CHECKER.reduce(function (p, src) {
      return p.then(function () {
        return new Promise(function (ok, bad) {
          var s = document.createElement("script");
          s.src = src;
          s.onload = ok;
          s.onerror = bad;
          document.head.appendChild(s);
        });
      });
    }, Promise.resolve());
    loading.catch(function () {
      loading = null;
    });
    return loading;
  }

  // Grade one answer into exam.marks (0 to 1) and exam.code (what was missed).
  function gradeOne(q, exam) {
    var files = {};
    q.x.files.forEach(function (f) {
      var mine = exam.answers[q.id];
      files[f.name] = !f.locked && mine && typeof mine[f.name] === "string" ? mine[f.name] : f.content;
    });
    return checker()
      .then(function () {
        // A check that never comes back must not hold up the results.
        return Promise.race([
          window.CodeCheck.run(q.x, files),
          new Promise(function (ok, bad) {
            setTimeout(bad, 20000);
          }),
        ]);
      })
      .then(function (rep) {
        var got = 0,
          missed = [];
        rep.steps.forEach(function (s, i) {
          s.checks.forEach(function (c) {
            var text = "Step " + (i + 1) + ". " + c.msg;
            if (c.ok) got++;
            else if (missed.indexOf(text) < 0) missed.push(text);
          });
        });
        exam.code[q.id] = { got: got, total: total(q), missed: missed };
        exam.marks[q.id] = Math.round((got / total(q)) * 100) / 100;
        // Rounding must not turn an almost perfect answer into full marks.
        if (got < total(q)) exam.marks[q.id] = Math.min(0.99, exam.marks[q.id]);
      })
      .catch(function () {
        exam.code[q.id] = { failed: true };
      });
  }

  var busy = false;
  /* Grades the coding answers, then calls done. False when there is nothing left to grade. */
  function grade(exam, bank, done) {
    if (busy) return true;
    exam.code = exam.code || {};
    var todo = exam.ids
      .map(function (id) {
        return bank.byId[id];
      })
      .filter(function (q) {
        return q && q.t === "code" && exam.answers[q.id] && !exam.code[q.id];
      });
    if (!todo.length) return false;
    busy = true;
    var note = make("div", "code-busy", "Checking your code…");
    note.setAttribute("role", "status");
    document.body.appendChild(note);
    todo
      .reduce(function (p, q) {
        return p.then(function () {
          return gradeOne(q, exam);
        });
      }, Promise.resolve())
      .then(function () {
        busy = false;
        note.remove();
        done();
      });
    return true;
  }

  function yourText(q, exam) {
    var r = exam.code && exam.code[q.id];
    return r && !r.failed ? r.got + " of " + r.total + " marks" : "";
  }
  function correctText(q, exam) {
    var r = exam && exam.code && exam.code[q.id];
    return r && r.missed && r.missed.length ? "Missed: " + r.missed.join(" ") : "All " + total(q) + " marks";
  }

  function review(card, q, exam, regraded) {
    var r = exam.code && exam.code[q.id];
    if (r && r.failed) {
      card.appendChild(make("p", "", "Your code couldn't be checked. See if you're online, then try again."));
      var again = make("button", "btn small", "Check my code");
      again.type = "button";
      again.addEventListener("click", function () {
        delete exam.code[q.id];
        grade(exam, { byId: (function (o) { o[q.id] = q; return o; })({}) }, regraded);
      });
      card.appendChild(again);
      return;
    }
    if (r) {
      card.appendChild(make("div", "label", r.got + " of " + r.total + " marks"));
      if (r.missed.length) {
        var ul = make("ul", "code-missed");
        r.missed.forEach(function (m) {
          ul.appendChild(make("li", "", m));
        });
        card.appendChild(ul);
      }
    }
    var b = make("button", "btn small", r ? "See my code line by line" : "See the question and a correct answer");
    b.type = "button";
    b.setAttribute("aria-expanded", "false");
    var f = null;
    b.addEventListener("click", function () {
      if (f) {
        f.remove();
        f = null;
      } else {
        f = frame(q, exam.answers[q.id], "review");
        b.after(f);
      }
      b.setAttribute("aria-expanded", String(!!f));
    });
    card.appendChild(b);
  }

  window.MockCode = {
    render: render,
    grade: grade,
    review: review,
    yourText: yourText,
    correctText: correctText,
    // Called by the workspace in the frame on every edit.
    changed: function (files) {
      if (onChange) onChange(files);
    },
  };
})();
