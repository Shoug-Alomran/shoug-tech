/**
 * Transcript insights on /account/transcript/: a semester history chart (each
 * term's GPA against the cumulative GPA after it) and graduation progress
 * against the student's academic plan. Reads the private academic record the
 * page has already loaded and the plan page's course list; it never writes.
 *
 * The page calls window.ShougTranscriptInsights.render(record) whenever the
 * record changes.
 */
(function () {
  "use strict";

  var AR = window.ShougAcademicRecord;
  if (!AR) return;
  var SVG = "http://www.w3.org/2000/svg";
  var PLAN_KEY = "shoug-transcript-plan";
  // Where each plan grid (My Plan) keeps its state, on this device and in the
  // private record's academicPlanGrids. "I registered this" in the schedule
  // planner marks its courses "current" here too.
  var GRID_KEYS = {
    "se-cys": "shoug_academic_plan_grid_v4",
    "se-ai": "shoug_academic_plan_grid_se_ai_v1",
    "se-dx": "shoug_academic_plan_grid_se_dx_v1",
    se: "shoug_academic_plan_grid_se_v1",
    "cs-ai": "shoug_academic_plan_grid_cs_ai_v1",
    "cs-cys": "shoug_academic_plan_grid_cs_cys_v1",
    "cs-dx": "shoug_academic_plan_grid_cs_dx_v1",
    cs: "shoug_academic_plan_grid_cs_v1",
    "is-ai": "shoug_academic_plan_grid_is_ai_v1",
  };
  var lastRecord = null;
  // { plan: { summer: ["PHY 205"] }, save(plan), grids } from the page; the
  // plan lives in the private record as degreePlan, grids as academicPlanGrids.
  var lastOpts = {};
  // A typical PSU summer load; more summer courses spill into the next summer.
  var SUMMER_HOURS = 9;
  // The most PSU lets anyone register in one semester (23, in a last semester):
  // past this the marks are left over from earlier semesters.
  var MAX_TERM_HOURS = 23;

  function $(id) {
    return document.getElementById(id);
  }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function el(name, attrs, parent) {
    var node = document.createElementNS(SVG, name);
    Object.keys(attrs || {}).forEach(function (k) {
      node.setAttribute(k, attrs[k]);
    });
    if (parent) parent.appendChild(node);
    return node;
  }
  // "1st ’23", "2nd ’23", "Sum ’24" (summer is named by the year it runs in).
  function termShort(code) {
    var y = Number(code.slice(0, 2)),
      n = code.charAt(2);
    return n === "1"
      ? "1st ’" + pad(y)
      : n === "2"
        ? "2nd ’" + pad(y)
        : "Sum ’" + pad(y + 1);
  }

  // ── Semester history ─────────────────────────────────────────────────────

  // One row per semester with every attempt made in it, so a failed course
  // stays in the semester it was failed in after it is retaken.
  function historyRows(record) {
    var byTerm = {},
      before = [];
    AR.transcriptCourses(record).forEach(function (c) {
      (byTerm[c.term] || (byTerm[c.term] = [])).push(c);
    });
    return Object.keys(byTerm)
      .sort()
      .map(function (term) {
        before = before.concat(byTerm[term]);
        var own = AR.totals(byTerm[term]),
          cum = AR.totals(before, record.repeats);
        return {
          term: term,
          gpa: own.gpa,
          hours: own.hours,
          cum: cum.gpa,
          cumHours: cum.hours,
          courses: byTerm[term].sort(function (a, b) {
            return a.code.localeCompare(b.code);
          }),
        };
      });
  }

  function drawHistory(host, rows) {
    host.innerHTML = "";
    var W = Math.max(280, host.clientWidth || 600),
      narrow = W < 560,
      H = narrow ? 230 : 270,
      m = { t: 14, r: narrow ? 74 : 112, b: 30, l: 34 },
      lo = Math.min.apply(
        null,
        rows.map(function (r) {
          return Math.min(r.gpa, r.cum);
        }),
      ),
      yMin = Math.max(0, Math.floor((lo - 0.2) * 2) / 2),
      plotW = W - m.l - m.r,
      plotH = H - m.t - m.b;
    function x(i) {
      return (
        m.l + (rows.length === 1 ? plotW / 2 : (i * plotW) / (rows.length - 1))
      );
    }
    function y(v) {
      return m.t + ((4 - v) / (4 - yMin)) * plotH;
    }
    var svg = el(
      "svg",
      {
        viewBox: "0 0 " + W + " " + H,
        width: W,
        height: H,
        role: "img",
        "aria-label": "Term GPA and cumulative GPA by semester",
      },
      host,
    );
    for (var v = yMin; v <= 4.001; v += 0.5) {
      el(
        "line",
        { class: "ti-grid", x1: m.l, x2: W - m.r + 8, y1: y(v), y2: y(v) },
        svg,
      );
      el(
        "text",
        { class: "ti-axis", x: m.l - 8, y: y(v) + 4, "text-anchor": "end" },
        svg,
      ).textContent = v.toFixed(1);
    }
    var every = Math.max(
      1,
      Math.ceil(rows.length / Math.max(2, Math.floor(plotW / 52))),
    );
    rows.forEach(function (r, i) {
      if (i % every && i !== rows.length - 1) return;
      el(
        "text",
        { class: "ti-axis", x: x(i), y: H - 8, "text-anchor": "middle" },
        svg,
      ).textContent = termShort(r.term);
    });
    var cross = el(
      "line",
      {
        class: "ti-cross",
        x1: 0,
        x2: 0,
        y1: m.t,
        y2: H - m.b,
        visibility: "hidden",
      },
      svg,
    );
    var series = [
      { key: "gpa", cls: "ti-s1", label: "Term", short: "Term" },
      { key: "cum", cls: "ti-s2", label: "Cumulative", short: "Cum." },
    ];
    var ends = [];
    series.forEach(function (s) {
      var d = rows
        .map(function (r, i) {
          return (
            (i ? "L" : "M") + x(i).toFixed(1) + " " + y(r[s.key]).toFixed(1)
          );
        })
        .join(" ");
      el("path", { class: "ti-line " + s.cls, d: d }, svg);
      rows.forEach(function (r, i) {
        el(
          "circle",
          { class: "ti-dot " + s.cls, cx: x(i), cy: y(r[s.key]), r: 4 },
          svg,
        );
      });
      ends.push({ s: s, y: y(rows[rows.length - 1][s.key]) });
    });
    // Direct labels at the line ends, nudged apart when the lines finish close.
    if (Math.abs(ends[0].y - ends[1].y) < 16) {
      var mid = (ends[0].y + ends[1].y) / 2,
        up = ends[0].y <= ends[1].y ? 0 : 1;
      ends[up].y = mid - 8;
      ends[1 - up].y = mid + 8;
    }
    ends.forEach(function (e) {
      var t = el(
        "text",
        { class: "ti-end", x: x(rows.length - 1) + 10, y: e.y + 4 },
        svg,
      );
      t.textContent =
        (narrow ? e.s.short : e.s.label) +
        " " +
        AR.fmtGpa(rows[rows.length - 1][e.s.key]);
    });
    // Hover and touch: one hit column per semester, wider than the marks.
    var tip = document.createElement("div");
    tip.className = "ti-tip";
    tip.hidden = true;
    host.appendChild(tip);
    rows.forEach(function (r, i) {
      var half = rows.length === 1 ? plotW / 2 : plotW / (rows.length - 1) / 2;
      var hit = el(
        "rect",
        {
          class: "ti-hit",
          x: x(i) - half,
          y: m.t,
          width: half * 2,
          height: plotH,
          tabindex: 0,
          "aria-label":
            AR.termName(r.term) +
            ": term GPA " +
            AR.fmtGpa(r.gpa) +
            ", cumulative " +
            AR.fmtGpa(r.cum),
        },
        svg,
      );
      function show() {
        cross.setAttribute("x1", x(i));
        cross.setAttribute("x2", x(i));
        cross.setAttribute("visibility", "visible");
        tip.innerHTML =
          "<b>" +
          esc(AR.termName(r.term)) +
          "</b>" +
          '<span><i class="ti-key ti-s1"></i>Term GPA ' +
          AR.fmtGpa(r.gpa) +
          " · " +
          r.hours +
          " hrs</span>" +
          '<span><i class="ti-key ti-s2"></i>Cumulative ' +
          AR.fmtGpa(r.cum) +
          " · " +
          r.cumHours +
          " hrs</span>";
        tip.hidden = false;
        var left = x(i) + 12;
        if (left + tip.offsetWidth > W) left = x(i) - 12 - tip.offsetWidth;
        tip.style.left = Math.max(0, left) + "px";
        tip.style.top = m.t + "px";
      }
      function hide() {
        cross.setAttribute("visibility", "hidden");
        tip.hidden = true;
      }
      hit.addEventListener("mouseenter", show);
      hit.addEventListener("focus", show);
      hit.addEventListener("touchstart", show, { passive: true });
      hit.addEventListener("mouseleave", hide);
      hit.addEventListener("blur", hide);
    });
  }

  function renderHistory(record) {
    var card = $("history-card");
    if (!card) return;
    var all = historyRows(record),
      rows = all.filter(function (r) {
        return r.gpa !== null;
      });
    card.hidden = !rows.length;
    if (card.hidden) return;
    drawHistory($("history-chart"), rows);
    $("history-table").innerHTML =
      "<table><thead><tr><th>Semester</th><th>Courses</th><th>Hours</th><th>Term GPA</th><th>Cumulative</th></tr></thead><tbody>" +
      all
        .map(function (r) {
          return (
            "<tr><td>" +
            esc(AR.termName(r.term)) +
            "</td><td>" +
            r.courses
              .map(function (c) {
                return (
                  '<span class="ti-took' +
                  (AR.passed(c.letter) ? "" : " ti-missed") +
                  '">' +
                  esc(c.code) +
                  " <b>" +
                  esc(c.letter) +
                  "</b></span>"
                );
              })
              .join(" ") +
            "</td><td>" +
            r.hours +
            "</td><td>" +
            (r.gpa === null ? "–" : AR.fmtGpa(r.gpa)) +
            "</td><td>" +
            (r.cum === null ? "–" : AR.fmtGpa(r.cum)) +
            "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table>";
  }

  // ── Graduation progress ──────────────────────────────────────────────────

  var plans = {};
  function literal(source, name) {
    var m = source.match(
      new RegExp(
        "(?:const|let|var)\\s+" + name + "\\s*=\\s*(\\{[\\s\\S]*?\\})\\s*;",
      ),
    );
    if (!m) return {};
    try {
      return JSON.parse(
        m[1]
          .replace(/([{,]\s*)([A-Za-z_$][\w$]*)(\s*:)/g, '$1"$2"$3')
          .replace(/,\s*([}\]])/g, "$1"),
      );
    } catch (e) {
      return {};
    }
  }
  function loadPlan(value) {
    if (plans[value]) return plans[value];
    plans[value] = fetch("/academic-plan-themes/" + value + ".html")
      .then(function (r) {
        if (!r.ok) throw Error("plan " + r.status);
        return r.text();
      })
      .then(function (html) {
        var source = Array.prototype.map
          .call(
            new DOMParser().parseFromString(html, "text/html").scripts,
            function (s) {
              return s.textContent;
            },
          )
          .find(function (t) {
            return /COURSES_RAW\s*=/.test(t);
          });
        var m =
          source &&
          source.match(
            /(?:const|let|var)\s+COURSES_RAW\s*=\s*(\[[\s\S]*?\n\s*\]);/,
          );
        if (!m) throw Error("No course list in this plan");
        var text = m[1]
          .replace(/\/\*[\s\S]*?\*\//g, "")
          .replace(/^\s*\/\/.*$/gm, "")
          .replace(/([{,]\s*)([A-Za-z_$][\w$]*)(\s*:)/g, '$1"$2"$3')
          .replace(/,\s*([}\]])/g, "$1");
        var key = source.match(
          /localStorage\.setItem\(\s*["']([^"']*choices)["']/,
        );
        return {
          courses: JSON.parse(text),
          limits: literal(source, "GROUP_LIMITS"),
          meta: literal(source, "GROUP_META"),
          choicesKey: key ? key[1] : "",
        };
      });
    plans[value].catch(function () {
      delete plans[value];
    });
    return plans[value];
  }
  function nextSummer(term) {
    var y = Number(term.slice(0, 2));
    return term.charAt(2) === "3" ? pad(y + 1) + "3" : pad(y) + "3";
  }
  function nextRegular(term) {
    var y = Number(term.slice(0, 2)),
      n = term.charAt(2);
    return n === "1" ? pad(y) + "2" : pad(y + 1) + "1";
  }

  /** Codes with one of these marks in this plan's grid; the newer copy wins. */
  function gridMarks(value, grids, wanted) {
    var key = GRID_KEYS[String(value || "").split("/")[0]],
      here = null,
      there = (key && grids && grids[key]) || null;
    if (!key) return [];
    try {
      here = JSON.parse(localStorage.getItem(key) || "null");
    } catch (e) {}
    var grid =
        there && (!here || (there.updatedAt || 0) > (here.updatedAt || 0))
          ? there
          : here,
      map = (grid && grid.statusMap) || {},
      exams = (wanted === "completed" && grid && grid.examMap) || {};
    return Object.keys(Object.assign({}, map, exams))
      .filter(function (code) {
        return map[code] === wanted || exams[code] === true;
      })
      .map(AR.courseCode);
  }
  function registeredCourses(value, grids) {
    return gridMarks(value, grids, "current");
  }

  // What is being taken this semester, from the record and the plan grid. When
  // the two add up to more than a semester can hold, the most reliable source
  // that fits is used: the transcript, then the grid, then the record.
  function currentCourses(courses, plan, registered, current, status) {
    var hours = {},
      standsIn = {};
    // Marked on the grid as the plan's course, on the transcript as the one
    // taken in its place: one course, not two.
    Object.keys(courses).forEach(function (code) {
      var c = courses[code],
        key = AR.standsFor(code, c);
      if (key !== code && c && !c.planned && String(c.term) === current)
        standsIn[key] = true;
    });
    plan.courses.forEach(function (c) {
      hours[AR.courseCode(c.id)] = Number(c.hours) || 0;
    });
    function total(list) {
      return list.reduce(function (t, code) {
        var key = AR.standsFor(code, courses[code]),
          own = courses[code] && Number(courses[code].hours);
        return t + (own || hours[key] || 0);
      }, 0);
    }
    var record = Object.keys(courses).filter(function (code) {
        var c = courses[code];
        return (
          c &&
          !c.letter &&
          !c.planned &&
          c.finished !== true &&
          String(c.term) === current &&
          !status[AR.standsFor(code, courses[code])]
        );
      }),
      // Only a transcript import saves the course title.
      printed = record.filter(function (code) {
        return courses[code].title;
      }),
      grid = (registered || []).filter(function (code) {
        var graded = AR.attemptIn(courses[code], current);
        // A grade wins: passed already, or failed or withdrawn this semester.
        return !(
          status[AR.standsFor(code, courses[code])] ||
          standsIn[code] ||
          (graded && graded.letter)
        );
      }),
      all = record.concat(
        grid.filter(function (code) {
          return record.indexOf(code) < 0;
        }),
      );
    if (total(all) <= MAX_TERM_HOURS) return { list: all, over: 0 };
    return {
      list:
        [printed, grid, record].find(function (list) {
          return list.length && total(list) <= MAX_TERM_HOURS;
        }) || [],
      over: total(all),
    };
  }

  function progress(record, plan, summer, registered, completed) {
    var current = AR.termForDate(),
      courses = record.courses || {},
      status = {},
      counted = {},
      failed = {},
      passedBefore = {},
      ungraded = [];
    Object.keys(courses).forEach(function (code) {
      var c = courses[code],
        key = AR.standsFor(code, c);
      if (!c || c.planned) return;
      var tries = AR.attempts(c),
        main = tries.filter(function (a) {
          return a.main;
        })[0],
        graded = tries.filter(function (a) {
          return a.letter && a.letter !== "W";
        }),
        last = graded[graded.length - 1];
      // Ticked as finished with no grade entered yet: done, but not in the GPA.
      var noGrade = c.finished === true && !c.letter;
      if (noGrade) ungraded.push(code);
      if (noGrade || (main && AR.passed(main.letter))) {
        status[key] = { state: "done", code: code, hours: Number(c.hours) };
        if (!AR.isPrep(code)) counted[key] = code;
      } else if (last && AR.passed(last.letter)) passedBefore[key] = true;
      else if (tries.length && tries[tries.length - 1].letter)
        failed[key] = tries[tries.length - 1];
      else if (last) failed[key] = last;
    });
    // Marked done in My Plan and not passed on the transcript: either it isn't
    // there at all, or it shows only the W or F from before the retake.
    (completed || []).forEach(function (code) {
      var key = AR.standsFor(code, courses[code]);
      if (status[key] || passedBefore[key]) return;
      if (failed[key]) {
        var running = Object.keys(courses).some(function (other) {
          var c = courses[other];
          return (
            AR.standsFor(other, c) === key &&
            !c.letter &&
            !c.planned &&
            String(c.term) >= AR.prevTerm(current)
          );
        });
        if (running) return;
        delete failed[key];
        status[key] = { state: "done", code: code };
        ungraded.push(code);
        return;
      }
      var onRecord = Object.keys(courses).some(function (other) {
        return (
          AR.standsFor(other, courses[other]) === key && !courses[other].planned
        );
      });
      if (!onRecord) status[key] = { state: "done", code: code };
    });
    // On the transcript without a grade, from the semester that just ended:
    // still waiting for its grade, so not free to take again.
    Object.keys(courses).forEach(function (code) {
      var c = courses[code],
        key = AR.standsFor(code, courses[code]);
      if (
        c &&
        !c.letter &&
        !c.planned &&
        c.finished !== true &&
        c.title &&
        String(c.term) === AR.prevTerm(current) &&
        !status[key]
      )
        status[key] = { state: "now", code: code };
    });
    var now = currentCourses(courses, plan, registered, current, status);
    now.list.forEach(function (code) {
      status[AR.standsFor(code, courses[code])] = { state: "now", code: code };
    });
    function st(id) {
      return status[AR.courseCode(id)] || null;
    }
    var choices = {};
    try {
      choices = JSON.parse(localStorage.getItem(plan.choicesKey) || "{}") || {};
    } catch (e) {}
    var groups = {},
      planIds = {},
      needed = [],
      open = [],
      electives = [];
    plan.courses.forEach(function (c) {
      planIds[AR.courseCode(c.id)] = true;
      if (c.group) (groups[c.group] || (groups[c.group] = [])).push(c);
      else needed.push(c);
    });
    Object.keys(groups).forEach(function (g) {
      var limit = Number(plan.limits[g]) || 1,
        options = groups[g],
        taken = options.filter(function (c) {
          return st(c.id);
        }),
        chosen = [].concat(choices[g] || []).map(function (id) {
          return options.find(function (c) {
            return c.id === id;
          });
        }),
        pick = taken
          .concat(
            chosen.filter(function (c, i) {
              return c && taken.indexOf(c) < 0 && chosen.indexOf(c) === i;
            }),
          )
          .slice(0, limit);
      needed = needed.concat(pick);
      var picked = pick.filter(function (c) {
          return taken.indexOf(c) < 0;
        }),
        entry = {
          group: g,
          label: plan.meta[g] || "Elective group " + g,
          missing: limit - pick.length,
          hours: options[0].hours,
          // Picked on a plan page or here, not taken yet: shown so they can
          // be changed. Taken and picked courses leave the dropdown.
          picked: picked,
          used: pick.map(function (c) {
            return c.id;
          }),
        };
      if (entry.missing > 0) open.push(entry);
      if (entry.missing > 0 || picked.length) electives.push(entry);
    });
    var done = [],
      taking = [],
      left = [];
    needed.forEach(function (c) {
      var s = st(c.id);
      (s && s.state === "done"
        ? done
        : s && s.state === "now"
          ? taking
          : left
      ).push(c);
    });
    function sum(list) {
      return list.reduce(function (t, c) {
        return t + Number(c.hours || 0);
      }, 0);
    }
    var openHours = open.reduce(function (t, o) {
        return t + o.missing * o.hours;
      }, 0),
      ready = [],
      waiting = [];
    left.forEach(function (c) {
      var pending = [],
        after = (c.prereqs || []).filter(function (p) {
          var s = st(p);
          if (passedBefore[AR.courseCode(p)]) return false;
          if (s && s.state === "now") pending.push(p);
          return !s;
        });
      // Registered prerequisites count for next semester, if they're passed.
      if (after.length)
        waiting.push({ course: c, after: after.concat(pending) });
      else
        ready.push({
          course: c,
          pending: pending,
          failed: failed[AR.courseCode(c.id)],
        });
    });
    // Pace: average hours over the last three regular (non-summer) semesters.
    var perTerm = {};
    Object.keys(courses).forEach(function (code) {
      AR.attempts(courses[code]).forEach(function (a) {
        if (a.term.charAt(2) !== "3" && (a.letter || a.term === current))
          perTerm[a.term] = (perTerm[a.term] || 0) + a.hours;
      });
    });
    var recent = Object.keys(perTerm).sort().slice(-3),
      pace = recent.length
        ? Math.round(
            recent.reduce(function (t, k) {
              return t + perTerm[k];
            }, 0) / recent.length,
          )
        : 15,
      remaining = sum(left) + openHours,
      summerSet = {};
    (summer || []).forEach(function (code) {
      summerSet[AR.courseCode(code)] = true;
    });
    // Courses marked for summer come off the regular semesters and go into
    // the summers after this term, up to SUMMER_HOURS each.
    var summerCourses = left.filter(function (c) {
        return summerSet[AR.courseCode(c.id)];
      }),
      summerHours = sum(summerCourses),
      regularLeft = remaining - summerHours,
      terms = regularLeft ? Math.ceil(regularLeft / Math.max(pace, 1)) : 0,
      summers = summerHours ? Math.ceil(summerHours / SUMMER_HOURS) : 0,
      finish = current,
      lastSummer = "",
      nextS = nextSummer(current);
    for (var i = 0; i < terms; i++) finish = nextRegular(finish);
    for (var j = 0; j < summers; j++) {
      lastSummer = nextS;
      nextS = nextSummer(nextS);
    }
    if (lastSummer > finish) finish = lastSummer;
    var outside = Object.keys(counted)
      .filter(function (key) {
        return !planIds[key];
      })
      .map(function (key) {
        return counted[key];
      });
    return {
      total: sum(needed) + openHours,
      doneHours: sum(done),
      nowHours: sum(taking),
      left: left,
      leftHours: remaining,
      now: taking,
      over: now.over,
      ready: ready,
      retaking: taking.filter(function (c) {
        var key = AR.courseCode(c.id);
        return failed[key] || passedBefore[key];
      }),
      standIn: status,
      ungraded: ungraded.sort(),
      waiting: waiting,
      open: open,
      electives: electives,
      outside: outside.sort(),
      pace: pace,
      terms: terms,
      finish: finish,
      summerSet: summerSet,
      summerHours: summerHours,
      regularLeft: regularLeft,
      summers: summers,
      groups: groups,
    };
  }

  function codes(list) {
    return list.map(AR.courseCode).join(", ");
  }
  function chip(c, note, summerOn, fixed) {
    var code = AR.courseCode(c.id);
    return (
      '<li class="ti-chip' +
      (summerOn ? " ti-is-summer" : "") +
      '"><div><b>' +
      esc(code) +
      "</b> " +
      esc(c.name || "") +
      " <span>" +
      esc(c.hours) +
      " hrs" +
      (note ? " · " + esc(note) : "") +
      (summerOn ? " · planned for summer" : "") +
      "</span></div>" +
      (fixed
        ? "</li>"
        : '<button type="button" class="ti-summer" data-summer="' +
          esc(code) +
          '" aria-pressed="' +
          (summerOn ? "true" : "false") +
          '" title="Plan this course for a summer term">Summer</button></li>')
    );
  }
  // "Math Elective - choose 1" -> "Math elective".
  function groupLabel(label) {
    var clean = String(label || "").replace(/\s*[-–]\s*choose\s*\d+\s*$/i, "");
    return clean.replace(/\b(Elective|Education)\b/g, function (w) {
      return w.toLowerCase();
    });
  }
  function gridPlanUrl(value) {
    var match =
      /^(cs-ai|cs-cys|cs-dx|cs|se-ai|se-dx|se-cys|se|is-ai)(?:\/classic)?$/.exec(
        String(value || ""),
      );
    return match
      ? "/academic-plan-themes/" + match[1] + "/grid.html"
      : "/academic-plan-themes/se-cys/grid.html";
  }
  // The major and track picked on the student's profile decide the plan.
  // firebase-auth.js stores it as "shoug-account-plan" ("cs-dx") whenever the
  // profile loads. With it, both plan pickers are set and hidden, and the plan
  // name shows instead; without it (no profile yet, or IS with no track) the
  // pickers stay so the student can choose.
  function accountPlan() {
    var plan = "";
    try {
      plan = localStorage.getItem("shoug-account-plan") || "";
    } catch (e) {}
    var select = $("plan") || $("progress-plan"),
      value = plan + "/classic";
    return plan &&
      select &&
      select.querySelector('option[value="' + value + '"]')
      ? value
      : "";
  }
  function applyAccountPlan() {
    var value = accountPlan(),
      progressSelect = $("progress-plan"),
      importSelect = $("plan"),
      name = $("progress-plan-name"),
      importName = $("plan-name");
    [progressSelect, importSelect].forEach(function (sel) {
      if (!sel) return;
      if (value && sel.querySelector('option[value="' + value + '"]'))
        sel.value = value;
      sel.hidden = !!value;
    });
    var shown = importSelect || progressSelect,
      label =
        value && shown
          ? shown.options[shown.selectedIndex].textContent
              .replace(/\s+/g, " ")
              .trim()
          : "";
    [name, importName].forEach(function (el) {
      if (!el) return;
      el.hidden = !value;
      if (value)
        el.innerHTML =
          "<span>" +
          esc(label) +
          '</span><a class="ti-plan-link" href="/community/profile/" title="Change your major on your profile">Change major</a>';
    });
  }
  function renderProgress(record) {
    var card = $("progress-card"),
      select = $("progress-plan"),
      source = $("plan");
    if (!card || !select) return;
    if (!select.options.length && source) select.innerHTML = source.innerHTML;
    var saved = "";
    try {
      saved = localStorage.getItem(PLAN_KEY) || "";
    } catch (e) {}
    if (saved && select.querySelector('option[value="' + saved + '"]'))
      select.value = saved;
    applyAccountPlan();
    var hasCourses =
      Object.keys(record.courses || {}).length > 0 ||
      registeredCourses(select.value, lastOpts.grids).length > 0;
    card.hidden = !hasCourses;
    if (!hasCourses) return;
    var gridLink = $("progress-grid-link");
    if (gridLink) gridLink.href = gridPlanUrl(select.value);
    var body = $("progress-body"),
      value = select.value;
    return loadPlan(value)
      .then(function (plan) {
        if (select.value !== value) return;
        var p = progress(
            record,
            plan,
            (lastOpts.plan && lastOpts.plan.summer) || [],
            registeredCourses(value, lastOpts.grids),
            gridMarks(value, lastOpts.grids, "completed"),
          ),
          pct = function (h) {
            return p.total ? Math.min(100, (h / p.total) * 100) : 0;
          };
        body.innerHTML =
          '<div class="ti-stats"><div><b>' +
          p.doneHours +
          "</b><span>of " +
          p.total +
          " plan hours done</span></div>" +
          "<div><b>" +
          p.nowHours +
          "</b><span>hours registered or in progress</span></div>" +
          "<div><b>" +
          (p.leftHours ? esc(AR.termName(p.finish)) : "This semester") +
          "</b><span>" +
          (p.leftHours
            ? "estimated graduation · " +
              (p.regularLeft
                ? p.regularLeft +
                  " hours over about " +
                  p.terms +
                  " more semester" +
                  (p.terms === 1 ? "" : "s") +
                  " at your usual " +
                  p.pace +
                  " hours"
                : "") +
              (p.summerHours
                ? (p.regularLeft ? ", plus " : "") +
                  p.summerHours +
                  " hours in " +
                  (p.summers === 1
                    ? "a summer term"
                    : p.summers + " summer terms")
                : "")
            : "everything left is registered or in progress") +
          "</span></div></div>" +
          '<div class="ti-bar" role="img" aria-label="' +
          p.doneHours +
          " of " +
          p.total +
          " hours done, " +
          p.nowHours +
          ' in progress"><span class="ti-done" style="width:' +
          pct(p.doneHours) +
          '%"></span><span class="ti-now" style="width:' +
          pct(p.nowHours) +
          '%"></span></div>' +
          '<div class="ti-bar-key"><span><i class="ti-done"></i>Done</span><span><i class="ti-now"></i>Registered</span><span><i class="ti-left"></i>Left</span></div>' +
          (p.over
            ? '<p class="muted ti-open">' +
              p.over +
              " hours are marked as being taken now, more than one semester allows, so " +
              (p.now.length
                ? "only the " + p.nowHours + " hours below are counted"
                : "none are counted") +
              '. <a href="' +
              gridPlanUrl(value) +
              '">Upload your transcript in My Plan</a> to fix the old marks.</p>'
            : "") +
          (p.now.length
            ? '<h3 class="ti-h">Registered <span>' +
              p.now.length +
              '</span></h3><ul class="ti-chips">' +
              p.now
                .map(function (c) {
                  var s = p.standIn[AR.courseCode(c.id)];
                  return chip(
                    c,
                    [
                      p.retaking.indexOf(c) > -1 ? "repeating" : "",
                      s && s.code !== AR.courseCode(c.id)
                        ? "taken as " + s.code
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" · "),
                    false,
                    true,
                  );
                })
                .join("") +
              "</ul>"
            : "") +
          (p.ready.length
            ? '<h3 class="ti-h">Ready to take next <span>' +
              p.ready.length +
              '</span></h3><ul class="ti-chips">' +
              p.ready
                .sort(function (a, b) {
                  return (a.course.level || 0) - (b.course.level || 0);
                })
                .map(function (r) {
                  return chip(
                    r.course,
                    [
                      r.failed
                        ? "take again: " +
                          r.failed.letter +
                          " in " +
                          AR.termName(r.failed.term)
                        : "",
                      r.pending.length
                        ? "once you pass " + codes(r.pending)
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" · "),
                    p.summerSet[AR.courseCode(r.course.id)],
                  );
                })
                .join("") +
              "</ul>"
            : "") +
          (p.waiting.length
            ? '<details class="ti-more"><summary>Needs a prerequisite first <span>' +
              p.waiting.length +
              '</span></summary><ul class="ti-chips">' +
              p.waiting
                .map(function (w) {
                  return chip(
                    w.course,
                    "after " + codes(w.after),
                    p.summerSet[AR.courseCode(w.course.id)],
                  );
                })
                .join("") +
              "</ul></details>"
            : "") +
          (p.electives.length
            ? '<h3 class="ti-h">' +
              (p.open.length
                ? "Electives to choose <span>" + p.open.length + "</span>"
                : "Your elective choices") +
              '</h3><div class="ti-electives">' +
              p.electives
                .map(function (o) {
                  var name = groupLabel(o.label),
                    label = function (c) {
                      return (
                        AR.courseCode(c.id) +
                        " · " +
                        (c.name || "") +
                        " · " +
                        c.hours +
                        " hrs"
                      );
                    };
                  return (
                    '<div class="ti-elective" data-group="' +
                    esc(o.group) +
                    '"><span>' +
                    esc(name) +
                    (o.missing > 1 ? " (choose " + o.missing + ")" : "") +
                    "</span>" +
                    (o.picked.length
                      ? '<ul class="ti-picked">' +
                        o.picked
                          .map(function (c) {
                            return (
                              "<li><span>" +
                              esc(label(c)) +
                              '</span><button type="button" data-unpick="' +
                              esc(o.group) +
                              '" data-id="' +
                              esc(c.id) +
                              '" aria-label="Remove ' +
                              esc(AR.courseCode(c.id)) +
                              '">Remove</button></li>'
                            );
                          })
                          .join("") +
                        "</ul>"
                      : "") +
                    (o.missing > 0
                      ? '<select data-elective="' +
                        esc(o.group) +
                        '" aria-label="' +
                        esc(name) +
                        '"><option value="">' +
                        (o.picked.length
                          ? "Choose another course"
                          : "Choose a course") +
                        "</option>" +
                        p.groups[o.group]
                          .filter(function (c) {
                            return o.used.indexOf(c.id) < 0;
                          })
                          .map(function (c) {
                            return (
                              '<option value="' +
                              esc(c.id) +
                              '">' +
                              esc(label(c)) +
                              "</option>"
                            );
                          })
                          .join("") +
                        '</select><small class="ti-elective-note"><span>Counted as ' +
                        o.missing * o.hours +
                        (o.missing * o.hours === 1 ? " hour" : " hours") +
                        ' until you choose.</span><a href="' +
                        gridPlanUrl(value) +
                        '">Choose on the grid plan</a></small>'
                      : "") +
                    "</div>"
                  );
                })
                .join("") +
              "</div>"
            : "") +
          (p.ungraded.length
            ? '<p class="muted ti-open">Finished with no grade entered, so left out of your GPA: ' +
              p.ungraded.map(esc).join(", ") +
              '. <a href="#courses-title">Add the grades below</a> or import your transcript.</p>'
            : "") +
          outsideHtml(p, plan);
      })
      .catch(function () {
        body.innerHTML =
          '<p class="muted">Could not load this plan. Check your connection and try again.</p>';
      });
  }

  // Passed courses the plan doesn't list. Some were taken in place of one it
  // does list, which only the student (or the registrar) knows.
  function outsideHtml(p, plan) {
    var courses = (lastRecord && lastRecord.courses) || {},
      names = {},
      linked = Object.keys(courses).filter(function (code) {
        return (
          courses[code] &&
          courses[code].countsFor &&
          p.outside.indexOf(code) < 0
        );
      });
    if (!p.outside.length && !linked.length) return "";
    plan.courses.forEach(function (c) {
      names[AR.courseCode(c.id)] = c.name || "";
    });
    // A course already done has nothing left to count for.
    var free = plan.courses
      .map(function (c) {
        return AR.courseCode(c.id);
      })
      .filter(function (code) {
        return !p.standIn[code];
      })
      .sort();
    return (
      '<h3 class="ti-h">Not in this plan</h3><p class="muted" style="margin-top:0">If one of these was taken in place of a course in your plan, choose which one it counts for.</p><div class="ti-electives">' +
      p.outside
        .concat(linked)
        .map(function (code) {
          var now = (courses[code] && courses[code].countsFor) || "";
          return (
            '<div class="ti-elective"><span>' +
            esc(code) +
            (courses[code] && courses[code].letter
              ? " · " + esc(courses[code].letter)
              : "") +
            '</span><select data-counts-for="' +
            esc(code) +
            '" aria-label="' +
            esc(code) +
            ' counts for"><option value="">Extra course, not in the plan</option>' +
            (now ? [now] : [])
              .concat(
                free.filter(function (x) {
                  return x !== now;
                }),
              )
              .map(function (x) {
                return (
                  '<option value="' +
                  esc(x) +
                  '"' +
                  (x === now ? " selected" : "") +
                  ">Counts for " +
                  esc(x + (names[x] ? " · " + names[x] : "")) +
                  "</option>"
                );
              })
              .join("") +
            "</select></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  // Summer toggles and elective pickers inside the progress card.
  document.addEventListener("click", function (e) {
    var btn =
      e.target.closest && e.target.closest("#progress-body [data-summer]");
    if (!btn || !lastRecord) return;
    var code = btn.dataset.summer,
      plan = Object.assign({}, lastOpts.plan),
      list = (plan.summer || []).filter(function (c) {
        return c !== code;
      });
    if (btn.getAttribute("aria-pressed") !== "true") list.push(code);
    plan.summer = list.sort();
    lastOpts.plan = plan;
    renderProgress(lastRecord);
    if (lastOpts.save) lastOpts.save(plan);
  });
  // Adds or removes one course in an elective group, in the plan page's own
  // storage so both pages agree, then puts focus back in that group's card.
  function updateChoice(g, add, remove) {
    if (!lastRecord) return;
    loadPlan($("progress-plan").value).then(function (plan) {
      if (!plan.choicesKey) return;
      var choices = {};
      try {
        choices =
          JSON.parse(localStorage.getItem(plan.choicesKey) || "{}") || {};
      } catch (err) {}
      var limit = Number(plan.limits[g]) || 1,
        list = [].concat(choices[g] || []).filter(function (id, i, all) {
          return id && id !== remove && all.indexOf(id) === i;
        });
      if (add && list.indexOf(add) < 0) list.push(add);
      list = list.slice(-limit);
      // Same shape as the plan page: one course id per group, or a list.
      choices[g] = limit === 1 ? list[0] || null : list;
      try {
        localStorage.setItem(plan.choicesKey, JSON.stringify(choices));
      } catch (err) {}
      var done = renderProgress(lastRecord);
      if (done)
        done.then(function () {
          var card = document.querySelector(
            '#progress-body .ti-elective[data-group="' + g + '"]',
          );
          var target = card && card.querySelector("select, [data-unpick]");
          if (target) target.focus();
        });
    });
  }
  document.addEventListener("change", function (e) {
    var sel =
      e.target.closest && e.target.closest("#progress-body [data-elective]");
    if (sel && sel.value) updateChoice(sel.dataset.elective, sel.value, "");
    var stand =
      e.target.closest && e.target.closest("#progress-body [data-counts-for]");
    if (stand && lastOpts.countsFor)
      lastOpts.countsFor(stand.dataset.countsFor, stand.value);
  });
  document.addEventListener("click", function (e) {
    var btn =
      e.target.closest && e.target.closest("#progress-body [data-unpick]");
    if (btn) updateChoice(btn.dataset.unpick, "", btn.dataset.id);
  });

  function render(record, opts) {
    lastRecord = record || {};
    if (opts) lastOpts = opts;
    renderHistory(lastRecord);
    return renderProgress(lastRecord);
  }

  document.addEventListener("change", function (e) {
    if (
      e.target &&
      (e.target.id === "progress-plan" || e.target.id === "plan")
    ) {
      try {
        localStorage.setItem(PLAN_KEY, e.target.value);
      } catch (err) {}
      if (e.target.id === "progress-plan" && lastRecord)
        renderProgress(lastRecord);
      var gridLink = $("progress-grid-link");
      if (gridLink && e.target.id === "progress-plan")
        gridLink.href = gridPlanUrl(e.target.value);
    }
  });
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (lastRecord) renderHistory(lastRecord);
    }, 150);
  });

  // My Plan or the schedule planner changed in another tab.
  window.addEventListener("storage", function (e) {
    var grid = Object.keys(GRID_KEYS).some(function (k) {
      return GRID_KEYS[k] === e.key;
    });
    if (grid && lastRecord) renderProgress(lastRecord);
  });

  // The profile can arrive after the page has drawn.
  applyAccountPlan();
  document.addEventListener("shoug:account-plan", function () {
    applyAccountPlan();
    if (lastRecord) renderProgress(lastRecord);
  });

  window.ShougTranscriptInsights = {
    render: render,
    historyRows: historyRows,
    progress: progress,
    registeredCourses: registeredCourses,
    loadPlan: loadPlan,
  };
})();
