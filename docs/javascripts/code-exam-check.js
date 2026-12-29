/* Line-by-line code checker for the SE371 exams (pages built by scripts/build_se371_exams.py).

   CodeCheck.run(question, files) -> Promise<report>
     report.steps   [{checks: [{ok, line, msg, fix}]}]   one entry per numbered step
     report.lint    {file: [{line, msg}]}                real mistakes in the code itself
     report.lines   {file: {line: {s: "ok"|"bad", notes: [{msg, fix}]}}}
     report.console [{level, text}]

   HTML is read twice: once by a strict tokenizer (unclosed tags, bad nesting, missing quotes)
   and once by the browser's own parser, with every tag stamped with the line it came from, so
   requirements can be plain CSS selectors. CSS is compared through the browser, so "border:
   solid 1px black" equals "border: 1px solid black". JavaScript is parsed with acorn, then run
   in a sandboxed iframe with no access to the site; Node questions get stand-ins for express,
   http and sequelize there, so routes and queries are tested by using them. */
(function (root) {
  "use strict";

  var VOID = words(
    "area base br col embed hr img input link meta source track wbr",
  );
  var PARENTS = {
    li: words("ul ol menu"),
    tr: words("table thead tbody tfoot"),
    td: words("tr"),
    th: words("tr"),
    dt: words("dl div"),
    dd: words("dl div"),
    option: words("select optgroup datalist"),
  };
  function words(s) {
    var o = Object.create(null);
    s.split(" ").forEach(function (w) {
      o[w] = true;
    });
    return o;
  }
  function squash(s) {
    return String(s == null ? "" : s)
      .replace(/\s+/g, " ")
      .trim();
  }
  function lineAt(src, i) {
    var n = 1;
    for (var k = 0; k < i && k < src.length; k++) if (src[k] === "\n") n++;
    return n;
  }
  function blank(src, re) {
    return src.replace(re, function (m) {
      return m.replace(/[^\n]/g, " ");
    });
  }

  /* ------------------------------------------------------------ HTML */
  function readHtml(original, isEjs) {
    var src = isEjs ? blank(original, /<%[\s\S]*?%>/g) : original;
    var errors = [],
      nodes = [],
      stack = [],
      stamps = [],
      ids = {};
    var i = 0;
    function err(at, msg) {
      errors.push({ line: lineAt(src, at), msg: msg });
    }
    function close(name, at) {
      var k = stack.length - 1;
      while (k >= 0 && stack[k].name !== name) k--;
      if (k < 0) {
        // A partial may have opened the page's outer tags.
        if (isEjs && /^(html|head|body)$/.test(name)) return;
        err(at, "</" + name + "> closes a tag that was never opened here.");
        return;
      }
      for (var j = stack.length - 1; j > k; j--)
        errors.push({
          line: stack[j].line,
          msg:
            "<" +
            stack[j].name +
            "> is not closed before </" +
            name +
            "> on line " +
            lineAt(src, at) +
            ".",
        });
      stack[k].endLine = lineAt(src, at);
      stack.length = k;
    }
    while (i < src.length) {
      var lt = src.indexOf("<", i);
      if (lt < 0) break;
      if (src.startsWith("<!--", lt)) {
        var ce = src.indexOf("-->", lt + 4);
        if (ce < 0) {
          err(lt, "This comment is never closed with -->.");
          break;
        }
        i = ce + 3;
        continue;
      }
      if (src[lt + 1] === "!") {
        var de = src.indexOf(">", lt);
        if (!/^<!doctype\s+html\s*>/i.test(src.slice(lt, de + 1)))
          err(lt, "The doctype should be written <!DOCTYPE html>.");
        i = de < 0 ? src.length : de + 1;
        continue;
      }
      if (src[lt + 1] === "/") {
        var em = /^<\/\s*([a-zA-Z][\w-]*)\s*(>?)/.exec(src.slice(lt));
        if (!em) {
          err(lt, "This closing tag is not complete.");
          i = lt + 2;
          continue;
        }
        var en = em[1].toLowerCase();
        if (!em[2]) err(lt, "</" + en + " is missing its >.");
        if (VOID[en])
          err(lt, "<" + en + "> has no closing tag, so remove </" + en + ">.");
        else close(en, lt);
        i = lt + em[0].length;
        continue;
      }
      var sm = /^<([a-zA-Z][\w-]*)/.exec(src.slice(lt, lt + 60));
      if (!sm) {
        if (/^<\s+\/?[a-zA-Z]/.test(src.slice(lt, lt + 8)))
          err(lt, "There is a space after <, so this is not read as a tag.");
        i = lt + 1;
        continue;
      }
      var name = sm[1].toLowerCase(),
        p = lt + sm[0].length,
        attrs = Object.create(null),
        selfClosed = false,
        done = false;
      var node = {
        name: name,
        line: lineAt(src, lt),
        endLine: null,
        id: nodes.length,
      };
      nodes.push(node);
      stamps.push([p, ' data-l="' + node.id + '"']);
      while (p < src.length && !done) {
        var c = src[p];
        if (/\s/.test(c)) p++;
        else if (c === ">") {
          p++;
          done = true;
        } else if (c === "/") {
          selfClosed = src[p + 1] === ">";
          p++;
        } else if (c === "<") {
          err(lt, "<" + name + " is missing its closing >.");
          done = true;
        } else if (/["'\u201c\u201d\u2018\u2019]/.test(c)) {
          err(p, "There is a stray quote mark inside the <" + name + "> tag.");
          p++;
        } else {
          var am = /^[^\s=>\/"'<]+/.exec(src.slice(p));
          if (!am) {
            p++;
            continue;
          }
          var an = am[0].toLowerCase(),
            at = p;
          p += am[0].length;
          var eq = /^\s*=\s*/.exec(src.slice(p));
          var val = "";
          if (eq) {
            p += eq[0].length;
            var q = src[p];
            if (/[\u201c\u201d\u2018\u2019]/.test(q || "")) {
              err(
                p,
                'Use straight quotes (") around the ' +
                  an +
                  " value, not curly ones.",
              );
              var cm = /^[^\s>]*/.exec(src.slice(p));
              p += cm[0].length;
            } else if (q === '"' || q === "'") {
              var qe = src.indexOf(q, p + 1);
              var body = qe < 0 ? src.slice(p + 1) : src.slice(p + 1, qe);
              if (qe < 0 || /[<>]/.test(body.replace(/=>|->/g, ""))) {
                err(p, "The " + an + " value is missing its closing quote.");
                var g = src.indexOf(">", p);
                p = g < 0 ? src.length : g;
              } else {
                val = body;
                p = qe + 1;
                if (src[p] && !/[\s>\/]/.test(src[p]))
                  err(p, "Leave a space after the " + an + " value.");
              }
            } else {
              var um = /^[^\s>]*/.exec(src.slice(p));
              val = um[0];
              if (!val) err(at, an + " has an = sign but no value.");
              p += val.length;
            }
          }
          if (an in attrs)
            err(at, "The " + an + " attribute is written twice on this tag.");
          attrs[an] = val;
        }
      }
      if (!done) err(lt, "<" + name + " is missing its closing >.");
      if (document.createElement(name) instanceof HTMLUnknownElement)
        err(lt, "<" + name + "> is not an HTML element. Check the spelling.");
      if (attrs.id) {
        if (ids[attrs.id])
          err(
            lt,
            'id="' + attrs.id + '" is already used on line ' + ids[attrs.id] + ".",
          );
        else ids[attrs.id] = node.line;
      }
      var top = stack[stack.length - 1];
      if (PARENTS[name] && !isEjs && !(top && PARENTS[name][top.name]))
        err(
          lt,
          "<" +
            name +
            "> must sit directly inside <" +
            Object.keys(PARENTS[name])[0] +
            ">" +
            (top ? ", not inside <" + top.name + ">." : "."),
        );
      i = p;
      if (VOID[name] || selfClosed) continue;
      stack.push(node);
      if (/^(script|style|title|textarea)$/.test(name)) {
        var r = new RegExp("</" + name + "\\s*>", "i").exec(src.slice(i));
        if (r) i += r.index;
        else {
          err(lt, "<" + name + "> is never closed.");
          stack.pop();
        }
      }
    }
    stack.forEach(function (n) {
      errors.push({ line: n.line, msg: "<" + n.name + "> is never closed." });
    });
    var marked = original;
    for (var s = stamps.length - 1; s >= 0; s--)
      marked =
        marked.slice(0, stamps[s][0]) + stamps[s][1] + marked.slice(stamps[s][0]);
    return { errors: errors, nodes: nodes, marked: marked };
  }

  function valueFits(got, want) {
    if (got == null) return false;
    if (want === true) return true;
    if (want[0] === "~") return new RegExp(want.slice(1), "i").test(got);
    return squash(got).toLowerCase() === want.toLowerCase();
  }
  function describeSel(sel) {
    var last = sel
      .split(",")[0]
      .trim()
      .split(/[\s>]+/)
      .pop();
    var tag = /^[a-z][\w-]*/i.exec(last);
    return tag ? "<" + tag[0] + ">" : last;
  }
  function plainWant(w) {
    return w === true ? "any value" : w[0] === "~" ? null : '"' + w + '"';
  }

  function checkEl(c, html) {
    var doc = html.doc,
      els = [].slice.call(doc.querySelectorAll(c.sel)).filter(function (e) {
        return e.hasAttribute("data-l");
      });
    function where(e) {
      return html.nodes[+e.getAttribute("data-l")] || {};
    }
    var good = [],
      near = [],
      best = null;
    els.forEach(function (e) {
      var bad = [],
        fix = [],
        score = 0;
      Object.keys(c.attr || {}).forEach(function (a) {
        var got = e.getAttribute(a),
          want = c.attr[a];
        if (valueFits(got, want)) return score++;
        var pw = plainWant(want);
        if (got == null) bad.push("it has no " + a + " attribute");
        else bad.push(a + '="' + got + "\" is not what the step asks for");
        if (pw && want !== true) fix.push(a + "=" + pw);
        else if (want === true) fix.push("add " + a);
      });
      if (c.text) {
        if (valueFits(squash(e.textContent), c.text)) score += 2;
        else {
          bad.push(
            squash(e.textContent)
              ? "its text is not what the step asks for"
              : "it has no text",
          );
          if (c.text[0] !== "~") fix.push("text " + '"' + c.text + '"');
        }
      }
      if (!bad.length) good.push(e);
      else near.push({ e: e, bad: bad });
      if (bad.length && (!best || score > best.score))
        best = { e: e, bad: bad, fix: fix, score: score };
    });
    var need = c.n || 1,
      tag = describeSel(c.sel);
    if (good.length >= need && !(c.max && good.length > c.max))
      return {
        ok: true,
        lines: good.reduce(function (a, e) {
          var w = where(e);
          return a.concat([w.line], w.endLine ? [w.endLine] : []);
        }, []),
      };
    if (c.max && good.length > c.max)
      return {
        ok: false,
        line: where(good[c.max]).line,
        msg: "There are " + good.length + " " + tag + " here, more than asked.",
        fix: "Keep " + c.max + ".",
      };
    if (best)
      return {
        ok: false,
        line: where(best.e).line,
        msg: c.miss || "Check this " + tag + ": " + best.bad.join("; ") + ".",
        fix: best.fix.join(", "),
        // "Three items" with two bad ones: mark both, not only the first.
        also:
          need > 1
            ? near
                .filter(function (x) {
                  return x.e !== best.e;
                })
                .slice(0, need - good.length - 1)
                .map(function (x) {
                  return { line: where(x.e).line, msg: "Check this " + tag + ": " + x.bad.join("; ") + "." };
                })
            : [],
      };
    if (good.length)
      return {
        ok: false,
        lines: good.map(function (e) {
          return where(e).line;
        }),
        msg:
          "Found " + good.length + " of the " + need + " " + tag + " needed.",
      };
    return {
      ok: false,
      msg: c.miss || "No " + tag + " was found where this step asks for it.",
    };
  }

  /* ------------------------------------------------------------- CSS */
  function normSel(s) {
    return squash(s)
      .replace(/\s*([>+~])\s*/g, "$1")
      .replace(/["']/g, "")
      .replace(/::(before|after|first-line|first-letter)/g, ":$1")
      .replace(/nth-child\(\s*2n\s*\)/g, "nth-child(even)")
      .replace(/\(\s+|\s+\)/g, function (m) {
        return m.trim();
      })
      .toLowerCase();
  }
  function readCss(original) {
    var src = blank(original, /\/\*[\s\S]*?\*\//g);
    var errors = [],
      rules = [];
    function err(at, msg) {
      errors.push({ line: lineAt(src, at), msg: msg });
    }
    function decls(from, to, rule) {
      var start = from;
      for (var k = from; k <= to; k++) {
        if (k === to || src[k] === ";") {
          one(start, k, k === to, rule);
          start = k + 1;
        }
      }
    }
    function one(a, b, last, rule) {
      var raw = src.slice(a, b);
      if (!raw.trim()) return;
      var off = a + raw.search(/\S/);
      raw = src.slice(off, b);
      // "color: red\n  margin: 0" is a forgotten semicolon: read it as two declarations.
      var miss = /^([^:\n]*:[^\n]*?)\s*\n\s*(?=[\w-]+\s*:)/.exec(raw);
      if (miss) {
        err(off, "This line is missing its semicolon ( ; ).");
        one(off, off + miss[1].length, false, rule);
        one(off + miss[0].length, b, last, rule);
        return;
      }
      var colon = raw.indexOf(":");
      if (colon < 0) {
        err(off, "This declaration needs a colon between property and value.");
        return;
      }
      var prop = raw.slice(0, colon).trim(),
        val = squash(raw.slice(colon + 1));
      if (prop.slice(0, 2) !== "--") {
        prop = prop.toLowerCase();
        if (!CSS.supports(prop, "inherit"))
          err(off, prop + " is not a CSS property. Check the spelling.");
        else if (!val) err(off, prop + " has no value.");
        else if (!CSS.supports(prop, val.replace(/\s*!important$/i, "")))
          err(off, '"' + val + '" is not a valid value for ' + prop + ".");
      }
      rule.decls.push({ prop: prop, val: val, line: lineAt(src, off) });
    }
    function block(from, to, media) {
      var k = from;
      while (k < to) {
        var open = src.indexOf("{", k);
        if (open < 0 || open >= to) {
          var rest = src.slice(k, to);
          var stray = rest.search(/[^\s;]/);
          if (stray >= 0)
            err(
              k + stray,
              rest[stray] === "}"
                ? "This } has no matching {."
                : "This is outside any rule, or its { is missing.",
            );
          return;
        }
        var head = src.slice(k, open);
        var semi = /^\s*@(import|charset)[^;]*;/.exec(head);
        if (semi) {
          k += semi[0].length;
          continue;
        }
        var hs = k + Math.max(0, head.search(/\S/));
        if (/^\s*\}/.test(head)) {
          err(hs, "This } has no matching {.");
          k = hs + 1;
          continue;
        }
        var depth = 1,
          e = open + 1;
        while (e < src.length && depth) {
          if (src[e] === "{") depth++;
          if (src[e] === "}") depth--;
          e++;
        }
        var end = depth ? src.length : e - 1;
        if (depth) err(hs, "This rule is never closed with }.");
        head = squash(head);
        if (/^@media/i.test(head)) block(open + 1, end, head);
        else if (head[0] === "@") {
          /* keyframes and friends: not graded */
        } else {
          var sels = head.split(",").map(normSel);
          try {
            document.createDocumentFragment().querySelector(head);
          } catch (x) {
            err(hs, '"' + head + '" is not a valid selector.');
          }
          if (!head) err(open, "This rule has no selector before {.");
          var rule = {
            sels: sels,
            media: media,
            line: lineAt(src, open),
            endLine: lineAt(src, end),
            decls: [],
          };
          rules.push(rule);
          var nested = src.slice(open + 1, end).indexOf("{");
          if (nested >= 0) {
            err(open + 1 + nested, "A new rule starts here before the one above is closed with }.");
          } else decls(open + 1, end, rule);
        }
        k = e;
      }
    }
    block(0, src.length, "");
    return { errors: errors, rules: rules };
  }
  function styled(list) {
    var s = document.createElement("i").style;
    list.forEach(function (d) {
      var imp = /\s*!important$/i.test(d.val);
      s.setProperty(d.prop, canon(d.prop, d.val.replace(/\s*!important$/i, "")), imp ? "important" : "");
    });
    return s;
  }
  // white, #fff and #ffffff are one colour, and minmax(0, 1fr) is an equal column like 1fr.
  var ink = document.createElement("canvas").getContext("2d");
  function canon(prop, val) {
    if (/^grid-template/.test(prop)) return val.replace(/minmax\(\s*0(px)?\s*,\s*(\d*\.?\d+fr)\s*\)/gi, "$2");
    if (!/color|background|border|outline|shadow/.test(prop)) return val;
    return val.replace(/url\([^)]*\)|(?:rgb|hsl)a?\([^)]*\)|#[0-9a-f]+\b|[a-z-]+/gi, function (w) {
      if (/^(url|inherit|initial|unset|revert|currentcolor)/i.test(w) || !CSS.supports("color", w)) return w;
      ink.fillStyle = w;
      return ink.fillStyle;
    });
  }
  function checkCss(c, css) {
    var want = [].concat(c.sel);
    var media = c.media ? new RegExp(c.media, "i") : null;
    var hits = css.rules.filter(function (r) {
      if (media ? !media.test(r.media.replace(/\s+/g, "")) : r.media)
        return false;
      return r.sels.some(function (s) {
        return want.some(function (w) {
          return w[0] === "~"
            ? new RegExp(w.slice(1)).test(s)
            : normSel(w) === s;
        });
      });
    });
    var label = want[0][0] === "~" ? c.name || "this step" : want[0];
    if (!hits.length)
      return {
        ok: false,
        msg:
          "No rule for " + label + (media ? " inside that @media block" : "") + " was found.",
      };
    var all = [].concat.apply(
      [],
      hits.map(function (h) {
        return h.decls;
      }),
    );
    var mine = styled(all),
      lines = [hits[0].line, hits[0].endLine];
    var props = Object.keys(c.d);
    for (var i = 0; i < props.length; i++) {
      var p = props[i],
        opts = [].concat(c.d[p]);
      var near = all.filter(function (d) {
        return (
          d.prop === p ||
          p.indexOf(d.prop + "-") === 0 ||
          d.prop.indexOf(p + "-") === 0
        );
      });
      var ok = opts.some(function (v) {
        if (v === true) return near.length && (p.slice(0, 2) === "--" || mine.getPropertyValue(p) !== "" || near[0].val.indexOf("var(") >= 0);
        if (v[0] === "~")
          return near.some(function (d) {
            return new RegExp(v.slice(1), "i").test(d.val);
          });
        if (p.slice(0, 2) === "--") return near.length && squash(near[near.length - 1].val).toLowerCase() === v;
        var probe = styled([{ prop: p, val: v }]);
        if (!probe.length) return false;
        for (var k = 0; k < probe.length; k++)
          if (probe.getPropertyValue(probe[k]) !== mine.getPropertyValue(probe[k]))
            return false;
        return true;
      });
      var shown = typeof opts[0] === "string" && opts[0][0] !== "~" ? p + ": " + opts[0] + ";" : "";
      if (!ok)
        return near.length
          ? {
              ok: false,
              line: near[near.length - 1].line,
              msg: near[near.length - 1].prop + ": " + near[near.length - 1].val + " is not what the step asks for.",
              fix: shown,
            }
          : {
              ok: false,
              line: hits[0].line,
              msg: "This rule does not set " + p + " yet.",
              fix: shown,
            };
      near.forEach(function (d) {
        lines.push(d.line);
      });
    }
    return { ok: true, lines: lines };
  }

  /* ------------------------------------------------------ JavaScript */
  function tidy(code) {
    // Drop whitespace except where it separates two words, so patterns ignore formatting.
    return code
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1")
      .replace(/(\w)\s+(?=\w)/g, "$1 ")
      .replace(/(\W)\s+/g, "$1")
      .replace(/\s+(\W)/g, "$1");
  }
  function each(node, fn) {
    if (!node || typeof node.type !== "string") return;
    fn(node);
    Object.keys(node).forEach(function (k) {
      var v = node[k];
      if (Array.isArray(v))
        v.forEach(function (x) {
          if (x && typeof x.type === "string") each(x, fn);
        });
      else if (v && typeof v.type === "string") each(v, fn);
    });
  }
  function readJs(src) {
    try {
      return {
        errors: [],
        src: src,
        ast: root.acorn.parse(src, {
          ecmaVersion: "latest",
          sourceType: "script",
          locations: true,
          allowReturnOutsideFunction: true,
        }),
      };
    } catch (e) {
      return {
        errors: [
          {
            line: (e.loc && Math.min(e.loc.line, src.split("\n").length)) || 1,
            msg:
              "JavaScript can't read the code from here: " +
              e.message.replace(/\s*\(\d+:\d+\)$/, "").toLowerCase() +
              ". The mistake is on this line or just above it.",
          },
        ],
        src: src,
        ast: null,
      };
    }
  }
  function locate(js, at) {
    if (!js.ast || !at) return null;
    var hit = null,
      re = at[0] === "~" ? new RegExp(at.slice(1)) : null;
    each(js.ast, function (n) {
      if (re) {
        // The smallest matching call: the listener itself, not the forEach around it.
        if (hit && n.end - n.start >= hit.end - hit.start) return;
        if (/^(Call|Assignment)Expression$/.test(n.type) && re.test(tidy(js.src.slice(n.start, n.end)))) hit = n;
      } else if (
        !hit &&
        (n.type === "FunctionDeclaration" || n.type === "ClassDeclaration" || n.type === "VariableDeclarator") &&
        n.id &&
        n.id.name === at
      )
        hit = n;
    });
    return hit && hit.loc;
  }
  function range(loc) {
    var out = [];
    for (var l = loc.start.line; l <= loc.end.line; l++) out.push(l);
    return out;
  }
  function checkCode(c, js) {
    if (!js.ast)
      return { ok: false, msg: "Fix the syntax error first, then check again." };
    var types = [].concat(c.node),
      re = new RegExp(c.re),
      hits = [];
    each(js.ast, function (n) {
      if (types.indexOf(n.type) >= 0 && re.test(tidy(js.src.slice(n.start, n.end)))) hits.push(n);
    });
    if (c.not)
      return hits.length
        ? { ok: false, line: hits[0].loc.start.line, msg: c.miss }
        : { ok: js.ast.body.length > 0, lines: [], msg: c.miss, weak: true };
    if (hits.length >= (c.n || 1))
      return {
        ok: true,
        lines: hits.reduce(function (a, h) {
          return a.concat(h.loc.start.line);
        }, []),
      };
    var loc = locate(js, c.at);
    return { ok: false, line: loc ? loc.start.line : null, msg: c.miss };
  }
  // A forgotten i++ must not freeze the page: count loop turns and stop.
  function guardLoops(js) {
    var ins = [];
    each(js.ast, function (n) {
      if (!/^(For|While|DoWhile)/.test(n.type)) return;
      var b = n.body;
      if (b.type === "BlockStatement") ins.push([b.start + 1, "__turn();"]);
      else ins.push([b.start, "{__turn();"], [b.end, "}"]);
    });
    ins.sort(function (a, b) {
      return b[0] - a[0];
    });
    var out = js.src;
    ins.forEach(function (x) {
      out = out.slice(0, x[0]) + x[1] + out.slice(x[0]);
    });
    return out;
  }
  function stable(v) {
    if (v === undefined) return "undefined";
    return JSON.stringify(v, function (k, x) {
      if (x && typeof x === "object" && !Array.isArray(x)) {
        var o = {};
        Object.keys(x)
          .sort()
          .forEach(function (y) {
            o[y] = x[y];
          });
        return o;
      }
      return x === undefined ? null : x;
    });
  }

  /* Runs inside the sandboxed iframe. Kept as real functions and sent over as text. */
  function sandboxMain(job) {
    var logs = [],
      errors = [],
      turns = 0;
    function show(v) {
      if (typeof v === "string") return v;
      if (v instanceof Error) return v.name + ": " + v.message;
      if (v instanceof Element) return "<" + v.tagName.toLowerCase() + ">";
      try {
        var s = JSON.stringify(v);
        return s === undefined ? String(v) : s;
      } catch (e) {
        return String(v);
      }
    }
    ["log", "info", "warn", "error", "table", "debug"].forEach(function (k) {
      console[k] = function () {
        if (logs.length < 200)
          logs.push({
            level: k,
            text: [].slice.call(arguments).map(show).join(" "),
          });
      };
    });
    window.__logs = logs;
    window.__alerts = [];
    window.alert = function (m) {
      window.__alerts.push(String(m));
      logs.push({ level: "info", text: "alert: " + m });
    };
    window.confirm = function () {
      return true;
    };
    window.prompt = function () {
      return "";
    };
    window.__turn = function () {
      if (++turns > 300000)
        throw new Error("A loop never ends. Check its condition and its step.");
    };
    window.addEventListener("error", function (e) {
      // The error may surface in library code; report the student's own line.
      var at = /student\.js:(\d+)/.exec((e.error && e.error.stack) || "");
      errors.push({
        msg: e.message,
        line: at ? +at[1] : /student\.js/.test(e.filename) ? e.lineno : null,
      });
      e.preventDefault();
    });
    window.addEventListener("unhandledrejection", function (e) {
      errors.push({
        msg: "Uncaught (in promise) " + show(e.reason),
        line: null,
      });
      e.preventDefault();
    });
    Error.stackTraceLimit = 50;
    window.wait = function (ms) {
      return new Promise(function (r) {
        setTimeout(r, ms || 0);
      });
    };
    window.$ = function (s) {
      return document.querySelector(s);
    };
    window.$$ = function (s) {
      return [].slice.call(document.querySelectorAll(s));
    };
    window.fire = function (sel, type) {
      var el = typeof sel === "string" ? document.querySelector(sel) : sel;
      var C = /^(click|dblclick|mouse)/.test(type) ? MouseEvent : Event;
      var ev = new C(type, {
        bubbles: !/^(focus|blur|mouseenter|mouseleave)$/.test(type),
        cancelable: true,
      });
      sent = false;
      el.dispatchEvent(ev);
      // preventDefault() followed by form.submit() still sends the form.
      return type === "submit" ? { defaultPrevented: ev.defaultPrevented && !sent } : ev;
    };
    var sent = false;
    HTMLFormElement.prototype.submit = function () {
      sent = true;
    };
    if (job.kind === "node") nodeWorld(job);
    function runUser() {
      if (job.setup) new Function(job.setup)();
      var s = document.createElement("script");
      if (job.kind === "node") {
        s.textContent =
          "(function(require,module,exports,process,__dirname,__filename){" +
          job.code +
          "\n}).apply(null,__nodeArgs);window.mod=__nodeArgs[1].exports;";
      } else s.textContent = job.code;
      s.textContent += "\n//# sourceURL=student.js";
      document.body.appendChild(s);
    }
    function finish(results) {
      parent.postMessage(
        {
          codeCheck: job.token,
          results: results,
          errors: errors,
          logs: logs,
        },
        "*",
      );
    }
    runUser();
    window.addEventListener("load", async function () {
      await window.wait(20);
      var results = [];
      for (var i = 0; i < job.tests.length; i++) {
        turns = 0;
        try {
          var src = job.tests[i];
          var AF = Object.getPrototypeOf(async function () {}).constructor;
          var f = new AF(/\breturn\b/.test(src) ? src : "return (" + src + "\n)");
          var v = await Promise.race([
            f(),
            window.wait(1500).then(function () {
              throw new Error("no answer (it never finished)");
            }),
          ]);
          results.push({
            v: v === undefined ? undefined : JSON.parse(JSON.stringify(v) || "null"),
            u: v === undefined,
          });
        } catch (e) {
          results.push({ e: (e && e.message) || String(e) });
        }
      }
      finish(results);
    });
  }

  /* Stand-ins for the Node modules the course uses. Same calls, no real server or database. */
  function nodeWorld(job) {
    function split(p) {
      return String(p)
        .split("?")[0]
        .split("/")
        .filter(Boolean);
    }
    function match(pattern, path, prefix) {
      if (pattern === "*" || pattern == null) return { params: {}, rest: path };
      var a = split(pattern),
        b = split(path),
        params = {};
      if (prefix ? b.length < a.length : a.length !== b.length) return null;
      for (var i = 0; i < a.length; i++) {
        var part = /^:(\w+)(?:\((.+)\))?$/.exec(a[i]);
        if (part) {
          if (part[2] && !new RegExp("^(?:" + part[2] + ")$").test(b[i])) return null;
          params[part[1]] = decodeURIComponent(b[i]);
        }
        else if (a[i].toLowerCase() !== b[i].toLowerCase()) return null;
      }
      return { params: params, rest: "/" + b.slice(a.length).join("/") };
    }
    function makeRouter() {
      var layers = [];
      function r(req, res, done) {
        var outerPath = req.path,
          outerParams = req.params,
          i = 0;
        (function next(err) {
          req.path = outerPath;
          if (err) return res.__fail(err);
          if (i >= layers.length) return done();
          var l = layers[i++];
          if (l.method && l.method !== req.method) return next();
          var m = match(l.path, req.path, !l.method);
          if (!m) return next();
          req.params = Object.assign({}, outerParams, m.params);
          var j = 0;
          (function step(e2) {
            if (e2) return next(e2);
            if (j >= l.fns.length) return next();
            var fn = l.fns[j++];
            if (!l.method) req.path = m.rest;
            try {
              var out = fn(req, res, step);
              if (out && out.catch) out.catch(res.__fail);
            } catch (x) {
              res.__fail(x);
            }
          })();
        })();
      }
      function add(method) {
        return function (path) {
          var fns = [].slice.call(arguments, 1);
          if (method === "GET" && !fns.length) return r.settings && r.settings[path];
          fns.forEach(function (f) {
            if (typeof f !== "function")
              throw new TypeError(method.toLowerCase() + "() needs a callback function after the path");
          });
          layers.push({ method: method, path: path, fns: fns });
          return r;
        };
      }
      ["get", "post", "put", "patch", "delete"].forEach(function (k) {
        r[k] = add(k.toUpperCase());
      });
      r.use = function (path) {
        var fns = [].slice.call(arguments);
        if (typeof path === "string") fns.shift();
        else path = null;
        fns.forEach(function (f) {
          if (typeof f !== "function")
            throw new TypeError("app.use() needs a middleware function");
        });
        layers.push({ method: null, path: path, fns: fns });
        return r;
      };
      r.route = function (path) {
        var chain = {};
        ["get", "post", "put", "patch", "delete"].forEach(function (k) {
          chain[k] = function (fn) {
            r[k](path, fn);
            return chain;
          };
        });
        return chain;
      };
      r.layers = layers;
      return r;
    }
    function express() {
      var app = makeRouter();
      app.settings = {};
      app.set = function (k, v) {
        app.settings[k] = v;
        return app;
      };
      app.listen = function (port) {
        window.__port = Number(port);
        var cb = [].slice.call(arguments).filter(function (a) {
          return typeof a === "function";
        })[0];
        if (cb) cb();
        return app;
      };
      window.__app = app;
      return app;
    }
    express.Router = function () {
      return (window.__router = makeRouter());
    };
    express.static = function (dir) {
      return function (req, res, next) {
        window.__static = dir;
        if (req.method === "GET" && /\.(css|js|png|jpg|html)$/.test(req.path)) res.sendFile(dir + req.path);
        else next();
      };
    };
    function bodyReader(kind) {
      return function () {
        return function (req, res, next) {
          if (req.__raw && req.__kind === kind) req.body = JSON.parse(req.__raw);
          next();
        };
      };
    }
    express.json = bodyReader("json");
    express.urlencoded = bodyReader("form");

    function response(resolve) {
      var out = { status: 200 },
        sent = false;
      function send(extra) {
        if (sent) {
          console.error("Error: the response was already sent");
          return res;
        }
        sent = true;
        resolve(Object.assign(out, extra));
        return res;
      }
      var chunks = "";
      var res = {
        statusCode: 200,
        status: function (c) {
          out.status = c;
          return res;
        },
        json: function (o) {
          return send({ json: JSON.parse(JSON.stringify(o === undefined ? null : o)) });
        },
        send: function (b) {
          return b && typeof b === "object" ? res.json(b) : send({ text: String(b) });
        },
        render: function (v, d) {
          return send({ view: String(v).replace(/\.ejs$/, ""), data: JSON.parse(JSON.stringify(d || {})) });
        },
        sendFile: function (p) {
          return send({ file: String(p).replace(/^\.?\//, "") });
        },
        sendStatus: function (c) {
          out.status = c;
          return send({ text: "" });
        },
        redirect: function (a, b) {
          out.status = b ? a : 302;
          return send({ location: b || a });
        },
        set: function (k, v) {
          return res.setHeader(k, v);
        },
        setHeader: function (k, v) {
          (out.headers = out.headers || {})[String(k).toLowerCase()] = v;
          return res;
        },
        type: function () {
          return res;
        },
        writeHead: function (c, h) {
          out.status = c;
          Object.keys(h || {}).forEach(function (k) {
            res.setHeader(k, h[k]);
          });
          return res;
        },
        write: function (t) {
          chunks += t;
          return true;
        },
        end: function (t) {
          if (res.statusCode !== 200) out.status = res.statusCode;
          return send({ text: chunks + (t || "") });
        },
        __fail: function (e) {
          console.error("Error in a route: " + ((e && e.message) || e));
          out.status = 500;
          send({ error: (e && e.message) || String(e) });
        },
      };
      return res;
    }
    function call(handler, method, url, body, kind) {
      return new Promise(function (resolve) {
        var query = {};
        new URLSearchParams(url.split("?")[1] || "").forEach(function (v, k) {
          query[k] = v;
        });
        var res = response(resolve);
        var req = {
          method: method,
          url: url,
          originalUrl: url,
          path: url.split("?")[0],
          query: query,
          params: {},
          headers: {},
          __raw: body === undefined ? null : JSON.stringify(body),
          __kind: kind || "json",
        };
        setTimeout(function () {
          resolve({ status: null, error: "no response was sent" });
        }, 700);
        // A router file on its own: its app.js would have read the body already.
        if (!window.__app && body !== undefined) req.body = JSON.parse(req.__raw);
        handler(req, res, function () {
          resolve({ status: 404, error: "no route answered this request" });
        });
      });
    }
    window.req = function (method, url, body, kind) {
      var h = window.__app || window.__router;
      if (!h) throw new Error("there is no express app yet");
      return call(h, method, url, body, kind);
    };
    window.httpReq = function (url) {
      if (!window.__http) throw new Error("no http server was created");
      return call(window.__http, "GET", url);
    };

    /* sequelize */
    var Op = {};
    "and or eq ne gt gte lt lte like in notIn between".split(" ").forEach(function (k) {
      Op[k] = Symbol(k);
    });
    function test(have, cond) {
      if (cond === null || typeof cond !== "object") return String(have) === String(cond);
      if (Array.isArray(cond))
        return cond.some(function (c) {
          return test(have, c);
        });
      return Reflect.ownKeys(cond).every(function (k) {
        var v = cond[k];
        if (k === Op.eq) return String(have) === String(v);
        if (k === Op.ne) return String(have) !== String(v);
        if (k === Op.gt) return Number(have) > Number(v);
        if (k === Op.gte) return Number(have) >= Number(v);
        if (k === Op.lt) return Number(have) < Number(v);
        if (k === Op.lte) return Number(have) <= Number(v);
        if (k === Op.in) return v.map(String).indexOf(String(have)) >= 0;
        if (k === Op.notIn) return v.map(String).indexOf(String(have)) < 0;
        if (k === Op.between) return Number(have) >= Number(v[0]) && Number(have) <= Number(v[1]);
        if (k === Op.like)
          return new RegExp("^" + String(v).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*") + "$", "i").test(have);
        throw new Error("unknown operator in where");
      });
    }
    function fits(row, where) {
      if (!where) return true;
      return Reflect.ownKeys(where).every(function (k) {
        function sub(w) {
          return fits(row, w);
        }
        var v = where[k];
        if (k === Op.and) return [].concat(v).every(sub);
        if (k === Op.or) return [].concat(v).some(sub);
        if (typeof k === "symbol") throw new Error("put the column name around this operator");
        return test(row[k], v);
      });
    }
    function makeModel(name, attrs, opts, rows) {
      var M = { name: name, attrs: attrs || {}, options: opts || {}, rows: rows || [], links: [] };
      function hide(o, k, f) {
        Object.defineProperty(o, k, { value: f, enumerable: false, configurable: true });
      }
      function wrap(row) {
        hide(row, "save", async function () {
          Object.keys(M.attrs).forEach(function (k) {
            var a = M.attrs[k] || {};
            if (row[k] === undefined && a.defaultValue !== undefined) row[k] = a.defaultValue;
            if (a.allowNull === false && row[k] == null && !a.autoIncrement)
              throw new Error("notNull Violation: " + name + "." + k + " cannot be null");
          });
          if (M.rows.indexOf(row) < 0) M.rows.push(row);
          return row;
        });
        hide(row, "destroy", async function () {
          M.rows = M.rows.filter(function (r) {
            return r !== row;
          });
        });
        hide(row, "update", async function (v) {
          return Object.assign(row, v);
        });
        hide(row, "validate", async function () {});
        return row;
      }
      M.rows.forEach(wrap);
      function pick(o) {
        o = o || {};
        var out = M.rows.filter(function (r) {
          return fits(r, o.where);
        });
        if (o.order)
          out = out.slice().sort(function (a, b) {
            var c = [].concat(o.order[0]),
              s = /desc/i.test(c[1] || "") ? -1 : 1;
            return (a[c[0]] > b[c[0]] ? 1 : a[c[0]] < b[c[0]] ? -1 : 0) * s;
          });
        if (o.limit) out = out.slice(0, o.limit);
        if (o.attributes)
          out = out.map(function (r) {
            var x = {};
            o.attributes.forEach(function (k) {
              x[k] = r[k];
            });
            return wrap(x);
          });
        return out;
      }
      M.build = function (v) {
        return wrap(Object.assign({}, v));
      };
      M.create = async function (v) {
        return M.build(v).save();
      };
      M.bulkCreate = async function (l) {
        return Promise.all(l.map(M.create));
      };
      M.findAll = async function (o) {
        return pick(o);
      };
      M.findOne = async function (o) {
        return pick(o)[0] || null;
      };
      M.findByPk = async function (id) {
        return pick({ where: { id: id } })[0] || null;
      };
      M.count = async function (o) {
        return pick(o).length;
      };
      M.findAndCountAll = async function (o) {
        return { count: pick({ where: (o || {}).where }).length, rows: pick(o) };
      };
      M.update = async function (v, o) {
        if (!o || !o.where) throw new Error("Missing where attribute in the options parameter");
        var l = pick(o);
        l.forEach(function (r) {
          Object.assign(r, v);
        });
        return [l.length];
      };
      M.destroy = async function (o) {
        if (!o || !o.where) throw new Error("Missing where or truncate attribute in the options parameter of model.destroy.");
        var l = pick(o);
        M.rows = M.rows.filter(function (r) {
          return l.indexOf(r) < 0;
        });
        return l.length;
      };
      M.sync = async function () {};
      ["hasMany", "belongsTo", "hasOne", "belongsToMany"].forEach(function (k) {
        M[k] = function (other) {
          if (!other || !other.name) throw new Error(k + "() needs a model");
          M.links.push(k + " " + other.name);
        };
      });
      (window.__models = window.__models || {})[name] = M;
      return M;
    }
    window.makeModel = makeModel;
    window.Op = Op;
    var DataTypes = {};
    "STRING INTEGER TEXT BOOLEAN DATE DATEONLY FLOAT DOUBLE DECIMAL BIGINT UUID ENUM".split(" ").forEach(function (k) {
      DataTypes[k] = function () {
        return { __type: k };
      };
      DataTypes[k].__type = k;
    });
    window.typeOf = function (model, field) {
      var a = window.__models && window.__models[model] && window.__models[model].attrs[field];
      var t = a && (a.type || a);
      return (t && t.__type) || null;
    };
    function Sequelize(db, user, pass, opts) {
      this.config = { db: db, user: user, pass: pass, options: opts || {} };
      window.__sequelize = this;
    }
    Sequelize.prototype.define = function (n, a, o) {
      return makeModel(n, a, o);
    };
    Sequelize.prototype.sync = function (o) {
      window.__synced = o || true;
      return Promise.resolve();
    };
    Sequelize.prototype.authenticate = function () {
      window.__authenticated = true;
      return Promise.resolve();
    };
    Sequelize.Sequelize = Sequelize;
    Sequelize.DataTypes = DataTypes;
    Sequelize.Op = Op;

    var process = {
      env: {},
      exit: function () {},
      argv: [],
    };
    window.process = process;
    var builtin = {
      express: express,
      "body-parser": { json: bodyReader("json"), urlencoded: bodyReader("form") },
      sequelize: Sequelize,
      http: {
        createServer: function (fn) {
          window.__http = fn;
          return {
            listen: function (p) {
              window.__port = Number(p);
              var cb = arguments[arguments.length - 1];
              if (typeof cb === "function") cb();
            },
          };
        },
      },
      dotenv: {
        config: function () {
          Object.assign(process.env, job.env || {});
        },
      },
      path: {
        join: function () {
          return [].slice.call(arguments).join("/").replace(/\/+/g, "/");
        },
      },
      ejs: {},
    };
    var cache = {};
    function base(p) {
      return p.replace(/\.js$/, "").split("/").pop();
    }
    function require(name) {
      if (builtin[name]) return builtin[name];
      if (!/^\.{1,2}\//.test(name))
        throw new Error("Cannot find module '" + name + "'" + (job.modules[base(name)] ? ". Your own files need ./ in front" : ""));
      var k = base(name);
      if (cache[k]) return cache[k].exports;
      if (!(k in job.modules)) throw new Error("Cannot find module '" + name + "'");
      var m = (cache[k] = { exports: {} });
      new Function("require", "module", "exports", "process", "__dirname", job.modules[k])(require, m, m.exports, process, "");
      return m.exports;
    }
    window.__require = require;
    var main = { exports: {} };
    window.__nodeArgs = [require, main, main.exports, process, "", "app.js"];
  }

  function ejsRender(tpl, data, partials) {
    var code = "var __o='';with(__d){",
      i = 0,
      re = /<%([=\-#_]?)([\s\S]*?)([\-_]?)%>/g,
      m;
    while ((m = re.exec(tpl))) {
      code += "__o+=" + JSON.stringify(tpl.slice(i, m.index)) + ";";
      var body = m[2].trim().replace(/;$/, "");
      if (m[1] === "=") code += "__o+=__e(" + body + ");";
      else if (m[1] === "-") code += "__o+=(" + body + ");";
      else if (m[1] !== "#") code += body + "\n";
      i = re.lastIndex;
    }
    code += "__o+=" + JSON.stringify(tpl.slice(i)) + ";}return __o;";
    function include(name, extra) {
      var k = String(name).replace(/\.ejs$/, "").split("/").pop();
      if (!(k in partials)) throw new Error("Could not find the include file " + name);
      return ejsRender(partials[k], Object.assign({}, data, extra), partials);
    }
    return new Function("__d", "include", "__e", code)(data, include, function (v) {
      return String(v == null ? "" : v).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    });
  }

  function runSandbox(job) {
    return new Promise(function (resolve) {
      job.token = Math.random().toString(36).slice(2);
      var frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-scripts");
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.style.cssText =
        "position:fixed;left:-3000px;top:0;width:1000px;height:700px;border:0;visibility:hidden";
      function end(r) {
        clearTimeout(timer);
        window.removeEventListener("message", hear);
        frame.remove();
        resolve(r);
      }
      function hear(e) {
        if (e.source === frame.contentWindow && e.data && e.data.codeCheck === job.token) end(e.data);
      }
      var timer = setTimeout(function () {
        end({
          results: null,
          errors: [{ msg: "The code took too long to finish.", line: null }],
          logs: [],
        });
      }, 12000);
      window.addEventListener("message", hear);
      var json = JSON.stringify(job).replace(/</g, "\\u003c");
      var boot =
        "<script>" +
        nodeWorld.toString() +
        ejsRender.toString() +
        "(" +
        sandboxMain.toString() +
        ")(" +
        json +
        ");<\/script>";
      var page = job.page || "<!DOCTYPE html><html><body></body></html>";
      frame.srcdoc = /<\/body>/i.test(page)
        ? page.replace(/<\/body>/i, function () {
            return boot + "</body>";
          })
        : page + boot;
      document.body.appendChild(frame);
    });
  }

  /* The page a script question runs in: its HTML file without the outside script and style links. */
  function pageFor(files, name) {
    return files[name]
      .replace(/<script\b[^>]*\bsrc=[^>]*>\s*<\/script>/gi, "")
      .replace(/<link\b[^>]*>/gi, "");
  }

  /* ----------------------------------------------------------- report */
  async function run(q, files) {
    var info = {},
      lint = {},
      lines = {},
      logs = [];
    var names = Object.keys(files);
    var editable = q.files
      .filter(function (f) {
        return !f.locked;
      })
      .map(function (f) {
        return f.name;
      });
    names.forEach(function (n) {
      var src = files[n],
        kind = n.split(".").pop();
      info[n] =
        kind === "css" ? readCss(src) : kind === "js" ? readJs(src) : readHtml(src, kind === "ejs");
      lines[n] = {};
      if (editable.indexOf(n) < 0) return;
      lint[n] = src.trim() ? info[n].errors : [];
      if (kind === "html" && src.trim()) {
        info[n].doc = new DOMParser().parseFromString(info[n].marked, "text/html");
      }
    });
    function fileOf(c) {
      return c.file || editable[0];
    }

    // Everything that needs running goes to the sandbox in one trip.
    var tests = [],
      box = null,
      main = q.run && q.run.main;
    q.steps.forEach(function (s) {
      s.checks.forEach(function (c) {
        if (c.t === "run") {
          c._i = tests.length;
          tests.push(c.js);
        }
      });
    });
    // Every template the student writes is rendered on its own; the others are there for include().
    var ejsAt = {};
    editable.forEach(function (ejsFile) {
      if (!/\.ejs$/.test(ejsFile) || !files[ejsFile].trim()) return;
      ejsAt[ejsFile] = tests.length;
      var partials = {};
      names.forEach(function (n) {
        if (/\.ejs$/.test(n) && n !== ejsFile) partials[n.replace(/\.ejs$/, "").split("/").pop()] = files[n];
      });
      tests.push(
        "return ejsRender(" + JSON.stringify(info[ejsFile].marked) + "," + JSON.stringify(q.ejsData) + "," + JSON.stringify(partials) + ")",
      );
    });
    var broken = main && !info[main].ast;
    if (tests.length && !broken && (!main || files[main].trim())) {
      var modules = {};
      names.forEach(function (n) {
        if (/\.js$/.test(n) && n !== main) modules[n.replace(/\.js$/, "").split("/").pop()] = files[n];
      });
      // A stand-in with sample rows replaces the model file the student only reads.
      Object.assign(modules, q.run && q.run.modules);
      box = await runSandbox({
        kind: (q.run && q.run.kind) || "js",
        code: main ? guardLoops(info[main]) : "",
        setup: q.run && q.run.setup,
        env: q.run && q.run.env,
        page: q.run && q.run.page ? pageFor(files, q.run.page) : null,
        modules: modules,
        tests: tests,
      });
      logs = box.logs;
      box.errors.forEach(function (e) {
        logs.push({ level: "error", text: e.msg + (e.line ? "  (" + main + ":" + e.line + ")" : "") });
        if (main && lint[main])
          lint[main].push({
            line: Math.min(e.line || 1, files[main].split("\n").length),
            msg: "The code stops here when it runs: " + e.msg.replace(/^Uncaught /, ""),
          });
      });
      Object.keys(ejsAt).forEach(function (ejsFile) {
        var r = box.results && box.results[ejsAt[ejsFile]];
        if (r && r.v != null) info[ejsFile].doc = new DOMParser().parseFromString(r.v, "text/html");
        else lint[ejsFile].push({ line: 1, msg: "The template does not render: " + ((r && r.e) || "unknown error") });
      });
    }

    function one(c) {
      var n = fileOf(c),
        f = info[n];
      if (!files[n].trim()) return { ok: false, msg: n + " is empty." };
      if (c.t === "el") return f.doc ? checkEl(c, f) : { ok: false, msg: "This page can't be read yet. Fix the errors first." };
      if (c.t === "raw") {
        // Things the parser hides, such as the doctype and character entities.
        var hit = new RegExp(c.re, "i").exec(blank(files[n], /<!--[\s\S]*?-->/g));
        return hit ? { ok: true, lines: [lineAt(files[n], hit.index)] } : { ok: false, msg: c.miss };
      }
      if (c.t === "fn") {
        if (!f.doc) return { ok: false, msg: "This page can't be read yet." };
        var bad = new Function("doc", c.js)(f.doc);
        if (!bad) return { ok: true, lines: [] };
        return {
          ok: false,
          line: bad.el && bad.el.hasAttribute("data-l") ? f.nodes[+bad.el.getAttribute("data-l")].line : null,
          msg: bad.msg,
        };
      }
      if (c.t === "css") return checkCss(c, f);
      if (c.t === "code") return checkCode(c, f);
      if (c.t === "run") {
        var loc = locate(f, c.at),
          say = c.say || c.js;
        if (broken) return { ok: false, msg: "Fix the syntax error first, then check again." };
        var res = box && box.results && box.results[c._i];
        if (!res) return { ok: false, line: loc && loc.start.line, msg: "The code did not finish running." };
        if (!res.e && stable(res.u ? undefined : res.v) === stable(c.want))
          return { ok: true, lines: loc ? range(loc) : [] };
        return {
          ok: false,
          line: loc ? loc.start.line : null,
          msg: res.e
            ? res.e === c.at + " is not defined"
              ? "There is no " + c.at + " in your code yet."
              : /__\w/.test(res.e)
                ? "Nothing to test yet for " + say + "."
                : say + " failed: " + res.e
            : c.want === true && res.v === false
              ? "This doesn't happen yet: " + say + "."
              : say + " gave " + short(res.u ? undefined : res.v) + ", expected " + short(c.want) + ".",
        };
      }
      return { ok: false, msg: "Unknown check." };
    }
    function short(v) {
      var s = stable(v);
      return s.length > 130 ? s.slice(0, 127) + "..." : s;
    }

    var steps = q.steps.map(function (s) {
      return {
        checks: s.checks.map(function (c) {
          return c.t === "clean" ? null : one(c);
        }),
      };
    });
    // "Must not use X" is only worth marks once the rest of its step works.
    steps.forEach(function (s) {
      var others = s.checks.every(function (r) {
        return !r || r.weak || r.ok;
      });
      s.checks.forEach(function (r) {
        if (r && r.weak && r.ok && !(others && s.checks.length > 1)) {
          r.ok = false;
          r.msg = "This counts once the rest of the step works.";
        }
      });
    });
    // "No errors" is only worth marks once most of the answer is there.
    var done = 0,
      total = 0;
    steps.forEach(function (s) {
      s.checks.forEach(function (r) {
        if (r) {
          total++;
          if (r.ok) done++;
        }
      });
    });
    q.steps.forEach(function (s, i) {
      s.checks.forEach(function (c, j) {
        if (c.t !== "clean") return;
        var errs = [].concat.apply(
          [],
          editable.map(function (n) {
            return lint[n];
          }),
        );
        steps[i].checks[j] = errs.length
          ? { ok: false, msg: errs.length + (errs.length === 1 ? " error is" : " errors are") + " marked in your code." }
          : done * 2 < total
            ? { ok: false, msg: "This counts once at least half of the other steps work." }
            : { ok: true, lines: [] };
      });
    });

    function mark(n, line, s, note) {
      if (!line) return;
      var l = (lines[n][line] = lines[n][line] || { s: s, notes: [] });
      if (s === "bad") l.s = "bad";
      if (note) l.notes.push(note);
    }
    steps.forEach(function (s, i) {
      s.checks.forEach(function (r, j) {
        var n = fileOf(q.steps[i].checks[j]);
        r.file = n;
        (r.lines || []).forEach(function (l) {
          mark(n, l, "ok");
        });
        if (r.ok) return;
        mark(n, r.line, "bad", { step: i + 1, msg: r.msg, fix: r.fix });
        (r.also || []).forEach(function (a) {
          mark(n, a.line, "bad", { step: i + 1, msg: a.msg });
        });
      });
    });
    Object.keys(lint).forEach(function (n) {
      lint[n].forEach(function (e) {
        mark(n, e.line, "bad", { msg: e.msg });
      });
    });
    return { steps: steps, lint: lint, lines: lines, console: logs };
  }

  root.CodeCheck = { run: run };
})(window);
