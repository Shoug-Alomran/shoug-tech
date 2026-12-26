/**
 * Claim free ETHCS303 access (/learn/ethics/).
 *
 * The administrator grants access by email on /admin/instructors/
 * (ethicsGrants/{email}). Signed in here with that verified email, the student
 * claims it: one batch writes an approved order marked granted: true to
 * courseTransfers/{uid} (the shape the course-access Worker checks) and marks
 * the grant claimed. firebase/firestore.rules enforces every field.
 */
(function () {
  "use strict";
  var T = window.Teach;
  var el = T.el,
    t = T.t;
  var root = document.getElementById("ip-root");
  var COURSE = "/academics/humanities/ethcs303/";
  var NOTE = "Access granted by the administrator (no payment).";
  var fb, db;

  T.applyTheme();
  T.ready().then(function (f) {
    fb = f;
    db = fb.firestore();
    fb.auth().onAuthStateChanged(show);
  });

  function box(title, text, actions) {
    T.clear(root).appendChild(
      el(
        "div",
        { class: "ip-gate" },
        el("div", { class: "ip-gate-box" }, [
          el("h1", { text: title }),
          el("p", { text: text }),
          actions
            ? el(
                "div",
                {
                  style:
                    "display:flex;gap:8px;flex-wrap:wrap;justify-content:center",
                },
                actions,
              )
            : null,
        ]),
      ),
    );
  }
  function btn(label, onclick, primary) {
    return el("button", {
      type: "button",
      class: "ip-btn" + (primary ? " ip-btn-primary" : ""),
      text: label,
      onclick: onclick,
    });
  }
  function openCourse() {
    return el("a", {
      class: "ip-btn ip-btn-primary",
      href: COURSE,
      text: t("افتح الكورس", "Open the course"),
    });
  }
  function signOut() {
    return btn(t("دخول بحساب ثاني", "Use another account"), function () {
      fb.auth().signOut();
    });
  }

  function show(user) {
    var title = t("تفعيل كورس الأخلاقيات", "Unlock ETHCS303");
    if (!user)
      return box(
        title,
        t(
          "سجّل دخولك بالإيميل اللي أُعطي الصلاحية.",
          "Sign in with the email that was given access.",
        ),
        [btn(t("تسجيل الدخول", "Sign in"), T.signIn, true)],
      );
    if (!user.email)
      return box(
        title,
        t("هذا الحساب ما له إيميل.", "This account has no email address."),
        [signOut()],
      );
    if (!user.emailVerified)
      return box(
        title,
        t(
          "وثّق إيميلك " +
            user.email +
            " أولاً من الرسالة اللي وصلتك، وبعدها حدّث الصفحة.",
          "Verify " +
            user.email +
            " first using the email we sent you, then reload this page.",
        ),
        [
          btn(
            t("إرسال رسالة التوثيق", "Send verification email"),
            function (e) {
              e.currentTarget.disabled = true;
              user
                .sendEmailVerification()
                .then(function () {
                  T.toast(t("تم الإرسال.", "Sent."));
                })
                .catch(T.fail);
            },
            true,
          ),
          btn(t("تحديث", "Reload"), function () {
            location.reload();
          }),
        ],
      );
    T.clear(root).appendChild(el("div", { class: "ip-loading" }));
    var mail = user.email.toLowerCase();
    var orderRef = db.collection("courseTransfers").doc(user.uid);
    var grantRef = db.collection("ethicsGrants").doc(mail);
    Promise.all([orderRef.get(), grantRef.get()])
      .then(function (r) {
        var order = r[0].exists ? r[0].data() : null,
          grant = r[1].exists ? r[1].data() : null;
        if (order && order.status === "approved")
          return box(
            t("عندك صلاحية", "You have access"),
            t(
              "الكورس مفتوح لحسابك.",
              "The course is unlocked for your account.",
            ),
            [openCourse()],
          );
        if (!grant || (grant.claimedBy && grant.claimedBy !== user.uid))
          return box(
            title,
            t(
              "ما فيه صلاحية مجانية على " +
                mail +
                ". تأكد إنك داخل بنفس الإيميل اللي أعطيته للمسؤول.",
              "There's no free access for " +
                mail +
                ". Make sure you're signed in with the email you gave the administrator.",
            ),
            [signOut()],
          );
        var name =
          String(user.displayName || grant.name || mail.split("@")[0])
            .trim()
            .slice(0, 120) || mail.slice(0, 120);
        var ts = fb.firestore.FieldValue.serverTimestamp();
        var batch = db.batch();
        batch.set(orderRef, {
          uid: user.uid,
          email: user.email,
          fullName: name,
          phone: "",
          course: "ethics",
          amount: 32500,
          currency: "SAR",
          status: "approved",
          receipt: "",
          submittedAt: ts,
          reviewedAt: ts,
          reviewedBy: grant.grantedBy,
          reviewNote: NOTE,
          granted: true,
        });
        batch.update(grantRef, { claimedBy: user.uid, claimedAt: ts });
        return batch.commit().then(function () {
          box(
            t("تم التفعيل", "Access unlocked"),
            t(
              "الكورس صار مفتوح لحسابك " + mail + ".",
              "The course is now unlocked for " + mail + ".",
            ),
            [openCourse()],
          );
        });
      })
      .catch(function (e) {
        box(t("تعذّر التفعيل", "Couldn't unlock"), T.errorText(e), [
          btn(
            t("حاول مرة ثانية", "Try again"),
            function () {
              show(fb.auth().currentUser);
            },
            true,
          ),
        ]);
      });
  }
})();
