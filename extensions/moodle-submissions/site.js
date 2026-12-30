// The SHOUG.TECH calendar. Hands over waiting submissions; moodle-sync.js
// marks them and answers with the ones it has dealt with.
(function () {
  "use strict";
  function send() {
    chrome.storage.local.get("subs", function (saved) {
      var subs = saved.subs || {},
        waiting = Object.keys(subs)
          .map(function (id) {
            return subs[id];
          })
          .filter(function (s) {
            return !s.done;
          });
      if (waiting.length)
        window.postMessage(
          { type: "shoug-moodle-submissions", list: waiting },
          location.origin,
        );
    });
  }
  window.addEventListener("message", function (e) {
    if (e.source !== window || !e.data) return;
    if (e.data.type === "shoug-moodle-ready") send();
    if (e.data.type !== "shoug-moodle-done" || !Array.isArray(e.data.list))
      return;
    chrome.storage.local.get("subs", function (saved) {
      var subs = saved.subs || {};
      e.data.list.forEach(function (d) {
        var s = d && subs[d.id];
        // Submitted again meanwhile: still waiting.
        if (s && s.at === d.at) s.done = true;
      });
      chrome.storage.local.set({ subs: subs });
    });
  });
  // Submitted while the calendar is open in another tab.
  chrome.storage.onChanged.addListener(send);
  send();
})();
