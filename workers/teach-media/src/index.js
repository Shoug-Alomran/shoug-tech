// Instructor course videos: uploads to private R2 and access-checked playback.
// A separate Worker from course-access so it deploys without the private
// Ethics assets. See ./teach.js for the routes and access rules.
import { handleTeach, isTeachPath } from "./teach.js";

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "private, no-store, max-age=0",
    },
  });
}

export async function handle(request, env, fetcher = fetch) {
  const url = new URL(request.url);
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    return json({ error: "Invalid path" }, 400);
  }
  if (
    path.includes("\\") ||
    path.split("/").some((p) => p === ".." || p === ".")
  )
    return json({ error: "Invalid path" }, 400);
  if (!isTeachPath(path)) return json({ error: "Not found" }, 404);
  try {
    return await handleTeach(request, env, path, fetcher);
  } catch {
    return json({ error: "Course videos are temporarily unavailable" }, 503);
  }
}

export default {
  fetch(request, env) {
    return handle(request, env);
  },
};
