/**
 * Notifications in the avatar menu: an × on each one, "Clear all", and they
 * stay until they're opened or cleared.
 *
 * firebase-auth.js has all of this built in, but the live site serves an older
 * copy of it from the course-access Worker, where closing the menu marks
 * everything read and nothing can be removed by hand. This file is added to
 * every page by functions/_middleware.js. It takes over the old copy's list
 * and does nothing when the menu is the newer one (it has #shoug-notif-clear).
 * Once the Worker serves the current firebase-auth.js, this can be deleted.
 */
(function () {
  "use strict";
  if (window.__shougNotifications || window.top !== window.self) return;
  window.__shougNotifications = true;

  var firebase = null;
  var user = null;
  var stop = null; // the Firestore listener
  var docs = [];
  var section = null; // the menu section taken over, while it's on the page

  // [English, Arabic] after the sender's name. Same types as firebase-auth.js.
  var TEXT = {
    "friend-request": [" wants to be your friend", " يريد إضافتك صديقًا"],
    "friend-accept": [" accepted your friend request", " قبل طلب صداقتك"],
    "booking-request": [
      " asked to book your free time",
      " طلب حجز وقت فراغك",
    ],
    "booking-update": [" answered your booking", " رد على حجزك"],
    kudos: [" sent you encouragement", " أرسل لك تشجيعًا"],
    duel: [" challenged you to a quiz duel", " تحداك في اختبار"],
    "duel-done": [" finished your quiz duel", " أنهى تحدي الاختبار"],
    ask: [" asked you a question", " سألك سؤالًا"],
    "ask-reply": [" replied to your question", " رد على سؤالك"],
    folder: [" shared a folder with you", " شارك معك مجلدًا"],
    reply: [" replied to your comment", " رد على تعليقك"],
  };

  var MENU = ".shoug-user-dropdown ";
  var LIGHT = "body.shoug-light-mode ";
  var CSS = [
    MENU + ".shoug-notif-section[hidden]{display:none!important}",
    MENU + ".shoug-notif-section{max-height:260px}",
    ".sn-notif-head{display:flex;align-items:center;justify-content:space-between;gap:8px}",
    ".sn-notif-row{display:flex;align-items:stretch}",
    ".sn-notif-row .shoug-notif-item{flex:1;min-width:0}",
    MENU +
      ".sn-notif-x{all:unset;box-sizing:border-box;flex:none;width:36px;min-height:36px;display:flex;align-items:center;justify-content:center;color:#a7a2b3;font:400 1.05rem/1 system-ui,sans-serif;cursor:pointer}",
    MENU + ".sn-notif-x:hover{color:#ff2a4b;background:rgba(255,42,75,.1)}",
    MENU +
      ".sn-notif-clear{all:unset;box-sizing:border-box;flex:none;min-height:32px;display:inline-flex;align-items:center;padding:0 14px;color:#a7a2b3;font:800 .62rem/1 'JetBrains Mono',monospace;letter-spacing:.04em;cursor:pointer}",
    MENU +
      ".sn-notif-clear:hover{color:var(--sg-accent,#b829ea);text-decoration:underline}",
    MENU +
      ":is(.sn-notif-x,.sn-notif-clear):focus-visible{outline:2px solid var(--sg-accent,#b829ea);outline-offset:-3px}",
    LIGHT + MENU + ":is(.sn-notif-x,.sn-notif-clear){color:#4a4258}",
    LIGHT + MENU + ".sn-notif-x:hover{color:#c4142f}",
    "@media(hover:none){" +
      MENU +
      ".sn-notif-x{width:44px;min-height:44px}" +
      MENU +
      ".sn-notif-clear{min-height:44px}}",
  ].join("\n");

  function ar() {
    return (document.documentElement.lang || "").indexOf("ar") === 0;
  }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function millis(d) {
    var at = d.data().createdAt;
    return at ? at.toMillis() : Date.now();
  }
  function ago(ms) {
    var m = Math.floor((Date.now() - ms) / 60000);
    if (m < 1) return ar() ? "الآن" : "just now";
    if (m < 60) return ar() ? "قبل " + m + " د" : m + "m ago";
    var h = Math.floor(m / 60);
    if (h < 24) return ar() ? "قبل " + h + " س" : h + "h ago";
    var d = Math.floor(h / 24);
    return ar() ? "قبل " + d + " ي" : d + "d ago";
  }

  /* ------------------------------------------------------------- saving */

  function items() {
    return firebase
      .firestore()
      .collection("notifications")
      .doc(user.uid)
      .collection("items");
  }
  // If the save fails, Firestore rolls it back and the notification returns.
  function remove(id) {
    return items()
      .doc(id)
      .update({ read: true })
      .catch(function () {});
  }
  // Every unread one, not only the 20 shown (a batch holds at most 500).
  function clearAll() {
    var max = 400;
    items()
      .where("read", "==", false)
      .limit(max)
      .get()
      .then(function (snap) {
        if (snap.empty) return;
        var batch = firebase.firestore().batch();
        snap.forEach(function (d) {
          batch.update(d.ref, { read: true });
        });
        return batch.commit().then(function () {
          if (snap.size === max) clearAll();
        });
      })
      .catch(function () {});
  }

  /* -------------------------------------- the red number: new since last open */

  function seenKey() {
    return "shoug-notif-seen-" + user.uid; // shared with firebase-auth.js
  }
  function seenAt() {
    try {
      return Number(localStorage.getItem(seenKey())) || 0;
    } catch (e) {
      return 0;
    }
  }
  function markSeen() {
    if (!user) return;
    var newest = docs.reduce(function (latest, d) {
      var at = d.data().createdAt;
      return Math.max(latest, at ? at.toMillis() : 0);
    }, seenAt());
    try {
      localStorage.setItem(seenKey(), String(newest));
    } catch (e) {}
  }
  function drawBadge() {
    var badge = document.getElementById("sn-notif-badge");
    if (!badge || !user) return;
    var seen = seenAt();
    var count = docs.filter(function (d) {
      return millis(d) > seen;
    }).length;
    badge.textContent = count > 9 ? "9+" : String(count);
    badge.style.display = count ? "flex" : "none";
  }

  /* ------------------------------------------------------------ drawing */

  function row(d) {
    var n = d.data();
    // Only on-site paths: a stored "javascript:" link must never become an href.
    var url =
      typeof n.pageUrl === "string" && /^\/(?!\/)/.test(n.pageUrl)
        ? n.pageUrl
        : "/";
    var r = make("div", "sn-notif-row");
    r.dataset.id = d.id;
    var a = make("a", "shoug-notif-item unread");
    a.href = url;
    var text = make("span", "shoug-notif-text");
    text.dir = "auto";
    text.appendChild(
      make("strong", "", n.fromDisplayName || n.fromUsername || "Someone"),
    );
    text.appendChild(
      document.createTextNode((TEXT[n.type] || TEXT.reply)[ar() ? 1 : 0]),
    );
    var page = url.split(/[?#]/)[0].split("/").filter(Boolean).pop();
    if (!TEXT[n.type] || n.type === "reply")
      if (page) text.append(ar() ? " في " : " on ", make("strong", "", page));
    a.appendChild(text);
    if (n.commentPreview) {
      var quote = make(
        "span",
        "shoug-notif-preview",
        '"' + n.commentPreview + '"',
      );
      quote.dir = "auto";
      a.appendChild(quote);
    }
    a.appendChild(make("span", "shoug-notif-time", ago(millis(d))));
    var x = make("button", "sn-notif-x");
    x.type = "button";
    x.title = ar() ? "إزالة هذا الإشعار" : "Remove this notification";
    x.setAttribute("aria-label", x.title);
    var mark = make("span", "", "×");
    mark.setAttribute("aria-hidden", "true");
    x.appendChild(mark);
    r.append(a, x);
    return r;
  }

  function draw() {
    drawBadge();
    if (!section || !section.isConnected) return;
    // Redrawing drops keyboard focus: put it on the next × (or the menu).
    var hadFocus = section.contains(document.activeElement);
    section.hidden = !docs.length;
    var head = make("div", "sn-notif-head");
    var clear = make("button", "sn-notif-clear", ar() ? "مسح الكل" : "Clear all");
    clear.type = "button";
    head.append(
      make("div", "shoug-notif-hdr", ar() ? "الإشعارات" : "Notifications"),
      clear,
    );
    section.replaceChildren.apply(section, [head].concat(docs.map(row)));
    if (!hadFocus) return;
    var next =
      section.querySelector(".sn-notif-x") ||
      document.querySelector(MENU + ".shoug-drop-link");
    if (next) next.focus();
  }

  function onClick(e) {
    if (e.target.closest(".sn-notif-clear")) {
      e.stopPropagation();
      clearAll();
      return;
    }
    var r = e.target.closest(".sn-notif-row");
    if (!r) return;
    if (e.target.closest(".sn-notif-x")) {
      // The row is gone before the page's own click handler runs, which would
      // take this for a click outside the menu and close it.
      e.stopPropagation();
      remove(r.dataset.id);
      return;
    }
    var link = e.target.closest("a");
    if (!link) return;
    var saved = remove(r.dataset.id);
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // Leaving the page at once could cancel the save: give it a moment.
    e.preventDefault();
    var left = false;
    function leave() {
      if (left) return;
      left = true;
      location.href = link.href;
    }
    saved.then(leave);
    setTimeout(leave, 600);
  }

  /* -------------------------------------------------- taking over the menu */

  // The old copy looks its list and badge up by id each time and skips them
  // when missing, so without the ids it leaves this section alone.
  function takeOver() {
    if (section && section.isConnected) return;
    var list = document.getElementById("shoug-notif-list");
    if (!user || !list || document.getElementById("shoug-notif-clear")) return;
    section = list.closest(".shoug-notif-section");
    if (!section) return;
    if (!document.getElementById("sn-notif-css")) {
      var style = make("style", "", CSS);
      style.id = "sn-notif-css";
      document.head.appendChild(style);
    }
    list.removeAttribute("id");
    section.setAttribute("data-ar-own", ""); // translated here
    section.addEventListener("click", onClick);
    var badge = document.getElementById("shoug-notif-badge");
    if (badge) badge.id = "sn-notif-badge";
    if (!stop) listen();
    draw();
  }

  function listen() {
    stop = items()
      .where("read", "==", false)
      .limit(20)
      .onSnapshot(
        function (snap) {
          docs = snap.docs.slice().sort(function (a, b) {
            return millis(b) - millis(a);
          });
          if (document.body.classList.contains("profile-open")) markSeen();
          draw();
        },
        function () {},
      );
  }

  // The old copy marks everything read when the menu closes. Hearing the event
  // first, on window, lets this stop it; nothing else listens for a close.
  window.addEventListener(
    "shoug:profile-toggle",
    function (e) {
      if (!section || !section.isConnected) return;
      if (e.detail && e.detail.open) {
        markSeen();
        draw();
      } else e.stopImmediatePropagation();
    },
    true,
  );

  function start() {
    if (firebase) return;
    firebase = window.__shoug_fb;
    firebase.auth().onAuthStateChanged(function (now) {
      if (stop) stop();
      stop = null;
      docs = [];
      section = null;
      user = now;
      takeOver();
    });
    // firebase-auth.js draws the menu when it's ready, and again on sign-in.
    new MutationObserver(takeOver).observe(document.body, {
      childList: true,
      subtree: true,
    });
    new MutationObserver(draw).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }
  if (window.__shoug_fb) start();
  else window.addEventListener("shoug:fb", start, { once: true });
})();
