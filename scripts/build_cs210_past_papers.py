#!/usr/bin/env python3
"""Build the CS210 past-paper exam pages from scripts/cs210_annotated/past_papers.py.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_cs210_past_papers.py           # the four exam folders + engine
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cs210_past_papers.py             # tiles, folders, previews, sidebar
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cs210_past_to_annotated.py       # then install_annotated_study.py cs210
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cs210_past_to_breakdowns.py
    node scripts/build-mock-exam-banks.js cs210
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/cs210_annotated/check_exams.py       # grading check in a browser

Page layout and engine come from SE411 (build_se411_past_papers.py, se411_annotated/engine.py). The CS210 engine adds
figures (fig, optfigs), a "how to type this" line (how) and models that hold code or drawings (sol instead of model,
so the mock exam builder, which flattens code, leaves those questions out). Safe to run again.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_se411_past_papers as S  # noqa: E402
from cs210_annotated.past_papers import PAPERS, blocks, concept, shown  # noqa: E402
from se411_annotated import engine  # noqa: E402
from se411_annotated.kit import e, inline, plain  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
EXAMS = ROOT / "docs/academics/computer-science/cs210/exams"
BASE = "/academics/computer-science/cs210/exams/"
FIRST = 4  # these papers follow 01-midterm-1, 02-quiz-1, 03-quiz-2

CSS = """
      .q-text .fig-text, .opt .fig-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      .opt { position: relative; }
      svg.fig { color: var(--text); }
      .how { margin: 6px 0; font-size: 14px; color: var(--text2, var(--muted)); }
"""


def swap(s, *pairs):
    for a, b in pairs:
        assert a in s, a
        s = s.replace(a, b)
    return s


def make_engine():
    src = (ROOT / "docs/academics/software-engineering/se401/exams/past-paper.js").read_text(encoding="utf-8")
    src = re.sub(r"\bit\.c\b", "it.concept", engine.make(src))  # the mock exam builder reads "c" as an answer
    return swap(src,
                ("/* SE411 past-paper engine. Made from se401/exams/past-paper.js by scripts/se411_annotated/engine.py: change it there.",
                 "/* CS210 past-paper engine. Made from se401/exams/past-paper.js by scripts/build_cs210_past_papers.py: change it there.\n   Extra fields: fig and optfigs (inline SVG), how (typing hint), sol (a model with code or drawings)."),
                ('"se411-paper-"', '"cs210-paper-"'),
                ('model(it.model)', 'model(it.sol || it.model)'),
                ('(it.code ? "<pre class=\'code\'><code>" + esc(it.code) + "</code></pre>" : "")',
                 '(it.fig || "") + (it.code ? "<pre class=\'code\'><code>" + esc(it.code) + "</code></pre>" : "") + '
                 '(it.how ? "<p class=\'how\'><b>On this page:</b> " + it.how + "</p>" : "")'),
                ("""              "</span><span>" +\n              o +""", """              "</span><span>" +\n              ((it.optfigs && it.optfigs[k]) || "") +\n              o +"""))


def figtext(it):
    if not it["desc"]:
        return ""
    return ' <span class="fig-text">(%s)</span>' % e(it["desc"]) if shown(it) else "<br>" + e(it["desc"])


def pack(parts):
    out = []
    for p in parts:
        items = []
        for it in p["items"]:
            x = {"type": it["type"], "q": inline(it["q"]).replace("\n", "<br>") + figtext(it), "pts": it["pts"], "concept": concept(it), "ch": "Ch %d" % it["at"][0]}
            for k in ("fig", "code", "how", "optfigs", "start"):
                if it.get(k):
                    x[k] = it[k]
            if it["type"] == "mcq":
                x.update(opts=['<span class="fig-text">%s</span>' % inline(o) if it.get("optfigs") else inline(o) for o in it["opts"]], a=it["a"], why=inline(it["why"]))
            else:
                x.update(groups=it["groups"], brief=True)
                x["sol" if "```" in it["model"] or "<svg" in it["model"] else "model"] = blocks(it["model"])
            items.append(x)
        out.append({"title": p["title"], "intro": "", "items": items})
    return out


def describe(p):
    return f"CS210 {p['title']}: the real past paper as an interactive exam, with an answer and explanation for every question."


def page(p, parts):
    title = "CS210 | " + p["title"]
    return swap(S.page(p, parts, S.analytics(title, plain(p["lede"]))),
                ("SE411 · Software Construction", "CS210 · Data Structures and Algorithms"), ("SE411", "CS210"),
                (S.BASE, BASE), ("    </style>", CSS + "    </style>"))


def wrapper(p, n, prev, nxt, template):
    s = swap(template, ("03-quiz-2/quiz-2.html", f"{p['slug']}/{p['file']}.html"), (BASE + "03-quiz-2/", BASE + p["slug"] + "/"),
             ("CS210 | Quiz 2 exam material from Shoug&#x27;s Digital Garden.", e(describe(p))), ("Quiz 2", e(p["title"])), ("ITEM_03 // EXAMS", "ITEM_%02d // EXAMS" % n))
    s = re.sub(r'href="[^"]+"(\s+class="nav-link prev")', 'href="%s%s/"\\1' % (BASE, prev), s)
    return re.sub(r'href="[^"]+"(\s+class="nav-link next")', 'href="%s"\\1' % (BASE + (nxt + "/" if nxt else "")), s)


def main():
    (EXAMS / "past-paper.js").write_text(make_engine(), encoding="utf-8", newline="\n")
    made = [EXAMS / "past-paper.js"]
    old = EXAMS / "03-quiz-2/index.html"
    text = old.read_bytes().decode("utf-8")
    template = text
    old.write_bytes(re.sub(r'href="[^"]+"(\s+class="nav-link next")', 'href="%s%s/"\\1' % (BASE, PAPERS[0]["slug"]), text).encode("utf-8"))
    for i, p in enumerate(PAPERS):
        parts, d = p["parts"](), EXAMS / p["slug"]
        d.mkdir(exist_ok=True)
        (d / f"{p['file']}-bank.js").write_text(
            f"/* CS210 {p['title']}: generated by scripts/build_cs210_past_papers.py. Edit scripts/cs210_annotated/past_papers.py, not this file. */\nwindow.PAPER = "
            + json.dumps({"id": p["file"], "parts": pack(parts)}, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8", newline="\n")
        (d / f"{p['file']}.html").write_text(page(p, parts), encoding="utf-8", newline="\n")
        (d / "index.html").write_text(wrapper(p, FIRST + i, PAPERS[i - 1]["slug"] if i else "03-quiz-2", PAPERS[i + 1]["slug"] if i + 1 < len(PAPERS) else "", template), encoding="utf-8", newline="\n")
        made += [d / f"{p['file']}-bank.js", d / f"{p['file']}.html"]
        print(f"{p['slug']}: {sum(len(x['items']) for x in parts)} questions, {sum(it['pts'] for x in parts for it in x['items']):g} marks")
    subprocess.run("npx --no-install prettier --write " + " ".join(x.relative_to(ROOT).as_posix() for x in made), shell=True, check=True, cwd=ROOT, stdout=subprocess.DEVNULL)


if __name__ == "__main__":
    main()
