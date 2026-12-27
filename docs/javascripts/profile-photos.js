/**
 * Profile photos students upload themselves.
 *
 * Each one is a small JPEG in Firestore, profilePhotos/{uid}:
 *   { image: "data:image/jpeg;base64,...", public: bool, updatedAt }
 * A hidden photo (public: false) can be read only by its owner; the rules in
 * firebase/firestore.rules enforce that, not this script. The profile's
 * `hasPhoto` says a public one exists, so pages don't look for the rest.
 *
 * Pages keep drawing the usual avatar and add an attribute, and the photo is
 * put over it when the avatar scrolls into view:
 *   data-photo-uid="UID"  the photo other students see
 *   data-photo-own        the signed-in student's own photo, hidden or not
 */
(function () {
  "use strict";
  if (window.__shougPhotos) return;

  var SIZE = 256;
  var MAX_CHARS = 60000; // the rules allow 80,000
  var OWN_KEY = "shoug-own-photo-";
  var OWN_TTL_MS = 10 * 60 * 1000;
  var IMAGE = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
  var MARKED = "[data-photo-uid], [data-photo-own]";
  var seen = {}; // uid -> promise of an image or null, for this page only

  // ── Reading ──────────────────────────────────────────────────────────────

  var signedIn = new Promise(function (resolve) {
    function listen() {
      window.firebase.auth().onAuthStateChanged(function (user) {
        if (user) return resolve(user);
        // Signed out: leave no photo behind on a shared computer.
        try {
          Object.keys(localStorage).forEach(function (key) {
            if (key.indexOf(OWN_KEY) === 0) localStorage.removeItem(key);
          });
        } catch (e) {}
      });
    }
    if (window.__shoug_fb) listen();
    else window.addEventListener("shoug:fb", listen, { once: true });
  });

  function ref(uid) {
    return window.firebase.firestore().collection("profilePhotos").doc(uid);
  }

  function valid(data) {
    return data && typeof data.image === "string" && IMAGE.test(data.image)
      ? { image: data.image, public: data.public === true }
      : null;
  }

  function publicPhoto(uid) {
    if (!seen[uid])
      seen[uid] = ref(uid)
        .get()
        .then(function (doc) {
          var photo = valid(doc.exists && doc.data());
          return photo && photo.public ? photo.image : null;
        })
        // No photo, or a hidden one: the rules refuse both the same way.
        .catch(function () {
          return null;
        });
    return seen[uid];
  }

  /** The student's own photo, {image, public} or null. */
  function own(uid, fresh) {
    if (!fresh)
      try {
        var saved = JSON.parse(localStorage.getItem(OWN_KEY + uid) || "null");
        if (saved && Date.now() - saved.at < OWN_TTL_MS)
          return Promise.resolve(valid(saved.photo));
      } catch (e) {}
    return ref(uid)
      .get()
      .then(function (doc) {
        var photo = valid(doc.exists && doc.data());
        remember(uid, photo);
        return photo;
      });
  }

  function remember(uid, photo) {
    try {
      localStorage.setItem(
        OWN_KEY + uid,
        JSON.stringify({ at: Date.now(), photo: photo }),
      );
    } catch (e) {}
  }

  // ── Showing ──────────────────────────────────────────────────────────────

  function show(el, image) {
    if (!image) return;
    var img = document.createElement("img");
    img.alt = "";
    // Keeps students' faces out of Microsoft Clarity session replays.
    img.setAttribute("data-clarity-mask", "true");
    img.style.cssText =
      "width:100%;height:100%;display:block;object-fit:cover;border-radius:inherit";
    // Only once it has loaded, so a broken one leaves the avatar in place.
    img.onload = function () {
      el.style.padding = "0";
      el.style.overflow = "hidden";
      el.replaceChildren(img);
    };
    img.src = image;
  }

  function load(el) {
    signedIn.then(function (user) {
      if (el.hasAttribute("data-photo-own"))
        own(user.uid)
          .then(function (photo) {
            show(el, photo && photo.image);
          })
          .catch(function () {});
      else
        publicPhoto(el.getAttribute("data-photo-uid")).then(function (image) {
          show(el, image);
        });
    });
  }

  var inView = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        inView.unobserve(entry.target);
        load(entry.target);
      });
    },
    { rootMargin: "200px" },
  );

  function find(root) {
    if (root.matches && root.matches(MARKED)) inView.observe(root);
    root.querySelectorAll(MARKED).forEach(function (el) {
      inView.observe(el);
    });
  }

  function watch() {
    find(document);
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) find(node);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  // ── Uploading ────────────────────────────────────────────────────────────

  /**
   * A chosen file as a small square JPEG. Redrawing it also drops everything
   * else the file carried, such as where a phone photo was taken.
   */
  function prepare(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type))
        return reject(new Error("type"));
      if (file.size > 20 * 1024 * 1024) return reject(new Error("size"));
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var side = Math.min(img.naturalWidth, img.naturalHeight);
        if (!side) return reject(new Error("type"));
        var canvas = document.createElement("canvas");
        canvas.width = canvas.height = SIZE;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff"; // behind transparent pictures
        ctx.fillRect(0, 0, SIZE, SIZE);
        ctx.imageSmoothingQuality = "high";
        // The middle square; in tall photos a little higher, where faces are.
        ctx.drawImage(
          img,
          (img.naturalWidth - side) / 2,
          (img.naturalHeight - side) * 0.35,
          side,
          side,
          0,
          0,
          SIZE,
          SIZE,
        );
        for (var quality = 0.88; quality > 0.3; quality -= 0.12) {
          var image = canvas.toDataURL("image/jpeg", quality);
          if (image.length <= MAX_CHARS) return resolve(image);
        }
        reject(new Error("size"));
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("type"));
      };
      img.src = url;
    });
  }

  /** Adds saving (or, with null, removing) the photo to a Firestore batch. */
  function addToBatch(batch, uid, photo) {
    if (!photo) return batch.delete(ref(uid));
    batch.set(ref(uid), {
      image: photo.image,
      public: photo.public === true,
      updatedAt: window.firebase.firestore.FieldValue.serverTimestamp(),
    });
  }

  window.__shougPhotos = {
    own: own,
    prepare: prepare,
    addToBatch: addToBatch,
    remember: remember,
  };

  if (document.body) watch();
  else document.addEventListener("DOMContentLoaded", watch);
})();
