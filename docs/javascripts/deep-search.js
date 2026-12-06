/**
 * Full-text search across every page, slide and PDF page of the site.
 *
 * Index: /search/data/, built by scripts/build_deep_search_index.py.
 *   meta.json  documents, course names, first term of each term chunk
 *   t<N>.json  term -> "doc:p.p;doc:p" postings, sorted and range-split
 *   p<N>.json  passage text, fetched only for documents being shown
 *
 * A query loads meta.json once, then only the one or two term chunks that can
 * hold each word. Passage text for snippets is loaded per result page.
 *
 *   ShougDeepSearch.query("bits cs331") -> Promise<result>
 *   ShougDeepSearch.passages(docIdx, [p...]) -> Promise<[[at, heading, text]]>
 *   ShougDeepSearch.snippet(text, result) -> {html, count}
 *   ShougDeepSearch.link(doc, passage, result) -> URL that opens the spot
 */
(function () {
  "use strict";

  if (window.ShougDeepSearch) return;

  var BASE = "/search/data/";
  var meta = null;
  var metaPromise = null;
  var chunkCache = {};
  var bundleCache = {};
  var STOP = {};
  var WORD = /[\p{L}\p{N}]+/gu;
  var PREFIX_LIMIT = 120; // terms one word may expand to ("comp" -> computer, ...)

  function fetchJson(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status + " " + url);
      return r.json();
    });
  }

  function load() {
    if (!metaPromise) {
      metaPromise = fetch(BASE + "meta.json", { cache: "no-cache" })
        .then(function (r) {
          if (!r.ok) throw new Error("index missing");
          return r.json();
        })
        .then(function (data) {
          meta = data;
          (data.stop || []).forEach(function (w) {
            STOP[w] = true;
          });
          return data;
        })
        .catch(function (err) {
          metaPromise = null;
          throw err;
        });
    }
    return metaPromise;
  }

  /* Must match normalize() in build_deep_search_index.py. */
  function normalize(text) {
    return String(text)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{Mn}/gu, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ـ/g, "");
  }

  function words(text) {
    return normalize(text).match(WORD) || [];
  }

  function chunk(n) {
    if (!chunkCache[n])
      chunkCache[n] = fetchJson(BASE + "t" + n + ".json?v=" + meta.v).catch(
        function (e) {
          delete chunkCache[n];
          throw e;
        },
      );
    return chunkCache[n];
  }

  function bundle(n) {
    if (!bundleCache[n])
      bundleCache[n] = fetchJson(BASE + "p" + n + ".json?v=" + meta.v).catch(
        function (e) {
          delete bundleCache[n];
          throw e;
        },
      );
    return bundleCache[n];
  }

  /* Term chunks that can hold terms in [lo, hi]. */
  function chunksFor(lo, hi) {
    var firsts = meta.t;
    var out = [];
    for (var i = 0; i < firsts.length; i++) {
      var start = firsts[i];
      var next = i + 1 < firsts.length ? firsts[i + 1] : null;
      if (start > hi) break;
      if (next !== null && next <= lo) continue;
      out.push(i);
    }
    return out;
  }

  /* Plural / singular forms tried for a word. */
  function variants(w) {
    var v = [w];
    if (w.length > 4 && /ies$/.test(w)) v.push(w.slice(0, -3) + "y");
    if (w.length > 4 && /(s|x|ch|sh)es$/.test(w)) v.push(w.slice(0, -2));
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) v.push(w.slice(0, -1));
    if (!/s$/.test(w)) v.push(w + "s");
    if (/y$/.test(w) && w.length > 3) v.push(w.slice(0, -1) + "ies");
    if (/(s|x|ch|sh)$/.test(w)) v.push(w + "es");
    return v;
  }

  /* Index terms that a query word matches: its plural/singular forms, and for
     words of 4+ letters anything that starts with it (bit -> bit, bits;
     encrypt -> encryption, encrypted). */
  function matchTerms(w) {
    var forms = variants(w);
    var prefix = w.length >= 4;
    var lo = forms.slice().sort()[0];
    var hi = forms.reduce(function (m, f) {
      return f > m ? f : m;
    }, "");
    if (prefix && w + "￿" > hi) hi = w + "￿";
    var ids = chunksFor(lo, hi);
    return Promise.all(ids.map(chunk)).then(function (chunks) {
      var hits = {};
      var extra = [];
      chunks.forEach(function (c) {
        forms.forEach(function (f) {
          if (c[f] !== undefined) hits[f] = c[f];
        });
        if (prefix) {
          for (var t in c) {
            if (!hits[t] && t.lastIndexOf(w, 0) === 0) extra.push(t);
          }
        }
      });
      extra.sort(function (a, b) {
        return a.length - b.length || (a < b ? -1 : 1);
      });
      extra.slice(0, PREFIX_LIMIT).forEach(function (t) {
        chunks.some(function (c) {
          if (c[t] !== undefined) {
            hits[t] = c[t];
            return true;
          }
          return false;
        });
      });
      return hits;
    });
  }

  /* "3:0.4;9:2" -> {3: [0, 4], 9: [2]} merged into map */
  function addPostings(map, post) {
    post.split(";").forEach(function (part) {
      var c = part.indexOf(":");
      var d = +part.slice(0, c);
      var ps = part.slice(c + 1).split(".");
      var set = map[d] || (map[d] = {});
      for (var i = 0; i < ps.length; i++) set[ps[i]] = 1;
    });
  }

  /**
   * Resolves to {
   *   query, words, terms, partial, courseFilter,
   *   docs: [{d, doc, passages: [p...], score}],  most relevant first
   *   total: matching passages, courses: {code: passages}, kinds: {kind: passages}
   * }
   */
  function query(q, opts) {
    opts = opts || {};
    return load().then(function () {
      var all = words(q);
      var courseFilter = opts.course ? [opts.course.toUpperCase()] : [];
      var qwords = [];
      all.forEach(function (w) {
        var code = w.toUpperCase();
        if (meta.courses.hasOwnProperty(code) && all.length > 1) {
          courseFilter.push(code);
        } else if (w.length >= 2 && !STOP[w] && qwords.indexOf(w) === -1) {
          qwords.push(w);
        }
      });
      var empty = {
        query: q,
        words: qwords,
        terms: [],
        docs: [],
        total: 0,
        courses: {},
        kinds: {},
        courseFilter: courseFilter,
        partial: false,
      };
      if (!qwords.length) return empty;

      return Promise.all(qwords.map(matchTerms)).then(function (perWord) {
        var terms = [];
        var maps = perWord.map(function (hits) {
          var map = {};
          for (var t in hits) {
            terms.push(t);
            addPostings(map, hits[t]);
          }
          return map;
        });

        // Passages holding every word; failing that, any word, ranked by how
        // many of the words they hold.
        var hitCount = {};
        maps.forEach(function (map) {
          for (var d in map)
            for (var p in map[d]) {
              var key = d + ":" + p;
              hitCount[key] = (hitCount[key] || 0) + 1;
            }
        });
        var need = maps.length;
        var keys = Object.keys(hitCount);
        var partial = false;
        var chosen = keys.filter(function (k) {
          return hitCount[k] === need;
        });
        if (!chosen.length && need > 1) {
          partial = true;
          chosen = keys;
        }

        var byDoc = {};
        chosen.forEach(function (k) {
          var c = k.indexOf(":");
          var d = +k.slice(0, c);
          (byDoc[d] || (byDoc[d] = [])).push(+k.slice(c + 1));
        });

        var docs = [];
        var courses = {};
        var kinds = {};
        var total = 0;
        Object.keys(byDoc).forEach(function (key) {
          var d = +key;
          var doc = meta.d[d];
          var course = doc[2] || "";
          if (courseFilter.length && courseFilter.indexOf(course || "~") === -1)
            return;
          var ps = byDoc[d].sort(function (a, b) {
            return a - b;
          });
          courses[course] = (courses[course] || 0) + ps.length;
          if (opts.kind && doc[3] !== opts.kind) return;
          kinds[doc[3]] = (kinds[doc[3]] || 0) + ps.length;
          var best = 0;
          ps.forEach(function (p) {
            best = Math.max(best, hitCount[d + ":" + p]);
          });
          var titleHit = qwords.some(function (w) {
            return normalize(doc[1]).indexOf(w) !== -1;
          });
          docs.push({
            d: d,
            doc: doc,
            passages: ps,
            score:
              best * 1000 + (titleHit ? 500 : 0) + Math.min(ps.length, 400),
          });
        });
        if (opts.kind) {
          // Kind counts should reflect the course filter but not the kind filter.
          kinds = {};
          Object.keys(byDoc).forEach(function (key) {
            var doc = meta.d[+key];
            if (
              courseFilter.length &&
              courseFilter.indexOf(doc[2] || "~") === -1
            )
              return;
            kinds[doc[3]] = (kinds[doc[3]] || 0) + byDoc[key].length;
          });
        }
        docs.sort(function (a, b) {
          return b.score - a.score || a.d - b.d;
        });
        docs.forEach(function (x) {
          total += x.passages.length;
        });
        return {
          query: q,
          words: qwords,
          terms: terms,
          docs: docs,
          total: total,
          courses: courses,
          kinds: kinds,
          courseFilter: courseFilter,
          partial: partial,
        };
      });
    });
  }

  /* Passage text for some passages of one document. */
  function passages(d, wanted) {
    return load().then(function () {
      var entry = meta.d[d][4];
      var parts = typeof entry === "number" ? [[entry, 0]] : entry;
      var need = parts.filter(function (part, i) {
        var start = part[1];
        var end = i + 1 < parts.length ? parts[i + 1][1] : Infinity;
        return (
          !wanted ||
          wanted.some(function (p) {
            return p >= start && p < end;
          })
        );
      });
      return Promise.all(
        need.map(function (part) {
          return bundle(part[0]);
        }),
      ).then(function (bundles) {
        var out = {};
        bundles.forEach(function (b) {
          var own = b[d];
          if (!own) return;
          own[1].forEach(function (item, i) {
            out[own[0] + i] = item;
          });
        });
        return out;
      });
    });
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function termPattern(terms) {
    if (!terms.length) return null;
    var alts = terms
      .slice()
      .sort(function (a, b) {
        return b.length - a.length;
      })
      .map(function (t) {
        return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      });
    return new RegExp(
      "(?<![\\p{L}\\p{N}])(" + alts.join("|") + ")(?![\\p{L}\\p{N}])",
      "giu",
    );
  }

  var patternCache = { key: "", re: null };
  function patternFor(result) {
    var key = result.terms.join("|");
    if (patternCache.key !== key)
      patternCache = { key: key, re: termPattern(result.terms) };
    return patternCache.re;
  }

  /* A window of text around the first match, with every match marked. */
  function snippet(text, result, width) {
    width = width || 220;
    var re = patternFor(result);
    if (!re) return { html: esc(text.slice(0, width)), count: 0 };
    re.lastIndex = 0;
    var matches = [];
    var m;
    while ((m = re.exec(text)) && matches.length < 500) {
      matches.push([m.index, m.index + m[0].length]);
    }
    if (!matches.length) {
      // Matched through accents or the heading; show the start.
      return {
        html: esc(text.slice(0, width)) + (text.length > width ? "…" : ""),
        count: 0,
      };
    }
    // Prefer the spot where most query words sit close together.
    var anchor = matches[0][0];
    if (result.words.length > 1) {
      var bestSpan = Infinity;
      for (var i = 0; i < matches.length; i++) {
        var seen = {};
        for (
          var j = i;
          j < matches.length && matches[j][0] - matches[i][0] < width;
          j++
        ) {
          seen[normalize(text.slice(matches[j][0], matches[j][1]))] = 1;
          if (Object.keys(seen).length >= result.words.length) {
            var span = matches[j][0] - matches[i][0];
            if (span < bestSpan) {
              bestSpan = span;
              anchor = matches[i][0];
            }
            break;
          }
        }
      }
    }
    var start = Math.max(0, anchor - Math.floor(width / 3));
    if (start > 0) {
      var space = text.indexOf(" ", start);
      if (space !== -1 && space < anchor) start = space + 1;
    }
    var end = Math.min(text.length, start + width);
    if (end < text.length) {
      var back = text.lastIndexOf(" ", end);
      if (back > anchor) end = back;
    }
    var html = "";
    var pos = start;
    matches.forEach(function (mm) {
      if (mm[1] <= start || mm[0] >= end) return;
      var s = Math.max(mm[0], start);
      html +=
        esc(text.slice(pos, s)) +
        "<mark>" +
        esc(text.slice(s, mm[1])) +
        "</mark>";
      pos = mm[1];
    });
    html += esc(text.slice(pos, end));
    return {
      html: (start > 0 ? "…" : "") + html + (end < text.length ? "…" : ""),
      count: matches.length,
    };
  }

  /* URL that opens the document at the passage with the words highlighted.
     search-highlight.js reads hl/at; pdf-embed.js reads at=p:N. */
  function link(doc, item, result) {
    var url = doc[0];
    var at = item ? item[0] : "";
    if (/\.pdf$/i.test(url)) {
      var page = /^p:(\d+)$/.exec(at);
      return url + (page ? "#page=" + page[1] : "");
    }
    var params = new URLSearchParams();
    if (result && result.words.length) params.set("hl", result.words.join(" "));
    if (at) params.set("at", at);
    var qs = params.toString();
    return url + (qs ? (url.indexOf("?") === -1 ? "?" : "&") + qs : "");
  }

  window.ShougDeepSearch = {
    load: load,
    query: query,
    passages: passages,
    snippet: snippet,
    link: link,
    normalize: normalize,
    esc: esc,
    meta: function () {
      return meta;
    },
  };
})();
