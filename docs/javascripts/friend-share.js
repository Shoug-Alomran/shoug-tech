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

  /** The semester to share: the one chosen on the Friends page, else newest. */
  function pickTerm(classes) {
    var list = terms(classes);
    var saved = "";
    try {
      saved = localStorage.getItem(TERM_KEY) || "";
    } catch (e) {}
    return list.indexOf(saved) > -1 ? saved : list[0] || "";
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
    classesFor: classesFor,
    termLabel: termLabel,
  };
})();
