#!/usr/bin/env python3
"""Write scripts/mock-exam-papers/se411.json: whole papers for the mock exam builder.

First the real papers (scripts/se411_annotated/papers_*.py), newest final first, then Versions A-D from
se411_annotated/versions.py. Checks the authored questions before writing.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se411_mock_papers.py
    node scripts/build-mock-exam-banks.js se411 --report
"""
import difflib
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from se411_annotated import versions as V  # noqa: E402
from se411_annotated.kit import e, inline, plain, rich_html  # noqa: E402
from se411_annotated.past import BASE, PAPERS, is_tf, questions  # noqa: E402

OUT = Path(__file__).resolve().parent / "mock-exam-papers" / "se411.json"
ORDER = ["f262", "f251", "f242", "m261", "m251", "m242", "q2b", "q2", "q1"]
# The exam pages check code with patterns. The mock builder only looks for words (it drops all symbols), so
# each point that uses a pattern gets words here.
WORDS = {
    "Both sides use the same type argument": ["list object objects new arraylist object", "list string objects new arraylist string", "new arraylist"],
    "Account": ["account"],
    "A lambda with one parameter": ["system out println", "system out print"],
    "It prints that parameter": ["println", "system out"],
    "class Container<A, B>": ["class container b"],
    "A field of type A and a field of type B": ["private", "b second"],
    "setItems(A first, B second) stores both": ["void setitems"],
    "display() prints First and Second": ["void display"],
    "The methods aren't static, because they use the object's A and B": ["public void"],
    "Getters and setters": ["get"],
    "The right fees: 8, 3, 5 and 10": ["return 10", "10"],
    "A setter to change the type": ["void set", "void change"],
    "@GetMapping with the id in the path": ["getmapping"],
    "It stores the missing amount, with a getter": ["double get"],
    "It throws when amount > balance": ["amount balance", "balance amount", "amount this balance"],
    "The balance goes down when there's enough": ["balance amount", "balance balance amount"],
    "The patient pays the uncovered share of covered nights": ["1 coverage", "1 insurance", "100", "1 percent", "1 rate", "1 this", "nights 800"],
}


def html(s):
    """kit markup -> html; a single paragraph loses its <p>."""
    h = rich_html(s).replace("<pre><code>", "<pre>").replace("</code></pre>", "</pre>")
    return h[3:-4] if h.count("<p>") == 1 and h.startswith("<p>") and h.endswith("</p>") else h


def option(o):
    return "<pre>%s</pre>" % e(o) if "\n" in o else inline(o)


def with_code(q, code):
    return html(q) + ("<pre>%s</pre>" % e(code) if code else "")


def words(it):
    out = []
    for g in it["groups"]:
        keys = [k for k in g[1] if not k.startswith("re:")]
        if len(keys) < len(g[1]):
            keys = WORDS[g[0]] + [k for k in keys if k not in WORDS[g[0]]]
        out.append([plain(g[0]), keys])
    return out


def past_papers():
    papers, by = [], {p["key"]: p for p in PAPERS}
    for key in ORDER:
        p, out = by[key], []
        for pi, part in enumerate(p["parts"]()):
            ctx = part["intro"] if part["intro"].startswith(("**Scenario", "**Case", "**Problem", "A system", "Stock moves")) else ""
            for it in part["items"]:
                own = with_code(it["q"], it.get("code"))
                q = {"ch": "Ch %d" % it["at"][0], "p": 1}
                if ctx:
                    q.update(g="%s-%d" % (key, pi), qc=own)
                q["q"] = (html(ctx) + "<br>" if ctx else "") + own
                if it["type"] == "mcq":
                    q.update(t="tf" if is_tf(it) else "mcq", o=[option(o) for o in it["opts"]], a=it["a"], e=html(it["why"]))
                else:
                    k = words(it)
                    q.update(t="written", m=html(it["model"]), k=k)
                out.append(q)
        papers.append({"name": p["short"], "title": p["short"] + " (Past paper)", "url": BASE + p["slug"] + "/", "past": True, "questions": out})
    return papers


def versions():
    papers = []
    for letter, note, items in V.VERSIONS:
        out, g = [], 0

        def add(it, ctx=""):
            own = with_code(it["q"], it["code"])
            q = {"ch": "Ch %d" % it["c"]}
            if ctx:
                q.update(g="v%s-%d" % (letter, g), qc=own)
            q.update(q=(html(ctx) + "<br>" if ctx else "") + own, t=it["t"])
            if "o" in it:
                q.update(o=[option(o) for o in it["o"]], a=it["a"], e=html(it["e"]))
            else:
                q.update(m=html(it["m"]), k=it["k"], **({"n": it["n"]} if "n" in it else {}))
            out.append(q)
        for it in items:
            if "items" in it:
                g += 1
                for sub in it["items"]:
                    add(sub, it["ctx"])
            else:
                add(it)
        papers.append({"name": "Version " + letter, "title": "Version %s, %s" % (letter, note), "url": BASE, "note": note, "questions": out})
    return papers


def norm(s):
    s = re.sub(r"<[^>]+>", " ", s).replace("&lt;", " ").replace("&gt;", " ").replace("&amp;", " ").lower()
    return re.sub(r"\s+", " ", re.sub(r"\b(the|a|an)\b", " ", re.sub(r"[^a-z0-9]+", " ", s))).strip()


def flat(q):
    return re.sub(r"\W+", " ", re.sub(r"<[^>]+>", " ", q.get("qc") or q["q"])).lower().strip()


def check(papers):
    """Every model answer earns full marks; the authored versions have no giveaways or repeats."""
    bad, old = [], [flat(q) for p in papers if p.get("past") for q in p["questions"]]
    new = []
    for p in papers:
        for q in p["questions"]:
            if q["t"] == "written":
                text = " " + norm(q["m"]) + " "
                missed = [k[0] for k in q["k"] if not any(norm(w) in text for w in k[1])]
                if missed and len(q["k"]) - len(missed) < q.get("n", len(q["k"])):
                    bad.append("%s: model answer misses %s: %s" % (p["name"], missed, flat(q)[:70]))
                blank = [k[0] for k in q["k"] if any(not norm(w) for w in k[1])]
                if blank:
                    bad.append("%s: empty keyword in %s" % (p["name"], blank))
        if p.get("past"):
            continue
        longest = total = tf = tn = 0
        for q in p["questions"]:
            s = flat(q)
            twin = difflib.get_close_matches(s, old + new, 1, 0.86) if len(s) > 40 else []
            if twin:
                bad.append("%s: too close to another question: %s | %s" % (p["name"], s[:80], twin[0][:80]))
            new.append(s)
            if q["t"] == "tf":
                tn += 1
                tf += q["a"] == 0
            if q["t"] == "mcq":
                n = [len(re.sub(r"<[^>]+>|&\w+;", "x", x)) for x in q["o"]]
                others = n[1:]
                total += 1
                longest += n[0] > max(others)
                if len(set(q["o"])) != 4 or (n[0] > 12 and (n[0] > 1.25 * max(others) or n[0] < 0.6 * min(others))):
                    bad.append("%s: length gives it away %s: %s" % (p["name"], n, s[:60]))
        print("%s: %d questions, right option longest in %d of %d, %d of %d true" % (p["name"], len(p["questions"]), longest, total, tf, tn))
        if longest > 0.35 * total:
            bad.append("%s: the right option is too often the longest" % p["name"])
    return bad


def main():
    papers = past_papers() + versions()
    problems = check(papers)
    print("\n".join(problems) or "no problems")
    OUT.write_text(json.dumps({"skip": [p["slug"] for p in PAPERS], "papers": papers}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print("wrote", OUT.name, {p["name"]: len(p["questions"]) for p in papers}, len(questions()), "distinct past questions")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
