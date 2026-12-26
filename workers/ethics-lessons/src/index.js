// Adds lessons to the paid ETHCS303 "Slides" recordings, and serves the course at
// its Humanities address, without redeploying the course Worker (whose private
// page source lives on one machine).
//
// This Worker holds no access rules. It asks shoug-course-access for an existing
// paid page using the visitor's own request; only if that Worker returns the real
// page (not the access gate) is it adapted into a new lesson. The videos are
// served by shoug-course-access from the private bucket.
import { CHAPTERS, GROUPS, LESSONS } from "./lessons.js";

export const COURSE = "/academics/humanities/ethcs303/";
export const SLIDES = COURSE + "video-explanations/slides/";
const TEMPLATE = SLIDES + "phishing/";
const SITE = "https://shoug-tech.com";

// Other Courses became Humanities on 2026-12-22. shoug-course-access only learns
// the new address when it is redeployed from the private source, so until then
// this Worker asks it for the old address and rewrites the links in the answer.
// Old addresses redirect here permanently.
const NOW = "/academics/humanities/ethcs303";
const OLD = "/academics/other-courses/ethcs303";
function moveTo(path, from, to) {
  for (const base of ["", "/ai-context"]) {
    const p = base + from;
    if (path === p || path.startsWith(p + "/"))
      return base + to + path.slice(p.length);
  }
  return null;
}
export const oldPath = (path) => moveTo(path, NOW, OLD);
export const newPath = (path) => moveTo(path, OLD, NOW);
// STAT101 and ECON101 left Other Courses for Math and Business, not Humanities.
export const modernize = (text) =>
  text
    .replace(
      /\/academics\/other-courses\/(?!stat101|econ101)/g,
      "/academics/humanities/",
    )
    .replace(
      /academics%2Fother-courses%2F(?!stat101|econ101)/gi,
      "academics%2Fhumanities%2F",
    )
    .replaceAll("tree-other-courses", "tree-humanities")
    .replaceAll("OTHER COURSES", "HUMANITIES")
    .replaceAll("Other Courses", "Humanities")
    .replace(/مواد أخرى(?! أنهيتها)|مواد ثانية/g, "العلوم الإنسانية");
const TEXT = /^(text\/|application\/(json|javascript|xml)\b)/i;
async function adapt(response) {
  const headers = new Headers(response.headers);
  const location = headers.get("Location");
  if (location) headers.set("Location", modernize(location));
  if (!response.body || !TEXT.test(headers.get("Content-Type") || ""))
    return new Response(response.body, { status: response.status, headers });
  for (const name of ["Content-Length", "ETag", "Content-Encoding"])
    headers.delete(name);
  return new Response(modernize(await response.text()), {
    status: response.status,
    headers,
  });
}
// The course Worker answers an address it does not protect with a JSON 404.
const unknown = (r) =>
  r.status === 404 && (r.headers.get("Content-Type") || "").includes("json");
export async function upstream(request, env) {
  const url = new URL(request.url);
  const old = oldPath(url.pathname);
  if (!old) return env.COURSE.fetch(request);
  const spare = ["GET", "HEAD"].includes(request.method)
    ? null
    : request.clone();
  const first = await env.COURSE.fetch(request);
  if (!unknown(first)) return adapt(first);
  url.pathname = old;
  return adapt(await env.COURSE.fetch(new Request(url, spare || request)));
}
// The service worker comes from the course Worker's bundle too. An old copy keeps
// only the old address out of its offline cache, so the new one is added.
async function serviceWorker(request, env) {
  const response = await env.COURSE.fetch(request);
  if (!response.ok || request.method === "HEAD") return response;
  let text = await response.text();
  for (const base of ["", "/ai-context"]) {
    const old = `url.pathname.startsWith("${base}${OLD}")`;
    const now = `url.pathname.startsWith("${base}${NOW}")`;
    if (text.includes(old) && !text.includes(now))
      text = text.replace(old, `${old} ||\n    ${now}`);
  }
  const headers = new Headers(response.headers);
  for (const name of ["Content-Length", "ETag", "Content-Encoding"])
    headers.delete(name);
  return new Response(text, { status: response.status, headers });
}

const esc = (v) =>
  String(v).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const time = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const both = (en, ar) => `data-en-text="${esc(en)}" data-ar-text="${esc(ar)}"`;
const sidebarItem = (l, active) =>
  `<li class="tree-item tree-viewer${active ? " file-active" : ""}"><a class="tree-file" href="${SLIDES}${l.slug}/">${active ? '<span class="status-dot"></span>' : ""}${esc(l.title)}</a></li>`;

function card(l) {
  return `<a class="video-card" href="${SLIDES}${l.slug}/" data-ar-title="${esc(l.titleAr)}"><span class="video-card-thumb"><img src="${l.poster}" alt="Slide from the ${esc(l.title)} recording" width="640" height="360" loading="lazy" decoding="async"><span class="video-card-play"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="rgba(5,2,10,0.55)" stroke="rgba(255,255,255,0.8)" stroke-width="1.2"/><path d="M10 8.2 16 12l-6 3.8Z" fill="#fff"/></svg></span><span class="video-card-duration">${time(l.seconds)}</span></span><span class="video-card-body"><span class="video-card-title">${esc(l.title)}</span><span class="video-card-caption">${esc(l.caption)}</span></span></a>`;
}
const groupsHtml = () =>
  GROUPS.map(
    (g) =>
      `<div class="video-group"><h3 class="video-group-label" ${both(g.label, g.labelAr)}>${esc(g.label)}<span class="video-group-count">${g.lessons.length} videos</span></h3><div class="video-grid">${g.lessons.map(card).join("")}</div></div>`,
  ).join("");

// The new chapters come before Social Engineering in the slides.
const NEXT = `${SLIDES}social-engineering/`;
function addSidebar(html, active) {
  const items = LESSONS.map((l) => sidebarItem(l, l === active)).join("");
  return html.replace(
    new RegExp(
      `<li\\b[^>]*>\\s*<a\\b[^>]*class="tree-file"[^>]*href="${NEXT}"`,
    ),
    (m) => items + m,
  );
}
function numberHeadings(html) {
  return html.replace(
    /<h3\b[^>]*class="video-group-label"[^>]*>[^<]*/g,
    (heading) => {
      const name = /data-en-text="([^"]*)"/.exec(heading)?.[1];
      const chapter = Object.hasOwn(CHAPTERS, name) ? CHAPTERS[name] : null;
      if (!chapter) return heading;
      return heading
        .replace(/data-en-text="/, `$&${chapter[0]} · `)
        .replace(/data-ar-text="/, `$&${chapter[1]} · `)
        .replace(/>\s*/, `>${chapter[0]} · `);
    },
  );
}
export function duration(seconds) {
  const minutes = Math.ceil(seconds / 60),
    h = Math.floor(minutes / 60),
    m = minutes % 60;
  return {
    en: [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(" "),
    ar: [h && `${h} س`, m && `${m} د`].filter(Boolean).join(" "),
  };
}
// Chapter totals come from the runtimes on the cards, so they can't go stale.
// Arabic mode replaces the whole heading with data-ar-text, so it goes there too.
function addTotals(html) {
  return html
    .split(/(?=<div\b[^>]*class="video-group")/)
    .map((part) => {
      const times = [
        ...part.matchAll(/class="video-card-duration"[^>]*>\s*([\d:]+)\s*</g),
      ].map((m) => m[1].split(":").reduce((sum, n) => sum * 60 + Number(n), 0));
      if (!times.length || !part.includes("video-group-count")) return part;
      const total = duration(times.reduce((a, b) => a + b, 0));
      return part
        .replace(
          /(class="video-group-label"[^>]*data-ar-text="[^"]*)"/,
          `$1 · الفيديوهات: ${times.length} · المدة: ${total.ar}"`,
        )
        .replace(
          /(class="video-group-count"[^>]*>[^<]*?)\s*</,
          `$1 · <strong style="color:var(--text-secondary, inherit)">${total.en} total</strong><`,
        );
    })
    .join("");
}
export function indexPage(html) {
  const start = html.indexOf('id="section-video-explanations"');
  const end = html.indexOf("</section>", start);
  if (start < 0 || end < 0) return null;
  const next = html.indexOf(`href="${NEXT}"`, start);
  const at =
    next > 0 && next < end
      ? html.lastIndexOf('<div class="video-group">', next)
      : -1;
  const where = at > start ? at : end;
  return addSidebar(
    addTotals(
      numberHeadings(html.slice(0, where)) +
        groupsHtml() +
        numberHeadings(html.slice(where)),
    ),
  );
}

const thumb = (dir, label) =>
  `<button class="video-vote" type="button" data-vote="${dir}" aria-pressed="false" aria-label="${label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dir === "up" ? '<path d="M7 22V10l5-8a2.2 2.2 0 0 1 2 2.4L13 9h5.5a2 2 0 0 1 2 2.4l-1.5 8a2 2 0 0 1-2 1.6Z"/><path d="M7 10H4v12h3"/>' : '<path d="M17 2v12l-5 8a2.2 2.2 0 0 1-2-2.4L11 15H5.5a2 2 0 0 1-2-2.4l1.5-8A2 2 0 0 1 7 3Z"/><path d="M17 14h3V2h-3"/>'}</svg><span class="video-vote-count" data-count="${dir}">0</span></button>`;
function pager(l) {
  const i = LESSONS.indexOf(l);
  const link = (slug, title, rel, label) =>
    `<a class="pager-${rel}" rel="${rel}" href="${SLIDES}${slug}/"><span class="pager-label">${label}</span><span class="pager-title">${esc(title)}</span></a>`;
  const before = LESSONS[i - 1] || {
    slug: "professional-ethics-part-3",
    title: "Professional Ethics — Part 3",
  };
  const after = LESSONS[i + 1] || {
    slug: "social-engineering",
    title: "Social Engineering",
  };
  return `<nav class="video-pager" aria-label="Video navigation">${link(before.slug, before.title, "prev", "Previous")}${link(after.slug, after.title, "next", "Next")}</nav>`;
}
function section(l) {
  return `<section id="section-video-explanations" class="video-detail" data-video-lesson data-reaction-key="ethcs303-${l.slug}" aria-labelledby="video-heading"><div class="video-detail-head"><a class="video-back" href="${SLIDES}" ${both("Back to Slides", "العودة إلى الشرائح")}>Back to Slides</a><h2 class="video-title section-label" id="video-heading" ${both(l.title, l.titleAr)}>${esc(l.title)}</h2><div class="video-meta"><span class="video-meta-tag">${esc(l.label)}</span><span>Runtime ${time(l.seconds)}</span></div></div><div class="video-player"><video controls playsinline preload="none" poster="${l.poster}" src="${l.video}" aria-label="${esc(l.title)}"><track kind="captions" srclang="ar" label="العربية / English (automatic)" default src="${l.captions}">Your browser does not support video playback.</video></div><div class="video-underplayer"><p class="video-caption" ${both(l.caption, l.captionAr)}>${esc(l.caption)}</p><div class="video-reactions" data-video-reactions><span class="video-reactions-label" ${both("WAS THIS HELPFUL?", "هل كان هذا مفيدًا؟")}>WAS THIS HELPFUL?</span><div class="video-reactions-row">${thumb("up", "Like this video")}${thumb("down", "Dislike this video")}</div><span class="video-reactions-hint" data-reactions-hint hidden></span></div></div><a class="video-related" href="${COURSE}slide-breakdowns/${l.breakdown}/"><span>Slide breakdown</span>${esc(l.label)}</a>${pager(l)}<section class="video-discussion"><div class="video-discussion-preview" data-discussion-preview hidden></div><div class="video-discussion-slot" data-discussion-slot></div></section></section>`;
}
export function lessonPage(html, l) {
  const id = html.indexOf('id="section-video-explanations"');
  const start = html.lastIndexOf("<section", id);
  const footer = html.indexOf('<footer class="shoug-site-footer"', id);
  const end = html.lastIndexOf(
    "</section>",
    footer > 0 ? footer : html.indexOf("</main>", id),
  );
  if (id < 0 || start < 0 || end < start) return null;
  let head = html.slice(0, start);
  const tail = html.slice(end + "</section>".length);
  // The template's own sidebar entry stops being the active one.
  head = head.replace(
    new RegExp(
      `<li class="([^"]*?) ?file-active"(>\\s*<a[^>]*href="${TEMPLATE}"[^>]*>)\\s*<span class="status-dot"></span>`,
    ),
    '<li class="$1"$2',
  );
  const cut = head.indexOf("<body");
  let meta = head.slice(0, cut);
  let body = head.slice(cut);
  meta = meta
    .replaceAll(SITE + TEMPLATE, SITE + SLIDES + l.slug + "/")
    .replace(
      /https:\/\/shoug-tech\.com[^"]*\/thumbnails\/phishing\.jpg/g,
      SITE + l.poster,
    )
    .replace(/ETHCS303 Phishing/g, "ETHCS303 " + esc(l.title));
  body = body.replace(
    /<span class="current"[^>]*>\s*Phishing\s*<\/span>/,
    `<span class="current" ${both(l.title, l.titleAr)}>${esc(l.title)}</span>`,
  );
  return addSidebar(meta + body, l) + section(l) + tail;
}

export async function handle(request, env) {
  const url = new URL(request.url);
  const moved = newPath(url.pathname);
  if (moved)
    return ["GET", "HEAD"].includes(request.method)
      ? Response.redirect(url.origin + moved + url.search, 301)
      : env.COURSE.fetch(request);
  if (url.pathname === "/sw.js") return serviceWorker(request, env);
  const slug = url.pathname.startsWith(SLIDES)
    ? url.pathname.slice(SLIDES.length).replace(/(\/index\.html|\/)$/, "")
    : null;
  const lesson = LESSONS.find((l) => l.slug === slug);
  if ((slug !== "" && !lesson) || !["GET", "HEAD"].includes(request.method))
    return upstream(request, env);
  if (lesson && url.pathname !== SLIDES + slug + "/")
    return Response.redirect(
      url.origin + SLIDES + slug + "/" + url.search,
      301,
    );

  const source = new URL(lesson ? TEMPLATE : SLIDES, url);
  const headers = new Headers(request.headers);
  for (const name of ["If-None-Match", "If-Modified-Since", "Range"])
    headers.delete(name);
  const response = await upstream(
    new Request(source, { headers, redirect: "manual" }),
    env,
  );
  const out = new Headers(response.headers);
  for (const name of [
    "Content-Length",
    "ETag",
    "Last-Modified",
    "Content-Encoding",
  ])
    out.delete(name);
  const html = await response.text();
  const send = (body, status = response.status) =>
    new Response(request.method === "HEAD" ? null : body, {
      status,
      headers: out,
    });
  // No access: show the course Worker's own gate, unchanged.
  if (response.status !== 200 || html.includes('data-course-locked="true"'))
    return send(html);
  const page = lesson ? lessonPage(html, lesson) : indexPage(html);
  if (page) return send(page);
  return lesson
    ? send("This lesson is temporarily unavailable.", 503)
    : send(html);
}
export default { fetch: (request, env) => handle(request, env) };
