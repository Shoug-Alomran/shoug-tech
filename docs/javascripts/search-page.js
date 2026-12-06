/**
 * /search/ — every mention of a word across the site, grouped by course.
 * Uses deep-search.js. URL state: ?q=bits&course=CS331&kind=Breakdown
 */
(function () {
  "use strict";

  var D = window.ShougDeepSearch;
  var form = document.getElementById("fts-form");
  var input = document.getElementById("fts-q");
  var summary = document.getElementById("fts-summary");
  var courseChips = document.getElementById("fts-courses");
  var kindChips = document.getElementById("fts-kinds");
  var list = document.getElementById("fts-results");
  var moreBtn = document.getElementById("fts-more");
  if (!D || !form) return;

  var PAGE = 20; // documents rendered per "show more"
  var SNIPPETS = 3; // matches shown per document before "show all"
  var state = { q: "", course: "", kind: "" };
  var current = null; // {result, order, shown}
  var runToken = 0;
  var esc = D.esc;

  function readUrl() {
    var p = new URLSearchParams(location.search);
    state.q = (p.get("q") || "").trim();
    state.course = (p.get("course") || "").toUpperCase();
    state.kind = p.get("kind") || "";
  }

  function writeUrl(push) {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.course) p.set("course", state.course);
    if (state.kind) p.set("kind", state.kind);
    var url = location.pathname + (p.toString() ? "?" + p : "");
    history[push ? "pushState" : "replaceState"](null, "", url);
    document.title =
      (state.q ? "“" + state.q + "” · " : "") + "Search - SHOUG.TECH";
  }

  function plural(n, word) {
    return n + " " + word + (n === 1 ? "" : word === "match" ? "es" : "s");
  }

  function chip(label, count, active, attrs) {
    return (
      '<button type="button" class="fts-chip' +
      (active ? " is-active" : "") +
      '" ' +
      attrs +
      ' aria-pressed="' +
      (active ? "true" : "false") +
      '">' +
      esc(label) +
      (count !== null ? ' <span class="fts-chip-n">' + count + "</span>" : "") +
      "</button>"
    );
  }

  function renderChips(result) {
    var meta = D.meta();
    var courses = Object.keys(result.courses).sort(function (a, b) {
      return result.courses[b] - result.courses[a];
    });
    var all = courses.reduce(function (n, c) {
      return n + result.courses[c];
    }, 0);
    var html = chip("All courses", all, !state.course, 'data-course=""');
    courses.forEach(function (c) {
      html += chip(
        c || "Other pages",
        result.courses[c],
        state.course === (c || "~"),
        'data-course="' +
          esc(c || "~") +
          '" title="' +
          esc((c && meta.courses[c]) || "") +
          '"',
      );
    });
    if (
      state.course &&
      state.course !== "~" &&
      courses.indexOf(state.course) === -1
    )
      html += chip(
        state.course,
        0,
        true,
        'data-course="' + esc(state.course) + '"',
      );
    courseChips.innerHTML = courses.length > 1 || state.course ? html : "";

    var kinds = Object.keys(result.kinds).sort(function (a, b) {
      return result.kinds[b] - result.kinds[a];
    });
    var kindTotal = kinds.reduce(function (n, k) {
      return n + result.kinds[k];
    }, 0);
    var khtml = chip("All types", kindTotal, !state.kind, 'data-kind=""');
    kinds.forEach(function (k) {
      khtml += chip(
        k,
        result.kinds[k],
        state.kind === k,
        'data-kind="' + esc(k) + '"',
      );
    });
    kindChips.innerHTML = kinds.length > 1 || state.kind ? khtml : "";
  }

  /* Documents grouped by course (biggest first), then by matches. */
  function ordered(result) {
    var groups = {};
    result.docs.forEach(function (x) {
      var c = x.doc[2] || "";
      (groups[c] || (groups[c] = { course: c, total: 0, docs: [] })).docs.push(
        x,
      );
      groups[c].total += x.passages.length;
    });
    var list = Object.keys(groups).map(function (k) {
      return groups[k];
    });
    list.sort(function (a, b) {
      if (!a.course !== !b.course) return a.course ? -1 : 1;
      return b.total - a.total;
    });
    var order = [];
    list.forEach(function (g) {
      g.docs.sort(function (a, b) {
        return b.score - a.score || b.passages.length - a.passages.length;
      });
      g.docs.forEach(function (x, i) {
        order.push({ x: x, group: g, first: i === 0 });
      });
    });
    return order;
  }

  function hitHtml(x, p, item, result) {
    var snip = D.snippet(item[2], result, 260);
    return (
      '<li class="fts-hit"><a href="' +
      esc(D.link(x.doc, item, result)) +
      '">' +
      (item[1]
        ? '<span class="fts-hit-where">' + esc(item[1].slice(0, 90)) + "</span>"
        : "") +
      '<span class="fts-hit-text">' +
      snip.html +
      "</span></a></li>"
    );
  }

  function docHtml(entry, result) {
    var x = entry.x;
    var meta = D.meta();
    var html = "";
    if (entry.first) {
      var g = entry.group;
      var name = g.course ? meta.courses[g.course] || "" : "";
      html +=
        '<h2 class="fts-course" id="course-' +
        esc(g.course || "other") +
        '">' +
        '<span class="fts-course-code">' +
        esc(g.course || "Other pages") +
        "</span>" +
        (name ? '<span class="fts-course-name">' + esc(name) + "</span>" : "") +
        '<span class="fts-course-n">' +
        plural(g.total, "match") +
        " · " +
        plural(g.docs.length, "page") +
        "</span></h2>";
    }
    html +=
      '<article class="fts-doc" data-d="' +
      x.d +
      '">' +
      '<header class="fts-doc-head"><span class="fts-kind">' +
      esc(x.doc[3]) +
      "</span>" +
      '<a class="fts-doc-title" href="' +
      esc(D.link(x.doc, null, result)) +
      '">' +
      esc(x.doc[1]) +
      "</a>" +
      '<span class="fts-doc-n">' +
      plural(x.passages.length, "match") +
      "</span></header>" +
      '<ul class="fts-hits"><li class="fts-loading">Loading…</li></ul>' +
      (x.passages.length > SNIPPETS
        ? '<button type="button" class="fts-all" data-d="' +
          x.d +
          '">Show all ' +
          x.passages.length +
          " matches in this page</button>"
        : "") +
      "</article>";
    return html;
  }

  function fillDoc(el, x, result, limit) {
    var wanted = x.passages.slice(0, limit);
    return D.passages(x.d, wanted).then(function (items) {
      var ul = el.querySelector(".fts-hits");
      ul.innerHTML = wanted
        .map(function (p) {
          return items[p] ? hitHtml(x, p, items[p], result) : "";
        })
        .join("");
    });
  }

  function showMore() {
    if (!current) return;
    var token = runToken;
    var next = current.order.slice(current.shown, current.shown + PAGE);
    var html = next
      .map(function (entry) {
        return docHtml(entry, current.result);
      })
      .join("");
    list.insertAdjacentHTML("beforeend", html);
    next.forEach(function (entry) {
      var el = list.querySelector('.fts-doc[data-d="' + entry.x.d + '"]');
      if (el)
        fillDoc(el, entry.x, current.result, SNIPPETS).catch(function () {
          if (token === runToken)
            el.querySelector(".fts-hits").innerHTML =
              '<li class="fts-loading">Could not load these matches.</li>';
        });
    });
    current.shown += next.length;
    var left = current.order.length - current.shown;
    moreBtn.hidden = left <= 0;
    moreBtn.textContent =
      "Show " + Math.min(left, PAGE) + " more pages (" + left + " left)";
  }

  function run() {
    var token = ++runToken;
    input.value = state.q;
    list.innerHTML = "";
    moreBtn.hidden = true;
    courseChips.innerHTML = kindChips.innerHTML = "";
    current = null;
    if (state.q.length < 2) {
      summary.innerHTML = "Type at least two letters.";
      return;
    }
    summary.innerHTML = "Searching…";
    D.query(state.q, { course: state.course, kind: state.kind })
      .then(function (result) {
        if (token !== runToken) return;
        renderChips(result);
        if (!result.words.length) {
          summary.innerHTML =
            "Those words are too common to search on their own. Add a more specific word.";
          return;
        }
        if (!result.total) {
          summary.innerHTML =
            "No matches for <strong>“" +
            esc(state.q) +
            "”</strong>" +
            (state.course || state.kind ? " with these filters." : ".");
          return;
        }
        var courses = Object.keys(result.courses).filter(Boolean).length;
        summary.innerHTML =
          "<strong>" +
          plural(result.total, "match") +
          "</strong> for <strong>“" +
          esc(result.words.join(" ")) +
          "”</strong> in " +
          plural(result.docs.length, "page") +
          (courses && !state.course
            ? " across " + plural(courses, "course")
            : "") +
          (result.partial
            ? '. <span class="fts-note">No passage has all the words together, so these hold some of them.</span>'
            : ".");
        current = { result: result, order: ordered(result), shown: 0 };
        showMore();
      })
      .catch(function () {
        if (token !== runToken) return;
        summary.innerHTML =
          "Full-text search is unavailable right now. Try again in a moment.";
      });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    state.q = input.value.trim();
    writeUrl(true);
    run();
  });

  courseChips.addEventListener("click", function (e) {
    var b = e.target.closest("[data-course]");
    if (!b) return;
    var c = b.getAttribute("data-course");
    state.course = c;
    state.kind = "";
    writeUrl(true);
    run();
  });

  kindChips.addEventListener("click", function (e) {
    var b = e.target.closest("[data-kind]");
    if (!b) return;
    state.kind = b.getAttribute("data-kind");
    writeUrl(true);
    run();
  });

  list.addEventListener("click", function (e) {
    var b = e.target.closest(".fts-all");
    if (!b || !current) return;
    var d = +b.getAttribute("data-d");
    var x = current.result.docs.filter(function (y) {
      return y.d === d;
    })[0];
    if (!x) return;
    b.disabled = true;
    b.textContent = "Loading…";
    fillDoc(b.closest(".fts-doc"), x, current.result, Infinity).then(
      function () {
        b.remove();
      },
    );
  });

  moreBtn.addEventListener("click", showMore);

  window.addEventListener("popstate", function () {
    readUrl();
    run();
  });

  readUrl();
  writeUrl(false);
  if (state.q) run();
  else {
    summary.innerHTML = "";
    input.focus();
  }
  D.load().catch(function () {});
})();
