// Firestore rules for uploaded profile photos (firebase/firestore.rules):
// a hidden photo is its owner's alone, and a private account's photo is for
// approved friends only.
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
    const add = (uid, isPublic, privateAccount) =>
      Promise.all([
        db.doc("users/" + uid).set({ username: uid, privateAccount }),
        db
          .doc("profilePhotos/" + uid)
          .set({ image: JPEG, public: isPublic, updatedAt: new Date() }),
      ]);
    await add("shown", true, false);
    await add("hidden", false, false);
    await add("private", true, true);
    await db.doc("users/none").set({ username: "none" });
    await db.doc("friends/private/list/pal").set({ since: new Date() });
    await db.doc("friends/hidden/list/pal").set({ since: new Date() });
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
