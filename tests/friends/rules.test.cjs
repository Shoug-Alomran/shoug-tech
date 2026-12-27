// Firestore rules for Friends (firebase/firestore.rules, docs/javascripts/friends.js):
// friend requests, approved friendships, the shared schedule and free-time bookings.
// Run (see firebase/README-course-transfers.md for the dependency install):
//   NODE_PATH=<deps>/node_modules <deps>/node_modules/.bin/firebase emulators:exec \
//     --project demo-shoug-friends --config firebase/firestore.emulator.json \
//     --only firestore 'node --test tests/friends/rules.test.cjs'
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} = require("@firebase/rules-unit-testing");
const testRequire = require("node:module").createRequire(
  require.resolve("@firebase/rules-unit-testing"),
);
const firebase = testRequire("firebase/compat/app");
testRequire("firebase/compat/firestore");
const now = () => firebase.firestore.FieldValue.serverTimestamp();

let env;
const as = (uid) => env.authenticatedContext(uid).firestore();

const share = (slots = {}) => ({
  shareClasses: true,
  showRooms: false,
  classes: [
    { title: "SE 322", days: [0, 2], start: "10:00", end: "11:15", room: "" },
  ],
  termLabel: "Second semester 2026",
  slots,
  updatedAt: now(),
});
const request = (from, to) => ({
  fromUid: from,
  toUid: to,
  fromUsername: from,
  fromDisplayName: from.toUpperCase(),
  createdAt: now(),
});
const booking = (owner, booker, slotId, extra = {}) => ({
  ownerUid: owner,
  bookerUid: booker,
  slotId,
  date: "2030-01-05",
  start: "14:00",
  end: "15:00",
  note: "",
  status: "pending",
  bookerUsername: booker,
  bookerDisplayName: booker.toUpperCase(),
  createdAt: now(),
  updatedAt: now(),
  ...extra,
});

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-shoug-friends",
    firestore: {
      rules: fs.readFileSync(
        path.join(__dirname, "../../firebase/firestore.rules"),
        "utf8",
      ),
    },
  });
});
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    for (const u of ["ana", "bea", "cal"])
      await db
        .doc(`users/${u}`)
        .set({ username: u, displayName: u.toUpperCase() });
    // ana and bea are friends; cal is not.
    await db.doc("friends/ana/list/bea").set({ since: 1 });
    await db.doc("friends/bea/list/ana").set({ since: 1 });
    await db.doc("friendShare/ana").set({
      ...share({
        slot1: {
          date: "2030-01-05",
          start: "14:00",
          end: "15:00",
          note: "",
          booked: false,
        },
      }),
      updatedAt: 1,
    });
  });
});

test("only approved friends can read a shared schedule", async () => {
  await assertSucceeds(as("ana").doc("friendShare/ana").get());
  await assertSucceeds(as("bea").doc("friendShare/ana").get());
  await assertFails(as("cal").doc("friendShare/ana").get());
  await assertFails(
    env.unauthenticatedContext().firestore().doc("friendShare/ana").get(),
  );
});

test("a student can't add themselves to someone's friends", async () => {
  await assertFails(
    as("cal").doc("friends/ana/list/cal").set({ since: now() }),
  );
  await assertFails(
    as("cal").doc("friends/cal/list/ana").set({ since: now() }),
  );
});

test("requests are sent as yourself, with your own profile name", async () => {
  await assertSucceeds(
    as("cal").doc("friendRequests/cal_ana").set(request("cal", "ana")),
  );
  await assertFails(
    as("cal").doc("friendRequests/bea_ana").set(request("bea", "ana")),
  );
  await assertFails(
    as("cal")
      .doc("friendRequests/cal_bea")
      .set({ ...request("cal", "bea"), fromDisplayName: "ANA" }),
  );
  await assertFails(
    as("cal").doc("friendRequests/cal_cal").set(request("cal", "cal")),
  );
});

test("only the person asked can approve, and approving links both sides", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    ctx.firestore().doc("friendRequests/cal_ana").set(request("cal", "ana")),
  );
  // cal can't approve their own request.
  await assertFails(
    as("cal").doc("friends/ana/list/cal").set({ since: now() }),
  );
  const db = as("ana");
  const batch = db.batch();
  batch.set(db.doc("friends/ana/list/cal"), { since: now() });
  batch.set(db.doc("friends/cal/list/ana"), { since: now() });
  batch.delete(db.doc("friendRequests/cal_ana"));
  await assertSucceeds(batch.commit());
  await assertSucceeds(as("cal").doc("friendShare/ana").get());
});

test("requests are visible only to the two people involved", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    ctx.firestore().doc("friendRequests/cal_ana").set(request("cal", "ana")),
  );
  await assertSucceeds(
    as("ana").collection("friendRequests").where("toUid", "==", "ana").get(),
  );
  await assertSucceeds(
    as("cal").collection("friendRequests").where("fromUid", "==", "cal").get(),
  );
  await assertFails(as("bea").doc("friendRequests/cal_ana").get());
});

test("either friend can unfriend, which cuts off the schedule", async () => {
  const db = as("bea");
  const batch = db.batch();
  batch.delete(db.doc("friends/bea/list/ana"));
  batch.delete(db.doc("friends/ana/list/bea"));
  await assertSucceeds(batch.commit());
  await assertFails(as("bea").doc("friendShare/ana").get());
});

test("the owner's share must keep to its shape", async () => {
  await assertSucceeds(as("ana").doc("friendShare/ana").set(share()));
  await assertFails(as("bea").doc("friendShare/ana").set(share()));
  await assertFails(
    as("ana")
      .doc("friendShare/ana")
      .set({ ...share(), grades: {} }),
  );
  await assertFails(
    as("ana")
      .doc("friendShare/ana")
      .set({ ...share(), shareClasses: false }),
  );
});

test("friends can book an open slot; strangers and mismatches can't", async () => {
  await assertSucceeds(
    as("bea")
      .doc("bookings/ana_slot1_bea")
      .set(booking("ana", "bea", "slot1")),
  );
  await assertFails(
    as("cal")
      .doc("bookings/ana_slot1_cal")
      .set(booking("ana", "cal", "slot1")),
  );
  await assertFails(
    as("bea")
      .doc("bookings/ana_slot1_bea")
      .set(booking("ana", "bea", "slot1", { start: "13:00" })),
  );
  await assertFails(
    as("bea")
      .doc("bookings/ana_nope_bea")
      .set(booking("ana", "bea", "nope")),
  );
  await assertFails(
    as("bea")
      .doc("bookings/ana_slot1_bea")
      .set(booking("ana", "bea", "slot1", { status: "accepted" })),
  );
});

test("a booked slot can't be requested", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    ctx
      .firestore()
      .doc("friendShare/ana")
      .update({ "slots.slot1.booked": true }),
  );
  await assertFails(
    as("bea")
      .doc("bookings/ana_slot1_bea")
      .set(booking("ana", "bea", "slot1")),
  );
});

test("only the owner answers a booking; either side can cancel", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    ctx
      .firestore()
      .doc("bookings/ana_slot1_bea")
      .set({ ...booking("ana", "bea", "slot1"), createdAt: 1, updatedAt: 1 }),
  );
  await assertFails(
    as("bea")
      .doc("bookings/ana_slot1_bea")
      .update({ status: "accepted", updatedAt: now() }),
  );
  await assertFails(
    as("ana")
      .doc("bookings/ana_slot1_bea")
      .update({ status: "accepted", date: "2030-02-01", updatedAt: now() }),
  );
  await assertSucceeds(
    as("ana")
      .doc("bookings/ana_slot1_bea")
      .update({ status: "accepted", updatedAt: now() }),
  );
  await assertFails(as("cal").doc("bookings/ana_slot1_bea").get());
  await assertSucceeds(
    as("bea").collection("bookings").where("bookerUid", "==", "bea").get(),
  );
  await assertSucceeds(as("bea").doc("bookings/ana_slot1_bea").delete());
});

test("friend notifications point only at the Friends page", async () => {
  const n = {
    type: "friend-request",
    fromUid: "cal",
    fromUsername: "cal",
    fromDisplayName: "CAL",
    pageUrl: "/community/friends/",
    read: false,
    createdAt: now(),
  };
  await assertSucceeds(as("cal").collection("notifications/ana/items").add(n));
  await assertFails(
    as("cal")
      .collection("notifications/ana/items")
      .add({ ...n, pageUrl: "/elsewhere/" }),
  );
});

// ── Social: presence, feed, duels, asks, shared folders, nudges ──────────
// (ana and bea are friends in beforeEach; cal is not.)

test("presence and the feed are visible to friends only", async () => {
  const p = {
    course: "se401",
    pageUrl: "/academics/software-engineering/se401/",
    pageTitle: "SE 401",
    at: now(),
    focusEndsAt: 0,
    focusHost: "",
  };
  await assertSucceeds(as("ana").doc("presence/ana").set(p));
  await assertFails(as("bea").doc("presence/ana").set(p));
  await assertSucceeds(as("bea").doc("presence/ana").get());
  await assertFails(as("cal").doc("presence/ana").get());
  const item = { type: "page", title: "Ch 1", course: "SE 401", url: "/academics/x/", score: 0, max: 0, at: now() };
  await assertSucceeds(as("ana").collection("feed/ana/items").add(item));
  await assertFails(as("ana").collection("feed/ana/items").add({ ...item, url: "https://evil.example/" }));
  await assertFails(as("bea").collection("feed/ana/items").add(item));
  await assertSucceeds(as("bea").collection("feed/ana/items").get());
  await assertFails(as("cal").collection("feed/ana/items").get());
});

const duel = (from, to) => ({
  fromUid: from,
  toUid: to,
  course: "se401",
  courseName: "SE 401",
  qids: ["a", "b", "c"],
  results: {},
  createdAt: now(),
  updatedAt: now(),
});

test("duels: only between friends, each player records one result", async () => {
  await assertFails(as("cal").collection("duels").add(duel("cal", "ana")));
  await assertSucceeds(as("ana").doc("duels/d1").set(duel("ana", "bea")));
  const res = { score: 2, total: 3, picks: [0, 1, 2], at: 1 };
  await assertFails(
    as("ana").doc("duels/d1").update({ "results.bea": res, updatedAt: now() }),
  );
  await assertFails(
    as("ana").doc("duels/d1").update({ "results.ana": { ...res, score: 9 }, updatedAt: now() }),
  );
  await assertSucceeds(
    as("ana").doc("duels/d1").update({ "results.ana": res, updatedAt: now() }),
  );
  await assertFails(
    as("ana").doc("duels/d1").update({ "results.ana": { ...res, score: 3 }, updatedAt: now() }),
  );
  await assertFails(as("cal").doc("duels/d1").get());
});

test("asks: friends only, replies only ever added at the end", async () => {
  const ask = {
    fromUid: "bea",
    toUid: "ana",
    pageUrl: "/academics/x/#s-3",
    pageTitle: "Ch 3",
    context: "Slide 3",
    note: "Why?",
    replies: [],
    createdAt: now(),
    updatedAt: now(),
  };
  await assertFails(as("cal").collection("asks").add({ ...ask, fromUid: "cal" }));
  await assertSucceeds(as("bea").doc("asks/k1").set(ask));
  const r1 = { uid: "ana", text: "Because…", at: 1 };
  await assertFails(as("ana").doc("asks/k1").update({ replies: [{ ...r1, uid: "bea" }], updatedAt: now() }));
  await assertSucceeds(as("ana").doc("asks/k1").update({ replies: [r1], updatedAt: now() }));
  await assertFails(
    as("bea").doc("asks/k1").update({ replies: [{ ...r1, text: "edited" }, { uid: "bea", text: "ok", at: 2 }], updatedAt: now() }),
  );
  await assertSucceeds(
    as("bea").doc("asks/k1").update({ replies: [r1, { uid: "bea", text: "ok", at: 2 }], updatedAt: now() }),
  );
  await assertFails(as("cal").doc("asks/k1").get());
});

test("asks: tagged with the material and section it's about", async () => {
  const ask = {
    fromUid: "bea",
    toUid: "ana",
    pageUrl: "/academics/cybersecurity/cys403/exams/02-quiz/#ask=q3",
    pageTitle: "Chapter 2 Quiz",
    material: "CYS 403 · Exam practice",
    section: "Multiple choice › Question 3",
    context: "The amount of risk remaining after countermeasures is called:",
    note: "Why residual?",
    replies: [],
    createdAt: now(),
    updatedAt: now(),
  };
  await assertSucceeds(as("bea").doc("asks/t1").set(ask));
  await assertFails(as("bea").doc("asks/t2").set({ ...ask, section: "x".repeat(201) }));
  await assertFails(as("bea").doc("asks/t3").set({ ...ask, material: 5 }));
  await assertFails(as("bea").doc("asks/t4").set({ ...ask, extra: "no" }));
});

test("shared folders: members add, only the owner manages, members may leave", async () => {
  const folder = { ownerUid: "ana", name: "Final review", members: ["ana", "bea"], items: [], updatedAt: now() };
  await assertSucceeds(as("ana").doc("sharedFolders/f1").set(folder));
  await assertFails(as("cal").doc("sharedFolders/f1").get());
  const item = { url: "/academics/x/", title: "X", by: "bea", byName: "BEA", at: 1 };
  await assertSucceeds(as("bea").doc("sharedFolders/f1").update({ items: [item], updatedAt: now() }));
  await assertFails(as("bea").doc("sharedFolders/f1").update({ name: "Mine now", updatedAt: now() }));
  await assertFails(as("bea").doc("sharedFolders/f1").update({ members: ["ana", "bea", "cal"], updatedAt: now() }));
  await assertSucceeds(as("bea").doc("sharedFolders/f1").update({ members: ["ana"], updatedAt: now() }));
  await assertFails(as("bea").doc("sharedFolders/f1").get());
});

test("encouragement and duel nudges need an approved friendship", async () => {
  const n = (from) => ({
    type: "kudos",
    fromUid: from,
    fromUsername: from,
    fromDisplayName: from.toUpperCase(),
    pageUrl: "/community/friends/#activity",
    commentPreview: "🍀 Good luck!",
    read: false,
    createdAt: now(),
  });
  await assertSucceeds(as("bea").collection("notifications/ana/items").add(n("bea")));
  await assertFails(as("cal").collection("notifications/ana/items").add(n("cal")));
});
