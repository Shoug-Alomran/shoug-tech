// Firestore rules for private accounts (firebase/firestore.rules):
// users/{uid} with privateAccount == true can be opened only by its owner and
// by friends they have already approved.
// Run (see firebase/README-course-transfers.md for the dependency install):
//   NODE_PATH=<deps>/node_modules <deps>/node_modules/.bin/firebase emulators:exec \
//     --project demo-shoug-private --config firebase/firestore.emulator.json \
//     --only firestore 'node --test tests/private-account/rules.test.cjs'
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} = require("@firebase/rules-unit-testing");

let env;
const as = (uid) => env.authenticatedContext(uid).firestore();

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-shoug-private",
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
    await db
      .doc("users/hidden")
      .set({ username: "hidden", privateAccount: true });
    await db.doc("users/open").set({ username: "open", privateAccount: false });
    // Profiles from before the setting existed have no field at all.
    await db.doc("users/legacy").set({ username: "legacy" });
    await db.doc("friends/hidden/list/pal").set({ since: new Date() });
  });
});

test("a private account can't be opened by other students", async () => {
  await assertFails(as("stranger").doc("users/hidden").get());
  await assertFails(
    env.unauthenticatedContext().firestore().doc("users/hidden").get(),
  );
});

test("the owner and approved friends can still open it", async () => {
  await assertSucceeds(as("hidden").doc("users/hidden").get());
  await assertSucceeds(as("pal").doc("users/hidden").get());
});

test("public and older profiles stay readable", async () => {
  await assertSucceeds(as("stranger").doc("users/open").get());
  await assertSucceeds(as("stranger").doc("users/legacy").get());
});

test("the owner can switch the setting on and off", async () => {
  await assertSucceeds(
    as("open").doc("users/open").update({ privateAccount: true }),
  );
  await assertSucceeds(
    as("hidden").doc("users/hidden").update({ privateAccount: false }),
  );
  await assertFails(
    as("stranger").doc("users/open").update({ privateAccount: true }),
  );
});
