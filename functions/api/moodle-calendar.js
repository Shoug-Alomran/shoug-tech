// POST /api/moodle-calendar  { url }  ->  the student's Moodle calendar (.ics)
//
// Moodle doesn't let other sites read its calendar export from the browser, so
// the calendar page (docs/javascripts/moodle-sync.js) asks for it here. The
// link holds a private token: it is never logged, stored or cached, and the
// request is rebuilt from its two checked parts, so this can only ever reach
// PSU's Moodle calendar export.
const EXPORT_URL = "https://lms.psu.edu.sa/calendar/export_execute.php";
// The site's public web key, the same one firebase-auth.js sends to browsers.
const FIREBASE_API_KEY = "AIzaSyDUklr3u8laDZH2jhHVAO3BPE12GaPpOmI";
const MAX_BYTES = 2 * 1024 * 1024;

const HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};
function fail(status, error) {
  return Response.json({ error }, { status, headers: HEADERS });
}

export function exportUrl(value) {
  let url;
  try {
    url = new URL(String(value || ""));
  } catch {
    return null;
  }
  const userid = url.searchParams.get("userid") || "";
  const token = url.searchParams.get("authtoken") || "";
  if (
    url.protocol !== "https:" ||
    url.host !== "lms.psu.edu.sa" ||
    url.pathname !== "/calendar/export_execute.php" ||
    !/^\d{1,12}$/.test(userid) ||
    !/^[0-9a-f]{40,128}$/i.test(token)
  )
    return null;
  return `${EXPORT_URL}?userid=${userid}&authtoken=${token}&preset_what=all&preset_time=recentupcoming`;
}

// Signed-in students only, so this isn't an open relay to PSU's server.
async function signedIn(request, fetcher) {
  const token = (request.headers.get("Authorization") || "").replace(
    /^Bearer /,
    "",
  );
  if (!token || token.length > 12000) return 401;
  const res = await fetcher(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" +
      FIREBASE_API_KEY,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://shoug-tech.com/",
      },
      body: JSON.stringify({ idToken: token }),
    },
  );
  if (!res.ok) return res.status >= 500 ? 503 : 401;
  const account = (await res.json()).users?.[0];
  return account?.localId && !account.disabled ? 200 : 401;
}

export async function handle(request, fetcher = fetch) {
  let body;
  try {
    const text = await request.text();
    if (text.length > 2000) return fail(400, "bad_link");
    body = JSON.parse(text);
  } catch {
    return fail(400, "bad_link");
  }
  const target = exportUrl(body?.url);
  if (!target) return fail(400, "bad_link");
  try {
    const auth = await signedIn(request, fetcher);
    if (auth !== 200) return fail(auth, auth === 401 ? "signed_out" : "busy");
  } catch {
    return fail(503, "busy");
  }
  try {
    const res = await fetcher(target, {
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
    });
    if (res.status >= 500) return fail(502, "moodle_down");
    // A wrong or expired token gets an error page or a redirect to log in.
    if (
      res.status !== 200 ||
      !(res.headers.get("content-type") || "").includes("text/calendar")
    )
      return fail(422, "link_rejected");
    if (Number(res.headers.get("content-length")) > MAX_BYTES)
      return fail(502, "moodle_down");
    const ics = await res.text();
    if (ics.length > MAX_BYTES || !ics.startsWith("BEGIN:VCALENDAR"))
      return fail(502, "moodle_down");
    return new Response(ics, {
      headers: { ...HEADERS, "Content-Type": "text/calendar; charset=utf-8" },
    });
  } catch {
    return fail(502, "moodle_down");
  }
}

export const onRequestPost = ({ request }) => handle(request);
