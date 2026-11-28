#!/usr/bin/env python3
"""Mark what the instructor cut from SE423 Chapter 9 for the final.

The instructor replaced the 65-slide Change Management deck with a 28-slide short version
(slides/chapter-9-short/). Everything in the full deck that the short one dropped is marked
"Not on the final" in:
  - the annotated deck (annotated-slides/12-change-management/): a badge on each cut slide,
    data-off-final="1" on its card (install_annotated_study.py then keeps its questions out of
    "final chapters only" practice), and a note in the overview;
  - the slide breakdown (slide-breakdowns/12-change-management/): a notice on each cut section
    and on cut passages inside kept sections;
  - the mind map (extra-resources/mindmaps/01-change-management/): cut branches are labelled.
Safe to run again (and after rebuilding any of those pages).
    PYTHONUTF8=1 python3 scripts/mark_se423_ch9_scope.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SE = ROOT / "docs/academics/software-engineering/se423"
MARK = "<!-- ch9-scope -->"

# Full-deck slides with no counterpart in the short deck (compared slide by slide).
CUT = {14, 16, 18, 21, 34, 35} | set(range(36, 66))
CUT_TOPICS = ("rollout and shipping, installation, training, documentation, migration (flash-cut, cutover, back-out plan, "
              "data conversion, parallel operation), concluding a project, the maintenance phase, a project in trouble and "
              "recovery, the three change strategies, the plan-driven vs agile comparison table, the applicability of "
              "Lehman's laws and “maintenance is inevitable”")
PARTIAL = {9: "The short deck keeps only the first two points (25% requirements change; detailed specs are not the answer)."}

BADGE = ('<span class="off-final-badge" title="Not in the shortened deck the instructor set for the final" style="display:inline-block;'
         'margin-left:8px;padding:1px 9px;border-radius:999px;font-size:12px;font-weight:700;color:#c2410c;border:1px solid #c2410c88;'
         'background:#c2410c14;vertical-align:middle">Not on the final</span>')
PART_BADGE = BADGE.replace(">Not on the final<", ">Partly not on the final<")
NOTE_STYLE = ("border:1px dashed #c2410c99;background:#c2410c10;border-radius:10px;padding:10px 14px;margin:12px 0;"
              "font-size:0.95rem")


def note(text, tag="div"):
    return f'{MARK}<{tag} class="off-final-note" style="{NOTE_STYLE}"><b>Not on the final.</b> {text}</{tag}>'


def strip_marks(s):
    s = re.sub(re.escape(MARK) + r'<(div|p) class="off-final-note".*?</\1>', "", s, flags=re.S)
    s = re.sub(r'<span class="off-final-badge".*?</span>', "", s, flags=re.S)
    s = re.sub(r' data-off-final="1"', "", s)
    return s


def annotated():
    page = next(p for p in (SE / "annotated-slides/12-change-management").glob("*.html") if p.name != "index.html")
    src = page.read_text(encoding="utf-8")
    s = strip_marks(src)
    for n in sorted(CUT | set(PARTIAL)):
        m = re.search(rf'(<section class="card[^"]*" id="slide-{n}" data-slide="{n}")([^>]*>)(.*?</h3>)', s, re.S)
        if not m:
            print(f"  ! annotated: slide {n} not found")
            continue
        start = m.group(1) + (' data-off-final="1"' if n in CUT else "") + m.group(2)
        head = m.group(3) + (BADGE if n in CUT else PART_BADGE)
        s = s[:m.start()] + start + head + s[m.end():]
        if n in PARTIAL:
            i = s.find('<div class="notes"', m.start())
            j = s.find("</ol>", i)
            if i > 0 and j > 0:
                s = s[:j + 5] + note(PARTIAL[n]) + s[j + 5:]
    lead = s.find('<p class="lead">')
    if lead > 0:
        end = s.index("</p>", lead) + 4
        s = s[:end] + note("The instructor shortened Chapter 9 to 28 slides for the final "
                           "(<a href=\"/academics/software-engineering/se423/slides/chapter-9-short/\" target=\"_top\">short deck</a>). "
                           f"Slides marked with a badge are cut: {CUT_TOPICS}.") + s[end:]
    if s != src:
        page.write_text(s, encoding="utf-8", newline="")
    print(f"annotated deck: {len(CUT)} slides marked, {len(PARTIAL)} partly")


BREAKDOWN_SECTIONS = {
    "strategies": "The three change strategies (maintenance, architectural transformation, re-engineering) are not in the shortened deck.",
    "rollout": "Rollout, shipping, installation, training and documentation are not in the shortened deck.",
    "migration": "Migration, its strategies, flash-cut, cutover, the back-out plan, data conversion and parallel operation are not in the shortened deck.",
    "closing": "Concluding a project, the maintenance phase, a project in trouble and project recovery are not in the shortened deck.",
}


def breakdown():
    page = SE / "slide-breakdowns/12-change-management/change-management.html"
    src = page.read_text(encoding="utf-8")
    s = strip_marks(src)
    for sid, text in BREAKDOWN_SECTIONS.items():
        m = re.search(rf'<section id="{sid}">\s*<div class="wrap">', s)
        if not m:
            print(f"  ! breakdown: section {sid} not found")
            continue
        s = s[:m.end()] + note(text) + s[m.end():]
    # cut passages inside kept sections
    agile = s.find('<section id="agile">')
    table = s.find('<div class="table-scroll">', agile)
    if agile > 0 and table > 0 and table < s.find("</section>", agile):
        s = s[:table] + note("The plan-driven vs agile comparison table below is not in the shortened deck.") + s[table:]
    lehman = re.search(r'(<section id="lehman">.*?<p class="sec-desc">.*?</p>)', s, re.S)
    if lehman:
        s = s[:lehman.end()] + note("The paragraph above on where Lehman's laws apply is not in the shortened deck; the eight laws themselves are.") + s[lehman.end():]
    inev = s.find("<b>Maintenance is inevitable:</b>")
    if inev > 0:
        box = s.rfind('<div class="rule-box">', 0, inev)
        s = s[:box] + note("“Maintenance is inevitable” (the box below) is not in the shortened deck.") + s[box:]
    hero_end = s.find("</section>", s.find('<section class="hero"'))
    if hero_end > 0:
        s = s[:hero_end] + note("The instructor shortened Chapter 9 to 28 slides for the final "
                                "(<a href=\"/academics/software-engineering/se423/slides/chapter-9-short/\">short deck</a>). "
                                "Sections and passages marked like this are cut.") + s[hero_end:]
    if s != src:
        page.write_text(s, encoding="utf-8", newline="")
    print("breakdown: sections marked:", ", ".join(BREAKDOWN_SECTIONS))


MINDMAP_CUT = ["Software Change Strategies", "Rollout, Shipping & Training", "Migration", "Closing Out & Project Trouble",
               "Plan-Driven vs. Agile Table"]
SUFFIX = " · not on final"
TAG = '<span class="panel-tag" style="background:#c2410c22;color:#c2410c">Not on the final</span>'


def mindmap():
    page = SE / "extra-resources/mindmaps/01-change-management/change-management.html"
    src = page.read_text(encoding="utf-8")
    s = src.replace(SUFFIX, "").replace(TAG, "")
    for label in MINDMAP_CUT:
        m = re.search(r'label: "' + re.escape(label) + r'",(\s*)desc: \'', s)
        if not m:
            print(f"  ! mindmap: {label} not found")
            continue
        s = s[:m.start()] + f'label: "{label}{SUFFIX}",' + m.group(1) + "desc: '" + TAG + s[m.end():]
    if s != src:
        page.write_text(s, encoding="utf-8", newline="")
    print(f"mind map: {len(MINDMAP_CUT)} branches labelled")


if __name__ == "__main__":
    annotated()
    breakdown()
    mindmap()
