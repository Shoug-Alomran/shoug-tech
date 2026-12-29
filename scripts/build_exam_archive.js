#!/usr/bin/env node
/**
 * Exam archive: a safe-keeping copy of every exam question on the site.
 *
 * Unlike the Mock Exam banks (build-mock-exam-banks.js), nothing is filtered:
 * coding, matching, drawing and figure questions are all kept, as are repeats.
 * Read-only on docs/. Writes to exam-archive/ (outside docs/, so never deployed):
 *   <course>/papers/<name>.md + .pdf   past papers, quizzes, midterms, finals
 *   <course>/chapter-quizzes/<name>.md
 *   README.md                          index (written by --index)
 *
 *     node scripts/build_exam_archive.js papers     # past papers, text + PDF
 *     node scripts/build_exam_archive.js quizzes    # chapter quizzes, text only
 *     node scripts/build_exam_archive.js --index    # rebuild README.md
 *   Course codes after papers/quizzes (e.g. "papers cys401,cs331") limit the run.
 *
 * Needs Chrome and Node 22+; no packages. ETHCS303 is paid, so it is left out.
 */
"use strict";
const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const OUT = path.join(ROOT, "exam-archive");
const CHROME =
  process.env.CHROME ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SKIP = new Set(["ethcs303"]);
const PAPER =
  /past|term|semester|midterm|major|final|quiz-[123]\b|interactive-exam|answer-keys|\b2[1-6][123]\b/i;
const HUBS =
  /^(chapter-quizzes|final|midterm-1|midterm-2|quizzes|past-papers|answer-keys|scenario-question-bank)$/;

/* ---------------------------------------------------------- find the pages */
function findPages() {
  const out = [];
  const academics = path.join(DOCS, "academics");
  for (const track of fs.readdirSync(academics)) {
    const tdir = path.join(academics, track);
    if (!fs.statSync(tdir).isDirectory()) continue;
    for (const course of fs.readdirSync(tdir)) {
      const exams = path.join(tdir, course, "exams");
      if (SKIP.has(course) || !fs.existsSync(exams)) continue;
      const walk = (dir) => {
        const items = fs.readdirSync(dir, { withFileTypes: true });
        const html = items.filter((e) => /\.html$/.test(e.name)).map((e) => e.name);
        const inner = html.filter((n) => n !== "index.html");
        const subdirs = items.filter((e) => e.isDirectory());
        const rel = path.relative(exams, dir).split(path.sep).join("/");
        const add = (file, name) =>
          out.push({ course, file: path.join(dir, file), name, paper: PAPER.test(name) });
        // Some pages only embed an exam or PDF stored elsewhere: archive what they embed.
        const addEmbedded = (d, name) => {
          const page = fs.readFileSync(path.join(d, "index.html"), "utf8");
          const m = /<(?:iframe|embed)\b[^>]*?\bsrc="([^"]+)"/i.exec(page.replace(/<iframe[^>]*googletagmanager[^>]*>/gi, ""));
          const src = m && decodeURIComponent(m[1].split(/[?#]/)[0]);
          const target = src && !/^(https?:)?\/\//.test(src) && (src.startsWith("/") ? path.join(DOCS, src) : path.resolve(d, src));
          const file = target && fs.existsSync(target) && fs.statSync(target).isFile() ? target : path.join(d, "index.html");
          out.push({ course, file, name, paper: PAPER.test(name), embedded: true });
        };
        for (const f of inner) {
          if (/http-equiv="refresh"/i.test(fs.readFileSync(path.join(dir, f), "utf8"))) continue;
          const base = f.replace(/\.html$/, "");
          const name = !rel || base === path.basename(rel).replace(/^\d+-/, "") || base === path.basename(rel) || base === "interactive-exam"
            ? rel || base
            : inner.length > 1 ? `${rel}/${base}` : rel;
          add(f, name);
        }
        // A page with no inner exam file is an exam itself, unless it is a folder hub.
        const redirect = html.includes("index.html") && /http-equiv="refresh"/i.test(fs.readFileSync(path.join(dir, "index.html"), "utf8"));
        if (!inner.length && html.length && rel && !redirect && !HUBS.test(path.basename(dir))) addEmbedded(dir, rel);
        for (const s of subdirs) walk(path.join(dir, s.name));
      };
      walk(exams);
    }
  }
  // The same file can be reached twice; keep the exam itself over the page embedding it.
  const seen = new Set();
  return out.sort((a, b) => !!a.embedded - !!b.embedded).filter((p) => !seen.has(p.file) && seen.add(p.file));
}
const outBase = (p) =>
  path.join(OUT, p.course, p.paper ? "papers" : "chapter-quizzes", p.name.replace(/\//g, "--"));

/* ------------------------------------------------ question data in scripts */
// The Mock Exam builder already knows how to read data literals out of scripts.
function bankTools() {
  const file = path.join(__dirname, "build-mock-exam-banks.js");
  const src = fs
    .readFileSync(file, "utf8")
    .replace(/^#!.*/, "")
    .replace(/\nmain\(\);\s*$/, "\nmodule.exports = { literals, scriptsOf, textOf };\n");
  if (!src.includes("module.exports = { literals")) throw Error("build-mock-exam-banks.js no longer ends with main();");
  const m = { exports: {} };
  vm.runInThisContext(`(function(require,module,exports,__dirname,__filename,process){${src}\n})`, { filename: file })(
    require("module").createRequire(file), m, m.exports, __dirname, file, { ...process, argv: ["node", file], env: process.env });
  return m.exports;
}
const Q_KEY = /^(q|question|prompt|stem|text|statement|scenario|title)$/;
const A_KEY = /^(a|ans|answer|answers|correct|c|key|model|modelAnswer|solution|accept|accepted|pairs|rows|items|fields|groups|rubric|why|explanation|explain|exp|e|kw|keywords|sample|opts|options|choices)$/;
function questionData(file, tools) {
  const html = fs.readFileSync(file, "utf8");
  const found = [];
  const visit = (v, depth) => {
    if (!v || typeof v !== "object" || depth > 5) return;
    if (Array.isArray(v)) {
      const hits = v.filter((x) => x && typeof x === "object" && !Array.isArray(x) &&
        Object.keys(x).some((k) => Q_KEY.test(k)) && Object.keys(x).some((k) => A_KEY.test(k)));
      if (hits.length && hits.length >= v.length / 2) return void found.push(...v);
      // Questions kept as plain lists, e.g. ["Lecture 3", "question", [options], "b"].
      const lists = v.filter((x) => Array.isArray(x) && x.length > 1 && x.some((y) => typeof y === "string" && y.length > 14));
      if (v.length > 2 && lists.length === v.length) return void found.push(...v);
    }
    for (const x of Object.values(v)) visit(x, depth + 1);
  };
  const json = [...html.matchAll(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)];
  for (const m of json) try { visit(JSON.parse(m[1].replace(/<\\\//g, "</")), 0); } catch (_) {}
  // Answer keys such as { q1: "b", q2: ["a", "c"] } with the questions in the markup.
  const keys = [];
  for (const s of tools.scriptsOf(html, file))
    for (const { value } of tools.literals(s)) {
      visit(value, 0);
      if (value && !Array.isArray(value) && typeof value === "object") {
        const ks = Object.keys(value);
        if (ks.length > 2 && ks.filter((k) => /^[a-z-]*\d+[a-z]?$/i.test(k)).length > ks.length * 0.7) keys.push(value);
      }
    }
  const seen = new Set();
  const uniq = (a) => a.filter((x) => { const j = JSON.stringify(x); return !seen.has(j) && seen.add(j); });
  return { questions: uniq(found), keys: uniq(keys) };
}
const ANSWER = ["correct", "answer", "ans", "a", "c", "key"];
/** Spell the right option out, so the archive reads without knowing each quiz's format. */
function withAnswer(q) {
  if (!q || typeof q !== "object") return q;
  if (Array.isArray(q)) return q.map(withAnswer);
  const out = Object.fromEntries(Object.entries(q).map(([k, v]) => [k, withAnswer(v)]));
  const opts = ["options", "opts", "o", "choices"].map((k) => q[k]).find(Array.isArray);
  if (!opts || !opts.every((o) => typeof o === "string")) return out;
  const key = ANSWER.find((k) => q[k] !== undefined);
  // Quizzes from build_se423_quizzes.py list the right option first and shuffle on screen.
  const picks = key ? [].concat(q[key]) : q.type === "mcq" ? [0] : [];
  const words = picks.map((i) => (Number.isInteger(i) ? opts[i] : undefined));
  if (words.length && words.every((w) => w !== undefined)) out["CORRECT ANSWER"] = words.join(" ; ");
  return out;
}
function show(v, tools, pad = "") {
  const plain = (s) => tools.textOf(String(s).replace(/<br\s*\/?>/gi, " ")).trim() || String(s);
  if (v === null || typeof v !== "object") return typeof v === "string" ? (/\n/.test(v.trim()) ? "\n" + v.trim().split("\n").map((l) => pad + "    " + l).join("\n") : plain(v)) : String(v);
  if (Array.isArray(v)) {
    if (v.every((x) => x === null || typeof x !== "object") && v.join("").length < 90) return v.map((x) => show(x, tools)).join(" | ");
    return "\n" + v.map((x, i) => `${pad}${i}. ${show(x, tools, pad + "   ").replace(/^\n\s*/, "")}`).join("\n");
  }
  return "\n" + Object.entries(v).filter(([, x]) => x !== "" && x != null)
    .map(([k, x]) => `${pad}- ${k}: ${show(x, tools, pad + "  ")}`).join("\n");
}

/* ------------------------------------------------------------ in the page */
// Text of the page in reading order, hidden answers and data-* answer marks included.
const READ = `(() => {
  const root = document.querySelector("main") || document.body;
  const SKIP = /^(SCRIPT|STYLE|NAV|BUTTON|NOSCRIPT|TEMPLATE|LINK|HEAD|FOOTER)$/;
  const BLOCK = /^(P|DIV|SECTION|ARTICLE|LI|TR|H[1-6]|PRE|UL|OL|TABLE|LABEL|FIELDSET|LEGEND|DETAILS|SUMMARY|FORM|HEADER|FIGURE|FIGCAPTION|BLOCKQUOTE|DL|DT|DD|BR|HR|TEXTAREA|SELECT)$/;
  const attrs = (e) => [...e.attributes].filter(a => /^data-(answer|answers|correct|key|accept|accepted|solution|expected|model|keywords)$/.test(a.name) && a.value).map(a => a.value);
  const keyFor = (e) => { const b = e.closest("[data-answer],[data-correct],[data-key]"); return b && (b.dataset.answer || b.dataset.correct || b.dataset.key); };
  let out = "";
  const walk = (n, pre) => {
    if (n.nodeType === 3) { out += pre ? n.data : n.data.replace(/\\s+/g, " "); return; }
    if (n.nodeType !== 1) return;
    const t = n.tagName.toUpperCase();
    if (n.classList.contains("katex")) { const a = n.querySelector("annotation"); out += a ? " $" + a.textContent.trim() + "$ " : n.textContent; return; }
    if (n.classList.contains("katex-html")) return;
    // Quiz answers are sometimes buttons; tools like Check / Reset are not wanted.
    const optBtn = t === "BUTTON" && /opt|choice/i.test(n.className + " " + (n.parentElement ? n.parentElement.className : ""));
    if (SKIP.test(t) && !optBtn) return;
    if (t === "SVG") { const s = [...n.querySelectorAll("text,title")].map(x => x.textContent.trim()).filter(Boolean).join(" · "); if (s) out += "\\n[diagram: " + s + "]\\n"; return; }
    if (t === "IMG") { const s = n.getAttribute("src") || ""; out += "\\n[image: " + (n.alt || "") + (s.startsWith("data:") ? "" : " " + new URL(s, location.href).pathname) + "]\\n"; return; }
    if (t === "INPUT") {
      if (/radio|checkbox/.test(n.type)) { const k = keyFor(n); const ok = n.dataset.correct === "true" || (k && k.split(/[,|]/).map(x => x.trim().toLowerCase()).includes(n.value.toLowerCase())); out += ok ? "(x) " : "( ) "; }
      else if (!/hidden|button|submit/.test(n.type)) out += " ____ " + (attrs(n).length ? "[answer: " + attrs(n).join(" / ") + "] " : "");
      return;
    }
    if (t === "SELECT") { out += " [choose: " + [...n.options].map(o => o.text.trim()).filter(Boolean).join(" / ") + "] " + (attrs(n).length ? "[answer: " + attrs(n).join(" / ") + "] " : ""); return; }
    if (t === "TEXTAREA") { out += "\\n" + (n.value ? n.value : "____") + (attrs(n).length ? " [answer: " + attrs(n).join(" / ") + "]" : "") + "\\n"; return; }
    const b = BLOCK.test(t) || optBtn;
    if (b) out += "\\n";
    if (/^H[1-4]$/.test(t)) out += "\\n### ";
    if (t === "PRE") out += "\`\`\`\\n";
    if (t === "LI" || optBtn) out += "- ";
    const a = attrs(n);
    for (const c of n.childNodes) walk(c, pre || t === "PRE");
    if (t === "TD" || t === "TH") out += " | ";
    if (t === "PRE") out += "\\n\`\`\`";
    if (a.length) out += " [answer: " + a.join(" / ") + "]";
    if (b) out += "\\n";
  };
  walk(root, false);
  const Q = ".q,.q-card,.question,.question-card,.quiz-q,.written-q,.exam-q,.q-item,.qCard,.math-one-question,.pq-item";
  const cards = [...root.querySelectorAll(Q)].filter(e => !e.parentElement.closest(Q)).length;
  return { cards, title: document.title.trim(), text: out.replace(/[ \\t]+\\n/g, "\\n").replace(/\\n[ \\t]+(?=\\S)/g, m => m).replace(/\\n{3,}/g, "\\n\\n").trim() };
})()`;
// Open every answer for the PDF. Everything is forced to print in light mode.
const REVEAL = `(async () => {
  window.confirm = () => true; window.alert = () => {}; window.print = () => {};
  const st = document.createElement("style");
  st.textContent = "*,*::before,*::after{box-shadow:none!important;text-shadow:none!important;filter:none!important;backdrop-filter:none!important;animation:none!important;transition:none!important;content-visibility:visible!important}" +
    "body *{opacity:1!important}svg *{stroke-dashoffset:0!important}html,body{background:#fff!important}body::before,body::after{display:none!important}" +
    "";
  document.querySelectorAll("body *").forEach(e => { const p = getComputedStyle(e).position; if (p === "fixed") e.style.setProperty("display", "none", "important"); else if (p === "sticky") e.style.setProperty("position", "static", "important"); });
  document.querySelectorAll("body *").forEach(e => { const t = getComputedStyle(e).transform; if (t !== "none" && /matrix\\(1, 0, 0, 1,/.test(t) && !e.closest("svg,.katex")) e.style.setProperty("transform", "none", "important"); });
  document.head.append(st);
  document.querySelectorAll("details").forEach(d => d.open = true);
  const go = (re) => [...document.querySelectorAll("button")].filter(b => re.test(b.innerText.trim()) && !/hide/i.test(b.innerText)).forEach(b => { try { b.click(); } catch (_) {} });
  go(/^\\W*show (all )?(mock |model )?(answers?|solutions?)/i);
  go(/^\\W*(check( this| all)?( answers?)?|mark my answer)$/i);
  go(/^\\W*submit/i);
  await new Promise(r => setTimeout(r, 300));
  document.querySelectorAll("[class]").forEach(e => {
    if (/(^|[\\s-])(solution|model|model-answer|mock-answer|answer-box|answer-panel|answer-reveal|answer-content|explanation|explain|feedback|why)([\\s-]|$)/.test(e.className + "") && e.textContent.trim()) {
      e.hidden = false; if (getComputedStyle(e).display === "none") e.style.setProperty("display", "block", "important");
      e.style.setProperty("max-height", "none", "important"); e.style.setProperty("visibility", "visible", "important"); e.style.setProperty("opacity", "1", "important");
    }
  });
  // Exams that show one question at a time: print them all.
  document.querySelectorAll(".math-one-question").forEach(e => { e.hidden = false; e.style.setProperty("display", "block", "important"); });
  // Gradients make each PDF several MB; use flat colours that keep the text readable.
  const flat = document.createElement("style"); flat.textContent = "*::before,*::after{background-image:none!important}"; document.head.append(flat);
  document.querySelectorAll("body, body *").forEach(e => {
    const c = getComputedStyle(e);
    if (!/gradient/.test(c.backgroundImage) || /url\\(/.test(c.backgroundImage)) return;
    const clip = /text/.test(c.webkitBackgroundClip || c.backgroundClip);
    const light = (c.color.match(/[\\d.]+/g) || []).slice(0, 3).reduce((a, b) => a + +b, 0) > 540;
    e.style.setProperty("background-image", "none", "important");
    if (clip) { e.style.setProperty("-webkit-text-fill-color", "#5b2a86", "important"); e.style.setProperty("background-color", "transparent", "important"); }
    else if (light) e.style.setProperty("background-color", "#5b2a86", "important");
  });
  document.querySelectorAll("img[loading=lazy]").forEach(i => i.loading = "eager");
  await Promise.race([Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => i.onload = i.onerror = r))), new Promise(r => setTimeout(r, 25000))]);
  return [...document.images].filter(i => !i.naturalWidth && i.getAttribute("src")).length;
})()`;

/* ------------------------------------------------------------------ Chrome */
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2" };
async function browser() {
  const srv = http.createServer((q, r) => {
    let p = path.join(DOCS, decodeURIComponent(q.url.split("?")[0]));
    if (!p.startsWith(DOCS)) return r.writeHead(403).end();
    if (p.endsWith(path.sep)) p += "index.html";
    fs.readFile(p, (e, b) => (e ? r.writeHead(404).end() : r.writeHead(200, { "content-type": MIME[path.extname(p)] || "application/octet-stream" }).end(b)));
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "exam-archive-"));
  const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--disable-extensions", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((ok, bad) => {
    let s = "";
    chrome.stderr.on("data", (d) => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
    setTimeout(() => bad(Error("Chrome did not start: " + s)), 20000).unref();
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = {}, onEvent = {};
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) { const [ok, bad] = pending[d.id]; delete pending[d.id]; d.error ? bad(Error(d.error.message)) : ok(d.result); }
    else if (onEvent[d.sessionId]) onEvent[d.sessionId](d);
  };
  const send = (method, params, sessionId) => new Promise((ok, bad) => { pending[++id] = [ok, bad]; ws.send(JSON.stringify({ id, method, params: params || {}, sessionId })); });
  return {
    async page(file, fn) {
      const { targetId } = await send("Target.createTarget", { url: "about:blank" });
      const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
      const s = (m, p) => send(m, p, sessionId);
      try {
        await s("Page.enable"); await s("Network.enable");
        await s("Network.setBlockedURLs", { urls: ["*firebase*", "*firestore*", "*google-analytics*", "*googletagmanager*", "*cloudflareinsights*"] });
        await s("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
        const loaded = new Promise((r) => (onEvent[sessionId] = (d) => d.method === "Page.loadEventFired" && r()));
        const rel = path.relative(DOCS, file).split(path.sep).map(encodeURIComponent).join("/");
        await s("Page.navigate", { url: `http://127.0.0.1:${srv.address().port}/${rel}` });
        await Promise.race([loaded, new Promise((r) => setTimeout(r, 10000))]);
        await new Promise((r) => setTimeout(r, 400));
        const ev = async (expression) => {
          const r = await s("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
          if (r.exceptionDetails) throw Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text);
          return r.result.value;
        };
        return await fn(ev, s);
      } finally { delete onEvent[sessionId]; await send("Target.closeTarget", { targetId }).catch(() => {}); }
    },
    close() {
      return new Promise((r) => {
        chrome.once("exit", () => { try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch (_) {} r(); });
        send("Browser.close").catch(() => {}); srv.close();
      });
    },
  };
}

/* -------------------------------------------------------------------- main */
function writeIndex() {
  const pages = findPages();
  const rows = {};
  let missing = 0;
  for (const p of pages) {
    const b = outBase(p);
    if (!fs.existsSync(b + ".md")) { missing++; console.log("not archived yet:", p.course, p.name); continue; }
    const title = fs.readFileSync(b + ".md", "utf8").split("\n", 1)[0].replace(/^# /, "");
    const rel = (x) => path.relative(OUT, x).split(path.sep).map(encodeURIComponent).join("/");
    const line = `- [${title}](${rel(b + ".md")})` + (fs.existsSync(b + ".pdf") ? ` · [PDF](${rel(b + ".pdf")})` : "");
    ((rows[p.course] ||= { papers: [], quizzes: [] })[p.paper ? "papers" : "quizzes"]).push(line);
  }
  let md = "# Exam archive\n\nEvery exam question on the site, kept in full. Rebuild with `scripts/build_exam_archive.js` after adding papers.\n\nETHCS303 is not included because it is paid content.\n";
  for (const c of Object.keys(rows).sort()) {
    md += `\n## ${c.toUpperCase()}\n`;
    if (rows[c].papers.length) md += `\n**Past papers, midterms and finals**\n\n${rows[c].papers.join("\n")}\n`;
    if (rows[c].quizzes.length) md += `\n**Chapter quizzes**\n\n${rows[c].quizzes.join("\n")}\n`;
  }
  fs.writeFileSync(path.join(OUT, "README.md"), md);
  console.log(`README.md: ${pages.length - missing} pages listed, ${missing} missing`);
}
async function main() {
  const [mode, only] = process.argv.slice(2);
  if (mode === "--index") return writeIndex();
  if (mode !== "papers" && mode !== "quizzes") { console.log("usage: build_exam_archive.js papers|quizzes [course,course] | --index"); process.exit(2); }
  const tools = bankTools();
  const pages = findPages().filter((p) => p.paper === (mode === "papers") && (!only || only.split(",").includes(p.course)));
  const b = await browser();
  let next = 0, failed = 0;
  const one = async (p) => {
    const base = outBase(p);
    if (/\.pdf$/i.test(p.file)) {
      fs.mkdirSync(path.dirname(base), { recursive: true });
      fs.copyFileSync(p.file, base + ".pdf");
      fs.writeFileSync(base + ".md", `# ${p.course.toUpperCase()} | ${path.basename(p.file, ".pdf").replace(/-/g, " ")}\n\nThis one is a PDF; the full copy is beside this file.\n`);
      return console.log([p.course, p.name, "copied PDF"].join("\t"));
    }
    const { questions, keys } = questionData(p.file, tools);
    await b.page(p.file, async (ev, s) => {
      const { title, text, cards } = await ev(READ);
      const src = path.relative(ROOT, p.file).split(path.sep).join("/");
      let md = `# ${title.replace(/\s+/g, " ") || p.name}\n\nCourse: ${p.course.toUpperCase()}  \nSource: ${src}\n\n## Paper\n\n${text}\n`;
      if (questions.length) md += `\n## Questions with answers (${questions.length})\n\nAnswer numbers count from 0, matching the numbered options.\n${questions.map((q, i) => `\n### ${i + 1}\n${show(withAnswer(q), tools)}`).join("\n")}\n`;
      if (keys.length) md += `\n## Answer key\n${keys.map((k) => show(k, tools)).join("\n")}\n`;
      fs.mkdirSync(path.dirname(base), { recursive: true });
      fs.writeFileSync(base + ".md", md);
      let broken = 0;
      // SE371 is a code editor showing one task at a time: its text copy is the complete one.
      if (p.paper && p.course !== "se371") {
        broken = await ev(REVEAL);
        await s("Emulation.setEmulatedMedia", { media: "screen", features: [{ name: "prefers-color-scheme", value: "light" }] });
        const { data } = await s("Page.printToPDF", { printBackground: true, scale: 0.8, marginTop: 0.4, marginBottom: 0.4, marginLeft: 0.4, marginRight: 0.4 });
        fs.writeFileSync(base + ".pdf", Buffer.from(data, "base64"));
      }
      console.log([p.course, p.name, `cards=${cards}`, `text=${text.length}`, `marks=${(text.match(/\[answer: |\(x\) |model answer|sample answer|solution|correct answer|explanation/gi) || []).length}`, `data=${questions.length}`, `keys=${keys.length}`, broken ? `BROKEN-IMAGES=${broken}` : ""].join("\t"));
    });
  };
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (next < pages.length) {
      const p = pages[next++];
      try { await one(p); } catch (e) { failed++; console.log(`FAILED\t${p.course}\t${p.name}\t${String(e).slice(0, 200)}`); }
    }
  }));
  await b.close();
  console.log(`${pages.length - failed} of ${pages.length} ${mode} archived`);
  process.exit(failed ? 1 : 0);
}
main();
