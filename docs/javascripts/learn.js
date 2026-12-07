/**
 * Course player for instructor courses (/learn/?c=<course>).
 *
 * The outline (visible chapter and lesson titles) is public. Videos, quizzes,
 * comments, announcements and the schedule need an enrolled account: an
 * approved Ethics purchase for "ethics", or an enrollment the administrator
 * created by email for any other course (claimed here on first visit).
 * Instructors and the administrator can preview everything.
 *
 * Progress (views, watch time, likes, quiz and in-video answers) is written to
 * teachProgress/{course}__{uid}; only the student, the course's instructors
 * and the administrator can read it (firebase/firestore.rules).
 */
(function () {
  "use strict";
  var T = window.Teach;
  var el = T.el,
    icon = T.icon,
    t = T.t;
  var root = document.getElementById("ip-root");
  var params = new URLSearchParams(location.search);
  var courseId = (params.get("c") || "").toLowerCase();
  var fb, db, user;
  var course = null;
  var access = { watch: false, edit: false, enrolled: false };
  var D = { chapters: [], lessons: [], quizzes: [], checkpoints: [], events: [], announcements: [], comments: [] };
  var P = null; // own progress
  var current = null; // current lesson
  var video = null;
  var watchBuffer = 0;
  var lastTick = null;
  var furthest = 0;
  var shownCheckpoints = {};
  var sessionTimer = null;
  var flushTimer = null;

  function ST() {
    return fb.firestore.FieldValue.serverTimestamp();
  }
  function INC(n) {
    return fb.firestore.FieldValue.increment(n);
  }
  function docs(snap) {
    return snap.docs.map(function (d) {
      return Object.assign({ id: d.id }, d.data());
    });
  }
  function byOrder(a, b) {
    return (a.order || 0) - (b.order || 0);
  }
  function dayKey() {
    return new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10).replace(/-/g, "");
  }
  function progressRef() {
    return db.collection("teachProgress").doc(courseId + "__" + user.uid);
  }
  function myName() {
    return (user.displayName || user.email.split("@")[0]).slice(0, 120);
  }

  T.applyTheme();
  T.ready().then(function (f) {
    fb = f;
    db = fb.firestore();
    fb.auth().onAuthStateChanged(function (u) {
      user = u;
      start();
    });
  });

  function loading() {
    T.clear(root).appendChild(el("div", { class: "ip-loading", text: t("جاري التحميل…", "Loading…") }));
  }

  function start() {
    loading();
    if (!courseId || !/^[a-z0-9-]{2,40}$/.test(courseId)) return catalog();
    db.collection("teachCourses")
      .doc(courseId)
      .get()
      .then(function (snap) {
        if (!snap.exists) throw Object.assign(new Error("missing"), { missing: true });
        course = snap.data();
        document.title = (course.code ? course.code + ": " : "") + course.title + " | SHOUG.TECH";
        var base = db.collection("teachCourses").doc(courseId);
        return Promise.all([
          base.collection("chapters").where("hidden", "==", false).get().then(docs),
          base.collection("lessons").where("hidden", "==", false).get().then(docs),
          user ? resolveAccess() : Promise.resolve(),
        ]);
      })
      .then(function (r) {
        D.chapters = r[0].sort(byOrder);
        var visible = {};
        D.chapters.forEach(function (c) { visible[c.id] = true; });
        D.lessons = r[1].filter(function (l) { return visible[l.chapterId]; }).sort(byOrder);
        if (access.watch) return loadMemberData();
      })
      .then(render)
      .catch(function (e) {
        console.error(e);
        T.clear(root).appendChild(
          el("div", { class: "ip-gate" }, el("div", { class: "ip-gate-box" }, [
            el("h1", { text: e.missing ? t("الكورس غير موجود", "Course not found") : t("تعذّر التحميل", "Couldn't load") }),
            el("p", { text: e.missing ? t("تأكد من الرابط.", "Check the link.") : T.errorText(e) }),
            el("a", { class: "ip-btn ip-btn-primary", href: "/learn/", text: t("كل الكورسات", "All courses") }),
          ])),
        );
      });
  }

  function resolveAccess() {
    if (!user.emailVerified) return Promise.resolve();
    return T.playbackSession(user, courseId).then(function (a) {
      access = a;
      if (a.watch || courseId === "ethics") return;
      // An enrollment the administrator created by email: claim it.
      var inviteId = courseId + "__" + user.email.toLowerCase();
      return db.collection("teachEnrollInvites").doc(inviteId).get().then(function (invite) {
        if (!invite.exists) return;
        return db.collection("teachEnrollments").doc(courseId + "__" + user.uid)
          .set({ course: courseId, uid: user.uid, email: user.email.toLowerCase(), name: myName(), active: true, createdAt: ST() })
          .then(function () {
            return user.getIdToken(true); // a fresh token skips the Worker's short cache
          })
          .then(function () { return T.playbackSession(user, courseId); })
          .then(function (b) { access = b; });
      }).catch(function () {});
    });
  }

  function loadMemberData() {
    var by = function (name) {
      return db.collection(name).where("course", "==", courseId).get().then(docs).catch(function () { return []; });
    };
    return Promise.all([
      by("teachQuizzes"),
      by("teachCheckpoints"),
      by("teachEvents"),
      by("teachAnnouncements"),
      by("teachComments"),
      access.enrolled ? progressRef().get().catch(function () { return null; }) : Promise.resolve(null),
    ]).then(function (r) {
      D.quizzes = r[0].sort(byOrder);
      D.checkpoints = r[1].sort(function (a, b) { return a.at - b.at; });
      D.events = r[2];
      D.announcements = r[3].sort(function (a, b) { return T.toDate(b.createdAt) - T.toDate(a.createdAt); });
      D.comments = r[4];
      P = r[5] && r[5].exists ? r[5].data() : null;
      clearInterval(sessionTimer);
      sessionTimer = setInterval(function () {
        if (user) T.playbackSession(user, courseId);
      }, 45 * 60000);
    });
  }

  // ------------------------------------------------------------- catalog --
  function catalog() {
    document.title = t("الكورسات", "Courses") + " | SHOUG.TECH";
    db.collection("teachCourses")
      .where("published", "==", true)
      .get()
      .then(function (snap) {
        var list = docs(snap);
        T.clear(root).append(
          topBar(),
          el("main", { class: "ip-content" }, [
            el("div", { class: "ip-page-head" }, [el("h1", { text: t("الكورسات", "Courses") }), el("p", { text: t("كورسات مشروحة بالفيديو من مدرّسين في SHOUG.TECH.", "Video courses taught by SHOUG.TECH instructors.") })]),
            list.length
              ? el("div", { class: "ip-stats" }, list.map(function (c) {
                  return el("a", { class: "ip-panel", href: "/learn/?c=" + encodeURIComponent(c.id), style: "text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:8px" }, [
                    el("span", { class: "ip-chip ip-chip-accent", style: "align-self:flex-start", text: c.code || c.id }),
                    el("h2", { style: "font-size:20px", text: c.title }),
                    c.instructorNames ? el("span", { class: "ip-muted", text: c.instructorNames }) : null,
                    c.description ? el("p", { class: "ip-muted", style: "margin:0", text: c.description }) : null,
                  ]);
                }))
              : el("div", { class: "ip-panel ip-empty", text: t("ما فيه كورسات منشورة بعد.", "No published courses yet.") }),
          ]),
        );
      })
      .catch(function (e) {
        T.clear(root).appendChild(el("div", { class: "ip-empty", text: T.errorText(e) }));
      });
  }

  function topBar(withMenu) {
    return el("header", { class: "ip-top" }, [
      withMenu ? el("button", { type: "button", class: "ip-icon-btn ip-menu-btn", "aria-label": t("محتوى الكورس", "Course outline"), onclick: function () { document.getElementById("lp-outline").classList.toggle("ip-open"); } }, icon("lines")) : null,
      el("a", { class: "ip-brand", href: "/", style: "padding:0" }, [el("span", { class: "ip-brand-mark", text: "S" }), el("span", { class: "ip-top-label", text: "SHOUG.TECH" })]),
      el("div", { class: "ip-top-spacer" }),
      el("button", { type: "button", class: "ip-icon-btn", style: "font-weight:700", text: t("EN", "ع"), "aria-label": t("English", "العربية"), onclick: function () { T.setLang(T.lang() === "ar" ? "en" : "ar"); courseId ? render() : catalog(); } }),
      el("button", { type: "button", class: "ip-icon-btn ip-round", "aria-label": t("تبديل المظهر", "Toggle theme"), onclick: function (e) { T.toggleTheme(); T.clear(e.currentTarget).appendChild(icon(T.isLight() ? "moon" : "sun")); } }, icon(T.isLight() ? "moon" : "sun")),
      user
        ? el("button", { type: "button", class: "ip-btn ip-btn-sm", text: t("خروج", "Sign out"), onclick: function () { fetch("/api/teach/session", { method: "DELETE", credentials: "same-origin" }).finally(function () { fb.auth().signOut(); }); } })
        : el("button", { type: "button", class: "ip-btn ip-btn-primary ip-btn-sm", text: t("تسجيل الدخول", "Sign in"), onclick: T.signIn }),
    ]);
  }

  // -------------------------------------------------------------- render --
  function render() {
    flush();
    var outline = el("aside", { class: "lp-outline", id: "lp-outline" });
    var main = el("main", { class: "lp-main" });
    T.clear(root).appendChild(el("div", { class: "lp-app" }, [outline, el("div", { style: "min-width:0" }, [topBar(true), main])]));
    drawOutline(outline);
    if (!current) {
      var firstVideo = D.lessons.filter(function (l) { return l.video; })[0];
      current = (params.get("l") && D.lessons.filter(function (l) { return l.id === params.get("l"); })[0]) || firstVideo || D.lessons[0] || null;
    }
    drawMain(main);
  }

  function seen(id) {
    return P && P.lessons && P.lessons[id] && P.lessons[id].done;
  }

  function drawOutline(host) {
    host.appendChild(el("div", { class: "lp-course-title" }, [
      el("span", { class: "ip-chip ip-chip-accent", text: course.code || courseId }),
      el("h1", { style: "margin-top:8px", text: course.title }),
      course.instructorNames ? el("p", { text: course.instructorNames }) : null,
    ]));
    var total = D.lessons.length,
      done = D.lessons.filter(function (l) { return seen(l.id); }).length;
    if (access.enrolled && total)
      host.appendChild(el("div", { style: "padding:0 8px 8px" }, [el("small", { class: "ip-muted", text: t("أنهيت " + done + " من " + total, "Finished " + done + " of " + total) }), el("div", { class: "ip-progress" }, el("i", { style: "width:" + Math.round((done / total) * 100) + "%" }))]));
    D.chapters.forEach(function (ch) {
      var sec = el("section", { class: "lp-ch" + (ch.kind === "divider" ? " lp-divider" : "") }, el("h2", { text: ch.title }));
      D.lessons.filter(function (l) { return l.chapterId === ch.id; }).forEach(function (l) {
        sec.appendChild(el("button", {
          type: "button",
          class: "lp-lesson",
          "aria-current": current && current.id === l.id ? "true" : "false",
          onclick: function () {
            if (current && current.id === l.id) return;
            flush();
            current = l;
            history.replaceState(null, "", "?c=" + encodeURIComponent(courseId) + "&l=" + encodeURIComponent(l.id));
            render();
            window.scrollTo(0, 0);
          },
        }, [
          el("span", { class: "ip-thumb" }, [l.thumb ? el("img", { src: l.thumb, alt: "" }) : icon("video"), l.video && l.video.duration ? el("span", { class: "ip-dur", text: T.duration(l.video.duration) }) : null]),
          el("span", {}, [l.title, el("small", {}, seen(l.id) ? el("span", { class: "lp-seen" }, [icon("check"), t(" تمت المشاهدة", " Watched")]) : l.video ? "" : t("قريباً", "Coming soon"))]),
        ]));
      });
      host.appendChild(sec);
    });
    var majors = D.quizzes.filter(function (q) { return q.kind === "major"; });
    if (majors.length) {
      var sec = el("section", { class: "lp-ch lp-divider" }, el("h2", { text: t("محاكي الاختبار", "Mock exams") }));
      majors.forEach(function (m) {
        sec.appendChild(el("button", { type: "button", class: "lp-lesson", style: "grid-template-columns:auto 1fr", onclick: function () { takeQuiz(m); } }, [icon("book"), el("span", {}, [m.title, el("small", { text: t(m.drawCount + " سؤال · " + (m.timeLimitMin || 0) + " دقيقة", m.drawCount + " questions · " + (m.timeLimitMin || 0) + " min") })])]));
      });
      host.appendChild(sec);
    }
  }

  function drawMain(host) {
    if (!user) {
      host.appendChild(el("div", { class: "lp-banner" }, [el("h3", { text: t("سجّل دخولك لمشاهدة الدروس", "Sign in to watch the lessons") }), el("p", { text: t("الدروس متاحة للطلاب المسجلين في الكورس.", "Lessons are available to students enrolled in this course.") }), el("div", { style: "margin-top:10px" }, el("button", { type: "button", class: "ip-btn ip-btn-primary", text: t("تسجيل الدخول", "Sign in"), onclick: T.signIn }))]));
    } else if (!user.emailVerified) {
      host.appendChild(el("div", { class: "lp-banner" }, [el("h3", { text: t("أكّد إيميلك", "Verify your email") }), el("p", { text: t("افتح رابط التأكيد ثم حدّث الصفحة.", "Open the verification link, then reload this page.") })]));
    } else if (!access.watch) {
      host.appendChild(el("div", { class: "lp-banner" }, [
        el("h3", { text: t("هذا الكورس غير مفعّل على حسابك", "This course isn't active on your account") }),
        el("p", { text: courseId === "ethics" ? t("بعد ما يتأكد تحويلك، تنفتح لك كل الدروس.", "Once your transfer is approved, every lesson opens.") : t("إذا اشتركت، تأكد إنك داخل بنفس الإيميل اللي سجلت فيه (" + user.email + ").", "If you enrolled, make sure you're signed in with the email you enrolled with (" + user.email + ").") }),
        courseId === "ethics" ? el("div", { style: "margin-top:10px" }, el("a", { class: "ip-btn ip-btn-primary", href: "/checkout/ethics/", text: t("الاشتراك", "Enroll") })) : null,
      ]));
    }
    if (access.watch) {
      if (access.edit && !access.enrolled)
        host.appendChild(el("div", { class: "lp-banner", style: "border-inline-start-color:var(--ip-warn)" }, el("p", { style: "margin:0", text: t("وضع المعاينة: تشوف الكورس مثل الطالب، وما ينحسب لك تقدّم.", "Preview mode: you see the course as a student does; no progress is recorded.") })));
      D.announcements.slice(0, 2).forEach(function (a) {
        host.appendChild(el("div", { class: "lp-banner" }, [el("h3", {}, [icon("megaphone"), " ", a.title]), el("p", { text: a.body }), el("small", { class: "ip-muted", text: (a.byName || "") + " · " + T.ago(a.createdAt) })]));
      });
      var next = D.events.filter(function (e) { return T.toDate(e.end || e.start) >= new Date(); }).sort(function (a, b) { return T.toDate(a.start) - T.toDate(b.start); }).slice(0, 3);
      if (next.length)
        host.appendChild(el("div", { class: "lp-banner" }, [
          el("h3", { text: t("المواعيد القادمة", "Coming up") }),
          el("div", { class: "ip-list", style: "margin-top:8px" }, next.map(function (ev) {
            return el("div", {}, [el("strong", { text: ev.title }), el("span", { class: "ip-muted", text: " · " + T.dateTime(ev.start) }), ev.link ? el("span", {}, [" · ", el("a", { href: ev.link, target: "_blank", rel: "noopener", text: t("الرابط", "Link") })]) : null, ev.note ? el("div", { class: "ip-muted", text: ev.note }) : null]);
          })),
        ]));
    }
    if (!current) {
      host.appendChild(el("div", { class: "ip-panel ip-empty", text: t("ما فيه دروس منشورة بعد.", "No lessons published yet.") }));
      return;
    }
    host.appendChild(lessonView(current));
  }

  // -------------------------------------------------------------- lesson --
  function lessonView(l) {
    var wrap = el("div", { class: "ip-list", style: "gap:18px" });
    video = null;
    var player = el("div", { class: "lp-player" });
    if (l.video && access.watch) {
      video = el("video", { controls: true, playsinline: true, preload: "metadata", controlsList: "nodownload", src: "/course-media/" + l.video.key });
      video.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      furthest = (P && P.lessons && P.lessons[l.id] && P.lessons[l.id].furthest) || 0;
      shownCheckpoints = {};
      video.addEventListener("play", function () {
        lastTick = Date.now();
        recordView(l);
      });
      video.addEventListener("pause", tick);
      video.addEventListener("ended", function () {
        tick();
        flush(true);
      });
      video.addEventListener("timeupdate", function () {
        if (!video.paused) tick();
        furthest = Math.max(furthest, video.currentTime);
        checkpoint(l, player);
      });
      player.appendChild(video);
    } else {
      player.appendChild(el("div", { style: "position:absolute;inset:0;display:grid;place-items:center;color:#c1b1d1;text-align:center;padding:20px" }, [
        l.thumb ? el("img", { src: l.thumb, alt: "", style: "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.25" }) : null,
        el("div", { style: "position:relative" }, [icon("play"), el("p", { text: !l.video ? t("الفيديو قريباً.", "Video coming soon.") : t("الفيديو متاح للطلاب المسجّلين.", "The video is available to enrolled students.") })]),
      ]));
    }
    wrap.appendChild(player);
    var react = el("div", { class: "lp-react" });
    function drawReact() {
      T.clear(react);
      if (!access.enrolled) return;
      var myVote = (P && P.reactions && P.reactions[l.id]) || 0;
      [[1, "thumbUp", t("أعجبني", "Helpful")], [-1, "thumbDown", t("ما أعجبني", "Not helpful")]].forEach(function (r) {
        react.appendChild(el("button", { type: "button", class: "ip-btn ip-btn-sm", "aria-pressed": myVote === r[0] ? "true" : "false", onclick: function () { vote(l, myVote === r[0] ? 0 : r[0], drawReact); } }, [icon(r[1]), r[2]]));
      });
    }
    drawReact();
    var ch = D.chapters.filter(function (c) { return c.id === l.chapterId; })[0];
    wrap.appendChild(el("div", { class: "lp-lesson-head" }, [el("div", {}, [el("small", { class: "ip-muted", text: ch ? ch.title : "" }), el("h2", { text: l.title })]), react]));
    if (l.description) wrap.appendChild(el("p", { style: "margin:0;white-space:pre-wrap", text: l.description }));
    if (access.watch) {
      var quizzes = D.quizzes.filter(function (q) { return q.kind === "quiz" && q.lessonId === l.chapterId; });
      if (quizzes.length)
        wrap.appendChild(el("section", { class: "ip-panel" }, [
          el("h2", { style: "font-size:18px;margin-bottom:12px", text: t("اختبر نفسك", "Test yourself") }),
          el("div", { class: "ip-list" }, quizzes.map(function (q) {
            var mine = P && P.quizzes && P.quizzes[q.id];
            return el("div", { class: "ip-comment", style: "flex-direction:row;align-items:center;flex-wrap:wrap" }, [
              icon("checkBox"),
              el("strong", { style: "flex:1", text: q.title }),
              el("span", { class: "ip-muted", text: t((q.questions || []).length + " سؤال", (q.questions || []).length + " questions") }),
              mine && mine.total ? el("span", { class: "ip-chip ip-chip-accent ip-num", text: mine.score + "/" + mine.total }) : null,
              el("button", { type: "button", class: "ip-btn ip-btn-primary ip-btn-sm", text: mine ? t("أعد الحل", "Retake") : t("ابدأ", "Start"), onclick: function () { takeQuiz(q); } }),
            ]);
          })),
        ]));
      wrap.appendChild(commentsView(l));
    }
    return wrap;
  }

  // ------------------------------------------------------------ progress --
  function ensureProgress() {
    if (!access.enrolled) return Promise.reject(new Error("not-enrolled"));
    if (P) return Promise.resolve();
    P = { uid: user.uid, course: courseId, name: myName(), lessons: {}, reactions: {}, quizzes: {}, checkpoints: {} };
    return progressRef().set({ uid: user.uid, course: courseId, name: myName(), lessons: {}, reactions: {}, quizzes: {}, checkpoints: {}, firstSeenAt: ST(), lastSeenAt: ST() }, { merge: true });
  }
  function update(fields) {
    if (!access.enrolled) return Promise.resolve();
    fields.lastSeenAt = ST();
    return ensureProgress().then(function () { return progressRef().update(fields); }).catch(function (e) { console.warn("progress", e); });
  }
  function recordView(l) {
    var key = "lp-view-" + courseId + "-" + l.id + "-" + dayKey();
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch (e) {}
    var f = {};
    f["lessons." + l.id + ".views"] = INC(1);
    f["lessons." + l.id + ".days." + dayKey()] = INC(1);
    update(f);
  }
  function tick() {
    if (lastTick == null) return;
    var now = Date.now();
    watchBuffer += Math.min(30, (now - lastTick) / 1000);
    lastTick = video && !video.paused ? now : null;
    clearTimeout(flushTimer);
    if (watchBuffer >= 30) flush();
    else flushTimer = setTimeout(flush, 15000);
  }
  function flush(ended) {
    if (!current || !access.enrolled || !current.video) return;
    var secs = Math.round(watchBuffer);
    var dur = current.video.duration || (video && video.duration) || 0;
    var known = (P && P.lessons && P.lessons[current.id]) || {};
    var done = ended === true || (dur && furthest >= dur * 0.9);
    if (!secs && furthest <= (known.furthest || 0) && !(done && !known.done)) return;
    watchBuffer = 0;
    var f = {};
    if (secs) f["lessons." + current.id + ".watch"] = INC(secs);
    if (furthest > (known.furthest || 0)) f["lessons." + current.id + ".furthest"] = Math.round(furthest);
    if (done && !known.done) f["lessons." + current.id + ".done"] = true;
    f["lessons." + current.id + ".lastAt"] = Date.now();
    P = P || { lessons: {} };
    P.lessons = P.lessons || {};
    P.lessons[current.id] = Object.assign({}, known, { furthest: Math.max(known.furthest || 0, Math.round(furthest)), done: known.done || !!done });
    update(f);
  }
  window.addEventListener("pagehide", function () {
    tick();
    flush();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      tick();
      flush();
    }
  });
  function vote(l, value, redraw) {
    var f = {};
    f["reactions." + l.id] = value ? value : fb.firestore.FieldValue.delete();
    update(f).then(function () {
      P.reactions = P.reactions || {};
      if (value) P.reactions[l.id] = value;
      else delete P.reactions[l.id];
      redraw();
    });
  }

  // --------------------------------------------------------- checkpoints --
  function checkpoint(l, player) {
    if (!video || player.querySelector(".lp-checkpoint")) return;
    var now = video.currentTime;
    var cp = D.checkpoints.filter(function (c) {
      return c.lessonId === l.id && !shownCheckpoints[c.id] && now >= c.at && now < c.at + 2;
    })[0];
    if (!cp) return;
    shownCheckpoints[cp.id] = true;
    if (P && P.checkpoints && P.checkpoints[cp.id]) return; // answered before
    video.pause();
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    var box = el("div");
    var overlay = el("div", { class: "lp-checkpoint", role: "dialog", "aria-label": t("سؤال", "Question") }, box);
    box.append(el("small", { style: "color:#c77dff", text: t("سؤال سريع", "Quick question") }), el("h3", { style: "font-size:20px", text: cp.question }));
    var buttons = cp.choices.map(function (choice, i) {
      return el("button", {
        type: "button",
        class: "lp-option",
        text: choice,
        onclick: function () {
          buttons.forEach(function (b, j) {
            b.disabled = true;
            if (j === cp.answer) b.classList.add("lp-right");
            else if (j === i) b.classList.add("lp-wrong");
          });
          if (cp.explain) box.appendChild(el("p", { style: "margin:4px 0", text: cp.explain }));
          box.appendChild(el("div", {}, el("button", { type: "button", class: "ip-btn ip-btn-primary", text: t("كمّل الفيديو", "Continue the video"), onclick: function () { overlay.remove(); video.play(); } })));
          var f = {};
          f["checkpoints." + cp.id] = { choice: i, correct: i === cp.answer, at: Date.now() };
          update(f).then(function () {
            if (P) {
              P.checkpoints = P.checkpoints || {};
              P.checkpoints[cp.id] = f["checkpoints." + cp.id];
            }
          });
          box.querySelector(".ip-btn-primary").focus();
        },
      });
    });
    buttons.forEach(function (b) { box.appendChild(b); });
    box.appendChild(el("button", { type: "button", class: "ip-btn ip-btn-sm ip-btn-ghost", style: "color:#c1b1d1;align-self:flex-start", text: t("تخطّي", "Skip"), onclick: function () { overlay.remove(); video.play(); } }));
    player.appendChild(overlay);
    buttons[0].focus();
  }

  // ---------------------------------------------------------------- quiz --
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  }
  function takeQuiz(quiz) {
    var items; // [{ref, q}]
    if (quiz.kind === "major") {
      var pool = [];
      D.quizzes.forEach(function (q) {
        if (q.kind !== "quiz" || (quiz.sourceLessonIds || []).indexOf(q.lessonId) < 0) return;
        (q.questions || []).forEach(function (question, i) { pool.push({ ref: q.id + ":" + i, q: question }); });
      });
      items = shuffle(pool).slice(0, quiz.drawCount || 30);
    } else {
      items = (quiz.questions || []).map(function (question, i) { return { ref: quiz.id + ":" + i, q: question }; });
    }
    if (!items.length) return T.toast(t("ما فيه أسئلة في هذا الاختبار بعد.", "This quiz has no questions yet."), "error");
    var picks = {};
    var submitted = false;
    var timerEl = el("span", { class: "ip-chip ip-chip-accent ip-num" });
    var timer = null;
    var list = el("div", { class: "ip-list" });
    items.forEach(function (item, n) {
      var opts = item.q.choices.map(function (choice, i) {
        return el("button", {
          type: "button",
          class: "lp-option",
          text: choice,
          "aria-pressed": "false",
          onclick: function () {
            if (submitted) return;
            picks[item.ref] = i;
            opts.forEach(function (o, j) {
              o.classList.toggle("lp-picked", j === i);
              o.setAttribute("aria-pressed", j === i ? "true" : "false");
            });
          },
        });
      });
      item.opts = opts;
      item.box = el("div", { class: "ip-q" }, [el("strong", { text: n + 1 + ". " + item.q.q })].concat(opts));
      list.appendChild(item.box);
    });
    var result = el("div", { class: "lp-banner", hidden: true });
    var dlg = T.modal({
      title: quiz.title,
      wide: true,
      body: [quiz.timeLimitMin ? el("div", {}, [icon("clock"), " ", timerEl]) : null, result, list],
      onClose: function () { clearInterval(timer); },
      actions: [
        { label: t("إغلاق", "Close") },
        {
          label: t("تسليم", "Submit"),
          primary: true,
          onClick: function () {
            if (submitted) return true;
            var missing = items.filter(function (i) { return picks[i.ref] == null; }).length;
            if (missing && !confirm(t("باقي " + missing + " سؤال بدون إجابة. تسلّم؟", missing + " questions are unanswered. Submit anyway?"))) return false;
            submit();
            return false;
          },
        },
      ],
    });
    if (quiz.timeLimitMin) {
      var ends = Date.now() + quiz.timeLimitMin * 60000;
      var draw = function () {
        var left = Math.max(0, Math.round((ends - Date.now()) / 1000));
        timerEl.textContent = T.duration(left);
        if (!left && !submitted) submit();
      };
      draw();
      timer = setInterval(draw, 1000);
    }
    function submit() {
      submitted = true;
      clearInterval(timer);
      var score = 0;
      var answers = {};
      items.forEach(function (item) {
        var pick = picks[item.ref];
        if (pick != null) answers[item.ref] = pick;
        if (pick === item.q.answer) score++;
        item.opts.forEach(function (o, j) {
          o.disabled = true;
          if (quiz.revealAnswers) {
            if (j === item.q.answer) o.classList.add("lp-right");
            else if (j === pick) o.classList.add("lp-wrong");
          }
        });
        if (quiz.revealAnswers && item.q.explain) item.box.appendChild(el("p", { class: "ip-muted", style: "margin:0", text: item.q.explain }));
      });
      result.hidden = false;
      T.clear(result).append(
        el("h3", { text: t("درجتك: ", "Your score: ") + score + "/" + items.length + " (" + Math.round((score / items.length) * 100) + "%)" }),
        el("p", { text: quiz.revealAnswers ? t("الإجابات الصحيحة بالأخضر.", "Correct answers are in green.") : t("المدرّس خلّى الإجابات مخفية لهذا الاختبار.", "Your instructor kept the answers hidden for this quiz.") }),
      );
      dlg.box.querySelector(".ip-modal-body").scrollTop = 0;
      var submitBtn = dlg.box.querySelectorAll(".ip-modal-actions .ip-btn")[1];
      if (submitBtn) submitBtn.remove();
      var prev = (P && P.quizzes && P.quizzes[quiz.id]) || {};
      var record = { score: score, total: items.length, at: Date.now(), attempts: (prev.attempts || 0) + 1, answers: answers };
      var f = {};
      f["quizzes." + quiz.id] = record;
      update(f).then(function () {
        if (P) {
          P.quizzes = P.quizzes || {};
          P.quizzes[quiz.id] = record;
        }
      });
    }
  }

  // ------------------------------------------------------------ comments --
  function commentsView(l) {
    var box = el("section", { class: "ip-panel" });
    var list = el("div", { class: "ip-list" });
    function draw() {
      T.clear(list);
      var mine = D.comments.filter(function (c) { return c.lessonId === l.id; }).sort(function (a, b) { return T.toDate(a.createdAt) - T.toDate(b.createdAt); });
      mine.forEach(function (c) {
        list.appendChild(el("article", { class: "ip-comment" }, [
          el("div", { class: "ip-comment-head" }, [
            el("span", { class: "ip-person" }, [el("span", { class: "ip-avatar", text: T.initials(c.name) }), c.name]),
            el("span", { class: "ip-muted", text: T.ago(c.createdAt) }),
            el("span", { class: "ip-top-spacer" }),
            user && c.uid === user.uid
              ? el("button", { type: "button", class: "ip-icon-btn", "aria-label": t("حذف", "Delete"), onclick: function () {
                  db.collection("teachComments").doc(c.id).delete().then(function () {
                    D.comments = D.comments.filter(function (x) { return x.id !== c.id; });
                    draw();
                  }).catch(T.fail);
                } }, icon("trash"))
              : null,
          ]),
          el("div", { class: "ip-comment-body", text: c.body }),
          c.reply ? el("div", { class: "ip-reply" }, [el("strong", { text: (c.replyName || t("المدرّس", "Instructor")) + ": " }), c.reply]) : null,
        ]));
      });
      if (!mine.length) list.appendChild(el("p", { class: "ip-muted", style: "margin:0", text: t("ما فيه أسئلة على هذا الدرس بعد.", "No questions on this lesson yet.") }));
    }
    draw();
    box.append(el("h2", { style: "font-size:18px;margin-bottom:12px", text: t("أسئلة وتعليقات", "Questions and comments") }), list);
    if (access.enrolled) {
      var area = el("textarea", { class: "ip-textarea", maxlength: 2000, placeholder: t("عندك سؤال عن الدرس؟ اكتبه هنا والمدرّس بيرد عليك.", "Have a question about this lesson? Ask here and your instructor will reply.") });
      var send = el("button", { type: "button", class: "ip-btn ip-btn-primary", text: t("إرسال", "Send") });
      send.addEventListener("click", function () {
        var body = area.value.trim();
        if (body.length < 2) return area.focus();
        send.disabled = true;
        var data = {
          course: courseId,
          lessonId: l.id,
          lessonTitle: l.title.slice(0, 160),
          uid: user.uid,
          name: myName(),
          body: body,
          rating: (P && P.reactions && P.reactions[l.id]) || 0,
          createdAt: ST(),
          reply: "",
          replyBy: "",
          replyName: "",
          repliedAt: null,
        };
        db.collection("teachComments").add(data).then(function (ref) {
          D.comments.push(Object.assign({ id: ref.id }, data, { createdAt: new Date() }));
          area.value = "";
          send.disabled = false;
          draw();
        }).catch(function (e) {
          send.disabled = false;
          T.fail(e);
        });
      });
      box.append(el("div", { class: "ip-list", style: "margin-top:16px" }, [area, el("div", {}, send)]));
    }
    return box;
  }
})();
