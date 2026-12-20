/**
 * Academic record: the final grades a student received and, optionally, the
 * totals from their transcript, kept on their own users/{uid} doc so the
 * calendar can work out semester and cumulative GPA the way PSU does.
 *
 *   academicRecord.transcript         = { gpa, hours, term }  totals through `term`
 *   academicRecord.courses["CS 331"]  = { letter, hours, term, finished }
 *     attempts:   [{ letter, hours, term }]  the other times it was taken. The
 *                 entry itself is the attempt that decides the course.
 *     countsFor:  "ARAB 103"  the plan course this one was taken in place of
 *     planned:    from the degree plan, not registered yet
 *     needsGrade: ticked as done on a plan page; its term is a placeholder
 *   academicRecord.repeats = "latest" when the transcript's own GPA leaves the
 *     earlier attempts out. By default every attempt counts, as in the by-law:
 *     the cumulative GPA is over "all courses taken since enrolling", and older
 *     grades are only left out in a recalculation before graduation.
 *
 * Course grades come from the "MY GRADE" row on each course overview, the
 * Final grade menu in the calendar, or "Add a course" in the calendar for
 * courses this site doesn't have. A course in a term the transcript already
 * covers is not counted twice.
 *
 * Helpers are on window.ShougAcademicRecord (the calendar uses them). Loaded
 * by mobile-navigation.js on course overviews and by the calendar page.
 */
(function () {
  "use strict";

  if (window.ShougAcademicRecord) return;

  // PSU 4.0 scale (Undergraduate Study and Examinations By-Law, Appendix 1).
  var POINTS = {
    "A+": 4,
    A: 3.75,
    "B+": 3.5,
    B: 3,
    "C+": 2.5,
    C: 2,
    "D+": 1.5,
    D: 1,
    F: 0,
    DN: 0,
  };
  // NP passed without a grade, NF failed without one, E exempted.
  var NO_GPA = ["W", "NP", "NF", "E"];
  var NOT_PASSED = ["F", "DN", "W", "NF"];
  // The versions for students who don't speak Arabic stand in for the plan's
  // courses (PSU timetable titles: "لغير الناطقين بالعربية").
  var EQUIVALENT = {
    "ARAB 111": "ARAB 101",
    "ARAB 113": "ARAB 103",
    "ARAB 213": "ARAB 203",
    "ISC 111": "ISC 101",
    "ISC 113": "ISC 103",
    "ISC 115": "ISC 105",
    "ISC 213": "ISC 203",
  };
  var LETTERS = [
    "A+",
    "A",
    "B+",
    "B",
    "C+",
    "C",
    "D+",
    "D",
    "F",
    "DN",
    "W",
    "NP",
    "NF",
    "E",
  ];

  // Term codes are YY + 1 (First, from August), 2 (Second, from December)
  // or 3 (Summer of the next year): 252 Second Semester 2025, 253 Summer
  // 2026, 261 First Semester 2026.
  function termName(code) {
    var m = String(code || "").match(/^(\d{2})([123])$/);
    if (!m) return code ? "Term " + code : "";
    var y = 2000 + Number(m[1]);
    return m[2] === "1"
      ? "First Semester " + y
      : m[2] === "2"
        ? "Second Semester " + y
        : "Summer " + (y + 1);
  }
  function termForDate(d) {
    d = d || new Date();
    var y = d.getFullYear() % 100,
      mo = d.getMonth() + 1,
      day = d.getDate();
    if (mo >= 8 && (mo < 12 || day < 11)) return pad(y) + "1";
    if (mo === 12) return pad(y) + "2";
    if (mo <= 5) return pad(y - 1) + "2";
    return pad(y - 1) + "3";
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function prevTerm(code) {
    var y = Number(String(code).slice(0, 2)),
      n = Number(String(code).slice(2));
    return n > 1 ? pad(y) + (n - 1) : pad(y - 1) + "3";
  }
  function nextTerm(code) {
    var y = Number(String(code).slice(0, 2)),
      n = Number(String(code).slice(2));
    return n < 3 ? pad(y) + (n + 1) : pad(y + 1) + "1";
  }
  // The current term and the ones before it, newest first.
  function recentTerms(current, count) {
    var out = [current || termForDate()];
    while (out.length < (count || 24)) out.push(prevTerm(out[out.length - 1]));
    return out;
  }
  // Where this site's course slug differs from the registrar's code.
  var CODE_ALIASES = { ETHCS: "ETHC" };
  // "cs331", "CS-331" and "101ARAB" (how right-to-left PDF text prints
  // ARAB101) become "CS 331" and "ARAB 101"; "ethcs303" becomes "ETHC 303".
  function courseCode(value) {
    var raw = String(value || "").toUpperCase(),
      m = raw.match(/([A-Z]{2,6})\s*-?\s*(\d{3}[A-Z]?)/),
      rtl = !m && raw.match(/(\d{3})\s*-?\s*([A-Z]{2,6})/);
    if (rtl) m = [rtl[0], rtl[2], rtl[1]];
    return m ? (CODE_ALIASES[m[1]] || m[1]) + " " + m[2] : raw.trim();
  }
  // Preparatory-year courses (MATH 001, ENG 010, CMP 012...) appear on the
  // transcript but PSU leaves them out of the GPA.
  function isPrep(code) {
    return /\s0\d\d[A-Z]?$/.test(String(code || ""));
  }
  function validTranscript(t) {
    return (
      t &&
      isFinite(Number(t.gpa)) &&
      Number(t.gpa) >= 0 &&
      Number(t.gpa) <= 4 &&
      Number(t.hours) > 0 &&
      /^\d{3}$/.test(String(t.term || ""))
    );
  }
  function isTerm(term) {
    return /^\d{2}[123]$/.test(String(term || ""));
  }
  function passed(letter) {
    return LETTERS.indexOf(letter) > -1 && NOT_PASSED.indexOf(letter) < 0;
  }
  // The plan course this one counts as: itself, unless it stands in for one.
  function standsFor(code, entry) {
    return (entry && entry.countsFor) || EQUIVALENT[code] || code;
  }

  // Every time a course was taken, oldest first. The one that decides the
  // course has `main`. Planned courses and ones ticked as done with no grade
  // are not attempts.
  function attempts(entry) {
    if (!entry) return [];
    var list = [];
    function add(a, main) {
      if (!a || !isTerm(a.term)) return;
      var letter = a.finished === false ? "" : a.letter || "";
      if (!main && !letter) return;
      list.push({
        letter: letter,
        hours: Number(a.hours) || Number(entry.hours) || 3,
        term: String(a.term),
        main: main,
      });
    }
    if (!entry.planned && !(entry.finished === true && !entry.letter))
      add(entry, true);
    (Array.isArray(entry.attempts) ? entry.attempts : []).forEach(function (a) {
      if (
        !list.some(function (x) {
          return x.term === String(a && a.term);
        })
      )
        add(a, false);
    });
    return list.sort(function (a, b) {
      return a.term.localeCompare(b.term);
    });
  }
  // The attempt that decides a course: the latest, except that withdrawing
  // later does not undo a grade.
  function deciding(list) {
    var sorted = list.slice().sort(function (a, b) {
        return a.term.localeCompare(b.term);
      }),
      last = sorted[sorted.length - 1];
    if (last && last.letter === "W")
      for (var i = sorted.length - 1; i >= 0; i--)
        if (sorted[i].letter && sorted[i].letter !== "W") return sorted[i];
    return last;
  }
  // A list of attempts as the entry to save. Everything is spelled out because
  // saves are merged: a field left out would keep its old value.
  function entryFrom(list, base) {
    if (!list.length) return null;
    var main = deciding(list),
      out = {
        letter: main.letter || "",
        hours: Number(main.hours),
        term: String(main.term),
        finished: Boolean(main.letter),
        planned: false,
        needsGrade: false,
        attempts: list
          .filter(function (a) {
            return a !== main && a.letter;
          })
          .map(function (a) {
            return {
              letter: a.letter,
              hours: Number(a.hours),
              term: String(a.term),
            };
          }),
      };
    if (base && base.title) out.title = base.title;
    if (base && base.countsFor) out.countsFor = base.countsFor;
    return out;
  }
  // The entry after recording one attempt: a semester already there is
  // replaced, another one is added.
  function withAttempt(entry, attempt) {
    return entryFrom(
      attempts(entry)
        .filter(function (a) {
          return a.term !== String(attempt.term);
        })
        .concat(attempt),
      entry,
    );
  }
  // The CS plan pages used to file ticked courses as "CS101", beside the
  // transcript's "CS 101". Reads both as one course.
  function oneCodeEach(courses) {
    var out = {};
    Object.keys(courses || {}).forEach(function (raw) {
      if (courseCode(raw) === raw) out[raw] = courses[raw];
    });
    Object.keys(courses || {}).forEach(function (raw) {
      var code = courseCode(raw),
        extra = courses[raw],
        own = out[code];
      if (code === raw || !extra) return;
      if (!own || own.planned) out[code] = extra;
      // Ticked as done beside a W or F: the retake, with its grade missing.
      else if (
        extra.finished === true &&
        !extra.letter &&
        own.letter &&
        !passed(own.letter)
      )
        out[code] = Object.assign({}, own, extra, {
          attempts: attempts(own).map(function (a) {
            return { letter: a.letter, hours: a.hours, term: a.term };
          }),
        });
    });
    return out;
  }
  function attemptIn(entry, term) {
    return (
      attempts(entry).filter(function (a) {
        return a.term === String(term);
      })[0] || null
    );
  }
  // Every graded attempt of every course.
  function transcriptCourses(record) {
    var out = [];
    Object.keys((record && record.courses) || {}).forEach(function (code) {
      attempts(record.courses[code]).forEach(function (a) {
        if (LETTERS.indexOf(a.letter) < 0 || !(a.hours > 0)) return;
        a.code = code;
        a.finished = true;
        out.push(a);
      });
    });
    return out;
  }
  // The attempts a GPA is made of. All of them, unless this student's
  // transcript leaves out the ones that were retaken.
  function gpaCourses(list, repeats) {
    var byCode = {};
    if (repeats === "latest") {
      list.forEach(function (c) {
        (byCode[c.code] || (byCode[c.code] = [])).push(c);
      });
      list = Object.keys(byCode).map(function (code) {
        var graded = byCode[code].filter(function (c) {
          return counts(c);
        });
        return deciding(graded.length ? graded : byCode[code]);
      });
    }
    return list.filter(function (c) {
      return counts(c);
    });
  }
  function totals(list, repeats) {
    var out = { qp: 0, hours: 0, gpa: null };
    gpaCourses(list, repeats).forEach(function (c) {
      out.qp += POINTS[c.letter] * Number(c.hours);
      out.hours += Number(c.hours);
    });
    if (out.hours) out.gpa = out.qp / out.hours;
    return out;
  }
  function counts(c, code) {
    return (
      c &&
      POINTS[c.letter] !== undefined &&
      NO_GPA.indexOf(c.letter) < 0 &&
      Number(c.hours) > 0 &&
      !isPrep(code || c.code)
    );
  }

  /**
   * Cumulative GPA: transcript totals, plus recorded courses from terms after
   * the transcript (and before `current`), plus this semester's points.
   * `skip` lists course codes the semester figures already include.
   */
  function cumulative(record, current, semQP, semHours, skip) {
    record = record || {};
    var t = validTranscript(record.transcript) ? record.transcript : null,
      qp = t ? Number(t.gpa) * Number(t.hours) : 0,
      hours = t ? Number(t.hours) : 0,
      added = [],
      covered = [];
    gpaCourses(
      transcriptCourses(record).filter(function (c) {
        return c.term < current && (skip || []).indexOf(c.code) < 0;
      }),
      record.repeats,
    ).forEach(function (c) {
      if (t && c.term <= t.term) {
        covered.push(c.code);
        return;
      }
      qp += POINTS[c.letter] * c.hours;
      hours += c.hours;
      added.push(c.code);
    });
    qp += semQP || 0;
    hours += semHours || 0;
    return {
      gpa: hours ? qp / hours : null,
      hours: hours,
      qp: qp,
      transcript: t,
      added: added,
      covered: covered,
    };
  }

  // GPA to two decimals, half rounding up as PSU does. toFixed alone shows
  // 3.175 (127 / 40) as 3.17 because the float is 3.17499999...
  function fmtGpa(v, dec) {
    dec = dec === undefined ? 2 : dec;
    var f = Math.pow(10, dec);
    return (Math.round(Number(v) * f + 1e-7) / f).toFixed(dec);
  }

  function withCurrent(record, current, semQP, semHours) {
    return cumulative(record, current, semQP, semHours, []);
  }

  window.ShougAcademicRecord = {
    POINTS: POINTS,
    NO_GPA: NO_GPA,
    fmtGpa: fmtGpa,
    LETTERS: LETTERS,
    termName: termName,
    termForDate: termForDate,
    prevTerm: prevTerm,
    nextTerm: nextTerm,
    recentTerms: recentTerms,
    courseCode: courseCode,
    isPrep: isPrep,
    validTranscript: validTranscript,
    EQUIVALENT: EQUIVALENT,
    passed: passed,
    standsFor: standsFor,
    attempts: attempts,
    attemptIn: attemptIn,
    oneCodeEach: oneCodeEach,
    entryFrom: entryFrom,
    withAttempt: withAttempt,
    gpaCourses: gpaCourses,
    totals: totals,
    transcriptCourses: transcriptCourses,
    counts: counts,
    cumulative: cumulative,
    withCurrent: withCurrent,
  };

  // ── Course overview: private "MY GRADE" row in the info panel ────────────

  var TRACKS =
    "computer-science|software-engineering|cybersecurity|math|other-courses";
  var COURSE_PATH = new RegExp(
    "^/academics/(?:" + TRACKS + ")/(?:english/)?([a-z]+\\d{3})/$",
  );
  var path = location.pathname.replace(/index\.html$/, "");
  var match = path.match(COURSE_PATH);
  var TRACK_PATH = new RegExp(
    "^/academics/(?:(?:" + TRACKS + ")|other-courses/english)/$",
  );
  var trackPage = !match && TRACK_PATH.test(path);
  if (!match && !trackPage) return;

  function isArabic() {
    return (document.documentElement.lang || "").indexOf("ar") === 0;
  }
  function L(en, ar) {
    return isArabic() && ar ? ar : en;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[ch];
    });
  }

  var STYLE = [
    ".agr-row[hidden],.agr-form[hidden]{display:none!important}",
    ".agr-val{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;background:none;border:0;padding:0;font:inherit;color:var(--text-main,#e2d9f3);cursor:pointer;text-align:start}",
    ".agr-val:hover,.agr-val:focus-visible{color:var(--brand-purple,#b829ea);outline:none}",
    ".agr-val .agr-add{color:var(--brand-purple,#b829ea);text-decoration:underline}",
    ".agr-val small{color:var(--text-dim,var(--text-muted,#8b7ea8));font-size:.85em}",
    ".agr-form{display:grid;gap:10px;margin:4px 0 14px;padding:14px;border:1px dashed var(--border-dim,var(--border-main,#2a1f3d));font-family:var(--font-mono,monospace);font-size:12px}",
    ".agr-form label{display:grid;gap:4px;color:var(--text-dim,var(--text-muted,#8b7ea8));font-size:10px;letter-spacing:.12em;text-transform:uppercase}",
    ".agr-form select,.agr-form input{width:100%;box-sizing:border-box;min-height:34px;padding:6px 8px;background:var(--bg-surface,#0a0514);border:1px solid var(--border-dim,var(--border-main,#2a1f3d));color:var(--text-main,#e2d9f3);font:inherit;font-size:13px;letter-spacing:0;text-transform:none}",
    ".agr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:10px}",
    ".agr-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}",
    ".agr-btn{font-family:var(--font-mono,monospace);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:8px 14px;border:1px solid var(--brand-purple,#b829ea);background:var(--brand-purple,#b829ea);color:#fff;cursor:pointer}",
    ".agr-btn.agr-ghost{background:transparent;color:var(--brand-purple,#b829ea)}",
    ".agr-btn[disabled]{opacity:.45;cursor:default}",
    ".agr-note{margin:0;color:var(--text-dim,var(--text-muted,#8b7ea8));font-size:11px;line-height:1.6}",
    ".agr-finished{display:inline-flex;align-items:center;gap:6px;cursor:pointer}",
    ".agr-finished input{accent-color:var(--brand-purple,#b829ea)}",
  ].join("\n");

  function pageCreditHours() {
    var rows = document.querySelectorAll(".meta-row");
    for (var i = 0; i < rows.length; i++) {
      var k = rows[i].querySelector(".meta-key"),
        v = rows[i].querySelector(".meta-val");
      if (k && v && /credit/i.test(k.textContent)) {
        var n = parseInt(v.textContent, 10);
        if (n > 0 && n < 13) return n;
      }
    }
    return 3;
  }

  function init() {
    var meta = document.querySelector(".meta-content");
    if (!meta) return;
    var code = courseCode(match[1]),
      defaultHours = pageCreditHours(),
      current = termForDate();

    var s = document.createElement("style");
    s.id = "agr-style";
    s.textContent = STYLE;
    document.head.appendChild(s);

    var row = document.createElement("div");
    row.className = "meta-row agr-row";
    row.hidden = true;
    row.innerHTML =
      '<span class="meta-key"><label class="agr-finished"><input type="checkbox" data-agr-finished> ' +
      L("FINISHED", "أنهيت المقرر") +
      '</label></span><button type="button" class="meta-val agr-val" aria-expanded="false"></button>';
    var form = document.createElement("div");
    form.className = "agr-form";
    form.hidden = true;
    var before = meta.querySelector(".meta-links-title");
    meta.insertBefore(row, before || null);
    meta.insertBefore(form, before || null);
    var val = row.querySelector(".agr-val");

    var state = { ref: null, record: {}, saving: false, expanded: false };

    function mine() {
      return (state.record.courses || {})[code] || null;
    }
    function renderValue() {
      var c = mine();
      var checkbox = row.querySelector("[data-agr-finished]"),
        graded = c && c.letter && c.finished !== false,
        earlier = attempts(c).filter(function (a) {
          return !a.main;
        });
      if (checkbox) checkbox.checked = !!(c && (graded || c.finished === true));
      val.innerHTML = graded
        ? "<b>" +
          esc(c.letter) +
          "</b><small>" +
          esc(c.hours) +
          " " +
          L("hrs", "ساعات") +
          " · " +
          esc(termName(c.term)) +
          "</small>"
        : '<span class="agr-add">' +
          L("Add final grade", "أضف التقدير النهائي") +
          "</span>" +
          (c && !c.planned && !c.needsGrade && !c.finished && c.term === current
            ? "<small>" + L("Taking now", "قيد الدراسة") + "</small>"
            : "");
      if (earlier.length)
        val.innerHTML +=
          "<small>" +
          L("Other attempts: ", "محاولات أخرى: ") +
          earlier
            .map(function (a) {
              return esc(a.letter + " · " + termName(a.term));
            })
            .join(", ") +
          "</small>";
    }
    function renderForm() {
      var c = mine() || {},
        terms = recentTerms(current, 24),
        term = c.term || current,
        t = validTranscript(state.record.transcript)
          ? state.record.transcript
          : null;
      if (terms.indexOf(term) < 0) terms.push(term);
      form.innerHTML =
        '<p class="agr-note">' +
        L(
          "Mark this course finished, choose the term, and enter the final PSU letter grade to include it in your transcript GPA.",
          "حدد اكتمال المقرر واختر الفصل والتقدير النهائي لإضافته إلى المعدل التراكمي.",
        ) +
        '</p><div class="agr-grid"><label>' +
        L("Grade", "التقدير") +
        '<select data-agr="letter">' +
        LETTERS.map(function (l) {
          return (
            '<option value="' +
            l +
            '"' +
            (c.letter === l ? " selected" : "") +
            ">" +
            l +
            "</option>"
          );
        }).join("") +
        "</select></label><label>" +
        L("Credit hours", "الساعات") +
        '<input data-agr="hours" type="number" min="1" max="12" step="1" value="' +
        esc(c.hours || defaultHours) +
        '"></label></div><label>' +
        L("Semester taken", "الفصل") +
        '<select data-agr="term">' +
        terms
          .map(function (x) {
            return (
              '<option value="' +
              x +
              '"' +
              (x === term ? " selected" : "") +
              ">" +
              esc(termName(x)) +
              "</option>"
            );
          })
          .join("") +
        '</select></label><p class="agr-note" data-agr="note"></p><div class="agr-actions"><button type="button" class="agr-btn" data-agr="save">' +
        L("Save", "حفظ") +
        "</button>" +
        (mine()
          ? '<button type="button" class="agr-btn agr-ghost" data-agr="remove">' +
            L("Remove", "حذف") +
            "</button>"
          : "") +
        '<button type="button" class="agr-btn agr-ghost" data-agr="cancel">' +
        L("Cancel", "إلغاء") +
        "</button></div>";
      var note = form.querySelector('[data-agr="note"]'),
        termSel = form.querySelector('[data-agr="term"]');
      function updateNote() {
        note.textContent =
          t && termSel.value <= t.term
            ? L(
                "Already part of the transcript totals in your calendar (through " +
                  termName(t.term) +
                  "), so it won't be counted twice.",
                "هذا الفصل مشمول في إجمالي السجل الأكاديمي في التقويم، فلن يُحتسب مرتين.",
              )
            : L(
                "Only you can see this. Your calendar uses it for your cumulative GPA.",
                "لا يراه أحد غيرك، ويُستخدم لحساب معدلك التراكمي في التقويم.",
              );
      }
      termSel.addEventListener("change", updateNote);
      updateNote();
      form.querySelector('[data-agr="save"]').addEventListener("click", save);
      form
        .querySelector('[data-agr="cancel"]')
        .addEventListener("click", function () {
          toggle(false);
        });
      var rm = form.querySelector('[data-agr="remove"]');
      if (rm) rm.addEventListener("click", remove);
    }
    function toggle(open) {
      form.hidden = !open;
      val.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) renderForm();
    }
    function write(entry) {
      if (!state.ref || state.saving) return;
      var fb = window.__shoug_fb,
        courses = {};
      courses[code] = entry === null ? fb.firestore.FieldValue.delete() : entry;
      state.saving = true;
      form.querySelectorAll("button").forEach(function (b) {
        b.disabled = true;
      });
      return state.ref
        .set({ academicRecord: { courses: courses } }, { merge: true })
        .then(function () {
          state.saving = false;
          toggle(false);
        })
        .catch(function () {
          state.saving = false;
          form.querySelectorAll("button").forEach(function (b) {
            b.disabled = false;
          });
          form.querySelector('[data-agr="note"]').textContent = L(
            "Could not save. Check your connection and try again.",
            "تعذّر الحفظ. تحقق من اتصالك وحاول مرة أخرى.",
          );
        });
    }
    function save() {
      var hours = Math.round(
        Number(form.querySelector('[data-agr="hours"]').value),
      );
      if (!(hours >= 1 && hours <= 12)) {
        form.querySelector('[data-agr="note"]').textContent = L(
          "Credit hours must be between 1 and 12.",
          "يجب أن تكون الساعات بين 1 و12.",
        );
        return;
      }
      var next = {
          letter: form.querySelector('[data-agr="letter"]').value,
          hours: hours,
          term: form.querySelector('[data-agr="term"]').value,
        },
        prev = mine(),
        // A different grade in a later semester, on a course that may be
        // repeated (C+ or lower), is another attempt. Anything else corrects
        // the one shown.
        retake =
          prev &&
          prev.letter &&
          prev.finished !== false &&
          next.term > prev.term &&
          next.letter !== prev.letter &&
          !(POINTS[prev.letter] > 2.5);
      write(
        withAttempt(
          retake
            ? prev
            : entryFrom(
                attempts(prev).filter(function (a) {
                  return !a.main;
                }),
                prev,
              ),
          next,
        ),
      );
    }
    // Removes the attempt shown; an earlier one takes its place.
    function remove() {
      write(
        entryFrom(
          attempts(mine()).filter(function (a) {
            return !a.main;
          }),
          mine(),
        ),
      );
    }
    val.addEventListener("click", function () {
      toggle(form.hidden);
    });
    row
      .querySelector("[data-agr-finished]")
      .addEventListener("change", function (event) {
        if (event.target.checked) {
          toggle(true);
        } else if (mine()) remove();
      });

    var unsub = null;
    function withFirebase(cb) {
      if (window.__shoug_fb) return cb(window.__shoug_fb);
      window.addEventListener(
        "shoug:fb",
        function () {
          cb(window.__shoug_fb);
        },
        { once: true },
      );
      if (typeof window.__shougLoadFirebaseAuth === "function")
        window.__shougLoadFirebaseAuth(false);
    }
    withFirebase(function (fb) {
      fb.auth().onAuthStateChanged(function (user) {
        if (unsub) unsub();
        unsub = null;
        if (!user) {
          row.hidden = true;
          form.hidden = true;
          return;
        }
        // Grades are private: users/{uid}/private/data (see firebase-auth.js).
        if (!window.ShougPrivate) return;
        window.ShougPrivate.ready(user.uid).then(function (ref) {
          if (fb.auth().currentUser !== user) return;
          state.ref = ref;
          unsub = state.ref.onSnapshot(function (snap) {
            var data = (snap && snap.exists && snap.data()) || {};
            state.record =
              data.academicRecord && typeof data.academicRecord === "object"
                ? data.academicRecord
                : {};
            row.hidden = false;
            renderValue();
          });
        });
      });
    });
  }

  // ── Track pages: a private grade badge on each course row ───────────────

  function initTrack() {
    var rows = Array.prototype.filter.call(
      document.querySelectorAll("a.course-row[href], a.english-card[href]"),
      function (a) {
        return /\/([a-z]+\d{3})\/?$/.test(a.getAttribute("href"));
      },
    );
    if (!rows.length) return;
    var s = document.createElement("style");
    s.textContent =
      ".agr-badge{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:3px 8px;border:1px solid var(--brand-purple,#b829ea);border-radius:999px;color:var(--brand-purple,#b829ea);font:700 11px/1.2 var(--font-mono,monospace);letter-spacing:.04em;white-space:nowrap}" +
      ".agr-badge.agr-now{border-style:dashed;color:var(--text-dim,var(--text-muted,#8b7ea8));border-color:currentColor}" +
      ".course-status-area .agr-badge{margin-inline-end:10px}.english-card .agr-badge{margin-top:12px}" +
      "@media (max-width:560px){.course-status-area:has(.agr-badge){flex-wrap:wrap;row-gap:8px}}";
    document.head.appendChild(s);
    var current = termForDate();
    function paint(record) {
      var courses = (record && record.courses) || {};
      rows.forEach(function (a) {
        var old = a.querySelector(".agr-badge");
        if (old) old.remove();
        var code = courseCode(
            a.getAttribute("href").match(/\/([a-z]+\d{3})\/?$/)[1],
          ),
          c = courses[code],
          from = code;
        // A course taken in place of this one.
        if (!c || c.planned)
          Object.keys(courses).forEach(function (other) {
            if (
              other !== code &&
              courses[other] &&
              !courses[other].planned &&
              standsFor(other, courses[other]) === code
            ) {
              c = courses[other];
              from = other;
            }
          });
        if (!c) return;
        var again = attempts(c).some(function (a) {
            return !a.main;
          }),
          note =
            (from !== code ? " · " + from : "") +
            (again ? " · " + L("repeated course", "مقرر معاد") : "");
        var badge = document.createElement("span");
        if (c.letter && c.finished !== false) {
          badge.className = "agr-badge";
          badge.textContent = c.letter;
          badge.title = L(
            "Your grade (only you can see this)",
            "تقديرك (لا يراه غيرك)",
          );
          badge.title += note;
        } else if (
          !c.letter &&
          !c.planned &&
          c.finished !== true &&
          String(c.term) === current
        ) {
          badge.className = "agr-badge agr-now";
          badge.textContent = L("TAKING", "أدرسه");
          badge.title =
            L("In progress this semester", "قيد الدراسة هذا الفصل") + note;
        } else return;
        var area = a.querySelector(".course-status-area");
        if (area) area.insertBefore(badge, area.firstChild);
        else a.appendChild(badge);
      });
    }
    var unsub = null;
    function withFirebase(cb) {
      if (window.__shoug_fb) return cb(window.__shoug_fb);
      window.addEventListener(
        "shoug:fb",
        function () {
          cb(window.__shoug_fb);
        },
        { once: true },
      );
    }
    withFirebase(function (fb) {
      fb.auth().onAuthStateChanged(function (user) {
        if (unsub) unsub();
        unsub = null;
        if (!user || !window.ShougPrivate) return paint(null);
        window.ShougPrivate.ready(user.uid).then(function (ref) {
          if (fb.auth().currentUser !== user) return;
          unsub = ref.onSnapshot(function (snap) {
            var data = (snap && snap.exists && snap.data()) || {};
            paint(data.academicRecord);
          });
        });
      });
    });
  }

  var start = match ? init : initTrack;
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
})();
