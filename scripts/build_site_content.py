#!/usr/bin/env python3
"""Render the site's content cards from docs/data/*.json into their pages.

    python3 scripts/build_site_content.py           # rewrite the pages from the data files
    python3 scripts/build_site_content.py --check   # exit 1 if any page is out of date (writes nothing)
    python3 scripts/build_site_content.py --changed-list FILE   # also list the rewritten pages (pre-commit hook)

The data files are the single source for these sections. The pages and the
mobile app feed (scripts/build_app_content.py) both come from them, so edit
the JSON, never the cards in the HTML: anything between a page's
<!-- site-data:NAME --> and <!-- /site-data:NAME --> markers is overwritten.

    docs/data/workshops.json   docs/workshops/index.html       cards, and the hero count
    docs/data/projects.json    docs/work/projects/index.html   filter buttons, records, hero count
    docs/data/resources.json   docs/resources/index.html       jump links, sections, cards, section count
    docs/data/profile.json     docs/index.html                 stat cards (counts come from the other files)
                               docs/about/index.html           roles panel, previous role, role count
    docs/data/academics.json   docs/academics/index.html       department cards (with course counts)
                               docs/academics/<slug>/index.html  each department's course list

Elements carrying data-site-count="NAME" get the first number in their text,
data-ar-text and data-val set from the data, e.g. the "6 WORKSHOPS" count.

Text in the data files is in normal case. Where the design shows capitals,
the page's CSS sets text-transform: uppercase.

The script fails, listing every problem, if a data file is missing a required
field, so a broken page is never written.
"""

from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
DATA = DOCS / "data"


# --------------------------------------------------------------------------
# Data loading and checks
# --------------------------------------------------------------------------
class DataError(Exception):
    pass


_problems: list[str] = []


def load(name: str) -> dict:
    path = DATA / f"{name}.json"
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        raise DataError(f"docs/data/{name}.json is missing")
    except json.JSONDecodeError as e:
        raise DataError(f"docs/data/{name}.json is not valid JSON: {e}")


def need_text(obj, key, where, optional=False):
    """A plain non-empty string."""
    v = obj.get(key) if isinstance(obj, dict) else None
    if v is None and optional:
        return None
    if not isinstance(v, str) or not v.strip():
        _problems.append(f"{where}.{key}: missing or empty")
        return ""
    return v


def need_L(obj, key, where, optional=False):
    """A localized {"en": str, "ar": str|null}."""
    v = obj.get(key) if isinstance(obj, dict) else None
    if v is None and optional:
        return None
    if not isinstance(v, dict) or not isinstance(v.get("en"), str) or not v["en"].strip():
        _problems.append(f"{where}.{key}: needs {{\"en\": text, \"ar\": text or null}}")
        return {"en": "", "ar": None}
    ar = v.get("ar")
    if ar is not None and (not isinstance(ar, str) or not ar.strip()):
        _problems.append(f"{where}.{key}.ar: use null, not an empty string")
        ar = None
    return {"en": v["en"], "ar": ar}


def need_list(obj, key, where, minimum=0):
    v = obj.get(key) if isinstance(obj, dict) else None
    if not isinstance(v, list) or len(v) < minimum:
        _problems.append(f"{where}.{key}: needs a list" + (f" with at least {minimum} entry" if minimum else ""))
        return []
    return v


def unique_ids(items, where, key="id"):
    seen = set()
    for i, it in enumerate(items):
        v = it.get(key) if isinstance(it, dict) else None
        if not isinstance(v, str) or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", v):
            _problems.append(f"{where}[{i}].{key}: missing or not a lowercase slug ({v!r})")
        elif v in seen:
            _problems.append(f"{where}[{i}].{key}: duplicate {v!r}")
        seen.add(v)


# --------------------------------------------------------------------------
# HTML helpers
# --------------------------------------------------------------------------
def esc(s: str) -> str:
    return html.escape(s, quote=False)


def attr(s: str) -> str:
    return html.escape(s, quote=True).replace("&#x27;", "'")


def ar(L: dict | None, suffix: str = "") -> str:
    """ data-ar-text="..." for a localized value, or nothing when there is no Arabic."""
    return f' data-ar-text="{attr(L["ar"] + suffix)}"' if L and L.get("ar") else ""


def indent(block: str, pad: str) -> str:
    return "\n".join((pad + line) if line.strip() else "" for line in block.split("\n"))


def replace_block(page: str, name: str, inner: str) -> str:
    start, end = f"<!-- site-data:{name} -->", f"<!-- /site-data:{name} -->"
    m = re.search(rf"^([ \t]*){re.escape(start)}\n.*?^[ \t]*{re.escape(end)}", page, re.S | re.M)
    if not m:
        raise DataError(f"page is missing the {start} ... {end} markers")
    pad = m.group(1)
    body = f"{pad}{start}\n{indent(inner.strip(chr(10)), pad)}\n{pad}{end}"
    return page[: m.start()] + body + page[m.end():]


# The first number in the element's text (before any child tag) is the count.
COUNT_TAG = re.compile(r'<(\w+)\b([^>]*\bdata-site-count="([a-z-]+)"[^>]*)>([^<\d]*)(\d+)')


def apply_counts(page: str, counts: dict[str, int]) -> str:
    def digits(old: str, n: int) -> str:
        return str(n).zfill(len(old)) if old.startswith("0") else str(n)

    def fix(m):
        tag, attrs, name, ws, num = m.groups()
        if name not in counts:
            return m.group(0)
        n = counts[name]
        attrs = re.sub(r'(data-ar-text="[^"\d]*)(\d+)', lambda a: a.group(1) + digits(a.group(2), n), attrs)
        attrs = re.sub(r'(data-val=")(\d+)', lambda a: a.group(1) + digits(a.group(2), n), attrs)
        return f"<{tag}{attrs}>{ws}{digits(num, n)}"

    return COUNT_TAG.sub(fix, page)


# --------------------------------------------------------------------------
# Workshops
# --------------------------------------------------------------------------
RING_PATH = "M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"


def workshops() -> tuple[list, str]:
    data = load("workshops")
    items = need_list(data, "workshops", "workshops.json", minimum=1)
    unique_ids(items, "workshops.json workshops")
    cards = []
    for n, w in enumerate(items, 1):
        where = f"workshops.json workshops[{w.get('id', n - 1)}]"
        url = need_text(w, "url", where)
        accent = need_text(w, "accent", where)
        ring, kind = need_L(w, "ring", where), need_L(w, "kind", where)
        title, desc = need_L(w, "title", where), need_L(w, "description", where)
        tags = [need_L({"t": t}, "t", f"{where}.tags[{i}]") for i, t in enumerate(need_list(w, "tags", where))]
        tag_html = "\n".join(f'<span class="topic-tag"{ar(t)}>{esc(t["en"])}</span>' for t in tags)
        cards.append(f"""<a href="{attr(url)}" class="dossier-card" data-accent="{attr(accent)}">
  <div class="card-badge-container">
    <svg viewBox="0 0 100 100">
      <path id="curve{n}" fill="transparent" d="{RING_PATH}"></path>
      <text font-family="JetBrains Mono" font-size="8" fill="currentColor" letter-spacing="2">
        <textPath href="#curve{n}"{ar(ring, " ")}>
          {esc(ring["en"])}
        </textPath>
      </text>
    </svg>
    <div class="card-number">{n:02d}</div>
  </div>

  <div class="card-content">
    <div class="card-header-row">
      <span class="type-tag"{ar(kind)}>{esc(kind["en"])}</span>
    </div>
    <h2 class="card-title"{ar(title)}>{esc(title["en"])}</h2>
    <p class="card-desc"{ar(desc)}>{esc(desc["en"])}</p>
    <div class="topic-tags">
{indent(tag_html, "      ")}
    </div>
  </div>

  <div class="card-arrow">→</div>
</a>""")
    return items, "\n\n".join(cards)


# --------------------------------------------------------------------------
# Projects
# --------------------------------------------------------------------------
# Labels the project template repeats on every record.
OBJ_SUMMARY = {"en": "Objectives & deliverables", "ar": "الأهداف والمخرجات"}
OBJ_LABEL = {"en": "Project objectives", "ar": "أهداف المشروع"}
DELIV_LABEL = {"en": "Required deliverables", "ar": "المخرجات المطلوبة"}


def _list_items(items: list, where: str) -> list:
    return [need_L({"t": x}, "t", f"{where}[{i}]") for i, x in enumerate(items)]


def _ul(items: list) -> str:
    return '<ul class="project-output-list">\n' + "\n".join(
        f'  <li{ar(x)}>{esc(x["en"])}</li>' for x in items) + "\n</ul>"


def projects() -> tuple[list, str, str]:
    data = load("projects")
    cats = need_list(data, "categories", "projects.json", minimum=1)
    unique_ids(cats, "projects.json categories")
    cat_label = {}
    for i, c in enumerate(cats):
        cat_label[c.get("id")] = need_L(c, "label", f"projects.json categories[{i}]")
    items = need_list(data, "projects", "projects.json", minimum=1)
    unique_ids(items, "projects.json projects")

    buttons = ['<button class="filter-btn active" type="button" data-filter="all">All</button>']
    for c in cats:
        lab = cat_label[c.get("id")]
        # No data-ar-text: the page has always kept filters and category tags in
        # English in Arabic mode. The Arabic is in the data for the app feed.
        buttons.append(f'<button class="filter-btn" type="button" data-filter="{attr(c.get("id", ""))}">{esc(lab["en"])}</button>')

    records = []
    for n, p in enumerate(items, 1):
        pid = p.get("id", str(n - 1))
        where = f"projects.json projects[{pid}]"
        code = need_text(p, "code", where)
        cat = need_text(p, "category", where)
        if cat and cat not in cat_label:
            _problems.append(f"{where}.category: {cat!r} is not one of the categories")
        title, summary = need_L(p, "title", where), need_L(p, "summary", where)
        scope, role = need_L(p, "scope", where, optional=True), need_L(p, "role", where, optional=True)
        chips = p.get("chips") if isinstance(p.get("chips"), dict) else {}
        chips_label = need_L(chips, "label", f"{where}.chips")
        chip_items = [need_text({"t": c}, "t", f"{where}.chips.items[{i}]") for i, c in enumerate(need_list(chips, "items", f"{where}.chips"))]
        outputs = _list_items(p["outputs"], f"{where}.outputs") if p.get("outputs") is not None else None
        links = []
        for i, l in enumerate(need_list(p, "links", where)):
            links.append((need_L(l, "label", f"{where}.links[{i}]"), need_text(l, "url", f"{where}.links[{i}]")))
        det = p.get("details") if isinstance(p.get("details"), dict) else {}
        d_scope = need_L(det, "scope", f"{where}.details")
        objectives = _list_items(need_list(det, "objectives", f"{where}.details", 1), f"{where}.details.objectives")
        deliverables = _list_items(need_list(det, "deliverables", f"{where}.details", 1), f"{where}.details.deliverables")

        detail = [f'<p class="project-summary"{ar(summary)}>{esc(summary["en"])}</p>']
        if scope:
            detail.append(f'<p class="project-scope"{ar(scope)}>{esc(scope["en"])}</p>')
        if role:
            detail.append(f'<div class="project-role">\n  <span class="project-label">Role</span\n  ><span{ar(role)}>{esc(role["en"])}</span>\n</div>')
        chip_html = "".join(
            f'<span class="project-chip">{esc(c)}</span' + ("\n>" if i < len(chip_items) - 1 else ">")
            for i, c in enumerate(chip_items))
        meta = [f'<div>\n  <span class="project-label"{ar(chips_label)}>{esc(chips_label["en"])}</span>\n'
                f'  <div class="project-chip-grid">\n{indent(chip_html, "    ")}\n  </div>\n</div>']
        if outputs is not None:
            meta.append(f'<div>\n  <span class="project-label">Outputs</span>\n{indent(_ul(outputs), "  ")}\n</div>')
        action_html = "".join(
            f'<a class="project-action" href="{attr(url)}"{ar(lab)}>{esc(lab["en"])}</a' + ("\n>" if i < len(links) - 1 else ">")
            for i, (lab, url) in enumerate(links))
        meta.append(f'<div class="project-actions">\n{indent(action_html, "  ")}\n</div>')
        clab = cat_label.get(cat) or {"en": "", "ar": None}
        records.append(f"""<article class="project-record project-record-expanded" id="project-{attr(pid)}" data-category="{attr(cat)}">
  <div class="project-index">{n:02d}</div>
  <div class="project-heading">
    <span class="row-code">{esc(code)}</span>
    <h2{ar(title)}>{esc(title["en"])}</h2>
    <span class="project-category">{esc(clab["en"])}</span>
  </div>
  <div class="project-detail">
{indent(chr(10).join(detail), "    ")}
  </div>
  <div class="project-meta">
{indent(chr(10).join(meta), "    ")}
  </div>
  <details class="project-more">
    <summary>
      <span{ar(OBJ_SUMMARY)}>{esc(OBJ_SUMMARY["en"])}</span>
    </summary>
    <div class="project-more-body">
      <p class="project-scope"{ar(d_scope)}>{esc(d_scope["en"])}</p>
      <div class="project-more-columns">
        <div class="project-objectives">
          <span class="project-label"{ar(OBJ_LABEL)}>{esc(OBJ_LABEL["en"])}</span>
{indent(_ul(objectives), "          ")}
        </div>
        <div>
          <span class="project-label"{ar(DELIV_LABEL)}>{esc(DELIV_LABEL["en"])}</span>
{indent(_ul(deliverables), "          ")}
        </div>
      </div>
    </div>
  </details>
</article>""")
    return items, "\n".join(buttons), "\n".join(records)


# --------------------------------------------------------------------------
# Resources
# --------------------------------------------------------------------------
def resources() -> tuple[list, list, str, str]:
    data = load("resources")
    sections = need_list(data, "sections", "resources.json", minimum=1)
    seen_sec, seen_card = set(), set()
    navs, blocks, cards_all = [], [], []
    for n, s in enumerate(sections, 1):
        sid = need_text(s, "id", f"resources.json sections[{n - 1}]")
        where = f"resources.json sections[{sid}]"
        if not re.fullmatch(r"[a-z0-9-]+", sid or "-") or sid in seen_sec:
            _problems.append(f"{where}.id: not a unique lowercase id")
        seen_sec.add(sid)
        nav, title = need_L(s, "nav", where), need_L(s, "title", where)
        theme = s.get("theme")
        if theme not in (None, "alert"):
            _problems.append(f"{where}.theme: use \"alert\" or null")
        if not isinstance(s.get("restricted", False), bool):
            _problems.append(f"{where}.restricted: use true or false")
        warning = need_L(s, "warning", where, optional=not s.get("restricted"))
        nav_cls = " ".join(c for c in ("active" if n == 1 else "", "nav-alert" if theme == "alert" else "") if c)
        navs.append(f'<a href="#{attr(sid)}"' + (f' class="{nav_cls}"' if nav_cls else "") + f'{ar(nav)}>{esc(nav["en"])}</a>')

        cards = []
        for i, c in enumerate(need_list(s, "cards", where, minimum=1)):
            cid = need_text(c, "id", f"{where}.cards[{i}]")
            cw = f"{where}.cards[{cid}]"
            if cid and (not re.fullmatch(r"[A-Z]+-\d+", cid) or cid in seen_card):
                _problems.append(f"{cw}.id: not a unique id like L-001")
            seen_card.add(cid)
            ctitle, desc = need_L(c, "title", cw), need_L(c, "description", cw)
            url = need_text(c, "url", cw)
            tags = [need_text({"t": t}, "t", f"{cw}.tags[{j}]") for j, t in enumerate(need_list(c, "tags", cw))]
            tag_html = "".join(f"<span>{esc(t)}</span>" for t in tags)
            cards_all.append(c)
            cards.append(f"""<a href="{attr(url)}" class="card">
  <div class="card-meta">
    <span class="card-id">{esc(cid)}</span><span>✦</span>
  </div>
  <h3{ar(ctitle)}>{esc(ctitle["en"])}</h3>
  <p{ar(desc)}>{esc(desc["en"])}</p>
  <div class="card-tags">{tag_html}</div>
</a>""")
        banner = ""
        if warning:
            banner = f"""<div class="warning-banner">
  <span class="warning-icon">⚠</span>
  <span class="warning-text"{ar(warning)}>{esc(warning["en"])}</span>
</div>

"""
        open_attr = ' open=""' if s.get("open") else ""
        cls = ' class="theme-alert"' if theme == "alert" else ""
        blocks.append(f"""<details{open_attr} id="{attr(sid)}"{cls}>
  <summary>
    <div class="section-title-wrap">
      <span class="section-num">{n:02d}</span>
      <span class="section-name"{ar(title)}>{esc(title["en"])}</span>
    </div>
  </summary>
  <div class="details-content">
{indent(banner + '<div class="resource-grid">' + chr(10) + indent(chr(10).join(cards), "  ") + chr(10) + "</div>", "    ")}
  </div>
</details>""")
    return sections, cards_all, "\n".join(navs), "\n\n".join(blocks)


# --------------------------------------------------------------------------
# Profile: home stats, About roles
# --------------------------------------------------------------------------
def profile(counts: dict[str, int]) -> tuple[dict, list, str, str, str]:
    data = load("profile")
    stats = need_list(data, "stats", "profile.json", minimum=1)
    unique_ids(stats, "profile.json stats")
    values, cards = {}, []
    for i, s in enumerate(stats):
        where = f"profile.json stats[{s.get('id', i)}]"
        label = need_L(s, "label", where)
        if "count" in s:
            if s["count"] not in counts:
                _problems.append(f"{where}.count: {s['count']!r} is not one of {sorted(counts)}")
            value = str(counts.get(s["count"], ""))
        else:
            value = need_text(s, "value", where)
        values[s.get("id")] = value
        cards.append(f"""<div class="stat-card">
  <span class="stat-num" data-val="{attr(value)}">{esc(value)}</span>
  <span class="stat-label"{ar(label)}>{esc(label["en"])}</span>
</div>""")

    roles = need_list(data, "roles", "profile.json", minimum=1)
    unique_ids(roles, "profile.json roles")
    cols = []
    for n, r in enumerate(roles, 1):
        where = f"profile.json roles[{r.get('id', n - 1)}]"
        title, org, detail = need_L(r, "title", where), need_L(r, "org", where), need_L(r, "detail", where)
        cols.append(f"""<div class="role-col">
  <div class="role-num">{n:02d}</div>
  <div class="role-title"{ar(title)}>{esc(title["en"])}</div>
  <div class="role-org"{ar(org)}>{esc(org["en"])}</div>
  <div class="role-desc"{ar(detail)}>{esc(detail["en"])}</div>
</div>""")
    # The dividers count in the panel's :nth-child grid rules; keep them.
    roles_html = '\n<div class="role-divider"></div>\n'.join(cols)
    prev = need_L(data, "previous", "profile.json", optional=True)
    prev_html = f'<div class="roles-previous"{ar(prev)}>{esc(prev["en"])}</div>' if prev else ""
    return values, roles, "\n".join(cards), roles_html, prev_html


# --------------------------------------------------------------------------
# Academics: hub cards and department course lists
# --------------------------------------------------------------------------
STATUS_LABEL = {"available": "Available", "in-progress": "In progress", "complete": "Complete", "hub": "Hub"}
STATUS_STYLE = {"available": "available", "in-progress": "pending", "complete": "complete", "hub": "complete"}
STYLES = {"available", "active", "pending", "complete"}

HUB_ARROW = """<svg class="card-arrow" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter">
  <line x1="5" y1="12" x2="19" y2="12"></line>
  <polyline points="12 5 19 12 12 19"></polyline>
</svg>"""


def academics() -> tuple[list, str, dict[str, str]]:
    data = load("academics")
    depts = need_list(data, "departments", "academics.json", minimum=1)
    unique_ids(depts, "academics.json departments", key="slug")
    cards, lists = [], {}
    for d in depts:
        slug = d.get("slug", "")
        where = f"academics.json departments[{slug}]"
        title = need_L(d, "title", where)
        topics = [need_L({"t": t}, "t", f"{where}.topics[{i}]") for i, t in enumerate(need_list(d, "topics", where, 1))]
        accent = d.get("accent")
        if accent not in (None, "cyber"):
            _problems.append(f"{where}.accent: use \"cyber\" or null")
        courses = need_list(d, "courses", where, minimum=1)
        unique_ids(courses, f"{where}.courses", key="slug")
        rows = []
        for c in courses:
            cw = f"{where}.courses[{c.get('slug')}]"
            code, ctitle = need_text(c, "code", cw), need_L(c, "title", cw)
            status = c.get("status")
            if status not in STATUS_LABEL:
                _problems.append(f"{cw}.status: use one of {', '.join(STATUS_LABEL)}")
                status = "available"
            style = c.get("statusStyle") or STATUS_STYLE[status]
            if style not in STYLES:
                _problems.append(f"{cw}.statusStyle: use one of {', '.join(sorted(STYLES))}")
            rows.append(f"""<a class="course-row" href="/academics/{attr(slug)}/{attr(c.get('slug', ''))}/">
  <div class="course-code">{esc(code)}</div>
  <div class="course-name">
    <span{ar(ctitle)}>{esc(ctitle["en"])}</span>
  </div>
  <div class="course-status-area">
    <div class="status-tag status-{attr(style)}">{STATUS_LABEL[status]}</div>
    <div class="row-arrow">-&gt;</div>
  </div>
</a""")
        # Rows touch (no whitespace between them), as on the hand-written pages.
        lists[slug] = "\n>".join(rows) + ">"
        tag_html = "\n".join(f'<span class="tag-item"{ar(t)}>{esc(t["en"])}</span>' for t in topics)
        cls = "track-card cyber" if accent == "cyber" else "track-card"
        cards.append(f"""<a href="/academics/{attr(slug)}/" class="{cls}">
  <div class="card-header">
    <h2 class="card-title display"{ar(title)}>{esc(title["en"])}</h2>
    <div class="card-count mono">{len(courses):02d}</div>
  </div>
  <div class="card-body">
    <div class="card-tags mono">
{indent(tag_html, "      ")}
    </div>
  </div>
  <div class="card-footer">
{indent(HUB_ARROW, "    ")}
  </div>
</a>""")
    sidebar_warnings(depts)
    return depts, "\n\n".join(cards), lists


def sidebar_warnings(depts: list) -> None:
    """The academic sidebar (scripts/academic-sidebar.json) lists the courses too.
    Warn, without failing, when a course is in one list but not the other."""
    try:
        tree = json.loads((ROOT / "scripts" / "academic-sidebar.json").read_text(encoding="utf-8"))["tree"]
    except Exception:
        return

    def urls(nodes):
        for n in nodes:
            if n.get("type") == "course":
                yield n["url"].lower()
            yield from urls(n.get("children", []))

    in_sidebar = set(urls(tree))
    for d in depts:
        for c in d.get("courses", []):
            url = f"/academics/{d.get('slug')}/{c.get('slug')}/"
            if url not in in_sidebar and c.get("status") != "hub":
                print(f"build_site_content: warning: {url} is not in scripts/academic-sidebar.json", file=sys.stderr)


# --------------------------------------------------------------------------
# Pages
# --------------------------------------------------------------------------
def render_pages() -> dict[Path, str]:
    """Return {page path: new html} for every page whose sections we own."""
    ws_items, ws_html = workshops()
    pj_items, pj_filters, pj_html = projects()
    rs_sections, rs_cards, rs_nav, rs_html = resources()
    counts = {
        "workshops": len(ws_items),
        "projects": len(pj_items),
        "resource-sections": len(rs_sections),
    }
    _, pf_roles, pf_stats, pf_roles_html, pf_prev = profile(counts)
    counts["roles"] = len(pf_roles)
    ac_depts, ac_cards, ac_lists = academics()
    pages = {
        "academics/index.html": [("departments", ac_cards)],
        **{f"academics/{slug}/index.html": [("courses", rows)] for slug, rows in ac_lists.items()},
        "index.html": [("stats", pf_stats)],
        "about/index.html": [("roles", pf_roles_html), ("roles-previous", pf_prev)],
        "workshops/index.html": [("workshops", ws_html)],
        "work/projects/index.html": [("project-filters", pj_filters), ("projects", pj_html)],
        "resources/index.html": [("resource-nav", rs_nav), ("resources", rs_html)],
    }
    if _problems:
        raise DataError("")
    out = {}
    for rel, blocks in pages.items():
        path = DOCS / rel
        text = path.read_text(encoding="utf-8")
        for name, inner in blocks:
            try:
                text = replace_block(text, name, inner)
            except DataError as e:
                raise DataError(f"docs/{rel}: {e}")
        out[path] = apply_counts(text, counts)
    return out


def main() -> int:
    check = "--check" in sys.argv
    try:
        pages = render_pages()
    except DataError as e:
        print("build_site_content: nothing written. Fix these in docs/data/:", file=sys.stderr)
        for p in _problems or [str(e)]:
            print(f"  - {p}", file=sys.stderr)
        return 1
    stale = []
    for path, text in pages.items():
        if path.read_text(encoding="utf-8") != text:
            stale.append(path)
            if not check:
                # Keep the file's own line endings (Windows checkouts use CRLF).
                eol = "\r\n" if b"\r\n" in path.read_bytes()[:4096] else "\n"
                path.write_text(text, encoding="utf-8", newline=eol)
    if "--changed-list" in sys.argv and not check:
        # One repo-relative path per line, for the pre-commit hook to stage.
        target = Path(sys.argv[sys.argv.index("--changed-list") + 1])
        target.write_text("".join(p.relative_to(ROOT).as_posix() + "\n" for p in stale), encoding="utf-8")
    rels = ", ".join(str(p.relative_to(ROOT)) for p in stale) or "none"
    if check:
        if stale:
            print(f"build_site_content: out of date: {rels}. Run python3 scripts/build_site_content.py", file=sys.stderr)
            return 1
        print("build_site_content: all pages match docs/data/")
        return 0
    print(f"build_site_content: updated {rels}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
