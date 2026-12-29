// The compiled Worker, end to end, with stand-ins for Google sign-in,
// Firestore (enforcing the owner-only rule) and the site's search index.
// Run: npx wrangler deploy --dry-run --outdir .wrangler/test && node --test
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import {
  convertV4MiniflareOptions,
  Miniflare,
  Response as MfResponse,
} from "miniflare";
import { decode, encode, prepare } from "../src/student.js";

const MCP = "https://mcp.shoug-tech.com";
const CALLBACK = "https://claude.ai/api/mcp/auth_callback";
const item = (id, title, date, course) => ({
  id,
  title,
  date,
  endDate: date,
  kind: "assignment",
  start: "",
  end: "",
  course,
});
const fresh = () => ({
  sara: { username: "sara" },
  "sara/private/data": {
    calendarEvents: [item("a", "Homework 2", "2027-01-10", "CYS 405")],
    exams: { e1: { course: "CYS 405", type: "midterm", date: "2027-02-01" } },
    calendarGrades: [
      { course: "CYS 405", title: "HW 1", earned: 9.5, possible: 10 },
    ],
    academicRecord: { transcript: { gpa: 3.5, hours: 90, term: "261" } },
    moodleSync: { url: "https://lms.psu.edu.sa/?authtoken=SECRET" },
  },
  noor: {},
  "noor/private/data": {
    academicRecord: { transcript: { gpa: 2.2 } },
    calendarEvents: [],
  },
});
let db = fresh();
let mf;
const outside = [];
const fields = (o) => encode(o).mapValue.fields;
const J = (b, status = 200) =>
  new MfResponse(JSON.stringify(b), {
    status,
    headers: { "content-type": "application/json" },
  });

async function world(request) {
  const url = new URL(request.url);
  outside.push(url.host);
  if (url.host === "securetoken.googleapis.com") {
    const rt = new URLSearchParams(await request.text()).get("refresh_token");
    const uid = /^rt-(\w+)$/.exec(rt || "")?.[1];
    return uid
      ? J({ user_id: uid, id_token: "id-" + uid })
      : J({ error: {} }, 400);
  }
  if (url.host === "identitytoolkit.googleapis.com") {
    const uid = /^id-(\w+)$/.exec((await request.json()).idToken)?.[1];
    return uid ? J({ users: [{ localId: uid }] }) : J({}, 400);
  }
  if (url.host === "firestore.googleapis.com") {
    const me = (request.headers.get("authorization") || "").replace(
      "Bearer id-",
      "",
    );
    if (url.pathname.endsWith(":commit")) {
      const [w] = (await request.json()).writes;
      const path = w.update.name.split("/users/")[1];
      if (path.split("/")[0] !== me) return J({}, 403);
      const doc = (db[path] ||= {});
      for (const m of w.updateMask.fieldPaths) {
        const id = /^exams\.`(.+)`$/.exec(m)[1];
        (doc.exams ||= {})[id] = decode(w.update.fields.exams).valueOf()[id];
      }
      for (const t of w.updateTransforms)
        if (t.appendMissingElements)
          doc[t.fieldPath] = [
            ...(doc[t.fieldPath] || []),
            ...t.appendMissingElements.values.map(decode),
          ];
      return J({});
    }
    const path = url.pathname.split("/users/")[1];
    if (path.split("/")[0] !== me) return J({}, 403);
    return db[path] ? J({ fields: fields(db[path]) }) : J({}, 404);
  }
  const files = {
    "/search/data/meta.json": {
      v: "1",
      courses: { CYS405: "Pentesting", ETHCS303: "Ethics" },
      stop: ["the"],
      t: ["a"],
      d: [
        ["/x/scan.html", "Scanning", "CYS405", "Annotated slides", 0],
        ["/x/other/", "Other", "CYS405", "PDF", 0],
      ],
    },
    "/search/data/t0.json": { ports: "0:1;1:0", scan: "0:0.1" },
    "/search/data/p0.json": {
      0: [
        0,
        [
          ["", "Intro", "scan the network"],
          ["", "Ports", "scan open ports"],
        ],
      ],
      1: [0, [["", "", "ports only"]]],
    },
    "/app-content.json": {
      tools: [],
      workshops: [],
      resources: [{ title: { en: "W3" }, url: "https://w3.test" }],
    },
  };
  return files[url.pathname] ? J(files[url.pathname]) : J({}, 404);
}
const call = (path, init) =>
  mf.dispatchFetch(MCP + path, { redirect: "manual", ...init });
const page = (action, body, origin = "https://shoug-tech.com") =>
  call("/connect/" + action, {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

const register = async (uri) =>
  (
    await (
      await call("/oauth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_name: "Claude",
          redirect_uris: [uri],
          token_endpoint_auth_method: "none",
        }),
      })
    ).json()
  ).client_id;
const verifier = "v".repeat(50);
const authorize = async (uri = CALLBACK) =>
  call(
    "/authorize?" +
      new URLSearchParams({
        response_type: "code",
        client_id: await register(uri),
        redirect_uri: uri,
        state: "s1",
        scope: "student",
        code_challenge: createHash("sha256")
          .update(verifier)
          .digest("base64url"),
        code_challenge_method: "S256",
        resource: MCP + "/mcp",
      }),
  );
async function connect(name) {
  const uri = CALLBACK;
  const clientId = await register(uri);
  const res = await call(
    "/authorize?" +
      new URLSearchParams({
        response_type: "code",
        client_id: clientId,
        redirect_uri: uri,
        state: "s1",
        scope: "student",
        code_challenge: createHash("sha256")
          .update(verifier)
          .digest("base64url"),
        code_challenge_method: "S256",
        resource: MCP + "/mcp",
      }),
  );
  const request = new URL(res.headers.get("location")).searchParams.get(
    "request",
  );
  const done = await (
    await page("approve", { request, refreshToken: "rt-" + name })
  ).json();
  const back = new URL(done.redirectTo);
  assert.equal(back.origin + back.pathname, CALLBACK);
  const token = await (
    await call("/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: back.searchParams.get("code"),
        redirect_uri: uri,
        client_id: clientId,
        code_verifier: verifier,
        resource: MCP + "/mcp",
      }).toString(),
    })
  ).json();
  assert.ok(token.access_token, JSON.stringify(token));
  return token.access_token;
}
async function rpc(token, method, params, version = "2025-06-18") {
  const res = await call("/mcp", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": version,
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const raw = await res.text();
  if (res.status !== 200) return { status: res.status, raw };
  return JSON.parse(
    raw.startsWith("{")
      ? raw
      : raw
          .split("\n")
          .find((l) => l.startsWith("data:"))
          .slice(5),
  ).result;
}
async function use(token, name, args = {}) {
  const r = await rpc(token, "tools/call", { name, arguments: args });
  const text = r.content?.[0]?.text ?? JSON.stringify(r);
  return r.isError || !r.content ? { error: text } : JSON.parse(text);
}

before(async () => {
  const dir = new URL("../.wrangler/test/", import.meta.url);
  assert.ok(readdirSync(dir).includes("index.js"), "build first");
  mf = new Miniflare(
    convertV4MiniflareOptions({
      workers: [
        {
          name: "connector",

          modules: [{ type: "ESModule", path: "index.js" }],
          rootPath: decodeURIComponent(dir.pathname.replace(/^\/(\w:)/, "$1")),
          compatibilityDate: "2026-09-30",
          compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
          kvNamespaces: ["OAUTH_KV"],
          ratelimits: {
            TOOL_LIMIT: {
              namespace_id: "1010",
              simple: { limit: 60, period: 60 },
            },
          },
          outboundService: world,
        },
      ],
    }),
  );
  await mf.ready;
});
after(() => mf?.dispose());

test("without a token Claude is told where to sign in", async () => {
  const res = await call("/mcp", { method: "POST", body: "{}" });
  assert.equal(res.status, 401);
  const url = /resource_metadata="([^"]+)"/.exec(
    res.headers.get("www-authenticate"),
  )[1];
  const meta = await (await call(new URL(url).pathname)).json();
  assert.equal(meta.resource, MCP + "/mcp");
  const as = await (
    await call("/.well-known/oauth-authorization-server")
  ).json();
  assert.ok(as.code_challenge_methods_supported.includes("S256"));
  assert.ok(as.token_endpoint_auth_methods_supported.includes("none"));
  assert.equal(as.client_id_metadata_document_supported, true);
});

test("only Claude can ask, and only shoug-tech.com can approve", async () => {
  assert.equal((await authorize("https://evil.example/cb")).status, 403);
  const res = await authorize();
  assert.equal(res.status, 302);
  const to = new URL(res.headers.get("location"));
  assert.equal(
    to.origin + to.pathname,
    "https://shoug-tech.com/account/claude/",
  );
  const request = to.searchParams.get("request");
  assert.equal(
    (
      await page(
        "approve",
        { request, refreshToken: "rt-sara" },
        "https://evil.example",
      )
    ).status,
    403,
  );
  assert.equal(
    (await page("approve", { request, refreshToken: "bad" })).status,
    401,
  );
  assert.equal(
    (await page("info", { request: crypto.randomUUID() })).status,
    410,
  );
  assert.deepEqual(await (await page("info", { request })).json(), {
    app: "Claude",
  });
  assert.equal(
    (await page("approve", { request, refreshToken: "rt-sara" })).status,
    200,
  );
  assert.equal(
    (await page("approve", { request, refreshToken: "rt-sara" })).status,
    410,
    "one use only",
  );
});

test("each student sees only their own record", async () => {
  const [sara, noor] = [await connect("sara"), await connect("noor")];
  const init = await rpc(sara, "initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "t", version: "1" },
  });
  assert.equal(init.serverInfo.name, "shoug-tech");
  const { tools } = await rpc(sara, "tools/list", {});
  assert.equal(tools.length, 7);
  assert.ok(
    tools.every(
      (t) =>
        t.annotations?.title && typeof t.annotations.readOnlyHint === "boolean",
    ),
  );
  assert.ok(
    !JSON.stringify(tools).match(/"(uid|user|username|student_id)"/),
    "no tool takes a student",
  );
  assert.equal((await use(sara, "get_grades")).transcript.gpa, 3.5);
  assert.equal((await use(noor, "get_grades")).transcript.gpa, 2.2);
  assert.equal(
    (await use(noor, "get_grades", { uid: "sara" })).transcript?.gpa ?? 2.2,
    2.2,
  );
  const cal = await use(sara, "get_calendar", {});
  assert.equal(cal.events[0].title, "Homework 2");
  for (const t of ["get_calendar", "get_grades"])
    assert.ok(!JSON.stringify(await use(sara, t)).includes("SECRET"));
  assert.ok(!(await use(sara, "get_study_record", { section: "moodle" })).url);
});

test("adding keeps what is there and skips duplicates", async () => {
  db = fresh();
  const sara = await connect("sara");
  const r = await use(sara, "add_to_calendar", {
    items: [
      {
        type: "assignment",
        title: "HW #2",
        course: "cys405",
        date: "2027-01-11",
      },
      {
        type: "assignment",
        title: "HW 3",
        course: "CYS405",
        date: "2027-01-20",
        end: "17:00",
      },
      {
        type: "study",
        title: "Review scanning",
        date: "2027-01-30",
        start: "16:00",
        end: "17:00",
      },
      {
        type: "exam",
        course: "CYS 405",
        exam_type: "midterm",
        date: "2027-02-01",
      },
      {
        type: "exam",
        course: "CYS 405",
        exam_type: "final",
        date: "2027-05-01",
      },
      { type: "event", title: "Bad", date: "2027-02-31" },
    ],
  });
  assert.deepEqual(
    r.results.map((x) => x.status),
    ["already_there", "added", "added", "already_there", "added", "not_added"],
  );
  const d = db["sara/private/data"];
  assert.deepEqual(
    d.calendarEvents.map((e) => e.title),
    ["Homework 2", "HW 3", "Review scanning"],
  );
  assert.equal(Object.keys(d.exams).length, 2);
  assert.equal(d.academicRecord.transcript.gpa, 3.5);
  const again = await use(sara, "add_to_calendar", {
    items: [
      {
        type: "assignment",
        title: "Homework 3",
        course: "CYS 405",
        date: "2027-01-20",
      },
    ],
  });
  assert.equal(again.results[0].status, "already_there");
  assert.deepEqual(db["noor/private/data"].calendarEvents, []);
});

test("site search and reading; the paid course is refused", async () => {
  const sara = await connect("sara");
  const s = await use(sara, "search_site", { query: "cys405 scan ports" });
  assert.equal(s.results[0].url, "https://shoug-tech.com/x/scan.html");
  assert.equal(s.results[0].heading, "Ports");
  assert.match(
    (await use(sara, "read_page", { url: s.results[0].url })).text,
    /## Intro\nscan the network/,
  );
  assert.match(
    (await use(sara, "read_page", { url: "/academics/humanities/ethcs303/x" }))
      .error,
    /paid/,
  );
  assert.ok(
    (await use(sara, "read_page", { url: "https://evil.example/" })).error,
  );
  assert.ok(
    !(await use(sara, "list_site")).courses.some((c) => c.code === "ETHCS303"),
  );
  assert.ok(!outside.includes("evil.example"));
});

test("Disconnect stops access at once, for that student only", async () => {
  const [sara, noor] = [await connect("sara"), await connect("noor")];
  assert.equal((await page("revoke", { idToken: "nope" })).status, 401);
  assert.equal((await page("revoke", { idToken: "id-sara" })).status, 200);
  assert.equal((await rpc(sara, "tools/list", {})).status, 401);
  assert.ok((await rpc(noor, "tools/list", {})).tools);
  assert.deepEqual(await (await page("list", { idToken: "id-sara" })).json(), {
    connections: [],
  });
});

test("different numbers and courses are not duplicates", () => {
  const all = { calendarEvents: [item("a", "Lab 01", "2027-01-10", "SE 371")] };
  const status = (title, course) =>
    prepare([{ type: "assignment", title, course, date: "2027-01-10" }], all)
      .results[0].status;
  assert.equal(status("Lab 1", "SE371"), "already_there");
  assert.equal(status("Lab 2", "SE371"), "added");
  assert.equal(status("Lab 1", "CYS402"), "added");
});
