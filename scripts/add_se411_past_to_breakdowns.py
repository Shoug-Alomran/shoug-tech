#!/usr/bin/env python3
"""Add the SE411 past-paper questions to the slide breakdowns and mind maps, in the lesson each one tests.

Questions and placements: scripts/se411_annotated/papers_*.py. The pages are edited in place, never rebuilt:
- a breakdown lesson gets one "Past exam questions" box between <!-- past-exam-qs --> markers;
- a mind-map branch gets a "Past Exam Questions" node, added by one script block after the page's own DATA.
Every run removes what it added before and adds it again.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se411_past_to_breakdowns.py [--dry-run]
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from se411_annotated.kit import e, inline, plain, rich_html  # noqa: E402
from se411_annotated.past import DECKS, URL, answer_text, is_tf, points, questions, source, source_links  # noqa: E402

COURSE = ROOT / "docs/academics/software-engineering/se411"
BLOCK = re.compile(r"\n?[ \t]*<!-- past-exam-qs -->.*?<!-- /past-exam-qs -->", re.S)
STYLE_RE = re.compile(r'\n?[ \t]*<style id="past-exam-qs-style">.*?</style>', re.S)
MAP_RE = re.compile(r"\n?[ \t]*// past-exam-questions:start.*?// past-exam-questions:end", re.S)
STYLE = """<style id="past-exam-qs-style">
      .past-exam-qs { margin: 1.6rem 0 0.4rem; padding: 1rem 1.1rem; border: 1px solid var(--border2);
        border-left: 4px solid var(--sec); border-radius: var(--radius); background: var(--bg3); }
      .past-exam-qs-title { font-size: 0.78rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
        color: var(--sec); margin-bottom: 0.6rem; }
      .past-exam-q { border-top: 1px solid var(--border); padding: 0.55rem 0; }
      .past-exam-q:first-of-type { border-top: 0; }
      .past-exam-q > summary { cursor: pointer; list-style: none; color: var(--text); line-height: 1.6; }
      .past-exam-q > summary::-webkit-details-marker { display: none; }
      .past-exam-q > summary::before { content: "+"; display: inline-block; width: 1.1em; color: var(--sec); font-weight: 700; }
      .past-exam-q[open] > summary::before { content: "−"; }
      .past-exam-q .pq-src { display: inline-block; margin-right: 0.45rem; padding: 0.05rem 0.5rem; border-radius: 999px;
        background: var(--sec-soft); color: var(--text); font-size: 0.74rem; font-weight: 600; }
      .past-exam-q .pq-body { margin: 0.5rem 0 0.2rem 1.1em; min-width: 0; }
      .past-exam-q .pq-body p { margin: 0.4rem 0; }
      .past-exam-q .pq-opts { margin: 0.3rem 0 0.5rem; padding-left: 1.3rem; display: block; }
      .past-exam-q .pq-opts li { list-style: upper-alpha; display: list-item; }
      .past-exam-q pre { margin: 0.5rem 0; padding: 0.7rem 0.8rem; border: 1px solid var(--border); border-radius: 8px;
        background: var(--code-bg); color: var(--text); font: 0.8rem/1.6 "JetBrains Mono", ui-monospace, monospace; white-space: pre; overflow-x: auto; }
      .past-exam-q pre code { background: none; border: 0; padding: 0; color: inherit; font: inherit; white-space: inherit; }
      .past-exam-q table { display: block; max-width: 100%; min-width: 0; overflow-x: auto; border-collapse: collapse; font-size: 0.88rem; margin: 0.5rem 0; }
      .past-exam-q :is(th, td) { border: 1px solid var(--border2); padding: 0.3rem 0.5rem; text-align: left; }
      .past-exam-q .pq-scenario { margin: 0.4rem 0; }
      .past-exam-q .pq-scenario > summary { cursor: pointer; color: var(--sec); font-weight: 600; }
      .past-exam-q .pq-answer { margin-top: 0.5rem; padding: 0.55rem 0.75rem; border-radius: 8px; background: var(--bg2); }
      .past-exam-q .pq-link { font-size: 0.82rem; }
      .past-exam-q .pq-link a { color: var(--accent); }
    </style>"""


def card(x):
    it = x["it"]
    body = ""
    if x["ctx"]:
        body += '<details class="pq-scenario"><summary>Read the scenario</summary>%s</details>' % rich_html(x["ctx"])
    if it.get("code"):
        body += "<pre><code>%s</code></pre>" % e(it["code"])
    if it["type"] == "mcq":
        if is_tf(it):
            body += "<p><em>True or false?</em></p>"
        else:
            body += '<ol class="pq-opts">%s</ol>' % "".join(
                "<li>%s</li>" % ("<pre><code>%s</code></pre>" % e(o) if "\n" in o else inline(o)) for o in it["opts"])
        ans = answer_text(it)
        answer = ("<p><strong>Answer: %s</strong></p>" % ans if "<pre>" not in ans else "<p><strong>Answer: %s</strong></p>" % "ABCD"[it["a"]]) + "<p>%s</p>" % inline(it["why"])
    else:
        answer = "<p><strong>What the answer must cover</strong></p><ul>%s</ul><p><strong>Model answer</strong></p>%s" % (
            "".join("<li>%s</li>" % inline(p) for p in points(it)), rich_html(it["model"]))
    slug, name = DECKS["d%d" % x["ch"]][:2]
    return ('<details class="past-exam-q"><summary><span class="pq-src">%s</span>%s</summary><div class="pq-body">%s'
            '<div class="pq-answer">%s</div><p class="pq-link">From %s · <a href="%sannotated-slides/%s/%s.html#slide-%d" target="_top">see slide %d</a></p></div></details>' % (
                e(source(x)), inline(it["q"]).replace("\n", "<br>"), body, answer, source_links(x), URL, slug, name, x["slide"], x["slide"]))


def short(s, n=62):
    s = plain(s)
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0].rstrip(",;:.") + "…"


def node(x, i):
    it = x["it"]
    d = '<span class="panel-tag">Past Exam</span><p><strong>%s</strong></p><p>Q: %s</p>' % (e(source(x)), inline(it["q"]).replace("\n", "<br>"))
    if it.get("code"):
        d += "<pre>%s</pre>" % e(it["code"])
    if it["type"] == "mcq":
        if not is_tf(it):
            d += "<p>%s</p>" % "<br>".join("%s. %s" % ("ABCD"[k], inline(re.sub(r"\s*\n\s*", " ", o))) for k, o in enumerate(it["opts"]))
        d += "<p><strong>Answer: %s</strong></p><p>%s</p>" % (it["opts"][it["a"]] if is_tf(it) else "ABCD"[it["a"]], inline(it["why"]))
    else:
        d += "<p><strong>Answer must cover:</strong> %s.</p><p>Full model answer: %s.</p>" % (
            inline("; ".join(points(it))), " and ".join('<a href="/academics/software-engineering/se411/exams/%s/" target="_top">%s</a>' % (s["slug"], e(s["label"])) for s in x["src"]))
    label = short(it["q"]) if len(plain(it["q"])) > 25 or not it.get("code") else short(it["q"] + " " + it["c"])
    if label.rstrip(":").lower() in ("this class is immutable", "the following code compiles successfully", "if we have the following method"):
        label = "%s: %s" % (it["c"], label.rstrip(":").lower())
    return {"id": "b%d-past-%d" % (x["lesson"], i), "label": label, "desc": d}


def save(path, raw, page, dry):
    if not dry:
        path.write_bytes((page.replace("\n", "\r\n") if "\r\n" in raw else page).encode("utf-8"))


def main():
    dry, by, total = "--dry-run" in sys.argv, {}, 0
    for x in questions():
        by.setdefault(x["ch"], {}).setdefault(x["lesson"], []).append(x)
    for ch in sorted(by):
        slug, file, _, _ = DECKS["d%d" % ch]
        path = COURSE / "slide-breakdowns" / slug / (file + ".html")
        raw = path.read_bytes().decode("utf-8")
        page = STYLE_RE.sub("", BLOCK.sub("", raw.replace("\r\n", "\n")))
        for n in sorted(by[ch]):
            m = re.search(r'<section[^>]*\bid="lesson-%d"[^>]*>.*?</section>' % n, page, re.S)
            assert m, (ch, n)
            at = m.start() + re.search(r"\n[ \t]*</section>$", m.group(0)).start()
            box = ('\n        <!-- past-exam-qs --><div class="past-exam-qs"><div class="past-exam-qs-title">Past exam questions</div>%s</div><!-- /past-exam-qs -->'
                   % "".join(card(x) for x in by[ch][n]))
            page = page[:at] + box + page[at:]
            total += len(by[ch][n])
        head = page.index("</head>")
        page = page[:head].rstrip() + "\n    " + STYLE + "\n  " + page[head:]
        save(path, raw, page, dry)

        path = COURSE / "extra-resources/mindmaps" / slug / (file + ".html")
        raw = path.read_bytes().decode("utf-8")
        page = MAP_RE.sub("", raw.replace("\r\n", "\n"))
        data = {"b%d" % n: [node(x, i) for i, x in enumerate(xs, 1)] for n, xs in by[ch].items()}
        assert all('id: "%s"' % b in page for b in data), ch
        end = page.index("\n      };", page.index("const DATA")) + len("\n      };")
        js = ("\n\n      // past-exam-questions:start (scripts/add_se411_past_to_breakdowns.py)\n      const PAST_EXAM = "
              + json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
              + """;
      DATA.children.forEach((branch) => {
        const past = PAST_EXAM[branch.id];
        if (!past) return;
        branch.children.push({
          id: branch.id + "-past",
          label: "Past Exam Questions",
          desc: `<span class="panel-tag">Past Exams<\\/span><p>Questions on <strong>${branch.label}<\\/strong> from real SE411 exams and quizzes, with the answers.<\\/p>`,
          children: past,
        });
      });
      // past-exam-questions:end""")
        page = page[:end] + js + page[end:]
        if "#panel-body pre" not in page:
            page = page.replace("      #panel-body p {", "      #panel-body pre {\n        white-space: pre-wrap;\n        overflow-wrap: anywhere;\n        font-size: 12px;\n        margin: 8px 0;\n      }\n      #panel-body a {\n        color: inherit;\n      }\n      #panel-body p {", 1)
        save(path, raw, page, dry)
        print("Chapter %d: %s" % (ch, ", ".join("lesson %d +%d" % (n, len(by[ch][n])) for n in sorted(by[ch]))))
    print("%s %d questions" % ("would place" if dry else "placed", total))


if __name__ == "__main__":
    main()
