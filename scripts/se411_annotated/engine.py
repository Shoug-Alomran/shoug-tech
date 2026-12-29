"""Make se411/exams/past-paper.js from the SE401 engine: same page, plus code answers and self-grading.

Differences from the source: questions, options and explanations arrive as HTML (the builder escapes them);
"code" items get a code editor box and exact phrase matching; every written answer can be re-marked by hand.
"""
import re


def make(src):
    def sub(old, new, count=1):
        nonlocal src
        assert src.count(old) >= 1, old
        src = src.replace(old, new) if count == 0 else src.replace(old, new, count)

    src = re.sub(r"^/\* SE401.*?\*/", """/* SE411 past-paper engine. Made from se401/exams/past-paper.js by scripts/se411_annotated/engine.py: change it there.
   Renders window.PAPER in the original paper order with the real marks. Text fields are HTML escaped at build time.
   mcq   { q, code, opts, a, why }
   short { q, code, groups: [[what the answer must cover, [keywords], weight?]], model, brief }  keyword graded
   code  { q, code, start, groups, model }  like short, in a code box; a key is an exact phrase, or "re:<pattern>"
   Written answers can be re-marked: Full, Half or None. */""", src, flags=re.S)
    sub('"se401-paper-"', '"se411-paper-"')
    # HTML fields
    sub("""              LETTERS[k] +
              "</span><span>" +
              esc(o) +""", """              LETTERS[k] +
              "</span><span>" +
              o +""")
    sub("(it.html ? it.q : esc(it.q))", "it.q")
    sub('esc(it.opts[it.a]) +\n        "</b>"', 'it.opts[it.a] +\n        "</b>"')
    sub("""(it.why ? "<div class='why'>" + esc(it.why) + "</div>" : "");
    } else if (it.type === "short") {""", """(it.why ? "<div class='why'>" + it.why + "</div>" : "");
    } else if (it.type === "short" || it.type === "code") {""")
    sub('(it.extra || "")', '(it.code ? "<pre class=\'code\'><code>" + esc(it.code) + "</code></pre>" : "")')
    # A third of a mark each: count them exactly, show them rounded.
    sub('(it.pts === 1 ? " mark" : " marks")', '(it.pts <= 1 ? " mark" : " marks")')
    # Code box
    sub("""    } else if (it.type === "rows") {
      h +=""", """    } else if (it.type === "code") {
      var typed = val(id);
      h +=
        '<textarea class="code-box" spellcheck="false" autocapitalize="off" autocomplete="off" data-f="' +
        id +
        '" aria-label="Your code" placeholder="Write your code here. Tab indents; press Esc, then Tab, to leave the box.">' +
        esc(typed == null ? it.start || "" : typed) +
        "</textarea>";
    } else if (it.type === "rows") {
      h +=""")
    sub("Explain in full sentences: what, how, and why.", "Write your answer as you would in the exam.")
    # Exact phrases for code
    sub("  function tokensOf(text) {", """  function codeHit(text, key) {
    if (key.indexOf("re:") === 0) return new RegExp(key.slice(3), "i").test(text);
    return (" " + norm(text) + " ").indexOf(" " + norm(key) + " ") >= 0;
  }
  function tokensOf(text) {""")
    sub("function keyGrade(text, groups, pts) {", "function keyGrade(text, groups, pts, it) {\n    it = it || {};\n    text = text || \"\";\n    if (it.type === \"code\" && norm(text) === norm(it.start || \"\")) text = \"\";")
    sub("return anyHit(tk, g[1]);", """return g[1].some(function (k) {
        if (it.type === "code" || k.indexOf("re:") === 0) return codeHit(text, k);
        return keyHit(tk, k);
      });""")
    sub("var brief = wc > 0 && wc < 12;", 'var brief = it.type === "short" && !it.brief && wc > 0 && wc < 5;')
    sub("var got = Math.floor((whit / wsum) * pts * 4 + 1e-9) / 4;", "var got = whit === wsum ? pts : Math.floor((whit / wsum) * pts * 4 + 1e-9) / 4;")
    sub("var r = keyGrade(v, it.groups, it.pts);\n      pts = r.pts;\n      fb = missHtml(r) + model(it.model);",
        """var r = keyGrade(v, it.groups, it.pts, it);
      pts = r.pts;
      var own = state.self[id];
      if (own != null) pts = q4(own * it.pts);
      fb =
        (own != null ? "<div><b>You marked this " + fmt(pts) + " / " + fmt(it.pts) + ".</b></div>" : "") +
        missHtml(r) +
        model(it.model) +
        "<div class='self-mark'><span>The check looks for key words, so it can miss a right answer written another way. Compare with the model and mark yourself:</span>" +
        [[1, "Full"], [0.5, "Half"], [0, "None"]]
          .map(function (x) {
            return (
              "<button class='btn" + (own === x[0] ? " primary" : "") + "' type='button' aria-pressed='" + (own === x[0]) + "' data-own='" + x[0] + "'>" + x[1] + "</button>"
            );
          })
          .join("") +
        "</div>";""")
    sub("""    item.el.querySelectorAll("[data-self]").forEach(function (b) {""", """    item.el.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-own]");
      if (!b) return;
      var x = parseFloat(b.getAttribute("data-own"));
      state.self[item.id] = state.self[item.id] === x ? null : x;
      grade(item);
      save();
      progress();
      if (state.graded) results();
      var again = item.el.querySelector("[data-own='" + x + "']");
      if (again) again.focus();
    });
    var box = item.el.querySelector(".code-box");
    if (box) {
      var leaving = false;
      box.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") leaving = true;
        else if (ev.key === "Tab" && !ev.shiftKey && !leaving) {
          ev.preventDefault();
          put(box, "  ");
        } else if (ev.key === "Enter") {
          var line = box.value.slice(0, box.selectionStart).split("\\n").pop();
          var pad = line.match(/^\\s*/)[0] + (/\\{\\s*$/.test(line) ? "  " : "");
          ev.preventDefault();
          put(box, "\\n" + pad);
        } else if (ev.key !== "Tab" && ev.key !== "Shift") leaving = false;
      });
    }
    item.el.querySelectorAll("[data-self]").forEach(function (b) {""")
    sub("  function capture(item) {", """  function put(box, s) {
    var a = box.selectionStart;
    box.value = box.value.slice(0, a) + s + box.value.slice(box.selectionEnd);
    box.selectionStart = box.selectionEnd = a + s.length;
    box.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function capture(item) {""")
    sub("Drawing questions count", "Some questions count")
    # An untouched starter line isn't an answer.
    sub("""    return keys.some(function (k) {
      return k !== id + "_work" && String(state.v[k] || "").trim() !== "";
    });""", """    return keys.some(function (k) {
      var x = String(state.v[k] || "").trim();
      return x !== "" && x !== String(it.start || "").trim();
    });""")
    return src
