/**
 * Arabic for the notes in Annotated Slides: an "English / عربي" choice in the
 * deck's toolbar. Added to every deck by functions/_middleware.js.
 *
 * It translates the overview, the numbered notes and the tips. The slides stay
 * as they are, and so do the exam questions, because the exams are in English.
 *
 * Translation comes from the same service as the Slide Breakdowns
 * (workers/slide-assistant, /v1/breakdown-translation). Differences from
 * breakdown-language.js: a sentence is sent whole, with {1}…{/1} standing for
 * its bold words, links and code, and a slide is translated only when the
 * student gets near it, since a deck can have 70 of them. Each slide is always
 * split into the same requests, so the service's cache is shared by everyone.
 */
(function () {
  "use strict";
  var controls = document.querySelector("header.top .controls");
  if (!controls || !document.querySelector(".notes")) return;
  if (window.__shougNotesArabic) return;
  window.__shougNotesArabic = true;

  var ENDPOINT =
    window.SHOUG_TRANSLATION_ENDPOINT ||
    "https://shoug-tech.shoug-alomran.workers.dev/v1/breakdown-translation";
  var LANG_KEY = "shoug-notes-lang";
  var STORE = "ann-ar-v1:";
  var STORE_KEY = STORE + location.pathname;
  var NEAR = 900; // px from the screen at which a slide is translated
  var AT_ONCE = 3;

  // Labels that repeat on every slide.
  var LABELS = {
    Notes: "الملاحظات · ترجمة آلية",
    "Tips & tricks": "نصائح وحيل",
    "Explain it to me": "اشرحها لي",
    Example: "مثال",
    "In plain words": "بكلمات بسيطة",
    Instructor: "أستاذ المقرر",
    "Seen again": "تكرر سابقًا",
    Tip: "نصيحة",
    Trap: "انتبه",
    "Memory trick": "حيلة للحفظ",
  };

  var BLOCK =
    /^(P|DIV|UL|OL|LI|DL|DT|DD|TABLE|THEAD|TBODY|TFOOT|TR|TD|TH|SECTION|ARTICLE|DETAILS|SUMMARY|H[1-6]|PRE|FIGURE|FIGCAPTION|BLOCKQUOTE|HEADER|HR)$/;
  // Never translated: exam questions, code blocks, drawings, controls.
  var LEAVE =
    ".exam,.q,pre,svg,script,style,button,input,textarea,select,.num,[translate=no]";
  // Inside a sentence, kept exactly as they are.
  var KEEP = /^(CODE|KBD|SAMP|VAR|SVG|MATH|IMG|BR|SUB|SUP)$/i;

  var lang = "en";
  var saved = {};
  try {
    lang = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
    saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch (e) {}

  // ── Reading the notes ────────────────────────────────────────────────────

  function squash(text) {
    return text.replace(/\s+/g, " ");
  }

  /** A run of inline nodes as one string, with markers for its elements. */
  function encode(nodes) {
    var plain = nodes
      .map(function (n) {
        return n.textContent;
      })
      .join("");
    var parts = {};
    var next = 0;
    var words = "";
    // Set notation such as {1} can be part of the note itself.
    function id() {
      do next++;
      while (plain.indexOf("{" + next + "}") >= 0);
      return next;
    }
    function walk(node) {
      if (node.nodeType === 3) {
        words += node.nodeValue + " ";
        return node.nodeValue;
      }
      if (node.nodeType !== 1) return "";
      var n = id();
      var keep = KEEP.test(node.tagName) || node.matches(".kind");
      parts[n] = { el: node, keep: keep };
      if (keep) return "{" + n + "}";
      return (
        "{" +
        n +
        "}" +
        Array.prototype.map.call(node.childNodes, walk).join("") +
        "{/" +
        n +
        "}"
      );
    }
    var text = squash(nodes.map(walk).join("")).trim();
    return /[A-Za-z]{3}/.test(words) ? { text: text, parts: parts } : null;
  }

  function hasBlock(el) {
    return Array.prototype.some.call(el.children, function (c) {
      return BLOCK.test(c.tagName) || c.matches(LEAVE) || hasBlock(c);
    });
  }

  /** Every translatable sentence run under an element. */
  function units(root, found) {
    var run = [];
    function flush() {
      var unit = run.length && encode(run);
      if (unit) {
        unit.nodes = run;
        unit.parent = root;
        found.push(unit);
      }
      run = [];
    }
    Array.prototype.slice.call(root.childNodes).forEach(function (node) {
      if (node.nodeType === 8) return;
      if (node.nodeType === 1) {
        if (node.matches(LEAVE)) return flush();
        if (BLOCK.test(node.tagName) || hasBlock(node)) {
          flush();
          return units(node, found);
        }
        // "Trap", "Example"... stay in front of their sentence.
        if (node.matches(".kind") && !run.some(hasText)) {
          flush();
          found.push({ text: "", parts: {}, nodes: [node], parent: root });
          return;
        }
      }
      run.push(node);
    });
    flush();
    return found;
  }

  function hasText(node) {
    return !!node.textContent.trim();
  }

  // ── Building the Arabic ──────────────────────────────────────────────────

  // Latin text up to the next Arabic letter, ": " or a turned arrow.
  var FORMULA =
    /[^\s\u0600-\u06ff،؛؟«»←.,:;!](?:(?:[^\u0600-\u06ff،؛؟«»←:]|:(?!\s))*[^\s\u0600-\u06ff،؛؟«»←.,:;!])?/g;

  /** Text with formulas and ranges kept left to right: "a = b + c", "1–8". */
  function arabicText(text) {
    var out = document.createDocumentFragment();
    var last = 0;
    text.replace(FORMULA, function (run, at) {
      if (!/[=<>≤≥≈≠+×÷*/^→⇒∈∪∩∧∨−–|]|\w\(|\w-\d/.test(run)) return run;
      // Leave a bracket that belongs to the Arabic sentence outside.
      function count(c) {
        return run.split(c).length - 1;
      }
      var before = /^[)\s·→]*/.exec(run)[0].length;
      run = run.slice(before).replace(/[(\s·→+=×÷−–-]+$/, "");
      at += before;
      while (count("(") > count(")") && run[0] === "(") {
        run = run.slice(1);
        at++;
      }
      while (count(")") > count("(") && run.slice(-1) === ")")
        run = run.slice(0, -1);
      if (!/[=<>≤≥≈≠+×÷*/^→⇒∈∪∩∧∨−–|]|\w\(|\w-\d/.test(run)) return run;
      out.append(text.slice(last, at));
      var iso = document.createElement("bdi");
      iso.dir = "ltr";
      iso.textContent = run;
      out.append(iso);
      last = at + run.length;
      return run;
    });
    out.append(text.slice(last));
    return out;
  }

  /** The translation as nodes, or null if it lost any of its markers. */
  function decode(unit, arabic) {
    var out = document.createDocumentFragment();
    var stack = [{ node: out, n: 0 }];
    var used = {};
    var braces = /[{}]/.test(unit.text.replace(/\{\/?\d+\}/g, ""));
    var tokens = arabic
      .replace(/\{\s*(\/?)\s*([\d٠-٩]+)\s*\}/g, function (m, slash, digits) {
        var n = digits.replace(/[٠-٩]/g, function (d) {
          return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
        });
        return unit.parts[n] ? "{" + slash + n + "}" : m;
      })
      .split(/(\{\/?\d+\})/);
    for (var i = 0; i < tokens.length; i++) {
      var top = stack[stack.length - 1];
      var mark = /^\{(\/?)(\d+)\}$/.exec(tokens[i]);
      var part = mark && unit.parts[mark[2]];
      if (!part) {
        // Sometimes the service leaves half a marker behind.
        top.node.append(
          arabicText(braces ? tokens[i] : tokens[i].replace(/[{}]/g, "")),
        );
      } else if (mark[1]) {
        if (top.n !== mark[2]) return null;
        stack.pop();
      } else {
        if (used[mark[2]]) return null;
        used[mark[2]] = true;
        var copy = part.el.cloneNode(part.keep);
        copy.removeAttribute("id");
        top.node.append(copy);
        if (!part.keep) stack.push({ node: copy, n: mark[2] });
        // The service tends to drop the space after code.
        else if (
          unit.text.indexOf("{" + mark[2] + "} ") >= 0 &&
          /^[\u0600-\u06ffA-Za-z\d]/.test(tokens[i + 1] || "")
        )
          top.node.append(" ");
      }
    }
    // The space between a label and its sentence, for example.
    var source = unit.nodes
      .map(function (n) {
        return n.textContent;
      })
      .join("");
    if (/^\s/.test(source)) out.prepend(" ");
    if (/\s$/.test(source)) out.append(" ");
    return stack.length === 1 &&
      Object.keys(used).length === Object.keys(unit.parts).length
      ? out
      : null;
  }

  function label(unit) {
    var node = unit.nodes[0];
    var kind = node.nodeType === 1 && node.matches(".kind");
    var text = squash(kind ? node.textContent : unit.text).trim();
    var colon = /:$/.test(text) ? ":" : "";
    var arabic = LABELS[text.replace(/:$/, "")];
    if (!arabic) return null;
    if (!kind) return document.createTextNode(arabic + colon);
    var copy = node.cloneNode(false);
    copy.textContent = arabic + colon;
    return copy;
  }

  // ── The service ──────────────────────────────────────────────────────────

  function hash(text) {
    var a = 0xdeadbeef,
      b = 0x41c6ce57;
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      a = Math.imul(a ^ c, 2654435761);
      b = Math.imul(b ^ c, 1597334677);
    }
    return (a >>> 0).toString(36) + (b >>> 0).toString(36);
  }

  function persist() {
    // Failures ("") aren't kept, so the next visit tries them again.
    var value = JSON.stringify(saved, function (key, text) {
      return text === "" ? undefined : text;
    });
    try {
      localStorage.setItem(STORE_KEY, value);
    } catch (e) {
      // Full: drop the other decks' translations, then try once more.
      try {
        Object.keys(localStorage).forEach(function (key) {
          if (key.indexOf(STORE) === 0 && key !== STORE_KEY)
            localStorage.removeItem(key);
        });
        localStorage.setItem(STORE_KEY, value);
      } catch (e2) {}
    }
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  async function ask(texts) {
    for (var attempt = 0; ; attempt++) {
      var stop = new AbortController();
      var timer = setTimeout(function () {
        stop.abort();
      }, 60000);
      var status = 0;
      try {
        var response = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texts: texts }),
          signal: stop.signal,
        });
        status = response.status;
        if (response.ok) {
          var list = (await response.json()).translations;
          if (Array.isArray(list) && list.length === texts.length) return list;
        }
      } catch (e) {
      } finally {
        clearTimeout(timer);
      }
      if (attempt >= (status === 429 ? 3 : 1) || lang !== "ar") {
        var error = new Error("Translation unavailable");
        error.status = status;
        throw error;
      }
      await wait(status === 429 ? 20000 : 1500);
    }
  }

  /** Saves translations; what the service can't do on its own is marked "". */
  async function translate(batch) {
    var texts = batch.map(function (u) {
      return u.text;
    });
    var list;
    try {
      list = await ask(texts);
    } catch (error) {
      // 502: one sentence spoiled the whole batch, so go one by one.
      if (error.status !== 502) throw error;
      if (batch.length === 1) {
        saved[hash(texts[0])] = "";
        return;
      }
      for (var i = 0; i < batch.length; i++) await translate([batch[i]]);
      return;
    }
    list.forEach(function (text, i) {
      saved[hash(texts[i])] =
        typeof text === "string" && /[\u0600-\u06ff]/.test(text) ? text : "";
    });
  }

  function batches(list) {
    var out = [],
      size = 0;
    list.forEach(function (unit) {
      var last = out[out.length - 1];
      if (!last || last.length >= 12 || size + unit.text.length > 2500) {
        out.push([unit]);
        size = unit.text.length;
      } else {
        last.push(unit);
        size += unit.text.length;
      }
    });
    return out;
  }

  // ── Sections: the overview and each slide's notes ────────────────────────

  var sections = [];
  document
    .querySelectorAll(
      ".notes, .ov-body .lead, .ov-body .ideas, .ov-body .ov-grid > div",
    )
    .forEach(function (el) {
      sections.push({ el: el, state: "idle", list: null, near: false });
    });

  /** The parts of a section that turn right to left. */
  function sides(section) {
    if (!section.el.matches(".notes")) return [section.el];
    return Array.prototype.filter.call(section.el.children, function (c) {
      return !c.matches(LEAVE);
    });
  }

  function show(section) {
    section.list.forEach(function (unit) {
      if (!unit.arabic) {
        var made = unit.label || decode(unit, saved[hash(unit.text)] || "");
        // Not translatable: this one stays in English.
        if (!made || !unit.nodes[0].isConnected) {
          if (!unit.parent.hasAttribute("dir")) {
            unit.parent.dir = "ltr";
            unit.english = true;
          }
          return;
        }
        unit.arabic =
          made.nodeType === 11
            ? Array.prototype.slice.call(made.childNodes)
            : [made];
      }
      swap(unit.nodes, unit.arabic);
    });
    sides(section).forEach(function (el) {
      el.dir = "rtl";
      el.lang = "ar";
    });
    section.state = "arabic";
  }

  function restore(section) {
    section.list.forEach(function (unit) {
      if (unit.arabic) swap(unit.arabic, unit.nodes);
      if (unit.english) unit.parent.removeAttribute("dir");
      unit.english = false;
    });
    sides(section).forEach(function (el) {
      el.removeAttribute("dir");
      el.removeAttribute("lang");
    });
    section.state = "idle";
  }

  function swap(from, to) {
    var parent = from[0].parentNode;
    if (!parent) return;
    to.forEach(function (node) {
      parent.insertBefore(node, from[0]);
    });
    from.forEach(function (node) {
      node.remove();
    });
  }

  async function run(section) {
    section.state = "busy";
    section.el.setAttribute("aria-busy", "true");
    try {
      if (!section.list) {
        section.list = units(section.el, []);
        section.list.forEach(function (unit) {
          unit.label = label(unit);
        });
      }
      var needed = batches(
        section.list.filter(function (unit) {
          return !unit.label && unit.text;
        }),
      ).filter(function (batch) {
        return batch.some(function (unit) {
          return !(hash(unit.text) in saved);
        });
      });
      for (var i = 0; i < needed.length; i++) {
        await translate(needed[i]);
        persist();
      }
      if (lang === "ar") show(section);
      else section.state = "idle";
    } catch (e) {
      section.state = "failed";
    }
    section.el.removeAttribute("aria-busy");
  }

  function distance(section) {
    var box = section.el.getBoundingClientRect();
    return Math.max(0, box.top - innerHeight, -box.bottom);
  }

  var running = 0;
  function pump() {
    if (lang === "ar") {
      var ready = sections
        .filter(function (s) {
          return s.near && s.state === "idle";
        })
        .sort(function (a, b) {
          return distance(a) - distance(b);
        });
      while (running < AT_ONCE && ready.length) {
        running++;
        run(ready.shift()).then(function () {
          running--;
          pump();
        });
      }
    }
    report();
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        sections.forEach(function (s) {
          if (s.el === entry.target) s.near = entry.isIntersecting;
        });
      });
      pump();
    },
    { rootMargin: NEAR + "px 0px" },
  );

  // ── The choice in the toolbar ────────────────────────────────────────────

  var style = document.createElement("style");
  style.textContent = [
    ".notes [dir=rtl],.ov-body [dir=rtl]{font-family:'Segoe UI',Tahoma,'Geeza Pro','Noto Sans Arabic',Arial,sans-serif;line-height:1.8;text-align:start}",
    "[dir=rtl] .body>p,.ov-body [dir=rtl]{text-align:start;hyphens:none;-webkit-hyphens:none}",
    ".notes h4[dir=rtl],[dir=rtl] h4,[dir=rtl] .kind{letter-spacing:0}",
    "[dir=rtl] .kind{margin-right:0;margin-inline-end:2px}",
    "[dir=rtl] :is(code,kbd,samp,pre,svg){direction:ltr;unicode-bidi:isolate}",
    "[aria-busy=true]:is(.notes,.lead,.ideas,.ov-grid>div)>:not(.exam),.lead[aria-busy=true]{opacity:.55}",
    ".notes-lang-status{flex-basis:100%;font-size:12px;font-weight:600;line-height:1.5}",
    ".notes-lang-status:empty{display:none}",
    ".notes-lang-status button{margin-inline-start:8px;padding:4px 10px}",
    "@media print{.notes-lang-status{display:none}}",
  ].join("\n");
  document.head.appendChild(style);

  var choice = document.createElement("div");
  choice.className = "seg";
  choice.setAttribute("role", "group");
  choice.setAttribute("aria-label", "Notes language / لغة الملاحظات");
  [
    ["en", "English", "Notes in English"],
    ["ar", "عربي", "الملاحظات بالعربية (ترجمة آلية)"],
  ].forEach(function (item) {
    var button = document.createElement("button");
    button.type = "button";
    button.lang = item[0];
    button.textContent = item[1];
    button.title = item[2];
    button.addEventListener("click", function () {
      set(item[0]);
    });
    choice.appendChild(button);
  });
  var status = document.createElement("span");
  status.className = "notes-lang-status";
  status.setAttribute("role", "status");
  var notesButton = document.getElementById("t-notes");
  if (notesButton && notesButton.parentNode === controls)
    notesButton.after(choice);
  else controls.appendChild(choice);
  controls.appendChild(status);

  var shown = "";
  function report() {
    var failed =
      lang === "ar" &&
      sections.some(function (s) {
        return s.near && s.state === "failed";
      });
    if (failed === (shown === "failed")) return;
    shown = failed ? "failed" : "";
    status.textContent = "";
    if (!failed) return;
    status.append("تعذّرت ترجمة بعض الملاحظات. ");
    status.dir = "rtl";
    var again = document.createElement("button");
    again.type = "button";
    again.textContent = "إعادة المحاولة";
    again.addEventListener("click", function () {
      sections.forEach(function (s) {
        if (s.state === "failed") s.state = "idle";
      });
      pump();
    });
    status.append(again);
  }

  /** Keeps the slide being read in place while the notes change length. */
  function anchored(change) {
    var card = Array.prototype.find.call(
      document.querySelectorAll("main > .card"),
      function (c) {
        return c.getBoundingClientRect().bottom > 120;
      },
    );
    var top = card && card.getBoundingClientRect().top;
    change();
    if (card && top < 0) scrollBy(0, card.getBoundingClientRect().top - top);
  }

  function paint() {
    choice.querySelectorAll("button").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.lang === lang));
    });
  }

  function set(value) {
    lang = value;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
    paint();
    sections.forEach(function (s) {
      if (s.state === "failed") s.state = "idle";
    });
    if (lang === "en")
      anchored(function () {
        sections.forEach(function (s) {
          if (s.state === "arabic") restore(s);
        });
      });
    pump();
  }

  paint();
  sections.forEach(function (s) {
    observer.observe(s.el);
  });
})();
