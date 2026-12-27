#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const https = require("https");
const tls = require("tls");
const { execFileSync } = require("child_process");

const SOURCE_URL = "https://psu.edu.sa/en/academiccalendar";
const OUTPUT = path.join(
  __dirname,
  "..",
  "docs",
  "javascripts",
  "psu-academic-calendar.js",
);
const MONTHS = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

function decodeEntities(value) {
  return String(value || "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function stripHtml(html) {
  return decodeEntities(html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "\n")
    .replace(/[ \t\r\f\v]+/g, " ")
    .replace(/\n\s+/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function slug(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseDateParts(value) {
  const matches = String(value || "").matchAll(
    /(\d{1,2})(?:\s*-\s*(\d{1,2}))?\s+([A-Za-z]+)\s+(\d{4})/g,
  );
  let match = null;
  for (const candidate of matches) {
    if (MONTHS[candidate[3].toLowerCase()]) match = candidate;
  }
  if (!match) return null;
  const month = MONTHS[match[3].toLowerCase()];
  const startDay = match[1].padStart(2, "0");
  const endDay = (match[2] || match[1]).padStart(2, "0");
  return {
    start: `${match[4]}-${month}-${startDay}`,
    end: `${match[4]}-${month}-${endDay}`,
  };
}

function termLabel(type, year) {
  if (type === "Summer") return `Summer ${year}`;
  return `${type} Semester ${year}`;
}

function addEvent(events, id, title, date, endDate) {
  if (!date || events.some((event) => event.id === id)) return;
  const event = { id, title, date, kind: "academic" };
  if (endDate && endDate !== date) event.endDate = endDate;
  events.push(event);
}

function dayBefore(date) {
  if (!date) return "";
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() - 1);
  return value.toISOString().slice(0, 10);
}

function rowCells(rowHtml) {
  const cells = [];
  const cellRegex = /<td\b[^>]*>([\s\S]*?)<\/td>/gi;
  let match;
  while ((match = cellRegex.exec(rowHtml))) cells.push(stripHtml(match[1]));
  return cells;
}

function findRow(rows, phrase) {
  const regex = new RegExp(phrase, "i");
  return rows.find((row) => regex.test(row.event));
}

// Headings look like "Semester 262 - Second Semester 1448 AH - 2026 / 2027 CE".
// The term code's last digit gives the semester; the page's own wording is
// sometimes wrong for old terms.
const SEMESTERS = { 1: "First", 2: "Second", 3: "Summer" };
const FIRST_TERM = "253"; // older terms are not used on the site

/**
 * Returns the calendar events plus each term's registration dates, keyed by
 * Edugate term ("20262"). PSU publishes no date for registration opening.
 */
function extractCalendar(html) {
  const events = [];
  const registration = {};
  const headingRegex =
    /<h4[^>]*>\s*\(?(?:Semester\s+)?(\d{2}[123])\)?\s*-[^<]*?(\d{4})\s*CE\s*<\/h4>/gi;
  const headings = [];
  let match;
  while ((match = headingRegex.exec(html))) {
    headings.push({
      index: match.index,
      type: SEMESTERS[match[1].slice(-1)],
      year: match[2],
      term: match[1],
    });
  }

  headings.forEach((heading, index) => {
    if (heading.term < FIRST_TERM) return;
    const next = headings[index + 1] ? headings[index + 1].index : html.length;
    const section = html.slice(heading.index, next);
    const rows = [];
    const rowRegex = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
    let rowMatch;
    while ((rowMatch = rowRegex.exec(section))) {
      const cells = rowCells(rowMatch[0]);
      if (cells.length >= 3)
        rows.push({
          date: parseDateParts(cells[1]),
          event: cells.slice(2).join(" "),
        });
    }
    const base = `psu-${heading.term}`;
    const classesBegin = findRow(rows, "Classes begin");
    const eventYear =
      classesBegin && classesBegin.date
        ? classesBegin.date.start.slice(0, 4)
        : heading.year;
    const label = termLabel(heading.type, eventYear);

    addEvent(
      events,
      `${base}-classes-begin`,
      `PSU Classes Begin - ${label}`,
      classesBegin && classesBegin.date && classesBegin.date.start,
    );

    const addEnds = findRow(rows, "Last day to add courses");
    const dropEnds = findRow(rows, "Last day to drop .*without a notation");
    // Both deadlines are at 1:00 PM Riyadh time.
    if (addEnds && addEnds.date)
      registration[`20${heading.term}`] = {
        addEnds: `${addEnds.date.start}T13:00:00+03:00`,
        ...(dropEnds && dropEnds.date
          ? { dropEnds: `${dropEnds.date.start}T13:00:00+03:00` }
          : {}),
      };

    const classesEnd = findRow(rows, "Last Day of Classes");
    addEvent(
      events,
      `${base}-classes-end`,
      `PSU Last Day of Classes - ${label}`,
      classesEnd && classesEnd.date && classesEnd.date.start,
    );

    const finalsStart = findRow(
      rows,
      "^\\W*(?:Undergraduate )?Final examinations begin",
    );
    const finalsEnd = findRow(rows, "Final examinations end");
    addEvent(
      events,
      `${base}-finals`,
      `PSU Final Exams - ${label}`,
      finalsStart && finalsStart.date && finalsStart.date.start,
      finalsEnd && finalsEnd.date && finalsEnd.date.start,
    );

    const nationalDay = findRow(rows, "Saudi National Day Holiday");
    addEvent(
      events,
      `${base}-national-day`,
      "PSU Saudi National Day Holiday",
      nationalDay && nationalDay.date && nationalDay.date.start,
      nationalDay && nationalDay.date && nationalDay.date.end,
    );

    const fitrStart = findRow(rows, "Eid al-Fitr holiday begins");
    const fitrResume = findRow(rows, "Classes resume after the Eid al-Fitr");
    addEvent(
      events,
      `${base}-eid-fitr`,
      "PSU Eidul-Fitr Holiday",
      fitrStart && fitrStart.date && fitrStart.date.start,
      dayBefore(fitrResume && fitrResume.date && fitrResume.date.start),
    );
    addEvent(
      events,
      `${base}-classes-resume-fitr`,
      "PSU Classes Resume after Eidul-Fitr",
      fitrResume && fitrResume.date && fitrResume.date.start,
    );

    const adhaStart = findRow(rows, "Eid al-Adha holiday begins");
    const adhaResume = findRow(rows, "Classes resume after the Eid al-Adha");
    addEvent(
      events,
      `${base}-eid-adha`,
      "PSU Eidul-Adha Holiday",
      adhaStart && adhaStart.date && adhaStart.date.start,
      dayBefore(adhaResume && adhaResume.date && adhaResume.date.start),
    );
    addEvent(
      events,
      `${base}-classes-resume-adha`,
      "PSU Classes Resume after Eidul-Adha",
      adhaResume && adhaResume.date && adhaResume.date.start,
    );
  });

  events.sort(
    (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id),
  );
  return { events, registration };
}

function render(events, registration) {
  const latestTerm = events.reduce((latest, event) => {
    const term = (event.id.match(/^psu-(\d+)/) || [])[1] || "";
    return term > latest ? term : latest;
  }, "");
  const hash = crypto
    .createHash("sha256")
    .update(JSON.stringify(events))
    .digest("hex")
    .slice(0, 10);
  const version = latestTerm ? `term-${latestTerm}-${hash}` : hash;
  return `(function(){
  "use strict";
  window.SHOUG_PSU_ACADEMIC_CALENDAR=${JSON.stringify(
    {
      sourceUrl: SOURCE_URL,
      version,
      registration,
      events,
    },
    null,
    2,
  )};
})();
`;
}

async function main() {
  const { events, registration } = extractCalendar(await fetchCalendarHtml());
  if (events.length < 6)
    throw new Error(
      `Only found ${events.length} PSU calendar events; refusing to overwrite.`,
    );
  fs.writeFileSync(OUTPUT, render(events, registration));
  console.log(
    `Wrote ${events.length} PSU calendar events to ${path.relative(process.cwd(), OUTPUT)}`,
  );
}

// psu.edu.sa sends only its own certificate, not the RapidSSL intermediate
// that links it to DigiCert's root. Browsers and Windows fetch the missing
// link themselves; Node and Linux curl (GitHub Actions) refuse the connection.
// Trusting the bundled public intermediate keeps full verification on.
// The intermediate expires 2027-11-02; refresh scripts/certs/ before then.
const PSU_INTERMEDIATE = path.join(
  __dirname,
  "certs",
  "rapidssl-tls-rsa-ca-g1.pem",
);

function getWithPsuChain(url) {
  const ca = [
    ...tls.rootCertificates,
    fs.readFileSync(PSU_INTERMEDIATE, "utf8"),
  ];
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      { ca, headers: { "user-agent": "shoug-tech-calendar-sync/1.0" } },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          return reject(
            new Error(`PSU calendar request failed: ${res.statusCode}`),
          );
        }
        res.setEncoding("utf8");
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => resolve(body));
      },
    );
    req.setTimeout(30000, () => req.destroy(new Error("timed out")));
    req.on("error", reject);
  });
}

async function fetchCalendarHtml() {
  try {
    return await getWithPsuChain(SOURCE_URL);
  } catch (error) {
    console.warn(
      `Node request failed (${error.code || error.message}); retrying with curl.`,
    );
    return execFileSync("curl", ["-fsSL", SOURCE_URL], {
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
