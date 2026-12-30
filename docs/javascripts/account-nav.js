/**
 * The student pages' tabs, defined once (GROUPS below) and drawn on:
 *   - the account header firebase-auth.js builds (#shoug-app-nav),
 *   - the Schedule Planner's top bar ([data-student-nav]),
 *   - the academic plan grids, which have no site header of their own.
 *
 * firebase-auth.js still builds the bar itself with a flat list of tabs, which
 * this script replaces. The live site serves firebase-auth.js from the
 * course-access Worker's bundled copy, so tabs kept here ship without a Worker
 * deploy. The avatar menu in firebase-auth.js has one link per area; the other
 * pages are reached from these tabs, so every page must be listed here.
 */
(function () {
  "use strict";

  var path = location.pathname;
  var uid = null;

  // Reads "Claude connected" once it is (see "Claude" below).
  var CLAUDE = [
    "Connect Claude",
    "ربط Claude",
    "/account/claude/",
    /^\/account\/claude/,
  ];

  // Each entry: [English, Arabic, href, does this page belong to it?]
  var GROUPS = [
    { link: ["Home", "الرئيسية", "/", /^$/] },
    {
      label: ["Planning", "التخطيط"],
      items: [
        ["My Plan", "خطتي الدراسية", planGridHref, /^\/academic-plan-themes\//],
        [
          "Schedule Planner",
          "مخطط الجدول",
          "/academics/schedule-planner/",
          /^\/academics\/schedule-planner/,
        ],
        ["Calendar", "التقويم", "/account/calendar/", /^\/account\/calendar/],
      ],
    },
    {
      label: ["Progress", "التقدم"],
      items: [
        [
          "My Progress",
          "تقدمي",
          "/account/",
          /^\/account(\/course.*|\/index\.html|\/)?$/,
        ],
        [
          "My Transcript",
          "سجلي الأكاديمي",
          "/account/transcript/",
          /^\/account\/transcript/,
        ],
        [
          "Study Analytics",
          "تحليلات الدراسة",
          "/account/analytics/",
          /^\/account\/analytics/,
        ],
        CLAUDE,
      ],
    },
    {
      label: ["Community", "المجتمع"],
      items: [
        [
          "Discussions",
          "النقاشات",
          "/community/",
          /^\/community(\/|\/index\.html)?$/,
        ],
        ["Friends", "الأصدقاء", "/community/friends/", /^\/community\/friends/],
        ["My Profile", "ملفي الشخصي", profileHref, /^\/community\/profile/],
      ],
    },
    { link: ["Bookmarks", "المحفوظات", "/bookmarks/", /^\/bookmarks/] },
  ];

  function isArabic() {
    return (document.documentElement.lang || "").indexOf("ar") === 0;
  }

  function profileHref() {
    return uid ? "/community/profile/?u=" + encodeURIComponent(uid) : "";
  }

  // Same choice as planGridHref() in firebase-auth.js: the account's major and
  // track, else the plan picked on the transcript page, else the grid the
  // student has filled in, else the picker.
  var PLAN_GRID_KEYS = {
    "cs-ai": "shoug_academic_plan_grid_cs_ai_v1",
    "cs-cys": "shoug_academic_plan_grid_cs_cys_v1",
    "cs-dx": "shoug_academic_plan_grid_cs_dx_v1",
    cs: "shoug_academic_plan_grid_cs_v1",
    "is-ai": "shoug_academic_plan_grid_is_ai_v1",
    "se-ai": "shoug_academic_plan_grid_se_ai_v1",
    "se-dx": "shoug_academic_plan_grid_se_dx_v1",
    "se-cys": "shoug_academic_plan_grid_v4",
    se: "shoug_academic_plan_grid_se_v1",
  };
  function planGridHref() {
    try {
      var account = localStorage.getItem("shoug-account-plan");
      if (account && PLAN_GRID_KEYS[account])
        return "/academic-plan-themes/" + account + "/grid.html";
      var picked =
        /^(cs-ai|cs-cys|cs-dx|cs|se-ai|se-dx|se-cys|se|is-ai)(?:\/classic)?$/.exec(
          localStorage.getItem("shoug-transcript-plan") || "",
        );
      if (picked) return "/academic-plan-themes/" + picked[1] + "/grid.html";
      var best = null,
        bestCount = 0;
      Object.keys(PLAN_GRID_KEYS).forEach(function (plan) {
        var saved = JSON.parse(
          localStorage.getItem(PLAN_GRID_KEYS[plan]) || "null",
        );
        var count =
          saved && saved.statusMap ? Object.keys(saved.statusMap).length : 0;
        if (count > bestCount) {
          best = plan;
          bestCount = count;
        }
      });
      if (best) return "/academic-plan-themes/" + best + "/grid.html";
    } catch (e) {}
    return "/academic-plan-themes/academic-plan/";
  }

  // ── Drawing ───────────────────────────────────────────────────────────────

  var CSS = [
    ".sn{--sn-bg:#0f0b18;--sn-text:#f8f7fb;--sn-muted:#a7a2b3;--sn-line:rgba(255,255,255,.14);--sn-accent:var(--sg-accent,#b829ea);display:flex;align-items:stretch;flex:0 0 auto;min-height:100%}",
    "body.shoug-light-mode .sn,html[data-theme=light] .sn{--sn-bg:#fff;--sn-text:#16111f;--sn-muted:#4a4258;--sn-line:rgba(0,0,0,.14)}",
    "[data-student-nav] .sn{--sn-bg:var(--surface);--sn-text:var(--text);--sn-muted:var(--muted);--sn-line:var(--border)}",
    ".sn-bar .sn{--sn-bg:var(--panel);--sn-text:var(--text);--sn-muted:var(--muted);--sn-line:var(--border)}",
    ".sn-group{display:flex}",
    ".sn .sn-top{display:flex;align-items:center;gap:7px;flex:none;margin:0;padding:0 18px;border:0;border-bottom:2px solid transparent;border-radius:0;background:none;color:var(--sn-muted);font:700 .72rem/1.2 'JetBrains Mono',monospace;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;white-space:nowrap;cursor:pointer}",
    ".sn .sn-top:hover,.sn .sn-top[aria-expanded=true]{color:var(--sn-accent)}",
    ".sn .sn-top.active{color:var(--sn-accent);border-bottom-color:var(--sn-accent)}",
    ".sn .sn-top:focus-visible,.sn-menu .sn-item:focus-visible{outline:2px solid var(--sn-accent);outline-offset:-3px}",
    ".sn-caret{width:6px;height:6px;margin-top:-4px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}",
    "[aria-expanded=true]>.sn-caret{margin-top:3px;transform:rotate(225deg)}",
    ".sn-menu{position:fixed;z-index:100000;min-width:210px;padding:6px;background:var(--sn-bg);border:1px solid var(--sn-line);border-radius:4px;box-shadow:0 14px 36px rgba(0,0,0,.28)}",
    ".sn-menu[hidden]{display:none}",
    ".sn-menu .sn-item{display:flex;align-items:center;min-height:42px;padding:0 14px;border:0;border-inline-start:2px solid transparent;color:var(--sn-text);font:600 .78rem/1.3 'JetBrains Mono',monospace;letter-spacing:.03em;text-transform:none;text-decoration:none;white-space:nowrap}",
    ".sn-menu .sn-item:hover{color:var(--sn-accent);background:color-mix(in srgb,var(--sn-accent) 10%,transparent)}",
    ".sn-menu .sn-item[aria-current]{color:var(--sn-accent);border-inline-start-color:var(--sn-accent)}",
    "html[dir=rtl] .sn .sn-top,html[dir=rtl] .sn-menu .sn-item{font-family:'IBM Plex Sans Arabic',Tajawal,sans-serif;font-size:.85rem;letter-spacing:0}",
    "[data-student-nav]{-webkit-mask-image:none!important;mask-image:none!important}",
    // The plan grids: full width across the top, cancelling the body's padding.
    ".sn-bar{display:flex;height:54px;margin:-28px -16px 20px;overflow-x:auto;scrollbar-width:none;background:var(--panel);border-bottom:1px solid var(--border)}",
    ".sn-bar::-webkit-scrollbar{display:none}",
    "@media(max-width:900px){.sn-bar{margin:-18px -12px 14px}}",
    "@media(max-width:600px){.sn .sn-top{padding:0 9px;gap:5px;font-size:.66rem;letter-spacing:.02em}}",
    "@media print{.sn-bar{display:none}}",
  ].join("\n");

  function injectStyles() {
    if (document.getElementById("student-nav-css")) return;
    var style = document.createElement("style");
    style.id = "student-nav-css";
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function text(entry) {
    return entry[isArabic() ? 1 : 0];
  }
  function hrefOf(entry) {
    return typeof entry[2] === "function" ? entry[2]() : entry[2];
  }

  function makeLink(entry, className) {
    var a = document.createElement("a");
    a.className = className;
    a._entry = entry;
    if (entry[3].test(path)) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
    return a;
  }

  function build() {
    var root = document.createElement("div");
    root.className = "sn";
    GROUPS.forEach(function (group, i) {
      if (group.link) {
        root.appendChild(makeLink(group.link, "sn-top"));
        return;
      }
      var wrap = document.createElement("div");
      wrap.className = "sn-group";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sn-top";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", "sn-menu-" + i);
      var name = document.createElement("span");
      name._entry = group.label;
      var caret = document.createElement("span");
      caret.className = "sn-caret";
      caret.setAttribute("aria-hidden", "true");
      btn.append(name, caret);
      var menu = document.createElement("div");
      menu.className = "sn-menu";
      menu.id = "sn-menu-" + i;
      menu.hidden = true;
      group.items.forEach(function (entry) {
        var link = makeLink(entry, "sn-item");
        if (link.classList.contains("active")) btn.classList.add("active");
        menu.appendChild(link);
      });
      btn.addEventListener("click", function (e) {
        var opening = menu.hidden;
        closeMenus();
        if (!opening) return;
        openMenu(btn, menu);
        // Opened from the keyboard: the menu is no longer next in tab order.
        if (e.detail === 0) menu.querySelector("a").focus();
      });
      wrap.append(btn, menu);
      root.appendChild(wrap);
    });
    return root;
  }

  /** Text and links that depend on the language, the plan or the account. */
  function refresh() {
    document.querySelectorAll(".sn *, .sn-menu *").forEach(function (el) {
      if (!el._entry) return;
      el.textContent = text(el._entry);
      if (el.tagName !== "A") return;
      var href = hrefOf(el._entry);
      // No profile to link to until there's an account.
      el.style.display = href ? "" : "none";
      if (href) el.setAttribute("href", href);
    });
    // The buttons on the Calendar and My Progress pages.
    document.querySelectorAll("[data-claude-link]").forEach(function (el) {
      el.textContent = text(CLAUDE);
      // arabic-localization.js swaps between these two.
      el.setAttribute("data-ar-text", CLAUDE[1]);
      el.dataset.arOriginalHtml = CLAUDE[0];
    });
  }

  // ── Claude ────────────────────────────────────────────────────────────────

  // The answer is kept in this browser for an hour, and only pages with a
  // Connect Claude button ask for a new one: each check costs the connector a
  // KV list, which Cloudflare limits per day. connect-claude.js writes the same
  // key when the student connects or disconnects.
  var CLAUDE_KEY = "shoug-claude";

  function savedClaude() {
    try {
      var saved = JSON.parse(localStorage.getItem(CLAUDE_KEY) || "null");
      return saved && uid && saved.uid === uid ? saved : null;
    } catch (e) {
      return null;
    }
  }
  function showClaude() {
    var saved = savedClaude(),
      on = Boolean(saved && saved.on);
    CLAUDE[0] = on ? "Claude connected" : "Connect Claude";
    CLAUDE[1] = on ? "Claude مرتبط" : "ربط Claude";
    refresh();
  }
  function checkClaude(user) {
    var saved = savedClaude();
    if (!user || !document.querySelector("[data-claude-link]")) return;
    if (saved && Date.now() - saved.at < 3600000) return;
    user
      .getIdToken()
      .then(function (token) {
        return fetch("https://mcp.shoug-tech.com/connect/list", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken: token }),
        });
      })
      .then(function (res) {
        if (!res.ok) throw 0;
        return res.json();
      })
      .then(function (b) {
        localStorage.setItem(
          CLAUDE_KEY,
          JSON.stringify({
            uid: user.uid,
            on: b.connections.length > 0,
            at: Date.now(),
          }),
        );
        showClaude();
      })
      .catch(function () {});
  }
  // Connected or disconnected on this page, or in another tab.
  document.addEventListener("shoug:claude", showClaude);
  window.addEventListener("storage", function (e) {
    if (e.key === CLAUDE_KEY) showClaude();
  });

  // ── Menus ─────────────────────────────────────────────────────────────────

  // An open menu lives at the end of <body>, not in its bar: the bars scroll
  // sideways, and iOS Safari can clip a fixed element inside a scrolling one,
  // leaving a menu that is open but can't be seen or tapped.
  var VARS = ["bg", "text", "muted", "line", "accent"];
  var current = null; // { btn, menu, x, y } while a menu is open

  function openMenu(btn, menu) {
    var theme = getComputedStyle(btn.closest(".sn"));
    VARS.forEach(function (name) {
      name = "--sn-" + name;
      menu.style.setProperty(name, theme.getPropertyValue(name));
    });
    document.body.appendChild(menu);
    menu.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    // Rects include the large-screen page zoom (site-shell.css); CSS px don't.
    var zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    var b = btn.getBoundingClientRect();
    var width = menu.getBoundingClientRect().width;
    var left =
      document.documentElement.dir === "rtl" ? b.right - width : b.left;
    left = Math.max(8, Math.min(left, window.innerWidth - width - 8));
    menu.style.left = left / zoom + "px";
    menu.style.top = b.bottom / zoom + "px";
    current = { btn: btn, menu: menu, x: b.left, y: b.top };
  }

  function closeMenus() {
    if (!current) return;
    var open = current;
    current = null;
    open.btn.setAttribute("aria-expanded", "false");
    open.menu.hidden = true;
    // Back beside its button, or gone if the bar was removed meanwhile.
    if (open.btn.isConnected) open.btn.after(open.menu);
    else open.menu.remove();
  }

  // Phones fire resize and scroll events when the address bar slides or the page
  // settles after a tap, so only close once the button has really moved.
  function closeIfMoved() {
    if (!current) return;
    var b = current.btn.getBoundingClientRect();
    if (Math.abs(b.left - current.x) > 4 || Math.abs(b.top - current.y) > 4)
      closeMenus();
  }

  function outsideMenu(e) {
    if (!current) return;
    if (!current.menu.contains(e.target) && !current.btn.contains(e.target))
      closeMenus();
  }

  document.addEventListener("pointerdown", outsideMenu, true);
  document.addEventListener("focusin", outsideMenu);
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!current) return;
    var btn = current.btn;
    closeMenus();
    btn.focus();
  });
  window.addEventListener("resize", closeIfMoved);
  // Capture: also hears the bar itself scrolling sideways.
  document.addEventListener("scroll", closeIfMoved, true);

  // ── Placing ───────────────────────────────────────────────────────────────

  function place() {
    if (current && !current.btn.isConnected) closeMenus();
    var appNav = document.getElementById("shoug-app-nav");
    if (appNav && !appNav.querySelector(".sn")) {
      appNav.querySelectorAll(".shoug-app-tab").forEach(function (tab) {
        tab.remove();
      });
      appNav.insertBefore(build(), appNav.firstChild);
      refresh();
    }
    var planner = document.querySelector("[data-student-nav]");
    if (planner && !planner.querySelector(".sn")) {
      planner.replaceChildren(build());
      refresh();
    }
    if (
      /^\/academic-plan-themes\/[^/]+\/grid\.html$/.test(path) &&
      document.body &&
      !document.querySelector(".sn-bar")
    ) {
      var bar = document.createElement("nav");
      bar.className = "sn-bar";
      bar.setAttribute("aria-label", "Student pages");
      bar.appendChild(build());
      document.body.insertBefore(bar, document.body.firstChild);
      refresh();
    }
  }

  injectStyles();
  place();
  // firebase-auth.js adds and removes its bar as the visitor signs in and out.
  new MutationObserver(place).observe(document.body, { childList: true });
  new MutationObserver(refresh).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  document.addEventListener("shoug:account-plan", refresh);

  function watchAccount() {
    window.__shoug_fb.auth().onAuthStateChanged(function (user) {
      uid = user ? user.uid : null;
      showClaude();
      checkClaude(user);
    });
  }
  if (window.__shoug_fb) watchAccount();
  else window.addEventListener("shoug:fb", watchAccount, { once: true });
})();
