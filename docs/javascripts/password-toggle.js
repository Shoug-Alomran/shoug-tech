/*
 * Show/hide toggle for password fields.
 *
 * Adds an eye button inside every <input type="password"> on the page,
 * including ones added later (the sign-in, update-email and profile modals
 * are built by JS), so the person can check what they typed.
 * Load once per page; a second load does nothing.
 */
(function () {
  if (window.__shougPasswordToggle) return;
  window.__shougPasswordToggle = true;

  var EYE =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-2.6 3.6"/><path d="M6.6 6.6A17.4 17.4 0 0 0 2 12s3.5 7 10 7a10.6 10.6 0 0 0 5.4-1.5"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="m2 2 20 20"/></svg>';

  function isArabic() {
    return (
      (document.documentElement.lang || "").toLowerCase().indexOf("ar") === 0
    );
  }

  function label(shown) {
    if (isArabic()) return shown ? "إخفاء كلمة المرور" : "إظهار كلمة المرور";
    return shown ? "Hide password" : "Show password";
  }

  function injectStyles() {
    if (document.getElementById("shoug-pw-toggle-css")) return;
    var css = document.createElement("style");
    css.id = "shoug-pw-toggle-css";
    css.textContent = [
      ".pw-toggle-wrap{position:relative;display:block;width:100%}",
      ".pw-toggle-wrap>input{width:100%;box-sizing:border-box;padding-inline-end:40px!important}",
      ".pw-toggle-btn{position:absolute;top:0;bottom:0;inset-inline-end:0;width:38px;display:flex;align-items:center;justify-content:center;",
      "background:transparent;border:none;padding:0;margin:0;cursor:pointer;color:inherit;opacity:.75;transition:opacity 120ms}",
      ".pw-toggle-btn:hover,.pw-toggle-btn:focus-visible{opacity:1}",
      ".pw-toggle-btn:focus-visible{outline:2px solid currentColor;outline-offset:-4px}",
    ].join("");
    (document.head || document.documentElement).appendChild(css);
  }

  function setState(input, btn, shown) {
    input.type = shown ? "text" : "password";
    btn.innerHTML = shown ? EYE_OFF : EYE;
    btn.setAttribute("aria-label", label(shown));
    btn.setAttribute("title", label(shown));
    btn.setAttribute("aria-pressed", shown ? "true" : "false");
  }

  function enhance(input) {
    if (input.dataset.pwToggle) return;
    input.dataset.pwToggle = "1";
    injectStyles();

    var wrap = document.createElement("span");
    wrap.className = "pw-toggle-wrap";

    // The wrapper takes over the input's outer margins, so the button stays
    // centred on the input itself rather than on input + margin.
    var cs = window.getComputedStyle(input);
    ["marginTop", "marginRight", "marginBottom", "marginLeft"].forEach(
      function (p) {
        wrap.style[p] = cs[p];
      },
    );
    input.style.margin = "0";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pw-toggle-btn";

    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    wrap.appendChild(btn);
    setState(input, btn, false);

    // Draw the icon in the field's own text colour. Re-read it on hover and
    // focus so it follows a light/dark theme switch.
    var syncColor = function () {
      btn.style.color = window.getComputedStyle(input).color;
    };
    // Fields are often enhanced before their box's styles apply, so read the
    // colour again once laid out, and whenever the page switches theme.
    syncColor();
    requestAnimationFrame(syncColor);
    setTimeout(syncColor, 300);
    wrap.addEventListener("mouseenter", syncColor);
    input.addEventListener("focus", syncColor);
    input.addEventListener("input", syncColor);
    if (window.MutationObserver) {
      var watch = new MutationObserver(syncColor);
      [document.documentElement, document.body].forEach(function (el) {
        if (el)
          watch.observe(el, {
            attributes: true,
            attributeFilter: ["class", "data-theme"],
          });
      });
    }

    // Keep focus (and the caret) in the field while clicking the eye.
    btn.addEventListener("mousedown", function (e) {
      e.preventDefault();
    });
    btn.addEventListener("click", function () {
      var start = input.selectionStart;
      var end = input.selectionEnd;
      setState(input, btn, input.type === "password");
      if (document.activeElement === input && start != null) {
        try {
          input.setSelectionRange(start, end);
        } catch (err) {
          /* some input types refuse selection; ignore */
        }
      }
    });
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.matches && root.matches('input[type="password"]')) enhance(root);
    var found = root.querySelectorAll('input[type="password"]');
    for (var i = 0; i < found.length; i++) enhance(found[i]);
  }

  function start() {
    scan(document);
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1) scan(added[j]);
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
