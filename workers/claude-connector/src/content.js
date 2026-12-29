// Everything the site offers, read from the same index as the site's own
// search (scripts/build_deep_search_index.py, docs/javascripts/deep-search.js).
// That index leaves out the paid ETHCS303 course and practice-quiz answers.
export const SITE = "https://shoug-tech.com";
const INDEX = SITE + "/search/data/";
const PAID = /ethcs\s*-?\s*303/i;
const PAGE_CHARS = 60000;

let metaCache = null;
async function getJson(url) {
  const res = await fetch(url, {
    cf: { cacheTtl: 300, cacheEverything: true },
  });
  if (!res.ok) throw new Error("The site's content index is unavailable.");
  return res.json();
}
async function meta() {
  if (metaCache && Date.now() - metaCache.at < 300000) return metaCache.data;
  const data = await getJson(INDEX + "meta.json");
  metaCache = { at: Date.now(), data };
  return data;
}

/* Same normalizing as normalize() in build_deep_search_index.py. */
export function words(text) {
  return (
    String(text)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{Mn}/gu, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ـ/g, "")
      .match(/[\p{L}\p{N}]+/gu) || []
  );
}
export function variants(w) {
  const v = [w];
  if (w.length > 4 && /ies$/.test(w)) v.push(w.slice(0, -3) + "y");
  if (w.length > 4 && /(s|x|ch|sh)es$/.test(w)) v.push(w.slice(0, -2));
  if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) v.push(w.slice(0, -1));
  if (!/s$/.test(w)) v.push(w + "s");
  if (/y$/.test(w) && w.length > 3) v.push(w.slice(0, -1) + "ies");
  if (/(s|x|ch|sh)$/.test(w)) v.push(w + "es");
  return v;
}

// passage key "doc:passage" for every passage holding a form of the word
async function hitsFor(m, word) {
  const forms = variants(word);
  const lo = [...forms].sort()[0];
  let hi = [...forms].sort().at(-1);
  if (word.length >= 4 && word + "\uffff" > hi) hi = word + "\uffff";
  const ids = m.t
    .map((_, i) => i)
    .filter((i) => m.t[i] <= hi && (i + 1 >= m.t.length || m.t[i + 1] > lo));
  const chunks = await Promise.all(
    ids.map((i) => getJson(`${INDEX}t${i}.json?v=${m.v}`)),
  );
  const keys = new Set();
  let extra = 0;
  for (const c of chunks)
    for (const term in c) {
      const exact = forms.includes(term);
      if (!exact && !(word.length >= 4 && term.startsWith(word))) continue;
      if (!exact && ++extra > 120) continue;
      for (const part of c[term].split(";")) {
        const [d, ps] = part.split(":");
        for (const p of ps.split(".")) keys.add(d + ":" + p);
      }
    }
  return keys;
}
async function passages(m, d) {
  const entry = m.d[d][4];
  const parts = typeof entry === "number" ? [[entry, 0]] : entry;
  const out = [];
  for (const b of await Promise.all(
    parts.map((p) => getJson(`${INDEX}p${p[0]}.json?v=${m.v}`)),
  )) {
    const own = b[d];
    if (own) own[1].forEach((item, i) => (out[own[0] + i] = item));
  }
  return out;
}
const courseCode = (c) =>
  String(c || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");

export async function search(query, course, limit = 10) {
  const m = await meta();
  let want = courseCode(course);
  const terms = [];
  for (const w of words(query)) {
    if (!want && Object.hasOwn(m.courses, w.toUpperCase()))
      want = w.toUpperCase();
    else if (w.length > 1 && !m.stop.includes(w) && !terms.includes(w))
      terms.push(w);
  }
  // Only a course was named: list what it has.
  if (!terms.length) {
    if (!want)
      return { results: [], note: "Search for a topic or course code." };
    return {
      results: m.d
        .filter((x) => x[2] === want)
        .slice(0, 100)
        .map((x) => ({
          title: x[1],
          course: x[2],
          kind: x[3],
          url: SITE + x[0],
        })),
    };
  }
  const count = new Map();
  for (const keys of await Promise.all(
    terms.slice(0, 8).map((w) => hitsFor(m, w)),
  ))
    for (const k of keys) count.set(k, (count.get(k) || 0) + 1);
  const docs = new Map();
  for (const [k, n] of count) {
    const [d, p] = k.split(":").map(Number);
    const doc = m.d[d];
    if (!doc || (want && doc[2] !== want)) continue;
    const x = docs.get(d) || { d, best: 0, p, hits: 0 };
    x.hits++;
    if (n > x.best || (n === x.best && p < x.p))
      Object.assign(x, { best: n, p });
    docs.set(d, x);
  }
  const score = (x) =>
    x.best * 1000 +
    terms.filter((w) => words(m.d[x.d][1]).includes(w)).length * 200 +
    Math.min(x.hits, 150);
  const top = [...docs.values()]
    .sort((a, b) => score(b) - score(a) || a.d - b.d)
    .slice(0, limit);
  return {
    results: await Promise.all(
      top.map(async (x) => {
        const [url, title, code, kind] = m.d[x.d];
        const hit = (await passages(m, x.d))[x.p] || ["", "", ""];
        return {
          title,
          course: code,
          kind,
          url: SITE + url,
          passage: x.p,
          heading: hit[1],
          excerpt: around(hit[2], terms),
        };
      }),
    ),
    documents_found: docs.size,
  };
}
function around(text, terms) {
  const low = text.toLowerCase();
  const at = Math.max(
    0,
    Math.min(
      ...terms.map((t) => low.indexOf(t)).filter((i) => i >= 0),
      text.length,
    ) - 150,
  );
  return text.slice(at === text.length - 150 ? 0 : at).slice(0, 500);
}

export async function readPage(url, from = 0) {
  let path;
  try {
    const u = new URL(url, SITE);
    if (u.origin !== SITE) throw 0;
    path = decodeURIComponent(u.pathname);
  } catch {
    return { error: "Give a shoug-tech.com address from the search results." };
  }
  if (PAID.test(path))
    return {
      error:
        "ETHCS303 is a paid course and isn't available through Claude. Open it on the site.",
    };
  const m = await meta();
  const norm = (p) =>
    decodeURIComponent(p)
      .replace(/index\.html$/, "")
      .replace(/\/$/, "");
  const d = m.d.findIndex((x) => norm(x[0]) === norm(path));
  if (d < 0)
    return {
      error: "That page isn't in the index. Use search_site to find it.",
    };
  const all = await passages(m, d);
  let text = "";
  let i = Math.max(0, from);
  for (; i < all.length; i++) {
    if (!all[i]) continue;
    const [, heading, body] = all[i];
    const block = (heading ? "## " + heading + "\n" : "") + body + "\n\n";
    if (text && text.length + block.length > PAGE_CHARS) break;
    text += block.slice(0, PAGE_CHARS);
  }
  const out = {
    title: m.d[d][1],
    course: m.d[d][2],
    kind: m.d[d][3],
    url: SITE + m.d[d][0],
    text,
  };
  if (i < all.length) out.continue_from = i;
  return out;
}

export async function overview() {
  const [m, app] = await Promise.all([
    meta(),
    getJson(SITE + "/app-content.json"),
  ]);
  const counts = {};
  for (const x of m.d)
    if (x[2]) (counts[x[2]] ||= {})[x[3]] = (counts[x[2]][x[3]] || 0) + 1;
  const item = (x) => ({
    title: x.title?.en || x.title,
    description: x.description?.en || undefined,
    url: x.url || undefined,
  });
  return {
    courses: Object.entries(m.courses)
      .filter(([c]) => !PAID.test(c))
      .map(([code, name]) => ({ code, name, materials: counts[code] || {} })),
    tools: (app.tools || []).map(item),
    workshops: (app.workshops || []).map(item),
    resources: (app.resources || []).map(item),
    note: "ETHCS303 is a paid course on the site and isn't readable here.",
  };
}
