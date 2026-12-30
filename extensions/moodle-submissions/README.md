# Moodle submissions (Chrome extension)

Submit on PSU Moodle and the assignment is marked as submitted in the
SHOUG.TECH calendar, with Moodle's submission time. Moodle's calendar link has
no submission status, so this reads it from the assignment page.

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Press **Load unpacked** and choose this folder.

Keep the folder: Chrome loads the extension from it.

## How it works

- `moodle.js` runs only on Moodle's assignment pages. It reads the status,
  submission time, due date, page names and Moodle user number. It doesn't read
  files, grades or passwords.
- `site.js` runs only on the calendar page and passes those on.
- `docs/javascripts/moodle-sync.js` matches them to an assignment and marks it.
  A time the student typed is kept.

Moodle has to be in English. Nothing leaves the browser except the calendar's
usual save.
