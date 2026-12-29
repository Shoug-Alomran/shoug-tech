#!/usr/bin/env python3
"""Finish the SE401 Final Exam (252) page: exams/16-final-252/.

build_se401_past_papers.py 16-final-252 writes the bank and the standalone page. This then
- clones the site wrapper from the live 15-past-exam-mcq-and-fill-in wrapper and links the two;
- copies the meta tags and analytics snippet the live standalone pages carry;
- adds the paper to academic-sidebar.json, to the final/ folder page and to the hub's count;
- adds one cell to the exams.jpg / exams-dark.jpg preview strips and re-points every tile;
- re-renders the sidebar on the SE401 pages only.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se401_past_papers.py 16-final-252
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se401_final_252.py

Safe to run again: tiles, cells and entries are added once.
"""
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_academic_sidebar as sidebar  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
COURSE = ROOT / "docs/academics/software-engineering/se401"
EXAMS = COURSE / "exams"
URL = "/academics/software-engineering/se401/exams/"
OLD, OLD_FILE, OLD_TITLE = "15-past-exam-mcq-and-fill-in", "past-exam-mcq-and-fill-in", "Final Exam - MCQ and Fill in the Blanks"
NEW, NEW_FILE, NEW_TITLE = "16-final-252", "final-252", "Final Exam (252)"
PREVIEWS = ROOT / "docs/assets/previews/se401"
CELL = 360
PAGES = [EXAMS / "index.html", EXAMS / "final/index.html", EXAMS / "chapter-quizzes/index.html"]
TILE = re.compile(r'<a\s+style="\s*--strip-dark:.*?</a\s*>', re.S)
POS = re.compile(r"background-position: 0 ([\d.]+)%")


def read(p):
    return p.read_bytes().decode("utf-8")


def write(p, text):
    p.write_bytes(text.encode("utf-8"))


def swap(text):
    return text.replace(OLD, NEW).replace(OLD_FILE, NEW_FILE).replace(OLD_TITLE, NEW_TITLE)


def pages():
    old = read(EXAMS / OLD / "index.html")
    nav = sidebar.NAV_RE.search(old)
    page = swap(old[:nav.start()]) + nav.group(0) + swap(old[nav.end():])
    page = page.replace("ITEM_14 // EXAMS", "ITEM_15 // EXAMS")
    page = re.sub(r'href="[^"]*"(\s*class="nav-link prev")', rf'href="{URL}{OLD}/"\1', page)
    page = re.sub(r'href="[^"]*"(\s*class="nav-link next")', rf'href="{URL}{NEW}/"\1', page)
    write(EXAMS / NEW / "index.html", page)
    write(EXAMS / OLD / "index.html", re.sub(r'href="[^"]*"(\s*class="nav-link next")', rf'href="{URL}{NEW}/"\1', old))
    # Meta tags and analytics from the live sibling.
    alone = EXAMS / NEW / f"{NEW_FILE}.html"
    text = read(alone)
    if "clarity.ms" not in text:
        ref = read(EXAMS / OLD / f"{OLD_FILE}.html")
        tail = ref[re.search(r'<meta\s+name="twitter:title"', ref).start():ref.index("</head>")]
        text = text.replace("</head>", "  " + swap(tail).strip() + "\n  </head>", 1)
        write(alone, text)
    subprocess.run("npx --no-install prettier --write %s/%s.html %s/%s-bank.js" % (
        (EXAMS / NEW).relative_to(ROOT).as_posix(), NEW_FILE, (EXAMS / NEW).relative_to(ROOT).as_posix(), NEW_FILE),
        shell=True, check=True, cwd=ROOT, stdout=subprocess.DEVNULL)


def cells():
    from PIL import Image
    light, dark = PREVIEWS / "exams.jpg", PREVIEWS / "exams-dark.jpg"
    a, b = Image.open(light).convert("RGB"), Image.open(dark).convert("RGB")
    old = a.height // CELL
    if old >= 16:
        return old, old
    import build_slide_hub
    with build_slide_hub.Renderer() as r:
        one, two = r.cells("html", str(EXAMS / NEW / f"{NEW_FILE}.html"))
    for img, cell, path in ((a, one, light), (b, two, dark)):
        big = img.crop((0, 0, img.width, img.height + CELL))
        big.paste(cell, (0, old * CELL))
        big.save(path, quality=72, optimize=True, progressive=True)
    return old, old + 1


def tiles(old, new):
    def at(i):
        return ("%.4f" % (100 * i / (new - 1))).rstrip("0").rstrip(".")
    vers = {n: hashlib.sha1((PREVIEWS / n).read_bytes()).hexdigest()[:8] for n in ("exams.jpg", "exams-dark.jpg")}
    for path in PAGES:
        text = read(path)
        if old != new:
            text = POS.sub(lambda m: f"background-position: 0 {at(round(float(m.group(1)) * (old - 1) / 100))}%", text)
        if path.parent.name == "final" and f'href="{URL}{NEW}/"' not in sidebar.NAV_RE.sub("", text):
            last = list(TILE.finditer(text))[-1]
            tile = swap(last.group(0))
            tile = POS.sub(f"background-position: 0 {at(new - 1)}%", tile)
            text = text[:last.end()] + tile + text[last.end():]
        if path.parent.name == "exams":
            text = re.sub(r'(data-exam-group="final".*?exam-folder-count">· )\d+( exams)', r"\g<1>3\2", text, count=1, flags=re.S)
        for n, v in vers.items():
            text = re.sub(r"(/assets/previews/se401/%s\?v=)[0-9a-f]+" % re.escape(n), rf"\g<1>{v}", text)
        write(path, text)


def side():
    path = ROOT / "scripts/academic-sidebar.json"
    raw = read(path)
    data = json.loads(raw)
    items = data["children"][URL + "final/"]
    if not any(i["url"] == f"{URL}{NEW}/" for i in items):
        items.append({"url": f"{URL}{NEW}/", "attrs": "", "label": NEW_TITLE})
        out = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
        write(path, out.replace("\n", "\r\n") if "\r\n" in raw else out)
    done = 0
    for p in COURSE.rglob("index.html"):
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
    pages()
    counts = cells()
    tiles(*counts)
    print("strip cells %d -> %d; sidebar re-rendered on %d page(s)" % (*counts, side()))
