#!/usr/bin/env python3
"""Build the SE371 exams: coding quizzes in a VS Code-style page that check the code line by line.

Questions live in scripts/se371_exams/ (kit.py explains the building blocks). The page is
docs/javascripts/code-exam.js, the grading docs/javascripts/code-exam-check.js.

    PYTHONUTF8=1 python3 scripts/build_se371_exams.py

Writes exams/<slug>/<slug>.html (the exam), exams/<slug>/index.html (its site page) and the
Exams listing, then sorts the listing into folders with build_exam_folders.py. Stamp the sidebar
afterwards with build_academic_sidebar.py. Thumbnails are docs/assets/previews/se371/exams*.jpg,
one 480x360 cell per exam in the order below.
"""
import hashlib
import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from se371_exams import hints, html_css, js_dom, kit, past_finals, past_quizzes, server  # noqa: E402

DOCS = ROOT / "docs"
URL = "/academics/software-engineering/se371/exams/"
EXAMS = DOCS / URL.strip("/")
WRAPPER = DOCS / "academics/software-engineering/se423/exams/03-estimation-quiz/index.html"
SITE = "https://shoug-tech.com"
VERSION = 3

# slug, title, minutes, questions
ALL = [
    ("01-html-quiz", "HTML Quiz - Chapter 2", 75, html_css.html_quiz),
    ("02-css-quiz", "CSS Quiz - Chapter 3", 60, html_css.css_quiz),
    ("03-javascript-quiz", "JavaScript Quiz - Chapter 4", 75, js_dom.js_quiz),
    ("04-dom-and-events-quiz", "DOM and Events Quiz - Chapter 5", 75, js_dom.dom_quiz),
    ("05-node-and-express-quiz", "Node and Express Quiz - Chapter 6", 60, server.node_quiz),
    ("06-databases-quiz", "Databases Quiz - Chapter 7", 75, server.db_quiz),
    ("07-quiz-1-practice", "Quiz 1 Practice - Chapters 1 to 3", 60, html_css.quiz1),
    ("08-quiz-2-practice", "Quiz 2 Practice - Chapters 4 and 5", 45, js_dom.quiz2),
    ("09-major-exam-practice", "Major Exam Practice - Chapters 5 and 6", 90, server.major),
    ("10-final-exam-practice", "Final Exam Practice - Chapters 2 to 7", 120, server.final),
    ("11-quiz-1-252-past-paper", "Quiz 1 Past Paper - Term 252", 80, past_quizzes.quiz1_252),
    ("12-quiz-2-past-paper", "Quiz 2 Past Paper", 30, past_quizzes.quiz2_past),
    ("13-final-222-past-paper", "Final Exam Past Paper - Term 222", 180, past_finals.final_222),
    ("14-final-241-past-paper", "Final Exam Past Paper - Term 241", 180, past_finals.final_241),
    ("15-final-242-past-paper", "Final Exam Past Paper - Term 242", 180, past_finals.final_242),
    ("16-final-252-reconstructed", "Final Exam Term 252 - Student Reconstruction", 180, past_finals.final_252),
]
E_ = html.escape

for _slug, _title, _minutes, _questions in ALL:
    hints.add_hints(_slug, _questions)


def validate(slug, questions):
    for n, q in enumerate(questions, 1):
        names = [f["name"] for f in q["files"]]
        editable = [f["name"] for f in q["files"] if not f["locked"]]
        assert sorted(q["solution"]) == sorted(editable), f"{slug} q{n}: solution files {sorted(q['solution'])} != {editable}"
        main_file = (q.get("run") or {}).get("main")
        assert main_file is None or main_file in editable, f"{slug} q{n}: main file {main_file} is not one the student edits"
        for s in q["steps"]:
            assert s["checks"], f"{slug} q{n}: a step has no check"
            for c in s["checks"]:
                assert c.get("file", editable[0]) in names, f"{slug} q{n}: unknown file {c['file']}"


def exam_page(slug, title, minutes, questions):
    data = {"id": slug, "title": "SE371 · " + title, "minutes": minutes, "questions": questions,
            "skeleton": kit.page("  ")}
    blob = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
    desc = f"SE371 {title}: write real code in a VS Code-style editor and have every line checked."
    url = f"{SITE}{URL}{slug}/{slug}.html"
    return f"""<!DOCTYPE html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SE371 | {E_(title)}</title>
    <meta name="description" content="{E_(desc)}" />
    <link rel="canonical" href="{url}" />
    <meta property="og:title" content="SE371 | {E_(title)}" />
    <meta property="og:description" content="{E_(desc)}" />
    <meta property="og:url" content="{url}" />
    <meta property="og:type" content="article" />
    <meta property="og:image" content="{SITE}/assets/og-banner.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" type="image/png" sizes="256x256" href="/assets/shoug-favicon-v4.png" />
    <script>
      try {{
        document.documentElement.setAttribute("data-theme", localStorage.getItem("shoug-theme") === "light" ? "light" : "dark");
      }} catch (e) {{}}
    </script>
    <link rel="stylesheet" href="/styles/code-exam.css?v={VERSION}" />
  </head>
  <body>
    <main id="app"></main>
    <noscript>This exam needs JavaScript to run the editor.</noscript>
    <script type="application/json" id="exam-data">{blob}</script>
    <script src="/javascripts/vendor/acorn-8.js"></script>
    <script src="/javascripts/vendor/emmet-monaco-5.5.0.min.js"></script>
    <script src="/javascripts/code-exam-check.js?v={VERSION}"></script>
    <script src="/javascripts/code-exam.js?v={VERSION}"></script>
  </body>
</html>
"""


def wrapper(i, template):
    """The site page around an exam, from a sibling course's page so header, sidebar and footer match."""
    slug, title, *_ = ALL[i]
    old_slug, old_title = "03-estimation-quiz", "Estimation Quiz - Chapter 6"
    # Neighbours first: their links sit in the nav strip we are about to rewrite.
    strip = '<div class="nav-strip">'
    for j, cls, label in ((i - 1, "prev", "&lt;- PREVIOUS"), (i + 1, "next", "NEXT -&gt;")):
        if 0 <= j < len(ALL):
            strip += f'<a href="{URL}{ALL[j][0]}/" class="nav-link {cls}">{label}</a>'
    t, n = re.subn(r'<div class="nav-strip">.*?</div>', lambda m: strip + "</div>", template, count=1, flags=re.S)
    assert n == 1
    t, n = re.subn(r'<div class="ch-label">.*?</div>', f'<div class="ch-label">ITEM_{i + 1:02d} // EXAMS</div>', t, count=1, flags=re.S)
    assert n == 1
    head, body = t.split("</head>", 1)
    main = body.index("<main")
    keep, body = body[:main], body[main:]
    swap = lambda s: (s.replace(old_slug, slug).replace(old_title, title)
                      .replace("/se423/", "/se371/").replace("SE423", "SE371"))
    # The exam lays itself out to the frame's height, so the frame must be tall and full width.
    style = "<style>.embed-container iframe.legacy-html-frame{height:max(720px,calc(100vh - 90px)) !important;min-height:0 !important}</style>"
    out = swap(head) + style + "\n  </head>" + keep + swap(body)
    assert "se423/exams" not in swap(body), "a link to SE423 is left"
    return out


def listing(text):
    """The Exams page with a preview tile per exam (build_exam_folders.py then sorts them)."""
    ver = lambda f: hashlib.md5((DOCS / f"assets/previews/se371/{f}").read_bytes()).hexdigest()[:8]
    strip = (f"--strip-dark: url(&quot;/assets/previews/se371/exams-dark.jpg?v={ver('exams-dark.jpg')}&quot;); "
             f"--strip-light: url(&quot;/assets/previews/se371/exams.jpg?v={ver('exams.jpg')}&quot;);")
    tiles = "".join(
        f'<a style="{strip}" href="{URL}{slug}/" class="deck-preview"><span class="deck-thumb" '
        f'style="background-position: 0 {i * 100 / (len(ALL) - 1):.4f}%"></span><div class="deck-name">{E_(title)}</div></a>'
        for i, (slug, title, *_) in enumerate(ALL))
    grid = ('<div class="directory-container slide-hub" data-preview-grid><section class="slide-gallery">'
            f'<div class="slide-gallery-grid">{tiles}</div></section></div>')
    if "coming-soon-container" in text:
        text = re.sub(r'<div class="coming-soon-container".*?(?=<footer class="shoug-site-footer")', lambda m: grid + "\n\n        ", text, flags=re.S)
        # The grid's styles come from a page that already has one.
        donor = (WRAPPER.parents[1] / "index.html").read_text(encoding="utf-8")
        css = next(s for s in re.findall(r"<style[^>]*>.*?</style>", donor, re.S) if ".deck-thumb" in s)
        rules = css[css.index(">") + 1:css.rindex("<")]
        at = rules.index(".directory-container.slide-hub") if ".directory-container.slide-hub" in rules else 0
        text = text.replace("</head>", f'<style id="exam-gallery-style">{rules[at:]}</style>\n  </head>', 1)
    else:
        text = re.sub(r'<div\s+class="directory-container slide-hub".*?(?=<footer class="shoug-site-footer")', lambda m: grid + "\n\n        ", text, flags=re.S)
    return text


def main():
    template = WRAPPER.read_text(encoding="utf-8")
    for i, (slug, title, minutes, questions) in enumerate(ALL):
        validate(slug, questions)
        out = EXAMS / slug
        out.mkdir(parents=True, exist_ok=True)
        (out / f"{slug}.html").write_text(exam_page(slug, title, minutes, questions), encoding="utf-8", newline="\n")
        (out / "index.html").write_text(wrapper(i, template), encoding="utf-8", newline="\n")
        marks = sum(len(s["checks"]) for q in questions for s in q["steps"])
        print(f"{slug:28} {len(questions)} questions, {marks} marks")
    if not (DOCS / "assets/previews/se371/exams.jpg").exists():
        print("No thumbnails yet: listing not written")
        return
    index = EXAMS / "index.html"
    index.write_text(listing(index.read_text(encoding="utf-8")), encoding="utf-8", newline="\n")
    subprocess.run([sys.executable, str(ROOT / "scripts/build_exam_folders.py"), "se371"], check=True)


if __name__ == "__main__":
    main()
