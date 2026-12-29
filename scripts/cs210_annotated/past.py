"""Every CS210 past-paper question once, with the slide and breakdown section it tests. Repeats (dup) name every paper."""
import re

from cs210_annotated.past_papers import PAPERS

EXAMS = "/academics/computer-science/cs210/exams/"
ORDER = {"q261": 0, "f252": 1, "q251": 2, "q2b": 3}


def questions():
    seen, out = {}, []
    for p in sorted(PAPERS, key=lambda p: ORDER[p["key"]]):
        for part in p["parts"]():
            m = re.match(r"Question (\d)(?:, part (\w))?", part["title"])
            many = len(part["items"]) > 1
            for i, it in enumerate(part["items"], 1):
                num = "Q%d" % i if not m else "Q%s%s%s" % (m.group(1), m.group(2) or "", " (%d)" % i if many else "")
                src = {"label": p["label"], "num": num, "slug": p["slug"]}
                if it.get("dup") in seen:
                    seen[it["dup"]]["src"].append(src)
                    continue
                x = {"it": it, "src": [src], "deck": it["at"][0], "slide": it["at"][1], "place": it["at"][2]}
                if it.get("dup"):
                    seen[it["dup"]] = x
                out.append(x)
    return out


def grouped(x):
    """[(label, slug, 'Q1 and Q8')]"""
    by = {}
    for s in x["src"]:
        by.setdefault((s["label"], s["slug"]), []).append(s["num"])
    return [(a, b, " and ".join(n)) for (a, b), n in by.items()]
