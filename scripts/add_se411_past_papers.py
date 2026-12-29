#!/usr/bin/env python3
"""Put the SE411 past papers on the course: preview cells, exam tiles, folders (Quizzes, Midterm 1, Finals), sidebar.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se411_past_papers.py
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se411_past_papers.py

The preview strip keeps the eight old cells and gets one per paper (re-rendered on every run). Folders are sorted by
build_exam_folders.py. Only SE411 pages are touched. Safe to run again.
"""
import hashlib
import html
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_academic_sidebar as sidebar  # noqa: E402
from build_se411_past_papers import BASE, EXAMS, PAPERS, ROOT  # noqa: E402

COURSE = EXAMS.parent
PREVIEWS = ROOT / "docs/assets/previews/se411"
CELL, OLD = 360, 8
POS = re.compile(r"(background-position:\s*0 )([\d.]+)(%)")


def read(p):
    return p.read_bytes().decode("utf-8")


def write(p, text):
    p.write_bytes(text.encode("utf-8"))


def at(i, n):
    return ("%.4f" % (100 * i / (n - 1))).rstrip("0").rstrip(".")


def cells():
    from PIL import Image
    import build_slide_hub
    names = [PREVIEWS / "exams.jpg", PREVIEWS / "exams-dark.jpg"]
    olds = [Image.open(p).convert("RGB") for p in names]
    before = olds[0].height // CELL
    total = OLD + len(PAPERS)
    news = [Image.new("RGB", (im.width, total * CELL)) for im in olds]
    for new, old in zip(news, olds):
        new.paste(old.crop((0, 0, old.width, OLD * CELL)), (0, 0))
    with build_slide_hub.Renderer() as r:
        for i, p in enumerate(PAPERS):
            for new, cell in zip(news, r.cells("html", str(EXAMS / p["slug"] / (p["file"] + ".html")))):
                new.paste(cell, (0, (OLD + i) * CELL))
    for new, path in zip(news, names):
        new.save(path, quality=72, optimize=True, progressive=True)
    return before, total


def tiles(before, total):
    ver = {n: hashlib.sha1((PREVIEWS / n).read_bytes()).hexdigest()[:8] for n in ("exams.jpg", "exams-dark.jpg")}
    pages = [EXAMS / "index.html"] + [EXAMS / g / "index.html" for g in ("chapter-quizzes", "quizzes", "midterm-1", "final")]
    for path in pages:
        if not path.exists():
            continue
        text = read(path)
        if before != total:
            text = POS.sub(lambda m: m.group(1) + at(round(float(m.group(2)) * (before - 1) / 100), total) + m.group(3), text)
        for n, v in ver.items():
            text = re.sub(r"(/assets/previews/se411/%s\?v=)[0-9a-f]+" % re.escape(n), rf"\g<1>{v}", text)
        write(path, text)
    everything = "".join(sidebar.NAV_RE.sub("", read(p)) for p in pages if p.exists())
    new = ""
    for i, p in enumerate(PAPERS):
        if f'href="{BASE}{p["slug"]}/"' in everything:
            continue
        new += (f'<a style="--strip-dark: url(&quot;/assets/previews/se411/exams-dark.jpg?v={ver["exams-dark.jpg"]}&quot;); '
                f'--strip-light: url(&quot;/assets/previews/se411/exams.jpg?v={ver["exams.jpg"]}&quot;);" href="{BASE}{p["slug"]}/" class="deck-preview">'
                f'<span class="deck-thumb" style="background-position: 0 {at(OLD + i, total)}%"></span>'
                f'<div class="deck-name">{html.escape(p["title"])}</div></a>')
    if new:  # build_exam_folders.py sorts them into their folders
        path = EXAMS / "final/index.html"
        write(path, re.sub(r'(<div class="slide-gallery-grid">)', lambda m: m.group(1) + new, read(path), count=1))


def folders():
    """Run the folder sorter, keeping the sidebar file's own line endings."""
    side = ROOT / "scripts/academic-sidebar.json"
    crlf = b"\r\n" in side.read_bytes()
    subprocess.run([sys.executable, str(ROOT / "scripts/build_exam_folders.py"), "se411"], check=True, cwd=ROOT)
    text = side.read_bytes().replace(b"\r\n", b"\n")
    data = json.loads(text)
    final = data["children"][BASE + "final/"]
    text = (json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    side.write_bytes(text.replace(b"\n", b"\r\n") if crlf else text)
    print("finals:", [x["label"] for x in final])


def side():
    data = json.loads(read(ROOT / "scripts/academic-sidebar.json"))
    done = 0
    for p in COURSE.rglob("index.html"):
        if "labs_se411" in p.parts:
            continue
        text = read(p)
        if not sidebar.NAV_RE.search(text):
            continue
        url = "/" + p.parent.relative_to(ROOT / "docs").as_posix() + "/"
        new = sidebar.NAV_RE.sub(lambda m: sidebar.render_nav(data, url), text, count=1)
        if new != text:
            write(p, new)
            done += 1
    return done


if __name__ == "__main__":
    if "--sidebar" in sys.argv:
        print("sidebar re-rendered on %d page(s)" % side())
        sys.exit()
    tiles(*cells())
    folders()
    print("sidebar re-rendered on %d page(s)" % side())
