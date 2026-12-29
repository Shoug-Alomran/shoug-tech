/* Shows what is inside a lab ZIP without downloading it.
 *
 *   <div class="lab-files" data-zip="/path/lab.zip" data-open="solution/index.html"></div>
 *
 * The ZIP is unpacked in the browser, so the site only hosts one file per lab.
 * Needs /javascripts/vendor/zip-docx.min.js (JSZip + docx-preview) loaded first. */
(function () {
  "use strict";
  var TEXT =
    /(^|\/)\.env$|\.(html?|css|m?js|json|ejs|txt|md|svg|sql|xml|csv|ya?ml|java|properties)$|(^|\/)mvnw$/i;
  var MIME = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
    ico: "image/x-icon",
    css: "text/css",
    js: "text/javascript",
    mjs: "text/javascript",
    json: "application/json",
  };
  var IMAGE = /\.(png|jpe?g|gif|webp|svg|ico)$/i;
  var HTML = /\.html?$/i;
  // Installed packages and system clutter: counted, never listed.
  var HIDDEN =
    /(^|\/)(node_modules|__MACOSX|\.git)(\/|$)|(^|\/)(\.DS_Store|Thumbs\.db)$/;

  var STYLE =
    ".lab-files{display:grid;grid-template-columns:minmax(210px,270px) minmax(0,1fr);border:1px solid var(--border-med);border-top:0;background:var(--bg-surface);height:78vh;min-height:560px}" +
    ".lab-files.is-message{display:block;height:auto;min-height:0;padding:48px 24px;text-align:center;color:var(--text-secondary)}" +
    ".lf-tree{overflow:auto;padding:12px 8px;border-inline-end:1px solid var(--border-med);font-family:var(--font-mono);font-size:.78rem}" +
    ".lf-tree details>:not(summary){margin-inline-start:14px}" +
    ".lf-tree summary,.lf-file{display:block;width:100%;box-sizing:border-box;padding:7px 8px;border:0;background:none;color:var(--text-secondary);font:inherit;text-align:start;cursor:pointer;overflow-wrap:anywhere}" +
    ".lf-tree summary{color:var(--text-primary);font-weight:700;list-style:none}" +
    ".lf-tree summary::-webkit-details-marker{display:none}" +
    ".lf-tree summary::before{content:'[+] ';color:var(--brand-purple)}" +
    ".lf-tree details[open]>summary::before{content:'[-] '}" +
    ".lf-file:hover{color:var(--brand-purple)}" +
    ".lf-file[aria-current]{color:var(--brand-purple);background:rgba(184,41,234,.1);box-shadow:inset 2px 0 0 var(--brand-purple)}" +
    ".lf-tree :focus-visible,.lf-bar :focus-visible{outline:2px solid var(--brand-purple);outline-offset:-2px}" +
    ".lf-note{padding:8px;color:var(--text-tertiary);font-size:.72rem;line-height:1.5}" +
    ".lf-pane{display:flex;flex-direction:column;min-width:0;min-height:0}" +
    ".lf-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--border-med);font-family:var(--font-mono);font-size:.74rem;color:var(--text-secondary)}" +
    ".lf-path{flex:1;min-width:0;overflow-wrap:anywhere}" +
    ".lf-bar button{padding:7px 11px;border:1px solid var(--border-med);background:none;color:var(--text-secondary);font:inherit;cursor:pointer}" +
    ".lf-bar button:hover,.lf-bar button[aria-pressed=true]{border-color:var(--brand-purple);color:var(--brand-purple)}" +
    ".lf-stage{flex:1;min-height:0;overflow:auto;position:relative}" +
    ".lf-stage iframe{display:block;width:100%;height:100%;border:0;background:#fff}" +
    ".lf-code{display:grid;grid-template-columns:auto minmax(0,1fr);direction:ltr;text-align:left;font-family:var(--font-mono);font-size:.8rem;line-height:1.6;color:var(--text-primary)}" +
    ".lf-code pre{margin:0;padding:14px;font:inherit;white-space:pre;overflow-x:auto;background:none;border:0;color:inherit}" +
    ".lf-code .lf-lines{text-align:right;color:var(--text-tertiary);border-right:1px solid var(--border-med);user-select:none;overflow:hidden}" +
    ".lf-image{display:grid;place-items:center;min-height:100%;padding:24px;box-sizing:border-box}" +
    ".lf-image img{max-width:100%;max-height:70vh;background:#fff}" +
    ".lf-message{padding:48px 24px;text-align:center;color:var(--text-secondary)}" +
    ".lf-doc{background:#e9e7ee;min-height:100%;direction:ltr;text-align:left;color:#000}" +
    ".lf-doc .docx-wrapper{background:none;padding:20px}" +
    ".lf-doc .docx-wrapper>section.docx{max-width:100%;box-sizing:border-box;box-shadow:0 1px 6px rgba(0,0,0,.25);margin-bottom:20px}" +
    ".lf-doc img{max-width:100%}" +
    "@media(max-width:860px){.lab-files{display:block;height:auto}.lf-tree{max-height:230px;border-inline-end:0;border-bottom:1px solid var(--border-med)}.lf-stage{height:68vh;flex:none}.lf-bar{flex-wrap:wrap}.lf-path{flex-basis:100%}.lf-doc .docx-wrapper{padding:8px}.lf-doc .docx-wrapper>section.docx{width:auto!important;padding:20px!important}}";

  function arabic() {
    return document.documentElement.lang === "ar";
  }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  // The attributes let the site's language switch translate it later.
  function say(node, en, ar) {
    node.setAttribute("data-en-text", en);
    node.setAttribute("data-ar-text", ar);
    node.textContent = arabic() ? ar : en;
    return node;
  }
  function ext(path) {
    return (path.split(".").pop() || "").toLowerCase();
  }
  function resolve(from, ref) {
    if (!ref || /^([a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(ref)) return null;
    ref = ref.split(/[?#]/)[0];
    try {
      ref = decodeURIComponent(ref);
    } catch (e) {
      /* keep the raw path */
    }
    var parts = from.split("/").slice(0, -1);
    ref.split("/").forEach(function (part) {
      if (part === "..") parts.pop();
      else if (part && part !== ".") parts.push(part);
    });
    return parts.join("/");
  }
  // Labs that talk to a real database ship its login in .env. Never print it.
  function hideSecrets(path, text) {
    if (!/(^|\/)\.env$/.test(path)) return text;
    return text.replace(
      /^(\s*(?!PORT\b)[A-Z0-9_]+\s*=).*$/gim,
      "$1 (hidden)",
    );
  }

  function renderDoc(data, holder) {
    return window.docx
      .renderAsync(data, holder, holder, {
        ignoreHeight: true,
        useBase64URL: true,
      })
      .then(function () {
        holder.querySelectorAll("img").forEach(fitPicture);
      });
  }
  // docx-preview scales a cropped picture around its centre, which pushes the
  // visible part out of its box. Crop it with a wrapper instead.
  function fitPicture(img) {
    var w = parseFloat(img.style.width);
    var h = parseFloat(img.style.height);
    if (!w || !h) return;
    var crop = /rect\(([\d.-]+)% ([\d.-]+)% ([\d.-]+)% ([\d.-]+)%\)/.exec(
      img.style.clipPath,
    );
    if (!crop) {
      img.style.height = "auto";
      img.style.aspectRatio = w + " / " + h;
      return;
    }
    var top = +crop[1];
    var left = +crop[4];
    var across = (crop[2] - left) / 100;
    var down = (crop[3] - top) / 100;
    var box = el("span");
    box.style.cssText =
      "display:inline-block;position:relative;overflow:hidden;max-width:100%;vertical-align:bottom;width:" +
      w +
      "pt;aspect-ratio:" +
      w +
      " / " +
      h;
    img.replaceWith(box);
    img.style.cssText =
      "position:absolute;max-width:none;width:" +
      100 / across +
      "%;height:" +
      100 / down +
      "%;left:" +
      -left / across +
      "%;top:" +
      -top / down +
      "%";
    box.appendChild(img);
  }

  function setup(root) {
    root.classList.add("is-message");
    say(root, "Opening the lab files…", "جارٍ فتح ملفات المختبر…");
    fetch(root.dataset.zip)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.arrayBuffer();
      })
      .then(function (data) {
        return window.JSZip.loadAsync(data);
      })
      .then(function (zip) {
        show(root, zip);
      })
      .catch(function () {
        root.classList.add("is-message");
        say(
          root,
          "The files could not be shown here. Use the download button above to get the ZIP.",
          "تعذّر عرض الملفات هنا. استخدم زر التنزيل أعلاه للحصول على ملف ZIP.",
        );
      });
  }

  function show(root, zip) {
    var files = {};
    var skipped = 0;
    Object.keys(zip.files).forEach(function (name) {
      if (zip.files[name].dir) return;
      if (HIDDEN.test(name)) skipped++;
      else files[name.replace(/\\/g, "/")] = zip.files[name];
    });
    var paths = Object.keys(files);
    var needsServer = paths.some(function (p) {
      return /(^|\/)package\.json$/.test(p);
    });

    root.classList.remove("is-message");
    root.removeAttribute("data-en-text");
    root.removeAttribute("data-ar-text");
    root.textContent = "";
    var tree = el("nav", "lf-tree");
    tree.setAttribute("aria-label", "Lab files");
    var pane = el("div", "lf-pane");
    var bar = el("div", "lf-bar");
    var path = el("span", "lf-path");
    path.dir = "ltr";
    var stage = el("div", "lf-stage");
    stage.tabIndex = 0;
    bar.appendChild(path);
    pane.appendChild(bar);
    pane.appendChild(stage);
    root.appendChild(tree);
    root.appendChild(pane);

    var buttons = {};
    var turn = 0; // A slow file must not overwrite the one opened after it.
    var frame = null;

    function branch(prefix, into) {
      var dirs = {};
      var here = [];
      paths.forEach(function (p) {
        if (p.indexOf(prefix) !== 0) return;
        var rest = p.slice(prefix.length);
        var cut = rest.indexOf("/");
        if (cut < 0) here.push(p);
        else dirs[rest.slice(0, cut)] = true;
      });
      here.sort().forEach(function (p) {
        var b = el("button", "lf-file", p.slice(prefix.length));
        b.type = "button";
        b.addEventListener("click", function () {
          open(p);
        });
        buttons[p] = b;
        into.appendChild(b);
      });
      Object.keys(dirs)
        .sort()
        .forEach(function (name) {
          var d = el("details");
          // Photo folders stay closed so the code files are easy to spot.
          d.open = !/^(img|images|books|chairs)$/i.test(name);
          d.appendChild(el("summary", "", name + "/"));
          branch(prefix + name + "/", d);
          into.appendChild(d);
        });
    }
    branch("", tree);
    if (skipped)
      tree.appendChild(
        say(
          el("div", "lf-note"),
          "node_modules: " +
            skipped +
            " installed package files, not shown. They are in the ZIP.",
          "node_modules: ‏" +
            skipped +
            " ملفًا للحزم المثبّتة غير معروضة هنا، وهي موجودة في ملف ZIP.",
        ),
      );
    if (needsServer)
      tree.appendChild(
        say(
          el("div", "lf-note"),
          "This lab runs on Node.js. To run it, download the ZIP, then use npm install and node app.js.",
          "يعمل هذا المختبر على Node.js. لتشغيله نزّل ملف ZIP ثم استخدم npm install و node app.js.",
        ),
      );

    function text(p) {
      return files[p].async("string").then(function (t) {
        return hideSecrets(p, t);
      });
    }
    function dataUrl(p) {
      return files[p].async("base64").then(function (b) {
        return (
          "data:" +
          (MIME[ext(p)] || "application/octet-stream") +
          ";base64," +
          b
        );
      });
    }
    function css(p) {
      return text(p).then(function (source) {
        var jobs = {};
        source.replace(/url\(\s*["']?([^"')]+)["']?\s*\)/g, function (m, ref) {
          var target = resolve(p, ref);
          if (target && files[target]) jobs[ref] = dataUrl(target);
        });
        var refs = Object.keys(jobs);
        return Promise.all(
          refs.map(function (r) {
            return jobs[r];
          }),
        ).then(function (urls) {
          return source.replace(
            /url\(\s*["']?([^"')]+)["']?\s*\)/g,
            function (m, ref) {
              var i = refs.indexOf(ref);
              return i < 0 ? m : 'url("' + urls[i] + '")';
            },
          );
        });
      });
    }

    // One self-contained document: the page's own CSS, scripts and images inlined.
    function page(p) {
      return text(p).then(function (source) {
        var doc = new DOMParser().parseFromString(source, "text/html");
        var jobs = [];
        function each(selector, attr, fn) {
          doc.querySelectorAll(selector).forEach(function (node) {
            var target = resolve(p, node.getAttribute(attr));
            if (target && files[target]) jobs.push(fn(node, target));
          });
        }
        each('link[rel~="stylesheet"][href]', "href", function (node, target) {
          return css(target).then(function (source) {
            var style = doc.createElement("style");
            style.textContent = source;
            node.replaceWith(style);
          });
        });
        each("script[src], img[src], source[src]", "src", function (n, target) {
          return dataUrl(target).then(function (url) {
            n.setAttribute("src", url);
          });
        });
        each("a[href]", "href", function (node, target) {
          node.setAttribute("data-lab-file", target);
          return null;
        });
        return Promise.all(jobs).then(function () {
          var script = doc.createElement("script");
          script.textContent =
            'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-lab-file]");' +
            'if(a){e.preventDefault();parent.postMessage({labFile:a.getAttribute("data-lab-file")},"*")}});';
          doc.head.appendChild(script);
          return "<!doctype html>" + doc.documentElement.outerHTML;
        });
      });
    }
    window.addEventListener("message", function (e) {
      if (
        frame &&
        e.source === frame.contentWindow &&
        e.data &&
        files[e.data.labFile]
      )
        open(e.data.labFile);
    });

    function code(source) {
      var box = el("div", "lf-code");
      var lines = source.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n");
      var gutter = el(
        "pre",
        "lf-lines",
        lines
          .map(function (_, i) {
            return i + 1;
          })
          .join("\n"),
      );
      gutter.setAttribute("aria-hidden", "true");
      box.appendChild(gutter);
      box.appendChild(el("pre", "", lines.join("\n")));
      return box;
    }

    function open(p, asCode) {
      var mine = ++turn;
      var live = HTML.test(p) && !needsServer;
      Object.keys(buttons).forEach(function (k) {
        if (k === p) buttons[k].setAttribute("aria-current", "true");
        else buttons[k].removeAttribute("aria-current");
      });
      for (var up = buttons[p].parentNode; up !== tree; up = up.parentNode)
        up.open = true;
      path.textContent = p;
      while (bar.children.length > 1) bar.removeChild(bar.lastChild);
      frame = null;

      function put(node) {
        if (mine !== turn) return;
        stage.textContent = "";
        stage.scrollTop = 0;
        stage.appendChild(node);
        stage.setAttribute("data-ready", p);
      }
      function fail() {
        put(
          say(
            el("div", "lf-message"),
            "This file can't be shown here. It is included in the ZIP.",
            "لا يمكن عرض هذا الملف هنا، وهو موجود داخل ملف ZIP.",
          ),
        );
      }
      function button(en, ar, pressed, act) {
        var b = say(el("button"), en, ar);
        b.type = "button";
        if (pressed != null) b.setAttribute("aria-pressed", String(pressed));
        b.addEventListener("click", function () {
          act(b);
        });
        bar.appendChild(b);
      }

      stage.removeAttribute("data-ready");
      if (live) {
        button("Preview", "معاينة", !asCode, function () {
          open(p);
        });
        button("Code", "الكود", !!asCode, function () {
          open(p, true);
        });
      }
      if (live && !asCode) {
        page(p)
          .then(function (source) {
            if (mine !== turn) return;
            frame = el("iframe");
            // No allow-same-origin: lab code can't touch the visitor's session.
            frame.setAttribute(
              "sandbox",
              "allow-scripts allow-forms allow-modals allow-popups",
            );
            frame.title = p;
            frame.srcdoc = source;
            put(frame);
          })
          .catch(fail);
      } else if (/\.docx$/i.test(p)) {
        files[p]
          .async("arraybuffer")
          .then(function (data) {
            var holder = el("div", "lf-doc");
            return renderDoc(data, holder).then(function () {
              put(holder);
            });
          })
          .catch(fail);
      } else if (IMAGE.test(p)) {
        dataUrl(p)
          .then(function (url) {
            var box = el("div", "lf-image");
            var img = el("img");
            img.alt = p.split("/").pop();
            img.src = url;
            box.appendChild(img);
            put(box);
          })
          .catch(fail);
      } else if (TEXT.test(p)) {
        text(p)
          .then(function (source) {
            if (mine !== turn) return;
            if (!source.trim())
              return put(
                say(
                  el("div", "lf-message"),
                  "This file is empty. You fill it in during the lab.",
                  "هذا الملف فارغ، وتكتب محتواه أثناء المختبر.",
                ),
              );
            put(code(source));
            button("Copy", "نسخ", null, function (b) {
              navigator.clipboard.writeText(source).then(function () {
                say(b, "Copied", "تم النسخ");
              });
            });
          })
          .catch(fail);
      } else fail();
    }

    function first(re) {
      return paths.find(function (p) {
        return re.test(p);
      });
    }
    var start =
      (files[root.dataset.open] && root.dataset.open) ||
      first(/\.docx$/i) ||
      first(/(^|\/)app\.js$/) ||
      first(HTML) ||
      paths[0];
    if (start) open(start);
  }

  window.LabFiles = { renderDoc: renderDoc };

  function boot() {
    var roots = document.querySelectorAll(".lab-files[data-zip]");
    if (!roots.length) return;
    var style = el("style", "", STYLE);
    document.head.appendChild(style);
    roots.forEach(setup);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
