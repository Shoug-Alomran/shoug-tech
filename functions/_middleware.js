// Runs in front of the static files on Cloudflare Pages.
//
// 1. Pages redirects /page.html to /page and /dir/index.html to /dir/. The site's
//    canonical URLs and sitemap use .html for inner pages, so .html requests are
//    served directly instead of redirecting.
// 2. Old URLs from git history (workers/indexing/src/manifest.json) and meta-refresh
//    pages (generated at deploy by scripts/build_meta_redirects.py) get real 301s,
//    which search engines and AI fetchers follow.
// 3. PDFs that have a viewer page get a Link canonical header pointing at it.
// 4. Every HTML page gets the site analytics script (docs/javascripts/
//    site-analytics.js) and the admin header tab (admin-nav.js), so the
//    ~3,900 static pages need no edits. Admin pages get no analytics.
import manifest from "../workers/indexing/src/manifest.json";
import moved from "../.pages-build/meta-redirects.json";

// The CSP is deliberately narrow: pages rely on inline scripts and several
// CDNs, so it doesn't restrict script sources. It does block plugins, <base>
// hijacking, mixed content and framing by other sites (clickjacking).
// Other shoug-tech.com subdomains may still embed pages.
const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Content-Security-Policy":
    "object-src 'none'; base-uri 'self'; frame-ancestors 'self' https://*.shoug-tech.com; upgrade-insecure-requests",
  // geolocation and fullscreen stay available to the site itself: an SE371
  // JavaScript example uses geolocation and the PDF viewers go fullscreen.
  "Permissions-Policy":
    "camera=(), microphone=(), payment=(), usb=(), serial=(), bluetooth=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=(), geolocation=(self), fullscreen=(self)",
};

const ANALYTICS_TAG =
  '<script defer src="/javascripts/site-analytics.js?v=1"></script>';
// Theme: follow the device until the visitor picks one (docs/javascripts/
// site-theme.js explains the two storage keys). THEME_BOOT runs first in
// <head>, before any page script reads "shoug-theme". The first visit after
// this shipped ("shoug-theme-v2") resets saved themes once, because older
// scripts saved the theme on page load even when nobody had chosen one.
const THEME_BOOT = `<script>(function(){try{var s=localStorage,k="shoug-theme",a="shoug-theme-auto",v="shoug-theme-v2",m=window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark",saved=s.getItem(k),auto=s.getItem(a);if(!s.getItem(v)){s.setItem(v,"1");saved=null;}if(!saved||saved===auto){s.setItem(k,m);s.setItem(a,m);}else if(auto!==null){s.removeItem(a);}}catch(e){}})();</script>`;
const THEME_TAG =
  '<script defer src="/javascripts/site-theme.js?v=1"></script>';
// "Mark as complete" on study documents opened on their own ("Open in new
// tab"); it exits at once inside a wrapper's iframe or on a full site page.
const STANDALONE_PROGRESS_TAG =
  '<script defer src="/javascripts/standalone-progress.js?v=2"></script>';
// The study toolbar (docs/javascripts/study-bar.js): keeps Ask a friend, notes,
// bookmark and "Mark as complete" off the material, and loads the friends
// feature, which the Worker's copy of firebase-auth.js doesn't.
const STUDY_BAR_TAG =
  '<script defer src="/javascripts/study-bar.js?v=2"></script>';
// iPad: no "Home" in the header, which has no room for it (the logo links home).
// Here because the live docs/styles/site-shell.css, which has the same rule, is
// an old copy served by the course-access Worker. iPads call themselves Macs, but
// no Mac has a touchscreen; a CSS test would also match touchscreen laptops.
const IPAD_HOME = `<script>if(/iPad/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1))document.documentElement.setAttribute("data-ipad","")</script><style>[data-ipad] .shoug-header-nav a[href="/"],[data-ipad] .topbar .apptabs a[href="/"]{display:none!important}</style>`;
// Header room on landscape iPads and small laptops. Signing in adds the avatar
// (and "Admin" for the administrator); site-shell.css lets the logo shrink, so
// its text slid under "Academics". The logo now keeps its width, and GitHub and
// LinkedIn (also in the footer) leave the header below 1280px, as they already
// do below 1100px. Here for the same reason as IPAD_HOME.
const HEADER_FIT = `<style>@media(min-width:1101px){header.shoug-site-header .shoug-header-logo{flex-shrink:0}}@media(min-width:1101px) and (max-width:1279px){header.shoug-site-header .shoug-header-actions :is(a[href*="github.com"],a[href*="linkedin.com"]){display:none!important}}</style>`;
// Arabic for the notes in Annotated Slides (docs/javascripts/annotated-arabic.js).
// It exits at once on the pages around the decks.
const NOTES_ARABIC_TAG =
  '<script defer src="/javascripts/annotated-arabic.js?v=1"></script>';
// The administrator's "Admin" header tab (docs/javascripts/admin-nav.js).
const ADMIN_NAV_TAG =
  '<script defer src="/javascripts/admin-nav.js?v=1"></script>';
// Hover tips for newcomers (docs/javascripts/site-tips.js). Added here because
// the course-access Worker serves its own copy of mobile-navigation.js.
const TIPS_TAG = '<script defer src="/javascripts/site-tips.js?v=1"></script>';
// × and "Clear all" on the avatar menu's notifications (docs/javascripts/
// notifications.js): the Worker's copy of firebase-auth.js lacks them.
const NOTIFICATIONS_TAG =
  '<script defer src="/javascripts/notifications.js?v=1"></script>';
// Uploaded profile photos in the header, comments and friends widget
// (docs/javascripts/avatar-photos.js): the Worker's firebase-auth.js lacks them.
const AVATAR_PHOTOS_TAG =
  '<script defer src="/javascripts/avatar-photos.js?v=1"></script>';

// Microsoft Clarity (heatmaps and session replay). About 2,900 pages carry the
// snippet in their own <head>; the generated study pages (annotated slides,
// exams, breakdowns...) never did. Pages without it get it here, except where
// replay is deliberately off: admin, account, payment and paid-course pages.
// Masking for account and community pages is configured in Clarity itself.
const CLARITY_TAG = `<script type="text/javascript">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","xub0eqmvs9");</script>`;
const NO_CLARITY =
  /^\/(?:admin|account|checkout|course-access|course-media|instructor|learn)(?:\/|$)|^\/academics\/humanities\/ethcs303(?:\/|$)/;

// The picture shown when a link is shared (WhatsApp, iMessage, X...). Every page
// gets the wide banner: pages naming the square logo are corrected, pages naming
// nothing get it, and pages with their own picture (video thumbnails) keep it.
// Pages served by the course-access Worker don't pass through here.
const BANNER = "https://shoug-tech.com/assets/og-banner.png";
const SHARE_IMAGE =
  'meta[property="og:image"], meta[name="og:image"], meta[name="twitter:image"]';

function withSiteScripts(response, path) {
  const type = response.headers.get("content-type") || "";
  if (!response.ok || !type.includes("text/html")) return response;
  const tags =
    THEME_TAG +
    IPAD_HOME +
    HEADER_FIT +
    NOTIFICATIONS_TAG +
    AVATAR_PHOTOS_TAG +
    (path.startsWith("/academics/")
      ? STUDY_BAR_TAG + STANDALONE_PROGRESS_TAG
      : "") +
    (path.includes("/annotated-slides/") ? NOTES_ARABIC_TAG : "") +
    (path.startsWith("/admin")
      ? ADMIN_NAV_TAG
      : ANALYTICS_TAG + ADMIN_NAV_TAG + TIPS_TAG);
  const wantClarity = !NO_CLARITY.test(path);
  let hasClarity = false;
  let shareImage = "";
  let hasCard = false;
  return new HTMLRewriter()
    .on("head script", {
      text(chunk) {
        if (chunk.text.includes("clarity.ms/tag")) hasClarity = true;
      },
    })
    .on(SHARE_IMAGE, {
      element(meta) {
        let image = meta.getAttribute("content") || "";
        if (!image || /\/logo\.png$/.test(image)) {
          image = BANNER;
          meta.setAttribute("content", image);
        }
        if (meta.getAttribute("name") !== "twitter:image") shareImage = image;
      },
    })
    .on('meta[name="twitter:card"]', {
      element(meta) {
        hasCard = true;
        meta.setAttribute("content", "summary_large_image");
      },
    })
    .on("head", {
      element(head) {
        head.prepend(THEME_BOOT, { html: true });
        head.append(tags, { html: true });
        // Decided at </head>, once everything in the head has been seen.
        head.onEndTag((end) => {
          let missing = "";
          if (!shareImage)
            missing += `<meta property="og:image" content="${BANNER}">`;
          // With its size given, the first share shows the picture at once.
          if (!shareImage || shareImage === BANNER)
            missing +=
              '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">';
          if (!hasCard)
            missing +=
              '<meta name="twitter:card" content="summary_large_image">';
          if (wantClarity && !hasClarity) missing += CLARITY_TAG;
          if (missing) end.before(missing, { html: true });
        });
      },
    })
    .transform(response);
}

// Old links may omit the trailing slash or name index.html directly.
function lookup(table, path) {
  return (
    table[path] ?? table[path + "/"] ?? table[path.replace(/index\.html$/, "")]
  );
}

export async function onRequest({ request, next, env }) {
  if (!["GET", "HEAD"].includes(request.method)) return next();
  const url = new URL(request.url);
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    return next();
  }

  const target = lookup(manifest.redirects, path) ?? lookup(moved, path);
  if (target) {
    const destination = new URL(target, url.origin);
    if (!destination.search) destination.search = url.search;
    return Response.redirect(destination.href, 301);
  }

  let response;
  if (path.endsWith(".html") && !path.endsWith("/index.html")) {
    const clean = new URL(url);
    clean.pathname = url.pathname.slice(0, -".html".length);
    const asset = await env.ASSETS.fetch(new Request(clean, request));
    if (asset.status === 200) response = asset;
  }
  if (!response) response = await next();
  response = new Response(response.body, response);
  if (response.ok && manifest.canonicals[path]) {
    response.headers.set(
      "Link",
      `<${manifest.canonicals[path]}>; rel="canonical"`,
    );
  }
  for (const [name, value] of Object.entries(HEADERS)) {
    if (!response.headers.has(name)) response.headers.set(name, value);
  }
  // Mobile app content feed (scripts/build_app_content.py): readable from any
  // origin, and cached briefly so a deploy reaches the app within minutes.
  if (path === "/app-content.json" && response.ok) {
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Cache-Control", "public, max-age=300");
  }
  return request.method === "GET" ? withSiteScripts(response, path) : response;
}
