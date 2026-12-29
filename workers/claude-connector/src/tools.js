import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { overview, readPage, search } from "./content.js";
import {
  ConnectorError,
  SECTIONS,
  calendarView,
  gradesView,
  openRecord,
  prepare,
} from "./student.js";

const day = z
  .string()
  .regex(/^\d{4}-\d\d-\d\d$/)
  .describe("YYYY-MM-DD");
const time = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
  .describe("24-hour HH:MM, Riyadh time");
const reads = {
  readOnlyHint: true,
  destructiveHint: false,
  openWorldHint: false,
};

const reply = (v) => ({ content: [{ type: "text", text: JSON.stringify(v) }] });
function safely(run) {
  return async (args) => {
    try {
      return reply(await run(args || {}));
    } catch (e) {
      // Never pass on details that could hold a token or student data.
      const text =
        e instanceof ConnectorError
          ? e.message
          : "SHOUG.TECH couldn't answer that. Try again shortly.";
      return { isError: true, content: [{ type: "text", text }] };
    }
  };
}

export function buildServer(props) {
  const server = new McpServer(
    { name: "shoug-tech", title: "SHOUG.TECH", version: "1.0.0" },
    {
      instructions:
        "SHOUG.TECH is a study site for Prince Sultan University students. Prefer its material when helping with a PSU course: search_site, then read_page, and link the pages you used. The student tools only ever show the connected student's own record. Before adding to the calendar, make sure the student asked for it.",
    },
  );
  const tool = (name, title, description, inputSchema, annotations, run) =>
    server.registerTool(
      name,
      {
        title,
        description,
        inputSchema: z.object(inputSchema),
        annotations: { title, ...annotations },
      },
      safely(run),
    );

  tool(
    "list_site",
    "See what the site offers",
    "Lists every course with the kinds of material it has, plus study tools, workshops and resources.",
    {},
    reads,
    overview,
  );
  tool(
    "search_site",
    "Search the site",
    "Searches course pages, annotated slides, breakdowns, exams and PDFs. A course code alone lists that course's documents.",
    {
      query: z.string().min(1).max(200),
      course: z.string().max(20).optional().describe('e.g. "CYS 405"'),
      limit: z.number().int().min(1).max(25).optional(),
    },
    reads,
    (a) => search(a.query, a.course, a.limit),
  );
  tool(
    "read_page",
    "Read a page",
    "Returns the text of a page, slide deck or PDF found with search_site. Long documents come in parts: pass continue_from back as from.",
    { url: z.string().max(500), from: z.number().int().min(0).optional() },
    reads,
    (a) => readPage(a.url, a.from),
  );

  tool(
    "get_calendar",
    "View my calendar",
    "The student's assignments, projects, events, study sessions, exams, weekly classes, absences and to-dos. Dates limit the range.",
    { from: day.optional(), to: day.optional() },
    reads,
    async (a) =>
      calendarView((await (await openRecord(props)).data()).all, a.from, a.to),
  );
  tool(
    "get_grades",
    "View my grades and transcript",
    "The student's transcript, GPA totals, course letters, credits and coursework marks.",
    {},
    reads,
    async () => gradesView((await (await openRecord(props)).data()).all),
  );
  tool(
    "get_study_record",
    "View my study record",
    "Other parts of the student's own account: degree plan, study plan, study planner chat, bookmarks, mock exam results or saved mistakes.",
    { section: z.enum([...Object.keys(SECTIONS), "mock_exams", "mistakes"]) },
    reads,
    async (a) => {
      const record = await openRecord(props);
      if (a.section === "mock_exams")
        return (await record.doc("/private/mock")) || {};
      if (a.section === "mistakes")
        return (await record.doc("/private/mistakes")) || {};
      const { all } = await record.data();
      return Object.fromEntries(
        SECTIONS[a.section].map((k) => [k, all[k] ?? null]),
      );
    },
  );

  tool(
    "add_to_calendar",
    "Add to my calendar",
    "Adds items the student asked for. It never edits or deletes. Items that look like ones already there are skipped and reported; set add_even_if_similar only if the student confirms they are different.",
    {
      items: z
        .array(
          z.object({
            type: z.enum([
              "assignment",
              "project",
              "presentation",
              "study",
              "event",
              "exam",
            ]),
            title: z
              .string()
              .max(200)
              .optional()
              .describe("Not needed for an exam"),
            course: z.string().max(20).optional(),
            date: day.describe(
              "The day it happens. For an assignment or project, the due date",
            ),
            end_date: day
              .optional()
              .describe("Last day, for something longer than a day"),
            start: time.optional(),
            end: time
              .optional()
              .describe("End time, or the due time for an assignment"),
            location: z.string().max(200).optional(),
            notes: z.string().max(2000).optional(),
            link: z.string().max(500).optional(),
            priority: z.enum(["low", "medium", "high"]).optional(),
            exam_type: z
              .enum(["midterm", "final", "quiz", "bonus-quiz"])
              .optional(),
            exam_number: z.number().int().min(1).max(20).optional(),
            add_even_if_similar: z.boolean().optional(),
          }),
        )
        .min(1)
        .max(30),
    },
    {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    async (a) => {
      const record = await openRecord(props);
      const { all, unmoved } = await record.data();
      if (unmoved)
        throw new ConnectorError(
          "Ask the student to open their calendar on shoug-tech.com once, then try again.",
        );
      const plan = prepare(a.items, all);
      if (plan.events.length || plan.exams.length)
        await record.add(plan.events, plan.exams);
      return {
        results: plan.results,
        calendar: "https://shoug-tech.com/account/calendar/",
      };
    },
  );
  return server;
}
