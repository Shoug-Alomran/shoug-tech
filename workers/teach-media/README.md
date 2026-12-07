# Instructor course videos

A separate Worker from course-access. Instructors upload lesson videos from `/instructor/`; students watch them at
`/learn/?c=<course>`. Videos go to the same private R2 bucket under
`teach/<course>/<lesson>/`, uploaded in 20 MiB parts (up to 5 GB) through
`/api/teach/upload/*`, and are served at `/course-media/teach/...` with byte
ranges. Every request is checked with the caller's own Firebase token against
Firestore: an active `instructors/{uid}` teaching the course (upload, delete,
watch), the admin UID, or an enrolled student (watch: an approved Ethics order
for `ethics`, `teachEnrollments/{course}__{uid}` otherwise). Results are cached
for 60 seconds per token.

Setup: merge the "Instructor portal" block of `firebase/firestore.rules` into
production rules, deploy this Worker (`npx wrangler deploy --config
workers/teach-media/wrangler.jsonc`; it has no assets, so it is safe to deploy
from any machine), then create courses, terms and invitations at
`/admin/instructors/`.
