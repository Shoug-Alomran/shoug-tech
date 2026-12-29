(function () {
  "use strict";
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var BASE =
    ":host{font:16px/1.4 'Times New Roman',Times,serif}*{max-width:100%}iframe,canvas,svg,video{max-width:none}" +
    "style+*{margin-top:0}:host>:last-child{margin-bottom:0}" +
    "dialog{position:static;margin:0}.none{color:#666;font:italic 14px system-ui}" +
    ".win{border:1px solid #bbb;border-radius:6px;overflow:hidden;font-family:'Times New Roman',serif}.win .bar{background:#dee1e6;padding:6px 8px 0;font:12px system-ui}" +
    ".win .tab{display:inline-block;max-width:170px;background:#fff;padding:5px 12px;border-radius:6px 6px 0 0}.win .tab img{vertical-align:-2px}.win .pg{padding:10px;min-height:36px}.win .pg>*{margin:0}";
  var toastEl = document.querySelector(".toast"), timer;
  function toast(t) { toastEl.textContent = t; clearTimeout(timer); timer = setTimeout(function () { toastEl.textContent = ""; }, 1800); }
  function copy(t) {
    navigator.clipboard.writeText(t).then(function () { toast("Copied: " + (t.length > 40 ? "example" : t)); },
      function () { toast("Couldn't copy. Select the text instead."); });
  }

  // Each preview is the code next to it, in its own shadow root so the page's styles stay out.
  $$(".pv").forEach(function (box) {
    var row = box.closest(".row"), said = row.querySelector(".said");
    var src = box.dataset.pv || row.querySelector("code").textContent;
    var root = box.attachShadow({ mode: "open" });
    var outline = (box.dataset.box || "").split(" ").filter(Boolean).map(function (t) {
      return t + "{display:block;border:1px dashed #a34fd0;padding:4px 8px}" + t + "::before{content:'<" + t + ">';display:block;font:11px ui-monospace,Consolas,monospace;color:#7d1bb0}";
    }).join("");
    root.innerHTML = "<style>" + BASE + outline + "</style>" + src
      .replace(/(src|srcset)="(\.\/)?(logo|big)\.png"/g, '$1="/assets/icon-192.png"').replace(/ (src|poster)="(song\.mp3|clip\.mp4|cover\.png)"/g, "")
      .replace(/<source src="clip[^>]*>/g, "").replace('src="missing.png"', 'src="data:,"');
    if (box.hasAttribute("data-run")) $$("script", root).forEach(function (s) { new Function("document", s.textContent)(root); });
    function say(t) { said.textContent = t; said.hidden = false; }
    root.addEventListener("click", function (e) {
      var a = e.target.closest("a[href],area[href]");
      if (!a) return;
      e.preventDefault();
      say("This link goes to " + a.getAttribute("href"));
    });
    root.addEventListener("submit", function (e) {
      e.preventDefault();
      var dialog = e.target.closest("dialog");
      if (dialog) { dialog.close(); say("Closed"); return; }
      var data = new FormData(e.target, e.submitter && e.submitter.type !== "image" ? e.submitter : null);
      say("This would send: " + (new URLSearchParams(data).toString() || "nothing"));
    });
  });

  document.addEventListener("click", function (e) {
    var c = e.target.closest(".copy"), s = e.target.closest(".sym");
    if (c) copy(c.parentNode.querySelector("code").textContent);
    if (s) copy(s.dataset.copy);
  });

  var input = document.getElementById("q"), empty = document.querySelector(".empty"), glance = document.querySelector(".glance"), old = document.getElementById("old");
  function words(s) { return " " + (s || "").toLowerCase().replace(/[^\p{L}\p{N}#*&]+/gu, " ") + " "; }
  var items = $$(".row[data-find],.sym").map(function (el) {
    var g = el.querySelector(".g:not(.blank)");
    return { el: el, name: el.dataset.name.toLowerCase(), char: g && g.textContent, find: words(el.dataset.find), more: words(el.dataset.more) };
  });
  // Names and short descriptions first; the longer text counts only if those find nothing.
  function filter() {
    var typed = input.value.trim(), raw = typed.toLowerCase(), q = raw.replace(/^<\/?|>$|^&(?=[\w#])|;$/g, "").trim() || raw;
    var nameOnly = /^<\/?\w/.test(raw) || q.length < 2;
    function run(key) {
      return items.filter(function (i) {
        return !q || i.char === typed || i.name === raw || i.name.split(/[\s,]+/).indexOf(q) >= 0 ||
          (!nameOnly && (i.name.indexOf(q) === 0 || i[key].indexOf(" " + q) >= 0));
      });
    }
    var found = run("find");
    if (!found.length) found = run("more");
    var hits = found.length;
    items.forEach(function (i) { i.el.hidden = found.indexOf(i) < 0; });
    old.hidden = !!q && old.textContent.toLowerCase().indexOf(q) < 0;
    glance.hidden = !!q;
    $$(".sub").forEach(function (g) { g.hidden = !g.querySelector(".sym:not([hidden])"); });
    $$(".sub .row").forEach(function (r) { r.hidden = !!q; });
    $$("section[data-s]").forEach(function (s) { s.hidden = !s.querySelector(".row[data-find]:not([hidden]),.sym:not([hidden])"); });
    empty.hidden = !!hits || !old.hidden;
  }
  input.addEventListener("input", function () { filter(); window.scrollTo(0, 0); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !e.composedPath()[0].matches("input,textarea,select,[contenteditable]")) { e.preventDefault(); input.focus(); }
    if (e.key === "Escape" && document.activeElement === input) { input.value = ""; filter(); }
  });
  function clear() { if (input.value) { input.value = ""; filter(); } }
  $$(".tabs a,.glance a").forEach(function (a) { a.addEventListener("click", clear); });

  var tabs = $$(".tabs a"), secs = tabs.map(function (a) { return document.querySelector(a.getAttribute("href")); }), last;
  function spy() {
    var k = 0;
    secs.forEach(function (s, i) { if (!s.hidden && s.getBoundingClientRect().top < 140) k = i; });
    if (k === last) return;
    last = k;
    tabs.forEach(function (a, i) { a.classList.toggle("on", i === k); });
    var bar = tabs[0].parentNode;
    bar.scrollLeft = tabs[k].offsetLeft - bar.clientWidth / 2;
  }
  addEventListener("scroll", spy, { passive: true });
  spy();
})();
