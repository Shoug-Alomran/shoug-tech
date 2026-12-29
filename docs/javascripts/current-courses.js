/**
 * The courses a signed-in student is taking this semester, for study pages.
 *
 * The semester comes from psu-academic-calendar.js: the one running today, or
 * between semesters the next to start. The courses are the calendar's classes
 * for that semester (users/{uid}/private/data, which only the student can
 * read), or, with no classes there, the ungraded courses the transcript has in
 * it. Nothing is written to the account.
 *
 *   ShougCurrentCourses.term()            { id: "262", start, end } or null
 *   ShougCurrentCourses.saved()           last known answer for this semester
 *   ShougCurrentCourses.load(fb, user)    Promise of { term, courses }
 *   ShougCurrentCourses.forget()          on sign-out
 *
 * courses holds site course codes, such as "SE322".
 */
(function () {
  "use strict";
  if (window.ShougCurrentCourses) return;

  var KEY = "shoug-current-courses"; // so a page can draw before sign-in resolves
  // Where this site's course code differs from the registrar's.
  var SITE_CODE = { ETHC303: "ETHCS303" };

  function today() {
    var d = new Date();
    return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
      .map(function (n) {
        return String(n).padStart(2, "0");
      })
      .join("-");
  }

  function term() {
    var cal = window.SHOUG_PSU_ACADEMIC_CALENDAR;
    var dates = {};
    ((cal && cal.events) || []).forEach(function (e) {
      var m = /^psu-(\d{3})-(classes-begin|classes-end|finals)$/.exec(e.id);
      if (!m) return;
      var t = (dates[m[1]] = dates[m[1]] || { id: m[1], start: "", end: "" });
      if (m[2] === "classes-begin") t.start = e.date;
      else if ((e.endDate || e.date) > t.end) t.end = e.endDate || e.date;
    });
    return (
      Object.keys(dates)
        .map(function (id) {
          return dates[id];
        })
        .filter(function (t) {
          return t.start && t.end >= today();
        })
        .sort(function (a, b) {
          return a.start < b.start ? -1 : 1;
        })[0] || null
    );
  }

  function code(value) {
    var m = String(value || "")
      .toUpperCase()
      .match(/([A-Z]{2,6})\s*-?\s*(\d{3})/);
    return m ? SITE_CODE[m[1] + m[2]] || m[1] + m[2] : "";
  }

  function pick(data, id) {
    var record = (data.academicRecord && data.academicRecord.courses) || {};
    var finished = {};
    var listed = [];
    Object.keys(record).forEach(function (key) {
      var c = record[key];
      if (!c || String(c.term) !== id) return;
      if (c.letter || c.finished === true) finished[code(key)] = true;
      else if (!c.planned) listed.push(code(key));
    });
    var classes = (
      Array.isArray(data.calendarClassSchedules)
        ? data.calendarClassSchedules
        : []
    )
      .filter(function (c) {
        return c && String(c.termId) === id;
      })
      .map(function (c) {
        return code(c.title);
      });
    // Dropped or already graded this semester: no longer being taken.
    function taking(list) {
      return list
        .filter(function (c, i) {
          return c && !finished[c] && list.indexOf(c) === i;
        })
        .sort();
    }
    var mine = taking(classes);
    return mine.length ? mine : taking(listed);
  }

  function saved() {
    var now = term();
    try {
      var x = JSON.parse(localStorage.getItem(KEY));
      if (x && now && x.term === now.id && Array.isArray(x.courses)) return x;
    } catch (e) {}
    return null;
  }

  function forget() {
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
  }

  function load(fb, user) {
    var now = term();
    if (!now) return Promise.resolve({ term: "", courses: [] });
    return fb
      .firestore()
      .collection("users")
      .doc(user.uid)
      .collection("private")
      .doc("data")
      .get()
      .then(function (snap) {
        var found = {
          term: now.id,
          courses: pick((snap.exists && snap.data()) || {}, now.id),
        };
        try {
          localStorage.setItem(KEY, JSON.stringify(found));
        } catch (e) {}
        return found;
      });
  }

  window.ShougCurrentCourses = {
    term: term,
    saved: saved,
    load: load,
    forget: forget,
  };
})();
