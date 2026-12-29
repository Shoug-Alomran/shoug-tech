"""Every SE411 past-paper question once, with the slide and lesson it tests, plus the HTML the study pages share.

A question two papers asked in the same words is one entry that names both papers.
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build_se411_past_papers import BASE, PAPERS  # noqa: E402
from se411_annotated.common import DECKS  # noqa: E402
from se411_annotated.kit import e, inline, plain, rich_html  # noqa: E402

URL = "/academics/software-engineering/se411/"
CODE = '<code style="display: block; white-space: pre-wrap; overflow-wrap: anywhere; margin: 6px 0">%s</code>'
ORDER = {"f262": 0, "m261": 1, "f251": 2, "m251": 3, "f242": 4, "m242": 5, "q1": 6, "q2": 7, "q2b": 8}


def stem(it):
    return re.sub(r"\W+", " ", plain(it["q"]).lower()).strip()


def questions():
    """Newest paper first within a slide; one dict per distinct question."""
    seen, out = {}, []
    for p in sorted(PAPERS, key=lambda p: ORDER[p["key"]]):
        parts = p["parts"]()
        for pi, part in enumerate(parts, 1):
            for qi, it in enumerate(part["items"], 1):
                num = "Q%d" % qi if len(parts) == 1 else "Part %d Q%d" % (pi, qi)
                src = {"label": p["label"], "num": num, "slug": p["slug"]}
                key = (stem(it), it.get("code", ""))
                if key in seen:
                    seen[key]["src"].append(src)
                    continue
                x = {"it": it, "src": [src], "ch": it["at"][0], "slide": it["at"][1], "lesson": it["at"][2],
                     "ctx": part["intro"] if part["intro"].startswith(("**Scenario", "**Case", "**Problem", "A system", "Stock moves")) else ""}
                seen[key] = x
                out.append(x)
    return out


def source(x):
    """'Midterm 251, Part 1 Q9 and Final 242, Part 1 Q2'"""
    return " and ".join("%s, %s" % (s["label"], s["num"]) for s in x["src"])


def source_links(x):
    return " and ".join('<a href="%s%s/" target="_top">%s</a>, %s' % (BASE, s["slug"], e(s["label"]), e(s["num"])) for s in x["src"])


def one_paragraph(s):
    """Markup squeezed into inline HTML, so a whole question fits in one <p>."""
    h = rich_html(s)
    h = re.sub(r"<tr>(.*?)</tr>", lambda m: " · ".join(re.findall(r"<t[hd]>(.*?)</t[hd]>", m.group(1))) + "<br>", h)
    h = re.sub(r"</?(?:table|thead|tbody)>", "", h)
    h = re.sub(r"<pre><code>(.*?)</code></pre>", lambda m: CODE % m.group(1), h, flags=re.S)
    return re.sub(r"(<br>)+$", "", h.replace("<p>", "").replace("</p>", "<br><br>").replace("<br></p>", ""))


def is_tf(it):
    return it["type"] == "mcq" and it["opts"] == ["True", "False"]


def answer_text(it):
    """The short answer to a pick question: html."""
    if is_tf(it):
        return it["opts"][it["a"]]
    o = it["opts"][it["a"]]
    return "%s. %s" % ("ABCD"[it["a"]], "<pre><code>%s</code></pre>" % e(o) if "\n" in o else inline(o))


def points(it):
    return [g[0] for g in it["groups"]]


__all__ = ["DECKS", "URL", "BASE", "questions", "source", "source_links", "one_paragraph", "is_tf", "answer_text", "points"]
