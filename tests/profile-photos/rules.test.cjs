// Firestore rules for uploaded profile photos (firebase/firestore.rules):
// the owner picks who sees a photo (everyone, people they follow, friends, no
// one), and a private account's photo is for approved friends only.
// Run (see firebase/README-course-transfers.md for the dependency install):
//   NODE_PATH=<deps>/node_modules <deps>/node_modules/.bin/firebase emulators:exec \
//     --project demo-shoug-photos --config firebase/firestore.emulator.json \
//     --only firestore 'node --test tests/profile-photos/rules.test.cjs'
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} = require("@firebase/rules-unit-testing");
const { serverTimestamp } = require("firebase/firestore");

const JPEG = "data:image/jpeg;base64,/9j/4AAQSkZJRg==";
const photo = (extra) => ({
  image: JPEG,
  public: false,
  updatedAt: serverTimestamp(),
  ...extra,
});
const original = (extra) => ({
  image: JPEG,
  x: 0.5,
  y: 0.4,
  zoom: 1.5,
  updatedAt: serverTimestamp(),
  ...extra,
});
let env;
const as = (uid) => env.authenticatedContext(uid).firestore();

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-shoug-photos",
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
    const add = (uid, isPublic, privateAccount, audience) =>
      Promise.all([
        db.doc("users/" + uid).set({ username: uid, privateAccount }),
        db.doc("profilePhotos/" + uid).set({
          image: JPEG,
          public: isPublic,
          updatedAt: new Date(),
          ...(audience && { audience }),
        }),
        // Each of them follows "followed" and is friends with "pal", and
        // "fan" follows them.
        db.doc(`users/${uid}/following/followed`).set({ createdAt: 1 }),
        db.doc(`users/${uid}/followers/fan`).set({ createdAt: 1 }),
        db.doc(`friends/${uid}/list/pal`).set({ since: new Date() }),
        db.doc(`users/${uid}/private/photo`).set({ image: JPEG }),
      ]);
    await add("shown", true, false);
    await add("hidden", false, false);
    await add("private", true, true);
    await add("following", false, false, "following");
    await add("friends", false, false, "friends");
    await add("privateFollowing", false, true, "following");
    await add("privateFriends", false, true, "friends");
    await db.doc("users/none").set({ username: "none" });
  });
});

test("a shown photo is readable by signed-in students only", async () => {
  await assertSucceeds(as("stranger").doc("profilePhotos/shown").get());
  await assertFails(
    env.unauthenticatedContext().firestore().doc("profilePhotos/shown").get(),
  );
});

test("a hidden photo is readable by its owner only, not even friends", async () => {
  await assertSucceeds(as("hidden").doc("profilePhotos/hidden").get());
  await assertFails(as("stranger").doc("profilePhotos/hidden").get());
  await assertFails(as("pal").doc("profilePhotos/hidden").get());
});

test("a private account's photo is for approved friends", async () => {
  await assertSucceeds(as("pal").doc("profilePhotos/private").get());
  await assertFails(as("stranger").doc("profilePhotos/private").get());
});

test("a missing photo looks the same as a hidden one, except to its owner", async () => {
  await assertFails(as("stranger").doc("profilePhotos/none").get());
  await assertSucceeds(as("none").doc("profilePhotos/none").get());
});

test("photos can't be listed", async () => {
  await assertFails(as("stranger").collection("profilePhotos").get());
  await assertFails(
    as("stranger")
      .collection("profilePhotos")
      .where("public", "==", true)
      .get(),
  );
});

test("the owner can upload with the profile, show, hide and remove", async () => {
  const db = as("none");
  const batch = db.batch();
  batch.set(db.doc("profilePhotos/none"), photo({ public: true }));
  batch.update(db.doc("users/none"), { hasPhoto: true });
  await assertSucceeds(batch.commit());
  await assertSucceeds(as("stranger").doc("profilePhotos/none").get());
  await assertSucceeds(db.doc("profilePhotos/none").set(photo()));
  await assertFails(as("stranger").doc("profilePhotos/none").get());
  await assertSucceeds(db.doc("profilePhotos/none").delete());
});

test("nobody else can change or remove it", async () => {
  await assertFails(as("stranger").doc("profilePhotos/shown").set(photo()));
  await assertFails(as("stranger").doc("profilePhotos/shown").delete());
});

test("only a small JPEG is accepted", async () => {
  const mine = as("none").doc("profilePhotos/none");
  for (const image of [
    "https://example.com/a.jpg",
    "data:image/svg+xml;base64,PHN2Zz4=",
    "data:image/jpeg;base64,PHN2Zz4=",
    JPEG + '" onerror="alert(1)',
    "data:image/jpeg;base64,/9j/" + "A".repeat(80000),
    5,
  ])
    await assertFails(mine.set(photo({ image })));
  await assertFails(mine.set(photo({ public: "yes" })));
  await assertFails(mine.set(photo({ note: "extra" })));
  await assertFails(mine.set(photo({ updatedAt: new Date(0) })));
  await assertSucceeds(
    mine.set(
      photo({ image: "data:image/jpeg;base64,/9j/" + "A".repeat(60000) }),
    ),
  );
});

// Who, of a stranger, a follower, someone they follow and a friend, can read it.
for (const [owner, allowed] of [
  ["shown", ["stranger", "fan", "followed", "pal"]],
  ["hidden", []],
  ["following", ["followed"]],
  ["friends", ["pal"]],
  ["private", ["pal"]],
  ["privateFollowing", []],
  ["privateFriends", ["pal"]],
])
  test(`${owner}: readable by ${allowed.join(", ") || "no one else"}`, async () => {
    const file = "profilePhotos/" + owner;
    await assertSucceeds(as(owner).doc(file).get());
    await assertFails(env.unauthenticatedContext().firestore().doc(file).get());
    for (const uid of ["stranger", "fan", "followed", "pal"])
      await (allowed.includes(uid) ? assertSucceeds : assertFails)(
        as(uid).doc(file).get(),
      );
  });

test("unfollowing or unfriending takes the photo away", async () => {
  await assertSucceeds(
    as("following").doc("users/following/following/followed").delete(),
  );
  await assertFails(as("followed").doc("profilePhotos/following").get());
  await assertSucceeds(as("friends").doc("friends/friends/list/pal").delete());
  await assertFails(as("pal").doc("profilePhotos/friends").get());
});

test("nobody can add themselves to the people an owner follows", async () => {
  await assertFails(
    as("fan").doc("users/following/following/fan").set({ createdAt: 1 }),
  );
});

test("only known audiences are accepted, never with public", async () => {
  const mine = as("none").doc("profilePhotos/none");
  await assertSucceeds(mine.set(photo({ audience: "following" })));
  await assertSucceeds(mine.set(photo({ audience: "friends" })));
  await assertFails(mine.set(photo({ audience: "everyone" })));
  await assertFails(mine.set(photo({ audience: 1 })));
  await assertFails(mine.set(photo({ audience: "friends", public: true })));
});

test("the uncropped picture is its owner's alone, whoever sees the photo", async () => {
  await assertSucceeds(as("shown").doc("users/shown/private/photo").get());
  for (const uid of ["stranger", "followed", "pal"]) {
    const doc = as(uid).doc("users/shown/private/photo");
    await assertFails(doc.get());
    await assertFails(doc.set(original()));
    await assertFails(doc.delete());
  }
});

test("the photo, its uncropped picture and the profile save together", async () => {
  const db = as("none");
  const save = db.batch();
  save.set(db.doc("profilePhotos/none"), photo({ audience: "friends" }));
  save.set(db.doc("users/none/private/photo"), original());
  save.update(db.doc("users/none"), { hasPhoto: true });
  await assertSucceeds(save.commit());
  const remove = db.batch();
  remove.delete(db.doc("profilePhotos/none"));
  remove.delete(db.doc("users/none/private/photo"));
  await assertSucceeds(remove.commit());
});

test("the uncropped picture is a JPEG with a sensible crop", async () => {
  const mine = as("none").doc("users/none/private/photo");
  for (const extra of [
    { image: "https://example.com/a.jpg" },
    { image: "data:image/jpeg;base64,/9j/" + "A".repeat(500000) },
    { x: 2 },
    { y: "0" },
    { zoom: 0 },
    { note: "extra" },
    { updatedAt: new Date(0) },
  ])
    await assertFails(mine.set(original(extra)));
  await assertSucceeds(
    mine.set(
      original({ image: "data:image/jpeg;base64,/9j/" + "A".repeat(480000) }),
    ),
  );
});
