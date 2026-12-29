#!/usr/bin/env python3
"""Put the CS210 past papers on the course: preview cells, exam tiles, folders (Chapter Quizzes, Final), sidebar.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cs210_past_papers.py [--sidebar]

Same steps as add_se411_past_papers.py, pointed at CS210. The preview strip keeps its three old cells and gets one per
paper. Only CS210 pages (and the shared academic-sidebar.json) are touched. Safe to run again.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import add_se411_past_papers as A  # noqa: E402
import build_cs210_past_papers as B  # noqa: E402

A.BASE, A.EXAMS, A.PAPERS, A.COURSE = B.BASE, B.EXAMS, B.PAPERS, B.EXAMS.parent
A.PREVIEWS, A.OLD = B.ROOT / "docs/assets/previews/cs210", 3
SIDE = B.ROOT / "scripts/academic-sidebar.json"


def tiles(before, total):
    """A.tiles, but new tiles go on the Chapter Quizzes page; build_exam_folders.py sorts them."""
    import hashlib
    import html
    ver = {n: hashlib.sha1((A.PREVIEWS / n).read_bytes()).hexdigest()[:8] for n in ("exams.jpg", "exams-dark.jpg")}
    pages = [p for p in [B.EXAMS / "index.html"] + [B.EXAMS / g / "index.html" for g in ("chapter-quizzes", "midterm-1", "final")] if p.exists()]
    for path in pages:
        text = A.read(path)
        if before != total:
            text = A.POS.sub(lambda m: m.group(1) + A.at(round(float(m.group(2)) * (before - 1) / 100), total) + m.group(3), text)
        for n, v in ver.items():
            text = re.sub(r"(/assets/previews/cs210/%s\?v=)[0-9a-f]+" % re.escape(n), rf"\g<1>{v}", text)
        A.write(path, text)
    everything = "".join(A.sidebar.NAV_RE.sub("", A.read(p)) for p in pages)
    new = "".join(
        f'<a style="--strip-dark: url(&quot;/assets/previews/cs210/exams-dark.jpg?v={ver["exams-dark.jpg"]}&quot;); '
        f'--strip-light: url(&quot;/assets/previews/cs210/exams.jpg?v={ver["exams.jpg"]}&quot;);" href="{B.BASE}{p["slug"]}/" class="deck-preview">'
        f'<span class="deck-thumb" style="background-position: 0 {A.at(A.OLD + i, total)}%"></span>'
        f'<div class="deck-name">{html.escape(p["title"])}</div></a>'
        for i, p in enumerate(B.PAPERS) if f'href="{B.BASE}{p["slug"]}/"' not in everything)
    if new:
        path = B.EXAMS / "chapter-quizzes/index.html"
        A.write(path, re.sub(r'(<div class="slide-gallery-grid">)', lambda m: m.group(1) + new, A.read(path), count=1))


def folders():
    raw = SIDE.read_bytes()
    subprocess.run([sys.executable, str(B.ROOT / "scripts/build_exam_folders.py"), "cs210"], check=True, cwd=B.ROOT)
    data = json.loads(SIDE.read_bytes())
    old = json.loads(raw)
    keep = lambda d: {k: v for k, v in d["children"].items() if not k.startswith(B.BASE)}  # noqa: E731
    assert keep(data) == keep(old), "another course's sidebar changed"
    text = (json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    SIDE.write_bytes(text.replace(b"\n", b"\r\n") if b"\r\n" in raw else text)
    subprocess.run("npx --no-install prettier --write " + " ".join('"%s"' % p.relative_to(B.ROOT).as_posix() for p in [B.EXAMS / "index.html"] + [
        B.EXAMS / g / "index.html" for g in ("chapter-quizzes", "midterm-1", "final")]), shell=True, check=True, cwd=B.ROOT, stdout=subprocess.DEVNULL)


if __name__ == "__main__":
    if "--sidebar" not in sys.argv:
        tiles(*A.cells())
        folders()
    print("sidebar re-rendered on %d page(s)" % A.side())
