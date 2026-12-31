#!/usr/bin/env python3
"""Build the finance courses FIN340, FIN420, FIN432 and FIN472 (Business section).

Course facts: scripts/finance_courses.py (from each syllabus.pdf).
Teaching files: scripts/study_content/fin*/  -> breakdowns, mind maps, cheat sheets, glossary, listing vault.
Questions: scripts/finance_quizzes/fin*.py   -> chapter quizzes and practice exams (practice-quiz.js engine).
Annotated slides are separate: build_finance_annotated_slides.py (run it after this script).

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_finance_courses.py            # all four
    ... build_finance_courses.py fin432                                                # one course
    ... build_finance_courses.py --register                                            # shared files only

To add a chapter: drop the PDF in the course's slides/ folder, add a deck() in finance_courses.py, add its teaching
file and its quiz, then rerun. Every step can be re-run.
"""
import glob
import html
import importlib
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_course_study as bcs  # noqa: E402
import build_new_courses as nc  # noqa: E402
from build_academic_sidebar import DATA_FILE  # noqa: E402
from build_se423_quizzes import LABELS, SECTIONS, check  # noqa: E402
from finance_courses import COURSES  # noqa: E402

DOCS = nc.DOCS
nc.SECTIONS["business"] = ("Business", "إدارة الأعمال")
QUIZ_HEAD = os.path.join(DOCS, "academics/software-engineering/se423/exams/04-introduction-quiz/04-introduction-quiz.html")


def load_data():
    with open(DATA_FILE, encoding="utf-8") as f:
        return json.load(f)


def save_data(data):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")


# ---------------------------------------------------------------- course pages

def overview(data, c):
    nc.EXAM_PAGE_COUNTS[c["code"]] = [
        (en, ar, [(d["tuple"][4], d["title"], d["slug"], d["pages"]) for d in c["deck_info"] if d["n"] in nums],
         sum(d["pages"] for d in c["deck_info"] if d["n"] in nums)) for en, ar, nums in c["counts"]]
    nc.build_overview(data, c)
    path = os.path.join(nc.course_dir(c), "index.html")
    t = nc.read(path).replace(c["url"] + "syllabus.docx", c["url"] + "syllabus.pdf")
    t = re.sub(r'(<div class="exam-scope-note" data-ar-text=")[^"]*(">).*?(</div>)',
               lambda m: m[1] + nc.esc(c["scope_ar"]) + m[2] + c["scope"] + m[3], t, count=1, flags=re.S)
    t = t.replace('Credit Hours</span><span class="data-block-val">3<', 'Credit Hours</span><span class="data-block-val">%d<' % c["credits"])
    t = re.sub(r'(<span class="meta-key"[^>]*>CREDITS?(?: HOURS)?</span>\s*<span[^>]*>\s*)\d+', lambda m: m[1] + str(c["credits"]), t)
    # The full syllabus outline: chapters without a deck are listed too.
    have = {d["n"]: d for d in c["deck_info"]}
    num = lambda n: ("CH %d" if c["word"] == "Chapter" else "TOPIC %d") % n
    rows = "".join(
        nc.topic_row(num(n), en, ar, "%sslides/%s/" % (c["url"], have[n]["slug"])) if n in have else
        '<div class="topic-item"><span class="topic-num">%s</span><span class="topic-name" data-ar-text="%s">%s</span>'
        '<span class="topic-meta" data-ar-text="لا توجد شرائح بعد">NO SLIDES YET</span></div>' % (num(n), nc.esc(ar), nc.esc(en))
        for n, en, ar, _exams in c["chapters"])
    t, k = re.subn(r'(id="section-syllabus-index">02_SYLLABUS_INDEX</div><div class="topics-list"[^>]*>).*?(?=</div><div class="section-label" id="section-learning)',
                   lambda m: m[1] + rows, t, count=1, flags=re.S)
    if k != 1:
        raise SystemExit("overview lost its syllabus index")
    nc.write(path, t)


def preview_strip(c):
    """slides-university.jpg: the first page of each deck, 480x360, stacked in listing order."""
    from PIL import Image, ImageOps
    import io
    strip = Image.new("RGB", (480, 360 * len(c["decks"])), "white")
    for i, d in enumerate(c["deck_info"]):
        pdf = os.path.join(nc.course_dir(c), "slides", d["slug"], d["slug"] + ".pdf")
        png = subprocess.run(["pdftoppm", "-f", "1", "-l", "1", "-r", "80", "-png", pdf], capture_output=True, check=True).stdout
        strip.paste(ImageOps.fit(Image.open(io.BytesIO(png)).convert("RGB"), (480, 360)), (0, 360 * i))
    out = os.path.join(DOCS, "assets/previews", c["code"].lower(), "slides-university.jpg")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    strip.save(out, quality=82, optimize=True, progressive=True)


# ---------------------------------------------------------------- quizzes (practice-quiz.js)

def quiz_page(c, title, chapter, quiz, slug, url, note=""):
    counts = {}
    for it in quiz["items"]:
        counts[it["type"]] = counts.get(it["type"], 0) + 1
    fmt = " · ".join("%d %s" % (counts[k], LABELS[k]) for k, *_ in SECTIONS if k in counts)
    sections = [{"title": t, "short": s, "note": n, "items": [i for i in quiz["items"] if i["type"] == k]}
                for k, t, s, n in SECTIONS if k in counts]
    data = json.dumps({"id": "%s-%s" % (c["code"].lower(), slug), "minutes": quiz["minutes"], "sections": sections},
                      ensure_ascii=False).replace("</", "<\\/")
    check("%s %s" % (c["code"], slug), quiz)
    e, code = html.escape, c["code"]
    full = "%s %s" % (code, title)
    desc = "%s: %s. Mixed question types from the lecture slides, graded instantly with explanations." % (full, quiz["blurb"].rstrip("."))
    desc = desc if len(desc) <= 300 else desc[:desc.rfind(" ", 0, 297)] + "…"
    head = nc.read(QUIZ_HEAD)
    head = head[:head.index("</head>")]
    old = "https://shoug-tech.com/academics/software-engineering/se423/exams/04-introduction-quiz/"
    head = head.replace(old, url)
    head = head.replace("SE423 exam visual", "Exam visual")
    head = re.sub(r"<title>.*?</title>", lambda _m: "<title>%s | Shoug's Digital Garden</title>" % e(full), head, count=1, flags=re.S)
    head = re.sub(r'(<meta\s+(?:property="og:title"|name="twitter:title")\s+content=")[^"]*', lambda m: m[1] + e(full), head)
    head = re.sub(r'(<meta\s+(?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]*',
                  lambda m: m[1] + e(desc), head)
    ld = json.dumps({"@context": "https://schema.org", "@type": "WebPage", "url": url, "name": full, "description": desc}, ensure_ascii=False)
    head = re.sub(r'(<script\s+type="application/ld\+json"[^>]*>).*?(</script>)', lambda m: m[1] + ld + m[2], head, flags=re.S)
    if re.search(r"SE423|se423", head):
        raise SystemExit("quiz head still names SE423: " + re.search(r".{40}(SE423|se423).{40}", head, re.S)[0])
    scope = ("<br /><b>Scope:</b> %s" % e(note)) if note else ""
    return head + """</head>

  <body data-theme="dark">
    <div class="topbar"><div class="topbar-inner">
      <div class="brand"><span class="course">%s · %s</span><span class="title">%s</span></div>
      <div class="controls"><div class="timer" id="timer">%02d:00</div>
        <button class="toggle-btn" id="themeToggle" aria-label="Toggle dark and light mode" title="Toggle dark/light">☀️</button></div>
    </div></div>
    <div class="exam-header">
      <div class="stamp-row"><span class="dot"></span> Self-graded practice, not a past paper</div>
      <h1>%s</h1>
      <p>%s Submit for instant grading: every question shows the answer and why.</p>
      <div class="meta-strip">
        <span>Total: <b><span data-total>…</span> points</b></span>
        <span>Time limit: <b>%d minutes</b></span>
        <span>Questions: <b>%d</b></span>
        <span>Format: <b>%s</b></span>
      </div>
      <div class="coverage-strip"><b>How it's graded:</b> short answers are checked only against the points each question asks for. The
        check looks for key words, so after submitting you can claim any point you made in other words with “I covered this”.%s</div>
    </div>
    <main>
      <hr class="rule-line" />
      <div id="pq-root"></div>
      <div class="submit-zone"><button class="submit-btn" id="submitBtn">Submit</button>
        <button class="reset-link" id="resetBtn" style="display: none">Reset and try again</button></div>
      <div class="score-panel" id="scorePanel"><div class="big-score" id="bigScore">0</div>
        <div class="score-sub" id="scoreSub"></div><div class="score-breakdown" id="scoreBreakdown"></div></div>
    </main>
    <footer>%s · <b>Shoug Alomran</b></footer>
    <script type="application/json" id="quiz-data">%s</script>
    <script src="/javascripts/practice-quiz.js?v=1"></script>
    <script src="/javascripts/quiz-mistakes.js" defer></script>
  </body>
</html>
""" % (code, e(chapter), e(title), quiz["minutes"], e(title), e(quiz["blurb"]), quiz["minutes"], len(quiz["items"]), e(fmt), scope,
       e(full), data)


class FinanceCourse(bcs.Course):
    def __init__(self, c):
        super().__init__(c)
        self.bank = importlib.import_module("finance_quizzes." + c["code"].lower())
        self.exam_notes = {e[0]: e[3] for e in c["study_exams"]}

    def breakdown_page(self, i, deck):
        spread, bcs.spread = bcs.spread, lambda items, count: spread(items, 10 if count == 8 else count)
        try:
            page = super().breakdown_page(i, deck)
        finally:
            bcs.spread = spread
        return self.slide_images(page, deck)

    def slide_images(self, page, deck):
        """Small webp copies of the slides that ::slide blocks show. The breakdown keeps its own copies because
        the annotated-slides figures move to R2 at deploy."""
        from PIL import Image
        import io
        figures = os.path.join(self.out, "annotated-slides", deck["slug"], "figures")
        folder = os.path.join(self.out, "slide-breakdowns", self.folder("breakdown", deck), "slides")
        os.makedirs(folder, exist_ok=True)
        used = sorted({int(n) for n in re.findall(r'<img src="slides/slide-(\d+)\.webp"', page)})
        for n in used:
            source = os.path.join(figures, "slide-%02d.jpg" % n)
            if not os.path.isfile(source):
                pdf = os.path.join(self.out, "slides", deck["sources"], deck["sources"] + ".pdf")
                source = io.BytesIO(subprocess.run(["pdftoppm", "-f", str(n), "-l", str(n), "-scale-to-x", "1440", "-scale-to-y", "-1",
                                                    "-png", pdf], capture_output=True, check=True).stdout)
            img = Image.open(source).convert("RGB")
            img = img.resize((1200, round(img.height * 1200 / img.width)), Image.LANCZOS)
            name = "slide-%02d.webp" % n
            img.save(os.path.join(folder, name), quality=80, method=6)
            page = page.replace('<img src="slides/%s"' % name, '<img src="slides/%s" width="%d" height="%d"' % (name, *img.size))
        for old in set(os.listdir(folder)) - {"slide-%02d.webp" % n for n in used}:
            os.remove(os.path.join(folder, old))
        return page

    def quiz_page(self, i, deck):
        folder = self.folder("quiz", deck)
        return quiz_page(self.c, self.item_title("quiz", deck), deck["head"], self.bank.QUIZZES[deck["slug"]], folder,
                         bcs.SITE + self.href("quiz", deck))

    def mock_page(self, i, folder, title, numbers, per_deck):
        key = folder.replace("practice-", "", 1)
        return quiz_page(self.c, title, " + ".join(d["head"] for d in self.mock_decks(numbers)), self.bank.EXAMS[key], folder,
                         "%s%sexams/%s/" % (bcs.SITE, self.url, folder), self.exam_notes[key])

    def write_cheats(self, data):
        # OneDrive can lock an emptied folder; its files are rewritten next, so skip what can't be removed.
        real = bcs.shutil.rmtree
        bcs.shutil.rmtree = lambda p, *a, **k: real(p, ignore_errors=True)
        try:
            super().write_cheats(data)
        finally:
            bcs.shutil.rmtree = real

    def restamp(self, data):
        for path in glob.glob(os.path.join(self.out, "**", "index.html"), recursive=True):
            text = nc.read(path)
            rel = os.path.relpath(os.path.dirname(path), DOCS).replace(os.sep, "/")
            new = nc.stamp(text, data, "/" + rel + "/")
            if new != text:
                nc.write(path, new)


def study_tools(c):
    """Glossary and listing vault, with ECON102's builder pointed at this course."""
    src = nc.read(os.path.join(nc.REPO, "scripts/build_econ102_study_tools.py"))
    src = src.replace("ECON102", c["code"]).replace("econ102", c["code"].lower())
    scope = {"__name__": "finance_study_tools", "__file__": os.path.join(nc.REPO, "scripts/build_econ102_study_tools.py")}
    exec(compile(src, "finance_study_tools", "exec"), scope)
    scope["main"]()
    if c["word"] == "Topic":
        for page in ("glossary/glossary.html", "listing-vault/listing-vault.html"):
            path = os.path.join(nc.course_dir(c), "extra-resources", page)
            t = nc.read(path)
            nc.write(path, re.sub(r"\bChapter (?=\d)", "Topic ", t).replace("chapter study guides", "topic study guides"))


def label_study_material(c):
    """Listings come from an exams page and keep its "EXAMS" label; the vault keeps the glossary's og:url."""
    for path in glob.glob(os.path.join(nc.course_dir(c), "extra-resources", "**", "index.html"), recursive=True):
        t = nc.read(path)
        new = re.sub(r'(class="type-label"\s+data-en-text=")EXAMS("\s+data-ar-text=")[^"]*("\s*>\s*\[?\s*)EXAMS',
                     r'\1STUDY MATERIAL\2المواد الدراسية\3STUDY MATERIAL', t)
        if "listing-vault" in path:  # cloned from the glossary page
            new = re.sub(r'(property="og:url"\s+content="[^"]*/extra-resources/)glossary/', r"\1listing-vault/", new)
        if new != t:
            nc.write(path, new)


def build_course(c):
    print("==", c["code"])
    nc.move_decks(c)
    data = load_data()
    nc.add_course_entries(data, c)
    save_data(data)
    overview(data, c)
    nc.build_listing(data, c)
    nc.build_viewers(data, c)
    preview_strip(c)
    # build_slide_hub.py leaves redirects here, and the study build won't overwrite a redirect.
    for folder in ("slide-breakdowns", "annotated-slides"):
        stub = os.path.join(nc.course_dir(c), folder, "index.html")
        if os.path.isfile(stub) and "Slides moved</title>" in nc.read(stub):
            os.remove(stub)
    bcs.EXAMS[c["code"]] = [(k, name, nums, 0) for k, name, nums, _note in c["study_exams"]]
    bcs.EXTRA_RESOURCES[c["code"]] = [("glossary", "Glossary"), ("listing-vault", "Listing Vault")]
    FinanceCourse(c).build()
    study_tools(c)
    import build_econ102_course as econ
    econ.COURSE_DIR, saved = nc.course_dir(c), econ.COURSE_DIR
    econ.install_page_addons()
    econ.COURSE_DIR = saved
    label_study_material(c)


# ---------------------------------------------------------------- shared files

def register():
    data = load_data()
    group = nc.group_of(data, "tree-business")
    for c in COURSES:
        if not any(k.get("url") == c["url"] for k in group["children"]):
            group["children"].append({"type": "course", "url": c["url"], "label": c["code"]})
        nc.SLIDE_ANCHORS[c["code"]] = '  "/academics/business/econ101/": {'
        nc.update_slide_index(c)
    save_data(data)

    path = os.path.join(DOCS, "data/academics.json")
    raw = nc.read(path)
    site = json.loads(raw)
    def find(o):
        if isinstance(o, dict):
            if any(k.get("slug") == "econ102" for k in o.get("courses", []) if isinstance(k, dict)):
                return o["courses"]
            o = list(o.values())
        for v in o if isinstance(o, list) else []:
            hit = find(v) if isinstance(v, (dict, list)) else None
            if hit is not None:
                return hit
    rows = find(site)
    for c in COURSES:
        if not any(r["slug"] == c["code"].lower() for r in rows):
            rows.append({"slug": c["code"].lower(), "code": c["code"], "title": {"en": c["name"], "ar": c["name_ar"]}, "status": "available"})
    if json.loads(raw) != site:
        eol = "\r\n" if "\r\n" in raw else "\n"
        nc.write(path, (json.dumps(site, indent=2, ensure_ascii=False) + "\n").replace("\n", eol))

    path = os.path.join(DOCS, "javascripts/course-routes.js")
    t, anchor = nc.read(path), '  econ102: "/academics/business/econ102/",\n'
    if anchor not in t:
        anchor = anchor.replace("\n", "\r\n")
    lines = "".join('  %s: "%s",\n' % (c["code"].lower(), c["url"]) for c in COURSES if c["code"].lower() + ":" not in t)
    if lines:
        nc.write(path, t.replace(anchor, anchor + lines, 1))

    path = os.path.join(DOCS, "account/calendar/syllabus-weights.json")
    w = json.loads(nc.read(path))
    path2 = os.path.join(DOCS, "academic-plan-themes/course-syllabi.json")
    s = json.loads(nc.read(path2))
    holder = w if "SE 423" in w else next(v for v in w.values() if isinstance(v, dict) and "SE 423" in v)
    for c in COURSES:
        items = []
        for en, _ar, pct in c["weights"]:
            en = {"Final Examination": "Final Exam"}.get(en, en)
            items.append((en, int(pct.strip("%"))))
        assert sum(p for _t, p in items) == 100, c["code"]
        key = lambda t: "final" if t == "Final Exam" else re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")
        holder[c["code"][:3] + " " + c["code"][3:]] = {
            "syllabus": c["url"] + "syllabus.pdf", "items": [{"key": key(t), "title": t, "weight": p} for t, p in items]}
        s[c["code"]] = {
            "syllabus": c["url"] + "syllabus.pdf",
            "chapters": [dict({"n": str(n), "title": en}, **({"exams": ex} if ex else {})) for n, en, _ar, ex in c["chapters"]],
            "items": [dict({"title": t.replace("Final Exam", "Final exam"), "weight": p},
                           **({"exam": True} if re.match(r"Major|Quiz|Final", t) else {})) for t, p in items]}
    nc.write(path, json.dumps(w, indent=2, ensure_ascii=False) + "\n")
    nc.write(path2, json.dumps(s, indent=2, ensure_ascii=False) + "\n")
    npx = "npx.cmd" if os.name == "nt" else "npx"
    subprocess.run([npx, "--no-install", "prettier", "--write", os.path.relpath(path2, nc.REPO)], cwd=nc.REPO, check=True)


def main():
    wanted = {a.upper() for a in sys.argv[1:] if not a.startswith("--")}
    if "--register" not in sys.argv:
        for c in COURSES:
            if not wanted or c["code"] in wanted:
                build_course(c)
    register()


if __name__ == "__main__":
    main()
