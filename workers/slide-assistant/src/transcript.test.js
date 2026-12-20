import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

const origin = "http://localhost:8000";
function request(path, body, headers = {}) {
  return new Request(`https://worker.test${path}`, {
    method: "POST",
    headers: { origin, "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

test("transcript endpoint is mounted and requires authentication", async () => {
  const response = await worker.fetch(request("/v1/transcript-import", {}), {});
  assert.equal(response.status, 401);
});

test("transcript upload rejects oversized bodies before parsing", async () => {
  const response = await worker.fetch(
    new Request("https://worker.test/v1/transcript-import", {
      method: "POST",
      headers: {
        origin,
        "content-type": "multipart/form-data; boundary=x",
        "content-length": "6000000",
      },
      body: "",
    }),
    {},
  );
  assert.equal(response.status, 413);
});

test("transcript endpoint rejects non-site origins", async () => {
  const response = await worker.fetch(
    new Request("https://worker.test/v1/transcript-import", {
      method: "POST",
      headers: {
        origin: "https://attacker.example",
        "content-type": "application/json",
      },
      body: "{}",
    }),
    {},
  );
  assert.equal(response.status, 403);
});

import { modelJson, normalizeTranscript, termCode } from "./transcript.js";

test("transcript terms map to the site's PSU term codes", () => {
  assert.equal(termCode("20241"), "241");
  assert.equal(termCode("241"), "241");
  assert.equal(termCode("Term 20253 - Summer"), "253");
  assert.equal(termCode("First Semester 2024/2025"), "241");
  assert.equal(termCode("Second Semester 2025/2026"), "252");
  assert.equal(termCode("Summer Semester 2024/2025"), "243");
  assert.equal(termCode("Summer 2026"), "253");
  assert.equal(termCode("الفصل الثاني 2025/2026"), "252");
  assert.equal(termCode("Spring"), "");
});

test("each row is checked on its own; pending grades become in-progress courses", () => {
  const result = normalizeTranscript({
    courses: [
      {
        code: "cs331",
        title: "Algorithms",
        hours: 3,
        grade: "+A",
        term: "20251",
      },
      { code: "PHY 105", hours: 4, grade: "F", term: "20242" },
      { code: "PHY 105", hours: 4, grade: "C", term: "20243" },
      { code: "SE 322", hours: 3, grade: "ت", term: "20261" },
      { code: "Total hours", hours: 41, grade: "", term: "" },
      { code: "ENG 101", hours: 3, grade: "Excellent", term: "20241" },
    ],
    summary: { cumulativeGpa: 2.82, earnedHours: 41, totalPoints: 0 },
  });
  assert.deepEqual(result.courses, [
    { code: "CS 331", title: "Algorithms", hours: 3, grade: "A+", term: "251" },
    { code: "PHY 105", title: "", hours: 4, grade: "F", term: "242" },
    { code: "PHY 105", title: "", hours: 4, grade: "C", term: "243" },
  ]);
  assert.deepEqual(result.inProgress, [
    { code: "SE 322", title: "", hours: 3, grade: "", term: "261" },
  ]);
  assert.equal(result.skipped, 2);
  assert.deepEqual(result.summary, {
    cumulativeGpa: 2.82,
    earnedHours: 41,
    totalPoints: null,
  });
});

test("model answers are read as text, fenced text, parsed objects or chat choices", () => {
  const body = { courses: [] };
  assert.deepEqual(modelJson({ response: body }), body);
  assert.deepEqual(
    modelJson({ response: '```json\n{"courses":[]}\n```' }),
    body,
  );
  assert.deepEqual(
    modelJson({ choices: [{ message: { content: 'Here: {"courses":[]}' } }] }),
    body,
  );
  assert.equal(modelJson({ response: "no json here" }), null);
});

test("EduGate rows: reversed codes, * pending, preparatory flag, swapped hours/points", () => {
  const result = normalizeTranscript({
    courses: [
      { code: "101ARAB", hours: 2, points: 4, grade: "C", term: "20231" },
      { code: "MATH001", hours: 4, points: 6, grade: "+D", term: "20231" },
      { code: "PHY105", hours: 6, points: 4, grade: "D+", term: "20241" },
      { code: "ETHCS303", hours: 3, points: 12, grade: "A+", term: "20253" },
      { code: "CS 175", hours: 3, points: 9, grade: "A", term: "20241" },
      { code: "331CS", hours: 3, points: null, grade: "*", term: "20261" },
    ],
    summary: { cumulativeGpa: 3, earnedHours: 76, totalPoints: 227.75 },
  });
  assert.deepEqual(
    result.courses.map((c) => [
      c.code,
      c.hours,
      c.grade,
      c.term,
      c.prep || false,
      c.flag || "",
    ]),
    [
      ["ARAB 101", 2, "C", "231", false, ""],
      ["MATH 001", 4, "D+", "231", true, ""],
      ["PHY 105", 4, "D+", "241", false, ""],
      ["ETHC 303", 3, "A+", "253", false, ""],
      ["CS 175", 3, "A", "241", false, "check"],
    ],
  );
  assert.deepEqual(
    result.inProgress.map((c) => c.code),
    ["CS 331"],
  );
  assert.deepEqual(result.summary, {
    cumulativeGpa: 3,
    earnedHours: 76,
    totalPoints: 227.75,
  });
});

import { clock, dayName, normalizeSchedule } from "./schedule.js";

test("schedule import: Arabic and English days, 12/24-hour times, labs kept separate", () => {
  assert.equal(dayName("الأحد"), "sunday");
  assert.equal(dayName("Tue"), "tuesday");
  assert.equal(dayName("R"), "thursday");
  assert.equal(clock("8:00 AM"), "08:00");
  assert.equal(clock("1:15"), "13:15");
  assert.equal(clock("12:30 م"), "12:30");
  assert.equal(clock("02:00 PM"), "14:00");
  const result = normalizeSchedule({
    classes: [
      {
        code: "SE322",
        title: "Software Design",
        section: "171",
        type: "Lecture",
        days: ["الأحد", "الثلاثاء"],
        start: "10:00",
        end: "11:15",
        room: "B101-204",
      },
      {
        code: "322SE",
        type: "lab",
        days: "Thu",
        start: "1:00",
        end: "2:50",
        room: "Lab 3",
      },
      {
        code: "SE 322",
        type: "lecture",
        days: ["sunday", "tuesday"],
        start: "10:00",
        end: "11:15",
      },
      { code: "CS 331", days: [], start: "8:00", end: "9:15" },
    ],
  });
  assert.deepEqual(
    result.classes.map((c) => [
      c.code,
      c.type,
      c.days.join(","),
      c.start,
      c.end,
    ]),
    [
      ["SE 322", "lecture", "sunday,tuesday", "10:00", "11:15"],
      ["SE 322", "lab", "thursday", "13:00", "14:50"],
    ],
  );
  assert.equal(result.skipped, 1);
});

test("the schedule endpoint is mounted and requires sign-in", async () => {
  const response = await worker.fetch(request("/v1/schedule-import", {}), {});
  assert.equal(response.status, 401);
});

import { extractTranscript } from "./transcript.js";
import { parseTranscriptText } from "./transcript-text.js";

const brief = (rows) =>
  rows.map((c) => [c.code, c.hours, c.points, c.grade, c.term]);

test("English transcripts are read from the text alone", () => {
  const result = parseTranscriptText(`
### First Semester 2023/2024
| Course Code | Course Title | Credit Hours | Points | Grade |
| - | - | - | - | - |
| ENG 101 | English Composition I | 3 | 11.25 | A |
| PHY 105 | Physics I | 4 | 0 | F |
| Cumulative | 7 | 7 | 7 | 11.25 | 1.61 |
### Summer Semester 2023/2024
| PSY | 101 | Psychology | 3 | W |
| CS 435 | Cloud Computing | 3 |`);
  assert.deepEqual(brief(result.courses), [
    ["ENG 101", 3, 11.25, "A", "231"],
    ["PHY 105", 4, null, "F", "231"],
    ["PSY 101", 3, null, "W", "233"],
    ["CS 435", 3, null, "", "233"],
  ]);
  assert.equal(result.courses[0].title, "English Composition I");
  assert.deepEqual(result.unresolved, []);
  assert.equal(result.summary.cumulativeGpa, 1.61);
});

test("Arabic transcripts: backwards text, Arabic digits, plain lines", () => {
  const result = parseTranscriptText(`
### (٢٠٢٣/٢٠٢٤) (٢٠٢٣١) ولﻷا ﻲﺳدراﻟل اﺻﻔﻟا
| ARAB101 | ﺔﯾﺑرﻌﻟا ﺔﺑﺎﺗﻛﻟا | ٢ | ٤ | C |
| 111MATH | ﺔﯿﺿﺎﯾر | ٤ | ٦ | +D |
الفصل الدراسي الثاني 2023/2024
+D 6 4 1 - فيزياء PHY105
MATH113 تفاضل 2 4 8 C
CS331 خوارزميات 3 *`);
  assert.deepEqual(brief(result.courses), [
    ["ARAB 101", 2, 4, "C", "231"],
    ["MATH 111", 4, 6, "D+", "231"],
    ["PHY 105", 4, 6, "D+", "232"],
    ["MATH 113", 4, 8, "C", "232"],
    ["CS 331", 3, null, "", "232"],
  ]);
  assert.equal(result.courses[0].title, "الكتابة العربية");
  assert.deepEqual(result.unresolved, []);
});

test("more ways a semester is printed", () => {
  assert.equal(termCode("Spring 2024"), "232");
  assert.equal(termCode("Fall 2023"), "231");
  assert.equal(termCode("٢٠٢٣٣"), "233");
  assert.equal(termCode("202301"), "231");
  assert.equal(termCode("202231"), "231");
  assert.equal(termCode("الفصل الأول 2024/2023"), "231");
});

function fakeEnv(markdown, answers) {
  const calls = [];
  return {
    calls,
    AI: {
      toMarkdown: async () => ({
        format: "markdown",
        data: `# d\n## Contents\n${markdown}${" filler".repeat(30)}`,
      }),
      run: async (model, input) => {
        calls.push(input);
        return { response: answers[calls.length - 1] };
      },
    },
  };
}
const pdf = new File(["x"], "t.pdf", { type: "application/pdf" });

test("the model is skipped when the text settles every row", async () => {
  const env = fakeEnv("Fall 2023\nCS 101 Programming 4 14 B+\n", []);
  const result = await extractTranscript(env, pdf);
  assert.equal(result.courses.length, 1);
  assert.equal(env.calls.length, 0);
});

test("the model fills in only unsettled rows", async () => {
  const env = fakeEnv(
    "Fall 2023\nCS 101 Programming 4 14 B+\nCS 102 Programming 9 1 B+\n",
    [
      {
        courses: [
          { code: "CS 101", hours: 3, grade: "F", term: "20231" },
          { code: "CS 102", hours: 4, grade: "B+", term: "20231" },
        ],
      },
    ],
  );
  const result = await extractTranscript(env, pdf);
  assert.deepEqual(
    result.courses.map((c) => [c.code, c.hours, c.grade]),
    [
      ["CS 101", 4, "B+"],
      ["CS 102", 4, "B+"],
    ],
  );
  assert.equal(result.skipped, 0);
});

test("an empty schema answer is retried, and a cut-off answer keeps its rows", async () => {
  const env = fakeEnv("nothing the parser knows", [
    { courses: [] },
    '{"courses":[{"code":"CS 101","hours":4,"grade":"A","term":"20231"},{"code":"CS 1',
  ]);
  const result = await extractTranscript(env, pdf);
  assert.equal(env.calls.length, 2);
  assert.deepEqual(
    result.courses.map((c) => [c.code, c.grade, c.flag]),
    [["CS 101", "A", undefined]],
  );
});

test("wrapped cells and one-cell-per-line rows are put back together", () => {
  const result = parseTranscriptText(`
### Fall 2023
| MATH
001 | Preparatory
Mathematics | 4 | 8 | C |
### Spring 2024
CS 101
 Programming 1
 4
 14
 B+
Cumulative
 8
 8
 8
 22
 2.75`);
  assert.deepEqual(brief(result.courses), [
    ["MATH 001", 4, 8, "C", "231"],
    ["CS 101", 4, 14, "B+", "232"],
  ]);
  assert.equal(result.courses[0].title, "Preparatory Mathematics");
  assert.equal(result.summary.cumulativeGpa, 2.75);
});

test("side-by-side semesters keep their rows across a page break", () => {
  const result = parseTranscriptText(`
### Page 1
### Fall 2023
| CS 101 | Programming | 4 | 14 | B+ |
### Spring 2024
| CS 102 | Programming II | 4 | 15 | A |
### Page 2
| ENG 101 | Composition | 3 | 9 | B |
| Cumulative | 7 | 7 | 7 | 23 | 3.29 |
| ENG 103 | Research | 3 | 9 | B |
| Cumulative | 14 | 14 | 14 | 47 | 3.36 |`);
  assert.deepEqual(
    result.courses.map((c) => [c.code, c.term]),
    [
      ["CS 101", "231"],
      ["CS 102", "232"],
      ["ENG 101", "231"],
      ["ENG 103", "232"],
    ],
  );
});

test("text read in the browser from a large PDF is accepted; scans are marked", async () => {
  const env = fakeEnv("", []);
  const text = `### Page 1\n| Fall 2023 |\n| CS 101 | Programming | 4 | 14 | B+ |\n${"x ".repeat(160)}`;
  const result = await extractTranscript(
    env,
    new File([text], "t.pdf", { type: "text/plain" }),
  );
  assert.equal(result.courses[0].code, "CS 101");
  const empty = {
    AI: { toMarkdown: async () => ({ format: "markdown", data: "" }) },
  };
  assert.equal((await extractTranscript(empty, pdf)).scan, true);
});

test("a graded course is never passed off as one in progress", () => {
  const read = (row) =>
    parseTranscriptText(
      `### Fall 2023\n${row}\n### Fall 2026\n| CS 435 | Cloud | 3 | * |`,
    );
  const first = (row) => {
    const c = read(row).courses[0];
    return [c.code, c.hours, c.grade];
  };
  assert.deepEqual(first("| ARAB101 | Writing | 2 | 4 C |"), [
    "ARAB 101",
    2,
    "C",
  ]);
  assert.deepEqual(first("| +D 6 | 4 | Physics | PHY105 |"), [
    "PHY 105",
    4,
    "D+",
  ]);
  assert.deepEqual(first("| PHY105 | Physics | - | 4 | 6 |"), [
    "PHY 105",
    4,
    "D+",
  ]);
  assert.deepEqual(first("| PHY105 | Physics | 4 | 6 |"), ["PHY 105", 4, "D+"]);
  assert.deepEqual(first("| PHY105 | فيزياء | 4 | 14 | ب+ |"), [
    "PHY 105",
    4,
    "B+",
  ]);
  assert.deepEqual(first("| PHY105 | فيزياء | 4 | 0 | هـ |"), [
    "PHY 105",
    4,
    "F",
  ]);
  assert.deepEqual(first("| PHY105 | Physics | 4 | 14 | B+* |"), [
    "PHY 105",
    4,
    "B+",
  ]);
  for (const row of [
    "| PHY105 | Physics | 4 |",
    "| PHY105 | Physics | 3 | 3 | - |",
  ]) {
    const result = read(row);
    assert.deepEqual(result.unresolved, ["PHY 105"]);
    assert.deepEqual(
      result.courses.map((c) => c.code),
      ["CS 435"],
    );
  }
  assert.equal(read("| SE 495 | Project | 3 | IP |").courses.length, 2);
});

test("a W or F and the retake that passed are both kept", async () => {
  const read = (lines) =>
    extractTranscript(
      { AI: { run: async () => ({ response: '{"courses":[]}' }) } },
      new File([["x ".repeat(80), ...lines].join("\n")], "t.txt", {
        type: "text/plain",
      }),
    );
  const list = (r) =>
    r.courses.map((c) => `${c.code} ${c.grade} ${c.hours} ${c.term}`);
  const zero = await read([
    "First Semester 2023/2024",
    "| CS 101 | Programming | 0 | 0 | F |",
    "| MATH 101 | Calculus | 0 | | WP |",
    "Second Semester 2023/2024",
    "| CS 101 | Programming | 4 | 12 | B |",
    "| MATH 101 | Calculus | 3 | 7.5 | C+ | W |",
  ]);
  assert.deepEqual(list(zero), [
    "CS 101 F 4 231",
    "MATH 101 W 3 231",
    "CS 101 B 4 232",
    "MATH 101 C+ 3 232",
  ]);
  assert.equal(zero.skipped, 0);
  // The second heading can't be read, so both land in one semester.
  const missed = await read([
    "First Semester 2023/2024",
    "| CS 101 | Programming | 4 | 0 | F |",
    "Sem II 23-24",
    "| CS 101 | Programming | 4 | 12 | B |",
  ]);
  assert.deepEqual(
    missed.courses.map((c) => [c.grade, c.flag]),
    [
      ["F", "term"],
      ["B", "term"],
    ],
  );
  // Two semesters headed on one line: never guess which a row belongs to.
  const { courses, unresolved } = parseTranscriptText(
    "| First Semester 2023/2024 | Second Semester 2023/2024 |\n| CS 101 | Programming | 4 | 12 | B |",
  );
  assert.deepEqual([courses.length, unresolved], [0, ["CS 101"]]);
});

test("preparatory courses: every code, 0 hours, and a W kept", async () => {
  const { courses, skipped } = await extractTranscript(
    { AI: { run: async () => ({ response: '{"courses":[]}' }) } },
    new File(
      [
        [
          "x ".repeat(80),
          "First Semester 2022/2023",
          "| MATH 001 | Preparatory Math I | 0 | | W |",
          "| ENG 010 | Preparatory English | 0 | 0 | B+ |",
          "| CMP 011 | Computer Fundamentals | 1 | 4 | A+ |",
          "Second Semester 2022/2023",
          "| MATH 001 | Preparatory Math I | 0 | 0 | C |",
        ].join("\n"),
      ],
      "t.txt",
      { type: "text/plain" },
    ),
  );
  assert.deepEqual(
    courses.map((c) => [c.code, c.grade, c.hours, c.term, c.prep]),
    [
      ["MATH 001", "W", 3, "221", true],
      ["ENG 010", "B+", 4, "221", true],
      ["CMP 011", "A+", 1, "221", true],
      ["MATH 001", "C", 3, "222", true],
    ],
  );
  assert.equal(skipped, 0);
});

test("reads exempted and credited courses, and every attempt of a repeated one", () => {
  const { courses, unresolved } = parseTranscriptText(
    [
      "| MATH 111 | Calculus | 3 |  | EQ |",
      "First Semester 2023/2024",
      "| CS 101 | Programming I | 4 | 0 | F |",
      "| ISC 111 | السلوك الأخلاقي | 2 |  | عف |",
      "Second Semester 2023/2024",
      "| CS 101 | Programming I | 4 | 12 | B |",
      "| PHY 105 | Physics | 4 |  | W |",
    ].join("\n"),
  );
  assert.deepEqual(unresolved, []);
  assert.deepEqual(
    courses.map((c) => `${c.code} ${c.grade} ${c.term}`),
    [
      "CS 101 F 231",
      "ISC 111 E 231",
      "CS 101 B 232",
      "PHY 105 W 232",
      "MATH 111 E 231",
    ],
  );
});
