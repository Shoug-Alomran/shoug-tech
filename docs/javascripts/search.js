(function () {
  "use strict";

  var INDEX_URL = "/search-index.json?v=20260729-resources-1";
  // Text pulled out of the course PDFs. Fetched separately and only once the
  // page index is in, so opening search stays as fast as it was.
  var PDF_INDEX_URL = "/search-pdf-index.json";
  var index = null;
  var pdfIndex = null;
  var pdfIndexState = "idle";
  var modal = null;
  var input = null;
  var results = null;
  var activeIdx = -1;
  // Full-text search of every page, slide and PDF page (deep-search.js).
  var DEEP_SRC = "/javascripts/deep-search.js?v=1";
  var deepState = "idle";
  var deepCache = {};
  var deepTimer = null;
  var deepToken = 0;
  var DEEP_SHOWN = 6;

  var SECTION_LABELS = {
    academics: "Academics",
    work: "Work",
    workshops: "Workshops",
    resources: "Resources",
    about: "About",
    "academic-plan-themes": "Academic Plan",
    policy: "Policy",
    "career-development": "Career",
    slides: "In slide decks",
  };

  function sectionLabel(s) {
    return SECTION_LABELS[s] || s;
  }

  function searchHint() {
    var count = Array.isArray(index) ? index.length : null;
    return count
      ? "Type to search " + count + " pages&hellip;"
      : "Type to search pages&hellip;";
  }

  function injectStyles() {
    if (document.getElementById("shoug-search-styles")) return;
    var style = document.createElement("style");
    style.id = "shoug-search-styles";
    style.textContent = [
      "#shoug-search-backdrop{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.7);backdrop-filter:blur(6px);display:flex;align-items:flex-start;justify-content:center;padding-top:80px;opacity:0;transition:opacity 150ms ease}",
      "#shoug-search-backdrop.is-open{opacity:1}",
      "#shoug-search-box{width:min(640px,calc(100vw - 32px));background:#0a0514;border:1px solid rgba(184,41,234,0.4);font-family:'JetBrains Mono',monospace;display:flex;flex-direction:column;max-height:calc(100vh - 120px);box-shadow:0 0 60px rgba(184,41,234,0.15)}",
      "#shoug-search-top{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,0.06)}",
      "#shoug-search-top svg{flex-shrink:0;color:#b829ea}",
      "#shoug-search-input{flex:1;background:transparent;border:none;outline:none;color:#f8f7fb;font-family:'JetBrains Mono',monospace;font-size:0.9rem;letter-spacing:0.02em}",
      "#shoug-search-input::placeholder{color:#4a4258}",
      "#shoug-search-kbd{font-size:0.6rem;color:#4a4258;border:1px solid #2a1b40;padding:2px 6px;letter-spacing:0.08em;flex-shrink:0}",
      "#shoug-search-results{overflow-y:auto;max-height:420px}",
      "#shoug-search-results::-webkit-scrollbar{width:4px}",
      "#shoug-search-results::-webkit-scrollbar-track{background:transparent}",
      "#shoug-search-results::-webkit-scrollbar-thumb{background:#2a1b40}",
      ".shoug-sr-section{padding:8px 16px 4px;font-size:0.6rem;color:#b829ea;letter-spacing:0.18em;text-transform:uppercase;border-top:1px solid rgba(255,255,255,0.04)}",
      ".shoug-sr-section:first-child{border-top:none}",
      ".shoug-sr-item{display:flex;flex-direction:column;gap:2px;padding:10px 16px;cursor:pointer;text-decoration:none;color:inherit;transition:background 100ms ease}",
      ".shoug-sr-item:hover,.shoug-sr-item.active{background:rgba(184,41,234,0.1)}",
      ".shoug-sr-item.active{border-left:2px solid #b829ea;padding-left:14px}",
      ".shoug-sr-title{font-size:0.82rem;color:#f8f7fb;font-weight:700;letter-spacing:0.02em}",
      ".shoug-sr-desc{font-size:0.68rem;color:#6d6478;letter-spacing:0.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:'Inter',sans-serif}",
      ".shoug-sr-url{font-size:0.62rem;color:#4a4258;letter-spacing:0.04em}",
      ".shoug-sr-empty{padding:32px 16px;text-align:center;color:#4a4258;font-size:0.78rem;letter-spacing:0.08em}",
      "#shoug-search-footer{padding:8px 16px;border-top:1px solid rgba(255,255,255,0.04);display:flex;gap:16px;font-size:0.6rem;color:#4a4258;letter-spacing:0.06em}",
      "#shoug-search-footer span{display:flex;align-items:center;gap:6px}",
      ".shoug-search-key{border:1px solid #2a1b40;padding:1px 5px;font-family:'JetBrains Mono',monospace}",
      "mark.shoug-hl{background:transparent;color:#b829ea;font-weight:700}",
      ".shoug-sr-snip{font-size:0.7rem;color:#9a90a8;line-height:1.5;font-family:'Inter',sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      ".shoug-sr-snip mark{background:transparent;color:#ffd60a;font-weight:700}",
      ".shoug-sr-chip{display:inline-block;font-size:0.56rem;letter-spacing:0.12em;text-transform:uppercase;color:#b829ea;border:1px solid rgba(184,41,234,0.4);padding:1px 5px;margin-right:6px;vertical-align:1px}",
      ".shoug-sr-more{color:#b829ea;font-size:0.72rem;font-weight:700;letter-spacing:0.06em}",
      ".shoug-sr-status{padding:10px 16px;font-size:0.66rem;color:#4a4258;letter-spacing:0.06em}",
      // Light mode
      "body.shoug-light-mode #shoug-search-backdrop{background:rgba(33,21,47,0.28)}",
      "body.shoug-light-mode #shoug-search-box{background:#ffffff;border-color:rgba(184,41,234,0.35);box-shadow:0 24px 70px rgba(33,21,47,0.22)}",
      "body.shoug-light-mode #shoug-search-top,body.shoug-light-mode #shoug-search-footer{border-color:rgba(33,21,47,0.1)}",
      "body.shoug-light-mode #shoug-search-input{color:#21152f}",
      "body.shoug-light-mode #shoug-search-input::placeholder{color:#9a90a8}",
      "body.shoug-light-mode #shoug-search-kbd,body.shoug-light-mode .shoug-search-key{color:#6d6478;border-color:rgba(33,21,47,0.18)}",
      "body.shoug-light-mode #shoug-search-results::-webkit-scrollbar-thumb{background:rgba(33,21,47,0.18)}",
      "body.shoug-light-mode .shoug-sr-section{border-color:rgba(33,21,47,0.08)}",
      "body.shoug-light-mode .shoug-sr-item:hover,body.shoug-light-mode .shoug-sr-item.active{background:rgba(184,41,234,0.08)}",
      "body.shoug-light-mode .shoug-sr-title{color:#21152f}",
      "body.shoug-light-mode .shoug-sr-desc,body.shoug-light-mode .shoug-sr-snip{color:#534a61}",
      "body.shoug-light-mode .shoug-sr-url,body.shoug-light-mode .shoug-sr-empty,body.shoug-light-mode .shoug-sr-status,body.shoug-light-mode #shoug-search-footer{color:#7a7088}",
      "body.shoug-light-mode .shoug-sr-snip mark{background:#fff1a8;color:#21152f;padding:0 1px}",
    ].join("");
    document.head.appendChild(style);
  }

  function buildModal() {
    if (modal) return;

    injectStyles();

    modal = document.createElement("div");
    modal.id = "shoug-search-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Site search");

    modal.innerHTML = [
      '<div id="shoug-search-box">',
      '  <div id="shoug-search-top">',
      '    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
      '    <input id="shoug-search-input" type="text" placeholder="Search pages, courses, projects..." autocomplete="off" spellcheck="false" aria-label="Search query">',
      '    <span id="shoug-search-kbd">ESC</span>',
      "  </div>",
      '  <div id="shoug-search-results" role="listbox" aria-label="Search results"></div>',
      '  <div id="shoug-search-footer">',
      '    <span><kbd class="shoug-search-key">↑↓</kbd> navigate</span>',
      '    <span><kbd class="shoug-search-key">↵</kbd> open / all results</span>',
      '    <span><kbd class="shoug-search-key">ESC</kbd> close</span>',
      "  </div>",
      "</div>",
    ].join("");

    document.body.appendChild(modal);

    input = document.getElementById("shoug-search-input");
    results = document.getElementById("shoug-search-results");

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeSearch();
    });

    input.addEventListener("input", function () {
      activeIdx = -1;
      renderResults(input.value.trim());
    });

    input.addEventListener("keydown", handleKey);
  }

  function highlight(text, query) {
    if (!query) return escHtml(text);
    var escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escHtml(text).replace(
      new RegExp("(" + escaped + ")", "gi"),
      '<mark class="shoug-hl">$1</mark>',
    );
  }

  function escHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function score(item, q) {
    var lq = q.toLowerCase();
    var lt = item.title.toLowerCase();
    var lu = item.url.toLowerCase();
    var ld = item.description.toLowerCase();
    if (lt === lq) return 100;
    if (lt.startsWith(lq)) return 80;
    if (lu.includes(lq)) return 70;
    if (lt.includes(lq)) return 60;
    if (ld.includes(lq)) return item.section === "resources" ? 65 : 40;
    // word-level partial match
    var words = lq.split(/\s+/);
    var hits = words.filter(function (w) {
      return lt.includes(w) || lu.includes(w) || ld.includes(w);
    }).length;
    return hits > 0 ? (hits / words.length) * 30 : -1;
  }

  /* Slide entries carry a bag of terms rather than prose, so scoring counts how
     many of the query words appear rather than looking for the phrase. */
  function scorePdf(item, q) {
    var lq = q.toLowerCase();
    var title = item.t.toLowerCase();
    if (title.includes(lq)) return 55;

    var words = lq.split(/\s+/).filter(function (w) {
      return w.length > 2;
    });
    if (!words.length) return -1;

    var terms = item.k;
    var hits = words.filter(function (w) {
      return terms.indexOf(w) !== -1 || title.indexOf(w) !== -1;
    }).length;
    if (!hits) return -1;
    // Capped below title matches on real pages: a page whose title matches is
    // still the better answer than a deck that merely mentions the word.
    return (hits / words.length) * 45;
  }

  function searchPdfs(q) {
    if (!Array.isArray(pdfIndex)) return [];
    return pdfIndex
      .map(function (item) {
        return { item: item, s: scorePdf(item, q) };
      })
      .filter(function (x) {
        return x.s > 0;
      })
      .sort(function (a, b) {
        return b.s - a.s;
      })
      .slice(0, 8)
      .map(function (x) {
        return {
          url: x.item.u,
          title: x.item.t,
          description: x.item.p,
          section: "slides",
        };
      });
  }

  function loadPdfIndex(onReady) {
    if (pdfIndexState !== "idle") return;
    pdfIndexState = "loading";
    fetch(PDF_INDEX_URL)
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        pdfIndex = data;
        pdfIndexState = "ready";
        if (onReady) onReady();
      })
      .catch(function () {
        // Slide search is an enhancement; page search carries on without it.
        pdfIndexState = "failed";
      });
  }

  function search(q) {
    if (!q || q.length < 2) return [];
    var scored = index
      .map(function (item) {
        return { item: item, s: score(item, q) };
      })
      .filter(function (x) {
        return x.s > 0;
      })
      .sort(function (a, b) {
        return b.s - a.s;
      });
    return scored.slice(0, 24).map(function (x) {
      return x.item;
    });
  }

  function renderResults(q) {
    if (!q || q.length < 2) {
      results.innerHTML =
        '<div class="shoug-sr-empty">' + searchHint() + "</div>";
      return;
    }
    var matches = search(q).concat(searchPdfs(q));
    // site-analytics.js records the settled query and how many results it found.
    document.dispatchEvent(
      new CustomEvent("shoug:search", {
        detail: { query: q, results: matches.length },
      }),
    );
    if (!matches.length) {
      results.innerHTML =
        '<div id="shoug-sr-quick-empty" class="shoug-sr-empty">No page titles match &ldquo;' +
        escHtml(q) +
        "&rdquo;</div>" +
        '<div id="shoug-search-deep"></div>';
      renderDeep(q);
      return;
    }

    var grouped = {};
    var order = [];
    matches.forEach(function (item) {
      var s = item.section || "other";
      if (!grouped[s]) {
        grouped[s] = [];
        order.push(s);
      }
      grouped[s].push(item);
    });

    var html = "";
    var itemIdx = 0;
    order.forEach(function (section) {
      html +=
        '<div class="shoug-sr-section">' +
        escHtml(sectionLabel(section)) +
        "</div>";
      grouped[section].forEach(function (item) {
        html += [
          '<a class="shoug-sr-item" href="' +
            escHtml(item.url) +
            '" data-idx="' +
            itemIdx +
            '" role="option">',
          '  <span class="shoug-sr-title">' +
            highlight(item.title, q) +
            "</span>",
          item.description
            ? '  <span class="shoug-sr-desc">' +
              highlight(item.description.slice(0, 120), q) +
              "</span>"
            : "",
          '  <span class="shoug-sr-url">' + escHtml(item.url) + "</span>",
          "</a>",
        ].join("");
        itemIdx++;
      });
    });

    results.innerHTML = html + '<div id="shoug-search-deep"></div>';
    renderDeep(q);
  }

  function fullResultsUrl(q) {
    return "/search/?q=" + encodeURIComponent(q);
  }

  function loadDeep(onReady) {
    if (window.ShougDeepSearch) {
      deepState = "ready";
      onReady();
      return;
    }
    if (deepState === "loading" || deepState === "failed") return;
    deepState = "loading";
    var s = document.createElement("script");
    s.src = DEEP_SRC;
    s.async = true;
    s.onload = function () {
      deepState = "ready";
      onReady();
    };
    s.onerror = function () {
      deepState = "failed";
    };
    document.head.appendChild(s);
  }

  function deepItemHtml(x, item, result, idx) {
    var D = window.ShougDeepSearch;
    var doc = x.doc;
    var snip = item ? D.snippet(item[2], result, 170) : { html: "" };
    var where = item && item[1] ? item[1] : "";
    var more =
      x.passages.length > 1
        ? " · +" + (x.passages.length - 1) + " more here"
        : "";
    return [
      '<a class="shoug-sr-item" href="' +
        escHtml(D.link(doc, item, result)) +
        '" data-idx="' +
        idx +
        '" role="option">',
      '  <span class="shoug-sr-title">' +
        (doc[2]
          ? '<span class="shoug-sr-chip">' + escHtml(doc[2]) + "</span>"
          : "") +
        escHtml(doc[1]) +
        "</span>",
      snip.html ? '  <span class="shoug-sr-snip">' + snip.html + "</span>" : "",
      '  <span class="shoug-sr-url">' +
        escHtml(doc[3]) +
        (where ? " · " + escHtml(where.slice(0, 70)) : "") +
        more +
        "</span>",
      "</a>",
    ].join("");
  }

  function paintDeep(q, html) {
    var box = document.getElementById("shoug-search-deep");
    if (!box || input.value.trim() !== q) return;
    box.innerHTML = html;
    // Number deep items after the quick ones for keyboard navigation.
    var items = getItems();
    for (var i = 0; i < items.length; i++) items[i].setAttribute("data-idx", i);
    var quickEmpty = document.getElementById("shoug-sr-quick-empty");
    if (quickEmpty && box.querySelector(".shoug-sr-item"))
      quickEmpty.style.display = "none";
  }

  /* Every-mention results under the page matches: the best few passages, and a
     link to /search/ for the full list grouped by course. */
  function renderDeep(q) {
    if (deepCache[q] !== undefined) {
      paintDeep(q, deepCache[q]);
      return;
    }
    paintDeep(
      q,
      '<div class="shoug-sr-status">Searching slides, breakdowns and notes&hellip;</div>',
    );
    clearTimeout(deepTimer);
    var token = ++deepToken;
    deepTimer = setTimeout(function () {
      loadDeep(function () {
        var D = window.ShougDeepSearch;
        D.query(q)
          .then(function (result) {
            if (token !== deepToken) return null;
            var top = result.docs.slice(0, DEEP_SHOWN);
            return Promise.all(
              top.map(function (x) {
                return D.passages(x.d, [x.passages[0]]).then(function (ps) {
                  return ps[x.passages[0]];
                });
              }),
            ).then(function (items) {
              return { result: result, top: top, items: items };
            });
          })
          .then(function (data) {
            if (!data || token !== deepToken) return;
            var result = data.result;
            var html = "";
            if (!result.total) {
              html = result.words.length
                ? '<div class="shoug-sr-status">No mentions in course material.</div>'
                : "";
            } else {
              var courseCount = Object.keys(result.courses).filter(
                Boolean,
              ).length;
              html +=
                '<div class="shoug-sr-section">In course material · ' +
                result.total +
                " match" +
                (result.total === 1 ? "" : "es") +
                " in " +
                result.docs.length +
                " page" +
                (result.docs.length === 1 ? "" : "s") +
                (result.partial ? " (not all words together)" : "") +
                "</div>";
              data.top.forEach(function (x, i) {
                html += deepItemHtml(x, data.items[i], result, i);
              });
              html +=
                '<a class="shoug-sr-item" href="' +
                escHtml(fullResultsUrl(q)) +
                '" role="option"><span class="shoug-sr-more">See all ' +
                result.total +
                " matches across " +
                courseCount +
                " course" +
                (courseCount === 1 ? "" : "s") +
                " &rarr;</span></a>";
            }
            deepCache[q] = html;
            paintDeep(q, html);
          })
          .catch(function () {
            paintDeep(
              q,
              '<div class="shoug-sr-status">Full-text search is unavailable right now.</div>',
            );
          });
      });
    }, 180);
  }

  function getItems() {
    return results.querySelectorAll(".shoug-sr-item");
  }

  function setActive(idx) {
    var items = getItems();
    if (!items.length) return;
    activeIdx = Math.max(0, Math.min(items.length - 1, idx));
    items.forEach(function (el, i) {
      el.classList.toggle("active", i === activeIdx);
    });
    if (items[activeIdx]) {
      items[activeIdx].scrollIntoView({ block: "nearest" });
    }
  }

  function handleKey(e) {
    var items = getItems();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(activeIdx + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(activeIdx - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      var q = input.value.trim();
      if (activeIdx >= 0 && items[activeIdx]) {
        window.location.href = items[activeIdx].getAttribute("href");
      } else if (q.length >= 2) {
        // Nothing picked: show every match on the full results page.
        window.location.href = fullResultsUrl(q);
      } else if (items[0]) {
        window.location.href = items[0].getAttribute("href");
      }
    } else if (e.key === "Escape") {
      closeSearch();
    }
  }

  function openSearch() {
    buildModal();
    modal.style.display = "flex";
    requestAnimationFrame(function () {
      modal.classList.add("is-open");
    });
    results.innerHTML =
      '<div class="shoug-sr-empty">' + searchHint() + "</div>";
    input.value = "";
    activeIdx = -1;
    input.focus();
    document.body.style.overflow = "hidden";
    loadDeep(function () {
      window.ShougDeepSearch.load().catch(function () {});
    });

    if (!index) {
      fetch(INDEX_URL, { cache: "no-store" })
        .then(function (r) {
          return r.json();
        })
        .then(function (data) {
          index = data;
          if (input.value.trim().length < 2)
            results.innerHTML =
              '<div class="shoug-sr-empty">' + searchHint() + "</div>";
          if (input.value.trim().length >= 2) renderResults(input.value.trim());
          loadPdfIndex(function () {
            var current = input.value.trim();
            if (current.length >= 2) renderResults(current);
          });
        })
        .catch(function () {
          results.innerHTML =
            '<div class="shoug-sr-empty">Search index unavailable.</div>';
        });
    }
  }

  function closeSearch() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () {
      modal.style.display = "none";
    }, 150);
  }

  function init() {
    // Intercept all search icon links (href contains ?q= or aria-label="Search")
    document.addEventListener("click", function (e) {
      var link = e.target.closest('a[aria-label="Search"], a[href*="?q="]');
      if (!link) return;
      // Links to the full results page (and anything inside the search box)
      // are real navigation, not the header's search icon.
      if (modal && modal.contains(link)) return;
      if (/^\/search\/(?:[?#]|$)/.test(link.getAttribute("href") || "")) return;
      e.preventDefault();
      openSearch();
    });

    // Keyboard shortcut: / or Ctrl+K / Cmd+K
    document.addEventListener("keydown", function (e) {
      if (modal && modal.classList.contains("is-open")) return;
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key === "k")) {
        e.preventDefault();
        openSearch();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
