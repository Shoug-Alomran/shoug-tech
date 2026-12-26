/**
 * Instructor portal (/instructor/).
 *
 * An instructor is someone the administrator invited from /admin/instructors/
 * (instructorInvites/{email}); the first visit claims the invite, which creates
 * instructors/{uid}. The administrator can open the portal too, for any course.
 *
 * Sections: home, earnings, course control (chapters, lessons, video uploads),
 * student performance, exams (quizzes, in-video questions, mock "major"
 * exams), schedule and settings. Everything is read and written with the
 * signed-in account, so firebase/firestore.rules decides what is allowed;
 * videos go to private R2 through the course-access Worker.
 */
(function () {
  "use strict";
  var T = window.Teach;
  var el = T.el,
    icon = T.icon,
    t = T.t;

  var root = document.getElementById("ip-root");
  var fb, db, user, me;
  var isAdmin = false;
  var courses = {};
  var courseId = null;
  var terms = [];
  var term = null; // selected term for stats (null = all time)
  var lastSeen = null;
  var D = emptyData();
  var M = { earnings: [], payouts: [], payout: null };
  var uploads = {}; // lessonId -> {progress, controller}
  var shell = null;
  var view = "home";
  var calMonth = startOfMonth(new Date());
  var studentsMode = "content";
  var studentsTab = "comments";
  var commentFilter = "awaiting";
  var commentSort = "oldest";
  var earningsTab = "log";
  var examsTab = "quizzes";
  var openChapters = {};

  function emptyData() {
    return {
      chapters: [],
      lessons: [],
      progress: [],
      comments: [],
      quizzes: [],
      checkpoints: [],
      events: [],
      announcements: [],
    };
  }
  function ST() {
    return fb.firestore.FieldValue.serverTimestamp();
  }
  function TS(d) {
    return fb.firestore.Timestamp.fromDate(d);
  }
  function docs(snap) {
    return snap.docs.map(function (d) {
      return Object.assign({ id: d.id }, d.data());
    });
  }
  function byOrder(a, b) {
    return (a.order || 0) - (b.order || 0);
  }
  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) {}
  }
  function startOfMonth(d) {
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }
  // Day keys match learn.js: YYYYMMDD in Riyadh time.
  function dayKey(d) {
    var x = new Date(T.toDate(d).getTime() + 3 * 3600000);
    return x.toISOString().slice(0, 10).replace(/-/g, "");
  }
  function termKeys() {
    if (!term) return null;
    return {
      from: dayKey(term.start),
      to: term.end.getFullYear() > 9000 ? "99999999" : dayKey(term.end),
    };
  }
  function viewsIn(days, keys) {
    var sum = 0;
    Object.keys(days || {}).forEach(function (k) {
      if (!keys || (k >= keys.from && k < keys.to)) sum += Number(days[k]) || 0;
    });
    return sum;
  }
  function displayName() {
    return ((me.title ? me.title + " " : "") + (me.name || "")).trim();
  }
  function courseTitle(id) {
    var c = courses[id];
    return c ? (c.code ? c.code + ": " : "") + (c.title || id) : id;
  }

  // ================================================================ boot ===
  T.applyTheme();
  T.ready().then(function (f) {
    fb = f;
    db = fb.firestore();
    fb.auth().onAuthStateChanged(function (u) {
      user = u;
      boot();
    });
  });

  function gate(title, text, actions) {
    shell = null;
    T.clear(root).appendChild(
      el("div", { class: "ip-gate" }, [
        el("div", { class: "ip-gate-box" }, [
          el(
            "div",
            {
              class: "ip-brand-mark",
              style: "width:56px;height:56px;font-size:22px",
            },
            "S",
          ),
          el("h1", { text: title }),
          el("p", { text: text }),
          el(
            "div",
            { class: "ip-add-row", style: "justify-content:center" },
            actions || [],
          ),
        ]),
      ]),
    );
  }
  function loading(text) {
    T.clear(root).appendChild(
      el("div", {
        class: "ip-loading",
        text: text || t("جاري التحميل…", "Loading…"),
      }),
    );
  }
  function button(label, onClick, primary) {
    return el("button", {
      type: "button",
      class: "ip-btn" + (primary ? " ip-btn-primary" : ""),
      text: label,
      onclick: onClick,
    });
  }

  function boot() {
    if (!user)
      return gate(
        t("بوابة المدرّسين", "Instructor portal"),
        t(
          "سجّل دخولك بنفس الإيميل اللي وصلته عليه الدعوة.",
          "Sign in with the email address your invitation was sent to.",
        ),
        [button(t("تسجيل الدخول", "Sign in"), T.signIn, true)],
      );
    if (!user.emailVerified)
      return gate(
        t("أكّد إيميلك أولاً", "Verify your email first"),
        t(
          "افتح رابط التأكيد اللي وصلك على الإيميل ثم حدّث الصفحة.",
          "Open the verification link we emailed you, then reload this page.",
        ),
        [
          button(
            t("تحديث", "Reload"),
            function () {
              location.reload();
            },
            true,
          ),
        ],
      );
    loading();
    Promise.all([
      db.collection("instructors").doc(user.uid).get(),
      db
        .collection("courseCommerce")
        .doc("ethics")
        .get()
        .catch(function () {
          return null;
        }),
    ])
      .then(function (r) {
        isAdmin = !!(r[1] && r[1].exists && r[1].data().adminUid === user.uid);
        if (r[0].exists) {
          me = r[0].data();
          if (!me.active)
            return gate(
              t("حسابك موقوف", "Your access is paused"),
              t(
                "تواصل مع شوق لإعادة تفعيل حسابك.",
                "Contact Shoug to restore your access.",
              ),
              [],
            );
          return enter();
        }
        if (isAdmin) return enterAsAdmin();
        return db
          .collection("instructorInvites")
          .doc(user.email.toLowerCase())
          .get()
          .then(function (invite) {
            if (invite.exists) return claim(invite.data());
            gate(
              t("ما عندك دعوة مدرّس", "No instructor invitation"),
              t(
                "هذا الحساب (" +
                  user.email +
                  ") ما عليه دعوة. إذا وصلتك دعوة على إيميل ثاني، سجّل دخول فيه.",
                "This account (" +
                  user.email +
                  ") has no invitation. If you were invited at another address, sign in with that one.",
              ),
              [
                button(t("تسجيل الخروج", "Sign out"), function () {
                  fb.auth().signOut();
                }),
              ],
            );
          });
      })
      .catch(function (e) {
        console.error(e);
        gate(t("تعذّر التحميل", "Couldn't load"), T.errorText(e), [
          button(t("حاول مرة ثانية", "Try again"), boot, true),
        ]);
      });
  }

  function claim(invite) {
    var name = el("input", {
      class: "ip-input",
      value: user.displayName || "",
      maxlength: 80,
      required: true,
    });
    var title = el("select", { class: "ip-select" }, [
      el("option", { value: "أ.", text: "أ." }),
      el("option", { value: "د.", text: "د." }),
      el("option", { value: "م.", text: "م." }),
      el("option", { value: "", text: t("بدون لقب", "No title") }),
    ]);
    var form = el(
      "form",
      {
        class: "ip-gate-box",
        style: "text-align:start;align-items:stretch;width:min(460px,100%)",
      },
      [
        el("h1", { text: t("أهلاً فيك! 👋", "Welcome!") }),
        el("p", {
          text: t(
            "وصلتك دعوة لتدريس " +
              invite.courses.length +
              " كورس بنسبة " +
              invite.sharePct +
              "% من كل اشتراك. اكتب اسمك كما يظهر للطلاب.",
            "You're invited to teach " +
              invite.courses.length +
              " course(s) with a " +
              invite.sharePct +
              "% share of every enrollment. Enter your name as students should see it.",
          ),
        }),
        T.field(t("الاسم", "Name"), name),
        T.field(t("اللقب", "Title"), title),
        el("button", {
          type: "submit",
          class: "ip-btn ip-btn-primary",
          text: t("ابدأ", "Get started"),
        }),
      ],
    );
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!name.value.trim()) return name.focus();
      form.querySelector("button").disabled = true;
      db.collection("instructors")
        .doc(user.uid)
        .set({
          uid: user.uid,
          email: user.email.toLowerCase(),
          name: name.value.trim(),
          title: title.value,
          bio: "",
          courses: invite.courses,
          sharePct: invite.sharePct,
          active: true,
          createdAt: ST(),
          lastSeenAt: null,
        })
        .then(boot)
        .catch(function (err) {
          form.querySelector("button").disabled = false;
          T.fail(err);
        });
    });
    shell = null;
    T.clear(root).appendChild(el("div", { class: "ip-gate" }, form));
  }

  function enterAsAdmin() {
    return db
      .collection("teachCourses")
      .get()
      .then(function (snap) {
        me = {
          name: user.displayName || "Admin",
          title: "",
          courses: snap.docs.map(function (d) {
            return d.id;
          }),
          sharePct: 0,
          admin: true,
        };
        if (!me.courses.length)
          return gate(
            t("ما فيه كورسات بعد", "No courses yet"),
            t(
              "أنشئ أول كورس من صفحة إدارة المدرّسين.",
              "Create the first course on the instructor admin page.",
            ),
            [
              el("a", {
                class: "ip-btn ip-btn-primary",
                href: "/admin/instructors/",
                text: t("إدارة المدرّسين", "Instructor admin"),
              }),
            ],
          );
        return enter();
      });
  }

  function enter() {
    lastSeen = T.toDate(me.lastSeenAt);
    var ids = me.courses || [];
    if (!ids.length)
      return gate(
        t("ما عندك كورسات", "No courses assigned"),
        t(
          "تواصل مع شوق لإضافة كورساتك.",
          "Contact Shoug to have your courses assigned.",
        ),
        [],
      );
    return Promise.all([
      Promise.all(
        ids.map(function (id) {
          return db.collection("teachCourses").doc(id).get();
        }),
      ),
      db.collection("teachTerms").get(),
      loadMoney(),
    ])
      .then(function (r) {
        r[0].forEach(function (s) {
          courses[s.id] = s.exists ? s.data() : { title: s.id };
        });
        terms = T.termsFrom(r[1].docs);
        term = T.currentTerm(terms);
        var saved = store("ip-course");
        courseId = ids.indexOf(saved) >= 0 ? saved : ids[0];
        if (!me.admin)
          db.collection("instructors")
            .doc(user.uid)
            .update({ lastSeenAt: ST() })
            .catch(function () {});
        return loadCourse();
      })
      .then(function () {
        buildShell();
        window.addEventListener("hashchange", route);
        route();
      })
      .catch(function (e) {
        console.error(e);
        gate(t("تعذّر التحميل", "Couldn't load"), T.errorText(e), [
          button(t("حاول مرة ثانية", "Try again"), boot, true),
        ]);
      });
  }

  function loadMoney() {
    if (me.admin) return Promise.resolve();
    var mine = function (name) {
      return db
        .collection(name)
        .where("instructorUid", "==", user.uid)
        .get()
        .then(docs);
    };
    return Promise.all([
      mine("teachEarnings"),
      mine("teachPayouts"),
      db
        .collection("instructors")
        .doc(user.uid)
        .collection("private")
        .doc("payout")
        .get(),
    ]).then(function (r) {
      M.earnings = r[0];
      M.payouts = r[1];
      M.payout = r[2].exists ? r[2].data() : null;
    });
  }

  function loadCourse() {
    var c = courseId;
    var base = db.collection("teachCourses").doc(c);
    var byCourse = function (name) {
      return db.collection(name).where("course", "==", c).get().then(docs);
    };
    return Promise.all([
      base.collection("chapters").get().then(docs),
      base.collection("lessons").get().then(docs),
      byCourse("teachProgress"),
      byCourse("teachComments"),
      byCourse("teachQuizzes"),
      byCourse("teachCheckpoints"),
      byCourse("teachEvents"),
      byCourse("teachAnnouncements"),
      base.get(),
    ]).then(function (r) {
      if (c !== courseId) return;
      D = {
        chapters: r[0].sort(byOrder),
        lessons: r[1].sort(byOrder),
        progress: r[2],
        comments: r[3],
        quizzes: r[4].sort(byOrder),
        checkpoints: r[5].sort(function (a, b) {
          return a.at - b.at;
        }),
        events: r[6],
        announcements: r[7],
        // Cram-mode lessons live on the course doc, which only the administrator writes.
        cram: (r[8].exists && r[8].data().cramLessons) || [],
      };
    });
  }
  function reloadStructure() {
    var base = db.collection("teachCourses").doc(courseId);
    return Promise.all([
      base.collection("chapters").get().then(docs),
      base.collection("lessons").get().then(docs),
    ]).then(function (r) {
      D.chapters = r[0].sort(byOrder);
      D.lessons = r[1].sort(byOrder);
    });
  }
  function reload(name, key) {
    return db
      .collection(name)
      .where("course", "==", courseId)
      .get()
      .then(docs)
      .then(function (list) {
        D[key] = list;
      });
  }

  // =============================================================== shell ===
  var NAV = [
    { id: "home", icon: "home", ar: "الرئيسية", en: "Home" },
    { id: "earnings", icon: "wallet", ar: "الأرباح", en: "Earnings" },
    { id: "course", icon: "video", ar: "تحكم بالكورس", en: "Course control" },
    {
      id: "students",
      icon: "users",
      ar: "أداء الطلاب",
      en: "Student performance",
    },
    { id: "exams", icon: "book", ar: "الاختبارات", en: "Exams" },
    { id: "schedule", icon: "calendar", ar: "الجدول", en: "Schedule" },
    { id: "settings", icon: "gear", ar: "الإعدادات", en: "Settings" },
  ];
  function navItems() {
    return NAV.filter(function (n) {
      return !(me.admin && n.id === "earnings");
    });
  }

  function buildShell() {
    var side = el("aside", { class: "ip-side", id: "ip-side" });
    var nav = el("nav", {
      class: "ip-nav",
      "aria-label": t("أقسام البوابة", "Portal sections"),
    });
    navItems().forEach(function (n) {
      nav.appendChild(
        el("a", { class: "ip-nav-link", href: "#" + n.id, "data-view": n.id }, [
          icon(n.icon),
          el("span", { text: t(n.ar, n.en) }),
          n.id === "students"
            ? el("span", {
                class: "ip-nav-badge",
                id: "ip-badge-students",
                hidden: true,
              })
            : null,
        ]),
      );
    });
    nav.addEventListener("click", function () {
      side.classList.remove("ip-open");
    });
    side.append(
      el("a", { class: "ip-brand", href: "/" }, [
        el("span", { class: "ip-brand-mark", text: "S" }),
        el("span", {}, [
          "SHOUG.TECH",
          el("small", { text: t("بوابة المدرّسين", "Instructor portal") }),
        ]),
      ]),
      nav,
      el("div", { class: "ip-side-foot" }, [
        isAdmin
          ? el("a", { class: "ip-preview-link", href: "/admin/" }, [
              icon("gear"),
              el("span", { text: t("لوحة الإدارة", "Admin") }),
            ])
          : null,
        el(
          "a",
          {
            class: "ip-preview-link",
            id: "ip-preview",
            href: "/learn/?c=" + encodeURIComponent(courseId),
            target: "_blank",
            rel: "noopener",
          },
          [
            icon("video"),
            el("span", { text: t("معاينة الكورس", "Preview course") }),
            icon("external"),
          ],
        ),
        el("div", { class: "ip-me" }, [
          el("span", { class: "ip-avatar", text: T.initials(me.name) }),
          el("div", { style: "min-width:0;flex:1" }, [
            el("div", { class: "ip-me-name", text: displayName() }),
            el("div", {
              class: "ip-me-role",
              text: me.admin
                ? t("مسؤول", "Administrator")
                : t("شارح", "Instructor"),
            }),
          ]),
          el(
            "button",
            {
              type: "button",
              class: "ip-icon-btn",
              "aria-label": t("تسجيل الخروج", "Sign out"),
              title: t("تسجيل الخروج", "Sign out"),
              onclick: function () {
                if (
                  Object.keys(uploads).length &&
                  !confirm(
                    t(
                      "فيه رفع فيديو شغّال. تبي تطلع؟",
                      "A video is still uploading. Sign out anyway?",
                    ),
                  )
                )
                  return;
                fb.auth().signOut();
              },
            },
            icon("out", "ip-flip"),
          ),
        ]),
      ]),
    );

    var courseSelect = null;
    if ((me.courses || []).length > 1) {
      courseSelect = el(
        "select",
        {
          class: "ip-select",
          style: "width:auto",
          "aria-label": t("الكورس", "Course"),
        },
        me.courses.map(function (id) {
          return el("option", {
            value: id,
            text: courseTitle(id),
            selected: id === courseId,
          });
        }),
      );
      courseSelect.addEventListener("change", function () {
        courseId = courseSelect.value;
        store("ip-course", courseId);
        document.getElementById("ip-preview").href =
          "/learn/?c=" + encodeURIComponent(courseId);
        T.clear(shell.content).appendChild(el("div", { class: "ip-loading" }));
        loadCourse().then(render).catch(T.fail);
      });
    }
    var bell = el("div", { style: "position:relative" });
    var bellBtn = el(
      "button",
      {
        type: "button",
        class: "ip-icon-btn ip-round",
        "aria-label": t("التنبيهات", "Notifications"),
        "aria-expanded": "false",
      },
      [icon("bell"), el("span", { class: "ip-dot", hidden: true })],
    );
    bell.appendChild(bellBtn);
    bellBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleBell(bell, bellBtn);
    });
    var top = el("header", { class: "ip-top" }, [
      el(
        "button",
        {
          type: "button",
          class: "ip-icon-btn ip-menu-btn",
          "aria-label": t("القائمة", "Menu"),
          onclick: function () {
            side.classList.toggle("ip-open");
          },
        },
        icon("lines"),
      ),
      el("div", { class: "ip-top-title", id: "ip-title" }),
      el("div", { class: "ip-top-spacer" }),
      courseSelect,
      el("button", {
        type: "button",
        class: "ip-icon-btn",
        "aria-label": t("English", "العربية"),
        title: t("English", "العربية"),
        text: t("EN", "ع"),
        style: "font-weight:700",
        onclick: function () {
          T.setLang(T.lang() === "ar" ? "en" : "ar");
          buildShell();
          route();
        },
      }),
      el(
        "button",
        {
          type: "button",
          class: "ip-icon-btn ip-round",
          "aria-label": t("تبديل المظهر", "Toggle theme"),
          onclick: function (e) {
            T.toggleTheme();
            T.clear(e.currentTarget).appendChild(
              icon(T.isLight() ? "moon" : "sun"),
            );
          },
        },
        icon(T.isLight() ? "moon" : "sun"),
      ),
      bell,
      el(
        "button",
        { type: "button", class: "ip-btn ip-btn-primary", onclick: announce },
        [
          icon("megaphone"),
          el("span", {
            class: "ip-top-label",
            text: t("تنبيه للترم", "Term announcement"),
          }),
        ],
      ),
    ]);
    var content = el("main", {
      class: "ip-content",
      id: "ip-content",
      tabindex: "-1",
    });
    var app = el(
      "div",
      {
        class:
          "ip-app" + (store("ip-hide-money") === "1" ? " ip-hide-money" : ""),
      },
      [side, el("div", { class: "ip-main" }, [top, content])],
    );
    var privacy = el(
      "button",
      {
        type: "button",
        class: "ip-icon-btn ip-privacy",
        "aria-pressed": store("ip-hide-money") === "1" ? "true" : "false",
        "aria-label": t("إخفاء المبالغ", "Hide amounts"),
        title: t("إخفاء المبالغ", "Hide amounts"),
        onclick: function () {
          var hide = !app.classList.contains("ip-hide-money");
          app.classList.toggle("ip-hide-money", hide);
          privacy.setAttribute("aria-pressed", hide ? "true" : "false");
          T.clear(privacy).appendChild(icon(hide ? "eyeOff" : "eye"));
          store("ip-hide-money", hide ? "1" : "0");
        },
      },
      icon(store("ip-hide-money") === "1" ? "eyeOff" : "eye"),
    );
    var feedbackBtn = el(
      "button",
      {
        type: "button",
        class: "ip-btn ip-btn-primary ip-fab",
        onclick: feedback,
      },
      [icon("chat"), t("عندك ملاحظة؟", "Got feedback?")],
    );
    T.clear(root).append(app, privacy, me.admin ? null : feedbackBtn);
    shell = {
      content: content,
      title: document.getElementById("ip-title"),
      bellBtn: bellBtn,
    };
    document.addEventListener("click", function () {
      var pop = document.getElementById("ip-bell-pop");
      if (pop) {
        pop.remove();
        bellBtn.setAttribute("aria-expanded", "false");
      }
    });
    updateBadges();
  }

  window.addEventListener("beforeunload", function (e) {
    if (Object.keys(uploads).length) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  function route() {
    var v = location.hash.slice(1) || "home";
    view = navItems().some(function (n) {
      return n.id === v;
    })
      ? v
      : "home";
    render();
  }
  function render() {
    if (!shell) return;
    var n = NAV.filter(function (x) {
      return x.id === view;
    })[0];
    shell.title.textContent = t(n.ar, n.en);
    document.title =
      t(n.ar, n.en) + " | " + t("بوابة المدرّسين", "Instructor portal");
    document.querySelectorAll(".ip-nav-link").forEach(function (a) {
      if (a.getAttribute("data-view") === view)
        a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    T.clear(shell.content);
    VIEWS[view](shell.content);
    updateBadges();
  }
  function rerenderIf(name) {
    if (view === name) render();
  }

  function awaitingComments() {
    return D.comments.filter(function (c) {
      return !c.reply;
    });
  }
  function newEarnings() {
    return M.earnings.filter(function (e) {
      var d = T.toDate(e.createdAt);
      return d && (!lastSeen || d > lastSeen);
    });
  }
  function updateBadges() {
    if (!shell) return;
    var n = awaitingComments().length;
    var badge = document.getElementById("ip-badge-students");
    if (badge) {
      badge.hidden = !n;
      badge.textContent = n;
    }
    var dot = shell.bellBtn.querySelector(".ip-dot");
    var count = n + newEarnings().length + upcoming(2).length;
    dot.hidden = !count;
    dot.textContent = count;
  }
  function upcoming(days) {
    var now = Date.now(),
      until = now + days * 86400000;
    return D.events
      .filter(function (e) {
        var s = T.toDate(e.start);
        return s && s.getTime() >= now && s.getTime() <= until;
      })
      .sort(function (a, b) {
        return T.toDate(a.start) - T.toDate(b.start);
      });
  }
  function toggleBell(host, btn) {
    var old = document.getElementById("ip-bell-pop");
    if (old) {
      old.remove();
      btn.setAttribute("aria-expanded", "false");
      return;
    }
    var pop = el("div", {
      class: "ip-popover",
      id: "ip-bell-pop",
      role: "dialog",
      "aria-label": t("التنبيهات", "Notifications"),
    });
    pop.addEventListener("click", function (e) {
      e.stopPropagation();
    });
    var items = [];
    awaitingComments()
      .sort(function (a, b) {
        return T.toDate(a.createdAt) - T.toDate(b.createdAt);
      })
      .slice(0, 6)
      .forEach(function (c) {
        items.push(
          el(
            "button",
            {
              type: "button",
              class: "ip-pop-item",
              onclick: function () {
                studentsMode = "content";
                studentsTab = "comments";
                commentFilter = "awaiting";
                pop.remove();
                location.hash = "#students";
                rerenderIf("students");
              },
            },
            [
              icon("chat"),
              el("span", {}, [
                t(c.name + " ينتظر ردك", c.name + " is waiting for a reply"),
                el("small", {
                  text: (c.lessonTitle || "") + " · " + T.ago(c.createdAt),
                }),
              ]),
            ],
          ),
        );
      });
    newEarnings()
      .slice(0, 6)
      .forEach(function (e) {
        items.push(
          el(
            "button",
            {
              type: "button",
              class: "ip-pop-item",
              onclick: function () {
                pop.remove();
                location.hash = "#earnings";
              },
            },
            [
              icon("users"),
              el("span", {}, [
                t(
                  "طالب جديد: " + e.studentName,
                  "New student: " + e.studentName,
                ),
                el("small", {
                  text: courseTitle(e.course) + " · " + T.ago(e.createdAt),
                }),
              ]),
            ],
          ),
        );
      });
    upcoming(2).forEach(function (ev) {
      items.push(
        el(
          "button",
          {
            type: "button",
            class: "ip-pop-item",
            onclick: function () {
              pop.remove();
              location.hash = "#schedule";
            },
          },
          [
            icon("calendar"),
            el("span", {}, [
              ev.title,
              el("small", { text: T.dateTime(ev.start) }),
            ]),
          ],
        ),
      );
    });
    if (!items.length)
      items.push(
        el("div", {
          class: "ip-empty",
          text: t("ما فيه تنبيهات جديدة.", "Nothing new."),
        }),
      );
    items.forEach(function (i) {
      pop.appendChild(i);
    });
    host.appendChild(pop);
    btn.setAttribute("aria-expanded", "true");
  }

  // ---------------------------------------------------------- shared bits --
  function termSelect(onChange, allowAll) {
    var s = el("select", {
      class: "ip-select",
      style: "width:auto",
      "aria-label": t("الترم", "Term"),
    });
    terms
      .slice()
      .reverse()
      .forEach(function (x) {
        var current = T.currentTerm(terms) === x;
        s.appendChild(
          el("option", {
            value: x.id,
            text:
              x.name +
              (current
                ? t(
                    " · الحالي (من " + T.day(x.start) + ")",
                    " · current (from " + T.day(x.start) + ")",
                  )
                : ""),
            selected: term && term.id === x.id,
          }),
        );
      });
    if (allowAll !== false || !terms.length)
      s.appendChild(
        el("option", {
          value: "",
          text: t("كل الفترات", "All time"),
          selected: !term,
        }),
      );
    s.addEventListener("change", function () {
      term =
        terms.filter(function (x) {
          return x.id === s.value;
        })[0] || null;
      onChange();
    });
    return s;
  }
  function seg(options, value, onChange) {
    return el(
      "div",
      { class: "ip-seg", role: "group" },
      options.map(function (o) {
        return el("button", {
          type: "button",
          "aria-pressed": o.id === value ? "true" : "false",
          text: o.label,
          onclick: function () {
            onChange(o.id);
          },
        });
      }),
    );
  }
  function panel(title, desc, right, body) {
    return el("section", { class: "ip-panel" }, [
      el("div", { class: "ip-panel-head" }, [
        el("div", {}, [
          el("h2", { text: title }),
          desc ? el("p", { text: desc }) : null,
        ]),
        right || null,
      ]),
      body,
    ]);
  }
  function moneyEl(halalas, cls) {
    return el("span", {
      class: "ip-money ip-num " + (cls || ""),
      text: T.money(halalas),
    });
  }
  function chapters() {
    return D.chapters.filter(function (c) {
      return c.kind !== "divider";
    });
  }
  function lessonsOf(chId) {
    return D.lessons
      .filter(function (l) {
        return l.chapterId === chId;
      })
      .sort(byOrder);
  }
  function lessonById(id) {
    return D.lessons.filter(function (l) {
      return l.id === id;
    })[0];
  }
  function chapterById(id) {
    return D.chapters.filter(function (c) {
      return c.id === id;
    })[0];
  }

  // ================================================================ home ===
  function lessonStats() {
    var keys = termKeys();
    var st = {};
    D.lessons.forEach(function (l) {
      st[l.id] = { views: 0, likes: 0, dislikes: 0 };
    });
    D.progress.forEach(function (p) {
      Object.keys(p.lessons || {}).forEach(function (id) {
        if (st[id]) st[id].views += viewsIn(p.lessons[id].days, keys);
      });
      Object.keys(p.reactions || {}).forEach(function (id) {
        if (!st[id]) return;
        if (p.reactions[id] === 1) st[id].likes++;
        else if (p.reactions[id] === -1) st[id].dislikes++;
      });
    });
    return st;
  }
  function activeInTerm(p) {
    var keys = termKeys();
    if (!keys) return true;
    return (
      Object.keys(p.lessons || {}).some(function (id) {
        return viewsIn(p.lessons[id].days, keys) > 0;
      }) || T.inTerm(term, p.lastSeenAt)
    );
  }
  function courseEarningsInTerm() {
    return M.earnings.filter(function (e) {
      return (
        e.course === courseId && T.inTerm(term, e.purchasedAt || e.createdAt)
      );
    });
  }
  function studentsThisTerm() {
    var bought = courseEarningsInTerm().length;
    var active = D.progress.filter(activeInTerm).length;
    return Math.max(bought, active);
  }
  var AR_ORD = [
    "",
    "الأول",
    "الثاني",
    "الثالث",
    "الرابع",
    "الخامس",
    "السادس",
    "السابع",
    "الثامن",
    "التاسع",
    "العاشر",
    "الحادي عشر",
    "الثاني عشر",
    "الثالث عشر",
    "الرابع عشر",
    "الخامس عشر",
    "السادس عشر",
    "السابع عشر",
    "الثامن عشر",
    "التاسع عشر",
    "العشرين",
  ];

  function heroArt() {
    // An original illustration: a rising line of nodes over layered waves.
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "ip-hero-art");
    svg.setAttribute("viewBox", "0 0 1200 300");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML =
      '<defs><linearGradient id="ipw1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c77dff" stop-opacity=".55"/><stop offset="1" stop-color="#c77dff" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="ipw2" x1="0" x2="1"><stop offset="0" stop-color="#b829ea" stop-opacity=".35"/><stop offset="1" stop-color="#6d28d9" stop-opacity=".15"/></linearGradient></defs>' +
      '<path d="M0 230 C200 180 320 260 520 210 S880 120 1200 170 V300 H0Z" fill="url(#ipw2)"/>' +
      '<path d="M0 262 C240 230 420 290 640 250 S980 210 1200 236 V300 H0Z" fill="url(#ipw1)" opacity=".7"/>' +
      '<polyline points="60,250 220,214 380,226 540,160 700,176 860,96 1020,110 1150,40" fill="none" stroke="#c77dff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>' +
      [
        [60, 250],
        [220, 214],
        [380, 226],
        [540, 160],
        [700, 176],
        [860, 96],
        [1020, 110],
        [1150, 40],
      ]
        .map(function (p, i) {
          return (
            '<circle cx="' +
            p[0] +
            '" cy="' +
            p[1] +
            '" r="' +
            (i === 7 ? 9 : 6) +
            '" fill="' +
            (i === 7 ? "#f5d0fe" : "#140c24") +
            '" stroke="#c77dff" stroke-width="3"/>'
          );
        })
        .join("") +
      '<circle cx="1150" cy="40" r="22" fill="none" stroke="#f5d0fe" stroke-opacity=".35" stroke-width="2"/>';
    return svg;
  }

  function viewHome(host) {
    var hour = new Date().getHours();
    var greet =
      hour < 12
        ? t("صباح الخير", "Good morning")
        : t("مساء الخير", "Good evening");
    var week = T.termWeek(T.currentTerm(terms));
    var current = T.currentTerm(terms);
    var students = studentsThisTerm();
    var waiting = awaitingComments().length;
    var fresh = me.admin
      ? D.progress.filter(function (p) {
          var d = T.toDate(p.firstSeenAt);
          return d && (!lastSeen || d > lastSeen);
        }).length
      : newEarnings().filter(function (e) {
          return e.course === courseId;
        }).length;
    var termTotal = courseEarningsInTerm().reduce(function (s, e) {
      return s + (e.amount || 0);
    }, 0);
    var intro =
      greet +
      t("، ", ", ") +
      displayName() +
      "." +
      (current
        ? " " +
          t(
            current.name + " في أسبوعه " + (AR_ORD[week] || week) + ".",
            current.name + " is in week " + week + ".",
          )
        : "");
    var headline = el("h1", {}, [
      el("em", {
        text: t(
          T.num(students) + " طالب",
          T.num(students) + (students === 1 ? " student" : " students"),
        ),
      }),
      t(" يتعلّم معك هالترم، ", " learning with you this term, "),
      waiting
        ? t(
            "و" + T.num(waiting) + " تعليق ينتظر ردك.",
            "and " +
              T.num(waiting) +
              (waiting === 1 ? " comment is" : " comments are") +
              " waiting for you.",
          )
        : t("وكل التعليقات تم الرد عليها.", "and every comment has a reply."),
    ]);
    host.appendChild(
      el("section", { class: "ip-hero" }, [
        el("div", { class: "ip-hero-grid" }),
        heroArt(),
        el("div", { class: "ip-hero-copy" }, [
          el("p", { text: intro }),
          headline,
        ]),
        el("div", { class: "ip-hero-side" }, [
          el("div", {}, [
            el("b", { class: "ip-num", text: T.num(fresh) }),
            el("span", {
              text: t("طالب جديد منذ آخر دخول لك", "new since your last visit"),
            }),
          ]),
          me.admin
            ? null
            : el("div", {}, [
                el("b", {}, moneyEl(termTotal)),
                el("span", {}, [
                  t(
                    "أرباحك في " + (current ? current.name : "الترم") + " ",
                    "Your earnings in " +
                      (current ? current.name : "this term") +
                      " ",
                  ),
                  el("a", {
                    href: "#earnings",
                    text: t("الأرباح", "Earnings"),
                  }),
                ]),
              ]),
        ]),
      ]),
    );
    host.appendChild(performancePanel());
  }

  function performancePanel() {
    var wrap = el("div");
    function draw() {
      T.clear(wrap);
      var st = lessonStats();
      var tot = { views: 0, likes: 0, dislikes: 0 };
      Object.keys(st).forEach(function (k) {
        tot.views += st[k].views;
        tot.likes += st[k].likes;
        tot.dislikes += st[k].dislikes;
      });
      var stats = el("div", { class: "ip-inline-stats" }, [
        el("div", {}, [
          el("b", { text: T.num(tot.views) }),
          el("span", { text: t("مشاهدة", "Views") }),
        ]),
        el("div", {}, [
          el("b", { text: T.pct(tot.likes, tot.likes + tot.dislikes) }),
          el("span", { text: t("نسبة الإعجاب", "Like ratio") }),
        ]),
        el("div", {}, [
          el("b", { class: "ip-good", text: T.num(tot.likes) }),
          el("span", { text: t("إعجاب", "Likes") }),
        ]),
        el("div", {}, [
          el("b", { class: "ip-bad", text: T.num(tot.dislikes) }),
          el("span", { text: t("عدم إعجاب", "Dislikes") }),
        ]),
      ]);
      var cols = el("div", { class: "ip-acc-cols" }, [
        el("span", { text: t("الفصل / الدرس", "Chapter / lesson") }),
        el("span", { text: t("المشاهدات", "Views") }),
        el("span", { text: t("نسبة الإعجاب", "Like ratio") }),
        el("span", {}, icon("thumbUp")),
        el("span", {}, icon("thumbDown")),
      ]);
      var list = el("div", { class: "ip-acc" });
      chapters().forEach(function (ch) {
        var ls = lessonsOf(ch.id);
        var sum = { views: 0, likes: 0, dislikes: 0 };
        ls.forEach(function (l) {
          sum.views += st[l.id].views;
          sum.likes += st[l.id].likes;
          sum.dislikes += st[l.id].dislikes;
        });
        var body = el("div", { class: "ip-acc-body", hidden: true });
        ls.forEach(function (l) {
          var s = st[l.id];
          body.appendChild(rowHead(l.title, null, s, "div"));
        });
        var head = rowHead(
          ch.title,
          t(ls.length + " درس", ls.length + " lessons"),
          sum,
          "button",
        );
        head.setAttribute("aria-expanded", "false");
        head.addEventListener("click", function () {
          var open = head.getAttribute("aria-expanded") !== "true";
          head.setAttribute("aria-expanded", open ? "true" : "false");
          body.hidden = !open;
        });
        list.appendChild(el("div", { class: "ip-acc-row" }, [head, body]));
      });
      if (!chapters().length)
        list.appendChild(
          el("div", { class: "ip-empty" }, [
            t("ما فيه فصول بعد. ", "No chapters yet. "),
            el("a", {
              href: "#course",
              text: t("أضف أول فصل", "Add your first chapter"),
            }),
          ]),
        );
      wrap.append(
        el("div", { class: "ip-panel-head", style: "margin-bottom:8px" }, [
          el("div"),
          stats,
        ]),
        cols,
        list,
      );
    }
    function rowHead(title, sub, s, tag) {
      var node = el(
        tag,
        { class: "ip-acc-head", type: tag === "button" ? "button" : null },
        [
          el("span", { class: "ip-title" }, [
            tag === "button" ? icon("chevron") : null,
            el("span", { text: title }),
            sub ? el("small", { class: "ip-muted", text: sub }) : null,
          ]),
          el("span", { text: T.num(s.views) }),
          el("span", { text: T.pct(s.likes, s.likes + s.dislikes) }),
          el("span", { class: "ip-good", text: T.num(s.likes) }),
          el("span", { class: "ip-bad", text: T.num(s.dislikes) }),
        ],
      );
      return node;
    }
    draw();
    return panel(
      t("أداء دروسك", "How your lessons are doing"),
      t(
        "كل الأرقام لترم واحد: المشاهدات، الإعجاب، وعدم الإعجاب.",
        "All numbers are for one term: views, likes and dislikes.",
      ),
      el("label", { class: "ip-filter-row" }, [
        el("span", { text: t("الترم", "Term") }),
        termSelect(draw),
      ]),
      wrap,
    );
  }

  // ============================================================ earnings ===
  function viewEarnings(host) {
    host.appendChild(
      seg(
        [
          { id: "log", label: t("السجل", "Log") },
          { id: "dues", label: t("المستحقات", "Dues") },
        ],
        earningsTab,
        function (v) {
          earningsTab = v;
          render();
        },
      ),
    );
    if (earningsTab === "dues") return viewDues(host);
    var inTerm = M.earnings.filter(function (e) {
      return T.inTerm(term, e.purchasedAt || e.createdAt);
    });
    var total = inTerm.reduce(function (s, e) {
      return s + (e.amount || 0);
    }, 0);
    host.appendChild(
      el(
        "section",
        {
          class: "ip-panel",
          style:
            "background:linear-gradient(120deg,var(--ip-accent-soft),transparent),var(--ip-panel);display:flex;align-items:center;gap:20px",
        },
        [
          el(
            "span",
            {
              class: "ip-avatar",
              style: "width:72px;height:72px;border-radius:20px",
            },
            icon("wallet"),
          ),
          el("div", {}, [
            el("div", {
              class: "ip-muted",
              text: term
                ? t(
                    "إجمالي أرباحك في " + term.name,
                    "Your total earnings in " + term.name,
                  )
                : t("إجمالي أرباحك", "Your total earnings"),
            }),
            el(
              "div",
              { style: "font-size:clamp(30px,4vw,46px);font-weight:700" },
              moneyEl(total),
            ),
          ]),
        ],
      ),
    );
    host.appendChild(
      panel(
        t("أرباحك بالأسبوع", "Earnings by week"),
        t(
          "حصتك من الاشتراكات المكتملة، كل عمود أسبوع من الأحد إلى السبت.",
          "Your share of completed enrollments; each bar is a week, Sunday to Saturday.",
        ),
        null,
        weeklyChart(inTerm),
      ),
    );
    host.appendChild(earningsTable());
  }

  function weeklyChart(entries) {
    if (!entries.length)
      return el("div", {
        class: "ip-empty",
        text: t("ما فيه أرباح في هذه الفترة.", "No earnings in this period."),
      });
    var dates = entries.map(function (e) {
      return T.toDate(e.purchasedAt || e.createdAt);
    });
    var start = term
      ? new Date(term.start)
      : new Date(Math.min.apply(null, dates));
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - start.getDay());
    var end = new Date(
      Math.min(
        Date.now(),
        term && term.end.getFullYear() < 9000 ? term.end.getTime() : Date.now(),
      ),
    );
    var weeks = [];
    for (var d = new Date(start); d <= end; d.setDate(d.getDate() + 7))
      weeks.push({ start: new Date(d), value: 0 });
    if (!weeks.length) weeks.push({ start: start, value: 0 });
    entries.forEach(function (e, i) {
      var idx = Math.floor((dates[i] - start) / (7 * 86400000));
      if (weeks[idx]) weeks[idx].value += e.amount || 0;
    });
    var max =
      Math.max.apply(
        null,
        weeks.map(function (w) {
          return w.value;
        }),
      ) || 1;
    var W = 1000,
      H = 300,
      L = 60,
      B = 36,
      top = 24;
    var bw = (W - L) / weeks.length;
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "ip-bars ip-money");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("role", "img");
    svg.setAttribute(
      "aria-label",
      t("رسم بياني لأرباحك بالأسبوع", "Bar chart of your earnings by week"),
    );
    svg.setAttribute("direction", "ltr");
    var html = "";
    for (var g = 0; g <= 4; g++) {
      var v = (max * g) / 4,
        y = H - B - ((H - B - top) * g) / 4;
      html +=
        '<line x1="' + L + '" x2="' + W + '" y1="' + y + '" y2="' + y + '"/>';
      html +=
        '<text x="' +
        (L - 10) +
        '" y="' +
        (y + 4) +
        '" text-anchor="end">' +
        short(v / 100) +
        "</text>";
    }
    var every = Math.max(1, Math.ceil(weeks.length / 8));
    weeks.forEach(function (w, i) {
      var h = ((H - B - top) * w.value) / max;
      var x = L + i * bw + bw * 0.18;
      html +=
        '<rect class="ip-bar" rx="6" x="' +
        x +
        '" y="' +
        (H - B - h) +
        '" width="' +
        bw * 0.64 +
        '" height="' +
        Math.max(h, w.value ? 2 : 0) +
        '"><title>' +
        (w.start.getMonth() + 1) +
        "/" +
        w.start.getDate() +
        ": " +
        (w.value / 100).toFixed(2) +
        " SAR</title></rect>";
      if (w.value === max && w.value)
        html +=
          '<text x="' +
          (x + bw * 0.32) +
          '" y="' +
          (H - B - h - 8) +
          '" text-anchor="middle" style="fill:var(--ip-text);font-weight:700">' +
          short(w.value / 100) +
          "</text>";
      if (i % every === 0)
        html +=
          '<text x="' +
          (x + bw * 0.32) +
          '" y="' +
          (H - 10) +
          '" text-anchor="middle">' +
          (w.start.getMonth() + 1) +
          "/" +
          w.start.getDate() +
          "</text>";
    });
    svg.innerHTML = html;
    return svg;
  }
  function short(v) {
    return v >= 1000
      ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + "k"
      : String(Math.round(v));
  }

  function earningsTable() {
    var search = el("input", {
      class: "ip-input",
      type: "search",
      placeholder: t("بحث بالاسم أو الكورس…", "Search by name or course…"),
    });
    var sort = el(
      "select",
      { class: "ip-select", "aria-label": t("ترتيب", "Sort") },
      [
        el("option", { value: "new", text: t("الأحدث", "Newest") }),
        el("option", { value: "old", text: t("الأقدم", "Oldest") }),
        el("option", { value: "high", text: t("الأعلى", "Highest") }),
      ],
    );
    var body = el("tbody");
    var count = el("p", { class: "ip-muted", style: "margin:8px 0 0" });
    function draw() {
      var q = search.value.trim().toLowerCase();
      var rows = M.earnings.filter(function (e) {
        return (
          T.inTerm(term, e.purchasedAt || e.createdAt) &&
          (!q ||
            (e.studentName + " " + courseTitle(e.course))
              .toLowerCase()
              .indexOf(q) >= 0)
        );
      });
      rows.sort(function (a, b) {
        if (sort.value === "high") return (b.amount || 0) - (a.amount || 0);
        var d =
          T.toDate(b.purchasedAt || b.createdAt) -
          T.toDate(a.purchasedAt || a.createdAt);
        return sort.value === "old" ? -d : d;
      });
      T.clear(body);
      rows.forEach(function (e) {
        body.appendChild(
          el("tr", {}, [
            el(
              "td",
              {},
              el("span", { class: "ip-person" }, [
                el("span", {
                  class: "ip-avatar",
                  text: T.initials(e.studentName),
                }),
                e.studentName || "—",
              ]),
            ),
            el("td", { text: courseTitle(e.course) }),
            el(
              "td",
              {},
              el("span", { class: "ip-pill-money" }, moneyEl(e.paid)),
            ),
            el(
              "td",
              { class: "ip-center" },
              e.coupon
                ? el("span", { class: "ip-chip ip-chip-accent" }, [
                    e.coupon,
                    el("span", {
                      class: "ip-num",
                      text: (e.couponPct || 0) + "%",
                    }),
                  ])
                : "—",
            ),
            el("td", {
              class: "ip-center ip-num",
              text: (e.sharePct || 0) + "%",
            }),
            el(
              "td",
              {},
              el("span", { class: "ip-pill-money" }, moneyEl(e.amount)),
            ),
            el(
              "td",
              { class: "ip-center" },
              el("span", {
                class: "ip-chip " + (e.kind === "new" ? "ip-chip-good" : ""),
                text:
                  e.kind === "new" ? t("جديد", "New") : t("عائد", "Returning"),
              }),
            ),
            el("td", {
              class: "ip-num",
              text: T.day(e.purchasedAt || e.createdAt),
            }),
          ]),
        );
      });
      if (!rows.length)
        body.appendChild(
          el(
            "tr",
            {},
            el("td", {
              colspan: "8",
              class: "ip-center ip-muted",
              text: t("ما فيه نتائج.", "No results."),
            }),
          ),
        );
      count.textContent = t(rows.length + " عملية", rows.length + " entries");
    }
    search.addEventListener("input", draw);
    sort.addEventListener("change", draw);
    var table = el("table", { class: "ip-table" }, [
      el(
        "thead",
        {},
        el(
          "tr",
          {},
          [
            t("الطالب", "Student"),
            t("الكورس", "Course"),
            t("المدفوع", "Paid"),
            t("الكوبون", "Coupon"),
            t("نسبتك", "Your %"),
            t("حصتك", "Your share"),
            t("النوع", "Type"),
            t("التاريخ", "Date"),
          ].map(function (h) {
            return el("th", { text: h });
          }),
        ),
      ),
      body,
    ]);
    draw();
    return el("section", { class: "ip-panel" }, [
      el("div", { class: "ip-toolbar" }, [
        el("label", { class: "ip-search" }, [
          icon("search"),
          el("span", { class: "ip-sr", text: t("بحث", "Search") }),
          search,
        ]),
        sort,
        termSelect(function () {
          render();
        }),
      ]),
      el("div", { class: "ip-table-wrap" }, table),
      count,
    ]);
  }

  function viewDues(host) {
    var earned = M.earnings.reduce(function (s, e) {
      return s + (e.amount || 0);
    }, 0);
    var paid = M.payouts.reduce(function (s, p) {
      return s + (p.amount || 0);
    }, 0);
    host.appendChild(
      el("div", { class: "ip-stats" }, [
        el("div", { class: "ip-stat" }, [
          el("b", {}, moneyEl(earned)),
          el("span", { text: t("إجمالي أرباحك", "Total earned") }),
        ]),
        el("div", { class: "ip-stat" }, [
          el("b", {}, moneyEl(paid)),
          el("span", { text: t("تم تحويله لك", "Paid to you") }),
        ]),
        el("div", { class: "ip-stat" }, [
          el(
            "b",
            { class: earned - paid > 0 ? "ip-good" : "" },
            moneyEl(Math.max(0, earned - paid)),
          ),
          el("span", { text: t("مستحق لك", "Owed to you") }),
        ]),
      ]),
    );
    var rows = M.payouts.slice().sort(function (a, b) {
      return T.toDate(b.paidAt) - T.toDate(a.paidAt);
    });
    host.appendChild(
      panel(
        t("التحويلات", "Payouts"),
        t(
          "كل تحويل سجّلته شوق لحسابك.",
          "Every transfer Shoug recorded to you.",
        ),
        null,
        rows.length
          ? el(
              "div",
              { class: "ip-table-wrap" },
              el("table", { class: "ip-table", style: "min-width:480px" }, [
                el(
                  "thead",
                  {},
                  el(
                    "tr",
                    {},
                    [
                      t("التاريخ", "Date"),
                      t("المبلغ", "Amount"),
                      t("ملاحظة", "Note"),
                    ].map(function (h) {
                      return el("th", { text: h });
                    }),
                  ),
                ),
                el(
                  "tbody",
                  {},
                  rows.map(function (p) {
                    return el("tr", {}, [
                      el("td", { class: "ip-num", text: T.day(p.paidAt) }),
                      el(
                        "td",
                        {},
                        el(
                          "span",
                          { class: "ip-pill-money" },
                          moneyEl(p.amount),
                        ),
                      ),
                      el("td", { text: p.note || "—" }),
                    ]);
                  }),
                ),
              ]),
            )
          : el("div", {
              class: "ip-empty",
              text: t("ما فيه تحويلات بعد.", "No payouts yet."),
            }),
      ),
    );
    var p = M.payout || {};
    var beneficiary = el("input", {
      class: "ip-input",
      value: p.beneficiary || "",
      maxlength: 120,
    });
    var bank = el("input", {
      class: "ip-input",
      value: p.bankName || "",
      maxlength: 80,
    });
    var iban = el("input", {
      class: "ip-input ip-num",
      value: p.iban || "",
      placeholder: "SA0000000000000000000000",
      maxlength: 34,
      dir: "ltr",
    });
    var form = el("form", { class: "ip-form-grid" }, [
      T.field(t("اسم المستفيد", "Beneficiary name"), beneficiary),
      T.field(t("البنك", "Bank"), bank),
      T.field(
        "IBAN",
        iban,
        t("يظهر لك ولشوق فقط.", "Only you and Shoug can see this."),
      ),
      el(
        "div",
        { style: "align-self:end" },
        el("button", {
          type: "submit",
          class: "ip-btn ip-btn-primary",
          text: t("حفظ", "Save"),
        }),
      ),
    ]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = iban.value.replace(/\s+/g, "").toUpperCase();
      if (value && !/^SA\d{22}$/.test(value)) {
        T.toast(
          t(
            "رقم الآيبان لازم يبدأ بـ SA ويتبعه 22 رقم.",
            "The IBAN must be SA followed by 22 digits.",
          ),
          "error",
        );
        return iban.focus();
      }
      var data = {
        beneficiary: beneficiary.value.trim(),
        bankName: bank.value.trim(),
        iban: value,
        updatedAt: ST(),
      };
      db.collection("instructors")
        .doc(user.uid)
        .collection("private")
        .doc("payout")
        .set(data)
        .then(function () {
          M.payout = data;
          T.toast(t("تم الحفظ.", "Saved."));
        })
        .catch(T.fail);
    });
    host.appendChild(
      panel(
        t("بيانات التحويل", "Payout details"),
        t("وين نحوّل لك أرباحك.", "Where your earnings should be sent."),
        null,
        form,
      ),
    );
  }

  // ======================================================= course control ===
  function viewCourse(host) {
    var list = el("div", { class: "ip-course-list" });
    var c = courses[courseId] || {};
    var totalLessons = D.lessons.length,
      withVideo = D.lessons.filter(function (l) {
        return l.video;
      }).length;
    D.chapters.forEach(function (ch, index) {
      list.appendChild(chapterRow(ch, index));
    });
    if (!D.chapters.length && courseId === "ethics" && isAdmin)
      // The ETHCS303 recordings are already in storage; the admin page writes them in slide order.
      list.appendChild(
        el("div", { class: "ip-empty" }, [
          el("p", {
            text: t(
              "دروس الأخلاقيات المسجّلة جاهزة. استوردها مرة وحدة وتظهر هنا بترتيب الشرائح.",
              "The recorded Ethics lessons are ready. Import them once and they appear here in slide order.",
            ),
          }),
          el(
            "a",
            { class: "ip-btn ip-btn-primary", href: "/admin/instructors/" },
            [
              icon("upload"),
              t("استيراد دروس الأخلاقيات", "Import Ethics lessons"),
            ],
          ),
        ]),
      );
    else if (!D.chapters.length)
      list.appendChild(
        el("div", {
          class: "ip-empty",
          text: t(
            "ابدأ بإضافة فصل، ثم أضف الدروس وارفع فيديوهاتها.",
            "Start by adding a chapter, then add lessons and upload their videos.",
          ),
        }),
      );
    host.appendChild(
      panel(
        courseTitle(courseId),
        t(
          totalLessons +
            " درس · " +
            withVideo +
            " عليها فيديو. اسحب من المقبض لإعادة الترتيب.",
          totalLessons +
            " lessons · " +
            withVideo +
            " with video. Drag the handle to reorder.",
        ),
        el("div", { class: "ip-add-row", style: "padding:0" }, [
          el(
            "button",
            {
              type: "button",
              class: "ip-btn",
              onclick: function () {
                editChapter(null, "divider");
              },
            },
            [icon("plus"), t("فاصل", "Divider")],
          ),
          el(
            "button",
            {
              type: "button",
              class: "ip-btn ip-btn-primary",
              onclick: function () {
                editChapter(null, "chapter");
              },
            },
            [icon("plus"), t("فصل جديد", "New chapter")],
          ),
        ]),
        list,
      ),
    );
    if (c.description)
      host.appendChild(el("p", { class: "ip-muted", text: c.description }));
  }

  function chapterRow(ch, index) {
    var isDivider = ch.kind === "divider";
    var ls = lessonsOf(ch.id);
    var withVideo = ls.filter(function (l) {
      return l.video;
    }).length;
    var open = !!openChapters[ch.id];
    var row = el("div", {
      class:
        "ip-ch" +
        (isDivider ? " ip-divider" : "") +
        (ch.hidden ? " ip-ch-hidden" : ""),
      "data-id": ch.id,
    });
    var grip = el(
      "button",
      {
        type: "button",
        class: "ip-grip",
        "aria-label": t(
          "إعادة ترتيب: استخدم الأسهم",
          "Reorder: use arrow keys",
        ),
        title: t("اسحب لإعادة الترتيب", "Drag to reorder"),
      },
      icon("grip"),
    );
    grip.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      e.preventDefault();
      moveChapter(index, e.key === "ArrowUp" ? -1 : 1);
    });
    dragSource(row, grip, "chapter", ch.id);
    dropTarget(row, function (kind, id) {
      if (kind === "chapter" && id !== ch.id) reorderChapter(id, ch.id);
      else if (kind === "lesson" && !isDivider) moveLesson(id, ch.id, null);
    });
    var title = isDivider
      ? el("span", { class: "ip-ch-title-text", text: ch.title })
      : el(
          "button",
          {
            type: "button",
            class: "ip-ch-toggle",
            "aria-expanded": open ? "true" : "false",
            onclick: function () {
              openChapters[ch.id] = !open;
              render();
            },
          },
          [icon("chevron"), el("span", { text: ch.title })],
        );
    var actions = el("div", { class: "ip-ch-actions" });
    if (!isDivider) {
      actions.append(
        el("span", {
          class: "ip-chip ip-chip-accent ip-num",
          title: t(
            "دروس عليها فيديو / كل الدروس",
            "Lessons with video / all lessons",
          ),
          text: withVideo + "/" + ls.length,
        }),
        el("button", {
          type: "button",
          class: "ip-btn ip-btn-sm",
          text: t("سو اختبار", "Make quiz"),
          onclick: function () {
            editQuiz(null, ch.id);
          },
        }),
        iconButton("lines", t("الوصف", "Description"), function () {
          editChapter(ch);
        }),
        iconButton(
          ch.hidden ? "eyeOff" : "eye",
          ch.hidden
            ? t(
                "مخفي عن الطلاب، اضغط لإظهاره",
                "Hidden from students, click to show",
              )
            : t(
                "ظاهر للطلاب، اضغط لإخفائه",
                "Visible to students, click to hide",
              ),
          function () {
            db.collection("teachCourses")
              .doc(courseId)
              .collection("chapters")
              .doc(ch.id)
              .update({ hidden: !ch.hidden, updatedAt: ST() })
              .then(function () {
                ch.hidden = !ch.hidden;
                render();
              })
              .catch(T.fail);
          },
        ),
      );
    } else {
      actions.append(
        iconButton("pencil", t("تعديل", "Edit"), function () {
          editChapter(ch);
        }),
      );
    }
    actions.append(
      iconButton("trash", t("حذف", "Delete"), function () {
        deleteChapter(ch);
      }),
    );
    row.appendChild(el("div", { class: "ip-ch-head" }, [grip, title, actions]));
    if (!isDivider && open) {
      var lessons = el("div", { class: "ip-lessons" });
      ls.forEach(function (l, i) {
        lessons.appendChild(lessonRow(l, i, ls));
      });
      lessons.appendChild(
        el(
          "div",
          {},
          el(
            "button",
            {
              type: "button",
              class: "ip-btn ip-btn-sm",
              onclick: function () {
                editLesson(null, ch.id);
              },
            },
            [icon("plus"), t("درس جديد", "New lesson")],
          ),
        ),
      );
      row.appendChild(lessons);
    }
    return row;
  }

  function iconButton(name, label, onClick) {
    return el(
      "button",
      {
        type: "button",
        class: "ip-icon-btn",
        "aria-label": label,
        title: label,
        onclick: onClick,
      },
      icon(name),
    );
  }

  function lessonRow(l, index, siblings) {
    var up = uploads[l.id];
    var row = el("div", {
      class: "ip-lesson" + (l.hidden ? " ip-lesson-hidden" : ""),
      "data-id": l.id,
    });
    var grip = el(
      "button",
      {
        type: "button",
        class: "ip-grip",
        "aria-label": t(
          "إعادة ترتيب الدرس: استخدم الأسهم",
          "Reorder lesson: use arrow keys",
        ),
      },
      icon("grip"),
    );
    grip.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      e.preventDefault();
      var target = siblings[index + (e.key === "ArrowUp" ? -1 : 1)];
      if (!target) return;
      if (e.key === "ArrowUp") moveLesson(l.id, l.chapterId, target.id);
      else
        moveLesson(
          l.id,
          l.chapterId,
          siblings[index + 2] ? siblings[index + 2].id : null,
        );
    });
    dragSource(row, grip, "lesson", l.id);
    dropTarget(row, function (kind, id) {
      if (kind === "lesson" && id !== l.id) moveLesson(id, l.chapterId, l.id);
    });
    var thumb = el("div", { class: "ip-thumb" }, [
      l.thumb ? el("img", { src: l.thumb, alt: "" }) : icon("video"),
      l.video && l.video.duration
        ? el("span", { class: "ip-dur", text: T.duration(l.video.duration) })
        : null,
    ]);
    var cps = D.checkpoints.filter(function (c) {
      return c.lessonId === l.id;
    }).length;
    var meta = l.video
      ? [
          T.duration(l.video.duration),
          (l.video.size / 1048576).toFixed(0) + " MB",
          cps
            ? t(cps + " سؤال داخل الفيديو", cps + " in-video questions")
            : null,
        ]
          .filter(Boolean)
          .join(" · ")
      : t("ما عليه فيديو بعد", "No video yet");
    var info = el("div", { style: "min-width:0" }, [
      el("div", { class: "ip-lesson-title", text: l.title }),
      el("div", { class: "ip-lesson-meta", text: meta }),
      up
        ? el(
            "div",
            {
              class: "ip-progress",
              "aria-label": t("تقدّم الرفع", "Upload progress"),
            },
            el("i", {
              id: "ip-up-" + l.id,
              style: "width:" + Math.round(up.progress * 100) + "%",
            }),
          )
        : null,
      up
        ? el("div", {
            class: "ip-lesson-meta",
            id: "ip-up-text-" + l.id,
            text:
              t("جاري الرفع… ", "Uploading… ") +
              Math.round(up.progress * 100) +
              "%",
          })
        : null,
    ]);
    var file = el("input", {
      type: "file",
      accept: "video/mp4,video/webm,video/quicktime",
      hidden: true,
    });
    file.addEventListener("change", function () {
      if (file.files[0]) upload(l, file.files[0]);
    });
    var actions = el("div", { class: "ip-ch-actions" }, [
      file,
      up
        ? el("button", {
            type: "button",
            class: "ip-btn ip-btn-sm ip-btn-danger",
            text: t("إلغاء الرفع", "Cancel upload"),
            onclick: function () {
              up.controller.abort();
            },
          })
        : el(
            "button",
            {
              type: "button",
              class: "ip-btn ip-btn-sm" + (l.video ? "" : " ip-btn-primary"),
              onclick: function () {
                file.click();
              },
            },
            [
              icon("upload"),
              l.video
                ? t("استبدال", "Replace")
                : t("رفع فيديو", "Upload video"),
            ],
          ),
      l.video
        ? iconButton("play", t("تشغيل", "Play"), function () {
            playVideo(l);
          })
        : null,
      l.video
        ? iconButton(
            "flag",
            t("أسئلة داخل الفيديو", "In-video questions"),
            function () {
              examsTab = "checkpoints";
              location.hash = "#exams";
            },
          )
        : null,
      isAdmin ? cramButton(l) : null,
      iconButton("pencil", t("تعديل", "Edit"), function () {
        editLesson(l);
      }),
      iconButton(
        l.hidden ? "eyeOff" : "eye",
        l.hidden
          ? t("مخفي، اضغط لإظهاره", "Hidden, click to show")
          : t("ظاهر، اضغط لإخفائه", "Visible, click to hide"),
        function () {
          lessonRef(l.id)
            .update({ hidden: !l.hidden, updatedAt: ST() })
            .then(function () {
              l.hidden = !l.hidden;
              render();
            })
            .catch(T.fail);
        },
      ),
      iconButton("trash", t("حذف", "Delete"), function () {
        deleteLesson(l);
      }),
    ]);
    row.append(grip, thumb, info, actions);
    return row;
  }

  // Marks a lesson for students' cram mode (وضع الزنقة).
  function cramButton(l) {
    var on = (D.cram || []).indexOf(l.id) >= 0;
    var b = iconButton(
      "bolt",
      on
        ? t("من دروس الزنقة، اضغط لإزالته", "In cram mode, click to remove")
        : t("أضفه لوضع الزنقة", "Add to cram mode"),
      function () {
        var FV = fb.firestore.FieldValue;
        db.collection("teachCourses")
          .doc(courseId)
          .update({
            cramLessons: on ? FV.arrayRemove(l.id) : FV.arrayUnion(l.id),
            updatedAt: ST(),
          })
          .then(function () {
            D.cram = on
              ? D.cram.filter(function (x) {
                  return x !== l.id;
                })
              : (D.cram || []).concat(l.id);
            render();
          })
          .catch(T.fail);
      },
    );
    if (on)
      b.style.cssText =
        "background:var(--ip-warn);color:#1d1200;border-color:transparent";
    b.setAttribute("aria-pressed", on ? "true" : "false");
    return b;
  }

  function lessonRef(id) {
    return db
      .collection("teachCourses")
      .doc(courseId)
      .collection("lessons")
      .doc(id);
  }
  function chapterRef(id) {
    return db
      .collection("teachCourses")
      .doc(courseId)
      .collection("chapters")
      .doc(id);
  }

  // drag & drop (mouse); the grip's arrow keys do the same from the keyboard
  var dragging = null;
  function dragSource(row, grip, kind, id) {
    grip.addEventListener("mousedown", function () {
      row.draggable = true;
    });
    grip.addEventListener(
      "touchstart",
      function () {
        row.draggable = true;
      },
      { passive: true },
    );
    row.addEventListener("dragstart", function (e) {
      e.stopPropagation();
      dragging = { kind: kind, id: id };
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", id);
      row.classList.add("ip-dragging");
    });
    row.addEventListener("dragend", function () {
      row.draggable = false;
      row.classList.remove("ip-dragging");
      dragging = null;
    });
  }
  function dropTarget(row, onDrop) {
    row.addEventListener("dragover", function (e) {
      if (!dragging) return;
      e.preventDefault();
      e.stopPropagation();
      row.classList.add("ip-drop-before");
    });
    row.addEventListener("dragleave", function () {
      row.classList.remove("ip-drop-before");
    });
    row.addEventListener("drop", function (e) {
      e.preventDefault();
      e.stopPropagation();
      row.classList.remove("ip-drop-before");
      if (dragging) onDrop(dragging.kind, dragging.id);
    });
  }
  function writeOrder(ref, items) {
    var batch = db.batch();
    items.forEach(function (item, i) {
      item.order = (i + 1) * 10;
      batch.update(ref(item.id), { order: item.order, updatedAt: ST() });
    });
    return batch.commit();
  }
  function reorderChapter(movedId, beforeId) {
    var list = D.chapters.filter(function (c) {
      return c.id !== movedId;
    });
    var moved = chapterById(movedId);
    var at = list.findIndex(function (c) {
      return c.id === beforeId;
    });
    list.splice(at < 0 ? list.length : at, 0, moved);
    D.chapters = list;
    render();
    writeOrder(chapterRef, list).catch(function (e) {
      T.fail(e);
      reloadStructure().then(render);
    });
  }
  function moveChapter(index, delta) {
    var list = D.chapters.slice();
    var j = index + delta;
    if (j < 0 || j >= list.length) return;
    var x = list[index];
    list[index] = list[j];
    list[j] = x;
    D.chapters = list;
    render();
    writeOrder(chapterRef, list)
      .then(function () {
        var g = document.querySelector(
          '.ip-ch[data-id="' + x.id + '"] .ip-grip',
        );
        if (g) g.focus();
      })
      .catch(T.fail);
  }
  // Move a lesson into chapterId, before lesson beforeId (or to the end).
  function moveLesson(lessonId, chapterId, beforeId) {
    var lesson = lessonById(lessonId);
    if (!lesson) return;
    var from = lesson.chapterId;
    var list = lessonsOf(chapterId).filter(function (l) {
      return l.id !== lessonId;
    });
    var at = beforeId
      ? list.findIndex(function (l) {
          return l.id === beforeId;
        })
      : -1;
    list.splice(at < 0 ? list.length : at, 0, lesson);
    lesson.chapterId = chapterId;
    openChapters[chapterId] = true;
    var batch = db.batch();
    list.forEach(function (l, i) {
      l.order = (i + 1) * 10;
      batch.update(lessonRef(l.id), {
        order: l.order,
        chapterId: chapterId,
        updatedAt: ST(),
      });
    });
    D.lessons.sort(byOrder);
    render();
    batch
      .commit()
      .then(function () {
        if (from !== chapterId) return;
        var g = document.querySelector(
          '.ip-lesson[data-id="' + lessonId + '"] .ip-grip',
        );
        if (g) g.focus();
      })
      .catch(function (e) {
        T.fail(e);
        reloadStructure().then(render);
      });
  }

  function editChapter(ch, kind) {
    kind = ch ? ch.kind : kind;
    var title = el("input", {
      class: "ip-input",
      value: ch ? ch.title : "",
      maxlength: 160,
      required: true,
    });
    var desc = el(
      "textarea",
      { class: "ip-textarea", maxlength: 2000 },
      ch ? ch.description || "" : "",
    );
    T.modal({
      title: ch
        ? t("تعديل", "Edit")
        : kind === "divider"
          ? t("فاصل جديد", "New divider")
          : t("فصل جديد", "New chapter"),
      body: [
        T.field(
          t("العنوان", "Title"),
          title,
          kind === "divider"
            ? t(
                "مثل: «تشابتر المراجعة النهائية»",
                "e.g. “Final review chapters”",
              )
            : null,
        ),
        kind === "divider"
          ? null
          : T.field(t("الوصف (اختياري)", "Description (optional)"), desc),
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            if (!title.value.trim()) {
              title.focus();
              return false;
            }
            var data = {
              title: title.value.trim(),
              description: kind === "divider" ? "" : desc.value.trim(),
              updatedAt: ST(),
            };
            var op = ch
              ? chapterRef(ch.id).update(data)
              : chapterRef(T.id()).set(
                  Object.assign(data, {
                    kind: kind,
                    hidden: false,
                    order:
                      D.chapters.reduce(function (m, c) {
                        return Math.max(m, c.order || 0);
                      }, 0) + 10,
                  }),
                );
            return op.then(reloadStructure).then(render);
          },
        },
      ],
    });
  }

  function editLesson(l, chapterId) {
    var title = el("input", {
      class: "ip-input",
      value: l ? l.title : "",
      maxlength: 160,
      required: true,
    });
    var desc = el(
      "textarea",
      { class: "ip-textarea", maxlength: 4000 },
      l ? l.description || "" : "",
    );
    var chSel = el(
      "select",
      { class: "ip-select" },
      chapters().map(function (c) {
        return el("option", {
          value: c.id,
          text: c.title,
          selected: c.id === (l ? l.chapterId : chapterId),
        });
      }),
    );
    T.modal({
      title: l ? t("تعديل الدرس", "Edit lesson") : t("درس جديد", "New lesson"),
      body: [
        T.field(t("عنوان الدرس", "Lesson title"), title),
        T.field(t("الفصل", "Chapter"), chSel),
        T.field(
          t(
            "وصف أو ملاحظات للطلاب (اختياري)",
            "Description or notes for students (optional)",
          ),
          desc,
        ),
        l
          ? null
          : el("p", {
              class: "ip-muted",
              text: t(
                "بعد الحفظ تقدر ترفع الفيديو من زر «رفع فيديو».",
                "After saving, use “Upload video” to add the video.",
              ),
            }),
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            if (!title.value.trim()) {
              title.focus();
              return false;
            }
            var data = {
              title: title.value.trim(),
              description: desc.value.trim(),
              chapterId: chSel.value,
              updatedAt: ST(),
            };
            var op;
            if (l) {
              if (chSel.value !== l.chapterId)
                data.order = (lessonsOf(chSel.value).length + 1) * 10;
              op = lessonRef(l.id).update(data);
            } else {
              op = lessonRef(T.id()).set(
                Object.assign(data, {
                  hidden: false,
                  order: (lessonsOf(chSel.value).length + 1) * 10,
                  video: null,
                  thumb: "",
                }),
              );
            }
            openChapters[chSel.value] = true;
            return op.then(reloadStructure).then(render);
          },
        },
      ],
    });
  }

  function deleteLesson(l) {
    return T.confirm(
      t("حذف الدرس؟", "Delete lesson?"),
      t(
        "بينحذف «" + l.title + "» والفيديو حقه وأسئلته نهائياً.",
        "“" +
          l.title +
          "”, its video and its in-video questions will be deleted permanently.",
      ),
      t("حذف", "Delete"),
    ).then(function (ok) {
      if (!ok) return;
      return removeLesson(l)
        .then(reloadStructure)
        .then(function () {
          return reload("teachCheckpoints", "checkpoints");
        })
        .then(render)
        .catch(T.fail);
    });
  }
  function removeLesson(l) {
    var batch = db.batch();
    batch.delete(lessonRef(l.id));
    D.checkpoints
      .filter(function (c) {
        return c.lessonId === l.id;
      })
      .forEach(function (c) {
        batch.delete(db.collection("teachCheckpoints").doc(c.id));
      });
    return batch.commit().then(function () {
      if (l.video && l.video.key)
        return T.deleteVideo(user, l.video.key).catch(function () {});
    });
  }
  function deleteChapter(ch) {
    var ls = lessonsOf(ch.id);
    var text = ls.length
      ? t(
          "بينحذف «" +
            ch.title +
            "» مع " +
            ls.length +
            " درس وفيديوهاتها واختباراته.",
          "“" +
            ch.title +
            "” will be deleted with its " +
            ls.length +
            " lessons, their videos and its quizzes.",
        )
      : t("بينحذف «" + ch.title + "».", "“" + ch.title + "” will be deleted.");
    return T.confirm(t("حذف؟", "Delete?"), text, t("حذف", "Delete")).then(
      function (ok) {
        if (!ok) return;
        return Promise.all(ls.map(removeLesson))
          .then(function () {
            var batch = db.batch();
            batch.delete(chapterRef(ch.id));
            D.quizzes
              .filter(function (q) {
                return q.lessonId === ch.id;
              })
              .forEach(function (q) {
                batch.delete(db.collection("teachQuizzes").doc(q.id));
              });
            return batch.commit();
          })
          .then(function () {
            return Promise.all([
              reloadStructure(),
              reload("teachQuizzes", "quizzes"),
              reload("teachCheckpoints", "checkpoints"),
            ]);
          })
          .then(render)
          .catch(T.fail);
      },
    );
  }

  function upload(l, file) {
    if (!/^video\/(mp4|webm|quicktime)$/.test(file.type))
      return T.toast(
        t(
          "ارفع فيديو MP4 أو WebM أو MOV.",
          "Upload an MP4, WebM or MOV video.",
        ),
        "error",
      );
    if (file.size > 5 * 1024 ** 3)
      return T.toast(
        t("أقصى حجم للفيديو 5 جيجا.", "Videos can be up to 5 GB."),
        "error",
      );
    var controller = new AbortController();
    var course = courseId;
    uploads[l.id] = { progress: 0, controller: controller };
    render();
    var info;
    T.inspectVideo(file)
      .then(function (i) {
        info = i;
        return T.uploadVideo(
          user,
          course,
          l.id,
          file,
          function (p) {
            if (!uploads[l.id]) return;
            uploads[l.id].progress = p;
            var bar = document.getElementById("ip-up-" + l.id);
            var txt = document.getElementById("ip-up-text-" + l.id);
            if (bar) bar.style.width = Math.round(p * 100) + "%";
            if (txt)
              txt.textContent =
                t("جاري الرفع… ", "Uploading… ") + Math.round(p * 100) + "%";
          },
          controller.signal,
        );
      })
      .then(function (done) {
        var old = l.video && l.video.key;
        return db
          .collection("teachCourses")
          .doc(course)
          .collection("lessons")
          .doc(l.id)
          .update({
            video: {
              key: done.key,
              size: file.size,
              type: file.type,
              name: file.name.slice(0, 200),
              duration: Math.round(info.duration || 0),
            },
            thumb: info.thumb && info.thumb.length <= 90000 ? info.thumb : "",
            updatedAt: ST(),
          })
          .then(function () {
            if (old && old !== done.key)
              T.deleteVideo(user, old).catch(function () {});
            T.toast(
              t(
                "تم رفع فيديو «" + l.title + "».",
                "Uploaded the video for “" + l.title + "”.",
              ),
            );
          });
      })
      .catch(function (e) {
        if (e && e.name === "AbortError")
          T.toast(t("تم إلغاء الرفع.", "Upload cancelled."));
        else T.fail(e);
      })
      .then(function () {
        delete uploads[l.id];
        if (course === courseId)
          return reloadStructure().then(function () {
            rerenderIf("course");
          });
      });
  }

  function playVideo(l) {
    var video = el("video", {
      controls: true,
      playsinline: true,
      preload: "metadata",
      style: "width:100%;border-radius:12px;background:#000",
    });
    T.playbackSession(user, courseId).then(function () {
      video.src = "/course-media/" + l.video.key;
    });
    T.modal({
      title: l.title,
      body: video,
      wide: true,
      actions: [{ label: t("إغلاق", "Close") }],
      onClose: function () {
        video.pause();
      },
    });
  }

  // ===================================================== students & stats ===
  function studentRows() {
    var keys = termKeys();
    var weekAgo = dayKey(new Date(Date.now() - 7 * 86400000));
    return D.progress.map(function (p) {
      var views = 0,
        viewsWeek = 0,
        watch = 0,
        seen = 0;
      Object.keys(p.lessons || {}).forEach(function (id) {
        var x = p.lessons[id];
        var v = viewsIn(x.days, keys);
        views += v;
        viewsWeek += viewsIn(x.days, { from: weekAgo, to: "99999999" });
        if (v || !keys) {
          seen += lessonById(id) ? 1 : 0;
          watch += Number(x.watch) || 0;
        }
      });
      var qs = Object.keys(p.quizzes || {}).map(function (k) {
        return p.quizzes[k];
      });
      var scored = qs.filter(function (q) {
        return q.total;
      });
      var avg = scored.length
        ? scored.reduce(function (s, q) {
            return s + q.score / q.total;
          }, 0) / scored.length
        : null;
      var quizWeek = qs.some(function (q) {
        return q.at && q.at >= Date.now() - 7 * 86400000;
      });
      var quizTerm = qs.some(function (q) {
        return !term || (q.at && T.inTerm(term, new Date(q.at)));
      });
      var last = T.toDate(p.lastSeenAt);
      var idle = !last || Date.now() - last.getTime() > 7 * 86400000;
      var reasons = [];
      if (idle) reasons.push(t("ما دخل من أسبوع", "inactive for a week"));
      if (avg != null && avg < 0.5)
        reasons.push(t("معدّل الكويزات أقل من 50%", "quiz average below 50%"));
      return {
        p: p,
        name: p.name || t("طالب", "Student"),
        views: views,
        viewsWeek: viewsWeek,
        watch: watch,
        seen: seen,
        quizzes: qs.length,
        avg: avg,
        quizWeek: quizWeek,
        quizTerm: quizTerm,
        last: last,
        reasons: reasons,
        active: activeInTerm(p),
      };
    });
  }

  function viewStudents(host) {
    var rows = studentRows();
    var activeRows = rows.filter(function (r) {
      return r.active;
    });
    var follow = activeRows.filter(function (r) {
      return r.reasons.length;
    });
    host.appendChild(
      el("div", { class: "ip-page-head" }, [
        el("h1", { text: t("أداء الطلاب", "Student performance") }),
        el("p", {
          text: t(
            "طلابك في الترم: وين وصل كل واحد، وش شاف، ووش أخطأ فيه.",
            "Your students this term: where each one is, what they watched and what they got wrong.",
          ),
        }),
      ]),
    );
    host.appendChild(
      el("div", { class: "ip-toolbar" }, [
        seg(
          [
            { id: "content", label: t("حسب المحتوى", "By content") },
            { id: "student", label: t("حسب الطالب", "By student") },
          ],
          studentsMode,
          function (v) {
            studentsMode = v;
            render();
          },
        ),
        el("div", { class: "ip-top-spacer" }),
        termSelect(render),
      ]),
    );
    host.appendChild(
      el("div", { class: "ip-stats" }, [
        el("div", { class: "ip-stat" }, [
          el("b", { text: T.num(studentsThisTerm()) }),
          el("span", { text: t("طالب في الترم", "Students this term") }),
        ]),
        el("div", { class: "ip-stat" }, [
          el("b", {
            text: T.num(
              rows.filter(function (r) {
                return r.viewsWeek;
              }).length,
            ),
          }),
          el("span", { text: t("شاهدوا هذا الأسبوع", "Watched this week") }),
          el("small", {
            text: t(
              T.num(
                activeRows.filter(function (r) {
                  return r.views;
                }).length,
              ) + " شاهدوا هذا الترم",
              T.num(
                activeRows.filter(function (r) {
                  return r.views;
                }).length,
              ) + " this term",
            ),
          }),
        ]),
        el("div", { class: "ip-stat" }, [
          el("b", {
            text: T.num(
              rows.filter(function (r) {
                return r.quizWeek;
              }).length,
            ),
          }),
          el("span", {
            text: t("حلّوا اختبار هذا الأسبوع", "Took a quiz this week"),
          }),
          el("small", {
            text: t(
              T.num(
                rows.filter(function (r) {
                  return r.quizTerm && r.quizzes;
                }).length,
              ) + " هذا الترم",
              T.num(
                rows.filter(function (r) {
                  return r.quizTerm && r.quizzes;
                }).length,
              ) + " this term",
            ),
          }),
        ]),
        el(
          "div",
          { class: "ip-stat" + (follow.length ? " ip-stat-warn" : "") },
          [
            el("b", { text: T.num(follow.length) }),
            el("span", { text: t("محتاجين متابعة", "Need follow-up") }),
          ],
        ),
      ]),
    );
    if (studentsMode === "student")
      return host.appendChild(studentTable(activeRows));
    var tabs = [
      { id: "comments", label: t("تعليقات الطلاب", "Student comments") },
      { id: "quizzes", label: t("أداء الكويزات", "Quiz performance") },
      { id: "attention", label: t("أسئلة تحتاج نظرة", "Questions to review") },
      { id: "video", label: t("أسئلة داخل الفيديو", "In-video questions") },
      { id: "mistakes", label: t("الأخطاء الشائعة", "Common mistakes") },
    ];
    host.appendChild(
      seg(tabs, studentsTab, function (v) {
        studentsTab = v;
        render();
      }),
    );
    var box = el("section", { class: "ip-panel" });
    host.appendChild(box);
    ({
      comments: commentsTab,
      quizzes: quizTab,
      attention: attentionTab,
      video: videoTab,
      mistakes: mistakesTab,
    })[studentsTab](box);
  }

  function studentTable(rows) {
    var total = D.lessons.filter(function (l) {
      return !l.hidden;
    }).length;
    rows = rows.slice().sort(function (a, b) {
      return (
        b.reasons.length - a.reasons.length || (b.last || 0) - (a.last || 0)
      );
    });
    if (!rows.length)
      return el(
        "section",
        { class: "ip-panel" },
        el("div", {
          class: "ip-empty",
          text: t(
            "ما فيه طلاب نشطين في هذه الفترة.",
            "No active students in this period.",
          ),
        }),
      );
    return el(
      "section",
      { class: "ip-panel" },
      el(
        "div",
        { class: "ip-table-wrap" },
        el("table", { class: "ip-table" }, [
          el(
            "thead",
            {},
            el(
              "tr",
              {},
              [
                t("الطالب", "Student"),
                t("الدروس", "Lessons"),
                t("المشاهدات", "Views"),
                t("وقت المشاهدة", "Watch time"),
                t("الكويزات", "Quizzes"),
                t("المعدّل", "Average"),
                t("آخر دخول", "Last active"),
                t("متابعة", "Follow-up"),
              ].map(function (h) {
                return el("th", { text: h });
              }),
            ),
          ),
          el(
            "tbody",
            {},
            rows.map(function (r) {
              return el("tr", {}, [
                el(
                  "td",
                  {},
                  el("span", { class: "ip-person" }, [
                    el("span", {
                      class: "ip-avatar",
                      text: T.initials(r.name),
                    }),
                    r.name,
                  ]),
                ),
                el("td", {}, [
                  el("span", { class: "ip-num", text: r.seen + "/" + total }),
                  el(
                    "div",
                    { class: "ip-meter" },
                    el("i", {
                      style:
                        "width:" +
                        (total ? Math.round((r.seen / total) * 100) : 0) +
                        "%",
                    }),
                  ),
                ]),
                el("td", { class: "ip-center ip-num", text: T.num(r.views) }),
                el("td", {
                  class: "ip-center ip-num",
                  text: T.duration(r.watch),
                }),
                el("td", { class: "ip-center ip-num", text: T.num(r.quizzes) }),
                el("td", {
                  class:
                    "ip-center ip-num " +
                    (r.avg != null && r.avg < 0.5 ? "ip-bad" : ""),
                  text: r.avg == null ? "—" : Math.round(r.avg * 100) + "%",
                }),
                el("td", { text: r.last ? T.ago(r.last) : "—" }),
                el(
                  "td",
                  {},
                  r.reasons.length
                    ? el("span", {
                        class: "ip-chip ip-chip-bad",
                        text: r.reasons.join("، "),
                      })
                    : el("span", {
                        class: "ip-chip ip-chip-good",
                        text: t("تمام", "OK"),
                      }),
                ),
              ]);
            }),
          ),
        ]),
      ),
    );
  }

  function commentsTab(box) {
    var head = el("div", { class: "ip-list", style: "margin-bottom:16px" }, [
      el(
        "div",
        { class: "ip-filter-row" },
        [el("span", { text: t("الترتيب", "Sort") })].concat(
          [
            { id: "oldest", label: t("الأقدم", "Oldest") },
            { id: "newest", label: t("الأحدث", "Newest") },
          ].map(function (o) {
            return el("button", {
              type: "button",
              "aria-pressed": commentSort === o.id ? "true" : "false",
              text: o.label,
              onclick: function () {
                commentSort = o.id;
                render();
              },
            });
          }),
        ),
      ),
      el(
        "div",
        { class: "ip-filter-row" },
        [el("span", { text: t("عرض", "Show") })].concat(
          [
            { id: "all", label: t("الكل", "All") },
            { id: "positive", label: t("إيجابي", "Positive"), icon: "thumbUp" },
            { id: "negative", label: t("سلبي", "Negative"), icon: "thumbDown" },
            {
              id: "awaiting",
              label:
                t("تنتظر ردّك", "Awaiting reply") +
                " (" +
                awaitingComments().length +
                ")",
            },
          ].map(function (o) {
            return el(
              "button",
              {
                type: "button",
                "aria-pressed": commentFilter === o.id ? "true" : "false",
                onclick: function () {
                  commentFilter = o.id;
                  render();
                },
              },
              [o.icon ? icon(o.icon) : null, o.label],
            );
          }),
        ),
      ),
    ]);
    var list = D.comments.filter(function (c) {
      if (commentFilter === "positive") return c.rating === 1;
      if (commentFilter === "negative") return c.rating === -1;
      if (commentFilter === "awaiting") return !c.reply;
      return true;
    });
    list.sort(function (a, b) {
      var d = T.toDate(a.createdAt) - T.toDate(b.createdAt);
      return commentSort === "oldest" ? d : -d;
    });
    var items = el("div", { class: "ip-list" });
    list.forEach(function (c) {
      items.appendChild(commentCard(c));
    });
    if (!list.length)
      items.appendChild(
        el("div", {
          class: "ip-empty",
          text:
            commentFilter === "awaiting"
              ? t(
                  "ممتاز، ما فيه تعليقات تنتظر ردّك.",
                  "Great, no comments are waiting for a reply.",
                )
              : t("ما فيه تعليقات هنا.", "No comments here."),
        }),
      );
    box.append(head, items);
  }
  function commentCard(c) {
    var card = el("article", { class: "ip-comment" });
    var replyBox = el(
      "textarea",
      {
        class: "ip-textarea",
        maxlength: 2000,
        placeholder: t("اكتب ردّك…", "Write your reply…"),
      },
      c.reply || "",
    );
    var editing = !c.reply;
    function draw() {
      T.clear(card);
      card.append(
        el("div", { class: "ip-comment-head" }, [
          el("span", { class: "ip-person" }, [
            el("span", { class: "ip-avatar", text: T.initials(c.name) }),
            c.name,
          ]),
          c.rating === 1
            ? el("span", { class: "ip-chip ip-chip-good" }, [
                icon("thumbUp"),
                t("أعجبه الدرس", "Liked the lesson"),
              ])
            : null,
          c.rating === -1
            ? el("span", { class: "ip-chip ip-chip-bad" }, [
                icon("thumbDown"),
                t("ما أعجبه", "Disliked"),
              ])
            : null,
          el("span", {
            class: "ip-muted",
            text: (c.lessonTitle || "") + " · " + T.ago(c.createdAt),
          }),
          el("span", { class: "ip-top-spacer" }),
          iconButton("trash", t("حذف التعليق", "Delete comment"), function () {
            T.confirm(
              t("حذف التعليق؟", "Delete comment?"),
              t("بينحذف نهائياً.", "It will be deleted permanently."),
              t("حذف", "Delete"),
            ).then(function (ok) {
              if (!ok) return;
              db.collection("teachComments")
                .doc(c.id)
                .delete()
                .then(function () {
                  D.comments = D.comments.filter(function (x) {
                    return x.id !== c.id;
                  });
                  render();
                })
                .catch(T.fail);
            });
          }),
        ]),
        el("div", { class: "ip-comment-body", text: c.body }),
      );
      if (editing) {
        var save = el("button", {
          type: "button",
          class: "ip-btn ip-btn-primary ip-btn-sm",
          text: t("إرسال الرد", "Send reply"),
        });
        save.addEventListener("click", function () {
          var text = replyBox.value.trim();
          if (!text) return replyBox.focus();
          save.disabled = true;
          db.collection("teachComments")
            .doc(c.id)
            .update({
              reply: text,
              replyBy: user.uid,
              replyName: displayName(),
              repliedAt: ST(),
            })
            .then(function () {
              c.reply = text;
              c.replyName = displayName();
              c.repliedAt = new Date();
              editing = false;
              T.toast(t("تم إرسال الرد.", "Reply sent."));
              updateBadges();
              draw();
            })
            .catch(function (e) {
              save.disabled = false;
              T.fail(e);
            });
        });
        card.append(
          replyBox,
          el("div", { class: "ip-add-row", style: "padding:0" }, [
            save,
            c.reply
              ? el("button", {
                  type: "button",
                  class: "ip-btn ip-btn-sm",
                  text: t("إلغاء", "Cancel"),
                  onclick: function () {
                    editing = false;
                    draw();
                  },
                })
              : null,
          ]),
        );
      } else {
        card.append(
          el("div", { class: "ip-reply" }, [
            el("strong", { text: (c.replyName || displayName()) + ": " }),
            c.reply,
          ]),
          el(
            "div",
            {},
            el(
              "button",
              {
                type: "button",
                class: "ip-btn ip-btn-sm ip-btn-ghost",
                onclick: function () {
                  editing = true;
                  draw();
                },
              },
              [icon("pencil"), t("تعديل الرد", "Edit reply")],
            ),
          ),
        );
      }
    }
    draw();
    return card;
  }

  // Every answer to a quiz question, keyed "quizId:questionIndex".
  function questionStats() {
    var st = {};
    D.progress.forEach(function (p) {
      Object.keys(p.quizzes || {}).forEach(function (qid) {
        var a = p.quizzes[qid] || {};
        if (term && a.at && !T.inTerm(term, new Date(a.at))) return;
        Object.keys(a.answers || {}).forEach(function (ref) {
          var s = (st[ref] = st[ref] || {
            ref: ref,
            n: 0,
            right: 0,
            picks: {},
          });
          var pick = a.answers[ref];
          var q = questionByRef(ref);
          s.n++;
          s.picks[pick] = (s.picks[pick] || 0) + 1;
          if (q && pick === q.answer) s.right++;
        });
      });
    });
    return Object.keys(st)
      .map(function (k) {
        return st[k];
      })
      .filter(function (s) {
        return questionByRef(s.ref);
      });
  }
  function questionByRef(ref) {
    var parts = String(ref).split(":");
    var quiz = D.quizzes.filter(function (q) {
      return q.id === parts[0];
    })[0];
    return quiz && quiz.questions ? quiz.questions[Number(parts[1])] : null;
  }
  function quizOf(ref) {
    var id = String(ref).split(":")[0];
    return D.quizzes.filter(function (q) {
      return q.id === id;
    })[0];
  }
  function quizTab(box) {
    var rows = D.quizzes.map(function (q) {
      var attempts = [];
      D.progress.forEach(function (p) {
        var a = p.quizzes && p.quizzes[q.id];
        if (a && a.total && (!term || !a.at || T.inTerm(term, new Date(a.at))))
          attempts.push(a);
      });
      var avg = attempts.length
        ? attempts.reduce(function (s, a) {
            return s + a.score / a.total;
          }, 0) / attempts.length
        : null;
      var tries = attempts.reduce(function (s, a) {
        return s + (a.attempts || 1);
      }, 0);
      return { q: q, n: attempts.length, avg: avg, tries: tries };
    });
    if (!rows.length)
      return box.appendChild(
        el("div", { class: "ip-empty" }, [
          t("ما فيه كويزات بعد. ", "No quizzes yet. "),
          el("a", {
            href: "#exams",
            text: t("أنشئ أول كويز", "Create the first quiz"),
          }),
        ]),
      );
    box.appendChild(
      el(
        "div",
        { class: "ip-table-wrap" },
        el("table", { class: "ip-table" }, [
          el(
            "thead",
            {},
            el(
              "tr",
              {},
              [
                t("الاختبار", "Quiz"),
                t("الفصل", "Chapter"),
                t("حلّوه", "Students"),
                t("المحاولات", "Attempts"),
                t("متوسط الدرجة", "Average score"),
              ].map(function (h) {
                return el("th", { text: h });
              }),
            ),
          ),
          el(
            "tbody",
            {},
            rows.map(function (r) {
              var ch = chapterById(r.q.lessonId);
              return el("tr", {}, [
                el("td", {
                  text:
                    r.q.title +
                    (r.q.kind === "major" ? t(" (محاكي)", " (mock exam)") : ""),
                }),
                el("td", { text: ch ? ch.title : "—" }),
                el("td", { class: "ip-center ip-num", text: T.num(r.n) }),
                el("td", { class: "ip-center ip-num", text: T.num(r.tries) }),
                el(
                  "td",
                  {},
                  r.avg == null
                    ? "—"
                    : el(
                        "div",
                        { style: "display:flex;gap:10px;align-items:center" },
                        [
                          el(
                            "div",
                            {
                              class:
                                "ip-meter " +
                                (r.avg < 0.6
                                  ? "ip-meter-bad"
                                  : "ip-meter-good"),
                              style: "flex:1",
                            },
                            el("i", {
                              style: "width:" + Math.round(r.avg * 100) + "%",
                            }),
                          ),
                          el("span", {
                            class: "ip-num",
                            text: Math.round(r.avg * 100) + "%",
                          }),
                        ],
                      ),
                ),
              ]);
            }),
          ),
        ]),
      ),
    );
  }
  function attentionTab(box) {
    var st = questionStats()
      .filter(function (s) {
        return s.n >= 1;
      })
      .sort(function (a, b) {
        return a.right / a.n - b.right / b.n;
      });
    var weak = st
      .filter(function (s) {
        return s.right / s.n < 0.6;
      })
      .slice(0, 25);
    box.appendChild(
      el("p", {
        class: "ip-muted",
        style: "margin-top:0",
        text: t(
          "الأسئلة اللي أقل من 60% من الطلاب جاوبوها صح. ممكن تحتاج شرح أوضح أو صياغة أفضل.",
          "Questions fewer than 60% of students got right. They may need a clearer explanation or better wording.",
        ),
      }),
    );
    if (!weak.length)
      return box.appendChild(
        el("div", {
          class: "ip-empty",
          text: t(
            "ما فيه أسئلة صعبة بشكل ملحوظ. 👏",
            "No question stands out as too hard.",
          ),
        }),
      );
    var list = el("div", { class: "ip-list" });
    weak.forEach(function (s) {
      var q = questionByRef(s.ref);
      list.appendChild(
        el("article", { class: "ip-comment" }, [
          el("div", { class: "ip-comment-head" }, [
            el("span", {
              class: "ip-chip ip-chip-bad ip-num",
              text:
                Math.round((s.right / s.n) * 100) + "% " + t("صح", "correct"),
            }),
            el("span", {
              class: "ip-muted",
              text:
                (quizOf(s.ref) || {}).title +
                " · " +
                t(s.n + " إجابة", s.n + " answers"),
            }),
          ]),
          el("div", { class: "ip-comment-body", text: q.q }),
          el(
            "div",
            { class: "ip-list" },
            q.choices.map(function (choice, i) {
              var share = (s.picks[i] || 0) / s.n;
              return el(
                "div",
                {
                  style:
                    "display:grid;grid-template-columns:1fr 160px 48px;gap:10px;align-items:center",
                },
                [
                  el("span", { class: i === q.answer ? "ip-good" : "" }, [
                    i === q.answer ? "✓ " : "",
                    choice,
                  ]),
                  el(
                    "div",
                    {
                      class:
                        "ip-meter " + (i === q.answer ? "ip-meter-good" : ""),
                    },
                    el("i", {
                      style: "width:" + Math.round(share * 100) + "%",
                    }),
                  ),
                  el("span", {
                    class: "ip-num ip-muted",
                    text: Math.round(share * 100) + "%",
                  }),
                ],
              );
            }),
          ),
        ]),
      );
    });
    box.appendChild(list);
  }
  function videoTab(box) {
    var st = {};
    D.progress.forEach(function (p) {
      Object.keys(p.checkpoints || {}).forEach(function (id) {
        var a = p.checkpoints[id];
        if (term && a.at && !T.inTerm(term, new Date(a.at))) return;
        var s = (st[id] = st[id] || { n: 0, right: 0 });
        s.n++;
        if (a.correct) s.right++;
      });
    });
    if (!D.checkpoints.length)
      return box.appendChild(
        el("div", { class: "ip-empty" }, [
          t("ما فيه أسئلة داخل الفيديو بعد. ", "No in-video questions yet. "),
          el("a", {
            href: "#exams",
            onclick: function () {
              examsTab = "checkpoints";
            },
            text: t("أضف سؤال", "Add one"),
          }),
        ]),
      );
    box.appendChild(
      el(
        "div",
        { class: "ip-table-wrap" },
        el("table", { class: "ip-table" }, [
          el(
            "thead",
            {},
            el(
              "tr",
              {},
              [
                t("الدرس", "Lesson"),
                t("الوقت", "Time"),
                t("السؤال", "Question"),
                t("جاوبوا", "Answered"),
                t("صح", "Correct"),
              ].map(function (h) {
                return el("th", { text: h });
              }),
            ),
          ),
          el(
            "tbody",
            {},
            D.checkpoints.map(function (c) {
              var s = st[c.id] || { n: 0, right: 0 };
              var l = lessonById(c.lessonId);
              return el("tr", {}, [
                el("td", { text: l ? l.title : "—" }),
                el("td", { class: "ip-num", text: T.duration(c.at) }),
                el("td", { text: c.question }),
                el("td", { class: "ip-center ip-num", text: T.num(s.n) }),
                el("td", {
                  class:
                    "ip-center ip-num " +
                    (s.n && s.right / s.n < 0.6 ? "ip-bad" : ""),
                  text: T.pct(s.right, s.n),
                }),
              ]);
            }),
          ),
        ]),
      ),
    );
  }
  function mistakesTab(box) {
    var rows = [];
    questionStats().forEach(function (s) {
      var q = questionByRef(s.ref);
      var worst = null;
      Object.keys(s.picks).forEach(function (pick) {
        if (Number(pick) === q.answer) return;
        if (!worst || s.picks[pick] > s.picks[worst]) worst = pick;
      });
      if (worst != null && s.picks[worst] / s.n >= 0.2)
        rows.push({
          s: s,
          q: q,
          wrong: Number(worst),
          share: s.picks[worst] / s.n,
        });
    });
    rows.sort(function (a, b) {
      return b.share - a.share;
    });
    box.appendChild(
      el("p", {
        class: "ip-muted",
        style: "margin-top:0",
        text: t(
          "الإجابات الغلط اللي اختارها 20% أو أكثر من الطلاب: غالباً فيه فكرة خاطئة منتشرة.",
          "Wrong answers picked by 20% or more of students: usually a shared misconception.",
        ),
      }),
    );
    if (!rows.length)
      return box.appendChild(
        el("div", {
          class: "ip-empty",
          text: t("ما فيه أخطاء متكررة.", "No repeated mistakes."),
        }),
      );
    box.appendChild(
      el(
        "div",
        { class: "ip-list" },
        rows.slice(0, 25).map(function (r) {
          return el("article", { class: "ip-comment" }, [
            el("div", {
              class: "ip-muted",
              text: (quizOf(r.s.ref) || {}).title,
            }),
            el("div", { class: "ip-comment-body", text: r.q.q }),
            el("div", {}, [
              el("span", {
                class: "ip-chip ip-chip-bad ip-num",
                text: Math.round(r.share * 100) + "%",
              }),
              " ",
              t("اختاروا: ", "picked: "),
              el("strong", { text: r.q.choices[r.wrong] }),
            ]),
            el("div", { class: "ip-good" }, [
              t("الصح: ", "Correct: "),
              r.q.choices[r.q.answer],
            ]),
          ]);
        }),
      ),
    );
  }

  // ================================================================ exams ===
  function viewExams(host) {
    host.appendChild(
      el("div", { class: "ip-page-head" }, [
        el("h1", { text: t("الاختبارات", "Exams") }),
        el("p", { text: courseTitle(courseId) }),
      ]),
    );
    host.appendChild(
      seg(
        [
          { id: "quizzes", label: t("الاختبارات", "Quizzes") },
          { id: "checkpoints", label: t("نقاط التحقق", "Checkpoints") },
          { id: "major", label: t("محاكي الميجر", "Mock exam") },
        ],
        examsTab,
        function (v) {
          examsTab = v;
          render();
        },
      ),
    );
    ({ quizzes: quizzesList, checkpoints: checkpointsList, major: majorList })[
      examsTab
    ](host);
  }
  function quizzesList(host) {
    var chs = chapters();
    if (!chs.length)
      return host.appendChild(
        el("div", { class: "ip-panel ip-empty" }, [
          t("أضف فصول أول من ", "Add chapters first in "),
          el("a", {
            href: "#course",
            text: t("تحكم بالكورس", "Course control"),
          }),
        ]),
      );
    chs.forEach(function (ch) {
      var qs = D.quizzes.filter(function (q) {
        return q.kind === "quiz" && q.lessonId === ch.id;
      });
      var count = qs.reduce(function (s, q) {
        return s + (q.questions || []).length;
      }, 0);
      var head = el(
        "div",
        { class: "ip-panel-head", style: "margin:0;align-items:center" },
        [
          el(
            "div",
            {
              style:
                "display:flex;gap:12px;align-items:baseline;flex-wrap:wrap",
            },
            [
              el("h2", { style: "font-size:19px", text: ch.title }),
              el("span", {
                class: "ip-muted",
                text: qs.length
                  ? t(
                      qs.length === 1
                        ? "اختبار واحد، " + count + " سؤال"
                        : qs.length + " اختبارات، " + count + " سؤال",
                      qs.length + " quiz(zes), " + count + " questions",
                    )
                  : t("ما فيه اختبار", "No quiz"),
              }),
            ],
          ),
          el(
            "button",
            {
              type: "button",
              class: "ip-btn " + (qs.length ? "" : "ip-btn-primary"),
              onclick: function () {
                editQuiz(null, ch.id);
              },
            },
            [
              icon("plus"),
              qs.length
                ? t("اختبار ثاني", "Another quiz")
                : t("أنشئ اختبار", "Create quiz"),
            ],
          ),
        ],
      );
      var body = el(
        "div",
        { class: "ip-list", style: qs.length ? "margin-top:16px" : "" },
        qs.map(quizRow),
      );
      host.appendChild(el("section", { class: "ip-panel" }, [head, body]));
    });
  }
  function quizRow(q) {
    var sw = el("input", {
      type: "checkbox",
      checked: !!q.revealAnswers,
      "aria-label": t("كشف الإجابة", "Reveal answers"),
    });
    sw.addEventListener("change", function () {
      db.collection("teachQuizzes")
        .doc(q.id)
        .update({ revealAnswers: sw.checked, updatedAt: ST() })
        .then(function () {
          q.revealAnswers = sw.checked;
          T.toast(
            sw.checked
              ? t(
                  "الطلاب بيشوفون الإجابات الصحيحة بعد الحل.",
                  "Students will see the correct answers after submitting.",
                )
              : t(
                  "الإجابات مخفية عن الطلاب.",
                  "Answers are hidden from students.",
                ),
          );
        })
        .catch(function (e) {
          sw.checked = !sw.checked;
          T.fail(e);
        });
    });
    return el(
      "div",
      {
        class: "ip-comment",
        style: "flex-direction:row;align-items:center;flex-wrap:wrap;gap:16px",
      },
      [
        el(
          "span",
          { class: "ip-avatar", style: "border-radius:12px" },
          icon("checkBox"),
        ),
        el("strong", { style: "flex:1;min-width:160px", text: q.title }),
        el("span", { class: "ip-muted" }, [
          icon("lines"),
          " ",
          t(
            (q.questions || []).length + " سؤال",
            (q.questions || []).length + " questions",
          ),
        ]),
        q.timeLimitMin
          ? el("span", { class: "ip-muted" }, [
              icon("clock"),
              " ",
              t(q.timeLimitMin + " دقيقة", q.timeLimitMin + " min"),
            ])
          : null,
        el(
          "label",
          {
            style: "display:flex;gap:8px;align-items:center",
            title: t(
              "لما يكون مفعّل، يشوف الطالب الإجابة الصحيحة والشرح بعد ما يسلّم.",
              "When on, students see the correct answer and explanation after they submit.",
            ),
          },
          [
            t("كشف الإجابة", "Reveal answers"),
            el("span", { class: "ip-switch" }, [sw, el("span")]),
            icon("info", "ip-muted"),
          ],
        ),
        el("button", {
          type: "button",
          class: "ip-btn ip-btn-primary ip-btn-sm",
          text: t("افتح", "Open"),
          onclick: function () {
            editQuiz(q);
          },
        }),
        iconButton("trash", t("حذف", "Delete"), function () {
          T.confirm(
            t("حذف الاختبار؟", "Delete quiz?"),
            t(
              "بينحذف «" + q.title + "» ونتائجه ما راح تظهر في الإحصائيات.",
              "“" +
                q.title +
                "” will be deleted and its results will no longer appear in your stats.",
            ),
            t("حذف", "Delete"),
          ).then(function (ok) {
            if (!ok) return;
            db.collection("teachQuizzes")
              .doc(q.id)
              .delete()
              .then(function () {
                D.quizzes = D.quizzes.filter(function (x) {
                  return x.id !== q.id;
                });
                render();
              })
              .catch(T.fail);
          });
        }),
      ],
    );
  }

  // Quiz editor. Questions: [{q, choices[], answer, explain}].
  function editQuiz(quiz, chapterId) {
    var ch = chapterById(quiz ? quiz.lessonId : chapterId);
    var questions = quiz
      ? JSON.parse(JSON.stringify(quiz.questions || []))
      : [];
    var title = el("input", {
      class: "ip-input",
      maxlength: 160,
      value: quiz
        ? quiz.title
        : (ch ? ch.title : "") + t(" – اختبار", " – quiz"),
    });
    var time = el("input", {
      class: "ip-input ip-num",
      type: "number",
      min: 0,
      max: 600,
      value: quiz ? quiz.timeLimitMin || 0 : 0,
    });
    var reveal = el("input", {
      type: "checkbox",
      checked: quiz ? !!quiz.revealAnswers : true,
    });
    var list = el("div", { class: "ip-list" });
    function drawQuestions() {
      T.clear(list);
      questions.forEach(function (q, qi) {
        list.appendChild(questionEditor(questions, qi, drawQuestions));
      });
      if (!questions.length)
        list.appendChild(
          el("div", {
            class: "ip-empty",
            text: t(
              "ما فيه أسئلة. أضف سؤال أو الصق مجموعة أسئلة.",
              "No questions. Add one or paste a batch.",
            ),
          }),
        );
    }
    drawQuestions();
    T.modal({
      title: quiz
        ? t("تعديل الاختبار", "Edit quiz")
        : t("اختبار جديد", "New quiz"),
      wide: true,
      body: [
        el("div", { class: "ip-form-grid" }, [
          T.field(t("العنوان", "Title"), title),
          T.field(
            t(
              "الوقت بالدقائق (0 = بدون وقت)",
              "Time limit in minutes (0 = none)",
            ),
            time,
          ),
          el("label", { class: "ip-field", style: "justify-content:end" }, [
            el("span", {
              class: "ip-field-label",
              text: t(
                "كشف الإجابة بعد التسليم",
                "Reveal answers after submitting",
              ),
            }),
            el("span", { class: "ip-switch" }, [reveal, el("span")]),
          ]),
        ]),
        list,
        el("div", { class: "ip-add-row" }, [
          el(
            "button",
            {
              type: "button",
              class: "ip-btn",
              onclick: function () {
                questions.push({
                  q: "",
                  choices: ["", "", "", ""],
                  answer: 0,
                  explain: "",
                });
                drawQuestions();
                var last = list.querySelectorAll("textarea");
                if (last.length) last[last.length - 1].focus();
              },
            },
            [icon("plus"), t("سؤال", "Question")],
          ),
          el(
            "button",
            {
              type: "button",
              class: "ip-btn",
              onclick: function () {
                pasteQuestions(questions, drawQuestions);
              },
            },
            [icon("lines"), t("لصق أسئلة", "Paste questions")],
          ),
        ]),
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            var problem = validateQuestions(questions);
            if (!title.value.trim())
              problem = t("اكتب عنوان الاختبار.", "Give the quiz a title.");
            if (problem) {
              T.toast(problem, "error");
              return false;
            }
            var data = {
              course: courseId,
              kind: "quiz",
              lessonId: quiz ? quiz.lessonId : chapterId,
              title: title.value.trim(),
              questions: cleanQuestions(questions),
              revealAnswers: reveal.checked,
              timeLimitMin: Math.max(0, Math.min(600, Number(time.value) || 0)),
              updatedAt: ST(),
            };
            var op = quiz
              ? db.collection("teachQuizzes").doc(quiz.id).update(data)
              : db
                  .collection("teachQuizzes")
                  .doc(T.id())
                  .set(
                    Object.assign(data, {
                      sourceLessonIds: [],
                      drawCount: 0,
                      order: Date.now(),
                      createdAt: ST(),
                    }),
                  );
            return op
              .then(function () {
                return reload("teachQuizzes", "quizzes");
              })
              .then(function () {
                D.quizzes.sort(byOrder);
                T.toast(t("تم حفظ الاختبار.", "Quiz saved."));
                render();
              });
          },
        },
      ],
    });
  }
  function questionEditor(questions, qi, redraw) {
    var q = questions[qi];
    var name = "ip-q-" + qi + "-" + Math.random().toString(36).slice(2, 7);
    var text = el(
      "textarea",
      {
        class: "ip-textarea",
        style: "min-height:64px",
        maxlength: 1000,
        placeholder: t("نص السؤال", "Question text"),
      },
      q.q,
    );
    text.addEventListener("input", function () {
      q.q = text.value;
    });
    var choices = el("div", { class: "ip-list" });
    q.choices.forEach(function (c, ci) {
      var radio = el("input", {
        type: "radio",
        name: name,
        checked: q.answer === ci,
        "aria-label": t("الإجابة الصحيحة", "Correct answer"),
      });
      radio.addEventListener("change", function () {
        q.answer = ci;
      });
      var input = el("input", {
        class: "ip-input",
        value: c,
        maxlength: 400,
        placeholder: t("خيار ", "Choice ") + (ci + 1),
      });
      input.addEventListener("input", function () {
        q.choices[ci] = input.value;
      });
      choices.appendChild(
        el("div", { class: "ip-choice" }, [
          radio,
          input,
          q.choices.length > 2
            ? iconButton(
                "close",
                t("حذف الخيار", "Remove choice"),
                function () {
                  q.choices.splice(ci, 1);
                  if (q.answer >= q.choices.length) q.answer = 0;
                  else if (q.answer > ci) q.answer--;
                  redraw();
                },
              )
            : null,
        ]),
      );
    });
    var explain = el("input", {
      class: "ip-input",
      value: q.explain || "",
      maxlength: 1000,
      placeholder: t("شرح الإجابة (اختياري)", "Explanation (optional)"),
    });
    explain.addEventListener("input", function () {
      q.explain = explain.value;
    });
    return el("div", { class: "ip-q" }, [
      el("div", { class: "ip-q-head" }, [
        el("strong", { text: t("سؤال ", "Question ") + (qi + 1) }),
        el("span", { class: "ip-top-spacer" }),
        qi > 0
          ? (function () {
              var b = iconButton("chevron", t("لفوق", "Move up"), function () {
                var x = questions[qi - 1];
                questions[qi - 1] = q;
                questions[qi] = x;
                redraw();
              });
              b.querySelector("svg").style.transform = "rotate(-90deg)";
              return b;
            })()
          : null,
        iconButton("trash", t("حذف السؤال", "Delete question"), function () {
          questions.splice(qi, 1);
          redraw();
        }),
      ]),
      text,
      el("span", {
        class: "ip-field-hint",
        text: t(
          "اختر الدائرة جنب الإجابة الصحيحة.",
          "Select the circle next to the correct answer.",
        ),
      }),
      choices,
      q.choices.length < 6
        ? el(
            "div",
            {},
            el(
              "button",
              {
                type: "button",
                class: "ip-btn ip-btn-sm ip-btn-ghost",
                onclick: function () {
                  q.choices.push("");
                  redraw();
                },
              },
              [icon("plus"), t("خيار", "Choice")],
            ),
          )
        : null,
      explain,
    ]);
  }
  function validateQuestions(questions) {
    if (!questions.length)
      return t("أضف سؤال واحد على الأقل.", "Add at least one question.");
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      if (!q.q.trim())
        return t(
          "السؤال " + (i + 1) + " بدون نص.",
          "Question " + (i + 1) + " has no text.",
        );
      var filled = q.choices.filter(function (c) {
        return c.trim();
      });
      if (filled.length < 2)
        return t(
          "السؤال " + (i + 1) + " يحتاج خيارين على الأقل.",
          "Question " + (i + 1) + " needs at least two choices.",
        );
      if (!q.choices[q.answer] || !q.choices[q.answer].trim())
        return t(
          "الإجابة الصحيحة في السؤال " + (i + 1) + " فاضية.",
          "The correct answer of question " + (i + 1) + " is empty.",
        );
    }
    return null;
  }
  function cleanQuestions(questions) {
    return questions.map(function (q) {
      var kept = [],
        answer = 0;
      q.choices.forEach(function (c, i) {
        if (!c.trim()) return;
        if (i === q.answer) answer = kept.length;
        kept.push(c.trim());
      });
      return {
        q: q.q.trim(),
        choices: kept,
        answer: answer,
        explain: (q.explain || "").trim(),
      };
    });
  }
  // Paste format: a question line, then choice lines; mark the right one with *.
  // Blank lines separate questions. "Explanation:" / "شرح:" lines are kept.
  function pasteQuestions(questions, redraw) {
    var area = el("textarea", {
      class: "ip-textarea",
      style: "min-height:260px;direction:auto",
      placeholder:
        "ما هي عاصمة السعودية؟\n- جدة\n- *الرياض\n- الدمام\nشرح: الرياض هي العاصمة.\n\nWhat is 2+2?\n- 3\n- *4",
    });
    T.modal({
      title: t("لصق أسئلة", "Paste questions"),
      wide: true,
      body: [
        el("p", {
          class: "ip-muted",
          text: t(
            "سطر للسؤال، وتحته الخيارات كل خيار بسطر يبدأ بـ - أو A) . حط * قبل الإجابة الصحيحة، وافصل بين الأسئلة بسطر فاضي.",
            "One line for the question, then one choice per line starting with - or A). Put * before the right answer and leave a blank line between questions.",
          ),
        }),
        area,
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("إضافة", "Add"),
          primary: true,
          onClick: function () {
            var added = 0;
            area.value
              .replace(/\r/g, "")
              .split(/\n\s*\n/)
              .forEach(function (block) {
                var lines = block
                  .split("\n")
                  .map(function (s) {
                    return s.trim();
                  })
                  .filter(Boolean);
                if (lines.length < 3) return;
                var q = {
                  q: lines[0].replace(/^\d+[.)-]\s*/, ""),
                  choices: [],
                  answer: 0,
                  explain: "",
                };
                lines.slice(1).forEach(function (line) {
                  var m = /^(?:شرح|explanation)\s*[:：]\s*(.*)$/i.exec(line);
                  if (m) return (q.explain = m[1]);
                  var c = line.replace(
                    /^([-•*]|[A-Fa-fأ-ي][).]|\d+[).])\s*/,
                    "",
                  );
                  if (
                    /^\*/.test(c) ||
                    /^\*/.test(line.replace(/^[-•]\s*/, ""))
                  ) {
                    q.answer = q.choices.length;
                    c = c.replace(/^\*\s*/, "");
                  }
                  if (q.choices.length < 6 && c) q.choices.push(c);
                });
                if (q.choices.length >= 2) {
                  questions.push(q);
                  added++;
                }
              });
            T.toast(
              t(
                "تمت إضافة " + added + " سؤال.",
                "Added " + added + " questions.",
              ),
              added ? null : "error",
            );
            redraw();
            return added ? true : false;
          },
        },
      ],
    });
  }

  function checkpointsList(host) {
    var withVideo = D.lessons.filter(function (l) {
      return l.video;
    });
    host.appendChild(
      el("p", {
        class: "ip-muted",
        text: t(
          "سؤال يطلع للطالب في وقت محدد من الفيديو: يوقف الفيديو لين يجاوب.",
          "A question that appears at a set moment in the video; the video pauses until the student answers.",
        ),
      }),
    );
    if (!withVideo.length)
      return host.appendChild(
        el("div", {
          class: "ip-panel ip-empty",
          text: t(
            "ارفع فيديو أولاً، بعدها تقدر تضيف أسئلة داخله.",
            "Upload a video first, then you can add questions inside it.",
          ),
        }),
      );
    chapters().forEach(function (ch) {
      lessonsOf(ch.id)
        .filter(function (l) {
          return l.video;
        })
        .forEach(function (l) {
          var cps = D.checkpoints.filter(function (c) {
            return c.lessonId === l.id;
          });
          host.appendChild(
            el("section", { class: "ip-panel" }, [
              el(
                "div",
                {
                  class: "ip-panel-head",
                  style:
                    "align-items:center;margin-bottom:" +
                    (cps.length ? "16px" : "0"),
                },
                [
                  el(
                    "div",
                    { style: "display:flex;gap:14px;align-items:center" },
                    [
                      el(
                        "div",
                        { class: "ip-thumb", style: "width:96px" },
                        l.thumb
                          ? el("img", { src: l.thumb, alt: "" })
                          : icon("video"),
                      ),
                      el("div", {}, [
                        el("h2", { style: "font-size:18px", text: l.title }),
                        el("p", {
                          text: ch.title + " · " + T.duration(l.video.duration),
                        }),
                      ]),
                    ],
                  ),
                  el(
                    "button",
                    {
                      type: "button",
                      class: "ip-btn",
                      onclick: function () {
                        editCheckpoint(null, l);
                      },
                    },
                    [icon("plus"), t("سؤال داخل الفيديو", "In-video question")],
                  ),
                ],
              ),
              el(
                "div",
                { class: "ip-list" },
                cps.map(function (c) {
                  return el(
                    "div",
                    {
                      class: "ip-comment",
                      style: "flex-direction:row;align-items:center;gap:14px",
                    },
                    [
                      el("span", {
                        class: "ip-chip ip-chip-accent ip-num",
                        text: T.duration(c.at),
                      }),
                      el("span", { style: "flex:1", text: c.question }),
                      iconButton("pencil", t("تعديل", "Edit"), function () {
                        editCheckpoint(c, l);
                      }),
                      iconButton("trash", t("حذف", "Delete"), function () {
                        db.collection("teachCheckpoints")
                          .doc(c.id)
                          .delete()
                          .then(function () {
                            D.checkpoints = D.checkpoints.filter(function (x) {
                              return x.id !== c.id;
                            });
                            render();
                          })
                          .catch(T.fail);
                      }),
                    ],
                  );
                }),
              ),
            ]),
          );
        });
    });
  }
  function editCheckpoint(cp, lesson) {
    var draft = cp
      ? {
          q: cp.question,
          choices: cp.choices.slice(),
          answer: cp.answer,
          explain: cp.explain || "",
        }
      : { q: "", choices: ["", "", ""], answer: 0, explain: "" };
    var at = el("input", {
      class: "ip-input ip-num",
      value: cp ? T.duration(cp.at) : "",
      placeholder: "4:30",
      dir: "ltr",
    });
    var holder = el("div");
    var wrap = [draft];
    function draw() {
      T.clear(holder).appendChild(questionEditor(wrap, 0, draw));
      var del = holder.querySelector(".ip-q-head .ip-icon-btn");
      if (del) del.remove();
    }
    draw();
    T.modal({
      title: t("سؤال داخل الفيديو", "In-video question"),
      wide: true,
      body: [
        T.field(
          t("الوقت في الفيديو (دقيقة:ثانية)", "Time in the video (min:sec)"),
          at,
          t("طول الفيديو ", "Video length ") +
            T.duration(lesson.video.duration),
        ),
        holder,
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            var sec = T.parseDuration(at.value);
            var problem = validateQuestions(wrap);
            if (
              sec == null ||
              sec < 0 ||
              (lesson.video.duration && sec > lesson.video.duration)
            )
              problem = t(
                "اكتب وقت صحيح داخل مدة الفيديو.",
                "Enter a time within the video's length.",
              );
            if (problem) {
              T.toast(problem, "error");
              return false;
            }
            var q = cleanQuestions(wrap)[0];
            var data = {
              course: courseId,
              lessonId: lesson.id,
              at: sec,
              question: q.q,
              choices: q.choices,
              answer: q.answer,
              explain: q.explain,
              updatedAt: ST(),
            };
            var ref = db
              .collection("teachCheckpoints")
              .doc(cp ? cp.id : T.id());
            return (cp ? ref.update(data) : ref.set(data))
              .then(function () {
                return reload("teachCheckpoints", "checkpoints");
              })
              .then(function () {
                D.checkpoints.sort(function (a, b) {
                  return a.at - b.at;
                });
                render();
              });
          },
        },
      ],
    });
  }

  function majorList(host) {
    var majors = D.quizzes.filter(function (q) {
      return q.kind === "major";
    });
    host.appendChild(
      el("p", {
        class: "ip-muted",
        text: t(
          "اختبار تجريبي يسحب أسئلة عشوائية من اختبارات الفصول اللي تختارها، بوقت محدد، كأنه الاختبار الحقيقي.",
          "A timed mock exam that draws random questions from the chapter quizzes you choose, like the real thing.",
        ),
      }),
    );
    host.appendChild(
      el(
        "div",
        {},
        el(
          "button",
          {
            type: "button",
            class: "ip-btn ip-btn-primary",
            onclick: function () {
              editMajor(null);
            },
          },
          [icon("plus"), t("محاكي جديد", "New mock exam")],
        ),
      ),
    );
    if (!majors.length)
      return host.appendChild(
        el("div", {
          class: "ip-panel ip-empty",
          text: t("ما فيه محاكيات بعد.", "No mock exams yet."),
        }),
      );
    majors.forEach(function (m) {
      var pool = poolFor(m.sourceLessonIds || []).length;
      host.appendChild(
        el(
          "section",
          {
            class: "ip-panel",
            style: "display:flex;gap:16px;align-items:center;flex-wrap:wrap",
          },
          [
            el(
              "span",
              { class: "ip-avatar", style: "border-radius:12px" },
              icon("book"),
            ),
            el("div", { style: "flex:1;min-width:200px" }, [
              el("h2", { style: "font-size:18px", text: m.title }),
              el("p", {
                class: "ip-muted",
                style: "margin:4px 0 0",
                text: t(
                  m.drawCount +
                    " سؤال من " +
                    pool +
                    " · " +
                    (m.timeLimitMin || 0) +
                    " دقيقة · " +
                    (m.sourceLessonIds || []).length +
                    " فصول",
                  m.drawCount +
                    " of " +
                    pool +
                    " questions · " +
                    (m.timeLimitMin || 0) +
                    " min · " +
                    (m.sourceLessonIds || []).length +
                    " chapters",
                ),
              }),
            ]),
            el("button", {
              type: "button",
              class: "ip-btn ip-btn-sm",
              text: t("تعديل", "Edit"),
              onclick: function () {
                editMajor(m);
              },
            }),
            iconButton("trash", t("حذف", "Delete"), function () {
              T.confirm(
                t("حذف المحاكي؟", "Delete mock exam?"),
                m.title,
                t("حذف", "Delete"),
              ).then(function (ok) {
                if (!ok) return;
                db.collection("teachQuizzes")
                  .doc(m.id)
                  .delete()
                  .then(function () {
                    D.quizzes = D.quizzes.filter(function (x) {
                      return x.id !== m.id;
                    });
                    render();
                  })
                  .catch(T.fail);
              });
            }),
          ],
        ),
      );
    });
  }
  function poolFor(chapterIds) {
    var refs = [];
    D.quizzes.forEach(function (q) {
      if (q.kind !== "quiz" || chapterIds.indexOf(q.lessonId) < 0) return;
      (q.questions || []).forEach(function (_, i) {
        refs.push(q.id + ":" + i);
      });
    });
    return refs;
  }
  function editMajor(m) {
    var title = el("input", {
      class: "ip-input",
      maxlength: 160,
      value: m ? m.title : t("محاكي الميجر", "Mock exam"),
    });
    var count = el("input", {
      class: "ip-input ip-num",
      type: "number",
      min: 1,
      max: 200,
      value: m ? m.drawCount : 30,
    });
    var time = el("input", {
      class: "ip-input ip-num",
      type: "number",
      min: 0,
      max: 600,
      value: m ? m.timeLimitMin : 60,
    });
    var reveal = el("input", {
      type: "checkbox",
      checked: m ? !!m.revealAnswers : true,
    });
    var picks = {};
    (m ? m.sourceLessonIds : []).forEach(function (id) {
      picks[id] = true;
    });
    var poolText = el("p", { class: "ip-muted" });
    function updatePool() {
      poolText.textContent = t(
        "في البنك " +
          poolFor(
            Object.keys(picks).filter(function (k) {
              return picks[k];
            }),
          ).length +
          " سؤال من الفصول المختارة.",
        poolFor(
          Object.keys(picks).filter(function (k) {
            return picks[k];
          }),
        ).length + " questions available from the chosen chapters.",
      );
    }
    var boxes = el(
      "div",
      { class: "ip-form-grid" },
      chapters().map(function (ch) {
        var n = D.quizzes
          .filter(function (q) {
            return q.kind === "quiz" && q.lessonId === ch.id;
          })
          .reduce(function (s, q) {
            return s + (q.questions || []).length;
          }, 0);
        var cb = el("input", {
          type: "checkbox",
          checked: !!picks[ch.id],
          disabled: !n,
        });
        cb.addEventListener("change", function () {
          picks[ch.id] = cb.checked;
          updatePool();
        });
        return el(
          "label",
          { class: "ip-choice", style: n ? "" : "opacity:.5" },
          [
            cb,
            el("span", {}, [
              ch.title,
              el("small", { class: "ip-muted", text: " (" + n + ")" }),
            ]),
          ],
        );
      }),
    );
    updatePool();
    T.modal({
      title: m
        ? t("تعديل المحاكي", "Edit mock exam")
        : t("محاكي جديد", "New mock exam"),
      wide: true,
      body: [
        el("div", { class: "ip-form-grid" }, [
          T.field(t("العنوان", "Title"), title),
          T.field(t("عدد الأسئلة", "Number of questions"), count),
          T.field(t("الوقت بالدقائق", "Time limit (minutes)"), time),
          el("label", { class: "ip-field", style: "justify-content:end" }, [
            el("span", {
              class: "ip-field-label",
              text: t(
                "كشف الإجابة بعد التسليم",
                "Reveal answers after submitting",
              ),
            }),
            el("span", { class: "ip-switch" }, [reveal, el("span")]),
          ]),
        ]),
        el("strong", {
          text: t(
            "الفصول اللي تنسحب منها الأسئلة",
            "Chapters to draw questions from",
          ),
        }),
        boxes,
        poolText,
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            var chosen = Object.keys(picks).filter(function (k) {
              return picks[k];
            });
            if (!title.value.trim() || !chosen.length) {
              T.toast(
                t(
                  "اكتب عنوان واختر فصل واحد على الأقل.",
                  "Add a title and choose at least one chapter.",
                ),
                "error",
              );
              return false;
            }
            var data = {
              course: courseId,
              kind: "major",
              lessonId: "",
              title: title.value.trim(),
              questions: [],
              revealAnswers: reveal.checked,
              timeLimitMin: Math.max(0, Math.min(600, Number(time.value) || 0)),
              sourceLessonIds: chosen,
              drawCount: Math.max(1, Math.min(200, Number(count.value) || 30)),
              updatedAt: ST(),
            };
            var op = m
              ? db.collection("teachQuizzes").doc(m.id).update(data)
              : db
                  .collection("teachQuizzes")
                  .doc(T.id())
                  .set(
                    Object.assign(data, { order: Date.now(), createdAt: ST() }),
                  );
            return op
              .then(function () {
                return reload("teachQuizzes", "quizzes");
              })
              .then(render);
          },
        },
      ],
    });
  }

  // ============================================================= schedule ===
  var EVENT_TYPES = [
    { id: "live", ar: "جلسة مباشرة", en: "Live session" },
    { id: "exam", ar: "اختبار", en: "Exam" },
    { id: "deadline", ar: "موعد تسليم", en: "Deadline" },
    { id: "office", ar: "ساعات مكتبية", en: "Office hours" },
    { id: "release", ar: "نزول محتوى", en: "Content release" },
    { id: "other", ar: "أخرى", en: "Other" },
  ];
  function typeName(id) {
    var x =
      EVENT_TYPES.filter(function (e) {
        return e.id === id;
      })[0] || EVENT_TYPES[5];
    return t(x.ar, x.en);
  }
  function viewSchedule(host) {
    var y = calMonth.getFullYear(),
      m = calMonth.getMonth();
    var label = calMonth.toLocaleDateString(
      T.lang() === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
      { month: "long", year: "numeric" },
    );
    var grid = el("div", { class: "ip-cal" });
    var dows =
      T.lang() === "ar"
        ? [
            "الأحد",
            "الإثنين",
            "الثلاثاء",
            "الأربعاء",
            "الخميس",
            "الجمعة",
            "السبت",
          ]
        : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    dows.forEach(function (d) {
      grid.appendChild(el("div", { class: "ip-cal-dow", text: d }));
    });
    var first = new Date(y, m, 1);
    var start = new Date(y, m, 1 - first.getDay());
    var today = new Date().toDateString();
    for (var i = 0; i < 42; i++) {
      var d = new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + i,
      );
      if (i >= 35 && d.getMonth() !== m) break;
      (function (d) {
        var evs = D.events
          .filter(function (e) {
            var st = T.toDate(e.start);
            return st && st.toDateString() === d.toDateString();
          })
          .sort(function (a, b) {
            return T.toDate(a.start) - T.toDate(b.start);
          });
        var cell = el(
          "div",
          {
            class:
              "ip-cal-day" +
              (d.getMonth() !== m ? " ip-out" : "") +
              (d.toDateString() === today ? " ip-today" : ""),
            role: "button",
            tabindex: "0",
            "aria-label":
              d.toDateString() + (evs.length ? " · " + evs.length : ""),
            onclick: function () {
              editEvent(null, d);
            },
            onkeydown: function (e) {
              if (e.key === "Enter") editEvent(null, d);
            },
          },
          [el("b", { text: d.getDate() })],
        );
        evs.slice(0, 3).forEach(function (ev) {
          cell.appendChild(
            el("button", {
              type: "button",
              class: "ip-cal-ev ip-ev-" + ev.type,
              text: ev.title,
              title: ev.title,
              onclick: function (e) {
                e.stopPropagation();
                editEvent(ev);
              },
            }),
          );
        });
        if (evs.length > 3)
          cell.appendChild(
            el("small", { class: "ip-muted", text: "+" + (evs.length - 3) }),
          );
        grid.appendChild(cell);
      })(d);
    }
    host.appendChild(
      panel(
        t("الجدول", "Schedule"),
        t(
          "الجلسات المباشرة، الاختبارات، المواعيد. يشوفها طلاب الكورس في صفحة الكورس.",
          "Live sessions, exams and deadlines. Students see them on the course page.",
        ),
        el(
          "button",
          {
            type: "button",
            class: "ip-btn ip-btn-primary",
            onclick: function () {
              editEvent(null, new Date());
            },
          },
          [icon("plus"), t("موعد جديد", "New event")],
        ),
        el("div", {}, [
          el("div", { class: "ip-cal-head" }, [
            iconButton(
              "chevron",
              t("الشهر السابق", "Previous month"),
              function () {
                calMonth = new Date(y, m - 1, 1);
                render();
              },
            ),
            el("strong", {
              style: "min-width:160px;text-align:center",
              text: label,
            }),
            iconButton("chevron", t("الشهر التالي", "Next month"), function () {
              calMonth = new Date(y, m + 1, 1);
              render();
            }),
            el("button", {
              type: "button",
              class: "ip-btn ip-btn-sm",
              text: t("اليوم", "Today"),
              onclick: function () {
                calMonth = startOfMonth(new Date());
                render();
              },
            }),
          ]),
          grid,
        ]),
      ),
    );
    // Orient the arrows: "previous" points back in reading direction.
    var arrows = document.querySelectorAll(
      ".ip-cal-head .ip-icon-btn .ip-icon svg",
    );
    if (arrows.length === 2) {
      arrows[0].style.transform = T.lang() === "ar" ? "none" : "scaleX(-1)";
      arrows[1].style.transform = T.lang() === "ar" ? "scaleX(-1)" : "none";
    }
    var next = D.events
      .filter(function (e) {
        return T.toDate(e.end || e.start) >= new Date();
      })
      .sort(function (a, b) {
        return T.toDate(a.start) - T.toDate(b.start);
      })
      .slice(0, 10);
    host.appendChild(
      panel(
        t("القادم", "Coming up"),
        null,
        null,
        next.length
          ? el(
              "div",
              { class: "ip-list" },
              next.map(function (ev) {
                return el(
                  "button",
                  {
                    type: "button",
                    class: "ip-pop-item ip-comment",
                    style: "flex-direction:row",
                    onclick: function () {
                      editEvent(ev);
                    },
                  },
                  [
                    el("span", {
                      class: "ip-chip ip-ev-" + ev.type,
                      text: typeName(ev.type),
                    }),
                    el("span", { style: "flex:1" }, [
                      el("strong", { text: ev.title }),
                      el("small", {
                        text:
                          T.dateTime(ev.start) +
                          (ev.link ? " · " + t("فيه رابط", "has link") : ""),
                      }),
                    ]),
                  ],
                );
              }),
            )
          : el("div", {
              class: "ip-empty",
              text: t("ما فيه مواعيد قادمة.", "Nothing coming up."),
            }),
      ),
    );
  }
  function localInput(d) {
    var x = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return x.toISOString().slice(0, 16);
  }
  function editEvent(ev, dayDate) {
    var s = ev
      ? T.toDate(ev.start)
      : new Date(
          dayDate.getFullYear(),
          dayDate.getMonth(),
          dayDate.getDate(),
          19,
          0,
        );
    var e = ev ? T.toDate(ev.end) : new Date(s.getTime() + 3600000);
    var title = el("input", {
      class: "ip-input",
      maxlength: 160,
      value: ev ? ev.title : "",
    });
    var type = el(
      "select",
      { class: "ip-select" },
      EVENT_TYPES.map(function (x) {
        return el("option", {
          value: x.id,
          text: t(x.ar, x.en),
          selected: ev ? ev.type === x.id : x.id === "live",
        });
      }),
    );
    var start = el("input", {
      class: "ip-input",
      type: "datetime-local",
      value: localInput(s),
    });
    var end = el("input", {
      class: "ip-input",
      type: "datetime-local",
      value: localInput(e),
    });
    var link = el("input", {
      class: "ip-input",
      type: "url",
      placeholder: "https://",
      value: ev ? ev.link || "" : "",
      dir: "ltr",
    });
    var note = el(
      "textarea",
      { class: "ip-textarea", maxlength: 1000 },
      ev ? ev.note || "" : "",
    );
    var actions = [{ label: t("إلغاء", "Cancel") }];
    if (ev)
      actions.push({
        label: t("حذف", "Delete"),
        danger: true,
        onClick: function () {
          return db
            .collection("teachEvents")
            .doc(ev.id)
            .delete()
            .then(function () {
              return reload("teachEvents", "events");
            })
            .then(render);
        },
      });
    actions.push({
      label: t("حفظ", "Save"),
      primary: true,
      onClick: function () {
        var sd = new Date(start.value),
          ed = new Date(end.value);
        var problem = !title.value.trim()
          ? t("اكتب عنوان.", "Add a title.")
          : isNaN(sd) || isNaN(ed) || ed < sd
            ? t(
                "وقت النهاية لازم يكون بعد البداية.",
                "The end must be after the start.",
              )
            : link.value.trim() && !/^https:\/\//.test(link.value.trim())
              ? t(
                  "الرابط لازم يبدأ بـ https://",
                  "The link must start with https://",
                )
              : null;
        if (problem) {
          T.toast(problem, "error");
          return false;
        }
        var data = {
          course: courseId,
          title: title.value.trim(),
          type: type.value,
          start: TS(sd),
          end: TS(ed),
          link: link.value.trim(),
          note: note.value.trim(),
          createdBy: user.uid,
          updatedAt: ST(),
        };
        var ref = db.collection("teachEvents").doc(ev ? ev.id : T.id());
        return (ev ? ref.update(data) : ref.set(data))
          .then(function () {
            return reload("teachEvents", "events");
          })
          .then(function () {
            calMonth = startOfMonth(sd);
            render();
          });
      },
    });
    T.modal({
      title: ev ? t("تعديل الموعد", "Edit event") : t("موعد جديد", "New event"),
      body: [
        T.field(t("العنوان", "Title"), title),
        el("div", { class: "ip-form-grid" }, [
          T.field(t("النوع", "Type"), type),
          T.field(t("يبدأ", "Starts"), start),
          T.field(t("ينتهي", "Ends"), end),
        ]),
        T.field(t("رابط (زوم، تيمز…)", "Link (Zoom, Teams…)"), link),
        T.field(t("ملاحظة للطلاب", "Note for students"), note),
      ],
      actions: actions,
    });
  }

  // ============================================================= settings ===
  function viewSettings(host) {
    if (me.admin) {
      host.appendChild(
        panel(
          t("وضع المسؤول", "Administrator mode"),
          t(
            "تشوف البوابة كمسؤول. لإدارة المدرّسين والكورسات والأرباح روح لصفحة الإدارة.",
            "You're viewing the portal as the administrator. Manage instructors, courses and earnings on the admin page.",
          ),
          null,
          el("a", {
            class: "ip-btn ip-btn-primary",
            href: "/admin/instructors/",
            text: t("إدارة المدرّسين", "Instructor admin"),
          }),
        ),
      );
      return;
    }
    var name = el("input", {
      class: "ip-input",
      value: me.name || "",
      maxlength: 80,
    });
    var title = el(
      "select",
      { class: "ip-select" },
      ["أ.", "د.", "م.", ""].map(function (v) {
        return el("option", {
          value: v,
          text: v || t("بدون لقب", "No title"),
          selected: (me.title || "") === v,
        });
      }),
    );
    var bio = el(
      "textarea",
      {
        class: "ip-textarea",
        maxlength: 1000,
        placeholder: t(
          "نبذة قصيرة تظهر للطلاب",
          "A short bio students can see",
        ),
      },
      me.bio || "",
    );
    var form = el("form", { class: "ip-list" }, [
      el("div", { class: "ip-form-grid" }, [
        T.field(t("الاسم", "Name"), name),
        T.field(t("اللقب", "Title"), title),
      ]),
      T.field(t("نبذة", "Bio"), bio),
      el(
        "div",
        {},
        el("button", {
          type: "submit",
          class: "ip-btn ip-btn-primary",
          text: t("حفظ", "Save"),
        }),
      ),
    ]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!name.value.trim()) return name.focus();
      var data = {
        name: name.value.trim(),
        title: title.value,
        bio: bio.value.trim(),
      };
      db.collection("instructors")
        .doc(user.uid)
        .update(data)
        .then(function () {
          Object.assign(me, data);
          T.toast(t("تم الحفظ.", "Saved."));
          buildShell();
          route();
        })
        .catch(T.fail);
    });
    host.appendChild(
      panel(
        t("ملفك", "Your profile"),
        t(
          "هذا اللي يشوفه الطلاب لما ترد على تعليقاتهم.",
          "This is what students see when you reply to them.",
        ),
        null,
        form,
      ),
    );
    host.appendChild(
      panel(
        t("حسابك", "Your account"),
        null,
        null,
        el("div", { class: "ip-list" }, [
          el("div", {}, [
            el("span", { class: "ip-muted", text: t("الإيميل: ", "Email: ") }),
            el("span", { class: "ip-num", text: user.email }),
          ]),
          el("div", {}, [
            el("span", {
              class: "ip-muted",
              text: t(
                "نسبتك من كل اشتراك: ",
                "Your share of each enrollment: ",
              ),
            }),
            el("strong", { class: "ip-num", text: (me.sharePct || 0) + "%" }),
          ]),
          el("div", {}, [
            el("span", {
              class: "ip-muted",
              text: t("كورساتك: ", "Your courses: "),
            }),
            (me.courses || []).map(courseTitle).join("، "),
          ]),
          el("p", {
            class: "ip-muted",
            style: "margin:0",
            text: t(
              "لتغيير النسبة أو الكورسات تواصل مع شوق.",
              "To change your share or courses, contact Shoug.",
            ),
          }),
        ]),
      ),
    );
  }

  // ======================================================== announce/feedback
  function announce() {
    var title = el("input", {
      class: "ip-input",
      maxlength: 160,
      placeholder: t("مثلاً: تم رفع شرح الفصل الخامس", "e.g. Chapter 5 is up"),
    });
    var body = el("textarea", { class: "ip-textarea", maxlength: 3000 });
    var past = D.announcements
      .slice()
      .sort(function (a, b) {
        return T.toDate(b.createdAt) - T.toDate(a.createdAt);
      })
      .slice(0, 5);
    var dlg = T.modal({
      title: t("تنبيه لطلاب الترم", "Announcement to this term's students"),
      body: [
        el("p", {
          class: "ip-muted",
          text: t(
            "يظهر لكل طلاب «" + courseTitle(courseId) + "» أعلى صفحة الكورس.",
            "Shown to every student of “" +
              courseTitle(courseId) +
              "” at the top of the course page.",
          ),
        }),
        T.field(t("العنوان", "Title"), title),
        T.field(t("الرسالة", "Message"), body),
        past.length
          ? el("strong", { text: t("آخر التنبيهات", "Recent announcements") })
          : null,
        past.length
          ? el(
              "div",
              { class: "ip-list" },
              past.map(function (a) {
                return el(
                  "div",
                  {
                    class: "ip-comment",
                    style: "flex-direction:row;align-items:center",
                  },
                  [
                    el("span", { style: "flex:1" }, [
                      el("strong", { text: a.title }),
                      el("small", {
                        class: "ip-muted",
                        text: " · " + T.ago(a.createdAt),
                      }),
                    ]),
                    iconButton("trash", t("حذف", "Delete"), function (e) {
                      var item = e.currentTarget.parentNode;
                      db.collection("teachAnnouncements")
                        .doc(a.id)
                        .delete()
                        .then(function () {
                          D.announcements = D.announcements.filter(
                            function (x) {
                              return x.id !== a.id;
                            },
                          );
                          item.remove();
                        })
                        .catch(T.fail);
                    }),
                  ],
                );
              }),
            )
          : null,
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("أرسل التنبيه", "Send announcement"),
          primary: true,
          onClick: function () {
            if (!title.value.trim() || !body.value.trim()) {
              T.toast(
                t("اكتب العنوان والرسالة.", "Write a title and a message."),
                "error",
              );
              return false;
            }
            return db
              .collection("teachAnnouncements")
              .add({
                course: courseId,
                title: title.value.trim(),
                body: body.value.trim(),
                by: user.uid,
                byName: displayName(),
                createdAt: ST(),
              })
              .then(function () {
                return reload("teachAnnouncements", "announcements");
              })
              .then(function () {
                T.toast(t("تم إرسال التنبيه.", "Announcement sent."));
              });
          },
        },
      ],
    });
    return dlg;
  }
  function feedback() {
    var body = el("textarea", {
      class: "ip-textarea",
      maxlength: 2000,
      placeholder: t(
        "اقتراح، مشكلة، أو أي شي ودّك نعرفه…",
        "A suggestion, a problem, anything you'd like us to know…",
      ),
    });
    T.modal({
      title: t("عندك ملاحظة؟", "Got feedback?"),
      body: [
        el("p", {
          class: "ip-muted",
          text: t("توصل مباشرة لشوق.", "It goes straight to Shoug."),
        }),
        body,
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("إرسال", "Send"),
          primary: true,
          onClick: function () {
            if (body.value.trim().length < 3) {
              body.focus();
              return false;
            }
            return db
              .collection("teachFeedback")
              .add({
                uid: user.uid,
                name: displayName().slice(0, 80),
                page: view,
                body: body.value.trim(),
                createdAt: ST(),
              })
              .then(function () {
                T.toast(
                  t("شكراً! وصلت ملاحظتك.", "Thanks! Your feedback was sent."),
                );
              });
          },
        },
      ],
    });
  }

  var VIEWS = {
    home: viewHome,
    earnings: viewEarnings,
    course: viewCourse,
    students: viewStudents,
    exams: viewExams,
    schedule: viewSchedule,
    settings: viewSettings,
  };
})();
