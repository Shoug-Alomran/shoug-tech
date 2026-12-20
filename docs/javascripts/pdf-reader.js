/**
 * Reads a PDF of any size in the browser, for the transcript import. The file
 * itself is never uploaded: text() returns its text as table rows, and
 * images() returns one JPEG per page for scans with no text layer.
 * pdf.js (vendor/pdfjs, Apache-2.0) loads only when it is needed.
 */
(function () {
  "use strict";
  var BASE = "/javascripts/vendor/pdfjs/",
    lib = null;

  function open(file) {
    if (!lib) {
      lib = import(BASE + "pdf.min.mjs").then(function (pdfjs) {
        pdfjs.GlobalWorkerOptions.workerSrc = BASE + "pdf.worker.min.mjs";
        return pdfjs;
      });
      lib.catch(function () {
        lib = null;
      });
    }
    return Promise.all([lib, file.arrayBuffer()])
      .then(function (r) {
        return r[0].getDocument({ data: new Uint8Array(r[1]) }).promise;
      })
      .catch(function (e) {
        throw Error(
          e && e.name === "PasswordException"
            ? "This PDF has a password. Save a copy without one, or upload screenshots."
            : "This PDF could not be opened. Save it again as a PDF, or upload screenshots.",
        );
      });
  }

  // PDFs can store Arabic one letter at a time, so only a real gap between
  // pieces is a space. Arabic reads from the right, but numbers and Latin
  // words inside it still read from the left.
  function joinCell(cell) {
    cell.forEach(function (it, i) {
      it.space = i > 0 && it.x - cell[i - 1].end > it.size * 0.12;
    });
    function join(list, rtl) {
      return list.reduce(function (text, it, i) {
        var gap = i && (rtl ? list[i - 1].space : it.space);
        return text + (gap ? " " : "") + it.text;
      }, "");
    }
    var isRtl = cell.some(function (it) {
      return it.rtl;
    });
    if (!isRtl) return join(cell, false);
    var runs = [];
    cell.forEach(function (it) {
      var run = runs[runs.length - 1];
      if (run && !run[0].rtl && !it.rtl) run.push(it);
      else runs.push([it]);
    });
    return join(
      runs.reverse().map(function (run) {
        return { text: join(run, false), space: run[0].space };
      }),
      true,
    );
  }

  // Text pieces on the same height are one row; a wide gap starts a new cell.
  function rows(items) {
    var lines = [];
    items.forEach(function (it) {
      if (!it.str || !it.str.trim()) return;
      var size = Math.abs(it.transform[3]) || it.height || 10,
        y = it.transform[5],
        line = lines.find(function (l) {
          return Math.abs(l.y - y) < size * 0.4;
        });
      if (!line) lines.push((line = { y: y, items: [] }));
      line.items.push({
        x: it.transform[4],
        end: it.transform[4] + it.width,
        size: size,
        text: it.str.trim(),
        rtl: it.dir === "rtl",
      });
    });
    return lines
      .sort(function (a, b) {
        return b.y - a.y;
      })
      .map(function (line) {
        var cells = [],
          last = null;
        line.items
          .sort(function (a, b) {
            return a.x - b.x;
          })
          .forEach(function (it) {
            if (last && it.x - last.end < last.size * 0.6)
              cells[cells.length - 1].push(it);
            else cells.push([it]);
            last = it;
          });
        return (
          "| " +
          cells
            .map(function (cell) {
              return joinCell(cell);
            })
            .join(" | ") +
          " |"
        );
      });
  }

  // Runs work(page, number) on each page in turn, so memory stays small.
  function eachPage(file, work) {
    return open(file).then(function (doc) {
      var out = [],
        chain = Promise.resolve();
      function add(n) {
        chain = chain.then(function () {
          return doc.getPage(n).then(function (page) {
            return Promise.resolve(work(page, n)).then(function (result) {
              out.push(result);
              page.cleanup();
            });
          });
        });
      }
      for (var n = 1; n <= doc.numPages; n++) add(n);
      return chain.then(
        function () {
          doc.destroy();
          return out;
        },
        function (e) {
          doc.destroy();
          throw e;
        },
      );
    });
  }

  window.ShougPdf = {
    text: function (file) {
      return eachPage(file, function (page, n) {
        return page.getTextContent().then(function (content) {
          return { n: n, rows: rows(content.items) };
        });
      }).then(function (pages) {
        var size = 0,
          text = pages
            .map(function (p) {
              size += p.rows.join("").length;
              return "### Page " + p.n + "\n" + p.rows.join("\n");
            })
            .join("\n");
        return size < 120 ? "" : text;
      });
    },
    images: function (file) {
      return eachPage(file, function (page, n) {
        var one = page.getViewport({ scale: 1 }),
          view = page.getViewport({
            scale: Math.min(4, 2200 / Math.max(one.width, one.height)),
          }),
          canvas = document.createElement("canvas");
        canvas.width = Math.round(view.width);
        canvas.height = Math.round(view.height);
        return page
          .render({ canvasContext: canvas.getContext("2d"), viewport: view })
          .promise.then(function () {
            return new Promise(function (resolve, reject) {
              canvas.toBlob(
                function (blob) {
                  canvas.width = canvas.height = 0;
                  if (!blob) return reject(Error("Could not read page " + n));
                  resolve(
                    new File([blob], "page " + n + ".jpg", {
                      type: "image/jpeg",
                    }),
                  );
                },
                "image/jpeg",
                0.9,
              );
            });
          });
      });
    },
  };
})();
