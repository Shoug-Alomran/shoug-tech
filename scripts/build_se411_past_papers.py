#!/usr/bin/env python3
"""Build the SE411 past-paper exam pages.

Questions, answers and placements: scripts/se411_annotated/papers_mid.py and papers_final.py (one source for the
exam pages, annotated slides, slide breakdowns, mind maps, cheat sheet and mock exam builder). Each paper becomes
docs/academics/software-engineering/se411/exams/<slug>/ with
  <file>-bank.js   window.PAPER (questions, marks, keywords, model answers)
  <file>.html      standalone page (se423.css + se411/exams/past-paper.js)
  index.html       site wrapper, cloned from the live practice-final wrapper

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se411_past_papers.py [slug ...]
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se411_past_papers.py    # tiles, folders, previews, sidebar

Safe to run again: it rewrites only these nine folders and the engine copy.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_se423_past_papers import PAGE_CSS  # noqa: E402
from se411_annotated import engine, papers_final as F, papers_mid as M  # noqa: E402
from se411_annotated.kit import e, inline, plain, rich_html  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
EXAMS = ROOT / "docs/academics/software-engineering/se411/exams"
BASE = "/academics/software-engineering/se411/exams/"
SITE = "https://shoug-tech.com"

ASK = "Written and code answers are checked for the key points the question asks for, and you can mark them yourself after reading the model answer."
PAPERS = [
    {"key": "m242", "slug": "08-midterm-242", "file": "midterm-242", "label": "Midterm 242", "title": "Midterm Exam (242)", "short": "Midterm 242", "parts": M.midterm242,
     "meta": [("Date", "17 April 2025"), ("Time", "60 minutes"), ("Marks", "15"), ("Covers", "Chapters 1, 2 and 4")],
     "lede": "The real SE411 midterm from term 242: ten multiple choice, ten true or false, and the travel agency design question.", "note": ASK},
    {"key": "m251", "slug": "09-midterm-251", "file": "midterm-251", "label": "Midterm 251", "title": "Midterm Exam (251)", "short": "Midterm 251", "parts": M.midterm251,
     "meta": [("Date", "14 October 2025"), ("Time", "55 minutes"), ("Marks", "15"), ("Covers", "Chapters 1 to 4")],
     "lede": "The real SE411 midterm from term 251, with the Product Catalog case study.", "note": ASK},
    {"key": "m261", "slug": "10-midterm-261", "file": "midterm-261", "label": "Midterm 261", "title": "Midterm Exam (261)", "short": "Midterm 261", "parts": M.midterm261,
     "meta": [("Date", "4 October 2026"), ("Time", "60 minutes"), ("Marks", "15"), ("Covers", "Chapters 1 to 4")],
     "lede": "The real SE411 midterm from term 261, with the Event Ticketing System.", "note": "Answers follow the instructors' own solution. The same questions also went around as “Major 262”. " + ASK},
    {"key": "q1", "slug": "11-quiz-1-past-paper", "file": "quiz-1-past-paper", "label": "Quiz 1", "title": "Quiz 1 (Past Paper)", "short": "Quiz 1", "parts": M.quiz1,
     "meta": [("Marks", "5"), ("Questions", "10 MCQ, 2 code"), ("Covers", "Chapters 1 and 2")],
     "lede": "A real SE411 Quiz 1: ten multiple choice, one lambda and one generic class.", "note": ASK},
    {"key": "q2", "slug": "12-quiz-2-past-paper", "file": "quiz-2-past-paper", "label": "Quiz 2", "title": "Quiz 2 (Past Paper)", "short": "Quiz 2", "parts": M.quiz2mcq,
     "meta": [("Marks", "5"), ("Questions", "15 MCQ"), ("Covers", "Chapters 4 and 5")],
     "lede": "A real SE411 Quiz 2: fifteen multiple choice on object-oriented concepts and threads.", "note": "Each question is worth a third of a mark."},
    {"key": "q2b", "slug": "13-quiz-2-stock-transfer-past-paper", "file": "quiz-2-stock-transfer-past-paper", "label": "Quiz 2 (Stock Transfer)", "title": "Quiz 2: Stock Transfer (Past Paper)", "short": "Quiz 2 · Stock Transfer", "parts": M.quiz2code,
     "meta": [("Marks", "3.5 of 5"), ("Questions", "5 MCQ, 2 written"), ("Covers", "Chapter 5")],
     "lede": "Another real SE411 Quiz 2, with the Stock Transfer code question.", "note": "The paper has a third page we don't have, worth the last 1.5 marks. " + ASK},
    {"key": "f242", "slug": "14-final-242", "file": "final-242", "label": "Final 242", "title": "Final Exam (242)", "short": "Final 242", "parts": F.final242,
     "meta": [("Date", "24 May 2025"), ("Time", "2 hours"), ("Marks", "40"), ("Covers", "Chapters 1 to 7")],
     "lede": "The real SE411 final from term 242: 20 quick questions, the event management system and its REST API.", "note": "Answers follow the printed solution, except true/false 6, where the slides disagree with it. The explanation there says why. " + ASK},
    {"key": "f251", "slug": "15-final-251", "file": "final-251", "label": "Final 251", "title": "Final Exam (251)", "short": "Final 251", "parts": F.final251,
     "meta": [("Date", "6 December 2025"), ("Time", "2 hours"), ("Marks", "40"), ("Covers", "Chapters 1 to 7")],
     "lede": "The real SE411 final from term 251, with the library management system and its REST API.", "note": "Parts 1 and 2 came without a key, so those answers are ours, checked against the slides. Parts 3 and 4 follow the instructors' sample answer, corrected where it has mistakes. " + ASK},
    {"key": "f262", "slug": "16-final-262", "file": "final-262", "label": "Final 262", "title": "Final Exam (262)", "short": "Final 262", "parts": F.final262,
     "meta": [("Marks", "40"), ("Questions", "24 quick, 8 written"), ("Covers", "Chapters 1 to 7")],
     "lede": "The real SE411 final from term 262, with the hospital billing application.", "note": "This paper came without a key, so the answers are ours, checked against the slides. " + ASK},
]

CSS = """
      .code, .model pre, .case pre { font: 500 13px/1.6 var(--mono); background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; overflow-x: auto; white-space: pre; margin: 8px 0; tab-size: 2; }
      .code code, .model pre code, .case pre code, .opt pre code { font: inherit; background: none; border: 0; padding: 0; color: inherit; }
      .q-text { white-space: normal; }
      .opt > span:last-child { min-width: 0; overflow-wrap: anywhere; }
      .opt pre { margin: 0; font: 500 12.5px/1.5 var(--mono); white-space: pre; overflow-x: auto; max-width: 100%; }
      .q :not(pre) > code, .case :not(pre) > code { font: 500 0.92em var(--mono); overflow-wrap: anywhere; }
      textarea.code-box { font: 500 13px/1.6 var(--mono); min-height: 180px; width: 100%; white-space: pre; overflow-x: auto; tab-size: 2; }
      .model > p, .why > p, .case > p { margin: 8px 0; }
      .model table, .case table { border-collapse: collapse; display: block; max-width: 100%; overflow-x: auto; font-size: 14px; margin: 8px 0; }
      .model :is(th, td), .case :is(th, td) { border: 1px solid var(--border); padding: 6px 10px; text-align: left; vertical-align: top; }
      .self-mark span { flex: 1 1 260px; }
      #exam .opts .opt.right { background: var(--good-soft) !important; border-color: var(--good) !important; box-shadow: none !important; }
      #exam .opts .opt.wrong { background: var(--bad-soft) !important; border-color: var(--bad) !important; box-shadow: none !important; }
"""


def option(o):
    return "<pre><code>%s</code></pre>" % e(o) if "\n" in o else inline(o)


def pack(parts):
    """Paper data -> what the engine reads: HTML fields, no placements."""
    out = []
    for p in parts:
        items = []
        for it in p["items"]:
            x = {"type": it["type"], "q": inline(it["q"]).replace("\n", "<br>"), "pts": it["pts"], "c": it["c"], "ch": "Ch %d" % it["at"][0]}
            if it.get("code"):
                x["code"] = it["code"]
            if it["type"] == "mcq":
                x.update(opts=[option(o) for o in it["opts"]], a=it["a"], why=inline(it["why"]))
            else:
                x.update(groups=it["groups"], model=rich_html(it["model"]))
                for k in ("start", "brief"):
                    if it.get(k):
                        x[k] = it[k]
            items.append(x)
        out.append({"title": p["title"], "intro": rich_html(p["intro"]) if p["intro"] else "", "items": items})
    return out


def page(p, parts, tail):
    url = f"{SITE}{BASE}{p['slug']}/"
    total = round(sum(it["pts"] for part in parts for it in part["items"]), 2)
    desc = f"SE411 {p['title']}: the real past paper as an interactive exam, with an answer and explanation for every question."
    nav = "\n".join(f'          <a href="#part-{i + 1}">{e(part["title"].split(":")[0])}</a>' for i, part in enumerate(parts))
    meta = "".join(f"<div><b>{e(k)}</b>{e(v)}</div>" for k, v in p["meta"])
    return f"""<!doctype html>
<html lang="en" data-sg-styled>
  <head>
    <link rel="icon" type="image/png" sizes="256x256" href="/assets/shoug-favicon-v4.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/shoug-apple-touch-icon-v4.png" />
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SE411 | {e(p['title'])}</title>
    <meta name="description" content="{e(desc)}" />
    <link rel="canonical" href="{url}" />
    <meta property="og:title" content="SE411 | {e(p['title'])}" />
    <meta property="og:description" content="{e(desc)}" />
    <meta property="og:url" content="{url}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://shoug-tech.com/assets/og-banner.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,650&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <script src="/javascripts/html-theme-sync.js"></script>
    <link rel="stylesheet" href="/styles/se423.css" />
    <style>{PAGE_CSS}{CSS}    </style>
    <link rel="stylesheet" href="/styles/site-shell.css" />
    <script defer src="/javascripts/site-palette.js"></script>
    <link rel="stylesheet" href="/styles/quiz-motion.css" />
    <script defer src="/javascripts/quiz-motion.js"></script>
    {tail}
  </head>
  <body>
    <header class="topbar">
      <div class="wrap">
        <span class="brand"><b>SE411</b> // {e(p['short'])}</span>
        <nav class="topnav" aria-label="Exam sections">
{nav}
        </nav>
        <div class="topbar-end">
          <div data-page-search-host></div>
          <button class="btn" type="button" onclick="toggleTheme()"><span data-theme-label>Dark</span></button>
        </div>
      </div>
    </header>
    <main class="wrap" id="exam">
      <section class="hero">
        <div class="eyebrow">SE411 · Software Construction · Past paper</div>
        <h1>{e(p['title'])}</h1>
        <p class="lede">{e(p['lede'])} Use <b>Check answer</b> on any question to see its answer and explanation straight away, or submit at the end for your total.</p>
        <div class="exam-meta">{meta}</div>
        <p class="note">{e(p['note'])}</p>
      </section>

      <div class="results" id="results"></div>
      <div id="paper"></div>

      <div class="submit-bar">
        <p id="progress">Your answers are saved in this browser as you type.</p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap">
          <button class="btn" type="button" id="reset">Start over</button>
          <button class="btn primary" type="button" id="submit">Submit for grading</button>
        </div>
      </div>
      <p class="foot">SE411 · {e(p['title'])} · {total:g} marks</p>
    </main>
    <script src="./{p['file']}-bank.js"></script>
    <script src="../past-paper.js"></script>
  </body>
</html>
"""


def analytics(title, desc):
    """The meta tags and analytics snippet the live SE411 exam pages carry."""
    ref = (EXAMS / "practice-final/practice-final.html").read_text(encoding="utf-8")
    m = re.search(r"<script\b[^>]*>(?:(?!</script>).)*clarity\.ms.*?</script>", ref, re.S)
    assert m, "no analytics snippet in practice-final.html"
    return ('<meta name="twitter:title" content="%s" />\n    <meta name="twitter:description" content="%s" />\n'
            '    <meta name="twitter:image" content="https://shoug-tech.com/assets/og-banner.png" />\n    %s' % (e(title), e(desc), m.group(0)))


def wrapper(p, n, prev, nxt, template):
    s = template.replace("Practice Final Exam", p["title"]).replace("practice-final/", p["slug"] + "/").replace("practice-final.html", p["file"] + ".html")
    s = re.sub(r"ITEM_\d+ // EXAMS", "ITEM_%02d // EXAMS" % n, s, count=1)
    s = re.sub(r"(<meta\s+(?:name|property)=\"(?:og:|twitter:)?description\"\s+content=\")[^\"]*", lambda m: m.group(1) + e(
        f"SE411 {p['title']}: the real past paper as an interactive exam, with an answer and explanation for every question."), s)
    link = lambda cls, slug, text: (  # noqa: E731
        f'<a class="nav-link {cls}" href="{BASE}{slug}/">{text}</a>' if slug else f'<span class="nav-link {cls} disabled">{text}</span>')
    s = re.sub(r'<span class="nav-link prev disabled">.*?</span\s*>', lambda m: link("prev", prev, "&lt;- PREVIOUS"), s, count=1, flags=re.S)
    s = re.sub(r'<span class="nav-link next disabled">.*?</span\s*>', lambda m: link("next", nxt, "NEXT -&gt;"), s, count=1, flags=re.S)
    assert "practice-final" not in s.split('<nav class="')[0], p["slug"]
    return s


def main():
    only = set(sys.argv[1:])
    template = (EXAMS / "practice-final/index.html").read_text(encoding="utf-8")
    src = (EXAMS.parent.parent / "se401/exams/past-paper.js").read_text(encoding="utf-8")
    (EXAMS / "past-paper.js").write_text(engine.make(src), encoding="utf-8", newline="\n")
    made = [EXAMS / "past-paper.js"]
    for i, p in enumerate(PAPERS):
        if only and p["slug"] not in only:
            continue
        parts = p["parts"]()
        d = EXAMS / p["slug"]
        d.mkdir(exist_ok=True)
        bank = {"id": p["file"], "parts": pack(parts)}
        title = "SE411 | " + p["title"]
        (d / f"{p['file']}-bank.js").write_text(
            f"/* SE411 {p['title']}: generated by scripts/build_se411_past_papers.py. Edit scripts/se411_annotated/papers_*.py, not this file. */\nwindow.PAPER = "
            + json.dumps(bank, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8", newline="\n")
        (d / f"{p['file']}.html").write_text(page(p, parts, analytics(title, plain(p["lede"]))), encoding="utf-8", newline="\n")
        (d / "index.html").write_text(wrapper(p, 9 + i, PAPERS[i - 1]["slug"] if i else "", PAPERS[i + 1]["slug"] if i + 1 < len(PAPERS) else "", template), encoding="utf-8", newline="\n")
        made += [d / f"{p['file']}-bank.js", d / f"{p['file']}.html"]
        total = sum(it["pts"] for part in parts for it in part["items"])
        print(f"{p['slug']}: {sum(len(x['items']) for x in parts)} questions, {total:g} marks")
    subprocess.run("npx --no-install prettier --write " + " ".join(x.relative_to(ROOT).as_posix() for x in made), shell=True, check=True, cwd=ROOT, stdout=subprocess.DEVNULL)


if __name__ == "__main__":
    main()
