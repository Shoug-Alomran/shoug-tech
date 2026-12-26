/**
 * The admin home (/admin/) and question reports (/admin/reports/).
 *
 * Both pages show content only to the account in courseCommerce/ethics.adminUid
 * with a verified email. That check here only decides what to display: the
 * Firestore rules (transferAdmin()) are what refuse everyone else's reads.
 * Student-written text is inserted with textContent, never as HTML.
 */
(function () {
  "use strict";
  var page = document.body.getAttribute("data-admin-page");
  var $ = function (id) {
    return document.getElementById(id);
  };
  var REASONS = {
    answer: "Wrong answer",
    unclear: "Unclear question",
    missing: "Missing option or content",
    chapter: "Wrong chapter",
    other: "Other",
  };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else if (k.slice(0, 2) === "on")
        node.addEventListener(k.slice(2), attrs[k]);
      else node.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) {
      if (c !== null && c !== undefined)
        node.appendChild(
          typeof c === "string" ? document.createTextNode(c) : c,
        );
    });
    return node;
  }

  function status(text, isError) {
    var s = $("ah-status");
    s.textContent = text;
    s.hidden = !text;
    s.classList.toggle("is-error", !!isError);
  }

  function isAdmin(fb, user) {
    if (!user.emailVerified) return Promise.resolve(false);
    return fb
      .firestore()
      .collection("courseCommerce")
      .doc("ethics")
      .get()
      .then(function (snap) {
        return snap.exists && snap.data().adminUid === user.uid;
      });
  }

  // ------------------------------------------------------ stats tracking --
  // Reads the two Ethics progress trackers and the instructor course itself,
  // so the admin home shows whether stats are really being written:
  //   teachProgress (course == ethics)   /learn/?c=ethics player, learn.js
  //   courseProgress/ethics/students     older study pages, course-tracking.js
  var DAY = 86400000;
  function ago(date) {
    if (!date) return "never";
    var ms = Date.now() - date.getTime();
    if (ms < 3600000) return Math.max(1, Math.round(ms / 60000)) + " min ago";
    if (ms < DAY) return Math.round(ms / 3600000) + " h ago";
    return Math.round(ms / DAY) + " days ago";
  }
  function latest(list) {
    var best = null;
    list.forEach(function (d) {
      var x =
        d.lastSeenAt && d.lastSeenAt.toDate ? d.lastSeenAt.toDate() : null;
      if (x && (!best || x > best)) best = x;
    });
    return best;
  }
  function views(list) {
    var sum = 0;
    list.forEach(function (d) {
      Object.keys(d.lessons || {}).forEach(function (id) {
        sum += Number((d.lessons[id] || {}).views) || 0;
      });
    });
    return sum;
  }
  function healthRow(state, title, text) {
    return el("li", { class: "is-" + state }, [
      el("i", { text: state === "ok" ? "✓" : state === "warn" ? "!" : "✕" }),
      el("b", { text: title }),
      el("span", { text: text }),
    ]);
  }
  function trackerRow(title, list) {
    var last = latest(list);
    var fresh = last && Date.now() - last.getTime() < 14 * DAY;
    return healthRow(
      fresh ? "ok" : "warn",
      title,
      list.length +
        " student" +
        (list.length === 1 ? "" : "s") +
        " tracked · " +
        views(list) +
        " lesson views · last write " +
        ago(last) +
        (fresh ? "" : ". Nothing recorded in the last 14 days."),
    );
  }
  function failRow(title, error) {
    return healthRow(
      "bad",
      title,
      "Couldn't read it (" +
        ((error && error.code) || (error && error.message) || "error") +
        "). If it says permission-denied, the live Firestore rules are missing this collection: paste firebase/firestore.rules in the console.",
    );
  }
  function loadHealth(db) {
    var host = $("ah-health");
    var badge = $("ah-lessons");
    var lessons = db
      .collection("teachCourses")
      .doc("ethics")
      .collection("lessons")
      .get();
    var player = db
      .collection("teachProgress")
      .where("course", "==", "ethics")
      .get();
    var pages = db
      .collection("courseProgress")
      .doc("ethics")
      .collection("students")
      .get();
    var data = function (snap) {
      return snap.docs.map(function (d) {
        return d.data();
      });
    };
    var settle = function (p) {
      return p.then(
        function (v) {
          return { ok: true, value: v };
        },
        function (e) {
          return { ok: false, error: e };
        },
      );
    };
    Promise.all([settle(lessons), settle(player), settle(pages)]).then(
      function (r) {
        var rows = [];
        if (!r[0].ok) {
          rows.push(failRow("Lessons in your instructor course", r[0].error));
        } else {
          var all = data(r[0].value);
          var shown = all.filter(function (l) {
            return !l.hidden && l.video;
          }).length;
          badge.textContent = shown ? shown + " lessons" : "No lessons yet";
          badge.classList.toggle("has-items", !shown);
          rows.push(
            shown
              ? healthRow(
                  "ok",
                  "Lessons in your instructor course",
                  shown +
                    " visible lessons with video, so the player has something to track.",
                )
              : healthRow(
                  "bad",
                  "Lessons in your instructor course",
                  "None yet, so the course player has nothing to track. Open Instructors and click “Import Ethics lessons”.",
                ),
          );
        }
        rows.push(
          r[1].ok
            ? trackerRow(
                "Course player tracker (instructor portal stats)",
                data(r[1].value),
              )
            : failRow(
                "Course player tracker (instructor portal stats)",
                r[1].error,
              ),
        );
        rows.push(
          r[2].ok
            ? trackerRow(
                "Study pages tracker (Ethics pages panel)",
                data(r[2].value),
              )
            : failRow("Study pages tracker (Ethics pages panel)", r[2].error),
        );
        host.textContent = "";
        rows.forEach(function (row) {
          host.appendChild(row);
        });
      },
    );
  }

  // ---------------------------------------------------------------- home --
  function loadHome(fb) {
    var db = fb.firestore();
    if ($("ah-health")) loadHealth(db);
    var pending = $("ah-pending");
    db.collection("courseTransfers")
      .where("status", "==", "pending")
      .limit(10)
      .get()
      .then(function (snap) {
        pending.textContent =
          snap.size >= 10
            ? "10+ waiting"
            : snap.size
              ? snap.size + " waiting"
              : "None waiting";
        pending.classList.toggle("has-items", snap.size > 0);
      })
      .catch(function () {
        pending.textContent = "";
      });
    var reports = $("ah-reports");
    db.collection("questionReports")
      .limit(100)
      .get()
      .then(function (snap) {
        reports.textContent =
          snap.size >= 100
            ? "100+ open"
            : snap.size
              ? snap.size + " open"
              : "None open";
        reports.classList.toggle("has-items", snap.size > 0);
      })
      .catch(function () {
        reports.textContent = "";
      });
  }

  // ------------------------------------------------------------- reports --
  var lastDoc = null;
  function when(ts) {
    var d = ts && ts.toDate ? ts.toDate() : null;
    return d
      ? d.toLocaleString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";
  }

  function reportCard(fb, doc) {
    var d = doc.data();
    var source =
      typeof d.source === "string" && d.source.charAt(0) === "/"
        ? d.source
        : "";
    var card = el("article", { class: "ah-report" }, [
      el("header", null, [
        el("strong", {
          text: String(d.course || "").toUpperCase() + " · Q" + (d.qid || "?"),
        }),
        el("span", {
          class: "ah-chip",
          text: REASONS[d.reason] || d.reason || "Report",
        }),
        el("time", { text: when(d.createdAt) }),
      ]),
      d.question ? el("p", { class: "ah-question", text: d.question }) : null,
      d.note
        ? el("p", { class: "ah-note" }, [
            el("b", { text: "Student note: " }),
            d.note,
          ])
        : null,
      el("footer", null, [
        source
          ? el("a", {
              href: source,
              target: "_blank",
              rel: "noopener",
              text: "Open the question page ↗",
            })
          : null,
        el("button", {
          type: "button",
          text: "Resolve (delete)",
          onclick: function (event) {
            var button = event.currentTarget;
            if (
              !confirm(
                "Delete this report? Do this once the question is fixed or the report is dismissed.",
              )
            )
              return;
            button.disabled = true;
            doc.ref
              .delete()
              .then(function () {
                card.remove();
                if (!$("ah-report-list").children.length)
                  status("No open reports.");
              })
              .catch(function (error) {
                button.disabled = false;
                alert("Couldn't delete: " + error.message);
              });
          },
        }),
      ]),
    ]);
    return card;
  }

  function loadReports(fb, more) {
    var list = $("ah-report-list");
    var query = fb
      .firestore()
      .collection("questionReports")
      .orderBy("createdAt", "desc")
      .limit(25);
    if (more && lastDoc) query = query.startAfter(lastDoc);
    else list.textContent = "";
    status("Loading reports…");
    query
      .get()
      .then(function (snap) {
        status(!snap.size && !more ? "No open reports." : "");
        snap.forEach(function (doc) {
          list.appendChild(reportCard(fb, doc));
        });
        lastDoc = snap.docs[snap.docs.length - 1] || lastDoc;
        $("ah-more").hidden = snap.size < 25;
      })
      .catch(function (error) {
        status("Couldn't load reports: " + error.message, true);
      });
  }

  // ---------------------------------------------------------------- boot --
  function boot() {
    var fb = window.__shoug_fb;
    fb.auth().onAuthStateChanged(function (user) {
      $("ah-content").hidden = true;
      $("ah-login").hidden = !!user;
      if (!user) {
        status("");
        return;
      }
      status("Checking your account…");
      isAdmin(fb, user)
        .then(function (admin) {
          if (!admin) {
            status(
              user.emailVerified
                ? "This page is for the site administrator."
                : "Verify your email address to use the admin pages.",
              true,
            );
            return;
          }
          status("");
          $("ah-content").hidden = false;
          if (page === "home") loadHome(fb);
          if (page === "reports") loadReports(fb, false);
        })
        .catch(function (error) {
          status("Couldn't check your account: " + error.message, true);
        });
    });
  }

  $("ah-signin").addEventListener("click", function () {
    if (window.__shougOpenAuthModal) window.__shougOpenAuthModal();
    else status("Sign-in is still loading. Try again in a moment.");
  });
  if ($("ah-more"))
    $("ah-more").addEventListener("click", function () {
      loadReports(window.__shoug_fb, true);
    });
  if ($("ah-refresh"))
    $("ah-refresh").addEventListener("click", function () {
      loadReports(window.__shoug_fb, false);
    });
  if (window.__shoug_fb) boot();
  else window.addEventListener("shoug:fb", boot, { once: true });
})();
