/**
 * Friends (/community/friends/).
 *
 * Find students by username, send a friend request, and approve or decline the
 * ones you receive. Only approved friends can read what you share
 * (friendShare/{uid}): the classes you're registered in, taken from your
 * calendar, and the free-time slots you post. Friends can ask to book a slot;
 * you accept or decline.
 *
 * Firestore (rules in firebase/firestore.rules):
 *   friendRequests/{from_to}      { fromUid, toUid, fromUsername, … }
 *   friends/{uid}/list/{friendUid} { since }   both sides, written on accept
 *   friendShare/{uid}             { shareClasses, showRooms, classes, termLabel, slots, updatedAt }
 *   bookings/{owner_slot_booker}  { ownerUid, bookerUid, slotId, date, start, end, note, status, … }
 */
(function () {
  "use strict";

  var DAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu"];
  var DAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu"];
  var FREE_FROM = 8 * 60;
  var FREE_TO = 18 * 60;
  var MIN_GAP = 45;
  var PAGE_URL = "/community/friends/";
  var TERM_KEY = "shoug-friends-term";

  var fb = null;
  var db = null;
  var me = null; // auth user
  var myProfile = {};
  var state = {
    tab: "friends",
    friends: [], // { uid, profile, share }
    incoming: [],
    outgoing: [],
    myShare: null,
    myClasses: [], // all calendar classes, every term
    termId: "",
    ownerBookings: [],
    myBookings: [],
    openFriend: null,
    search: [],
    searchQuery: "",
    busy: false,
  };

  // ── Helpers ───────────────────────────────────────────────────────────────
  function $(id) {
    return document.getElementById(id);
  }
  function isAr() {
    return (document.documentElement.lang || "").indexOf("ar") === 0;
  }
  function L(en, ar) {
    return isAr() && ar ? ar : en;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function safeColor(c) {
    return typeof c === "string" && /^#[0-9a-fA-F]{3,8}$/.test(c)
      ? c
      : "#b829ea";
  }
  function mins(hhmm) {
    var m = /^(\d{1,2}):(\d{2})/.exec(hhmm || "");
    return m ? +m[1] * 60 + +m[2] : null;
  }
  function hhmm(n) {
    return (
      String(Math.floor(n / 60)).padStart(2, "0") +
      ":" +
      String(n % 60).padStart(2, "0")
    );
  }
  function clock(v) {
    var n = typeof v === "number" ? v : mins(v);
    if (n == null) return "";
    var h = Math.floor(n / 60),
      m = n % 60;
    var suf = h >= 12 ? L(" PM", " م") : L(" AM", " ص");
    return (h % 12 || 12) + (m ? ":" + String(m).padStart(2, "0") : "") + suf;
  }
  function dayName(i) {
    return (isAr() ? DAYS_AR : DAYS_EN)[i] || "";
  }
  function todayStr() {
    var d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }
  /** "3 days ago" for a Firestore time (when a friend's share last changed). */
  function sharedAgo(t) {
    var ms = t && typeof t.toMillis === "function" ? t.toMillis() : typeof t === "number" ? t : 0;
    if (!ms) return "";
    var m = Math.max(0, Math.round((Date.now() - ms) / 60000));
    if (m < 60) return m < 2 ? L("just now", "الآن") : L(m + " min ago", "قبل " + m + " دقيقة");
    var h = Math.round(m / 60);
    if (h < 24) return L(h + (h === 1 ? " hour ago" : " hours ago"), "قبل " + h + " ساعة");
    var d = Math.round(h / 24);
    return L(d + (d === 1 ? " day ago" : " days ago"), "قبل " + d + " يوم");
  }

  function dateLabel(s) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    if (!p) return s || "";
    var d = new Date(+p[1], +p[2] - 1, +p[3]);
    try {
      return d.toLocaleDateString(isAr() ? "ar-SA-u-ca-gregory" : "en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
    } catch (e) {
      return s;
    }
  }
  function newId() {
    var s = "";
    while (s.length < 10) s += Math.random().toString(36).slice(2);
    return s.slice(0, 10);
  }
  function courseCode(title) {
    var m = /^\s*([A-Za-z]{2,5})\s*-?\s*(\d{3})/.exec(title || "");
    return m ? m[1].toUpperCase() + " " + m[2] : "";
  }
  function dayIndex(d) {
    if (typeof d === "number") return d >= 0 && d <= 4 ? d : -1;
    return DAY_KEYS.indexOf(
      String(d || "")
        .toLowerCase()
        .slice(0, 3),
    );
  }
  var termLabel = window.ShougFriendShare.termLabel;
  function avatar(p, size) {
    p = p || {};
    var c = safeColor(p.avatarColor);
    var init = (p.displayName || p.username || "?")
      .trim()
      .charAt(0)
      .toUpperCase();
    return (
      '<span class="fr-av"' +
      // profile-photos.js puts an uploaded photo here.
      (p.uid && p.hasPhoto === true
        ? ' data-photo-uid="' + esc(p.uid) + '"'
        : "") +
      ' style="width:' +
      size +
      "px;height:" +
      size +
      "px;background:" +
      c +
      "22;border-color:" +
      c +
      "66;color:" +
      c +
      '">' +
      esc(init) +
      "</span>"
    );
  }
  function nameOf(p) {
    p = p || {};
    return p.displayName || p.username || L("Student", "طالب");
  }
  function toast(msg, bad) {
    var t = $("fr-toast");
    if (!t) return;
    t.textContent = msg;
    t.className = "fr-toast show" + (bad ? " bad" : "");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      t.className = "fr-toast";
    }, 3200);
  }
  function fail(e) {
    console.warn("[friends]", e);
    toast(
      e && e.code === "permission-denied"
        ? L(
            "Not allowed — it may have changed. Refresh and try again.",
            "غير مسموح — ربما تغيّر شيء. حدّث الصفحة وحاول مجددًا.",
          )
        : L("Something went wrong. Try again.", "حدث خطأ. حاول مرة أخرى."),
      true,
    );
  }
  function serverTime() {
    return fb.firestore.FieldValue.serverTimestamp();
  }

  function notify(toUid, type, preview) {
    var n = {
      type: type,
      fromUid: me.uid,
      fromUsername: myProfile.username || "",
      fromDisplayName: myProfile.displayName || "",
      pageUrl: PAGE_URL,
      read: false,
      createdAt: serverTime(),
    };
    if (/^#[0-9a-fA-F]{3,8}$/.test(myProfile.avatarColor || ""))
      n.fromAvatarColor = myProfile.avatarColor;
    if (preview) n.commentPreview = String(preview).slice(0, 120);
    return db
      .collection("notifications")
      .doc(toUid)
      .collection("items")
      .add(n)
      .catch(function () {});
  }

  // ── Loading ───────────────────────────────────────────────────────────────
  function show(id) {
    ["fr-loading", "fr-signedout", "fr-noprofile", "fr-app"].forEach(
      function (s) {
        var el = $(s);
        if (el) el.style.display = s === id ? "" : "none";
      },
    );
  }

  function loadProfile(uid) {
    return db
      .collection("users")
      .doc(uid)
      .get()
      .then(function (s) {
        return s.exists ? Object.assign({ uid: uid }, s.data()) : {};
      })
      .catch(function () {
        return {};
      });
  }

  function loadMyClasses() {
    if (!window.ShougPrivate) return Promise.resolve([]);
    return window.ShougPrivate.ready(me.uid)
      .then(function (ref) {
        return ref.get();
      })
      .then(function (snap) {
        var data = (snap && snap.exists && snap.data()) || {};
        return Array.isArray(data.calendarClassSchedules)
          ? data.calendarClassSchedules.filter(Boolean)
          : [];
      })
      .catch(function () {
        return [];
      });
  }

  function loadFriends() {
    return db
      .collection("friends")
      .doc(me.uid)
      .collection("list")
      .get()
      .then(function (snap) {
        return Promise.all(
          snap.docs.map(function (d) {
            var uid = d.id;
            return Promise.all([
              loadProfile(uid),
              db
                .collection("friendShare")
                .doc(uid)
                .get()
                .then(function (s) {
                  return s.exists ? s.data() : null;
                })
                .catch(function () {
                  return null;
                }),
            ]).then(function (r) {
              return { uid: uid, profile: r[0], share: r[1] };
            });
          }),
        );
      });
  }

  function loadRequests() {
    var col = db.collection("friendRequests");
    return Promise.all([
      col.where("toUid", "==", me.uid).get(),
      col.where("fromUid", "==", me.uid).get(),
    ]).then(function (r) {
      state.incoming = r[0].docs.map(function (d) {
        return Object.assign({ id: d.id }, d.data());
      });
      state.outgoing = r[1].docs.map(function (d) {
        return Object.assign({ id: d.id }, d.data());
      });
      return Promise.all(
        state.outgoing.map(function (o) {
          return loadProfile(o.toUid).then(function (p) {
            o.profile = p;
          });
        }),
      );
    });
  }

  function loadBookings() {
    var col = db.collection("bookings");
    return Promise.all([
      col.where("ownerUid", "==", me.uid).get(),
      col.where("bookerUid", "==", me.uid).get(),
    ]).then(function (r) {
      function rows(snap) {
        return snap.docs.map(function (d) {
          return Object.assign({ id: d.id }, d.data());
        });
      }
      state.ownerBookings = rows(r[0]);
      state.myBookings = rows(r[1]);
    });
  }

  function loadMyShare() {
    return db
      .collection("friendShare")
      .doc(me.uid)
      .get()
      .then(function (s) {
        state.myShare = s.exists ? s.data() : null;
      })
      .catch(function () {
        state.myShare = null;
      });
  }

  function loadAll() {
    return Promise.all([
      loadFriends().then(function (f) {
        state.friends = f.sort(function (a, b) {
          return nameOf(a.profile).localeCompare(nameOf(b.profile));
        });
      }),
      loadRequests(),
      loadBookings(),
      loadMyShare(),
      loadMyClasses().then(function (c) {
        state.myClasses = c;
      }),
    ]).then(function () {
      pickTerm();
      return syncShare(false);
    });
  }

  function refresh() {
    return loadAll().then(render).catch(fail);
  }

  // ── What I share ──────────────────────────────────────────────────────────
  // The copy friends read is built in friend-share.js, which the planner and
  // the calendar also use to keep it current.
  function terms() {
    return window.ShougFriendShare.terms(state.myClasses);
  }

  function pickTerm() {
    state.termId = window.ShougFriendShare.pickTerm(state.myClasses);
  }

  function classesFor(termId, withRooms) {
    return window.ShougFriendShare.classesFor(
      state.myClasses,
      termId,
      withRooms,
    );
  }

  function currentSettings() {
    var s = state.myShare || {};
    return {
      shareClasses: s.shareClasses !== false,
      showRooms: s.showRooms === true,
    };
  }

  /** Rebuilds friendShare/{me} from the calendar and the slot list. With
   *  force false it writes only when something changed. */
  function syncShare(force, override) {
    var set = Object.assign(currentSettings(), override || {});
    var today = todayStr();
    var slots = {};
    var old = (state.myShare && state.myShare.slots) || {};
    Object.keys(old).forEach(function (id) {
      var s = old[id];
      if (s && s.date >= today) slots[id] = s;
    });
    if (override && override.slots) slots = override.slots;
    var next = {
      shareClasses: set.shareClasses,
      showRooms: set.showRooms,
      classes: set.shareClasses ? classesFor(state.termId, set.showRooms) : [],
      termLabel: set.shareClasses ? termLabel(state.termId) : "",
      slots: slots,
    };
    var prev = state.myShare || {};
    var same =
      state.myShare &&
      JSON.stringify([
        prev.shareClasses,
        prev.showRooms,
        prev.classes,
        prev.termLabel,
        prev.slots,
      ]) ===
        JSON.stringify([
          next.shareClasses,
          next.showRooms,
          next.classes,
          next.termLabel,
          next.slots,
        ]);
    if (same && !force) return Promise.resolve();
    var doc = Object.assign({}, next, { updatedAt: serverTime() });
    return db
      .collection("friendShare")
      .doc(me.uid)
      .set(doc)
      .then(function () {
        state.myShare = next;
      });
  }

  // ── Friend requests ──────────────────────────────────────────────────────
  function relation(uid) {
    if (uid === me.uid) return "me";
    if (
      state.friends.some(function (f) {
        return f.uid === uid;
      })
    )
      return "friend";
    if (
      state.incoming.some(function (r) {
        return r.fromUid === uid;
      })
    )
      return "incoming";
    if (
      state.outgoing.some(function (r) {
        return r.toUid === uid;
      })
    )
      return "outgoing";
    return "none";
  }

  function sendRequest(uid) {
    if (relation(uid) === "incoming") return accept(uid);
    var req = {
      fromUid: me.uid,
      toUid: uid,
      fromUsername: myProfile.username || "",
      fromDisplayName: myProfile.displayName || "",
      createdAt: serverTime(),
    };
    if (/^#[0-9a-fA-F]{3,8}$/.test(myProfile.avatarColor || ""))
      req.fromAvatarColor = myProfile.avatarColor;
    return db
      .collection("friendRequests")
      .doc(me.uid + "_" + uid)
      .set(req)
      .then(function () {
        notify(uid, "friend-request");
        toast(L("Request sent.", "تم إرسال الطلب."));
        return refresh();
      })
      .catch(fail);
  }

  function accept(fromUid) {
    var batch = db.batch();
    var friends = db.collection("friends");
    batch.set(friends.doc(me.uid).collection("list").doc(fromUid), {
      since: serverTime(),
    });
    batch.set(friends.doc(fromUid).collection("list").doc(me.uid), {
      since: serverTime(),
    });
    batch.delete(db.collection("friendRequests").doc(fromUid + "_" + me.uid));
    return batch
      .commit()
      .then(function () {
        notify(fromUid, "friend-accept");
        toast(L("You're friends now.", "أصبحتما أصدقاء."));
        return refresh();
      })
      .catch(fail);
  }

  function dropRequest(id, msg) {
    return db
      .collection("friendRequests")
      .doc(id)
      .delete()
      .then(function () {
        toast(msg);
        return refresh();
      })
      .catch(fail);
  }

  function unfriend(uid) {
    var f = state.friends.filter(function (x) {
      return x.uid === uid;
    })[0];
    if (
      !window.confirm(
        L(
          "Remove " +
            nameOf(f && f.profile) +
            " from your friends? You'll stop seeing each other's schedules.",
          "إزالة " +
            nameOf(f && f.profile) +
            " من أصدقائك؟ لن يرى أحدكما جدول الآخر بعد الآن.",
        ),
      )
    )
      return;
    var batch = db.batch();
    batch.delete(
      db.collection("friends").doc(me.uid).collection("list").doc(uid),
    );
    batch.delete(
      db.collection("friends").doc(uid).collection("list").doc(me.uid),
    );
    return batch
      .commit()
      .then(function () {
        state.openFriend = null;
        toast(L("Removed.", "تمت الإزالة."));
        return refresh();
      })
      .catch(fail);
  }

  function search(q) {
    q = String(q || "")
      .trim()
      .replace(/^@/, "");
    state.searchQuery = q;
    if (q.length < 2) {
      state.search = [];
      return renderSearch();
    }
    var low = q.toLowerCase();
    var users = db.collection("users");
    Promise.all([
      users
        .where("username", ">=", low)
        .where("username", "<=", low + "")
        .limit(8)
        .get()
        .catch(function () {
          return { docs: [] };
        }),
      users
        .where("displayName", ">=", q)
        .where("displayName", "<=", q + "")
        .limit(8)
        .get()
        .catch(function () {
          return { docs: [] };
        }),
    ]).then(function (r) {
      if (state.searchQuery !== q) return;
      var seen = {};
      state.search = r[0].docs
        .concat(r[1].docs)
        .filter(function (d) {
          if (seen[d.id] || d.id === me.uid) return false;
          var p = d.data() || {};
          if (!p.username) return false;
          if (p.privateAccount === true) return false; // private: not findable
          seen[d.id] = true;
          return true;
        })
        .slice(0, 8)
        .map(function (d) {
          return {
            uid: d.id,
            profile: Object.assign({ uid: d.id }, d.data()),
          };
        });
      renderSearch();
    });
  }

  // ── Free time and bookings ───────────────────────────────────────────────
  function mySlots() {
    var slots = (state.myShare && state.myShare.slots) || {};
    var today = todayStr();
    return Object.keys(slots)
      .map(function (id) {
        return Object.assign({ id: id }, slots[id]);
      })
      .filter(function (s) {
        return s.date >= today;
      })
      .sort(function (a, b) {
        return (a.date + a.start).localeCompare(b.date + b.start);
      });
  }

  function addSlot() {
    var date = $("fr-slot-date").value;
    var start = $("fr-slot-start").value;
    var end = $("fr-slot-end").value;
    var note = $("fr-slot-note").value.trim().slice(0, 80);
    var err = $("fr-slot-err");
    err.textContent = "";
    if (!date || date < todayStr())
      return (err.textContent = L(
        "Pick today or a later date.",
        "اختر اليوم أو تاريخًا لاحقًا.",
      ));
    if (mins(start) == null || mins(end) == null || mins(end) <= mins(start))
      return (err.textContent = L(
        "The end time must be after the start.",
        "يجب أن يكون وقت النهاية بعد البداية.",
      ));
    var now = new Date();
    if (
      date === todayStr() &&
      mins(end) <= now.getHours() * 60 + now.getMinutes()
    )
      return (err.textContent = L(
        "That time has already passed today.",
        "هذا الوقت انتهى اليوم.",
      ));
    var slots = Object.assign({}, (state.myShare && state.myShare.slots) || {});
    if (Object.keys(slots).length >= 60)
      return (err.textContent = L(
        "You can post up to 60 slots.",
        "يمكنك نشر 60 موعدًا كحد أقصى.",
      ));
    slots[newId()] = {
      date: date,
      start: start,
      end: end,
      note: note,
      booked: false,
    };
    var btn = $("fr-slot-add");
    btn.disabled = true;
    syncShare(true, { slots: slots })
      .then(function () {
        $("fr-slot-note").value = "";
        toast(
          L(
            "Free time posted. Your friends can book it.",
            "تم نشر وقت الفراغ. يمكن لأصدقائك حجزه.",
          ),
        );
        render();
      })
      .catch(fail)
      .then(function () {
        btn.disabled = false;
      });
  }

  function removeSlot(id) {
    var booked = state.ownerBookings.filter(function (b) {
      return b.slotId === id && b.status !== "declined";
    });
    if (
      booked.length &&
      !window.confirm(
        L(
          "Friends have asked for this slot. Remove it and decline their requests?",
          "طلب أصدقاؤك هذا الموعد. هل تريد حذفه ورفض طلباتهم؟",
        ),
      )
    )
      return;
    var slots = Object.assign({}, (state.myShare && state.myShare.slots) || {});
    delete slots[id];
    var batch = db.batch();
    booked.forEach(function (b) {
      batch.update(db.collection("bookings").doc(b.id), {
        status: "declined",
        updatedAt: serverTime(),
      });
    });
    batch
      .commit()
      .then(function () {
        booked.forEach(function (b) {
          notify(
            b.bookerUid,
            "booking-update",
            L("Declined: ", "مرفوض: ") +
              dateLabel(b.date) +
              " · " +
              clock(b.start),
          );
        });
        return syncShare(true, { slots: slots });
      })
      .then(refresh)
      .catch(fail);
  }

  function setSlotBooked(slotId, booked) {
    var slots = Object.assign({}, (state.myShare && state.myShare.slots) || {});
    if (!slots[slotId]) return Promise.resolve();
    slots[slotId] = Object.assign({}, slots[slotId], { booked: booked });
    return syncShare(true, { slots: slots });
  }

  function answerBooking(id, yes) {
    var b = state.ownerBookings.filter(function (x) {
      return x.id === id;
    })[0];
    if (!b) return;
    var batch = db.batch();
    batch.update(db.collection("bookings").doc(id), {
      status: yes ? "accepted" : "declined",
      updatedAt: serverTime(),
    });
    var others = yes
      ? state.ownerBookings.filter(function (x) {
          return x.slotId === b.slotId && x.id !== id && x.status === "pending";
        })
      : [];
    others.forEach(function (x) {
      batch.update(db.collection("bookings").doc(x.id), {
        status: "declined",
        updatedAt: serverTime(),
      });
    });
    var when = dateLabel(b.date) + " · " + clock(b.start);
    batch
      .commit()
      .then(function () {
        notify(
          b.bookerUid,
          "booking-update",
          (yes ? L("Accepted: ", "مقبول: ") : L("Declined: ", "مرفوض: ")) +
            when,
        );
        others.forEach(function (x) {
          notify(
            x.bookerUid,
            "booking-update",
            L("Declined: ", "مرفوض: ") + when,
          );
        });
        return yes ? setSlotBooked(b.slotId, true) : null;
      })
      .then(refresh)
      .catch(fail);
  }

  function cancelBooking(id, asOwner) {
    var list = asOwner ? state.ownerBookings : state.myBookings;
    var b = list.filter(function (x) {
      return x.id === id;
    })[0];
    if (!b) return;
    if (!window.confirm(L("Cancel this booking?", "إلغاء هذا الحجز؟"))) return;
    db.collection("bookings")
      .doc(id)
      .delete()
      .then(function () {
        var when = dateLabel(b.date) + " · " + clock(b.start);
        notify(
          asOwner ? b.bookerUid : b.ownerUid,
          "booking-update",
          L("Cancelled: ", "ملغى: ") + when,
        );
        return asOwner && b.status === "accepted"
          ? setSlotBooked(b.slotId, false)
          : null;
      })
      .then(function () {
        toast(L("Booking cancelled.", "تم إلغاء الحجز."));
        return refresh();
      })
      .catch(fail);
  }

  function book(friendUid, slotId) {
    var f = state.friends.filter(function (x) {
      return x.uid === friendUid;
    })[0];
    var slot = f && f.share && f.share.slots && f.share.slots[slotId];
    if (!slot) return;
    var noteEl = $("fr-note-" + slotId);
    var note = noteEl ? noteEl.value.trim().slice(0, 200) : "";
    db.collection("bookings")
      .doc(friendUid + "_" + slotId + "_" + me.uid)
      .set({
        ownerUid: friendUid,
        bookerUid: me.uid,
        slotId: slotId,
        date: slot.date,
        start: slot.start,
        end: slot.end,
        note: note,
        status: "pending",
        bookerUsername: myProfile.username || "",
        bookerDisplayName: myProfile.displayName || "",
        createdAt: serverTime(),
        updatedAt: serverTime(),
      })
      .then(function () {
        notify(
          friendUid,
          "booking-request",
          dateLabel(slot.date) +
            " · " +
            clock(slot.start) +
            (note ? " — " + note : ""),
        );
        toast(
          L(
            "Request sent. You'll be notified when they answer.",
            "تم إرسال الطلب. ستصلك إشعار عند الرد.",
          ),
        );
        return refresh();
      })
      .catch(function (e) {
        if (e && e.code === "permission-denied")
          toast(
            L(
              "That slot was just booked or removed.",
              "تم حجز هذا الموعد أو حذفه للتو.",
            ),
            true,
          );
        else fail(e);
        refresh();
      });
  }

  // ── Schedules: grid, classes in common, free together ──────────────────
  function busyByDay(classes) {
    var out = [[], [], [], [], []];
    (classes || []).forEach(function (c) {
      var s = mins(c.start),
        e = mins(c.end);
      if (s == null || e == null) return;
      (c.days || []).forEach(function (d) {
        d = dayIndex(d);
        if (d > -1) out[d].push([s, e]);
      });
    });
    return out;
  }

  function freeTogether(a, b) {
    var A = busyByDay(a),
      B = busyByDay(b),
      out = [];
    for (var d = 0; d < 5; d++) {
      var busy = A[d].concat(B[d]).sort(function (x, y) {
        return x[0] - y[0];
      });
      var t = FREE_FROM;
      busy.concat([[FREE_TO, FREE_TO]]).forEach(function (iv) {
        var s = Math.max(iv[0], FREE_FROM);
        if (s - t >= MIN_GAP && t < FREE_TO)
          out.push({ day: d, from: t, to: Math.min(s, FREE_TO) });
        t = Math.max(t, Math.min(iv[1], FREE_TO));
      });
    }
    return out;
  }

  /** The friend's week. `free` is freeTogether()'s list, drawn in the gaps. */
  function gridHtml(classes, common, free) {
    if (!classes || !classes.length) return "";
    var lo = 24 * 60,
      hi = 0;
    classes.forEach(function (c) {
      lo = Math.min(lo, mins(c.start));
      hi = Math.max(hi, mins(c.end));
    });
    free.forEach(function (g) {
      hi = Math.max(hi, g.to);
    });
    lo = Math.min(Math.floor(lo / 60) * 60, 8 * 60);
    hi = Math.max(Math.ceil(hi / 60) * 60, 15 * 60);
    var span = hi - lo;
    var hours = "";
    for (var h = lo; h < hi; h += 60)
      hours +=
        '<div class="fr-hour" style="top:' +
        ((h - lo) / span) * 100 +
        '%"><span>' +
        clock(h) +
        "</span></div>";
    var cols = "";
    for (var d = 0; d < 5; d++) {
      var blocks = "";
      free.forEach(function (g) {
        if (g.day !== d) return;
        var range = clock(g.from) + "–" + clock(g.to);
        var label = L("Both free", "متفرغان معًا");
        blocks +=
          '<div class="fr-free" style="top:' +
          ((g.from - lo) / span) * 100 +
          "%;height:" +
          ((g.to - g.from) / span) * 100 +
          '%" title="' +
          esc(label + " · " + range) +
          '"><b>' +
          label +
          "</b><span>" +
          range +
          "</span></div>";
      });
      classes.forEach(function (c) {
        if ((c.days || []).map(dayIndex).indexOf(d) < 0) return;
        var s = mins(c.start),
          e = mins(c.end);
        var shared = common.indexOf(courseCode(c.title)) > -1;
        blocks +=
          '<div class="fr-block' +
          (shared ? " shared" : "") +
          '" style="top:' +
          ((s - lo) / span) * 100 +
          "%;height:" +
          ((e - s) / span) * 100 +
          '%" title="' +
          esc(
            c.title +
              " · " +
              clock(s) +
              "–" +
              clock(e) +
              (c.room ? " · " + c.room : ""),
          ) +
          '"><b>' +
          esc(courseCode(c.title) || c.title) +
          "</b><span>" +
          clock(s) +
          "</span>" +
          (c.room ? "<span>" + esc(c.room) + "</span>" : "") +
          "</div>";
      });
      cols +=
        '<div class="fr-col"><div class="fr-colhead">' +
        dayName(d) +
        '</div><div class="fr-colbody">' +
        blocks +
        "</div></div>";
    }
    return (
      '<div class="fr-grid" style="--rows:' +
      span / 60 +
      '"><div class="fr-hours"><div class="fr-colhead"></div><div class="fr-colbody">' +
      hours +
      "</div></div>" +
      cols +
      "</div>"
    );
  }

  // ── Rendering ─────────────────────────────────────────────────────────────
  function badge(n) {
    return n ? ' <span class="fr-badge">' + n + "</span>" : "";
  }

  /** friends-social.js adds tabs (Activity, Duels, Asks, Folders,
   *  Leaderboard) and a strip on each friend's page through
   *  window.ShougFriendsExtra. */
  function extra(fn, arg) {
    var x = window.ShougFriendsExtra;
    try {
      return x && typeof x[fn] === "function" ? x[fn](arg) : null;
    } catch (e) {
      console.warn("[friends] extra", e);
      return null;
    }
  }

  function render() {
    var pendingForMe = state.ownerBookings.filter(function (b) {
      return b.status === "pending";
    }).length;
    var tabs = [
      [
        "friends",
        L("Friends", "الأصدقاء"),
        state.friends.length
          ? '<span class="fr-count">' + state.friends.length + "</span>"
          : "",
      ],
    ].concat(extra("tabs") || [], [
      ["requests", L("Requests", "الطلبات"), badge(state.incoming.length)],
      ["time", L("My free time", "وقت فراغي"), badge(pendingForMe)],
      ["bookings", L("My bookings", "حجوزاتي"), ""],
    ]);
    $("fr-tabs").innerHTML = tabs
      .map(function (t) {
        return (
          '<button class="fr-tab' +
          (state.tab === t[0] ? " active" : "") +
          '" data-tab="' +
          t[0] +
          '" type="button">' +
          t[1] +
          t[2] +
          "</button>"
        );
      })
      .join("");
    var body = $("fr-body");
    if (state.tab === "requests") body.innerHTML = requestsHtml();
    else if (state.tab === "time") body.innerHTML = timeHtml();
    else if (state.tab === "bookings") body.innerHTML = bookingsHtml();
    else if (extra("owns", state.tab))
      body.innerHTML = extra("html", state.tab);
    else
      body.innerHTML = state.openFriend
        ? friendHtml(state.openFriend)
        : friendsHtml();
    renderSearch();
  }

  function renderSearch() {
    var box = $("fr-results");
    if (!box) return;
    if (!state.searchQuery || state.searchQuery.length < 2) {
      box.innerHTML = "";
      return;
    }
    if (!state.search.length) {
      box.innerHTML =
        '<div class="fr-empty small">' +
        L(
          "No students match “" + esc(state.searchQuery) + "”.",
          "لا يوجد طلاب يطابقون “" + esc(state.searchQuery) + "”.",
        ) +
        "</div>";
      return;
    }
    box.innerHTML = state.search
      .map(function (r) {
        var rel = relation(r.uid);
        var action =
          rel === "friend"
            ? '<span class="fr-pill ok">' + L("Friends", "أصدقاء") + "</span>"
            : rel === "outgoing"
              ? '<span class="fr-pill">' +
                L("Requested", "تم الطلب") +
                "</span>"
              : rel === "incoming"
                ? '<button class="fr-btn primary" data-act="accept" data-uid="' +
                  esc(r.uid) +
                  '">' +
                  L("Accept", "قبول") +
                  "</button>"
                : '<button class="fr-btn primary" data-act="add" data-uid="' +
                  esc(r.uid) +
                  '">' +
                  L("Add friend", "إضافة صديق") +
                  "</button>";
        return (
          '<div class="fr-row">' +
          avatar(r.profile, 36) +
          '<div class="fr-who"><b>' +
          esc(nameOf(r.profile)) +
          "</b><span>@" +
          esc(r.profile.username) +
          (r.profile.major ? " · " + esc(r.profile.major) : "") +
          "</span></div>" +
          action +
          "</div>"
        );
      })
      .join("");
  }

  function myCodes() {
    var codes = {};
    classesFor(state.termId, false).forEach(function (c) {
      var k = courseCode(c.title);
      if (k) codes[k] = true;
    });
    return codes;
  }

  function friendsHtml() {
    if (!state.friends.length)
      return (
        '<div class="fr-empty"><b>' +
        L("No friends yet", "لا يوجد أصدقاء بعد") +
        "</b>" +
        L(
          "Search for a classmate by username above. Once they approve, you'll see each other's classes and free time.",
          "ابحث عن زميلك باسم المستخدم في الأعلى. بعد موافقته، سيرى كل منكما محاضرات الآخر وأوقات فراغه.",
        ) +
        "</div>"
      );
    var mine = myCodes();
    return (
      '<div class="fr-cards">' +
      state.friends
        .map(function (f) {
          var sh = f.share || {};
          var classes = sh.classes || [];
          var codes = {};
          classes.forEach(function (c) {
            var k = courseCode(c.title);
            if (k) codes[k] = true;
          });
          var common = Object.keys(codes).filter(function (k) {
            return mine[k];
          });
          var open = Object.keys(sh.slots || {}).filter(function (id) {
            var s = sh.slots[id];
            return s.date >= todayStr() && !s.booked;
          }).length;
          return (
            '<button class="fr-card" type="button" data-act="open" data-uid="' +
            esc(f.uid) +
            '">' +
            '<div class="fr-card-top">' +
            avatar(f.profile, 44) +
            '<div class="fr-who"><b>' +
            esc(nameOf(f.profile)) +
            "</b><span>@" +
            esc(f.profile.username || "") +
            "</span></div></div>" +
            '<div class="fr-card-stats">' +
            "<span>" +
            (sh.shareClasses === false || !f.share
              ? L("Classes not shared", "المحاضرات غير مشاركة")
              : Object.keys(codes).length + L(" courses", " مواد")) +
            "</span>" +
            (common.length
              ? '<span class="hl">' +
                common.length +
                L(" in common", " مشتركة") +
                "</span>"
              : "") +
            (open
              ? '<span class="ok">' +
                open +
                L(" free slots", " أوقات متاحة") +
                "</span>"
              : "") +
            "</div></button>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function friendHtml(uid) {
    var f = state.friends.filter(function (x) {
      return x.uid === uid;
    })[0];
    if (!f) {
      state.openFriend = null;
      return friendsHtml();
    }
    var sh = f.share || {};
    var classes = sh.classes || [];
    var mine = myCodes();
    var common = {};
    classes.forEach(function (c) {
      var k = courseCode(c.title);
      if (k && mine[k]) common[k] = true;
    });
    common = Object.keys(common);
    var myCls = classesFor(state.termId, false);
    var out =
      '<button class="fr-back" type="button" data-act="back">← ' +
      L("All friends", "كل الأصدقاء") +
      "</button>" +
      '<div class="fr-head">' +
      avatar(f.profile, 56) +
      '<div class="fr-who big"><b>' +
      esc(nameOf(f.profile)) +
      "</b><span>@" +
      esc(f.profile.username || "") +
      (f.profile.major ? " · " + esc(f.profile.major) : "") +
      "</span></div>" +
      '<button class="fr-btn ghost danger" type="button" data-act="unfriend" data-uid="' +
      esc(uid) +
      '">' +
      L("Remove friend", "إزالة الصديق") +
      "</button></div>";
    out += extra("friendHtml", uid) || "";

    // Classes
    out +=
      '<section class="fr-sec"><h3>' +
      L("Registered classes", "المحاضرات المسجلة") +
      (sh.termLabel ? " <small>" + esc(sh.termLabel) + "</small>" : "") +
      (sharedAgo(sh.updatedAt) ? ' <small class="fr-dimtxt">· ' + L("updated ", "حُدّث ") + sharedAgo(sh.updatedAt) + "</small>" : "") +
      "</h3>";
    if (!f.share)
      out +=
        '<div class="fr-empty small">' +
        L(
          "They haven't opened Friends yet, so nothing is shared.",
          "لم يفتح صفحة الأصدقاء بعد، لذا لا يوجد شيء مُشارك.",
        ) +
        "</div>";
    else if (sh.shareClasses === false)
      out +=
        '<div class="fr-empty small">' +
        L(
          "They chose not to share their classes.",
          "اختار عدم مشاركة محاضراته.",
        ) +
        "</div>";
    else if (!classes.length)
      out +=
        '<div class="fr-empty small">' +
        L(
          "No classes in their calendar for this term.",
          "لا توجد محاضرات في تقويمه لهذا الفصل.",
        ) +
        "</div>";
    else {
      if (common.length)
        out +=
          '<p class="fr-note"><span class="fr-key"></span>' +
          L("You're both taking ", "تدرسان معًا ") +
          "<b>" +
          esc(common.join(", ")) +
          "</b></p>";
      var both = myCls.length ? freeTogether(myCls, classes) : [];
      if (both.length)
        out +=
          '<p class="fr-note"><span class="fr-key free"></span>' +
          L("You're both free", "أنتما متفرغان معًا") +
          "</p>";
      out += gridHtml(classes, common, both);
      if (!myCls.length) {
        out +=
          '<p class="fr-note dim">' +
          L(
            "Add your own classes to your calendar to see when you're both free.",
            "أضف محاضراتك إلى تقويمك لترى متى تكونان متفرغين معًا.",
          ) +
          ' <a href="/academics/schedule-planner/">' +
          L("Schedule planner →", "مخطط الجدول ←") +
          "</a></p>";
      }
    }
    out += "</section>";

    // Free time to book
    var slots = Object.keys(sh.slots || {})
      .map(function (id) {
        return Object.assign({ id: id }, sh.slots[id]);
      })
      .filter(function (s) {
        return s.date >= todayStr();
      })
      .sort(function (a, b) {
        return (a.date + a.start).localeCompare(b.date + b.start);
      });
    out +=
      '<section class="fr-sec"><h3>' +
      L("Book their free time", "احجز من وقت فراغه") +
      "</h3>";
    if (!slots.length)
      out +=
        '<div class="fr-empty small">' +
        L(
          "No free time posted right now.",
          "لا توجد أوقات فراغ منشورة حاليًا.",
        ) +
        "</div>";
    else
      out += slots
        .map(function (s) {
          var mineB = state.myBookings.filter(function (b) {
            return b.ownerUid === uid && b.slotId === s.id;
          })[0];
          var right;
          if (mineB)
            right =
              statusPill(mineB.status) +
              (mineB.status !== "declined"
                ? ' <button class="fr-btn ghost" type="button" data-act="cancel-mine" data-id="' +
                  esc(mineB.id) +
                  '">' +
                  L("Cancel", "إلغاء") +
                  "</button>"
                : "");
          else if (s.booked)
            right = '<span class="fr-pill">' + L("Taken", "محجوز") + "</span>";
          else
            right =
              '<input class="fr-input sm" id="fr-note-' +
              esc(s.id) +
              '" maxlength="200" placeholder="' +
              esc(L("What for? (optional)", "لأي غرض؟ (اختياري)")) +
              '">' +
              '<button class="fr-btn primary" type="button" data-act="book" data-uid="' +
              esc(uid) +
              '" data-id="' +
              esc(s.id) +
              '">' +
              L("Book", "احجز") +
              "</button>";
          return (
            '<div class="fr-row slot"><div class="fr-when"><b>' +
            esc(dateLabel(s.date)) +
            "</b><span>" +
            clock(s.start) +
            "–" +
            clock(s.end) +
            (s.note ? " · " + esc(s.note) : "") +
            '</span></div><div class="fr-acts">' +
            right +
            "</div></div>"
          );
        })
        .join("");
    out += "</section>";
    return out;
  }

  function statusPill(s) {
    var map = {
      pending: ["", L("Waiting", "بانتظار الرد")],
      accepted: ["ok", L("Accepted", "مقبول")],
      declined: ["bad", L("Declined", "مرفوض")],
    };
    var m = map[s] || map.pending;
    return '<span class="fr-pill ' + m[0] + '">' + m[1] + "</span>";
  }

  function requestsHtml() {
    var out =
      '<section class="fr-sec"><h3>' +
      L("Asking to be your friend", "يطلبون صداقتك") +
      "</h3>";
    out += state.incoming.length
      ? state.incoming
          .map(function (r) {
            var p = {
              uid: r.fromUid,
              hasPhoto: true, // a request doesn't say, so look it up
              username: r.fromUsername,
              displayName: r.fromDisplayName,
              avatarColor: r.fromAvatarColor,
            };
            return (
              '<div class="fr-row">' +
              avatar(p, 36) +
              '<div class="fr-who"><b>' +
              esc(nameOf(p)) +
              "</b><span>@" +
              esc(r.fromUsername) +
              '</span></div><div class="fr-acts"><button class="fr-btn primary" type="button" data-act="accept" data-uid="' +
              esc(r.fromUid) +
              '">' +
              L("Approve", "موافقة") +
              '</button><button class="fr-btn ghost" type="button" data-act="decline" data-id="' +
              esc(r.id) +
              '">' +
              L("Decline", "رفض") +
              "</button></div></div>"
            );
          })
          .join("")
      : '<div class="fr-empty small">' +
        L("No requests right now.", "لا توجد طلبات حاليًا.") +
        "</div>";
    out +=
      '<p class="fr-note dim">' +
      L(
        "Approving lets them see the classes and free time you share. You can remove a friend at any time.",
        "الموافقة تسمح له برؤية محاضراتك وأوقات فراغك المُشارَكة. يمكنك إزالة الصديق في أي وقت.",
      ) +
      "</p></section>";
    out += '<section class="fr-sec"><h3>' + L("You asked", "طلباتك") + "</h3>";
    out += state.outgoing.length
      ? state.outgoing
          .map(function (r) {
            return (
              '<div class="fr-row">' +
              avatar(r.profile, 36) +
              '<div class="fr-who"><b>' +
              esc(nameOf(r.profile)) +
              "</b><span>@" +
              esc((r.profile || {}).username || "") +
              '</span></div><div class="fr-acts"><span class="fr-pill">' +
              L("Waiting", "بانتظار الرد") +
              '</span><button class="fr-btn ghost" type="button" data-act="withdraw" data-id="' +
              esc(r.id) +
              '">' +
              L("Withdraw", "سحب") +
              "</button></div></div>"
            );
          })
          .join("")
      : '<div class="fr-empty small">' +
        L("No pending requests.", "لا توجد طلبات معلقة.") +
        "</div>";
    return out + "</section>";
  }

  function timeHtml() {
    var set = currentSettings();
    var list = terms();
    var out =
      '<section class="fr-sec"><h3>' +
      L("What your friends see", "ما يراه أصدقاؤك") +
      "</h3>" +
      '<label class="fr-check"><input type="checkbox" id="fr-share-classes"' +
      (set.shareClasses ? " checked" : "") +
      "> " +
      L("Share my registered classes", "شارك محاضراتي المسجلة") +
      "</label>" +
      '<label class="fr-check"><input type="checkbox" id="fr-show-rooms"' +
      (set.showRooms ? " checked" : "") +
      (set.shareClasses ? "" : " disabled") +
      "> " +
      L("Include room numbers", "أظهر أرقام القاعات") +
      "</label>";
    if (list.length > 1)
      out +=
        '<label class="fr-field">' +
        L("Term", "الفصل") +
        ' <select class="fr-input sm" id="fr-term">' +
        list
          .map(function (t) {
            return (
              '<option value="' +
              esc(t) +
              '"' +
              (t === state.termId ? " selected" : "") +
              ">" +
              esc(termLabel(t)) +
              "</option>"
            );
          })
          .join("") +
        "</select></label>";
    var cls = classesFor(state.termId, false);
    out +=
      '<p class="fr-note dim">' +
      (cls.length
        ? L(
            "Sharing " + cls.length + " class meetings from your calendar.",
            "تتم مشاركة " + cls.length + " من محاضراتك من تقويمك.",
          )
        : L(
            "Your calendar has no classes yet.",
            "لا توجد محاضرات في تقويمك بعد.",
          )) +
      ' <a href="/academics/schedule-planner/">' +
      L(
        "Build or update it in the schedule planner →",
        "أنشئه أو حدّثه في مخطط الجدول ←",
      ) +
      "</a></p></section>";

    // Incoming bookings
    var pending = state.ownerBookings
      .filter(function (b) {
        return b.status !== "declined";
      })
      .sort(function (a, b) {
        return (a.date + a.start).localeCompare(b.date + b.start);
      });
    out +=
      '<section class="fr-sec"><h3>' +
      L("Friends asking for your time", "أصدقاء يطلبون وقتك") +
      "</h3>";
    out += pending.length
      ? pending
          .map(function (b) {
            var acts =
              b.status === "pending"
                ? '<button class="fr-btn primary" type="button" data-act="yes" data-id="' +
                  esc(b.id) +
                  '">' +
                  L("Accept", "قبول") +
                  '</button><button class="fr-btn ghost" type="button" data-act="no" data-id="' +
                  esc(b.id) +
                  '">' +
                  L("Decline", "رفض") +
                  "</button>"
                : statusPill(b.status) +
                  ' <button class="fr-btn ghost" type="button" data-act="cancel-owner" data-id="' +
                  esc(b.id) +
                  '">' +
                  L("Cancel", "إلغاء") +
                  "</button>";
            return (
              '<div class="fr-row slot"><div class="fr-when"><b>' +
              esc(b.bookerDisplayName || b.bookerUsername) +
              " · " +
              esc(dateLabel(b.date)) +
              "</b><span>" +
              clock(b.start) +
              "–" +
              clock(b.end) +
              (b.note ? " · “" + esc(b.note) + "”" : "") +
              '</span></div><div class="fr-acts">' +
              acts +
              "</div></div>"
            );
          })
          .join("")
      : '<div class="fr-empty small">' +
        L("No booking requests.", "لا توجد طلبات حجز.") +
        "</div>";
    out += "</section>";

    // Slots
    out +=
      '<section class="fr-sec"><h3>' +
      L("Post free time", "انشر وقت فراغك") +
      "</h3>" +
      '<div class="fr-form"><input class="fr-input" type="date" id="fr-slot-date" min="' +
      todayStr() +
      '" value="' +
      todayStr() +
      '">' +
      '<input class="fr-input" type="time" id="fr-slot-start" value="12:00" step="900">' +
      '<input class="fr-input" type="time" id="fr-slot-end" value="13:00" step="900">' +
      '<input class="fr-input grow" id="fr-slot-note" maxlength="80" placeholder="' +
      esc(
        L(
          "Where / what for (optional), e.g. Library, study session",
          "المكان / الغرض (اختياري)، مثل: المكتبة، مذاكرة",
        ),
      ) +
      '">' +
      '<button class="fr-btn primary" type="button" id="fr-slot-add">' +
      L("Post", "نشر") +
      "</button></div>" +
      '<div class="fr-err" id="fr-slot-err"></div>';
    var slots = mySlots();
    out += slots.length
      ? slots
          .map(function (s) {
            var asks = state.ownerBookings.filter(function (b) {
              return b.slotId === s.id && b.status === "pending";
            }).length;
            var who = state.ownerBookings.filter(function (b) {
              return b.slotId === s.id && b.status === "accepted";
            })[0];
            var status = who
              ? '<span class="fr-pill ok">' +
                L("Booked by ", "محجوز لـ ") +
                esc(who.bookerDisplayName || who.bookerUsername) +
                "</span>"
              : asks
                ? '<span class="fr-pill">' +
                  asks +
                  L(" asking", " طلبات") +
                  "</span>"
                : '<span class="fr-pill">' + L("Open", "متاح") + "</span>";
            return (
              '<div class="fr-row slot"><div class="fr-when"><b>' +
              esc(dateLabel(s.date)) +
              "</b><span>" +
              clock(s.start) +
              "–" +
              clock(s.end) +
              (s.note ? " · " + esc(s.note) : "") +
              '</span></div><div class="fr-acts">' +
              status +
              '<button class="fr-btn ghost" type="button" data-act="rm-slot" data-id="' +
              esc(s.id) +
              '">' +
              L("Remove", "حذف") +
              "</button></div></div>"
            );
          })
          .join("")
      : '<div class="fr-empty small">' +
        L("You haven't posted any free time.", "لم تنشر أي وقت فراغ بعد.") +
        "</div>";
    return out + "</section>";
  }

  function bookingsHtml() {
    var list = state.myBookings.slice().sort(function (a, b) {
      return (a.date + a.start).localeCompare(b.date + b.start);
    });
    var names = {};
    state.friends.forEach(function (f) {
      names[f.uid] = nameOf(f.profile);
    });
    var out =
      '<section class="fr-sec"><h3>' +
      L("Time you asked for", "الأوقات التي طلبتها") +
      "</h3>";
    out += list.length
      ? list
          .map(function (b) {
            return (
              '<div class="fr-row slot"><div class="fr-when"><b>' +
              esc(names[b.ownerUid] || L("Former friend", "صديق سابق")) +
              " · " +
              esc(dateLabel(b.date)) +
              "</b><span>" +
              clock(b.start) +
              "–" +
              clock(b.end) +
              (b.note ? " · “" + esc(b.note) + "”" : "") +
              '</span></div><div class="fr-acts">' +
              statusPill(b.status) +
              '<button class="fr-btn ghost" type="button" data-act="cancel-mine" data-id="' +
              esc(b.id) +
              '">' +
              (b.status === "declined"
                ? L("Dismiss", "إخفاء")
                : L("Cancel", "إلغاء")) +
              "</button></div></div>"
            );
          })
          .join("")
      : '<div class="fr-empty small">' +
        L(
          "You haven't booked anyone's time. Open a friend to see their free slots.",
          "لم تحجز وقت أحد بعد. افتح صفحة صديق لترى أوقات فراغه.",
        ) +
        "</div>";
    return out + "</section>";
  }

  // ── Events ────────────────────────────────────────────────────────────────
  function onClick(e) {
    var tab = e.target.closest(".fr-tab");
    if (tab) {
      state.tab = tab.dataset.tab;
      if (state.tab !== "friends") state.openFriend = null;
      return render();
    }
    if (e.target.id === "fr-slot-add") return addSlot();
    var el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    var act = el.dataset.act,
      uid = el.dataset.uid,
      id = el.dataset.id;
    if (act === "open") {
      state.tab = "friends";
      state.openFriend = uid;
      render();
      return window.scrollTo({
        top: $("fr-tabs").offsetTop - 80,
        behavior: "smooth",
      });
    }
    if (act === "back") {
      state.openFriend = null;
      return render();
    }
    if (act === "cancel-mine" || act === "cancel-owner") {
      if (act === "cancel-mine") {
        var mb = state.myBookings.filter(function (x) {
          return x.id === id;
        })[0];
        if (mb && mb.status === "declined")
          return db
            .collection("bookings")
            .doc(id)
            .delete()
            .then(refresh)
            .catch(fail);
      }
      return cancelBooking(id, act === "cancel-owner");
    }
    el.disabled = true;
    var done = {
      add: function () {
        return sendRequest(uid);
      },
      accept: function () {
        return accept(uid);
      },
      decline: function () {
        return dropRequest(id, L("Declined.", "تم الرفض."));
      },
      withdraw: function () {
        return dropRequest(id, L("Request withdrawn.", "تم سحب الطلب."));
      },
      unfriend: function () {
        return unfriend(uid);
      },
      book: function () {
        return book(uid, id);
      },
      yes: function () {
        return answerBooking(id, true);
      },
      no: function () {
        return answerBooking(id, false);
      },
      "rm-slot": function () {
        return removeSlot(id);
      },
    }[act];
    Promise.resolve(done && done()).then(function () {
      el.disabled = false;
    });
  }

  function onChange(e) {
    if (e.target.id === "fr-share-classes" || e.target.id === "fr-show-rooms") {
      syncShare(true, {
        shareClasses: $("fr-share-classes").checked,
        showRooms: $("fr-show-rooms").checked,
      })
        .then(function () {
          toast(L("Saved.", "تم الحفظ."));
          render();
        })
        .catch(fail);
    } else if (e.target.id === "fr-term") {
      state.termId = e.target.value;
      try {
        localStorage.setItem(TERM_KEY, state.termId);
      } catch (x) {}
      syncShare(true).then(render).catch(fail);
    }
  }

  // ── Boot ──────────────────────────────────────────────────────────────────
  function onUser(user) {
    me = user;
    db = fb.firestore();
    show("fr-loading");
    loadProfile(user.uid).then(function (p) {
      myProfile = p || {};
      if (!myProfile.username) return show("fr-noprofile");
      show("fr-app");
      $("fr-me").innerHTML =
        avatar(myProfile, 28) + "<span>@" + esc(myProfile.username) + "</span>";
      return refresh();
    });
  }

  function tabFromHash() {
    var h = location.hash.slice(1);
    if (!/^[a-z]+$/.test(h)) return;
    if (
      ["friends", "requests", "time", "bookings"].indexOf(h) > -1 ||
      extra("owns", h)
    ) {
      state.tab = h;
      state.openFriend = null;
    }
  }

  function start() {
    var root = $("fr-app");
    if (!root || start.done) return;
    start.done = true;
    tabFromHash();
    window.addEventListener("hashchange", function () {
      tabFromHash();
      if (me && myProfile.username) render();
    });
    window.ShougFriends = {
      state: state,
      render: render,
      refresh: refresh,
      toast: toast,
      fail: fail,
      avatar: avatar,
      nameOf: nameOf,
      esc: esc,
      L: L,
      clock: clock,
      dateLabel: dateLabel,
      myProfile: function () {
        return myProfile;
      },
      me: function () {
        return me;
      },
      setTab: function (t, friendUid) {
        state.tab = t;
        state.openFriend = friendUid || null;
        render();
      },
    };
    root.addEventListener("click", onClick);
    root.addEventListener("change", onChange);
    var q = $("fr-search"),
      timer;
    q.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        search(q.value);
      }, 250);
    });
    $("fr-signin").addEventListener("click", function () {
      if (typeof window.__shougOpenAuthModal === "function")
        window.__shougOpenAuthModal();
      else window.dispatchEvent(new CustomEvent("shoug:open-auth"));
    });
    new MutationObserver(function () {
      if (me && myProfile.username) render();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    fb.auth().onAuthStateChanged(function (u) {
      if (u) onUser(u);
      else {
        me = null;
        show("fr-signedout");
      }
    });
  }

  function waitForFirebase() {
    if (
      window.__shoug_fb &&
      window.__shoug_fb.apps &&
      window.__shoug_fb.apps.length
    ) {
      fb = window.__shoug_fb;
      return start();
    }
    window.addEventListener("shoug:fb", function () {
      fb = window.__shoug_fb;
      start();
    });
    setTimeout(function () {
      if (!fb) show("fr-signedout");
    }, 15000);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", waitForFirebase);
  else waitForFirebase();
})();
