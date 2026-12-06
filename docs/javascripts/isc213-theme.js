/* ISC213 study pages (exams, cheat sheets, breakdowns, mindmaps, Hadith Vault)
   follow the site's light/dark mode, live.

   Most of these pages are shown inside a site page's iframe. The site keeps its
   mode on the outer page (body.shoug-light-mode) and in localStorage
   "shoug-theme"; on its own, an embedded page read that once at load and then
   ignored the site's toggle. This script:
     - marks <html> and <body> with the site's mode before the page paints,
     - re-applies it whenever the site's toggle or another tab changes it,
     - sends the page's own theme button up to the site, so both stay in step.

   A page passes its own theme function once its theme code has run:
     ISCTheme.follow(function (mode) { ...apply "light" or "dark"... });
   Colours come from /styles/isc213-site-theme.css. */
(function () {
  "use strict";
  if (window.ISCTheme) return;

  var root = document.documentElement;
  var current = null;
  var apply = null;

  function siteFrame() {
    // The outer site page, when this page is embedded in one.
    try {
      if (window.parent === window) return null;
      var doc = window.parent.document;
      return doc && doc.querySelector(".shoug-theme-btn") ? doc : null;
    } catch (e) {
      return null;
    }
  }

  function siteMode() {
    var outer = siteFrame();
    if (outer && outer.body)
      return outer.body.classList.contains("shoug-light-mode")
        ? "light"
        : "dark";
    try {
      var saved = localStorage.getItem("shoug-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function mark(mode) {
    if (root.getAttribute("data-theme") !== mode)
      root.setAttribute("data-theme", mode);
    if (document.body && document.body.getAttribute("data-theme") !== mode)
      document.body.setAttribute("data-theme", mode);
    root.style.colorScheme = mode;
  }

  function sync() {
    var mode = siteMode();
    if (mode === current) return;
    current = mode;
    if (apply) {
      try {
        apply(mode);
      } catch (e) {}
    }
    mark(mode);
  }

  // The page's own button changed the mode: tell the site.
  function share(mode) {
    if (mode === current) return;
    current = mode;
    mark(mode);
    try {
      localStorage.setItem("shoug-theme", mode);
    } catch (e) {}
    var outer = siteFrame();
    if (!outer || !outer.body) return;
    var outerLight = outer.body.classList.contains("shoug-light-mode");
    if (outerLight !== (mode === "light"))
      outer.querySelector(".shoug-theme-btn").click();
  }

  function watchOwnToggle() {
    if (!window.MutationObserver) return;
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        var mode = mutation.target.getAttribute("data-theme");
        if (mode === "light" || mode === "dark") share(mode);
      });
    });
    var options = { attributes: true, attributeFilter: ["data-theme"] };
    observer.observe(root, options);
    if (document.body) observer.observe(document.body, options);
  }

  mark(siteMode());
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", function () {
      mark(current || siteMode());
    });

  window.addEventListener("storage", function (event) {
    if (!event.key || event.key === "shoug-theme") sync();
  });

  var outer = siteFrame();
  if (outer && outer.body && window.MutationObserver)
    new MutationObserver(sync).observe(outer.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

  var watching = false;
  window.ISCTheme = {
    follow: function (fn) {
      apply = fn;
      current = null;
      sync();
      if (!watching) {
        watching = true;
        watchOwnToggle();
      }
    },
    mode: function () {
      return current || siteMode();
    },
  };
})();
