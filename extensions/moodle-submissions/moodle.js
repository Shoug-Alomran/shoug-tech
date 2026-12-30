// Moodle's assignment page, which is also where Moodle lands after submitting.
// Reads the status, submission time, due date and names shown on the page, and
// keeps them in this browser until the SHOUG.TECH calendar collects them.
(function () {
  "use strict";
  var MONTHS =
    "january february march april may june july august september october november december".split(
      " ",
    );
  var DATE =
    "\\s*:?\\s*(?:[a-z]+,\\s*)?(\\d{1,2}) ([a-z]+) (\\d{4}), (\\d{1,2}):(\\d\\d)\\s*(am|pm)";

  // Moodle shows Riyadh time (UTC+3).
  function dateAfter(label, text) {
    var m = new RegExp(label + DATE, "i").exec(text);
    var month = m ? MONTHS.indexOf(m[2].toLowerCase()) : -1;
    if (month < 0) return "";
    var hour = (+m[4] % 12) + (/pm/i.test(m[6]) ? 12 : 0);
    return new Date(
      Date.UTC(+m[3], month, +m[1], hour - 3, +m[5]),
    ).toISOString();
  }
  function account() {
    var found = "";
    document.querySelectorAll("script:not([src])").forEach(function (s) {
      var m = /"userId":"?(\d+)/.exec(s.textContent);
      if (m) found = found || m[1];
    });
    var node = document.querySelector(
      "#nav-notification-popover-container[data-userid]",
    );
    return found || (node ? node.dataset.userid : "");
  }
  function read() {
    var id = new URLSearchParams(location.search).get("id") || "",
      text = document.body.innerText,
      start = text.search(/submission status\s*:?\s*submitted for grading/i);
    if (start < 0) return null;
    if (!/^\d+$/.test(id)) {
      var link = document.querySelector('a[href*="/mod/assign/view.php?id="]');
      id = link ? new URL(link.href).searchParams.get("id") : "";
    }
    var at = dateAfter("last modified", text.slice(start));
    if (!/^\d+$/.test(id || "") || !at) return null;
    var names = [document.title];
    document
      .querySelectorAll("h1, h2, .breadcrumb li, .breadcrumb-item")
      .forEach(function (n) {
        names.push(n.textContent);
      });
    return {
      id: id,
      at: at,
      due: dateAfter("\\bdue(?: date)?", text),
      user: account(),
      names: names
        .map(function (n) {
          return n.replace(/\s+/g, " ").trim().slice(0, 200);
        })
        .filter(function (n, i, all) {
          return n && all.indexOf(n) === i;
        })
        .slice(0, 20),
    };
  }
  function tell(message) {
    var box = document.createElement("div");
    box.setAttribute("role", "status");
    box.textContent = message;
    box.style.cssText =
      "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:99999;padding:12px 18px;border-radius:10px;background:#100a18;color:#fff;font:600 14px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)";
    document.body.appendChild(box);
    setTimeout(function () {
      box.remove();
    }, 6000);
  }

  var done = false;
  function check() {
    if (done) return;
    var found = read();
    if (!found) return;
    done = true;
    chrome.storage.local.get("subs", function (saved) {
      var subs = saved.subs || {},
        old = subs[found.id];
      if (old && old.at === found.at) return;
      subs[found.id] = found;
      chrome.storage.local.set({ subs: subs }, function () {
        tell("Submitted. SHOUG.TECH will mark it in your calendar.");
      });
    });
  }
  // The page's cards can appear a moment after it loads.
  [0, 1500, 4000, 8000].forEach(function (ms) {
    setTimeout(check, ms);
  });
})();
