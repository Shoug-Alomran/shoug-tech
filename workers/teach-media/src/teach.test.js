import { test } from "node:test";
import assert from "node:assert/strict";
import { handle } from "./index.js";
import { parseCaptionKey, parseKey, PART_SIZE } from "./teach.js";

const ORIGIN = "https://shoug-tech.com";
const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), { status });

// people: token -> { uid, instructorOf, admin, enrolledIn, ethicsApproved }
function world(people) {
  const calls = [];
  const fetcher = async (url, init = {}) => {
    calls.push(String(url));
    url = String(url);
    if (url.includes("accounts:lookup")) {
      const person = people[JSON.parse(init.body).idToken];
      return person
        ? reply({ users: [{ localId: person.uid, emailVerified: true }] })
        : reply({}, 400);
    }
    const token = init.headers?.Authorization?.slice(7);
    const person = people[token];
    if (!person) return reply({}, 403);
    if (url.includes("courseCommerce/ethics"))
      return reply({
        fields: {
          adminUid: { stringValue: person.admin ? person.uid : "owner" },
        },
      });
    if (url.includes("/instructors/")) {
      if (!person.instructorOf) return reply({}, 404);
      return reply({
        fields: {
          active: { booleanValue: person.active !== false },
          courses: {
            arrayValue: {
              values: person.instructorOf.map((c) => ({ stringValue: c })),
            },
          },
        },
      });
    }
    if (url.includes("/teachEnrollments/")) {
      const id = decodeURIComponent(
        url.split("/teachEnrollments/")[1].split("?")[0],
      );
      return (person.enrolledIn || []).some((c) => id === c + "__" + person.uid)
        ? reply({ fields: { active: { booleanValue: true } } })
        : reply({}, 404);
    }
    if (url.includes("/courseTransfers/"))
      return person.ethicsApproved
        ? reply({
            fields: {
              status: { stringValue: "approved" },
              course: { stringValue: "ethics" },
            },
          })
        : reply({}, 404);
    return reply({}, 404);
  };
  const objects = new Map();
  const uploads = new Map();
  const VIDEOS = {
    async head(key) {
      const o = objects.get(key);
      return o
        ? { size: o.length, httpMetadata: { contentType: "video/mp4" } }
        : null;
    },
    async get(key, options = {}) {
      const o = objects.get(key);
      if (!o) return null;
      const r = options.range;
      return { body: r ? o.slice(r.offset, r.offset + r.length) : o };
    },
    async delete(key) {
      objects.delete(key);
    },
    async createMultipartUpload(key) {
      const uploadId = "up-" + uploads.size;
      uploads.set(uploadId, { key, parts: new Map() });
      return { uploadId, key };
    },
    resumeMultipartUpload(key, uploadId) {
      const u = uploads.get(uploadId);
      return {
        async uploadPart(n, stream) {
          const bytes = new Uint8Array(
            await new Response(stream).arrayBuffer(),
          );
          u.parts.set(n, bytes);
          return { partNumber: n, etag: "e" + n };
        },
        async complete(parts) {
          const all = parts.map((p) => u.parts.get(p.partNumber));
          const size = all.reduce((s, b) => s + b.length, 0);
          const joined = new Uint8Array(size);
          let at = 0;
          for (const b of all) joined.set(b, (at += b.length) - b.length);
          objects.set(key, joined);
          return { size };
        },
        async abort() {
          uploads.delete(uploadId);
        },
      };
    },
  };
  const env = {
    FIREBASE_API_KEY: "k",
    FIREBASE_PROJECT: "shoug-tech",
    VIDEOS,
  };
  return { fetcher, env, objects, calls };
}

const api = (
  path,
  { token, method = "POST", body, origin = ORIGIN, headers = {} } = {},
) =>
  new Request(ORIGIN + path, {
    method,
    headers: {
      Origin: origin,
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...headers,
    },
    body:
      typeof body === "string" || body instanceof Uint8Array
        ? body
        : body && JSON.stringify(body),
  });

test("keys are scoped to course and lesson", () => {
  assert.deepEqual(parseKey("teach/psy101/lesson_1/abcdef0123456789.mp4"), {
    course: "psy101",
    lessonId: "lesson_1",
  });
  for (const bad of [
    "ethics/x.mp4",
    "teach/psy101/l/../../x.mp4",
    "teach/PSY/l/abcdefgh12.mp4",
    "teach/psy101/l/abcdefgh12.exe",
  ])
    assert.equal(parseKey(bad), null, bad);
});

test("an instructor uploads a video in parts and an enrolled student streams it", async () => {
  const w = world({
    t1: { uid: "teacher", instructorOf: ["psy101"] },
    s1: { uid: "student", enrolledIn: ["psy101"] },
  });
  const start = await handle(
    api("/api/teach/upload/start", {
      token: "t1",
      body: { course: "psy101", lessonId: "L1", type: "video/mp4", size: 10 },
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(start.status, 200);
  const { key, uploadId, partSize } = await start.json();
  assert.equal(partSize, PART_SIZE);
  assert.match(key, /^teach\/psy101\/L1\/[0-9a-f]{24}\.mp4$/);

  const bytes = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const part = await handle(
    api(
      `/api/teach/upload/part?key=${encodeURIComponent(key)}&uploadId=${uploadId}&part=1`,
      {
        token: "t1",
        method: "PUT",
        body: bytes,
        headers: { "Content-Length": "10" },
      },
    ),
    w.env,
    w.fetcher,
  );
  assert.equal(part.status, 200);
  const done = await handle(
    api("/api/teach/upload/complete", {
      token: "t1",
      body: { key, uploadId, parts: [await part.json()] },
    }),
    w.env,
    w.fetcher,
  );
  assert.deepEqual(await done.json(), { key, size: 10 });

  const watch = await handle(
    new Request(ORIGIN + "/course-media/" + key, {
      headers: { Authorization: "Bearer s1", Range: "bytes=2-4" },
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(watch.status, 206);
  assert.equal(watch.headers.get("Content-Range"), "bytes 2-4/10");
  assert.equal(
    watch.headers.get("Cache-Control"),
    "private, no-store, max-age=0",
  );
  assert.deepEqual([...new Uint8Array(await watch.arrayBuffer())], [3, 4, 5]);
});

test("students, other courses' instructors and inactive instructors cannot upload", async () => {
  const w = world({
    s1: { uid: "student", enrolledIn: ["psy101"] },
    t2: { uid: "other", instructorOf: ["cs101"] },
    t3: { uid: "gone", instructorOf: ["psy101"], active: false },
  });
  for (const token of ["s1", "t2", "t3"]) {
    const r = await handle(
      api("/api/teach/upload/start", {
        token,
        body: { course: "psy101", lessonId: "L1", type: "video/mp4", size: 10 },
      }),
      w.env,
      w.fetcher,
    );
    assert.equal(r.status, 403, token);
  }
});

test("strangers, signed-out visitors and forged tokens cannot watch", async () => {
  const w = world({ x: { uid: "stranger" } });
  w.objects.set("teach/psy101/L1/abcdef0123456789.mp4", new Uint8Array(4));
  const path = ORIGIN + "/course-media/teach/psy101/L1/abcdef0123456789.mp4";
  assert.equal((await handle(new Request(path), w.env, w.fetcher)).status, 401);
  assert.equal(
    (
      await handle(
        new Request(path, { headers: { Authorization: "Bearer forged" } }),
        w.env,
        w.fetcher,
      )
    ).status,
    401,
  );
  assert.equal(
    (
      await handle(
        new Request(path, { headers: { Authorization: "Bearer x" } }),
        w.env,
        w.fetcher,
      )
    ).status,
    403,
  );
});

test("approved Ethics buyers can watch Ethics instructor videos", async () => {
  const w = world({ b: { uid: "buyer", ethicsApproved: true } });
  w.objects.set("teach/ethics/L1/abcdef0123456789.mp4", new Uint8Array(4));
  const r = await handle(
    new Request(ORIGIN + "/course-media/teach/ethics/L1/abcdef0123456789.mp4", {
      headers: { Cookie: "__Host-teach_session=b" },
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(r.status, 200);
});

test("lesson captions play under the same access check, and only by their exact name", async () => {
  const w = world({
    b: { uid: "buyer", ethicsApproved: true },
    x: { uid: "stranger" },
  });
  w.objects.set("teach/ethics/L1/captions.vtt", new Uint8Array(4));
  const path = ORIGIN + "/course-media/teach/ethics/L1/captions.vtt";
  const as = (who) =>
    handle(
      new Request(path, { headers: { Cookie: "__Host-teach_session=" + who } }),
      w.env,
      w.fetcher,
    );
  assert.equal((await as("b")).status, 200);
  assert.equal((await as("x")).status, 403);
  assert.equal((await handle(new Request(path), w.env, w.fetcher)).status, 401);
  assert.deepEqual(parseCaptionKey("teach/ethics/L1/captions.vtt"), {
    course: "ethics",
    lessonId: "L1",
  });
  for (const bad of [
    "teach/ethics/L1/other.vtt",
    "teach/ethics/L1/captions.vtt.mp4",
    "teach/ethics/../captions.vtt",
  ])
    assert.equal(parseCaptionKey(bad), null, bad);
  assert.equal(parseKey("teach/ethics/L1/captions.vtt"), null);
});

test("the API rejects cross-origin calls, bad types and oversized videos", async () => {
  const w = world({ t1: { uid: "teacher", instructorOf: ["psy101"] } });
  const cross = await handle(
    api("/api/teach/upload/start", {
      token: "t1",
      origin: "https://evil.example",
      body: {},
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(cross.status, 403);
  const exe = await handle(
    api("/api/teach/upload/start", {
      token: "t1",
      body: {
        course: "psy101",
        lessonId: "L1",
        type: "application/x-msdownload",
        size: 10,
      },
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(exe.status, 415);
  const huge = await handle(
    api("/api/teach/upload/start", {
      token: "t1",
      body: {
        course: "psy101",
        lessonId: "L1",
        type: "video/mp4",
        size: 6 * 1024 ** 3,
      },
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(huge.status, 413);
});

test("an instructor can delete only their own course's videos", async () => {
  const w = world({ t1: { uid: "teacher", instructorOf: ["psy101"] } });
  w.objects.set("teach/psy101/L1/abcdef0123456789.mp4", new Uint8Array(4));
  w.objects.set("teach/cs101/L1/abcdef0123456789.mp4", new Uint8Array(4));
  const other = await handle(
    api("/api/teach/video/delete", {
      token: "t1",
      body: { key: "teach/cs101/L1/abcdef0123456789.mp4" },
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(other.status, 403);
  const own = await handle(
    api("/api/teach/video/delete", {
      token: "t1",
      body: { key: "teach/psy101/L1/abcdef0123456789.mp4" },
    }),
    w.env,
    w.fetcher,
  );
  assert.equal(own.status, 200);
  assert.equal(w.objects.has("teach/psy101/L1/abcdef0123456789.mp4"), false);
  assert.equal(w.objects.has("teach/cs101/L1/abcdef0123456789.mp4"), true);
});

test("the playback session reports what the caller may do", async () => {
  const w = world({ s1: { uid: "student2", enrolledIn: ["psy101"] } });
  const r = await handle(
    api("/api/teach/session", { body: { idToken: "s1", course: "psy101" } }),
    w.env,
    w.fetcher,
  );
  assert.equal(r.status, 200);
  const result = await r.json();
  assert.equal(result.watch, true);
  assert.equal(result.edit, false);
  assert.match(
    r.headers.get("Set-Cookie"),
    /^__Host-teach_session=s1; Path=\/; Secure; HttpOnly; SameSite=Strict/,
  );
});
