/**
 * Choosing which part of a picture becomes the profile photo: drag to move,
 * zoom with the slider, wheel, pinch or keyboard. Used by the edit form on
 * /community/profile/; storing and showing photos is profile-photos.js.
 *
 * A view is { x, y, zoom }: the middle of the chosen square as fractions of
 * the picture, and how far it is zoomed in (1 = the largest square that fits).
 */
(function () {
  "use strict";
  if (window.__shougPhotoAdjuster) return;

  var SIZE = 256;
  var MAX_CHARS = 60000; // the rules allow 80,000
  var SOURCE_SIDE = 1280;
  var SOURCE_MAX_CHARS = 480000; // the rules allow 500,000
  var MAX_ZOOM = 4;

  function clamp(n, low, high) {
    return Math.min(high, Math.max(low, n));
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        if (img.naturalWidth && img.naturalHeight) resolve(img);
        else reject(new Error("type"));
      };
      img.onerror = function () {
        reject(new Error("type"));
      };
      img.src = src;
    });
  }

  /** Part of a picture as a JPEG no longer than maxChars. */
  function toJpeg(img, part, width, height, maxChars) {
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff"; // behind transparent pictures
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, part.x, part.y, part.w, part.h, 0, 0, width, height);
    for (var quality = 0.88; quality > 0.3; quality -= 0.12) {
      var image = canvas.toDataURL("image/jpeg", quality);
      if (image.length <= maxChars) return image;
    }
    throw new Error("size");
  }

  /**
   * A chosen file as a JPEG small enough to keep. Redrawing it also drops
   * everything else the file carried, such as where a phone photo was taken.
   */
  function fromFile(file) {
    if (!file || !/^image\//.test(file.type))
      return Promise.reject(new Error("type"));
    if (file.size > 20 * 1024 * 1024) return Promise.reject(new Error("size"));
    var url = URL.createObjectURL(file);
    return loadImage(url)
      .then(function (img) {
        var w = img.naturalWidth;
        var h = img.naturalHeight;
        var scale = Math.min(1, SOURCE_SIDE / Math.max(w, h));
        return toJpeg(
          img,
          { x: 0, y: 0, w: w, h: h },
          Math.max(1, Math.round(w * scale)),
          Math.max(1, Math.round(h * scale)),
          SOURCE_MAX_CHARS,
        );
      })
      .finally(function () {
        URL.revokeObjectURL(url);
      });
  }

  /**
   * Shows the adjuster in `box`. Resolves to { result, focus }; result() gives
   * { image, view } for the square chosen so far.
   */
  function open(box, source, view, labels) {
    return loadImage(source).then(function (img) {
      var w = img.naturalWidth;
      var h = img.naturalHeight;
      var fit = Math.min(w, h);
      // Without a saved view: the middle, a little higher in tall photos,
      // where faces are.
      var x = view ? view.x : 0.5;
      var y = view ? view.y : ((h - fit) * 0.35 + fit / 2) / h;
      var zoom = view ? view.zoom : 1;

      var stage = document.createElement("div");
      stage.className = "photo-stage";
      stage.dir = "ltr";
      stage.tabIndex = 0;
      stage.setAttribute("role", "group");
      stage.setAttribute("aria-label", labels.stage);
      stage.setAttribute("aria-describedby", "photo-stage-hint");
      img.alt = "";
      img.draggable = false;
      img.setAttribute("data-clarity-mask", "true");
      stage.appendChild(img);

      var zoomLabel = document.createElement("label");
      zoomLabel.className = "photo-zoom";
      zoomLabel.textContent = labels.zoom;
      var slider = document.createElement("input");
      slider.type = "range";
      slider.min = 1;
      slider.max = MAX_ZOOM;
      slider.step = 0.01;
      zoomLabel.appendChild(slider);

      var hint = document.createElement("p");
      hint.id = "photo-stage-hint";
      hint.className = "photo-hint";
      hint.textContent = labels.hint;
      box.replaceChildren(stage, zoomLabel, hint);

      function side() {
        return fit / zoom;
      }
      // Screen pixels for each pixel of the picture.
      function scale() {
        return (stage.clientWidth || SIZE) / side();
      }

      function draw() {
        var half = side() / 2;
        x = clamp(x, half / w, 1 - half / w);
        y = clamp(y, half / h, 1 - half / h);
        var s = scale();
        img.style.width = w * s + "px";
        img.style.height = h * s + "px";
        img.style.transform =
          "translate(" +
          (half - x * w) * s +
          "px," +
          (half - y * h) * s +
          "px)";
        slider.value = zoom;
        slider.setAttribute("aria-valuetext", Math.round(zoom * 100) + "%");
      }

      function move(dx, dy) {
        x -= dx / scale() / w;
        y -= dy / scale() / h;
        draw();
      }

      /** Zooms, keeping what is at (px, py) from the stage's middle in place. */
      function zoomTo(value, px, py) {
        var before = scale();
        zoom = clamp(value, 1, MAX_ZOOM);
        var shift = 1 / before - 1 / scale();
        x += ((px || 0) * shift) / w;
        y += ((py || 0) * shift) / h;
        draw();
      }

      function fromMiddle(clientX, clientY) {
        var r = stage.getBoundingClientRect();
        return [clientX - r.left - r.width / 2, clientY - r.top - r.height / 2];
      }

      // One finger or the mouse moves the picture; two fingers also zoom it.
      var held = new Map();
      function grip() {
        var points = Array.from(held.values());
        var a = points[0];
        var b = points[1] || a;
        return {
          x: (a.x + b.x) / 2,
          y: (a.y + b.y) / 2,
          gap: Math.hypot(a.x - b.x, a.y - b.y),
        };
      }
      stage.addEventListener("pointerdown", function (e) {
        if (e.button || held.size === 2) return;
        stage.setPointerCapture(e.pointerId);
        held.set(e.pointerId, { x: e.clientX, y: e.clientY });
      });
      stage.addEventListener("pointermove", function (e) {
        if (!held.has(e.pointerId)) return;
        var was = grip();
        held.set(e.pointerId, { x: e.clientX, y: e.clientY });
        var now = grip();
        move(now.x - was.x, now.y - was.y);
        if (was.gap && now.gap) {
          var at = fromMiddle(now.x, now.y);
          zoomTo((zoom * now.gap) / was.gap, at[0], at[1]);
        }
      });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(
        function (type) {
          stage.addEventListener(type, function (e) {
            held.delete(e.pointerId);
          });
        },
      );
      stage.addEventListener(
        "wheel",
        function (e) {
          e.preventDefault();
          var at = fromMiddle(e.clientX, e.clientY);
          var lines = e.deltaMode === 1 ? 30 : 1;
          var step = clamp(e.deltaY * lines, -100, 100);
          zoomTo(zoom * Math.exp(-step / 500), at[0], at[1]);
        },
        { passive: false },
      );
      stage.addEventListener("keydown", function (e) {
        var step = e.shiftKey ? 30 : 8;
        if (e.key === "ArrowLeft") move(-step, 0);
        else if (e.key === "ArrowRight") move(step, 0);
        else if (e.key === "ArrowUp") move(0, -step);
        else if (e.key === "ArrowDown") move(0, step);
        else if (e.key === "+" || e.key === "=") zoomTo(zoom * 1.1);
        else if (e.key === "-") zoomTo(zoom / 1.1);
        else return;
        e.preventDefault();
      });
      slider.addEventListener("input", function () {
        zoomTo(Number(slider.value));
      });
      new ResizeObserver(draw).observe(stage);
      draw();

      return {
        focus: function () {
          stage.focus();
        },
        result: function () {
          var part = side();
          return {
            image: toJpeg(
              img,
              { x: x * w - part / 2, y: y * h - part / 2, w: part, h: part },
              SIZE,
              SIZE,
              MAX_CHARS,
            ),
            view: { x: x, y: y, zoom: zoom },
          };
        },
      };
    });
  }

  window.__shougPhotoAdjuster = { fromFile: fromFile, open: open };
})();
