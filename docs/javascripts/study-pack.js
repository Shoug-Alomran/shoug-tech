/**
 * Study pack builder.
 *
 * Reads COURSE_PAGES (javascripts/course-manifest.js) and compiles one course's
 * material into a checklist grouped by section. Everything is derived from the
 * manifest the rest of the site already uses, so a pack can never list a page
 * that does not exist.
 *
 * Ticks are kept in this browser per course. Pages already marked Done on the
 * site (the signed-in account's cached progress) start ticked.
 */
(function () {
  "use strict";

  var SECTION_ORDER = [
    "slides",
    "slides-with-notes",
    "slide-breakdowns",
    "annotated-slides",
    "video-explanations",
    "extra-resources",
    "study-material",
    "worksheets",
    "exams",
    "syllabus",
  ];
  var SECTION_LABELS = {
    "slide-breakdowns": ["Slide breakdowns", "شرح الشرائح"],
    slides: ["Slide decks", "الشرائح"],
    "slides-with-notes": ["Slides with notes", "شرائح مع ملاحظات"],
    "annotated-slides": ["Annotated slides", "الشرائح المشروحة"],
    "video-explanations": ["Video explanations", "شروحات الفيديو"],
    "extra-resources": ["Study material", "مواد المذاكرة"],
    "study-material": ["Study material", "مواد المذاكرة"],
    worksheets: ["Worksheets", "أوراق العمل"],
    exams: ["Practice exams", "اختبارات تدريبية"],
    syllabus: ["Syllabus", "الخطة الدراسية"],
  };
  var TRACK_LABELS = {
    "software-engineering": ["Software Engineering", "هندسة البرمجيات"],
    "computer-science": ["Computer Science", "علوم الحاسب"],
    cybersecurity: ["Cybersecurity", "الأمن السيبراني"],
    "information-system": ["Information Systems", "نظم المعلومات"],
    math: ["Math", "الرياضيات"],
    business: ["Business", "إدارة الأعمال"],
    humanities: ["Humanities", "العلوم الإنسانية"],
  };
  var TEXT = {
    choose: ["Choose a course to build its pack.", "اختر مادة لبناء حزمتها."],
    nothing: [
      "Nothing indexed for this course yet.",
      "لا توجد صفحات لهذه المادة بعد.",
    ],
    unavailable: ["Course index unavailable.", "فهرس المواد غير متاح."],
    select: ["Select a course…", "اختر مادة…"],
    done: ["done", "منجز"],
    allDone: ["All done. Nice work.", "أنجزت كل شيء. عمل رائع."],
    allHidden: ["Everything shown here is done.", "كل ما هنا منجز."],
    onSite: ["Marked done on the site", "مُعلَّم كمنجز في الموقع"],
    resetAsk: [
      "Clear the ticks you added for this course?",
      "مسح العلامات التي أضفتها لهذه المادة؟",
    ],
    items: ["items", "عنصر"],
  };

  var select, output, meta, printBtn, filters, progress, hideDone, resetBtn;
  var current = "";
  var off = {}; // sections switched off, per course

  function ar() {
    return (
      document.documentElement.lang.indexOf("ar") === 0 ||
      document.body.classList.contains("shoug-arabic")
    );
  }
  function t(pair) {
    return pair[ar() ? 1 : 0];
  }

  function courses() {
    if (typeof COURSE_PAGES === "undefined") return [];
    var seen = {};
    COURSE_PAGES.forEach(function (p) {
      if (!p.course) return;
      if (!seen[p.course]) {
        seen[p.course] = {
          code: p.course,
          track: p.track,
          title: p.courseTitle || p.course.toUpperCase(),
          count: 0,
        };
      }
      seen[p.course].count++;
    });
    return Object.keys(seen)
      .sort()
      .map(function (k) {
        return seen[k];
      });
  }

  function pagesFor(code) {
    return COURSE_PAGES.filter(function (p) {
      return p.course === code;
    });
  }

  function sectionRank(s) {
    var i = SECTION_ORDER.indexOf(s);
    return i === -1 ? SECTION_ORDER.length : i;
  }

  /* Titles arrive as "SE322 | Chapter 4 Architecture Patterns"; the course
       code is already the heading, so drop the repeated prefix. */
  function cleanTitle(title, code) {
    var s = String(title || "").trim();
    var prefix = code.toUpperCase();
    if (s.toUpperCase().indexOf(prefix) === 0) {
      s = s.slice(prefix.length).replace(/^\s*[|/·—-]+\s*/, "");
    }
    return s || title;
  }

  // ── Saved ticks ────────────────────────────────────────────────────────────
  function storeKey(code) {
    return "shoug-study-pack-" + code;
  }
  function readTicks(code) {
    try {
      return JSON.parse(localStorage.getItem(storeKey(code))) || {};
    } catch (e) {
      return {};
    }
  }
  function writeTicks(code, ticks) {
    try {
      localStorage.setItem(storeKey(code), JSON.stringify(ticks));
    } catch (e) {}
  }

  // Pages the signed-in account marked Done, from firebase-auth.js's cache
  // ("shoug-progress-<uid>", keyed by the URL with "/" turned into "|").
  function doneOnSite() {
    var done = {};
    try {
      var best = null;
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key.indexOf("shoug-progress-") !== 0) continue;
        var cache = JSON.parse(localStorage.getItem(key));
        if (cache && (!best || (cache.syncedAt || 0) > (best.syncedAt || 0)))
          best = cache;
      }
      var pages = (best && best.pages) || {};
      Object.keys(pages).forEach(function (slug) {
        if (pages[slug] && pages[slug].completed) done[slug] = true;
      });
    } catch (e) {}
    return done;
  }
  function slugOf(url) {
    return url.replace(/\//g, "|").replace(/^\||\|$/g, "");
  }

  // ── Rendering ──────────────────────────────────────────────────────────────
  function empty(msg) {
    output.innerHTML = "";
    var p = document.createElement("p");
    p.className = "pack-empty";
    p.textContent = msg;
    output.appendChild(p);
  }

  function setEnabled(on) {
    printBtn.disabled = !on;
    hideDone.disabled = !on;
    resetBtn.disabled = !on;
  }

  function updateProgress() {
    var rows = output.querySelectorAll(".pack-row");
    var shown = 0,
      done = 0;
    rows.forEach(function (row) {
      if (row.closest(".pack-section").hidden) return;
      shown++;
      if (row.classList.contains("is-done")) done++;
    });
    output.querySelectorAll(".pack-section").forEach(function (sec) {
      var all = sec.querySelectorAll(".pack-row").length;
      var got = sec.querySelectorAll(".pack-row.is-done").length;
      sec.querySelector(".pack-count").textContent = got + " / " + all;
    });
    var pct = shown ? Math.round((done / shown) * 100) : 0;
    progress.hidden = !shown;
    progress.querySelector(".pack-progress-fill").style.width = pct + "%";
    progress.querySelector(".pack-progress-text").textContent =
      done + " / " + shown + " " + t(TEXT.done) + " · " + pct + "%";
    var note = output.querySelector(".pack-all-done");
    var visibleRows =
      shown - (output.classList.contains("hide-done") ? done : 0);
    note.hidden = !(shown && (done === shown || visibleRows === 0));
    note.textContent = done === shown ? t(TEXT.allDone) : t(TEXT.allHidden);
    meta.textContent =
      current.toUpperCase() +
      " · " +
      done +
      " / " +
      shown +
      " " +
      t(TEXT.done) +
      " · shoug-tech.com";
  }

  function renderFilters(groups, sections) {
    filters.innerHTML = "";
    var skip = off[current] || {};
    sections.forEach(function (s) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "pack-chip";
      chip.setAttribute("aria-pressed", skip[s] ? "false" : "true");
      chip.textContent =
        t(SECTION_LABELS[s] || [s, s]) + " (" + groups[s].length + ")";
      chip.addEventListener("click", function () {
        var now = chip.getAttribute("aria-pressed") !== "true";
        chip.setAttribute("aria-pressed", now ? "true" : "false");
        (off[current] = off[current] || {})[s] = !now;
        var sec = output.querySelector('[data-section="' + s + '"]');
        if (sec) sec.hidden = !now;
        updateProgress();
      });
      filters.appendChild(chip);
    });
    filters.hidden = sections.length < 2;
  }

  function build(code) {
    current = code;
    output.innerHTML = "";
    meta.textContent = "";
    filters.innerHTML = "";
    filters.hidden = true;
    progress.hidden = true;

    if (!code) {
      empty(t(TEXT.choose));
      setEnabled(false);
      return;
    }

    var pages = pagesFor(code);
    if (!pages.length) {
      empty(t(TEXT.nothing));
      setEnabled(false);
      return;
    }

    var groups = {};
    pages.forEach(function (p) {
      var s = p.section || "other";
      (groups[s] = groups[s] || []).push(p);
    });
    var sections = Object.keys(groups).sort(function (a, b) {
      return sectionRank(a) - sectionRank(b) || a.localeCompare(b);
    });

    var ticks = readTicks(code);
    var site = doneOnSite();
    var skip = off[code] || {};
    var frag = document.createDocumentFragment();

    sections.forEach(function (s) {
      var wrap = document.createElement("section");
      wrap.className = "pack-section";
      wrap.setAttribute("data-section", s);
      wrap.hidden = !!skip[s];

      var h2 = document.createElement("h2");
      h2.textContent = t(SECTION_LABELS[s] || [s, s]) + " ";
      var count = document.createElement("span");
      count.className = "pack-count";
      h2.appendChild(count);
      wrap.appendChild(h2);

      groups[s]
        .sort(function (a, b) {
          return a.url.localeCompare(b.url, undefined, { numeric: true });
        })
        .forEach(function (p) {
          var row = document.createElement("label");
          row.className = "pack-row";
          var onSite = !!site[slugOf(p.url)];
          var box = document.createElement("input");
          box.type = "checkbox";
          box.className = "pack-box";
          box.checked = onSite || !!ticks[p.url];
          if (onSite) {
            box.disabled = true;
            row.title = t(TEXT.onSite);
            row.classList.add("on-site");
          }
          row.classList.toggle("is-done", box.checked);
          box.addEventListener("change", function () {
            var saved = readTicks(code);
            if (box.checked) saved[p.url] = 1;
            else delete saved[p.url];
            writeTicks(code, saved);
            row.classList.toggle("is-done", box.checked);
            updateProgress();
          });

          var a = document.createElement("a");
          a.href = p.url;
          a.textContent = cleanTitle(p.title, code);

          row.appendChild(box);
          row.appendChild(a);
          wrap.appendChild(row);
        });

      frag.appendChild(wrap);
    });

    var note = document.createElement("p");
    note.className = "pack-empty pack-all-done";
    note.hidden = true;
    frag.appendChild(note);

    output.appendChild(frag);
    renderFilters(groups, sections);
    setEnabled(true);
    updateProgress();

    // Keep the chosen course in the URL so a pack can be linked or reopened.
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("course", code);
      history.replaceState(null, "", url);
    } catch (e) {
      /* history is unavailable in some embedded contexts */
    }
  }

  function fillSelect(list) {
    var keep = select.value;
    select.innerHTML = "";
    var first = document.createElement("option");
    first.value = "";
    first.textContent = t(TEXT.select);
    select.appendChild(first);
    var byTrack = {};
    list.forEach(function (c) {
      (byTrack[c.track] = byTrack[c.track] || []).push(c);
    });
    Object.keys(byTrack)
      .sort(function (a, b) {
        var order = Object.keys(TRACK_LABELS);
        return order.indexOf(a) - order.indexOf(b);
      })
      .forEach(function (track) {
        var group = document.createElement("optgroup");
        group.label = t(TRACK_LABELS[track] || [track, track]);
        byTrack[track].forEach(function (c) {
          var opt = document.createElement("option");
          opt.value = c.code;
          var name = c.title.split("//").slice(1).join("//").trim();
          opt.textContent =
            c.code.toUpperCase() +
            (name ? " — " + name : "") +
            " (" +
            c.count +
            ")";
          group.appendChild(opt);
        });
        select.appendChild(group);
      });
    select.value = keep;
  }

  function init() {
    select = document.getElementById("pack-course");
    output = document.getElementById("pack-output");
    meta = document.getElementById("pack-meta");
    printBtn = document.getElementById("pack-print");
    filters = document.getElementById("pack-filters");
    progress = document.getElementById("pack-progress");
    hideDone = document.getElementById("pack-hide-done");
    resetBtn = document.getElementById("pack-reset");
    if (!select || !output || !printBtn) return;

    var list = courses();
    if (!list.length) {
      empty(t(TEXT.unavailable));
      return;
    }
    fillSelect(list);

    select.addEventListener("change", function () {
      build(select.value);
    });
    printBtn.addEventListener("click", function () {
      window.print();
    });
    hideDone.addEventListener("click", function () {
      var on = hideDone.getAttribute("aria-pressed") !== "true";
      hideDone.setAttribute("aria-pressed", on ? "true" : "false");
      output.classList.toggle("hide-done", on);
      updateProgress();
    });
    resetBtn.addEventListener("click", function () {
      if (!current || !window.confirm(t(TEXT.resetAsk))) return;
      writeTicks(current, {});
      build(current);
    });

    // Rebuild labels when the page switches language.
    new MutationObserver(function () {
      fillSelect(list);
      if (current) build(current);
      else empty(t(TEXT.choose));
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    var preset = new URLSearchParams(window.location.search).get("course");
    if (
      preset &&
      list.some(function (c) {
        return c.code === preset;
      })
    ) {
      select.value = preset;
      build(preset);
    } else {
      empty(t(TEXT.choose));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
