/**
 * Friends on every page (loaded by firebase-auth.js once you're signed in, and
 * directly by /community/friends/).
 *
 *  - window.ShougFriendsCore: what friends-social.js and this file share:
 *    your friends, notifications, the opt-in feed, "studying now" presence,
 *    the shared focus timer, and the Ask-a-friend and shared-folder dialogs.
 *  - On course pages (/academics/…): an "Ask a friend" button for the page and
 *    one on every slide and section (exams and mind maps have only the first),
 *    in the toolbar study-bar.js makes, and a Friends button to ask about
 *    the slide you're on or save the page to a shared folder, and a note when
 *    friends are studying the same course.
 *  - Everywhere: the focus-session countdown while one is running.
 *
 * Firestore (rules in firebase/firestore.rules):
 *   presence/{uid}            { course, pageUrl, pageTitle, at, focusEndsAt, focusHost }
 *   feed/{uid}                { pages, mocks, duels, studying, updatedAt }   what you share
 *   feed/{uid}/items/{id}     { type, title, course, url, score, max, at }
 *   asks/{id}                 { fromUid, toUid, pageUrl, pageTitle, context, note, replies, … }
 *   sharedFolders/{id}        { ownerUid, name, members, items, updatedAt }
 */
(function () {
  "use strict";
  if (window.__shougFriendsWidget) return;
  window.__shougFriendsWidget = true;

  var STUDYING_FRESH = 6 * 60 * 1000; // presence older than this isn't "now"
  var BEAT_EVERY = 150 * 1000;
  var FOCUS_KEY = "shoug-focus";
  var PREFS_KEY = "shoug-friends-prefs";
  var DEFAULT_PREFS = { pages: false, mocks: false, duels: false, studying: true };

  var fb = null;
  var db = null;
  var user = null;
  var profile = null;
  var readyWaiters = [];
  var friendsCache = null;
  var friendsAt = 0;

  // ── Small helpers ───────────────────────────────────────────────────────
  function isAr() {
    return (document.documentElement.lang || "").indexOf("ar") === 0;
  }
  function L(en, ar) {
    return isAr() && ar ? ar : en;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeColor(c) {
    return typeof c === "string" && /^#[0-9a-fA-F]{3,8}$/.test(c) ? c : "#b829ea";
  }
  function nameOf(p) {
    p = p || {};
    return p.displayName || p.username || L("Student", "طالب");
  }
  function avatar(p, size) {
    p = p || {};
    var c = safeColor(p.avatarColor);
    var init = (p.displayName || p.username || "?").trim().charAt(0).toUpperCase();
    return (
      '<span class="sfw-av"' +
      (p.uid && p.hasPhoto === true ? ' data-photo-uid="' + esc(p.uid) + '"' : "") +
      ' style="width:' + size + "px;height:" + size + "px;background:" +
      c + "22;border-color:" + c + "66;color:" + c + '">' + esc(init) + "</span>"
    );
  }
  function onSite(url) {
    return typeof url === "string" && /^\/(?!\/)/.test(url);
  }
  function plain(html, max) {
    var d = document.createElement("div");
    d.innerHTML = String(html || "");
    var t = (d.textContent || "").replace(/\s+/g, " ").trim();
    return max && t.length > max ? t.slice(0, max - 1) + "…" : t;
  }
  function ts() {
    return fb.firestore.FieldValue.serverTimestamp();
  }
  function load(key, fallback, store) {
    try {
      var v = JSON.parse((store || localStorage).getItem(key));
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }
  function save(key, v, store) {
    try {
      (store || localStorage).setItem(key, JSON.stringify(v));
    } catch (e) {}
  }

  /** /academics/<dept>/<course>/… → { code: "se401", name: "SE 401" } */
  function courseOf(path) {
    var parts = String(path || "").split(/[?#]/)[0].split("/").filter(Boolean);
    if (parts[0] !== "academics") return null;
    for (var i = 1; i < Math.min(parts.length, 4); i++) {
      var m = /^([a-z]{2,6})(\d{3})$/.exec(parts[i]);
      if (m) return { code: parts[i], name: m[1].toUpperCase() + " " + m[2] };
    }
    return null;
  }

  function pageTitle() {
    var h = document.querySelector("h1");
    var t = (h && h.textContent.trim()) || document.title.replace(/\s*[|—–-]\s*SHOUG\.TECH.*$/i, "");
    return t.replace(/\s+/g, " ").slice(0, 120);
  }

  function toast(msg, bad) {
    var t = document.getElementById("sfw-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "sfw-toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = "show" + (bad ? " bad" : "");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      t.className = "";
    }, 3200);
  }

  // ── Auth ────────────────────────────────────────────────────────────────
  function ready() {
    if (user && profile) return Promise.resolve({ fb: fb, db: db, user: user, profile: profile });
    return new Promise(function (resolve, reject) {
      readyWaiters.push([resolve, reject]);
    });
  }
  function settle(ok) {
    var list = readyWaiters;
    readyWaiters = [];
    list.forEach(function (w) {
      if (ok) w[0]({ fb: fb, db: db, user: user, profile: profile });
      else w[1](new Error("signed-out"));
    });
  }

  function friends(force) {
    if (!force && friendsCache && Date.now() - friendsAt < 120000)
      return Promise.resolve(friendsCache);
    return ready().then(function () {
      return db
        .collection("friends")
        .doc(user.uid)
        .collection("list")
        .get()
        .then(function (snap) {
          return Promise.all(
            snap.docs.map(function (d) {
              return db
                .collection("users")
                .doc(d.id)
                .get()
                .then(
                  function (p) {
                    return { uid: d.id, profile: Object.assign({ uid: d.id }, p.exists && p.data()) };
                  },
                  function () {
                    return { uid: d.id, profile: {} };
                  },
                );
            }),
          );
        })
        .then(function (list) {
          friendsCache = list.sort(function (a, b) {
            return nameOf(a.profile).localeCompare(nameOf(b.profile));
          });
          friendsAt = Date.now();
          return friendsCache;
        });
    });
  }

  function notify(toUid, type, preview, hash) {
    return ready().then(function () {
      var n = {
        type: type,
        fromUid: user.uid,
        fromUsername: profile.username || "",
        fromDisplayName: profile.displayName || "",
        pageUrl: "/community/friends/" + (hash ? "#" + hash : ""),
        read: false,
        createdAt: ts(),
      };
      if (/^#[0-9a-fA-F]{3,8}$/.test(profile.avatarColor || "")) n.fromAvatarColor = profile.avatarColor;
      if (preview) n.commentPreview = String(preview).slice(0, 120);
      return db
        .collection("notifications")
        .doc(toUid)
        .collection("items")
        .add(n)
        .catch(function (e) {
          console.warn("[friends] notify", e);
        });
    });
  }

  // ── What you share: feed preferences and items ─────────────────────────
  function prefs() {
    var cached = load(PREFS_KEY, null, sessionStorage);
    if (cached) return Promise.resolve(cached);
    return ready().then(function () {
      return db
        .collection("feed")
        .doc(user.uid)
        .get()
        .then(
          function (d) {
            var p = Object.assign({}, DEFAULT_PREFS, d.exists ? d.data() : {});
            delete p.updatedAt;
            save(PREFS_KEY, p, sessionStorage);
            return p;
          },
          function () {
            return Object.assign({}, DEFAULT_PREFS);
          },
        );
    });
  }
  function savePrefs(p) {
    return ready().then(function () {
      var next = {
        pages: !!p.pages,
        mocks: !!p.mocks,
        duels: !!p.duels,
        studying: p.studying !== false,
      };
      return db
        .collection("feed")
        .doc(user.uid)
        .set(Object.assign({ updatedAt: ts() }, next))
        .then(function () {
          save(PREFS_KEY, next, sessionStorage);
          if (!next.studying) clearPresence();
          return next;
        });
    });
  }
  var FEED_PREF = { page: "pages", mock: "mocks", duel: "duels" };
  function postFeed(item) {
    return prefs().then(function (p) {
      if (!p[FEED_PREF[item.type]]) return null;
      return db
        .collection("feed")
        .doc(user.uid)
        .collection("items")
        .add({
          type: item.type,
          title: String(item.title || "").slice(0, 120),
          course: String(item.course || "").slice(0, 12),
          url: onSite(item.url) ? String(item.url).slice(0, 300) : "",
          score: Number(item.score) || 0,
          max: Number(item.max) || 0,
          at: ts(),
        })
        .catch(function (e) {
          console.warn("[friends] feed", e);
        });
    });
  }

  // ── Presence: studying now and the focus timer ─────────────────────────
  function focusState() {
    var f = load(FOCUS_KEY, null);
    return f && f.endsAt > Date.now() ? f : null;
  }

  function writePresence() {
    return ready().then(function () {
      var here = courseOf(location.pathname);
      var f = focusState();
      return prefs().then(function (p) {
        var studying = p.studying !== false && here;
        if (!studying && !f) return null;
        return db
          .collection("presence")
          .doc(user.uid)
          .set({
            course: studying ? here.code : "",
            pageUrl: studying ? location.pathname.slice(0, 300) : "",
            pageTitle: studying ? pageTitle() : "",
            at: ts(),
            focusEndsAt: f ? Math.round(f.endsAt) : 0,
            focusHost: f ? String(f.host || "") : "",
          })
          .catch(function (e) {
            console.warn("[friends] presence", e);
          });
      });
    });
  }
  function clearPresence() {
    if (!db || !user) return;
    db.collection("presence").doc(user.uid).delete().catch(function () {});
  }

  /** Friends' presence docs, fresh ones only: [{ uid, profile, p }] */
  function friendsPresence() {
    return friends().then(function (list) {
      return Promise.all(
        list.map(function (f) {
          return db
            .collection("presence")
            .doc(f.uid)
            .get()
            .then(
              function (d) {
                var p = d.exists ? d.data() : null;
                if (!p) return null;
                var at = p.at && p.at.toMillis ? p.at.toMillis() : 0;
                var studying = p.course && Date.now() - at < STUDYING_FRESH;
                var focusing = p.focusEndsAt > Date.now();
                if (!studying && !focusing) return null;
                return { uid: f.uid, profile: f.profile, p: p, studying: !!studying, focusing: focusing };
              },
              function () {
                return null;
              },
            );
        }),
      ).then(function (r) {
        return r.filter(Boolean);
      });
    });
  }

  function startFocus(minutes, host, endsAt) {
    var f = {
      endsAt: endsAt || Date.now() + minutes * 60000,
      host: host || (user && user.uid) || "",
      hostName: "",
    };
    save(FOCUS_KEY, f);
    renderFocusChip();
    return writePresence();
  }
  function stopFocus() {
    try {
      localStorage.removeItem(FOCUS_KEY);
    } catch (e) {}
    renderFocusChip();
    return writePresence();
  }

  // ── Dialogs ─────────────────────────────────────────────────────────────
  function modal(title, bodyHtml) {
    closeModal();
    var m = document.createElement("div");
    m.id = "sfw-modal";
    m.innerHTML =
      '<div class="sfw-card" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<div class="sfw-head"><b>' + esc(title) + '</b><button type="button" class="sfw-x" aria-label="Close">×</button></div>' +
      '<div class="sfw-body">' + bodyHtml + "</div></div>";
    document.body.appendChild(m);
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.classList.contains("sfw-x")) closeModal();
    });
    document.addEventListener("keydown", escClose);
    return m;
  }
  function escClose(e) {
    if (e.key === "Escape") closeModal();
  }
  function closeModal() {
    var m = document.getElementById("sfw-modal");
    if (m) m.remove();
    document.removeEventListener("keydown", escClose);
  }

  function friendOptions(list, selected) {
    return list
      .map(function (f) {
        return (
          '<option value="' + esc(f.uid) + '"' + (f.uid === selected ? " selected" : "") + ">" +
          esc(nameOf(f.profile)) + " (@" + esc(f.profile.username || "") + ")</option>"
        );
      })
      .join("");
  }

  /** Ask a friend about a page, slide or question.
   *  opts: { url, title, context, toUid } */
  function openAsk(opts) {
    opts = opts || {};
    return ready()
      .then(function () {
        return friends();
      })
      .then(function (list) {
        if (!list.length) {
          modal(L("Ask a friend", "اسأل صديقًا"),
            '<p class="sfw-dim">' + L("Add friends first — then you can ask them about any slide or question.", "أضف أصدقاء أولًا، ثم يمكنك سؤالهم عن أي شريحة أو سؤال.") +
            '</p><a class="sfw-btn primary" href="/community/friends/">' + L("Find friends", "ابحث عن أصدقاء") + "</a>");
          return;
        }
        var m = modal(
          L("Ask a friend", "اسأل صديقًا"),
          (opts.context || opts.title || opts.section
            ? '<div class="sfw-quote">' + (opts.title ? "<b>" + esc(opts.title) + "</b>" : "") +
              (opts.material || opts.section
                ? '<em class="sfw-tag">' + esc([opts.material, opts.section].filter(Boolean).join(" › ")) + "</em>"
                : "") +
              (opts.context ? "<span>" + esc(opts.context) + "</span>" : "") + "</div>"
            : "") +
            (opts.pageField
              ? '<label class="sfw-label">' + esc(opts.pageField) + ' <input class="sfw-input" id="sfw-ask-page" type="number" min="1" max="2000" inputmode="numeric" value="' + (+opts.pageValue > 0 ? +opts.pageValue : "") + '" placeholder="' +
                esc(L("e.g. 12", "مثلًا ١٢")) + '"></label>'
              : "") +
            '<label class="sfw-label">' + L("Who?", "مَن؟") + '<select class="sfw-input" id="sfw-ask-to">' + friendOptions(list, opts.toUid) + "</select></label>" +
            '<label class="sfw-label">' + L("Your question", "سؤالك") +
            '<textarea class="sfw-input" id="sfw-ask-note" rows="3" maxlength="1000" placeholder="' +
            esc(L("e.g. I don't get this part — can you explain?", "مثلًا: ما فهمت هذا الجزء، تقدر تشرحه؟")) + '"></textarea></label>' +
            '<div class="sfw-err" id="sfw-ask-err"></div>' +
            '<button type="button" class="sfw-btn primary" id="sfw-ask-send">' + L("Send", "إرسال") + "</button>",
        );
        var note = m.querySelector("#sfw-ask-note");
        var pageIn = m.querySelector("#sfw-ask-page");
        (pageIn && !pageIn.value ? pageIn : note).focus();
        m.querySelector("#sfw-ask-send").addEventListener("click", function () {
          var btn = this;
          var text = note.value.trim();
          if (!text) {
            m.querySelector("#sfw-ask-err").textContent = L("Write your question first.", "اكتب سؤالك أولًا.");
            return;
          }
          var to = m.querySelector("#sfw-ask-to").value;
          var url = opts.url;
          var section = opts.section || "";
          var pg = pageIn ? parseInt(pageIn.value, 10) : 0;
          if (pg > 0) {
            section = (opts.pageWord || L("Page ", "صفحة ")) + pg;
            url = String(url || "").split(/[?#]/)[0] + (opts.pageLink || "?at=p:") + pg;
          }
          btn.disabled = true;
          db.collection("asks")
            .add({
              fromUid: user.uid,
              toUid: to,
              pageUrl: onSite(url) ? String(url).slice(0, 400) : "",
              pageTitle: String(opts.title || "").slice(0, 160),
              material: String(opts.material || "").slice(0, 80),
              section: section.slice(0, 200),
              context: String(opts.context || "").slice(0, 400),
              note: text.slice(0, 1000),
              replies: [],
              createdAt: ts(),
              updatedAt: ts(),
            })
            .then(function () {
              notify(to, "ask", (section ? "[" + section.slice(0, 60) + "] " : "") + text, "asks");
              closeModal();
              toast(L("Sent. Their answer will show up in Friends → Asks.", "تم الإرسال. سيظهر الرد في الأصدقاء ← الأسئلة."));
            })
            .catch(function (e) {
              console.warn("[friends] ask", e);
              btn.disabled = false;
              m.querySelector("#sfw-ask-err").textContent = L("Couldn't send. Try again.", "تعذر الإرسال. حاول مجددًا.");
            });
        });
      })
      .catch(function () {
        if (typeof window.__shougOpenAuthModal === "function") window.__shougOpenAuthModal();
      });
  }

  function myFolders() {
    return ready().then(function () {
      return db
        .collection("sharedFolders")
        .where("members", "array-contains", user.uid)
        .get()
        .then(function (snap) {
          return snap.docs
            .map(function (d) {
              return Object.assign({ id: d.id }, d.data());
            })
            .sort(function (a, b) {
              return String(a.name).localeCompare(String(b.name));
            });
        });
    });
  }

  function addToFolder(folder, item) {
    if ((folder.items || []).some(function (x) { return x.url === item.url; }))
      return Promise.resolve(false);
    return db
      .collection("sharedFolders")
      .doc(folder.id)
      .update({
        items: fb.firestore.FieldValue.arrayUnion({
          url: item.url,
          title: String(item.title || item.url).slice(0, 160),
          by: user.uid,
          byName: nameOf(profile),
          at: Date.now(),
        }),
        updatedAt: ts(),
      })
      .then(function () {
        return true;
      });
  }

  /** Save a page (or slide) to one of your shared folders. opts: { url, title } */
  function openFolderPicker(opts) {
    return ready()
      .then(myFolders)
      .then(function (folders) {
        var m = modal(
          L("Save to a shared folder", "احفظ في مجلد مشترك"),
          '<div class="sfw-quote"><b>' + esc(opts.title) + "</b></div>" +
            (folders.length
              ? '<div class="sfw-list">' +
                folders
                  .map(function (f, i) {
                    var has = (f.items || []).some(function (x) { return x.url === opts.url; });
                    return (
                      '<div class="sfw-row"><span><b>' + esc(f.name) + "</b><small>" +
                      (f.items || []).length + L(" saved · ", " محفوظ · ") + (f.members || []).length + L(" people", " أشخاص") +
                      '</small></span><button type="button" class="sfw-btn' + (has ? "" : " primary") + '" data-folder="' + i + '"' +
                      (has ? " disabled" : "") + ">" + (has ? L("Saved", "محفوظ") : L("Save", "حفظ")) + "</button></div>"
                    );
                  })
                  .join("") +
                "</div>"
              : '<p class="sfw-dim">' + L("You don't have a shared folder yet.", "ليس لديك مجلد مشترك بعد.") + "</p>") +
            '<div class="sfw-new"><input class="sfw-input" id="sfw-folder-name" maxlength="60" placeholder="' +
            esc(L("New folder, e.g. SE 401 final review", "مجلد جديد، مثل: مراجعة نهائي SE 401")) +
            '"><button type="button" class="sfw-btn" id="sfw-folder-new">' + L("Create & save", "أنشئ واحفظ") + "</button></div>" +
            '<p class="sfw-dim small">' + L("Add friends to a folder from Friends → Folders.", "أضف الأصدقاء إلى المجلد من الأصدقاء ← المجلدات.") + "</p>",
        );
        m.addEventListener("click", function (e) {
          var b = e.target.closest("[data-folder]");
          if (b) {
            b.disabled = true;
            addToFolder(folders[+b.dataset.folder], opts)
              .then(function () {
                b.textContent = L("Saved", "محفوظ");
                b.classList.remove("primary");
                toast(L("Saved to the folder.", "تم الحفظ في المجلد."));
              })
              .catch(function (err) {
                console.warn("[friends] folder", err);
                b.disabled = false;
                toast(L("Couldn't save. Try again.", "تعذر الحفظ. حاول مجددًا."), true);
              });
          }
          if (e.target.id === "sfw-folder-new") {
            var name = m.querySelector("#sfw-folder-name").value.trim();
            if (!name) return m.querySelector("#sfw-folder-name").focus();
            e.target.disabled = true;
            db.collection("sharedFolders")
              .add({ ownerUid: user.uid, name: name.slice(0, 60), members: [user.uid], items: [], updatedAt: ts() })
              .then(function (ref) {
                return addToFolder({ id: ref.id, items: [] }, opts);
              })
              .then(function () {
                closeModal();
                toast(L("Folder created. Share it from Friends → Folders.", "تم إنشاء المجلد. شاركه من الأصدقاء ← المجلدات."));
              })
              .catch(function (err) {
                console.warn("[friends] folder", err);
                e.target.disabled = false;
                toast(L("Couldn't create the folder.", "تعذر إنشاء المجلد."), true);
              });
          }
        });
      })
      .catch(function () {
        if (typeof window.__shougOpenAuthModal === "function") window.__shougOpenAuthModal();
      });
  }

  // ── Where you are on the page ──────────────────────────────────────────
  /** The slide nearest the top of the screen, in this page or a same-site frame. */
  function currentSlide() {
    var docs = [document];
    Array.prototype.forEach.call(document.querySelectorAll("iframe"), function (f) {
      try {
        if (f.contentDocument && f.getBoundingClientRect().height > 200) docs.push(f.contentDocument);
      } catch (e) {}
    });
    for (var i = 0; i < docs.length; i++) {
      var cards = docs[i].querySelectorAll("section.card[data-slide], article.sheet[data-n]");
      for (var j = 0; j < cards.length; j++) {
        var c = cards[j];
        if (c.hidden) continue;
        var r = c.getBoundingClientRect();
        if (r.bottom > 120 && r.height) {
          var n = c.getAttribute("data-slide") || c.getAttribute("data-n");
          return {
            label: L("Slide ", "شريحة ") + n + (slideTitle(c) ? " · " + slideTitle(c) : ""),
            anchor: c.id ? "#" + c.id : "",
            loc: "s" + n,
          };
        }
      }
    }
    var pdf = /^#page-\d+$/.exec(location.hash);
    if (pdf) return { label: L("Page ", "صفحة ") + location.hash.slice(6), anchor: location.hash };
    return null;
  }

  // ── Ask anywhere ───────────────────────────────────────────────────────
  // On course pages, every slide and section heading gets an "Ask a friend"
  // button, and selecting text offers it too. Exams and mind maps only get the
  // one main button (askAboutPage). Course
  // content mostly lives in same-site iframes (slide breakdowns, annotated
  // slides, quizzes), so this decorates those documents from out here. Each
  // question is tagged with the course and kind of material, the section (or
  // slide, or question number) and a link back to that spot.
  var SLIDE_SEL = "section.card[data-slide], article.sheet[data-n], section.slide";
  var QNUM_SEL = ".qnum, .q-num, .question-number, .ex-part-label";
  var QWRAP_SEL = ".q, .ex-part, .q-card, .qcard, .question, .question-card, .quiz-q, .quiz-item, .exam-question, .q-row, [data-qno]";
  var QBARE_SEL = ".q-card, .qcard, .question-card, .quiz-q, .quiz-item, .exam-question, [data-qno]";
  var QTEXT_SEL = ".q-text, .question-text, .prompt, .ex-part-prompt, .qtext, .q-prompt, .stem, .question-body";
  var SKIP_SEL = "nav, body > header, body > footer, [role=banner], [role=contentinfo], aside, .sidebar, .breadcrumb, .toc, [class*='tree-'], [class*='shoug-footer'], [data-no-ask], #sfw-menu, #sfw-modal, button, a, label, input, textarea, select";
  var MATERIALS = [
    [/\/annotated-slides\//, "Annotated slides", "شرائح مشروحة"],
    [/\/slide-breakdowns?\//, "Slide breakdown", "تفصيل الشرائح"],
    [/\/slides(-with-notes)?\//, "Slides", "الشرائح"],
    [/\/exams\//, "Exam practice", "تدريب الاختبارات"],
    [/\/extra-resou?r?ces\//, "Study material", "مواد دراسية"],
    [/\/mock-exam\//, "Mock exam", "اختبار تجريبي"],
    [/\/review\//, "Review", "مراجعة"],
    [/\/study-pack\//, "Study pack", "حزمة المذاكرة"],
    [/\/syllabus\//, "Syllabus", "الخطة الدراسية"],
    [/\/video-explanations\//, "Video explanation", "شرح بالفيديو"],
    [/\/cheat-sheet\//, "Cheat sheet", "ملخص"],
  ];

  /** "SE 401 · Slide breakdown" for a path. */
  function materialOf(path) {
    var c = courseOf(path);
    var kind = null;
    for (var i = 0; i < MATERIALS.length && !kind; i++) {
      if (MATERIALS[i][0].test(path)) kind = L(MATERIALS[i][1], MATERIALS[i][2]);
    }
    if (!kind && !c) return "";
    return (c ? c.name + (kind ? " · " : "") : "") + (kind || "");
  }

  /** Text of an element without our own buttons in it. */
  function textOf(el, max) {
    if (!el) return "";
    var c = el.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".sfw-ask"), function (b) {
      b.remove();
    });
    Array.prototype.forEach.call(c.querySelectorAll("br"), function (b) {
      b.replaceWith(" ");
    });
    return plain(c.textContent, max || 120);
  }

  function skipped(el, isTop) {
    if (!el || el.closest(SKIP_SEL)) return true;
    if (el.matches("div.section-header") && el.querySelector("h1, h2, h3, .section-title")) return true;
    if (isTop && !window.__shougStandalone && !el.closest("main, [role=main], article, .md-content, .rendered-content, .sys-main")) return true;
    return false;
  }

  /** Same-site documents showing course content: this page and visible frames. */
  function askDocs() {
    var out = [document];
    (function walk(doc, depth) {
      Array.prototype.forEach.call(doc.querySelectorAll("iframe"), function (f) {
        try {
          var d = f.contentDocument;
          if (!d || !d.body || !f.getClientRects().length) return;
          if (d.location.origin !== location.origin) return;
          out.push(d);
          if (depth < 1) walk(d, depth + 1);
        } catch (e) {}
      });
    })(document, 0);
    return out;
  }

  function mainOnly() {
    return /\/exams\/|mind-?map/i.test(location.pathname);
  }
  function pdfHere() {
    return document.querySelector(".pdf-embed, [data-pdf-src]");
  }

  /** The main button: about the slide in view, else the page, asking for the
   *  slide, page or question number where only the student knows it. */
  function askAboutPage(number) {
    var slide = currentSlide();
    var path = location.pathname;
    var opts = { url: path + (slide && slide.loc ? "#ask=" + slide.loc : ""), title: pageTitle(), material: materialOf(path), section: slide ? slide.label : "" };
    if (!slide && pdfHere()) {
      var deck = /\/slides/.test(path);
      opts.pageField = deck ? L("Slide number", "رقم الشريحة") : L("Page number", "رقم الصفحة");
      opts.pageWord = deck ? L("Slide ", "شريحة ") : L("Page ", "صفحة ");
      opts.pageValue = number;
    } else if (!slide && /\/exams\//.test(path)) {
      opts.pageField = L("Question number (optional)", "رقم السؤال (اختياري)");
      opts.pageWord = L("Question ", "سؤال ");
      opts.pageLink = "#ask=q";
    }
    openAsk(opts);
  }

  function slideNumber(card) {
    var n = card.getAttribute("data-slide") || card.getAttribute("data-n");
    if (n) return n;
    var tag = card.querySelector(".slide-tag, .slide-num, .slide-number");
    var m = tag && /\d+/.exec(tag.textContent);
    if (m) return m[0];
    var all = card.ownerDocument.querySelectorAll(SLIDE_SEL);
    return String(Array.prototype.indexOf.call(all, card) + 1);
  }

  /** A slide's title, skipping headings that only say "Slide 3". */
  function slideTitle(card) {
    var hs = card.querySelectorAll("h2, h3");
    for (var i = 0; i < hs.length; i++) {
      var t = textOf(hs[i], 80);
      if (t && !/^(slide|شريحة)\s*\d+$/i.test(t)) return t;
    }
    return "";
  }

  /** The question an element belongs to: { n, label, text, wrap } or null. */
  function questionOf(el) {
    var num = null;
    var wrap = el.closest(QWRAP_SEL);
    if (el.classList && el.classList.contains("sfw-ask") && el.previousElementSibling && el.previousElementSibling.matches(QNUM_SEL))
      num = el.previousElementSibling;
    if (!num && wrap) num = wrap.querySelector(QNUM_SEL);
    if (!num && !wrap) return null;
    if (!wrap) {
      wrap = num.parentElement;
      while (wrap && wrap.parentElement && wrap.tagName !== "BODY" && textOf(wrap, 400).length < 40) wrap = wrap.parentElement;
    }
    var n = "";
    var m = num && /\d+/.exec(num.textContent);
    if (m) n = m[0];
    else if (wrap.getAttribute("data-qno")) n = wrap.getAttribute("data-qno");
    else if (wrap.getAttribute("data-i")) n = String(+wrap.getAttribute("data-i") + 1);
    var t = wrap.querySelector(QTEXT_SEL);
    var text = t ? textOf(t, 300) : textOf(wrap, 300).replace(num ? textOf(num, 20) : "", "").trim();
    var raw = num ? textOf(num, 30) : "";
    var label = n ? L("Question ", "سؤال ") + n : L("A question", "سؤال");
    if (/^(page|part)\b/i.test(raw)) label = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase(); // scanned papers
    return { n: n, label: label, text: text, wrap: wrap };
  }

  // A few breakdowns title their sections with a <div>, not a heading.
  var HEADING_SEL = "h1, h2, h3, div.section-title, div.section-header[id]";
  function headingsOf(doc) {
    var isTop = doc === document;
    return Array.prototype.filter.call(doc.querySelectorAll(HEADING_SEL), function (h) {
      return !skipped(h, isTop) && textOf(h, 10);
    });
  }

  /** "Section › Subsection" for where an element sits. */
  function trailOf(el, doc, noTitle) {
    var cur = {};
    var hs = headingsOf(doc);
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h !== el && !h.contains(el) && !(h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) break;
      var lv = +h.tagName.charAt(1) || 2;
      cur[lv] = h;
      for (var d = lv + 1; d <= 3; d++) delete cur[d];
    }
    var parts = [cur[2], cur[3]].filter(Boolean).map(function (h) {
      return textOf(h, 70);
    });
    if (!parts.length && !noTitle && cur[1] && doc !== document) parts.push(textOf(cur[1], 90));
    return parts.join(" › ");
  }

  /** Where an element is: { section, context, loc } (loc goes in the link). */
  function describe(el, doc) {
    var parts = [];
    var loc = "";
    var context = "";
    var slide = el.closest(SLIDE_SEL);
    if (slide) {
      var n = slideNumber(slide);
      var st = slideTitle(slide);
      parts.push(L("Slide ", "شريحة ") + n + (st ? " · " + st : ""));
      loc = "s" + n;
    }
    var q = questionOf(el);
    if (!slide) {
      var trail = trailOf(el, doc, !!q);
      if (trail) parts.push(trail);
    }
    if (q) {
      parts.push(q.label);
      context = q.text;
      if (q.n) loc = "q" + q.n;
    }
    if (!loc) {
      var hs = headingsOf(doc);
      var at = -1;
      for (var i = 0; i < hs.length; i++) {
        if (hs[i] === el || hs[i].contains(el) || hs[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) at = i;
        else break;
      }
      if (at >= 0) loc = "h" + at;
    }
    return { section: parts.join(" › ").slice(0, 200), context: context, loc: loc };
  }

  function askFrom(el, doc, quote) {
    var d = describe(el, doc);
    var title = pageTitle();
    if (doc !== document) {
      var inner = doc.querySelector("h1");
      var it = inner ? textOf(inner, 120) : "";
      var lo = title.toLowerCase();
      if (it && lo.indexOf(it.toLowerCase()) < 0 && it.toLowerCase().indexOf(lo) < 0) title = title + " — " + it;
    }
    openAsk({
      url: location.pathname + (d.loc ? "#ask=" + d.loc : ""),
      title: title.slice(0, 160),
      material: materialOf(location.pathname),
      section: d.section,
      context: quote ? "“" + plain(quote, 380) + "”" : d.context,
    });
  }

  function askButton(kind, label) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "sfw-ask";
    b.setAttribute("data-k", kind);
    b.setAttribute("title", label);
    b.setAttribute("aria-label", label);
    b.setAttribute("translate", "no");
    b.innerHTML = '<span aria-hidden="true">?</span><span class="sfw-ask-t">' + esc(kind === "q" ? L("Ask", "اسأل") : L("Ask a friend", "اسأل صديقًا")) + "</span>";
    return b;
  }

  var ASK_CSS = [
    ".sfw-ask{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;margin-inline-start:10px;min-height:30px;padding:3px 11px;border-radius:99px;border:1px solid #8a1fb3;background:#fff;color:#74179a;-webkit-text-fill-color:currentColor;font:600 12px/1.4 Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none;text-shadow:none;vertical-align:middle;cursor:pointer;white-space:nowrap}",
    ".sfw-ask:hover{background:#8a1fb3;color:#fff}.sfw-ask:focus-visible{outline:2px solid #b829ea;outline-offset:2px}",
    ".sfw-ask>span:first-child{font-weight:800}",
    // Subsections: just the "?" until pointed at, so a page isn't full of labels.
    ".sfw-ask[data-k=sub]{padding:0;min-width:28px;min-height:28px;justify-content:center}.sfw-ask[data-k=sub] .sfw-ask-t{display:none}",
    ".sfw-ask[data-k=sub]:is(:hover,:focus-visible){padding:0 11px}.sfw-ask[data-k=sub]:is(:hover,:focus-visible) .sfw-ask-t{display:inline}",
    // In a slide's header it matches the Listen and Bookmark buttons beside it.
    ".card-head>.sfw-ask{align-self:center;margin-inline-start:0;border-radius:8px;min-height:32px;flex:none}.card-head>h3~.sfw-ask:nth-child(-n+3){margin-inline-start:auto}",
    ".sfw-pdfbar{padding:0 0 10px}.sfw-pdfbar .sfw-ask{margin:0}.sb-bar .sfw-ask{margin-inline-start:0;border-radius:8px}",
    "@media print{.sfw-ask,.sfw-sel{display:none!important}}",
    ".sfw-sel{position:absolute;z-index:2147483000;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:99px;border:1px solid #b829ea;background:#140a26;color:#fff;font:600 12px/1.4 Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.35);white-space:nowrap}",
    ".sfw-sel:hover{background:#b829ea}",
    ".sfw-flash{outline:3px solid #b829ea!important;outline-offset:4px;border-radius:6px;transition:outline-color 1.2s}",
    ".sfw-flash.sfw-fade{outline-color:transparent!important}",
  ].join("\n");

  /** Put the Ask buttons into one document (safe to call again). */
  function decorate(doc) {
    if (!doc.body) return;
    var isTop = doc === document;
    if (!doc.getElementById("sfw-ask-css")) {
      var st = doc.createElement("style");
      st.id = "sfw-ask-css";
      st.textContent = ASK_CSS;
      (doc.head || doc.body).appendChild(st);
    }
    var aboutSlide = L("Ask a friend about this slide", "اسأل صديقًا عن هذه الشريحة");
    var aboutQ = L("Ask a friend about this question", "اسأل صديقًا عن هذا السؤال");
    var aboutSec = L("Ask a friend about this section", "اسأل صديقًا عن هذا القسم");
    if (!mainOnly()) {
      // Slides: one button in the slide's heading.
      Array.prototype.forEach.call(doc.querySelectorAll(SLIDE_SEL), function (card) {
        if (card.hasAttribute("data-sfw-slide") || skipped(card, false)) return;
        card.setAttribute("data-sfw-slide", "");
        var h = card.querySelector("h2, h3");
        var b = askButton("slide", aboutSlide);
        var head = card.querySelector(".card-head");
        if (head) head.appendChild(b);
        else if (h) h.appendChild(b);
        else card.insertBefore(b, card.firstChild);
      });
      // Questions: right after the question number, or at the top of the card.
      Array.prototype.forEach.call(doc.querySelectorAll(QNUM_SEL), function (num) {
        var next = num.nextElementSibling;
        if ((next && next.classList.contains("sfw-ask")) || skipped(num, isTop)) return;
        num.insertAdjacentElement("afterend", askButton("q", aboutQ));
      });
      Array.prototype.forEach.call(doc.querySelectorAll(QBARE_SEL), function (card) {
        if (card.querySelector(".sfw-ask") || card.querySelector(QNUM_SEL) || skipped(card, isTop)) return;
        if (card.parentElement && card.parentElement.closest(QBARE_SEL)) return;
        var h = card.querySelector("h3, h4, " + QTEXT_SEL);
        var b = askButton("q", aboutQ);
        if (h && h.tagName.charAt(0) === "H") h.appendChild(b);
        else card.insertBefore(b, card.firstChild);
      });
      // Section headings (not inside slides or questions, which have their own).
      var hasH2 = !!doc.querySelector("h2, div.section-title, div.section-header[id]");
      Array.prototype.forEach.call(doc.querySelectorAll(HEADING_SEL), function (h) {
        if (h.tagName === "H1" || h.querySelector(".sfw-ask") || skipped(h, isTop) || !textOf(h, 10)) return;
        if (h.closest(SLIDE_SEL)) return;
        var qw = h.closest(QWRAP_SEL);
        if (qw) {
          if (!qw.querySelector(".sfw-ask")) h.appendChild(askButton("q", aboutQ));
          return;
        }
        h.appendChild(askButton(hasH2 && h.tagName === "H3" ? "sub" : "h", aboutSec));
      });
      // PDFs (slide decks, scanned papers): the browser's viewer can't tell us
      // the page, so this button asks for it.
      var host = isTop && pdfHere();
      if (host) {
        var old = doc.querySelector(".sfw-ask[data-k=pdf]");
        var marks = doc.querySelector(".sb-bar"); // slide-bookmarks.js: "Bookmark slide [No.]"
        if (!old || (marks && !marks.contains(old))) {
          if (old) (old.closest(".sfw-pdfbar") || old).remove();
          var b = askButton("pdf", L("Ask a friend about a slide in this file", "اسأل صديقًا عن شريحة في هذا الملف"));
          b.querySelector(".sfw-ask-t").textContent = /\/slides/.test(location.pathname)
            ? L("Ask a friend about a slide", "اسأل صديقًا عن شريحة")
            : L("Ask a friend about a page", "اسأل صديقًا عن صفحة");
          if (marks) {
            var save = marks.querySelector(".sb-btn");
            if (save) save.insertAdjacentElement("afterend", b);
            else marks.appendChild(b);
          } else {
            var bar = doc.createElement("div");
            bar.className = "sfw-pdfbar";
            bar.appendChild(b);
            host.parentNode.insertBefore(bar, host);
          }
        }
      }
    }
    if (!doc.__sfwAsk) {
      doc.__sfwAsk = true;
      doc.addEventListener(
        "click",
        function (e) {
          var b = e.target.closest && e.target.closest(".sfw-ask, .sfw-sel");
          if (!b) return;
          e.preventDefault();
          e.stopPropagation();
          if (b.classList.contains("sfw-sel")) {
            var q = b.__quote;
            var anchor = b.__anchor;
            hideSel(doc);
            if (anchor) askFrom(anchor, doc, q);
            return;
          }
          if (b.getAttribute("data-k") === "pdf") {
            var typed = b.parentElement.querySelector(".sb-input");
            askAboutPage(typed && typed.value);
            return;
          }
          askFrom(b, doc);
        },
        true,
      );
      var selTimer = null;
      doc.addEventListener("selectionchange", function () {
        clearTimeout(selTimer);
        selTimer = setTimeout(function () {
          showSel(doc);
        }, 350);
      });
      doc.addEventListener("scroll", function () {
        hideSel(doc);
      }, true);
      var moTimer = null;
      new MutationObserver(function () {
        clearTimeout(moTimer);
        moTimer = setTimeout(function () {
          if (askOn) decorate(doc);
        }, 400);
      }).observe(doc.body, { childList: true, subtree: true });
    }
  }

  function hideSel(doc) {
    var c = doc.querySelector(".sfw-sel");
    if (c) c.remove();
  }

  /** Selected some text? Offer to ask about it. */
  function showSel(doc) {
    hideSel(doc);
    if (!askOn) return;
    var sel = doc.getSelection && doc.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    var text = String(sel).replace(/\s+/g, " ").trim();
    if (text.length < 3) return;
    var range = sel.getRangeAt(0);
    var node = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
    if (!node || node.closest("input, textarea, [contenteditable=true], #sfw-modal, #sfw-menu, nav, aside, [class*='tree-']")) return;
    if (doc === document && !window.__shougStandalone && !node.closest("main, [role=main], article, .md-content, .rendered-content, .sys-main")) return;
    var r = range.getBoundingClientRect();
    if (!r.width && !r.height) return;
    var win = doc.defaultView;
    var chip = doc.createElement("button");
    chip.type = "button";
    chip.className = "sfw-sel";
    chip.innerHTML = '<span aria-hidden="true">❓</span>' + esc(L("Ask a friend about this", "اسأل صديقًا عن هذا"));
    chip.__quote = text;
    chip.__anchor = node;
    chip.addEventListener("mousedown", function (e) {
      e.preventDefault(); // keep the selection
    });
    doc.body.appendChild(chip);
    var top = r.bottom + win.scrollY + 8;
    var left = Math.max(8, Math.min(r.left + win.scrollX, win.scrollX + win.innerWidth - chip.offsetWidth - 12));
    if (r.bottom + chip.offsetHeight + 16 > win.innerHeight) top = r.top + win.scrollY - chip.offsetHeight - 8;
    chip.style.top = top + "px";
    chip.style.left = left + "px";
  }

  var askOn = false;
  var askTimer = null;
  function askablePage() {
    var p = location.pathname;
    if (p.indexOf("/academics/") !== 0 || /\/academics\/(mock-exam|schedule-planner)\//.test(p)) return false;
    return !document.body.hasAttribute("data-no-friends");
  }
  function decorateAll() {
    if (!askOn) return;
    askDocs().forEach(function (d) {
      try {
        decorate(d);
      } catch (e) {
        console.warn("[friends] ask buttons", e);
      }
    });
  }
  function startAskAnywhere() {
    if (askOn || !askablePage()) return;
    askOn = true;
    decorateAll();
    // Frames load late (and the Arabic panel's frame appears on a language
    // switch); check again every few seconds — decorate() skips what's done.
    askTimer = setInterval(decorateAll, 3000);
    openAskTarget();
  }
  function stopAskAnywhere() {
    askOn = false;
    clearInterval(askTimer);
    askDocs().forEach(function (d) {
      Array.prototype.forEach.call(d.querySelectorAll(".sfw-ask, .sfw-sel, .sfw-pdfbar"), function (b) {
        b.remove();
      });
      Array.prototype.forEach.call(d.querySelectorAll("[data-sfw-slide]"), function (c) {
        c.removeAttribute("data-sfw-slide");
      });
    });
  }

  /** Opened from a friend's question (#ask=s12 / q4 / h3): scroll to that spot. */
  function openAskTarget() {
    var m = /^#ask=([sqh])(\d+)$/.exec(location.hash);
    if (!m) return;
    var tries = 0;
    (function look() {
      var found = null;
      askDocs().some(function (doc) {
        if (m[1] === "s") {
          found = Array.prototype.filter.call(doc.querySelectorAll(SLIDE_SEL), function (c) {
            return slideNumber(c) === m[2];
          })[0];
        } else if (m[1] === "q") {
          found = Array.prototype.filter.call(doc.querySelectorAll(QNUM_SEL), function (n) {
            var d = /\d+/.exec(n.textContent);
            return d && d[0] === m[2];
          })[0];
          if (found) found = questionOf(found).wrap;
        } else if (doc !== document) {
          found = headingsOf(doc)[+m[2]];
        }
        return !!found;
      });
      if (!found) {
        if (++tries < 20) setTimeout(look, 500);
        return;
      }
      // Not scrollIntoView: it also scrolls overflow:hidden page wrappers.
      var win = found.ownerDocument.defaultView;
      win.scrollBy(0, found.getBoundingClientRect().top - win.innerHeight / 3);
      if (win !== window && win.frameElement) {
        var fr = win.frameElement;
        var y = fr.getBoundingClientRect().top + found.getBoundingClientRect().top - window.innerHeight / 3;
        var box = null;
        for (var p = fr.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
          var o = getComputedStyle(p).overflowY;
          if ((o === "auto" || o === "scroll") && p.scrollHeight > p.clientHeight) {
            box = p;
            break;
          }
        }
        (box || document.scrollingElement || document.documentElement).scrollTop += y;
      }
      found.classList.add("sfw-flash");
      setTimeout(function () {
        found.classList.add("sfw-fade");
      }, 2200);
      setTimeout(function () {
        found.classList.remove("sfw-flash", "sfw-fade");
      }, 3600);
    })();
  }

  // ── Course-page button ─────────────────────────────────────────────────
  var studyingHere = [];

  function injectButton() {
    if (location.pathname.indexOf("/academics/") !== 0 || document.getElementById("sfw-btn")) return;
    if (document.body.hasAttribute("data-no-friends")) return;
    var btn = document.createElement("button");
    btn.id = "sfw-btn";
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "menu");
    btn.innerHTML = '<span aria-hidden="true">👥</span><span class="sfw-btn-label"></span><span class="sfw-dot" hidden></span>';
    document.body.appendChild(btn);
    btn.addEventListener("click", toggleMenu);
    // Course lists have nothing to ask about yet.
    if (askablePage() && (window.__shougStandalone || !document.querySelector(".directory-container"))) {
      var ask = document.createElement("button");
      ask.id = "sfw-ask-main";
      ask.type = "button";
      ask.innerHTML = '<span aria-hidden="true">?</span><span class="sfw-ask-main-t"></span>';
      document.body.appendChild(ask);
      ask.addEventListener("click", function () {
        askAboutPage();
      });
    }
    paintButton();
  }
  function paintButton() {
    var btn = document.getElementById("sfw-btn");
    if (!btn) return;
    var ask = document.getElementById("sfw-ask-main");
    if (ask) ask.lastChild.textContent = L("Ask a friend", "اسأل صديقًا");
    btn.querySelector(".sfw-btn-label").textContent = L("Friends", "الأصدقاء");
    btn.setAttribute("aria-label", L("Friends: ask about this page, save it, see who's studying", "الأصدقاء: اسأل عن هذه الصفحة، احفظها، وشاهد من يذاكر"));
    var dot = btn.querySelector(".sfw-dot");
    dot.hidden = !studyingHere.length;
    dot.textContent = studyingHere.length;
  }
  function toggleMenu() {
    var open = document.getElementById("sfw-menu");
    if (open) return open.remove();
    var slide = currentSlide();
    var here = courseOf(location.pathname);
    var menu = document.createElement("div");
    menu.id = "sfw-menu";
    menu.setAttribute("role", "menu");
    menu.innerHTML =
      '<button type="button" role="menuitem" data-m="ask">❓ ' +
      (slide ? L("Ask a friend about ", "اسأل صديقًا عن ") + esc(slide.label.split(" · ")[0].toLowerCase()) : L("Ask a friend about this page", "اسأل صديقًا عن هذه الصفحة")) +
      "</button>" +
      '<button type="button" role="menuitem" data-m="folder">📁 ' + L("Save to a shared folder", "احفظ في مجلد مشترك") + "</button>" +
      (focusState() ? "" : '<button type="button" role="menuitem" data-m="focus">⏱ ' + L("Start a 25-min focus session", "ابدأ جلسة تركيز ٢٥ دقيقة") + "</button>") +
      (studyingHere.length
        ? '<div class="sfw-here"><b>' + L("Studying ", "يذاكرون ") + esc(here ? here.name : "") + L(" now", " الآن") + "</b>" +
          studyingHere
            .map(function (s) {
              return '<a href="' + esc(onSite(s.p.pageUrl) ? s.p.pageUrl : "/community/friends/") + '">' + avatar(s.profile, 20) +
                "<span>" + esc(nameOf(s.profile)) + "<small>" + esc(s.p.pageTitle || "") + "</small></span></a>";
            })
            .join("") +
          "</div>"
        : "") +
      '<a class="sfw-more" href="/community/friends/" role="menuitem">' + L("Open Friends →", "افتح الأصدقاء ←") + "</a>";
    document.body.appendChild(menu);
    menu.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (!b) return;
      menu.remove();
      var url = location.pathname + (slide && slide.anchor ? slide.anchor : "");
      var title = pageTitle();
      if (b.dataset.m === "ask") askAboutPage();
      else if (b.dataset.m === "folder")
        openFolderPicker({ url: url, title: slide ? title + " — " + slide.label : title });
      else if (b.dataset.m === "focus") {
        startFocus(25);
        toast(L("Focus session started. Friends can join from their Friends page.", "بدأت جلسة التركيز. يمكن لأصدقائك الانضمام من صفحة الأصدقاء."));
      }
    });
    setTimeout(function () {
      document.addEventListener("click", function off(e) {
        if (!menu.contains(e.target) && e.target.id !== "sfw-btn" && !e.target.closest("#sfw-btn")) {
          menu.remove();
          document.removeEventListener("click", off);
        }
      });
    }, 0);
  }

  function refreshStudyingHere() {
    var here = courseOf(location.pathname);
    if (!here || document.hidden) return;
    friendsPresence()
      .then(function (list) {
        studyingHere = list.filter(function (s) {
          return s.studying && s.p.course === here.code;
        });
        paintButton();
      })
      .catch(function () {});
  }

  // ── Focus countdown chip ───────────────────────────────────────────────
  var chipTimer = null;
  function renderFocusChip() {
    var f = focusState();
    var chip = document.getElementById("sfw-focus");
    if (!f) {
      if (chip) chip.remove();
      clearInterval(chipTimer);
      chipTimer = null;
      return;
    }
    if (!chip) {
      chip = document.createElement("div");
      chip.id = "sfw-focus";
      chip.innerHTML = '<span aria-hidden="true">⏱</span><b></b><span class="sfw-fl"></span><button type="button" aria-label="Stop">×</button>';
      document.body.appendChild(chip);
      chip.querySelector("button").addEventListener("click", function () {
        if (window.confirm(L("End your focus session?", "إنهاء جلسة التركيز؟"))) stopFocus();
      });
    }
    chip.querySelector(".sfw-fl").textContent =
      f.hostName && f.host !== (user && user.uid) ? L("focus with ", "تركيز مع ") + f.hostName : L("focus", "تركيز");
    function tick() {
      var left = f.endsAt - Date.now();
      if (left <= 0) {
        try {
          localStorage.removeItem(FOCUS_KEY);
        } catch (e) {}
        renderFocusChip();
        writePresence();
        toast(L("Focus session done — nice work! Take a short break.", "انتهت جلسة التركيز — أحسنت! خذ استراحة قصيرة."));
        return;
      }
      var s = Math.ceil(left / 1000);
      chip.querySelector("b").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    }
    tick();
    clearInterval(chipTimer);
    chipTimer = setInterval(tick, 1000);
  }
  window.addEventListener("storage", function (e) {
    if (e.key === FOCUS_KEY) renderFocusChip();
  });

  // ── Styles ─────────────────────────────────────────────────────────────
  function injectStyles() {
    if (document.getElementById("sfw-styles")) return;
    var css = [
      "#sfw-btn,#sfw-menu,#sfw-modal,#sfw-focus,#sfw-toast{--sb:#0a0514;--sr:#140a26;--st:#f8f7fb;--sd:#8f8b9a;--sl:rgba(255,255,255,.1);--sp:#b829ea;--sa:#f59e0b;font-family:Inter,system-ui,sans-serif}",
      "body.shoug-light-mode #sfw-btn,body.shoug-light-mode #sfw-menu,body.shoug-light-mode #sfw-modal,body.shoug-light-mode #sfw-focus,body.shoug-light-mode #sfw-toast{--sb:#fff;--sr:#f3eefb;--st:#16111f;--sd:#5f5870;--sl:rgba(22,17,31,.12);--sp:#9a1fc7;--sa:#b26b00}",
      "#sfw-btn{position:fixed;right:24px;bottom:78px;z-index:9000;display:flex;align-items:center;gap:7px;padding:8px 13px;background:var(--sb);color:var(--st);border:1px solid color-mix(in srgb,var(--sp) 40%,transparent);font:700 .62rem 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;box-shadow:0 4px 24px rgba(0,0,0,.35)}",
      "#sfw-btn:hover{border-color:var(--sp)}",
      ".sfw-dot{background:#22c55e;color:#fff;border-radius:99px;min-width:17px;padding:1px 5px;font-size:.58rem;letter-spacing:0}",
      "#sfw-menu{position:fixed;left:16px;bottom:calc(var(--study-bar-h,54px) + 8px);z-index:9001;width:290px;max-width:calc(100vw - 32px);background:var(--sb);color:var(--st);border:1px solid var(--sl);border-radius:12px;padding:6px;box-shadow:0 12px 40px rgba(0,0,0,.45)}",
      "#sfw-menu button,#sfw-menu .sfw-more{display:block;width:100%;text-align:start;background:none;border:0;color:var(--st);padding:9px 10px;border-radius:8px;font:500 .84rem Inter,sans-serif;cursor:pointer;text-decoration:none}",
      "#sfw-menu button:hover,#sfw-menu .sfw-more:hover{background:var(--sr)}",
      "#sfw-menu .sfw-more{color:var(--sp);font-weight:600;font-size:.78rem}",
      ".sfw-here{border-top:1px solid var(--sl);border-bottom:1px solid var(--sl);margin:4px 0;padding:8px 10px;display:flex;flex-direction:column;gap:6px}",
      ".sfw-here b{font-size:.72rem;color:#22c55e}",
      ".sfw-here a{display:flex;gap:8px;align-items:center;color:var(--st);text-decoration:none;font-size:.8rem}",
      ".sfw-here small{display:block;color:var(--sd);font-size:.7rem;max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".sfw-av{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid;font:800 .7rem 'JetBrains Mono',monospace;flex-shrink:0}",
      "#sfw-modal *,#sfw-menu *{box-sizing:border-box}",
      "#sfw-modal{position:fixed;inset:0;z-index:10050;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}",
      "#sfw-modal .sfw-card{background:var(--sb);color:var(--st);border:1px solid var(--sl);border-radius:14px;width:440px;max-width:100%;max-height:90vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.5)}",
      ".sfw-head{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;border-bottom:1px solid var(--sl)}",
      ".sfw-head b{font:800 .8rem 'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.06em}",
      ".sfw-x{background:none;border:0;color:var(--sd);font-size:1.4rem;cursor:pointer;line-height:1}",
      ".sfw-body{padding:16px 18px;display:flex;flex-direction:column;gap:12px}",
      ".sfw-quote{border-inline-start:3px solid var(--sp);background:var(--sr);padding:8px 12px;border-radius:6px;font-size:.82rem;display:flex;flex-direction:column;gap:3px}",
      ".sfw-quote span{color:var(--sd)}",
      ".sfw-quote .sfw-tag{font-style:normal;font-size:.72rem;color:var(--sp);font-weight:600}",
      ".sfw-label{display:flex;flex-direction:column;gap:6px;font-size:.78rem;color:var(--sd)}",
      ".sfw-input{background:var(--sr);color:var(--st);border:1px solid var(--sl);border-radius:8px;padding:9px 11px;font:inherit;font-size:.86rem;outline:none;width:100%}",
      ".sfw-input:focus{border-color:var(--sp)}",
      ".sfw-btn{display:inline-block;text-decoration:none;text-align:center;background:var(--sr);color:var(--st);border:1px solid var(--sl);border-radius:8px;padding:8px 14px;font:600 .8rem Inter,sans-serif;cursor:pointer;white-space:nowrap}",
      ".sfw-btn.primary{background:var(--sp);border-color:var(--sp);color:#fff}",
      ".sfw-btn:disabled{opacity:.55;cursor:default}",
      ".sfw-err{color:#ff2a4b;font-size:.78rem;min-height:1em}",
      ".sfw-dim{color:var(--sd);font-size:.84rem;line-height:1.5}.sfw-dim.small{font-size:.74rem}",
      ".sfw-list{display:flex;flex-direction:column}",
      ".sfw-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--sl)}",
      ".sfw-row span{display:flex;flex-direction:column;font-size:.86rem}.sfw-row small{color:var(--sd);font-size:.72rem}",
      ".sfw-new{display:flex;gap:8px}",
      "#sfw-focus{position:fixed;left:24px;bottom:calc(24px + var(--study-bar-h,0px));z-index:9000;display:flex;align-items:center;gap:8px;background:var(--sb);color:var(--st);border:1px solid color-mix(in srgb,var(--sa) 60%,transparent);border-radius:99px;padding:7px 8px 7px 14px;font-size:.78rem;box-shadow:0 4px 24px rgba(0,0,0,.35)}",
      "#sfw-focus b{font:800 .86rem 'JetBrains Mono',monospace;color:var(--sa)}",
      "#sfw-focus .sfw-fl{color:var(--sd)}",
      "#sfw-focus button{background:none;border:0;color:var(--sd);font-size:1.1rem;cursor:pointer;padding:0 4px}",
      "#sfw-toast{position:fixed;bottom:calc(24px + var(--study-bar-h,0px));left:50%;transform:translate(-50%,20px);background:var(--sb);color:var(--st);border:1px solid var(--sl);border-radius:10px;padding:11px 18px;font-size:.84rem;opacity:0;pointer-events:none;transition:.2s;z-index:10060;max-width:90vw}",
      "#sfw-toast.show{opacity:1;transform:translate(-50%,0)}#sfw-toast.bad{border-color:#ff2a4b}",
      "@media (max-width:640px){#sfw-btn .sfw-btn-label{display:none}#sfw-btn{bottom:74px;right:16px}#sfw-focus{left:16px;bottom:calc(16px + var(--study-bar-h,0px))}}",
    ].join("\n");
    var el = document.createElement("style");
    el.id = "sfw-styles";
    el.textContent = css;
    document.head.appendChild(el);
  }

  // ── Events from other scripts ──────────────────────────────────────────
  // mock-exam.js: "Ask a friend" on a reviewed question, and finished exams.
  window.addEventListener("shoug:ask-friend", function (e) {
    var d = e.detail || {};
    openAsk({
      url: d.url,
      title: d.title,
      material: d.material || materialOf(String(d.url || location.pathname)),
      section: d.section || "",
      context: plain(d.context, 400),
    });
  });
  window.addEventListener("shoug:mock-finished", function (e) {
    var d = e.detail || {};
    if (!user) return;
    postFeed({
      type: "mock",
      title: L("Scored ", "حصل على ") + d.score + "/" + d.max + L(" on the ", " في اختبار ") + (d.name || "") + L(" mock exam", " التجريبي"),
      course: d.course || "",
      url: "/academics/mock-exam/",
      score: d.score,
      max: d.max,
    });
  });
  // firebase-auth.js: "Mark as complete".
  window.addEventListener("shoug:page-completed", function (e) {
    var d = e.detail || {};
    if (!user) return;
    var c = courseOf(d.url);
    postFeed({ type: "page", title: d.title || "", course: c ? c.name : "", url: d.url });
  });

  // ── Boot ───────────────────────────────────────────────────────────────
  var beatTimer = null;
  function onUser(u) {
    if (!u) {
      user = null;
      profile = null;
      friendsCache = null;
      settle(false);
      clearInterval(beatTimer);
      stopAskAnywhere();
      ["sfw-btn", "sfw-ask-main", "sfw-menu", "sfw-focus"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.remove();
      });
      return;
    }
    user = u;
    db = fb.firestore();
    db.collection("users")
      .doc(u.uid)
      .get()
      .then(
        function (d) {
          return (d.exists && d.data()) || {};
        },
        function () {
          return {};
        },
      )
      .then(function (p) {
        profile = p;
        settle(true);
        // Without a community profile the buttons still show; asking then
        // explains how to add friends.
        injectButton();
        startAskAnywhere();
        if (!p.username) return;
        renderFocusChip();
        refreshStudyingHere();
        if (courseOf(location.pathname) || focusState()) writePresence();
        clearInterval(beatTimer);
        beatTimer = setInterval(function () {
          if (document.hidden) return;
          if (courseOf(location.pathname) || focusState()) writePresence();
          refreshStudyingHere();
        }, BEAT_EVERY);
      });
  }

  function start() {
    fb = window.__shoug_fb || window.firebase;
    if (!fb || !fb.apps || !fb.apps.length) return false;
    injectStyles();
    fb.auth().onAuthStateChanged(onUser);
    new MutationObserver(paintButton).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && user && (courseOf(location.pathname) || focusState())) writePresence();
    });
    return true;
  }

  window.ShougFriendsCore = {
    L: L,
    esc: esc,
    avatar: avatar,
    nameOf: nameOf,
    plain: plain,
    onSite: onSite,
    courseOf: courseOf,
    toast: toast,
    ready: ready,
    friends: friends,
    notify: notify,
    prefs: prefs,
    savePrefs: savePrefs,
    postFeed: postFeed,
    friendsPresence: friendsPresence,
    focusState: focusState,
    startFocus: startFocus,
    stopFocus: stopFocus,
    setFocusHostName: function (name) {
      var f = load(FOCUS_KEY, null);
      if (f) {
        f.hostName = name;
        save(FOCUS_KEY, f);
        renderFocusChip();
      }
    },
    openAsk: openAsk,
    materialOf: materialOf,
    openFolderPicker: openFolderPicker,
    myFolders: myFolders,
    addToFolder: addToFolder,
    modal: modal,
    closeModal: closeModal,
  };
  window.dispatchEvent(new CustomEvent("shoug:friends-core"));

  if (!start()) {
    window.addEventListener("shoug:fb", start, { once: true });
  }
})();
