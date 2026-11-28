/**
 * "Mark as complete" on study documents opened on their own.
 *
 * Most study material is a standalone .html file shown inside a wrapper page;
 * the wrapper carries the site shell and the button, but its "Open in new tab"
 * link opens the bare file, which never loads firebase-auth.js. The site
 * middleware (functions/_middleware.js) adds this script to academic pages.
 *
 * It does nothing inside a wrapper's iframe (the wrapper has the button) or on
 * a page that already has the site shell. On a bare document it finds the page
 * that presents it (its folder's page, else the parent folder's, whichever
 * embeds or links the file) and records completion there, so the two share one
 * state; a document presented by a listing, or by nothing, keeps its own
 * address. Then it loads firebase-auth.js in standalone mode, which adds only
 * the button.
 */
(function () {
  "use strict";

  try {
    if (window.top !== window) return;
  } catch (e) {
    return; // a cross-origin parent: still framed
  }
  if (
    document.querySelector(
      'script[src*="firebase-auth.js"], script[src*="mobile-navigation.js"]',
    )
  )
    return;

  var path = window.location.pathname;
  if (path.indexOf("/academics/") !== 0) return;

  function start(progressPath) {
    window.__shougProgressPath = progressPath;
    window.__shougStandalone = true;
    var s = document.createElement("script");
    s.src = "/javascripts/firebase-auth.js?v=68";
    s.async = true;
    document.head.appendChild(s);
  }

  // A folder page without the site shell (an answer key, a demo page).
  var file = path.split("/").pop();
  if (!file) return start(path);

  // Cloudflare Pages serves "/x/notes.html" as "/x/notes"; match either.
  var stem = file.replace(/\.html?$/i, "");
  var linksHere = new RegExp(
    "[\"'/]" +
      stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
      "(?:\\.html?)?[\"'#?]",
  );
  var isListing = /class="[^"]*\bdirectory-container\b/;
  var dir = path.slice(0, path.length - file.length);
  var candidates = [dir, dir.replace(/[^/]+\/$/, "")];

  (function tryWrapper(i) {
    if (i >= candidates.length || candidates[i].length <= "/academics/".length)
      return start(path);
    fetch(candidates[i], { credentials: "same-origin" })
      .then(function (response) {
        return response.ok ? response.text() : "";
      })
      .then(function (html) {
        if (!linksHere.test(html)) return tryWrapper(i + 1);
        // A listing links to many documents; each keeps its own progress.
        start(isListing.test(html) ? path : candidates[i]);
      })
      .catch(function () {
        start(path);
      });
  })(0);
})();
