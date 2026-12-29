/**
 * Uploaded profile photos on every page: the header's account button, page
 * comments and the friends widget.
 *
 * profile-photos.js reads and draws the photos, but only the account and
 * community pages load it. The current firebase-auth.js loads it too, but the
 * live site serves an older copy from the course-access Worker, which knows
 * nothing about photos. This file is added to every page by
 * functions/_middleware.js and works with either copy.
 */
(function () {
  "use strict";
  if (window.__shougAvatarPhotos || window.top !== window.self) return;
  window.__shougAvatarPhotos = true;

  var AVATARS = "#shoug-user-avatar, .scmt-av, [data-photo-uid]";
  var photos = null; // promise of window.__shougPhotos
  var uids = {}; // username -> promise of a uid; usernames never change hands
  var done = new WeakSet();

  function loadPhotos() {
    if (!photos)
      photos = new Promise(function (resolve, reject) {
        if (window.__shougPhotos) return resolve(window.__shougPhotos);
        var script = document.createElement("script");
        script.src = "/javascripts/profile-photos.js?v=3";
        script.onload = function () {
          resolve(window.__shougPhotos);
        };
        script.onerror = reject;
        document.head.appendChild(script);
      });
    return photos;
  }

  function me() {
    var fb = window.__shoug_fb;
    return fb ? fb.auth().currentUser : null;
  }

  // The student's own photo, which they see even while it's hidden from others.
  function header(avatar, user) {
    loadPhotos()
      .then(function (api) {
        return api.own(user.uid);
      })
      .then(function (photo) {
        // An avatar replaced meanwhile gets its own turn from the observer.
        if (!photo || !avatar.isConnected) return;
        var img = document.createElement("img");
        img.id = "shoug-user-avatar";
        img.className = "shoug-user-avatar-img";
        img.alt = "";
        img.setAttribute("data-clarity-mask", "true");
        img.src = photo.image;
        done.add(img);
        avatar.replaceWith(img);
      })
      .catch(function () {});
  }

  function uidOf(username) {
    if (!uids[username])
      uids[username] = window.__shoug_fb
        .firestore()
        .collection("usernames")
        .doc(username)
        .get()
        .then(function (doc) {
          return doc.exists ? doc.data().uid : null;
        });
    return uids[username];
  }

  // The older firebase-auth.js doesn't say whose avatar a comment has. These
  // show what other students see, the student's own included.
  function comment(avatar, user) {
    var item = avatar.closest(".scmt-item");
    var name = item && item.querySelector(".scmt-uname");
    var username = name ? name.textContent.trim().replace(/^@/, "") : "";
    if (item && !username) return;
    (!item || item.querySelector(".scmt-del")
      ? Promise.resolve(user.uid)
      : uidOf(username)
    )
      .then(function (uid) {
        if (!uid) return;
        avatar.setAttribute("data-photo-uid", uid);
        return loadPhotos();
      })
      .catch(function () {});
  }

  function scan() {
    var user = me();
    if (!user) return;
    document.querySelectorAll(AVATARS).forEach(function (avatar) {
      if (done.has(avatar)) return;
      done.add(avatar);
      if (avatar.id === "shoug-user-avatar") header(avatar, user);
      else if (avatar.hasAttribute("data-photo-uid"))
        loadPhotos().catch(function () {});
      else comment(avatar, user);
    });
  }

  function start() {
    window.__shoug_fb.auth().onAuthStateChanged(function (user) {
      if (user) scan();
    });
    var waiting = false;
    new MutationObserver(function () {
      if (waiting) return;
      waiting = true;
      setTimeout(function () {
        waiting = false;
        scan();
      }, 50);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (window.__shoug_fb) start();
  else window.addEventListener("shoug:fb", start, { once: true });
})();
