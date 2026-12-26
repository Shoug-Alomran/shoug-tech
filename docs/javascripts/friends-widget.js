/**
 * Friends on every page (loaded by firebase-auth.js once you're signed in, and
 * directly by /community/friends/).
 *
 *  - window.ShougFriendsCore: what friends-social.js and this file share:
 *    your friends, notifications, the opt-in feed, "studying now" presence,
 *    the shared focus timer, and the Ask-a-friend and shared-folder dialogs.
 *  - On course pages (/academics/…): a Friends button to ask a friend about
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
      '<span class="sfw-av" style="width:' + size + "px;height:" + size + "px;background:" +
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
                    return { uid: d.id, profile: (p.exists && p.data()) || {} };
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
          (opts.context || opts.title
            ? '<div class="sfw-quote">' + (opts.title ? "<b>" + esc(opts.title) + "</b>" : "") +
              (opts.context ? "<span>" + esc(opts.context) + "</span>" : "") + "</div>"
            : "") +
            '<label class="sfw-label">' + L("Who?", "مَن؟") + '<select class="sfw-input" id="sfw-ask-to">' + friendOptions(list, opts.toUid) + "</select></label>" +
            '<label class="sfw-label">' + L("Your question", "سؤالك") +
            '<textarea class="sfw-input" id="sfw-ask-note" rows="3" maxlength="1000" placeholder="' +
            esc(L("e.g. I don't get this part — can you explain?", "مثلًا: ما فهمت هذا الجزء، تقدر تشرحه؟")) + '"></textarea></label>' +
            '<div class="sfw-err" id="sfw-ask-err"></div>' +
            '<button type="button" class="sfw-btn primary" id="sfw-ask-send">' + L("Send", "إرسال") + "</button>",
        );
        var note = m.querySelector("#sfw-ask-note");
        note.focus();
        m.querySelector("#sfw-ask-send").addEventListener("click", function () {
          var btn = this;
          var text = note.value.trim();
          if (!text) {
            m.querySelector("#sfw-ask-err").textContent = L("Write your question first.", "اكتب سؤالك أولًا.");
            return;
          }
          var to = m.querySelector("#sfw-ask-to").value;
          btn.disabled = true;
          db.collection("asks")
            .add({
              fromUid: user.uid,
              toUid: to,
              pageUrl: onSite(opts.url) ? String(opts.url).slice(0, 400) : "",
              pageTitle: String(opts.title || "").slice(0, 160),
              context: String(opts.context || "").slice(0, 400),
              note: text.slice(0, 1000),
              replies: [],
              createdAt: ts(),
              updatedAt: ts(),
            })
            .then(function () {
              notify(to, "ask", text, "asks");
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
          var h = c.querySelector("h2,h3");
          return {
            label: L("Slide ", "شريحة ") + n + (h ? " · " + plain(h.textContent, 120) : ""),
            anchor: c.id ? "#" + c.id : "",
          };
        }
      }
    }
    var pdf = /^#page-\d+$/.exec(location.hash);
    if (pdf) return { label: L("Page ", "صفحة ") + location.hash.slice(6), anchor: location.hash };
    return null;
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
    paintButton();
    btn.addEventListener("click", toggleMenu);
  }
  function paintButton() {
    var btn = document.getElementById("sfw-btn");
    if (!btn) return;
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
      if (b.dataset.m === "ask") openAsk({ url: url, title: title, context: slide ? slide.label : "" });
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
      "#sfw-menu{position:fixed;right:24px;bottom:122px;z-index:9001;width:290px;max-width:calc(100vw - 32px);background:var(--sb);color:var(--st);border:1px solid var(--sl);border-radius:12px;padding:6px;box-shadow:0 12px 40px rgba(0,0,0,.45)}",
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
      "#sfw-focus{position:fixed;left:24px;bottom:24px;z-index:9000;display:flex;align-items:center;gap:8px;background:var(--sb);color:var(--st);border:1px solid color-mix(in srgb,var(--sa) 60%,transparent);border-radius:99px;padding:7px 8px 7px 14px;font-size:.78rem;box-shadow:0 4px 24px rgba(0,0,0,.35)}",
      "#sfw-focus b{font:800 .86rem 'JetBrains Mono',monospace;color:var(--sa)}",
      "#sfw-focus .sfw-fl{color:var(--sd)}",
      "#sfw-focus button{background:none;border:0;color:var(--sd);font-size:1.1rem;cursor:pointer;padding:0 4px}",
      "#sfw-toast{position:fixed;bottom:24px;left:50%;transform:translate(-50%,20px);background:var(--sb);color:var(--st);border:1px solid var(--sl);border-radius:10px;padding:11px 18px;font-size:.84rem;opacity:0;pointer-events:none;transition:.2s;z-index:10060;max-width:90vw}",
      "#sfw-toast.show{opacity:1;transform:translate(-50%,0)}#sfw-toast.bad{border-color:#ff2a4b}",
      "@media (max-width:640px){#sfw-btn .sfw-btn-label{display:none}#sfw-btn{bottom:74px;right:16px}#sfw-menu{right:16px}#sfw-focus{left:16px;bottom:16px}}",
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
    openAsk({ url: d.url, title: d.title, context: plain(d.context, 400) });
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
      ["sfw-btn", "sfw-menu", "sfw-focus"].forEach(function (id) {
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
        if (!p.username) return; // no community profile: nothing to show
        injectButton();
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
