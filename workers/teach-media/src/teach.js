// Instructor courses: video uploads and playback.
//
//   POST   /api/teach/session          {idToken} -> sets the playback cookie
//   DELETE /api/teach/session          clears it
//   POST   /api/teach/upload/start     {course, lessonId, name, type, size}
//   PUT    /api/teach/upload/part?key=&uploadId=&part=N   (raw chunk body)
//   POST   /api/teach/upload/complete  {key, uploadId, parts:[{partNumber, etag}]}
//   POST   /api/teach/upload/abort     {key, uploadId}
//   POST   /api/teach/video/delete     {key}
//   GET    /course-media/teach/<course>/<lesson>/<file>
//
// Videos go in the private R2 bucket under teach/<course>/. Every request is
// checked against Firestore with the caller's own Firebase ID token, so the
// database rules decide what each person may read:
//   - instructors/{uid}: active and teaching <course>  -> upload, delete, watch
//   - courseCommerce/ethics.adminUid                    -> everything
//   - an enrolled student                               -> watch only
//     (ethics: an approved courseTransfers/{uid}; other courses:
//      teachEnrollments/{course}__{uid} with active == true)
// Nothing the browser says about its role is trusted.

export const TEACH_COOKIE = "__Host-teach_session";
export const PART_SIZE = 20 * 1024 * 1024; // R2 wants equal parts except the last
export const MAX_VIDEO = 5 * 1024 * 1024 * 1024;
const TYPES = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
};
const ID = /^[A-Za-z0-9_-]{1,64}$/;
const COURSE = /^[a-z0-9-]{2,40}$/;
const KEY =
  /^teach\/([a-z0-9-]{2,40})\/([A-Za-z0-9_-]{1,64})\/[A-Za-z0-9_-]{8,64}\.(mp4|webm|mov)$/;
const CACHE_MS = 60 * 1000;
const cache = new Map();

function headers(extra = {}) {
  return {
    "Cache-Control": "private, no-store, max-age=0",
    Vary: "Cookie, Authorization",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, noarchive",
    "Referrer-Policy": "same-origin",
    ...extra,
  };
}
function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: headers({ "Content-Type": "application/json", ...extra }),
  });
}

export function parseKey(key) {
  const match = KEY.exec(String(key || ""));
  return match ? { course: match[1], lessonId: match[2] } : null;
}
// A lesson's captions, put in the bucket by the administrator. Playback only:
// nothing here can upload one.
const CAPTIONS =
  /^teach\/([a-z0-9-]{2,40})\/([A-Za-z0-9_-]{1,64})\/captions\.vtt$/;
export function parseCaptionKey(key) {
  const match = CAPTIONS.exec(String(key || ""));
  return match ? { course: match[1], lessonId: match[2] } : null;
}

function readCookie(request, name) {
  return request.headers
    .get("Cookie")
    ?.split(";")
    .map((v) => v.trim())
    .find((v) => v.startsWith(name + "="))
    ?.slice(name.length + 1);
}
function tokenOf(request) {
  return (
    request.headers.get("Authorization")?.replace(/^Bearer /, "") ||
    readCookie(request, TEACH_COOKIE)
  );
}

async function sha(text) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(bytes)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Who is calling, and what may they do with <course>?
// Returns { uid, instructor, admin, enrolled } or { status } on failure.
export async function teachAccess(token, course, env, fetcher = fetch) {
  if (!token || token.length > 12000 || /[\s;]/.test(token))
    return { status: 401 };
  const cacheKey = (await sha(token)) + "|" + course;
  const hit = cache.get(cacheKey);
  if (hit && hit.until > Date.now()) return hit.value;

  const identity = await fetcher(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" +
      env.FIREBASE_API_KEY,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://shoug-tech.com/",
      },
      body: JSON.stringify({ idToken: token }),
    },
  );
  if (!identity.ok) return { status: identity.status >= 500 ? 503 : 401 };
  const account = (await identity.json()).users?.[0];
  if (!account?.localId || !account.emailVerified || account.disabled)
    return { status: 401 };
  const uid = account.localId;
  const base = `https://firestore.googleapis.com/v1/projects/${env.FIREBASE_PROJECT}/databases/(default)/documents/`;
  const auth = { headers: { Authorization: "Bearer " + token } };
  const read = async (path) => {
    const response = await fetcher(base + path, auth);
    if (response.status >= 500) throw new Error("firestore");
    return response.ok ? (await response.json()).fields || {} : null;
  };

  const [config, instructor] = await Promise.all([
    read("courseCommerce/ethics?mask.fieldPaths=adminUid"),
    read(
      "instructors/" +
        encodeURIComponent(uid) +
        "?mask.fieldPaths=active&mask.fieldPaths=courses",
    ),
  ]);
  const admin = config?.adminUid?.stringValue === uid;
  const teaches =
    instructor?.active?.booleanValue === true &&
    (instructor.courses?.arrayValue?.values || []).some(
      (v) => v.stringValue === course,
    );
  let enrolled = false;
  if (!admin && !teaches) {
    if (course === "ethics") {
      const order = await read(
        "courseTransfers/" +
          encodeURIComponent(uid) +
          "?mask.fieldPaths=status&mask.fieldPaths=course",
      );
      enrolled =
        order?.status?.stringValue === "approved" &&
        order?.course?.stringValue === "ethics";
    } else {
      const enrollment = await read(
        "teachEnrollments/" +
          encodeURIComponent(course + "__" + uid) +
          "?mask.fieldPaths=active",
      );
      enrolled = enrollment?.active?.booleanValue === true;
    }
  }
  const value = { uid, admin, instructor: teaches, enrolled };
  cache.set(cacheKey, { value, until: Date.now() + CACHE_MS });
  if (cache.size > 500) cache.delete(cache.keys().next().value);
  return value;
}

const canEdit = (a) => a.admin || a.instructor;
const canWatch = (a) => a.admin || a.instructor || a.enrolled;

async function body(request, limit = 8000) {
  const text = await request.text();
  if (text.length > limit) throw new Error("too-large");
  return JSON.parse(text);
}

function randomId() {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function parseRange(value, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  let start, end;
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return null;
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  }
  if (start >= size || start > end) return null;
  return { offset: start, length: end - start + 1 };
}

async function stream(request, env, key) {
  const metadata = await env.VIDEOS.head(key);
  if (!metadata) return json({ error: "Not found" }, 404);
  const rangeHeader = request.headers.get("Range");
  const range = rangeHeader
    ? parseRange(rangeHeader, metadata.size)
    : undefined;
  if (rangeHeader && !range)
    return new Response(null, {
      status: 416,
      headers: headers({ "Content-Range": "bytes */" + metadata.size }),
    });
  const extra = {
    "Content-Type": metadata.httpMetadata?.contentType || "video/mp4",
    "Accept-Ranges": "bytes",
    "Content-Length": String(range?.length ?? metadata.size),
  };
  if (range)
    extra["Content-Range"] =
      `bytes ${range.offset}-${range.offset + range.length - 1}/${metadata.size}`;
  const object =
    request.method === "HEAD"
      ? null
      : await env.VIDEOS.get(key, range ? { range } : {});
  if (request.method !== "HEAD" && !object)
    return json({ error: "Not found" }, 404);
  return new Response(object?.body || null, {
    status: range ? 206 : 200,
    headers: headers(extra),
  });
}

export function isTeachPath(path) {
  return (
    path.startsWith("/api/teach/") || path.startsWith("/course-media/teach/")
  );
}

export async function handleTeach(request, env, path, fetcher = fetch) {
  const url = new URL(request.url);

  // ---- playback -----------------------------------------------------------
  if (path.startsWith("/course-media/teach/")) {
    if (!["GET", "HEAD"].includes(request.method))
      return json({ error: "Method not allowed" }, 405);
    const key = path.slice("/course-media/".length);
    const parsed = parseKey(key) || parseCaptionKey(key);
    if (!parsed) return json({ error: "Not found" }, 404);
    const access = await teachAccess(
      tokenOf(request),
      parsed.course,
      env,
      fetcher,
    );
    if (access.status)
      return json({ error: "Sign in required" }, access.status);
    if (!canWatch(access)) return json({ error: "Enrollment required" }, 403);
    return stream(request, env, key);
  }

  // ---- API: same-origin only ------------------------------------------------
  if (request.headers.get("Origin") !== url.origin)
    return json({ error: "Invalid origin" }, 403);

  if (path === "/api/teach/session") {
    if (request.method === "DELETE")
      return json({ cleared: true }, 200, {
        "Set-Cookie":
          TEACH_COOKIE +
          "=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0",
      });
    if (request.method !== "POST")
      return json({ error: "Method not allowed" }, 405);
    let input;
    try {
      input = await body(request, 16000);
    } catch {
      return json({ error: "Invalid request" }, 400);
    }
    const { idToken, course } = input || {};
    if (typeof idToken !== "string" || /[\s;]/.test(idToken))
      return json({ error: "Invalid token" }, 400);
    if (!COURSE.test(course || ""))
      return json({ error: "Invalid course" }, 400);
    const access = await teachAccess(idToken, course, env, fetcher);
    if (access.status)
      return json({ error: "Unable to verify" }, access.status);
    return json(
      {
        watch: canWatch(access),
        edit: canEdit(access),
        admin: access.admin,
        instructor: access.instructor,
        enrolled: access.enrolled,
      },
      200,
      {
        "Set-Cookie":
          TEACH_COOKIE +
          "=" +
          idToken +
          "; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=3600",
      },
    );
  }

  const token = request.headers.get("Authorization")?.replace(/^Bearer /, "");
  if (!token) return json({ error: "Sign in required" }, 401);

  const guard = async (course) => {
    const access = await teachAccess(token, course, env, fetcher);
    if (access.status)
      return json({ error: "Sign in required" }, access.status);
    if (!canEdit(access))
      return json({ error: "Only this course's instructors can do that" }, 403);
    return null;
  };

  try {
    if (path === "/api/teach/upload/start" && request.method === "POST") {
      const { course, lessonId, type, size } = await body(request);
      if (!COURSE.test(course || "") || !ID.test(lessonId || ""))
        return json({ error: "Invalid lesson" }, 400);
      const ext = TYPES[type];
      if (!ext) return json({ error: "Upload an MP4, WebM or MOV video" }, 415);
      if (!Number.isSafeInteger(size) || size <= 0 || size > MAX_VIDEO)
        return json({ error: "Videos can be up to 5 GB" }, 413);
      const denied = await guard(course);
      if (denied) return denied;
      const key = `teach/${course}/${lessonId}/${randomId()}.${ext}`;
      const upload = await env.VIDEOS.createMultipartUpload(key, {
        httpMetadata: { contentType: type },
      });
      return json({ key, uploadId: upload.uploadId, partSize: PART_SIZE });
    }

    if (path === "/api/teach/upload/part" && request.method === "PUT") {
      const key = url.searchParams.get("key");
      const uploadId = url.searchParams.get("uploadId") || "";
      const part = Number(url.searchParams.get("part"));
      const parsed = parseKey(key);
      if (
        !parsed ||
        !uploadId ||
        !Number.isInteger(part) ||
        part < 1 ||
        part > 10000
      )
        return json({ error: "Invalid part" }, 400);
      const length = Number(request.headers.get("Content-Length"));
      if (!request.body || !(length > 0) || length > PART_SIZE)
        return json({ error: "Invalid part size" }, 400);
      const denied = await guard(parsed.course);
      if (denied) return denied;
      const upload = env.VIDEOS.resumeMultipartUpload(key, uploadId);
      const done = await upload.uploadPart(part, request.body);
      return json({ partNumber: done.partNumber, etag: done.etag });
    }

    if (path === "/api/teach/upload/complete" && request.method === "POST") {
      const { key, uploadId, parts } = await body(request, 600000);
      const parsed = parseKey(key);
      if (
        !parsed ||
        typeof uploadId !== "string" ||
        !Array.isArray(parts) ||
        !parts.length ||
        parts.length > 10000 ||
        parts.some(
          (p) =>
            !Number.isInteger(p?.partNumber) || typeof p?.etag !== "string",
        )
      )
        return json({ error: "Invalid upload" }, 400);
      const denied = await guard(parsed.course);
      if (denied) return denied;
      const upload = env.VIDEOS.resumeMultipartUpload(key, uploadId);
      const object = await upload.complete(
        parts
          .map((p) => ({ partNumber: p.partNumber, etag: p.etag }))
          .sort((a, b) => a.partNumber - b.partNumber),
      );
      return json({ key, size: object.size });
    }

    if (path === "/api/teach/upload/abort" && request.method === "POST") {
      const { key, uploadId } = await body(request);
      const parsed = parseKey(key);
      if (!parsed || typeof uploadId !== "string")
        return json({ error: "Invalid upload" }, 400);
      const denied = await guard(parsed.course);
      if (denied) return denied;
      await env.VIDEOS.resumeMultipartUpload(key, uploadId).abort();
      return json({ aborted: true });
    }

    if (path === "/api/teach/video/delete" && request.method === "POST") {
      const { key } = await body(request);
      const parsed = parseKey(key);
      if (!parsed) return json({ error: "Invalid video" }, 400);
      const denied = await guard(parsed.course);
      if (denied) return denied;
      await env.VIDEOS.delete(key);
      return json({ deleted: true });
    }
  } catch (error) {
    if (error instanceof SyntaxError || error.message === "too-large")
      return json({ error: "Invalid request" }, 400);
    return json({ error: "Upload service is temporarily unavailable" }, 503);
  }
  return json({ error: "Not found" }, 404);
}
