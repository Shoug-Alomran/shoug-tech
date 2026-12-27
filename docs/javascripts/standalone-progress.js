/**
 * "Mark as complete" on study documents opened on their own.
 *
 * Most study material is a standalone .html file shown inside a wrapper page;
 * the wrapper carries the site shell and the button, but its "Open in new tab"
 * link opens the bare file, which never loads firebase-auth.js. The site
 * middleware (functions/_middleware.js) adds this script to academic pages.
 *
 * On a bare document it finds the page that presents it (its folder's page,
 * else the parent folder's, whichever embeds or links the file) and records
 * completion there (data/study-doc-pages.json names pages kept elsewhere),
 * so the two share one state; a document presented by a
 * listing, or by nothing, keeps its own address. Then it loads firebase-auth.js
 * in standalone mode for the button.
 *
 * The live site serves an older firebase-auth.js (from the course-access
 * Worker) that ignores window.__shougProgressPath and saves under the file's
 * own address, so the presenting page never showed "Completed". With that copy
 * this script runs the button itself, and once per student it moves completions
 * already saved under file addresses to the pages that present them.
 */
(function () {
  "use strict";

  try {
    if (window.top !== window) return; // the wrapper has the button
  } catch (e) {
    return; // a cross-origin parent: still framed
  }
  var path = window.location.pathname;
  var here = path; // this page as progressUrl() in firebase-auth.js names it
  if (path === "/academics/math/stat101/viewer/" && window.location.search)
    here += "?" + new URLSearchParams(window.location.search).toString();
  if (path.indexOf("/academics/") !== 0) return;

  // ── Which page presents a document ───────────────────────────────────────

  // STAT101 shows its documents through one viewer page, whose address names
  // the document; the course's listings hold those addresses.
  var STAT101 = "/academics/math/stat101/";
  function statViewer(own) {
    var quiz = own.path.indexOf(STAT101 + "exams/") === 0;
    var src = encodeURIComponent(own.path.replace(/\.html?$/i, ""));
    return fetch(STAT101 + (quiz ? "exams/chapter-quizzes/" : "slides/"))
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (html) {
        var viewer = STAT101 + "viewer/?";
        var at = html.indexOf(viewer + "src=" + src + ".html&");
        if (at < 0) return own;
        // Only &amp; is decoded: a bare "&section" would become "§ion".
        var href = html.slice(at, html.indexOf('"', at)).replace(/&amp;/g, "&");
        // Written the way progressUrl() in firebase-auth.js writes it.
        var query = new URLSearchParams(href.split("?")[1]);
        return {
          path: viewer + query.toString(),
          title: "STAT101 | " + query.get("title"),
        };
      });
  }

  function titleIn(html) {
    var title = /<title>([^<]*)/i.exec(html);
    var text = document.createElement("textarea");
    text.innerHTML = title ? title[1] : "";
    return text.value.replace(/^SHOUG\.TECH (\||\/\/|-) /, "").trim();
  }

  // Resolves to { path, title }. No title: the document stands on its own.
  function presenter(docPath) {
    var own = { path: docPath };
    var file = docPath.split("/").pop();
    if (!file) return Promise.resolve(own); // a folder page, not a file
    if (docPath.indexOf(STAT101) === 0) return statViewer(own);

    // Cloudflare Pages serves "/x/notes.html" as "/x/notes"; match either.
    var stem = file.replace(/\.html?$/i, "");
    var linksHere = new RegExp(
      "[\"'/]" +
        stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
        "(?:\\.html?)?[\"'#?]",
    );
    var isListing = /class="[^"]*\bdirectory-container\b/;
    var dir = docPath.slice(0, docPath.length - file.length);
    var candidates = [dir, dir.replace(/[^/]+\/$/, "")];

    function tryPage(i) {
      if (i >= candidates.length || candidates[i].length <= 11)
        return elsewhere();
      return fetch(candidates[i], { credentials: "same-origin" })
        .then(function (response) {
          if (response.ok) return response.text();
          if (response.status === 404) return "";
          throw new Error("HTTP " + response.status);
        })
        .then(function (html) {
          if (!linksHere.test(html)) return tryPage(i + 1);
          // A listing links to many documents; each keeps its own progress.
          if (isListing.test(html)) return own;
          return { path: candidates[i], title: titleIn(html) };
        });
    }

    // Shown by a page in another folder (scripts/build_study_doc_pages.py).
    function elsewhere() {
      return fetch("/data/study-doc-pages.json")
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          return response.json();
        })
        .then(function (pages) {
          var page = pages[docPath.replace(/\.html?$/i, "") + ".html"];
          if (!page) return own;
          return fetch(page, { credentials: "same-origin" })
            .then(function (response) {
              if (!response.ok) throw new Error("HTTP " + response.status);
              return response.text();
            })
            .then(function (html) {
              return { path: page, title: titleIn(html) };
            });
        });
    }
    return Promise.resolve(tryPage(0));
  }

  // ── Saved state ──────────────────────────────────────────────────────────

  // The same document names as pageSlug() in firebase-auth.js.
  function slugOf(url) {
    return url.replace(/\//g, "|").replace(/^\||\ |$/g, "") || "home";
  }

  function pagesOf(user) {
    return window.firebase
      .firestore()
      .collection("userProgress")
      .doc(user.uid)
      .collection("pages");
  }

  // firebase-auth.js draws the button from this before its own read returns.
  function remember(user, url, completed) {
    var key = "shoug-progress-" + user.uid;
    try {
      var cache = JSON.parse(localStorage.getItem(key)) || {};
      cache.pages = cache.pages || {};
      cache.pages[slugOf(url)] = Object.assign({}, cache.pages[slugOf(url)], {
        completed: completed,
      });
      cache.syncedAt = cache.syncedAt || 0;
      localStorage.setItem(key, JSON.stringify(cache));
    } catch (e) {}
  }

  function record(user, page, completed, completedAt) {
    var now = window.firebase.firestore.FieldValue.serverTimestamp();
    var data = {
      url: page.path,
      title: page.title,
      section: "academics",
      completed: completed,
      updatedAt: now,
    };
    if (completed) data.completedAt = completedAt || now;
    return pagesOf(user)
      .doc(slugOf(page.path))
      .set(data, { merge: true })
      .then(function () {
        remember(user, page.path, completed);
      });
  }

  // The public totals, counted from what is saved (as firebase-auth.js does).
  function recount(user) {
    return pagesOf(user)
      .where("completed", "==", true)
      .get()
      .then(function (snap) {
        var courses = {};
        snap.forEach(function (doc) {
          var parts = (doc.data().url || "").split("/").filter(Boolean);
          if (parts.length >= 3) courses[parts.slice(0, 3).join("/")] = true;
        });
        return window.firebase
          .firestore()
          .collection("users")
          .doc(user.uid)
          .set(
            {
              totalCompleted: snap.size,
              coursesActive: Object.keys(courses).length,
            },
            { merge: true },
          );
      });
  }

  function draw(button, done) {
    button.classList.toggle("done", done);
    button.querySelector(".complete-check").innerHTML = done
      ? '<svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5l3 3 5-5" stroke="#22c55e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : "";
    button.querySelector(".complete-label").textContent = done
      ? "Completed"
      : "Mark as complete";
  }

  function onUser(callback) {
    function ready() {
      window.firebase.auth().onAuthStateChanged(function (user) {
        if (user) callback(user);
      });
    }
    if (window.__shoug_fb) ready();
    else window.addEventListener("shoug:fb", ready, { once: true });
  }

  // ── Completions saved under file addresses ───────────────────────────────

  function moveOld(user) {
    var flag = "shoug-progress-moved-" + user.uid;
    try {
      if (localStorage.getItem(flag)) return Promise.resolve();
    } catch (e) {
      return Promise.resolve();
    }
    return pagesOf(user)
      .where("completed", "==", true)
      .get()
      .then(function (snap) {
        var old = [];
        snap.forEach(function (doc) {
          var url = doc.data().url || "";
          if (/^\/academics\/[^?]*[^/?]$/.test(url)) old.push(doc);
        });
        var moved = 0;
        return old
          .reduce(function (before, doc) {
            return before.then(function () {
              var url = doc.data().url;
              return presenter(url).then(function (page) {
                if (page.path === url) return;
                return record(user, page, true, doc.data().completedAt)
                  .then(function () {
                    // Not counted twice; its notes and bookmark stay.
                    return pagesOf(user)
                      .doc(doc.id)
                      .set({ completed: false }, { merge: true });
                  })
                  .then(function () {
                    moved++;
                    remember(user, url, false);
                    var button = document.getElementById("shoug-complete-btn");
                    if (button && page.path === here) draw(button, true);
                  });
              });
            });
          }, Promise.resolve())
          .then(function () {
            if (moved) return recount(user);
          });
      })
      .then(function () {
        localStorage.setItem(flag, "1");
      })
      .catch(function () {}); // tried again on the next page
  }

  // ── The button, when firebase-auth.js is the older copy ──────────────────

  function takeOver(user, page, moving) {
    var old = document.getElementById("shoug-complete-btn");
    if (!old || old.hasAttribute("data-shared")) return;
    // The older script goes on updating its own button, now out of sight.
    var button = old.cloneNode(true);
    button.setAttribute("data-shared", "");
    button.querySelectorAll("[id]").forEach(function (el) {
      el.removeAttribute("id");
    });
    old.id = "shoug-complete-own";
    old.style.setProperty("display", "none", "important");
    document.body.appendChild(old);
    document.body.appendChild(button);
    draw(button, false);

    var touched = false;
    moving
      .then(function () {
        return pagesOf(user).doc(slugOf(page.path)).get();
      })
      .then(function (doc) {
        if (!touched) draw(button, doc.exists && !!doc.data().completed);
      })
      .catch(function () {});

    button.addEventListener("click", function () {
      touched = true;
      var next = !button.classList.contains("done");
      draw(button, next);
      record(user, page, next)
        .then(function () {
          return recount(user);
        })
        .catch(function (error) {
          console.error("Progress not saved", error);
        });
    });
  }

  // ── Start ────────────────────────────────────────────────────────────────

  if (
    document.querySelector(
      'script[src*="firebase-auth.js"], script[src*="mobile-navigation.js"]',
    )
  ) {
    onUser(moveOld); // a full site page: it has its own button
    return;
  }

  presenter(path)
    .catch(function () {
      return { path: path };
    })
    .then(function (page) {
      window.__shougProgressPath = page.path;
      window.__shougStandalone = true;
      onUser(function (user) {
        var moving = moveOld(user);
        // Newer copies of firebase-auth.js save to __shougProgressPath.
        if (page.path === path || window.__shougSharesProgress) return;
        takeOver(user, page, moving);
        new MutationObserver(function () {
          takeOver(user, page, moving);
        }).observe(document.body, { childList: true });
      });
      var s = document.createElement("script");
      s.src = "/javascripts/firebase-auth.js?v=68";
      s.async = true;
      document.head.appendChild(s);
    });
})();
