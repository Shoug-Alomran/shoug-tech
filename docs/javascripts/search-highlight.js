/**
 * Opened from a search result: highlight the searched words and jump to the
 * passage the result pointed at.
 *
 *   ?hl=bits%20parity   words to highlight (same matching as deep-search.js:
 *                       plural/singular forms, and prefixes for 4+ letters)
 *   &at=#slide-12       element id to start from, or
 *   &at=Byte%20stuffing heading text to start from, or
 *   &at=p:4             a PDF page (handled by pdf-embed.js)
 *
 * When the page's content sits in a same-origin iframe (slide breakdowns,
 * cheat sheets), the highlighting happens inside the iframe.
 * Loaded by site-palette.js only when ?hl= is present.
 */
(function () {
  "use strict";

  if (window.__shougSearchHighlight) return;
  window.__shougSearchHighlight = true;

  var params = new URLSearchParams(window.location.search);
  var raw = params.get("hl") || "";
  var at = params.get("at") || "";
  if (!raw.trim()) return;

  var WORD = /[\p{L}\p{N}]+/gu;
  var MAX_MARKS = 800;

  function normalize(text) {
    return String(text)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{Mn}/gu, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ـ/g, "");
  }

  var words = normalize(raw).match(WORD) || [];
  if (!words.length) return;

  function variants(w) {
    var v = [w];
    if (w.length > 4 && /ies$/.test(w)) v.push(w.slice(0, -3) + "y");
    if (w.length > 4 && /(s|x|ch|sh)es$/.test(w)) v.push(w.slice(0, -2));
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) v.push(w.slice(0, -1));
    if (!/s$/.test(w)) v.push(w + "s");
    if (/y$/.test(w) && w.length > 3) v.push(w.slice(0, -1) + "ies");
    if (/(s|x|ch|sh)$/.test(w)) v.push(w + "es");
    return v;
  }

  function wordMatches(token) {
    var t = normalize(token);
    return words.some(function (w) {
      if (w.length >= 4 && t.lastIndexOf(w, 0) === 0) return true;
      return variants(w).indexOf(t) !== -1;
    });
  }

  function injectStyles(doc) {
    if (doc.getElementById("shoug-find-styles")) return;
    var style = doc.createElement("style");
    style.id = "shoug-find-styles";
    style.textContent =
      "mark.shoug-find{background:rgba(255,214,10,.42);color:inherit;border-radius:2px;padding:0 1px;box-shadow:0 0 0 1px rgba(255,214,10,.55)}" +
      "mark.shoug-find.is-current{background:#ffd60a;color:#14081f;box-shadow:0 0 0 3px rgba(255,214,10,.45)}" +
      "#shoug-find-bar{position:fixed;right:16px;bottom:16px;z-index:99990;display:flex;align-items:center;gap:6px;" +
      "padding:8px 10px;background:#0a0514;border:1px solid rgba(184,41,234,.5);color:#f8f7fb;" +
      "font:600 12px/1 'JetBrains Mono',monospace;letter-spacing:.04em;box-shadow:0 10px 40px rgba(0,0,0,.45)}" +
      "#shoug-find-bar button{appearance:none;background:transparent;border:1px solid rgba(184,41,234,.4);color:inherit;font:inherit;padding:4px 8px;cursor:pointer}" +
      "#shoug-find-bar button:hover{background:rgba(184,41,234,.14)}" +
      "body.shoug-light-mode #shoug-find-bar{background:#fff;color:#21152f;border-color:rgba(184,41,234,.4);box-shadow:0 10px 30px rgba(33,21,47,.18)}" +
      "body.shoug-light-mode mark.shoug-find{background:#fff1a8;box-shadow:0 0 0 1px #f2d24b}" +
      "body.shoug-light-mode mark.shoug-find.is-current{background:#ffd60a;color:#21152f}";
    (doc.head || doc.documentElement).appendChild(style);
  }

  var SKIP =
    /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|SELECT|OPTION|SVG|MARK|IFRAME|CANVAS)$/;

  function highlight(doc) {
    injectStyles(doc);
    var root = doc.querySelector("main") || doc.body;
    if (!root) return [];
    var walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var el = node.parentElement;
        if (!el || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        for (var p = el; p && p !== root; p = p.parentElement) {
          if (SKIP.test(p.tagName.toUpperCase()))
            return NodeFilter.FILTER_REJECT;
          if (p.id === "shoug-search-backdrop" || p.id === "shoug-find-bar")
            return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    var marks = [];
    nodes.some(function (node) {
      var text = node.nodeValue;
      var ranges = [];
      var m;
      WORD.lastIndex = 0;
      while ((m = WORD.exec(text))) {
        if (wordMatches(m[0])) ranges.push([m.index, m.index + m[0].length]);
      }
      if (!ranges.length) return false;
      var frag = doc.createDocumentFragment();
      var pos = 0;
      ranges.forEach(function (r) {
        if (r[0] > pos)
          frag.appendChild(doc.createTextNode(text.slice(pos, r[0])));
        var mark = doc.createElement("mark");
        mark.className = "shoug-find";
        mark.textContent = text.slice(r[0], r[1]);
        frag.appendChild(mark);
        marks.push(mark);
        pos = r[1];
      });
      if (pos < text.length)
        frag.appendChild(doc.createTextNode(text.slice(pos)));
      node.parentNode.replaceChild(frag, node);
      return marks.length >= MAX_MARKS;
    });
    return marks;
  }

  function findStart(doc) {
    if (!at || /^p:\d+$/.test(at)) return null;
    if (at.charAt(0) === "#") {
      try {
        return doc.getElementById(decodeURIComponent(at.slice(1)));
      } catch (e) {
        return doc.getElementById(at.slice(1));
      }
    }
    var want = normalize(at).replace(/\s+/g, " ").trim();
    var heads = doc.querySelectorAll("h1,h2,h3,h4,h5");
    var loose = null;
    for (var i = 0; i < heads.length; i++) {
      var text = normalize(heads[i].textContent).replace(/\s+/g, " ").trim();
      if (text === want) return heads[i];
      if (!loose && want && text.indexOf(want.slice(0, 40)) === 0)
        loose = heads[i];
    }
    return loose;
  }

  /* Opens collapsed <details> and hidden tab panels holding the element. */
  function reveal(el) {
    for (var p = el; p; p = p.parentElement) {
      if (p.tagName === "DETAILS" && !p.open) p.open = true;
    }
  }

  function scrollTo(el) {
    reveal(el);
    try {
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    } catch (e) {
      el.scrollIntoView();
    }
  }

  function bar(marks, startIdx) {
    var old = document.getElementById("shoug-find-bar");
    if (old) old.remove();
    var el = document.createElement("div");
    el.id = "shoug-find-bar";
    el.setAttribute("role", "status");
    injectStyles(document);
    var label = document.createElement("span");
    var current = startIdx;
    function btn(text, title, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.title = title;
      b.setAttribute("aria-label", title);
      b.addEventListener("click", fn);
      return b;
    }
    function show(i) {
      if (!marks.length) return;
      current = (i + marks.length) % marks.length;
      marks.forEach(function (m, k) {
        m.classList.toggle("is-current", k === current);
      });
      scrollTo(marks[current]);
      label.textContent =
        current +
        1 +
        " / " +
        marks.length +
        (marks.length >= MAX_MARKS ? "+" : "") +
        "  “" +
        raw.trim().slice(0, 30) +
        "”";
    }
    el.appendChild(label);
    el.appendChild(
      btn("‹", "Previous match", function () {
        show(current - 1);
      }),
    );
    el.appendChild(
      btn("›", "Next match", function () {
        show(current + 1);
      }),
    );
    el.appendChild(
      btn("✕", "Clear highlights", function () {
        marks.forEach(function (m) {
          var parent = m.parentNode;
          if (!parent) return;
          parent.replaceChild(m.ownerDocument.createTextNode(m.textContent), m);
          parent.normalize();
        });
        el.remove();
      }),
    );
    document.body.appendChild(el);
    show(startIdx);
  }

  function run(doc) {
    var marks = highlight(doc);
    var start = findStart(doc);
    if (!marks.length) {
      if (start) scrollTo(start);
      return;
    }
    var idx = 0;
    if (start) {
      for (var i = 0; i < marks.length; i++) {
        var pos = start.compareDocumentPosition(marks[i]);
        if (
          pos & Node.DOCUMENT_POSITION_FOLLOWING ||
          pos & Node.DOCUMENT_POSITION_CONTAINED_BY
        ) {
          idx = i;
          break;
        }
      }
    }
    bar(marks, idx);
  }

  /* A visible same-origin iframe that holds the page's content. */
  function contentFrame() {
    var frames = document.querySelectorAll(
      "iframe.embed-frame, iframe.legacy-html-frame, .embed-container iframe, main iframe",
    );
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      if (!f.offsetParent && f.getClientRects().length === 0) continue;
      var src = f.getAttribute("src") || "";
      if (!/\.html?(?:[?#]|$)/i.test(src)) continue;
      try {
        if (new URL(src, location.href).origin !== location.origin) continue;
      } catch (e) {
        continue;
      }
      return f;
    }
    return null;
  }

  /* Plain PDF iframes (most viewers use pdf-embed.js, which reads at=p:N itself). */
  function pdfPage() {
    var m = /^p:(\d+)$/.exec(at);
    if (!m) return;
    var frames = document.querySelectorAll('iframe[src*=".pdf"]');
    for (var i = 0; i < frames.length; i++) {
      var src = frames[i].getAttribute("src");
      if (src.indexOf("#") === -1)
        frames[i].setAttribute("src", src + "#page=" + m[1]);
    }
  }

  function start() {
    pdfPage();
    if (/^p:\d+$/.test(at)) return;
    var frame = contentFrame();
    if (!frame) {
      // Let late renderers (translations, slide readers) settle first.
      setTimeout(function () {
        run(document);
      }, 350);
      return;
    }
    frame.setAttribute("loading", "eager");
    var done = false;
    function go() {
      if (done) return;
      var doc;
      try {
        doc = frame.contentDocument;
      } catch (e) {
        return;
      }
      if (!doc || !doc.body || doc.readyState === "loading") return;
      if (doc.location && doc.location.href === "about:blank") return;
      done = true;
      setTimeout(function () {
        run(doc);
      }, 450);
    }
    frame.addEventListener("load", go);
    go();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
