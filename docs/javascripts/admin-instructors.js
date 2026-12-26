/**
 * Instructor admin (/admin/instructors/): courses, terms, instructor invites,
 * student enrollments (with the earnings they generate), payouts and
 * instructor feedback. Only the administrator (courseCommerce/ethics.adminUid)
 * can use it; firebase/firestore.rules enforces that, this page just hides
 * itself from everyone else.
 *
 * Earnings: every enrollment creates one teachEarnings entry per active
 * instructor of the course, worth paid x their share. Ethics orders get theirs
 * when approved on /admin/transfers/ (course-transfers.js); "Record Ethics
 * earnings" here fills in any approved order that has none.
 */
(function () {
  "use strict";
  var T = window.Teach;
  var el = T.el,
    icon = T.icon,
    t = T.t;
  var root = document.getElementById("ip-root");
  var fb, db, user;
  var S = {
    courses: [],
    terms: [],
    invites: [],
    instructors: [],
    payouts: [],
    earnings: [],
    feedback: [],
  };
  var tab = "courses";

  function ST() {
    return fb.firestore.FieldValue.serverTimestamp();
  }
  function docs(snap) {
    return snap.docs.map(function (d) {
      return Object.assign({ id: d.id }, d.data());
    });
  }
  function sar(halalas) {
    return el("span", { class: "ip-num", text: T.money(halalas) });
  }
  function halalas(text) {
    var n = Number(String(text).replace(/,/g, ""));
    return isFinite(n) && n >= 0 ? Math.round(n * 100) : null;
  }
  function courseName(id) {
    var c = S.courses.filter(function (x) {
      return x.id === id;
    })[0];
    return c ? (c.code ? c.code + ": " : "") + c.title : id;
  }
  function instructorName(uid) {
    var i = S.instructors.filter(function (x) {
      return x.id === uid;
    })[0];
    return i ? ((i.title ? i.title + " " : "") + i.name).trim() : uid;
  }

  T.applyTheme();
  T.ready().then(function (f) {
    fb = f;
    db = fb.firestore();
    fb.auth().onAuthStateChanged(function (u) {
      user = u;
      boot();
    });
  });

  function gate(title, text, action) {
    T.clear(root).appendChild(
      el(
        "div",
        { class: "ip-gate" },
        el("div", { class: "ip-gate-box" }, [
          el("h1", { text: title }),
          el("p", { text: text }),
          action || null,
        ]),
      ),
    );
  }
  function boot() {
    if (!user)
      return gate(
        t("إدارة المدرّسين", "Instructor admin"),
        t(
          "سجّل دخولك بحساب المسؤول.",
          "Sign in with the administrator account.",
        ),
        el("button", {
          type: "button",
          class: "ip-btn ip-btn-primary",
          text: t("تسجيل الدخول", "Sign in"),
          onclick: T.signIn,
        }),
      );
    T.clear(root).appendChild(el("div", { class: "ip-loading" }));
    db.collection("courseCommerce")
      .doc("ethics")
      .get()
      .then(function (cfg) {
        if (!cfg.exists || cfg.data().adminUid !== user.uid)
          return gate(
            t("للمسؤول فقط", "Administrator only"),
            t(
              "هذه الصفحة لمسؤول الموقع.",
              "This page is for the site administrator.",
            ),
          );
        return loadAll().then(draw);
      })
      .catch(function (e) {
        gate(t("تعذّر التحميل", "Couldn't load"), T.errorText(e));
      });
  }
  function loadAll() {
    var all = function (name) {
      return db.collection(name).get().then(docs);
    };
    return Promise.all([
      all("teachCourses"),
      all("teachTerms"),
      all("instructorInvites"),
      all("instructors"),
      all("teachPayouts"),
      all("teachEarnings"),
      all("teachFeedback"),
    ]).then(function (r) {
      S.courses = r[0];
      S.terms = T.termsFrom(r[1]);
      S.invites = r[2];
      S.instructors = r[3];
      S.payouts = r[4];
      S.earnings = r[5];
      S.feedback = r[6].sort(function (a, b) {
        return T.toDate(b.createdAt) - T.toDate(a.createdAt);
      });
    });
  }

  function draw() {
    var tabs = [
      { id: "courses", label: t("الكورسات", "Courses") },
      { id: "instructors", label: t("المدرّسين", "Instructors") },
      { id: "students", label: t("تسجيل طلاب", "Enroll students") },
      { id: "money", label: t("الأرباح والتحويلات", "Earnings & payouts") },
      { id: "terms", label: t("الترمات", "Terms") },
      {
        id: "feedback",
        label:
          t("الملاحظات", "Feedback") +
          (S.feedback.length ? " (" + S.feedback.length + ")" : ""),
      },
    ];
    var content = el("main", { class: "ip-content" });
    T.clear(root).append(
      el("header", { class: "ip-top" }, [
        el("a", { class: "ip-btn ip-btn-sm", href: "/admin/" }, [
          icon("chevron", "ip-flip"),
          t("لوحة الإدارة", "Admin"),
        ]),
        el("div", {
          class: "ip-top-title",
          text: t("إدارة المدرّسين", "Instructor admin"),
        }),
        el("div", { class: "ip-top-spacer" }),
        el("a", { class: "ip-btn ip-btn-sm", href: "/instructor/" }, [
          icon("external"),
          t("بوابة المدرّسين", "Instructor portal"),
        ]),
        el("button", {
          type: "button",
          class: "ip-icon-btn",
          style: "font-weight:700",
          text: t("EN", "ع"),
          onclick: function () {
            T.setLang(T.lang() === "ar" ? "en" : "ar");
            draw();
          },
        }),
        el(
          "button",
          {
            type: "button",
            class: "ip-icon-btn ip-round",
            "aria-label": t("تبديل المظهر", "Toggle theme"),
            title: t("تبديل المظهر", "Toggle theme"),
            onclick: function (e) {
              T.toggleTheme();
              T.clear(e.currentTarget).appendChild(
                icon(T.isLight() ? "moon" : "sun"),
              );
            },
          },
          icon(T.isLight() ? "moon" : "sun"),
        ),
      ]),
      content,
    );
    content.appendChild(
      el(
        "div",
        { class: "ip-seg", role: "group" },
        tabs.map(function (x) {
          return el("button", {
            type: "button",
            "aria-pressed": tab === x.id ? "true" : "false",
            text: x.label,
            onclick: function () {
              tab = x.id;
              draw();
            },
          });
        }),
      ),
    );
    ({
      courses: coursesTab,
      instructors: instructorsTab,
      students: studentsTab,
      money: moneyTab,
      terms: termsTab,
      feedback: feedbackTab,
    })[tab](content);
  }
  function panel(title, desc, body) {
    return el("section", { class: "ip-panel" }, [
      el(
        "div",
        { class: "ip-panel-head" },
        el("div", {}, [
          el("h2", { text: title }),
          desc ? el("p", { text: desc }) : null,
        ]),
      ),
      body,
    ]);
  }
  function table(headers, rows) {
    return el(
      "div",
      { class: "ip-table-wrap" },
      el("table", { class: "ip-table", style: "min-width:600px" }, [
        el(
          "thead",
          {},
          el(
            "tr",
            {},
            headers.map(function (h) {
              return el("th", { text: h });
            }),
          ),
        ),
        el(
          "tbody",
          {},
          rows.length
            ? rows
            : el(
                "tr",
                {},
                el("td", {
                  colspan: String(headers.length),
                  class: "ip-center ip-muted",
                  text: t("لا شيء بعد.", "Nothing yet."),
                }),
              ),
        ),
      ]),
    );
  }
  function refresh() {
    return loadAll().then(draw);
  }

  // ------------------------------------------------------------ courses --
  function coursesTab(host) {
    host.appendChild(
      panel(
        t("الكورسات", "Courses"),
        t(
          "كل كورس له مدرّسين وفصول ودروس. «ethics» يربط الكورس بطلاب الأخلاقيات اللي اعتمدت تحويلاتهم.",
          "Each course has instructors, chapters and lessons. The id “ethics” ties a course to approved Ethics buyers.",
        ),
        el("div", { class: "ip-list" }, [
          el("div", { class: "ip-ch-actions" }, [
            el(
              "button",
              {
                type: "button",
                class: "ip-btn ip-btn-primary",
                onclick: function () {
                  editCourse(null);
                },
              },
              [icon("plus"), t("كورس جديد", "New course")],
            ),
            el(
              "button",
              { type: "button", class: "ip-btn", onclick: importEthics },
              [
                icon("upload"),
                t("استيراد دروس الأخلاقيات", "Import Ethics lessons"),
              ],
            ),
          ]),
          table(
            [
              t("المعرّف", "Id"),
              t("الكورس", "Course"),
              t("المدرّسين", "Instructors"),
              t("الحالة", "Status"),
              "",
            ],
            S.courses.map(function (c) {
              var teachers = S.instructors
                .filter(function (i) {
                  return (i.courses || []).indexOf(c.id) >= 0;
                })
                .map(function (i) {
                  return instructorName(i.id);
                });
              return el("tr", {}, [
                el("td", { class: "ip-num", text: c.id }),
                el("td", {}, [
                  el("strong", {
                    text: (c.code ? c.code + ": " : "") + c.title,
                  }),
                  c.description
                    ? el("div", {
                        class: "ip-muted",
                        text: c.description.slice(0, 120),
                      })
                    : null,
                ]),
                el("td", { text: teachers.join("، ") || "—" }),
                el(
                  "td",
                  {},
                  el("span", {
                    class: "ip-chip " + (c.published ? "ip-chip-good" : ""),
                    text: c.published
                      ? t("منشور", "Published")
                      : t("مسودة", "Draft"),
                  }),
                ),
                el(
                  "td",
                  {},
                  el("div", { class: "ip-ch-actions" }, [
                    el("a", {
                      class: "ip-btn ip-btn-sm",
                      href: "/learn/?c=" + encodeURIComponent(c.id),
                      target: "_blank",
                      rel: "noopener",
                      text: t("معاينة", "Preview"),
                    }),
                    el("button", {
                      type: "button",
                      class: "ip-btn ip-btn-sm",
                      text: t("تعديل", "Edit"),
                      onclick: function () {
                        editCourse(c);
                      },
                    }),
                  ]),
                ),
              ]);
            }),
          ),
        ]),
      ),
    );
  }
  // Writes every ETHCS303 recording into teachCourses/ethics in slide order
  // (laid out by scripts/build_ethics_learn_course.py; the videos were put at
  // their teach/ keys by scripts/copy_ethics_learn_videos.py). Importing again
  // overwrites the same chapters and lessons and touches nothing else.
  function importEthics() {
    fetch("/admin/instructors/ethics-course.json", { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("ethics-course.json: " + r.status);
        return r.json();
      })
      .then(function (data) {
        var ready = data.lessons.filter(function (l) {
          return l.video;
        });
        return T.confirm(
          t("استيراد دروس الأخلاقيات؟", "Import the Ethics lessons?"),
          t(
            data.chapters.length +
              " فصل وفاصل، و" +
              ready.length +
              " درس فيديو بترتيب الشرائح. إذا استوردتها قبل تنكتب فوقها، وما يتغيّر شي ثاني.",
            data.chapters.length +
              " chapters and dividers and " +
              ready.length +
              " video lessons, in slide order. Importing again overwrites the same ones; nothing else changes.",
          ),
          t("استيراد", "Import"),
        ).then(function (ok) {
          if (!ok) return;
          var base = db.collection("teachCourses").doc(data.course);
          var writes = data.chapters
            .map(function (c) {
              return [
                base.collection("chapters").doc(c.id),
                {
                  title: c.title,
                  order: c.order,
                  kind: c.kind,
                  hidden: false,
                  description: "",
                  updatedAt: ST(),
                },
              ];
            })
            .concat(
              ready.map(function (l) {
                return [
                  base.collection("lessons").doc(l.id),
                  {
                    chapterId: l.chapterId,
                    title: l.title,
                    order: l.order,
                    hidden: false,
                    description: l.description || "",
                    video: l.video,
                    thumb: l.thumb || "",
                    updatedAt: ST(),
                  },
                ];
              }),
            );
          var chain = Promise.resolve();
          for (var i = 0; i < writes.length; i += 20) {
            (function (part) {
              chain = chain.then(function () {
                var batch = db.batch();
                part.forEach(function (w) {
                  batch.set(w[0], w[1]);
                });
                return batch.commit();
              });
            })(writes.slice(i, i + 20));
          }
          return chain.then(function () {
            T.toast(
              t(
                "تم استيراد " + ready.length + " درس. افتح /learn/?c=ethics",
                "Imported " + ready.length + " lessons. Open /learn/?c=ethics",
              ),
            );
            return refresh();
          });
        });
      })
      .catch(T.fail);
  }
  function editCourse(c) {
    var id = el("input", {
      class: "ip-input ip-num",
      value: c ? c.id : "",
      disabled: !!c,
      placeholder: "psy101",
      dir: "ltr",
      maxlength: 40,
    });
    var code = el("input", {
      class: "ip-input",
      value: c ? c.code || "" : "",
      placeholder: "PSY101",
      maxlength: 20,
    });
    var title = el("input", {
      class: "ip-input",
      value: c ? c.title : "",
      maxlength: 160,
    });
    var names = el("input", {
      class: "ip-input",
      value: c ? c.instructorNames || "" : "",
      placeholder: t("أ. فلانة", "e.g. Ms. Sara"),
      maxlength: 200,
    });
    var desc = el(
      "textarea",
      { class: "ip-textarea", maxlength: 2000 },
      c ? c.description || "" : "",
    );
    var pub = el("input", {
      type: "checkbox",
      checked: c ? !!c.published : false,
    });
    T.modal({
      title: c
        ? t("تعديل الكورس", "Edit course")
        : t("كورس جديد", "New course"),
      body: [
        el("div", { class: "ip-form-grid" }, [
          T.field(
            t(
              "المعرّف (بالإنجليزي، صغير)",
              "Id (lowercase letters, numbers, -)",
            ),
            id,
            t(
              "ما يتغيّر بعد الإنشاء. يظهر في الرابط.",
              "Can't change later. Appears in the link.",
            ),
          ),
          T.field(t("الرمز", "Code"), code),
        ]),
        T.field(t("اسم الكورس", "Course title"), title),
        T.field(
          t(
            "أسماء المدرّسين كما تظهر للطلاب",
            "Instructor names as students see them",
          ),
          names,
        ),
        T.field(t("الوصف", "Description"), desc),
        el("label", { class: "ip-choice" }, [
          el("span", { class: "ip-switch" }, [pub, el("span")]),
          t("منشور في قائمة الكورسات", "Listed in the course catalog"),
        ]),
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            var key = c ? c.id : id.value.trim().toLowerCase();
            if (!/^[a-z0-9-]{2,40}$/.test(key) || !title.value.trim()) {
              T.toast(
                t(
                  "المعرّف لازم يكون حروف إنجليزية صغيرة أو أرقام، والاسم مطلوب.",
                  "The id must be lowercase letters or numbers, and a title is required.",
                ),
                "error",
              );
              return false;
            }
            if (
              !c &&
              S.courses.some(function (x) {
                return x.id === key;
              })
            ) {
              T.toast(
                t("فيه كورس بنفس المعرّف.", "A course with this id exists."),
                "error",
              );
              return false;
            }
            var data = {
              code: code.value.trim(),
              title: title.value.trim(),
              instructorNames: names.value.trim(),
              description: desc.value.trim(),
              published: pub.checked,
              updatedAt: ST(),
            };
            if (!c) data.createdAt = ST();
            return db
              .collection("teachCourses")
              .doc(key)
              .set(data, { merge: true })
              .then(refresh);
          },
        },
      ],
    });
  }

  // -------------------------------------------------------- instructors --
  function courseChecks(selected) {
    var picks = {};
    (selected || []).forEach(function (id) {
      picks[id] = true;
    });
    var node = el(
      "div",
      { class: "ip-form-grid" },
      S.courses.map(function (c) {
        var cb = el("input", { type: "checkbox", checked: !!picks[c.id] });
        cb.addEventListener("change", function () {
          picks[c.id] = cb.checked;
        });
        return el("label", { class: "ip-choice" }, [cb, courseName(c.id)]);
      }),
    );
    return {
      node: node,
      value: function () {
        return Object.keys(picks)
          .filter(function (k) {
            return picks[k];
          })
          .sort();
      },
    };
  }
  // The administrator teaching a course themselves: creates (or extends) their
  // own instructors/{uid}, creating the course first when it doesn't exist.
  var ETHICS = {
    code: "ETHCS303",
    title: "Ethical and Social Aspects of Computing",
    instructorNames: "",
    description: "",
    published: false,
  };
  function teachMyself(courseIds) {
    var mine = S.instructors.filter(function (i) {
      return i.id === user.uid;
    })[0];
    var batch = db.batch();
    courseIds.forEach(function (id) {
      if (
        id === "ethics" &&
        !S.courses.some(function (c) {
          return c.id === "ethics";
        })
      )
        batch.set(
          db.collection("teachCourses").doc("ethics"),
          Object.assign({}, ETHICS, { createdAt: ST(), updatedAt: ST() }),
        );
    });
    var ref = db.collection("instructors").doc(user.uid);
    if (mine) {
      var courses = (mine.courses || []).slice();
      courseIds.forEach(function (id) {
        if (courses.indexOf(id) < 0) courses.push(id);
      });
      batch.update(ref, { courses: courses.sort(), active: true });
    } else {
      batch.set(ref, {
        uid: user.uid,
        email: user.email.toLowerCase(),
        name: (user.displayName || "Shoug").slice(0, 80),
        title: "أ.",
        bio: "",
        courses: courseIds.slice().sort(),
        sharePct: 100,
        active: true,
        createdAt: ST(),
        lastSeenAt: null,
      });
    }
    return batch.commit();
  }
  function myselfPanel() {
    var mine = S.instructors.filter(function (i) {
      return i.id === user.uid;
    })[0];
    var teachesEthics = mine && (mine.courses || []).indexOf("ethics") >= 0;
    var body = el("div", { class: "ip-list" }, [
      el("p", {
        class: "ip-muted",
        style: "margin:0",
        text: mine
          ? t(
              "أنت مدرّس في: " +
                (mine.courses || []).map(courseName).join("، ") +
                ". نسبتك " +
                mine.sharePct +
                "%.",
              "You teach: " +
                (mine.courses || []).map(courseName).join(", ") +
                ". Your share is " +
                mine.sharePct +
                "%.",
            )
          : t(
              "لما تضيف نفسك، تفتح لك /instructor/ بكورساتك وتبويب أرباحك (نسبتك 100%). تبقى عندك صلاحيات المسؤول كاملة.",
              "Adding yourself gives you /instructor/ with your own courses and an earnings tab (100% share). You keep full administrator access.",
            ),
      }),
      el("div", { class: "ip-add-row", style: "padding:0" }, [
        teachesEthics
          ? null
          : el(
              "button",
              {
                type: "button",
                class: "ip-btn ip-btn-primary",
                onclick: function (e) {
                  e.currentTarget.disabled = true;
                  teachMyself(["ethics"])
                    .then(function () {
                      T.toast(
                        t(
                          "تمت إضافة ETHCS303 لكورساتك. افتح /instructor/.",
                          "ETHCS303 added to your courses. Open /instructor/.",
                        ),
                      );
                      refresh();
                    })
                    .catch(function (err) {
                      e.currentTarget.disabled = false;
                      T.fail(err);
                    });
                },
              },
              [icon("plus"), t("أدرّس ETHCS303 بنفسي", "Teach ETHCS303 myself")],
            ),
        el(
          "button",
          {
            type: "button",
            class: "ip-btn",
            onclick: function () {
              var checks = courseChecks(mine ? mine.courses : []);
              T.modal({
                title: t("كورساتي", "My courses"),
                body: [checks.node],
                actions: [
                  { label: t("إلغاء", "Cancel") },
                  {
                    label: t("حفظ", "Save"),
                    primary: true,
                    onClick: function () {
                      var ids = checks.value();
                      if (!ids.length) {
                        T.toast(
                          t(
                            "اختر كورس واحد على الأقل.",
                            "Pick at least one course.",
                          ),
                          "error",
                        );
                        return false;
                      }
                      var op = mine
                        ? db
                            .collection("instructors")
                            .doc(user.uid)
                            .update({ courses: ids, active: true })
                        : teachMyself(ids);
                      return op.then(refresh);
                    },
                  },
                ],
              });
            },
          },
          t("اختيار كورساتي", "Choose my courses"),
        ),
        mine
          ? el("a", { class: "ip-btn", href: "/instructor/" }, [
              icon("external"),
              t("افتح بوابتي", "Open my portal"),
            ])
          : null,
      ]),
    ]);
    return panel(t("أنت كمدرّس", "You as an instructor"), null, body);
  }

  function instructorsTab(host) {
    host.appendChild(myselfPanel());
    var email = el("input", {
      class: "ip-input ip-num",
      type: "email",
      placeholder: "name@example.com",
      dir: "ltr",
    });
    var share = el("input", {
      class: "ip-input ip-num",
      type: "number",
      min: 0,
      max: 100,
      value: 60,
    });
    var checks = courseChecks([]);
    var form = el("form", { class: "ip-list" }, [
      el("div", { class: "ip-form-grid" }, [
        T.field(
          t("إيميل المدرّس", "Instructor email"),
          email,
          t(
            "لازم يسجّل دخول بنفس الإيميل.",
            "They must sign in with this exact email.",
          ),
        ),
        T.field(
          t("نسبته من كل اشتراك %", "Their share of each enrollment %"),
          share,
        ),
      ]),
      el("strong", { text: t("الكورسات", "Courses") }),
      S.courses.length
        ? checks.node
        : el("p", {
            class: "ip-muted",
            text: t("أنشئ كورس أولاً.", "Create a course first."),
          }),
      el(
        "div",
        {},
        el("button", {
          type: "submit",
          class: "ip-btn ip-btn-primary",
          text: t("إرسال الدعوة", "Create invitation"),
        }),
      ),
    ]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var mail = email.value.trim().toLowerCase();
      var pct = Number(share.value);
      var courses = checks.value();
      if (
        !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail) ||
        !Number.isInteger(pct) ||
        pct < 0 ||
        pct > 100 ||
        !courses.length
      )
        return T.toast(
          t(
            "تأكد من الإيميل، والنسبة رقم صحيح من 0 إلى 100، واختر كورس.",
            "Check the email, use a whole-number share from 0 to 100, and pick a course.",
          ),
          "error",
        );
      db.collection("instructorInvites")
        .doc(mail)
        .set({ courses: courses, sharePct: pct, createdAt: ST() })
        .then(function () {
          T.toast(
            t(
              "تم. أرسل له الرابط: shoug-tech.com/instructor/",
              "Done. Send them the link: shoug-tech.com/instructor/",
            ),
          );
          refresh();
        })
        .catch(T.fail);
    });
    host.appendChild(
      panel(
        t("دعوة مدرّس", "Invite an instructor"),
        t(
          "ينشئ دعوة؛ أول ما يدخل /instructor/ بنفس الإيميل يصير مدرّس بهذه الكورسات والنسبة.",
          "Creates an invitation; when they open /instructor/ with this email they become an instructor with these courses and share.",
        ),
        form,
      ),
    );

    var claimed = {};
    S.instructors.forEach(function (i) {
      claimed[i.email] = true;
    });
    var pending = S.invites.filter(function (i) {
      return !claimed[i.id];
    });
    host.appendChild(
      panel(
        t("دعوات لم تُستخدم", "Unclaimed invitations"),
        null,
        table(
          [
            t("الإيميل", "Email"),
            t("الكورسات", "Courses"),
            t("النسبة", "Share"),
            "",
          ],
          pending.map(function (i) {
            return el("tr", {}, [
              el("td", { class: "ip-num", text: i.id }),
              el("td", { text: (i.courses || []).map(courseName).join("، ") }),
              el("td", { class: "ip-num", text: i.sharePct + "%" }),
              el(
                "td",
                {},
                el("button", {
                  type: "button",
                  class: "ip-btn ip-btn-sm ip-btn-danger",
                  text: t("إلغاء", "Revoke"),
                  onclick: function () {
                    db.collection("instructorInvites")
                      .doc(i.id)
                      .delete()
                      .then(refresh)
                      .catch(T.fail);
                  },
                }),
              ),
            ]);
          }),
        ),
      ),
    );

    host.appendChild(
      panel(
        t("المدرّسين", "Instructors"),
        t(
          "إيقاف المدرّس يقفل البوابة ورفع الفيديو عنه فوراً.",
          "Pausing an instructor locks them out of the portal and uploads right away.",
        ),
        table(
          [
            t("الاسم", "Name"),
            t("الإيميل", "Email"),
            t("الكورسات", "Courses"),
            t("النسبة", "Share"),
            t("آخر دخول", "Last visit"),
            t("الحالة", "Status"),
            "",
          ],
          S.instructors.map(function (i) {
            return el("tr", {}, [
              el(
                "td",
                {},
                el("span", { class: "ip-person" }, [
                  el("span", { class: "ip-avatar", text: T.initials(i.name) }),
                  instructorName(i.id),
                ]),
              ),
              el("td", { class: "ip-num", text: i.email }),
              el("td", { text: (i.courses || []).map(courseName).join("، ") }),
              el("td", { class: "ip-num", text: i.sharePct + "%" }),
              el("td", { text: i.lastSeenAt ? T.ago(i.lastSeenAt) : "—" }),
              el(
                "td",
                {},
                el("span", {
                  class:
                    "ip-chip " + (i.active ? "ip-chip-good" : "ip-chip-bad"),
                  text: i.active ? t("نشط", "Active") : t("موقوف", "Paused"),
                }),
              ),
              el(
                "td",
                {},
                el("div", { class: "ip-ch-actions" }, [
                  el("button", {
                    type: "button",
                    class: "ip-btn ip-btn-sm",
                    text: t("تعديل", "Edit"),
                    onclick: function () {
                      editInstructor(i);
                    },
                  }),
                  el("button", {
                    type: "button",
                    class:
                      "ip-btn ip-btn-sm " + (i.active ? "ip-btn-danger" : ""),
                    text: i.active
                      ? t("إيقاف", "Pause")
                      : t("تفعيل", "Activate"),
                    onclick: function () {
                      db.collection("instructors")
                        .doc(i.id)
                        .update({ active: !i.active })
                        .then(refresh)
                        .catch(T.fail);
                    },
                  }),
                ]),
              ),
            ]);
          }),
        ),
      ),
    );
  }
  function editInstructor(i) {
    var share = el("input", {
      class: "ip-input ip-num",
      type: "number",
      min: 0,
      max: 100,
      value: i.sharePct,
    });
    var checks = courseChecks(i.courses);
    T.modal({
      title: instructorName(i.id),
      body: [
        T.field(
          t("النسبة %", "Share %"),
          share,
          t(
            "تنطبق على الاشتراكات الجديدة فقط؛ الأرباح المسجّلة ما تتغيّر.",
            "Applies to new enrollments only; recorded earnings don't change.",
          ),
        ),
        el("strong", { text: t("الكورسات", "Courses") }),
        checks.node,
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            var pct = Number(share.value);
            if (!Number.isInteger(pct) || pct < 0 || pct > 100) {
              T.toast(
                t(
                  "النسبة رقم صحيح من 0 إلى 100.",
                  "The share must be a whole number from 0 to 100.",
                ),
                "error",
              );
              return false;
            }
            var data = { sharePct: pct, courses: checks.value() };
            var batch = db.batch();
            batch.update(db.collection("instructors").doc(i.id), data);
            if (
              S.invites.some(function (x) {
                return x.id === i.email;
              })
            )
              batch.update(
                db.collection("instructorInvites").doc(i.email),
                data,
              );
            return batch.commit().then(refresh);
          },
        },
      ],
    });
  }

  // ----------------------------------------------------------- students --
  function earningsFor(
    course,
    studentName,
    paid,
    coupon,
    couponPct,
    kind,
    source,
    purchasedAt,
    idBase,
  ) {
    var teachers = S.instructors.filter(function (i) {
      return i.active && (i.courses || []).indexOf(course) >= 0;
    });
    return teachers.map(function (i) {
      return {
        id: idBase + "__" + i.id,
        data: {
          instructorUid: i.id,
          course: course,
          studentName: studentName.slice(0, 120),
          paid: paid,
          coupon: coupon,
          couponPct: couponPct,
          sharePct: i.sharePct,
          amount: Math.round((paid * i.sharePct) / 100),
          kind: kind,
          source: source,
          purchasedAt: purchasedAt,
          createdAt: ST(),
        },
      };
    });
  }
  // Free Ethics access: the student claims it on /learn/ethics/ with the same
  // email, which writes an approved order marked granted (firestore.rules).
  var GRANT_LINK = "https://shoug-tech.com/learn/ethics/";
  function ethicsGrantsPanel(host) {
    var email = el("input", {
      class: "ip-input ip-num",
      type: "email",
      dir: "ltr",
      placeholder: "student@example.com",
      required: true,
    });
    var name = el("input", {
      class: "ip-input",
      maxlength: 120,
      placeholder: t("اختياري", "optional"),
    });
    var note = el("input", {
      class: "ip-input",
      maxlength: 300,
      placeholder: t(
        "مثلاً: منحة، مساعد، تجربة",
        "e.g. scholarship, helper, trial",
      ),
    });
    var form = el("form", { class: "ip-list" }, [
      el("div", { class: "ip-form-grid" }, [
        T.field(
          t("الإيميل", "Email"),
          email,
          t(
            "نفس الإيميل اللي يسجّل فيه دخول",
            "the exact email they sign in with",
          ),
        ),
        T.field(t("الاسم", "Name"), name),
        T.field(t("ملاحظة", "Note"), note),
      ]),
      el("div", { style: "display:flex;gap:8px;flex-wrap:wrap" }, [
        el("button", {
          type: "submit",
          class: "ip-btn ip-btn-primary",
          text: t("إعطاء صلاحية", "Grant access"),
        }),
        el("button", {
          type: "button",
          class: "ip-btn",
          text: t("نسخ رابط التفعيل", "Copy claim link"),
          onclick: function () {
            navigator.clipboard.writeText(GRANT_LINK).then(
              function () {
                T.toast(t("تم النسخ", "Copied"));
              },
              function () {
                T.toast(GRANT_LINK);
              },
            );
          },
        }),
      ]),
    ]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var mail = email.value.trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail))
        return T.toast(t("اكتب إيميل صحيح.", "Enter a valid email."), "error");
      var ref = db.collection("ethicsGrants").doc(mail);
      ref
        .get()
        .then(function (snap) {
          if (snap.exists)
            throw new Error(
              t(
                "هذا الإيميل عنده صلاحية من قبل.",
                "This email already has a grant.",
              ),
            );
          return ref.set({
            email: mail,
            name: name.value.trim(),
            note: note.value.trim(),
            grantedBy: user.uid,
            createdAt: ST(),
            claimedBy: "",
            claimedAt: null,
          });
        })
        .then(function () {
          T.toast(
            t(
              "تم. أرسل له الرابط " + GRANT_LINK + " ويدخل بنفس الإيميل.",
              "Done. Send them " +
                GRANT_LINK +
                " and they sign in with this email.",
            ),
          );
          form.reset();
          draw();
        })
        .catch(T.fail);
    });
    var list = el("div", { class: "ip-loading" });
    host.appendChild(
      panel(
        t("صلاحية مجانية لكورس الأخلاقيات", "Free ETHCS303 access"),
        t(
          "بدون إثبات دفع. الطالب يفتح " +
            GRANT_LINK +
            " ويدخل بنفس الإيميل (لازم يكون موثّق)، والكورس يفتح له على طول. ما تنحسب أرباح للمدرّسين.",
          "No proof of payment needed. The student opens " +
            GRANT_LINK +
            " and signs in with this email (it must be verified); the course opens right away. No instructor earnings are recorded.",
        ),
        el("div", { class: "ip-list" }, [form, list]),
      ),
    );
    db.collection("ethicsGrants")
      .get()
      .then(docs)
      .then(function (grants) {
        grants.sort(function (a, b) {
          return T.toDate(b.createdAt) - T.toDate(a.createdAt);
        });
        list.replaceWith(
          table(
            [
              t("الإيميل", "Email"),
              t("الاسم", "Name"),
              t("ملاحظة", "Note"),
              t("الحالة", "Status"),
              "",
            ],
            grants.map(function (g) {
              return el("tr", {}, [
                el("td", { class: "ip-num", dir: "ltr", text: g.email }),
                el("td", { text: g.name || "—" }),
                el("td", { text: g.note || "—" }),
                el(
                  "td",
                  {},
                  el("span", {
                    class: "ip-chip " + (g.claimedBy ? "ip-chip-good" : ""),
                    text: g.claimedBy
                      ? t("مفعّل", "Active") +
                        (g.claimedAt ? " · " + T.day(g.claimedAt) : "")
                      : t("بانتظار الدخول", "Not claimed yet"),
                  }),
                ),
                el(
                  "td",
                  {},
                  el("button", {
                    type: "button",
                    class: "ip-btn ip-btn-sm ip-btn-danger",
                    text: t("سحب", "Revoke"),
                    onclick: function () {
                      T.confirm(
                        t(
                          "سحب الصلاحية من " + g.email + "؟",
                          "Revoke access for " + g.email + "?",
                        ),
                        g.claimedBy
                          ? t(
                              "يتقفل الكورس عليه فوراً.",
                              "The course locks for them right away.",
                            )
                          : t(
                              "ما راح يقدر يفعّلها.",
                              "They won't be able to claim it.",
                            ),
                      )
                        .then(function (ok) {
                          if (!ok) return;
                          var batch = db.batch();
                          if (g.claimedBy)
                            batch.update(
                              db.collection("courseTransfers").doc(g.claimedBy),
                              {
                                status: "rejected",
                                reviewedAt: ST(),
                                reviewedBy: user.uid,
                                reviewNote:
                                  "Free access revoked by the administrator.",
                              },
                            );
                          batch.delete(db.collection("ethicsGrants").doc(g.id));
                          return batch.commit().then(function () {
                            T.toast(t("تم السحب.", "Revoked."));
                            draw();
                          });
                        })
                        .catch(T.fail);
                    },
                  }),
                ),
              ]);
            }),
          ),
        );
      })
      .catch(function (e) {
        list.replaceWith(el("p", { class: "ip-bad", text: T.errorText(e) }));
      });
  }

  function studentsTab(host) {
    ethicsGrantsPanel(host);
    var others = S.courses.filter(function (c) {
      return c.id !== "ethics";
    });
    var course = el(
      "select",
      { class: "ip-select" },
      others.map(function (c) {
        return el("option", { value: c.id, text: courseName(c.id) });
      }),
    );
    var email = el("input", {
      class: "ip-input ip-num",
      type: "email",
      dir: "ltr",
      placeholder: "student@example.com",
    });
    var name = el("input", { class: "ip-input", maxlength: 120 });
    var paid = el("input", {
      class: "ip-input ip-num",
      inputmode: "decimal",
      placeholder: "434.00",
    });
    var coupon = el("input", {
      class: "ip-input",
      maxlength: 40,
      placeholder: t("اختياري", "optional"),
    });
    var couponPct = el("input", {
      class: "ip-input ip-num",
      type: "number",
      min: 0,
      max: 100,
      value: 0,
    });
    var kind = el("select", { class: "ip-select" }, [
      el("option", { value: "new", text: t("جديد", "New") }),
      el("option", { value: "returning", text: t("عائد", "Returning") }),
    ]);
    var form = el("form", { class: "ip-list" }, [
      el("div", { class: "ip-form-grid" }, [
        T.field(t("الكورس", "Course"), course),
        T.field(t("إيميل الطالب", "Student email"), email),
        T.field(t("اسم الطالب", "Student name"), name),
      ]),
      el("div", { class: "ip-form-grid" }, [
        T.field(
          t("المبلغ المدفوع (ر.س)", "Amount paid (SAR)"),
          paid,
          t("بعد الخصم", "after any discount"),
        ),
        T.field(t("الكوبون", "Coupon"), coupon),
        T.field(t("نسبة الكوبون %", "Coupon %"), couponPct),
        T.field(t("النوع", "Type"), kind),
      ]),
      el(
        "div",
        {},
        el("button", {
          type: "submit",
          class: "ip-btn ip-btn-primary",
          text: t("تسجيل وإضافة الأرباح", "Enroll and record earnings"),
        }),
      ),
    ]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var mail = email.value.trim().toLowerCase();
      var amount = halalas(paid.value);
      if (
        !course.value ||
        !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail) ||
        !name.value.trim() ||
        amount == null
      )
        return T.toast(
          t(
            "الكورس والإيميل والاسم والمبلغ مطلوبة.",
            "Course, email, name and amount are required.",
          ),
          "error",
        );
      var inviteId = course.value + "__" + mail;
      var batch = db.batch();
      batch.set(db.collection("teachEnrollInvites").doc(inviteId), {
        course: course.value,
        email: mail,
        name: name.value.trim(),
        createdAt: ST(),
      });
      var entries = earningsFor(
        course.value,
        name.value.trim(),
        amount,
        coupon.value.trim(),
        Number(couponPct.value) || 0,
        kind.value,
        "manual",
        fb.firestore.Timestamp.now(),
        "manual__" + T.id(),
      );
      entries.forEach(function (x) {
        batch.set(db.collection("teachEarnings").doc(x.id), x.data);
      });
      batch
        .commit()
        .then(function () {
          T.toast(
            t(
              "تم التسجيل. يفتح الكورس للطالب أول ما يدخل /learn/?c=" +
                course.value +
                " بنفس الإيميل.",
              "Enrolled. The course opens when they visit /learn/?c=" +
                course.value +
                " with this email.",
            ) +
              (entries.length
                ? ""
                : t(
                    " (ما فيه مدرّسين نشطين، ما انسجلت أرباح)",
                    " (no active instructors, so no earnings were recorded)",
                  )),
          );
          form.reset();
          refresh();
        })
        .catch(T.fail);
    });
    host.appendChild(
      panel(
        t("تسجيل طالب", "Enroll a student"),
        t(
          "للكورسات غير الأخلاقيات. طلاب الأخلاقيات يتسجلون تلقائياً لما تعتمد تحويلهم.",
          "For courses other than Ethics. Ethics buyers are enrolled automatically when their transfer is approved.",
        ),
        others.length
          ? form
          : el("p", {
              class: "ip-muted",
              text: t("أنشئ كورس أولاً.", "Create a course first."),
            }),
      ),
    );

    var list = el("div", { class: "ip-loading" });
    host.appendChild(panel(t("المسجّلين", "Enrolled"), null, list));
    Promise.all([
      db.collection("teachEnrollments").get().then(docs),
      db.collection("teachEnrollInvites").get().then(docs),
    ])
      .then(function (r) {
        var claimed = {};
        r[0].forEach(function (x) {
          claimed[x.course + "__" + x.email] = x;
        });
        var rows = r[1].map(function (inv) {
          var en = claimed[inv.id];
          return el("tr", {}, [
            el("td", { text: inv.name || (en && en.name) || "—" }),
            el("td", { class: "ip-num", text: inv.email }),
            el("td", { text: courseName(inv.course) }),
            el(
              "td",
              {},
              el("span", {
                class:
                  "ip-chip " +
                  (en ? (en.active ? "ip-chip-good" : "ip-chip-bad") : ""),
                text: en
                  ? en.active
                    ? t("مفعّل", "Active")
                    : t("موقوف", "Paused")
                  : t("بانتظار الدخول", "Not signed in yet"),
              }),
            ),
            el(
              "td",
              {},
              en
                ? el("button", {
                    type: "button",
                    class: "ip-btn ip-btn-sm",
                    text: en.active
                      ? t("إيقاف", "Pause")
                      : t("تفعيل", "Activate"),
                    onclick: function () {
                      db.collection("teachEnrollments")
                        .doc(en.id)
                        .update({ active: !en.active })
                        .then(refresh)
                        .catch(T.fail);
                    },
                  })
                : el("button", {
                    type: "button",
                    class: "ip-btn ip-btn-sm ip-btn-danger",
                    text: t("إلغاء", "Revoke"),
                    onclick: function () {
                      db.collection("teachEnrollInvites")
                        .doc(inv.id)
                        .delete()
                        .then(refresh)
                        .catch(T.fail);
                    },
                  }),
            ),
          ]);
        });
        list.replaceWith(
          table(
            [
              t("الطالب", "Student"),
              t("الإيميل", "Email"),
              t("الكورس", "Course"),
              t("الحالة", "Status"),
              "",
            ],
            rows,
          ),
        );
      })
      .catch(function (e) {
        list.replaceWith(el("p", { class: "ip-bad", text: T.errorText(e) }));
      });
  }

  // -------------------------------------------------------------- money --
  function moneyTab(host) {
    var rows = S.instructors.map(function (i) {
      var earned = S.earnings
        .filter(function (e) {
          return e.instructorUid === i.id;
        })
        .reduce(function (s, e) {
          return s + (e.amount || 0);
        }, 0);
      var paid = S.payouts
        .filter(function (p) {
          return p.instructorUid === i.id;
        })
        .reduce(function (s, p) {
          return s + (p.amount || 0);
        }, 0);
      return el("tr", {}, [
        el("td", { text: instructorName(i.id) }),
        el("td", {}, sar(earned)),
        el("td", {}, sar(paid)),
        el(
          "td",
          {},
          el(
            "strong",
            { class: earned - paid > 0 ? "ip-good" : "" },
            sar(Math.max(0, earned - paid)),
          ),
        ),
        el(
          "td",
          {},
          el("div", { class: "ip-ch-actions" }, [
            el("button", {
              type: "button",
              class: "ip-btn ip-btn-sm",
              text: t("بيانات التحويل", "Bank details"),
              onclick: function () {
                showBank(i);
              },
            }),
            el("button", {
              type: "button",
              class: "ip-btn ip-btn-sm ip-btn-primary",
              text: t("سجّل تحويل", "Record payout"),
              onclick: function () {
                recordPayout(i, Math.max(0, earned - paid));
              },
            }),
          ]),
        ),
      ]);
    });
    host.appendChild(
      panel(
        t("المستحقات", "Balances"),
        null,
        table(
          [
            t("المدرّس", "Instructor"),
            t("الأرباح", "Earned"),
            t("المحوّل", "Paid"),
            t("المستحق", "Owed"),
            "",
          ],
          rows,
        ),
      ),
    );
    var backfill = el(
      "button",
      {
        type: "button",
        class: "ip-btn",
        onclick: function () {
          backfillEthics(backfill);
        },
      },
      [
        icon("wallet"),
        t("سجّل أرباح الأخلاقيات الناقصة", "Record missing Ethics earnings"),
      ],
    );
    host.appendChild(
      panel(
        t("أرباح الأخلاقيات", "Ethics earnings"),
        t(
          "التحويلات المعتمدة تسجّل أرباح مدرّسي «ethics» تلقائياً. هذا الزر يضيف أي اشتراك معتمد ما انسجل له (مثلاً قبل إضافة المدرّس).",
          "Approved transfers record earnings for “ethics” instructors automatically. This adds any approved order that has none (for example from before the instructor joined).",
        ),
        backfill,
      ),
    );
    var recent = S.earnings
      .slice()
      .sort(function (a, b) {
        return T.toDate(b.createdAt) - T.toDate(a.createdAt);
      })
      .slice(0, 50);
    host.appendChild(
      panel(
        t("آخر الأرباح المسجّلة", "Latest earnings"),
        null,
        table(
          [
            t("التاريخ", "Date"),
            t("المدرّس", "Instructor"),
            t("الطالب", "Student"),
            t("الكورس", "Course"),
            t("المدفوع", "Paid"),
            t("الحصة", "Share"),
            "",
          ],
          recent.map(function (e) {
            return el("tr", {}, [
              el("td", {
                class: "ip-num",
                text: T.day(e.purchasedAt || e.createdAt),
              }),
              el("td", { text: instructorName(e.instructorUid) }),
              el("td", { text: e.studentName }),
              el("td", { text: courseName(e.course) }),
              el("td", {}, sar(e.paid)),
              el("td", {}, [
                sar(e.amount),
                el("small", {
                  class: "ip-muted",
                  text: " (" + e.sharePct + "%)",
                }),
              ]),
              el(
                "td",
                {},
                el(
                  "button",
                  {
                    type: "button",
                    class: "ip-icon-btn",
                    "aria-label": t("حذف", "Delete"),
                    onclick: function () {
                      T.confirm(
                        t("حذف هذا القيد؟", "Delete this entry?"),
                        t(
                          "يختفي من أرباح المدرّس.",
                          "It disappears from the instructor's earnings.",
                        ),
                        t("حذف", "Delete"),
                      ).then(function (ok) {
                        if (ok)
                          db.collection("teachEarnings")
                            .doc(e.id)
                            .delete()
                            .then(refresh)
                            .catch(T.fail);
                      });
                    },
                  },
                  icon("trash"),
                ),
              ),
            ]);
          }),
        ),
      ),
    );
  }
  function showBank(i) {
    db.collection("instructors")
      .doc(i.id)
      .collection("private")
      .doc("payout")
      .get()
      .then(function (snap) {
        var p = snap.exists ? snap.data() : null;
        T.modal({
          title: instructorName(i.id),
          body: p
            ? el("div", { class: "ip-list" }, [
                el("div", {
                  text:
                    t("المستفيد: ", "Beneficiary: ") + (p.beneficiary || "—"),
                }),
                el("div", {
                  text: t("البنك: ", "Bank: ") + (p.bankName || "—"),
                }),
                el("div", {}, [
                  "IBAN: ",
                  el("span", { class: "ip-num", text: p.iban || "—" }),
                ]),
              ])
            : el("p", {
                text: t(
                  "ما أضاف بيانات تحويل بعد.",
                  "They haven't added bank details yet.",
                ),
              }),
          actions: [{ label: t("إغلاق", "Close") }],
        });
      })
      .catch(T.fail);
  }
  function recordPayout(i, owed) {
    var amount = el("input", {
      class: "ip-input ip-num",
      inputmode: "decimal",
      value: (owed / 100).toFixed(2),
    });
    var date = el("input", {
      class: "ip-input",
      type: "date",
      value: new Date().toISOString().slice(0, 10),
    });
    var note = el("input", {
      class: "ip-input",
      maxlength: 200,
      placeholder: t(
        "مثلاً: تحويل بنكي لأرباح نوفمبر",
        "e.g. bank transfer for November",
      ),
    });
    T.modal({
      title: t("تحويل لـ ", "Payout to ") + instructorName(i.id),
      body: [
        el("div", { class: "ip-form-grid" }, [
          T.field(t("المبلغ (ر.س)", "Amount (SAR)"), amount),
          T.field(t("التاريخ", "Date"), date),
        ]),
        T.field(t("ملاحظة", "Note"), note),
        el("p", {
          class: "ip-muted",
          text: t(
            "سجّل التحويل بعد ما تحوّل فعلياً من البنك.",
            "Record it after you have actually sent the money.",
          ),
        }),
      ],
      actions: [
        { label: t("إلغاء", "Cancel") },
        {
          label: t("حفظ", "Save"),
          primary: true,
          onClick: function () {
            var value = halalas(amount.value);
            if (!value) {
              T.toast(t("اكتب مبلغ صحيح.", "Enter a valid amount."), "error");
              return false;
            }
            return db
              .collection("teachPayouts")
              .add({
                instructorUid: i.id,
                amount: value,
                note: note.value.trim(),
                paidAt: fb.firestore.Timestamp.fromDate(
                  new Date(date.value + "T12:00:00"),
                ),
                createdAt: ST(),
              })
              .then(refresh);
          },
        },
      ],
    });
  }
  // Pages through approved Ethics orders (the rules allow 10 at a time).
  function backfillEthics(btn) {
    var teachers = S.instructors.filter(function (i) {
      return i.active && (i.courses || []).indexOf("ethics") >= 0;
    });
    if (!teachers.length)
      return T.toast(
        t(
          "ما فيه مدرّس نشط على كورس ethics.",
          "No active instructor teaches the “ethics” course.",
        ),
        "error",
      );
    btn.disabled = true;
    var have = {};
    S.earnings.forEach(function (e) {
      have[e.id] = true;
    });
    var added = 0;
    function page(after) {
      var q = db
        .collection("courseTransfers")
        .where("status", "==", "approved")
        .orderBy(fb.firestore.FieldPath.documentId())
        .limit(10);
      if (after) q = q.startAfter(after);
      return q.get().then(function (snap) {
        var batch = db.batch(),
          n = 0;
        snap.docs.forEach(function (d) {
          var o = d.data();
          if (o.granted) return;
          earningsFor(
            "ethics",
            o.fullName || o.email,
            o.amount,
            "",
            0,
            "new",
            "order",
            o.reviewedAt || o.submittedAt,
            "order__" + d.id,
          ).forEach(function (x) {
            if (have[x.id]) return;
            batch.set(db.collection("teachEarnings").doc(x.id), x.data);
            n++;
          });
        });
        added += n;
        var done = n ? batch.commit() : Promise.resolve();
        return done.then(function () {
          if (snap.docs.length === 10) return page(snap.docs[9].id);
        });
      });
    }
    page(null)
      .then(function () {
        T.toast(
          t("تمت إضافة " + added + " قيد.", "Added " + added + " entries."),
        );
        refresh();
      })
      .catch(function (e) {
        btn.disabled = false;
        T.fail(e);
      });
  }

  // -------------------------------------------------------------- terms --
  function termsTab(host) {
    var name = el("input", {
      class: "ip-input",
      placeholder: "B9",
      maxlength: 40,
    });
    var start = el("input", { class: "ip-input", type: "date" });
    var form = el("form", { class: "ip-form-grid" }, [
      T.field(t("اسم الترم", "Term name"), name),
      T.field(t("يبدأ", "Starts"), start),
      el(
        "div",
        { style: "align-self:end" },
        el("button", {
          type: "submit",
          class: "ip-btn ip-btn-primary",
          text: t("إضافة", "Add"),
        }),
      ),
    ]);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!name.value.trim() || !start.value)
        return T.toast(
          t("الاسم والتاريخ مطلوبة.", "Name and date are required."),
          "error",
        );
      db.collection("teachTerms")
        .add({
          name: name.value.trim(),
          start: fb.firestore.Timestamp.fromDate(
            new Date(start.value + "T00:00:00+03:00"),
          ),
        })
        .then(refresh)
        .catch(T.fail);
    });
    host.appendChild(
      panel(
        t("الترمات", "Terms"),
        t(
          "كل ترم يستمر لين يبدأ اللي بعده. الأرقام في البوابة تنحسب لكل ترم.",
          "Each term runs until the next one starts. Portal numbers are per term.",
        ),
        el("div", { class: "ip-list" }, [
          form,
          table(
            [t("الترم", "Term"), t("من", "From"), t("إلى", "To"), ""],
            S.terms
              .slice()
              .reverse()
              .map(function (x) {
                return el("tr", {}, [
                  el("td", { text: x.name }),
                  el("td", { class: "ip-num", text: T.day(x.start) }),
                  el("td", {
                    class: "ip-num",
                    text:
                      x.end.getFullYear() > 9000
                        ? t("مستمر", "ongoing")
                        : T.day(x.end),
                  }),
                  el(
                    "td",
                    {},
                    el(
                      "button",
                      {
                        type: "button",
                        class: "ip-icon-btn",
                        "aria-label": t("حذف", "Delete"),
                        onclick: function () {
                          db.collection("teachTerms")
                            .doc(x.id)
                            .delete()
                            .then(refresh)
                            .catch(T.fail);
                        },
                      },
                      icon("trash"),
                    ),
                  ),
                ]);
              }),
          ),
        ]),
      ),
    );
  }

  // ----------------------------------------------------------- feedback --
  function feedbackTab(host) {
    host.appendChild(
      panel(
        t("ملاحظات المدرّسين", "Instructor feedback"),
        null,
        S.feedback.length
          ? el(
              "div",
              { class: "ip-list" },
              S.feedback.map(function (f) {
                return el("article", { class: "ip-comment" }, [
                  el("div", { class: "ip-comment-head" }, [
                    el("strong", { text: f.name || instructorName(f.uid) }),
                    el("span", {
                      class: "ip-muted",
                      text: (f.page || "") + " · " + T.ago(f.createdAt),
                    }),
                    el("span", { class: "ip-top-spacer" }),
                    el(
                      "button",
                      {
                        type: "button",
                        class: "ip-icon-btn",
                        "aria-label": t("حذف", "Delete"),
                        onclick: function () {
                          db.collection("teachFeedback")
                            .doc(f.id)
                            .delete()
                            .then(refresh)
                            .catch(T.fail);
                        },
                      },
                      icon("trash"),
                    ),
                  ]),
                  el("div", { class: "ip-comment-body", text: f.body }),
                ]);
              }),
            )
          : el("div", {
              class: "ip-empty",
              text: t("ما فيه ملاحظات.", "No feedback."),
            }),
      ),
    );
  }
})();
