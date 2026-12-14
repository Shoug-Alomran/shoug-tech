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
  classes: [{ title: "SE 322", days: [0, 2], start: "10:00", end: "11:15", room: "" }],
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
      await db.doc(`users/${u}`).set({ username: u, displayName: u.toUpperCase() });
    // ana and bea are friends; cal is not.
    await db.doc("friends/ana/list/bea").set({ since: 1 });
    await db.doc("friends/bea/list/ana").set({ since: 1 });
    await db.doc("friendShare/ana").set({
      ...share({ slot1: { date: "2030-01-05", start: "14:00", end: "15:00", note: "", booked: false } }),
      updatedAt: 1,
    });
  });
});

test("only approved friends can read a shared schedule", async () => {
  await assertSucceeds(as("ana").doc("friendShare/ana").get());
  await assertSucceeds(as("bea").doc("friendShare/ana").get());
  await assertFails(as("cal").doc("friendShare/ana").get());
  await assertFails(env.unauthenticatedContext().firestore().doc("friendShare/ana").get());
});

test("a student can't add themselves to someone's friends", async () => {
  await assertFails(as("cal").doc("friends/ana/list/cal").set({ since: now() }));
  await assertFails(as("cal").doc("friends/cal/list/ana").set({ since: now() }));
});

test("requests are sent as yourself, with your own profile name", async () => {
  await assertSucceeds(as("cal").doc("friendRequests/cal_ana").set(request("cal", "ana")));
  await assertFails(as("cal").doc("friendRequests/bea_ana").set(request("bea", "ana")));
  await assertFails(
    as("cal").doc("friendRequests/cal_bea").set({ ...request("cal", "bea"), fromDisplayName: "ANA" }),
  );
  await assertFails(as("cal").doc("friendRequests/cal_cal").set(request("cal", "cal")));
});

test("only the person asked can approve, and approving links both sides", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    ctx.firestore().doc("friendRequests/cal_ana").set(request("cal", "ana")),
  );
  // cal can't approve their own request.
  await assertFails(as("cal").doc("friends/ana/list/cal").set({ since: now() }));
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
  await assertSucceeds(as("ana").collection("friendRequests").where("toUid", "==", "ana").get());
  await assertSucceeds(as("cal").collection("friendRequests").where("fromUid", "==", "cal").get());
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
  await assertFails(as("ana").doc("friendShare/ana").set({ ...share(), grades: {} }));
  await assertFails(as("ana").doc("friendShare/ana").set({ ...share(), shareClasses: false }));
});

test("friends can book an open slot; strangers and mismatches can't", async () => {
  await assertSucceeds(as("bea").doc("bookings/ana_slot1_bea").set(booking("ana", "bea", "slot1")));
  await assertFails(as("cal").doc("bookings/ana_slot1_cal").set(booking("ana", "cal", "slot1")));
  await assertFails(
    as("bea").doc("bookings/ana_slot1_bea").set(booking("ana", "bea", "slot1", { start: "13:00" })),
  );
  await assertFails(as("bea").doc("bookings/ana_nope_bea").set(booking("ana", "bea", "nope")));
  await assertFails(
    as("bea").doc("bookings/ana_slot1_bea").set(booking("ana", "bea", "slot1", { status: "accepted" })),
  );
});

test("a booked slot can't be requested", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    ctx.firestore().doc("friendShare/ana").update({ "slots.slot1.booked": true }),
  );
  await assertFails(as("bea").doc("bookings/ana_slot1_bea").set(booking("ana", "bea", "slot1")));
});

test("only the owner answers a booking; either side can cancel", async () => {
  await env.withSecurityRulesDisabled((ctx) =>
    ctx.firestore().doc("bookings/ana_slot1_bea").set({ ...booking("ana", "bea", "slot1"), createdAt: 1, updatedAt: 1 }),
  );
  await assertFails(as("bea").doc("bookings/ana_slot1_bea").update({ status: "accepted", updatedAt: now() }));
  await assertFails(as("ana").doc("bookings/ana_slot1_bea").update({ status: "accepted", date: "2030-02-01", updatedAt: now() }));
  await assertSucceeds(as("ana").doc("bookings/ana_slot1_bea").update({ status: "accepted", updatedAt: now() }));
  await assertFails(as("cal").doc("bookings/ana_slot1_bea").get());
  await assertSucceeds(as("bea").collection("bookings").where("bookerUid", "==", "bea").get());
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
  await assertFails(as("cal").collection("notifications/ana/items").add({ ...n, pageUrl: "/elsewhere/" }));
});
