#!/usr/bin/env python3
"""Splice the CS210 past-paper questions into the live annotated decks, on the slide each one tests.

The decks are never rebuilt. Each added card sits between <!-- past210 --> markers and is replaced on every run.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cs210_past_to_annotated.py [--dry-run]
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/install_annotated_study.py cs210      (then: tags data-qid)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from annotated_page import e, pick_html, rich  # noqa: E402
from cs210_annotated.past import EXAMS, grouped, questions  # noqa: E402
from cs210_annotated.past_papers import blocks, shown  # noqa: E402

BASE = ROOT / "docs/academics/computer-science/cs210/annotated-slides"
CARD = re.compile(r'<section class="card(?: bare)?" id="slide-(\d+)" data-slide="\d+">')
OLD = re.compile(r"\n[ \t]*<!-- past210 -->.*?<!-- /past210 -->", re.S)
STYLE_RE = re.compile(r'\n?[ \t]*<style id="past210-style">.*?</style>', re.S)
STYLE = """<style id="past210-style">
      .q.past .fig-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      .q.past { position: relative; }
      .q.past table { display: block; max-width: 100%; overflow-x: auto; border-collapse: collapse; margin: 8px 0; font-size: 0.85em; }
      .q.past :is(th, td) { border: 1px solid currentColor; padding: 2px 7px; text-align: center; }
    </style>"""
PRE = '<pre style="white-space: pre-wrap; overflow-wrap: anywhere"><code style="padding: 0">'
CODE = '<br><code style="display: block; white-space: pre-wrap; overflow-wrap: anywhere; margin: 6px 0">%s</code>'


def card(x, k):
    it = x["it"]
    papers = " · ".join('<a href="%s%s/" target="_top">%s</a> %s' % (EXAMS, slug, e(label), e(num)) for label, slug, num in grouped(x))
    q = rich(it["q"]).replace("\n", "<br>")
    if it["desc"]:
        q += ' <span class="fig-text">(%s)</span>' % e(it["desc"]) if shown(it) else "<br>" + e(it["desc"])
    if it["code"]:
        q += CODE % e(it["code"])
    head = '<header><span class="tag past">Past exam · %s</span><span class="qn">Q%d</span></header><p>%s</p>%s' % (papers, k, q, it.get("fig", ""))
    if it["type"] == "mcq":
        body, kind = pick_html({"opts": it["opts"], "a": it["a"], "why": it["why"], "q": it["q"], "kind": "past"}), "pick"
    else:
        body, kind = ('<textarea rows="3" aria-label="Your answer to Q%d" placeholder="Write your answer, then compare."></textarea>'
                      "<details><summary>Compare with the model answer</summary>%s</details>" % (k, blocks(it["model"]).replace("<pre><code>", PRE))), "written"
    return '<!-- past210 --><article class="q %s past">%s%s</article><!-- /past210 -->' % (kind, head, body)


def close_of(page, start, tag="section"):
    """Index of the </tag> that closes the element opening at start."""
    depth = 0
    for m in re.compile(r"<(/?)%s\b[^>]*>" % tag).finditer(page, start):
        depth += -1 if m.group(1) else 1
        if not depth:
            return m.start()
    raise ValueError(start)


def splice(page, n, items):
    start = next(m.start() for m in CARD.finditer(page) if int(m.group(1)) == n)
    end = close_of(page, start) + len("</section>")
    sect = page[start:end]
    title = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", re.search(r"<h3>(.*?)</h3>", sect, re.S).group(1))).strip()
    first = len(re.findall(r'class="qn"', sect)) + 1
    blob = "".join("\n              " + card(x, first + i) for i, x in enumerate(items))
    if 'class="exam"' in sect:
        at = close_of(sect, sect.index('<section class="exam"'))
        sect = sect[:at].rstrip() + blob + "\n            " + sect[at:]
    else:
        exam = '<section class="exam" aria-label="Exam practice for slide %d">\n              <h4>Exam angle</h4>%s\n            </section>' % (n, blob)
        notes = '<div class="notes" id="notes-%d">' % n
        if notes in sect:
            at = close_of(sect, sect.index(notes), "div")
            sect = sect[:at].rstrip() + "\n            " + exam + "\n          " + sect[at:]
        else:
            assert "card bare" in sect, n
            sect = sect.replace('<section class="card bare"', '<section class="card"', 1)
            sect = re.sub(r"(<h3>.*?</h3>)", lambda m: m.group(1) + (
                '\n          <button\n            type="button"\n            class="note-toggle"\n            aria-expanded="true"\n'
                '            aria-controls="notes-%d"\n          >\n            Hide notes\n          </button>' % n), sect, count=1, flags=re.S)
            at = sect.index("</figure>") + len("</figure>")
            sect = sect[:at] + "\n          " + notes + "\n            " + exam + "\n          </div>" + sect[at:]
    return page[:start] + sect + page[end:], title


def main():
    dry, total, places = "--dry-run" in sys.argv, 0, {}
    for x in questions():
        places.setdefault(x["deck"], {}).setdefault(x["slide"], []).append(x)
    for deck in sorted(places):
        folder = next(BASE.glob("%02d-*" % deck))
        path = folder / (folder.name[3:] + ".html")
        raw = path.read_bytes().decode("utf-8")
        page = STYLE_RE.sub("", OLD.sub("", raw.replace("\r\n", "\n")))
        print(folder.name)
        for n in sorted(places[deck]):
            page, title = splice(page, n, places[deck][n])
            total += len(places[deck][n])
            print("  slide %d (%s): %s" % (n, title[:60], "; ".join(" + ".join("%s %s" % (a, c) for a, _, c in grouped(x)) for x in places[deck][n])))
        head = page.index("</head>")
        page = page[:head].rstrip() + "\n    " + STYLE + "\n  " + page[head:]
        if not dry:
            path.write_bytes((page.replace("\n", "\r\n") if "\r\n" in raw else page).encode("utf-8"))
    print("%d question cards%s" % (total, " (dry run)" if dry else ""))


if __name__ == "__main__":
    main()
