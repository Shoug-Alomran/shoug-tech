#!/usr/bin/env python3
"""Add the six past papers in cys403_study/past_exams_more.py to the CYS403 exams section.

build_cys403_past_papers.py rebuilds every past paper and rewrites the exams hub as a flat list, but
the hub is now a preview grid split into folders (chapter-quizzes/, midterm-1/). This builds only the
new papers and splices them in:

- quiz pages from the live Quiz 1 practice page (build_cys403_past_papers.page), with the canonical
  URLs pointed at the new folder;
- wrappers cloned from the live Term-unknown Major Exam wrapper (the engine's wrapper template is a
  CYS405 page with a stale sidebar), chained PREVIOUS / NEXT after it;
- sidebar entries under each paper's folder, tiles on the folder pages and the hub's folder counts;
- six new cells at the end of the shared exams.jpg / exams-dark.jpg strips, with every tile's
  background-position recomputed for the longer strip.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cys403_more_past_papers.py

Then re-render the sidebar: scripts/build_academic_sidebar.py (scope it to cys403).
Running it twice is safe: pages are rewritten, and tiles, entries and cells are only added once.
"""
from __future__ import annotations

import hashlib
import importlib
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import build_cys403_past_papers as pp  # noqa: E402
import build_cys403_study_tools as core  # noqa: E402

EXAMS_DIR = core.BASE / "exams"
REF_FOLDER = "11-past-term-unknown-major-exam"
REF_FILE = "past-term-unknown-major-exam.html"
REF_LABEL = "Term unknown · Major Exam"
PRACTICE_URL = f"{core.SITE}{core.URL}/exams/07-quiz-1-practice-exam/"
SIDEBAR = core.ROOT / "scripts/academic-sidebar.json"
PREVIEWS = core.ROOT / "docs/assets/previews/cys403"
CELL_H = 360
GROUPS = ("chapter-quizzes", "midterm-1", "final")


def make_final_folder(new: list) -> None:
    """Create exams/final/ (cloned from midterm-1/) with one tile for the first Final paper, and its hub tile.

    The tile is a copy of a midterm tile; add_tiles re-points its strip position and adds the rest."""
    finals = [p for p in new if p[2]["folder"] == "final"]
    out = EXAMS_DIR / "final" / "index.html"
    if not finals or out.exists():
        return
    folder, _stem, spec = finals[0]
    text = (EXAMS_DIR / "midterm-1/index.html").read_text(encoding="utf-8")
    text = (text.replace("/exams/midterm-1/", "/exams/final/")
                .replace("CYS403 Quizzes · Midterm 1", "CYS403 Exams · Final")
                .replace('data-ar-text="الاختبار الفصلي الأول"', 'data-ar-text="الاختبار النهائي"')
                .replace('data-en-text="Midterm 1"', 'data-en-text="Final"')
                .replace(">Midterm 1</span", ">Final</span"))
    text = re.sub(r"Everything for the first midterm:.*?</p>",
                  "Everything for the final exam (comprehensive, chapters 1–14): past\n            papers.\n          </p>",
                  text, count=1, flags=re.S)
    tiles = list(TILE.finditer(text))
    tile = re.sub(r'href="[^"]+"', f'href="{core.URL}/exams/{folder}/"', tiles[0].group(0), count=1)
    tile = re.sub(r'(<div class="deck-name">\s*).*?(\s*</div>)',
                  lambda m: m.group(1) + core.esc(f"{spec['label']} (Past paper)") + m.group(2), tile, count=1, flags=re.S)
    text = text[:tiles[0].start()] + tile + text[tiles[-1].end():]
    out.parent.mkdir(exist_ok=True)
    out.write_text(text, encoding="utf-8")
    hub_path = EXAMS_DIR / "index.html"
    hub = hub_path.read_text(encoding="utf-8")
    if 'data-exam-group="final"' not in hub:
        m = re.search(r'<a\s+href="[^"]*/exams/midterm-1/".*?</a\s*>', hub, re.S)
        h = (m.group(0).replace("/exams/midterm-1/", "/exams/final/")
             .replace('data-exam-group="midterm-1"', 'data-exam-group="final"')
             .replace('data-en-text="Midterm 1"', 'data-en-text="Final"')
             .replace('data-ar-text="الاختبار الفصلي الأول"', 'data-ar-text="الاختبار النهائي"')
             .replace(">Midterm 1</span", ">Final</span"))
        hub_path.write_text(hub[:m.end()] + h + hub[m.end():], encoding="utf-8")
    print("  created final/")


def point_final_tiles(total: int) -> None:
    """Point the final/ folder tile on the hub at its first paper's strip cell."""
    marker = json.loads((core.ROOT / "scripts/cys403_study/exams-strip-cells.json").read_text(encoding="utf-8"))
    hub_path = EXAMS_DIR / "index.html"
    page = (EXAMS_DIR / "final/index.html").read_text(encoding="utf-8")
    first = re.search(r'href="[^"]*/exams/([^/"]+)/"', TILE.search(page).group(0)).group(1)
    index = total - len(marker) + marker.index(first)
    fpath = EXAMS_DIR / "final/index.html"

    def fix(m):
        folder = re.search(r'href="[^"]*/exams/([^/"]+)/"', m.group(0)).group(1)
        i = total - len(marker) + marker.index(folder)
        return POS.sub(f"background-position: 0 {pct(i, total)}%", m.group(0), count=1)
    fpath.write_text(TILE.sub(fix, page), encoding="utf-8")
    hub = hub_path.read_text(encoding="utf-8")
    hub = re.sub(r'(data-exam-group="final"\s*><span\s+class="deck-thumb"\s+style="background-position: 0 )[\d.]+%',
                 lambda m: m.group(1) + pct(index, total) + "%", hub, count=1)
    hub_path.write_text(hub, encoding="utf-8")


def papers() -> list[tuple[str, str, dict]]:
    """(folder, file stem, spec) for every past paper, numbered the way build_cys403_past_papers does."""
    extras = importlib.import_module("cys403_study.exams").EXAMS
    return [(f"{6 + i:02d}-{ex['slug']}", ex["slug"], ex) for i, ex in enumerate(extras, 1)]


def build_pages(new: list, chain: list[str]) -> None:
    template = pp.BASE_PAGE.read_text(encoding="utf-8")
    wrapper = (EXAMS_DIR / REF_FOLDER / "index.html").read_text(encoding="utf-8")
    hub = f"{core.URL}/exams/"
    for folder, stem, spec in new:
        url = f"{core.SITE}{core.URL}/exams/{folder}/"
        page = pp.page(spec["label"], spec["short"], spec["heading"], spec["scope"], spec["quiz"], url, template)
        page = page.replace(PRACTICE_URL, url)
        out = EXAMS_DIR / folder
        out.mkdir(exist_ok=True)
        (out / f"{stem}.html").write_text(page, encoding="utf-8")

        number = int(folder[:2])
        # The sidebar lists the reference paper too: leave it alone (build_academic_sidebar re-renders it).
        nav = core.SIDEBAR_NAV.search(wrapper)
        parts = [wrapper[:nav.start()], wrapper[nav.end():]]
        parts = [p.replace(REF_FOLDER, folder).replace(REF_FILE, f"{stem}.html").replace(REF_LABEL, spec["label"])
                 .replace("ITEM_11 //", f"ITEM_{number} //") for p in parts]
        if any(REF_LABEL in p or REF_FOLDER in p for p in parts):
            raise SystemExit(f"{folder}: leftover reference-page text in the wrapper")
        w = parts[0] + nav.group(0) + parts[1]
        w = core.with_nav(w, chain, chain.index(f"{hub}{folder}/"), hub)
        (out / "index.html").write_text(w, encoding="utf-8")
        print("  built", folder)
    ref = EXAMS_DIR / REF_FOLDER / "index.html"
    text = ref.read_text(encoding="utf-8")
    relinked = core.with_nav(text, chain, chain.index(f"{hub}{REF_FOLDER}/"), hub)
    if relinked != text:
        ref.write_text(relinked, encoding="utf-8")
        print("  re-linked", REF_FOLDER)


def update_sidebar(new: list) -> None:
    raw = SIDEBAR.read_bytes().decode("utf-8")
    data = json.loads(raw)
    if any(spec["folder"] == "final" for _f, _s, spec in new):
        top = data["children"][f"{core.URL}/exams/"]
        if not any(i["url"] == f"{core.URL}/exams/final/" for i in top):
            top.append({"url": f"{core.URL}/exams/final/", "attrs": "", "label": "Final"})
        data["children"].setdefault(f"{core.URL}/exams/final/", [])
    for folder, _stem, spec in new:
        key = f"{core.URL}/exams/{spec['folder']}/"
        url = f"{core.URL}/exams/{folder}/"
        items = data["children"][key]
        if not any(i["url"] == url for i in items):
            items.append({"url": url, "attrs": "", "label": f"{spec['label']} (Past paper)"})
    out = json.dumps(data, ensure_ascii=False, indent=2).replace("\n", "\r\n") + "\r\n"
    if out != raw:
        SIDEBAR.write_bytes(out.encode("utf-8"))
        print("  sidebar updated")


TILE = re.compile(r'<a\s+style="\s*--strip-dark:.*?</a\s*>', re.S)
POS = re.compile(r'background-position: 0 ([\d.]+)%')


def pct(index: int, count: int) -> str:
    return ("%.4f" % (100 * index / (count - 1))).rstrip("0").rstrip(".") if count > 1 else "0"


def add_tiles(new: list, old_count: int, new_count: int) -> None:
    """Add a tile per paper to its folder page; re-point every tile at the longer strip."""
    pages = {g: EXAMS_DIR / g / "index.html" for g in GROUPS if (EXAMS_DIR / g / "index.html").exists()}
    texts = {k: p.read_text(encoding="utf-8") for k, p in pages.items()}
    texts["hub"] = (EXAMS_DIR / "index.html").read_text(encoding="utf-8")

    def reindex(text: str) -> str:
        def one(m):
            index = round(float(m.group(1)) * (old_count - 1) / 100)
            return f"background-position: 0 {pct(index, new_count)}%"
        return POS.sub(one, text)

    if old_count != new_count:
        texts = {k: reindex(t) for k, t in texts.items()}
    for i, (folder, _stem, spec) in enumerate(new):
        key = spec["folder"]
        href = f"{core.URL}/exams/{folder}/"
        text = texts[key]
        if f'href="{href}"' in text:
            continue
        tiles = list(TILE.finditer(text))
        last = tiles[-1]
        tile = re.sub(r'href="[^"]+"', f'href="{href}"', last.group(0), count=1)
        marker = json.loads((core.ROOT / "scripts/cys403_study/exams-strip-cells.json").read_text(encoding="utf-8"))
        cell = new_count - len(marker) + marker.index(folder)
        tile = POS.sub(f"background-position: 0 {pct(cell, new_count)}%", tile, count=1)
        tile = re.sub(r'(<div class="deck-name">\s*).*?(\s*</div>)',
                      lambda m: m.group(1) + core.esc(f"{spec['label']} (Past paper)") + m.group(2), tile, count=1, flags=re.S)
        texts[key] = text[:last.end()] + tile + text[last.end():]
    for key in pages:
        group = key
        count = len(TILE.findall(texts[key]))
        texts["hub"] = re.sub(r'(data-exam-group="%s".*?<span class="exam-folder-count">· )\d+( exams</span>)' % group,
                              rf"\g<1>{count}\g<2>", texts["hub"], count=1, flags=re.S)
    for key, path in list(pages.items()) + [("hub", EXAMS_DIR / "index.html")]:
        path.write_text(texts[key], encoding="utf-8")
    print("  tiles and counts updated")


def add_cells(new: list) -> tuple[int, int]:
    """Append one light and one dark cell per paper to the shared strips; returns (old, new) cell counts."""
    from PIL import Image
    import build_slide_hub
    light_path, dark_path = PREVIEWS / "exams.jpg", PREVIEWS / "exams-dark.jpg"
    light, dark = Image.open(light_path).convert("RGB"), Image.open(dark_path).convert("RGB")
    old = light.height // CELL_H
    marker = core.ROOT / "scripts/cys403_study/exams-strip-cells.json"
    done = json.loads(marker.read_text(encoding="utf-8")) if marker.exists() else []
    todo = [(f, s) for f, s, _ in new if f not in done]
    if not todo:
        return old - len(new), old
    renderer = build_slide_hub.Renderer().__enter__()
    try:
        cells = [renderer.cells("html", str(EXAMS_DIR / f / f"{s}.html")) for f, s in todo]
    finally:
        renderer.__exit__()
    grow = lambda img: img.crop((0, 0, img.width, img.height + CELL_H * len(cells)))  # noqa: E731
    light, dark = grow(light), grow(dark)
    for i, (one, two) in enumerate(cells):
        light.paste(one, (0, (old + i) * CELL_H))
        dark.paste(two, (0, (old + i) * CELL_H))
    light.save(light_path, quality=72, optimize=True, progressive=True)
    dark.save(dark_path, quality=72, optimize=True, progressive=True)
    marker.write_text(json.dumps(done + [f for f, _ in todo], indent=2) + "\n", encoding="utf-8")
    print(f"  strip cells {old} -> {old + len(cells)}")
    return old, old + len(cells)


def bump_versions() -> None:
    versions = {}
    for name in ("exams.jpg", "exams-dark.jpg"):
        versions[name] = hashlib.sha1((PREVIEWS / name).read_bytes()).hexdigest()[:8]
    for path in [EXAMS_DIR / "index.html"] + [EXAMS_DIR / g / "index.html" for g in GROUPS if (EXAMS_DIR / g / "index.html").exists()]:
        text = path.read_text(encoding="utf-8")
        for name, v in versions.items():
            text = re.sub(r"(/assets/previews/cys403/%s\?v=)[0-9a-f]+" % re.escape(name), rf"\g<1>{v}", text)
        path.write_text(text, encoding="utf-8")


def main() -> int:
    every = papers()
    more = {ex["slug"] for ex in importlib.import_module("cys403_study.past_exams_more").EXAMS}
    new = [p for p in every if p[1] in more]
    hub = f"{core.URL}/exams/"
    # The past papers form one PREVIOUS / NEXT chain after the practice exams.
    chain = [f"{hub}{f}/" for f, _s, _e in every]
    build_pages(new, chain)
    update_sidebar(new)
    old, total = add_cells(new)
    make_final_folder(new)
    add_tiles(new, old, total)
    if (EXAMS_DIR / "final/index.html").exists():
        point_final_tiles(total)
    bump_versions()
    print(f"Added {len(new)} CYS403 past paper(s). Next: build_academic_sidebar.py (cys403).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
