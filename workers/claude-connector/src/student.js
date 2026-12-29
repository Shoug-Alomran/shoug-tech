// The signed-in student's own record.
//
// Every read and write here is made with the student's own Firebase sign-in,
// so Firestore's rules (firebase/firestore.rules, "owns(uid)") refuse anyone
// else's record. There is no admin key in this Worker, and the student's ID
// comes from the approved connection, never from a tool's input.
const PROJECT = "shoug-tech";
// The site's public web key, the same one firebase-auth.js sends to browsers.
const API_KEY = "AIzaSyDUklr3u8laDZH2jhHVAO3BPE12GaPpOmI";
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const API = "https://firestore.googleapis.com/v1/";
const REFERER = { Referer: "https://shoug-tech.com/" };

export class ConnectorError extends Error {}
const RECONNECT =
  "The student's SHOUG.TECH sign-in has expired. Ask them to disconnect and reconnect SHOUG.TECH in Claude.";

// ── Sign-in ──
export async function exchange(refreshToken) {
  const res = await fetch(
    "https://securetoken.googleapis.com/v1/token?key=" + API_KEY,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        ...REFERER,
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
    },
  );
  if (res.status >= 500)
    throw new ConnectorError(
      "SHOUG.TECH sign-in is unavailable. Try again shortly.",
    );
  if (!res.ok) throw new ConnectorError(RECONNECT);
  const b = await res.json();
  return { uid: b.user_id, idToken: b.id_token };
}
export async function uidOf(idToken) {
  if (!idToken || idToken.length > 12000) return "";
  const res = await fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + API_KEY,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", ...REFERER },
      body: JSON.stringify({ idToken }),
    },
  );
  if (!res.ok) return "";
  const user = (await res.json()).users?.[0];
  return user && !user.disabled ? user.localId : "";
}

// ── Firestore's typed JSON ──
export function decode(v) {
  if (!v) return undefined;
  if ("mapValue" in v) return decodeFields(v.mapValue.fields);
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(decode);
  if ("integerValue" in v) return Number(v.integerValue);
  if ("nullValue" in v) return null;
  return Object.values(v)[0];
}
const decodeFields = (f) =>
  Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, decode(v)]));
export function encode(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(encode) } };
  if (typeof v === "object")
    return {
      mapValue: {
        fields: Object.fromEntries(
          Object.entries(v).map(([k, x]) => [k, encode(x)]),
        ),
      },
    };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number")
    return Number.isInteger(v)
      ? { integerValue: String(v) }
      : { doubleValue: v };
  return { stringValue: String(v) };
}

// Saved Moodle links hold a private token, and profile bookkeeping is noise.
const NEVER = ["moodleSync", "updatedAt", "calendarPsuAcademicVersion"];

export async function openRecord(props) {
  const { uid, idToken } = await exchange(props.refreshToken);
  if (!uid || uid !== props.uid) throw new ConnectorError(RECONNECT);
  const headers = {
    Authorization: "Bearer " + idToken,
    "Content-Type": "application/json",
  };
  async function doc(path) {
    const res = await fetch(
      `${API}${ROOT}/users/${encodeURIComponent(uid)}${path}`,
      { headers },
    );
    if (res.status === 404) return null;
    if (!res.ok)
      throw new ConnectorError(
        "The student's record couldn't be read. Try again shortly.",
      );
    return decodeFields((await res.json()).fields);
  }
  return {
    uid,
    doc,
    // The private record. Accounts from before it existed keep the same fields
    // on their own profile until they next open the site.
    async data() {
      const [profile, priv] = await Promise.all([
        doc(""),
        doc("/private/data"),
      ]);
      const all = { ...(profile || {}), ...(priv || {}) };
      for (const k of NEVER) delete all[k];
      return {
        all,
        unmoved: ["calendarEvents", "exams"].some(
          (k) => profile?.[k] !== undefined && priv?.[k] === undefined,
        ),
      };
    },
    // Adds without rewriting what is there, so a change made at the same time
    // in an open calendar tab is kept.
    async add(events, exams) {
      const name = `${ROOT}/users/${uid}/private/data`;
      const update = { name, fields: {} };
      const mask = [];
      if (exams.length) {
        update.fields.exams = encode(
          Object.fromEntries(exams.map((e) => [e.id, e.data])),
        );
        for (const e of exams) mask.push("exams.`" + e.id + "`");
      }
      const updateTransforms = [
        { fieldPath: "updatedAt", setToServerValue: "REQUEST_TIME" },
      ];
      if (events.length)
        updateTransforms.push({
          fieldPath: "calendarEvents",
          appendMissingElements: { values: events.map(encode) },
        });
      const res = await fetch(`${API}${ROOT}:commit`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          writes: [
            { update, updateMask: { fieldPaths: mask }, updateTransforms },
          ],
        }),
      });
      if (!res.ok)
        throw new ConnectorError(
          "Nothing was added: the calendar couldn't be saved.",
        );
    },
  };
}

// ── Views of the record ──
export const today = () =>
  new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10);
const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);

export function calendarView(all, from, to) {
  const within = (a, b) =>
    (!from || (b || a || "") >= from) && (!to || (a || "") <= to);
  return {
    today: today(),
    events: list(all.calendarEvents)
      .filter((i) => i.source !== "psu-academic" && within(i.date, i.endDate))
      .map(({ moodleUid, moodleDue, moodleKept, ...i }) => ({
        ...i,
        from_moodle: Boolean(moodleUid),
      }))
      .sort((a, b) => ((a.endDate || a.date) < (b.endDate || b.date) ? -1 : 1)),
    exams: Object.entries(all.exams || {})
      .map(([id, e]) => ({ id, ...e }))
      .filter((e) => within(e.date))
      .sort((a, b) => (a.date < b.date ? -1 : 1)),
    weekly_classes: list(all.calendarClassSchedules),
    class_changes: list(all.calendarClassOverrides).filter((o) =>
      within(o.date, o.movedTo),
    ),
    absences_and_cancellations: list(all.calendarClassAttendance).filter((o) =>
      within(o.date),
    ),
    todos: list(all.calendarTodos),
    note: "On assignments and projects, endDate and end are the deadline (11:59 PM if end is empty). Times are Riyadh time.",
  };
}
export function gradesView(all) {
  return {
    transcript: all.academicRecord?.transcript || null,
    transcript_courses: all.academicRecord?.courses || {},
    earlier_attempts_left_out_of_gpa: all.academicRecord?.repeats === "latest",
    coursework_grades: list(all.calendarGrades),
    course_credits: all.calendarCourseCredits || {},
    expected_or_final_letters: all.calendarCourseFinals || {},
    gpa_record: all.calendarGpaRecord || null,
    psu_scale: {
      "A+": 4,
      A: 3.75,
      "B+": 3.5,
      B: 3,
      "C+": 2.5,
      C: 2,
      "D+": 1.5,
      D: 1,
      F: 0,
      DN: 0,
    },
  };
}
export const SECTIONS = {
  degree_plan: ["degreePlan", "academicPlanGrids"],
  study_plan: [
    "calendarStudyPlan",
    "studyPlan",
    "studyAvailability",
    "finalRoadmaps",
  ],
  study_planner_chat: ["studyPlannerChat"],
  bookmarks: ["bookmarkFolders", "bookmarks"],
};

// ── Adding to the calendar ──
const WORK = ["assignment", "project", "presentation"];
const isDate = (d) => {
  const t = Date.parse(d + "T00:00:00Z");
  return !isNaN(t) && new Date(t).toISOString().slice(0, 10) === d;
};
const course = (c) => {
  const m = String(c || "").match(/([A-Za-z]{2,6})\s*-?\s*(\d{3}[A-Za-z]?)/);
  return m
    ? m[1].toUpperCase() + " " + m[2].toUpperCase()
    : String(c || "")
        .trim()
        .toUpperCase();
};
// "HW 2", "Homework #2" and "Assignment 02" compare equal; numbers must match.
const titleKey = (t, c) =>
  String(t || "")
    .toLowerCase()
    .replace(
      c ? new RegExp(c.toLowerCase().replace(" ", "\\s*-?\\s*"), "g") : /$^/,
      " ",
    )
    .replace(/([a-z\u0600-\u06ff])(\d)/g, "$1 $2")
    .split(/[^a-z0-9\u0600-\u06ff]+/)
    .map((w) =>
      /^(hw|homework)$/.test(w) ? "assignment" : w.replace(/^0+(?=\d)/, ""),
    )
    .filter((w) => w && !/^(a|an|the|due|graded|submission)$/.test(w))
    .sort()
    .join(" ");

export function prepare(inputs, all) {
  const events = [];
  const exams = [];
  const results = [];
  const haveEvents = list(all.calendarEvents).slice();
  const haveExams = Object.values(all.exams || {});
  for (const x of inputs) {
    const title = String(x.title || "").trim();
    const end = x.end_date || x.date;
    const code = course(x.course);
    const bad =
      !isDate(x.date) || !isDate(end)
        ? "date must be a real date, YYYY-MM-DD"
        : end < x.date
          ? "end_date is before date"
          : x.type === "exam" && !code
            ? "an exam needs a course"
            : x.type !== "exam" && !title
              ? "a title is needed"
              : x.type === "presentation" && !(x.start && x.end)
                ? "a presentation needs start and end times"
                : x.start && x.end && x.end <= x.start && x.date === end
                  ? "end time must be after start time"
                  : "";
    if (bad) {
      results.push({ title: title || code, status: "not_added", reason: bad });
      continue;
    }
    if (x.type === "exam") {
      const type = x.exam_type || "midterm";
      const number = x.exam_number ? String(x.exam_number) : "";
      const same = haveExams.find(
        (e) =>
          course(e.course) === code &&
          (e.type || "midterm") === type &&
          (e.date === x.date ||
            (number && String(e.number || "") === number) ||
            type === "final"),
      );
      if (same && !x.add_even_if_similar) {
        results.push({
          title: code + " " + type,
          status: "already_there",
          existing: same,
        });
        continue;
      }
      const data = {
        course: code,
        type,
        number,
        date: x.date,
        start: x.start || "",
        end: x.end || "",
        location: x.location || "",
      };
      exams.push({ id: newId(), data });
      haveExams.push(data);
      results.push({ title: code + " " + type, status: "added" });
      continue;
    }
    const work = WORK.includes(x.type);
    const key = titleKey(title, code);
    const same = haveEvents.find((i) => {
      if (titleKey(i.title, code) !== key || WORK.includes(i.kind) !== work)
        return false;
      const theirs = course(i.course);
      if (code && theirs && theirs !== code) return false;
      const gap =
        Math.abs(Date.parse(i.endDate || i.date) - Date.parse(end)) / 86400000;
      return work
        ? gap <= 60
        : gap === 0 && (i.start || "") === (x.start || "");
    });
    if (same && !x.add_even_if_similar) {
      results.push({
        title,
        status: "already_there",
        existing: {
          title: same.title,
          course: same.course || "",
          date: same.endDate || same.date,
        },
      });
      continue;
    }
    const item = {
      id: newId(),
      title: title.slice(0, 200),
      date: x.date,
      endDate: end,
      kind: x.type === "event" ? "personal" : x.type,
      start: x.start || "",
      end: x.end || "",
      location: x.location || "",
      linkedExamId: "",
      linkedAssignmentId: "",
      submitted: false,
      remindersEnabled: work,
      course: code,
      presentationLimitMinutes: 0,
      priority: x.priority || "medium",
      difficulty: "medium",
      estimatedHours: 2,
      notes: String(x.notes || "").slice(0, 2000),
      resourceUrl: /^https?:\/\//i.test(x.link || "") ? x.link : "",
      rubricUrl: "",
      submissionUrl: "",
      reminderDays: [7, 3, 1, 0],
      subtasks: [],
      addedBy: "claude",
    };
    events.push(item);
    haveEvents.push(item);
    results.push({ title, status: "added" });
  }
  return { events, exams, results };
}
const newId = () =>
  Date.now().toString(36) + crypto.randomUUID().replace(/-/g, "").slice(0, 8);
