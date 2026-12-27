(function () {
  "use strict";

  if (window.__shougFirebaseAuthBooted) return;
  window.__shougFirebaseAuthBooted = true;
  // Eye button on password fields (sign-in and update-email modals).
  if (
    !document.querySelector('script[src^="/javascripts/password-toggle.js"]')
  ) {
    var pwToggle = document.createElement("script");
    pwToggle.src = "/javascripts/password-toggle.js?v=2";
    pwToggle.defer = true;
    (document.head || document.documentElement).appendChild(pwToggle);
  }
  if (
    document.querySelector(".shoug-site-header") &&
    !document.querySelector('link[href="/styles/site-shell.css"]')
  ) {
    var shellStyle = document.createElement("link");
    shellStyle.rel = "stylesheet";
    shellStyle.href = "/styles/site-shell.css";
    document.head.appendChild(shellStyle);
  }

  var FB_VERSION = "10.12.0";
  var FB_BASE =
    "https://www.gstatic.com/firebasejs/" + FB_VERSION + "/firebase-";
  var FB_CONFIG = {
    apiKey: "AIzaSyDUklr3u8laDZH2jhHVAO3BPE12GaPpOmI",
    authDomain: "shoug-tech.firebaseapp.com",
    projectId: "shoug-tech",
    storageBucket: "shoug-tech.firebasestorage.app",
    messagingSenderId: "621041999813",
    appId: "1:621041999813:web:8982befd8b0ccc1d9475ac",
  };

  // ── Private record ───────────────────────────────────────────────────────
  // users/{uid} is readable by any signed-in student (public profiles), so
  // grades, the transcript, calendar and exams live in users/{uid}/private/data,
  // which only its owner can read or write. Older accounts kept them on
  // users/{uid}; ready() moves them across once, before any page writes.
  var PRIVATE_FIELDS = [
    "academicRecord",
    "exams",
    "calendarEvents",
    "calendarGrades",
    "calendarCourseCredits",
    "calendarCourseFinals",
    "calendarGpaRecord",
    "calendarClassSchedules",
    "calendarClassAttendance",
    "calendarClassOverrides",
    "calendarTodos",
    "calendarStudyPlan",
    "moodleSync",
    "calendarPsuAcademicVersion",
    "finalRoadmaps",
    "degreePlan",
    "academicPlanGrids",
    "bookmarkFolders",
    "studyPlan",
    "studyAvailability",
    "studyPlannerChat",
  ];
  var privateReady = {};
  function privateRef(uid) {
    return firebase
      .firestore()
      .collection("users")
      .doc(uid)
      .collection("private")
      .doc("data");
  }
  function hasData(v) {
    if (v === undefined || v === null || v === "") return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") return Object.keys(v).length > 0;
    return true;
  }
  // Resolves to the document a page should read and write. Normally that is
  // the private record, after moving any data still on the profile. Until the
  // Firestore rules allow the private record (permission-denied), it is the
  // profile itself, so nothing ever looks empty during a rollout.
  function privateRecordReady(uid) {
    if (privateReady[uid]) return privateReady[uid];
    var main = firebase.firestore().collection("users").doc(uid),
      priv = privateRef(uid),
      BLOCKED = {};
    privateReady[uid] = Promise.all([
      main.get(),
      priv.get().catch(function (e) {
        if (e && e.code === "permission-denied") return BLOCKED;
        throw e;
      }),
    ])
      .then(function (snaps) {
        rememberAccountPlan(snaps[0].exists ? snaps[0].data() : {});
        if (snaps[1] === BLOCKED) return main;
        var shared = snaps[0].exists ? snaps[0].data() : {},
          mine = snaps[1].exists ? snaps[1].data() : {},
          move = {},
          drop = {};
        PRIVATE_FIELDS.forEach(function (k) {
          if (shared[k] === undefined) return;
          // An empty private copy never wins over real data on the profile.
          if (!hasData(mine[k]) && hasData(shared[k])) move[k] = shared[k];
          // Only clear the profile copy once the private record holds it (or
          // the profile copy is empty). Anything else stays as a backup.
          if (
            move[k] !== undefined ||
            !hasData(shared[k]) ||
            JSON.stringify(mine[k]) === JSON.stringify(shared[k])
          )
            drop[k] = firebase.firestore.FieldValue.delete();
        });
        if (!Object.keys(move).length && !Object.keys(drop).length) return priv;
        // Copy first, then clear the profile, so nothing is lost if the second
        // write fails (the next visit simply finishes the move).
        return (
          Object.keys(move).length
            ? priv.set(move, { merge: true })
            : Promise.resolve()
        )
          .then(function () {
            return Object.keys(drop).length ? main.update(drop) : null;
          })
          .then(function () {
            return priv;
          });
      })
      .catch(function (e) {
        // Unknown failure: read the profile, which still has any data not yet
        // moved. Saves there are refused by the new rules, so nothing is lost.
        console.error("Private record move failed", e);
        delete privateReady[uid];
        return main;
      });
    return privateReady[uid];
  }
  // The shared profile and the private record as one snapshot-like object,
  // for pages that read both.
  function loadPrivateRecord(uid) {
    return privateRecordReady(uid).then(function (priv) {
      return Promise.all([
        firebase.firestore().collection("users").doc(uid).get(),
        priv.get(),
      ]).then(function (snaps) {
        var data = Object.assign(
          {},
          snaps[0].exists ? snaps[0].data() : {},
          snaps[1].exists ? snaps[1].data() : {},
        );
        return {
          exists: snaps[0].exists || snaps[1].exists,
          data: function () {
            return data;
          },
        };
      });
    });
  }
  window.ShougPrivate = {
    FIELDS: PRIVATE_FIELDS,
    ref: privateRef,
    ready: privateRecordReady,
    load: loadPrivateRecord,
  };

  // ── Helpers ──────────────────────────────────────────────────────────────

  function progressUrl() {
    // A study document opened on its own ("Open in new tab") records progress
    // under the page that presents it (standalone-progress.js sets this).
    if (window.__shougProgressPath) return window.__shougProgressPath;
    var path = window.location.pathname;
    if (path === "/academics/math/stat101/viewer/" && window.location.search) {
      return (
        path + "?" + new URLSearchParams(window.location.search).toString()
      );
    }
    return path;
  }

  function pageSlug() {
    return (
      progressUrl()
        .replace(/\//g, "|")
        .replace(/^\||\ |$/g, "") || "home"
    );
  }

  function pageTitle() {
    return document.title
      .replace("SHOUG.TECH | ", "")
      .replace("SHOUG.TECH // ", "")
      .replace("SHOUG.TECH - ", "");
  }

  function isLegalPage() {
    var path = window.location.pathname;
    if (
      document.body &&
      document.body.getAttribute("data-legal-document") === "true"
    )
      return true;
    return (
      path.indexOf("/policy") === 0 ||
      path.indexOf("/privacy") === 0 ||
      path.indexOf("/copyright") === 0 ||
      path.indexOf("/terms") === 0 ||
      path.indexOf("/legal") === 0
    );
  }

  function isContentPage() {
    var path = window.__shougProgressPath || window.location.pathname;
    if (document.body && document.body.hasAttribute("data-transfer-page"))
      return false;
    if (isLegalPage()) return false;
    if (
      path === "/" ||
      path.indexOf("/admin") === 0 ||
      path.indexOf("/instructor") === 0 ||
      path.indexOf("/learn") === 0 ||
      path.indexOf("/account") === 0 ||
      path.indexOf("/community") === 0 ||
      path.indexOf("/bookmarks") === 0
    )
      return false;
    // Listing/overview pages (directory indexes) are never content pages, regardless of depth.
    if (document.querySelector(".directory-container")) return false;
    // For academics pages only show on actual leaf content pages, not listing/overview pages.
    // Content pages have 5+ segments: /academics/track/course/section/page/
    if (path.indexOf("/academics/") === 0) {
      if (path === "/academics/math/stat101/viewer/") {
        var viewerParams = new URLSearchParams(window.location.search);
        var viewerSection = (viewerParams.get("section") || "").toUpperCase();
        var viewerSource = viewerParams.get("src") || "";
        return (
          viewerSection !== "SYLLABUS" &&
          viewerSource.indexOf("/syllabus/") === -1
        );
      }
      return path.split("/").filter(Boolean).length >= 5;
    }
    return true;
  }

  function escHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ── Avatar presets (shared with /community/profile/) ──────────────────────
  var AVATAR_PRESETS = [
    "av-f1.webp",
    "av-f2.webp",
    "av-f3.webp",
    "av-f4.webp",
    "av-f5.webp",
    "av-f6.webp",
    "av-f7.webp",
    "av-m1.webp",
    "av-m2.webp",
    "av-m3.webp",
    "av-m4.webp",
    "av-m5.webp",
    "av-m6.webp",
    "av-m7.webp",
  ];
  function avatarUrl(preset) {
    var i = parseInt(preset, 10);
    return !isNaN(i) && AVATAR_PRESETS[i]
      ? "/assets/avatars/" + AVATAR_PRESETS[i]
      : null;
  }
  // Each preset has a copy in avatars/light/ on a light background. Pages build
  // avatar markup themselves, so the swap watches the DOM rather than each one.
  var AVATAR_SRC = /\/assets\/avatars\/(light\/)?(av-[a-z0-9]+\.webp)/;
  var AVATAR_IMG = 'img[src*="/assets/avatars/"]';

  function syncAvatarImage(img) {
    var src = img.getAttribute("src") || "";
    var match = AVATAR_SRC.exec(src);
    if (!match) return;
    var light = document.body.classList.contains("shoug-light-mode");
    if (Boolean(match[1]) === light) return;
    img.setAttribute(
      "src",
      src.replace(
        match[0],
        "/assets/avatars/" + (light ? "light/" : "") + match[2],
      ),
    );
  }

  function syncAvatarImages(root) {
    root.querySelectorAll(AVATAR_IMG).forEach(syncAvatarImage);
  }

  function watchAvatarTheme() {
    syncAvatarImages(document);
    new MutationObserver(function () {
      syncAvatarImages(document);
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          if (node.matches(AVATAR_IMG)) syncAvatarImage(node);
          else syncAvatarImages(node);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.body) watchAvatarTheme();
  else document.addEventListener("DOMContentLoaded", watchAvatarTheme);

  function avatarBlock(className, preset, color, initial) {
    var url = avatarUrl(preset);
    if (url)
      return (
        '<div class="' +
        className +
        '" style="padding:0;background:#0d0720;border:1px solid ' +
        color +
        '55;"><img src="' +
        url +
        '" alt=""></div>'
      );
    return (
      '<div class="' +
      className +
      '" style="background:' +
      color +
      "1a;border:1px solid " +
      color +
      "55;color:" +
      color +
      '">' +
      initial +
      "</div>"
    );
  }

  function loadScript(src, cb) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = cb;
    document.head.appendChild(s);
  }

  // ── Styles ───────────────────────────────────────────────────────────────

  function injectStyles() {
    if (document.getElementById("shoug-fb-styles")) return;
    var el = document.createElement("style");
    el.id = "shoug-fb-styles";
    el.textContent = [
      /* sign-in button */
      ".shoug-auth-btn{height:34px;display:inline-flex;align-items:center;padding:0 14px;border:1px solid rgba(184,41,234,.5);background:transparent;color:#b829ea;font-family:'JetBrains Mono',monospace;font-size:.65rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background 160ms}",
      ".shoug-auth-btn:hover{background:rgba(184,41,234,.12)}",
      /* user avatar */
      ".shoug-user-btn{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(184,41,234,.5);background:rgba(184,41,234,.1);color:#b829ea;font-family:'JetBrains Mono',monospace;font-size:.72rem;font-weight:800;cursor:pointer;position:relative;user-select:none}",
      ".shoug-user-btn:hover{background:rgba(184,41,234,.2)}",
      ".shoug-user-avatar-img{width:32px;height:32px;object-fit:cover;display:block;}",
      /* dropdown */
      ".shoug-user-dropdown{position:absolute;top:calc(100% + 8px);right:0;background:#0a0514;border:1px solid rgba(184,41,234,.3);width:min(280px,calc(100vw - 28px));min-width:220px;max-width:calc(100vw - 28px);max-height:calc(100vh - 96px);overflow:auto;z-index:99998;display:none;flex-direction:column;box-shadow:0 8px 32px rgba(0,0,0,.5);box-sizing:border-box}",
      "html[dir='rtl'] .shoug-user-dropdown,body.shoug-arabic-mode .shoug-user-dropdown{left:0;right:auto;direction:rtl;text-align:right}",
      "body.profile-open .shoug-user-dropdown{display:flex}",
      ".shoug-drop-email{padding:10px 14px;font-family:'JetBrains Mono',monospace;font-size:.6rem;color:#4a4258;border-bottom:1px solid rgba(255,255,255,.06);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      ".shoug-drop-link{display:block;padding:10px 14px;font-family:'JetBrains Mono',monospace;font-size:.68rem;color:#f8f7fb;text-decoration:none;letter-spacing:.06em;cursor:pointer;border:none;background:transparent;text-align:left;width:100%;transition:background 120ms,color 120ms;box-sizing:border-box}",
      "html[dir='rtl'] .shoug-drop-link,body.shoug-arabic-mode .shoug-drop-link{text-align:right}",
      // One type style for the whole menu. The class pair also outranks the
      // site header's button rules, which otherwise restyle Sign Out.
      ".shoug-user-dropdown :is(.shoug-notif-hdr,.shoug-notif-empty,.shoug-notif-text,.shoug-notif-text strong,.shoug-notif-preview,.shoug-notif-time,.shoug-drop-email,.shoug-drop-link){font-family:'JetBrains Mono',monospace;font-size:.68rem;font-weight:800;line-height:1.4;letter-spacing:.06em;text-transform:none}",
      ".shoug-user-dropdown .shoug-drop-link{padding:10px 14px}",
      ".shoug-user-dropdown .shoug-drop-group{border-top:1px solid rgba(128,128,128,.28)}",
      ".shoug-drop-link:hover{background:rgba(184,41,234,.1);color:#b829ea}",
      ".shoug-drop-link.red:hover{background:rgba(255,42,75,.1);color:#ff2a4b}",
      /* notification badge */
      ".shoug-notif-badge{position:absolute;top:-5px;right:-5px;min-width:16px;height:16px;background:#ff2a4b;border-radius:8px;font-size:.52rem;font-weight:800;color:#fff;display:flex;align-items:center;justify-content:center;padding:0 4px;pointer-events:none;font-family:'JetBrains Mono',monospace;line-height:1;box-shadow:0 0 0 2px #0a0514;}",
      /* notification section inside dropdown */
      ".shoug-notif-section{border-bottom:1px solid rgba(255,255,255,.06);max-height:220px;overflow-y:auto;}",
      ".shoug-notif-hdr{padding:7px 14px 4px;font-size:.5rem;color:#b829ea;letter-spacing:.18em;text-transform:uppercase;font-family:'JetBrains Mono',monospace;}",
      ".shoug-notif-head{display:flex;align-items:center;justify-content:space-between;gap:8px}",
      ".shoug-user-dropdown #shoug-notif-clear{all:unset;box-sizing:border-box;flex:none;min-height:32px;display:inline-flex;align-items:center;padding:0 14px;color:#a7a2b3;font:800 .62rem/1 'JetBrains Mono',monospace;letter-spacing:.04em;cursor:pointer}",
      ".shoug-user-dropdown #shoug-notif-clear[hidden]{display:none}",
      ".shoug-user-dropdown #shoug-notif-clear:hover{color:var(--sg-accent,#b829ea);text-decoration:underline}",
      ".shoug-user-dropdown #shoug-notif-clear:focus-visible{outline:2px solid var(--sg-accent,#b829ea);outline-offset:-4px}",
      "body.shoug-light-mode .shoug-user-dropdown #shoug-notif-clear{color:#4a4258}",
      ".shoug-notif-item{display:flex;flex-direction:column;gap:2px;padding:8px 14px;cursor:pointer;text-decoration:none;color:inherit;transition:background 100ms;border-left:2px solid transparent;}",
      ".shoug-notif-item:hover{background:rgba(184,41,234,.08);}",
      ".shoug-notif-item.unread{border-left-color:#b829ea;background:rgba(184,41,234,.04);}",
      ".shoug-notif-text{font-size:.66rem;color:#d1c5e5;line-height:1.45;font-family:'Inter',sans-serif;}",
      ".shoug-notif-text strong{color:#f8f7fb;font-family:'JetBrains Mono',monospace;font-size:.64rem;}",
      ".shoug-notif-preview{font-size:.6rem;color:#4a4258;font-family:'Inter',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:200px;}",
      ".shoug-notif-time{font-size:.52rem;color:#4a4258;font-family:'JetBrains Mono',monospace;letter-spacing:.04em;margin-top:1px;}",
      ".shoug-notif-empty{padding:10px 14px;font-size:.6rem;color:#4a4258;font-family:'JetBrains Mono',monospace;letter-spacing:.04em;}",
      /* modal backdrop */
      "#shoug-auth-modal{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.75);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;opacity:0;transition:opacity 150ms}",
      "#shoug-auth-modal.open{opacity:1;display:flex}",
      /* modal box */
      "#shoug-auth-box{width:min(420px,calc(100vw - 32px));background:#0a0514;border:1px solid rgba(184,41,234,.4);font-family:'JetBrains Mono',monospace;box-shadow:0 0 60px rgba(184,41,234,.15)}",
      ".auth-head{padding:18px 24px 14px;border-bottom:1px solid rgba(255,255,255,.06);display:flex;justify-content:space-between;align-items:center}",
      ".auth-tag{font-size:.58rem;color:#b829ea;letter-spacing:.12em;margin-bottom:4px}",
      ".auth-title{font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#f8f7fb}",
      ".auth-close{background:transparent;border:none;color:#4a4258;font-size:1rem;cursor:pointer;line-height:1;padding:0;transition:color 120ms}",
      ".auth-close:hover{color:#f8f7fb}",
      ".auth-tabs{display:flex;border-bottom:1px solid rgba(255,255,255,.06)}",
      ".auth-tab{flex:1;padding:11px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:.63rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;color:#4a4258;border:none;background:transparent;border-bottom:2px solid transparent;transition:color 120ms,border-color 120ms}",
      ".auth-tab.active{color:#b829ea;border-bottom-color:#b829ea}",
      ".auth-body{padding:22px 24px;display:flex;flex-direction:column;gap:14px}",
      ".auth-field{display:flex;flex-direction:column;gap:6px}",
      ".auth-label{font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;color:#4a4258}",
      ".auth-input{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);color:#f8f7fb;font-family:'JetBrains Mono',monospace;font-size:.82rem;padding:10px 12px;outline:none;transition:border-color 150ms;width:100%;box-sizing:border-box}",
      ".auth-input:focus{border-color:rgba(184,41,234,.5)}",
      ".auth-error{font-size:.63rem;color:#ff2a4b;min-height:14px;letter-spacing:.04em}",
      ".auth-submit{background:#b829ea;color:#0a0514;border:none;font-family:'JetBrains Mono',monospace;font-size:.7rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:12px;cursor:pointer;transition:background 150ms;width:100%}",
      ".auth-submit:hover{background:#c940f5}",
      "body.shoug-light-mode #shoug-auth-box .auth-submit{background:#b829ea!important;color:#fff!important;-webkit-text-fill-color:#fff}",
      "body.shoug-light-mode #shoug-auth-box .auth-submit:hover{background:#a01fd0!important}",
      ".auth-submit:disabled{opacity:.5;cursor:not-allowed}",
      ".auth-oauth{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:11px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);color:#f8f7fb;font-family:'JetBrains Mono',monospace;font-size:.68rem;font-weight:700;letter-spacing:.08em;cursor:pointer;transition:background 150ms,border-color 150ms}",
      ".auth-oauth:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.25)}",
      ".auth-oauth:disabled{opacity:.5;cursor:not-allowed}",
      ".auth-divider{display:flex;align-items:center;gap:12px;color:#4a4258;font-family:'JetBrains Mono',monospace;font-size:.58rem;letter-spacing:.1em}",
      ".auth-divider::before,.auth-divider::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.06)}",
      /* mark complete pill */
      "#shoug-complete-btn{position:fixed;bottom:24px;right:24px;z-index:9000;display:flex;align-items:center;gap:10px;background:#0a0514;border:1px solid rgba(184,41,234,.35);padding:10px 16px 10px 12px;box-shadow:0 4px 24px rgba(0,0,0,.4);font-family:'JetBrains Mono',monospace;cursor:pointer;transition:border-color 150ms,background 150ms}",
      "#shoug-complete-btn:hover{border-color:rgba(184,41,234,.7);background:rgba(184,41,234,.08)}",
      "#shoug-complete-btn.done{border-color:rgba(34,197,94,.45)}",
      "#shoug-complete-btn.done:hover{border-color:rgba(34,197,94,.8);background:rgba(34,197,94,.06)}",
      ".complete-check{width:18px;height:18px;border:1px solid rgba(184,41,234,.5);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background 150ms,border-color 150ms}",
      "#shoug-complete-btn.done .complete-check{border-color:rgba(34,197,94,.6);background:rgba(34,197,94,.12)}",
      ".complete-label{font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;color:#8f8b9a}",
      "#shoug-complete-btn.done .complete-label{color:rgba(34,197,94,.85)}",
      /* exam reminder toast */
      "#shoug-ob-dim{background:rgba(5,2,10,.84)}",
      "#shoug-ob-card{--ob-bg:#0a0514;--ob-border:rgba(184,41,234,.45);--ob-tag:#b829ea;--ob-title:#f8f7fb;--ob-text:#a7a2b3;--ob-foot:#857c92;--ob-rule:rgba(255,255,255,.05);background:var(--ob-bg);border:1px solid var(--ob-border)}",
      "#shoug-ob-card strong{color:var(--ob-title)!important}",
      "body.shoug-light-mode #shoug-ob-dim{background:rgba(33,21,47,.42)}",
      "body.shoug-light-mode #shoug-ob-card{--ob-bg:#fff;--ob-border:rgba(142,31,190,.45);--ob-tag:#8e1fbe;--ob-title:#21152f;--ob-text:#4f4560;--ob-foot:#6b6078;--ob-rule:rgba(33,21,47,.1);box-shadow:0 18px 50px rgba(33,21,47,.24)}",
      "body.shoug-tour-open #shoug-exam-toast{display:none!important}",
      "#shoug-exam-toast{position:fixed;top:82px;left:50%;transform:translate(-50%,-16px);z-index:99997;width:min(760px,calc(100vw - 28px));display:none;align-items:stretch;background:#070b15;border:1px solid rgba(59,130,246,.28);box-shadow:0 18px 60px rgba(0,0,0,.48);opacity:0;transition:opacity 180ms ease,transform 180ms ease;font-family:'JetBrains Mono',monospace;overflow:hidden;}",
      "#shoug-exam-toast.open{display:flex;opacity:1;transform:translate(-50%,0);}",
      "#shoug-exam-toast::before{content:'';width:4px;background:#3b82f6;flex:0 0 4px;box-shadow:0 0 18px rgba(59,130,246,.75);}",
      ".shoug-exam-toast-main{display:flex;align-items:center;gap:14px;min-width:0;flex:1;padding:18px 22px;}",
      ".shoug-exam-toast-icon{width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.08);color:#f8f7fb;font-size:.58rem;font-weight:800;letter-spacing:.08em;flex:0 0 auto;}",
      ".shoug-exam-toast-text{min-width:0;display:flex;flex-direction:column;gap:4px;}",
      ".shoug-exam-toast-title{color:#f8f7fb;font-size:.78rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".shoug-exam-toast-meta{color:#8f8b9a;font-size:.58rem;letter-spacing:.06em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".shoug-exam-toast-when{margin-left:auto;align-self:stretch;display:flex;align-items:center;padding:0 24px;color:#60a5fa;font-size:.72rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;}",
      ".shoug-exam-toast-close{width:42px;border:0;border-left:1px solid rgba(255,255,255,.06);background:transparent;color:#4a4258;font-family:'JetBrains Mono',monospace;font-size:1rem;cursor:pointer;}",
      ".shoug-exam-toast-close:hover{color:#f8f7fb;background:rgba(255,255,255,.04);}",
      "#shoug-exam-toast.urgent{border-color:rgba(255,42,75,.32);}",
      "#shoug-exam-toast.urgent::before{background:#ff2a4b;box-shadow:0 0 18px rgba(255,42,75,.75);}",
      "#shoug-exam-toast.urgent .shoug-exam-toast-when{color:#ff2a4b;}",
      "#shoug-exam-toast.warn{border-color:rgba(245,158,11,.32);}",
      "#shoug-exam-toast.warn::before{background:#f59e0b;box-shadow:0 0 18px rgba(245,158,11,.75);}",
      "#shoug-exam-toast.warn .shoug-exam-toast-when{color:#f59e0b;}",
      "#shoug-exam-toast.assignment{border-color:rgba(192,132,252,.4);}",
      "#shoug-exam-toast.assignment::before{background:#c084fc;box-shadow:0 0 18px rgba(192,132,252,.75);}",
      "#shoug-exam-toast.assignment .shoug-exam-toast-when{color:#c084fc;}",
      "html[dir='rtl'] #shoug-exam-toast,body.shoug-arabic-mode #shoug-exam-toast{direction:rtl;text-align:right;}",
      "html[dir='rtl'] .shoug-exam-toast-when,body.shoug-arabic-mode .shoug-exam-toast-when{margin-left:0;margin-right:auto;}",
      "@media(max-width:640px){#shoug-exam-toast{top:auto;bottom:86px;width:calc(100vw - 24px);} .shoug-exam-toast-main{padding:14px;gap:10px;} .shoug-exam-toast-when{padding:0 12px;font-size:.62rem;} .shoug-exam-toast-title{font-size:.68rem;} .shoug-exam-toast-meta{font-size:.52rem;white-space:normal;}}",
      /* light mode */
      "body.shoug-light-mode #shoug-auth-box,body.shoug-light-mode .shoug-user-dropdown,body.shoug-light-mode #shoug-complete-btn{background:#fff}",
      "body.shoug-light-mode #shoug-exam-toast{background:#fff;border-color:rgba(59,130,246,.22);box-shadow:0 18px 50px rgba(22,17,31,.16);}",
      "body.shoug-light-mode .shoug-exam-toast-title{color:#16111f}",
      "body.shoug-light-mode .shoug-exam-toast-meta{color:#534a61}",
      // The "IN 7 DAYS" label needs darker shades to stay readable on white.
      "body.shoug-light-mode .shoug-exam-toast-when{color:#1d5fc4}",
      "body.shoug-light-mode #shoug-exam-toast.urgent .shoug-exam-toast-when{color:#c4142f}",
      "body.shoug-light-mode #shoug-exam-toast.warn .shoug-exam-toast-when{color:#9a5a00}",
      "body.shoug-light-mode #shoug-exam-toast.assignment .shoug-exam-toast-when{color:#7c1fb0}",
      "body.shoug-light-mode .shoug-exam-toast-icon{background:rgba(59,130,246,.08);color:#16111f;border-color:rgba(59,130,246,.14);}",
      "body.shoug-light-mode .shoug-exam-toast-close{border-left-color:rgba(22,17,31,.08);color:#9a8fb0;}",
      "body.shoug-light-mode .auth-input{color:#16111f;background:rgba(0,0,0,.03)}",
      "body.shoug-light-mode .auth-title{color:#16111f}",
      "body.shoug-light-mode .shoug-drop-link{color:#16111f}",
      "body.shoug-light-mode .shoug-drop-email,body.shoug-light-mode .shoug-notif-section{border-bottom-color:rgba(0,0,0,.08)}",
      "body.shoug-light-mode .shoug-notif-text{color:#3a3448}",
      "body.shoug-light-mode .shoug-notif-text strong{color:#16111f}",
      "@media(max-width:760px){body.mobile-nav-open .shoug-site-header,body.sidebar-open .shoug-site-header,body.profile-open .shoug-site-header{overflow:visible!important}.shoug-user-dropdown{position:fixed!important;top:74px!important;left:14px!important;right:14px!important;width:auto!important;min-width:0!important;max-width:none!important;max-height:calc(100vh - 96px)!important;max-height:calc(100dvh - 96px)!important;overflow:auto!important;z-index:10020!important}}",
      /* page comment section */
      "#shoug-page-comments{width:100%;max-width:var(--container-w,1400px);margin:56px auto 0;padding:0 max(4vw,20px) 48px;font-family:'JetBrains Mono',monospace;border-top:1px solid rgba(184,41,234,.14);box-sizing:border-box;}",
      /* header strip with brand accent */
      ".scmt-inner{position:relative;padding-top:32px;}",
      ".scmt-inner::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#b829ea 0%,rgba(184,41,234,.2) 60%,transparent 100%);}",
      ".scmt-inner::after{content:'';position:absolute;top:0;left:0;width:64px;height:3px;background:#b829ea;}",
      ".scmt-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;}",
      ".scmt-tag{font-size:1.05rem;color:#b829ea;letter-spacing:.08em;text-transform:uppercase;font-weight:800;}",
      ".scmt-count{font-size:.6rem;color:#b829ea;letter-spacing:.1em;background:rgba(184,41,234,.1);border:1px solid rgba(184,41,234,.3);padding:5px 14px;}",
      /* comment list */
      ".scmt-list{display:flex;flex-direction:column;gap:10px;margin-bottom:28px;}",
      ".scmt-empty{font-size:.72rem;color:#4a4258;padding:28px 32px;text-align:center;border:1px dashed rgba(184,41,234,.12);letter-spacing:.06em;}",
      ".scmt-item{display:flex;gap:14px;align-items:flex-start;padding:18px 20px;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.06);transition:border-color 150ms;}",
      ".scmt-item:hover{border-color:rgba(184,41,234,.18);}",
      ".scmt-av{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;font-size:.8rem;font-weight:800;flex-shrink:0;overflow:hidden;}",
      ".scmt-av img{width:100%;height:100%;object-fit:cover;display:block;}",
      ".scmt-body{flex:1;min-width:0;}",
      ".scmt-meta{display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;}",
      ".scmt-author{font-size:.72rem;font-weight:800;}",
      ".scmt-uname{font-size:.62rem;color:#4a4258;}",
      ".scmt-time{font-size:.58rem;color:#4a4258;margin-left:auto;}",
      ".scmt-del{background:transparent;border:none;color:#4a4258;font-size:.6rem;cursor:pointer;padding:0 4px;margin-left:4px;transition:color 120ms;line-height:1;}",
      ".scmt-del:hover{color:#ff2a4b;}",
      ".scmt-text{font-size:.84rem;color:#8f8b9a;line-height:1.7;white-space:pre-wrap;word-break:break-word;font-family:'Inter',sans-serif;}",
      /* post form */
      ".scmt-form{background:rgba(184,41,234,.06);border:1px solid rgba(184,41,234,.22);padding:16px 20px;}",
      ".scmt-form-label{font-size:.58rem;color:#b829ea;letter-spacing:.16em;text-transform:uppercase;margin-bottom:14px;display:block;font-weight:800;}",
      ".scmt-form-row{display:flex;gap:12px;align-items:flex-start;margin-bottom:14px;}",
      ".scmt-input{flex:1;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);color:#f8f7fb;font-family:'Inter',sans-serif;font-size:.85rem;padding:10px 12px;outline:none;resize:vertical;transition:border-color 150ms;min-height:80px;line-height:1.6;}",
      ".scmt-input:focus{border-color:rgba(184,41,234,.45);background:rgba(184,41,234,.03);}",
      ".scmt-form-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;}",
      ".scmt-as{font-size:.58rem;color:#4a4258;}",
      ".scmt-as strong{font-weight:700;}",
      ".scmt-post{height:36px;padding:0 20px;background:#b829ea;color:#0a0514;border:none;font-family:'JetBrains Mono',monospace;font-size:.65rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background 150ms,box-shadow 150ms;flex-shrink:0;}",
      ".scmt-post:hover{background:#c940f5;box-shadow:0 0 16px rgba(184,41,234,.3);}",
      ".scmt-post:disabled{opacity:.45;cursor:not-allowed;}",
      /* no-profile state */
      ".scmt-noprofile{font-size:.68rem;color:#4a4258;padding:22px;border:1px dashed rgba(255,255,255,.07);text-align:center;letter-spacing:.04em;}",
      ".scmt-noprofile a{color:#b829ea;text-decoration:none;font-weight:700;}",
      ".scmt-noprofile a:hover{text-decoration:underline;}",
      /* light mode */
      "body.shoug-light-mode .scmt-item{background:#fff;border-color:rgba(22,17,31,.08);}",
      "body.shoug-light-mode .scmt-item:hover{border-color:rgba(184,41,234,.25);}",
      "body.shoug-light-mode .scmt-form{background:rgba(184,41,234,.03);border-color:rgba(184,41,234,.18);}",
      "body.shoug-light-mode .scmt-input{color:#16111f;background:rgba(0,0,0,.02);border-color:rgba(0,0,0,.1);}",
      "body.shoug-light-mode .scmt-text{color:#534a61;}",
      "body.shoug-light-mode .scmt-empty,body.shoug-light-mode .scmt-noprofile{border-color:rgba(22,17,31,.1);}",
      /* reply threads */
      ".scmt-reply-wrap{display:flex;flex-direction:column;}",
      ".scmt-replies{margin-left:48px;border-left:2px solid rgba(255,255,255,.06);padding-left:14px;display:flex;flex-direction:column;gap:6px;margin-top:6px;}",
      "body.shoug-light-mode .scmt-replies{border-left-color:rgba(22,17,31,.08);}",
      ".scmt-item--reply{background:rgba(255,255,255,.015);}",
      "body.shoug-light-mode .scmt-item--reply{background:rgba(22,17,31,.015);}",
      ".scmt-reply-to{font-size:.56rem;color:#4a4258;font-style:italic;}",
      /* reply button */
      ".scmt-actions{display:flex;align-items:center;margin-top:5px;}",
      ".scmt-reply-btn{background:transparent;border:none;font-family:'JetBrains Mono',monospace;font-size:.56rem;color:#4a4258;cursor:pointer;padding:0;letter-spacing:.08em;text-transform:uppercase;transition:color 120ms;}",
      ".scmt-reply-btn:hover{color:#b829ea;}",
      /* inline reply form */
      ".scmt-inline-form{margin-top:8px;margin-left:48px;display:none;flex-direction:row;gap:8px;align-items:flex-start;}",
      ".scmt-inline-form.open{display:flex;}",
      ".scmt-inline-input{flex:1;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);color:#f8f7fb;font-family:'Inter',sans-serif;font-size:.82rem;padding:8px 11px;outline:none;resize:vertical;transition:border-color 150ms;min-height:58px;line-height:1.5;box-sizing:border-box;}",
      ".scmt-inline-input:focus{border-color:rgba(184,41,234,.45);background:rgba(184,41,234,.02);}",
      ".scmt-inline-input::placeholder{color:#2e2840;}",
      ".scmt-inline-actions{display:flex;flex-direction:column;gap:6px;flex-shrink:0;}",
      ".scmt-inline-post{height:32px;padding:0 14px;background:#b829ea;color:#0a0514;border:none;font-family:'JetBrains Mono',monospace;font-size:.58rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:background 150ms;white-space:nowrap;}",
      ".scmt-inline-post:hover{background:#c940f5;}",
      ".scmt-inline-post:disabled{opacity:.45;cursor:not-allowed;}",
      ".scmt-inline-cancel{height:32px;padding:0 10px;background:transparent;border:1px solid rgba(255,255,255,.1);color:#4a4258;font-family:'JetBrains Mono',monospace;font-size:.58rem;cursor:pointer;text-transform:uppercase;letter-spacing:.06em;transition:border-color 150ms,color 150ms;}",
      ".scmt-inline-cancel:hover{border-color:rgba(255,255,255,.2);color:#8f8b9a;}",
      "body.shoug-light-mode .scmt-inline-input{color:#16111f;background:rgba(0,0,0,.02);border-color:rgba(0,0,0,.1);}",
      "body.shoug-light-mode .scmt-inline-input::placeholder{color:#b0a8c0;}",
      "body.shoug-light-mode .scmt-inline-cancel{border-color:rgba(0,0,0,.12);color:#8f8b9a;}",
      /* page icon buttons (bookmark + notes) */
      "#shoug-page-icons{position:fixed;bottom:74px;right:24px;z-index:9000;display:flex;gap:8px;}",
      ".shoug-icon-btn{width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:#0a0514;border:1px solid rgba(255,255,255,.12);box-shadow:0 4px 20px rgba(0,0,0,.4);cursor:pointer;transition:border-color 150ms,background 150ms,color 150ms;color:#8f8b9a;flex-shrink:0;}",
      ".shoug-icon-btn:hover{border-color:rgba(184,41,234,.5);background:rgba(184,41,234,.06);color:#b829ea;}",
      ".shoug-icon-btn.active{border-color:rgba(184,41,234,.6);background:rgba(184,41,234,.1);color:#b829ea;}",
      /* notes panel */
      "#shoug-notes-panel{position:fixed;bottom:122px;right:24px;z-index:9000;width:300px;background:#0a0514;border:1px solid rgba(184,41,234,.35);box-shadow:0 8px 32px rgba(0,0,0,.5);display:none;flex-direction:column;}",
      "#shoug-notes-panel.open{display:flex;}",
      "#shoug-notes-panel::before{content:'';position:absolute;top:0;left:0;width:32px;height:2px;background:#b829ea;}",
      ".np-hdr{padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:center;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:.52rem;color:#b829ea;letter-spacing:.18em;text-transform:uppercase;}",
      ".np-status{font-size:.48rem;color:#4a4258;letter-spacing:.04em;font-family:'JetBrains Mono',monospace;}",
      "#shoug-notes-ta{background:transparent;border:none;color:#f8f7fb;font-family:'Inter',sans-serif;font-size:.82rem;padding:12px 14px;resize:none;outline:none;min-height:130px;line-height:1.65;width:100%;box-sizing:border-box;}",
      "#shoug-notes-ta::placeholder{color:#2e2840;}",
      "body.shoug-light-mode #shoug-notes-panel{background:#fff;border-color:rgba(184,41,234,.3);}",
      "body.shoug-light-mode #shoug-notes-ta{color:#16111f;}",
      "body.shoug-light-mode .shoug-icon-btn{background:#fff;border-color:rgba(0,0,0,.12);}",
      /* theme toggle button */
      "#shoug-theme-toggle{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.02);color:#f8f7fb;cursor:pointer;transition:border-color 160ms,color 160ms,background 160ms;flex-shrink:0;}",
      "#shoug-theme-toggle:hover{color:#b829ea;border-color:rgba(184,41,234,.55);background:rgba(184,41,234,.08);}",
      "#shoug-theme-toggle svg{width:15px;height:15px;display:block;}",
      "body.shoug-light-mode #shoug-theme-toggle{border-color:rgba(0,0,0,.12);background:transparent;color:#16111f;}",
      /* app-section tab bar */
      "#shoug-app-nav{position:sticky;top:0;left:0;right:0;width:100%;max-width:100vw;height:58px;z-index:1000;margin:0;background:rgba(5,5,8,.96);border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:stretch;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;}",
      "#shoug-app-nav::-webkit-scrollbar{display:none;}",
      ".shoug-app-tab{display:flex;align-items:center;flex-shrink:0;padding:0 22px;font-family:'JetBrains Mono',monospace;font-size:.72rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#4a4258;text-decoration:none;border-bottom:2px solid transparent;transition:color 150ms,border-color 150ms;white-space:nowrap;}",
      ".shoug-app-tab:hover{color:#b829ea;}",
      ".shoug-app-tab.active{color:#b829ea;border-bottom-color:#b829ea;}",
      "body.shoug-light-mode #shoug-app-nav{background:rgba(255,255,255,.96);border-bottom-color:rgba(0,0,0,.08);}",
      "body.shoug-light-mode .shoug-app-tab.active{color:#b829ea;}",
      "#shoug-app-nav .shoug-app-signout{flex:0 0 auto;align-self:center;height:40px;margin-inline-end:8px;padding:0 14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.02);color:#a7a2b3;font-family:'JetBrains Mono',monospace;font-size:.68rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;cursor:pointer;}",
      "#shoug-app-nav .shoug-app-signout:hover{color:#ff2a4b;border-color:rgba(255,42,75,.55);background:rgba(255,42,75,.08);}",
      "body.shoug-light-mode #shoug-app-nav .shoug-app-signout{border-color:rgba(0,0,0,.12);background:transparent;color:#16111f;}",
      "body.shoug-light-mode #shoug-app-nav .shoug-app-signout:hover{color:#d11a3a;border-color:rgba(209,26,58,.5);}",
      "#shoug-app-nav #shoug-theme-toggle{width:40px;height:40px;align-self:center;}@media(max-width:480px){#shoug-app-nav{height:50px;}.shoug-app-tab{padding:0 14px;font-size:.66rem;}#shoug-theme-toggle{margin-right:14px;}}",
      "#shoug-app-nav .shoug-lang-btn{position:static!important;z-index:auto!important;flex:0 0 40px;margin-inline-end:8px;align-self:center;width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.02);color:#f8f7fb;font-family:'JetBrains Mono',monospace;font-size:.62rem;font-weight:900;letter-spacing:.08em;cursor:pointer;}",
      "#shoug-app-nav .shoug-lang-btn:hover{color:#b829ea;border-color:rgba(184,41,234,.55);background:rgba(184,41,234,.08);}",
      "body.shoug-light-mode #shoug-app-nav .shoug-lang-btn{border-color:rgba(0,0,0,.12);background:transparent;color:#16111f;}",
      /* forgot password / reset link */
      ".auth-forgot{background:transparent;border:none;color:#4a4258;font-family:'JetBrains Mono',monospace;font-size:.58rem;cursor:pointer;padding:0;text-align:left;letter-spacing:.04em;transition:color 120ms;}",
      ".auth-forgot:hover{color:#b829ea;}",
      ".auth-remember{display:flex;align-items:center;gap:8px;padding:4px 0;color:#a79db8;font-size:.68rem;cursor:pointer}",
      ".auth-remember input{width:15px;height:15px;margin:0;flex:none;accent-color:#b829ea;cursor:pointer}",
      "body.shoug-light-mode .auth-remember{color:#4a4258}",
      /* update-email mini modal */
      "#shoug-ue-modal{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.75);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;opacity:0;transition:opacity 150ms;}",
      "#shoug-ue-modal.open{opacity:1;display:flex;}",
      "#shoug-ue-box{width:min(380px,calc(100vw - 32px));background:#0a0514;border:1px solid rgba(184,41,234,.4);font-family:'JetBrains Mono',monospace;box-shadow:0 0 60px rgba(184,41,234,.15);}",
      "body.shoug-light-mode #shoug-ue-box{background:#fff;}",
      /* Blueprint credit bar */
      ".shoug-site-footer:has(#shoug-blueprint-bar){padding-bottom:18px;}",
      "#shoug-blueprint-bar{width:min(1440px,100%);margin:16px auto 0;padding:0;display:flex;align-items:center;justify-content:flex-end;border-top:0;font-family:'JetBrains Mono',monospace;font-size:.68rem;color:#9b92a8;letter-spacing:.12em;box-sizing:border-box;}",
      "#shoug-blueprint-bar a{color:#c940f5;text-decoration:none;font-weight:700;transition:color 120ms;}",
      "#shoug-blueprint-bar a:hover{color:#c940f5;}",
      "body.shoug-light-mode #shoug-blueprint-bar{color:#8f8b9a;}",
      "@media(max-width:760px){.shoug-site-footer:has(#shoug-blueprint-bar){padding-bottom:22px;}#shoug-blueprint-bar{justify-content:flex-start;margin-top:20px;font-size:.66rem;}}",
    ].join("");
    document.head.appendChild(el);
  }

  function injectBlueprintCredit() {
    if (document.getElementById("shoug-blueprint-bar")) return;
    var footer = document.querySelector(".shoug-site-footer");
    if (!footer) return;
    var bar = document.createElement("div");
    bar.id = "shoug-blueprint-bar";
    bar.innerHTML =
      'Made by&nbsp;<a href="https://blueprint.shoug-tech.com/" target="_blank" rel="noopener">Blueprint</a>';
    footer.appendChild(bar);
  }

  // ── Auth Modal ────────────────────────────────────────────────────────────

  var modal, emailInput, passInput, errorEl, submitEl, currentTab;

  function buildModal() {
    if (document.getElementById("shoug-auth-modal")) return;
    modal = document.createElement("div");
    modal.id = "shoug-auth-modal";
    modal.innerHTML = [
      '<div id="shoug-auth-box">',
      '  <div class="auth-head">',
      '    <div><div class="auth-tag">// IDENTITY PROTOCOL</div><div class="auth-title" id="auth-modal-title">Sign In</div></div>',
      '    <button class="auth-close" id="auth-close-btn">✕</button>',
      "  </div>",
      '  <div class="auth-tabs">',
      '    <button class="auth-tab active" data-tab="signin">Sign In</button>',
      '    <button class="auth-tab" data-tab="signup">Create Account</button>',
      "  </div>",
      '  <div class="auth-body">',
      '    <button class="auth-oauth" id="auth-google"><svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.482h4.844a4.14 4.14 0 0 1-1.797 2.715v2.258h2.909c1.702-1.567 2.684-3.874 2.684-6.614Z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.181l-2.909-2.258c-.806.54-1.835.859-3.047.859-2.344 0-4.328-1.585-5.037-3.714H.956v2.332A9 9 0 0 0 9 18Z"/><path fill="#FBBC05" d="M3.963 10.706A5.42 5.42 0 0 1 3.681 9c0-.592.102-1.167.282-1.706V4.962H.956A9 9 0 0 0 0 9c0 1.452.347 2.827.956 4.038l3.007-2.332Z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.507.454 3.441 1.346l2.581-2.581C13.463.892 11.426 0 9 0A9 9 0 0 0 .956 4.962l3.007 2.332C4.672 5.165 6.656 3.58 9 3.58Z"/></svg> Continue with Google</button>',
      '    <button class="auth-oauth" id="auth-github"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> Continue with GitHub</button>',
      '    <div class="auth-divider"><span>or</span></div>',
      '    <div class="auth-field"><label class="auth-label">Email</label><input class="auth-input" id="auth-email" type="email" placeholder="your@email.com" autocomplete="email"></div>',
      '    <div class="auth-field"><label class="auth-label">Password</label><input class="auth-input" id="auth-pass" type="password" placeholder="••••••••" autocomplete="current-password"></div>',
      '    <label class="auth-remember" id="auth-remember-row"><input type="checkbox" id="auth-remember"><span>Remember me on this device</span></label>',
      '    <button class="auth-forgot" id="auth-forgot">Forgot password?</button>',
      '    <div class="auth-error" id="auth-error"></div>',
      '    <button class="auth-submit" id="auth-submit">Sign In</button>',
      "  </div>",
      '  <div class="auth-body" id="auth-reset-body" style="display:none">',
      '    <div class="auth-field"><label class="auth-label">Your Email</label><input class="auth-input" id="auth-reset-email" type="email" placeholder="your@email.com" autocomplete="email"></div>',
      '    <div class="auth-error" id="auth-reset-error"></div>',
      '    <button class="auth-submit" id="auth-reset-submit">Send Reset Link</button>',
      '    <button class="auth-forgot" id="auth-reset-back" style="margin-top:4px">← Back to Sign In</button>',
      "  </div>",
      "</div>",
    ].join("");
    document.body.appendChild(modal);

    emailInput = document.getElementById("auth-email");
    passInput = document.getElementById("auth-pass");
    errorEl = document.getElementById("auth-error");
    submitEl = document.getElementById("auth-submit");
    currentTab = "signin";

    document
      .getElementById("auth-close-btn")
      .addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    passInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") doSubmit();
    });
    submitEl.addEventListener("click", doSubmit);
    document.getElementById("auth-google").addEventListener("click", doGoogle);
    document.getElementById("auth-github").addEventListener("click", doGithub);
    document
      .getElementById("auth-forgot")
      .addEventListener("click", showResetView);
    document
      .getElementById("auth-reset-back")
      .addEventListener("click", hideResetView);
    document
      .getElementById("auth-reset-submit")
      .addEventListener("click", doResetPassword);
    document
      .getElementById("auth-reset-email")
      .addEventListener("keydown", function (e) {
        if (e.key === "Enter") doResetPassword();
      });

    modal.querySelectorAll(".auth-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        currentTab = tab.dataset.tab;
        modal.querySelectorAll(".auth-tab").forEach(function (t) {
          t.classList.remove("active");
        });
        tab.classList.add("active");
        submitEl.textContent =
          currentTab === "signin" ? "Sign In" : "Create Account";
        errorEl.textContent = "";
        var forgotBtn = document.getElementById("auth-forgot");
        if (forgotBtn)
          forgotBtn.style.display = currentTab === "signin" ? "" : "none";
        hideResetView();
      });
    });
  }

  function showResetView() {
    var main = document.querySelector(
      "#shoug-auth-box .auth-body:not(#auth-reset-body)",
    );
    var reset = document.getElementById("auth-reset-body");
    var tabs = document.querySelector(".auth-tabs");
    if (main) main.style.display = "none";
    if (tabs) tabs.style.display = "none";
    if (reset) {
      reset.style.display = "flex";
      document.getElementById("auth-reset-email").focus();
    }
    document.getElementById("auth-modal-title").textContent = "Reset Password";
  }

  function hideResetView() {
    var main = document.querySelector(
      "#shoug-auth-box .auth-body:not(#auth-reset-body)",
    );
    var reset = document.getElementById("auth-reset-body");
    var tabs = document.querySelector(".auth-tabs");
    if (main) main.style.display = "";
    if (tabs) tabs.style.display = "";
    if (reset) {
      reset.style.display = "none";
      document.getElementById("auth-reset-error").textContent = "";
    }
    document.getElementById("auth-modal-title").textContent = "Sign In";
  }

  function doResetPassword() {
    var emailEl = document.getElementById("auth-reset-email");
    var errEl = document.getElementById("auth-reset-error");
    var btn = document.getElementById("auth-reset-submit");
    var email = emailEl ? emailEl.value.trim() : "";
    if (!email) {
      errEl.textContent = "Enter your email address.";
      return;
    }
    btn.disabled = true;
    btn.textContent = "Sending…";
    firebase
      .auth()
      .sendPasswordResetEmail(email)
      .then(function () {
        errEl.style.color = "#22c55e";
        errEl.textContent = "Reset link sent — check your inbox.";
        btn.textContent = "Sent ✓";
      })
      .catch(function (err) {
        errEl.style.color = "";
        errEl.textContent =
          authError(err.code) || "Could not send reset email.";
        btn.disabled = false;
        btn.textContent = "Send Reset Link";
      });
  }

  function openModal() {
    buildModal();
    // Signed-in visitors only use this box to link a provider, which starts no new session.
    document.getElementById("auth-remember-row").style.display =
      window.firebase && firebase.apps.length && firebase.auth().currentUser
        ? "none"
        : "";
    modal.style.display = "flex";
    requestAnimationFrame(function () {
      modal.classList.add("open");
    });
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      emailInput && emailInput.focus();
    }, 60);
  }
  window.__shougOpenAuthModal = openModal;
  window.addEventListener("shoug:open-auth", openModal);

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(function () {
      modal.style.display = "none";
    }, 150);
  }

  // ── Remember me / inactivity sign-out ─────────────────────────────────────
  // Sessions stay in Firebase's default local storage, so they work across
  // tabs. A device that isn't remembered is signed out when the browser closes
  // (a cookie with no expiry date is dropped then) and after 30 minutes with no
  // activity in any tab.
  var REMEMBER_KEY = "shoug-remember-device";
  var LAST_ACTIVE_KEY = "shoug-last-active";
  var SESSION_COOKIE = "shoug_browser_session";
  // Set at every sign-in since the closed-browser rule; sessions from before it
  // get one free browser session instead of being signed out on the spot.
  var SESSION_RULE_KEY = "shoug-session-rule";
  var IDLE_LIMIT_MS = 30 * 60 * 1000;
  var ACTIVITY_EVENTS = [
    "pointerdown",
    "mousemove",
    "keydown",
    "wheel",
    "touchstart",
    "scroll",
  ];
  var idleWatchOn = false;
  var lastActivityWrite = 0;

  function markBrowserSession() {
    document.cookie =
      SESSION_COOKIE +
      "=1; path=/; SameSite=Lax" +
      (location.protocol === "https:" ? "; Secure" : "");
  }

  function browserSessionOpen() {
    return document.cookie.split(/;\s*/).indexOf(SESSION_COOKIE + "=1") !== -1;
  }

  function saveRememberChoice() {
    if (firebase.auth().currentUser) return;
    var box = document.getElementById("auth-remember");
    try {
      if (box && box.checked) localStorage.setItem(REMEMBER_KEY, "1");
      else localStorage.removeItem(REMEMBER_KEY);
      // Clear the old session's clock so this sign-in isn't counted as idle.
      localStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
      localStorage.setItem(SESSION_RULE_KEY, "1");
    } catch (e) {}
    markBrowserSession();
  }

  function endSession(message) {
    firebase
      .auth()
      .signOut()
      .then(function () {
        if (!message) return;
        openModal();
        errorEl.textContent = message;
      });
  }

  // Returns true when this call signed the visitor out.
  function signOutIfIdle() {
    if (!firebase.auth().currentUser) return false;
    try {
      if (localStorage.getItem(REMEMBER_KEY) === "1") return false;
      if (!browserSessionOpen()) {
        if (localStorage.getItem(SESSION_RULE_KEY) === "1") {
          // The browser was closed since this device signed in.
          endSession("");
          return true;
        }
        localStorage.setItem(SESSION_RULE_KEY, "1");
        markBrowserSession();
      }
      var last = Number(localStorage.getItem(LAST_ACTIVE_KEY));
      if (!last) {
        localStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
        return false;
      }
      if (Date.now() - last < IDLE_LIMIT_MS) return false;
    } catch (e) {
      return false;
    }
    endSession("Signed out after 30 minutes of inactivity.");
    return true;
  }

  function noteActivity() {
    var now = Date.now();
    if (now - lastActivityWrite < 5000) return;
    lastActivityWrite = now;
    // Check first: the movement that wakes an idle tab must not reset its clock.
    if (!firebase.auth().currentUser || signOutIfIdle()) return;
    try {
      localStorage.setItem(LAST_ACTIVE_KEY, String(now));
    } catch (e) {}
  }

  function listenForActivity(target) {
    ACTIVITY_EVENTS.forEach(function (name) {
      target.addEventListener(name, noteActivity, {
        capture: true,
        passive: true,
      });
    });
  }

  // Course content runs in same-origin iframes, whose events never reach this
  // window. A cross-origin frame throws here and is skipped.
  function watchFrame(frame) {
    try {
      var win = frame.contentWindow;
      if (!win || win.__shougIdleWatched) return;
      win.__shougIdleWatched = true;
      listenForActivity(win);
    } catch (e) {}
  }

  function startIdleWatch() {
    if (idleWatchOn) return;
    idleWatchOn = true;
    listenForActivity(window);
    document.querySelectorAll("iframe").forEach(watchFrame);
    document.addEventListener(
      "load",
      function (e) {
        if (e.target && e.target.tagName === "IFRAME") watchFrame(e.target);
      },
      true,
    );
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) signOutIfIdle();
    });
    setInterval(signOutIfIdle, 30000);
  }

  function doSubmit() {
    var email = emailInput.value.trim();
    var pass = passInput.value;
    errorEl.textContent = "";
    if (!email || !pass) {
      errorEl.textContent = "Email and password required.";
      return;
    }
    saveRememberChoice();
    submitEl.disabled = true;
    submitEl.textContent = "Loading…";
    var currentUser = firebase.auth().currentUser;
    if (currentUser && currentTab === "signin") {
      var emailSignInCredential = firebase.auth.EmailAuthProvider.credential(
        email,
        pass,
      );
      currentUser
        .reauthenticateWithCredential(emailSignInCredential)
        .then(function (result) {
          return linkPendingCredential(result.user).then(closeModal);
        })
        .catch(function (err) {
          errorEl.textContent = authError(err.code);
          submitEl.disabled = false;
          submitEl.textContent = "Sign In";
        });
      return;
    }
    if (currentUser && currentTab === "signup") {
      var emailCredential = firebase.auth.EmailAuthProvider.credential(
        email,
        pass,
      );
      currentUser
        .linkWithCredential(emailCredential)
        .then(function () {
          return linkPendingCredential(currentUser).then(closeModal);
        })
        .catch(function (err) {
          errorEl.textContent = authError(err.code);
          submitEl.disabled = false;
          submitEl.textContent = "Create Account";
        });
      return;
    }
    var fn =
      currentTab === "signin"
        ? firebase.auth().signInWithEmailAndPassword(email, pass)
        : firebase.auth().createUserWithEmailAndPassword(email, pass);
    fn.then(function (result) {
      return linkPendingCredential(result.user).then(closeModal);
    }).catch(function (err) {
      if (err.code === "auth/account-exists-with-different-credential") {
        errorEl.textContent =
          "This email already uses " +
          providerLabel(err.credential && err.credential.providerId) +
          ". Sign in with that method, then try the other provider to link it.";
      } else {
        errorEl.textContent = authError(err.code);
      }
      submitEl.disabled = false;
      submitEl.textContent =
        currentTab === "signin" ? "Sign In" : "Create Account";
    });
  }

  var GITHUB_BTN_HTML =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> Continue with GitHub';
  var GOOGLE_BTN_HTML =
    '<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.482h4.844a4.14 4.14 0 0 1-1.797 2.715v2.258h2.909c1.702-1.567 2.684-3.874 2.684-6.614Z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.181l-2.909-2.258c-.806.54-1.835.859-3.047.859-2.344 0-4.328-1.585-5.037-3.714H.956v2.332A9 9 0 0 0 9 18Z"/><path fill="#FBBC05" d="M3.963 10.706A5.42 5.42 0 0 1 3.681 9c0-.592.102-1.167.282-1.706V4.962H.956A9 9 0 0 0 0 9c0 1.452.347 2.827.956 4.038l3.007-2.332Z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.507.454 3.441 1.346l2.581-2.581C13.463.892 11.426 0 9 0A9 9 0 0 0 .956 4.962l3.007 2.332C4.672 5.165 6.656 3.58 9 3.58Z"/></svg> Continue with Google';

  var pendingCredential = null;
  var pendingProviderName = "";

  function providerLabel(providerId) {
    return providerId === "google.com"
      ? "Google"
      : providerId === "github.com"
        ? "GitHub"
        : providerId === "password"
          ? "email and password"
          : "the original sign-in method";
  }

  function handleProviderError(err, btn, buttonHtml) {
    if (err.code === "auth/account-exists-with-different-credential") {
      pendingCredential = firebase.auth.AuthCredential.fromError(err);
      pendingProviderName =
        err.credential && err.credential.providerId
          ? providerLabel(err.credential.providerId)
          : "the selected provider";
      var email = err.email || "";
      if (email) emailInput.value = email;
      errorEl.textContent =
        "This email already uses another sign-in method. Sign in with " +
        "your existing method" +
        (email ? " for " + email : "") +
        ", then we’ll link " +
        pendingProviderName +
        " automatically.";
      passInput.focus();
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = buttonHtml;
      }
      return;
    }
    if (errorEl)
      errorEl.textContent =
        err.code === "auth/popup-closed-by-user"
          ? ""
          : err.message || "Sign-in failed.";
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = buttonHtml;
    }
  }

  function linkPendingCredential(user) {
    if (!pendingCredential) return Promise.resolve();
    var credential = pendingCredential;
    pendingCredential = null;
    return user
      .linkWithCredential(credential)
      .then(function () {
        errorEl.textContent = "";
      })
      .catch(function (err) {
        pendingCredential = credential;
        errorEl.textContent =
          err.code === "auth/credential-already-in-use"
            ? "That " +
              pendingProviderName +
              " account is already linked to another user."
            : err.message || "Could not link the sign-in method. Try again.";
        throw err;
      });
  }

  function handleRedirectResult(result) {
    if (!result || !result.user) return Promise.resolve();
    if (pendingCredential) {
      return linkPendingCredential(result.user).then(closeModal);
    }
    return Promise.resolve();
  }

  function doGoogle() {
    var btn = document.getElementById("auth-google");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Redirecting…";
    }
    saveRememberChoice();
    var provider = new firebase.auth.GoogleAuthProvider();
    var user = firebase.auth().currentUser;
    if (user) {
      user
        .linkWithPopup(provider)
        .then(closeModal)
        .catch(function (err) {
          handleProviderError(err, btn, GOOGLE_BTN_HTML);
        });
      return;
    }
    firebase
      .auth()
      .signInWithPopup(provider)
      .then(function (result) {
        return linkPendingCredential(result.user).then(closeModal);
      })
      .catch(function (err) {
        if (
          err.code === "auth/popup-blocked" ||
          err.code === "auth/operation-not-supported-in-this-environment" ||
          err.code === "auth/cancelled-popup-request"
        ) {
          firebase.auth().signInWithRedirect(provider);
          return;
        }
        handleProviderError(err, btn, GOOGLE_BTN_HTML);
      });
  }

  function doGithub() {
    var btn = document.getElementById("auth-github");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Redirecting…";
    }
    saveRememberChoice();
    var provider = new firebase.auth.GithubAuthProvider();
    var user = firebase.auth().currentUser;
    if (user) {
      user
        .linkWithPopup(provider)
        .then(closeModal)
        .catch(function (err) {
          handleProviderError(err, btn, GITHUB_BTN_HTML);
        });
      return;
    }
    firebase
      .auth()
      .signInWithPopup(provider)
      .then(function (result) {
        return linkPendingCredential(result.user).then(closeModal);
      })
      .catch(function (err) {
        // Popups are unreliable on iOS/iPad Safari and in-app browsers — fall back to a full redirect.
        if (
          err.code === "auth/popup-blocked" ||
          err.code === "auth/operation-not-supported-in-this-environment" ||
          err.code === "auth/cancelled-popup-request"
        ) {
          firebase.auth().signInWithRedirect(provider);
          return;
        }
        handleProviderError(err, btn, GITHUB_BTN_HTML);
      });
  }

  function authError(code) {
    return (
      {
        "auth/user-not-found": "No account with that email.",
        "auth/wrong-password": "Incorrect password.",
        "auth/invalid-credential": "Invalid email or password.",
        "auth/email-already-in-use": "Email already in use.",
        "auth/weak-password": "Password must be 6+ characters.",
        "auth/invalid-email": "Invalid email address.",
        "auth/too-many-requests": "Too many attempts — try again later.",
        "auth/requires-recent-login": "Re-enter your password to confirm.",
      }[code] || "Something went wrong. Try again."
    );
  }

  // ── Update Email Modal ────────────────────────────────────────────────────

  function openUpdateEmailModal(user) {
    var existing = document.getElementById("shoug-ue-modal");
    if (existing) existing.remove();

    var m = document.createElement("div");
    m.id = "shoug-ue-modal";
    m.innerHTML = [
      '<div id="shoug-ue-box">',
      '  <div class="auth-head">',
      '    <div><div class="auth-tag">// ACCOUNT SETTINGS</div><div class="auth-title">Update Email</div></div>',
      '    <button class="auth-close" id="ue-close">✕</button>',
      "  </div>",
      '  <div class="auth-body">',
      '    <div class="auth-field"><label class="auth-label">New Email Address</label><input class="auth-input" id="ue-new-email" type="email" placeholder="new@email.com" autocomplete="email"></div>',
      '    <div class="auth-field"><label class="auth-label">Current Password</label><input class="auth-input" id="ue-pass" type="password" placeholder="••••••••" autocomplete="current-password"></div>',
      '    <div class="auth-error" id="ue-error"></div>',
      '    <button class="auth-submit" id="ue-submit">Update Email</button>',
      "  </div>",
      "</div>",
    ].join("");
    document.body.appendChild(m);

    var closeUe = function () {
      m.classList.remove("open");
      document.body.style.overflow = "";
      setTimeout(function () {
        m.remove();
      }, 150);
    };
    document.getElementById("ue-close").addEventListener("click", closeUe);
    m.addEventListener("click", function (e) {
      if (e.target === m) closeUe();
    });

    var newEmailEl = document.getElementById("ue-new-email");
    var passEl = document.getElementById("ue-pass");
    var errEl = document.getElementById("ue-error");
    var btn = document.getElementById("ue-submit");

    function doUpdateEmail() {
      var newEmail = newEmailEl.value.trim();
      var pass = passEl.value;
      errEl.style.color = "";
      errEl.textContent = "";
      if (!newEmail || !pass) {
        errEl.textContent = "Fill in both fields.";
        return;
      }
      btn.disabled = true;
      btn.textContent = "Updating…";
      var cred = firebase.auth.EmailAuthProvider.credential(user.email, pass);
      user
        .reauthenticateWithCredential(cred)
        .then(function () {
          return user.updateEmail(newEmail);
        })
        .then(function () {
          errEl.style.color = "#22c55e";
          errEl.textContent = "Email updated successfully.";
          btn.textContent = "Done ✓";
          var emailEl = document.getElementById("shoug-drop-email");
          if (emailEl) emailEl.textContent = newEmail;
        })
        .catch(function (err) {
          errEl.textContent = authError(err.code);
          btn.disabled = false;
          btn.textContent = "Update Email";
        });
    }

    btn.addEventListener("click", doUpdateEmail);
    passEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter") doUpdateEmail();
    });

    m.style.display = "flex";
    requestAnimationFrame(function () {
      m.classList.add("open");
    });
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      newEmailEl && newEmailEl.focus();
    }, 60);
  }

  // ── Notifications ─────────────────────────────────────────────────────────

  var _notifUnsub = null;

  function timeAgo(date) {
    var s = Math.floor((Date.now() - date.getTime()) / 1000);
    if (s < 60) return "just now";
    var m = Math.floor(s / 60);
    if (m < 60) return m + "m ago";
    var h = Math.floor(m / 60);
    if (h < 24) return h + "h ago";
    var d = Math.floor(h / 24);
    return d + "d ago";
  }

  function writeNotif(toUid, data) {
    if (!toUid || !data) return;
    firebase
      .firestore()
      .collection("notifications")
      .doc(toUid)
      .collection("items")
      .add(
        Object.assign(
          {
            read: false,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          },
          data,
        ),
      )
      .catch(function () {});
  }

  // Friends and bookings (/community/friends/, friends.js).
  var NOTIF_TEXT = {
    "friend-request": " wants to be your friend",
    "friend-accept": " accepted your friend request",
    "booking-request": " asked to book your free time",
    "booking-update": " answered your booking",
    kudos: " sent you encouragement",
    duel: " challenged you to a quiz duel",
    "duel-done": " finished your quiz duel",
    ask: " asked you a question",
    "ask-reply": " replied to your question",
    folder: " shared a folder with you",
  };

  function renderNotifDropdown(docs) {
    var list = document.getElementById("shoug-notif-list");
    if (!list) return;
    var clear = document.getElementById("shoug-notif-clear");
    if (clear) {
      clear.hidden = !docs || !docs.length;
      clear.textContent = curNavLang() === "ar" ? "مسح الكل" : "Clear all";
    }
    if (!docs || !docs.length) {
      list.innerHTML =
        '<div class="shoug-notif-empty">No new notifications</div>';
      return;
    }
    list.innerHTML = docs
      .map(function (d) {
        var n = d.data();
        var when = n.createdAt ? timeAgo(n.createdAt.toDate()) : "";
        // Only on-site paths: a stored "javascript:" link must never become an href.
        var safeUrl =
          typeof n.pageUrl === "string" && /^\/(?!\/)/.test(n.pageUrl)
            ? n.pageUrl
            : "/";
        var pageLabel = n.pageUrl
          ? safeUrl
              .replace(/^\/|\/$/g, "")
              .split("/")
              .pop() || "page"
          : "page";
        return (
          '<a class="shoug-notif-item unread" href="' +
          escHtml(safeUrl) +
          '">' +
          '<span class="shoug-notif-text"><strong>' +
          escHtml(n.fromDisplayName || n.fromUsername || "Someone") +
          "</strong>" +
          (NOTIF_TEXT[n.type] ||
            " replied to your comment" +
              (pageLabel
                ? " on <strong>" + escHtml(pageLabel) + "</strong>"
                : "")) +
          "</span>" +
          (n.commentPreview
            ? '<span class="shoug-notif-preview">"' +
              escHtml(n.commentPreview) +
              '"</span>'
            : "") +
          '<span class="shoug-notif-time">' +
          when +
          "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function startNotifListener(user) {
    if (_notifUnsub) {
      _notifUnsub();
      _notifUnsub = null;
    }
    _notifUnsub = firebase
      .firestore()
      .collection("notifications")
      .doc(user.uid)
      .collection("items")
      .where("read", "==", false)
      .limit(20)
      .onSnapshot(
        function (snap) {
          var count = snap.size;
          // Sorted here: ordering by createdAt in the query would need a
          // composite index that the project doesn't have.
          var docs = snap.docs.slice().sort(function (a, b) {
            var ta = a.data().createdAt,
              tb = b.data().createdAt;
            return (
              (tb ? tb.toMillis() : Date.now()) -
              (ta ? ta.toMillis() : Date.now())
            );
          });
          var badge = document.getElementById("shoug-notif-badge");
          if (badge) {
            badge.textContent = count > 9 ? "9+" : String(count);
            badge.style.display = count > 0 ? "flex" : "none";
          }
          // Don't wipe the visible list while the dropdown is open (happens right after
          // markNotifsRead fires). The list will clear naturally the next time it opens.
          var dropdownOpen = document.body.classList.contains("profile-open");
          if (!dropdownOpen || count > 0) {
            renderNotifDropdown(docs);
          }
        },
        function () {},
      );
  }

  // The "Clear all" button. If the save fails, Firestore rolls the change back
  // and the listener above puts the notifications back in the list.
  function clearNotifs(user) {
    renderNotifDropdown([]);
    var badge = document.getElementById("shoug-notif-badge");
    if (badge) badge.style.display = "none";
    markNotifsRead(user, true);
  }

  // Closing the menu marks the 20 notifications it showed; `all` marks every one
  // (400 at a time: a batch holds at most 500 writes).
  function markNotifsRead(user, all) {
    var max = all ? 400 : 20;
    firebase
      .firestore()
      .collection("notifications")
      .doc(user.uid)
      .collection("items")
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
          if (all && snap.size === max) markNotifsRead(user, true);
        });
      })
      .catch(function () {});
  }

  // ── Exam reminders ────────────────────────────────────────────────────────

  var _examReminderUid = null;
  var _examToastTimer = null;
  var _examToastEndsAt = 0;
  var CALENDAR_REMINDER_PREF = "shoug-calendar-reminders-enabled:";

  function calendarRemindersEnabled(user) {
    if (!user) return false;
    try {
      return localStorage.getItem(CALENDAR_REMINDER_PREF + user.uid) !== "0";
    } catch (e) {
      return true;
    }
  }
  var EXAM_TYPE_LABELS = {
    quiz: "QUIZ",
    midterm: "MIDTERM",
    final: "FINAL",
    assignment: "ASSIGNMENT",
    project: "PROJECT",
  };

  function daysUntilExam(dateStr) {
    var now = new Date();
    now.setHours(0, 0, 0, 0);
    var then = new Date(dateStr);
    if (isNaN(then.getTime())) return null;
    then.setHours(0, 0, 0, 0);
    return Math.round((then - now) / 86400000);
  }

  function clockMinutes(value) {
    var match = /^(\d{1,2}):(\d{2})/.exec(value || "");
    return match ? Number(match[1]) * 60 + Number(match[2]) : null;
  }

  // When a timed item is over, in ms. An item with only a start runs an hour,
  // as on the calendar. Null means no time was set, so it lasts the whole day.
  function reminderEndsAt(dateStr, start, end) {
    var day = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr || "");
    var from = clockMinutes(start);
    var to = clockMinutes(end);
    if (!day || (from === null && to === null)) return null;
    if (to === null) to = from + 60;
    else if (from !== null) to = Math.max(from + 1, to);
    return new Date(+day[1], +day[2] - 1, +day[3], 0, to).getTime();
  }

  function examTypeLabel(type) {
    type = String(type || "exam").toLowerCase();
    return EXAM_TYPE_LABELS[type] || type.toUpperCase();
  }

  function examDateLabel(dateStr) {
    var date = new Date(dateStr);
    if (isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }

  function examWhenLabel(days) {
    if (days === 0) return "TODAY";
    if (days === 1) return "TOMORROW";
    return "IN " + days + " DAYS";
  }

  function removeExamToast() {
    clearTimeout(_examToastTimer);
    _examToastEndsAt = 0;
    var toast = document.getElementById("shoug-exam-toast");
    if (!toast) return;
    toast.classList.remove("open");
    setTimeout(function () {
      if (toast && toast.parentNode) toast.parentNode.removeChild(toast);
    }, 180);
  }

  function showExamToast(user, exam) {
    if (!user || !exam) return;
    var days = daysUntilExam(exam.date);
    if (days === null || days < 0 || days > 7) return;

    var reminderKind =
      exam.reminderKind === "assignment" ? "assignment" : "exam";
    var storageKey =
      "shoug-" +
      reminderKind +
      "-toast:" +
      user.uid +
      ":" +
      exam.id +
      ":d" +
      days;
    try {
      if (localStorage.getItem(storageKey) === "dismissed") return;
    } catch (e) {}

    removeExamToast();

    var toast = document.createElement("div");
    toast.id = "shoug-exam-toast";
    toast.className =
      reminderKind === "assignment"
        ? "assignment"
        : days <= 1
          ? "urgent"
          : days <= 3
            ? "warn"
            : "notice";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = [
      '<div class="shoug-exam-toast-main">',
      '  <span class="shoug-exam-toast-icon">' +
        (reminderKind === "assignment" ? "DUE" : "EXAM") +
        "</span>",
      '  <div class="shoug-exam-toast-text">',
      '    <div class="shoug-exam-toast-title">' +
        escHtml(
          reminderKind === "assignment"
            ? exam.title || exam.workType || "Due work"
            : (exam.course || "Exam") + " " + examTypeLabel(exam.type),
        ) +
        "</div>",
      '    <div class="shoug-exam-toast-meta">' +
        escHtml(examDateLabel(exam.date)) +
        "</div>",
      "  </div>",
      "</div>",
      '<div class="shoug-exam-toast-when">' +
        escHtml(examWhenLabel(days)) +
        "</div>",
      '<button type="button" class="shoug-exam-toast-close" aria-label="Dismiss exam reminder">&times;</button>',
    ].join("");

    document.body.appendChild(toast);
    var close = toast.querySelector(".shoug-exam-toast-close");
    if (close) {
      close.addEventListener("click", function () {
        try {
          localStorage.setItem(storageKey, "dismissed");
        } catch (e) {}
        removeExamToast();
      });
    }
    requestAnimationFrame(function () {
      toast.classList.add("open");
    });
    if (exam.endsAt) {
      _examToastEndsAt = exam.endsAt;
      _examToastTimer = setTimeout(
        refreshExamReminder,
        Math.max(0, exam.endsAt - Date.now()),
      );
    }
  }

  function refreshExamReminder() {
    removeExamToast();
    _examReminderUid = null;
    try {
      var user = firebase.auth().currentUser;
      if (user) startExamReminder(user);
    } catch (e) {}
  }

  // Timers pause while a phone sleeps, so check again on return.
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && _examToastEndsAt && Date.now() >= _examToastEndsAt)
      refreshExamReminder();
  });

  function maybeFireBrowserExamNotification(user, exam) {
    if (
      !user ||
      !calendarRemindersEnabled(user) ||
      !exam ||
      !("Notification" in window) ||
      Notification.permission !== "granted"
    )
      return;
    var days = daysUntilExam(exam.date);
    var reminderKind =
      exam.reminderKind === "assignment" ? "assignment" : "exam";
    var allowedDays =
      reminderKind === "assignment" && Array.isArray(exam.reminderDays)
        ? exam.reminderDays
        : [7, 3, 1, 0];
    if (allowedDays.indexOf(days) === -1) return;
    var key = reminderKind + "-notif-" + user.uid + "-" + exam.id + "-d" + days;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch (e) {}
    var title =
      reminderKind === "assignment"
        ? exam.title || exam.workType || "Due work"
        : exam.course || "Exam";
    new Notification(
      (reminderKind === "assignment"
        ? (exam.workType || "Assignment") + " Due - "
        : "Exam Reminder - ") + title,
      {
        body:
          (reminderKind === "assignment"
            ? title
            : title + " " + examTypeLabel(exam.type)) +
          " is due " +
          examWhenLabel(days).toLowerCase() +
          " (" +
          examDateLabel(exam.date) +
          ")",
        icon: "/assets/shoug-favicon-v3.png",
        badge: "/assets/shoug-favicon-v3.png",
        tag: key,
      },
    );
  }

  function startExamReminder(user) {
    if (
      !user ||
      !calendarRemindersEnabled(user) ||
      _examReminderUid === user.uid
    )
      return;
    _examReminderUid = user.uid;

    loadPrivateRecord(user.uid)
      .then(function (doc) {
        if (!doc.exists || _examReminderUid !== user.uid) return;
        var data = doc.data();
        var examsMap = data.exams || {};
        var upcoming = Object.keys(examsMap).map(function (id) {
          var e = examsMap[id] || {};
          var days = daysUntilExam(e.date);
          return {
            id: id,
            course: e.course,
            type: e.type,
            date: e.date,
            days: days,
            endsAt: reminderEndsAt(e.date, e.start, e.end),
            reminderKind: "exam",
          };
        });
        (Array.isArray(data.calendarEvents) ? data.calendarEvents : []).forEach(
          function (item) {
            if (
              !item ||
              (item.kind !== "assignment" &&
                item.kind !== "project" &&
                item.kind !== "presentation") ||
              item.submitted ||
              item.remindersEnabled === false
            )
              return;
            var dueDate = item.endDate || item.date;
            upcoming.push({
              id: item.id,
              title: item.title,
              date: dueDate,
              days: daysUntilExam(dueDate),
              // Only a presentation is an event; other work is due at its end.
              endsAt: reminderEndsAt(
                dueDate,
                item.kind === "presentation" ? item.start : "",
                item.end,
              ),
              reminderKind: "assignment",
              workType:
                item.kind === "presentation"
                  ? "Presentation"
                  : item.kind === "project"
                    ? "Project"
                    : "Assignment",
              reminderDays: Array.isArray(item.reminderDays)
                ? item.reminderDays
                : [7, 3, 1, 0],
            });
          },
        );
        upcoming = upcoming
          .filter(function (e) {
            if (e.days === null || e.days < 0 || e.days > 7) return false;
            if (e.endsAt && e.endsAt <= Date.now()) return false;
            return (
              e.reminderKind !== "assignment" ||
              !Array.isArray(e.reminderDays) ||
              e.reminderDays.indexOf(e.days) > -1
            );
          })
          .sort(function (a, b) {
            return (
              a.days - b.days || (a.reminderKind === "assignment" ? -1 : 1)
            );
          });

        if (!upcoming.length) return;
        showExamToast(user, upcoming[0]);
        maybeFireBrowserExamNotification(user, upcoming[0]);
      })
      .catch(function () {});
  }

  function stopExamReminder() {
    _examReminderUid = null;
    removeExamToast();
  }

  document.addEventListener("shoug:calendar-reminders-changed", function () {
    removeExamToast();
    _examReminderUid = null;
    try {
      var user = firebase.auth().currentUser;
      if (user) startExamReminder(user);
    } catch (e) {}
  });

  window.addEventListener("storage", function (event) {
    if (!event.key || event.key.indexOf(CALENDAR_REMINDER_PREF) !== 0) return;
    removeExamToast();
    _examReminderUid = null;
    try {
      var user = firebase.auth().currentUser;
      if (user) startExamReminder(user);
    } catch (e) {}
  });

  // ── Header button ─────────────────────────────────────────────────────────

  // Page zoom from styles/site-shell.css (large screens). getBoundingClientRect and
  // pointer coordinates are zoomed; CSS px set on elements are not.
  function pageZoom() {
    return parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  }

  function keepUserDropdownInViewport(btn) {
    if (!btn || !document.body.classList.contains("profile-open")) return;
    var dropdown = btn.querySelector(".shoug-user-dropdown");
    if (!dropdown) return;
    dropdown.style.transform = "";
    var rect = dropdown.getBoundingClientRect();
    var pad = 14;
    var shift = 0;
    if (rect.left < pad) shift = pad - rect.left;
    if (rect.right > window.innerWidth - pad)
      shift = window.innerWidth - pad - rect.right;
    if (shift)
      dropdown.style.transform = "translateX(" + shift / pageZoom() + "px)";
  }

  function setHeaderButton(user) {
    var old = document.getElementById("shoug-fb-user");
    var actions = document.querySelector(".shoug-header-actions");
    if (!actions) return;
    if (old) old.remove();

    if (user === "pending") {
      // Auth hasn't resolved yet, but the last session was signed in — show a
      // dim placeholder avatar instead of "Sign In" to avoid a false logout flash.
      var pending = document.createElement("div");
      pending.id = "shoug-fb-user";
      pending.className = "shoug-user-btn";
      pending.style.opacity = "0.5";
      pending.style.pointerEvents = "none";
      pending.innerHTML = "<span>&#8230;</span>";
      actions.insertBefore(pending, actions.firstChild);
      return;
    }

    var el = document.createElement(user ? "div" : "button");
    el.id = "shoug-fb-user";

    if (!user) {
      el.className = "shoug-auth-btn";
      el.textContent = "Sign In";
      el.addEventListener("click", openModal);
    } else {
      el.className = "shoug-user-btn";
      el.style.position = "relative";
      el.innerHTML = [
        '<span id="shoug-user-avatar">' +
          escHtml((user.email || "U")[0].toUpperCase()) +
          "</span>",
        '<span class="shoug-notif-badge" id="shoug-notif-badge" style="display:none"></span>',
        '<div class="shoug-user-dropdown">',
        '  <div class="shoug-notif-section" id="shoug-notif-section">',
        '    <div class="shoug-notif-head"><div class="shoug-notif-hdr">// Notifications</div>',
        '    <button type="button" id="shoug-notif-clear" hidden></button></div>',
        '    <div id="shoug-notif-list"><div class="shoug-notif-empty">No new notifications</div></div>',
        "  </div>",
        '  <div class="shoug-drop-email" id="shoug-drop-email">' +
          escHtml(user.email || "") +
          "</div>",
        // Same pages and order as the tabs in account-nav.js: keep in sync.
        '  <a class="shoug-drop-link" href="/community/profile/?u=' +
          encodeURIComponent(user.uid) +
          '">My Profile</a>',
        '  <a class="shoug-drop-link shoug-drop-group" href="' +
          planGridHref() +
          '">My Plan</a>',
        '  <a class="shoug-drop-link" href="/academics/schedule-planner/">Schedule Planner</a>',
        '  <a class="shoug-drop-link" href="/account/calendar/">Calendar</a>',
        '  <a class="shoug-drop-link shoug-drop-group" href="/account/">My Progress</a>',
        '  <a class="shoug-drop-link" href="/account/transcript/">My Transcript</a>',
        '  <a class="shoug-drop-link" href="/account/analytics/">Study Analytics</a>',
        '  <a class="shoug-drop-link shoug-drop-group" href="/community/">Community</a>',
        '  <a class="shoug-drop-link" href="/community/friends/">Friends</a>',
        '  <a class="shoug-drop-link shoug-drop-group" href="/bookmarks/">Bookmarks</a>',
        '  <button class="shoug-drop-link red" id="shoug-signout">Sign Out</button>',
        "</div>",
      ].join("");
      actions.insertBefore(el, actions.firstChild);
      // The menu reflects the trusted configuration; Firestore still enforces authorization.
      firebase
        .firestore()
        .collection("courseCommerce")
        .doc("ethics")
        .get()
        .then(function (snapshot) {
          if (
            !el.isConnected ||
            firebase.auth().currentUser?.uid !== user.uid ||
            snapshot.data()?.adminUid !== user.uid
          )
            return;
          var link = document.createElement("a");
          link.className = "shoug-drop-link";
          link.href = "/admin/transfers/";
          link.textContent = "Manage course payments";
          el.querySelector("#shoug-signout").before(link);
          var stats = document.createElement("a");
          stats.className = "shoug-drop-link";
          stats.href = "/admin/analytics/";
          stats.textContent = "Site analytics";
          el.querySelector("#shoug-signout").before(stats);
        })
        .catch(function () {});

      // Open/close itself is handled by mobile-navigation.js — same
      // body-class mechanism as the MENU and Dir toggles, so all three
      // overlays stay mutually exclusive and behave consistently. We just
      // react to the resulting event for viewport clamping and marking
      // notifications read on close.
      document.addEventListener("shoug:profile-toggle", function (e) {
        if (e.detail.open) {
          keepUserDropdownInViewport(el);
        } else {
          markNotifsRead(user);
        }
      });
      window.addEventListener("resize", function () {
        keepUserDropdownInViewport(el);
      });
      el.querySelector("#shoug-signout").addEventListener(
        "click",
        function (e) {
          e.stopPropagation();
          firebase.auth().signOut();
        },
      );
      el.querySelector("#shoug-notif-clear").addEventListener(
        "click",
        function () {
          clearNotifs(user);
        },
      );
      startNotifListener(user);

      firebase
        .firestore()
        .collection("users")
        .doc(user.uid)
        .get()
        .then(function (doc) {
          if (!doc.exists) return;
          var url = avatarUrl(doc.data().avatarPreset);
          if (!url) return;
          var av = el.querySelector("#shoug-user-avatar");
          if (av)
            av.outerHTML =
              '<img id="shoug-user-avatar" class="shoug-user-avatar-img" src="' +
              url +
              '" alt="">';
        })
        .catch(function () {});

      return;
    }

    actions.insertBefore(el, actions.firstChild);
  }

  // ── Progress bar ──────────────────────────────────────────────────────────

  var completeBtn = null;

  function pageDoc(user) {
    var slug = pageSlug();
    return firebase
      .firestore()
      .collection("userProgress")
      .doc(user.uid)
      .collection("pages")
      .doc(slug);
  }

  // Account-wide write-through cache: every page's completed/bookmarked state
  // lives in one localStorage blob per uid, so even a page visited for the
  // first time this session can render its real state immediately instead of
  // flashing "not done"/"not bookmarked" until the Firestore read resolves.
  var ACCOUNT_CACHE_TTL_MS = 10 * 60 * 1000;

  function accountCacheKey(uid) {
    return "shoug-progress-" + uid;
  }
  function readAccountCache(uid) {
    try {
      return (
        JSON.parse(localStorage.getItem(accountCacheKey(uid))) || {
          pages: {},
          syncedAt: 0,
        }
      );
    } catch (e) {
      return { pages: {}, syncedAt: 0 };
    }
  }
  function writeAccountCache(uid, cache) {
    try {
      localStorage.setItem(accountCacheKey(uid), JSON.stringify(cache));
    } catch (e) {}
  }
  function readPageCache(uid) {
    return readAccountCache(uid).pages[pageSlug()] || {};
  }
  function writePageCache(uid, patch) {
    var cache = readAccountCache(uid);
    var slug = pageSlug();
    cache.pages[slug] = Object.assign({}, cache.pages[slug], patch);
    writeAccountCache(uid, cache);
  }

  // Pulls every page's completed/bookmarked state in one query and refreshes
  // the account-wide cache, throttled so it doesn't re-fetch on every single
  // page load. Runs in the background — never blocks the current page.
  function syncAccountCache(user) {
    var cache = readAccountCache(user.uid);
    if (Date.now() - (cache.syncedAt || 0) < ACCOUNT_CACHE_TTL_MS) return;
    firebase
      .firestore()
      .collection("userProgress")
      .doc(user.uid)
      .collection("pages")
      .get()
      .then(function (snap) {
        var pages = {};
        snap.forEach(function (doc) {
          var d = doc.data();
          pages[doc.id] = {
            completed: !!d.completed,
            bookmarked: !!d.bookmarked,
          };
        });
        writeAccountCache(user.uid, { pages: pages, syncedAt: Date.now() });
      })
      .catch(function () {});
  }

  function injectCompleteBtn(user) {
    if (!isContentPage()) return;
    if (window.location.pathname.indexOf("/academics/") !== 0) return;
    if (document.getElementById("shoug-complete-btn")) return;

    completeBtn = document.createElement("div");
    completeBtn.id = "shoug-complete-btn";
    completeBtn.innerHTML = [
      '<div class="complete-check" id="complete-icon"></div>',
      '<span class="complete-label" id="complete-label">Mark as complete</span>',
    ].join("");
    document.body.appendChild(completeBtn);

    if (readPageCache(user.uid).completed) setDone(true);
    pageDoc(user)
      .get()
      .then(function (doc) {
        var completed = doc.exists && !!doc.data().completed;
        setDone(completed);
        writePageCache(user.uid, { completed: completed });
      });

    completeBtn.addEventListener("click", function () {
      var isDone = completeBtn.classList.contains("done");
      var next = !isDone;
      setDone(next);
      writePageCache(user.uid, { completed: next });
      var path = progressUrl();
      var data = {
        url: path,
        title: pageTitle(),
        section: path.split("/")[1] || "home",
        completed: next,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      };
      if (next)
        data.completedAt = firebase.firestore.FieldValue.serverTimestamp();
      var saved = pageDoc(user).set(data, { merge: true });
      // friends-widget.js posts this to the friends feed when that's opted in.
      if (next)
        window.dispatchEvent(
          new CustomEvent("shoug:page-completed", {
            detail: { url: path, title: pageTitle() },
          }),
        );

      // Recount totalCompleted and coursesActive from userProgress after the
      // write. Both are on the public profile (the community leaderboard ranks
      // by totalCompleted). An increment drifted whenever the button showed a
      // stale state (a second tab, another device, the cache before the read
      // resolved); a recount corrects any earlier drift on the next toggle.
      saved
        .then(function () {
          return firebase
            .firestore()
            .collection("userProgress")
            .doc(user.uid)
            .collection("pages")
            .where("completed", "==", true)
            .get();
        })
        .then(function (snap) {
          var seen = {};
          // Pages finished this week (Sunday to Saturday) for the friends
          // leaderboard; it starts again at zero each Sunday.
          var week = new Date();
          week.setHours(0, 0, 0, 0);
          week.setDate(week.getDate() - week.getDay());
          var weekCompleted = 0;
          snap.forEach(function (doc) {
            var at = doc.data().completedAt;
            if (at && at.toDate && at.toDate() >= week) weekCompleted++;
            var url = (doc.data().url || "")
              .replace(/^\/+/, "")
              .replace(/other-courses(\/|%2F)/gi, "humanities$1")
              .replace(/humanities(\/|%2F)stat101/gi, "math$1stat101")
              .replace(/humanities(\/|%2F)econ101/gi, "business$1econ101"); // moved 2026-07-30
            var parts = url.split("/").filter(Boolean);
            if (parts.length >= 3)
              seen[parts[0] + "/" + parts[1] + "/" + parts[2]] = true;
          });
          return firebase
            .firestore()
            .collection("users")
            .doc(user.uid)
            .set(
              {
                totalCompleted: snap.size,
                coursesActive: Object.keys(seen).length,
                weekCompleted: weekCompleted,
                weekKey:
                  week.getFullYear() +
                  "-" +
                  String(week.getMonth() + 1).padStart(2, "0") +
                  "-" +
                  String(week.getDate()).padStart(2, "0"),
              },
              { merge: true },
            );
        })
        .catch(function (error) {
          console.error("Progress count sync failed", error);
        });
    });
  }

  function setDone(done) {
    if (!completeBtn) return;
    completeBtn.classList.toggle("done", done);
    document.getElementById("complete-icon").innerHTML = done
      ? '<svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5l3 3 5-5" stroke="#22c55e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : "";
    document.getElementById("complete-label").textContent = done
      ? "Completed"
      : "Mark as complete";
  }

  function removeCompleteBtn() {
    if (completeBtn) {
      completeBtn.remove();
      completeBtn = null;
    }
    var el = document.getElementById("shoug-complete-btn");
    if (el) el.remove();
  }

  // ── Page Comment Section ──────────────────────────────────────────────────

  var _cmtUnsub = null;
  var _cmtProfile = null;

  function removeCommentSection() {
    if (_cmtUnsub) {
      _cmtUnsub();
      _cmtUnsub = null;
    }
    var el = document.getElementById("shoug-page-comments");
    if (el) el.remove();
    _cmtProfile = null;
  }

  function injectCommentSection(user) {
    if (!isContentPage()) return;
    if (document.getElementById("shoug-page-comments")) return;
    firebase
      .firestore()
      .collection("users")
      .doc(user.uid)
      .get()
      .catch(function () {
        return {
          exists: false,
          data: function () {
            return null;
          },
        };
      })
      .then(function (doc) {
        _cmtProfile = doc.exists ? doc.data() : null;
        buildCommentSection(user);
      });
  }

  function buildCommentSection(user) {
    if (document.getElementById("shoug-page-comments")) return;
    var slug = pageSlug();
    var p = _cmtProfile;
    var hasProfile = p && p.username;
    var c = hasProfile
      ? /^#[0-9a-fA-F]{3,8}$/.test(p.avatarColor)
        ? p.avatarColor
        : "#b829ea"
      : "#b829ea";
    var init = hasProfile
      ? escHtml((p.displayName || p.username || "?")[0].toUpperCase())
      : "?";

    var formHtml = hasProfile
      ? '<div class="scmt-form">' +
        '<span class="scmt-form-label">Leave a comment</span>' +
        '<div class="scmt-form-row">' +
        avatarBlock("scmt-av", p.avatarPreset, c, init) +
        '<textarea class="scmt-input" id="scmt-input" placeholder="Share your thoughts, ask a question, or help a classmate…" rows="3" maxlength="1000"></textarea>' +
        "</div>" +
        '<div class="scmt-form-foot">' +
        '<span class="scmt-as">Posting as <strong style="color:' +
        c +
        '">@' +
        escHtml(p.username) +
        "</strong> &nbsp;·&nbsp; Ctrl+Enter to post</span>" +
        '<button class="scmt-post" id="scmt-post">Post Comment</button>' +
        "</div>" +
        "</div>"
      : '<div class="scmt-noprofile">Set up a <a href="/account/">community profile</a> on your dashboard to join the discussion.</div>';

    var wrap = document.createElement("section");
    wrap.id = "shoug-page-comments";
    wrap.innerHTML =
      '<div class="scmt-inner">' +
      '<div class="scmt-head"><span class="scmt-tag">// Discussion</span><span class="scmt-count" id="scmt-count"></span></div>' +
      '<div class="scmt-list" id="scmt-list"><div class="scmt-empty">Loading comments…</div></div>' +
      formHtml +
      "</div>";

    var embedWrapper = document.querySelector(".embed-area-wrapper");
    var contentArea = document.querySelector(".content-area");
    if (embedWrapper && contentArea) {
      contentArea.style.overflow = "visible";
      contentArea.style.display = "block";
      embedWrapper.style.flex = "none";
      embedWrapper.after(wrap);
    } else {
      // Always append as the very last child of <main> so the discussion
      // appears after ALL page content. The wrap's own CSS handles width/centering.
      var mainEl = document.querySelector("main");
      if (mainEl) {
        mainEl.appendChild(wrap);
      } else {
        var footer = document.querySelector("footer");
        if (footer) {
          footer.before(wrap);
        } else {
          document.body.appendChild(wrap);
        }
      }
    }

    if (hasProfile) {
      var input = document.getElementById("scmt-input");
      var btn = document.getElementById("scmt-post");
      btn.addEventListener("click", function () {
        postPageComment(user, slug, input, btn);
      });
      input.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter")
          postPageComment(user, slug, input, btn);
      });
    }

    _cmtUnsub = firebase
      .firestore()
      .collection("pageComments")
      .doc(slug)
      .collection("comments")
      .orderBy("createdAt", "asc")
      .limit(100)
      .onSnapshot(
        function (snap) {
          renderCommentList(snap, user);
        },
        function () {
          var list = document.getElementById("scmt-list");
          if (list)
            list.innerHTML =
              '<div class="scmt-empty">Comments unavailable — update your Firestore rules to enable this.</div>';
        },
      );
  }

  function renderCommentList(snap, user) {
    var list = document.getElementById("scmt-list");
    var countEl = document.getElementById("scmt-count");
    if (!list) return;
    var all = [];
    snap.forEach(function (doc) {
      all.push(Object.assign({ id: doc.id }, doc.data()));
    });

    // Separate top-level comments from replies
    var topLevel = all.filter(function (c) {
      return !c.replyTo;
    });
    var replyMap = {};
    all.forEach(function (c) {
      if (c.replyTo) {
        if (!replyMap[c.replyTo]) replyMap[c.replyTo] = [];
        replyMap[c.replyTo].push(c);
      }
    });
    Object.keys(replyMap).forEach(function (k) {
      replyMap[k].sort(function (a, b) {
        var ta =
          a.createdAt && a.createdAt.toDate
            ? a.createdAt.toDate().getTime()
            : 0;
        var tb =
          b.createdAt && b.createdAt.toDate
            ? b.createdAt.toDate().getTime()
            : 0;
        return ta - tb;
      });
    });

    if (countEl)
      countEl.textContent = all.length
        ? all.length + " comment" + (all.length !== 1 ? "s" : "")
        : "";
    if (!topLevel.length) {
      list.innerHTML =
        '<div class="scmt-empty">No comments yet — be the first!</div>';
      return;
    }

    var slug = pageSlug();
    var hasProfile = _cmtProfile && _cmtProfile.username;

    function commentHtml(cm, isReply) {
      var ts =
        cm.createdAt && cm.createdAt.toDate
          ? cm.createdAt.toDate()
          : new Date();
      var timeStr = ts.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      var isMe = cm.uid === user.uid;
      var cc = /^#[0-9a-fA-F]{3,8}$/.test(cm.avatarColor)
        ? cm.avatarColor
        : "#b829ea";
      var ci = escHtml((cm.displayName || cm.username || "?")[0].toUpperCase());
      return (
        '<div class="scmt-item' +
        (isReply ? " scmt-item--reply" : "") +
        '" data-id="' +
        escHtml(cm.id) +
        '">' +
        avatarBlock("scmt-av", cm.avatarPreset, cc, ci) +
        '<div class="scmt-body">' +
        '<div class="scmt-meta">' +
        (isReply && cm.replyToUsername
          ? '<span class="scmt-reply-to">↳ @' +
            escHtml(cm.replyToUsername) +
            "&nbsp;&nbsp;</span>"
          : "") +
        '<span class="scmt-author" style="color:' +
        cc +
        '">' +
        escHtml(cm.displayName || cm.username || "Unknown") +
        "</span>" +
        '<span class="scmt-uname">@' +
        escHtml(cm.username || "") +
        "</span>" +
        '<span class="scmt-time">' +
        escHtml(timeStr) +
        "</span>" +
        (isMe
          ? '<button class="scmt-del" data-id="' +
            escHtml(cm.id) +
            '" data-slug="' +
            escHtml(slug) +
            '">✕</button>'
          : "") +
        "</div>" +
        '<div class="scmt-text">' +
        escHtml(cm.text) +
        "</div>" +
        (hasProfile && !isReply
          ? '<div class="scmt-actions"><button class="scmt-reply-btn" data-id="' +
            escHtml(cm.id) +
            '">↳ Reply</button></div>'
          : "") +
        "</div></div>"
      );
    }

    list.innerHTML = topLevel
      .map(function (cm) {
        var replies = replyMap[cm.id] || [];
        var html = '<div class="scmt-reply-wrap">' + commentHtml(cm, false);
        if (hasProfile) {
          html +=
            '<div class="scmt-inline-form" id="rform-' +
            escHtml(cm.id) +
            '">' +
            '<textarea class="scmt-inline-input" placeholder="Write a reply…" rows="2" maxlength="500"></textarea>' +
            '<div class="scmt-inline-actions">' +
            '<button class="scmt-inline-post">Reply</button>' +
            '<button class="scmt-inline-cancel">Cancel</button>' +
            "</div></div>";
        }
        if (replies.length) {
          html +=
            '<div class="scmt-replies">' +
            replies
              .map(function (r) {
                return commentHtml(r, true);
              })
              .join("") +
            "</div>";
        }
        return html + "</div>";
      })
      .join("");

    // Delete buttons
    list.querySelectorAll(".scmt-del").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (!confirm("Delete this comment?")) return;
        firebase
          .firestore()
          .collection("pageComments")
          .doc(btn.dataset.slug)
          .collection("comments")
          .doc(btn.dataset.id)
          .delete();
      });
    });

    // Reply buttons → open inline form
    if (hasProfile) {
      list.querySelectorAll(".scmt-reply-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var parentId = btn.dataset.id;
          list.querySelectorAll(".scmt-inline-form.open").forEach(function (f) {
            f.classList.remove("open");
          });
          var form = document.getElementById("rform-" + parentId);
          if (!form) return;
          form.classList.add("open");
          var ta = form.querySelector(".scmt-inline-input");
          if (ta) {
            ta.value = "";
            ta.focus();
          }
        });
      });

      list.querySelectorAll(".scmt-inline-form").forEach(function (form) {
        var parentId = form.id.replace("rform-", "");
        var parentCm = topLevel.filter(function (c) {
          return c.id === parentId;
        })[0];
        var parentUsername = parentCm ? parentCm.username || "" : "";
        var ta = form.querySelector(".scmt-inline-input");
        var postBtn = form.querySelector(".scmt-inline-post");
        var cancelBtn = form.querySelector(".scmt-inline-cancel");

        if (cancelBtn)
          cancelBtn.addEventListener("click", function () {
            form.classList.remove("open");
          });

        function doReply() {
          var text = ta ? ta.value.trim() : "";
          if (!text) return;
          postBtn.disabled = true;
          firebase
            .firestore()
            .collection("pageComments")
            .doc(slug)
            .collection("comments")
            .add({
              uid: user.uid,
              username: _cmtProfile.username || "",
              displayName: _cmtProfile.displayName || "",
              avatarColor: /^#[0-9a-fA-F]{3,8}$/.test(_cmtProfile.avatarColor)
                ? _cmtProfile.avatarColor
                : "#b829ea",
              avatarPreset:
                _cmtProfile.avatarPreset != null
                  ? _cmtProfile.avatarPreset
                  : null,
              text: text,
              replyTo: parentId,
              replyToUsername: parentUsername,
              createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            })
            .then(function () {
              if (ta) ta.value = "";
              form.classList.remove("open");
              postBtn.disabled = false;
              // Notify the parent comment's author
              if (parentCm && parentCm.uid && parentCm.uid !== user.uid) {
                writeNotif(parentCm.uid, {
                  type: "reply",
                  fromUid: user.uid,
                  fromUsername: _cmtProfile.username || "",
                  fromDisplayName: _cmtProfile.displayName || "",
                  fromAvatarColor: /^#[0-9a-fA-F]{3,8}$/.test(
                    _cmtProfile.avatarColor,
                  )
                    ? _cmtProfile.avatarColor
                    : "#b829ea",
                  pageUrl: window.location.pathname,
                  commentPreview: text.slice(0, 120),
                });
              }
            })
            .catch(function () {
              postBtn.disabled = false;
            });
        }

        if (postBtn) postBtn.addEventListener("click", doReply);
        if (ta) {
          ta.addEventListener("keydown", function (e) {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") doReply();
            if (e.key === "Escape") form.classList.remove("open");
          });
        }
      });
    }
  }

  function postPageComment(user, slug, input, btn) {
    var text = input ? input.value.trim() : "";
    if (!text || !_cmtProfile) return;
    btn.disabled = true;
    firebase
      .firestore()
      .collection("pageComments")
      .doc(slug)
      .collection("comments")
      .add({
        uid: user.uid,
        username: _cmtProfile.username || "",
        displayName: _cmtProfile.displayName || "",
        avatarColor: /^#[0-9a-fA-F]{3,8}$/.test(_cmtProfile.avatarColor)
          ? _cmtProfile.avatarColor
          : "#b829ea",
        avatarPreset:
          _cmtProfile.avatarPreset != null ? _cmtProfile.avatarPreset : null,
        text: text,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      })
      .then(function () {
        input.value = "";
        btn.disabled = false;
      })
      .catch(function () {
        btn.disabled = false;
      });
  }

  // ── Onboarding ────────────────────────────────────────────────────────────

  // The walkthrough is for first-time visitors only: one finished or skipped
  // tour, on any page, ends it for good. Signed-in accounts older than a day
  // count as returning, which also covers new browsers and devices.
  var TOUR_SEEN_KEY = "shoug-tour-seen";
  var TOUR_NEW_ACCOUNT_MS = 24 * 60 * 60 * 1000;

  function markTourSeen() {
    try {
      localStorage.setItem(TOUR_SEEN_KEY, "1");
    } catch (e) {}
  }

  function tourAlreadySeen() {
    try {
      if (localStorage.getItem(TOUR_SEEN_KEY)) return true;
      // Tours finished before this rule were recorded per section.
      for (var i = 0; i < localStorage.length; i++) {
        if (String(localStorage.key(i)).indexOf("shoug-ob-") === 0) {
          markTourSeen();
          return true;
        }
      }
      var user = firebase.auth().currentUser;
      if (user) {
        var created = Date.parse(user.metadata && user.metadata.creationTime);
        if (created && Date.now() - created > TOUR_NEW_ACCOUNT_MS) {
          markTourSeen();
          return true;
        }
        return false;
      }
      // Still reconnecting: don't show it before knowing who this is.
      return localStorage.getItem("shoug-was-signed-in") === "1";
    } catch (e) {
      // Without storage it can't remember being dismissed, so it stays away.
      return true;
    }
  }

  function showOnboarding(triggerEl) {
    if (tourAlreadySeen()) return false;
    // The instructor portal and course player are apps, not pages to tour.
    if (/^\/(instructor|learn)(\/|$)/.test(location.pathname)) return false;

    // Detect page context so each section type gets its own contextual walkthrough
    var path = window.location.pathname;
    var parts = path.replace(/\/$/, "").split("/").filter(Boolean);
    // parts: [] = home, ["academics"] = hub, ["academics","computer-science"] = subject,
    //        ["academics","computer-science","cs285"] = course overview, 4+ = content leaf

    var context;
    if (parts.length === 0) {
      context = "home";
    } else if (parts[0] === "academics") {
      if (parts.length === 1) {
        context = "academics-index";
      } else if (parts.length === 2) {
        context = "academics-subject";
      } else {
        context = "academics-course";
      }
    } else if (parts[0] === "resources") {
      context = "resources";
    } else if (parts[0] === "workshops") {
      if (parts.length === 1) {
        context = "workshops";
      } else {
        context = "workshop-detail";
      }
    } else if (parts[0] === "about") {
      context = "about";
    } else if (parts[0] === "work") {
      if (parts.length === 1) {
        context = "work";
      } else {
        context = "work-detail";
      }
    } else if (parts[0] === "community") {
      if (parts.length === 1) {
        context = "community";
      } else {
        context = "community-profile";
      }
    } else if (parts[0] === "account") {
      if (parts[1] === "calendar") {
        context = "account-calendar";
      } else {
        context = "account";
      }
    } else if (parts[0] === "bookmarks") {
      context = "bookmarks";
    } else if (parts[0] === "academic-plan-themes") {
      // The grid pages ship their own "?" walkthrough; the site tour's backdrop
      // would sit over their re-rendered course cards and swallow clicks.
      if (parts[parts.length - 1] === "grid.html") return false;
      context = "academic-plan-themes";
    } else {
      return false; // No walkthrough for unrecognised pages (policy, career-development, etc.)
    }

    // Header is z-index:10000 (fixed). Overlay below header = 9999 lets header show through.
    // Overlay above header = 10001 covers everything (used for center/no-target steps).
    var HDR_Z = 10000;
    // Mobile nav drawer is z-index:10020 (see mobile-fixes.css) — card/arrow must sit above it
    // so the walkthrough is still visible when it opens the drawer to highlight a nav link.
    var CARD_Z = 10030;
    var navMenuOpenedByOnboarding = false;

    // ── Step sets per context ─────────────────────────────────────────────────

    var steps;

    if (context === "academics-index") {
      // The six-track hub and its current planning and study tools.
      steps = [
        {
          target: function () {
            return document.querySelector(".hero");
          },
          position: "bottom",
          tag: "Step 1 of 4 | Academics Hub",
          title: "Course Content and Study Tools",
          body: "Browse course notes, slides, breakdowns, quizzes, and exams. This hub also links to your planning and revision tools.",
        },
        {
          target: function () {
            return document.querySelector(".planner-banner");
          },
          position: "bottom",
          tag: "Step 2 of 4 | Schedule Planner",
          title: "Plan Around Your Week",
          body: "Choose courses and campus, set free-time preferences, then compare clash-free schedules. Murshida can suggest courses, and you can save a schedule or copy section numbers.",
        },
        {
          target: function () {
            return document.querySelector(".hero-cta");
          },
          position: "bottom",
          tag: "Step 3 of 4 | Revision Tools",
          title: "Build a Pack or Take a Mock Exam",
          body: "Make a printable course checklist from its study materials, or build a timed mock exam from quizzes and past papers and review your results by chapter.",
        },
        {
          target: function () {
            return document.querySelector(".hub-grid");
          },
          position: "top",
          tag: "Step 4 of 4 | Subject Tracks",
          title: "Six Subject Tracks",
          body: "Choose Computer Science, Software Engineering, Cybersecurity, Information Systems, Math, Business, or Humanities to find material for each course.",
        },
      ];
    } else if (context === "academics-subject") {
      // Subject listing page like /academics/computer-science/
      steps = [
        {
          target: function () {
            return (
              document.querySelector(".course-grid") ||
              document.querySelector(".course-card") ||
              document.querySelector(".course-row")
            );
          },
          position: "bottom",
          tag: "Subject Track",
          title: "Pick a Course",
          body: "Each card is a course. Open one for notes, slides, resources, and exams.",
        },
      ];
    } else if (context === "academics-course") {
      // Any course or content page under /academics/{subject}/{course}/...
      steps = [
        {
          target: null,
          position: "center",
          tag: "Course Page",
          title: "What's on This Page",
          body: "Course pages are split into sections. Use the sidebar or tabs to move around.",
        },
        {
          target: function () {
            return document.querySelector(".academic-sidebar");
          },
          position: "right",
          tag: "Step 1 of 6 · Sidebar",
          title: "Course Directory Sidebar",
          body: "This is the course directory. Expand subjects and jump straight to any course or section.",
        },
        {
          target: function () {
            return (
              document.querySelector(".academic-sidebar .tree-toggle-button") ||
              document.querySelector(".tree-toggle-button")
            );
          },
          position: "right",
          tag: "Step 2 of 6 · Expand / Collapse",
          title: "Collapsible Subject Groups",
          body: "Use <strong>[+]</strong> and <strong>[-]</strong> to expand or collapse course groups.",
        },
        {
          target: function () {
            return (
              document.querySelector("nav.sub-nav") ||
              document.querySelector(".sub-nav")
            );
          },
          position: "bottom",
          tag: "Step 3 of 6 · Section Tabs",
          title: "Course Sections",
          body: "Use these tabs for overview, notes, slides, study material, and exams.",
        },
        {
          target: function () {
            return (
              document.querySelector(".meta-panel-container") ||
              document.querySelector(".meta-panel")
            );
          },
          position: "left",
          tag: "Step 4 of 6 · Metadata Panel",
          title: "Course Info Panel",
          body: "Quick course facts live here: status, credits, prerequisites, and section links.",
        },
        {
          target: function () {
            return (
              document.querySelector(".tag-complete") ||
              document.getElementById("shoug-complete-btn") ||
              document.querySelector(".shoug-complete-btn")
            );
          },
          position: "bottom",
          tag: "Step 5 of 6 · Completion",
          title: "Track What You've Studied",
          body: "Use completion buttons to record what you've studied in your dashboard.",
        },
        {
          target: null,
          position: "center",
          tag: "Step 6 of 6 · Page Tools",
          title: "Three Tools on Every Study Page",
          body: "Bottom-right tools let you mark complete, bookmark, and save private notes.",
        },
      ];
    } else if (context === "resources") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "Resources",
          title: "A Curated Shelf of Tools & Links",
          body: "A curated shelf of tools, docs, guides, and references.",
        },
        {
          target: function () {
            return (
              document.querySelector(".jump-nav") ||
              document.querySelector(".jump-nav-inner")
            );
          },
          position: "bottom",
          tag: "Step 1 of 4 · Section Nav",
          title: "Jump to Any Category",
          body: "Use this bar to jump straight to a resource category.",
        },
        {
          target: function () {
            return (
              document.querySelector(".section-title-wrap") ||
              document.querySelector(".section-num")
            );
          },
          position: "bottom",
          tag: "Step 2 of 4 · Sections",
          title: "Organised by Category",
          body: "Numbered sections group related tools and links.",
        },
        {
          target: function () {
            return (
              document.querySelector("a.card") ||
              document.querySelector(".card")
            );
          },
          position: "bottom",
          tag: "Step 3 of 4 · Resource Cards",
          title: "Resource Cards",
          body: "Each card opens a tool, guide, or reference. Tags show what it covers.",
        },
        {
          target: function () {
            return document.querySelector(".nav-alert");
          },
          position: "bottom",
          tag: "Step 4 of 4 · Security Sections",
          title: "Security-Flagged Content",
          body: "<span style='color:#ff2a4b;'>Red</span> sections are security-focused. Use tools responsibly.",
        },
      ];
    } else if (context === "workshops") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "Workshops",
          title: "Hands-On Sessions",
          body: "Workshops are guided practical sessions with materials and notes.",
        },
        {
          target: function () {
            return (
              document.querySelector(".hero") ||
              document.querySelector(".hero-title")
            );
          },
          position: "bottom",
          tag: "Step 1 of 3 · Overview",
          title: "What's Here",
          body: "This gives the quick workshop overview.",
        },
        {
          target: function () {
            return (
              (triggerEl &&
                triggerEl.closest &&
                triggerEl.closest(".dossier-card")) ||
              document.querySelector(".dossier-card") ||
              document.querySelector(".workshops-hub")
            );
          },
          position: "bottom",
          tag: "Step 2 of 3 · Workshop Cards",
          title: "Workshop Dossiers",
          body: "Each card opens one workshop's materials, notes, and session details.",
        },
        {
          target: function () {
            return document.querySelector('.dossier-card[data-accent="red"]');
          },
          position: "bottom",
          tag: "Step 3 of 3 · Cybersecurity Workshop",
          title: "Cybersecurity Crash Course",
          body: "A hands-on offensive-security workshop with CTF labs and tools.",
        },
      ];

      var triggeredWorkshopCard =
        triggerEl && triggerEl.closest
          ? triggerEl.closest(".dossier-card")
          : null;
      if (
        triggeredWorkshopCard &&
        triggeredWorkshopCard.getAttribute("data-accent") !== "red"
      ) {
        steps = steps.filter(function (step) {
          return step.title !== "Cybersecurity Crash Course";
        });
      }
    } else if (context === "about") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "About",
          title: "The Person Behind SHOUG.TECH",
          body: "A quick profile: background, roles, skills, and contact.",
        },
        {
          target: function () {
            return (
              document.querySelector(".identity-col") ||
              document.querySelector(".display-name")
            );
          },
          position: "right",
          tag: "Step 1 of 3 · Identity",
          title: "Who Built This",
          body: "Name, roles, and a short personal intro live here.",
        },
        {
          target: function () {
            return (
              document.querySelector(".terminal-col") ||
              document.querySelector(".terminal-block")
            );
          },
          position: "left",
          tag: "Step 2 of 3 · Terminal Block",
          title: "Skills & Stats",
          body: "A quick system-log view of skills, tools, and stats.",
        },
        {
          target: function () {
            return (
              document.querySelector(".shoug-contact-btn") ||
              document.querySelector('a[href^="mailto"]')
            );
          },
          position: "bottom",
          tag: "Step 3 of 3 · Contact",
          title: "Get in Touch",
          body: "Use Contact to report errors, suggest resources, or reach out.",
        },
      ];
    } else if (context === "work") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "Work",
          title: "Projects & Portfolio",
          body: "Browse projects, case studies, and applied work.",
        },
        {
          target: function () {
            return (
              document.querySelector(".hero") ||
              document.querySelector(".hero-title")
            );
          },
          position: "bottom",
          tag: "Step 1 of 3 · Hero",
          title: "Work Overview",
          body: "This summarizes the kinds of work featured here.",
        },
        {
          target: function () {
            return (
              document.querySelector(".panels-grid") ||
              document.querySelector(".panel")
            );
          },
          position: "bottom",
          tag: "Step 2 of 3 · Panels",
          title: "Work Categories",
          body: "Panels group projects by theme, role, or output.",
        },
        {
          target: function () {
            return (
              document.querySelector(".work-grid") ||
              document.querySelector(".work-card")
            );
          },
          position: "top",
          tag: "Step 3 of 3 · Project Cards",
          title: "Project Cards",
          body: "Each card opens a project case study.",
        },
      ];
    } else if (context === "workshop-detail") {
      // Inside a specific workshop like /workshops/cybersecurity-crash-course/
      steps = [
        {
          target: null,
          position: "center",
          tag: "Workshop Dossier",
          title: "Inside the Workshop",
          body: "This is the full archive for one workshop.",
        },
        {
          target: function () {
            return (
              document.querySelector(".hero") ||
              document.querySelector(".hero-content")
            );
          },
          position: "bottom",
          tag: "Step 1 of 2 · Overview",
          title: "Workshop Brief",
          body: "A quick brief: topic, audience, and session context.",
        },
        {
          target: function () {
            return (
              document.querySelector(".cards-grid") ||
              document.querySelector(".workshop-card")
            );
          },
          position: "bottom",
          tag: "Step 2 of 2 · Sections",
          title: "Navigate the Dossier",
          body: "Open a card for schedule, topics, handouts, labs, or reflection.",
        },
      ];
    } else if (context === "work-detail") {
      // Inside /work/projects/ or other work sub-pages
      steps = [
        {
          target: null,
          position: "center",
          tag: "Project Archive",
          title: "Full Case Studies",
          body: "A project archive with scope, stack, role, and outputs.",
        },
        {
          target: function () {
            return (
              document.querySelector(".filters") ||
              document.querySelector(".filter-btn")
            );
          },
          position: "bottom",
          tag: "Step 1 of 2 · Filters",
          title: "Filter by Category",
          body: "Filter projects by domain or view everything.",
        },
        {
          target: function () {
            return (
              document.querySelector(".project-record") ||
              document.querySelector(".project-list")
            );
          },
          position: "top",
          tag: "Step 2 of 2 · Project Records",
          title: "Project Records",
          body: "Records include summary, stack, role, docs, and GitHub links.",
        },
      ];
    } else if (context === "community") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "Community",
          title: "Student Community Hub",
          body: "Follow classmates, discuss courses, and compare progress.",
        },
        {
          target: function () {
            return (
              document.querySelector(".comm-tabs") ||
              document.querySelector(".comm-tab")
            );
          },
          position: "bottom",
          tag: "Step 1 of 3 · Tabs",
          title: "Four Sections",
          body: "Tabs switch between Browse, Activity, Leaderboards, and Discussions.",
        },
        {
          target: function () {
            return (
              document.querySelector('button.comm-tab[data-tab="discuss"]') ||
              document.querySelector("button.comm-tab")
            );
          },
          position: "bottom",
          tag: "Step 2 of 3 · Discussions",
          title: "Course Discussions",
          body: "Pick a course, then ask questions or reply to classmates.",
        },
        {
          target: function () {
            return document.querySelector(
              'button.comm-tab[data-tab="leaderboard"]',
            );
          },
          position: "bottom",
          tag: "Step 3 of 3 · Leaderboards",
          title: "Leaderboard & Podium",
          body: "Leaderboards rank students by completed pages.",
        },
      ];
    } else if (context === "community-profile") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "Student Profile",
          title: "Public Profile Card",
          body: "Profiles show study stats, course progress, and exams.",
        },
        {
          target: function () {
            return document.querySelector(".profile-stats");
          },
          position: "bottom",
          tag: "Step 1 of 3 · Stats",
          title: "Study Stats",
          body: "Quick stats: completed pages, active courses, followers, and following.",
        },
        {
          target: function () {
            return document.getElementById("exam-section");
          },
          position: "top",
          tag: "Step 2 of 3 · Exams",
          title: "Exam Countdowns",
          body: "Exam countdowns help track quizzes, midterms, and finals.",
        },
        {
          target: function () {
            return (
              document.getElementById("follow-btn") ||
              document.getElementById("edit-btn")
            );
          },
          position: "bottom",
          tag: "Step 3 of 3 · Follow",
          title: "Follow or Edit",
          body: "Follow classmates, or edit your own profile details.",
        },
      ];
    } else if (context === "account-calendar") {
      var calTab = function (name) {
        return function () {
          return document.querySelector('[data-cal-tab="' + name + '"]');
        };
      };
      steps = [
        {
          target: calTab("classes"),
          position: "bottom",
          tag: "Calendar · Classes",
          title: "Start With Your Classes",
          body: "Add each class once, or import your whole EduGate schedule. Your absences are tracked here too.",
        },
        {
          target: function () {
            return document.getElementById("quick-add-btn");
          },
          position: "bottom",
          tag: "Calendar · Add",
          title: "Add Anything From Here",
          body: "Events, assignments, projects, exams, classes and study sessions all start from this one button.",
        },
        {
          target: function () {
            return document.getElementById("today-dashboard");
          },
          position: "bottom",
          tag: "Calendar · Today",
          title: "Today at a Glance",
          body: "Today’s classes, exams, study sessions and any real conflicts.",
        },
        {
          target: function () {
            return (
              document.getElementById("month-grid") ||
              document.getElementById("calendar-month-panel")
            );
          },
          position: "top",
          tag: "Calendar · Month",
          title: "Open Any Day",
          body: "Click a day to see its hours, add something, or change a single class meeting.",
        },
        {
          target: calTab("assignments"),
          position: "bottom",
          tag: "Calendar · Assignments",
          title: "Everything That’s Due",
          body: "Mark work as submitted. On group projects, use <strong>I’ve Finished My Part</strong> so your partners’ timing doesn’t count against you.",
        },
        {
          target: calTab("upcoming-exams"),
          position: "bottom",
          tag: "Calendar · Exams",
          title: "Your Exams by Type",
          body: "Quizzes, midterms and finals are listed separately, each with a countdown.",
        },
        {
          target: calTab("study-plan"),
          position: "bottom",
          tag: "Calendar · Study Plan",
          title: "A Schedule Built for You",
          body: "Open <strong>Setup</strong>, tell it about your week and how each exam will ask, and it plans your study time. If your calendar changes, the plan moves with it.",
        },
        {
          target: calTab("grades"),
          position: "bottom",
          tag: "Calendar · Grades",
          title: "Just Type Your Scores",
          body: "Each course lists its assessments from the syllabus. Fill in your scores to see your GPA and what you still need.",
        },
      ];
    } else if (context === "account") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "My Progress",
          title: "Your Personal Dashboard",
          body: "Your study progress lives here, grouped by course and track.",
        },
        {
          target: function () {
            return (
              document.getElementById("stats-row") ||
              document.querySelector(".stats-row")
            );
          },
          position: "bottom",
          tag: "Step 1 of 3 · Stats Strip",
          title: "Key Numbers at a Glance",
          body: "Top stats summarize completions, streaks, courses, and study days.",
        },
        {
          target: function () {
            return (
              document.getElementById("overview-row") ||
              document.querySelector(".overview-row")
            );
          },
          position: "bottom",
          tag: "Step 2 of 3 · Progress Overview",
          title: "Progress Ring & Charts",
          body: "Charts summarize completion, balance, and recent activity.",
        },
        {
          target: function () {
            return (
              document.getElementById("track-grid") ||
              document.querySelector(".track-grid")
            );
          },
          position: "top",
          tag: "Step 3 of 3 · Track Breakdown",
          title: "Progress by Track",
          body: "Track cards show progress by academic area.",
        },
      ];
    } else if (context === "bookmarks") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "Bookmarks",
          title: "Your Personal Database",
          body: "Saved pages live here, organized like a small database.",
        },
        {
          target: function () {
            return (
              document.querySelector(".folder-col") ||
              document.querySelector(".folder-list")
            );
          },
          position: "right",
          tag: "Step 1 of 3 · Directories",
          title: "Folder Sidebar",
          body: "Folders filter your saved pages. Add folders when needed.",
        },
        {
          target: function () {
            return (
              document.querySelector(".table-col") ||
              document.querySelector(".table-body")
            );
          },
          position: "left",
          tag: "Step 2 of 3 · Records Table",
          title: "Bookmark Records",
          body: "Rows are saved pages. Click one to inspect or reopen it.",
        },
        {
          target: function () {
            return (
              document.querySelector(".term-input-row") ||
              document.querySelector(".term-input")
            );
          },
          position: "top",
          tag: "Step 3 of 3 · Terminal",
          title: "Command Interface",
          body: "Type <strong>help</strong> to see bookmark commands.",
        },
      ];
    } else if (context === "academic-plan-themes") {
      steps = [
        {
          target: null,
          position: "center",
          tag: "Academic Plan",
          title: "Visualised Degree Plans",
          body: "Your degree plan, shown in different visual layouts.",
        },
        {
          target: function () {
            return (
              document.querySelector(".hero") || document.querySelector("h1")
            );
          },
          position: "bottom",
          tag: "Step 1 of 2 · Your Plan",
          title: "Degree Plan Overview",
          body: "Scroll through semesters from Year 1 to graduation.",
        },
        {
          target: function () {
            return (
              document.querySelector("nav") ||
              document.querySelector(".shoug-header-nav")
            );
          },
          position: "bottom",
          tag: "Step 2 of 2 · Switch Themes",
          title: "Try Other Layouts",
          body: "Try another plan theme if this layout does not click.",
        },
      ];
    } else {
      // Home page and general site tour.
      steps = [
        {
          target: function () {
            return document.querySelector(
              '.shoug-header-nav a[href="/academics/"]',
            );
          },
          position: "bottom",
          tag: "Step 1 of 8",
          title: "Academics and Study Tools",
          body: "Explore six academic tracks with course notes, slides, breakdowns, quizzes, and exams. The hub also has printable study packs and timed mock exams.",
        },
        {
          target: function () {
            return document.querySelector(
              '.employer-links a[href="/academics/schedule-planner/"]',
            );
          },
          position: "bottom",
          tag: "Step 2 of 8",
          title: "Plan Your PSU Schedule",
          body: "Choose courses, set free-time preferences, compare clash-free schedules, and ask Murshida for course suggestions. Save a schedule or copy its section numbers.",
        },
        {
          target: function () {
            return document.querySelector('.shoug-header-nav a[href="/work/"]');
          },
          position: "bottom",
          tag: "Step 3 of 8",
          title: "Projects and Services",
          body: "Browse project case studies and professional work, with a CV and recommendations for recruiters and Blueprint Studio services for clients.",
        },
        {
          target: function () {
            return document.querySelector(
              '.shoug-header-nav a[href="/workshops/"]',
            );
          },
          position: "bottom",
          tag: "Step 4 of 8",
          title: "Workshops and Events",
          body: "Explore six documented workshops and events, with teaching materials, labs, event websites, rules, and reflections.",
        },
        {
          target: function () {
            return document.querySelector(
              '.shoug-header-nav a[href="/resources/"]',
            );
          },
          position: "bottom",
          tag: "Step 5 of 8",
          title: "Curated Resources",
          body: "Find learning references, development tools, cybersecurity and OSINT resources, DevOps, operations, and creative links by category.",
        },
        {
          target: function () {
            return document.querySelector(
              '.explore-item[href="/academic-plan-themes/academic-plan/"]',
            );
          },
          position: "bottom",
          tag: "Step 6 of 8",
          title: "Explore Your Academic Plan",
          body: "Choose a degree track and explore it as a checklist, roadmap, course stacks, searchable catalog, or interactive Registrar Grid.",
        },
        {
          target: function () {
            return document.querySelector(
              '.shoug-header-nav a[href="/about/"]',
            );
          },
          position: "bottom",
          tag: "Step 7 of 8",
          title: "About and Ask Shoug",
          body: "Read about Shoug's roles and experience, or ask the site assistant about published projects, studies, and workshops.",
        },
        {
          target: function () {
            return (
              document.getElementById("shoug-fb-user") ||
              document.querySelector(".shoug-auth-btn") ||
              document.querySelector(".shoug-header-actions")
            );
          },
          position: "bottom",
          tag: "Step 8 of 8",
          title: "Your Study Workspace",
          body: "Sign in to save progress, bookmarks, and notes. Your profile menu also opens your calendar, transcript, course progress, and student community.",
        },
      ];
    }

    // Keep the original contextual walkthrough content, but only for steps that
    // can attach to a real UI element. No free-floating intro boxes.
    function targetForStep(step) {
      if (!step || !step.target) return null;
      try {
        return step.target();
      } catch (e) {
        return null;
      }
    }

    function stepCanRender(step) {
      var el = targetForStep(step);
      if (!el) return false;
      var rect = el.getBoundingClientRect();
      return !!(rect && rect.width > 0 && rect.height > 0);
    }

    steps = steps.filter(stepCanRender);
    if (!steps.length) return false;

    function stepTriggerScore(step) {
      if (!triggerEl || !triggerEl.closest) return -1;
      var target = targetForStep(step);
      if (!target) return -1;
      if (target === triggerEl) return 100;
      if (target.contains(triggerEl))
        return 80 - Math.min(target.querySelectorAll("*").length, 60);
      if (triggerEl.contains(target)) return 60;
      return -1;
    }

    function stepIsInView(step) {
      var el = targetForStep(step);
      if (!el) return false;
      var rect = el.getBoundingClientRect();
      return (
        rect.right > 0 &&
        rect.bottom > 0 &&
        rect.left < window.innerWidth &&
        rect.top < window.innerHeight
      );
    }

    if (triggerEl) {
      var matchedIndex = -1;
      var matchedScore = -1;
      steps.forEach(function (step, idx) {
        var score = stepTriggerScore(step);
        if (score > matchedScore) {
          matchedScore = score;
          matchedIndex = idx;
        }
      });
      if (matchedIndex > 0) {
        steps = steps.slice(matchedIndex).concat(steps.slice(0, matchedIndex));
      }
    } else {
      var visibleIndex = steps.findIndex(stepIsInView);
      if (visibleIndex > 0) {
        steps = steps.slice(visibleIndex).concat(steps.slice(0, visibleIndex));
      }
    }

    steps.forEach(function (step, idx) {
      var label = step.tag || "";
      var detail =
        label.indexOf("·") !== -1
          ? " · " + label.split("·").slice(1).join("·").trim()
          : "";
      step.tag = "Step " + (idx + 1) + " of " + steps.length + detail;
    });
    var current = 0;

    // Dim backdrop — z-index swaps per step (below header for targeted, above for center)
    var dimEl = document.createElement("div");
    dimEl.id = "shoug-ob-dim";
    dimEl.style.cssText = "position:fixed;inset:0;pointer-events:all;";

    // Arrow (CSS triangle) — always above header
    var arrowEl = document.createElement("div");
    arrowEl.style.cssText =
      "position:fixed;width:0;height:0;z-index:" +
      CARD_Z +
      ";pointer-events:none;display:none;";

    // Tooltip card — always above header
    var card = document.createElement("div");
    card.id = "shoug-ob-card";
    card.setAttribute("data-ar-own", "");
    card.style.cssText =
      "position:fixed;z-index:" +
      CARD_Z +
      ";width:min(400px,calc(100vw - 40px));max-width:calc(100vw - 16px);box-sizing:border-box;margin:0;font-family:'JetBrains Mono',monospace;pointer-events:all;";

    document.body.classList.add("shoug-tour-open");
    document.body.appendChild(dimEl);
    document.body.appendChild(arrowEl);
    document.body.appendChild(card);

    var activeTargetEl = null;
    var activePosition = "bottom";

    function clearHighlight() {
      document.querySelectorAll(".ob-hl").forEach(function (el) {
        el.classList.remove("ob-hl");
        if (el.dataset.obPositioned === "1") {
          el.style.removeProperty("position");
          delete el.dataset.obPositioned;
        }
        el.style.removeProperty("z-index");
        el.style.removeProperty("box-shadow");
        el.style.removeProperty("outline");
        el.style.removeProperty("border-radius");
      });
    }

    function highlight(el) {
      clearHighlight();
      if (!el) return;
      el.classList.add("ob-hl");
      if (getComputedStyle(el).position === "static") {
        el.style.position = "relative";
        el.dataset.obPositioned = "1";
      }
      el.style.zIndex = CARD_Z - 1 + "";
      el.style.boxShadow =
        "0 0 0 2px #b829ea, 0 0 0 5px rgba(184,41,234,.22), 0 0 28px rgba(184,41,234,.4)";
      el.style.outline = "none";
      el.style.borderRadius = "3px";
    }

    function positionCard(rect, position) {
      // Work in layout px: divide zoomed measurements by the page zoom.
      var Z = pageZoom();
      if (rect && Z !== 1)
        rect = {
          left: rect.left / Z,
          top: rect.top / Z,
          right: rect.right / Z,
          bottom: rect.bottom / Z,
          width: rect.width / Z,
          height: rect.height / Z,
        };
      var cw = card.offsetWidth || 400;
      var ch = card.offsetHeight || 180;
      var vw = window.innerWidth / Z;
      var vh = window.innerHeight / Z;
      var GAP = 14;
      var top, left;

      arrowEl.style.display = "none";

      if (!rect) {
        top = Math.max(8, Math.round((vh - ch) / 2));
        left = Math.max(8, Math.round((vw - cw) / 2));
        card.style.top = top + "px";
        card.style.left = left + "px";
        return;
      }

      var midX = rect.left + rect.width / 2;
      var midY = rect.top + rect.height / 2;
      var targetAbove = rect.bottom < 0;
      var targetBelow = rect.top > vh;
      var targetOffscreenY = targetAbove || targetBelow;
      var anchoredMidX = Math.min(Math.max(midX, 24), vw - 24);

      if (targetOffscreenY) {
        top = targetAbove ? 12 : vh - ch - 12;
        left = Math.min(Math.max(anchoredMidX - cw / 2, 12), vw - cw - 12);
        arrowEl.style.cssText = targetAbove
          ? [
              "position:fixed",
              "left:" + (anchoredMidX - 7) + "px",
              "top:0",
              "border-left:7px solid transparent",
              "border-right:7px solid transparent",
              "border-bottom:12px solid #b829ea",
              "z-index:" + (CARD_Z + 2),
              "pointer-events:none",
              "display:block",
            ].join(";")
          : [
              "position:fixed",
              "left:" + (anchoredMidX - 7) + "px",
              "top:" + (vh - 12) + "px",
              "border-left:7px solid transparent",
              "border-right:7px solid transparent",
              "border-top:12px solid #b829ea",
              "z-index:" + (CARD_Z + 2),
              "pointer-events:none",
              "display:block",
            ].join(";");
      } else if (position === "bottom") {
        var canFitBelow = rect.bottom + GAP + ch <= vh - 12;
        var canFitAbove = rect.top - GAP - ch >= 8;
        var placeBelow = canFitBelow || (!canFitAbove && rect.top < vh / 2);
        top = rect.bottom + GAP;
        left = Math.min(Math.max(midX - cw / 2, 12), vw - cw - 12);
        if (!placeBelow) top = rect.top - GAP - ch;
        arrowEl.style.cssText = placeBelow
          ? [
              "position:fixed",
              "left:" + (midX - 7) + "px",
              "top:" + rect.bottom + "px",
              "border-left:7px solid transparent",
              "border-right:7px solid transparent",
              "border-bottom:12px solid #b829ea",
              "z-index:" + (CARD_Z + 2),
              "pointer-events:none",
              "display:block",
            ].join(";")
          : [
              "position:fixed",
              "left:" + (midX - 7) + "px",
              "top:" + (rect.top - GAP) + "px",
              "border-left:7px solid transparent",
              "border-right:7px solid transparent",
              "border-top:12px solid #b829ea",
              "z-index:" + (CARD_Z + 2),
              "pointer-events:none",
              "display:block",
            ].join(";");
      } else if (position === "right") {
        top = Math.min(Math.max(midY - ch / 2, 12), vh - ch - 12);
        left = rect.right + GAP;
        var flippedLeft = left + cw > vw - 12;
        if (flippedLeft) left = rect.left - cw - GAP;
        var arrowTop = Math.min(Math.max(midY - 7, top + 16), top + ch - 30);
        arrowEl.style.cssText = [
          "position:fixed",
          "top:" + arrowTop + "px",
          "left:" + (flippedLeft ? left + cw : left - 12) + "px",
          "border-top:7px solid transparent",
          "border-bottom:7px solid transparent",
          flippedLeft
            ? "border-right:12px solid #b829ea"
            : "border-left:12px solid #b829ea",
          "z-index:" + (CARD_Z + 2),
          "pointer-events:none",
          "display:block",
        ].join(";");
      } else if (position === "left") {
        top = Math.min(Math.max(midY - ch / 2, 12), vh - ch - 12);
        left = rect.left - cw - GAP;
        var flippedRight = left < 12;
        if (flippedRight) left = rect.right + GAP;
        var arrowTop2 = Math.min(Math.max(midY - 7, top + 16), top + ch - 30);
        arrowEl.style.cssText = [
          "position:fixed",
          "top:" + arrowTop2 + "px",
          "left:" + (flippedRight ? left - 12 : left + cw) + "px",
          "border-top:7px solid transparent",
          "border-bottom:7px solid transparent",
          flippedRight
            ? "border-left:12px solid #b829ea"
            : "border-right:12px solid #b829ea",
          "z-index:" + (CARD_Z + 2),
          "pointer-events:none",
          "display:block",
        ].join(";");
      } else {
        var canFitAbove2 = rect.top - GAP - ch >= 8;
        var canFitBelow2 = rect.bottom + GAP + ch <= vh - 12;
        var placeAbove = canFitAbove2 || (!canFitBelow2 && rect.top > vh / 2);
        top = rect.top - GAP - ch;
        left = Math.min(Math.max(midX - cw / 2, 12), vw - cw - 12);
        if (!placeAbove) top = rect.bottom + GAP;
        arrowEl.style.cssText = placeAbove
          ? [
              "position:fixed",
              "left:" + (midX - 7) + "px",
              "top:" + (rect.top - GAP) + "px",
              "border-left:7px solid transparent",
              "border-right:7px solid transparent",
              "border-top:12px solid #b829ea",
              "z-index:" + (CARD_Z + 2),
              "pointer-events:none",
              "display:block",
            ].join(";")
          : [
              "position:fixed",
              "left:" + (midX - 7) + "px",
              "top:" + rect.bottom + "px",
              "border-left:7px solid transparent",
              "border-right:7px solid transparent",
              "border-bottom:12px solid #b829ea",
              "z-index:" + (CARD_Z + 2),
              "pointer-events:none",
              "display:block",
            ].join(";");
      }

      top = Math.max(8, Math.min(top, vh - ch - 12));
      left = Math.max(8, Math.min(left, vw - cw - 8));

      card.style.top = top + "px";
      card.style.left = left + "px";

      // Final safety pass — re-measure after layout (fonts/images can change
      // the card's real size) and re-clamp so it can never spill off-screen.
      requestAnimationFrame(function () {
        var vw2 = window.innerWidth / Z;
        var vh2 = window.innerHeight / Z;
        var b = card.getBoundingClientRect();
        var r = {
          left: b.left / Z,
          top: b.top / Z,
          width: b.width / Z,
          height: b.height / Z,
        };
        var newLeft = Math.min(Math.max(r.left, 8), vw2 - r.width - 8);
        var newTop = Math.min(Math.max(r.top, 8), vh2 - r.height - 8);
        if (Math.abs(newLeft - r.left) > 0.5) card.style.left = newLeft + "px";
        if (Math.abs(newTop - r.top) > 0.5) card.style.top = newTop + "px";
      });
    }

    function repositionActiveCard() {
      if (!activeTargetEl || !document.body.contains(activeTargetEl)) return;
      var rect = activeTargetEl.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      positionCard(rect, activePosition);
    }

    function onViewportChange() {
      repositionActiveCard();
    }

    function render() {
      var s = steps[current];
      var targetEl = s.target ? s.target() : null;
      var isLastStep = current >= steps.length - 1;
      var progressLabel =
        steps.length > 1 ? current + 1 + " / " + steps.length : "1 / 1";
      var primaryLabel = isLastStep ? "Done ✓" : "Next →";

      // If this step targets a link inside the mobile nav drawer, open the drawer on
      // small screens so the link is actually visible — otherwise close it again.
      var inMobileNav =
        targetEl && targetEl.closest && targetEl.closest(".shoug-header-nav");
      if (inMobileNav && window.innerWidth <= 760) {
        document.body.classList.add("mobile-nav-open");
        navMenuOpenedByOnboarding = true;
      } else if (navMenuOpenedByOnboarding) {
        document.body.classList.remove("mobile-nav-open");
        navMenuOpenedByOnboarding = false;
      }

      if (targetEl) {
        var preRect = targetEl.getBoundingClientRect();
        var targetInView =
          preRect.right > 0 &&
          preRect.bottom > 0 &&
          preRect.left < window.innerWidth &&
          preRect.top < window.innerHeight;
        if (!targetInView && targetEl.scrollIntoView) {
          targetEl.scrollIntoView({ block: "center", inline: "nearest" });
        }
      }

      var rect = targetEl ? targetEl.getBoundingClientRect() : null;
      // Treat as no target if: zero-sized, fully outside viewport (e.g. mobile nav drawer), or display:none
      if (
        rect &&
        ((rect.width === 0 && rect.height === 0) ||
          rect.right <= 0 ||
          rect.bottom <= 0 ||
          rect.left >= window.innerWidth ||
          rect.top >= window.innerHeight)
      ) {
        rect = null;
        targetEl = null;
      }

      if (!rect || !targetEl) {
        if (current < steps.length - 1) {
          current++;
          render();
        } else {
          finish();
        }
        return;
      }

      // Below header (9999) → header stays visible so target element is lit up naturally.
      dimEl.style.zIndex = HDR_Z - 1 + "";

      highlight(targetEl);
      activeTargetEl = targetEl;
      activePosition = s.position || "bottom";

      card.innerHTML = [
        '<div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#b829ea,rgba(184,41,234,.08));"></div>',
        '<div style="padding:28px 28px 18px;">',
        '  <div style="font-size:.5rem;color:var(--ob-tag);letter-spacing:.22em;text-transform:uppercase;margin-bottom:8px;">' +
          s.tag +
          "</div>",
        '  <div style="font-size:.94rem;font-weight:800;color:var(--ob-title);margin-bottom:10px;line-height:1.3;">' +
          s.title +
          "</div>",
        "  <div style=\"font-size:.76rem;color:var(--ob-text);line-height:1.75;font-family:'Inter',sans-serif;\">" +
          s.body +
          "</div>",
        "</div>",
        '<div style="padding:12px 28px 20px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--ob-rule);">',
        '  <div style="font-size:.52rem;color:var(--ob-foot);letter-spacing:.12em;text-transform:uppercase;">Walkthrough ' +
          progressLabel +
          "</div>",
        '  <div style="display:flex;gap:8px;align-items:center;">',
        '  <button id="ob-skip" style="height:32px;padding:0 14px;background:transparent;border:none;color:var(--ob-foot);font-family:\'JetBrains Mono\',monospace;font-size:.6rem;cursor:pointer;">Skip</button>',
        '  <button id="ob-next" style="height:32px;padding:0 18px;background:#b829ea;border:none;color:#0a0514;font-family:\'JetBrains Mono\',monospace;font-size:.62rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;">' +
          primaryLabel +
          "</button>",
        "  </div>",
        "</div>",
      ].join("");

      requestAnimationFrame(function () {
        positionCard(rect, activePosition);
      });

      document.getElementById("ob-next").addEventListener("click", function () {
        if (current < steps.length - 1) {
          current++;
          render();
        } else {
          finish();
        }
      });
      var skip = document.getElementById("ob-skip");
      if (skip) skip.addEventListener("click", dismissForNow);
    }

    function closeTip() {
      markTourSeen();
      document.body.classList.remove("shoug-tour-open");
      clearHighlight();
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange);
      if (navMenuOpenedByOnboarding) {
        document.body.classList.remove("mobile-nav-open");
        navMenuOpenedByOnboarding = false;
      }
      [dimEl, arrowEl, card].forEach(function (el) {
        el.style.opacity = "0";
        el.style.transition = "opacity 300ms";
        setTimeout(function () {
          el.remove();
        }, 320);
      });
    }

    function finish() {
      closeTip();
    }

    function dismissForNow() {
      closeTip();
    }

    dimEl.style.opacity = "0";
    card.style.opacity = "0";
    dimEl.style.transition = card.style.transition = "opacity 300ms";
    render();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        dimEl.style.opacity = "1";
        card.style.opacity = "1";
      });
    });

    // Escape hatches — the walkthrough must never be able to fully block the
    // site. Clicking the dim backdrop or pressing Escape always closes it.
    dimEl.addEventListener("click", dismissForNow);
    var escHandler = function (e) {
      if (e.key === "Escape") {
        dismissForNow();
        document.removeEventListener("keydown", escHandler);
      }
    };
    document.addEventListener("keydown", escHandler);

    // Watchdog — if the card never ends up visible on-screen (positioning
    // bug, slow layout, etc.), auto-dismiss instead of leaving a stuck overlay.
    setTimeout(function () {
      if (!document.body.contains(card)) return;
      var r = card.getBoundingClientRect();
      var onScreen =
        r.width > 0 &&
        r.height > 0 &&
        r.right > 0 &&
        r.bottom > 0 &&
        r.left < window.innerWidth &&
        r.top < window.innerHeight;
      console.log(
        "[onboarding debug]",
        JSON.stringify(r),
        "vw=" + window.innerWidth,
        "vh=" + window.innerHeight,
        "onScreen=" + onScreen,
        "opacity=" + card.style.opacity,
      );
      if (!onScreen) finish();
    }, 1500);

    // Re-position on viewport changes (orientation flip, mobile browser
    // address-bar collapse/expand, on-screen keyboard) so the card never
    // ends up stuck off-screen from a stale top/left.
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, { passive: true });

    return true;
  }

  // ── Page Icons (Bookmark + Notes) ────────────────────────────────────────

  var _notesDebounce = null;

  function injectPageIcons(user) {
    if (!isContentPage()) return;
    if (document.getElementById("shoug-page-icons")) return;
    var slug = pageSlug();
    var db = firebase.firestore();

    // Icon bar
    var bar = document.createElement("div");
    bar.id = "shoug-page-icons";
    bar.innerHTML = [
      '<div class="shoug-icon-btn" id="shoug-notes-icon" title="My Notes">',
      '<svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">',
      '<rect x="1" y="1" width="11" height="11" rx="1"/><line x1="3.5" y1="4.5" x2="9.5" y2="4.5"/><line x1="3.5" y1="7" x2="9.5" y2="7"/><line x1="3.5" y1="9.5" x2="6.5" y2="9.5"/>',
      "</svg></div>",
      '<div class="shoug-icon-btn" id="shoug-bookmark-icon" title="Bookmark">',
      '<svg width="11" height="13" viewBox="0 0 11 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">',
      '<path d="M1 1h9v11L5.5 8.5 1 12z"/>',
      "</svg></div>",
    ].join("");
    document.body.appendChild(bar);

    // Notes panel
    var panel = document.createElement("div");
    panel.id = "shoug-notes-panel";
    panel.innerHTML = [
      '<div class="np-hdr"><span>// Notes</span><span class="np-status" id="np-status"></span></div>',
      '<textarea id="shoug-notes-ta" placeholder="Private notes for this page…" maxlength="2000"></textarea>',
    ].join("");
    document.body.appendChild(panel);

    // Render last-known bookmark state immediately, then confirm/correct once
    // the Firestore read resolves (covers cross-device changes).
    if (readPageCache(user.uid).bookmarked) {
      var cachedBtn = document.getElementById("shoug-bookmark-icon");
      if (cachedBtn) cachedBtn.classList.add("active");
    }

    // Load note + bookmark state from the existing pages doc (single read)
    db.collection("userProgress")
      .doc(user.uid)
      .collection("pages")
      .doc(slug)
      .get()
      .then(function (doc) {
        var d = (doc.exists && doc.data()) || {};
        if (d.note) {
          var ta = document.getElementById("shoug-notes-ta");
          if (ta) ta.value = d.note;
        }
        var btn = document.getElementById("shoug-bookmark-icon");
        if (btn) btn.classList.toggle("active", !!d.bookmarked);
        writePageCache(user.uid, { bookmarked: !!d.bookmarked });
      });

    // Notes toggle
    document
      .getElementById("shoug-notes-icon")
      .addEventListener("click", function () {
        var p = document.getElementById("shoug-notes-panel");
        var ic = document.getElementById("shoug-notes-icon");
        var open = p.classList.toggle("open");
        ic.classList.toggle("active", open);
        if (open) {
          var ta = document.getElementById("shoug-notes-ta");
          if (ta) ta.focus();
        }
      });

    // Notes auto-save
    document
      .getElementById("shoug-notes-ta")
      .addEventListener("input", function () {
        clearTimeout(_notesDebounce);
        var st = document.getElementById("np-status");
        if (st) st.textContent = "unsaved…";
        _notesDebounce = setTimeout(function () {
          saveNote(user, slug);
        }, 1500);
      });

    // Bookmark toggle — stored on the existing pages doc via merge
    document
      .getElementById("shoug-bookmark-icon")
      .addEventListener("click", function () {
        var btn = document.getElementById("shoug-bookmark-icon");
        var active = btn.classList.toggle("active");
        writePageCache(user.uid, { bookmarked: active });
        var ref = db
          .collection("userProgress")
          .doc(user.uid)
          .collection("pages")
          .doc(slug);
        if (active) {
          ref.set(
            {
              url: window.location.pathname,
              title: pageTitle(),
              bookmarked: true,
              bookmarkFolder: null,
              bookmarkSavedAt: firebase.firestore.FieldValue.serverTimestamp(),
            },
            { merge: true },
          );
        } else {
          ref.set({ bookmarked: false }, { merge: true });
        }
      });
  }

  function saveNote(user, slug) {
    var ta = document.getElementById("shoug-notes-ta");
    var st = document.getElementById("np-status");
    if (!ta) return;
    var note = ta.value;
    // Merge note onto the existing pages doc so we don't overwrite progress data
    var ref = firebase
      .firestore()
      .collection("userProgress")
      .doc(user.uid)
      .collection("pages")
      .doc(slug);
    ref
      .set(
        {
          note: note,
          url: window.location.pathname,
          title: pageTitle(),
          noteUpdatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        },
        { merge: true },
      )
      .then(function () {
        if (st) {
          st.textContent = "saved";
          setTimeout(function () {
            var s = document.getElementById("np-status");
            if (s) s.textContent = "";
          }, 2000);
        }
      })
      .catch(function () {
        if (st) st.textContent = "error";
      });
  }

  // ── App section tab bar ───────────────────────────────────────────────────

  function isAppPage() {
    var p = window.location.pathname;
    return (
      p.indexOf("/bookmarks") === 0 ||
      p.indexOf("/account") === 0 ||
      p.indexOf("/community") === 0
    );
  }

  function curNavLang() {
    return (document.documentElement.lang || "en").slice(0, 2) === "ar"
      ? "ar"
      : "en";
  }

  // The student's own grid: the major and track on their account, else the plan
  // picked on the transcript page, else the grid they've been filling in, else
  // the plan picker. Keep in sync with account-nav.js.
  var ACCOUNT_PLAN_KEY = "shoug-account-plan";
  var PLAN_GRID_KEYS = {
    "cs-ai": "shoug_academic_plan_grid_cs_ai_v1",
    "cs-cys": "shoug_academic_plan_grid_cs_cys_v1",
    "cs-dx": "shoug_academic_plan_grid_cs_dx_v1",
    cs: "shoug_academic_plan_grid_cs_v1",
    "is-ai": "shoug_academic_plan_grid_is_ai_v1",
    "se-ai": "shoug_academic_plan_grid_se_ai_v1",
    "se-dx": "shoug_academic_plan_grid_se_dx_v1",
    "se-cys": "shoug_academic_plan_grid_v4",
    se: "shoug_academic_plan_grid_se_v1",
  };
  function planGridHref() {
    try {
      var account = localStorage.getItem(ACCOUNT_PLAN_KEY);
      if (account && PLAN_GRID_KEYS[account])
        return "/academic-plan-themes/" + account + "/grid.html";
      var picked =
        /^(cs-ai|cs-cys|cs-dx|cs|se-ai|se-dx|se-cys|se|is-ai)(?:\/classic)?$/.exec(
          localStorage.getItem("shoug-transcript-plan") || "",
        );
      if (picked) return "/academic-plan-themes/" + picked[1] + "/grid.html";
      var best = null,
        bestCount = 0;
      Object.keys(PLAN_GRID_KEYS).forEach(function (plan) {
        var saved = JSON.parse(
          localStorage.getItem(PLAN_GRID_KEYS[plan]) || "null",
        );
        var count =
          saved && saved.statusMap ? Object.keys(saved.statusMap).length : 0;
        if (count > bestCount) {
          best = plan;
          bestCount = count;
        }
      });
      if (best) return "/academic-plan-themes/" + best + "/grid.html";
    } catch (e) {}
    return "/academic-plan-themes/academic-plan/";
  }

  // Profile values look like "Software Engineering (SE)" and "Cyber Security
  // (CYS)". A track with no grid of its own uses the major's base grid; IS has
  // no base grid, so those students get the picker.
  function accountPlanFor(profile) {
    var major = /\((CS|SE|IS)\)/.exec(profile.major || "");
    if (!major) return "";
    var base = major[1].toLowerCase();
    var track = /\((AI&DS|CYS|DX)\)/.exec(profile.track || "");
    var plan = track
      ? base + "-" + { "AI&DS": "ai", CYS: "cys", DX: "dx" }[track[1]]
      : base;
    return PLAN_GRID_KEYS[plan] ? plan : PLAN_GRID_KEYS[base] ? base : "";
  }

  function rememberAccountPlan(profile) {
    try {
      var plan = accountPlanFor(profile);
      if (plan) localStorage.setItem(ACCOUNT_PLAN_KEY, plan);
      else localStorage.removeItem(ACCOUNT_PLAN_KEY);
    } catch (e) {}
    // The transcript page sets its plan from this.
    try {
      document.dispatchEvent(new CustomEvent("shoug:account-plan"));
    } catch (e) {}
    // The header can be drawn before the profile arrives.
    var href = planGridHref();
    document
      .querySelectorAll(
        '.shoug-app-tab[href^="/academic-plan-themes/"], .shoug-drop-link[href^="/academic-plan-themes/"]',
      )
      .forEach(function (link) {
        link.setAttribute("href", href);
      });
  }

  var APP_NAV_LABELS = {
    en: {
      home: "Home",
      profile: "My Profile",
      transcript: "My Transcript",
      plan: "My Plan",
      calendar: "Calendar",
      bookmarks: "Bookmarks",
      progress: "My Progress",
      community: "Community",
      theme: "Toggle dark and light mode",
    },
    ar: {
      home: "الرئيسية",
      profile: "ملفي الشخصي",
      transcript: "سجلي الأكاديمي",
      plan: "خطتي الدراسية",
      calendar: "التقويم",
      bookmarks: "المحفوظات",
      progress: "تقدمي",
      community: "المجتمع",
      theme: "تبديل الوضع الفاتح والداكن",
    },
  };
  var APP_NAV_KEYS = [
    "home",
    "profile",
    "calendar",
    "bookmarks",
    "progress",
    "transcript",
    "plan",
    "community",
  ];

  function ensureArabicLocalization() {
    if (
      window.__shougArabicLocalizationLoaded ||
      document.getElementById("shoug-arabic-localization-script")
    )
      return;
    var script = document.createElement("script");
    script.id = "shoug-arabic-localization-script";
    script.src = "/javascripts/arabic-localization.js?v=61";
    script.defer = true;
    document.head.appendChild(script);
  }

  function signOutLabel() {
    return curNavLang() === "ar" ? "تسجيل الخروج" : "Sign Out";
  }

  // Sign Out in the account header, and on the plan grids (the My Plan tab),
  // which have their own header instead.
  function injectSignOut() {
    if (document.getElementById("shoug-app-signout")) return;
    var nav = document.getElementById("shoug-app-nav"),
      gridActions =
        /\/grid\.html$/.test(window.location.pathname) &&
        document.querySelector("header.page-head .actions");
    if (!nav && !gridActions) return;
    var btn = document.createElement("button");
    btn.id = "shoug-app-signout";
    btn.type = "button";
    btn.className = nav ? "shoug-app-signout" : "lang-toggle";
    btn.textContent = signOutLabel();
    btn.addEventListener("click", function () {
      firebase.auth().signOut();
    });
    if (nav)
      nav.insertBefore(
        btn,
        nav.querySelector("[data-lang-toggle]") ||
          document.getElementById("shoug-theme-toggle"),
      );
    else gridActions.appendChild(btn);
  }

  function updateAppNavLang() {
    var signOut = document.getElementById("shoug-app-signout");
    if (signOut) signOut.textContent = signOutLabel();
    var nav = document.getElementById("shoug-app-nav");
    if (!nav) return;
    var labels = APP_NAV_LABELS[curNavLang()];
    var tabs = nav.querySelectorAll(".shoug-app-tab");
    tabs.forEach(function (t, i) {
      if (APP_NAV_KEYS[i]) t.textContent = labels[APP_NAV_KEYS[i]];
    });
    var themeBtn = document.getElementById("shoug-theme-toggle");
    if (themeBtn) themeBtn.setAttribute("aria-label", labels.theme);
  }

  function injectAppNav(user) {
    if (!isAppPage()) return;
    if (document.getElementById("shoug-app-nav")) return;
    var path = window.location.pathname;
    var labels = APP_NAV_LABELS[curNavLang()];
    var tabs = [
      {
        key: "home",
        href: "/",
        active: false,
      },
      {
        key: "profile",
        href: "/community/profile/?u=" + encodeURIComponent(user.uid),
        active: path.indexOf("/community/profile") === 0,
      },
      {
        key: "calendar",
        href: "/account/calendar/",
        active: path.indexOf("/account/calendar") === 0,
      },
      {
        key: "bookmarks",
        href: "/bookmarks/",
        active: path.indexOf("/bookmarks") === 0,
      },
      {
        key: "progress",
        href: "/account/",
        active: path === "/account/" || path === "/account",
      },
      {
        key: "transcript",
        href: "/account/transcript/",
        active: path.indexOf("/account/transcript") === 0,
      },
      {
        key: "plan",
        href: planGridHref(),
        active: path.indexOf("/academic-plan-themes") === 0,
      },
      {
        key: "community",
        href: "/community/",
        active:
          path.indexOf("/community") === 0 &&
          path.indexOf("/community/profile") !== 0,
      },
    ];
    var isLight = document.body.classList.contains("shoug-light-mode");
    var nav = document.createElement("nav");
    nav.id = "shoug-app-nav";
    nav.innerHTML =
      tabs
        .map(function (t) {
          return (
            '<a class="shoug-app-tab' +
            (t.active ? " active" : "") +
            '" href="' +
            t.href +
            '">' +
            labels[t.key] +
            "</a>"
          );
        })
        .join("") +
      '<div style="flex:1"></div>' +
      '<button id="shoug-theme-toggle" type="button" aria-label="' +
      labels.theme +
      '" style="margin-right:20px">' +
      (isLight ? MOON_SVG : SUN_SVG) +
      "</button>";
    // Insert as first child so it sits in document flow at the top of the page
    document.body.insertBefore(nav, document.body.firstChild);
    // App pages have no fixed site header, so clear any pre-set padding-top
    document.body.style.paddingTop = "0";
    document.body.style.margin = "0";

    var langBtn = document.querySelector("[data-lang-toggle]");
    if (!langBtn) {
      langBtn = document.createElement("button");
      langBtn.className = "shoug-lang-btn";
      langBtn.type = "button";
      langBtn.setAttribute("data-lang-toggle", "");
      langBtn.setAttribute("aria-label", "Switch to Arabic");
      langBtn.textContent = curNavLang() === "ar" ? "EN" : "AR";
    }
    var themeBtn = document.getElementById("shoug-theme-toggle");
    if (langBtn && themeBtn) {
      nav.insertBefore(langBtn, themeBtn);
      if (window.__shougSetLanguage && langBtn.dataset.langBound !== "true") {
        langBtn.dataset.langBound = "true";
        langBtn.addEventListener("click", function () {
          var isArabic =
            (document.documentElement.lang || "en").slice(0, 2) === "ar";
          window.__shougSetLanguage(isArabic ? "en" : "ar");
        });
      }
    }
    ensureArabicLocalization();

    document
      .getElementById("shoug-theme-toggle")
      .addEventListener("click", function () {
        var nowLight = document.body.classList.toggle("shoug-light-mode");
        localStorage.setItem("shoug-theme", nowLight ? "light" : "dark");
        if (nowLight) {
          document.documentElement.style.background = "#f8f6ff";
          document.documentElement.style.color = "#21152f";
        } else {
          document.documentElement.style.background = "";
          document.documentElement.style.color = "";
        }
        this.innerHTML = nowLight ? MOON_SVG : SUN_SVG;
      });
  }

  function removeAppNav() {
    var signOut = document.getElementById("shoug-app-signout");
    if (signOut) signOut.remove();
    var el = document.getElementById("shoug-app-nav");
    if (el) el.remove();
  }

  function removePageIcons() {
    clearTimeout(_notesDebounce);
    ["shoug-page-icons", "shoug-notes-panel"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });
  }

  // ── Boot ──────────────────────────────────────────────────────────────────

  // ── Theme toggle ──────────────────────────────────────────────────────────

  var MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>';
  var SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  function injectThemeToggle() {
    if (!isAppPage()) return;
    if (document.getElementById("shoug-theme-toggle")) return;
    var actions = document.querySelector(".shoug-header-actions");
    if (!actions) return;

    var isLight = document.body.classList.contains("shoug-light-mode");
    var btn = document.createElement("button");
    btn.id = "shoug-theme-toggle";
    btn.type = "button";
    btn.setAttribute("aria-label", "Toggle dark and light mode");
    btn.innerHTML = isLight ? SUN_SVG : MOON_SVG;

    btn.addEventListener("click", function () {
      var nowLight = document.body.classList.toggle("shoug-light-mode");
      localStorage.setItem("shoug-theme", nowLight ? "light" : "dark");
      if (nowLight) {
        document.documentElement.style.background = "#f8f6ff";
        document.documentElement.style.color = "#21152f";
      } else {
        document.documentElement.style.background = "";
        document.documentElement.style.color = "";
      }
      btn.innerHTML = nowLight ? SUN_SVG : MOON_SVG;
    });

    actions.insertBefore(btn, actions.firstChild);
  }

  function boot() {
    injectStyles();

    // Keep the app-nav tab labels in sync with the page language toggle
    new MutationObserver(updateAppNavLang).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    if (!firebase.apps.length) firebase.initializeApp(FB_CONFIG);

    // Signal to other page scripts that Firebase is ready
    window.__shoug_fb = firebase;
    window.dispatchEvent(new CustomEvent("shoug:fb"));

    // Show sign-in button immediately (before auth resolves) — unless we know
    // from the last session that the visitor was signed in, in which case show
    // a pending avatar instead of flashing "Sign In" while Firebase reconnects.
    var wasSignedIn = false;
    try {
      wasSignedIn = localStorage.getItem("shoug-was-signed-in") === "1";
    } catch (e) {}
    setHeaderButton(wasSignedIn ? "pending" : null);
    injectThemeToggle();
    injectBlueprintCredit();

    // Show contextual guidance when the visitor pauses over something clickable.
    // Only first-time visitors get it; see tourAlreadySeen().
    //
    // There used to also be a blind idle-timeout trigger (pop the tour after
    // 2.5s of no interaction, regardless of what the visitor was about to do).
    // That overlay sits at a very high z-index and swallows the next tap no
    // matter what it lands on, so a visitor who paused a couple seconds before
    // tapping MENU/their avatar/anything would have that tap eaten by a tour
    // popup instead — looking exactly like "the menu is hidden/unclickable."
    // Removed in favor of only the deliberate hover-and-wait / click-into-
    // content triggers below, which can't ambush an in-flight tap.
    (function scheduleContextualGuidance() {
      // This touch-first planner has its own guidance. The generic overlay
      // can cover its controls after the first tap.
      if (
        location.pathname.replace(/\/$/, "") === "/academics/schedule-planner"
      )
        return;
      var started = false;
      var hoverTimer = null;
      var hoverTarget = null;
      var interactiveSelector = [
        "a[href]",
        "button",
        ".academic-sidebar",
        ".sub-nav",
        ".meta-panel",
        ".meta-panel-container",
        ".tag-complete",
        ".track-card",
        ".course-card",
        ".course-row",
        ".work-card",
        ".dossier-card",
        ".resource-card",
        ".card",
        ".jump-nav",
        ".section-title-wrap",
        ".profile-stats",
        "#exam-section",
        "#follow-btn",
        "#edit-btn",
        ".comm-tabs",
        ".comm-tab",
        ".stats-row",
        "#stats-row",
        ".overview-row",
        "#overview-row",
        ".track-grid",
        "#track-grid",
        ".folder-col",
        ".folder-list",
        ".table-col",
        ".table-body",
        ".term-input-row",
        ".term-input",
        "#semester-scope",
        "#today-dashboard",
        "#month-grid",
        "#view-filters",
        "#exam-list",
        ".today-card",
        ".day[data-date]",
      ].join(",");

      function cleanup() {
        clearTimeout(hoverTimer);
        document.removeEventListener("pointerover", onPointerOver);
        document.removeEventListener("pointerout", onPointerOut);
        document.removeEventListener("click", onContextClick, true);
      }

      function start(trigger) {
        if (started) return false;
        var opened = showOnboarding(trigger || null);
        started = true;
        cleanup();
        return opened;
      }

      // Elements with their own dedicated, always-available interaction
      // (account menu, mobile nav/directory toggles) must never be hijacked
      // by the tour — a click here should just do its normal job.
      var tourExcludedSelector =
        "#shoug-fb-user, .sn, .shoug-user-dropdown, .shoug-auth-btn, .shoug-header-menu-btn, .shoug-directory-btn";

      function onPointerOver(event) {
        if (
          event.target &&
          event.target.closest &&
          event.target.closest(tourExcludedSelector)
        )
          return;
        var target =
          event.target && event.target.closest
            ? event.target.closest(interactiveSelector)
            : null;
        if (!target || target === hoverTarget) return;
        hoverTarget = target;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () {
          start(target);
        }, 450);
      }

      function onPointerOut(event) {
        if (!hoverTarget) return;
        var next = event.relatedTarget;
        if (next && hoverTarget.contains(next)) return;
        hoverTarget = null;
        clearTimeout(hoverTimer);
      }

      function onContextClick(event) {
        if (
          event.target &&
          event.target.closest &&
          event.target.closest(tourExcludedSelector)
        )
          return;
        var target =
          event.target && event.target.closest
            ? event.target.closest(interactiveSelector)
            : null;
        if (!target || started) return;
        var link = target.closest && target.closest("a[href]");
        var opened = start(target);
        if (
          opened &&
          link &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          event.preventDefault();
          event.stopPropagation();
        }
      }

      document.addEventListener("pointerover", onPointerOver, {
        passive: true,
      });
      document.addEventListener("pointerout", onPointerOut, { passive: true });
      document.addEventListener("click", onContextClick, true);
    })();

    // Pick up popup-fallback redirects, including account-link recovery.
    firebase
      .auth()
      .getRedirectResult()
      .then(handleRedirectResult)
      .catch(function (err) {
        if (
          err &&
          err.code === "auth/account-exists-with-different-credential"
        ) {
          var providerId = err.credential && err.credential.providerId;
          pendingCredential = firebase.auth.AuthCredential.fromError(err);
          pendingProviderName = providerLabel(providerId);
          buildModal();
          var email = err.email || "";
          if (email) emailInput.value = email;
          errorEl.textContent =
            "This email already uses " +
            pendingProviderName +
            ". Sign in with that method to finish linking your account.";
          openModal();
        } else if (err && err.code && err.code !== "auth/no-auth-event") {
          console.error("Provider sign-in failed:", err.message || err.code);
        }
      });

    firebase.auth().onAuthStateChanged(function (user) {
      if (!user && /^(www\.)?shoug-tech\.com$/.test(location.hostname)) {
        fetch("/course-access/session", {
          method: "DELETE",
          credentials: "same-origin",
        }).catch(function () {});
      }
      try {
        if (user) localStorage.setItem("shoug-was-signed-in", "1");
        else {
          localStorage.removeItem("shoug-was-signed-in");
          localStorage.removeItem(ACCOUNT_PLAN_KEY);
        }
      } catch (e) {}
      // Move any private data off the shared profile as soon as possible.
      if (user) privateRecordReady(user.uid);
      if (user) {
        startIdleWatch();
        signOutIfIdle();
      }
      if (!user && _notifUnsub) {
        _notifUnsub();
        _notifUnsub = null;
      }
      if (!user) stopExamReminder();
      setHeaderButton(user);
      removeCompleteBtn();
      removePageIcons();
      removeAppNav();
      removeCommentSection();
      if (user && window.__shougStandalone) {
        // A bare study document: only the "Mark as complete" pill, none of the
        // site chrome (icons, app nav, comments, reminders) it has no room for.
        syncAccountCache(user);
        injectCompleteBtn(user);
      } else if (user) {
        syncAccountCache(user);
        if (!document.body.hasAttribute("data-transfer-page")) {
          injectCompleteBtn(user);
          injectPageIcons(user);
          injectAppNav(user);
          injectSignOut();
          injectCommentSection(user);
          // Ask a friend, shared folders, "studying now" and the focus timer.
          if (!window.__shougFriendsWidget)
            loadScript("/javascripts/friends-widget.js?v=2");
        }
        startExamReminder(user);
      }
      injectThemeToggle();
      // Let page-level scripts hook into auth state (used by account dashboard)
      if (typeof window.__shoug_onAuth === "function") {
        window.__shoug_onAuth(user);
      }
    });
  }

  function loadAndBoot() {
    loadScript(FB_BASE + "app-compat.js", function () {
      // auth-compat and firestore-compat both just attach onto the `firebase`
      // namespace created by app-compat — they don't depend on each other, so
      // loading them in parallel (instead of chained) saves a network round trip.
      var pending = 2;
      function done() {
        if (--pending === 0) boot();
      }
      loadScript(FB_BASE + "auth-compat.js", done);
      loadScript(FB_BASE + "firestore-compat.js", done);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAndBoot);
  } else {
    loadAndBoot();
  }
})();
