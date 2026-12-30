/**
 * Moodle assignments on /account/calendar/.
 *
 * A student pastes their own Moodle calendar link once. Each time the calendar
 * opens, the feed is fetched through /api/moodle-calendar and compared with
 * what they already have. The first half is plain logic with no page access
 * (tests/moodle-sync/); the second half is the "Connect Moodle" window.
 *
 * On an item:    moodleUid   the Moodle event it belongs to
 *                moodleDue   the due time last taken from Moodle
 *                moodleKept  a Moodle due time the student chose not to use
 *                moodleStart the start day taken from Moodle, set only once
 *                moodleSubmitted  the submission time taken from Moodle
 * On the record: moodleSync  { url, lastSync, seen: { uid: 1 } }
 * An event that was seen but has no item was deleted or skipped by the
 * student, so it is never added again by itself.
 */
(function () {
  "use strict";

  // ── Reading the feed ──
  function parseLink(value) {
    var url;
    try {
      url = new URL(
        String(value || "")
          .trim()
          .replace(/^webcal:/i, "https:"),
      );
    } catch (e) {
      return "";
    }
    var id = url.searchParams.get("userid") || "",
      token = url.searchParams.get("authtoken") || "";
    if (
      url.host !== "lms.psu.edu.sa" ||
      url.pathname !== "/calendar/export_execute.php" ||
      !/^\d{1,12}$/.test(id) ||
      !/^[0-9a-f]{40,128}$/i.test(token)
    )
      return "";
    return (
      "https://lms.psu.edu.sa/calendar/export_execute.php?userid=" +
      id +
      "&authtoken=" +
      token +
      "&preset_what=all&preset_time=recentupcoming"
    );
  }
  function unescapeText(s) {
    return String(s || "")
      .replace(/\\([nN,;\\])/g, function (m, c) {
        return c === "n" || c === "N" ? "\n" : c;
      })
      .replace(/&(amp|lt|gt|quot|#0?39|nbsp);/g, function (m, c) {
        return { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " " }[c] || "'";
      });
  }
  // Moodle sends UTC; deadlines are shown in Riyadh time (UTC+3, no daylight
  // saving). Midnight belongs to the day before: "due Tuesday 00:00" is
  // Monday 23:59, which is how students read it.
  function dueOf(value) {
    var m = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)\d\d(Z?))?$/.exec(value || "");
    if (!m) return "";
    if (!m[4]) return m[1] + "-" + m[2] + "-" + m[3] + "T23:59";
    var ms =
      Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) + (m[6] ? 3 * 3600000 : 0);
    if (ms % 86400000 === 0) ms -= 60000;
    return new Date(ms).toISOString().slice(0, 16);
  }
  // The feed never includes "Allow submissions from". The closest it has is when
  // the instructor posted (or last edited) the assignment.
  function postedOn(value, due) {
    var m = /^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)\d\dZ$/.exec(value || "");
    if (!m || !due) return "";
    var day = new Date(
        Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) + 3 * 3600000,
      )
        .toISOString()
        .slice(0, 10),
      dueDay = due.slice(0, 10);
    return day < dueDay ? day : dueDay;
  }
  function parseFeed(ics) {
    var events = [],
      cur = null;
    String(ics || "")
      .replace(/\r\n/g, "\n")
      .replace(/\n[ \t]/g, "")
      .split("\n")
      .forEach(function (line) {
        if (line === "BEGIN:VEVENT") cur = {};
        else if (line === "END:VEVENT") {
          if (cur) events.push(cur);
          cur = null;
        } else if (cur) {
          var i = line.indexOf(":");
          if (i > 0) cur[line.slice(0, i).split(";")[0]] = line.slice(i + 1);
        }
      });
    return events
      .map(function (e) {
        var name = unescapeText(e.SUMMARY).replace(/\s+/g, " ").trim(),
          course = /([A-Za-z]{2,6})\s*-?\s*(\d{3}[A-Za-z]?)/.exec(
            unescapeText(e.CATEGORIES),
          ),
          title = name.replace(/\s+is due(?: to be graded)?$/i, "");
        return {
          uid: String(e.UID || "").split("@")[0],
          title: title,
          // "... is due" is an assignment. Forms and quizzes say "closes".
          work: /\sis due$/i.test(name),
          course: course
            ? course[1].toUpperCase() + " " + course[2].toUpperCase()
            : "",
          due: dueOf(e.DTSTART),
          posted: postedOn(e["LAST-MODIFIED"], dueOf(e.DTSTART)),
          notes: unescapeText(e.DESCRIPTION)
            .replace(/[ \t]+/g, " ")
            .replace(/\s*\n\s*/g, "\n")
            .trim()
            .slice(0, 1000),
        };
      })
      .filter(function (e) {
        return /^\w{1,40}$/.test(e.uid) && e.title && e.due;
      });
  }

  // ── Is this Moodle event something already on the calendar? ──
  var SAME = { hw: "assignment", homework: "assignment", assign: "assignment" };
  var NOISE =
    /^(a|an|the|of|and|for|to|in|on|is|due|graded|submission|submit|no|number)$/;
  // "Lab01a" -> words [lab], numbers [1a]. "Lab 1" -> [lab], [1].
  function parts(title, course) {
    var text = String(title || "").toLowerCase();
    // A course code in the title ("SE 322 Lab 2") isn't an assignment number.
    var code = String(course || "")
      .toLowerCase()
      .split(" ");
    if (code.length === 2)
      text = text.replace(
        new RegExp(code[0] + "\\s*-?\\s*" + code[1], "g"),
        " ",
      );
    var out = { words: [], nums: [] };
    text
      .replace(/([a-z\u0600-\u06ff])(\d)/g, "$1 $2")
      .replace(/[^a-z0-9\u0600-\u06ff]+/g, " ")
      .trim()
      .split(" ")
      .forEach(function (w) {
        var n = /^0*(\d+)([a-z]*)$/.exec(w),
          list = n ? out.nums : out.words;
        w = n ? n[1] + n[2] : SAME[w] || w;
        if (w && !NOISE.test(w) && list.indexOf(w) < 0) list.push(w);
      });
    out.nums.sort();
    return out;
  }
  function itemDue(it) {
    return (it.endDate || it.date || "") + "T" + (it.end || "23:59");
  }
  function daysApart(a, b) {
    return Math.abs(
      (Date.parse(a.slice(0, 10)) - Date.parse(b.slice(0, 10))) / 86400000,
    );
  }
  // 3 same title, 2 surely the same, 1 ask the student, 0 different.
  function likeness(ev, it, itCourse) {
    if (ev.course && itCourse && ev.course !== itCourse) return 0;
    var days = daysApart(ev.due, itemDue(it));
    if (!(days <= 60)) return 0;
    var a = parts(ev.title, ev.course),
      b = parts(it.title, ev.course),
      numbers = a.nums.length && b.nums.length;
    // Assignment 1 is never Assignment 2.
    if (numbers && a.nums.join() !== b.nums.join()) return 0;
    var shared = a.words.filter(function (w) {
        return b.words.indexOf(w) > -1;
      }).length,
      sameNums = a.nums.join() === b.nums.join(),
      sameWords = shared === a.words.length && shared === b.words.length,
      inside =
        shared > 0 && shared === Math.min(a.words.length, b.words.length),
      sameCourse = Boolean(ev.course && ev.course === itCourse);
    if (sameCourse && days <= 7 && sameNums) {
      if (sameWords) return 3;
      if (inside && numbers) return 2;
    }
    if (shared > 0 && (sameNums || days <= 7)) return 1;
    return sameCourse && days === 0 ? 1 : 0;
  }

  // Sorts every Moodle event into what should happen to it.
  function plan(events, items, state, opts) {
    var seen = (state && state.seen) || {},
      out = {
        update: [],
        conflict: [],
        link: [],
        maybe: [],
        add: [],
        past: [],
        skipped: [],
        other: [],
      },
      open = [],
      byUid = {};
    items.forEach(function (it) {
      if (it.moodleUid) byUid[it.moodleUid] = it;
    });
    events.forEach(function (ev) {
      var it = byUid[ev.uid];
      if (it) {
        var mine = itemDue(it);
        if (mine === ev.due) {
          if (it.moodleDue !== ev.due) out.update.push({ ev: ev, item: it });
        } else if (it.moodleDue === mine) out.update.push({ ev: ev, item: it });
        else if (it.moodleKept !== ev.due)
          out.conflict.push({ ev: ev, item: it });
      } else if (seen[ev.uid]) out.skipped.push({ ev: ev });
      else if (!ev.work) out.other.push({ ev: ev });
      else open.push(ev);
    });
    // Best matches first, and each calendar item can only be used once.
    var pairs = [];
    open.forEach(function (ev) {
      items.forEach(function (it) {
        if (it.moodleUid || !opts.isWork(it)) return;
        var score = likeness(ev, it, opts.itemCourse(it));
        if (score)
          pairs.push({
            ev: ev,
            item: it,
            score: score,
            days: daysApart(ev.due, itemDue(it)),
          });
      });
    });
    pairs.sort(function (a, b) {
      return b.score - a.score || a.days - b.days;
    });
    var usedEv = {},
      usedItem = {};
    pairs.forEach(function (p) {
      if (usedEv[p.ev.uid] || usedItem[p.item.id]) return;
      usedEv[p.ev.uid] = usedItem[p.item.id] = true;
      (p.score > 1 ? out.link : out.maybe).push({ ev: p.ev, item: p.item });
    });
    open.forEach(function (ev) {
      if (usedEv[ev.uid]) return;
      (ev.due < opts.now ? out.past : out.add).push({ ev: ev });
    });
    return out;
  }

  // ── Changing the calendar ──
  function newItem(ev) {
    var day = ev.due.slice(0, 10),
      it;
    it = {
      // The same on every device, so two syncs at once can't add it twice.
      id: "moodle-" + ev.uid,
      moodleUid: ev.uid,
      moodleDue: ev.due,
      title: ev.title,
      date: ev.posted || day,
      endDate: day,
      kind: "assignment",
      start: "",
      end: ev.due.slice(11),
      location: "",
      linkedExamId: "",
      linkedAssignmentId: "",
      submitted: false,
      remindersEnabled: true,
      course: ev.course,
      presentationLimitMinutes: 0,
      priority: "medium",
      difficulty: "medium",
      estimatedHours: 2,
      notes: ev.notes,
      resourceUrl: "",
      rubricUrl: "",
      submissionUrl: "",
      reminderDays: [7, 3, 1, 0],
      subtasks: [],
    };
    if (ev.posted) it.moodleStart = ev.posted;
    return it;
  }
  // Assignments added before start days were read began on their due day. Only
  // those are corrected: never a student's own item, or one they gave a start.
  // Set once, so a later edit in Moodle doesn't move the start.
  function fillStart(it, ev) {
    if (
      !ev.posted ||
      it.moodleStart ||
      it.id !== "moodle-" + ev.uid ||
      it.date !== (it.endDate || it.date) ||
      ev.posted > it.date
    )
      return;
    it.endDate = it.date;
    it.date = it.moodleStart = ev.posted;
  }
  function useMoodleDate(it, ev) {
    var day = ev.due.slice(0, 10),
      oneDay =
        (!it.endDate || it.date === it.endDate) && it.date !== it.moodleStart;
    it.endDate = day;
    if (oneDay || it.date > day) it.date = day;
    it.end = ev.due.slice(11);
    it.moodleDue = ev.due;
    delete it.moodleKept;
  }
  // Connects a student's own item. Nothing they wrote changes.
  function link(it, ev) {
    it.moodleUid = ev.uid;
    if (itemDue(it) === ev.due) it.moodleDue = ev.due;
  }

  // ── Submissions, from the Chrome extension (extensions/moodle-submissions) ──
  // Moodle's feed doesn't say what was submitted. The extension reads it from
  // the assignment page: { id, at, due, user, names }.
  function plain(s) {
    return (
      " " +
      String(s || "")
        .toLowerCase()
        .replace(/[^a-z0-9\u0600-\u06ff]+/g, " ")
        .trim() +
      " "
    );
  }
  // The one item this submission belongs to, or null if that isn't clear.
  function submittedItem(sub, events, items, opts) {
    var names = sub.names.map(plain),
      codes = names.join("").match(/ [a-z]{2,6} ?\d{3}[a-z]?(?= )/g) || [],
      // Same rule as dueOf: midnight is the night before.
      dueMs = Date.parse(sub.due) + 3 * 3600000,
      due = dueMs
        ? new Date(dueMs - (dueMs % 86400000 ? 0 : 60000))
            .toISOString()
            .slice(0, 16)
        : "",
      best = null,
      top = 0,
      tie = false;
    codes = codes.map(function (c) {
      return c.replace(/ /g, "");
    });
    items.forEach(function (it) {
      if (!opts.isWork(it)) return;
      var ev = events.find(function (e) {
          return e.uid === it.moodleUid;
        }),
        course = plain((ev && ev.course) || opts.itemCourse(it)).replace(
          / /g,
          "",
        ),
        sameCourse = Boolean(course) && codes.indexOf(course) > -1,
        sameDue =
          Boolean(due) &&
          (due === itemDue(it) ||
            due === it.moodleDue ||
            (ev && due === ev.due)),
        title = 0;
      [it.title, ev && ev.title].forEach(function (t) {
        t = plain(t);
        if (!t.trim()) return;
        names.forEach(function (n) {
          if (n === t) title = Math.max(title, 1000);
          else if (n.indexOf(t) > -1) title = Math.max(title, t.length);
        });
      });
      if (!title || !(sameCourse || sameDue)) return;
      if (course && codes.length && !sameCourse) return;
      var score = title + (sameDue ? 5000 : 0) + (sameCourse ? 2000 : 0);
      tie = score === top;
      if (score > top) {
        top = score;
        best = it;
      }
    });
    return tie ? null : best;
  }
  // True if something changed. A time the student entered is never replaced.
  function markSubmitted(it, at) {
    if (it.partOnly) {
      if (it.groupSubmittedAt && it.groupSubmittedAt !== it.moodleSubmitted)
        return false;
      it.groupSubmittedAt = it.moodleSubmitted = at;
      return true;
    }
    if (it.submitted && it.submittedAt && it.submittedAt !== it.moodleSubmitted)
      return false;
    if (it.submitted && it.submittedAt === at) return false;
    it.submitted = true;
    it.submittedAt = it.moodleSubmitted = at;
    return true;
  }

  var api = {
    parseLink: parseLink,
    parseFeed: parseFeed,
    likeness: likeness,
    plan: plan,
    newItem: newItem,
    useMoodleDate: useMoodleDate,
    fillStart: fillStart,
    link: link,
    submittedItem: submittedItem,
    markSubmitted: markSubmitted,
    itemDue: itemDue,
  };
  if (typeof module === "object" && module.exports) {
    module.exports = api;
    return;
  }

  // ── The page ──
  var EXPORT_PAGE = "https://lms.psu.edu.sa/calendar/export.php",
    EVERY = 15 * 60000,
    ERRORS = {
      bad_link:
        "That isn't a PSU Moodle calendar link. Copy the whole address from Moodle's export page.",
      link_rejected:
        "Moodle didn't accept this link. If you changed your password, get a new link and replace it here.",
      signed_out: "Sign in again, then try once more.",
      moodle_down: "Moodle isn't responding right now. Try again later.",
      busy: "Couldn't sync right now. Try again later.",
    };
  var host = null,
    win = null,
    busy = false,
    autoFor = "",
    lastEvents = null,
    lastError = "",
    returnTo = null,
    inbox = [];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function button(text, cls, run) {
    var b = el("button", "btn " + cls, text);
    b.type = "button";
    b.addEventListener("click", run);
    return b;
  }
  function currentPlan() {
    var d = new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 16);
    return plan(lastEvents || [], host.items, host.state, {
      now: d,
      isWork: host.isWork,
      itemCourse: host.itemCourse,
    });
  }
  function when(due) {
    var d = new Date(due + ":00Z");
    return d.toLocaleString(
      (document.documentElement.lang || "").indexOf("ar") === 0
        ? "ar-u-ca-gregory-nu-latn"
        : "en-US",
      {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC",
      },
    );
  }

  function fetchEvents(url) {
    return host.user
      .getIdToken()
      .then(function (token) {
        return fetch("/api/moodle-calendar", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify({ url: url }),
        });
      })
      .then(function (res) {
        if (res.ok) return res.text().then(parseFeed);
        return res
          .json()
          .catch(function () {
            return {};
          })
          .then(function (b) {
            throw { code: b.error };
          });
      });
  }
  function errorText(e) {
    return ERRORS[e && e.code] || ERRORS.busy;
  }
  function stateWith(changes, uids) {
    var s = Object.assign({ url: "", lastSync: 0 }, host.state, changes);
    s.seen = Object.assign({}, s.seen);
    (uids || []).forEach(function (u) {
      s.seen[u] = 1;
    });
    return s;
  }

  // Everything that is certain happens without asking.
  function applyCertain() {
    var p = currentPlan(),
      uids = [];
    p.update.forEach(function (x) {
      useMoodleDate(x.item, x.ev);
    });
    lastEvents.forEach(function (ev) {
      host.items.forEach(function (it) {
        if (it.moodleUid === ev.uid) fillStart(it, ev);
      });
    });
    p.link.forEach(function (x) {
      link(x.item, x.ev);
      uids.push(x.ev.uid);
    });
    p.add.forEach(function (x) {
      host.items.push(newItem(x.ev));
      uids.push(x.ev.uid);
    });
    return host
      .save(stateWith({ lastSync: Date.now() }, uids))
      .then(function () {
        return p;
      });
  }
  function sync(manual) {
    if (busy || !host.state.url) return Promise.resolve();
    busy = true;
    lastError = "";
    renderBar();
    var who = host.user.uid;
    return fetchEvents(host.state.url)
      .then(function (events) {
        if (!host.user || host.user.uid !== who) return;
        lastEvents = events;
        return applyCertain().then(function (p) {
          var n = p.add.length;
          if (n)
            host.toast(
              n === 1
                ? "1 new assignment from Moodle"
                : n + " new assignments from Moodle",
            );
          else if (manual) host.toast("Moodle is up to date");
        });
      })
      .catch(function (e) {
        lastError = errorText(e);
      })
      .then(function () {
        busy = false;
        renderBar();
        handleInbox();
        if (manual && win) showManage();
      });
  }

  // Submissions wait here until the calendar and the Moodle list are loaded.
  function receive(list) {
    if (!Array.isArray(list)) return;
    inbox = list.slice(0, 200).filter(function (s) {
      return (
        s &&
        /^\d{1,12}$/.test(s.id) &&
        Date.parse(s.at) <= Date.now() + 60000 &&
        Array.isArray(s.names)
      );
    });
    handleInbox();
  }
  function handleInbox() {
    if (!inbox.length || !host || !host.user || busy) return;
    if (host.state.url && !lastEvents && !lastError) {
      sync(false);
      return;
    }
    var mine = (/[?&]userid=(\d+)/.exec(host.state.url || "") || [])[1],
      changed = [],
      done = [];
    inbox.forEach(function (s) {
      // Someone else's Moodle on a shared computer.
      if (mine && s.user && s.user !== mine) return;
      var it = submittedItem(s, lastEvents || [], host.items, host);
      if (!it) return;
      if (markSubmitted(it, new Date(s.at).toISOString())) changed.push(it);
      done.push({ id: s.id, at: s.at });
    });
    inbox = [];
    if (!done.length) return;
    (changed.length ? host.save(host.state) : Promise.resolve()).then(
      function () {
        window.postMessage(
          { type: "shoug-moodle-done", list: done },
          location.origin,
        );
        if (changed.length)
          host.toast(
            changed.length === 1
              ? "Marked as submitted from Moodle"
              : changed.length + " assignments marked as submitted from Moodle",
          );
      },
      function () {},
    );
  }

  // ── Window ──
  function close() {
    if (!win) return;
    win.remove();
    win = null;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKey, true);
    if (returnTo && returnTo.isConnected) returnTo.focus();
  }
  function onKey(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      close();
      return;
    }
    if (e.key !== "Tab" || !win) return;
    var all = [].slice.call(
        win.querySelectorAll("button:not(:disabled),a[href],input,select"),
      ),
      first = all[0],
      last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  function open(title, sub) {
    if (!win) {
      returnTo = document.activeElement;
      win = el("div", "class-remove-editor open");
      win.id = "moodle-editor";
      win.setAttribute("data-ar-own", "");
      win.addEventListener("mousedown", function (e) {
        if (e.target === win) close();
      });
      document.body.appendChild(win);
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", onKey, true);
    }
    win.textContent = "";
    var form = el("section", "exam-form"),
      head = el("div", "exam-form-head"),
      names = el("div"),
      h = el("div", "exam-form-title", title),
      x = el("button", "day-sheet-close", "×"),
      body = el("div", "exam-form-body");
    form.setAttribute("role", "dialog");
    form.setAttribute("aria-modal", "true");
    form.setAttribute("aria-labelledby", "moodle-title");
    h.id = "moodle-title";
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    x.addEventListener("click", close);
    names.append(h, el("div", "day-sheet-sub", sub));
    head.append(names, x);
    form.append(head, body);
    win.appendChild(form);
    x.focus();
    return body;
  }

  function showConnect() {
    var body = open(
        "Connect Moodle",
        "Your assignments and due dates, added for you.",
      ),
      steps = el("ol", "moodle-steps");
    [
      "Open Moodle's export page and sign in.",
      "Choose All events, then Recent and next 60 days.",
      "Press Get calendar URL (not Export) and copy the link.",
      "Paste it here.",
    ].forEach(function (t) {
      steps.appendChild(el("li", "", t));
    });
    var a = el("a", "btn muted", "Open Moodle export page");
    a.href = EXPORT_PAGE;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    var field = el("div", "field"),
      label = el("label", "", "Your Moodle calendar link"),
      input = el("input"),
      msg = el("div", "moodle-error");
    input.id = label.htmlFor = "moodle-link";
    input.type = "text";
    input.dir = "ltr";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder =
      "https://lms.psu.edu.sa/calendar/export_execute.php?...";
    msg.setAttribute("role", "alert");
    field.append(label, input);
    var go = button("Check link", "solid", function () {
      var url = parseLink(input.value);
      msg.textContent = url ? "" : ERRORS.bad_link;
      if (!url || busy) return;
      busy = true;
      go.disabled = true;
      go.textContent = "Checking...";
      fetchEvents(url)
        .then(function (events) {
          busy = false;
          lastEvents = events;
          if (win && win.contains(input)) showReview(url);
        })
        .catch(function (e) {
          busy = false;
          msg.textContent = errorText(e);
          go.disabled = false;
          go.textContent = "Check link";
        });
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") go.click();
    });
    var actions = el("div", "day-card-actions");
    actions.append(
      go,
      button("Cancel", "muted", host.state.url ? showManage : close),
    );
    body.append(
      steps,
      a,
      field,
      msg,
      el(
        "p",
        "panel-sub",
        "This link lets anyone who has it see your Moodle calendar, so don't share it. It is saved in your private record. Your PSU password is never needed.",
      ),
      actions,
    );
    input.focus();
  }

  // Lists what was found. Nothing changes until the student presses Save.
  function showReview(newUrl, withSkipped) {
    var p = currentPlan(),
      picks = [],
      body = open(
        newUrl ? "Review your Moodle assignments" : "Moodle items to check",
        "Nothing changes until you press Save.",
      );
    function section(title, list, make) {
      if (!list.length) return;
      body.appendChild(el("div", "moodle-heading", title));
      var box = el("div", "list");
      list.forEach(function (x) {
        box.appendChild(make(x));
      });
      body.appendChild(box);
    }
    function describe(x) {
      var d = el("div", "moodle-what");
      d.append(
        el("div", "item-title", x.ev.title),
        el(
          "div",
          "item-meta",
          [x.ev.course, when(x.ev.due)].filter(Boolean).join(" · "),
        ),
      );
      return d;
    }
    function tick(checked) {
      return function (x) {
        var row = el("label", "item moodle-row"),
          box = el("input");
        box.type = "checkbox";
        box.checked = checked;
        row.append(box, describe(x));
        picks.push(function () {
          return { x: x, act: box.checked ? "add" : "skip" };
        });
        return row;
      };
    }
    function choose(options, first) {
      return function (x) {
        var row = el("div", "item moodle-row"),
          what = describe(x),
          mine = el("div", "item-meta"),
          field = el("div", "field"),
          sel = el("select");
        mine.append(
          el("span", "", "In your calendar:"),
          document.createTextNode(" "),
          el("bdi", "", x.item.title || ""),
          document.createTextNode(" · " + when(itemDue(x.item))),
        );
        what.appendChild(mine);
        options.forEach(function (o) {
          var opt = el("option", "", o[1]);
          opt.value = o[0];
          sel.appendChild(opt);
        });
        sel.value = first;
        sel.setAttribute("aria-label", x.ev.title);
        field.appendChild(sel);
        row.append(what, field);
        picks.push(function () {
          return { x: x, act: sel.value };
        });
        return row;
      };
    }
    var same = [
      ["link", "Same assignment"],
      ["add", "Different, add it"],
      ["skip", "Don't add"],
    ];
    section("New", p.add, tick(true));
    section(
      "Is this the same assignment?",
      p.maybe,
      choose([["", "Choose..."]].concat(same), ""),
    );
    section("Already in your calendar", p.link, choose(same, "link"));
    section(
      "Moodle has a different due date",
      p.conflict,
      choose(
        [
          ["", "Choose..."],
          ["date", "Use Moodle's date"],
          ["keep", "Keep my date"],
        ],
        "",
      ),
    );
    section("Already past due", p.past, tick(false));
    section("Not assignments (forms, quizzes)", p.other, tick(false));
    if (withSkipped) section("Skipped or deleted", p.skipped, tick(false));
    if (!body.childNodes.length)
      body.appendChild(
        el(
          "p",
          "panel-sub",
          "Nothing to review right now. New assignments will appear by themselves.",
        ),
      );
    var actions = el("div", "day-card-actions"),
      save = button(newUrl ? "Save and connect" : "Save", "solid", function () {
        save.disabled = true;
        var uids = [];
        picks.forEach(function (read) {
          var r = read(),
            ev = r.x.ev,
            // The calendar may have reloaded while this window was open.
            it =
              r.x.item &&
              host.items.find(function (i) {
                return i.id === r.x.item.id;
              }),
            there = host.items.some(function (i) {
              return i.moodleUid === ev.uid;
            });
          if (!r.act) return;
          if (r.act === "date" && it) useMoodleDate(it, ev);
          else if (r.act === "keep" && it) it.moodleKept = ev.due;
          else if (!there && r.act === "link" && it) link(it, ev);
          else if (!there && r.act === "add") host.items.push(newItem(ev));
          uids.push(ev.uid);
        });
        host
          .save(
            stateWith(
              newUrl ? { url: newUrl, lastSync: Date.now() } : {},
              uids,
            ),
          )
          .then(function () {
            close();
            lastError = "";
            renderBar();
            host.toast(newUrl ? "Moodle connected" : "Saved");
          })
          .catch(function () {
            save.disabled = false;
          });
      });
    actions.append(save, button("Cancel", "muted", close));
    body.appendChild(actions);
  }

  function waiting(p) {
    return p.maybe.length + p.conflict.length;
  }
  function showManage() {
    if (!host.state.url) return showConnect();
    var body = open("Moodle", "Syncs when you open your calendar."),
      p = currentPlan(),
      actions = el("div", "day-card-actions");
    if (lastError) body.appendChild(el("div", "moodle-error", lastError));
    if (host.state.lastSync) {
      var line = el("p", "panel-sub");
      line.append(
        el("span", "", "Last synced:"),
        document.createTextNode(
          " " +
            when(
              new Date(host.state.lastSync + 3 * 3600000)
                .toISOString()
                .slice(0, 16),
            ),
        ),
      );
      body.appendChild(line);
    }
    actions.appendChild(
      button("Sync now", "solid", function (e) {
        e.target.disabled = true;
        sync(true);
      }),
    );
    if (waiting(p))
      actions.appendChild(
        button("Check items", "solid", function () {
          showReview("");
        }),
      );
    if (p.skipped.length + p.past.length + p.other.length)
      actions.appendChild(
        button("Show skipped items", "muted", function () {
          showReview("", true);
        }),
      );
    actions.append(
      button("Replace link", "muted", showConnect),
      button("Disconnect", "danger", function () {
        host.save(stateWith({ url: "", lastSync: 0 })).then(
          function () {
            lastEvents = null;
            lastError = "";
            close();
            renderBar();
            host.toast("Moodle disconnected. Your assignments stay.");
          },
          function () {},
        );
      }),
    );
    body.appendChild(actions);
  }

  function renderBar() {
    var btn = document.getElementById("moodle-btn"),
      note = document.getElementById("moodle-note");
    if (!btn || !host) return;
    var on = Boolean(host.state.url),
      n = on && lastEvents ? waiting(currentPlan()) : 0,
      label = on ? "Moodle" : "Connect Moodle",
      text = !on
        ? ""
        : busy
          ? "Syncing with Moodle..."
          : lastError ||
            (n === 1
              ? "1 Moodle item needs checking"
              : n
                ? n + " Moodle items need checking"
                : "");
    if (btn.textContent.trim() !== label) btn.textContent = label;
    if (note.textContent !== text) note.textContent = text;
    note.hidden = !text;
  }

  // Called by the calendar whenever its saved data arrives.
  window.__shougMoodle = {
    ready: function (h) {
      host = h;
      var who = host.user && host.user.uid;
      if (autoFor !== who) {
        autoFor = who;
        lastEvents = null;
        lastError = "";
        close();
        if (Date.now() - (host.state.lastSync || 0) > EVERY) sync(false);
        // The extension answers with anything waiting.
        window.postMessage({ type: "shoug-moodle-ready" }, location.origin);
      }
      renderBar();
    },
  };
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#moodle-btn");
    if (!b || !host || !host.user) return;
    if (host.state.url) showManage();
    else showConnect();
  });
  window.addEventListener("message", function (e) {
    if (e.source !== window || !e.data) return;
    if (e.data.type === "shoug-moodle-submissions") receive(e.data.list);
  });
  document.dispatchEvent(new CustomEvent("shoug:moodle-ready"));
})();
