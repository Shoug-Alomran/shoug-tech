import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { handle, SLIDES, COURSE } from "./index.js";
import { LESSONS } from "./lessons.js";
import { handle as course } from "../../course-access/src/index.js";

const item = (slug, active = "") =>
  `<li class="tree-item tree-viewer${active && " file-active"}"><a class="tree-file" href="${SLIDES}${slug}/">${active && '<span class="status-dot"></span>'}${slug}</a></li>`;
const shell = (main, active) =>
  `<html><head><title>SHOUG.TECH | ETHCS303 Phishing</title><link rel="canonical" href="https://shoug-tech.com${SLIDES}phishing/"></head><body><ul>${item("professional-ethics-part-3")}${item("social-engineering")}${item("phishing", active)}</ul><main>${main}<footer class="shoug-site-footer"></footer></main></body></html>`;
const PAID = {
  [SLIDES]: shell(
    `<section id="section-video-explanations"><div class="video-group"><h3 class="video-group-label" data-en-text="Ethical theories" data-ar-text="النظريات">\n Ethical theories<span class="video-group-count">2 videos</span></h3><span class="video-card-duration">1:02:30</span><span class="video-card-duration"> 9:15 </span>OLD-THEORIES</div><div class="video-group"><a class="video-card" href="${SLIDES}social-engineering/">OLD-SE</a></div></section>`,
  ),
  [SLIDES + "phishing/"]: shell(
    `<span class="current">Phishing</span><section id="section-video-explanations"><video src="OLD-PHISHING.mp4"></video><section>x</section></section>`,
    "y",
  ),
};
const gate = readFileSync(
  new URL("../../course-access/src/gate.html", import.meta.url),
  "utf8",
);
// The real course Worker, with its Firebase calls answered locally.
const env = {
  COURSE: {
    fetch: (request) =>
      course(
        request,
        {
          ASSETS: {
            fetch: async (r) => {
              const p = new URL(r.url).pathname;
              return new Response(
                p.startsWith("/course-access") ? gate : PAID[p] || "nope",
                {
                  status: p.startsWith("/course-access") || PAID[p] ? 200 : 404,
                  headers: { "Content-Type": "text/html" },
                },
              );
            },
          },
        },
        async (url, options) => {
          if (String(url).includes("accounts:lookup")) {
            const t = JSON.parse(options.body).idToken;
            return t === "bad"
              ? new Response("{}", { status: 400 })
              : Response.json({ users: [{ localId: t, emailVerified: true }] });
          }
          if (String(url).includes("courseCommerce"))
            return Response.json({
              fields: { adminUid: { stringValue: "admin" } },
            });
          return Response.json({
            fields: {
              status: {
                stringValue: String(url).includes("/buyer?")
                  ? "approved"
                  : "pending",
              },
              course: { stringValue: "ethics" },
              amount: { integerValue: "32500" },
              currency: { stringValue: "SAR" },
            },
          });
        },
      ),
  },
};
const get = (path, who, init = {}) =>
  handle(
    new Request("https://shoug-tech.com" + path, {
      ...init,
      headers: {
        Accept: "text/html",
        ...(who && { Cookie: "__Host-ethics_session=" + who }),
      },
    }),
    env,
  );

test("24 lessons with unique slugs covered by the routes", () => {
  assert.equal(LESSONS.length, 24);
  assert.equal(new Set(LESSONS.map((l) => l.slug)).size, 24);
  for (const l of LESSONS)
    assert.match(l.slug, /^(network|cloud|social-media)-/);
});
test("no sign-in, a bad token and an unapproved order only ever see the gate", async () => {
  for (const who of [null, "bad", "pending"])
    for (const path of [SLIDES, SLIDES + LESSONS[0].slug + "/"]) {
      const body = await (await get(path, who)).text();
      assert.match(body, /data-course-locked="true"/);
      assert.doesNotMatch(body, /course-media|OLD-/);
    }
});
test("buyers and the admin get every lesson, privately", async () => {
  for (const who of ["buyer", "admin"])
    for (const l of LESSONS) {
      const r = await get(SLIDES + l.slug + "/", who),
        body = await r.text();
      assert.equal(r.status, 200);
      assert.match(r.headers.get("Cache-Control"), /no-store/);
      assert.ok(body.includes(`src="${l.video}"`));
      assert.ok(
        body.includes(`default src="${l.captions}"`) &&
          l.captions.startsWith("/course-media/ethics/"),
      );
      assert.doesNotMatch(
        body,
        /OLD-PHISHING|ETHCS303 Phishing|slides\/phishing\/"><span class="status-dot"/,
      );
      assert.equal(body.match(/file-active/g).length, 1);
    }
});
test("the list keeps old lessons and puts new ones before Social Engineering, in order", async () => {
  const body = await (await get(SLIDES, "buyer")).text();
  const main = body.slice(body.indexOf("<main>"));
  const at = LESSONS.map((l) => main.indexOf(`href="${SLIDES}${l.slug}/"`));
  assert.ok(
    at.every((v, i) => v > (at[i - 1] ?? main.indexOf("OLD-THEORIES"))),
  );
  assert.ok(main.indexOf("OLD-SE") > at.at(-1));
});
test("other pages pass straight through, and a missing slash redirects", async () => {
  assert.equal(
    await (await get(SLIDES + "phishing/", "buyer")).text(),
    PAID[SLIDES + "phishing/"],
  );
  assert.equal((await get(SLIDES + "network-unknown/", "buyer")).status, 404);
  assert.equal((await get(SLIDES + LESSONS[0].slug, "buyer")).status, 301);
});
test("every section heading carries its chapter number once", async () => {
  const body = await (await get(SLIDES, "buyer")).text();
  assert.ok(
    body.includes(
      'data-en-text="Chapters 1–2 · Ethical theories" data-ar-text="الفصلان 1–2 · النظريات · الفيديوهات: 2 · المدة: 1 س 12 د">Chapters 1–2 · Ethical theories<span',
    ),
  );
  for (const label of [
    "Chapter 6 · Network",
    "Chapter 7-2 · Cloud",
    "Chapter 8 · Social",
  ])
    assert.equal(body.split(">" + label).length, 2);
});
test("chapter totals add up the card runtimes", async () => {
  const body = await (await get(SLIDES, "buyer")).text();
  const totals = [
    ...body.matchAll(
      /video-group-count">(\d+) videos · <strong[^>]*>([^<]+) total/g,
    ),
  ].map((m) => m[1] + "|" + m[2]);
  const sum = (p) =>
    Math.ceil(
      LESSONS.filter((l) => l.slug.startsWith(p)).reduce(
        (a, l) => a + l.seconds,
        0,
      ) / 60,
    );
  const text = (n) =>
    n >= 60 ? `${Math.floor(n / 60)} hr ${n % 60} min` : `${n} min`;
  assert.deepEqual(totals, [
    "2|1 hr 12 min",
    "8|" + text(sum("network-")),
    "12|" + text(sum("cloud-")),
    "4|" + text(sum("social-media-")),
  ]);
});

// The course Worker that is live today: it only knows the Other Courses address.
const OLD = "/academics/other-courses/ethcs303/";
const back = (s) => s.replaceAll(COURSE, OLD);
const oldEnv = {
  COURSE: {
    fetch: async (request) => {
      const url = new URL(request.url);
      if (url.pathname === "/sw.js")
        return new Response(
          'if (\n    url.pathname.startsWith("' +
            OLD.slice(0, -1) +
            '") ||\n    url.pathname.startsWith("/ai-context' +
            OLD.slice(0, -1) +
            '") ||\n x) {}',
          { headers: { "Content-Type": "text/javascript" } },
        );
      if (url.pathname.startsWith(COURSE))
        return Response.json({ error: "Not found" }, { status: 404 });
      if (!url.pathname.startsWith(OLD)) return env.COURSE.fetch(request);
      url.pathname = url.pathname.replace(OLD, COURSE);
      const r = await env.COURSE.fetch(new Request(url, request));
      return new Response(
        back(await r.text()) +
          `<a href="${OLD}exams/">x</a><a href="/academics/other-courses/stat101/">s</a> OTHER COURSES/`,
        { status: r.status, headers: r.headers },
      );
    },
  },
};
const getOld = (path, who) =>
  handle(
    new Request("https://shoug-tech.com" + path, {
      headers: {
        Accept: "text/html",
        ...(who && { Cookie: "__Host-ethics_session=" + who }),
      },
    }),
    oldEnv,
  );

test("with today's course Worker, the Humanities address serves the course with Humanities links", async () => {
  const page = await getOld(SLIDES + "phishing/", "buyer"),
    body = await page.text();
  assert.equal(page.status, 200);
  assert.match(page.headers.get("Cache-Control"), /no-store/);
  assert.ok(
    body.includes("OLD-PHISHING") &&
      body.includes(`href="${COURSE}exams/"`) &&
      body.includes("HUMANITIES/"),
  );
  assert.doesNotMatch(body, /other-courses\/ethcs303|OTHER COURSES/);
  assert.ok(
    body.includes('href="/academics/other-courses/stat101/"'),
    "STAT101 moved to Math, not Humanities",
  );
  const lesson = await (
    await getOld(SLIDES + LESSONS[0].slug + "/", "buyer")
  ).text();
  assert.ok(
    lesson.includes(`src="${LESSONS[0].video}"`) && !lesson.includes(OLD),
  );
  const list = await (await getOld(SLIDES, "buyer")).text();
  assert.ok(LESSONS.every((l) => list.includes(`href="${SLIDES}${l.slug}/"`)));
});
test("with today's course Worker, visitors without access still only see the gate", async () => {
  for (const who of [null, "bad", "pending"])
    for (const path of [
      COURSE,
      SLIDES,
      SLIDES + "phishing/",
      SLIDES + LESSONS[0].slug + "/",
    ]) {
      const body = await (await getOld(path, who)).text();
      assert.match(body, /data-course-locked="true"/);
      assert.doesNotMatch(body, /course-media|OLD-/);
    }
});
test("old Other Courses addresses redirect to Humanities", async () => {
  for (const [from, to] of [
    [OLD + "exams/?q=1", COURSE + "exams/?q=1"],
    [OLD.slice(0, -1) + "/", COURSE],
    ["/ai-context" + OLD + "index.md", "/ai-context" + COURSE + "index.md"],
  ]) {
    const r = await getOld(from, "buyer");
    assert.equal(r.status, 301);
    assert.equal(r.headers.get("Location"), "https://shoug-tech.com" + to);
  }
});
test("the bundled service worker also keeps the Humanities address out of the offline cache", async () => {
  const body = await (await getOld("/sw.js")).text();
  for (const base of ["", "/ai-context"]) {
    assert.ok(body.includes(`startsWith("${base}${OLD.slice(0, -1)}")`));
    assert.ok(body.includes(`startsWith("${base}${COURSE.slice(0, -1)}")`));
  }
  const again = await (
    await handle(new Request("https://shoug-tech.com/sw.js"), {
      COURSE: { fetch: async () => new Response(body) },
    })
  ).text();
  assert.equal(
    again,
    body,
    "a service worker that already has it is left alone",
  );
});
