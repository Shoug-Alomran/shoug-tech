/* ISC213 exam engine in the Major 2 format: Terms, MCQ, Connect, Fill in the
 * blanks, True or False. Pages call ISCMajor.mount(host, exam) with:
 *   exam = { key, parts: [ {id, type, tag, title, intro, items|sets} ] }
 *   terms : {src, term, keys: [[label, regex]], answer}      self-checked by keyword
 *   mcq   : {src, q, o: [4 options], a: index, e}            one attempt
 *   match : {src, title, pairs: [[left, right]], extra: [right]}  dropdowns
 *   blank : {src, text with ___ per blank, ans: [[accepted...]], e}
 *   tf    : {src, s, a: true|false, e}                       one attempt
 * Answers are kept in localStorage under exam.key. */
(function () {
  "use strict";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function norm(s) {
    s = String(s || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    s = s
      .replace(/[‘’ʼʿʾ'`ʿʾ]/g, "")
      .replace(/[-–—_/]/g, " ")
      .replace(/[^a-z0-9؀-ۿ ]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^(the|a|an) /, "");
    return s;
  }

  function lev(a, b) {
    var m = a.length,
      n = b.length,
      d = [],
      i,
      j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++)
      for (j = 1; j <= n; j++)
        d[i][j] = Math.min(
          d[i - 1][j] + 1,
          d[i][j - 1] + 1,
          d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
    return d[m][n];
  }

  function accepts(input, alts) {
    var x = norm(input);
    if (!x) return false;
    for (var i = 0; i < alts.length; i++) {
      var y = norm(alts[i]);
      if (x === y) return true;
      var slack = y.length >= 9 ? 2 : y.length >= 5 ? 1 : 0;
      if (slack && /[a-z]/.test(y) && lev(x, y) <= slack) return true;
    }
    return false;
  }

  // Deterministic shuffle so the Connect columns never line up with the key.
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var a = h >>> 0;
    return function () {
      // mulberry32
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffledRight(set) {
    var right = set.pairs.map(function (p, i) {
      return { text: p[1], owner: i };
    });
    (set.extra || []).forEach(function (t) {
      right.push({ text: t, owner: -1 });
    });
    var rnd = seeded(JSON.stringify(set.pairs) + (set.extra || []).join("|"));
    // Reject orders that give the key away: an item opposite its own letter, or
    // neighbouring items that map to neighbouring letters (1–B, 2–C …).
    function leaks(arr) {
      var pos = [];
      arr.forEach(function (r, k) {
        if (r.owner >= 0) pos[r.owner] = k;
      });
      for (var a = 0; a < pos.length; a++) {
        if (pos[a] === a) return true;
        if (a > 0 && Math.abs(pos[a] - pos[a - 1]) === 1) return true;
      }
      return false;
    }
    for (var tries = 0; tries < 500; tries++) {
      for (var i = right.length - 1; i > 0; i--) {
        var j = Math.floor(rnd() * (i + 1)),
          t = right[i];
        right[i] = right[j];
        right[j] = t;
      }
      if (!leaks(right)) break;
    }
    return right;
  }

  var LETTERS = "ABCDEFGHIJ";
  var NAMES = {
    terms: "Terms",
    mcq: "Multiple choice",
    match: "Connect",
    blank: "Fill in the blanks",
    tf: "True or false",
  };

  function mount(host, exam) {
    var store = {};
    try {
      store = JSON.parse(localStorage.getItem(exam.key) || "{}") || {};
    } catch (e) {}
    function save() {
      try {
        localStorage.setItem(exam.key, JSON.stringify(store));
      } catch (e) {}
    }

    var wrap = document.createElement("div");
    wrap.className = "mf-wrap";
    host.appendChild(wrap);
    var scorers = [];
    var bar = document.createElement("div");
    bar.className = "mf-score";

    function count(p) {
      if (p.type === "match")
        return p.sets.reduce(function (n, s) {
          return n + s.pairs.length;
        }, 0);
      if (p.type === "blank")
        return p.items.reduce(function (n, it) {
          return n + it.ans.length;
        }, 0);
      return p.items.length;
    }

    exam.parts.forEach(function (p, pi) {
      var sec = document.createElement("section");
      sec.className = "slide mf-part";
      sec.id = p.id;
      var n = count(p);
      sec.innerHTML =
        '<div class="slide-tag">' +
        esc(p.tag || NAMES[p.type]) +
        "</div>" +
        '<h2><span class="num">' +
        (p.num || String(pi + 1).padStart(2, "0")) +
        "</span> " +
        esc(p.title || NAMES[p.type]) +
        " &mdash; " +
        n +
        (p.type === "match"
          ? " pairs"
          : p.type === "blank"
            ? " blanks"
            : " questions") +
        "</h2>" +
        (p.intro ? "<p>" + p.intro + "</p>" : "") +
        '<p class="mf-part-score" id="' +
        p.id +
        '-score"></p>';
      wrap.appendChild(sec);
      var st = (store[p.id] = store[p.id] || {});
      var scorer = {
        part: p,
        max: n,
        get: function () {
          return 0;
        },
      };
      scorers.push(scorer);
      ({ terms: terms, mcq: mcq, match: match, blank: blank, tf: tf })[p.type](
        sec,
        p,
        st,
        scorer,
      );
    });
    wrap.appendChild(bar);

    function refresh() {
      var got = 0,
        max = 0;
      scorers.forEach(function (s) {
        var g = s.get();
        got += g;
        max += s.max;
        var el = document.getElementById(s.part.id + "-score");
        if (el) el.textContent = "Section score: " + fmt(g) + " / " + s.max;
      });
      bar.textContent = "Score: " + fmt(got) + " / " + max;
      save();
    }
    function fmt(x) {
      return Math.round(x * 10) / 10;
    }

    // ---------- Terms ----------
    function terms(sec, p, st, scorer) {
      p.items.forEach(function (it, i) {
        var s = (st[i] = st[i] || { text: "", shown: false, ticks: null });
        var box = document.createElement("div");
        box.className = "exam-q";
        box.innerHTML =
          '<div class="q-head"><span class="q-src">' +
          esc(it.src) +
          '</span><span class="q-marks"></span></div>' +
          '<p class="q-text">' +
          (i + 1) +
          ". Define: <em>" +
          it.term +
          "</em></p>" +
          '<textarea aria-label="Your definition of ' +
          esc(it.term.replace(/<[^>]+>/g, "")) +
          '" placeholder="Write the definition from memory…"></textarea>' +
          '<div class="q-actions"><button type="button" class="pill-btn mf-mark">Mark my answer</button></div>' +
          '<div class="answer-panel" hidden></div>';
        sec.appendChild(box);
        var ta = box.querySelector("textarea"),
          panel = box.querySelector(".answer-panel");
        var marks = box.querySelector(".q-marks");
        ta.value = s.text;
        ta.addEventListener("input", function () {
          s.text = ta.value;
          save();
        });
        function score() {
          if (!s.shown || !s.ticks) return 0;
          return s.ticks.filter(Boolean).length / it.keys.length;
        }
        function render() {
          if (!s.shown) {
            panel.hidden = true;
            marks.textContent = it.keys.length + " keywords";
            return;
          }
          panel.hidden = false;
          var hits = s.ticks.filter(Boolean).length;
          marks.textContent = hits + " / " + it.keys.length + " keywords";
          marks.classList.toggle("full", hits === it.keys.length);
          panel.innerHTML =
            '<div class="answer-label">Keywords found — tick or untick to correct the marking</div>' +
            '<ul class="key-list">' +
            it.keys
              .map(function (k, ki) {
                return (
                  '<li><label class="key-chip' +
                  (s.ticks[ki] ? " hit" : "") +
                  '"><input type="checkbox" data-k="' +
                  ki +
                  '"' +
                  (s.ticks[ki] ? " checked" : "") +
                  "> " +
                  esc(k[0]) +
                  "</label></li>"
                );
              })
              .join("") +
            "</ul>" +
            '<div class="answer-label">Model definition</div>' +
            it.answer;
          Array.prototype.forEach.call(
            panel.querySelectorAll("input"),
            function (cb) {
              cb.addEventListener("change", function () {
                s.ticks[+cb.dataset.k] = cb.checked;
                render();
                refresh();
              });
            },
          );
        }
        box.querySelector(".mf-mark").addEventListener("click", function () {
          s.ticks = it.keys.map(function (k) {
            return new RegExp(k[1], "i").test(ta.value);
          });
          s.shown = true;
          render();
          refresh();
        });
        render();
        it._score = score;
      });
      scorer.get = function () {
        return p.items.reduce(function (n, it) {
          return n + it._score();
        }, 0);
      };
    }

    // ---------- MCQ ----------
    function mcq(sec, p, st, scorer) {
      p.items.forEach(function (it, i) {
        var box = document.createElement("div");
        box.className = "quiz-q";
        box.innerHTML =
          '<div class="q-src">' +
          esc(it.src) +
          "</div>" +
          '<p class="q-text">' +
          (i + 1) +
          ". " +
          it.q +
          "</p>" +
          '<div class="quiz-opts">' +
          it.o
            .map(function (o, oi) {
              return (
                '<button type="button" class="quiz-opt" data-oi="' +
                oi +
                '"><span class="mf-letter">' +
                LETTERS[oi] +
                ".</span> " +
                o +
                "</button>"
              );
            })
            .join("") +
          "</div>" +
          '<div class="quiz-feedback"></div>';
        sec.appendChild(box);
        var btns = box.querySelectorAll(".quiz-opt"),
          fb = box.querySelector(".quiz-feedback");
        function render() {
          if (st[i] === undefined) return;
          Array.prototype.forEach.call(btns, function (b, bi) {
            b.disabled = true;
            if (bi === it.a) b.classList.add("correct");
            else if (bi === st[i]) b.classList.add("wrong");
          });
          fb.style.display = "block";
          fb.innerHTML =
            (st[i] === it.a
              ? "<strong>Correct.</strong> "
              : "<strong>Not quite.</strong> The answer is " +
                LETTERS[it.a] +
                ". ") + it.e;
        }
        Array.prototype.forEach.call(btns, function (b) {
          b.addEventListener("click", function () {
            if (st[i] !== undefined) return;
            st[i] = +b.dataset.oi;
            render();
            refresh();
          });
        });
        render();
      });
      scorer.get = function () {
        return p.items.reduce(function (n, it, i) {
          return n + (st[i] === it.a ? 1 : 0);
        }, 0);
      };
    }

    // ---------- Connect ----------
    function match(sec, p, st, scorer) {
      p.sets.forEach(function (set, si) {
        var s = (st[si] = st[si] || { pick: [], checked: false });
        var right = shuffledRight(set);
        var box = document.createElement("div");
        box.className = "quiz-q mf-match";
        var opts =
          '<option value="">—</option>' +
          right
            .map(function (r, ri) {
              return '<option value="' + ri + '">' + LETTERS[ri] + "</option>";
            })
            .join("");
        box.innerHTML =
          '<div class="q-src">' +
          esc(set.src) +
          "</div>" +
          '<p class="q-text">' +
          (si + 1) +
          ". " +
          set.title +
          "</p>" +
          '<div class="mf-match-grid"><ol class="mf-left">' +
          set.pairs
            .map(function (pr, li) {
              return (
                '<li><select data-l="' +
                li +
                '" aria-label="Match for item ' +
                (li + 1) +
                '">' +
                opts +
                '</select><span class="mf-left-text">' +
                pr[0] +
                '</span><span class="mf-mark"></span></li>'
              );
            })
            .join("") +
          '</ol><ul class="mf-right">' +
          right
            .map(function (r, ri) {
              return (
                '<li><span class="mf-letter">' +
                LETTERS[ri] +
                ".</span> " +
                r.text +
                "</li>"
              );
            })
            .join("") +
          "</ul></div>" +
          (set.extra && set.extra.length
            ? '<p class="key-note">One option in the right column has no match.</p>'
            : "") +
          '<div class="q-actions"><button type="button" class="pill-btn mf-check">Check matches</button></div>' +
          '<div class="quiz-feedback"></div>';
        sec.appendChild(box);
        var sels = box.querySelectorAll("select"),
          fb = box.querySelector(".quiz-feedback");
        Array.prototype.forEach.call(sels, function (sel) {
          var li = +sel.dataset.l;
          if (s.pick[li] !== undefined && s.pick[li] !== null)
            sel.value = s.pick[li];
          sel.addEventListener("change", function () {
            s.pick[li] = sel.value === "" ? null : +sel.value;
            save();
          });
        });
        function correctFor(li) {
          for (var ri = 0; ri < right.length; ri++)
            if (right[ri].owner === li) return ri;
        }
        function render() {
          if (!s.checked) return;
          var got = 0;
          Array.prototype.forEach.call(sels, function (sel, li) {
            var ok = s.pick[li] === correctFor(li);
            got += ok ? 1 : 0;
            sel.disabled = true;
            var mark = sel.parentElement.querySelector(".mf-mark");
            mark.className = "mf-mark " + (ok ? "ok" : "no");
            mark.textContent = ok ? "✓" : "✗ " + LETTERS[correctFor(li)];
          });
          fb.style.display = "block";
          fb.innerHTML =
            "<strong>" +
            got +
            " / " +
            set.pairs.length +
            " correct.</strong> " +
            "Key: " +
            set.pairs
              .map(function (pr, li) {
                return li + 1 + "–" + LETTERS[correctFor(li)];
              })
              .join(", ") +
            ".";
          box.querySelector(".mf-check").disabled = true;
        }
        box.querySelector(".mf-check").addEventListener("click", function () {
          s.checked = true;
          render();
          refresh();
        });
        render();
        set._score = function () {
          if (!s.checked) return 0;
          return set.pairs.reduce(function (n, pr, li) {
            return n + (s.pick[li] === correctFor(li) ? 1 : 0);
          }, 0);
        };
      });
      scorer.get = function () {
        return p.sets.reduce(function (n, set) {
          return n + set._score();
        }, 0);
      };
    }

    // ---------- Fill in the blanks ----------
    function blank(sec, p, st, scorer) {
      p.items.forEach(function (it, i) {
        var s = (st[i] = st[i] || { vals: [], checked: false });
        var box = document.createElement("div");
        box.className = "quiz-q mf-blank";
        var parts = it.text.split("___"),
          html = "";
        parts.forEach(function (t, k) {
          html += t;
          if (k < parts.length - 1)
            html +=
              '<input type="text" class="mf-input" data-b="' +
              k +
              '" autocomplete="off" spellcheck="false" aria-label="Blank ' +
              (k + 1) +
              '">';
        });
        box.innerHTML =
          '<div class="q-src">' +
          esc(it.src) +
          "</div>" +
          '<p class="q-text mf-sentence">' +
          (i + 1) +
          ". " +
          html +
          "</p>" +
          '<div class="q-actions"><button type="button" class="pill-btn mf-check">Check</button></div>' +
          '<div class="quiz-feedback"></div>';
        sec.appendChild(box);
        var ins = box.querySelectorAll(".mf-input"),
          fb = box.querySelector(".quiz-feedback");
        Array.prototype.forEach.call(ins, function (inp) {
          var k = +inp.dataset.b;
          inp.value = s.vals[k] || "";
          inp.style.width =
            Math.max(
              9,
              Math.min(
                26,
                Math.max.apply(
                  null,
                  it.ans[k].map(function (a) {
                    return a.length;
                  }),
                ) + 3,
              ),
            ) + "ch";
          inp.addEventListener("input", function () {
            s.vals[k] = inp.value;
            save();
          });
          inp.addEventListener("keydown", function (e) {
            if (e.key === "Enter") box.querySelector(".mf-check").click();
          });
        });
        function render() {
          if (!s.checked) return;
          var got = 0;
          Array.prototype.forEach.call(ins, function (inp, k) {
            var ok = accepts(s.vals[k], it.ans[k]);
            got += ok ? 1 : 0;
            inp.disabled = true;
            inp.classList.add(ok ? "ok" : "no");
          });
          fb.style.display = "block";
          fb.innerHTML =
            "<strong>" +
            (got === it.ans.length
              ? "Correct."
              : got + " / " + it.ans.length + ".") +
            "</strong> " +
            "Answer: " +
            it.ans
              .map(function (a) {
                return "<em>" + esc(a[0]) + "</em>";
              })
              .join(" · ") +
            (it.e ? ". " + it.e : ".");
          box.querySelector(".mf-check").disabled = true;
        }
        box.querySelector(".mf-check").addEventListener("click", function () {
          s.checked = true;
          render();
          refresh();
        });
        render();
        it._score = function () {
          if (!s.checked) return 0;
          return it.ans.reduce(function (n, a, k) {
            return n + (accepts(s.vals[k], a) ? 1 : 0);
          }, 0);
        };
      });
      scorer.get = function () {
        return p.items.reduce(function (n, it) {
          return n + it._score();
        }, 0);
      };
    }

    // ---------- True or false ----------
    function tf(sec, p, st, scorer) {
      p.items.forEach(function (it, i) {
        var box = document.createElement("div");
        box.className = "quiz-q mf-tf";
        box.innerHTML =
          '<div class="q-src">' +
          esc(it.src) +
          "</div>" +
          '<p class="q-text">' +
          (i + 1) +
          ". " +
          it.s +
          "</p>" +
          '<div class="quiz-opts mf-tf-opts"><button type="button" class="quiz-opt" data-v="1">True</button><button type="button" class="quiz-opt" data-v="0">False</button></div>' +
          '<div class="quiz-feedback"></div>';
        sec.appendChild(box);
        var btns = box.querySelectorAll(".quiz-opt"),
          fb = box.querySelector(".quiz-feedback");
        function render() {
          if (st[i] === undefined) return;
          Array.prototype.forEach.call(btns, function (b) {
            var v = b.dataset.v === "1";
            b.disabled = true;
            if (v === it.a) b.classList.add("correct");
            else if (v === st[i]) b.classList.add("wrong");
          });
          fb.style.display = "block";
          fb.innerHTML =
            (st[i] === it.a
              ? "<strong>Correct.</strong> "
              : "<strong>Not quite.</strong> It is " +
                (it.a ? "true" : "false") +
                ". ") + it.e;
        }
        Array.prototype.forEach.call(btns, function (b) {
          b.addEventListener("click", function () {
            if (st[i] !== undefined) return;
            st[i] = b.dataset.v === "1";
            render();
            refresh();
          });
        });
        render();
      });
      scorer.get = function () {
        return p.items.reduce(function (n, it, i) {
          return n + (st[i] === it.a ? 1 : 0);
        }, 0);
      };
    }

    refresh();

    var reset = document.getElementById(exam.resetId || "mfReset");
    if (reset)
      reset.addEventListener("click", function () {
        if (!confirm("Clear every answer in these sections and start again?"))
          return;
        try {
          localStorage.removeItem(exam.key);
        } catch (e) {}
        location.reload();
      });

    return {
      total: scorers.reduce(function (n, s) {
        return n + s.max;
      }, 0),
    };
  }

  window.ISCMajor = { mount: mount, _accepts: accepts, _norm: norm };
})();
