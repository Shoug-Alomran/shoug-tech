/**
 * "Fill from transcript" on every plan grid (/academic-plan-themes/.../grid.html).
 *
 * Reads a transcript with transcript-reader.js, lets the student check the
 * grades, then rebuilds the grid's history from it: passed courses turn green
 * in the semester they were taken, every W or F leaves its marker there,
 * courses still running show as taking now, and everything left moves to the
 * semesters ahead. Nothing changes until the student confirms, and the last
 * fill can be undone.
 *
 * Uses the grid page's own state and helpers (statusMap, assignments,
 * courseIndex, saveState, render...), which are page-level script bindings.
 */
(function () {
  "use strict";
  const AR = window.ShougAcademicRecord;
  const actions = document.querySelector(".page-head .actions");
  if (!AR || !actions || !window.ShougTranscriptReader) return;

  const TEXT = {
    en: {
      button: "Fill from transcript",
      title: "Fill your plan from your transcript",
      sub: "Upload your PSU transcript in Arabic or English, as PDFs, screenshots or photos. Nothing changes until you check it and confirm.",
      choose: "Choose files",
      read: "Read transcript",
      cancel: "Cancel",
      apply: "Organize my plan",
      undo: "Undo",
      done: "Done",
      signIn: "Sign in first, then choose your transcript.",
      pick: "Choose your transcript first.",
      reading: (s, images) =>
        `Reading… ${s} s (${images ? "photos and scans take 1–2 minutes" : "a PDF takes a few seconds"}). Keep this page open.`,
      found: (n, terms) =>
        `Found ${n} courses in ${terms} semesters. Check the grades, then organize your plan.`,
      blanks: (n) =>
        `${n} from past semesters have no grade. Choose it, or they count as not taken.`,
      skipped: (n) => `${n} unreadable rows were left out.`,
      replace:
        "This replaces the semesters you have marked so far. Courses you haven't taken move to the semesters ahead.",
      none: "No courses were found. Try a clearer file.",
      running: "Taking now",
      course: "Course",
      grade: "Grade",
      term: "Semester",
      result: (r) =>
        `${r.passed} passed, ${r.current} being taken now, ${r.failed} F and ${r.dropped} W. ${r.left} required courses are left.`,
      outside: (codes) => `On your transcript but not in this plan: ${codes}.`,
      unlisted: (codes) =>
        `Preparatory courses not on your transcript, left unmarked: ${codes}. Click them if you finished them.`,
      undone: "Your plan is back to how it was.",
      summer: (y) => `Summer ${y}`,
      extra: (n) => `Extra Semester ${n}`,
      prep: (n) => `Prep ${n === 3 ? "3rd" : `${n}th`}`,
      gap: "Semester off",
    },
    ar: {
      button: "تعبئة من السجل الأكاديمي",
      title: "عبّئ خطتك من سجلك الأكاديمي",
      sub: "ارفع سجلك الأكاديمي بالعربية أو الإنجليزية، ملفات PDF أو صورًا. لن يتغير شيء حتى تراجعه وتؤكد.",
      choose: "اختر الملفات",
      read: "اقرأ السجل",
      cancel: "إلغاء",
      apply: "نظّم خطتي",
      undo: "تراجع",
      done: "تم",
      signIn: "سجّل الدخول أولًا، ثم اختر سجلك.",
      pick: "اختر سجلك الأكاديمي أولًا.",
      reading: (s, images) =>
        `جارٍ القراءة… ${s} ث (${images ? "الصور تستغرق دقيقة إلى دقيقتين" : "ملف PDF يستغرق ثوانٍ"}). أبقِ الصفحة مفتوحة.`,
      found: (n, terms) =>
        `عدد المقررات: ${n}، وعدد الفصول: ${terms}. راجع التقديرات ثم نظّم خطتك.`,
      blanks: (n) =>
        `مقررات من فصول سابقة بلا تقدير: ${n}. اختر التقدير، وإلا ستُحسب غير مدروسة.`,
      skipped: (n) => `صفوف لم تُقرأ: ${n}.`,
      replace:
        "سيحل هذا محل الفصول التي حددتها سابقًا، وتنتقل المقررات المتبقية إلى الفصول القادمة.",
      none: "لم نجد أي مقررات. جرّب ملفًا أوضح.",
      running: "قيد الدراسة",
      course: "المقرر",
      grade: "التقدير",
      term: "الفصل",
      result: (r) =>
        `ناجح: ${r.passed}، قيد الدراسة: ${r.current}، رسوب (F): ${r.failed}، انسحاب (W): ${r.dropped}. المقررات الإلزامية المتبقية: ${r.left}.`,
      outside: (codes) => `في سجلك وليست في هذه الخطة: ${codes}.`,
      unlisted: (codes) =>
        `مقررات تحضيرية ليست في سجلك وبقيت دون تحديد: ${codes}. اضغط عليها إن كنت قد أنهيتها.`,
      undone: "عادت خطتك كما كانت.",
      summer: (y) => `صيفي ${y}`,
      extra: (n) => `فصل إضافي ${n}`,
      prep: (n) => `تحضيري ${["ثالث", "رابع", "خامس", "سادس"][n - 3] || n}`,
      gap: "فصل بدون دراسة",
    },
  };
  const T = () => TEXT[lang === "ar" ? "ar" : "en"];
  const DROPPED = ["W"];
  const FAILED = ["F", "DN", "NF"]; // NP is a pass without a grade
  const MAX_TERM_HOURS = 23; // the most PSU lets anyone register
  const USUAL_MAX = 18; // the most placed in one semester ahead

  /* ---------- Rebuilding the plan ---------- */

  const isSummer = (code) => code.charAt(2) === "3";
  const year = (code) => 2000 + Number(code.slice(0, 2));
  /** Regular semesters skipped between two regular term codes. */
  const skippedBetween = (a, b) =>
    year(b) * 2 + Number(b[2]) - (year(a) * 2 + Number(a[2])) - 1;

  /** Gives every transcript semester a row in the grid, in order. */
  function layOutTerms(codes, isPrepTerm) {
    const regular = codes.filter((c) => !isSummer(c));
    const prep = regular.filter(isPrepTerm);
    const major = regular.filter((c) => !isPrepTerm(c));
    // One preparatory semester before the major means Prep 2nd was enough.
    const prepIds =
      prep.length === 1 && major.length ? ["prep2"] : ["prep1", "prep2"];
    const majorIds = ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"];
    const made = [];
    const at = {};
    let order = BASE_TERMS.find((x) => x.id === prepIds[0]).order - 1;
    if (!prep.length) order = 0;
    let last = null;
    let extras = 0;
    let prepCount = prepIds.length === 1 ? 1 : 0;
    const add = (fields) => {
      order = Math.round((order + 0.05) * 100) / 100;
      const term = {
        id: `transcript-${Date.now()}-${made.length}`,
        order,
        ...fields,
      };
      made.push(term);
      return term.id;
    };
    codes.forEach((code) => {
      if (isSummer(code)) {
        const y = year(code) + 1;
        at[code] = add({
          labelAr: TEXT.ar.summer(y),
          labelEn: TEXT.en.summer(y),
          isSummer: true,
        });
        return;
      }
      for (
        let n = last ? Math.min(4, skippedBetween(last, code)) : 0;
        n > 0;
        n--
      )
        add({ labelAr: TEXT.ar.gap, labelEn: TEXT.en.gap, isGap: true });
      last = code;
      const inPrep = isPrepTerm(code);
      if (inPrep) prepCount++;
      const id = (inPrep ? prepIds : majorIds).shift();
      if (id) {
        at[code] = id;
        order = BASE_TERMS.find((x) => x.id === id).order;
      } else if (inPrep) {
        at[code] = add({
          labelAr: TEXT.ar.prep(prepCount),
          labelEn: TEXT.en.prep(prepCount),
          isExtra: true,
        });
      } else {
        extras++;
        at[code] = add({
          labelAr: TEXT.ar.extra(extras),
          labelEn: TEXT.en.extra(extras),
          isExtra: true,
        });
      }
    });
    return { at, made, lastOrder: order, hasPrep: !!prep.length, regular };
  }

  // Courses the student said were taken in place of one in the plan.
  let recorded = {};
  function organize(rows) {
    const map = courseIndex();
    const byCode = {};
    Object.keys(map).forEach((c) => (byCode[AR.courseCode(c)] = c));
    const planCode = (code) =>
      byCode[code] || byCode[AR.standsFor(code, recorded[code])] || null;
    const basePrep = new Set(
      BASE_TERMS.filter((x) => x.isPrep).map((x) => x.id),
    );
    const codes = [...new Set(rows.map((r) => r.term))].sort();
    const newest = codes[codes.length - 1];
    const prepRow = (r) =>
      AR.isPrep(r.code) || basePrep.has((map[planCode(r.code)] || {}).term);
    let majorStarted = false;
    const prepTerms = new Set();
    codes
      .filter((c) => !isSummer(c))
      .forEach((c) => {
        // Until the major starts, any preparatory course makes it a
        // preparatory semester: the PYP mixes in university courses (ARAB 101,
        // ENG 101, PSY 101...), so prep courses can be half or fewer of a term.
        const inTerm = rows.filter((r) => r.term === c);
        if (!majorStarted && inTerm.some(prepRow)) prepTerms.add(c);
        else majorStarted = true;
      });
    const layout = layOutTerms(codes, (c) => prepTerms.has(c));

    const before = { statusMap, assignments, extraTerms, withdrawals };
    const attempts = {};
    const outside = new Set();
    rows.forEach((r) => {
      const code = planCode(r.code);
      if (code) (attempts[code] = attempts[code] || []).push(r);
      else if (r.letter) outside.add(r.code);
    });

    const status = {};
    const place = {};
    const ghosts = [];
    const count = { passed: 0, current: 0, failed: 0, dropped: 0, left: 0 };
    Object.keys(map).forEach((code) => {
      const course = map[code];
      const list = (attempts[code] || []).sort(
        (a, b) =>
          a.term.localeCompare(b.term) ||
          AR.passed(a.letter) - AR.passed(b.letter),
      );
      let passed = null;
      let running = null;
      list.forEach((r) => {
        const grade = DROPPED.includes(r.letter)
          ? "W"
          : FAILED.includes(r.letter)
            ? "F"
            : "";
        if (grade) {
          // The latest grade decides: failing a repeat undoes the earlier pass.
          if (grade === "F") passed = null;
          count[grade === "W" ? "dropped" : "failed"]++;
          const old = before.withdrawals.find(
            (w) => w.code === code && (w.grade || "W") === grade,
          );
          ghosts.push({
            id: `w-${Date.now()}-${ghosts.length}`,
            code,
            grade,
            termId: layout.at[r.term],
            hours: billedHours(course) || r.hours,
            nameAr: course.name || code,
            nameEn: course.nameEn || course.name || code,
            prevStatus: "not-taken",
            refund: (old && old.refund) || 0,
            refundSet: !!(old && old.refundSet),
            moves: [],
            createdTerms: [],
            together: [],
            at: Date.now(),
          });
        } else if (r.letter) passed = r;
        else if (r.term === newest) running = r;
      });
      ghosts.forEach((w) => {
        if (w.code === code && passed) w.prevStatus = "completed";
      });
      // Every code is written out: the cloud copy is merged key by key, so a
      // missing one would keep its old value.
      status[code] = passed ? "completed" : running ? "current" : "not-taken";
      if (passed || running) {
        place[code] = layout.at[(passed || running).term];
        count[passed ? "passed" : "current"]++;
      }
    });

    // Registered for next semester in the schedule planner, so not on the
    // transcript yet. Kept only if it all still fits in one semester.
    const hoursOf = (list) =>
      list.reduce((sum, code) => sum + billedHours(map[code]), 0);
    const registered = Object.keys(map).filter(
      (code) => !attempts[code] && before.statusMap[code] === "current",
    );
    const running = Object.keys(map).filter((c) => status[c] === "current");
    const keep = hoursOf(registered.concat(running)) <= MAX_TERM_HOURS;

    // A preparatory course that was skipped or dropped for good, though a
    // course needing it was passed, was waived by a placement test.
    const exams = {};
    Object.keys(map).forEach((code) => (exams[code] = !!examMap[code]));
    for (let changed = true; changed; ) {
      changed = false;
      Object.keys(map).forEach((code) => {
        if (status[code] !== "completed" && !exams[code]) return;
        (map[code].prereqs || []).forEach((p) => {
          const pre = map[p];
          if (!pre || !pre.examEligible || status[p] !== "not-taken") return;
          if (exams[p]) return;
          exams[p] = changed = true;
        });
      });
    }

    const oldTerms = allTerms();
    const future = (id) => {
      const term = oldTerms.find((x) => x.id === id);
      return term && term.order > layout.lastOrder ? term : null;
    };
    statusMap = status;
    examMap = exams;
    withdrawals = ghosts;
    togetherPairs = [];
    extraTerms = layout.made.concat(
      before.extraTerms.filter((x) => x.order > layout.lastOrder),
    );
    gradState = { ...gradState, dropPYP: !layout.hasPrep };
    if (layout.regular.length) {
      const first = layout.regular[0];
      const startId = layout.at[first];
      gradState.startTerm = startId;
      if (layout.hasPrep) delete gradState.pypPrevStartTerm;
      else gradState.pypPrevStartTerm = "prep1";
      // The real season of the first semester, even when it doesn't match
      // its row (one prep semester, or a spring start). Spring is labelled by
      // its Gregorian year: 20232 is Spring 2024.
      gradState.startSemester = first[2] === "2" ? "spring" : "fall";
      gradState.startYear = year(first) + (first[2] === "2" ? 1 : 0);
    }

    // Courses not taken: later than the transcript, after their prerequisites.
    const waiting = [];
    const unlisted = [];
    assignments = {};
    Object.keys(map).forEach((code) => {
      const c = map[code];
      if (place[code]) assignments[code] = place[code];
      else if (keep && registered.includes(code)) {
        statusMap[code] = "current";
        count.current++;
        assignments[code] = nextTermFor(c, layout.lastOrder, [], false).id;
      } else if (exams[code])
        // Beside its crossed-out card when it was dropped, not a semester away.
        assignments[code] = attempts[code]
          ? layout.at[attempts[code][attempts[code].length - 1].term]
          : defaultLocation(c);
      else if (!c.term)
        assignments[code] = future(before.assignments[code])
          ? before.assignments[code]
          : defaultLocation(c);
      else if (basePrep.has(c.term) && majorStarted && !attempts[code]) {
        // Dropped ones are still to be taken. The preparatory year is over once the major starts. One of its
        // courses missing from the transcript keeps its place and its mark.
        assignments[code] = c.term;
        if (before.statusMap[code] === "completed")
          statusMap[code] = "completed";
        // Placement-test courses (English, computer) never taken by someone
        // already in the major were waived by the test.
        else if (c.examEligible) exams[code] = true;
        else if (layout.hasPrep) unlisted.push(code);
      } else {
        assignments[code] = "pool";
        waiting.push(c);
        count.left++;
      }
    });
    gradState.prepNotTaken = unlisted;
    const orderOf = (code) => {
      const term = termById(assignments[code]);
      return term ? term.order : -Infinity;
    };
    const defaultOrder = (c) =>
      (future(before.assignments[c.code]) || termById(c.term)).order;
    waiting.sort((a, b) => defaultOrder(a) - defaultOrder(b));
    while (waiting.length) {
      const pending = new Set(waiting.map((c) => c.code));
      const i = Math.max(
        0,
        waiting.findIndex(
          (c) => !(c.prereqs || []).some((p) => pending.has(p)),
        ),
      );
      const c = waiting.splice(i, 1)[0];
      const after = Math.max(
        layout.lastOrder,
        ...(c.prereqs || [])
          .filter((p) => map[p] && !isCourseDone(map[p]))
          .map(orderOf),
      );
      const load = (term) =>
        Object.keys(map).reduce(
          (sum, code) =>
            assignments[code] === term.id ? sum + billedHours(map[code]) : sum,
          0,
        );
      const open = allTerms().filter(
        (term) =>
          term.order >= defaultOrder(c) &&
          usableAfter(c, term, after, true) &&
          (!load(term) || load(term) + billedHours(c) <= USUAL_MAX),
      );
      const ready = open.find(
        (term) =>
          !c.minHours ||
          standingHoursBefore(term.order, map, allTerms()) >= c.minHours,
      );
      const all = allTerms();
      assignments[c.code] = (
        ready ||
        open[open.length - 1] ||
        nextTermFor(c, all[all.length - 1].order, [], false)
      ).id;
    }
    // Taken beside its prerequisite: the university allowed it.
    Object.keys(map).forEach((code) => {
      if (statusMap[code] !== "current") return;
      (map[code].prereqs || []).forEach((p) => {
        if (statusMap[p] === "current")
          togetherPairs.push({ pre: p, dep: code });
      });
    });
    selectedMoveCode = null;
    expandedCodes.clear();
    saveState();
    renderStaticText();
    render();
    return { ...count, outside: [...outside].sort(), unlisted };
  }

  function snapshot() {
    return JSON.parse(
      JSON.stringify({
        statusMap,
        assignments,
        extraTerms,
        customCourses,
        examMap,
        withdrawals,
        togetherPairs,
        tuition,
        gradState,
      }),
    );
  }
  function restore(saved) {
    // Written out in full, or the merged cloud copy would keep the new marks.
    Object.keys(courseIndex()).forEach((code) => {
      saved.statusMap[code] = saved.statusMap[code] || "not-taken";
      saved.examMap[code] = !!saved.examMap[code];
    });
    if (!("dropPYP" in saved.gradState)) saved.gradState.dropPYP = false;
    applySavedState(saved);
    saveState();
    renderStaticText();
    render();
  }

  /* ---------- Dialog ---------- */

  const style = document.createElement("style");
  style.textContent = `
    #transcriptPanel input[type="file"] { width: 100%; margin: 14px 0 4px; font: inherit; color: var(--text); }
    #transcriptPanel .tp-status { margin: 12px 0; font-size: 13px; line-height: 1.6; color: var(--text); }
    #transcriptPanel .tp-status:empty { display: none; }
    #transcriptPanel .tp-rows { max-height: 44vh; overflow: auto; border: 1px solid var(--border); border-radius: 10px; }
    #transcriptPanel .tp-rows[hidden] { display: none; }
    #transcriptPanel table { width: 100%; border-collapse: collapse; font-size: 13px; }
    #transcriptPanel th, #transcriptPanel td { padding: 7px 10px; text-align: start; border-bottom: 1px solid var(--border); }
    #transcriptPanel th { position: sticky; top: 0; background: var(--panel); color: var(--muted); font-weight: 600; }
    #transcriptPanel td:first-child { font-weight: 700; unicode-bidi: plaintext; }
    #transcriptPanel select { min-height: 30px; font: inherit; color: var(--text); background: var(--panel); border: 1px solid var(--border); border-radius: 6px; }
    #transcriptPanel tr.tp-pass td:first-child { box-shadow: inset 4px 0 var(--completed-bg); }
    #transcriptPanel tr.tp-fail td:first-child { box-shadow: inset 4px 0 var(--not-taken-bg); }
    #transcriptPanel tr.tp-drop td:first-child { box-shadow: inset 4px 0 var(--muted); }
    #transcriptPanel tr.tp-now td:first-child { box-shadow: inset 4px 0 var(--current-border); }
    #transcriptPanel tr.tp-blank td { background: color-mix(in srgb, var(--critical-accent) 18%, transparent); }
    #transcriptPanel .summer-actions { gap: 8px; margin-top: 14px; }
    #transcriptPanel .summer-actions [hidden] { display: none; }
    #transcriptPanel .tp-main { background: var(--completed-bg); border-color: var(--completed-border); color: var(--completed-text); font-weight: 700; }
    #transcriptPanel button:disabled { opacity: .5; cursor: default; }`;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.type = "button";
  button.id = "transcriptBtn";
  actions.insertBefore(button, document.getElementById("cloudBtn"));
  const overlay = document.createElement("div");
  overlay.className = "compare-overlay";
  const panel = document.createElement("div");
  panel.className = "walk-panel summer-panel";
  panel.id = "transcriptPanel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", "tpTitle");
  panel.innerHTML = `
    <div class="compare-header"><h2 id="tpTitle"></h2>
      <button class="compare-close" type="button" data-tp="close" aria-label="Close">×</button></div>
    <div class="sub" data-tp="sub"></div>
    <input type="file" multiple data-tp="file" accept="application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif">
    <div class="tp-status" data-tp="status" role="status"></div>
    <div class="tp-rows" data-tp="rows" tabindex="0" hidden></div>
    <div class="summer-actions">
      <button type="button" data-tp="cancel"></button>
      <button type="button" data-tp="undo" hidden></button>
      <button type="button" class="tp-main" data-tp="read"></button>
      <button type="button" class="tp-main" data-tp="apply" hidden></button>
    </div>`;
  document.body.append(overlay, panel);
  const $ = (name) => panel.querySelector(`[data-tp="${name}"]`);

  let rows = [];
  let saved = null; // the plan as it was before the last fill
  let finished = false;
  let reading = 0; // changes when a read is no longer wanted

  function labels() {
    const s = T();
    button.textContent = s.button;
    panel.querySelector("#tpTitle").textContent = s.title;
    $("sub").textContent = s.sub;
    $("file").setAttribute("aria-label", s.choose);
    $("read").textContent = s.read;
    $("apply").textContent = s.apply;
    $("undo").textContent = s.undo;
    $("cancel").textContent = finished ? s.done : s.cancel;
  }
  function show(step) {
    $("file").hidden = step !== "choose";
    $("read").hidden = step !== "choose";
    $("rows").hidden = step !== "check";
    $("apply").hidden = step !== "check";
    $("undo").hidden = step !== "done";
    finished = step === "done";
    labels();
  }
  function toggle(open) {
    overlay.classList.toggle("open", open);
    panel.classList.toggle("open", open);
    if (!open) {
      reading++;
      button.focus();
      return;
    }
    rows = [];
    $("file").value = "";
    $("read").disabled = false;
    $("status").textContent = "";
    show("choose");
    $("file").focus();
  }

  const newestTerm = () => rows.reduce((t, r) => (r.term > t ? r.term : t), "");
  const isBlank = (r) => !r.letter && r.term !== newestTerm();
  function rowClass(r) {
    if (isBlank(r)) return "tp-blank";
    if (!r.letter) return "tp-now";
    if (r.letter === "W") return "tp-drop";
    return FAILED.includes(r.letter) ? "tp-fail" : "tp-pass";
  }
  function renderRows() {
    const s = T();
    const table = document.createElement("table");
    const head = table.createTHead().insertRow();
    [s.course, s.term, s.grade].forEach((text) => {
      const th = document.createElement("th");
      th.textContent = text;
      head.appendChild(th);
    });
    const body = table.createTBody();
    rows.forEach((r) => {
      const tr = body.insertRow();
      tr.className = rowClass(r);
      tr.insertCell().textContent = r.code;
      tr.insertCell().textContent = termText(r.term);
      const select = document.createElement("select");
      select.dir = "ltr"; // "B+", not "+B", on the Arabic page
      select.setAttribute("aria-label", `${s.grade} ${r.code}`);
      const blank = new Option(isBlank(r) ? "—" : s.running, "");
      select.add(blank);
      AR.LETTERS.forEach((l) => select.add(new Option(l, l)));
      select.value = r.letter;
      select.addEventListener("change", () => {
        r.letter = select.value;
        tr.className = rowClass(r);
      });
      tr.insertCell().appendChild(select);
    });
    $("rows").replaceChildren(table);
  }
  function termText(code) {
    if (lang !== "ar") return AR.termName(code);
    const y = year(code);
    return code[2] === "3"
      ? TEXT.ar.summer(y + 1)
      : `الفصل ${code[2] === "1" ? "الأول" : "الثاني"} ${y}/${y + 1}`;
  }

  $("read").addEventListener("click", () => {
    const s = T();
    const files = [...$("file").files];
    if (!files.length) {
      $("status").textContent = s.pick;
      return;
    }
    if (!cloudUser) {
      $("status").textContent = s.signIn;
      withFirebase(() => {
        if (!cloudUser && typeof window.__shougOpenAuthModal === "function")
          window.__shougOpenAuthModal();
      });
      return;
    }
    const mine = ++reading;
    $("read").disabled = true;
    if (window.ShougPrivate)
      window.ShougPrivate.ready(cloudUser.uid)
        .then((ref) => ref.get())
        .then((snap) => {
          const record = (snap.exists && snap.data().academicRecord) || {};
          recorded = record.courses || {};
        })
        .catch(() => {}); // only the courses linked by hand are missed
    window.ShougTranscriptReader.read(files, cloudUser, (seconds, images) => {
      if (mine === reading)
        $("status").textContent = T().reading(seconds, images);
    })
      .then((result) => {
        if (mine !== reading) return;
        rows = result.rows.filter((r) => /^\d{2}[123]$/.test(r.term));
        if (!rows.length) throw Error(T().none);
        const blanks = rows.filter(isBlank).length;
        $("status").textContent = [
          T().found(rows.length, new Set(rows.map((r) => r.term)).size),
          blanks ? T().blanks(blanks) : "",
          result.skipped ? T().skipped(result.skipped) : "",
          ...result.failed,
          T().replace,
        ]
          .filter(Boolean)
          .join(" ");
        renderRows();
        show("check");
      })
      .catch((error) => {
        if (mine === reading)
          $("status").textContent = error.message || T().none;
      })
      .finally(() => {
        if (mine === reading) $("read").disabled = false;
      });
  });
  $("apply").addEventListener("click", () => {
    saved = snapshot();
    const result = organize(rows);
    $("status").textContent =
      T().result(result) +
      (result.outside.length
        ? " " + T().outside(result.outside.join(", "))
        : "");
    if (result.unlisted.length)
      $("status").textContent += " " + T().unlisted(result.unlisted.join(", "));
    show("done");
    $("cancel").focus();
  });
  $("undo").addEventListener("click", () => {
    if (saved) restore(saved);
    saved = null;
    toggle(false);
    toast(T().undone);
  });
  button.addEventListener("click", () => toggle(true));
  overlay.addEventListener("click", () => toggle(false));
  ["close", "cancel"].forEach((name) =>
    $(name).addEventListener("click", () => toggle(false)),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("open")) toggle(false);
  });
  document.getElementById("langBtn").addEventListener("click", labels);
  labels();

  window.ShougPlanTranscript = { organize, snapshot, restore };
})();
