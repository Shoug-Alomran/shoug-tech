#!/usr/bin/env python3
"""Add the CS210 past-paper questions to the slide breakdowns: one box at the end of the section each question tests.

The pages are edited in place, never rebuilt; every run replaces the boxes it added before.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cs210_past_to_breakdowns.py [--dry-run]
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from add_cs210_past_to_annotated import close_of  # noqa: E402
from cs210_annotated.past import EXAMS, grouped, questions  # noqa: E402
from cs210_annotated.past_papers import blocks, shown  # noqa: E402
from se411_annotated.kit import e, inline  # noqa: E402

COURSE = ROOT / "docs/academics/computer-science/cs210"
BLOCK = re.compile(r"\n?[ \t]*<!-- past-exam-qs -->.*?<!-- /past-exam-qs -->", re.S)
STYLE_RE = re.compile(r'\n?[ \t]*<style id="past-exam-qs-style">.*?</style>', re.S)
STYLE = """<style id="past-exam-qs-style">
      .past-exam-qs { margin: 1.6rem 0 0.6rem; padding: 1rem 1.1rem; border: 1px solid var(--accent-line); border-left: 4px solid var(--accent); border-radius: var(--r-md); background: var(--surface); }
      .past-exam-qs-title { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent-ink); margin-bottom: 0.5rem; }
      .past-exam-q { border-top: 1px solid var(--border); padding: 0.55rem 0; min-width: 0; }
      .past-exam-q:first-of-type { border-top: 0; }
      .past-exam-q > summary { cursor: pointer; list-style: none; color: var(--text); line-height: 1.6; }
      .past-exam-q > summary::-webkit-details-marker { display: none; }
      .past-exam-q > summary::before { content: "+"; display: inline-block; width: 1.1em; color: var(--accent-ink); font-weight: 700; }
      .past-exam-q[open] > summary::before { content: "−"; }
      .past-exam-q .pq-src { display: inline-block; margin-right: 0.45rem; padding: 0.05rem 0.5rem; border-radius: 999px; background: var(--accent-soft); color: var(--accent-ink); font-size: 0.76rem; font-weight: 600; }
      .past-exam-q .pq-body { margin: 0.5rem 0 0.2rem 1.1em; min-width: 0; }
      .past-exam-q .pq-body p { margin: 0.4rem 0; }
      .past-exam-q .pq-opts { margin: 0.3rem 0 0.5rem; padding-left: 1.4rem; }
      .past-exam-q .pq-opts li { list-style: upper-alpha; }
      .past-exam-q pre { margin: 0.5rem 0; padding: 0.7rem 0.8rem; border: 1px solid var(--border); border-radius: 8px; background: var(--code-bg); color: var(--code-color); font: 0.82rem/1.6 var(--mono); white-space: pre; overflow-x: auto; }
      .past-exam-q pre code { background: none; border: 0; padding: 0; color: inherit; font: inherit; white-space: inherit; }
      .past-exam-q table { display: block; width: auto; max-width: 100%; min-width: 0; overflow-x: auto; border-collapse: collapse; font-size: 0.85rem; margin: 0.5rem 0; }
      .past-exam-q :is(th, td) { border: 1px solid var(--border2); padding: 0.25rem 0.5rem; text-align: center; }
      .past-exam-q .pq-answer { margin-top: 0.6rem; }
      .past-exam-q .pq-answer > summary { cursor: pointer; color: var(--accent-ink); font-weight: 600; }
      .past-exam-q .pq-link { font-size: 0.85rem; }
      .past-exam-q svg.fig { color: var(--text); }
    </style>"""


def card(x):
    it = x["it"]
    body = it.get("fig", "")
    if it["desc"] and not shown(it):
        body += "<p>%s</p>" % e(it["desc"])
    if it["code"]:
        body += "<pre><code>%s</code></pre>" % e(it["code"])
    if it["type"] == "mcq":
        figs = it.get("optfigs") or [""] * 4
        body += '<ol class="pq-opts">%s</ol>' % "".join("<li>%s%s</li>" % (inline(o), f) for o, f in zip(it["opts"], figs))
        answer = "<p><strong>%s. %s</strong></p><p>%s</p>" % ("ABCD"[it["a"]], inline(it["opts"][it["a"]]), inline(it["why"]))
    else:
        answer = "<p><strong>Your answer needs</strong></p><ul>%s</ul>%s" % ("".join("<li>%s</li>" % inline(g[0]) for g in it["groups"]), blocks(it["model"]))
    deck = next((COURSE / "annotated-slides").glob("%02d-*" % x["deck"])).name
    papers = " and ".join('<a href="%s%s/" target="_top">%s</a>, %s' % (EXAMS, slug, e(label), num) for label, slug, num in grouped(x))
    q = inline(it["q"])
    first, _, rest = q.partition("\n")
    if rest:
        body = "<p>%s</p>" % rest.replace("\n", "<br>") + body
    return ('<details class="past-exam-q"><summary><span class="pq-src">%s</span>%s</summary><div class="pq-body">%s'
            '<details class="pq-answer"><summary>Show the answer</summary>%s</details><p class="pq-link">From %s · '
            '<a href="/academics/computer-science/cs210/annotated-slides/%s/?slide=%d" target="_top">see slide %d</a></p></div></details>' % (
                e(" · ".join("%s, %s" % (a, n) for a, _, n in grouped(x))), first, body, answer, papers, deck, x["slide"], x["slide"]))


def end_of(page, sid):
    """Where the content of a section ends: its own closing tag, its wrapper's, or the next heading."""
    m = re.search(r'<(section|div|h2)\b[^>]*\bid="%s"[^>]*>' % re.escape(sid), page)
    assert m, sid
    if m.group(1) != "h2":
        return close_of(page, m.start(), m.group(1))
    wrap = re.search(r'<div class="section">\s*$', page[:m.start()])
    if wrap:
        return close_of(page, wrap.start(), "div")
    nxt = re.compile(r"(?:<!--[^>]*-->\s*)?<h2\b").search(page, m.end())
    gap = page[m.start():nxt.start()]
    assert len(re.findall(r"<div\b", gap)) == gap.count("</div"), "unbalanced " + sid
    return nxt.start()


def main():
    dry, by, total, none = "--dry-run" in sys.argv, {}, 0, []
    for x in questions():
        if x["place"]:
            page, sid = x["place"].split("#")
            by.setdefault(page, {}).setdefault(sid, []).append(x)
        else:
            none.append(x)
    for n in sorted(by):
        folder = next((COURSE / "slide-breakdowns").glob(n + "-*"))
        path = next(p for p in folder.glob("*.html") if p.name != "index.html")
        raw = path.read_bytes().decode("utf-8")
        page = STYLE_RE.sub("", BLOCK.sub("", raw.replace("\r\n", "\n")))
        for sid, xs in by[n].items():
            at = end_of(page, sid)
            box = '<!-- past-exam-qs --><div class="past-exam-qs"><div class="past-exam-qs-title">Past exam questions</div>%s</div><!-- /past-exam-qs -->' % "".join(card(x) for x in xs)
            page = page[:at].rstrip() + "\n        " + box + "\n      " + page[at:]
            total += len(xs)
        head = page.index("</head>")
        page = page[:head].rstrip() + "\n    " + STYLE + "\n  " + page[head:]
        if not dry:
            path.write_bytes((page.replace("\n", "\r\n") if "\r\n" in raw else page).encode("utf-8"))
        print(folder.name, {k: len(v) for k, v in by[n].items()})
    print("%d questions placed, %d on topics without a breakdown page" % (total, len(none)))


if __name__ == "__main__":
    main()
