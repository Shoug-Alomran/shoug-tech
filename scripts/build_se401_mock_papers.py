#!/usr/bin/env python3
"""Write scripts/mock-exam-papers/se401.json: whole papers for the mock exam builder.

First the three real finals (questions from build_se401_past_papers.py, tagged by topic and carrying the code
or data they need), then Versions A–E from se401_mock_versions.py. build-mock-exam-banks.js puts them in the
SE401 bank and offers each one as a version, in this order. Checks the authored questions before writing.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se401_mock_papers.py
    node scripts/build-mock-exam-banks.js se401 --report
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_se401_past_papers as P  # noqa: E402
import se401_mock_versions as V  # noqa: E402
from se401_annotated import past  # noqa: E402

OUT = Path(__file__).resolve().parent / "mock-exam-papers" / "se401.json"
EXAMS = "/academics/software-engineering/se401/exams/"
TITLES = {"f252": "Final 252", "f242": "Final 242", "fmcq": "Final: MCQ and fill-in"}


def h(s):
    """Escape a stray < or & but keep the few tags the questions use; `x` becomes code."""
    s = re.sub(r"&(?!#?\w+;)", "&amp;", s)
    s = re.sub(r"<(?!/?(?:b|br|code|pre|p|ol|ul|li|table|thead|tbody|tr|th|td)\b[^<>]*>)", "&lt;", s)
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", s)


def topic(deck):
    return "Topic %d" % int(deck[1:])


def rubric(groups):
    """Paper keywords -> [label, keywords]; one- and two-letter words would match inside other words."""
    out = []
    for g in groups:
        keys = [k for k in g[1] if re.search(r"\d", k) or len(re.sub(r"\W", "", k)) > 2 or k.lower() == "no"]
        out.append([g[0], keys or g[1]])
    return out


def past_item(it, q, ctx, ch, group, real=True):
    """One paper item as mock-exam questions (a table of numbers becomes one question per number)."""
    base = {"ch": ch}
    if real:
        base["p"] = 1
    lead = ""
    if ctx:
        base["g"] = group
        lead = ctx + "<br>"

    def full(text, **kw):
        out = dict(base, q=lead + h(P.e(text)), **kw)
        if ctx:
            out["qc"] = h(P.e(text))
        return out
    kind = it["type"]
    if kind == "mcq":
        t = "tf" if it["opts"] == ["True", "False"] else "mcq"
        return [full(q, t=t, o=[h(P.e(o)) for o in it["opts"]], a=it["a"], e=h(P.e(it["why"])))]
    if kind == "short":
        k = rubric(it["groups"])
        return [full(q, t="written", m=it["model"], k=k, n=max(1, len(k) - 1) if len(k) > 3 else len(k))]
    if kind == "num":
        return [full("Calculate: " + re.sub(r"^[a-e]\. ", "", f["label"]), t="num", a=f["a"], tol=f["tol"], e=it["model"],
                     **({"u": re.split(r" \(", f["unit"])[0]} if f.get("unit") else {})) for f in it["fields"]]
    if kind == "self":  # 242's decision-coverage tests: marked by the outcomes the tests must reach
        return [full(q, t="written", m=re.sub(r"</?div[^>]*>|class='[^']*'", "", it["model"]), k=[
            ["Arrays of different length (first decision true)", ["different length", "not equal", "not of equal", "unequal", "lengths differ", "1 2"]],
            ["A test where A is the largest", ["a is the largest", "a largest", "a 0 is the largest", "a is largest", "largest a"]],
            ["A test where A equals C and is larger than B", ["a equals c", "equals c", "a c", "equal to c"]],
            ["A test where C is the largest", ["c is the largest", "c largest", "c 0 is the largest", "c is largest"]],
            ["A test where B is the largest", ["b is the largest", "b largest", "b 0 is the largest", "b is largest"]]], n=4)]
    if kind == "picks":
        return [full(q, t="match", pairs=[[h(r["label"]), it["opts"][r["a"]]] for r in it["rows"]], x=[], e=h(P.e(it["why"])))]
    raise ValueError(kind)


def past_papers():
    found = {(x["paper"], x["part"], x["item"]): x for x in past.questions()}
    papers = []
    for key in ("f252", "f242", "fmcq"):
        build, folder, _ = past.PAPERS[key]
        parts, out = P.esc_models(build()), []
        for pi, part in enumerate(parts):
            group = "%s-%d" % (key, pi)
            blanks = [i for i, it in enumerate(part["items"]) if it["type"] == "picks" and len(it["rows"]) == 1]
            if blanks:  # a word bank: one matching question (the 10-blank scenario in two halves)
                items = part["items"]
                halves = [blanks] if len(blanks) < 8 else [blanks[:5], blanks[5:]]
                clean = lambda o: re.sub(r"^[a-p]\. ", "", o)  # noqa: E731
                scenario = part["intro"].split("<h4>Scenario</h4>")[1] if "Scenario" in part["intro"] else ""
                for half in halves:
                    pairs = [["(%s)" % items[i]["n"] if scenario else h(P.e(items[i]["q"])), clean(items[i]["opts"][items[i]["rows"][0]["a"]])] for i in half]
                    used = {b for _, b in pairs}
                    ask = ("Fill in the blanks (%s) to (%s) with the correct answer from the list." % (items[half[0]]["n"], items[half[-1]]["n"])
                           if scenario else V.FILL)
                    q = {"p": 1, "ch": topic(found[(key, pi, half[-1])]["deck"]), "t": "match", "q": scenario + ask, "pairs": pairs,
                         "x": [clean(o) for o in items[0]["opts"] if clean(o) not in used],
                         "e": " ".join("<b>%s</b>: %s" % (h(P.e(clean(items[i]["opts"][items[i]["rows"][0]["a"]]))), h(P.e(items[i]["why"]))) for i in half)}
                    if scenario:
                        q.update(g=group, qc=ask)
                    out.append(q)
                continue
            for ii, it in enumerate(part["items"]):
                x = found.get((key, pi, ii))
                if x:
                    ctx = x["ctx"]
                    out += past_item(it, re.sub(r"^(?:A?\d\.) ", "", it["q"]), ctx, topic(x["deck"]), group)
                else:  # our own stand-in for a part missing from the paper
                    out += past_item(it, re.sub(r"^Our question \d \(not from the paper\)\. ", "", it["q"]),
                                     "<pre>%s</pre>" % P.e(P.GRADE), topic("d07" if ii == 0 else "d08"), group, real=False)
        papers.append({"name": TITLES[key], "title": "%s (Past paper)" % TITLES[key], "url": EXAMS + folder + "/", "past": True, "questions": out})
    return papers


def versions():
    papers = []
    for letter, note, items in V.VERSIONS:
        out, g = [], 0

        def add(it, ctx="", group=""):
            q = {k: v for k, v in it.items() if k != "c"}
            q["ch"] = "Topic %d" % it["c"]
            for k in ("q", "e", "m"):
                if k in q:
                    q[k] = h(q[k])
            if "o" in q:
                q["o"] = [h(o) for o in q["o"]]
            if "pairs" in q:
                q["pairs"] = [[h(a), h(b)] for a, b in q["pairs"]]
            if ctx:
                q.update(g=group, qc=q["q"], q=ctx + "<br><br>" + q["q"])
            out.append(q)
        for it in items:
            if "items" in it:
                g += 1
                for sub in it["items"]:
                    add(sub, it["ctx"], "v%s-%d" % (letter, g))
            else:
                add(it)
        papers.append({"name": "Version " + letter, "letter": letter, "title": "Version %s, %s" % (letter, note), "url": EXAMS, "note": note, "questions": out})
    return papers


def check(papers):
    """Giveaways and repeats in the authored versions; returns a list of problems."""
    bad = []
    for p in papers:
        if p.get("past"):
            continue
        longest = total = 0
        stems = {}
        for q in p["questions"]:
            stem = re.sub(r"\W+", " ", q.get("qc") or q["q"]).lower().strip()
            key = (stem, q.get("g"))
            if key in stems:
                bad.append("%s: repeated question: %s" % (p["name"], stem[:80]))
            stems[key] = 1
            if q["t"] == "mcq":
                o = q["o"]
                if len(o) != 4 or len(set(o)) != 4:
                    bad.append("%s: options: %s" % (p["name"], stem[:60]))
                if any("All of the above" in x for x in o):
                    continue
                n = [len(re.sub(r"<[^>]+>|&\w+;", "x", x)) for x in o]
                others = [x for i, x in enumerate(n) if i != q["a"]]
                total += 1
                longest += n[q["a"]] > max(others)
                if n[q["a"]] > 12 and (n[q["a"]] > 1.25 * max(others) or n[q["a"]] < 0.6 * min(others)):
                    bad.append("%s: length gives it away %s: %s" % (p["name"], n, stem[:60]))
            if q["t"] == "written" and q.get("n", len(q["k"])) > len(q["k"]):
                bad.append("%s: rubric: %s" % (p["name"], stem[:60]))
        print("%s: %d questions, right option is the longest in %d of %d MCQs" % (p["name"], len(p["questions"]), longest, total))
        if longest > 0.35 * total:
            bad.append("%s: the right option is too often the longest" % p["name"])
    return bad


def main():
    papers = past_papers() + versions()
    problems = check(papers)
    print("\n".join(problems))
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps({"skip": [v[1] for v in past.PAPERS.values()], "papers": papers}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("wrote", OUT.name, [len(p["questions"]) for p in papers])
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
