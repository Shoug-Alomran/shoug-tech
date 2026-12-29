/**
 * Profile photos students upload themselves.
 *
 * Each one is a small JPEG in Firestore, profilePhotos/{uid}:
 *   { image: "data:image/jpeg;base64,...", public: bool, audience?, updatedAt }
 * Who can read it: any student while `public` is true; otherwise the people its
 * owner follows ("following") or their approved friends ("friends"); without
 * an audience, only the owner. The rules in firebase/firestore.rules enforce
 * that, not this script. The profile's `hasPhoto` says somebody else may see
 * one, so pages don't look for the rest.
 *
 * The uncropped picture is kept in users/{uid}/private/photo, which only its
 * owner can ever read, so the crop can be adjusted later.
 *
 * Pages keep drawing the usual avatar and add an attribute, and the photo is
 * put over it when the avatar scrolls into view:
 *   data-photo-uid="UID"  the photo other students see
 *   data-photo-own        the signed-in student's own photo, whoever can see it
 */
(function () {
  "use strict";
  if (window.__shougPhotos) return;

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

  function isImage(value) {
    return typeof value === "string" && IMAGE.test(value);
  }

  function originalRef(uid) {
    return window.firebase
      .firestore()
      .collection("users")
      .doc(uid)
      .collection("private")
      .doc("photo");
  }

  /** {image, audience}; audience: everyone, following, friends or me. */
  function valid(data) {
    if (!data || !isImage(data.image)) return null;
    var limited = data.audience === "following" || data.audience === "friends";
    return {
      image: data.image,
      audience:
        data.public === true ? "everyone" : limited ? data.audience : "me",
    };
  }

  function photoOf(uid) {
    if (!seen[uid])
      seen[uid] = ref(uid)
        .get()
        .then(function (doc) {
          var photo = valid(doc.exists && doc.data());
          return photo && photo.audience !== "me" ? photo.image : null;
        })
        // No photo, or not for this student: the rules refuse both the same way.
        .catch(function () {
          return null;
        });
    return seen[uid];
  }

  /** The student's own photo, {image, audience} or null. */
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
        JSON.stringify({
          at: Date.now(),
          photo: photo && {
            image: photo.image,
            public: photo.audience === "everyone",
            audience: photo.audience,
          },
        }),
      );
    } catch (e) {}
  }

  /** The student's uncropped picture and crop, {image, view} or null. */
  function original(uid) {
    return originalRef(uid)
      .get()
      .then(function (doc) {
        var data = doc.exists && doc.data();
        return data && isImage(data.image)
          ? {
              image: data.image,
              view: { x: data.x, y: data.y, zoom: data.zoom },
            }
          : null;
      });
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
        photoOf(el.getAttribute("data-photo-uid")).then(function (image) {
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
        // avatar-photos.js marks avatars that are already on the page.
        if (record.type === "attributes") return find(record.target);
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) find(node);
        });
      });
    }).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-photo-uid"],
    });
  }

  // ── Saving ───────────────────────────────────────────────────────────────

  /**
   * Adds saving (or, with null, removing) the photo to a Firestore batch. The
   * uncropped picture is written only when photo.original says it changed.
   */
  function addToBatch(batch, uid, photo) {
    if (!photo) {
      batch.delete(ref(uid));
      batch.delete(originalRef(uid));
      return;
    }
    var now = window.firebase.firestore.FieldValue.serverTimestamp();
    var data = {
      image: photo.image,
      public: photo.audience === "everyone",
      updatedAt: now,
    };
    if (photo.audience === "following" || photo.audience === "friends")
      data.audience = photo.audience;
    batch.set(ref(uid), data);
    if (photo.original)
      batch.set(originalRef(uid), {
        image: photo.original.image,
        x: photo.original.view.x,
        y: photo.original.view.y,
        zoom: photo.original.view.zoom,
        updatedAt: now,
      });
  }

  window.__shougPhotos = {
    own: own,
    original: original,
    addToBatch: addToBatch,
    remember: remember,
  };

  if (document.body) watch();
  else document.addEventListener("DOMContentLoaded", watch);
})();
