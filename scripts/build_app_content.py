#!/usr/bin/env python3
"""Write docs/app-content.json, the content feed for the companion mobile app.

    python3 scripts/build_app_content.py           # write docs/app-content.json
    python3 scripts/build_app_content.py --check   # build and validate only, write nothing

The site has no separate content store: the pages in docs/ are the source. This
script reads the same hand-written pages visitors see and turns their cards into
JSON, so adding a workshop, project, resource, role or course the normal way
(editing the page) updates the app on the next deploy. Nothing here repeats any
content.

Where each section comes from (see APP_CONTENT.md for the full map):

    home        docs/index.html                 hero h1 and subtitle, .stat-card, .work-card, .bio-text
    workshops   docs/workshops/index.html       a.dossier-card (+ each workshop page's JSON-LD startDate)
    work        docs/work/projects/index.html   article.project-record
    resources   docs/resources/index.html       a.card inside each <details> section
    about       docs/about/index.html           .role-line, .statement, .role-col, .roles-previous
    academics   docs/academics/index.html       a.track-card, then each department page's a.course-row
    tools       docs/academics/index.html       .planner-banner and .hero-cta links

Arabic comes only from the page's own data-ar-text (or data-ar) attributes. When
an element has none, "ar" is null: nothing is translated here.

The build fails, listing every problem, if a required field is missing, an id
repeats, or a URL is not absolute, so a broken file never ships.
"""

from __future__ import annotations

import html as html_lib
import json
import re
import sys
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = DOCS / "app-content.json"
SITE = "https://shoug-tech.com"
VERSION = 1

# Site-wide share images: not a picture of any one item, so they map to null.
GENERIC_IMAGES = {"/logo.png", "/assets/og-banner.png"}

VOID = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}
SKIP_TEXT = {"script", "style", "svg", "template", "noscript"}


# --------------------------------------------------------------------------
# A tiny DOM: enough to find cards by tag/class and read their text.
# --------------------------------------------------------------------------
class Node:
    __slots__ = ("tag", "attrs", "children", "parent")

    def __init__(self, tag, attrs=None, parent=None):
        self.tag = tag
        self.attrs = dict(attrs or {})
        self.children = []
        self.parent = parent

    def classes(self):
        return (self.attrs.get("class") or "").split()

    def has_class(self, name):
        return name in self.classes()

    def iter(self):
        for child in self.children:
            if isinstance(child, Node):
                yield child
                yield from child.iter()

    def find_all(self, tag=None, cls=None, **attrs):
        out = []
        for node in self.iter():
            if tag and node.tag != tag:
                continue
            if cls and not node.has_class(cls):
                continue
            if any(node.attrs.get(k.replace("_", "-")) != v for k, v in attrs.items()):
                continue
            out.append(node)
        return out

    def find(self, tag=None, cls=None, **attrs):
        found = self.find_all(tag, cls, **attrs)
        return found[0] if found else None

    def text(self):
        parts = []

        def walk(node):
            for child in node.children:
                if isinstance(child, str):
                    parts.append(child)
                elif child.tag not in SKIP_TEXT:
                    if child.tag == "br":
                        parts.append(" ")
                    walk(child)

        walk(self)
        return clean("".join(parts))


class TreeBuilder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root")
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        node = Node(tag, [(k, v if v is not None else "") for k, v in attrs], self.cur)
        self.cur.children.append(node)
        if tag not in VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        node = Node(tag, [(k, v if v is not None else "") for k, v in attrs], self.cur)
        self.cur.children.append(node)

    def handle_endtag(self, tag):
        node = self.cur
        while node is not self.root and node.tag != tag:
            node = node.parent
        if node is not self.root:
            self.cur = node.parent

    def handle_data(self, data):
        self.cur.children.append(data)


_cache: dict[Path, tuple[Node, str]] = {}


def page(rel: str) -> tuple[Node, str]:
    path = DOCS / rel
    if path not in _cache:
        if not path.is_file():
            raise SystemExit(f"build_app_content: source page missing: docs/{rel}")
        html = path.read_text(encoding="utf-8")
        builder = TreeBuilder()
        builder.feed(html)
        _cache[path] = (builder.root, html)
    return _cache[path]


# --------------------------------------------------------------------------
# Helpers
# --------------------------------------------------------------------------
def clean(s: str | None) -> str:
    return re.sub(r"\s+", " ", (s or "").replace("\xa0", " ")).strip()


def ar_of(node: Node | None) -> str | None:
    if node is None:
        return None
    value = clean(node.attrs.get("data-ar-text") or node.attrs.get("data-ar"))
    return value or None


def L(node: Node | None, strip_prefix: str | None = None) -> dict | None:
    """Localized text from an element: its text, and its own Arabic attribute."""
    if node is None:
        return None
    en, ar = node.text(), ar_of(node)
    if strip_prefix:
        en = en.removeprefix(strip_prefix).strip()
        ar = ar.removeprefix(strip_prefix).strip() if ar else ar
    return {"en": en, "ar": ar}


def L_join(nodes: list[Node], sep: str = " · ") -> dict:
    """Join several elements; Arabic only if every one of them has Arabic."""
    en = sep.join(n.text() for n in nodes)
    ars = [ar_of(n) for n in nodes]
    return {"en": en, "ar": sep.join(ars) if ars and all(ars) else None}


def absolute(href: str | None, base: str = "/") -> str | None:
    if not href:
        return None
    url = urljoin(SITE + base, href.strip())
    return url if urlparse(url).scheme in ("http", "https") else None


def slugify(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def last_segment(url: str) -> str:
    path = urlparse(url).path.rstrip("/")
    return path.rsplit("/", 1)[-1] if path else ""


def page_for_url(url: str) -> str | None:
    """docs/-relative path of the page an on-site URL points to, if it exists."""
    parsed = urlparse(url)
    if f"{parsed.scheme}://{parsed.netloc}" != SITE:
        return None
    rel = parsed.path.lstrip("/")
    if rel == "" or rel.endswith("/"):
        rel += "index.html"
    return rel if (DOCS / rel).is_file() else None


def meta_content(html: str, key: str) -> str | None:
    for tag in re.findall(r"<meta\b[^>]*>", html, re.I | re.S):
        if re.search(rf'(?:name|property)\s*=\s*["\']{re.escape(key)}["\']', tag, re.I):
            m = re.search(r'content\s*=\s*"([^"]*)"', tag, re.S) or re.search(
                r"content\s*=\s*'([^']*)'", tag, re.S
            )
            if m:
                return clean(html_lib.unescape(m.group(1)))
    return None


def page_image(rel: str) -> str | None:
    _, html = page(rel)
    img = meta_content(html, "og:image")
    if not img:
        return None
    url = absolute(img)
    return None if urlparse(url).path in GENERIC_IMAGES else url


def page_date(rel: str) -> str | None:
    """ISO date from the page's JSON-LD (startDate, then datePublished)."""
    _, html = page(rel)
    for key in ("startDate", "datePublished"):
        m = re.search(rf'"{key}"\s*:\s*"(\d{{4}}-\d{{2}}-\d{{2}})', html)
        if m:
            return m.group(1)
    return None


def item(id, title, description, url, image=None, date=None, tags=None, **extra):
    out = {
        "id": id,
        "title": title,
        "description": description,
        "url": url,
        "image": image,
        "date": date,
        "tags": tags or [],
    }
    out.update(extra)
    return out


# --------------------------------------------------------------------------
# Sections
# --------------------------------------------------------------------------
def build_home() -> dict:
    root, _ = page("index.html")
    hero = root.find("section", "hero")
    content = hero.find(cls="hero-content") if hero else None
    stats = []
    for card in root.find_all(cls="stat-card"):
        num, label = card.find(cls="stat-num"), card.find(cls="stat-label")
        lab = L(label)
        stats.append({
            "id": slugify(lab["en"]) if lab else "",
            "value": (clean(num.attrs.get("data-val")) or num.text()) if num else "",
            "label": lab,
        })
    featured = []
    for card in root.find_all("a", "work-card"):
        url = absolute(card.attrs.get("href"))
        img = card.find("img", "work-card-preview")
        tag = card.find(cls="tag")
        featured.append(item(
            id=slugify(urlparse(url).netloc.split(".")[0] if urlparse(url).netloc != "shoug-tech.com" else last_segment(url)),
            title=L(card.find("h3")),
            description=None,
            url=url,
            image=absolute(img.attrs.get("src")) if img else None,
            tags=[tag.text()] if tag else [],
            category=L(tag),
        ))
    return {
        "tagline": L(content.find("h1") if content else None),
        "disciplines": L(content.find("p") if content else None, strip_prefix="//"),
        "stats": stats,
        "featured": featured,
    }


def build_workshops() -> list:
    root, _ = page("workshops/index.html")
    out = []
    for card in root.find_all("a", "dossier-card"):
        url = absolute(card.attrs.get("href"))
        rel = page_for_url(url)
        out.append(item(
            id=last_segment(url),
            title=L(card.find(cls="card-title")),
            description=L(card.find(cls="card-desc")),
            url=url,
            image=page_image(rel) if rel else None,
            date=page_date(rel) if rel else None,
            tags=[t.text() for t in card.find_all(cls="topic-tag")],
            kind=L(card.find(cls="type-tag")),
        ))
    return out


def project_images() -> dict[str, str]:
    """Preview images, by the href they illustrate (home Featured Work cards)
    and by project code (assets/project-previews/<code>-*.webp)."""
    by_key: dict[str, str] = {}
    root, _ = page("index.html")
    for card in root.find_all("a", "work-card"):
        img = card.find("img", "work-card-preview")
        if img:
            by_key[absolute(card.attrs.get("href")).rstrip("/")] = absolute(img.attrs.get("src"))
    for f in sorted((DOCS / "assets" / "project-previews").glob("*.*")):
        code = f.name.split("-", 1)[0].lower()
        if re.fullmatch(r"[a-z]+\d+", code):
            by_key.setdefault(f"code:{code}", f"{SITE}/assets/project-previews/{f.name}")
    return by_key


def build_work() -> list:
    root, _ = page("work/projects/index.html")
    images = project_images()
    out = []
    for rec in root.find_all("article", "project-record"):
        pid = (rec.attrs.get("id") or "").removeprefix("project-")
        heading = rec.find(cls="project-heading")
        links = []
        for a in rec.find_all("a", "project-action"):
            links.append({"label": L(a), "url": absolute(a.attrs.get("href"), "/work/projects/")})
        image = next((images[l["url"].rstrip("/")] for l in links if l["url"] and l["url"].rstrip("/") in images), None)
        code = heading.find(cls="row-code") if heading else None
        category = heading.find(cls="project-category") if heading else None
        out.append(item(
            id=pid,
            title=L(heading.find("h2") if heading else None),
            description=L(rec.find(cls="project-summary")),
            url=f"{SITE}/work/projects/#{rec.attrs.get('id')}",
            image=image or images.get(f"code:{pid}"),
            tags=[c.text() for c in rec.find_all(cls="project-chip")],
            code=code.text() if code else None,
            category=rec.attrs.get("data-category"),
            categoryLabel=L(category) if category else None,
            links=links,
        ))
    return out


def build_resources() -> list:
    root, _ = page("resources/index.html")
    out = []
    for section in root.find_all("details"):
        name = section.find(cls="section-name")
        sec = {"id": section.attrs.get("id"), "title": L(name)}
        for card in section.find_all("a", "card"):
            cid = card.find(cls="card-id")
            tags = card.find(cls="card-tags")
            out.append(item(
                id=slugify(cid.text()) if cid else "",
                title=L(card.find("h3")),
                description=L(card.find("p")),
                url=absolute(card.attrs.get("href"), "/resources/"),
                tags=[t.text() for t in tags.find_all("span")] if tags else [],
                section=sec,
            ))
    return out


def build_about() -> dict:
    home, _ = page("index.html")
    root, _ = page("about/index.html")
    roles = []
    for col in root.find_all(cls="role-col"):
        title = L(col.find(cls="role-title"))
        roles.append({
            "id": slugify(title["en"]) if title else "",
            "title": title,
            "org": L(col.find(cls="role-org")),
            "detail": L(col.find(cls="role-desc")),
        })
    previous = root.find(cls="roles-previous")
    return {
        "summary": L(home.find(cls="bio-text")),
        "statement": L(root.find(cls="statement")),
        "headlines": [L(n, strip_prefix="//") for n in root.find_all(cls="role-line")],
        "roles": roles,
        "previous": L(previous) if previous else None,
        "url": f"{SITE}/about/",
    }


def build_academics() -> dict:
    root, _ = page("academics/index.html")
    departments, warnings = [], []
    for card in root.find_all("a", "track-card"):
        url = absolute(card.attrs.get("href"))
        slug = last_segment(url)
        rel = page_for_url(url)
        courses = []
        if rel:
            dept, _ = page(rel)
            for row in dept.find_all("a", "course-row"):
                curl = absolute(row.attrs.get("href"), urlparse(url).path)
                name = row.find(cls="course-name")
                span = name.find("span") if name else None
                code = row.find(cls="course-code")
                status = row.find(cls="status-tag")
                courses.append({
                    "slug": last_segment(curl),
                    "code": code.text() if code else "",
                    "title": L(span or name),
                    "url": curl,
                    "status": status.text().lower().replace(" ", "-") if status else None,
                })
        count = card.find(cls="card-count")
        if count and count.text().isdigit() and int(count.text()) != len(courses):
            warnings.append(f"{slug}: hub card says {int(count.text())} courses, department page lists {len(courses)}")
        departments.append({
            "slug": slug,
            "title": L(card.find(cls="card-title")),
            "topics": L_join(card.find_all(cls="tag-item")),
            "url": url,
            "courses": courses,
        })
    for w in warnings:
        print(f"build_app_content: warning: {w}", file=sys.stderr)
    return {"url": f"{SITE}/academics/", "departments": departments}


def build_tools() -> list:
    root, _ = page("academics/index.html")
    hero = root.find("section", "hero")
    out = []
    banner = hero.find("a", "planner-banner") if hero else None
    if banner:
        url = absolute(banner.attrs.get("href"))
        spans = [c for c in banner.children if isinstance(c, Node) and c.tag == "span"]
        body = next((s for s in spans if s.find("strong")), None)
        desc = next((c for c in body.children if isinstance(c, Node) and c.tag == "span"), None) if body else None
        out.append(item(
            id=last_segment(url),
            title=L(body.find("strong") if body else None),
            description=L(desc),
            url=url,
        ))
    cta = hero.find(cls="hero-cta") if hero else None
    for a in cta.find_all("a") if cta else []:
        url = absolute(a.attrs.get("href"))
        rel = page_for_url(url)
        desc = meta_content(page(rel)[1], "description") if rel else None
        out.append(item(
            id=last_segment(url),
            title=L(a),
            description={"en": desc, "ar": None} if desc else None,
            url=url,
        ))
    return out


# --------------------------------------------------------------------------
# Validation
# --------------------------------------------------------------------------
def validate(data: dict) -> list[str]:
    problems: list[str] = []

    def need_L(value, where, optional=False):
        if value is None:
            if not optional:
                problems.append(f"{where}: missing")
            return
        if not isinstance(value, dict) or not isinstance(value.get("en"), str) or not value["en"].strip():
            problems.append(f"{where}: English text is empty")
        elif value.get("ar") is not None and not str(value["ar"]).strip():
            problems.append(f"{where}: Arabic is an empty string (use null)")

    def need_url(value, where, optional=False):
        if value is None and optional:
            return
        if not isinstance(value, str) or urlparse(value).scheme not in ("http", "https") or not urlparse(value).netloc:
            problems.append(f"{where}: not an absolute URL ({value!r})")

    def need_items(items, name, minimum=1):
        if len(items) < minimum:
            problems.append(f"{name}: no entries found (has the page's markup changed?)")
        seen = set()
        for i, it in enumerate(items):
            where = f"{name}[{it.get('id') or i}]"
            if not it.get("id") or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", it["id"]):
                problems.append(f"{where}: id missing or not a slug ({it.get('id')!r})")
            elif it["id"] in seen:
                problems.append(f"{where}: duplicate id")
            seen.add(it.get("id"))
            need_L(it.get("title"), f"{where}.title")
            need_L(it.get("description"), f"{where}.description", optional=True)
            need_url(it.get("url"), f"{where}.url")
            need_url(it.get("image"), f"{where}.image", optional=True)
            if it.get("date") is not None and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", it["date"]):
                problems.append(f"{where}.date: not an ISO date ({it['date']!r})")
            if not all(isinstance(t, str) and t for t in it.get("tags", [])):
                problems.append(f"{where}.tags: empty tag")

    home = data["home"]
    need_L(home["tagline"], "home.tagline")
    need_L(home["disciplines"], "home.disciplines")
    if not home["stats"]:
        problems.append("home.stats: no .stat-card found")
    for s in home["stats"]:
        if not s["id"] or not s["value"]:
            problems.append(f"home.stats[{s['id']}]: id or value missing")
        need_L(s["label"], f"home.stats[{s['id']}].label")
    need_items(home["featured"], "home.featured")

    need_items(data["workshops"], "workshops")
    need_items(data["work"], "work")
    need_items(data["resources"], "resources")
    need_items(data["tools"], "tools")

    about = data["about"]
    need_L(about["summary"], "about.summary")
    if not about["roles"]:
        problems.append("about.roles: no .role-col found")
    for r in about["roles"]:
        if not r["id"]:
            problems.append("about.roles: role without a title")
        for key in ("title", "org", "detail"):
            need_L(r[key], f"about.roles[{r['id']}].{key}")

    depts = data["academics"]["departments"]
    if not depts:
        problems.append("academics.departments: no .track-card found")
    seen = set()
    for d in depts:
        where = f"academics.departments[{d['slug']}]"
        if not d["slug"] or d["slug"] in seen:
            problems.append(f"{where}: slug missing or duplicate")
        seen.add(d["slug"])
        need_L(d["title"], f"{where}.title")
        need_L(d["topics"], f"{where}.topics")
        if not d["courses"]:
            problems.append(f"{where}: no course rows found on the department page")
        cseen = set()
        for c in d["courses"]:
            cw = f"{where}.courses[{c['slug']}]"
            if not c["slug"] or c["slug"] in cseen:
                problems.append(f"{cw}: slug missing or duplicate")
            cseen.add(c["slug"])
            if not c["code"]:
                problems.append(f"{cw}: code missing")
            need_L(c["title"], f"{cw}.title")
            need_url(c["url"], f"{cw}.url")
    return problems


def build() -> dict:
    return {
        "version": VERSION,
        "generatedAt": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "home": build_home(),
        "workshops": build_workshops(),
        "work": build_work(),
        "resources": build_resources(),
        "about": build_about(),
        "academics": build_academics(),
        "tools": build_tools(),
    }


def main() -> int:
    data = build()
    problems = validate(data)
    if problems:
        print("build_app_content: app-content.json NOT written. Fix these in the source pages:", file=sys.stderr)
        for p in problems:
            print(f"  - {p}", file=sys.stderr)
        return 1
    counts = (
        f"{len(data['workshops'])} workshops, {len(data['work'])} projects, "
        f"{len(data['resources'])} resources, {len(data['about']['roles'])} roles, "
        f"{len(data['academics']['departments'])} departments / "
        f"{sum(len(d['courses']) for d in data['academics']['departments'])} courses, "
        f"{len(data['tools'])} tools"
    )
    if "--check" in sys.argv:
        print(f"build_app_content: OK ({counts}); --check, nothing written")
        return 0
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"build_app_content: wrote {OUT.relative_to(ROOT)} ({counts})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
