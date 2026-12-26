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
  var D = {
    chapters: [],
    lessons: [],
    quizzes: [],
    checkpoints: [],
    events: [],
    announcements: [],
    comments: [],
  };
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
    return new Date(Date.now() + 3 * 3600000)
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "");
  }
  // Captions sit next to the video as teach/<course>/<lesson>/captions.vtt.
  // Most lessons have none, so look before showing a captions option.
  function addCaptions(video, l) {
    var src = "/course-media/" + l.video.key.replace(/[^/]+$/, "captions.vtt");
    fetch(src, { method: "HEAD", credentials: "same-origin" })
      .then(function (r) {
        if (!r.ok || !video.isConnected) return;
        var track = el("track", {
          kind: "captions",
          srclang: "ar",
          label: t(
            "العربية / English (تلقائية)",
            "Arabic / English (automatic)",
          ),
          src: src,
          default: true,
        });
        video.appendChild(track);
        track.track.mode = "showing"; // a track added after load isn't turned on by default
      })
      .catch(function () {});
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
    T.clear(root).appendChild(
      el("div", { class: "ip-loading", text: t("جاري التحميل…", "Loading…") }),
    );
  }

  function start() {
    loading();
    if (!courseId || !/^[a-z0-9-]{2,40}$/.test(courseId)) return catalog();
    db.collection("teachCourses")
      .doc(courseId)
      .get()
      .then(function (snap) {
        if (!snap.exists)
          throw Object.assign(new Error("missing"), { missing: true });
        course = snap.data();
        document.title =
          (course.code ? course.code + ": " : "") +
          course.title +
          " | SHOUG.TECH";
        var base = db.collection("teachCourses").doc(courseId);
        return Promise.all([
          base
            .collection("chapters")
            .where("hidden", "==", false)
            .get()
            .then(docs),
          base
            .collection("lessons")
            .where("hidden", "==", false)
            .get()
            .then(docs),
          user ? resolveAccess() : Promise.resolve(),
        ]);
      })
      .then(function (r) {
        D.chapters = r[0].sort(byOrder);
        var visible = {};
        D.chapters.forEach(function (c) {
          visible[c.id] = true;
        });
        D.lessons = r[1]
          .filter(function (l) {
            return visible[l.chapterId];
          })
          .sort(byOrder);
        current =
          D.lessons.filter(function (l) {
            return l.id === params.get("l");
          })[0] || null;
        if (access.watch) return loadMemberData();
      })
      .then(render)
      .catch(function (e) {
        console.error(e);
        T.clear(root).appendChild(
          el(
            "div",
            { class: "ip-gate" },
            el("div", { class: "ip-gate-box" }, [
              el("h1", {
                text: e.missing
                  ? t("الكورس غير موجود", "Course not found")
                  : t("تعذّر التحميل", "Couldn't load"),
              }),
              el("p", {
                text: e.missing
                  ? t("تأكد من الرابط.", "Check the link.")
                  : T.errorText(e),
              }),
              el("a", {
                class: "ip-btn ip-btn-primary",
                href: "/learn/",
                text: t("كل الكورسات", "All courses"),
              }),
            ]),
          ),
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
      return db
        .collection("teachEnrollInvites")
        .doc(inviteId)
        .get()
        .then(function (invite) {
          if (!invite.exists) return;
          return db
            .collection("teachEnrollments")
            .doc(courseId + "__" + user.uid)
            .set({
              course: courseId,
              uid: user.uid,
              email: user.email.toLowerCase(),
              name: myName(),
              active: true,
              createdAt: ST(),
            })
            .then(function () {
              return user.getIdToken(true); // a fresh token skips the Worker's short cache
            })
            .then(function () {
              return T.playbackSession(user, courseId);
            })
            .then(function (b) {
              access = b;
            });
        })
        .catch(function () {});
    });
  }

  function loadMemberData() {
    var by = function (name) {
      return db
        .collection(name)
        .where("course", "==", courseId)
        .get()
        .then(docs)
        .catch(function () {
          return [];
        });
    };
    return Promise.all([
      by("teachQuizzes"),
      by("teachCheckpoints"),
      by("teachEvents"),
      by("teachAnnouncements"),
      by("teachComments"),
      access.enrolled
        ? progressRef()
            .get()
            .catch(function () {
              return null;
            })
        : Promise.resolve(null),
    ]).then(function (r) {
      D.quizzes = r[0].sort(byOrder);
      D.checkpoints = r[1].sort(function (a, b) {
        return a.at - b.at;
      });
      D.events = r[2];
      D.announcements = r[3].sort(function (a, b) {
        return T.toDate(b.createdAt) - T.toDate(a.createdAt);
      });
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
            el("div", { class: "ip-page-head" }, [
              el("h1", { text: t("الكورسات", "Courses") }),
              el("p", {
                text: t(
                  "كورسات مشروحة بالفيديو من مدرّسين في SHOUG.TECH.",
                  "Video courses taught by SHOUG.TECH instructors.",
                ),
              }),
            ]),
            list.length
              ? el(
                  "div",
                  { class: "ip-stats" },
                  list.map(function (c) {
                    return el(
                      "a",
                      {
                        class: "ip-panel",
                        href: "/learn/?c=" + encodeURIComponent(c.id),
                        style:
                          "text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:8px",
                      },
                      [
                        el("span", {
                          class: "ip-chip ip-chip-accent",
                          style: "align-self:flex-start",
                          text: c.code || c.id,
                        }),
                        el("h2", { style: "font-size:20px", text: c.title }),
                        c.instructorNames
                          ? el("span", {
                              class: "ip-muted",
                              text: c.instructorNames,
                            })
                          : null,
                        c.description
                          ? el("p", {
                              class: "ip-muted",
                              style: "margin:0",
                              text: c.description,
                            })
                          : null,
                      ],
                    );
                  }),
                )
              : el("div", {
                  class: "ip-panel ip-empty",
                  text: t(
                    "ما فيه كورسات منشورة بعد.",
                    "No published courses yet.",
                  ),
                }),
          ]),
        );
      })
      .catch(function (e) {
        T.clear(root).appendChild(
          el("div", { class: "ip-empty", text: T.errorText(e) }),
        );
      });
  }

  function topBar(withMenu) {
    return el("header", { class: "ip-top" }, [
      withMenu
        ? el(
            "button",
            {
              type: "button",
              class: "ip-icon-btn ip-menu-btn",
              "aria-label": t("محتوى الكورس", "Course outline"),
              onclick: function () {
                document
                  .getElementById("lp-outline")
                  .classList.toggle("ip-open");
              },
            },
            icon("lines"),
          )
        : null,
      el("a", { class: "ip-brand", href: "/", style: "padding:0" }, [
        el("span", { class: "ip-brand-mark", text: "S" }),
        el("span", { class: "ip-top-label", text: "SHOUG.TECH" }),
      ]),
      el("div", { class: "ip-top-spacer" }),
      el("button", {
        type: "button",
        class: "ip-icon-btn",
        style: "font-weight:700",
        text: t("EN", "ع"),
        "aria-label": t("English", "العربية"),
        onclick: function () {
          T.setLang(T.lang() === "ar" ? "en" : "ar");
          courseId ? render() : catalog();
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
      user
        ? el("button", {
            type: "button",
            class: "ip-btn ip-btn-sm",
            text: t("خروج", "Sign out"),
            onclick: function () {
              fetch("/api/teach/session", {
                method: "DELETE",
                credentials: "same-origin",
              }).finally(function () {
                fb.auth().signOut();
              });
            },
          })
        : el("button", {
            type: "button",
            class: "ip-btn ip-btn-primary ip-btn-sm",
            text: t("تسجيل الدخول", "Sign in"),
            onclick: T.signIn,
          }),
    ]);
  }

  // -------------------------------------------------------------- render --
  // Two screens: the course home (continue banner, mock exam card, chapter
  // timeline, and the side tabs: journey, quizzes, favourites, weak points,
  // dates) and the lesson screen (outline beside the player).
  var tab = params.get("tab") || "journey";
  var query = "";
  var expandAll = false;
  var openChapters = {};
  function cramKey() {
    return "lp-cram-" + courseId;
  }
  function cramIds() {
    return (course && course.cramLessons) || [];
  }
  function cramOn() {
    try {
      return localStorage.getItem(cramKey()) === "1" && cramIds().length > 0;
    } catch (e) {
      return false;
    }
  }
  function isCram(l) {
    return cramIds().indexOf(l.id) >= 0;
  }
  function info(id) {
    return (P && P.lessons && P.lessons[id]) || {};
  }
  function seen(id) {
    return !!info(id).done;
  }
  function isFav(id) {
    return !!info(id).fav;
  }
  function chapterList() {
    return D.chapters.filter(function (c) {
      return c.kind !== "divider";
    });
  }
  function lessonsOf(chId) {
    return D.lessons.filter(function (l) {
      return l.chapterId === chId && (!cramOn() || isCram(l));
    });
  }
  function secondsOf(list) {
    return list.reduce(function (s, l) {
      return s + ((l.video && l.video.duration) || 0);
    }, 0);
  }
  function mins(sec) {
    var m = Math.ceil(sec / 60);
    if (m < 60) return t(m + " دقيقة", m + " min");
    var h = Math.floor(m / 60),
      r = m % 60;
    return t(
      h + " س" + (r ? " " + r + " د" : ""),
      h + " hr" + (r ? " " + r + " min" : ""),
    );
  }
  function shortMin(sec) {
    var m = Math.ceil(sec / 60);
    return t(m + "د", m + "m");
  }
  function quizzesOf(chId) {
    return D.quizzes.filter(function (q) {
      return q.kind === "quiz" && q.lessonId === chId;
    });
  }
  function chapterNumber(ch) {
    return chapterList().indexOf(ch) + 1;
  }
  function pctDone(list) {
    return list.length
      ? Math.round(
          (list.filter(function (l) {
            return seen(l.id);
          }).length /
            list.length) *
            100,
        )
      : 0;
  }
  function go(lesson) {
    flush();
    current = lesson;
    var q =
      "?c=" +
      encodeURIComponent(courseId) +
      (lesson
        ? "&l=" + encodeURIComponent(lesson.id)
        : tab !== "journey"
          ? "&tab=" + tab
          : "");
    history.pushState(null, "", q);
    render();
    window.scrollTo(0, 0);
  }
  window.addEventListener("popstate", function () {
    if (!course) return;
    var p = new URLSearchParams(location.search);
    flush();
    current =
      D.lessons.filter(function (l) {
        return l.id === p.get("l");
      })[0] || null;
    tab = p.get("tab") || "journey";
    render();
  });
  function ring(pct, size) {
    var r = 15.5,
      c = 2 * Math.PI * r;
    var svg =
      '<svg viewBox="0 0 36 36" width="' +
      size +
      '" height="' +
      size +
      '" aria-hidden="true"><circle cx="18" cy="18" r="' +
      r +
      '" fill="none" stroke="var(--ip-line-2)" stroke-width="3"/><circle cx="18" cy="18" r="' +
      r +
      '" fill="none" stroke="var(--ip-accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="' +
      (c * pct) / 100 +
      " " +
      c +
      '" transform="rotate(-90 18 18)"/></svg>';
    return el(
      "span",
      { class: "lp-ring", style: "width:" + size + "px;height:" + size + "px" },
      [
        el("span", { html: svg }),
        el("b", { class: "ip-num", text: pct + "%" }),
      ],
    );
  }
  // The lesson opened most recently; once it is finished, the next unfinished one.
  function resumeLesson() {
    var best = null,
      at = 0;
    D.lessons.forEach(function (l) {
      var x = info(l.id);
      if (x.lastAt && x.lastAt > at) {
        at = x.lastAt;
        best = l;
      }
    });
    if (best && seen(best.id)) {
      var i = D.lessons.indexOf(best);
      best =
        D.lessons.slice(i + 1).filter(function (l) {
          return !seen(l.id);
        })[0] || best;
    }
    return (
      best ||
      D.lessons.filter(function (l) {
        return !seen(l.id);
      })[0] ||
      D.lessons[0] ||
      null
    );
  }

  function render() {
    flush();
    var side = el("aside", { class: "lp-side", id: "lp-outline" });
    var main = el("main", { class: "lp-main" });
    T.clear(root).appendChild(
      el("div", { class: "lp-app" + (current ? " lp-watching" : "") }, [
        side,
        el("div", { style: "min-width:0" }, [topBar(true), main]),
      ]),
    );
    if (current) {
      drawLessonSide(side);
      drawMain(main);
    } else {
      drawHomeSide(side);
      drawHome(main);
    }
  }

  function notices(host) {
    if (!user) {
      host.appendChild(
        el("div", { class: "lp-banner" }, [
          el("h3", {
            text: t("سجّل دخولك لمشاهدة الدروس", "Sign in to watch the lessons"),
          }),
          el("p", {
            text: t(
              "الدروس متاحة للطلاب المسجلين في الكورس.",
              "Lessons are available to students enrolled in this course.",
            ),
          }),
          el(
            "div",
            { style: "margin-top:10px" },
            el("button", {
              type: "button",
              class: "ip-btn ip-btn-primary",
              text: t("تسجيل الدخول", "Sign in"),
              onclick: T.signIn,
            }),
          ),
        ]),
      );
    } else if (!user.emailVerified) {
      host.appendChild(
        el("div", { class: "lp-banner" }, [
          el("h3", { text: t("أكّد إيميلك", "Verify your email") }),
          el("p", {
            text: t(
              "افتح رابط التأكيد ثم حدّث الصفحة.",
              "Open the verification link, then reload this page.",
            ),
          }),
        ]),
      );
    } else if (!access.watch) {
      host.appendChild(
        el("div", { class: "lp-banner" }, [
          el("h3", {
            text: t(
              "هذا الكورس غير مفعّل على حسابك",
              "This course isn't active on your account",
            ),
          }),
          el("p", {
            text:
              courseId === "ethics"
                ? t(
                    "بعد ما يتأكد تحويلك، تنفتح لك كل الدروس.",
                    "Once your transfer is approved, every lesson opens.",
                  )
                : t(
                    "إذا اشتركت، تأكد إنك داخل بنفس الإيميل اللي سجلت فيه (" +
                      user.email +
                      ").",
                    "If you enrolled, make sure you're signed in with the email you enrolled with (" +
                      user.email +
                      ").",
                  ),
          }),
          courseId === "ethics"
            ? el(
                "div",
                { style: "margin-top:10px" },
                el("a", {
                  class: "ip-btn ip-btn-primary",
                  href: "/checkout/ethics/",
                  text: t("الاشتراك", "Enroll"),
                }),
              )
            : null,
        ]),
      );
    } else if (access.edit && !access.enrolled) {
      host.appendChild(
        el(
          "div",
          {
            class: "lp-banner",
            style: "border-inline-start-color:var(--ip-warn)",
          },
          el("p", {
            style: "margin:0",
            text: t(
              "وضع المعاينة: تشوف الكورس مثل الطالب، وما ينحسب لك تقدّم.",
              "Preview mode: you see the course as a student does; no progress is recorded.",
            ),
          }),
        ),
      );
    }
    if (access.watch)
      D.announcements.slice(0, 2).forEach(function (a) {
        host.appendChild(
          el("div", { class: "lp-banner" }, [
            el("h3", {}, [icon("megaphone"), " ", a.title]),
            el("p", { text: a.body }),
            el("small", {
              class: "ip-muted",
              text: (a.byName || "") + " · " + T.ago(a.createdAt),
            }),
          ]),
        );
      });
  }

  // ------------------------------------------------------------ home side --
  function cramButton() {
    if (!cramIds().length) return null;
    var on = cramOn();
    return el(
      "button",
      {
        type: "button",
        class: "lp-cram" + (on ? " lp-on" : ""),
        "aria-pressed": on ? "true" : "false",
        onclick: function () {
          try {
            localStorage.setItem(cramKey(), on ? "0" : "1");
          } catch (e) {}
          tab = "journey"; // cram mode filters the journey, so show it
          render();
        },
      },
      [
        icon("bolt"),
        on
          ? t("وضع الزنقة شغّال", "Cram mode on")
          : t("وضع الزنقة", "Cram mode"),
      ],
    );
  }
  function overall() {
    var total = D.lessons.length,
      done = D.lessons.filter(function (l) {
        return seen(l.id);
      }).length;
    return {
      total: total,
      done: done,
      pct: total ? Math.round((done / total) * 100) : 0,
    };
  }
  function drawHomeSide(host) {
    var o = overall();
    var r = resumeLesson();
    var ch =
      r &&
      D.chapters.filter(function (c) {
        return c.id === r.chapterId;
      })[0];
    host.appendChild(
      el("div", { class: "lp-side-head" }, [
        el("span", { class: "ip-chip ip-chip-accent lp-status" }, [
          icon("book"),
          o.total && o.done === o.total
            ? t("مكتمل", "Completed")
            : t("قيد الدراسة", "In progress"),
        ]),
        el("h1", {
          text: (course.code ? course.code + ": " : "") + course.title,
        }),
        course.instructorNames
          ? el("p", {
              class: "ip-muted",
              style: "margin:0",
              text: course.instructorNames,
            })
          : null,
        el("div", { class: "lp-bar-row" }, [
          el("b", { class: "ip-num", text: o.pct + "%" }),
          el(
            "div",
            { class: "ip-progress" },
            el("i", { style: "width:" + o.pct + "%" }),
          ),
        ]),
        el("small", {
          class: "ip-muted",
          text:
            (ch
              ? t(
                  "الفصل " + chapterNumber(ch) + " من " + chapterList().length,
                  "Chapter " +
                    chapterNumber(ch) +
                    " of " +
                    chapterList().length,
                ) + " · "
              : "") +
            t(
              o.total - o.done + " درس باقي",
              o.total - o.done + " lessons left",
            ),
        }),
        cramButton(),
      ]),
    );
    var search = el("input", {
      class: "ip-input",
      type: "search",
      value: query,
      placeholder: t("ابحث في المقرر…", "Search the course…"),
      "aria-label": t("ابحث في المقرر", "Search the course"),
    });
    search.addEventListener("input", function () {
      query = search.value;
      tab = "journey";
      var main = document.querySelector(".lp-main");
      T.clear(main);
      drawHome(main);
      document.querySelectorAll(".lp-tabs button").forEach(function (b) {
        b.setAttribute(
          "aria-pressed",
          b.getAttribute("data-tab") === "journey" ? "true" : "false",
        );
      });
    });
    var tabs = [
      ["journey", t("رحلتي", "My journey")],
      ["quizzes", t("الكويزات", "Quizzes")],
      ["favorites", t("المفضلة", "Favourites")],
      ["weak", t("نقاط ضعفي", "Weak points")],
      ["dates", t("مواعيد المقرر", "Course dates")],
    ];
    host.appendChild(
      el("div", { class: "lp-side-tools" }, [
        el("label", { class: "lp-search" }, [icon("search"), search]),
        el(
          "div",
          { class: "lp-tabs" },
          tabs.map(function (x) {
            return el("button", {
              type: "button",
              "data-tab": x[0],
              "aria-pressed": tab === x[0] ? "true" : "false",
              text: x[1],
              onclick: function () {
                tab = x[0];
                query = "";
                history.replaceState(
                  null,
                  "",
                  "?c=" +
                    encodeURIComponent(courseId) +
                    (tab !== "journey" ? "&tab=" + tab : ""),
                );
                render();
              },
            });
          }),
        ),
      ]),
    );
    var list = el(
      "nav",
      { class: "lp-mini", "aria-label": t("فصول المقرر", "Course chapters") },
      [el("h2", { text: t("فصول المقرر", "Course chapters") })],
    );
    chapterList().forEach(function (c) {
      var ls = D.lessons.filter(function (l) {
        return l.chapterId === c.id;
      });
      if (!ls.length) return;
      var done = ls.filter(function (l) {
        return seen(l.id);
      }).length;
      list.appendChild(
        el(
          "a",
          {
            href: "#ch-" + c.id,
            onclick: function (e) {
              e.preventDefault();
              if (tab !== "journey" || query) {
                tab = "journey";
                query = "";
              }
              openChapters[c.id] = true;
              render();
              var node = document.getElementById("ch-" + c.id);
              if (node)
                node.scrollIntoView({ behavior: "smooth", block: "start" });
            },
          },
          [
            el("span", {
              class: "lp-num" + (done === ls.length ? " lp-full" : ""),
              text: chapterNumber(c),
            }),
            el("span", {}, [
              el("strong", { text: c.title }),
              el("small", {
                class: "ip-muted",
                text: t(
                  done + " / " + ls.length + " دروس",
                  done + " / " + ls.length + " lessons",
                ),
              }),
            ]),
          ],
        ),
      );
    });
    host.appendChild(list);
  }

  // ------------------------------------------------------------ home main --
  function drawHome(host) {
    notices(host);
    if (!D.lessons.length)
      return host.appendChild(
        el("div", {
          class: "ip-panel ip-empty",
          text: t("ما فيه دروس منشورة بعد.", "No lessons published yet."),
        }),
      );
    if (tab === "journey") {
      if (!query) {
        var r = resumeLesson();
        var ch =
          r &&
          D.chapters.filter(function (c) {
            return c.id === r.chapterId;
          })[0];
        var started = D.lessons.some(function (l) {
          return info(l.id).lastAt;
        });
        host.appendChild(
          el("section", { class: "lp-hero" }, [
            r && r.thumb ? el("img", { src: r.thumb, alt: "" }) : null,
            el("div", { class: "lp-hero-body" }, [
              el("small", { text: ch ? ch.title : "" }),
              el("h2", { text: r ? r.title : "" }),
              r
                ? el(
                    "button",
                    {
                      type: "button",
                      class: "lp-hero-btn",
                      onclick: function () {
                        go(r);
                      },
                    },
                    [
                      icon("play"),
                      started
                        ? t("كمّل من حيث وقفت", "Continue where you left off")
                        : t("ابدأ الكورس", "Start the course"),
                    ],
                  )
                : null,
            ]),
          ]),
        );
        if (courseId === "ethics")
          host.appendChild(
            el("section", { class: "lp-exam-card" }, [
              el("div", {}, [
                el("small", { text: t("اختبار تجريبي", "Practice exam") }),
                el("h2", {
                  text: t(
                    "محاكي الاختبارات · " + (course.code || ""),
                    "Exam simulator · " + (course.code || ""),
                  ),
                }),
                el("p", {
                  text: t(
                    "حل اختبار كامل بجو الاختبار الحقيقي، ولما تسلّم نصحّح لك ونقول لك وين تحتاج تراجع.",
                    "Sit a full exam under real conditions. When you submit, it's marked and shows you what to review.",
                  ),
                }),
                el("div", { class: "lp-chips" }, [
                  el("span", {
                    text: t("بنك أسئلة كامل", "Full question bank"),
                  }),
                  el("span", { text: t("اختبار بالوقت", "Timed exam") }),
                  el("span", { text: t("حسب الفصل", "By chapter") }),
                ]),
              ]),
              el(
                "a",
                {
                  class: "lp-exam-btn",
                  href: "/academics/mock-exam/?course=ethcs303",
                },
                [
                  t("ادخل المحاكي", "Open the simulator"),
                  icon("chevron", "lp-fwd"),
                ],
              ),
            ]),
          );
      }
      host.appendChild(curriculum());
    } else if (tab === "quizzes") host.appendChild(quizzesTab());
    else if (tab === "favorites") host.appendChild(favoritesTab());
    else if (tab === "weak") host.appendChild(weakTab());
    else host.appendChild(datesTab());
  }

  function lessonRow(l) {
    return el(
      "button",
      {
        type: "button",
        class: "lp-row" + (seen(l.id) ? " lp-done" : ""),
        onclick: function () {
          go(l);
        },
      },
      [
        el(
          "span",
          { class: "lp-dot" + (seen(l.id) ? " lp-full" : "") },
          seen(l.id) ? icon("check") : null,
        ),
        el("span", { class: "lp-row-title", text: l.title }),
        isFav(l.id)
          ? el(
              "span",
              { class: "lp-fav-mark", title: t("في المفضلة", "In favourites") },
              icon("bookmark"),
            )
          : null,
        isCram(l)
          ? el("span", { class: "lp-tag lp-tag-cram" }, [
              t("زنقة", "Cram"),
              " ★",
            ])
          : null,
        l.video && l.video.duration
          ? el("span", {
              class: "lp-tag ip-num",
              text: shortMin(l.video.duration),
            })
          : el("span", { class: "lp-tag", text: t("قريباً", "Soon") }),
      ],
    );
  }

  function curriculum() {
    var q = query.trim().toLowerCase();
    var box = el("section", { class: "lp-curriculum" });
    var chs = chapterList().filter(function (c) {
      return lessonsOf(c.id).length;
    });
    var toggle = el("button", { type: "button", class: "ip-btn ip-btn-sm" });
    function drawToggle() {
      T.clear(toggle).append(
        icon(expandAll ? "close" : "lines"),
        expandAll
          ? t("طيّ الكل", "Collapse all")
          : t("توسيع الكل", "Expand all"),
      );
    }
    drawToggle();
    toggle.addEventListener("click", function () {
      expandAll = !expandAll;
      box.querySelectorAll("details").forEach(function (d) {
        d.open = expandAll;
      });
      drawToggle();
    });
    box.appendChild(
      el("div", { class: "lp-cur-head" }, [
        el("h2", {}, [
          q
            ? t("نتائج البحث", "Search results")
            : t("المنهج الدراسي", "Curriculum"),
          el("span", {
            class: "ip-chip ip-chip-accent",
            text: t(chs.length + " فصول", chs.length + " chapters"),
          }),
        ]),
        q ? null : toggle,
      ]),
    );
    if (cramOn())
      box.appendChild(
        el(
          "div",
          {
            class: "lp-banner",
            style:
              "border-inline-start-color:var(--ip-warn);margin-bottom:14px",
          },
          el("p", {
            style: "margin:0",
            text: t(
              "وضع الزنقة: تشوف بس الدروس الأهم للاختبار.",
              "Cram mode: showing only the lessons that matter most for the exam.",
            ),
          }),
        ),
      );
    var line = el("div", { class: "lp-timeline" });
    var shown = 0;
    var divider = null; // drawn only when a chapter under it is shown
    D.chapters.forEach(function (c) {
      if (c.kind === "divider") {
        divider = q ? null : c;
        return;
      }
      var all = lessonsOf(c.id);
      var ls = all.filter(function (l) {
        return (
          !q ||
          l.title.toLowerCase().indexOf(q) >= 0 ||
          (l.description || "").toLowerCase().indexOf(q) >= 0
        );
      });
      if (!ls.length) return;
      if (divider)
        line.appendChild(
          el("h3", { class: "lp-cur-divider", text: divider.title }),
        );
      divider = null;
      shown += ls.length;
      var quizzes = quizzesOf(c.id);
      var done = all.filter(function (l) {
        return seen(l.id);
      }).length;
      var det = el("details", { class: "lp-acc" }, [
        el("summary", {}, [
          el("span", {}, [
            el("strong", { text: c.title }),
            el("small", {
              class: "ip-muted",
              text: [
                t(
                  done + " / " + all.length + " دروس",
                  done + " / " + all.length + " lessons",
                ),
                mins(secondsOf(all)),
                quizzes.length
                  ? t(
                      quizzes.length + " كويز",
                      quizzes.length +
                        (quizzes.length > 1 ? " quizzes" : " quiz"),
                    )
                  : null,
              ]
                .filter(Boolean)
                .join(" · "),
            }),
          ]),
          icon("chevron", "lp-acc-icon"),
        ]),
        el(
          "div",
          { class: "lp-acc-body" },
          ls.map(lessonRow).concat(
            q
              ? []
              : quizzes.map(function (qz) {
                  var mine = P && P.quizzes && P.quizzes[qz.id];
                  return el(
                    "button",
                    {
                      type: "button",
                      class: "lp-row",
                      onclick: function () {
                        takeQuiz(qz);
                      },
                    },
                    [
                      el("span", { class: "lp-dot" }, icon("checkBox")),
                      el("span", { class: "lp-row-title", text: qz.title }),
                      mine && mine.total
                        ? el("span", {
                            class: "lp-tag ip-num",
                            text: mine.score + "/" + mine.total,
                          })
                        : el("span", {
                            class: "lp-tag",
                            text: t("كويز", "Quiz"),
                          }),
                    ],
                  );
                }),
          ),
        ),
      ]);
      det.open = !!(q || expandAll || openChapters[c.id]);
      det.addEventListener("toggle", function () {
        openChapters[c.id] = det.open;
      });
      line.appendChild(
        el("div", { class: "lp-step", id: "ch-" + c.id }, [
          ring(pctDone(all), 54),
          det,
        ]),
      );
    });
    if (!shown)
      line.appendChild(
        el("div", {
          class: "ip-panel ip-empty",
          text: t("ما لقينا دروس تطابق بحثك.", "No lessons match your search."),
        }),
      );
    box.appendChild(line);
    return box;
  }

  function panelList(title, desc, items, empty) {
    return el("section", { class: "lp-curriculum" }, [
      el(
        "div",
        { class: "lp-cur-head" },
        el("div", {}, [
          el("h2", { text: title }),
          desc
            ? el("p", {
                class: "ip-muted",
                style: "margin:4px 0 0",
                text: desc,
              })
            : null,
        ]),
      ),
      items.length
        ? el("div", { class: "lp-acc-body lp-flat" }, items)
        : el("div", { class: "ip-panel ip-empty", text: empty }),
    ]);
  }
  function quizzesTab() {
    var items = D.quizzes.map(function (q) {
      var mine = P && P.quizzes && P.quizzes[q.id];
      var ch = D.chapters.filter(function (c) {
        return c.id === q.lessonId;
      })[0];
      return el(
        "button",
        {
          type: "button",
          class: "lp-row",
          onclick: function () {
            takeQuiz(q);
          },
        },
        [
          el(
            "span",
            { class: "lp-dot" },
            icon(q.kind === "major" ? "book" : "checkBox"),
          ),
          el("span", { class: "lp-row-title" }, [
            q.title,
            el("small", {
              class: "ip-muted",
              text:
                q.kind === "major"
                  ? t(
                      q.drawCount +
                        " سؤال · " +
                        (q.timeLimitMin || 0) +
                        " دقيقة",
                      q.drawCount +
                        " questions · " +
                        (q.timeLimitMin || 0) +
                        " min",
                    )
                  : ch
                    ? ch.title
                    : "",
            }),
          ]),
          mine && mine.total
            ? el("span", {
                class: "lp-tag ip-num",
                text: Math.round((mine.score / mine.total) * 100) + "%",
              })
            : el("span", { class: "lp-tag", text: t("ابدأ", "Start") }),
        ],
      );
    });
    if (courseId === "ethics")
      items.push(
        el(
          "a",
          { class: "lp-row", href: "/academics/mock-exam/?course=ethcs303" },
          [
            el("span", { class: "lp-dot" }, icon("book")),
            el("span", {
              class: "lp-row-title",
              text: t(
                "محاكي الاختبارات (بنك الأسئلة)",
                "Exam simulator (question bank)",
              ),
            }),
            el("span", { class: "lp-tag", text: t("افتح", "Open") }),
          ],
        ),
      );
    return panelList(
      t("الكويزات", "Quizzes"),
      null,
      items,
      t("ما فيه كويزات بعد.", "No quizzes yet."),
    );
  }
  function favoritesTab() {
    var favs = D.lessons.filter(function (l) {
      return isFav(l.id);
    });
    return panelList(
      t("المفضلة", "Favourites"),
      t(
        "احفظ أي درس بزر الحفظ وأنت تشاهده.",
        "Save any lesson with the bookmark button while you watch.",
      ),
      favs.map(lessonRow),
      access.enrolled
        ? t("ما حفظت دروس بعد.", "You haven't saved any lessons yet.")
        : t(
            "المفضلة للطلاب المسجّلين.",
            "Favourites are for enrolled students.",
          ),
    );
  }
  // Wrong answers from quizzes and in-video questions, grouped by chapter.
  function weakPoints() {
    var byChapter = {};
    function add(chId, item) {
      (byChapter[chId] = byChapter[chId] || []).push(item);
    }
    var quizById = {};
    D.quizzes.forEach(function (q) {
      quizById[q.id] = q;
    });
    Object.keys((P && P.quizzes) || {}).forEach(function (qid) {
      var rec = P.quizzes[qid];
      if (!quizById[qid] || !rec.answers) return;
      Object.keys(rec.answers).forEach(function (ref) {
        var parts = ref.split(":"),
          source = quizById[parts[0]],
          question = source && source.questions && source.questions[+parts[1]];
        if (question && rec.answers[ref] !== question.answer)
          add(source.lessonId, {
            text: question.q,
            answer: question.choices[question.answer],
            lesson: null,
          });
      });
    });
    Object.keys((P && P.checkpoints) || {}).forEach(function (cid) {
      if (P.checkpoints[cid].correct) return;
      var cp = D.checkpoints.filter(function (c) {
        return c.id === cid;
      })[0];
      var lesson =
        cp &&
        D.lessons.filter(function (l) {
          return l.id === cp.lessonId;
        })[0];
      if (lesson)
        add(lesson.chapterId, {
          text: cp.question,
          answer: cp.choices[cp.answer],
          lesson: lesson,
        });
    });
    return byChapter;
  }
  function weakTab() {
    var w = weakPoints();
    var items = [];
    chapterList().forEach(function (c) {
      (w[c.id] || []).forEach(function (x) {
        var body = el("span", { class: "lp-row-title" }, [
          x.text,
          el("small", {
            class: "ip-muted",
            text:
              t("الإجابة الصحيحة: ", "Correct answer: ") +
              x.answer +
              " · " +
              c.title,
          }),
        ]);
        items.push(
          x.lesson
            ? el(
                "button",
                {
                  type: "button",
                  class: "lp-row",
                  onclick: function () {
                    go(x.lesson);
                  },
                },
                [
                  el("span", { class: "lp-dot lp-bad" }, icon("flag")),
                  body,
                  el("span", {
                    class: "lp-tag",
                    text: t("راجع الدرس", "Review"),
                  }),
                ],
              )
            : el("div", { class: "lp-row" }, [
                el("span", { class: "lp-dot lp-bad" }, icon("flag")),
                body,
              ]),
        );
      });
    });
    return panelList(
      t("نقاط ضعفي", "Weak points"),
      t(
        "كل سؤال غلطت فيه في الكويزات أو أسئلة الفيديو، مرتبة حسب الفصل.",
        "Every question you got wrong in quizzes or in-video questions, by chapter.",
      ),
      items,
      access.enrolled
        ? t(
            "ما عندك أخطاء مسجّلة. حل الكويزات وأسئلة الفيديو وتطلع هنا الأسئلة اللي تحتاج مراجعة.",
            "No mistakes recorded. Take the quizzes and in-video questions, and anything to review shows up here.",
          )
        : t(
            "نقاط الضعف للطلاب المسجّلين.",
            "Weak points are for enrolled students.",
          ),
    );
  }
  function datesTab() {
    var evs = D.events.slice().sort(function (a, b) {
      return T.toDate(a.start) - T.toDate(b.start);
    });
    var now = new Date();
    return panelList(
      t("مواعيد المقرر", "Course dates"),
      null,
      evs.map(function (ev) {
        var past = T.toDate(ev.end || ev.start) < now;
        return el("div", { class: "lp-row" + (past ? " lp-done" : "") }, [
          el("span", { class: "lp-dot" }, icon("calendar")),
          el("span", { class: "lp-row-title" }, [
            ev.title,
            el("small", {
              class: "ip-muted",
              text: T.dateTime(ev.start) + (ev.note ? " · " + ev.note : ""),
            }),
          ]),
          ev.link
            ? el("a", {
                class: "lp-tag",
                href: ev.link,
                target: "_blank",
                rel: "noopener",
                text: t("الرابط", "Link"),
              })
            : null,
        ]);
      }),
      access.watch
        ? t("ما فيه مواعيد مضافة بعد.", "No dates added yet.")
        : t("المواعيد للطلاب المسجّلين.", "Dates are for enrolled students."),
    );
  }

  // ---------------------------------------------------------- lesson side --
  function drawLessonSide(host) {
    var o = overall();
    host.appendChild(
      el("div", { class: "lp-side-head lp-side-compact" }, [
        el(
          "button",
          {
            type: "button",
            class: "lp-back",
            onclick: function () {
              go(null);
            },
          },
          [
            icon("chevron", "lp-flip"),
            t("الصفحة الرئيسية للمقرر", "Course home"),
          ],
        ),
        el("div", { class: "lp-course-line" }, [
          ring(o.pct, 46),
          el("div", {}, [
            el("strong", {
              text: (course.code ? course.code + ": " : "") + course.title,
            }),
            el("small", {
              class: "ip-muted",
              text: t(
                o.done + " من " + o.total + " درس",
                o.done + " of " + o.total + " lessons",
              ),
            }),
          ]),
        ]),
      ]),
    );
    var nav = el("nav", {
      class: "lp-outline-list",
      "aria-label": t("دروس المقرر", "Course lessons"),
    });
    chapterList().forEach(function (c) {
      var ls = lessonsOf(c.id);
      if (!ls.length) return;
      var full = ls.every(function (l) {
        return seen(l.id);
      });
      var det = el("details", { class: "lp-o-ch" }, [
        el("summary", {}, [
          el("span", {
            class: "lp-num" + (full ? " lp-full" : ""),
            text: chapterNumber(c),
          }),
          el("strong", { text: c.title }),
        ]),
        el(
          "div",
          {},
          ls.map(function (l) {
            return el(
              "button",
              {
                type: "button",
                class: "lp-o-lesson",
                "aria-current": l.id === current.id ? "true" : "false",
                onclick: function () {
                  if (l.id !== current.id) go(l);
                },
              },
              [
                el("span", {
                  class: "lp-dot lp-small" + (seen(l.id) ? " lp-full" : ""),
                }),
                el("span", { text: l.title }),
                l.video && l.video.duration
                  ? el("span", { class: "lp-o-time ip-num" }, [
                      icon("clock"),
                      T.duration(l.video.duration),
                    ])
                  : null,
              ],
            );
          }),
        ),
      ]);
      det.open = current.chapterId === c.id;
      nav.appendChild(det);
    });
    host.appendChild(nav);
    var cram = cramButton();
    if (cram) host.appendChild(el("div", { class: "lp-side-foot" }, cram));
    setTimeout(function () {
      var on = nav.querySelector('[aria-current="true"]');
      if (on) on.scrollIntoView({ block: "center" });
    });
  }

  function drawMain(host) {
    notices(host);
    var next = D.events
      .filter(function (e) {
        return T.toDate(e.end || e.start) >= new Date();
      })
      .sort(function (a, b) {
        return T.toDate(a.start) - T.toDate(b.start);
      })
      .slice(0, 1);
    if (access.watch && next.length)
      host.appendChild(
        el("div", { class: "lp-banner" }, [
          el("h3", { text: t("الموعد القادم", "Coming up") }),
          el("p", { text: next[0].title + " · " + T.dateTime(next[0].start) }),
        ]),
      );
    host.appendChild(lessonView(current));
  }

  function setLesson(l, fields, after) {
    var f = {};
    Object.keys(fields).forEach(function (k) {
      f["lessons." + l.id + "." + k] = fields[k];
    });
    update(f).then(function () {
      P = P || {};
      P.lessons = P.lessons || {};
      P.lessons[l.id] = Object.assign({}, P.lessons[l.id], fields);
      after();
    });
  }

  // -------------------------------------------------------------- lesson --
  function lessonView(l) {
    var wrap = el("div", { class: "ip-list", style: "gap:18px" });
    video = null;
    var player = el("div", { class: "lp-player" });
    if (l.video && access.watch) {
      video = el("video", {
        controls: true,
        playsinline: true,
        preload: "metadata",
        controlsList: "nodownload",
        src: "/course-media/" + l.video.key,
      });
      video.addEventListener("contextmenu", function (e) {
        e.preventDefault();
      });
      addCaptions(video, l);
      furthest =
        (P && P.lessons && P.lessons[l.id] && P.lessons[l.id].furthest) || 0;
      // Pick up where they stopped, unless they finished it.
      var resumeAt = info(l.id).done ? 0 : furthest;
      if (resumeAt > 5)
        video.addEventListener("loadedmetadata", function once() {
          video.removeEventListener("loadedmetadata", once);
          if (resumeAt < video.duration - 10) video.currentTime = resumeAt - 3;
        });
      shownCheckpoints = {};
      video.addEventListener("play", function () {
        lastTick = Date.now();
        recordView(l);
        if (access.enrolled && !info(l.id).lastAt)
          setLesson(l, { lastAt: Date.now() }, function () {});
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
      player.appendChild(
        el(
          "div",
          {
            style:
              "position:absolute;inset:0;display:grid;place-items:center;color:#c1b1d1;text-align:center;padding:20px",
          },
          [
            l.thumb
              ? el("img", {
                  src: l.thumb,
                  alt: "",
                  style:
                    "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.25",
                })
              : null,
            el("div", { style: "position:relative" }, [
              icon("play"),
              el("p", {
                text: !l.video
                  ? t("الفيديو قريباً.", "Video coming soon.")
                  : t(
                      "الفيديو متاح للطلاب المسجّلين.",
                      "The video is available to enrolled students.",
                    ),
              }),
            ]),
          ],
        ),
      );
    }
    wrap.appendChild(player);
    var react = el("div", { class: "lp-react" });
    function drawReact() {
      T.clear(react);
      if (!access.enrolled) return;
      var myVote = (P && P.reactions && P.reactions[l.id]) || 0;
      [
        [1, "thumbUp", t("أعجبني", "Helpful")],
        [-1, "thumbDown", t("ما أعجبني", "Not helpful")],
      ].forEach(function (r) {
        react.appendChild(
          el(
            "button",
            {
              type: "button",
              class: "ip-btn ip-btn-sm",
              "aria-pressed": myVote === r[0] ? "true" : "false",
              onclick: function () {
                vote(l, myVote === r[0] ? 0 : r[0], drawReact);
              },
            },
            [icon(r[1]), r[2]],
          ),
        );
      });
    }
    drawReact();
    var ch = D.chapters.filter(function (c) {
      return c.id === l.chapterId;
    })[0];
    var siblings = lessonsOf(l.chapterId);
    var idx = siblings.indexOf(l);
    var flat = D.lessons.filter(function (x) {
      return !cramOn() || isCram(x);
    });
    var prev = flat[flat.indexOf(l) - 1],
      nextLesson = flat[flat.indexOf(l) + 1];
    var actions = el("div", { class: "lp-actions" });
    function drawActions() {
      T.clear(actions);
      if (access.enrolled)
        actions.appendChild(
          el(
            "button",
            {
              type: "button",
              class: "ip-btn " + (seen(l.id) ? "" : "ip-btn-primary"),
              onclick: function () {
                var was = seen(l.id);
                setLesson(l, { done: !was, lastAt: Date.now() }, function () {
                  if (!was && nextLesson) go(nextLesson);
                  else render();
                });
              },
            },
            seen(l.id)
              ? [icon("check"), t("خلصته", "Finished")]
              : t("خلصت الدرس", "I've finished this lesson"),
          ),
        );
      if (prev)
        actions.appendChild(
          el(
            "button",
            {
              type: "button",
              class: "ip-btn",
              onclick: function () {
                go(prev);
              },
            },
            [icon("chevron", "lp-flip"), t("الدرس السابق", "Previous lesson")],
          ),
        );
      if (nextLesson)
        actions.appendChild(
          el(
            "button",
            {
              type: "button",
              class: "ip-btn",
              onclick: function () {
                go(nextLesson);
              },
            },
            [t("الدرس التالي", "Next lesson"), icon("chevron", "lp-fwd")],
          ),
        );
      if (access.enrolled)
        actions.appendChild(
          el(
            "button",
            {
              type: "button",
              class: "ip-icon-btn lp-fav-btn",
              "aria-pressed": isFav(l.id) ? "true" : "false",
              "aria-label": isFav(l.id)
                ? t("شيل من المفضلة", "Remove from favourites")
                : t("أضف للمفضلة", "Add to favourites"),
              title: t("المفضلة", "Favourites"),
              onclick: function () {
                setLesson(l, { fav: !isFav(l.id) }, drawActions);
              },
            },
            icon("bookmark"),
          ),
        );
    }
    drawActions();
    wrap.insertBefore(
      el("div", { class: "lp-lesson-top" }, [
        el("small", {
          class: "ip-muted",
          text:
            (ch ? ch.title + " · " : "") +
            t(
              "الدرس " + (idx + 1) + " من " + siblings.length,
              "Lesson " + (idx + 1) + " of " + siblings.length,
            ),
        }),
        el("div", { class: "lp-lesson-title" }, [
          el("h2", { text: l.title }),
          l.video && l.video.duration
            ? el("span", {
                class: "ip-muted ip-num",
                text: T.duration(l.video.duration),
              })
            : null,
          isCram(l)
            ? el("span", { class: "lp-tag lp-tag-cram" }, [
                t("زنقة", "Cram"),
                " ★",
              ])
            : null,
        ]),
        actions,
      ]),
      wrap.firstChild,
    );
    wrap.appendChild(
      el("div", { class: "lp-lesson-head" }, [
        el("small", {
          class: "ip-muted",
          text: t("هل كان الدرس مفيد؟", "Was this lesson helpful?"),
        }),
        react,
      ]),
    );
    if (l.description)
      wrap.appendChild(
        el("p", {
          style: "margin:0;white-space:pre-wrap",
          text: l.description,
        }),
      );
    if (access.watch) {
      var quizzes = D.quizzes.filter(function (q) {
        return q.kind === "quiz" && q.lessonId === l.chapterId;
      });
      if (quizzes.length)
        wrap.appendChild(
          el("section", { class: "ip-panel" }, [
            el("h2", {
              style: "font-size:18px;margin-bottom:12px",
              text: t("اختبر نفسك", "Test yourself"),
            }),
            el(
              "div",
              { class: "ip-list" },
              quizzes.map(function (q) {
                var mine = P && P.quizzes && P.quizzes[q.id];
                return el(
                  "div",
                  {
                    class: "ip-comment",
                    style:
                      "flex-direction:row;align-items:center;flex-wrap:wrap",
                  },
                  [
                    icon("checkBox"),
                    el("strong", { style: "flex:1", text: q.title }),
                    el("span", {
                      class: "ip-muted",
                      text: t(
                        (q.questions || []).length + " سؤال",
                        (q.questions || []).length + " questions",
                      ),
                    }),
                    mine && mine.total
                      ? el("span", {
                          class: "ip-chip ip-chip-accent ip-num",
                          text: mine.score + "/" + mine.total,
                        })
                      : null,
                    el("button", {
                      type: "button",
                      class: "ip-btn ip-btn-primary ip-btn-sm",
                      text: mine ? t("أعد الحل", "Retake") : t("ابدأ", "Start"),
                      onclick: function () {
                        takeQuiz(q);
                      },
                    }),
                  ],
                );
              }),
            ),
          ]),
        );
      wrap.appendChild(commentsView(l));
    }
    return wrap;
  }

  // ------------------------------------------------------------ progress --
  function ensureProgress() {
    if (!access.enrolled) return Promise.reject(new Error("not-enrolled"));
    if (P) return Promise.resolve();
    P = {
      uid: user.uid,
      course: courseId,
      name: myName(),
      lessons: {},
      reactions: {},
      quizzes: {},
      checkpoints: {},
    };
    return progressRef().set(
      {
        uid: user.uid,
        course: courseId,
        name: myName(),
        lessons: {},
        reactions: {},
        quizzes: {},
        checkpoints: {},
        firstSeenAt: ST(),
        lastSeenAt: ST(),
      },
      { merge: true },
    );
  }
  function update(fields) {
    if (!access.enrolled) return Promise.resolve();
    fields.lastSeenAt = ST();
    return ensureProgress()
      .then(function () {
        return progressRef().update(fields);
      })
      .catch(function (e) {
        console.warn("progress", e);
      });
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
    if (!secs && furthest <= (known.furthest || 0) && !(done && !known.done))
      return;
    watchBuffer = 0;
    var f = {};
    if (secs) f["lessons." + current.id + ".watch"] = INC(secs);
    if (furthest > (known.furthest || 0))
      f["lessons." + current.id + ".furthest"] = Math.round(furthest);
    if (done && !known.done) f["lessons." + current.id + ".done"] = true;
    f["lessons." + current.id + ".lastAt"] = Date.now();
    P = P || { lessons: {} };
    P.lessons = P.lessons || {};
    P.lessons[current.id] = Object.assign({}, known, {
      furthest: Math.max(known.furthest || 0, Math.round(furthest)),
      done: known.done || !!done,
    });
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
      return (
        c.lessonId === l.id &&
        !shownCheckpoints[c.id] &&
        now >= c.at &&
        now < c.at + 2
      );
    })[0];
    if (!cp) return;
    shownCheckpoints[cp.id] = true;
    if (P && P.checkpoints && P.checkpoints[cp.id]) return; // answered before
    video.pause();
    if (document.fullscreenElement)
      document.exitFullscreen().catch(function () {});
    var box = el("div");
    var overlay = el(
      "div",
      {
        class: "lp-checkpoint",
        role: "dialog",
        "aria-label": t("سؤال", "Question"),
      },
      box,
    );
    box.append(
      el("small", {
        style: "color:#c77dff",
        text: t("سؤال سريع", "Quick question"),
      }),
      el("h3", { style: "font-size:20px", text: cp.question }),
    );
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
          if (cp.explain)
            box.appendChild(
              el("p", { style: "margin:4px 0", text: cp.explain }),
            );
          box.appendChild(
            el(
              "div",
              {},
              el("button", {
                type: "button",
                class: "ip-btn ip-btn-primary",
                text: t("كمّل الفيديو", "Continue the video"),
                onclick: function () {
                  overlay.remove();
                  video.play();
                },
              }),
            ),
          );
          var f = {};
          f["checkpoints." + cp.id] = {
            choice: i,
            correct: i === cp.answer,
            at: Date.now(),
          };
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
    buttons.forEach(function (b) {
      box.appendChild(b);
    });
    box.appendChild(
      el("button", {
        type: "button",
        class: "ip-btn ip-btn-sm ip-btn-ghost",
        style: "color:#c1b1d1;align-self:flex-start",
        text: t("تخطّي", "Skip"),
        onclick: function () {
          overlay.remove();
          video.play();
        },
      }),
    );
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
        if (
          q.kind !== "quiz" ||
          (quiz.sourceLessonIds || []).indexOf(q.lessonId) < 0
        )
          return;
        (q.questions || []).forEach(function (question, i) {
          pool.push({ ref: q.id + ":" + i, q: question });
        });
      });
      items = shuffle(pool).slice(0, quiz.drawCount || 30);
    } else {
      items = (quiz.questions || []).map(function (question, i) {
        return { ref: quiz.id + ":" + i, q: question };
      });
    }
    if (!items.length)
      return T.toast(
        t(
          "ما فيه أسئلة في هذا الاختبار بعد.",
          "This quiz has no questions yet.",
        ),
        "error",
      );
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
      item.box = el(
        "div",
        { class: "ip-q" },
        [el("strong", { text: n + 1 + ". " + item.q.q })].concat(opts),
      );
      list.appendChild(item.box);
    });
    var result = el("div", { class: "lp-banner", hidden: true });
    var dlg = T.modal({
      title: quiz.title,
      wide: true,
      body: [
        quiz.timeLimitMin ? el("div", {}, [icon("clock"), " ", timerEl]) : null,
        result,
        list,
      ],
      onClose: function () {
        clearInterval(timer);
      },
      actions: [
        { label: t("إغلاق", "Close") },
        {
          label: t("تسليم", "Submit"),
          primary: true,
          onClick: function () {
            if (submitted) return true;
            var missing = items.filter(function (i) {
              return picks[i.ref] == null;
            }).length;
            if (
              missing &&
              !confirm(
                t(
                  "باقي " + missing + " سؤال بدون إجابة. تسلّم؟",
                  missing + " questions are unanswered. Submit anyway?",
                ),
              )
            )
              return false;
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
        if (quiz.revealAnswers && item.q.explain)
          item.box.appendChild(
            el("p", {
              class: "ip-muted",
              style: "margin:0",
              text: item.q.explain,
            }),
          );
      });
      result.hidden = false;
      T.clear(result).append(
        el("h3", {
          text:
            t("درجتك: ", "Your score: ") +
            score +
            "/" +
            items.length +
            " (" +
            Math.round((score / items.length) * 100) +
            "%)",
        }),
        el("p", {
          text: quiz.revealAnswers
            ? t("الإجابات الصحيحة بالأخضر.", "Correct answers are in green.")
            : t(
                "المدرّس خلّى الإجابات مخفية لهذا الاختبار.",
                "Your instructor kept the answers hidden for this quiz.",
              ),
        }),
      );
      dlg.box.querySelector(".ip-modal-body").scrollTop = 0;
      var submitBtn = dlg.box.querySelectorAll(".ip-modal-actions .ip-btn")[1];
      if (submitBtn) submitBtn.remove();
      var prev = (P && P.quizzes && P.quizzes[quiz.id]) || {};
      var record = {
        score: score,
        total: items.length,
        at: Date.now(),
        attempts: (prev.attempts || 0) + 1,
        answers: answers,
      };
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
      var mine = D.comments
        .filter(function (c) {
          return c.lessonId === l.id;
        })
        .sort(function (a, b) {
          return T.toDate(a.createdAt) - T.toDate(b.createdAt);
        });
      mine.forEach(function (c) {
        list.appendChild(
          el("article", { class: "ip-comment" }, [
            el("div", { class: "ip-comment-head" }, [
              el("span", { class: "ip-person" }, [
                el("span", { class: "ip-avatar", text: T.initials(c.name) }),
                c.name,
              ]),
              el("span", { class: "ip-muted", text: T.ago(c.createdAt) }),
              el("span", { class: "ip-top-spacer" }),
              user && c.uid === user.uid
                ? el(
                    "button",
                    {
                      type: "button",
                      class: "ip-icon-btn",
                      "aria-label": t("حذف", "Delete"),
                      onclick: function () {
                        db.collection("teachComments")
                          .doc(c.id)
                          .delete()
                          .then(function () {
                            D.comments = D.comments.filter(function (x) {
                              return x.id !== c.id;
                            });
                            draw();
                          })
                          .catch(T.fail);
                      },
                    },
                    icon("trash"),
                  )
                : null,
            ]),
            el("div", { class: "ip-comment-body", text: c.body }),
            c.reply
              ? el("div", { class: "ip-reply" }, [
                  el("strong", {
                    text: (c.replyName || t("المدرّس", "Instructor")) + ": ",
                  }),
                  c.reply,
                ])
              : null,
          ]),
        );
      });
      if (!mine.length)
        list.appendChild(
          el("p", {
            class: "ip-muted",
            style: "margin:0",
            text: t(
              "ما فيه أسئلة على هذا الدرس بعد.",
              "No questions on this lesson yet.",
            ),
          }),
        );
    }
    draw();
    box.append(
      el("h2", {
        style: "font-size:18px;margin-bottom:12px",
        text: t("أسئلة وتعليقات", "Questions and comments"),
      }),
      list,
    );
    if (access.enrolled) {
      var area = el("textarea", {
        class: "ip-textarea",
        maxlength: 2000,
        placeholder: t(
          "عندك سؤال عن الدرس؟ اكتبه هنا والمدرّس بيرد عليك.",
          "Have a question about this lesson? Ask here and your instructor will reply.",
        ),
      });
      var send = el("button", {
        type: "button",
        class: "ip-btn ip-btn-primary",
        text: t("إرسال", "Send"),
      });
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
        db.collection("teachComments")
          .add(data)
          .then(function (ref) {
            D.comments.push(
              Object.assign({ id: ref.id }, data, { createdAt: new Date() }),
            );
            area.value = "";
            send.disabled = false;
            draw();
          })
          .catch(function (e) {
            send.disabled = false;
            T.fail(e);
          });
      });
      box.append(
        el("div", { class: "ip-list", style: "margin-top:16px" }, [
          area,
          el("div", {}, send),
        ]),
      );
    }
    return box;
  }
})();
