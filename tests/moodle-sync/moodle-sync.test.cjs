// Moodle import (docs/javascripts/moodle-sync.js, functions/api/moodle-calendar.js).
// Run: node --test tests/moodle-sync/moodle-sync.test.cjs
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "../..");
const m = require(path.join(root, "docs/javascripts/moodle-sync.js"));
const fn = import(
  "data:text/javascript," +
    encodeURIComponent(
      fs.readFileSync(
        path.join(root, "functions/api/moodle-calendar.js"),
        "utf8",
      ),
    )
);

const LINK =
  "https://lms.psu.edu.sa/calendar/export_execute.php?userid=1&authtoken=" +
  "a".repeat(40) +
  "&preset_what=all&preset_time=recentupcoming";
const vevent = (uid, name, start, cat, desc = "") =>
  `BEGIN:VEVENT\r\nUID:${uid}@lms.psu.edu.sa\r\nSUMMARY:${name}\r\nDESCRIPTION:${desc}\r\nDTSTART:${start}\r\nCATEGORIES:${cat}\r\nEND:VEVENT\r\n`;
const feed = (...e) => "BEGIN:VCALENDAR\r\n" + e.join("") + "END:VCALENDAR\r\n";
const ev = (uid, title, due, course = "CYS 405") => ({
  uid,
  title,
  due,
  course,
  work: true,
  notes: "",
});
const mine = (id, title, day, course = "CYS 405", end = "") => ({
  id,
  title,
  date: day,
  endDate: day,
  end,
  course,
  kind: "assignment",
});
const opts = {
  now: "2026-12-27T12:00",
  isWork: (i) => i.kind !== "study",
  itemCourse: (i) => i.course,
};
const run = (events, items, state = {}) => m.plan(events, items, state, opts);
const counts = (p) =>
  Object.fromEntries(
    Object.entries(p)
      .filter(([, v]) => v.length)
      .map(([k, v]) => [k, v.length]),
  );

test("reads PSU's feed: titles, courses, Riyadh time, forms", () => {
  const [a, b, c] = m.parseFeed(
    feed(
      vevent(
        1,
        "HW 2- Graded is due",
        "20261228T205900Z",
        "CYS405 - Section 1314 - 2 - 262",
        "Go the \\n\\n(x) in the f\r\n\tile\\n",
      ),
      vevent(
        2,
        "Class activity 1 is due",
        "20261222T210000Z",
        "CYS403 - Section 1302 - 2 - 262",
      ),
      vevent(
        3,
        "Integrity &amp\\; Syllabus Form closes",
        "20261224T173300Z",
        "SE371 - Section 1243 - 2 - 262",
      ),
    ),
  );
  assert.deepEqual(a, {
    uid: "1",
    title: "HW 2- Graded",
    work: true,
    course: "CYS 405",
    due: "2026-12-28T23:59",
    posted: "",
    notes: "Go the\n(x) in the file",
  });
  assert.equal(b.due, "2026-12-22T23:59", "midnight is the night before");
  assert.equal(c.work, false);
  assert.equal(c.title, "Integrity & Syllabus Form closes");
});

test("manual assignments are linked, not added twice", () => {
  for (const [moodle, typed] of [
    ["HW 2- Graded", "Homework 2"],
    ["HW 2- Graded", "Assignment #2"],
    ["HW 2- Graded", "CYS 405 HW2"],
    ["Lab 1: Activity", "Lab 01"],
    ["Activity: 1", "Activity 1"],
  ])
    assert.deepEqual(
      counts(
        run(
          [ev("9", moodle, "2026-12-28T23:59")],
          [mine("x", typed, "2026-12-28")],
        ),
      ),
      { link: 1 },
      moodle + " / " + typed,
    );
});

test("different numbers, letters and courses stay separate", () => {
  const e = ev("9", "HW 2", "2026-12-28T23:59");
  assert.deepEqual(counts(run([e], [mine("x", "HW 1", "2026-12-28")])), {
    add: 1,
  });
  assert.deepEqual(
    counts(run([e], [mine("x", "HW 2", "2026-12-28", "SE 371")])),
    { add: 1 },
  );
  assert.deepEqual(
    counts(
      run(
        [ev("9", "Lab01a", "2026-12-28T23:59")],
        [mine("x", "Lab01b", "2026-12-28")],
      ),
    ),
    { add: 1 },
  );
});

test("unclear matches are asked about, never added or linked", () => {
  const e = ev("9", "Class activity 1 (CYS Report)", "2026-12-28T23:59");
  assert.deepEqual(counts(run([e], [mine("x", "Report", "2026-12-28")])), {
    maybe: 1,
  });
  assert.deepEqual(
    counts(run([e], [mine("x", "Class activity 1", "2026-12-28", "")])),
    { maybe: 1 },
  );
});

test("one manual item matches only one Moodle event", () => {
  const p = run(
    [
      ev("1", "Lab 1: Activity", "2026-12-28T23:59"),
      ev("2", "Lab 1: Report", "2026-12-28T23:59"),
    ],
    [mine("x", "Lab 1", "2026-12-28")],
  );
  assert.deepEqual(counts(p), { link: 1, add: 1 });
});

test("syncing twice adds nothing; deleted items stay deleted", () => {
  const e = ev("9", "HW 2", "2026-12-28T23:59");
  assert.deepEqual(counts(run([e], [m.newItem(e)], { seen: { 9: 1 } })), {});
  assert.deepEqual(counts(run([e], [], { seen: { 9: 1 } })), { skipped: 1 });
  assert.deepEqual(counts(run([ev("8", "Old", "2026-12-20T23:59")], [])), {
    past: 1,
  });
});

test("deadline changes: automatic if untouched, asked if the student edited", () => {
  const old = ev("9", "HW 2", "2026-12-28T23:59"),
    moved = ev("9", "HW 2", "2026-12-30T17:00"),
    item = m.newItem(old);
  let p = run([moved], [item]);
  assert.deepEqual(counts(p), { update: 1 });
  m.useMoodleDate(item, moved);
  assert.deepEqual(
    [item.date, item.endDate, item.end],
    ["2026-12-30", "2026-12-30", "17:00"],
  );
  assert.deepEqual(counts(run([moved], [item])), {});

  item.endDate = "2026-12-29";
  assert.deepEqual(counts(run([moved], [item])), { conflict: 1 });
  item.moodleKept = moved.due;
  assert.deepEqual(counts(run([moved], [item])), {});
  assert.deepEqual(counts(run([ev("9", "HW 2", "2027-01-02T23:59")], [item])), {
    conflict: 1,
  });
});

test("work starts the day it was posted, not the day it is due", () => {
  const read = (posted, due) =>
    m.parseFeed(
      feed(
        vevent(9, "HW 2 is due", due, "CYS405 - Section 1").replace(
          "DTSTART",
          "LAST-MODIFIED:" + posted + "\r\nDTSTART",
        ),
      ),
    )[0];
  const e = read("20261215T213000Z", "20261228T205900Z"),
    item = m.newItem(e),
    dates = (i) => [i.date, i.endDate, i.end];
  assert.deepEqual(dates(item), ["2026-12-16", "2026-12-28", "23:59"]);
  assert.equal(
    read("20261230T080000Z", "20261228T205900Z").posted,
    "2026-12-28",
    "edited after the deadline: never starts after it is due",
  );

  // A later edit in Moodle moves the deadline, not the start.
  const later = read("20261227T080000Z", "20261231T205900Z");
  m.useMoodleDate(item, later);
  m.fillStart(item, later);
  assert.deepEqual(dates(item), ["2026-12-16", "2026-12-31", "23:59"]);

  // Posted and due the same day, then extended.
  const same = m.newItem(read("20261228T080000Z", "20261228T205900Z"));
  m.useMoodleDate(same, later);
  assert.deepEqual(dates(same), ["2026-12-28", "2026-12-31", "23:59"]);

  // Added by the first version: corrected once.
  const old = m.newItem({ ...e, posted: "" });
  assert.equal(old.date, "2026-12-28");
  m.fillStart(old, e);
  assert.deepEqual(dates(old), ["2026-12-16", "2026-12-28", "23:59"]);
  old.date = "2026-12-28";
  m.fillStart(old, e);
  assert.equal(old.date, "2026-12-28", "a student's later change stays");

  // The student's own linked item, or a start they set, is left alone.
  const own = { ...mine("x", "HW 2", "2026-12-28"), moodleUid: "9" };
  const edited = { ...m.newItem({ ...e, posted: "" }), date: "2026-12-20" };
  m.fillStart(own, e);
  m.fillStart(edited, e);
  assert.equal(own.date, "2026-12-28");
  assert.equal(edited.date, "2026-12-20");
});

test("linking changes nothing the student wrote", () => {
  const item = {
    ...mine("x", "My title", "2026-12-27"),
    notes: "n",
    submitted: true,
  };
  const before = { ...item };
  const e = ev("9", "HW", "2026-12-28T23:59");
  m.link(item, e);
  assert.deepEqual(item, { ...before, moodleUid: "9" });
  assert.deepEqual(counts(run([e], [item])), { conflict: 1 });
});

test("a Moodle submission marks the right assignment, or none", () => {
  const sub = {
    id: "55",
    at: "2026-12-30T08:27:00.000Z",
    due: "2026-12-30T20:59:00.000Z",
    user: "1",
    names: ["CYS402: Activity 3 | PSU", "CYS402 - Section 1", "Activity 3"],
  };
  const e = ev("9", "Activity 3", "2026-12-30T23:59", "CYS 402");
  const it = m.newItem(e);
  const others = [
    m.newItem(ev("8", "Activity 1", "2026-12-30T23:59", "CYS 402")),
    m.newItem(ev("7", "Activity 3", "2026-12-30T23:59", "SE 401")),
    m.newItem(ev("6", "Activity 30", "2026-12-30T23:59", "CYS 402")),
  ];
  const find = (s, items, events = [e]) =>
    m.submittedItem(s, events, items, opts);
  assert.equal(find(sub, [...others, it]), it);
  assert.equal(find(sub, others), null, "never a similar one");
  const own = {
    ...mine("x", "My activity", "2026-12-30", "CYS 402"),
    moodleUid: "9",
  };
  assert.equal(find(sub, [own]), own, "linked item with the student's title");
  assert.equal(
    find({ ...sub, due: "" }, [it, { ...it, id: "twin" }]),
    null,
    "two equal matches: none",
  );

  assert.ok(m.markSubmitted(it, sub.at));
  assert.deepEqual([it.submitted, it.submittedAt], [true, sub.at]);
  assert.ok(!m.markSubmitted(it, sub.at));
  assert.ok(m.markSubmitted(it, "2026-12-30T09:00:00.000Z"), "resubmitted");
  it.submittedAt = "2026-12-30T07:00:00.000Z";
  assert.ok(!m.markSubmitted(it, sub.at), "a time the student typed stays");
});

test("only PSU export links are accepted, on the page and the server", async () => {
  const { exportUrl } = await fn;
  for (const check of [m.parseLink, exportUrl]) {
    assert.equal(check(LINK.replace("recentupcoming", "weeknow")), LINK);
    for (const bad of [
      "",
      "hello",
      LINK.replace("lms.psu.edu.sa", "evil.com"),
      LINK.replace("lms.psu.edu.sa", "lms.psu.edu.sa.evil.com"),
      LINK.replace("lms.psu.edu.sa", "lms.psu.edu.sa@evil.com"),
      LINK.replace("export_execute", "view"),
      LINK.replace("userid=1", "userid=1%26x"),
      LINK.replace("a".repeat(40), "short"),
    ])
      assert.ok(!check(bad), bad);
  }
});

test("server: needs sign-in, maps Moodle errors, returns the feed", async () => {
  const { handle } = await fn;
  const req = (token = "t", url = LINK) =>
    new Request("https://shoug-tech.com/api/moodle-calendar", {
      method: "POST",
      headers: token ? { Authorization: "Bearer " + token } : {},
      body: JSON.stringify({ url }),
    });
  let moodleCalls = 0;
  const net =
    (moodle, user = { localId: "u" }) =>
    async (url) => {
      if (String(url).startsWith("https://identitytoolkit"))
        return user
          ? Response.json({ users: [user] })
          : new Response("", { status: 400 });
      moodleCalls++;
      return moodle();
    };
  const ok = () =>
    new Response(feed(), {
      headers: { "content-type": "text/calendar; charset=utf-8" },
    });
  assert.equal((await handle(req(""), net(ok))).status, 401);
  assert.equal((await handle(req("t"), net(ok, null))).status, 401);
  assert.equal(
    (await handle(req("t", "https://evil.com"), net(ok))).status,
    400,
  );
  assert.equal(moodleCalls, 0, "Moodle is not contacted for refused requests");
  const good = await handle(req(), net(ok));
  assert.equal(good.status, 200);
  assert.match(good.headers.get("cache-control"), /no-store/);
  assert.match(await good.text(), /^BEGIN:VCALENDAR/);
  const html = () =>
    new Response("x", {
      status: 404,
      headers: { "content-type": "text/html" },
    });
  assert.deepEqual(await (await handle(req(), net(html))).json(), {
    error: "link_rejected",
  });
  const down = () => {
    throw new Error("timeout");
  };
  assert.deepEqual(await (await handle(req(), net(down))).json(), {
    error: "moodle_down",
  });
});
