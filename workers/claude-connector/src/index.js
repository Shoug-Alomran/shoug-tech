// SHOUG.TECH connector for Claude: https://mcp.shoug-tech.com/mcp
//
// Sign-in: Claude sends the student to /authorize, which hands over to
// shoug-tech.com/account/claude/ where they are already signed in. When they
// approve, that page posts here and the student returns to Claude. The
// connection's sign-in is stored encrypted by the OAuth library; only the
// token Claude holds can open it.
import OAuthProvider from "@cloudflare/workers-oauth-provider";
import { createMcpHandler } from "agents/mcp/server";
import { SITE } from "./content.js";
import { exchange, uidOf } from "./student.js";
import { buildServer } from "./tools.js";

const PAGE = SITE + "/account/claude/";
const WAIT = 600;

// Student records may only be sent to Claude itself: the Claude apps, or
// Claude Code running on the student's own computer.
export function isClaude(uri) {
  let u;
  try {
    u = new URL(uri);
  } catch {
    return false;
  }
  if (u.username || u.password) return false;
  if (
    u.protocol === "https:" &&
    !u.port &&
    ["claude.ai", "claude.com"].includes(u.hostname)
  )
    return u.pathname === "/api/mcp/auth_callback";
  return (
    u.protocol === "http:" &&
    ["localhost", "127.0.0.1"].includes(u.hostname) &&
    u.pathname === "/callback"
  );
}

const text = (msg, status) =>
  new Response(msg, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
const json = (body, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      "Access-Control-Allow-Origin": SITE,
      Vary: "Origin",
      "Cache-Control": "no-store",
    },
  });

async function connectApi(request, env, action) {
  if (request.headers.get("Origin") !== SITE)
    return json({ error: "forbidden" }, 403);
  if (request.method === "OPTIONS")
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": SITE,
        "Access-Control-Allow-Methods": "POST",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "600",
      },
    });
  if (request.method !== "POST") return json({ error: "method" }, 405);
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 20000) throw 0;
    body = JSON.parse(raw) || {};
  } catch {
    return json({ error: "bad_request" }, 400);
  }
  const oauth = env.OAUTH_PROVIDER;

  if (action === "list" || action === "revoke") {
    const uid = await uidOf(body.idToken);
    if (!uid) return json({ error: "signed_out" }, 401);
    const grants = (await oauth.listUserGrants(uid)).items;
    if (action === "revoke")
      await Promise.all(grants.map((g) => oauth.revokeGrant(g.id, uid)));
    return json({
      connections:
        action === "revoke"
          ? []
          : grants.map((g) => ({ createdAt: g.createdAt * 1000 })),
    });
  }
  if (action !== "info" && action !== "approve")
    return json({ error: "not_found" }, 404);

  const key = "connect:" + body.request;
  const waiting =
    /^[0-9a-f-]{36}$/.test(body.request || "") &&
    (await env.OAUTH_KV.get(key, "json"));
  if (!waiting || !isClaude(waiting.redirectUri))
    return json({ error: "expired" }, 410);
  const local = new URL(waiting.redirectUri).protocol === "http:";
  if (action === "info") return json({ app: local ? "Claude Code" : "Claude" });

  let who;
  try {
    who = await exchange(String(body.refreshToken || ""));
  } catch {
    return json({ error: "signed_out" }, 401);
  }
  if (!who.uid) return json({ error: "signed_out" }, 401);
  await env.OAUTH_KV.delete(key);
  const { redirectTo } = await oauth.completeAuthorization({
    request: waiting,
    userId: who.uid,
    metadata: {},
    scope: ["student"],
    props: { uid: who.uid, refreshToken: body.refreshToken },
  });
  return json({ redirectTo });
}

const site = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/connect/"))
      return connectApi(request, env, url.pathname.slice(9));
    if (url.pathname !== "/authorize") return Response.redirect(PAGE, 302);
    let parsed;
    try {
      parsed = await env.OAUTH_PROVIDER.parseAuthRequest(request);
    } catch {
      return text(
        "This connection request isn't valid. Start again from Claude.",
        400,
      );
    }
    if (!isClaude(parsed.redirectUri))
      return text("Only Claude can connect to SHOUG.TECH.", 403);
    const id = crypto.randomUUID();
    await env.OAUTH_KV.put("connect:" + id, JSON.stringify(parsed), {
      expirationTtl: WAIT,
    });
    return Response.redirect(PAGE + "?request=" + id, 302);
  },
};

const mcp = {
  async fetch(request, env, ctx) {
    const { success } = await env.TOOL_LIMIT.limit({ key: ctx.props.uid });
    if (!success) return text("Too many requests. Wait a minute.", 429);
    return createMcpHandler(() => buildServer(ctx.props))(request, env, ctx);
  },
};

const provider = new OAuthProvider({
  apiRoute: "/mcp",
  apiHandler: mcp,
  defaultHandler: site,
  authorizeEndpoint: "/authorize",
  tokenEndpoint: "/oauth/token",
  clientRegistrationEndpoint: "/oauth/register",
  clientIdMetadataDocumentEnabled: true,
  scopesSupported: ["student"],
  requiredScopes: ["student"],
  resourceMetadata: { resource: "https://mcp.shoug-tech.com/mcp" },
  accessTokenTTL: 3600,
  // A connection nobody uses for 60 days ends by itself.
  refreshTokenTTL: 60 * 86400,
  refreshTokenIdleTTL: 60 * 86400,
});

export default {
  fetch: (request, env, ctx) => provider.fetch(request, env, ctx),
  scheduled: (event, env) => provider.purgeExpiredData(env, { batchSize: 200 }),
};
