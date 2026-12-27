/**
 * Site tips for newcomers: pausing on something (or reaching it with Tab)
 * shows a small card beside it saying what it's for. Nothing is dimmed or
 * blocked, clicks always do their normal job, and each tip shows once.
 *
 * Without hover (phones), a tip appears at the bottom of the screen once the
 * thing it describes has been in view for a moment: one per page at most.
 *
 * On by default for a first visit only. The avatar menu turns tips on or off
 * (firebase-auth.js), through window.__shougTips.
 *
 * Loaded by functions/_middleware.js on the live site and by
 * mobile-navigation.js elsewhere. To add a tip, add a row to TIPS.
 */
(function () {
  "use strict";
  if (window.__shougTips || window.top !== window.self) return;

  var KEY = "shoug-tips"; // {on: bool, seen: [tip ids]}
  var HOVER_MS = 600;
  var READ_MS = 1200; // on screen this long = read, not shown again
  var IN_VIEW_MS = 1800;

  // [id, where (path) or null for everywhere, selector, title, text, Arabic
  // title, Arabic text]. The element nearest the pointer wins, and the first
  // matching row for that element. On phones, the first row in view wins.
  var COURSE = /^\/academics\/[^/]+\/[^/]+(\/|$)/;
  var TIPS = [
    // Academics
    [
      "planner",
      /^\/academics\/$/,
      ".planner-banner",
      "Build your timetable",
      "Pick your courses and free days, and it finds schedules with no clashes. You can copy the section numbers for registration.",
      "ابنِ جدولك",
      "اختر موادك وأيام فراغك، ويعرض لك جداول بلا تعارض. ويمكنك نسخ أرقام الشعب للتسجيل.",
    ],
    [
      "revise",
      /^\/academics\/$/,
      ".hero-cta",
      "Two ways to revise",
      "Print a checklist of everything in a course, or take a timed mock exam made from its quizzes and past papers.",
      "طريقتان للمراجعة",
      "اطبع قائمة بكل محتوى المادة، أو خذ اختبارًا تجريبيًا بوقت محدد من أسئلتها واختباراتها السابقة.",
    ],
    [
      "tracks",
      /^\/academics\/$/,
      ".track-card",
      "Find your course here",
      "Courses are grouped by department. Open yours, then choose the course by its code.",
      "ابحث عن مادتك هنا",
      "المواد مرتبة حسب القسم. افتح قسمك ثم اختر المادة برمزها.",
    ],
    [
      "status",
      /^\/academics\/[^/]+\/$/,
      ".status-legend-card, .status-tag",
      "What the labels mean",
      "Available: the slides are ready. Complete: the slides and the study notes are both ready.",
      "معنى التصنيفات",
      "«متاح»: الشرائح جاهزة. «مكتمل»: الشرائح وملاحظات الدراسة جاهزة.",
    ],
    [
      "course-row",
      /^\/academics\/[^/]+\/$/,
      ".course-row, .course-card",
      "Open a course",
      "Each course page keeps its slides, chapter breakdowns, quizzes and past exams together.",
      "افتح المادة",
      "تجمع صفحة كل مادة الشرائح وشرح الفصول والأسئلة والاختبارات السابقة.",
    ],
    [
      "course-tabs",
      COURSE,
      ".sub-nav",
      "Everything for this course",
      "Slides are the lectures, breakdowns explain each chapter, and exams has past papers to practise with.",
      "كل ما يخص المادة",
      "الشرائح هي المحاضرات، والشروحات تفصّل كل فصل، وقسم الاختبارات فيه نماذج سابقة للتدريب.",
    ],
    [
      "tree",
      COURSE,
      ".academic-sidebar",
      "Jump to any course",
      "Press [+] to open a department or course and go straight to a chapter.",
      "انتقل إلى أي مادة",
      "اضغط [+] لفتح قسم أو مادة والانتقال مباشرة إلى أي فصل.",
    ],
    [
      "ratings",
      COURSE,
      ".crt-launch, .crt-tips-panel",
      "Hear from other students",
      "See how students rated this course and the advice they left. You can add your own.",
      "آراء الطلاب",
      "شاهد تقييم الطلاب للمادة ونصائحهم، ويمكنك إضافة رأيك.",
    ],
    [
      "facts",
      COURSE,
      ".meta-panel",
      "Course facts",
      "Credits, prerequisites and shortcuts to this course's main sections.",
      "معلومات المادة",
      "الساعات والمتطلبات السابقة وروابط سريعة لأقسام المادة.",
    ],
    [
      "slide-tabs",
      COURSE,
      ".content-tabs",
      "Switch the kind of slides",
      "Annotated slides have explanations beside each slide. The original files are here too.",
      "اختر نوع الشرائح",
      "الشرائح المشروحة تعرض الشرح بجانب كل شريحة، والملفات الأصلية موجودة هنا أيضًا.",
    ],
    [
      "ask-ai",
      null,
      "[class*='sg-ai-launch']",
      "Stuck on something?",
      "Ask about what's on this page and get an explanation in plain words.",
      "شيء غير واضح؟",
      "اسأل عن محتوى هذه الصفحة واحصل على شرح مبسّط.",
    ],
    [
      "complete",
      null,
      "#shoug-complete-btn",
      "Keep track of what you've studied",
      "Mark a page when you finish it. It counts towards the course in My Progress.",
      "تابع ما درسته",
      "علّم الصفحة عند الانتهاء منها، وتُحسب ضمن تقدمك في المادة.",
    ],
    [
      "notes",
      null,
      "#shoug-notes-icon",
      "Private notes",
      "Write notes for this page. Only you can see them, and they save by themselves.",
      "ملاحظات خاصة",
      "اكتب ملاحظاتك على هذه الصفحة. لا يراها غيرك، وتُحفظ تلقائيًا.",
    ],
    [
      "bookmark",
      null,
      "#shoug-bookmark-icon",
      "Save this page for later",
      "Saved pages go to Bookmarks, where you can sort them into folders.",
      "احفظ الصفحة لوقت لاحق",
      "تجد الصفحات المحفوظة في «المحفوظات»، ويمكنك ترتيبها في مجلدات.",
    ],
    // Study tools
    [
      "pack-course",
      /^\/academics\/study-pack\//,
      "#pack-course",
      "Start with a course",
      "Choose one and its slides, breakdowns and quizzes become a checklist.",
      "ابدأ باختيار المادة",
      "اختر مادة لتتحول شرائحها وشروحاتها وأسئلتها إلى قائمة مراجعة.",
    ],
    [
      "pack-print",
      /^\/academics\/study-pack\//,
      "#pack-print",
      "Take it with you",
      "Print the list, or choose Save as PDF in the print window.",
      "خذها معك",
      "اطبع القائمة، أو اختر «حفظ بصيغة PDF» من نافذة الطباعة.",
    ],
    [
      "mock-scope",
      /^\/academics\/mock-exam\//,
      "#scopes, #chapters",
      "Choose what it covers",
      "Pick an exam and its chapters are selected for you. Add or remove any you like.",
      "حدد ما يشمله الاختبار",
      "اختر الاختبار وستُحدد فصوله تلقائيًا، ويمكنك إضافة ما تريد أو إزالته.",
    ],
    [
      "mock-fresh",
      /^\/academics\/mock-exam\//,
      "label:has(#fresh), #fresh",
      "New questions first",
      "Keep this on to see questions you haven't answered before.",
      "الأسئلة الجديدة أولًا",
      "أبقِ هذا الخيار مفعّلًا لتظهر لك أسئلة لم تجب عنها من قبل.",
    ],
    [
      "mock-start",
      /^\/academics\/mock-exam\//,
      "#start",
      "You'll see results by chapter",
      "When you finish, you get your score, the answers, and which chapters need more work.",
      "النتائج حسب الفصل",
      "عند الانتهاء ترى درجتك والإجابات والفصول التي تحتاج إلى مراجعة.",
    ],
    // Academic plans
    [
      "plan-pick",
      /^\/academic-plan-themes\//,
      ".track-selector",
      "Choose your major and track",
      "This opens your plan as a grid where you can mark courses as done and see what's next.",
      "اختر تخصصك ومسارك",
      "تفتح خطتك كجدول تحدد فيه المواد المنتهية وترى ما يليها.",
    ],
    // Account
    [
      "cal-add",
      /^\/account\/calendar\//,
      "#quick-add-btn",
      "Add exams and deadlines",
      "You'll get a reminder on the site as each one gets close.",
      "أضف الاختبارات والمواعيد",
      "سيظهر لك تذكير في الموقع عند اقتراب كل موعد.",
    ],
    [
      "cal-tabs",
      /^\/account\/calendar\//,
      "[data-cal-tab]",
      "More than a calendar",
      "These tabs also keep your assignments, exams, study plan, grades and classes.",
      "أكثر من تقويم",
      "تجد هنا أيضًا واجباتك واختباراتك وخطة دراستك ودرجاتك وحصصك.",
    ],
    [
      "transcript",
      /^\/account\/transcript\//,
      "#tab-upload, #tab-plan, #tab-one, #drop",
      "Add your courses your way",
      "Upload your transcript file, pick courses from your plan, or add them one at a time.",
      "أضف موادك كما تحب",
      "ارفع ملف السجل، أو اختر المواد من خطتك، أو أضفها واحدة واحدة.",
    ],
    [
      "progress",
      /^\/account\/(index\.html)?$/,
      "#stats-row, #overview-row, #track-grid",
      "Your study progress",
      "These numbers grow when you mark pages as complete.",
      "تقدمك الدراسي",
      "تزيد هذه الأرقام كلما علّمت صفحة كمكتملة.",
    ],
    [
      "folders",
      /^\/bookmarks\//,
      ".folder-col",
      "Sort your saved pages",
      "Make a folder for each course or exam and move bookmarks into it.",
      "رتّب صفحاتك المحفوظة",
      "أنشئ مجلدًا لكل مادة أو اختبار وانقل إليه المحفوظات.",
    ],
    // Community
    [
      "comm-tabs",
      /^\/community\//,
      ".comm-tab",
      "Meet other students",
      "Join discussions, find classmates and add friends to study with.",
      "تعرّف على الطلاب",
      "شارك في النقاشات وابحث عن زملائك وأضف أصدقاء للدراسة معهم.",
    ],
    [
      "comm-hide",
      /^\/community\//,
      ".hide-me",
      "Prefer to stay private?",
      "Turn this on and other students won't see you in the member lists.",
      "تفضّل الخصوصية؟",
      "فعّل هذا الخيار ولن تظهر للطلاب في قوائم الأعضاء.",
    ],
    // Other sections
    [
      "res-jump",
      /^\/resources\//,
      ".jump-nav",
      "Skip to a topic",
      "This page is long. Choose a topic to go straight to its tools and guides.",
      "انتقل إلى موضوع",
      "الصفحة طويلة. اختر موضوعًا للوصول مباشرة إلى أدواته وأدلته.",
    ],
    [
      "workshop",
      /^\/workshops\/$/,
      ".dossier-card",
      "Missed the workshop?",
      "Open it for the slides, labs and handouts and work through it on your own.",
      "فاتتك الورشة؟",
      "افتحها لتجد الشرائح والتمارين والملخصات وتتعلم بنفسك.",
    ],
    [
      "projects",
      /^\/work\/projects\//,
      ".filter-btn",
      "Show one kind of project",
      "Choose a type to hide the rest of the list.",
      "اعرض نوعًا واحدًا",
      "اختر نوعًا لإخفاء بقية المشاريع.",
    ],
    // Header, on every page
    [
      "search",
      null,
      ".shoug-icon-btn[href^='/?q']",
      "Search the whole site",
      "Try a course code such as CYS402, or a topic you're studying.",
      "ابحث في الموقع كله",
      "جرّب رمز مادة مثل CYS402 أو موضوعًا تدرسه.",
    ],
    [
      "sign-in",
      null,
      "button.shoug-auth-btn",
      "An account is optional",
      "You can read without one. Signing in saves your progress, notes, bookmarks and calendar.",
      "الحساب اختياري",
      "يمكنك القراءة دون حساب. تسجيل الدخول يحفظ تقدمك وملاحظاتك ومحفوظاتك وتقويمك.",
    ],
    [
      "profile",
      null,
      "#shoug-fb-user.shoug-user-btn",
      "Your study space",
      "Your plan, calendar, progress and notifications are in this menu.",
      "مساحتك الدراسية",
      "تجد في هذه القائمة خطتك وتقويمك وتقدمك وإشعاراتك.",
    ],
    [
      "nav-academics",
      null,
      ".shoug-header-nav a[href='/academics/']",
      "Start here for your courses",
      "Slides, chapter breakdowns, quizzes and past exams for each course.",
      "ابدأ من هنا لموادك",
      "شرائح وشروحات وأسئلة واختبارات سابقة لكل مادة.",
    ],
    [
      "nav-resources",
      null,
      ".shoug-header-nav a[href='/resources/']",
      "Tools worth knowing",
      "A picked list of tools and guides that isn't tied to one course.",
      "أدوات تفيدك",
      "قائمة مختارة من الأدوات والأدلة لا ترتبط بمادة معينة.",
    ],
    [
      "nav-workshops",
      null,
      ".shoug-header-nav a[href='/workshops/']",
      "Learn by doing",
      "Slides, labs and handouts from past workshops and CTF events.",
      "تعلّم بالتطبيق",
      "شرائح وتمارين وملخصات من الورش ومسابقات CTF السابقة.",
    ],
    [
      "palette",
      null,
      ".shoug-palette-trigger",
      "Change the site's colours",
      "Pick a theme you find easier to read. It's remembered on this device.",
      "غيّر ألوان الموقع",
      "اختر الألوان الأريح لعينك، وسيتذكرها هذا الجهاز.",
    ],
    [
      "language",
      null,
      ".shoug-lang-btn",
      "Read in Arabic",
      "This switches the site to Arabic, and back again.",
      "اقرأ بالإنجليزية",
      "يبدّل هذا الزر لغة الموقع بين العربية والإنجليزية.",
    ],
  ];

  var path = location.pathname.replace(/index\.html$/, "");
  // These have their own guidance, or are apps rather than pages.
  if (
    /^\/(admin|instructor|learn|checkout|course-access)(\/|$)/.test(path) ||
    /^\/academics\/schedule-planner(\/|$)/.test(path) ||
    /^\/academic-plan-themes\/.*grid(\.html)?$/.test(path)
  )
    path = null;
  var here = TIPS.filter(function (tip) {
    return path && (!tip[1] || tip[1].test(path));
  });

  // ── Saved state ──────────────────────────────────────────────────────────

  var state = load();

  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && Array.isArray(saved.seen)) return saved;
      var fresh = { on: !visitedBefore(), seen: [] };
      localStorage.setItem(KEY, JSON.stringify(fresh));
      // Stops the full-screen tour in older copies of firebase-auth.js.
      localStorage.setItem("shoug-tour-seen", "1");
      return fresh;
    } catch (e) {
      // Without storage a tip can't be remembered as read: stay quiet.
      return { on: false, seen: [] };
    }
  }

  function visitedBefore() {
    if (
      localStorage.getItem("shoug-tour-seen") ||
      localStorage.getItem("shoug-was-signed-in") ||
      localStorage.getItem("shoug-account-activated")
    )
      return true;
    return Object.keys(localStorage).some(function (key) {
      return key.indexOf("shoug-ob-") === 0;
    });
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function isSeen(id) {
    return state.seen.indexOf(id) >= 0;
  }

  function markSeen(id) {
    if (isSeen(id)) return;
    state.seen.push(id);
    save();
  }

  // ── The card ─────────────────────────────────────────────────────────────

  var card = null;
  var current = null; // {id, el}
  var readTimer = 0;
  var hideTimer = 0;

  function isArabic() {
    return (document.documentElement.lang || "").indexOf("ar") === 0;
  }

  function t(en, ar) {
    return isArabic() ? ar : en;
  }

  // Large screens zoom the page: getBoundingClientRect is zoomed, CSS px aren't.
  function pageZoom() {
    return parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  }

  function addStyles() {
    if (document.getElementById("shoug-tips-style")) return;
    var style = document.createElement("style");
    style.id = "shoug-tips-style";
    style.textContent = [
      "#shoug-tip{--tip-bg:#130a20;--tip-line:rgba(var(--sg-accent-rgb,184,41,234),.55);--tip-title:#f8f7fb;--tip-text:#c9c2d6;position:fixed;z-index:10030;box-sizing:border-box;width:300px;max-width:calc(100vw - 24px);padding:14px 16px 10px;background:var(--tip-bg);border:1px solid var(--tip-line);border-radius:10px;box-shadow:0 14px 40px rgba(0,0,0,.45);color:var(--tip-text);font:400 14px/1.5 Inter,system-ui,sans-serif;text-align:start;opacity:0;transform:translateY(4px);transition:opacity .14s ease,transform .14s ease}",
      "#shoug-tip.is-open{opacity:1;transform:none}",
      "body.shoug-light-mode #shoug-tip{--tip-bg:#fff;--tip-title:#21152f;--tip-text:#4f4560;box-shadow:0 14px 40px rgba(33,21,47,.2)}",
      "#shoug-tip .tip-title{margin:0 0 4px;color:var(--tip-title);font-size:15px;font-weight:700;line-height:1.35}",
      "#shoug-tip .tip-text{margin:0;color:inherit;font-size:14px;line-height:1.5}",
      "#shoug-tip .tip-foot{display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px;margin-top:6px}",
      "#shoug-tip .tip-foot :is(button,a){all:unset;box-sizing:border-box;display:inline-flex;align-items:center;min-height:32px;color:var(--tip-text);font:600 13px/1.2 Inter,system-ui,sans-serif;cursor:pointer}",
      "#shoug-tip .tip-foot .tip-main{color:var(--sg-accent-bright,#c940f5)}",
      "body.shoug-light-mode #shoug-tip .tip-foot .tip-main{color:var(--sg-accent,#8e1fbe)}",
      "#shoug-tip .tip-foot :is(button,a):hover{text-decoration:underline}",
      "#shoug-tip .tip-foot :is(button,a):focus-visible{outline:2px solid var(--sg-accent,#b829ea);outline-offset:3px}",
      "#shoug-tip.is-corner{bottom:var(--tip-lift,16px);inset-inline-end:16px}",
      ".shoug-tip-target{outline:2px solid rgba(var(--sg-accent-rgb,184,41,234),.75)!important;outline-offset:3px!important}",
      "@media(hover:none){#shoug-tip.is-corner{left:12px;right:12px;width:auto;bottom:calc(var(--tip-lift,12px) + env(safe-area-inset-bottom))}#shoug-tip .tip-foot :is(button,a){min-height:44px}}",
      "@media(prefers-reduced-motion:reduce){#shoug-tip{transition:none}}",
      "@media print{#shoug-tip{display:none}}",
    ].join("");
    document.head.appendChild(style);
  }

  function button(label, onClick, main) {
    var el = document.createElement("button");
    el.type = "button";
    el.textContent = label;
    if (main) el.className = "tip-main";
    el.addEventListener("click", onClick);
    return el;
  }

  function buildCard(title, text, actions) {
    hide();
    addStyles();
    card = document.createElement("div");
    card.id = "shoug-tip";
    card.setAttribute("role", "status");
    card.setAttribute("data-ar-own", "");
    card.dir = isArabic() ? "rtl" : "ltr";
    var h = document.createElement("p");
    h.className = "tip-title";
    h.textContent = title;
    var p = document.createElement("p");
    p.className = "tip-text";
    p.textContent = text;
    var foot = document.createElement("div");
    foot.className = "tip-foot";
    actions.forEach(function (action) {
      foot.appendChild(action);
    });
    card.append(h, p, foot);
    // A click on the card is not a click outside the site's open menus.
    card.addEventListener("click", function (event) {
      event.stopPropagation();
    });
    card.addEventListener("pointerenter", function () {
      clearTimeout(hideTimer);
    });
    card.addEventListener("pointerleave", function (event) {
      if (current && event.pointerType === "mouse") hideSoon();
    });
    document.body.appendChild(card);
  }

  // The bottom corner is shared with "Ask AI" and the page tools: sit above them.
  function toCorner() {
    var lift = 0;
    document
      .querySelectorAll(
        "[class*='sg-ai-launch'], #shoug-page-icons, #shoug-complete-btn",
      )
      .forEach(function (el) {
        var box = el.getBoundingClientRect();
        if (box.height && box.top > innerHeight * 0.6)
          lift = Math.max(lift, innerHeight - box.top);
      });
    if (lift)
      card.style.setProperty("--tip-lift", lift / pageZoom() + 12 + "px");
    card.classList.add("is-corner");
  }

  function open() {
    var shown = card;
    // Forces a frame at opacity 0 so the fade runs.
    void shown.offsetWidth;
    shown.classList.add("is-open");
  }

  function hide() {
    clearTimeout(readTimer);
    clearTimeout(hideTimer);
    if (card) card.remove();
    if (current) current.el.classList.remove("shoug-tip-target");
    card = null;
    current = null;
  }

  function hideSoon() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, 350);
  }

  function turnOff() {
    var before = state.on;
    state.on = false;
    save();
    buildCard(
      t("Tips are off", "أُوقفت النصائح"),
      t(
        "Once you're signed in, you can bring them back from your profile menu.",
        "بعد تسجيل الدخول يمكنك إعادتها من قائمة حسابك.",
      ),
      [
        button(
          t("Undo", "تراجع"),
          function () {
            state.on = before;
            save();
            hide();
          },
          true,
        ),
      ],
    );
    toCorner();
    open();
    hideTimer = setTimeout(hide, 6000);
  }

  // `point` is the pointer: a tall panel gets its card beside the pointer.
  function showTip(tip, el, point) {
    buildCard(t(tip[3], tip[5]), t(tip[4], tip[6]), [
      button(
        t("Got it", "فهمت"),
        function () {
          markSeen(tip[0]);
          hide();
        },
        true,
      ),
      button(t("Turn off tips", "إيقاف النصائح"), turnOff),
    ]);
    current = { id: tip[0], el: el };
    el.classList.add("shoug-tip-target");
    if (touch) toCorner();
    else place(el, point);
    open();
    readTimer = setTimeout(function () {
      markSeen(tip[0]);
    }, READ_MS);
  }

  function place(el, point) {
    var zoom = pageZoom();
    var box = el.getBoundingClientRect();
    var size = card.getBoundingClientRect();
    var gap = 10 * zoom;
    var W = innerWidth;
    var H = innerHeight;
    var top = box.top;
    var bottom = box.bottom;
    var middle = (box.left + box.right) / 2;
    if (point && box.width > 420 * zoom) middle = point.x;
    var x = middle - size.width / 2;
    var y;
    if (bottom + gap + size.height <= H - gap) y = bottom + gap;
    else if (top - gap - size.height >= gap) y = top - gap - size.height;
    else {
      // No room above or below: beside it, else beside the pointer.
      y = (point ? point.y : Math.max(top, 0)) - size.height / 2;
      if (box.right + gap + size.width <= W - gap) x = box.right + gap;
      else if (box.left - gap - size.width >= gap)
        x = box.left - gap - size.width;
      else if (point) y = point.y + 24 * zoom;
    }
    x = Math.max(gap, Math.min(x, W - size.width - gap));
    y = Math.max(gap, Math.min(y, H - size.height - gap));
    card.style.left = x / zoom + "px";
    card.style.top = y / zoom + "px";
  }

  // ── When to show ─────────────────────────────────────────────────────────

  var touch = matchMedia("(hover: none)").matches;
  var hoverTimer = 0;
  var hoverEl = null;

  // Something else is open and has the visitor's attention.
  function busy() {
    var modal = document.getElementById("shoug-auth-modal");
    var body = document.body.classList;
    return (
      body.contains("profile-open") ||
      body.contains("mobile-nav-open") ||
      body.contains("sidebar-open") ||
      !!(modal && modal.classList.contains("open")) ||
      !!document.querySelector("dialog[open]")
    );
  }

  // The nearest element that has a tip, or null.
  function match(node) {
    for (; node && node !== document.body; node = node.parentElement)
      for (var i = 0; i < here.length; i++)
        if (node.matches(here[i][2])) return { tip: here[i], el: node };
    return null;
  }

  function onOver(event) {
    if (!state.on || event.pointerType !== "mouse") return;
    if (card && card.contains(event.target)) return;
    var found = event.target.closest ? match(event.target) : null;
    if (current) {
      if (found && found.el === current.el) clearTimeout(hideTimer);
      else hideSoon();
    }
    var el = found && found.el;
    if (el === hoverEl) return;
    hoverEl = el;
    clearTimeout(hoverTimer);
    if (!found || isSeen(found.tip[0])) return;
    hoverTimer = setTimeout(function () {
      if (state.on && el.isConnected && !busy() && !isSeen(found.tip[0]))
        showTip(found.tip, el, pointer);
    }, HOVER_MS);
  }

  var pointer = { x: 0, y: 0 };

  function onFocus(event) {
    if (!state.on || busy() || (card && card.contains(event.target))) return;
    var found = event.target.closest ? match(event.target) : null;
    if (current && (!found || found.el !== current.el)) hide();
    if (
      found &&
      !current &&
      !isSeen(found.tip[0]) &&
      event.target.matches(":focus-visible")
    )
      showTip(found.tip, found.el, null);
  }

  function inView(el) {
    if (!el.getClientRects().length) return false;
    var box = el.getBoundingClientRect();
    var seen = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
    return (
      box.width > 0 &&
      box.left < innerWidth &&
      box.right > 0 &&
      seen >= Math.min(box.height * 0.6, innerHeight * 0.35)
    );
  }

  // Phones: once scrolling has settled, the first unread tip in view.
  var viewTimer = 0;
  var shownHere = false;
  function watchView() {
    clearTimeout(viewTimer);
    if (shownHere || !state.on) return;
    viewTimer = setTimeout(function () {
      if (shownHere || !state.on || document.hidden || busy()) return;
      for (var i = 0; i < here.length; i++) {
        if (isSeen(here[i][0])) continue;
        var el = Array.prototype.find.call(
          document.querySelectorAll(here[i][2]),
          inView,
        );
        if (!el) continue;
        shownHere = true;
        showTip(here[i], el, null);
        return;
      }
    }, IN_VIEW_MS);
  }

  function welcome() {
    if (!state.on || isSeen("welcome") || busy() || document.hidden) return;
    if (!here.length || current) return;
    shownHere = true;
    var start = document.createElement("a");
    start.href = "/academics/";
    start.className = "tip-main";
    start.textContent = t("Find my course", "ابحث عن مادتي");
    start.addEventListener("click", function () {
      markSeen("welcome");
    });
    function done() {
      markSeen("welcome");
      hide();
    }
    buildCard(
      t("New here?", "أول زيارة لك؟"),
      touch
        ? t(
            "Short tips will appear as you look around, one at a time.",
            "ستظهر لك نصائح قصيرة أثناء تصفحك، واحدة في كل مرة.",
          )
        : t(
            "Pause your mouse on something and a short tip tells you what it's for.",
            "ضع المؤشر على أي شيء للحظة وستظهر نصيحة قصيرة تشرح فائدته.",
          ),
      (/^\/academics\//.test(path) ? [] : [start]).concat([
        button(t("Got it", "فهمت"), done, /^\/academics\//.test(path)),
        button(t("Turn off tips", "إيقاف النصائح"), function () {
          markSeen("welcome");
          turnOff();
        }),
      ]),
    );
    toCorner();
    open();
    readTimer = setTimeout(function () {
      markSeen("welcome");
    }, 4000);
  }

  function start() {
    document.addEventListener(
      "pointermove",
      function (event) {
        pointer = { x: event.clientX, y: event.clientY };
      },
      { passive: true },
    );
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("focusin", onFocus);
    // Using the thing itself means the tip has done its job.
    document.addEventListener(
      "pointerdown",
      function (event) {
        clearTimeout(hoverTimer);
        if (current && !card.contains(event.target)) hide();
      },
      { passive: true, capture: true },
    );
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && card) {
        if (current) markSeen(current.id);
        else markSeen("welcome");
        hide();
      }
    });
    addEventListener(
      "scroll",
      function () {
        clearTimeout(hoverTimer);
        if (current && !touch) hide();
        if (touch) watchView();
      },
      { passive: true },
    );
    addEventListener("resize", function () {
      if (current && !touch) hide();
    });
    // The card is written once: a language switch closes it.
    new MutationObserver(hide).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    if (!isSeen("welcome")) setTimeout(welcome, 1500);
    else if (touch) watchView();
  }

  window.__shougTips = {
    isOn: function () {
      return !!state.on;
    },
    // From the avatar menu. Turning tips on starts them all again.
    set: function (on) {
      hide();
      state = { on: !!on, seen: on ? ["welcome"] : state.seen, chosen: true };
      save();
      shownHere = false;
      if (on && touch) watchView();
    },
    // An older account signed in here: not a newcomer after all.
    returning: function () {
      if (state.chosen || !state.on) return;
      state.on = false;
      save();
      hide();
    },
  };

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
})();
