// Reads the text layer of a PSU transcript (Arabic or English) without AI.
// A course row always carries a code, hours and usually a grade, and
// points = hours x grade value, so each row can be checked by arithmetic.

export const POINTS = {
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
};
const GRADES = /^(A\+|A|B\+|B|C\+|C|D\+|D|F|DN|W|NP|NF|E)$/;
// Grades a transcript prints for courses still running (Arabic ت = not yet recorded).
// EduGate prints * for courses running this term.
/** Preparatory-year courses: MATH 001, ENG 010, CMP 012. */
export const PREP = /\s?0\d\d[A-Z]?$/;
/** Grades that leave a course to be taken again. */
export const MISSED = /^(F|DN|W|NF)$/;
const PENDING = /^(|\*|IP|I|IC|INC|NR|ت|ﺕ|ﺗ|ﺘ|ﺖ|-|—|–)$/;

/** Arabic-Indic and Persian digits become 0-9, with their decimal mark. */
export function foldDigits(value) {
  return String(value ?? "")
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/(\d)٫(?=\d)/g, "$1.")
    .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "");
}

// Saudi transcripts can print the grade in Arabic letters.
const ARABIC_GRADES = {
  أ: "A",
  ا: "A",
  ب: "B",
  ج: "C",
  د: "D",
  ه: "F",
  هـ: "F",
  ح: "DN",
  ع: "W",
  ند: "NP",
  هد: "NF",
  عف: "E",
  م: "IP",
  ل: "IC",
};
/** Marks that say outright a course has no grade yet, in any semester. */
const INCOMPLETE = /^(IP|I|IC|INC|م|ل)$/;

export function gradeOf(raw) {
  let g = String(raw || "")
    .normalize("NFKC")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
  // "B+*" and "#C": a repeated-course mark beside the grade.
  if (g.length > 1) g = g.replace(/^[*#^]+|[*#^]+$/g, "") || g;
  const arabic = g.replace(/\+/g, "");
  if (Object.hasOwn(ARABIC_GRADES, arabic))
    g = ARABIC_GRADES[arabic] + (g.includes("+") ? "+" : "");
  g = g.replace(/^\+(A|B|C|D)$/, "$1+");
  // Exempted, or credited from a course taken elsewhere: done, with no points.
  if (
    /^(EX|EXM|EXEMPT(ED)?|EQ|EQV|EQUIVALENT|TR|CR|معفى|معفي|معادل|معادلة)$/.test(
      g,
    )
  )
    g = "E";
  // Withdrawn passing or failing, and failed for absence.
  if (/^(WP|WD)$/.test(g)) g = "W";
  if (/^(WF|FA|FN)$/.test(g)) g = "F";
  if (GRADES.test(g)) return { grade: g, pending: false };
  if (PENDING.test(g)) return { grade: "", pending: true };
  return null;
}

// Semester names, also as right-to-left PDFs print them: letters backwards.
const SUMMER = /summer|صيف|فيص/;
const SECOND = /second|2nd|spring|الثاني|يناثلا|(?:semester|term)\s*2\b/;
const FIRST =
  /first|1st|fall|autumn|ال[أا]ول|لو[أا]لا|ول[أا]ا|ول[أا]لا|(?:semester|term)\s*1\b/;

// PSU term codes are YY1 (First Semester, from August), YY2 (Second) and YY3
// (Summer), named by the year the academic year starts: 2024/2025 gives 241,
// 242 and 243. Transcripts print 20241 or the semester name.
export function termCode(raw) {
  const text = foldDigits(raw).normalize("NFKC").trim().toLowerCase();
  let m = text.match(/^(?:20)?(\d{2})([123])$/);
  if (m) return m[1] + m[2];
  m = text.match(/\b20(\d{2})([123])\b/);
  if (m) return m[1] + m[2];
  // "202301", and the vision model's usual misreading of 20231 as "202231".
  m = text.match(/^20(\d{2})0([123])$/) || text.match(/^202(2\d)([123])$/);
  if (m) return m[1] + m[2];
  const n = SUMMER.test(text)
    ? "3"
    : SECOND.test(text)
      ? "2"
      : FIRST.test(text)
        ? "1"
        : "";
  if (!n) return "";
  let start;
  const range = text.match(/\b20(\d{2})\s*[/\-–]\s*(?:20)?(\d{2})\b/);
  if (range) {
    // Right-to-left text can print 2025/2024; the year starts at the earlier.
    start = Math.min(Number(range[1]), Number(range[2]));
  } else {
    const year = text.match(/\b20(\d{2})\b/);
    if (!year) return "";
    // "Summer 2025" or "Spring 2025" on its own names the calendar year,
    // which belongs to the academic year before it (2024/2025).
    start = Number(year[1]) - (n === "3" || /spring/.test(text) ? 1 : 0);
  }
  return String(start).padStart(2, "0") + n;
}

const CODE = /(?<![A-Z])([A-Z]{2,6})\s*-?\s*(\d{3}[A-Z]?)(?![\dA-Z])/g;
const CODE_RTL = /(?<!\d)(\d{3})\s*-?\s*([A-Z]{2,6})(?![A-Z])/g;
function findCodes(text) {
  const forward = [...text.matchAll(CODE)].map((m) => ({
    code: `${m[1]} ${m[2]}`,
    raw: m[0],
  }));
  if (forward.length) return forward;
  return [...text.matchAll(CODE_RTL)].map((m) => ({
    code: `${m[2]} ${m[1]}`,
    raw: m[0],
  }));
}

const isNumber = (text) => /^\d{1,3}(?:\.\d{1,2})?$/.test(text);

// Right-to-left PDFs often store Arabic backwards: words then start with ة or
// end with "لا" (the article ال reversed).
function arabicIsReversed(text, fallback = false) {
  const words = text.normalize("NFKC").match(/[\u0621-\u064a]{3,}/g) || [];
  let score = 0;
  words.forEach((w) => {
    if (/^[ةى]/.test(w) || /لا$/.test(w)) score++;
    if (/^ال/.test(w) || /ة$/.test(w)) score--;
  });
  return score ? score > 0 : fallback;
}

function cleanTitle(raw, reversed) {
  let title = raw;
  // Reverse before NFKC, while ligatures such as لا are still one character.
  if (
    arabicIsReversed(raw, reversed) &&
    /[\u0600-\u06ff\ufb50-\ufeff]/.test(title)
  )
    title = Array.from(title)
      .reverse()
      .join("")
      .replace(/[A-Za-z0-9]+/g, (run) => Array.from(run).reverse().join(""));
  return title
    .normalize("NFKC")
    .replace(/ی/g, "ي")
    .replace(/\s+/g, " ")
    .replace(/^[\s\-–:]+|[\s\-–:]+$/g, "");
}

// Picks hours and points for a row. The pair that satisfies points = hours x
// grade value wins, the one printed nearest the grade first, so a number in
// the title ("Calculus 2") is not taken for the hours.
function hoursAndPoints(numbers, grade) {
  const near = [...numbers].sort((a, b) => a.gap - b.gap);
  const isHours = (n) =>
    Number.isInteger(n.value) && n.value >= 1 && n.value <= 12;
  const value = POINTS[grade];
  if (value) {
    let best = null;
    near.forEach((h) => {
      if (!isHours(h)) return;
      near.forEach((p) => {
        if (p === h || Math.abs(h.value * value - p.value) > 0.01) return;
        const gap = h.gap + p.gap;
        if (!best || gap < best.gap)
          best = { hours: h.value, points: p.value, gap };
      });
    });
    if (best) return { hours: best.hours, points: best.points };
    // Two or more numbers that don't agree: not safe to guess.
    if (near.length > 1) return null;
  }
  const hours = near.find(isHours);
  return hours ? { hours: hours.value, points: null } : null;
}

// The one letter that turns some hours in the row into some points in it. Equal
// numbers are skipped: they may be attempted and earned hours, not a D.
function gradeFromPoints(values) {
  const found = new Set();
  values.forEach((hours, i) => {
    if (!Number.isInteger(hours) || hours < 1 || hours > 12) return;
    values.forEach((points, j) => {
      if (i === j || points <= hours) return;
      Object.keys(POINTS).forEach((g) => {
        if (POINTS[g] > 1 && Math.abs(hours * POINTS[g] - points) < 0.01)
          found.add(g);
      });
    });
  });
  return found.size === 1 ? [...found][0] : "";
}

function readRow(line, found, reversed) {
  const table = line.includes("|");
  let parts;
  if (table) {
    // "CS | 101 |": subject and number in separate columns.
    const joined = line.replace(found.raw, " ");
    parts = joined.split("|").map((p) => p.trim());
  } else parts = line.replace(found.raw, " ").trim().split(/\s+/);
  // "4 C" or "+D 6": points and grade sharing one cell.
  parts = parts.filter(Boolean).flatMap((p) => {
    const bits = p.split(/\s+/);
    const known = (b) => isNumber(b) || (gradeOf(b) && !gradeOf(b).pending);
    return bits.length > 1 && bits.every(known) ? bits : [p];
  });

  let gradeAt = -1;
  let grade = null;
  // A real letter grade beats a dash or other "not graded yet" mark. In loose
  // text the grade sits at one end of the row, never inside the title.
  const ends = [parts.length - 1, 0];
  const order = table ? parts.map((_, i) => parts.length - 1 - i) : ends;
  for (const wantPending of [false, true]) {
    for (const i of order) {
      const g = parts[i] && gradeOf(parts[i]);
      if (g && g.pending === wantPending) {
        grade = g;
        gradeAt = i;
        break;
      }
    }
    if (grade) break;
  }
  const numbers = [];
  parts.forEach((p, i) => {
    if (isNumber(p))
      numbers.push({
        value: Number(p),
        gap: gradeAt < 0 ? parts.length - i : Math.abs(i - gradeAt),
      });
  });
  // A retaken row can carry an extra W or F mark beside its grade: the grade
  // is the one the hours and points agree with.
  if (table && grade && !grade.pending) {
    const agreeing = parts
      .map((p) => gradeOf(p))
      .find((g) => {
        const found = g && !g.pending && hoursAndPoints(numbers, g.grade);
        return found && found.points;
      });
    if (agreeing && agreeing.grade !== grade.grade) {
      grade = agreeing;
      gradeAt = parts.findIndex(
        (p) => (gradeOf(p) || {}).grade === grade.grade,
      );
    }
  }
  if (!grade || grade.pending) {
    // No grade found, but hours and points give it away.
    const derived = gradeFromPoints(numbers.map((n) => n.value));
    if (derived) grade = { grade: derived, pending: false };
  }
  if (!grade) {
    // A table row with only its hours is a course not graded yet.
    if (!table || numbers.length !== 1) return null;
    grade = { grade: "", pending: true };
  }
  let amounts = hoursAndPoints(numbers, grade.grade);
  // A W, an F or a preparatory course can be printed with 0 hours;
  // normalizeTranscript fills them in.
  const noHours = MISSED.test(grade.grade) || PREP.test(found.code);
  if (!amounts && noHours && numbers.every((n) => !n.value))
    if (table || numbers.length) amounts = { hours: 0, points: null };
  if (!amounts) return null;
  const words = parts.filter((p, i) => i !== gradeAt && !isNumber(p));
  const title = table
    ? words.find((p) => /\p{L}{2}/u.test(p)) || ""
    : words.join(" ");
  return {
    code: found.code,
    title: cleanTitle(title, reversed),
    hours: amounts.hours,
    points: amounts.points,
    grade: grade.grade,
    incomplete:
      grade.pending && gradeAt > -1 && INCOMPLETE.test(parts[gradeAt].trim()),
  };
}

// The last cumulative row with a believable GPA: earned hours, points, GPA.
const CUMULATIVE =
  /cumulative|overall|تراكمي|يمكارت|يمكرات|يمكارات|مكرات|يكمارت/i;
function readSummary(line) {
  const n = (line.match(/\d+(?:\.\d+)?/g) || []).map(Number);
  // Registered, earned, passed, points, GPA; mirrored in reversed text.
  for (const row of [n, [...n].reverse()]) {
    if (row.length < 4) return null;
    const gpa = row[row.length - 1];
    const points = row[row.length - 2];
    const earned = row[1];
    if (
      gpa > 0 &&
      gpa <= 4 &&
      earned >= 1 &&
      row.slice(0, -2).some((h) => Math.abs(points / h - gpa) < 0.02)
    )
      return { cumulativeGpa: gpa, earnedHours: earned, totalPoints: points };
  }
  return null;
}

// Puts each row back on one line: a table cell can wrap ("MATH\n001"), and
// some PDFs print every cell of a row on a line of its own.
function joinRows(text) {
  const lines = [];
  text.split(/\r?\n/).forEach((line) => {
    const last = lines[lines.length - 1];
    const open = last && /^\s*\|/.test(last) && !/\|\s*$/.test(last);
    if (open && line.trim() && !/^\s*(\||#)/.test(line))
      lines[lines.length - 1] = `${last} ${line.trim()}`;
    else lines.push(line);
  });
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const only = lines[i].normalize("NFKC").trim();
    const codes = findCodes(only);
    let row = null;
    if (codes.length === 1 && codes[0].raw.trim() === only) {
      const cells = [only];
      for (let j = i + 1; j < lines.length && j <= i + 8; j++) {
        const cell = lines[j].trim();
        if (!cell) continue;
        if (/[|#]/.test(cell) || findCodes(cell.normalize("NFKC")).length)
          break;
        cells.push(cell);
        if (gradeOf(cell)) {
          row = `| ${cells.join(" | ")} |`;
          i = j;
          break;
        }
      }
    }
    if (!/\d/.test(only) && !only.includes("|") && CUMULATIVE.test(only)) {
      const cells = [only];
      while (/^\s*(\d+(\.\d+)?)?\s*$/.test(lines[i + 1] ?? "x")) {
        i++;
        if (lines[i].trim()) cells.push(lines[i].trim());
      }
      row = cells.join(" ");
    }
    out.push(row || lines[i]);
  }
  return out;
}

/**
 * Returns { courses, summary, unresolved }: the rows it is sure of, and the
 * codes of lines that look like a course but could not be settled.
 */
export function parseTranscriptText(raw) {
  const reversed = arabicIsReversed(String(raw || ""));
  const courses = [];
  const unresolved = [];
  let summary = {};
  // Credited courses can be listed before the first semester heading.
  const credited = [];
  let term = "";
  let previous = "";
  const lines = joinRows(foldDigits(raw));
  // Semesters printed side by side can both run over a page break, leaving
  // rows with no heading. When every semester box ends in a cumulative row,
  // the boxes still open at the break continue in order.
  const plainLines = lines.map((line) => line.normalize("NFKC"));
  const boxed =
    plainLines.filter((l) => CUMULATIVE.test(l) && /\d/.test(l)).length >=
    plainLines.filter((l) => !findCodes(l).length && termCode(l)).length;
  let open = [];
  lines.forEach((line) => {
    const plain = line.normalize("NFKC");
    if (!/[\p{L}\d]/u.test(plain)) return;
    if (/^#+ Page \d+\s*$/.test(plain)) {
      if (boxed && open.length > 1) term = open[0];
      return;
    }
    const codes = findCodes(
      plain.replace(/([A-Z]{2,6})\s*\|\s*(?=\d{3}\s*\|)/g, "$1 "),
    );
    if (codes.length) {
      previous = "";
      const source = line.replace(/([A-Z]{2,6})\s*\|\s*(?=\d{3}\s*\|)/g, "$1 ");
      const row =
        codes.length === 1 ? readRow(source, codes[0], reversed) : null;
      if (row && term) courses.push({ ...row, term });
      else if (row && row.grade === "E") credited.push(row);
      else codes.forEach((c) => unresolved.push(c.code));
      return;
    }
    if (CUMULATIVE.test(plain)) {
      summary = readSummary(plain) || summary;
      if (/\d/.test(plain)) {
        open = open.filter((t) => t !== term);
        if (boxed && open.length) term = open[0];
      }
      previous = "";
      return;
    }
    // The semester name and its year can be printed on separate lines.
    // Two semesters headed on one line: their rows can't be told apart here.
    const named = new Set(plain.split("|").map(termCode).filter(Boolean));
    if (named.size > 1) {
      term = previous = "";
      return;
    }
    const own = termCode(plain);
    const found = own || (previous && termCode(`${previous} ${plain}`));
    if (found) {
      term = found;
      if (!open.includes(found)) open.push(found);
    }
    previous = found ? "" : plain;
  });
  // Only the newest semester can still be running. A blank grade in an older
  // one was misread, so it must not pass for a course in progress.
  const oldest = courses.reduce((t, c) => (!t || c.term < t ? c.term : t), "");
  credited.forEach((row) => {
    if (oldest) courses.push({ ...row, term: oldest });
    else unresolved.push(row.code);
  });
  const newest = courses.reduce((t, c) => (c.term > t ? c.term : t), "");
  const sure = [];
  courses.forEach(({ incomplete, ...c }) => {
    if (c.grade || c.term === newest || incomplete) sure.push(c);
    else unresolved.push(c.code);
  });
  return { courses: sure, summary, unresolved };
}
