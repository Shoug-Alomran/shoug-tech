#!/usr/bin/env python3
"""Build the full-text site search index in docs/search/data/.

docs/search-index.json only holds each page's title, description and the first
500 characters, so searching "bits" never found the slide, breakdown section or
cheat-sheet line that explains bits. This index holds every passage of course
material so search can list every mention:

  * site pages, split into sections at their h1-h4 headings
  * annotated slides, one passage per slide (card text and the lecture PDF's
    text, from each course's annotated-slides/search-index.json, which already
    leaves quiz answers out)
  * course PDFs, one passage per page (decks that have annotated slides are
    skipped, their text is already in the annotated deck)

Content that lives in an iframe (slide breakdowns, cheat sheets) is credited to
the page that embeds it, so results open with the site's navigation intact.

The paid ETHCS303 course is never indexed. Quiz answers, reveal panels and
hidden (Arabic duplicate) panels are left out.

Output, all fetched lazily by docs/javascripts/deep-search.js:
  meta.json    documents [url, title, course, kind, bundle], course names and
               the first term of each term chunk
  t<N>.json    term -> postings "doc:p.p.p;doc:p" (sorted, range-split, so a
               prefix lookup reads one or two small files)
  p<N>.json    {doc: [[at, heading, text], ...]} passage text for snippets

The output is generated at deploy and is not committed (see .gitignore).
PDF text is cached by content hash in .search-cache/ so rebuilds are quick.

Usage: python3 scripts/build_deep_search_index.py
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import unicodedata
from concurrent.futures import ThreadPoolExecutor
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = DOCS / "search" / "data"
CACHE = ROOT / ".search-cache" / "pdf"

sys.path.insert(0, str(Path(__file__).resolve().parent))

# Never indexed. The paid course must not leak through search.
PAID = "academics/other-courses/ethcs303"
SKIP_TOP = {
    "assets", "javascripts", "styles", "stylesheets", "fonts", "data", "search",
    "admin", "account", "checkout", "course-access", "bookmarks", "ai-context",
    "academic-plan-themes",  # five themed copies of the same plans
}
SKIP_FILES = {"404.html", "offline.html", "zz-rmtest.html"}

SKIP_TAGS = {
    "script", "style", "noscript", "template", "svg", "button", "select",
    "textarea", "nav", "iframe", "canvas", "head", "form",
}
# Class fragments for site chrome, tables of contents and quiz answers.
SKIP_CLASS = re.compile(
    r"(?:^|\s|-)(?:shoug-site-header|shoug-site-footer|shoug-mobile|sidebar|"
    r"breadcrumb|skip-link|toc|slide-text|visually-hidden|sr-only|pdf-embed|"
    r"sys-time|clock|live-clock|action-buttons|nav-strip|nav-link|notes-switch|"
    # quiz answers, model answers, explanations and hints stay out of search
    r"answer|answers|ans|solution|reveal|verdict|opt-why|why|picks|model|correct|"
    r"explain|explanation|feedback|hint|rationale)(?:$|\s|-)",
    re.I,
)
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "source", "track", "wbr", "param"}
HEADINGS = {"h1", "h2", "h3", "h4"}
BLOCK = {"p", "div", "li", "td", "th", "tr", "section", "article", "dt", "dd",
         "blockquote", "pre", "figcaption", "summary", "table", "ul", "ol"}

# <details> whose summary offers an answer or solution.
ANSWER_DETAILS = re.compile(
    r"<details\b[^>]*>\s*<summary\b[^>]*>[^<]*(?:<[^>]+>[^<]*)*?"
    r"(?:answer|solution|reveal|show\s+(?:the\s+)?(?:answer|solution|working)|"
    r"الإجابة|الحل)[\s\S]*?</details>",
    re.I,
)

STOPWORDS = set("""
the a an of to in is are was were be been for on at by with from as that this
these those its which we you they our your their them he she his her has have
had will would can could should may might also than then into such
""".split())

MAX_PASSAGE = 2400
TERM_CHUNK = 110_000
PASSAGE_BUNDLE = 180_000
MIN_TEXT = 12

KINDS = [  # path segment -> kind label, first match wins (checked deepest first)
    ("annotated-slides", "Annotated slides"),
    ("slide-breakdowns", "Breakdown"),
    ("breakdowns", "Breakdown"),
    ("slides-with-notes", "Slides"),
    ("slides", "Slides"),
    ("cheat-sheets", "Cheat sheet"),
    ("final-cheat-sheets", "Cheat sheet"),
    ("mindmaps", "Mind map"),
    ("mind-maps", "Mind map"),
    ("glossary", "Glossary"),
    ("quizzes", "Quiz"),
    ("exams", "Exams"),
    ("past-papers", "Exams"),
    ("past-exams", "Exams"),
    ("mock-exam", "Exams"),
    ("videos", "Video"),
    ("extra-resources", "Resources"),
]


# ── text helpers (normalize() must match deep-search.js) ────────────────────

ARABIC_FOLD = str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ى": "ي", "ـ": None})
TOKEN = re.compile(r"[^\W_]+", re.U)


def normalize(text: str) -> str:
    text = unicodedata.normalize("NFKD", text.lower())
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    return text.translate(ARABIC_FOLD)


def tokens(text: str) -> list[str]:
    return [t for t in TOKEN.findall(normalize(text))
            if 2 <= len(t) <= 40 and t not in STOPWORDS]


def collapse(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def clean_title(title: str) -> str:
    title = collapse(unescape(title))
    title = re.sub(r"\s*(?:[|—–-]|//)\s*SHOUG\.TECH\s*$", "", title, flags=re.I)
    title = re.sub(r"^SHOUG\.TECH\s*(?:[|—–-]|//)\s*", "", title, flags=re.I)
    return title or "Untitled"


def url_for(path: Path) -> str:
    rel = path.relative_to(DOCS).as_posix()
    if rel.endswith("index.html"):
        rel = rel[: -len("index.html")]
    return "/" + rel


def course_of(rel_parts: list[str]) -> str:
    if len(rel_parts) >= 3 and rel_parts[0] == "academics" \
            and re.fullmatch(r"[a-z]{2,5}\d{3}|english", rel_parts[2]):
        return rel_parts[2].upper()
    return ""


def kind_of(rel_parts: list[str], is_pdf: bool) -> str:
    segs = [s.lower() for s in rel_parts[:-1]]
    name = rel_parts[-1].lower()
    if "cheat-sheet" in name or "cheat_sheet" in name:
        return "Cheat sheet"
    for seg in reversed(segs):
        for key, label in KINDS:
            if seg == key:
                return "Slides" if is_pdf and label == "Annotated slides" else label
    if "glossary" in name:
        return "Glossary"
    if is_pdf:
        return "PDF"
    if len(segs) == 3 and segs[0] == "academics":
        return "Course page"
    return "Page"


def skipped(path: Path) -> bool:
    rel = path.relative_to(DOCS).as_posix()
    parts = rel.split("/")
    return (parts[0] in SKIP_TOP or rel.startswith(PAID) or "/ethcs303/" in rel
            or parts[-1] in SKIP_FILES or any(p.startswith(".") for p in parts))


# ── HTML ─────────────────────────────────────────────────────────────────────

class Sections(HTMLParser):
    """Visible text of a page, cut into passages at its headings."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.passages: list[list[str]] = []
        self.buf: list[str] = []
        self.heading = ""
        self.anchor = ""
        self.in_heading = 0
        self.head_buf: list[str] = []
        self.last_id = ""

    def flush(self):
        text = collapse(" ".join(self.buf))
        self.buf = []
        if len(text) < MIN_TEXT and not self.heading:
            return
        if not text:
            return
        at = "#" + self.anchor if self.anchor else self.heading
        while len(text) > MAX_PASSAGE:
            cut = text.rfind(". ", 0, MAX_PASSAGE)
            cut = cut + 1 if cut > MAX_PASSAGE // 2 else MAX_PASSAGE
            self.passages.append([at, self.heading, text[:cut].strip()])
            text = text[cut:].strip()
        if text:
            self.passages.append([at, self.heading, text])

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            if tag == "br" and not self.skip:
                self.buf.append(" ")
            return
        if self.skip:
            self.skip += 1
            return
        a = dict(attrs)
        if (tag in SKIP_TAGS or "hidden" in a or a.get("aria-hidden") == "true"
                or SKIP_CLASS.search(a.get("class") or "")
                or SKIP_CLASS.search(a.get("id") or "")):
            self.skip = 1
            return
        el_id = a.get("id") or ""
        if el_id and not el_id.isdigit() and not el_id.startswith(("main-content", "tree-")):
            self.last_id = el_id
        if tag in HEADINGS:
            self.flush()
            self.in_heading = 1
            self.head_buf = []
            self.anchor = el_id if el_id and not el_id.isdigit() else ""
            if not self.anchor and self.last_id:
                self.anchor = self.last_id
            self.last_id = ""
        elif self.in_heading:
            self.in_heading += 1
        if tag in BLOCK:
            (self.head_buf if self.in_heading else self.buf).append(" ")

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if self.skip:
            self.skip -= 1
            return
        if self.in_heading:
            self.in_heading -= 1
            if not self.in_heading or tag in HEADINGS:
                self.in_heading = 0
                self.heading = collapse(" ".join(self.head_buf))[:160]
        elif tag in BLOCK:
            self.buf.append(" ")

    def handle_data(self, data):
        if self.skip:
            return
        (self.head_buf if self.in_heading else self.buf).append(data)

    def close(self):
        super().close()
        self.flush()


TITLE = re.compile(r"<title[^>]*>([^<]*)</title>", re.I)
IFRAME = re.compile(r"<iframe\b[^>]*\bsrc=\"([^\"#?]+\.html)[^\"]*\"", re.I)
PDF_REF = re.compile(r'data-pdf-src="([^"]+)"|<iframe[^>]*\bsrc="([^"]+\.pdf)', re.I)
DATA_URI = re.compile(r"data:[^\"')\s]{200,}")


def read_html(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8", errors="ignore")
    except OSError:
        return ""


def page_title(html: str) -> str:
    head = html[: html.lower().find("</head>")] if "</head>" in html.lower() else html[:20000]
    m = TITLE.search(head) or TITLE.search(html)
    return clean_title(m.group(1)) if m else ""


def resolve(src: str, page: Path) -> Path | None:
    path = unquote(urlsplit(src).path)
    if not path or "://" in src or src.startswith("//"):
        return None
    target = DOCS / path.lstrip("/") if path.startswith("/") else page.parent / path
    try:
        return target.resolve()
    except OSError:
        return None


def html_passages(html: str) -> list[list[str]]:
    html = DATA_URI.sub("", html)
    lower = html.lower()
    start = lower.find("<main")
    end = lower.rfind("</main>")
    if start >= 0 and end > start:
        html = html[start:end]
    else:
        b = lower.find("<body")
        html = html[b:] if b >= 0 else html
    html = ANSWER_DETAILS.sub(" ", html)
    parser = Sections()
    try:
        parser.feed(html)
        parser.close()
    except Exception:
        pass
    return parser.passages


# ── annotated slides ─────────────────────────────────────────────────────────

def annotated_decks():
    """(deck html path, title, passages) from each course's annotated index, and source PDFs."""
    import annotated_search
    decks, sources = [], set()
    for idx in sorted(DOCS.glob("academics/*/*/annotated-slides/search-index.json")):
        if PAID in idx.as_posix():
            continue
        try:
            data = json.loads(idx.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        for deck in data.get("decks", []):
            deck_dir = idx.parent / deck["s"]
            path = deck_dir / deck["f"]
            if not path.exists():
                continue
            page = read_html(path)
            title = page_title(page) or deck.get("c") or deck["s"]
            try:
                pdf = annotated_search.source_pdf(page, str(deck_dir))
            except Exception:
                pdf = None
            if pdf:
                sources.add(Path(pdf).resolve())
            prefix = deck.get("a") or "slide-"
            passages = []
            for n, name, text in deck.get("n", []):
                text = collapse(text)
                if not text:
                    continue
                head = ("Slide %s · %s" % (n, name)) if name else "Slide %s" % n
                passages.append(["#%s%s" % (prefix, n), head, text[: MAX_PASSAGE * 2]])
            decks.append((path.resolve(), title, passages))
    return decks, sources


# ── PDFs ─────────────────────────────────────────────────────────────────────

def pdf_pages(pdf: Path) -> list[str]:
    digest = hashlib.sha1(pdf.read_bytes()).hexdigest()
    cached = CACHE / (digest + ".json")
    if cached.exists():
        try:
            return json.loads(cached.read_text(encoding="utf-8"))
        except ValueError:
            pass
    try:
        out = subprocess.run(["pdftotext", "-q", "-enc", "UTF-8", str(pdf), "-"],
                             capture_output=True, timeout=240)
        text = out.stdout.decode("utf-8", "ignore")
    except (subprocess.SubprocessError, OSError):
        return []
    pages = [collapse(p) for p in text.split("\f")]
    while pages and not pages[-1]:
        pages.pop()
    CACHE.mkdir(parents=True, exist_ok=True)
    cached.write_text(json.dumps(pages, ensure_ascii=False), encoding="utf-8")
    return pages


def have_pdftotext() -> bool:
    return shutil.which("pdftotext") is not None


# ── build ────────────────────────────────────────────────────────────────────

def course_names() -> dict[str, str]:
    try:
        catalog = json.loads((DOCS / "data" / "course-catalog.json").read_text(encoding="utf-8"))
        return {k: v.get("en", "") for k, v in catalog.get("courses", {}).items()}
    except (OSError, ValueError):
        return {}


def build():
    html_files = sorted(p for p in DOCS.rglob("*.html") if not skipped(p))
    pages = {p.resolve(): read_html(p) for p in html_files}
    print(f"read {len(pages)} html files")

    decks, deck_sources = annotated_decks()
    deck_paths = {d[0] for d in decks}

    # Inner documents shown in an iframe belong to the page that embeds them.
    wrapper: dict[Path, Path] = {}
    pdf_wrapper: dict[Path, Path] = {}
    for path, html in pages.items():
        for src in IFRAME.findall(html):
            target = resolve(src, path)
            if target and target in pages and target != path:
                best = wrapper.get(target)
                if best is None or len(str(path)) < len(str(best)):
                    wrapper[target] = path
        if ".pdf" in html:
            for a, b in PDF_REF.findall(html):
                target = resolve(a or b, path)
                if target and target not in pdf_wrapper:
                    pdf_wrapper[target] = path
    wrappers = set(wrapper.values())

    docs: list[list] = []      # [url, title, course, kind]
    passages: list[list] = []  # per doc

    def add(url, title, rel_parts, is_pdf, items):
        items = [it for it in items if it[2]]
        if not items:
            return
        course = course_of(rel_parts)
        if course:  # results are grouped by course, so drop "CS331 | " style prefixes
            title = re.sub(r"^%s\s*(?:[|·:—–-]|//)\s*" % re.escape(course), "", title, flags=re.I) or title
        docs.append([url, title, course, kind_of(rel_parts, is_pdf)])
        passages.append(items)

    for path, html in pages.items():
        if path in deck_paths:
            continue
        if 'data-course-locked="true"' in html or 'http-equiv="refresh"' in html.lower():
            continue
        items = html_passages(html)
        own = sum(len(it[2]) for it in items)
        if path in wrappers and path not in wrapper and own < 800:
            continue  # a viewer shell: its content is the embedded document
        if own < 400 and (".pdf" in html or own < 40):
            continue  # a PDF viewer's label ("ITEM_09 // SLIDES"); the PDF is indexed
        host = wrapper.get(path, path)
        host_html = pages.get(host, html)
        title = page_title(host_html) or page_title(html)
        if not title:
            continue
        rel_parts = host.relative_to(DOCS.resolve()).as_posix().split("/")
        add(url_for(DOCS / "/".join(rel_parts)), title, rel_parts, False, items)

    for path, title, items in decks:
        rel_parts = path.relative_to(DOCS.resolve()).as_posix().split("/")
        add(url_for(DOCS / "/".join(rel_parts)), title, rel_parts, False, items)

    if have_pdftotext():
        pdfs = sorted(p.resolve() for p in DOCS.rglob("*.pdf") if not skipped(p))
        pdfs = [p for p in pdfs if p not in deck_sources]
        print(f"extracting text from {len(pdfs)} PDFs")
        with ThreadPoolExecutor(os.cpu_count() or 4) as pool:
            texts = list(pool.map(pdf_pages, pdfs))
        seen = set()
        on_page: dict[Path, list[set]] = {}
        for pdf, pg in zip(pdfs, texts):
            if not any(pg):
                continue
            digest = hashlib.sha1("\f".join(pg).encode()).hexdigest()
            if digest in seen:
                continue
            seen.add(digest)
            host = pdf_wrapper.get(pdf)
            if host:
                # A viewer showing two annotated copies of one deck: index it once.
                words = set(tokens(" ".join(pg)))
                if any(len(words & w) > 0.8 * max(len(words | w), 1)
                       for w in on_page.get(host, [])):
                    continue
                on_page.setdefault(host, []).append(words)
            rel_parts = pdf.relative_to(DOCS.resolve()).as_posix().split("/")
            if host:
                url = url_for(host)
                title = page_title(pages.get(host, "")) or pdf.stem
            else:
                url = "/" + "/".join(rel_parts)
                title = re.sub(r"[-_]+", " ", pdf.stem).strip().title()
            items = [["p:%d" % (i + 1), "Page %d" % (i + 1), t[: MAX_PASSAGE * 2]]
                     for i, t in enumerate(pg) if len(t) >= MIN_TEXT]
            add(url, title, rel_parts, True, items)
    else:
        print("[warn] pdftotext not found: PDFs are not in the full-text index")

    # Stable order: by course, then URL, then kind.
    order = sorted(range(len(docs)), key=lambda i: (docs[i][2] or "~", docs[i][0], docs[i][3]))
    docs = [docs[i] for i in order]
    passages = [passages[i] for i in order]
    return docs, passages


def write(docs, passages):
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.json"):  # files, not the folder: synced folders can lock it
        old.unlink()

    # Passage bundles, filled in document order so a course's pages share files.
    # A long document (a textbook PDF) is spread over several bundles; its entry
    # then lists [bundle, first passage] pairs so a search loads only the parts
    # that hold its matches. Bundle values are [first passage, items].
    bundles: list[dict] = [{}]
    size = 0
    for i, items in enumerate(passages):
        parts = []
        start = 0
        whole = sum(len(json.dumps(it, ensure_ascii=False)) + 1 for it in items)
        if size and size + whole > PASSAGE_BUNDLE and whole <= PASSAGE_BUNDLE:
            bundles.append({})  # fits in a bundle of its own: don't split it
            size = 0
        while start < len(items):
            room = PASSAGE_BUNDLE - size
            take, used = 0, 0
            for it in items[start:]:
                cost = len(json.dumps(it, ensure_ascii=False)) + 1
                if take and used + cost > room:
                    break
                take += 1
                used += cost
            if size and used > room:
                bundles.append({})
                size = 0
                continue
            bundles[-1][i] = [start, items[start:start + take]]
            parts.append([len(bundles) - 1, start])
            size += used
            start += take
            if start < len(items):
                bundles.append({})
                size = 0
        docs[i].append(parts[0][0] if len(parts) == 1 else parts)
    for n, bundle in enumerate(bundles):
        (OUT / f"p{n}.json").write_text(
            json.dumps(bundle, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    # Postings: term -> {doc: [passage, ...]}.
    index: dict[str, dict[int, list[int]]] = {}
    for d, items in enumerate(passages):
        for p, (_, head, text) in enumerate(items):
            for term in set(tokens(head + " " + text)):
                index.setdefault(term, {}).setdefault(d, []).append(p)

    chunks: list[dict] = [{}]
    firsts: list[str] = []
    size = 0
    for term in sorted(index):
        post = ";".join("%d:%s" % (d, ".".join(map(str, ps))) for d, ps in index[term].items())
        if size and size + len(post) + len(term) > TERM_CHUNK:
            chunks.append({})
            size = 0
        if not chunks[-1]:
            firsts.append(term)
        chunks[-1][term] = post
        size += len(post) + len(term) + 6
    for n, chunk in enumerate(chunks):
        (OUT / f"t{n}.json").write_text(
            json.dumps(chunk, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    names = course_names()
    courses = sorted({d[2] for d in docs if d[2]})
    version = hashlib.sha1(json.dumps([docs, firsts], ensure_ascii=False).encode()).hexdigest()[:10]
    meta = {
        "v": version,
        "courses": {c: names.get(c, "") for c in courses},
        "d": docs,
        "t": firsts,
        "stop": sorted(STOPWORDS),
    }
    (OUT / "meta.json").write_text(
        json.dumps(meta, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    total = sum(len(p) for p in passages)
    disk = sum(f.stat().st_size for f in OUT.iterdir())
    print(f"[ok] full-text search: {len(docs)} documents, {total} passages, "
          f"{len(index)} terms, {len(chunks)} term chunks, {len(bundles)} passage bundles, "
          f"{disk / 1024 / 1024:.1f} MB in {len(chunks) + len(bundles) + 1} files")


def main() -> int:
    docs, passages = build()
    write(docs, passages)
    return 0


if __name__ == "__main__":
    sys.exit(main())
