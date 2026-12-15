/**
 * The student pages' tabs, defined once (GROUPS below) and drawn on:
 *   - the account header firebase-auth.js builds (#shoug-app-nav),
 *   - the Schedule Planner's top bar ([data-student-nav]),
 *   - the academic plan grids, which have no site header of their own.
 *
 * firebase-auth.js still builds the bar itself with a flat list of tabs, which
 * this script replaces. The live site serves firebase-auth.js from the
 * course-access Worker's bundled copy, so tabs kept here ship without a Worker
 * deploy. The avatar menu in firebase-auth.js lists the same pages in the same
 * order: keep the two in sync.
 */
(function () {
  "use strict";

  var path = location.pathname;
  var uid = null;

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
    ".sn .sn-top:focus-visible,.sn .sn-item:focus-visible{outline:2px solid var(--sn-accent);outline-offset:-3px}",
    ".sn-caret{width:6px;height:6px;margin-top:-4px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}",
    "[aria-expanded=true]>.sn-caret{margin-top:3px;transform:rotate(225deg)}",
    // Fixed, because the bars scroll sideways and would clip an absolute menu.
    ".sn-menu{position:fixed;z-index:100000;min-width:210px;padding:6px;background:var(--sn-bg);border:1px solid var(--sn-line);border-radius:4px;box-shadow:0 14px 36px rgba(0,0,0,.28)}",
    ".sn-menu[hidden]{display:none}",
    ".sn .sn-item{display:flex;align-items:center;min-height:42px;padding:0 14px;border:0;border-inline-start:2px solid transparent;color:var(--sn-text);font:600 .78rem/1.3 'JetBrains Mono',monospace;letter-spacing:.03em;text-transform:none;text-decoration:none;white-space:nowrap}",
    ".sn .sn-item:hover{color:var(--sn-accent);background:color-mix(in srgb,var(--sn-accent) 10%,transparent)}",
    ".sn .sn-item[aria-current]{color:var(--sn-accent);border-inline-start-color:var(--sn-accent)}",
    "html[dir=rtl] .sn .sn-top,html[dir=rtl] .sn .sn-item{font-family:'IBM Plex Sans Arabic',Tajawal,sans-serif;font-size:.85rem;letter-spacing:0}",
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
      btn.addEventListener("click", function () {
        var opening = menu.hidden;
        closeMenus();
        if (opening) openMenu(btn, menu);
      });
      wrap.append(btn, menu);
      root.appendChild(wrap);
    });
    return root;
  }

  /** Text and links that depend on the language, the plan or the account. */
  function refresh() {
    document.querySelectorAll(".sn *").forEach(function (el) {
      if (!el._entry) return;
      el.textContent = text(el._entry);
      if (el.tagName !== "A") return;
      var href = hrefOf(el._entry);
      // No profile to link to until there's an account.
      el.style.display = href ? "" : "none";
      if (href) el.setAttribute("href", href);
    });
  }

  // ── Menus ─────────────────────────────────────────────────────────────────

  function openMenu(btn, menu) {
    menu.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    // Rects include the large-screen page zoom (site-shell.css); CSS px don't.
    var zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    var b = btn.getBoundingClientRect();
    var width = menu.getBoundingClientRect().width;
    var left = document.documentElement.dir === "rtl" ? b.right - width : b.left;
    left = Math.max(8, Math.min(left, window.innerWidth - width - 8));
    menu.style.left = left / zoom + "px";
    menu.style.top = b.bottom / zoom + "px";
  }

  function closeMenus() {
    document
      .querySelectorAll(".sn [aria-expanded=true]")
      .forEach(function (btn) {
        btn.setAttribute("aria-expanded", "false");
        btn.nextElementSibling.hidden = true;
      });
  }

  document.addEventListener(
    "pointerdown",
    function (e) {
      if (!e.target.closest || !e.target.closest(".sn-group")) closeMenus();
    },
    true,
  );
  document.addEventListener("focusin", function (e) {
    if (!e.target.closest || !e.target.closest(".sn-group")) closeMenus();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = document.querySelector(".sn [aria-expanded=true]");
    if (!open) return;
    closeMenus();
    open.focus();
  });
  window.addEventListener("resize", closeMenus);
  // Capture: also hears the bar itself scrolling sideways.
  document.addEventListener("scroll", closeMenus, true);

  // ── Placing ───────────────────────────────────────────────────────────────

  function place() {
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
      refresh();
    });
  }
  if (window.__shoug_fb) watchAccount();
  else window.addEventListener("shoug:fb", watchAccount, { once: true });
})();
