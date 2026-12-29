# SHOUG.TECH connector for Claude

Lets a student connect their own Claude to their own SHOUG.TECH account.
Address: `https://mcp.shoug-tech.com/mcp`. Student page: `/account/claude/`.

## What Claude can use

| Tool                                    | Access                                                                       |
| --------------------------------------- | ---------------------------------------------------------------------------- |
| `list_site`, `search_site`, `read_page` | The site's search index: courses, slides, breakdowns, exams, PDFs, resources |
| `get_calendar`                          | Events, exams, classes, absences, to-dos                                     |
| `get_grades`                            | Transcript, GPA, course letters, coursework marks                            |
| `get_study_record`                      | Degree and study plans, planner chat, bookmarks, mock exams, mistakes        |
| `add_to_calendar`                       | Adds only. Skips likely duplicates                                           |

Left out: the paid ETHCS303 course, practice-quiz answers (the search index has
neither), saved Moodle links (they hold a token), and anything about other
students.

## How students are kept apart

- There is no admin key here. Every Firestore request uses the connected
  student's own sign-in, so the owner-only rules in `firebase/firestore.rules`
  refuse other records even if this code has a bug.
- No tool takes a student ID. It comes from the approved connection.
- The sign-in is stored encrypted by `@cloudflare/workers-oauth-provider`; only
  the token Claude holds can open it.
- Only Claude's callback addresses are accepted (`isClaude` in `src/index.js`).

## Test

```bash
npm install
npx wrangler deploy --dry-run --outdir .wrangler/test
npm test
```

Google sign-in, Firestore and the site index are stand-ins in the tests.

## Deploy

`npm run deploy`. Pushing to main only updates the student page, not this Worker.
