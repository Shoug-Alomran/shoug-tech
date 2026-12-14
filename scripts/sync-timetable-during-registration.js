#!/usr/bin/env node
"use strict";

/**
 * Keeps the timetable fresh during PSU registration (open/closed seats, but
 * also instructors, times and rooms, which change often in the first week),
 * and does nothing the rest of the semester. Edugate blocks GitHub's servers,
 * so this runs on Shoug's PC from Windows Task Scheduler every hour (see
 * scripts/README.md); this script decides whether an hourly run syncs.
 *
 * Registration window, per semester: from REG_DAYS_BEFORE days before
 * "Classes Begin" until AFTER_BEGIN_DAYS days after it. Inside it:
 *   - the hot window, HOT_DAYS_BEFORE days before "Classes Begin" through
 *     add/drop week (HOT_DAYS_AFTER), syncs every run (hourly);
 *   - the rest syncs when the last good sync is SLOW_HOURS old. A failed run
 *     (Edugate is often down) leaves the stamp alone, so the next hour retries.
 * Dates come from docs/javascripts/psu-academic-calendar.js, which the monthly
 * calendar sync keeps current, so new semesters need no edits here.
 *
 * Inside the window it syncs in a separate git worktree at origin/main (so
 * uncommitted work in the main checkout is never touched), commits only the
 * timetable + catalog data when it changed, and pushes; the push deploys.
 *
 * Usage: node scripts/sync-timetable-during-registration.js [--dry-run] [--force]
 *   --dry-run  only report whether now is in a window and whether it would sync
 *   --force    sync now, even outside the window
 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const REG_DAYS_BEFORE = 21;
const AFTER_BEGIN_DAYS = 14;
const HOT_DAYS_BEFORE = 3;
const HOT_DAYS_AFTER = 7;
const SLOW_HOURS = 6;
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

const REPO = path.resolve(__dirname, "..");
const WORKTREE = path.join(
  process.env.LOCALAPPDATA || os.tmpdir(),
  "shoug-tech-timetable-sync",
);
const DATA = ["docs/data/psu-timetable", "docs/data/course-catalog.json"];
const LOG = path.join(WORKTREE + "-log.txt");
const LAST_SYNC = WORKTREE + "-last-sync.txt";

const dryRun = process.argv.includes("--dry-run");
const force = process.argv.includes("--force");

function log(msg) {
  const line = `${new Date().toISOString()} ${msg}`;
  console.log(line);
  if (!dryRun) fs.appendFileSync(LOG, line + "\n");
}

function git(args, cwd = WORKTREE) {
  return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

function registrationWindow(today) {
  const file = path.join(
    REPO,
    "docs",
    "javascripts",
    "psu-academic-calendar.js",
  );
  const sandbox = {};
  new Function("window", fs.readFileSync(file, "utf8"))(sandbox);
  const events = sandbox.SHOUG_PSU_ACADEMIC_CALENDAR.events;
  for (const e of events) {
    if (!/-classes-begin$/.test(e.id)) continue;
    const begin = new Date(`${e.date}T00:00:00+03:00`).getTime();
    const from = begin - REG_DAYS_BEFORE * DAY;
    const to = begin + (AFTER_BEGIN_DAYS + 1) * DAY;
    if (today < from || today >= to) continue;
    const hot =
      today >= begin - HOT_DAYS_BEFORE * DAY &&
      today < begin + (HOT_DAYS_AFTER + 1) * DAY;
    return { ...e, hot };
  }
  return null;
}

function lastSync() {
  try {
    return new Date(fs.readFileSync(LAST_SYNC, "utf8").trim()).getTime() || 0;
  } catch {
    return 0;
  }
}

// Only what the two sync scripts read or write. A full checkout is ~4 GB of
// PDFs and pages; this keeps the worktree to a few MB.
const SPARSE = [
  "/scripts/",
  "/docs/data/",
  "/docs/academic-plan-themes/",
  "/docs/academics/*/*/index.html",
  "/docs/academics/*/english/*/index.html",
];

function prepareWorktree() {
  if (!fs.existsSync(path.join(WORKTREE, ".git"))) {
    git(["worktree", "prune"], REPO);
    git(["fetch", "origin", "main"], REPO);
    git(
      ["worktree", "add", "--no-checkout", "--detach", WORKTREE, "origin/main"],
      REPO,
    );
    git(["sparse-checkout", "set", "--no-cone", ...SPARSE]);
  }
  git(["fetch", "origin", "main"]);
  git(["reset", "--hard", "origin/main"]);
}

function main() {
  const term = registrationWindow(Date.now());
  if (!term && !force) {
    log("Not in a registration window; nothing to do.");
    return;
  }
  const since = Date.now() - lastSync();
  // 5 minutes' slack so an hourly task that starts a little early still runs.
  const due = force || term.hot || since >= SLOW_HOURS * HOUR - 5 * 60 * 1000;
  if (!due) {
    if (dryRun)
      console.log(
        `Registration window for "${term.title}"; last sync ${Math.round(since / HOUR)}h ago, next at ${SLOW_HOURS}h.`,
      );
    return; // Not logged: it would add five lines a day for nothing.
  }
  log(
    term
      ? `${term.hot ? "Start-of-term (hourly)" : "Registration"} window for "${term.title}" (${term.date}).`
      : "Outside registration, but --force given.",
  );
  if (dryRun) return;

  prepareWorktree();
  const node = process.execPath;
  // Calendar id "psu-262-classes-begin" is Edugate term 20262. Only the term
  // being registered for changes, so skip the others (halves the run time).
  const code = term && term.id.match(/^psu-(\d\d)(\d)-/);
  const termArgs = code ? ["--term", `20${code[1]}${code[2]}`] : [];
  // The task runs hidden, so send the scripts' output to the log.
  const out = fs.openSync(LOG, "a");
  const run = (args) =>
    execFileSync(node, args, { cwd: WORKTREE, stdio: ["ignore", out, out] });
  try {
    run(["scripts/sync-psu-timetable.js", ...termArgs]);
    run(["scripts/build-course-catalog.js"]);
  } finally {
    fs.closeSync(out);
  }

  // Edugate answered: count this as a good sync even if nothing changed.
  fs.writeFileSync(LAST_SYNC, new Date().toISOString() + "\n");
  git(["add", "--", ...DATA]);
  if (!git(["diff", "--cached", "--name-only"])) {
    log("Timetable unchanged; no push.");
    return;
  }
  git(["commit", "-m", "Update PSU timetable"]);
  try {
    git(["push", "origin", "HEAD:main"]);
  } catch {
    // main moved while we synced: replay the data commit on top and retry once.
    git(["fetch", "origin", "main"]);
    git(["rebase", "origin/main"]);
    git(["push", "origin", "HEAD:main"]);
  }
  log(`Pushed timetable update ${git(["rev-parse", "--short", "HEAD"])}.`);
}

try {
  main();
} catch (err) {
  log(`FAILED: ${err.message.split("\n")[0]}`);
  process.exit(1);
}
