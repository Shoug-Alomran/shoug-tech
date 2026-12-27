/**
 * Keeps friendShare/{me} (what approved friends see of your classes) in step
 * with your calendar. Friends can't read the calendar itself, only this copy,
 * so every page that changes classes calls ShougFriendShare.sync() after
 * saving: the schedule planner, the calendar, and the Friends page (friends.js).
 */
(function () {
  "use strict";

  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu"];
  var TERM_KEY = "shoug-friends-term"; // semester chosen on the Friends page

  function L(en, ar) {
    return (document.documentElement.lang || "").indexOf("ar") === 0 ? ar : en;
  }
  function time(v) {
    var m = /^(\d{1,2}):(\d{2})/.exec(v || "");
    return m ? m[1].padStart(2, "0") + ":" + m[2] : "";
  }
  function dayIndex(d) {
    if (typeof d === "number") return d >= 0 && d <= 4 ? d : -1;
    return DAY_KEYS.indexOf(
      String(d || "")
        .toLowerCase()
        .slice(0, 3),
    );
  }

  function termLabel(id) {
    var m = /^(\d{2})(\d)$/.exec(id || "");
    if (!m) return id ? L("Term ", "الفصل ") + id : "";
    var names = {
      1: L("First semester", "الفصل الأول"),
      2: L("Second semester", "الفصل الثاني"),
      3: L("Summer", "الصيفي"),
    };
    return (names[m[2]] || L("Term ", "الفصل ") + m[2]) + " 20" + m[1];
  }

  /** Semesters that have classes, newest first. */
  function terms(classes) {
    var seen = {};
    classes.forEach(function (c) {
      if (c.termId) seen[c.termId] = true;
    });
    return Object.keys(seen).sort().reverse();
  }

  /** PSU term dates from psu-academic-calendar.js: { "262": { start, end } }. */
  function termDates() {
    var cal = window.SHOUG_PSU_ACADEMIC_CALENDAR;
    var out = {};
    ((cal && cal.events) || []).forEach(function (e) {
      var m = /^psu-(\d+)-(classes-begin|classes-end|finals)$/.exec(e.id || "");
      if (!m) return;
      var t = (out[m[1]] = out[m[1]] || {});
      if (m[2] === "classes-begin") t.start = e.date;
      else {
        var end = e.endDate || e.date;
        if (!t.end || end > t.end) t.end = end;
      }
    });
    return out;
  }

  /** Of the semesters that have classes: the one running today, else the next
   *  one to start, else the newest. Planning a future semester (or adding one
   *  by mistake) doesn't replace what friends see of the current one. */
  function defaultTerm(list) {
    var dates = termDates();
    var d = new Date();
    var today =
      d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    var known = list.filter(function (t) {
      return dates[t] && dates[t].start && dates[t].end;
    });
    var now = known.filter(function (t) {
      return dates[t].start <= today && today <= dates[t].end;
    })[0];
    if (now) return now;
    var next = known
      .filter(function (t) {
        return dates[t].start > today;
      })
      .sort(function (a, b) {
        return dates[a].start < dates[b].start ? -1 : 1;
      })[0];
    return next || list[0] || "";
  }

  /** The semester to share: the one chosen on the Friends page, else the
   *  current one (see defaultTerm). */
  function pickTerm(classes) {
    var list = terms(classes);
    var saved = "";
    try {
      saved = localStorage.getItem(TERM_KEY) || "";
    } catch (e) {}
    // A choice for a semester that has since ended no longer applies.
    var dates = termDates()[saved];
    if (dates && dates.end && dates.end < new Date().toISOString().slice(0, 10)) saved = "";
    return list.indexOf(saved) > -1 ? saved : defaultTerm(list);
  }

  function classesFor(classes, termId, withRooms) {
    var seen = {};
    return classes
      .filter(function (c) {
        return !termId || !c.termId || c.termId === termId;
      })
      .map(function (c) {
        return {
          title: String(c.title || "").slice(0, 60),
          days: (Array.isArray(c.days) ? c.days : [c.days])
            .map(dayIndex)
            .filter(function (d) {
              return d > -1;
            }),
          start: time(c.start),
          end: time(c.end),
          room: withRooms ? String(c.location || "").slice(0, 40) : "",
        };
      })
      .filter(function (c) {
        var k = c.title + c.days.join() + c.start + c.end;
        if (!c.title || !c.days.length || !c.start || !c.end || seen[k])
          return false;
        seen[k] = true;
        return true;
      })
      .slice(0, 80);
  }

  // Firestore may return a map's keys in another order, so compare by field.
  function signature(classes) {
    return JSON.stringify(
      (classes || []).map(function (c) {
        return [c.title, c.days, c.start, c.end, c.room];
      }),
    );
  }

  /**
   * Updates the shared copy from a full list of calendar classes. Does nothing
   * for someone who never opened Friends (no copy yet) or turned sharing off.
   * addedTerm: a semester just added, which replaces an older chosen one.
   * Resolves to true when the copy was rewritten.
   */
  function sync(fb, uid, classes, addedTerm) {
    classes = (classes || []).filter(Boolean);
    if (addedTerm)
      try {
        if ((localStorage.getItem(TERM_KEY) || addedTerm) < addedTerm)
          localStorage.removeItem(TERM_KEY);
      } catch (e) {}
    var termId = pickTerm(classes);
    var db = fb.firestore();
    var ref = db.collection("friendShare").doc(uid);
    // A transaction, so a free-time slot posted meanwhile isn't lost.
    return db.runTransaction(function (tx) {
      return tx.get(ref).then(function (snap) {
        var old = snap.exists ? snap.data() : null;
        if (!old || old.shareClasses === false) return false;
        var next = classesFor(classes, termId, old.showRooms === true);
        if (signature(next) === signature(old.classes)) return false;
        tx.update(ref, {
          classes: next,
          termLabel: termLabel(termId),
          updatedAt: fb.firestore.FieldValue.serverTimestamp(),
        });
        return true;
      });
    });
  }

  window.ShougFriendShare = {
    sync: sync,
    terms: terms,
    pickTerm: pickTerm,
    defaultTerm: defaultTerm,
    classesFor: classesFor,
    termLabel: termLabel,
  };
})();
