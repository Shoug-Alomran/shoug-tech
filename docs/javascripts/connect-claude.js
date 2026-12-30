/**
 * /account/claude/: how to connect Claude, the approval step Claude sends
 * students to (?request=...), and Disconnect. The other side is
 * workers/claude-connector/.
 */
(function () {
  "use strict";
  var API = "https://mcp.shoug-tech.com/connect/";
  var T = {
    title: ["Connect Claude", "ربط Claude"],
    lead: [
      "Let Claude use everything here to help you study: course material, your calendar and your grades.",
      "دعي Claude يستخدم كل ما في الموقع لمساعدتك في الدراسة: محتوى المواد وتقويمك ودرجاتك.",
    ],
    signinText: [
      "Sign in to SHOUG.TECH to connect your own account.",
      "سجلي الدخول إلى SHOUG.TECH لربط حسابك.",
    ],
    signin: ["Sign in", "تسجيل الدخول"],
    allowTitle: [
      "Allow {app} to use your account?",
      "السماح لـ {app} باستخدام حسابك؟",
    ],
    as: ["Signed in as", "الحساب:"],
    can: ["It will be able to:", "سيتمكن من:"],
    can1: [
      "Search and read the site's free course material",
      "البحث في محتوى المواد المجاني وقراءته",
    ],
    can2: [
      "See your calendar, classes, absences, exams and to-dos",
      "رؤية تقويمك ومحاضراتك وغيابك واختباراتك ومهامك",
    ],
    can3: [
      "See your grades, transcript, degree and study plans, study planner chats, bookmarks, saved mistakes and mock exam results",
      "رؤية درجاتك وسجلك الأكاديمي وخططك ومحادثات مخطط الدراسة ومفضلاتك وأخطائك المحفوظة ونتائج الاختبارات التجريبية",
    ],
    can4: [
      "Add assignments, exams, events and study sessions to your calendar",
      "إضافة واجبات واختبارات وأحداث وجلسات مذاكرة إلى تقويمك",
    ],
    cannot: [
      "It can't edit or delete anything, or see other students' information.",
      "لا يمكنه تعديل أي شيء أو حذفه، ولا رؤية معلومات الطالبات الأخريات.",
    ],
    privacy: [
      "What Claude reads becomes part of your Claude chat. Disconnecting stops new access but doesn't remove it from past chats.",
      "ما يقرؤه Claude يصبح جزءًا من محادثتك معه. إلغاء الربط يوقف الوصول الجديد ولا يحذفه من المحادثات السابقة.",
    ],
    allow: ["Allow", "سماح"],
    deny: ["Cancel", "إلغاء"],
    how: ["How to connect", "طريقة الربط"],
    s1: [
      "Press Connect Claude below. Claude opens with everything filled in.",
      "اضغطي ربط Claude أدناه، وسيفتح Claude والبيانات معبأة.",
    ],
    s2: [
      "Add the connector in Claude, then press Connect.",
      "أضيفي الموصل في Claude ثم اضغطي Connect.",
    ],
    s3: [
      "You'll come back here. Press Allow.",
      "ستعودين إلى هنا، فاضغطي سماح.",
    ],
    manual: ["Button not working?", "الزر لا يعمل؟"],
    manualText: [
      "In Claude, open Customize, then Connectors, add a custom connector and paste this address. On a Team or Enterprise plan, an owner has to add it first.",
      "في Claude، افتحي Customize ثم Connectors، وأضيفي موصلًا مخصصًا والصقي هذا العنوان. في خطط Team وEnterprise يجب أن يضيفه المالك أولًا.",
    ],
    free: [
      "Works on every Claude plan. Free accounts can add one custom connector.",
      "يعمل مع جميع خطط Claude. تتيح الحسابات المجانية موصلًا مخصصًا واحدًا.",
    ],
    copy: ["Copy address", "نسخ العنوان"],
    copied: ["Copied", "تم النسخ"],
    connected: ["Claude is connected", "Claude مرتبط بحسابك"],
    disconnectText: [
      "Disconnecting stops Claude from using your account right away. If you removed SHOUG.TECH inside Claude, disconnect here too, then connect again.",
      "إلغاء الربط يمنع Claude من استخدام حسابك فورًا. إذا حذفتِ SHOUG.TECH من داخل Claude، فألغي الربط هنا أيضًا ثم اربطيه من جديد.",
    ],
    disconnect: ["Disconnect", "إلغاء الربط"],
    disconnected: ["Disconnected.", "تم إلغاء الربط."],
    working: ["One moment...", "لحظة..."],
    denied: [
      "Nothing was connected. You can close this page.",
      "لم يتم الربط. يمكنك إغلاق هذه الصفحة.",
    ],
    expired: [
      "This request has expired. Go back to Claude and press Connect again.",
      "انتهت صلاحية هذا الطلب. عودي إلى Claude واضغطي Connect مرة أخرى.",
    ],
    signed_out: [
      "Sign in again, then retry.",
      "سجلي الدخول مجددًا ثم حاولي مرة أخرى.",
    ],
    failed: [
      "That didn't work. Try again in a moment.",
      "لم ينجح ذلك. حاولي بعد قليل.",
    ],
  };
  var $ = function (id) {
      return document.getElementById(id);
    },
    request = new URLSearchParams(location.search).get("request") || "",
    user = null,
    app = "Claude",
    status = "";

  function t(k) {
    var ar = (document.documentElement.lang || "").indexOf("ar") === 0;
    return T[k][ar ? 1 : 0].replace("{app}", app);
  }
  function paint() {
    document.querySelectorAll("[data-t]").forEach(function (n) {
      n.textContent = t(n.dataset.t);
    });
    $("approve-title").textContent = t("allowTitle");
    $("status").textContent = status ? t(status) : "";
  }
  function say(k) {
    status = k;
    paint();
  }
  function call(action, body) {
    return fetch(API + action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(function (r) {
      return r.json().then(function (b) {
        if (!r.ok) throw b.error;
        return b;
      });
    });
  }
  function problem(e) {
    say(e === "expired" || e === "signed_out" ? e : "failed");
  }
  function info(tries) {
    return call("info", { request: request }).catch(function (e) {
      // The request can take a moment to be readable everywhere.
      if (e !== "expired" || !tries) throw e;
      return new Promise(function (r) {
        setTimeout(r, 1200);
      }).then(function () {
        return info(tries - 1);
      });
    });
  }
  // The tabs and buttons on other pages read this (account-nav.js).
  var KEY = "shoug-claude";
  function remember(on) {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ uid: user.uid, on: on, at: Date.now() }),
      );
    } catch (e) {}
    document.dispatchEvent(new CustomEvent("shoug:claude"));
  }
  function remembered() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || "null");
      return Boolean(saved && saved.uid === user.uid && saved.on);
    } catch (e) {
      return false;
    }
  }
  // Connected: that card replaces the steps.
  function showConnected(on) {
    $("title").dataset.t = on ? "connected" : "title";
    paint();
    $("connected").hidden = !on;
    $("setup").hidden = on;
  }
  function show(u) {
    user = u;
    $("signin").hidden = Boolean(u);
    $("title").dataset.t = "title";
    $("approve").hidden = $("connected").hidden = true;
    $("setup").hidden = Boolean(request);
    say("");
    if (!u) return;
    if (request) {
      $("who").textContent = u.email || u.displayName || "";
      info(2)
        .then(function (b) {
          if (user !== u || !request) return;
          app = b.app;
          $("approve").hidden = false;
          paint();
        })
        .catch(problem);
      return;
    }
    showConnected(remembered());
    u.getIdToken()
      .then(function (token) {
        return call("list", { idToken: token });
      })
      .then(function (b) {
        // Signed out or switched accounts while waiting.
        if (user !== u) return;
        remember(b.connections.length > 0);
        showConnected(b.connections.length > 0);
      })
      .catch(function () {});
  }

  $("signin-btn").addEventListener("click", function () {
    if (window.__shougOpenAuthModal) window.__shougOpenAuthModal();
  });
  $("allow").addEventListener("click", function () {
    $("allow").disabled = $("deny").disabled = true;
    say("working");
    call("approve", { request: request, refreshToken: user.refreshToken })
      .then(function (b) {
        remember(true);
        location.replace(b.redirectTo);
      })
      .catch(function (e) {
        $("allow").disabled = $("deny").disabled = false;
        problem(e);
      });
  });
  $("deny").addEventListener("click", function () {
    request = "";
    history.replaceState(null, "", location.pathname);
    $("approve").hidden = true;
    say("denied");
  });
  $("copy").addEventListener("click", function () {
    navigator.clipboard.writeText($("address").textContent).then(function () {
      say("copied");
    });
  });
  $("disconnect").addEventListener("click", function () {
    $("disconnect").disabled = true;
    user
      .getIdToken()
      .then(function (token) {
        return call("revoke", { idToken: token });
      })
      .then(function () {
        remember(false);
        showConnected(false);
        say("disconnected");
      })
      .catch(problem)
      .then(function () {
        $("disconnect").disabled = false;
      });
  });
  new MutationObserver(paint).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  paint();

  function start() {
    window.__shoug_fb.auth().onAuthStateChanged(show);
  }
  if (window.__shoug_fb) start();
  else {
    window.addEventListener("shoug:fb", start, { once: true });
    if (window.__shougLoadFirebaseAuth) window.__shougLoadFirebaseAuth(false);
  }
})();
