/**
 * Reads transcript files for the transcript page and My Plan: any number of
 * PDFs or images, any size. Nothing is saved here.
 *
 *   ShougTranscriptReader.read(files, user, onTick) -> Promise of
 *     { rows: [{ code, title, letter, hours, term, prep, flag }],
 *       summary, skipped, failed: ["message"] }
 *   ShougTranscriptReader.ungraded(rows) -> rows with no grade that should have
 *     one: from before the transcript's newest semester, or long over
 */
(function () {
  "use strict";
  var AR = window.ShougAcademicRecord;
  if (!AR || window.ShougTranscriptReader) return;
  var ENDPOINT =
    window.SHOUG_TRANSCRIPT_ENDPOINT ||
    "https://shoug-tech.shoug-alomran.workers.dev/v1/transcript-import";
  var UPLOAD_MAX = 5 * 1024 * 1024;

  function isPdf(file) {
    return file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  }
  // Phone photos are often over 5 MB; shrink them to a size the model reads well.
  function shrinkImage(file) {
    if (isPdf(file) || !/^image\//.test(file.type))
      return Promise.resolve(file);
    return new Promise(function (resolve) {
      var url = URL.createObjectURL(file),
        img = new Image();
      img.onload = function () {
        var scale = Math.min(1, 2600 / Math.max(img.width, img.height));
        if (scale === 1 && file.size <= 1.5 * 1024 * 1024) {
          URL.revokeObjectURL(url);
          resolve(file);
          return;
        }
        var canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas
          .getContext("2d")
          .drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        canvas.toBlob(
          function (blob) {
            resolve(
              blob
                ? new File([blob], "transcript.jpg", { type: "image/jpeg" })
                : file,
            );
          },
          "image/jpeg",
          0.9,
        );
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        resolve(file);
      };
      img.src = url;
    });
  }

  function send(file, token, tries) {
    var data = new FormData();
    data.append("file", file, file.name || "transcript");
    return fetch(ENDPOINT, {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
      body: data,
    }).then(function (response) {
      return response
        .json()
        .catch(function () {
          return {};
        })
        .then(function (body) {
          if (response.ok) return body;
          if (response.status === 401)
            throw Error(
              "You are signed in, but the transcript service could not verify your session. Refresh the page and try again; your file was not imported.",
            );
          if (response.status === 429 && (tries || 0) < 4)
            return new Promise(function (resolve) {
              setTimeout(resolve, 20000);
            }).then(function () {
              return send(file, token, (tries || 0) + 1);
            });
          if (response.status === 429)
            throw Error(
              "You have read several transcripts in a short time. Wait a minute and try again.",
            );
          var failure = Error(
            (body.error || "Could not read transcript.") +
              (file.name ? " (" + file.name + ")" : ""),
          );
          failure.scan = body.scan === true;
          throw failure;
        });
    });
  }

  // A few requests at a time, however many pages there are.
  var reading = 0,
    waiting = [];
  function inTurn(work) {
    return new Promise(function (resolve, reject) {
      waiting.push(function () {
        reading++;
        work()
          .then(resolve, reject)
          .then(function () {
            reading--;
            if (waiting.length) waiting.shift()();
          });
      });
      if (reading < 3) waiting.shift()();
    });
  }
  function attempt(file, token) {
    return inTurn(function () {
      return send(file, token);
    }).catch(function (error) {
      return { failed: error };
    });
  }
  // Resolves to one result per request. A PDF over the upload limit is read
  // here and only its text is sent; a scan goes page by page.
  function readFile(file, token) {
    if (!isPdf(file))
      return attempt(file, token).then(function (r) {
        return [r];
      });
    function scan() {
      return window.ShougPdf.images(file).then(function (pages) {
        return Promise.all(
          pages.map(function (page) {
            return attempt(page, token);
          }),
        );
      });
    }
    return (
      file.size <= UPLOAD_MAX
        ? attempt(
            file.type === "application/pdf"
              ? file
              : new File([file], file.name, { type: "application/pdf" }),
            token,
          ).then(function (r) {
            return r.failed && r.failed.scan ? scan() : [r];
          })
        : window.ShougPdf.text(file).then(function (text) {
            if (!text) return scan();
            return attempt(
              new File([text], file.name, { type: "text/plain" }),
              token,
            ).then(function (r) {
              return [r];
            });
          })
    ).catch(function (error) {
      return [{ failed: error }];
    });
  }

  // Rows from every page in one list; the summary is the latest totals.
  function merge(results) {
    var out = { rows: [], summary: null, skipped: 0, failed: [] },
      seen = {},
      bodies = results.filter(function (r) {
        if (r.failed) out.failed.push(r.failed.message);
        return !r.failed;
      });
    if (!bodies.length) throw results[0].failed;
    bodies.forEach(function (body) {
      out.skipped += Number(body.skipped) || 0;
      (body.courses || [])
        .concat(body.inProgress || [])
        .forEach(function (course) {
          var code = AR.courseCode(course.code),
            row = {
              code: code,
              title: String(course.title || ""),
              letter: String(course.grade || ""),
              hours: Number(course.hours),
              term: String(course.term),
              prep: Boolean(course.prep) || AR.isPrep(code),
              flag: course.flag || "",
            },
            // A pass and a W or F are two attempts, even when a misread
            // heading puts them in one semester.
            missed = Boolean(row.letter) && !AR.passed(row.letter),
            key = row.code + "|" + row.term + (missed ? "|missed" : ""),
            at = seen[key];
          if (at === undefined) {
            seen[key] = out.rows.length;
            out.rows.push(row);
          } else if (
            (out.rows[at].flag && !row.flag) ||
            (!out.rows[at].letter && row.letter)
          )
            out.rows[at] = row;
        });
      var sm = body.summary;
      if (
        sm &&
        sm.cumulativeGpa !== null &&
        sm.cumulativeGpa !== undefined &&
        (!out.summary || (sm.earnedHours || 0) > (out.summary.earnedHours || 0))
      )
        out.summary = sm;
    });
    out.rows.forEach(function (row) {
      if (
        row.letter &&
        !AR.passed(row.letter) &&
        seen[row.code + "|" + row.term] !== undefined
      ) {
        var pass = out.rows[seen[row.code + "|" + row.term]];
        if (pass.letter) row.flag = pass.flag = "term";
      }
    });
    out.rows.sort(function (a, b) {
      return a.term.localeCompare(b.term);
    });
    return out;
  }

  function read(files, user, onTick) {
    var started = Date.now(),
      timer = null;
    return Promise.all(files.map(shrinkImage))
      .then(function (ready) {
        var images = false;
        ready.forEach(function (file) {
          if (isPdf(file)) return;
          images = true;
          if (
            ["image/jpeg", "image/png", "image/webp"].indexOf(file.type) < 0 ||
            file.size > UPLOAD_MAX
          )
            throw Error(
              "This browser could not convert that photo. Upload a PDF, JPG or PNG, or a screenshot of the transcript.",
            );
        });
        function tick() {
          if (onTick) onTick(Math.round((Date.now() - started) / 1000), images);
        }
        tick();
        timer = setInterval(tick, 1000);
        return user.getIdToken(true).then(function (token) {
          return Promise.all(
            ready.map(function (file) {
              return readFile(file, token);
            }),
          );
        });
      })
      .then(function (lists) {
        return merge([].concat.apply([], lists));
      })
      .finally(function () {
        clearInterval(timer);
      });
  }

  window.ShougTranscriptReader = {
    read: read,
    ungraded: function (rows) {
      // Grades for the semester that just ended can still be on their way.
      var recent = AR.prevTerm(AR.termForDate()),
        newest = rows.reduce(function (t, r) {
          return r.term > t ? r.term : t;
        }, "");
      return rows.filter(function (r) {
        return !r.letter && (r.term < newest || r.term < recent);
      });
    },
  };
})();
