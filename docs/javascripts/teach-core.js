/**
 * Shared helpers for the instructor portal (/instructor/), the course player
 * (/learn/) and the instructor admin page (/admin/instructors/).
 *
 * Exposes window.Teach: Firebase readiness, Arabic/English strings, money and
 * date formatting, small DOM builders, a modal and toasts, terms, and the
 * chunked R2 video uploader that talks to the course-access Worker
 * (workers/course-access/src/teach.js).
 */
(function () {
  "use strict";
  if (window.Teach) return;

  // ------------------------------------------------------------- language --
  function lang() {
    try {
      var v = localStorage.getItem("shoug-lang");
      return v === "en" ? "en" : "ar";
    } catch (e) {
      return "ar";
    }
  }
  function setLang(v) {
    try {
      localStorage.setItem("shoug-lang", v);
    } catch (e) {}
    applyDir();
  }
  function applyDir() {
    var l = lang();
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  }
  applyDir();
  // t("Arabic", "English") – every string is written in both languages inline.
  function t(ar, en) {
    return lang() === "ar" ? ar : en;
  }

  // ------------------------------------------------------------- firebase --
  function ready() {
    return new Promise(function (resolve) {
      if (window.__shoug_fb) return resolve(window.__shoug_fb);
      window.addEventListener(
        "shoug:fb",
        function () {
          resolve(window.__shoug_fb);
        },
        { once: true },
      );
    });
  }
  function signIn() {
    if (typeof window.__shougOpenAuthModal === "function")
      window.__shougOpenAuthModal();
  }

  // ---------------------------------------------------------------- dom ----
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "text") node.textContent = v;
      else if (k === "class") node.className = v;
      else if (k === "style") node.style.cssText = v;
      else if (k.slice(0, 2) === "on" && typeof v === "function")
        node.addEventListener(k.slice(2), v);
      else if (k === "html")
        node.innerHTML = v; // only ever trusted markup (icons)
      else node.setAttribute(k, v === true ? "" : v);
    });
    (Array.isArray(children) ? children : children == null ? [] : [children])
      .flat(Infinity)
      .forEach(function (c) {
        if (c == null || c === false) return;
        node.appendChild(
          typeof c === "string" || typeof c === "number"
            ? document.createTextNode(String(c))
            : c,
        );
      });
    return node;
  }
  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
  }

  var ICONS = {
    home: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    wallet:
      '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/><path d="M6 6V5a2 2 0 0 1 2-2h9"/>',
    video:
      '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',
    users:
      '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 7"/>',
    book: '<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M5 17a2 2 0 0 1 2-2h12"/>',
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff:
      '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6"/>',
    lines: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    out: '<path d="M10 17l5-5-5-5M15 12H3M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/>',
    external:
      '<path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>',
    thumbUp:
      '<path d="M7 10v11H3V10zM7 10l4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2l-2 7a2 2 0 0 1-2 2H7"/>',
    thumbDown:
      '<path d="M17 14V3h4v11zM17 14l-4 7a2 2 0 0 1-3-2l1-5H5a2 2 0 0 1-2-2l2-7a2 2 0 0 1 2-2h10"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    checkBox:
      '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    megaphone:
      '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1zM17 8a5 5 0 0 1 0 8"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  };
  function icon(name, cls) {
    var span = document.createElement("span");
    span.className = "ip-icon" + (cls ? " " + cls : "");
    span.setAttribute("aria-hidden", "true");
    span.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      (ICONS[name] || "") +
      "</svg>";
    return span;
  }

  // ----------------------------------------------------------- formatting --
  function locale() {
    return lang() === "ar" ? "ar-SA-u-nu-latn" : "en-GB";
  }
  // Amounts are stored in halalas (integers).
  function money(halalas) {
    var n = (Number(halalas) || 0) / 100;
    return (
      n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) +
      " " +
      t("ر.س", "SAR")
    );
  }
  function num(n) {
    return (Number(n) || 0).toLocaleString("en-US");
  }
  function toDate(v) {
    if (!v) return null;
    if (v instanceof Date) return v;
    if (typeof v.toDate === "function") return v.toDate();
    if (typeof v.seconds === "number") return new Date(v.seconds * 1000);
    var d = new Date(v);
    return isNaN(d) ? null : d;
  }
  function day(v) {
    var d = toDate(v);
    return d ? d.toISOString().slice(0, 10) : "—";
  }
  function dateTime(v) {
    var d = toDate(v);
    return d
      ? d.toLocaleString(locale(), { dateStyle: "medium", timeStyle: "short" })
      : "—";
  }
  function ago(v) {
    var d = toDate(v);
    if (!d) return "";
    var s = Math.round((Date.now() - d.getTime()) / 1000);
    var rtf = new Intl.RelativeTimeFormat(lang(), { numeric: "auto" });
    if (s < 60) return rtf.format(-s, "second");
    if (s < 3600) return rtf.format(-Math.round(s / 60), "minute");
    if (s < 86400) return rtf.format(-Math.round(s / 3600), "hour");
    if (s < 86400 * 30) return rtf.format(-Math.round(s / 86400), "day");
    return day(d);
  }
  function duration(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    var h = Math.floor(sec / 3600),
      m = Math.floor((sec % 3600) / 60),
      s = sec % 60;
    var pad = function (x) {
      return String(x).padStart(2, "0");
    };
    return h ? h + ":" + pad(m) + ":" + pad(s) : m + ":" + pad(s);
  }
  function parseDuration(text) {
    var parts = String(text || "")
      .trim()
      .split(":")
      .map(Number);
    if (!parts.length || parts.some(isNaN)) return null;
    return parts.reduce(function (acc, p) {
      return acc * 60 + p;
    }, 0);
  }
  function pct(part, whole) {
    return whole ? Math.round((part / whole) * 100) + "%" : "—";
  }
  function initials(name) {
    var n = String(name || "?").trim();
    return n ? n[0].toUpperCase() : "?";
  }
  function id() {
    var b = crypto.getRandomValues(new Uint8Array(10));
    return Array.from(b, function (x) {
      return x.toString(36).padStart(2, "0");
    })
      .join("")
      .slice(0, 16);
  }

  // ---------------------------------------------------------------- terms --
  // teachTerms: {name, start}. A term runs until the next one starts.
  function termsFrom(docs) {
    var terms = docs
      .map(function (d) {
        var x = typeof d.data === "function" ? d.data() : d;
        return { id: d.id, name: x.name, start: toDate(x.start) };
      })
      .filter(function (x) {
        return x.start;
      })
      .sort(function (a, b) {
        return a.start - b.start;
      });
    terms.forEach(function (term, i) {
      term.end = terms[i + 1] ? terms[i + 1].start : new Date(8640000000000000);
    });
    return terms;
  }
  function currentTerm(terms) {
    var now = new Date();
    for (var i = terms.length - 1; i >= 0; i--)
      if (terms[i].start <= now) return terms[i];
    return terms[0] || null;
  }
  function inTerm(term, v) {
    var d = toDate(v);
    if (!term) return true;
    return d && d >= term.start && d < term.end;
  }
  function termWeek(term) {
    if (!term) return 0;
    return Math.max(
      1,
      Math.floor((Date.now() - term.start) / (7 * 86400000)) + 1,
    );
  }

  // ---------------------------------------------------------------- toast --
  function toast(text, kind) {
    var host = document.getElementById("ip-toasts");
    if (!host) {
      host = el("div", {
        id: "ip-toasts",
        class: "ip-toasts",
        role: "status",
        "aria-live": "polite",
      });
      document.body.appendChild(host);
    }
    var item = el("div", {
      class: "ip-toast" + (kind ? " ip-toast-" + kind : ""),
      text: text,
    });
    host.appendChild(item);
    setTimeout(function () {
      item.classList.add("ip-toast-out");
      setTimeout(function () {
        item.remove();
      }, 300);
    }, 3800);
  }
  function errorText(error) {
    if (error && error.code === "permission-denied")
      return t(
        "ما عندك صلاحية لهذا الإجراء. تأكد إنك داخل بالحساب الصحيح.",
        "You don't have permission for that. Check you're signed in with the right account.",
      );
    if (
      error &&
      error.message &&
      /^[^\s]+:/.test(error.message) === false &&
      error.userMessage
    )
      return error.userMessage;
    return t(
      "صار خطأ. تأكد من الاتصال وحاول مرة ثانية.",
      "Something went wrong. Check your connection and try again.",
    );
  }
  function fail(error) {
    console.error(error);
    toast(
      error && error.userMessage ? error.userMessage : errorText(error),
      "error",
    );
  }

  // ---------------------------------------------------------------- modal --
  // modal({title, body: Node, actions: [{label, primary, danger, onClick}], wide})
  // onClick may return a promise; returning false keeps the modal open.
  function modal(opts) {
    var previous = document.activeElement;
    var backdrop = el("div", { class: "ip-modal-backdrop" });
    var box = el("div", {
      class: "ip-modal" + (opts.wide ? " ip-modal-wide" : ""),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": opts.title,
    });
    function close() {
      backdrop.remove();
      document.removeEventListener("keydown", onKey);
      if (previous && previous.focus) previous.focus();
      if (opts.onClose) opts.onClose();
    }
    function onKey(e) {
      if (e.key === "Escape") close();
    }
    var footer = el(
      "div",
      { class: "ip-modal-actions" },
      (opts.actions || []).map(function (a) {
        var b = el("button", {
          type: "button",
          class:
            "ip-btn" +
            (a.primary ? " ip-btn-primary" : "") +
            (a.danger ? " ip-btn-danger" : ""),
          text: a.label,
        });
        b.addEventListener("click", function () {
          if (!a.onClick) return close();
          b.disabled = true;
          Promise.resolve(a.onClick(close))
            .then(function (keep) {
              b.disabled = false;
              if (keep !== false) close();
            })
            .catch(function (e) {
              b.disabled = false;
              fail(e);
            });
        });
        return b;
      }),
    );
    box.append(
      el("div", { class: "ip-modal-head" }, [
        el("h2", { text: opts.title }),
        el(
          "button",
          {
            type: "button",
            class: "ip-icon-btn",
            "aria-label": t("إغلاق", "Close"),
            onclick: close,
          },
          icon("close"),
        ),
      ]),
      el("div", { class: "ip-modal-body" }, opts.body),
      footer,
    );
    backdrop.appendChild(box);
    backdrop.addEventListener("mousedown", function (e) {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(backdrop);
    var first = box.querySelector(
      "input, textarea, select, .ip-modal-body button",
    );
    (first || box.querySelector(".ip-modal-actions button") || box).focus();
    return { close: close, box: box };
  }
  function confirmBox(title, text, label) {
    return new Promise(function (resolve) {
      var done = false;
      modal({
        title: title,
        body: el("p", { text: text }),
        onClose: function () {
          if (!done) resolve(false);
        },
        actions: [
          { label: t("إلغاء", "Cancel") },
          {
            label: label || t("تأكيد", "Confirm"),
            danger: true,
            onClick: function () {
              done = true;
              resolve(true);
            },
          },
        ],
      });
    });
  }
  function field(label, input, hint) {
    return el("label", { class: "ip-field" }, [
      el("span", { class: "ip-field-label", text: label }),
      input,
      hint ? el("span", { class: "ip-field-hint", text: hint }) : null,
    ]);
  }

  // --------------------------------------------------------------- upload --
  // Uploads a File to R2 through the Worker in equal parts. onProgress(0..1).
  // Returns {key, size}. Pass an AbortSignal to cancel.
  function api(path, token, body, method) {
    return fetch(path, {
      method: method || "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: body == null ? undefined : JSON.stringify(body),
    }).then(function (r) {
      return r
        .json()
        .catch(function () {
          return {};
        })
        .then(function (data) {
          if (!r.ok) {
            var e = new Error("http-" + r.status);
            e.userMessage = data.error;
            throw e;
          }
          return data;
        });
    });
  }
  function uploadVideo(user, course, lessonId, file, onProgress, signal) {
    var token, start;
    return user
      .getIdToken()
      .then(function (tk) {
        token = tk;
        return api("/api/teach/upload/start", token, {
          course: course,
          lessonId: lessonId,
          name: file.name,
          type: file.type,
          size: file.size,
        });
      })
      .then(function (s) {
        start = s;
        var total = Math.ceil(file.size / s.partSize);
        var parts = [];
        var sent = 0;
        function send(n, attempt) {
          if (signal && signal.aborted)
            return Promise.reject(new DOMException("aborted", "AbortError"));
          var chunk = file.slice(
            (n - 1) * s.partSize,
            Math.min(file.size, n * s.partSize),
          );
          return user
            .getIdToken()
            .then(function (tk) {
              return new Promise(function (resolve, reject) {
                var xhr = new XMLHttpRequest();
                xhr.open(
                  "PUT",
                  "/api/teach/upload/part?key=" +
                    encodeURIComponent(s.key) +
                    "&uploadId=" +
                    encodeURIComponent(s.uploadId) +
                    "&part=" +
                    n,
                );
                xhr.setRequestHeader("Authorization", "Bearer " + tk);
                xhr.upload.onprogress = function (e) {
                  if (onProgress)
                    onProgress(Math.min(0.99, (sent + e.loaded) / file.size));
                };
                xhr.onload = function () {
                  if (xhr.status === 200) {
                    sent += chunk.size;
                    resolve(JSON.parse(xhr.responseText));
                  } else reject(new Error("part-" + xhr.status));
                };
                xhr.onerror = function () {
                  reject(new Error("network"));
                };
                if (signal)
                  signal.addEventListener(
                    "abort",
                    function () {
                      xhr.abort();
                      reject(new DOMException("aborted", "AbortError"));
                    },
                    { once: true },
                  );
                xhr.send(chunk);
              });
            })
            .catch(function (e) {
              if (e.name === "AbortError" || attempt >= 3) throw e;
              return new Promise(function (r) {
                setTimeout(r, 1500 * (attempt + 1));
              }).then(function () {
                return send(n, attempt + 1);
              });
            });
        }
        var chain = Promise.resolve();
        for (var n = 1; n <= total; n++)
          (function (n) {
            chain = chain.then(function () {
              return send(n, 0).then(function (p) {
                parts.push(p);
              });
            });
          })(n);
        return chain.then(function () {
          return api("/api/teach/upload/complete", token, {
            key: s.key,
            uploadId: s.uploadId,
            parts: parts,
          });
        });
      })
      .then(function (done) {
        if (onProgress) onProgress(1);
        return done;
      })
      .catch(function (e) {
        if (start)
          api("/api/teach/upload/abort", token, {
            key: start.key,
            uploadId: start.uploadId,
          }).catch(function () {});
        throw e;
      });
  }
  function deleteVideo(user, key) {
    return user.getIdToken().then(function (tk) {
      return api("/api/teach/video/delete", tk, { key: key });
    });
  }
  // Sets the HttpOnly playback cookie; returns what the caller may do.
  function playbackSession(user, course) {
    return user.getIdToken().then(function (tk) {
      return fetch("/api/teach/session", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: tk, course: course }),
      }).then(function (r) {
        return r.ok ? r.json() : { watch: false, edit: false };
      });
    });
  }
  // Reads duration and a small JPEG frame from a local video file.
  function inspectVideo(file) {
    return new Promise(function (resolve) {
      var video = document.createElement("video");
      var url = URL.createObjectURL(file);
      var finished = false;
      function done(result) {
        if (finished) return;
        finished = true;
        URL.revokeObjectURL(url);
        resolve(result);
      }
      video.preload = "metadata";
      video.muted = true;
      video.playsInline = true;
      video.src = url;
      video.onloadedmetadata = function () {
        var d = video.duration;
        video.currentTime = Math.min(3, (d || 1) / 3);
        video.onseeked = function () {
          try {
            var w = 320,
              h = Math.round((video.videoHeight / video.videoWidth) * w) || 180;
            var c = document.createElement("canvas");
            c.width = w;
            c.height = h;
            c.getContext("2d").drawImage(video, 0, 0, w, h);
            done({ duration: d, thumb: c.toDataURL("image/jpeg", 0.7) });
          } catch (e) {
            done({ duration: d, thumb: "" });
          }
        };
      };
      video.onerror = function () {
        done({ duration: 0, thumb: "" });
      };
      setTimeout(function () {
        done({ duration: video.duration || 0, thumb: "" });
      }, 15000);
    });
  }

  // ---------------------------------------------------------------- theme --
  function isLight() {
    try {
      return localStorage.getItem("shoug-theme") === "light";
    } catch (e) {
      return false;
    }
  }
  function applyTheme() {
    document.body.classList.toggle("shoug-light-mode", isLight());
  }
  function toggleTheme() {
    try {
      localStorage.setItem("shoug-theme", isLight() ? "dark" : "light");
      localStorage.removeItem("shoug-theme-auto");
    } catch (e) {}
    applyTheme();
  }

  window.Teach = {
    lang: lang,
    setLang: setLang,
    t: t,
    ready: ready,
    signIn: signIn,
    el: el,
    clear: clear,
    icon: icon,
    money: money,
    num: num,
    toDate: toDate,
    day: day,
    dateTime: dateTime,
    ago: ago,
    duration: duration,
    parseDuration: parseDuration,
    pct: pct,
    initials: initials,
    id: id,
    termsFrom: termsFrom,
    currentTerm: currentTerm,
    inTerm: inTerm,
    termWeek: termWeek,
    toast: toast,
    fail: fail,
    errorText: errorText,
    modal: modal,
    confirm: confirmBox,
    field: field,
    uploadVideo: uploadVideo,
    deleteVideo: deleteVideo,
    playbackSession: playbackSession,
    inspectVideo: inspectVideo,
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    isLight: isLight,
  };
})();
