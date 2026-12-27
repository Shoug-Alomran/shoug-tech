/**
 * Friends page, social tabs (/community/friends/): plugs into friends.js
 * through window.ShougFriendsExtra and uses friends-widget.js
 * (window.ShougFriendsCore) for Firestore, notifications and dialogs.
 *
 *   Activity     friends studying now, shared focus sessions, the opt-in
 *                progress feed with high-fives, and what you share
 *   Duels        the same mock-exam questions for two friends, scores compared
 *   Asks         questions about a page, slide or mock-exam question
 *   Folders      shared bookmark folders
 *   Leaderboard  friends ranked by pages finished this week (or all time)
 * And on each friend's page: encouragement, a duel challenge, a question.
 */
(function () {
  "use strict";

  var BANKS = "/academics/mock-exam/banks/";
  var KUDOS = [
    ["🍀", "Good luck!", "بالتوفيق!"],
    ["✋", "High-five!", "كفّك!"],
    ["💪", "You've got this!", "قدها وقدود!"],
    ["☕", "Study break together?", "نأخذ استراحة مذاكرة؟"],
  ];
  var TABS = ["activity", "duels", "asks", "folders", "leaderboard"];

  var S = {
    loaded: {},
    loading: {},
    presence: [],
    feed: [],
    prefs: null,
    duels: [],
    asks: [],
    folders: [],
    banks: null,
    bankCache: {},
    openDuel: null,
    playing: null, // { duel, questions, picks }
    openAsk: null,
    openFolder: null,
    board: "week",
    duelWith: "",
  };

  function C() {
    return window.ShougFriendsCore;
  }
  function F() {
    return window.ShougFriends;
  }
  function L(en, ar) {
    return C() ? C().L(en, ar) : en;
  }
  function esc(s) {
    return C().esc(s);
  }
  function me() {
    var u = F() && F().me();
    return u ? u.uid : "";
  }
  function friendsList() {
    return (F() && F().state.friends) || [];
  }
  function friendProfile(uid) {
    if (uid === me()) return F().myProfile();
    var f = friendsList().filter(function (x) {
      return x.uid === uid;
    })[0];
    return f ? f.profile : null;
  }
  function who(uid) {
    var p = friendProfile(uid);
    return p ? C().nameOf(p) : L("Former friend", "صديق سابق");
  }
  function ms(t) {
    return t && t.toMillis ? t.toMillis() : typeof t === "number" ? t : 0;
  }
  function ago(t) {
    var s = Math.max(0, (Date.now() - ms(t)) / 1000);
    if (s < 60) return L("just now", "الآن");
    if (s < 3600) return Math.floor(s / 60) + L(" min ago", " د");
    if (s < 86400) return Math.floor(s / 3600) + L(" h ago", " س");
    return Math.floor(s / 86400) + L(" d ago", " ي");
  }
  function badge(n) {
    return n ? ' <span class="fr-badge">' + n + "</span>" : "";
  }
  function rerender() {
    if (F()) F().render();
  }
  function act(name, attrs, label, cls) {
    var a = "";
    Object.keys(attrs || {}).forEach(function (k) {
      a += " data-" + k + '="' + esc(attrs[k]) + '"';
    });
    return '<button type="button" class="fr-btn ' + (cls || "") + '" data-sact="' + name + '"' + a + ">" + label + "</button>";
  }
  function sec(title, body, extra) {
    return '<section class="fr-sec"><h3>' + title + (extra ? " <small>" + extra + "</small>" : "") + "</h3>" + body + "</section>";
  }
  function empty(text) {
    return '<div class="fr-empty small">' + text + "</div>";
  }
  function fail(e) {
    if (F()) F().fail(e);
    else console.warn(e);
  }

  /** Loads a part once (or again when `force`), then re-renders. */
  function need(part, loader, force) {
    if (S.loading[part] || (S.loaded[part] && !force)) return;
    S.loading[part] = true;
    C()
      .ready()
      .then(function (ctx) {
        return loader(ctx);
      })
      .then(
        function () {
          S.loaded[part] = Date.now();
        },
        function (e) {
          console.warn("[friends] " + part, e);
          S.loaded[part] = Date.now();
        },
      )
      .then(function () {
        S.loading[part] = false;
        rerender();
      });
  }

  // ── Loading ─────────────────────────────────────────────────────────────
  function loadActivity(ctx) {
    var db = ctx.db;
    return Promise.all([
      C().friendsPresence().then(function (p) {
        S.presence = p;
      }),
      C().prefs().then(function (p) {
        S.prefs = p;
      }),
      C().friends().then(function (list) {
        return Promise.all(
        list.map(function (f) {
          return db
            .collection("feed")
            .doc(f.uid)
            .collection("items")
            .orderBy("at", "desc")
            .limit(8)
            .get()
            .then(
              function (snap) {
                return snap.docs.map(function (d) {
                  return Object.assign({ id: d.id, uid: f.uid }, d.data());
                });
              },
              function () {
                return [];
              },
            );
        }),
      );
      }).then(function (lists) {
        S.feed = [].concat.apply([], lists).sort(function (a, b) {
          return ms(b.at) - ms(a.at);
        });
      }),
    ]);
  }

  function loadDuels(ctx) {
    var col = ctx.db.collection("duels");
    return Promise.all([
      col.where("fromUid", "==", ctx.user.uid).get(),
      col.where("toUid", "==", ctx.user.uid).get(),
    ]).then(function (r) {
      S.duels = r[0].docs.concat(r[1].docs).map(function (d) {
        return Object.assign({ id: d.id }, d.data());
      });
      S.duels.sort(function (a, b) {
        return ms(b.updatedAt) - ms(a.updatedAt);
      });
    });
  }

  function loadAsks(ctx) {
    var col = ctx.db.collection("asks");
    return Promise.all([
      col.where("fromUid", "==", ctx.user.uid).get(),
      col.where("toUid", "==", ctx.user.uid).get(),
    ]).then(function (r) {
      S.asks = r[0].docs.concat(r[1].docs).map(function (d) {
        return Object.assign({ id: d.id }, d.data());
      });
      S.asks.sort(function (a, b) {
        return ms(b.updatedAt) - ms(a.updatedAt);
      });
    });
  }

  function loadFolders() {
    return C()
      .myFolders()
      .then(function (f) {
        S.folders = f;
      });
  }

  function loadBanks() {
    if (S.banks) return Promise.resolve(S.banks);
    return fetch(BANKS + "index.json")
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        S.banks = (j.courses || []).filter(function (c) {
          return /^[a-z]{2,6}\d{3}$/.test(c.course) && ((c.types || {}).mcq || 0) + ((c.types || {}).tf || 0) >= 10;
        });
        return S.banks;
      });
  }

  function bank(course) {
    if (S.bankCache[course]) return Promise.resolve(S.bankCache[course]);
    return fetch(BANKS + course + ".json")
      .then(function (r) {
        return r.json();
      })
      .then(function (b) {
        var byId = {};
        (b.questions || []).forEach(function (q) {
          byId[q.id] = q;
        });
        b.byId = byId;
        S.bankCache[course] = b;
        return b;
      });
  }

  function duelable(q) {
    return (
      (q.t === "mcq" || q.t === "tf") &&
      Array.isArray(q.o) &&
      q.o.length >= 2 &&
      typeof q.a === "number" &&
      !/<img|below|following (figure|diagram|table)|shown|figure/i.test(q.q || "")
    );
  }

  // ── Badges ──────────────────────────────────────────────────────────────
  function myTurnDuels() {
    var uid = me();
    return S.duels.filter(function (d) {
      return !(d.results || {})[uid];
    });
  }
  function askWaiting(a) {
    var last = a.replies && a.replies.length ? a.replies[a.replies.length - 1].uid : a.fromUid;
    return last !== me();
  }

  // ── Activity ───────────────────────────────────────────────────────────
  function activityHtml() {
    need("activity", loadActivity);
    var out = "";
    var mine = C().focusState();

    // Studying now and focus sessions
    var rows = S.presence
      .map(function (s) {
        var p = s.p;
        var line = s.studying
          ? L("Studying ", "يذاكر ") + "<b>" + esc((C().courseOf(p.pageUrl) || {}).name || p.course.toUpperCase()) + "</b>" +
            (p.pageTitle ? " · " + (C().onSite(p.pageUrl) ? '<a href="' + esc(p.pageUrl) + '">' + esc(p.pageTitle) + "</a>" : esc(p.pageTitle)) : "")
          : "";
        var focus = s.focusing
          ? '<span class="fr-pill amber">⏱ ' + Math.ceil((p.focusEndsAt - Date.now()) / 60000) + L(" min left", " د متبقية") + "</span>" +
            (mine ? "" : act("join", { uid: s.uid, ends: p.focusEndsAt, host: p.focusHost || s.uid }, L("Join", "انضم"), "primary"))
          : "";
        return (
          '<div class="fr-row">' + C().avatar(s.profile, 34) + '<div class="fr-who"><b>' + esc(C().nameOf(s.profile)) + "</b><span>" +
          (line || L("In a focus session", "في جلسة تركيز")) + '</span></div><div class="fr-acts">' + focus + "</div></div>"
        );
      })
      .join("");
    var focusBox = mine
      ? '<p class="fr-note">⏱ ' + L("You're in a focus session until ", "أنت في جلسة تركيز حتى ") + "<b>" + F().clock(new Date(mine.endsAt).getHours() * 60 + new Date(mine.endsAt).getMinutes()) +
        "</b> " + act("focus-stop", {}, L("End", "إنهاء"), "ghost") + "</p>"
      : '<div class="fr-acts">' + act("focus", { min: 25 }, "⏱ " + L("Start a 25-min focus session", "ابدأ جلسة تركيز ٢٥ دقيقة"), "primary") +
        act("focus", { min: 50 }, L("50 min", "٥٠ دقيقة")) + "</div>" +
        '<p class="fr-note dim">' + L("Friends see you're focusing and can join with the same timer. It follows you from page to page.",
          "يرى أصدقاؤك أنك في جلسة تركيز ويمكنهم الانضمام بنفس المؤقت. يبقى ظاهرًا وأنت تتنقل بين الصفحات.") + "</p>";
    out += sec(
      L("Studying now", "يذاكرون الآن"),
      (rows || (S.loaded.activity ? empty(L("None of your friends are studying right now.", "لا أحد من أصدقائك يذاكر الآن.")) : empty(L("Loading…", "جار التحميل…")))) +
        '<div style="margin-top:14px">' + focusBox + "</div>",
    );

    // Feed
    var feed = S.feed
      .slice(0, 40)
      .map(function (it) {
        var p = friendProfile(it.uid) || {};
        var icon = { page: "✅", mock: "📝", duel: "⚔️" }[it.type] || "•";
        var title = C().onSite(it.url) ? '<a href="' + esc(it.url) + '">' + esc(it.title) + "</a>" : esc(it.title);
        var verb = it.type === "page" ? L(" finished ", " أنهى ") : " ";
        return (
          '<div class="fr-row">' + C().avatar(p, 34) + '<div class="fr-who"><span class="fr-feedline">' + icon + " <b>" + esc(C().nameOf(p)) + "</b>" + verb + title +
          (it.course && it.type === "page" ? " · " + esc(it.course) : "") + "</span><span>" + ago(it.at) + "</span></div>" +
          act("hi5", { uid: it.uid, title: it.title }, "✋ " + L("High-five", "كفّك"), "ghost") + "</div>"
        );
      })
      .join("");
    out += sec(
      L("Friends' progress", "تقدم الأصدقاء"),
      feed ||
        (S.loaded.activity
          ? empty(L("Nothing yet. When friends share pages they finish, mock exam scores or duel results, they show up here.",
            "لا شيء بعد. عندما يشارك أصدقاؤك الصفحات التي أنهوها أو درجات الاختبارات التجريبية أو نتائج التحديات، ستظهر هنا."))
          : empty(L("Loading…", "جار التحميل…"))),
    );

    // What you share
    var p = S.prefs || { pages: false, mocks: false, duels: false, studying: true };
    function box(key, label) {
      return '<label class="fr-check"><input type="checkbox" data-spref="' + key + '"' + (p[key] ? " checked" : "") + "> " + label + "</label>";
    }
    out += sec(
      L("What your friends see", "ما يراه أصدقاؤك"),
      box("studying", L("When I'm studying a course (\"studying now\")", "عندما أذاكر مادة (\"يذاكر الآن\")")) +
        box("pages", L("Pages I mark as complete", "الصفحات التي أضع عليها علامة مكتمل")) +
        box("mocks", L("My mock exam scores", "درجاتي في الاختبارات التجريبية")) +
        box("duels", L("My quiz duel results", "نتائجي في تحديات الأسئلة")) +
        '<p class="fr-note dim">' + L("Only friends you've approved see any of this. New items only — nothing from before you switch one on.",
          "يرى هذا فقط الأصدقاء الذين وافقت عليهم. تُشارك العناصر الجديدة فقط، لا شيء قبل تفعيل الخيار.") + "</p>",
    );
    return out;
  }

  // ── Duels ──────────────────────────────────────────────────────────────
  function duelsHtml() {
    need("duels", loadDuels);
    if (!S.banks) loadBanks().then(rerender, function () {});
    if (S.playing) return playHtml();
    if (S.openDuel) {
      var d = S.duels.filter(function (x) {
        return x.id === S.openDuel;
      })[0];
      if (d) return duelResultHtml(d);
      S.openDuel = null;
    }
    var uid = me();
    var friends = friendsList();
    var out = "";
    if (!friends.length)
      out += empty(L("Add friends first, then challenge them to a quiz duel.", "أضف أصدقاء أولًا، ثم تحدّهم في الأسئلة."));
    else
      out += sec(
        L("New quiz duel", "تحدٍ جديد"),
        '<p class="fr-note dim" style="margin-top:0">' + L("You both get the same mock-exam questions. Answer yours, then compare scores and see who missed what.",
          "تحصلان على نفس أسئلة الاختبار التجريبي. أجب على أسئلتك، ثم قارنا الدرجات وشاهدا من أخطأ في ماذا.") + "</p>" +
          '<div class="fr-form"><select class="fr-input" id="sd-friend">' +
          friends.map(function (f) {
            return '<option value="' + esc(f.uid) + '"' + (f.uid === S.duelWith ? " selected" : "") + ">" + esc(C().nameOf(f.profile)) + "</option>";
          }).join("") +
          '</select><select class="fr-input" id="sd-course">' +
          (S.banks || []).map(function (c) {
            return '<option value="' + esc(c.course) + '">' + esc(c.name) + "</option>";
          }).join("") +
          '</select><select class="fr-input" id="sd-count"><option value="5">5 ' + L("questions", "أسئلة") + '</option><option value="10" selected>10 ' +
          L("questions", "أسئلة") + '</option><option value="15">15 ' + L("questions", "سؤالًا") + "</option></select>" +
          act("duel-new", {}, "⚔️ " + L("Challenge", "تحدَّ"), "primary") + "</div>",
      );

    function row(d) {
      var other = d.fromUid === uid ? d.toUid : d.fromUid;
      var r = d.results || {};
      var mineR = r[uid],
        theirs = r[other];
      var status, button;
      if (!mineR) {
        status = '<span class="fr-pill amber">' + L("Your turn", "دورك") + "</span>";
        button = act("duel-play", { id: d.id }, L("Play", "العب"), "primary");
      } else if (!theirs) {
        status = '<span class="fr-pill">' + L("Waiting for ", "بانتظار ") + esc(who(other)) + "</span>";
        button = act("duel-open", { id: d.id }, L("Your answers", "إجاباتك"), "ghost");
      } else {
        var res = mineR.score > theirs.score ? ["ok", L("You won", "فزت")] : mineR.score < theirs.score ? ["bad", L("They won", "فاز")] : ["", L("Draw", "تعادل")];
        status = '<span class="fr-pill ' + res[0] + '">' + res[1] + " " + mineR.score + "–" + theirs.score + "</span>";
        button = act("duel-open", { id: d.id }, L("See answers", "شاهد الإجابات"), "ghost");
      }
      return (
        '<div class="fr-row slot">' + C().avatar(friendProfile(other) || {}, 34) + '<div class="fr-when"><b>' + esc(who(other)) + " · " + esc(d.courseName) +
        "</b><span>" + d.qids.length + L(" questions · ", " أسئلة · ") + ago(d.updatedAt) + '</span></div><div class="fr-acts">' + status + button + "</div></div>"
      );
    }
    var turn = myTurnDuels(),
      rest = S.duels.filter(function (d) {
        return turn.indexOf(d) < 0;
      });
    out += sec(L("Your duels", "تحدياتك"),
      turn.concat(rest).map(row).join("") ||
        (S.loaded.duels ? empty(L("No duels yet.", "لا توجد تحديات بعد.")) : empty(L("Loading…", "جار التحميل…"))));
    return out;
  }

  function newDuel() {
    var to = document.getElementById("sd-friend").value;
    var course = document.getElementById("sd-course").value;
    var n = +document.getElementById("sd-count").value || 10;
    if (!to || !course) return;
    var courseName = ((S.banks || []).filter(function (c) {
      return c.course === course;
    })[0] || {}).name || course.toUpperCase();
    return Promise.all([C().ready(), bank(course)]).then(function (r) {
      var ctx = r[0],
        b = r[1];
      var pool = b.questions.filter(duelable);
      for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pool[i];
        pool[i] = pool[j];
        pool[j] = t;
      }
      var qids = pool.slice(0, n).map(function (q) {
        return q.id;
      });
      if (qids.length < 3) return F().toast(L("Not enough questions in that course yet.", "لا توجد أسئلة كافية في هذه المادة بعد."), true);
      var ts = ctx.fb.firestore.FieldValue.serverTimestamp();
      return ctx.db
        .collection("duels")
        .add({ fromUid: ctx.user.uid, toUid: to, course: course, courseName: courseName, qids: qids, results: {}, createdAt: ts, updatedAt: ts })
        .then(function (ref) {
          C().notify(to, "duel", courseName + " · " + qids.length + L(" questions", " أسئلة"), "duels");
          var duel = { id: ref.id, fromUid: ctx.user.uid, toUid: to, course: course, courseName: courseName, qids: qids, results: {}, updatedAt: Date.now() };
          S.duels.unshift(duel);
          startPlay(duel);
        });
    }).catch(fail);
  }

  function startPlay(duel) {
    bank(duel.course)
      .then(function (b) {
        S.playing = {
          duel: duel,
          questions: duel.qids.map(function (id) {
            return b.byId[id];
          }),
          picks: duel.qids.map(function () {
            return -1;
          }),
        };
        S.openDuel = null;
        rerender();
        window.scrollTo({ top: document.getElementById("fr-tabs").offsetTop - 80 });
      })
      .catch(fail);
  }

  function playHtml() {
    var P = S.playing,
      d = P.duel;
    var other = d.fromUid === me() ? d.toUid : d.fromUid;
    var answered = P.picks.filter(function (x) {
      return x > -1;
    }).length;
    var qs = P.questions
      .map(function (q, i) {
        if (!q)
          return '<div class="sd-q"><b>Q' + (i + 1) + "</b> " + L("This question is no longer in the bank — it counts as wrong for both of you.", "لم يعد هذا السؤال موجودًا، ويُحسب خطأ لكليكما.") + "</div>";
        return (
          '<div class="sd-q"><div class="sd-qt"><b>Q' + (i + 1) + "</b> " + q.q + '</div><div class="sd-opts">' +
          q.o
            .map(function (o, k) {
              return '<label class="sd-opt' + (P.picks[i] === k ? " on" : "") + '"><input type="radio" name="sdq' + i + '" data-spick="' + i + ":" + k + '"' +
                (P.picks[i] === k ? " checked" : "") + "> <span>" + o + "</span></label>";
            })
            .join("") +
          "</div></div>"
        );
      })
      .join("");
    return (
      '<button class="fr-back" type="button" data-sact="duel-quit">← ' + L("Back to duels", "رجوع إلى التحديات") + "</button>" +
      sec("⚔️ " + esc(d.courseName) + L(" vs ", " ضد ") + esc(who(other)),
        '<p class="fr-note dim" style="margin-top:0">' + L("Pick one answer for each question. You'll see the answers after you submit.", "اختر إجابة لكل سؤال. ستظهر الإجابات بعد الإرسال.") + "</p>" + qs +
        '<div class="fr-acts" style="margin-top:14px">' + act("duel-submit", {}, L("Submit answers", "أرسل الإجابات") + " (" + answered + "/" + P.questions.length + ")", "primary") + "</div>")
    );
  }

  function submitDuel() {
    var P = S.playing,
      d = P.duel,
      uid = me();
    var left = P.picks.filter(function (x) {
      return x < 0;
    }).length;
    if (left && !window.confirm(L(left + " unanswered. Submit anyway?", left + " بدون إجابة. هل تريد الإرسال؟"))) return;
    var score = P.questions.filter(function (q, i) {
      return q && P.picks[i] === q.a;
    }).length;
    return C()
      .ready()
      .then(function (ctx) {
        var res = { score: score, total: d.qids.length, picks: P.picks.slice(), at: Date.now() };
        var upd = { updatedAt: ctx.fb.firestore.FieldValue.serverTimestamp() };
        upd["results." + uid] = res;
        return ctx.db
          .collection("duels")
          .doc(d.id)
          .update(upd)
          .then(function () {
            d.results = Object.assign({}, d.results || {});
            d.results[uid] = res;
            var other = d.fromUid === uid ? d.toUid : d.fromUid;
            var theirs = d.results[other];
            if (theirs) {
              C().notify(other, "duel-done", d.courseName + ": " + who(uid) + " " + score + " – " + theirs.score + " " + who(other), "duels");
              C().postFeed({
                type: "duel",
                title: (score > theirs.score ? L("Won", "فاز في") : score < theirs.score ? L("Lost", "خسر") : L("Drew", "تعادل في")) +
                  L(" a ", " تحدي ") + d.courseName + L(" quiz duel against ", " ضد ") + who(other) + " (" + score + "–" + theirs.score + ")",
                course: d.courseName,
                url: "/community/friends/#duels",
                score: score,
                max: d.qids.length,
              });
            }
            S.playing = null;
            S.openDuel = d.id;
            F().toast(L("You scored ", "حصلت على ") + score + "/" + d.qids.length);
            rerender();
          });
      })
      .catch(fail);
  }

  function duelResultHtml(d) {
    var uid = me();
    var other = d.fromUid === uid ? d.toUid : d.fromUid;
    var r = d.results || {};
    var mineR = r[uid],
      theirs = r[other];
    var b = S.bankCache[d.course];
    if (!b) {
      bank(d.course).then(rerender, fail);
      return empty(L("Loading…", "جار التحميل…"));
    }
    var board =
      '<div class="sd-board"><div><b>' + (mineR ? mineR.score : "–") + "</b><span>" + L("You", "أنت") + "</span></div><i>" + L("vs", "ضد") + "</i><div><b>" +
      (theirs ? theirs.score : "…") + "</b><span>" + esc(who(other)) + "</span></div></div>" +
      (theirs ? "" : '<p class="fr-note dim" style="text-align:center">' + L("Their answers show here once they've played.", "ستظهر إجاباته هنا بعد أن يلعب.") + "</p>");
    var list = d.qids
      .map(function (id, i) {
        var q = b.byId[id];
        if (!q) return "";
        var mp = mineR ? mineR.picks[i] : -1,
          tp = theirs ? theirs.picks[i] : -1;
        return (
          '<div class="sd-q"><div class="sd-qt"><b>Q' + (i + 1) + "</b> " + q.q + '</div><div class="sd-opts">' +
          q.o
            .map(function (o, k) {
              var tags = "";
              if (mp === k) tags += '<em class="you">' + L("you", "أنت") + "</em>";
              if (tp === k) tags += '<em class="them">' + esc(who(other)) + "</em>";
              return '<div class="sd-opt' + (k === q.a ? " right" : mp === k || tp === k ? " wrong" : "") + '"><span>' + o + "</span>" + tags + "</div>";
            })
            .join("") +
          "</div>" + (q.e ? '<div class="sd-exp">' + q.e + "</div>" : "") + "</div>"
        );
      })
      .join("");
    return (
      '<button class="fr-back" type="button" data-sact="duel-back">← ' + L("Back to duels", "رجوع إلى التحديات") + "</button>" +
      sec("⚔️ " + esc(d.courseName) + L(" vs ", " ضد ") + esc(who(other)), board + list +
        '<div class="fr-acts" style="margin-top:14px">' + act("duel-rematch", { uid: other }, L("Rematch", "تحدٍ آخر"), "primary") +
        act("duel-del", { id: d.id }, L("Delete", "حذف"), "ghost danger") + "</div>")
    );
  }

  // ── Asks ───────────────────────────────────────────────────────────────
  function asksHtml() {
    need("asks", loadAsks);
    if (S.openAsk) {
      var a = S.asks.filter(function (x) {
        return x.id === S.openAsk;
      })[0];
      if (a) return askThreadHtml(a);
      S.openAsk = null;
    }
    var uid = me();
    var rows = S.asks
      .map(function (a) {
        var other = a.fromUid === uid ? a.toUid : a.fromUid;
        var last = a.replies && a.replies.length ? a.replies[a.replies.length - 1].text : a.note;
        return (
          '<button type="button" class="fr-row fr-rowbtn" data-sact="ask-open" data-id="' + esc(a.id) + '">' + C().avatar(friendProfile(other) || {}, 34) +
          '<div class="fr-who"><b>' + (a.fromUid === uid ? L("To ", "إلى ") : L("From ", "من ")) + esc(who(other)) +
          (a.pageTitle ? ' <small class="fr-dimtxt">· ' + esc(a.pageTitle) + "</small>" : "") + "</b>" +
          (a.material || a.section ? '<em class="sd-tag">' + esc([a.material, a.section].filter(Boolean).join(" › ")) + "</em>" : "") +
          "<span>" + esc(C().plain(last, 110)) + "</span></div>" +
          (askWaiting(a) ? '<span class="fr-pill amber">' + L("Your turn", "دورك") + "</span>" : '<span class="fr-dimtxt">' + ago(a.updatedAt) + "</span>") +
          "</button>"
        );
      })
      .join("");
    return sec(
      L("Questions between friends", "أسئلة بين الأصدقاء"),
      '<div class="fr-acts" style="margin-bottom:10px">' + act("ask-new", {}, "❓ " + L("Ask a question", "اطرح سؤالًا"), "primary") + "</div>" +
        (rows || (S.loaded.asks ? empty(L("No questions yet. On any slide, section or exam question, tap the ❓ Ask button next to it, or select some text and choose “Ask a friend about this”.",
          "لا أسئلة بعد. بجانب كل شريحة أو قسم أو سؤال اختبار زر ❓ اسأل، أو ظلّل نصًا واختر \"اسأل صديقًا عن هذا\".")) : empty(L("Loading…", "جار التحميل…")))),
    );
  }

  function askThreadHtml(a) {
    var uid = me();
    var other = a.fromUid === uid ? a.toUid : a.fromUid;
    var msgs = [{ uid: a.fromUid, text: a.note, at: ms(a.createdAt) }].concat(a.replies || []);
    var ctx = a.pageTitle || a.context || a.section
      ? '<div class="sd-ctx">' + (a.pageTitle ? "<b>" + esc(a.pageTitle) + "</b>" : "") +
        (a.material || a.section ? '<em class="sd-tag">' + esc([a.material, a.section].filter(Boolean).join(" › ")) + "</em>" : "") +
        (a.context ? "<span>" + esc(a.context) + "</span>" : "") +
        (C().onSite(a.pageUrl) ? '<a href="' + esc(a.pageUrl) + '">' + L("Open it →", "افتحه ←") + "</a>" : "") + "</div>"
      : "";
    return (
      '<button class="fr-back" type="button" data-sact="ask-back">← ' + L("All questions", "كل الأسئلة") + "</button>" +
      sec((a.fromUid === uid ? L("You asked ", "سألت ") : L("Asked by ", "سألك ")) + esc(who(other)),
        ctx +
          '<div class="sd-thread">' +
          msgs.map(function (m) {
            return '<div class="sd-msg' + (m.uid === uid ? " mine" : "") + '"><b>' + esc(m.uid === uid ? L("You", "أنت") : who(m.uid)) + "</b><p>" + esc(m.text) + "</p><span>" + ago(m.at) + "</span></div>";
          }).join("") +
          "</div>" +
          ((a.replies || []).length < 59
            ? '<textarea class="fr-input sd-reply" id="sa-reply" rows="3" maxlength="1000" placeholder="' + esc(L("Write a reply…", "اكتب ردًا…")) + '"></textarea>' +
              '<div class="fr-acts" style="margin-top:8px">' + act("ask-reply", { id: a.id }, L("Reply", "رد"), "primary") + act("ask-del", { id: a.id }, L("Delete", "حذف"), "ghost danger") + "</div>"
            : ""))
    );
  }

  function replyAsk(id) {
    var a = S.asks.filter(function (x) {
      return x.id === id;
    })[0];
    var box = document.getElementById("sa-reply");
    var text = box ? box.value.trim() : "";
    if (!a || !text) return box && box.focus();
    return C()
      .ready()
      .then(function (ctx) {
        var r = { uid: ctx.user.uid, text: text.slice(0, 1000), at: Date.now() };
        return ctx.db
          .collection("asks")
          .doc(id)
          .update({ replies: ctx.fb.firestore.FieldValue.arrayUnion(r), updatedAt: ctx.fb.firestore.FieldValue.serverTimestamp() })
          .then(function () {
            a.replies = (a.replies || []).concat([r]);
            a.updatedAt = Date.now();
            C().notify(a.fromUid === ctx.user.uid ? a.toUid : a.fromUid, "ask-reply", text, "asks");
            rerender();
          });
      })
      .catch(fail);
  }

  // ── Folders ────────────────────────────────────────────────────────────
  function foldersHtml() {
    need("folders", loadFolders);
    if (S.openFolder) {
      var f = S.folders.filter(function (x) {
        return x.id === S.openFolder;
      })[0];
      if (f) return folderHtml(f);
      S.openFolder = null;
    }
    var rows = S.folders
      .map(function (f) {
        return (
          '<button type="button" class="fr-row fr-rowbtn" data-sact="folder-open" data-id="' + esc(f.id) + '"><span class="sd-ficon">📁</span><div class="fr-who"><b>' + esc(f.name) +
          "</b><span>" + (f.items || []).length + L(" saved · ", " محفوظ · ") + (f.ownerUid === me() ? L("yours", "لك") : L("by ", "من ") + esc(who(f.ownerUid))) +
          " · " + (f.members || []).length + L(" people", " أشخاص") + "</span></div></button>"
        );
      })
      .join("");
    return (
      sec(L("Shared folders", "المجلدات المشتركة"),
        (rows || (S.loaded.folders ? empty(L("No shared folders yet. Make one below, or save any course page with the 👥 Friends button.",
          "لا توجد مجلدات مشتركة بعد. أنشئ واحدًا بالأسفل، أو احفظ أي صفحة مادة بزر 👥 الأصدقاء.")) : empty(L("Loading…", "جار التحميل…"))))) +
      sec(L("New folder", "مجلد جديد"),
        '<div class="fr-form"><input class="fr-input grow" id="sf-name" maxlength="60" placeholder="' + esc(L("e.g. SE 401 final review", "مثل: مراجعة نهائي SE 401")) + '"></div>' +
          memberChecks([]) + '<div class="fr-acts" style="margin-top:10px">' + act("folder-new", {}, L("Create folder", "أنشئ المجلد"), "primary") + "</div>")
    );
  }

  function memberChecks(selected) {
    var friends = friendsList();
    if (!friends.length) return '<p class="fr-note dim">' + L("Add friends to share folders with them.", "أضف أصدقاء لمشاركة المجلدات معهم.") + "</p>";
    return (
      '<div class="sd-members">' +
      friends.map(function (f) {
        return '<label class="fr-check"><input type="checkbox" data-smember value="' + esc(f.uid) + '"' + (selected.indexOf(f.uid) > -1 ? " checked" : "") + "> " +
          C().avatar(f.profile, 22) + " " + esc(C().nameOf(f.profile)) + "</label>";
      }).join("") +
      "</div>"
    );
  }
  function checkedMembers() {
    return Array.prototype.map.call(document.querySelectorAll("[data-smember]:checked"), function (x) {
      return x.value;
    });
  }

  function folderHtml(f) {
    var uid = me(),
      owner = f.ownerUid === uid;
    var items = (f.items || [])
      .slice()
      .sort(function (a, b) {
        return (b.at || 0) - (a.at || 0);
      })
      .map(function (it) {
        return (
          '<div class="fr-row"><div class="fr-who"><b>' + (C().onSite(it.url) ? '<a href="' + esc(it.url) + '">' + esc(it.title) + "</a>" : esc(it.title)) +
          "</b><span>" + L("Added by ", "أضافه ") + esc(it.by === uid ? L("you", "أنت") : it.byName || who(it.by)) + " · " + ago(it.at) + "</span></div>" +
          act("folder-rm", { id: f.id, url: it.url }, L("Remove", "حذف"), "ghost") + "</div>"
        );
      })
      .join("");
    var members = (f.members || [])
      .map(function (m) {
        return '<span class="sd-mem">' + C().avatar(friendProfile(m) || {}, 22) + esc(m === uid ? L("You", "أنت") : who(m)) + "</span>";
      })
      .join("");
    return (
      '<button class="fr-back" type="button" data-sact="folder-back">← ' + L("All folders", "كل المجلدات") + "</button>" +
      sec("📁 " + esc(f.name), '<div class="sd-memrow">' + members + "</div>" + (items || empty(L("Nothing saved yet.", "لا شيء محفوظ بعد."))) +
        '<div class="fr-form" style="margin-top:12px"><input class="fr-input grow" id="sf-url" placeholder="' + esc(L("Paste a shoug-tech.com link", "الصق رابطًا من shoug-tech.com")) +
        '"><input class="fr-input" id="sf-title" maxlength="160" placeholder="' + esc(L("Title (optional)", "العنوان (اختياري)")) + '">' + act("folder-add", { id: f.id }, L("Add", "أضف"), "primary") + "</div>") +
      (owner
        ? sec(L("Shared with", "مُشارك مع"), memberChecks(f.members || []) +
            '<div class="fr-acts" style="margin-top:10px">' + act("folder-members", { id: f.id }, L("Save", "حفظ"), "primary") +
            act("folder-del", { id: f.id }, L("Delete folder", "حذف المجلد"), "ghost danger") + "</div>")
        : '<div class="fr-acts">' + act("folder-leave", { id: f.id }, L("Leave folder", "مغادرة المجلد"), "ghost danger") + "</div>")
    );
  }

  function folderWrite(f, data) {
    return C()
      .ready()
      .then(function (ctx) {
        return ctx.db.collection("sharedFolders").doc(f.id).update(Object.assign({ updatedAt: ctx.fb.firestore.FieldValue.serverTimestamp() }, data));
      });
  }

  /** A link pasted into a folder: only this site's pages. */
  function sitePath(v) {
    v = String(v || "").trim();
    var m = /^https?:\/\/(www\.)?shoug-tech\.com(\/[^\s]*)$/i.exec(v);
    if (m) return m[2];
    return /^\/(?!\/)\S*$/.test(v) ? v : "";
  }

  // ── Leaderboard ────────────────────────────────────────────────────────
  function weekKey() {
    var w = new Date();
    w.setHours(0, 0, 0, 0);
    w.setDate(w.getDate() - w.getDay());
    return w.getFullYear() + "-" + String(w.getMonth() + 1).padStart(2, "0") + "-" + String(w.getDate()).padStart(2, "0");
  }
  function leaderboardHtml() {
    var wk = weekKey(),
      uid = me();
    var people = [{ uid: uid, profile: F().myProfile() }].concat(friendsList());
    var score = function (p) {
      return S.board === "week" ? (p.weekKey === wk ? Number(p.weekCompleted) || 0 : 0) : Number(p.totalCompleted) || 0;
    };
    people = people.slice().sort(function (a, b) {
      return score(b.profile || {}) - score(a.profile || {});
    });
    var top = Math.max(1, score((people[0] || {}).profile || {}));
    var rows = people
      .map(function (p, i) {
        var n = score(p.profile || {});
        return (
          '<div class="fr-row' + (p.uid === uid ? " sd-me" : "") + '"><span class="sd-rank">' + (i < 3 && n ? ["🥇", "🥈", "🥉"][i] : i + 1) + "</span>" +
          C().avatar(p.profile, 32) + '<div class="fr-who"><b>' + esc(p.uid === uid ? L("You", "أنت") : C().nameOf(p.profile)) +
          '</b><span class="sd-bar"><i style="width:' + Math.round((n / top) * 100) + '%"></i></span></div><b class="sd-num">' + n + "</b></div>"
        );
      })
      .join("");
    return sec(
      L("Friends leaderboard", "صدارة الأصدقاء"),
      '<div class="fr-acts" style="margin-bottom:10px">' +
        act("board", { v: "week" }, L("This week", "هذا الأسبوع"), S.board === "week" ? "primary" : "ghost") +
        act("board", { v: "all" }, L("All time", "كل الوقت"), S.board === "all" ? "primary" : "ghost") + "</div>" + rows +
        '<p class="fr-note dim">' + (S.board === "week"
          ? L("Pages marked complete since Sunday. Everyone starts again at zero each Sunday.", "الصفحات المكتملة منذ الأحد. يبدأ الجميع من الصفر كل أحد.")
          : L("All pages marked complete.", "كل الصفحات المكتملة.")) + "</p>",
      friendsList().length ? "" : L("add friends to compete", "أضف أصدقاء للمنافسة"),
    );
  }

  // ── On each friend's page ──────────────────────────────────────────────
  function friendStrip(uid) {
    var s = S.presence.filter(function (x) {
      return x.uid === uid;
    })[0];
    if (!S.loaded.activity) need("activity", loadActivity);
    return (
      '<div class="sd-strip">' +
      (s && s.studying
        ? '<p class="fr-note">🟢 ' + L("Studying ", "يذاكر ") + "<b>" + esc(s.p.course.toUpperCase().replace(/(\d)/, " $1")) + "</b>" + (s.p.pageTitle ? " · " + esc(s.p.pageTitle) : "") + "</p>"
        : "") +
      '<div class="fr-acts">' +
      KUDOS.map(function (k, i) {
        return act("kudos", { uid: uid, k: i }, k[0] + " " + L(k[1], k[2]), "ghost");
      }).join("") +
      "</div><div class=\"fr-acts\">" + act("duel-with", { uid: uid }, "⚔️ " + L("Quiz duel", "تحدي أسئلة"), "primary") + act("ask-to", { uid: uid }, "❓ " + L("Ask a question", "اطرح سؤالًا")) +
      "</div></div>"
    );
  }

  // ── Events ─────────────────────────────────────────────────────────────
  function onClick(e) {
    var el = e.target.closest("[data-sact]");
    if (!el || el.disabled || !C() || !F()) return;
    var a = el.dataset.sact,
      d = el.dataset;
    var busy = function (p) {
      el.disabled = true;
      Promise.resolve(p)
        .catch(fail)
        .then(function () {
          el.disabled = false;
        });
    };
    switch (a) {
      case "kudos":
        var k = KUDOS[+d.k];
        return busy(C().notify(d.uid, "kudos", k[0] + " " + L(k[1], k[2]), "activity").then(function () {
          F().toast(L("Sent to ", "أُرسل إلى ") + who(d.uid) + " " + k[0]);
        }));
      case "hi5":
        return busy(C().notify(d.uid, "kudos", "✋ " + L("High-five for: ", "كفّك على: ") + d.title, "activity").then(function () {
          el.textContent = "✋ " + L("Sent", "أُرسل");
        }));
      case "duel-with":
      case "duel-rematch":
        S.duelWith = d.uid;
        S.openDuel = null;
        S.playing = null;
        return F().setTab("duels");
      case "ask-to":
        return C().openAsk({ toUid: d.uid });
      case "ask-new":
        return C().openAsk({});
      case "focus":
        C().startFocus(+d.min);
        F().toast(L("Focus session started.", "بدأت جلسة التركيز."));
        return rerender();
      case "focus-stop":
        C().stopFocus();
        return rerender();
      case "join":
        C().startFocus(0, d.host, +d.ends);
        C().setFocusHostName(who(d.uid));
        F().toast(L("Joined ", "انضممت إلى ") + who(d.uid) + L("'s focus session.", " في جلسة التركيز."));
        return rerender();
      case "duel-new":
        return busy(newDuel());
      case "duel-play":
        return startPlay(S.duels.filter(function (x) { return x.id === d.id; })[0]);
      case "duel-open":
        S.openDuel = d.id;
        return rerender();
      case "duel-back":
        S.openDuel = null;
        need("duels", loadDuels, true);
        return rerender();
      case "duel-quit":
        if (S.playing.picks.some(function (x) { return x > -1; }) && !window.confirm(L("Leave? Your answers so far won't be saved.", "مغادرة؟ لن تُحفظ إجاباتك."))) return;
        S.playing = null;
        return rerender();
      case "duel-submit":
        return busy(submitDuel());
      case "duel-del":
        if (!window.confirm(L("Delete this duel for both of you?", "حذف هذا التحدي لكليكما؟"))) return;
        return busy(C().ready().then(function (ctx) {
          return ctx.db.collection("duels").doc(d.id).delete();
        }).then(function () {
          S.duels = S.duels.filter(function (x) { return x.id !== d.id; });
          S.openDuel = null;
          rerender();
        }));
      case "ask-open":
        S.openAsk = d.id;
        return rerender();
      case "ask-back":
        S.openAsk = null;
        need("asks", loadAsks, true);
        return rerender();
      case "ask-reply":
        return busy(replyAsk(d.id));
      case "ask-del":
        if (!window.confirm(L("Delete this conversation for both of you?", "حذف هذه المحادثة لكليكما؟"))) return;
        return busy(C().ready().then(function (ctx) {
          return ctx.db.collection("asks").doc(d.id).delete();
        }).then(function () {
          S.asks = S.asks.filter(function (x) { return x.id !== d.id; });
          S.openAsk = null;
          rerender();
        }));
      case "folder-open":
        S.openFolder = d.id;
        return rerender();
      case "folder-back":
        S.openFolder = null;
        need("folders", loadFolders, true);
        return rerender();
      case "folder-new":
        var name = (document.getElementById("sf-name").value || "").trim();
        if (!name) return document.getElementById("sf-name").focus();
        var members = checkedMembers();
        return busy(C().ready().then(function (ctx) {
          return ctx.db.collection("sharedFolders").add({
            ownerUid: ctx.user.uid, name: name.slice(0, 60), members: [ctx.user.uid].concat(members), items: [],
            updatedAt: ctx.fb.firestore.FieldValue.serverTimestamp(),
          });
        }).then(function (ref) {
          members.forEach(function (m) { C().notify(m, "folder", name, "folders"); });
          S.openFolder = ref.id;
          need("folders", loadFolders, true);
        }));
      case "folder-add":
        var f = S.folders.filter(function (x) { return x.id === d.id; })[0];
        var url = sitePath(document.getElementById("sf-url").value);
        if (!url) return F().toast(L("Paste a link to a page on shoug-tech.com.", "الصق رابط صفحة من shoug-tech.com."), true);
        var title = (document.getElementById("sf-title").value || "").trim() || url;
        return busy(C().ready().then(function () {
          return C().addToFolder(f, { url: url, title: title });
        }).then(function (added) {
          if (!added) F().toast(L("That page is already in the folder.", "هذه الصفحة موجودة في المجلد."));
          need("folders", loadFolders, true);
        }));
      case "folder-rm":
        var fr = S.folders.filter(function (x) { return x.id === d.id; })[0];
        return busy(folderWrite(fr, { items: (fr.items || []).filter(function (x) { return x.url !== d.url; }) }).then(function () {
          need("folders", loadFolders, true);
        }));
      case "folder-members":
        var fm = S.folders.filter(function (x) { return x.id === d.id; })[0];
        var next = [me()].concat(checkedMembers());
        var added = next.filter(function (m) { return (fm.members || []).indexOf(m) < 0; });
        return busy(folderWrite(fm, { members: next }).then(function () {
          added.forEach(function (m) { C().notify(m, "folder", fm.name, "folders"); });
          F().toast(L("Saved.", "تم الحفظ."));
          need("folders", loadFolders, true);
        }));
      case "folder-del":
        if (!window.confirm(L("Delete this folder for everyone?", "حذف هذا المجلد للجميع؟"))) return;
        return busy(C().ready().then(function (ctx) {
          return ctx.db.collection("sharedFolders").doc(d.id).delete();
        }).then(function () {
          S.openFolder = null;
          need("folders", loadFolders, true);
        }));
      case "folder-leave":
        var fl = S.folders.filter(function (x) { return x.id === d.id; })[0];
        if (!window.confirm(L("Leave this folder?", "مغادرة هذا المجلد؟"))) return;
        return busy(folderWrite(fl, { members: (fl.members || []).filter(function (m) { return m !== me(); }) }).then(function () {
          S.openFolder = null;
          need("folders", loadFolders, true);
        }));
      case "board":
        S.board = d.v;
        return rerender();
    }
  }

  function onChange(e) {
    var t = e.target;
    if (t.dataset && t.dataset.spick) {
      var p = t.dataset.spick.split(":");
      S.playing.picks[+p[0]] = +p[1];
      var opts = t.closest(".sd-opts");
      Array.prototype.forEach.call(opts.querySelectorAll(".sd-opt"), function (o) {
        o.classList.toggle("on", o.contains(t));
      });
      var btn = document.querySelector('[data-sact="duel-submit"]');
      if (btn) {
        var n = S.playing.picks.filter(function (x) { return x > -1; }).length;
        btn.textContent = L("Submit answers", "أرسل الإجابات") + " (" + n + "/" + S.playing.picks.length + ")";
      }
    } else if (t.dataset && t.dataset.spref) {
      var next = Object.assign({}, S.prefs || {});
      next[t.dataset.spref] = t.checked;
      C().savePrefs(next).then(function (p) {
        S.prefs = p;
        F().toast(L("Saved.", "تم الحفظ."));
      }, fail);
    } else if (t.id === "sd-friend") {
      S.duelWith = t.value;
    }
  }

  document.addEventListener("click", onClick);
  document.addEventListener("change", onChange);

  // Load the counts for the tab badges as soon as Firebase is ready.
  function warm() {
    if (!C()) return;
    C()
      .ready()
      .then(function () {
        need("duels", loadDuels);
        need("asks", loadAsks);
      }, function () {});
  }
  if (window.ShougFriendsCore) warm();
  else window.addEventListener("shoug:friends-core", warm, { once: true });

  window.ShougFriendsExtra = {
    tabs: function () {
      if (!C()) return [];
      return [
        ["activity", L("Activity", "النشاط"), ""],
        ["duels", L("Duels", "التحديات"), badge(myTurnDuels().length)],
        ["asks", L("Asks", "الأسئلة"), badge(S.asks.filter(askWaiting).length)],
        ["folders", L("Folders", "المجلدات"), ""],
        ["leaderboard", L("Leaderboard", "الصدارة"), ""],
      ];
    },
    owns: function (tab) {
      return TABS.indexOf(tab) > -1;
    },
    html: function (tab) {
      if (!C()) return '<div class="fr-empty small">' + L("Loading…", "جار التحميل…") + "</div>";
      return {
        activity: activityHtml,
        duels: duelsHtml,
        asks: asksHtml,
        folders: foldersHtml,
        leaderboard: leaderboardHtml,
      }[tab]();
    },
    friendHtml: function (uid) {
      return C() ? friendStrip(uid) : "";
    },
  };
})();
