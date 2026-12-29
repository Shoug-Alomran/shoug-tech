#!/usr/bin/env python3
"""Show the SE411 annotated decks on the course's Slides page and sidebar. Run after build_se411_annotated_slides.py.

- Slides page: the "Annotated Slides" card and its preview gallery (build_slide_hub.py makes the pieces);
- annotated-slides/ becomes a redirect to slides/#annotated, as on the other courses;
- sidebar data: only SE411's keys are changed, the file is read again right before writing;
- the sidebar is re-rendered on SE411's own pages.
Safe to run again.
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se411_annotated_hub.py [--keep-previews]
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_academic_sidebar as sidebar  # noqa: E402
import build_slide_hub as hub  # noqa: E402
from se411_annotated.common import DECKS  # noqa: E402
from se411_annotated.preview import Renderer  # noqa: E402

BASE = "/academics/software-engineering/se411/"
COURSE = ROOT / "docs" / BASE.strip("/")
PAGE = COURSE / "slides/index.html"
KIND = next(k for k in hub.TYPES if k["id"] == "annotated")


def read(p):
    return p.read_bytes().decode("utf-8")


def write(p, text, like):
    """Keep the line endings the file had."""
    text = text.replace("\r\n", "\n")
    if "\r\n" in like:
        text = text.replace("\n", "\r\n")
    if text != like:
        p.write_bytes(text.encode("utf-8"))
        return True
    return False


def gallery():
    rows = [{"title": "Chapter %s: %s" % (k[1:], v[3]), "href": BASE + "annotated-slides/" + v[0] + "/", "extra": "", "folder": False} for k, v in DECKS.items()]
    with Renderer() as r:
        strips = hub.build_strip(r, rows, BASE + "slides/", str(Path(hub.PREVIEWS) / "se411"), "slides-annotated", "--keep-previews" in sys.argv)
    hub.HUB_URL[0] = BASE + "slides/"
    built = hub.build_grid([(KIND, rows)], {"annotated": strips})
    card = re.search(r'<a class="slide-type".*?</a>', built, re.S).group(0)
    section = re.search(r'<section class="slide-gallery".*?</section>', built, re.S).group(0)
    was = read(PAGE)
    page = was.replace("\r\n", "\n")
    page = re.sub(r'<!-- annotated card -->.*?<!-- /annotated card -->\s*|<!-- annotated gallery -->.*?<!-- /annotated gallery -->\s*', "", page, flags=re.S)
    at = re.search(r'<a\s+class="slide-type"\s+href="#breakdowns"', page).start()
    page = page[:at] + "<!-- annotated card -->" + card + "<!-- /annotated card -->\n            " + page[at:]
    at = re.search(r'<section\s+class="slide-gallery"\s+id="breakdowns"', page).start()
    page = page[:at] + "<!-- annotated gallery -->" + section + "<!-- /annotated gallery -->\n          " + page[at:]
    page = re.sub(r'(class="slide-hub-grid" data-count=)"\d"', r'\1"3"', page, count=1)
    write(PAGE, page, was)


def redirect():
    path = COURSE / "annotated-slides/index.html"
    model = read(ROOT / "docs/academics/software-engineering/se401/annotated-slides/index.html")
    assert 'http-equiv="refresh"' in model
    write(path, model.replace("se401", "se411").replace("SE401", "SE411"), read(path))


def sidebar_data():
    path = ROOT / "scripts/academic-sidebar.json"
    was = read(path)
    data = json.loads(was)
    url = BASE + "slides/"
    entry = next(s for s in data["sections"][BASE] if s["url"] == url)
    entry["match"] = [BASE + "annotated-slides/", BASE + "slide-breakdowns/"]
    kids = [c for c in data["children"][url] if not c["url"].endswith("#annotated")]
    kids.insert(1, {"url": url + "#annotated", "match": [BASE + "annotated-slides/"],
                    "attrs": 'data-en-text="%s" data-ar-text="%s"' % (KIND["side_en"], KIND["side_ar"]), "label": KIND["side_en"]})
    data["children"][url] = kids
    data["children"][url + "#annotated"] = [
        {"url": BASE + "annotated-slides/" + v[0] + "/", "attrs": "", "label": "Chapter %s: %s" % (k[1:], v[3])} for k, v in DECKS.items()
    ] + [{"url": BASE + "annotated-slides/review/", "attrs": "", "label": "Review & Practice"}]
    write(path, json.dumps(data, ensure_ascii=False, indent=2) + "\n", was)
    return data


def pages(data):
    n = 0
    for path, url in sidebar.page_urls():
        p = Path(path)
        if COURSE not in p.parents:
            continue
        was = read(p)
        text = was.replace("\r\n", "\n")
        m = sidebar.NAV_RE.search(text)
        if not m:
            continue

        def fix(part):
            return part.replace('href="%sannotated-slides/"' % BASE, 'href="%sslides/#annotated"' % BASE)
        n += write(p, fix(text[: m.start()]) + sidebar.render_nav(data, url) + fix(text[m.end():]), was)
    return n


gallery()
redirect()
print("sidebar updated on %d SE411 page(s)" % pages(sidebar_data()))
