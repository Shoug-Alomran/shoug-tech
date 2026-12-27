/**
 * The study toolbar on course pages: Ask a friend, Friends, Ask AI, notes,
 * bookmark and "Mark as complete" in one strip along the bottom of the window.
 *
 * Those buttons are made by friends-widget.js, slide-assistant.js and
 * firebase-auth.js, and used to float over the slides. This moves them into the
 * strip as they appear; the page is made shorter by the strip's height, so it
 * never covers the material. It also loads friends-widget.js for signed-in
 * students, because the live site serves an older firebase-auth.js that
 * doesn't. functions/_middleware.js adds this file to every /academics/ page.
 */
(function () {
  "use strict";
  if (window.__shougStudyBar) return;
  try {
    if (window.top !== window) return; // the page around the frame has the bar
  } catch (e) {
    return;
  }
  window.__shougStudyBar = true;

  // In the order they stand in the bar; the page's own tools go to the far end.
  var ITEMS = [
    "#sfw-ask-main",
    "#sfw-btn",
    ".sg-ai-launch",
    "#shoug-page-icons",
    "#shoug-complete-btn",
  ];
  var BAR = "html #shoug-study-bar ";
  var BUTTONS =
    ":is(#sfw-ask-main,#sfw-btn,.sg-ai-launch,.shoug-icon-btn,#shoug-complete-btn)";
  var CSS = [
    ":root.has-study-bar{--study-bar-h:54px}",
    "#shoug-study-bar{--b:#0a0514;--t:#f8f7fb;--d:#b9b4c6;--l:rgba(255,255,255,.16);--a:#d27bf5;position:fixed;inset:auto 0 0;z-index:9000;box-sizing:border-box;height:54px;display:flex;align-items:center;gap:8px;padding:0 16px;background:var(--b);border-top:1px solid var(--l);font-family:Inter,system-ui,sans-serif}",
    "#shoug-study-bar.is-light{--b:#fff;--t:#16111f;--d:#534a61;--l:rgba(22,17,31,.18);--a:#7d16a5}",
    ":root.has-study-bar body{padding-bottom:var(--study-bar-h)!important}",
    // Pages that fill the window (mind maps): shrink the page, and let it hold
    // its own fixed parts, so they stay above the bar too.
    ":root.has-study-bar.study-bar-full{overflow:hidden!important}:root.has-study-bar.study-bar-full body{padding-bottom:0!important;height:calc(100vh - var(--study-bar-h))!important;height:calc(100dvh - var(--study-bar-h))!important;min-height:0!important;transform:translateZ(0)}",
    // The live site's older firebase-auth.js adds comments to these too, on top
    // of the map; they belong on the page around it ("Open in new tab" left it).
    ":root.study-bar-full #shoug-page-comments{display:none!important}",
    BAR +
      BUTTONS +
      "{all:unset;box-sizing:border-box;position:static!important;inset:auto!important;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:38px;padding:0 13px;border:1px solid var(--l);border-radius:8px;background:transparent;color:var(--t);box-shadow:none;font:600 13px/1 Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none;white-space:nowrap;cursor:pointer}",
    BAR + BUTTONS + ":hover{border-color:var(--a);color:var(--a)}",
    BAR +
      BUTTONS +
      ":focus-visible{outline:2px solid var(--a);outline-offset:2px}",
    BAR +
      "#sfw-ask-main{background:#8a1fb3;border-color:#8a1fb3;color:#fff}" +
      BAR +
      "#sfw-ask-main:hover{background:#74179a;color:#fff}",
    BAR +
      "#shoug-page-icons{position:static!important;display:flex;gap:8px;margin-inline-start:auto}" +
      BAR +
      ".shoug-icon-btn{width:38px;padding:0}" +
      BAR +
      ".shoug-icon-btn.active{border-color:var(--a);color:var(--a)}",
    BAR +
      "#shoug-page-icons:not(:has(~#shoug-complete-btn)),html #shoug-study-bar>:not(#shoug-page-icons)+#shoug-complete-btn,html #shoug-study-bar>#shoug-complete-btn:first-child{margin-inline-start:auto}",
    BAR +
      ".complete-label{font:inherit;letter-spacing:0;text-transform:none;color:inherit}" +
      BAR +
      ".complete-check{border-color:currentColor}",
    ":root.has-study-bar #shoug-notes-panel{bottom:calc(var(--study-bar-h) + 10px)!important}",
    ":root.has-study-bar .sg-ai-panel{bottom:var(--study-bar-h)}",
    // The Friends icon is a dark emoji.
    "#shoug-study-bar:not(.is-light) #sfw-btn>span:first-child{filter:brightness(2.6)}",
    // The page's own notices along the bottom edge.
    ":root.has-study-bar :is(#shoug-ar-ai-warning,.sb-toast,.ss-help){bottom:calc(var(--study-bar-h) + 12px)!important}",
    "@media(max-width:640px){#shoug-study-bar{gap:6px;padding:0 8px}" +
      BAR +
      BUTTONS +
      "{padding:0 9px;font-size:12px}" +
      BAR +
      "#shoug-page-icons{gap:6px}" +
      BAR +
      ".shoug-icon-btn{width:36px;padding:0}" +
      BAR +
      "#shoug-complete-btn .complete-label{font-size:0}" +
      BAR +
      "#shoug-complete-btn .complete-label::after{content:'Done';font-size:12px}:root[lang^=ar] #shoug-complete-btn .complete-label::after{content:'تم'!important}}",
    "@media print{#shoug-study-bar{display:none!important}:root.has-study-bar body{padding-bottom:0!important}}",
  ].join("\n");

  var bar = null;

  // Standalone documents keep their own theme, so go by the page's colour.
  function paint() {
    var light = document.body.classList.contains("shoug-light-mode");
    [document.body, document.documentElement].some(function (el) {
      var c = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (!c || (c.length > 3 && +c[3] < 0.5)) return false;
      light = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11 > 140;
      return true;
    });
    bar.classList.toggle("is-light", light);
  }

  function build() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    bar = document.createElement("div");
    bar.id = "shoug-study-bar";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Study tools");
    bar.setAttribute("data-no-ask", "");
    var fills =
      getComputedStyle(document.body).overflowY === "hidden" &&
      Math.abs(document.body.offsetHeight - innerHeight) < 4;
    document.documentElement.classList.toggle("study-bar-full", fills);
    (fills ? document.documentElement : document.body).appendChild(bar);
    if (fills) new MutationObserver(collect).observe(bar, { childList: true });
    paint();
    new MutationObserver(function () {
      setTimeout(paint, 250); // after the page's own colour change
    }).observe(document.body, { attributes: true });
    new MutationObserver(function () {
      setTimeout(paint, 250);
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
  }

  // Older copies of these buttons are plain <div>s: make them work by keyboard.
  function reachable(el, label) {
    if (el.tagName === "BUTTON" || el.hasAttribute("tabindex")) return;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    if (label) el.setAttribute("aria-label", label);
    el.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      el.click();
    });
  }

  // A standalone document's own corner buttons (theme, back to top) go up too.
  function liftCorners() {
    if (document.documentElement.classList.contains("study-bar-full")) return;
    if (document.querySelector("section.card[data-slide]")) return; // none there
    document.querySelectorAll("body *").forEach(function (el) {
      if (el === bar || bar.contains(el) || el.hasAttribute("data-lifted"))
        return;
      // The rest already leave room for the bar themselves.
      if (/^(sr-|sfw-|shoug-)/.test(el.id)) return;
      var style = getComputedStyle(el);
      var bottom = parseFloat(style.bottom);
      if (style.position !== "fixed" || !(bottom >= 0 && bottom < 54)) return;
      if (el.offsetHeight > innerHeight / 2 || !el.offsetHeight) return;
      if (style.top === "0px") return;
      el.setAttribute("data-lifted", "");
      el.style.setProperty("bottom", bottom + 54 + "px", "important");
    });
  }

  function collect() {
    var found = ITEMS.map(function (selector) {
      return document.querySelector(selector);
    }).filter(Boolean);
    if (found.length && !bar) build();
    if (!bar) return;
    var settled =
      found.length === bar.children.length &&
      found.every(function (el, i) {
        return bar.children[i] === el;
      });
    if (!settled) {
      // appendChild in order also puts late arrivals in their place.
      found.forEach(function (el) {
        bar.appendChild(el);
      });
      bar.querySelectorAll(".shoug-icon-btn").forEach(function (el) {
        reachable(el, el.title);
      });
      var done = document.getElementById("shoug-complete-btn");
      if (done) reachable(done);
    }
    if (window.__shougStandalone && found.length && !settled) {
      liftCorners();
      setTimeout(liftCorners, 2000); // ones added by the page's scripts
    }
    bar.hidden = !found.length;
    bar.style.display = found.length ? "" : "none";
    document.documentElement.classList.toggle("has-study-bar", !!found.length);
  }

  function loadFriends() {
    window.firebase.auth().onAuthStateChanged(function (user) {
      if (!user || window.__shougFriendsWidget) return;
      if (document.querySelector('script[src*="friends-widget.js"]')) return;
      var s = document.createElement("script");
      s.src = "/javascripts/friends-widget.js?v=4";
      document.head.appendChild(s);
    });
  }

  function start() {
    collect();
    new MutationObserver(collect).observe(document.body, { childList: true });
    if (window.__shoug_fb) loadFriends();
    else window.addEventListener("shoug:fb", loadFriends, { once: true });
  }
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
