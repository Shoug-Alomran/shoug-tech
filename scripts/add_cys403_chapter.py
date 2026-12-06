#!/usr/bin/env python3
"""Add one new chapter's study pages to CYS403 without rebuilding the other chapters.

build_cys403_study_tools.py regenerates every chapter, the listing hubs and the sidebar
in one go. The published pages have since been post-processed (merged slide hub, preview
grids, site-wide sidebar stamping), so a full rebuild would undo that work. This script
writes only the new chapter's pages, using the same functions and templates:

    slides/chapter-N-<slug>/index.html                       PDF viewer
    slide-breakdowns/NN-chapter-N-<slug>/                    study guide + wrapper + figures/
    extra-resources/mindmaps/NN-<slug>/                      mindmap + wrapper
    exams/NN-<slug>-quiz/                                    practice quiz + wrapper

and re-points the PREVIOUS / NEXT strips of the neighbouring pages at it. Listing hubs,
preview strips and the sidebar are updated separately (see the chapter's commit).

    PYTHONUTF8=1 python scripts/add_cys403_chapter.py 7

Prerequisites: scripts/cys403_study/chNN.py, its FIGURES entry in figures.py, and the PDF
at slides/chapter-N-<slug>/chapter-N-<slug>.pdf.
"""
from __future__ import annotations

import importlib
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

import build_cys403_study_tools as B
from apply_cyber_red_theme import apply_tree
from extract_cys403_figures import DPI, trim
from cys403_study.figures import FIGURES, image_name

maps_core = B.maps_core


def extract_figures(ch) -> int:
    pdf = B.BASE / "slides" / B.slides_folder(ch) / f"{B.slides_folder(ch)}.pdf"
    out = B.BASE / "slide-breakdowns" / B.breakdown_folder(ch) / "figures"
    out.mkdir(parents=True, exist_ok=True)
    count = 0
    with tempfile.TemporaryDirectory() as tmp:
        for page, (x0, y0, x1, y1), _section, _caption in FIGURES.get(ch.NUMBER, []):
            stem = Path(tmp) / f"p{page}"
            subprocess.run(["pdftoppm", "-r", str(DPI), "-png", "-singlefile", "-f", str(page), "-l", str(page), str(pdf), str(stem)], check=True)
            im = Image.open(f"{stem}.png").convert("RGB")
            w, h = im.size
            trim(im.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))).save(out / image_name(page), "PNG", optimize=True)
            count += 1
    return count


def clone_map(ch, prev) -> str:
    """The new chapter's mindmap, cloned from the previous chapter's published mindmap.

    The shared SE311 template map_page() expects has moved on since CYS403's mindmaps were
    built, so the live previous-chapter page is the faithful reference for today's look.
    """
    import html
    import json
    import re
    src = B.BASE / "extra-resources/mindmaps" / B.map_folder(prev) / f"{prev.SLUG}.html"
    t = src.read_text(encoding="utf-8")
    old_title = f"{prev.TITLE} — CYS403 Chapter {prev.NUMBER} Mindmap"
    new_title = f"{ch.TITLE} — CYS403 Chapter {ch.NUMBER} Mindmap"
    t = B.swap(t, html.escape(old_title), html.escape(new_title), count=None)
    t = B.swap(t, html.escape(prev.SUMMARY), html.escape(ch.SUMMARY), count=None)
    t = B.swap(t, f"{B.map_folder(prev)}/{prev.SLUG}.html", f"{B.map_folder(ch)}/{ch.SLUG}.html", count=None)
    footer = re.compile(r"CYS403 Chapter %d:\s+%s Mindmap" % (prev.NUMBER, r"\s+".join(map(re.escape, prev.TITLE.split()))))
    t, n = footer.subn(f"CYS403 Chapter {ch.NUMBER}: {html.escape(ch.TITLE)} Mindmap", t)
    if n != 1:
        raise SystemExit("mindmap clone: footer not found")
    data = json.dumps(maps_core.chapter_data(ch), indent=2, ensure_ascii=False)
    data = "\n".join(("      " + line) if k else line for k, line in enumerate(data.splitlines()))
    t, n = re.subn(r"const DATA = \{.*?\n      \};", lambda _m: f"const DATA = {data};", t, count=1, flags=re.S)
    if n != 1:
        raise SystemExit("mindmap clone: DATA block not found")
    for leftover in (prev.TITLE, prev.SLUG, f"Chapter {prev.NUMBER}"):
        if leftover in B.SIDEBAR_NAV.sub("", t):
            raise SystemExit(f"mindmap clone: leftover {leftover!r}")
    return t


def clone_quiz(ch, prev, prev_folder: str, folder: str) -> str:
    """The new chapter's quiz, cloned from the previous chapter's published quiz page.

    quiz_page() expects the ETHCS303 template as it was when CYS403 was built; that page has
    since been reworded, so the live previous-chapter quiz is the reference instead.
    """
    import json
    import re
    src = B.BASE / "exams" / prev_folder / f"{prev.SLUG}-quiz.html"
    t = src.read_text(encoding="utf-8")
    sections = B.quiz_sections(ch.QUIZ)
    count = sum(len(s["qs"]) for s in sections)
    types = len({q["type"] for s in sections for q in s["qs"]})
    old_count = re.search(r'id="prog-pill">0 / (\d+)<', t).group(1)

    def ws(text: str) -> re.Pattern:
        return re.compile(r"\s+".join(map(re.escape, text.split())))

    t = B.swap(t, f"Chapter {prev.NUMBER} Quiz: {prev.TITLE}", f"Chapter {ch.NUMBER} Quiz: {ch.TITLE}", count=None)
    t, n = ws(f"Chapter {prev.NUMBER}: {prev.TITLE} — exam-style").subn(f"Chapter {ch.NUMBER}: {ch.TITLE} — exam-style", t)
    if n < 2:
        raise SystemExit("quiz clone: description not found")
    t = B.swap(t, f"exams/{prev_folder}/", f"exams/{folder}/", count=None)
    t = B.swap(t, f"CYS403 <span>Chapter {prev.NUMBER}</span>", f"CYS403 <span>Chapter {ch.NUMBER}</span>")
    t = B.swap(t, f'id="prog-pill">0 / {old_count}<', f'id="prog-pill">0 / {count}<')
    t = B.swap(t, f"<h1>Chapter {prev.NUMBER} practice quiz</h1>", f"<h1>Chapter {ch.NUMBER} practice quiz</h1>")
    t, n = re.subn(r'(<span class="dot"></span> )%s( questions)' % old_count, rf"\g<1>{count}\g<2>", t)
    t, m = re.subn(r'(<span class="dot amber"></span> )\d+( question types)', rf"\g<1>{types}\g<2>", t)
    if n != 1 or m != 1:
        raise SystemExit("quiz clone: stat chips not found")
    t, n = ws(f"CYS403 Chapter {prev.NUMBER} Study Tool").subn(f"CYS403 Chapter {ch.NUMBER} Study Tool", t)
    if n != 1:
        raise SystemExit("quiz clone: footer not found")
    start = t.index("const SECTIONS = ")
    end = re.search(r"\n[ \t]*let submitted = false;", t).start() + 1
    body = json.dumps(sections, ensure_ascii=False, indent=2)
    body = "\n".join(("      " + line) if k else line for k, line in enumerate(body.splitlines()))
    t = t[:start] + "const SECTIONS = " + body + ";\n\n" + t[end:]
    for leftover in (prev.TITLE, prev.SLUG, f"Chapter {prev.NUMBER}"):
        if leftover in B.SIDEBAR_NAV.sub("", t):
            raise SystemExit(f"quiz clone: leftover {leftover!r}")
    return t


def map_wrapper(ch, ref: str, hrefs: list[str], index: int) -> str:
    """B.map_wrapper, minus its fix for the CYS405 wrapper's old "Exams" breadcrumb, which CYS405 has since corrected."""
    t = B.retarget(ref, [("mindmaps/03-scanning/", f"mindmaps/{B.map_folder(ch)}/"), ("./scanning.html", f"./{ch.SLUG}.html"),
                         ("Chapter 3 Mindmap", f"Chapter {ch.NUMBER} Mindmap"), ("ITEM_03", f"ITEM_{ch.NUMBER:02d}")])
    import re
    t = re.sub(r'(href="%s/extra-resources/mindmaps/"\s*>)Exams(</a)' % re.escape(B.URL), r"\g<1>Mindmaps\g<2>", t)
    t = B.with_nav(t, hrefs, index, f"{B.URL}/extra-resources/mindmaps/")
    B.assert_clean(t, f"mindmap wrapper {ch.NUMBER}", "canning")
    return t


def renav(path: Path, hrefs: list[str], index: int, hub: str) -> None:
    """Rewrite only the PREVIOUS / NEXT strip of an existing page."""
    text = path.read_text(encoding="utf-8")
    new = B.with_nav(text, hrefs, index, hub)
    if new != text:
        path.write_text(new, encoding="utf-8")
        print("  re-linked", path.relative_to(B.ROOT))


def main(number: int) -> None:
    chapters = [importlib.import_module(f"cys403_study.ch{n:02d}") for n in range(1, number + 1)]
    ch = chapters[-1]
    i = number - 1
    pdf = B.BASE / "slides" / B.slides_folder(ch) / f"{B.slides_folder(ch)}.pdf"
    if not pdf.exists():
        raise SystemExit(f"{pdf.relative_to(B.ROOT)} missing")

    print(f"Chapter {number}: {extract_figures(ch)} figures extracted")
    viewer_ref, bd_ref, bdw_ref = B.REF_VIEWER.read_text(encoding="utf-8"), B.REF_BREAKDOWN.read_text(encoding="utf-8"), B.REF_BREAKDOWN_WRAPPER.read_text(encoding="utf-8")
    mapw_ref = B.REF_MAP_WRAPPER.read_text(encoding="utf-8")
    quizw_ref = B.REF_QUIZ_WRAPPER.read_text(encoding="utf-8")

    slide_hrefs = [f"{B.URL}/slides/{B.slides_folder(c)}/" for c in chapters]
    bd_hrefs = [f"{B.URL}/slide-breakdowns/{B.breakdown_folder(c)}/" for c in chapters]
    map_hrefs = [f"{B.URL}/extra-resources/mindmaps/{B.map_folder(c)}/" for c in chapters]

    slides_dir = B.BASE / "slides" / B.slides_folder(ch)
    slides_dir.joinpath("index.html").write_text(B.viewer_page(ch, viewer_ref, slide_hrefs, i), encoding="utf-8")
    bd = B.BASE / "slide-breakdowns" / B.breakdown_folder(ch)
    bd.joinpath(f"chapter-{ch.NUMBER}-{ch.SLUG}.html").write_text(B.breakdown_page(ch, bd_ref), encoding="utf-8")
    bd.joinpath("index.html").write_text(B.breakdown_wrapper(ch, bdw_ref, bd_hrefs, i), encoding="utf-8")
    mp = B.BASE / "extra-resources/mindmaps" / B.map_folder(ch)
    mp.mkdir(parents=True, exist_ok=True)
    mp.joinpath(f"{ch.SLUG}.html").write_text(clone_map(ch, chapters[i - 1]), encoding="utf-8")
    mp.joinpath("index.html").write_text(map_wrapper(ch, mapw_ref, map_hrefs, i), encoding="utf-8")

    # Quizzes: chapter quizzes in order, then the cumulative exams under their existing folders.
    extras = importlib.import_module("cys403_study.exams").EXAMS
    quizzes = [(f"{c.NUMBER:02d}-{c.SLUG}-quiz", c) for c in chapters]
    quizzes += [(f"{B.EXTRA_EXAM_START + k:02d}-{ex['slug']}", ex) for k, ex in enumerate(extras)]
    quiz_hrefs = [f"{B.URL}/exams/{folder}/" for folder, _ in quizzes]
    folder = quizzes[i][0]
    out = B.BASE / "exams" / folder
    out.mkdir(parents=True, exist_ok=True)
    name = f"Chapter {ch.NUMBER} Quiz"
    out.joinpath(f"{ch.SLUG}-quiz.html").write_text(clone_quiz(ch, chapters[i - 1], quizzes[i - 1][0], folder), encoding="utf-8")
    out.joinpath("index.html").write_text(
        B.quiz_wrapper(folder, f"{ch.SLUG}-quiz.html", name, ch.NUMBER, quizw_ref, quiz_hrefs, i), encoding="utf-8")

    # Neighbours: the previous chapter's pages and the exam after this quiz now link here.
    if i:
        prev = chapters[i - 1]
        renav(B.BASE / "slides" / B.slides_folder(prev) / "index.html", slide_hrefs, i - 1, f"{B.URL}/slides/")
        renav(B.BASE / "slide-breakdowns" / B.breakdown_folder(prev) / "index.html", bd_hrefs, i - 1, f"{B.URL}/slide-breakdowns/")
        renav(B.BASE / "extra-resources/mindmaps" / B.map_folder(prev) / "index.html", map_hrefs, i - 1, f"{B.URL}/extra-resources/mindmaps/")
        renav(B.BASE / "exams" / quizzes[i - 1][0] / "index.html", quiz_hrefs, i - 1, f"{B.URL}/exams/")
    if i + 1 < len(quizzes):
        renav(B.BASE / "exams" / quizzes[i + 1][0] / "index.html", quiz_hrefs, i + 1, f"{B.URL}/exams/")

    themed = apply_tree([slides_dir, bd, mp, out])
    print(f"Wrote chapter {number} pages; red theme applied to {len(themed)} file(s).")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        raise SystemExit(__doc__)
    main(int(sys.argv[1]))
