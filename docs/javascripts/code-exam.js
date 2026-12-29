/* VS Code-style workspace for the SE371 exams (pages built by scripts/build_se371_exams.py).

   The editor is Monaco, the editor VS Code itself uses, with Emmet, so "!" + Enter writes the
   same HTML skeleton as in the lab. If Monaco can't load, a plain text area takes its place and
   everything else still works. Grading lives in code-exam-check.js.
   Answers are saved in this browser only.

   The mock exam opens it with one question in a frame (mock-exam-code.js, EXAM.embed): "exam" runs
   the code without verdicts and hands every edit to the page around it, "review" is read-only and
   shows the graded result. */
(function () {
  "use strict";
  var EXAM = JSON.parse(document.getElementById("exam-data").textContent);
  var MONACO = "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs";
  var KEY = "se371-exam:" + EXAM.id;
  var app = document.getElementById("app");
  var EMBED = EXAM.embed || "";
  if (EMBED) app.classList.add("embed", "embed-" + EMBED, "no-explorer");

  /* ---------------------------------------------------------- state */
  function fresh() {
    return {
      q: 0,
      files: EXAM.questions.map(function (q) {
        var o = {};
        q.files.forEach(function (f) {
          o[f.name] = f.content;
        });
        return o;
      }),
      scores: {},
      submitted: null,
      started: null,
    };
  }
  var S = fresh();
  try {
    var saved = EMBED ? { files: [EXAM.saved || {}], submitted: EMBED === "review" } : JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.files && saved.files.length === S.files.length) {
      // Locked files always come from the page, so a corrected question reaches old answers too.
      EXAM.questions.forEach(function (q, i) {
        q.files.forEach(function (f) {
          if (!f.locked && typeof saved.files[i][f.name] === "string")
            S.files[i][f.name] = saved.files[i][f.name];
        });
      });
      S.q = Math.min(saved.q || 0, S.files.length - 1);
      S.scores = saved.scores || {};
      S.submitted = saved.submitted || null;
      S.started = saved.started || null;
    }
  } catch (e) {}
  function save() {
    if (EMBED === "exam") window.parent.MockCode.changed(S.files[0]);
    if (EMBED) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  }
  var reports = {},
    file = null,
    side = "question",
    panel = "lines",
    busy = false;

  /* ---------------------------------------------------------- helpers */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function rich(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function $(s) {
    return app.querySelector(s);
  }
  function $$(s) {
    return [].slice.call(app.querySelectorAll(s));
  }
  function Q() {
    return EXAM.questions[S.q];
  }
  function fileInfo(name) {
    return Q().files.filter(function (f) {
      return f.name === name;
    })[0];
  }
  function marksOf(q) {
    return q.steps.reduce(function (n, s) {
      return n + s.checks.length;
    }, 0);
  }
  function got(report) {
    return report.steps.reduce(function (n, s) {
      return n + okIn(s);
    }, 0);
  }
  function okIn(step) {
    return step.checks.filter(function (c) {
      return c.ok;
    }).length;
  }
  function lang(name) {
    return (
      { js: "javascript", css: "css", html: "html", ejs: "html" }[name.split(".").pop()] || "plaintext"
    );
  }
  function langLabel(name) {
    return (
      { js: "JavaScript", css: "CSS", html: "HTML", ejs: "EJS" }[name.split(".").pop()] || "Plain Text"
    );
  }
  function badge(name) {
    var k = name.split(".").pop();
    return (
      '<span class="ft ft-' + k + '" aria-hidden="true">' +
      ({ js: "JS", css: "#", html: "&lt;&gt;", ejs: "&lt;%" }[k] || "⚙") +
      "</span>"
    );
  }
  function svg(d) {
    return (
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' + d + "</svg>"
    );
  }
  var ICON = {
    files: svg('<path d="M8 7V3h8l4 4v10h-6M8 7H4v14h10V7H8z"/>'),
    question: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.5v.5"/>'),
    check: svg('<path d="M4 6l2 2 3-3M4 13l2 2 3-3M12 7h8M12 14h8M12 20h8"/>'),
    preview: svg('<rect x="3" y="4" width="18" height="16"/><path d="M12 4v16"/>'),
    theme: svg('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>'),
  };

  var CHECK = EMBED === "exam" ? "Run" : "Check my code";

  /* ---------------------------------------------------------- frame */
  app.innerHTML =
    '<header class="titlebar"><span class="logo" aria-hidden="true">SE</span>' +
    '<nav class="menus" aria-hidden="true"><span>File</span><span>Edit</span><span>Selection</span><span>View</span><span>Go</span><span>Run</span><span>Terminal</span><span>Help</span></nav>' +
    '<h1 class="command">' + esc(EXAM.title) + "</h1>" +
    '<span class="timer" title="Time left. It starts when you type and never blocks you."></span><button data-act="submit" class="submit"></button></header>' +
    '<div class="activity" role="toolbar" aria-label="Views">' +
    '<button data-act="explorer" title="Explorer" aria-label="Show or hide the explorer">' + ICON.files + "</button>" +
    '<button data-act="question" title="Question" aria-label="Show the question">' + ICON.question + "</button>" +
    '<button data-act="check" title="' + CHECK + ' (Ctrl+Enter)" aria-label="' + CHECK + '">' + ICON.check + "</button>" +
    '<button data-act="preview" title="Live preview" aria-label="Show the live preview">' + ICON.preview + "</button>" +
    '<button data-act="theme" class="last" title="Light or dark theme" aria-label="Switch between light and dark theme">' + ICON.theme + "</button></div>" +
    '<aside class="explorer" aria-label="Explorer"><h2>Explorer</h2><div class="tree"></div></aside>' +
    '<section class="editor-group" aria-label="Editor"><div class="tabs"><div class="file-tabs" role="tablist"></div>' +
    // No answers while a mock exam is running.
    (EMBED === "exam" ? "" : '<button class="show-answer" data-act="answer" aria-pressed="false"></button>') +
    '<button class="run" data-act="check" title="Ctrl+Enter">▷ ' + CHECK + "</button></div>" +
    '<div class="crumbs"></div><div class="editor"><p class="loading">Opening the editor…</p></div></section>' +
    '<div class="split split-v" role="separator" aria-orientation="vertical" aria-label="Resize the question"></div>' +
    '<section class="side" aria-label="Question"><div class="tabs side-tabs" role="tablist"></div><div class="side-body"></div></section>' +
    '<div class="split split-h" role="separator" aria-orientation="horizontal" aria-label="Resize the panel"></div>' +
    '<section class="panel" aria-label="Results"><div class="panel-tabs" role="tablist"></div><div class="panel-body" aria-live="polite"></div></section>' +
    '<footer class="status"><span class="st-branch">⎇ main</span><span class="st-problems"></span><span class="grow"></span><span class="st-pos"></span><span class="st-extra">Spaces: 2</span><span class="st-extra">UTF-8</span><span class="st-lang"></span>' +
    '<button data-act="preview" class="st-live">Go Live</button></footer>' +
    '<div class="toasts" role="status"></div>';

  /* ---------------------------------------------------------- drawing */
  function drawTree() {
    $(".tree").innerHTML =
      '<p class="root">⌄ ' + esc(EXAM.id.toUpperCase()) + "</p>" +
      EXAM.questions
        .map(function (q, i) {
          var sc = S.scores[i],
            total = marksOf(q),
            open = i === S.q;
          return (
            '<button class="folder' + (open ? " open" : "") + '" data-q="' + i + '" aria-expanded="' + open + '">' +
            '<span class="chev">' + (open ? "⌄" : "›") + "</span><span class=\"nm\">question-" + (i + 1) + "</span>" +
            (sc == null ? "" : '<span class="sc' + (sc === total ? " full" : "") + '">' + sc + "/" + total + "</span>") +
            "</button>" +
            (open
              ? q.files
                  .map(function (f) {
                    return (
                      '<button class="leaf' + (f.name === file ? " active" : "") + '" data-file="' + esc(f.name) + '">' +
                      badge(f.name) + '<span class="nm">' + esc(f.name) + "</span>" +
                      (f.locked ? '<span class="lock" title="Read-only">read-only</span>' : "") + "</button>"
                    );
                  })
                  .join("")
              : "")
          );
        })
        .join("");
  }
  function drawTabs() {
    $(".file-tabs").innerHTML = Q()
      .files.map(function (f) {
        return (
          '<button role="tab" aria-selected="' + (f.name === file) + '" data-file="' + esc(f.name) + '">' +
          badge(f.name) + esc(f.name.split("/").pop()) + "</button>"
        );
      })
      .join("");
    $(".crumbs").textContent =
      "question-" + (S.q + 1) + " › " + file.split("/").join(" › ") + (fileInfo(file).locked ? "  (read-only)" : "");
    $(".st-lang").textContent = langLabel(file);
  }
  function sideTabs() {
    var q = Q(),
      page = q.files.some(function (f) {
        return /\.html$/.test(f.name);
      });
    var t = [["question", "Question"]];
    if (page) t.push(["preview", "Live preview"]);
    if (q.target) t.push(["target", "Expected result"]);
    if (side === "answer") t.push(["answer", "Correct answer"]);
    if (S.submitted) t.push(["compare", "Compare"]);
    if (S.submitted && !EMBED) t.push(["results", "Results"]);
    if (
      !t.some(function (x) {
        return x[0] === side;
      })
    )
      side = "question";
    return t;
  }
  function drawSide() {
    disposeDiff();
    $(".side-tabs").innerHTML = sideTabs()
      .map(function (t) {
        return '<button role="tab" data-side="' + t[0] + '" aria-selected="' + (t[0] === side) + '">' + t[1] + "</button>";
      })
      .join("");
    var box = $(".side-body"),
      ans = $(".show-answer");
    box.className = "side-body is-" + side;
    if (ans) {
      ans.textContent = side === "answer" ? "Hide answer" : "Show answer";
      ans.setAttribute("aria-pressed", String(side === "answer"));
    }
    if (side === "question") box.innerHTML = questionHtml();
    else if (side === "preview" || side === "target") {
      box.innerHTML = '<div class="url">' + (side === "preview" ? "127.0.0.1:5500/question-" + (S.q + 1) + "/index.html" : "Your page should look close to this. Colours and texts you choose yourself can differ.") + "</div>";
      box.appendChild(pageFrame(side === "preview" ? S.files[S.q] : Object.assign({}, S.files[S.q], Q().solution)));
    } else if (side === "compare") drawCompare(box);
    else if (side === "answer") drawAnswer(box);
    else box.innerHTML = resultsHtml();
  }
  /* Hints: one per step, opened one at a time. Never in a running mock exam. */
  var hints = {};
  function hintKey(i) {
    return S.q + "-" + i;
  }
  function hintButton(i) {
    if (EMBED === "exam" || !Q().steps[i].hint) return "";
    var on = !!hints[hintKey(i)];
    return ' <button class="hint-btn" data-hint="' + i + '" aria-expanded="' + on + '" aria-label="Hint for step ' + (i + 1) + '">' + (on ? "Hide hint" : "Hint") + "</button>";
  }
  function hintText(i) {
    if (EMBED === "exam" || !Q().steps[i].hint) return "";
    return '<span class="hint" data-hint-for="' + i + '"' + (hints[hintKey(i)] ? "" : " hidden") + ">" + rich(Q().steps[i].hint) + "</span>";
  }
  // The same hint can be open beside the step and under "Still missing".
  function toggleHint(i) {
    var on = (hints[hintKey(i)] = !hints[hintKey(i)]);
    $$('[data-hint="' + i + '"]').forEach(function (b) {
      b.textContent = on ? "Hide hint" : "Hint";
      b.setAttribute("aria-expanded", String(on));
    });
    $$('[data-hint-for="' + i + '"]').forEach(function (h) {
      h.hidden = !on;
    });
  }
  function table(lines) {
    return (
      '<table class="given">' +
      lines
        .map(function (l, i) {
          var tag = i ? "td" : "th";
          return (
            "<tr>" +
            l
              .replace(/^\||\|$/g, "")
              .split("|")
              .map(function (c) {
                // "2>text" covers two columns, "2v text" two rows.
                var m = /^(\d)([>v])\s*(.*)$/.exec(c.trim());
                return "<" + tag + (m ? (m[2] === ">" ? " colspan=" : " rowspan=") + m[1] : "") + ">" + rich(m ? m[3] : c.trim()) + "</" + tag + ">";
              })
              .join("") +
            "</tr>"
          );
        })
        .join("") +
      "</table>"
    );
  }
  function questionHtml() {
    var q = Q(),
      rep = EMBED === "exam" ? null : reports[S.q];
    var intro = q.intro
      .split("\n\n")
      .map(function (p) {
        return p[0] === "|" ? table(p.split("\n")) : "<p>" + rich(p) + "</p>";
      })
      .join("");
    return (
      '<article class="md"><p class="meta">' + (EMBED ? "" : "Question " + (S.q + 1) + " of " + EXAM.questions.length + " · ") + esc(q.kind) + " · " + marksOf(q) + " marks</p>" +
      "<h2>" + esc(q.title) + "</h2>" + intro +
      "<h3>Steps</h3><ol>" +
      q.steps
        .map(function (s, i) {
          var n = s.checks.length,
            state = "",
            tail = '<span class="mk">' + n + (n === 1 ? " mark" : " marks") + "</span>";
          if (rep) {
            var k = okIn(rep.steps[i]);
            state = k === n ? "is-ok" : "is-bad";
            tail = '<span class="mk">' + (k === n ? "✓ " : "✗ ") + k + "/" + n + "</span>";
          }
          return '<li class="' + state + '"><span>' + rich(s.text) + hintButton(i) + hintText(i) + "</span>" + tail + "</li>";
        })
        .join("") +
      "</ol>" +
      (EMBED === "review" ? "</article>" :
      '<div class="md-actions"><button class="primary" data-act="check">' + CHECK + "</button>" +
      (S.q < EXAM.questions.length - 1
        ? '<button data-q="' + (S.q + 1) + '">Next question</button>'
        : S.submitted || EMBED
          ? ""
          : '<button data-act="submit">Submit</button>') +
      '<button data-act="reset">Reset this question</button></div>' +
      '<p class="tip">' + (EMBED ? "Run your code as often as you like. The steps above are graded when you finish the exam." : "You can check as often as you like. Only the steps above are graded, and this exam is open book.") + "</p></article>")
    );
  }
  function pageFrame(files) {
    var name = Q().files.filter(function (f) {
      return /\.html$/.test(f.name);
    })[0].name;
    var html = files[name]
      .replace(/<link\b[^>]*href=["']?(?:\.\/)?([\w./-]+\.css)["']?[^>]*>/gi, function (m, n) {
        return n in files ? "<style>" + files[n] + "</style>" : m;
      })
      .replace(/<script\b[^>]*src=["']?(?:\.\/)?([\w./-]+\.js)["']?[^>]*>\s*<\/script>/gi, function (m, n) {
        return n in files ? "<script>" + files[n].replace(/<\/script/gi, "<\\/script") + "<\/script>" : m;
      });
    // Links and forms must not load the real site inside the preview.
    html +=
      "<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;e.preventDefault();var h=a.getAttribute('href');if(h[0]==='#'&&h.length>1){var t=document.getElementById(h.slice(1));if(t)t.scrollIntoView();}});<\/script>";
    var fr = document.createElement("iframe");
    fr.className = "page";
    fr.title = side === "target" ? "Expected result" : "Live preview";
    fr.setAttribute("sandbox", "allow-scripts allow-modals");
    fr.srcdoc = html;
    return fr;
  }
  function resultsHtml() {
    var r = S.submitted,
      pct = Math.round((r.score / r.total) * 100);
    return (
      '<article class="md"><p class="meta">Submitted ' + esc(new Date(r.at).toLocaleString()) + "</p><h2>" + r.score + " / " + r.total + " marks (" + pct + "%)</h2>" +
      '<table class="given"><tr><th>Question</th><th>Marks</th></tr>' +
      EXAM.questions
        .map(function (q, i) {
          return '<tr><td><button class="link" data-q="' + i + '">' + (i + 1) + ". " + esc(q.title) + "</button></td><td>" + r.each[i] + "/" + marksOf(q) + "</td></tr>";
        })
        .join("") +
      "</table><p>Open a question to see each line that lost marks, with what was expected. <strong>Compare</strong> puts your code next to one correct answer. Other answers can be right too.</p>" +
      '<div class="md-actions"><button data-act="restart">Start the whole exam again</button></div></article>'
    );
  }
  function drawPanel() {
    var rep = reports[S.q],
      probs = problems();
    $(".panel-tabs").innerHTML = [
      ["lines", "Line check"],
      ["problems", "Problems" + (probs.length ? " <b>" + probs.length + "</b>" : "")],
      ["output", "Output"],
    ]
      .slice(EMBED === "exam" ? 1 : 0)
      .map(function (t) {
        return '<button role="tab" data-panel="' + t[0] + '" aria-selected="' + (t[0] === panel) + '">' + t[1] + "</button>";
      })
      .join("");
    $(".st-problems").textContent = "ⓧ " + probs.length;
    var box = $(".panel-body");
    box.classList.toggle("is-busy", busy);
    if (busy) box.innerHTML = '<p class="none">' + (EMBED === "exam" ? "Running" : "Checking") + " your code…</p>";
    else if (!rep && EMBED === "exam") box.innerHTML = '<p class="none">Press <strong>Run</strong> (Ctrl+Enter) to see errors and what your code prints.</p>';
    else if (!rep)
      box.innerHTML = '<p class="none">Write your answer, then press <strong>Check my code</strong> (Ctrl+Enter). Every line you wrote is listed here with its result.</p>';
    else if (panel === "lines") box.innerHTML = linesHtml(rep);
    else if (panel === "problems")
      box.innerHTML = probs.length
        ? probs
            .map(function (p) {
              return row("bad", p.file, p.line, "", [{ msg: p.msg }]);
            })
            .join("")
        : '<p class="none">No errors in the code itself.</p>';
    else
      box.innerHTML = rep.console.length
        ? '<pre class="out">' +
          rep.console
            .map(function (l) {
              return '<span class="lv-' + l.level + '">' + esc(l.text) + "</span>";
            })
            .join("\n") +
          "</pre>"
        : '<p class="none">Nothing was printed. <code>console.log</code> output appears here after a ' + (EMBED === "exam" ? "run" : "check") + ".</p>";
  }
  function problems() {
    var rep = reports[S.q],
      out = [];
    if (rep)
      Object.keys(rep.lint).forEach(function (n) {
        rep.lint[n].forEach(function (e) {
          out.push({ file: n, line: e.line, msg: e.msg });
        });
      });
    return out;
  }
  function row(state, name, line, src, notes) {
    var icon = { ok: "✓", bad: "✗", plain: "·" }[state];
    var word = { ok: "Correct", bad: "Mistake", plain: "Valid, not graded" }[state];
    return (
      '<button class="line l-' + state + '" data-file="' + esc(name) + '" data-line="' + line + '"><span class="ic" title="' + word + '">' + icon + '<span class="sr">' + word + '</span></span><span class="ln">' + line + "</span>" +
      '<span class="tx">' + (src ? "<code>" + esc(src) + "</code>" : "") +
      notes
        .map(function (n) {
          return (
            '<span class="note">' + (n.step ? "Step " + n.step + ". " : "") + esc(n.msg) +
            (n.fix && S.submitted ? ' <span class="fix">Expected: ' + esc(n.fix) + "</span>" : "") + "</span>"
          );
        })
        .join("") +
      "</span></button>"
    );
  }
  function linesHtml(rep) {
    var total = marksOf(Q()),
      score = got(rep);
    var html =
      '<p class="sum ' + (score === total ? "full" : "") + '">' + score + " of " + total + " marks. " +
      (score === total ? "Every step is done." : EMBED ? "The marked lines show what to fix." : "Read the marked lines, go back to the step, and check again.") + "</p>";
    var missing = [],
      hinted = {};
    rep.steps.forEach(function (s, i) {
      s.checks.forEach(function (c) {
        if (c.ok || c.line) return;
        var li = '<li><span class="st">Step ' + (i + 1) + "</span> " + esc(c.msg);
        if (missing.some(function (m) { return m.indexOf(li) === 0; })) return;
        // One hint per step, on its first line here.
        missing.push(li + (hinted[i] ? "" : hintButton(i) + hintText(i)) + "</li>");
        hinted[i] = true;
      });
    });
    if (missing.length) html += '<h3>Still missing</h3><ul class="missing">' + missing.join("") + "</ul>";
    Q()
      .files.filter(function (f) {
        return !f.locked;
      })
      .forEach(function (f) {
        html += "<h3>" + esc(f.name) + "</h3>";
        var any = false;
        S.files[S.q][f.name].split("\n").forEach(function (src, k) {
          if (!src.trim()) return;
          any = true;
          var l = rep.lines[f.name][k + 1];
          html += row(l ? l.s : "plain", f.name, k + 1, src, l ? l.notes : []);
        });
        if (!any) html += '<p class="none">This file is empty.</p>';
      });
    return html;
  }
  function drawSubmit() {
    $(".submit").textContent = S.submitted ? "See results" : "Submit exam";
  }

  /* ---------------------------------------------------------- editor */
  var ed = null,
    monaco = null,
    models = {},
    marks = null,
    diff = null,
    area = null,
    loading = false;
  function dark() {
    return document.documentElement.getAttribute("data-theme") !== "light";
  }
  function setTheme() {
    if (monaco) monaco.editor.setTheme(dark() ? "code-dark" : "code-light");
  }
  function onEdit(name, text) {
    if (loading) return;
    S.files[S.q][name] = text;
    if (!S.started) S.started = Date.now();
    if (reports[S.q]) {
      // Old verdicts would point at the wrong lines now.
      delete reports[S.q];
      paintMarks();
      drawPanel();
      if (side === "question") drawSide();
    }
    save();
    clearTimeout(onEdit.t);
    onEdit.t = setTimeout(function () {
      if (side === "preview") drawSide();
    }, 500);
  }
  function closeModels() {
    Object.keys(models).forEach(function (k) {
      models[k].dispose();
    });
    models = {};
  }
  function openFile(name) {
    file = name;
    var info = fileInfo(name);
    if (ed) {
      if (!models[name]) {
        var m = monaco.editor.createModel(S.files[S.q][name], lang(name), monaco.Uri.parse("inmemory://exam/q" + (S.q + 1) + "/" + name));
        m.updateOptions({ tabSize: 2, insertSpaces: true });
        m.onDidChangeContent(function () {
          onEdit(name, m.getValue());
        });
        models[name] = m;
      }
      ed.setModel(models[name]);
      ed.updateOptions({ readOnly: !!info.locked || EMBED === "review" });
    } else if (area) {
      area.value = S.files[S.q][name];
      area.readOnly = !!info.locked || EMBED === "review";
    }
    drawTree();
    drawTabs();
    paintMarks();
  }
  // VS Code writes the closing tag when you type > in HTML; Monaco leaves that to the page.
  // Runs right after the keystroke, so a fast typist's next letter still lands inside the tag.
  function closeTag(text) {
    var m = ed.getModel();
    if (text !== ">" || !m || m.getLanguageId() !== "html") return;
    var pos = ed.getPosition(),
      row = m.getLineContent(pos.lineNumber),
      tag = /<([a-zA-Z][\w-]*)(?:\s+[^<>]*?)?>$/.exec(row.slice(0, pos.column - 1));
    if (!tag || /\/>$|=>$/.test(tag[0]) || /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i.test(tag[1])) return;
    if (row.slice(pos.column - 1).indexOf("</" + tag[1] + ">") === 0) return;
    ed.executeEdits("close-tag", [{ range: new monaco.Range(pos.lineNumber, pos.column, pos.lineNumber, pos.column), text: "</" + tag[1] + ">" }]);
    ed.setPosition(pos);
  }
  function paintMarks() {
    if (!ed) return;
    var rep = reports[S.q],
      model = ed.getModel(),
      list = [],
      deco = [];
    if (EMBED !== "exam" && rep && model && rep.lines[file] && !fileInfo(file).locked)
      for (var n = 1; n <= model.getLineCount(); n++) {
        if (!model.getLineContent(n).trim()) continue;
        var l = rep.lines[file][n],
          st = l ? l.s : "plain";
        deco.push({
          range: new monaco.Range(n, 1, n, 1),
          options: {
            isWholeLine: true,
            className: st === "bad" ? "ln-bad" : "",
            glyphMarginClassName: "gl gl-" + st,
            glyphMarginHoverMessage: { value: st === "ok" ? "Correct" : st === "plain" ? "Valid, not graded" : l.notes.map(function (x) { return x.msg; }).join("  \n") },
          },
        });
        if (l && st === "bad")
          l.notes.forEach(function (x) {
            list.push({
              severity: monaco.MarkerSeverity.Error,
              message: (x.step ? "Step " + x.step + ". " : "") + x.msg,
              startLineNumber: n,
              endLineNumber: n,
              startColumn: model.getLineFirstNonWhitespaceColumn(n),
              endColumn: model.getLineMaxColumn(n),
            });
          });
      }
    marks.set(deco);
    if (model) monaco.editor.setModelMarkers(model, "exam", list);
  }
  function goTo(name, line) {
    if (name !== file) openFile(name);
    if (ed) {
      ed.revealLineInCenter(line);
      ed.setPosition({ lineNumber: line, column: ed.getModel().getLineFirstNonWhitespaceColumn(line) || 1 });
      ed.focus();
    } else if (area) {
      var at = area.value.split("\n").slice(0, line - 1).join("\n").length + (line > 1 ? 1 : 0);
      area.focus();
      area.setSelectionRange(at, at + area.value.split("\n")[line - 1].length);
    }
  }
  // One correct answer to the open question, every file you write in it.
  function drawAnswer(box) {
    box.innerHTML = '<div class="url">One correct answer. Yours can be written differently and still get full marks.</div>';
    Object.keys(Q().solution).forEach(function (name) {
      var h = document.createElement("h3"),
        pre = document.createElement("pre"),
        code = Q().solution[name].replace(/\s+$/, "");
      h.innerHTML = badge(name) + esc(name);
      pre.textContent = code;
      pre.tabIndex = 0;
      pre.setAttribute("aria-label", "Correct answer, " + name);
      box.append(h, pre);
      if (monaco)
        monaco.editor.colorize(code, lang(name), { tabSize: 2 }).then(function (html) {
          pre.innerHTML = html;
        });
    });
    box.scrollTop = 0;
  }
  function disposeDiff() {
    if (!diff) return;
    var m = diff.getModel();
    diff.dispose();
    if (m) {
      m.original.dispose();
      m.modified.dispose();
    }
    diff = null;
  }
  function drawCompare(box) {
    var name = file in Q().solution ? file : Object.keys(Q().solution)[0];
    box.innerHTML = '<div class="url">' + esc(name) + ": your code (−) and one correct answer (+)</div>";
    var el = document.createElement("div");
    el.className = "diff";
    box.appendChild(el);
    if (!monaco) {
      el.innerHTML = '<pre class="out">' + esc(Q().solution[name]) + "</pre>";
      return;
    }
    diff = monaco.editor.createDiffEditor(el, {
      readOnly: true,
      renderSideBySide: false,
      automaticLayout: true,
      minimap: { enabled: false },
      fontSize: 13,
      scrollBeyondLastLine: false,
      ignoreTrimWhitespace: true,
    });
    diff.setModel({
      original: monaco.editor.createModel(S.files[S.q][name], lang(name)),
      modified: monaco.editor.createModel(Q().solution[name], lang(name)),
    });
  }

  function startMonaco() {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      var late = setTimeout(reject, 20000);
      s.src = MONACO + "/loader.js";
      s.onerror = reject;
      s.onload = function () {
        window.MonacoEnvironment = {
          getWorkerUrl: function () {
            return (
              "data:text/javascript;charset=utf-8," +
              encodeURIComponent("self.MonacoEnvironment={baseUrl:'" + MONACO.replace(/vs$/, "") + "'};importScripts('" + MONACO + "/base/worker/workerMain.js');")
            );
          },
        };
        window.require.config({ paths: { vs: MONACO } });
        window.require(
          ["vs/editor/editor.main"],
          function () {
            clearTimeout(late);
            resolve(window.monaco);
          },
          reject,
        );
      };
      document.head.appendChild(s);
    });
  }
  function useMonaco(m) {
    monaco = m;
    monaco.editor.defineTheme("code-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: { "editor.background": "#1f1f1f", "editorGutter.background": "#1f1f1f", "editorLineNumber.foreground": "#6e7681", "editorLineNumber.activeForeground": "#cccccc" },
    });
    monaco.editor.defineTheme("code-light", { base: "vs", inherit: true, rules: [], colors: {} });
    // JavaScript here is plain script code: report syntax errors, not type guesses.
    monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({ noSemanticValidation: true, noSyntaxValidation: false, noSuggestionDiagnostics: true });
    if (window.emmetMonaco) {
      window.emmetMonaco.emmetHTML(monaco, ["html"]);
      window.emmetMonaco.emmetCSS(monaco, ["css"]);
    }
    var host = $(".editor");
    host.innerHTML = "";
    ed = monaco.editor.create(host, {
      model: null,
      automaticLayout: true,
      fontFamily: "'Cascadia Code', Consolas, 'JetBrains Mono', Menlo, monospace",
      fontSize: 14,
      glyphMargin: true,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      tabSize: 2,
      wordWrap: "on",
      bracketPairColorization: { enabled: true },
      guides: { bracketPairs: true },
      linkedEditing: true,
      padding: { top: 6 },
      suggest: { showWords: false },
      fixedOverflowWidgets: true,
    });
    marks = ed.createDecorationsCollection();
    ed.onDidChangeCursorPosition(function (e) {
      $(".st-pos").textContent = "Ln " + e.position.lineNumber + ", Col " + e.position.column;
    });
    ed.onDidType(closeTag);
    ed.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, function () {
      check();
    });
    setTheme();
  }
  function useTextarea() {
    var host = $(".editor");
    host.innerHTML = '<p class="loading">The full editor could not load, so this is a plain one. Checking works as usual. Reload when you are back online.</p>';
    area = document.createElement("textarea");
    area.className = "plain";
    area.spellcheck = false;
    area.setAttribute("aria-label", "Code");
    area.addEventListener("input", function () {
      onEdit(file, area.value);
    });
    area.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || e.shiftKey) return;
      if (/\.html$/.test(file) && area.value.trim() === "!") {
        e.preventDefault();
        area.value = EXAM.skeleton;
        onEdit(file, area.value);
      }
    });
    host.appendChild(area);
  }

  /* ---------------------------------------------------------- actions */
  function openQuestion(i) {
    loading = true;
    S.q = i;
    closeModels();
    openFile(
      Q().files.filter(function (f) {
        return !f.locked;
      })[0].name,
    );
    loading = false;
    save();
    drawSide();
    drawPanel();
    if (S.submitted && !reports[i]) check(true);
  }
  async function check(quiet) {
    if (busy) return;
    var i = S.q;
    busy = true;
    drawPanel();
    try {
      var rep = await window.CodeCheck.run(EXAM.questions[i], Object.assign({}, S.files[i]));
      reports[i] = rep;
      if (!quiet && EMBED !== "exam") S.scores[i] = got(rep);
    } finally {
      busy = false;
    }
    if (i !== S.q) return drawPanel();
    if (!quiet) {
      panel = EMBED === "exam" ? (problems().length ? "problems" : "output") : "lines";
      if (side !== "preview" && side !== "target") side = "question";
    }
    save();
    paintMarks();
    drawTree();
    drawSide();
    drawPanel();
    $(".panel-body").scrollTop = 0;
  }
  async function submit(sure) {
    if (S.submitted) {
      side = "results";
      return drawSide();
    }
    if (busy) return;
    var untouched = EXAM.questions.filter(function (q, i) {
      return q.files.every(function (f) {
        return S.files[i][f.name] === f.content;
      });
    }).length;
    if (!sure)
      return toast(
        (untouched ? (untouched === 1 ? "1 question is" : untouched + " questions are") + " not started yet. " : "") + "Submit all " + EXAM.questions.length + " questions for grading?",
        [
          ["Submit", function () { submit(true); }],
          ["Keep working", function () {}],
        ],
      );
    busy = true;
    drawPanel();
    var each = [];
    try {
      for (var i = 0; i < EXAM.questions.length; i++) {
        reports[i] = await window.CodeCheck.run(EXAM.questions[i], Object.assign({}, S.files[i]));
        each.push((S.scores[i] = got(reports[i])));
      }
    } finally {
      busy = false;
    }
    S.submitted = {
      at: Date.now(),
      each: each,
      score: each.reduce(function (a, b) { return a + b; }, 0),
      total: EXAM.questions.reduce(function (a, q) { return a + marksOf(q); }, 0),
    };
    save();
    side = "results";
    paintMarks();
    drawTree();
    drawSide();
    drawPanel();
    drawSubmit();
  }
  function toast(text, buttons) {
    var box = document.createElement("div");
    box.className = "toast";
    box.innerHTML = "<p>" + esc(text) + "</p>";
    var bar = document.createElement("div");
    buttons.forEach(function (b, i) {
      var btn = document.createElement("button");
      btn.textContent = b[0];
      if (!i) btn.className = "primary";
      btn.onclick = function () {
        box.remove();
        b[1]();
      };
      bar.appendChild(btn);
    });
    box.appendChild(bar);
    $(".toasts").innerHTML = "";
    $(".toasts").appendChild(box);
    bar.firstChild.focus();
  }
  function act(name) {
    if (name === "check") check();
    if (name === "submit") submit();
    if (name === "explorer") app.classList.toggle("no-explorer");
    if (name === "question") {
      side = "question";
      drawSide();
    }
    if (name === "answer") {
      side = side === "answer" ? "question" : "answer";
      drawSide();
      // On a phone the question sits above the editor, out of view.
      if (window.innerWidth <= 760) $(".side").scrollIntoView({ block: "start" });
    }
    if (name === "preview") {
      if (
        Q().files.some(function (f) {
          return /\.html$/.test(f.name);
        })
      ) {
        side = "preview";
        drawSide();
      } else {
        toast("This question runs on the server, so there is no page to show. " + CHECK + " runs it and prints in Output.", [["OK", function () {}]]);
      }
    }
    if (name === "theme") {
      var to = dark() ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", to);
      try {
        localStorage.setItem("shoug-theme", to);
      } catch (e) {}
    }
    if (name === "reset")
      toast("Put question " + (S.q + 1) + " back to how it started? Your code for it is deleted.", [
        ["Reset", function () {
          Q().files.forEach(function (f) {
            S.files[S.q][f.name] = f.content;
          });
          delete reports[S.q];
          delete S.scores[S.q];
          openQuestion(S.q);
        }],
        ["Cancel", function () {}],
      ]);
    if (name === "restart")
      toast("Start again? All your code and this result are deleted.", [
        ["Start again", function () {
          S = fresh();
          reports = {};
          hints = {};
          side = "question";
          openQuestion(0);
          drawSubmit();
        }],
        ["Cancel", function () {}],
      ]);
  }
  app.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var d = b.dataset;
    if (d.act) act(d.act);
    else if (d.hint) toggleHint(+d.hint);
    else if (d.line) goTo(d.file, +d.line);
    else if (d.q) {
      side = side === "results" || side === "answer" ? "question" : side;
      openQuestion(+d.q);
    } else if (d.file) {
      openFile(d.file);
      if (side === "compare") drawSide();
    } else if (d.side) {
      side = d.side;
      drawSide();
    } else if (d.panel) {
      panel = d.panel;
      drawPanel();
    }
  });
  window.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey)) return;
    if (e.key === "Enter" && !ed) check();
    // Everything is saved as you type; this only stops the browser's own save window.
    if (e.key.toLowerCase() === "s") {
      e.preventDefault();
      save();
    }
  });
  $$(".split").forEach(function (h) {
    h.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      h.setPointerCapture(e.pointerId);
      app.classList.add("dragging");
      function move(ev) {
        var r = app.getBoundingClientRect();
        if (h.classList.contains("split-v")) app.style.setProperty("--side", Math.max(240, Math.min(r.width * 0.65, r.right - ev.clientX)) + "px");
        else app.style.setProperty("--panel", Math.max(80, Math.min(r.height * 0.7, r.bottom - 24 - ev.clientY)) + "px");
      }
      h.addEventListener("pointermove", move);
      h.addEventListener(
        "lostpointercapture",
        function () {
          h.removeEventListener("pointermove", move);
          app.classList.remove("dragging");
        },
        { once: true },
      );
    });
  });
  function tick() {
    var left = EXAM.minutes * 60 - (S.started ? Math.floor(((S.submitted ? S.submitted.at : Date.now()) - S.started) / 1000) : 0);
    var t = $(".timer"),
      n = Math.max(0, left);
    t.textContent = left <= 0 ? "Time is up" : String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
    t.classList.toggle("low", left < 300);
  }
  setInterval(tick, 1000);
  tick();
  new MutationObserver(setTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("storage", function (e) {
    if (e.key === "shoug-theme" && e.newValue) document.documentElement.setAttribute("data-theme", e.newValue);
  });

  if (EMBED === "exam") panel = "output";
  drawSubmit();
  openQuestion(S.q);
  startMonaco().then(useMonaco, useTextarea).then(function () {
    openQuestion(S.q);
  });
})();
