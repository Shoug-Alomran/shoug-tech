#!/usr/bin/env python3
"""Build ELAN235 (Humanities) with the finance courses' builder.

Course facts: scripts/elan235/__init__.py. Teaching files: scripts/study_content/elan235/. Quizzes and mock exams:
scripts/elan235/quizzes.py. Annotated-slide notes: scripts/elan235/annotated/.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_elan235.py                 # course pages and annotated slides
    ... build_elan235.py --register                                                # shared files only
Then: install_annotated_study.py elan235, install_breakdown_contents.py and install_breakdown_language.py
academics/humanities/elan235, build_exam_folders.py elan235, build_slide_hub.py humanities/elan235.
Annotated slides need Tesseract on PATH.
"""
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import annotated_slides  # noqa: E402
import build_finance_courses as fc  # noqa: E402
import build_finance_annotated_slides as fa  # noqa: E402
import finance_annotated  # noqa: E402
from elan235 import COURSE, HANDOUTS, quizzes  # noqa: E402

bcs, nc = fc.bcs, fc.nc
CODE = COURSE["code"]
HERE = os.path.dirname(os.path.abspath(__file__))


class ElanCourse(fc.FinanceCourse):
    def __init__(self, c):
        bcs.Course.__init__(self, c)
        self.bank = quizzes
        self.exam_notes = {e[0]: e[3] for e in c["study_exams"]}
        bcs.EXTRA_RESOURCES[CODE] = HANDOUTS + bcs.EXTRA_RESOURCES[CODE]

    def mock_page(self, i, folder, title, numbers, per_deck):
        return super().mock_page(i, folder, title.replace("Practice ", "", 1), numbers, per_deck)

    def frame_page(self, url, path, section, upper, i, title, *rest):
        return super().frame_page(url, path, section, upper, i, title.replace("Practice Major", "Major"), *rest)

    def row(self, url, i, title, *rest):
        return super().row(url, i, title.replace("Practice Major", "Major"), *rest)

    # Three mocks share one exam, so they share one cheat sheet.
    def write_cheats(self, data):
        exams, bcs.EXAMS[CODE] = bcs.EXAMS[CODE], [("major-1", "Major 1", (1, 2), 0)]
        try:
            super().write_cheats(data)
        finally:
            bcs.EXAMS[CODE] = exams

    def update_sidebar(self):
        data = super().update_sidebar()
        for row in data["children"][self.url + "exams/"]:
            row["label"] = row["label"].replace("Practice Major", "Major")
        cheats = self.url + bcs.CHEAT_PATH
        data["children"][cheats] = [{"url": cheats + "major-1/", "attrs": "", "label": "Major 1 Cheat Sheet"}]
        fc.save_data(data)
        return data


def study_tools(c):
    """fc.study_tools writes business URLs into the glossary and listing vault wrappers."""
    src = nc.read(os.path.join(HERE, "build_econ102_study_tools.py"))
    for old, new in (("business", "humanities"), ("Business", "Humanities"), ("ECON102", CODE), ("econ102", CODE.lower())):
        src = src.replace(old, new)
    scope = {"__name__": "elan235_study_tools", "__file__": os.path.join(HERE, "build_econ102_study_tools.py")}
    exec(compile(src, "elan235_study_tools", "exec"), scope)
    scope["main"]()


def handout_pages(c):
    """PDF viewers for the practice handouts, cloned from a slide viewer."""
    data = fc.load_data()
    slug, title = c["decks"][0][1], nc.esc(c["decks"][0][2])
    shell = nc.read(os.path.join(nc.course_dir(c), "slides", slug, "index.html"))
    for i, (folder, name) in enumerate(HANDOUTS):
        url = "%sextra-resources/%s/" % (c["url"], folder)
        t = shell.replace("%sslides/%s/" % (c["url"], slug), url).replace(slug, folder).replace(title, name)
        head, rest = t.split("<main", 1)
        rest = rest.replace(c["url"] + "slides/", c["url"] + "extra-resources/").replace("ITEM_01 // SLIDES", "ITEM_%02d // STUDY MATERIAL" % (i + 1))
        rest = re.sub(r">\s*Slides\s*</a", ">Study Material</a", rest, count=1)
        link = lambda j, cls, word: ('<a href="%sextra-resources/%s/" class="nav-link %s">%s</a>' % (c["url"], HANDOUTS[j][0], cls, word)
                                     if 0 <= j < len(HANDOUTS) else '<span class="nav-link %s disabled">%s</span>' % (cls, word))
        t = nc.replace_block(r'<div class="nav-strip">.*?</div>', '<div class="nav-strip">%s%s</div>'
                             % (link(i - 1, "prev", "&lt;- PREVIOUS"), link(i + 1, "next", "NEXT -&gt;")), head + "<main" + rest)
        nc.write(os.path.join(nc.course_dir(c), "extra-resources", folder, "index.html"), nc.stamp(t, data, url))


def annotated(c):
    finance_annotated.HERE = os.path.join(HERE, "elan235", "annotated")
    package, built = finance_annotated.install(c)
    first = c["deck_info"][0]["study"]
    annotated_slides.build(annotated_slides.Course(
        code=CODE, name=c["name"], track="humanities", package=package, built=built, read_deck=fa.read_deck,
        template=(first, first.split("-", 1)[1]), after=("slides/", "Slides"),
        page_name=lambda deck: annotated_slides.C.decks[deck["key"]][3], item_label=lambda label: label,
        papers=annotated_slides.PAPER_WORDS, prof_legend=False))
    fa.link_listing(c)


def register(c):
    """Sidebar tree, slide index, academics list, routes and the two syllabus weight files."""
    data = fc.load_data()
    group = nc.group_of(data, "tree-humanities")
    if not any(k.get("url") == c["url"] for k in group["children"]):
        group["children"].append({"type": "course", "url": c["url"], "label": CODE})
    fc.save_data(data)
    nc.SLIDE_ANCHORS[CODE] = '  "/academics/humanities/com201/": {'
    nc.update_slide_index(c)

    path = os.path.join(nc.DOCS, "data/academics.json")
    raw = nc.read(path)
    if '"slug": "elan235"' not in raw:
        eol = "\r\n" if "\r\n" in raw else "\n"
        row = {"slug": "elan235", "code": CODE, "title": {"en": c["name"], "ar": c["name_ar"]}, "status": "available"}
        block = "\n".join("        " + l for l in json.dumps(row, indent=2, ensure_ascii=False).split("\n")) + ",\n"
        at = raw.rindex("        {", 0, raw.index('"slug": "psy101"'))
        nc.write(path, raw[:at] + block.replace("\n", eol) + raw[at:])
        json.loads(nc.read(path))

    path = os.path.join(nc.DOCS, "javascripts/course-routes.js")
    t = nc.read(path)
    if "elan235:" not in t:
        anchor = '  ethcs303: "'
        assert t.count(anchor) == 1
        nc.write(path, t.replace(anchor, '  elan235: "%s",%s' % (c["url"], "\r\n" if "\r\n" in t else "\n") + anchor))

    items = [(en.replace("Final Examination", "Final Exam"), int(p.strip("%"))) for en, _ar, p in c["weights"]]
    assert sum(p for _t, p in items) == 100
    key = lambda t: "final" if t == "Final Exam" else re.sub(r"[^a-z0-9]+", "-", t.lower())
    grades = {"syllabus": c["url"] + "syllabus.pdf", "items": [{"key": key(t), "title": t, "weight": p} for t, p in items]}
    plan = {"syllabus": c["url"] + "syllabus.pdf",
            "chapters": [dict({"n": str(n), "title": en}, **({"exams": ex} if ex else {})) for n, en, _ar, ex in c["chapters"]],
            "items": [dict({"title": t.replace("Final Exam", "Final exam"), "weight": p}, **({"exam": True} if "roject" not in t else {})) for t, p in items]}
    p1, p2 = (os.path.join(nc.DOCS, p) for p in ("account/calendar/syllabus-weights.json", "academic-plan-themes/course-syllabi.json"))
    w = json.loads(nc.read(p1))
    holder = w if "SE 423" in w else next(v for v in w.values() if isinstance(v, dict) and "SE 423" in v)
    holder["ELAN 235"] = grades
    nc.write(p1, json.dumps(w, indent=2, ensure_ascii=False) + "\n")
    s = json.loads(nc.read(p2))
    s[CODE] = plan
    nc.write(p2, json.dumps(s, indent=2, ensure_ascii=False) + "\n")
    subprocess.run(["npx.cmd" if os.name == "nt" else "npx", "--no-install", "prettier", "--write", os.path.relpath(p2, nc.REPO)], cwd=nc.REPO, check=True)


def main():
    if "--register" not in sys.argv:
        fc.FinanceCourse, fc.study_tools = ElanCourse, study_tools
        fc.build_course(COURSE)
        handout_pages(COURSE)
        annotated(COURSE)
    register(COURSE)


if __name__ == "__main__":
    main()
