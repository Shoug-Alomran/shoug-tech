#!/usr/bin/env python3
"""SE411 labs: Study Material > Labs, one page per lab with the code opened in the browser.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se411_labs.py --pack <folder with the lab projects>   (only to remake the ZIPs)
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se411_labs.py [--keep-previews]

Each lab is one ZIP (source, resources and pom.xml only) that docs/javascripts/lab-files.js unpacks in the page.
--pack leaves out build output, logs, Eclipse settings and Git data, and removes the author's details from pom.xml.
Safe to run again: it writes the lab pages, the Labs listing, the tile on Study Material and SE411's sidebar keys.
"""
import html
import json
import os
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_academic_sidebar as sidebar  # noqa: E402
import build_slide_hub as hub  # noqa: E402
from se411_annotated.common import DECKS  # noqa: E402
from se411_annotated.preview import Renderer  # noqa: E402
from se411_annotated.kit import inline  # noqa: E402

BASE = "/academics/software-engineering/se411/"
EXTRA = BASE + "extra-resources/"
URL = EXTRA + "labs/"
COURSE = ROOT / "docs" / BASE.strip("/")
LABS = COURSE / "extra-resources/labs"
VIEWER = ROOT / "docs/academics/software-engineering/se371/extra-resources/resource-viewers/lab-08-solution-5a3bdaf0/index.html"

MVN = "Import it as a Maven project, then run `%s`."
# number, slug, project folder, title, first file, chapter, [(slide, label)], what it is, how to run, what to notice
L = [
    (2, "lab-02-java-generics", "lab02", "Java Generics", "src/psu/se411/lab02/Pipeline.java", 2, [(12, "Generic classes"), (21, "Wildcards")],
     "Four short exercises: a generic list that prints itself, a box limited to numbers, wildcards, and a pipeline that changes type at every step.",
     "Plain Java, no Maven. Each class except `Transformer` has its own `main`.",
     ["`Pipeline.apply` has its own type parameter `<R>`, so a `Pipeline<String>` can become a `Pipeline<Integer>`. The program prints `Result: 84`.",
      "`List<? extends Number>` accepts a list of Integer and a list of Double. `List<Number>` would refuse both."]),
    (3, "lab-03-junit-testing", "Lab03", "Unit Testing with JUnit 5", "src/test/java/edu/psu/se411/model/StackTest.java", 1, [(51, "JUnit"), (57, "Checking code with tests")],
     "A generic `Stack` and three tests for it: last in comes out first, popping an empty stack throws, and three items come out in reverse order.",
     MVN % "mvn test",
     ["`@BeforeEach` gives every test a new stack, so no test depends on another.",
      "`assertThrows` passes only when the exception is thrown, and it returns the exception so you can check the message."]),
    (4, "lab-04-maven-introduction", "lab04-maven-intro", "Introduction to Maven", "pom.xml", 3, [(5, "Maven")],
     "A small JavaFX project that shows what `pom.xml` does: project details, one dependency and one plugin.",
     MVN % "mvn javafx:run",
     ["You never download JavaFX by hand. Maven reads the dependency and fetches it.",
      "The names, e-mail and links in this `pom.xml` are placeholders. Put your own."]),
    (5, "lab-05-exception-handling", "lab05", "Custom Exceptions", "src/main/java/se/psu/se411/Wallet.java", 3, [(44, "throw, throws, try and catch"), (73, "Custom exceptions")],
     "Two checked exceptions of your own: `InvalidAgeException`, and `InsufficientFundsException`, which carries the amounts with it.",
     "Import it as a Maven project, then run `MainApp`.",
     ["Same idea as Question 5 of Final 262: the exception stores the numbers, so the caller can use them and not only print a message.",
      "`MainApp` prints the stack trace of the first exception. The lecture's advice is to log it, which is what Lab 6 does."]),
    (6, "lab-06-logging-slf4j-log4j", "lab06_logging", "Logging with SLF4J and Log4j", "src/main/java/edu/spu/se411/lab06_logging/model/WalletAccount.java", 3, [(94, "Logging"), (73, "Best practices")],
     "The wallet again, now with a logger: debug for the details, warn for a refused operation, error for a real failure.",
     "Import it as a Maven project, then run `App`. The log goes to the console and to `logs/App/log4j/log.out`.",
     ["Change `DEBUG` to `INFO` in `log4j.properties` and run it again: the debug lines disappear and no code changes.",
      "`logger.error(\"...\", e)` passes the exception itself, so the stack trace is kept."]),
    (7, "lab-07-polymorphism-travel-booking", "lab07/lab07", "Polymorphism: Travel Booking System", "src/main/java/edu/spu/se411/lab07/model/Booking.java", 4, [(56, "Abstract classes"), (47, "Overriding and dynamic binding")],
     "Flights, trains and car rentals share an abstract `Booking`, and each one calculates its own price. This is the kind of design question the exams ask.",
     "Import it as a Maven project, then run `MainApp`.",
     ["The loop in `MainApp` never asks which kind of booking it has. The object decides.",
      "Four of the ten bookings are valid, for a total of 2515 SAR. Three have missing data and three break a limit, so you see both exceptions.",
      "`validateRange` sits in the superclass, so its three subclasses don't repeat the check."]),
    (8, "lab-08-observer-pattern-sensors", "lab08", "Observer Pattern: Sensors", "src/main/java/se/psu/edu/se411/lab08/observer/AbstractSubject.java", 4, [(99, "Interfaces"), (186, "Cloneable")],
     "Sensors tell a dashboard and a logger when a reading changes. It joins interfaces, an abstract class and `clone()` in one program.",
     "Import it as a Maven project, then run `MainApp`. It takes about ten seconds.",
     ["`clone()` gives the copy a **new** observer list. With `super.clone()` alone, both sensors would share one list.",
      "The logger leaves the humidity sensor halfway, so it ends with 15 updates and not 20."]),
    (9, "lab-09-strategy-pattern-inventory", "lab09_inventory", "Strategy Pattern: Generic Inventory", "src/main/java/edu/psu/se411/lab09_inventory/model/Inventory.java", 4, [(145, "Composition with interfaces")],
     "One generic `Inventory<T>` for books and devices, and a separate class for every way to search it.",
     "Import it as a Maven project, then run `App`.",
     ["To add a new search you write a new class. `Inventory` doesn't change.",
      "`SearchStrategy` has one method, so a lambda works too: `item -> item.getName().startsWith(\"The\")`.",
      "`getItems()` returns a copy, so nobody can change the inventory from outside."]),
    (11, "lab-11-threads-race-condition", "lab11_threads", "Threads and Race Conditions", "src/main/java/edu/psu/se411/lab11_threads/model/Transaction.java", 5, [(40, "Race conditions and synchronized"), (19, "Thread methods")],
     "Ten thousand threads move money between ten accounts. Without synchronization the total changes. With it, the total stays 10,000.",
     MVN % "mvn clean package exec:java",
     ["The synchronized method is **static** on purpose. Every payment is a new object, so an instance method would lock a different object each time.",
      "`join()` makes the program wait for all the threads before it adds up the balances."]),
    (12, "lab-12-thread-pools-locks-deadlock", "lab12_threads_locks", "Thread Pools, Locks and Deadlock", "src/main/java/edu/psu/se411/lab12_threads/model/Transaction.java", 5, [(36, "Thread pools"), (55, "Locks"), (63, "Deadlock")],
     "The same bank with a lock for each account: a fixed pool against a cached pool, a deadlock you can watch, and the fix.",
     "Import it as a Maven project. Run `App`, then `AppCachedPool`, then `DeadlockDemo`.",
     ["Compare `execute()` with `executeWithoutOrdering()`: the only difference is the order of the two locks. Quiz 2 (Stock Transfer) asks exactly this.",
      "`ANSWERS.md` explains the timings, the deadlock and why the fixed order removes it."]),
    (13, "lab-13-spring-boot-rest-api", "lab13", "Spring Boot REST API", "src/main/java/com/example/demo/controller/ProductController.java", 6, [(36, "Controllers"), (50, "Records and repositories")],
     "A read-only API for products, with the controller, service and repository in separate layers and an H2 database in memory.",
     "Run `./mvnw spring-boot:run`, then open `http://localhost:8080/api/v1/products`.",
     ["Try `/products/10`, `/products/99` and `/products/-1`. You get 200, 404 and 400.",
      "The price is a `BigDecimal`, because a `double` can't store a value like 0.1 exactly.",
      "No class uses `new` to get its service or repository. Spring passes them to the constructor."]),
    (14, "lab-14-spring-boot-crud-api", "lab14", "Spring Boot CRUD API", "src/main/java/psu/se411/lab14/controller/CourseController.java", 6, [(61, "POST"), (77, "PUT and DELETE")],
     "The full set for courses: create, read, update and delete, with validation. The finals ask you to write methods like these.",
     "Run `./mvnw spring-boot:run`. This one uses port 3000: `http://localhost:3000/api/v1/courses`.",
     ["`createCourse` returns 201 with a `Location` header, built from the new id.",
      "`updateCourses` returns 200. The lecture uses **204 NO CONTENT** for PUT, so write 204 in the exam.",
      "Only POST has `@Valid`, so PUT accepts a course with an empty code. Adding `@Valid` there is a good exercise."]),
]
SKIP_DIR = {"target", "bin", "logs", ".settings", ".git", ".metadata"}
SKIP_FILE = {".classpath", ".project", ".gitignore", ".gitattributes", "HELP.md"}
STYLE = """<style id="se411-lab-notes">
      .lab-notes { padding: 28px 40px 0; max-width: calc(78ch + 80px); box-sizing: border-box; color: var(--text-secondary); font-size: 1rem; line-height: 1.65; }
      .lab-notes p { margin: 0 0 12px; }
      .lab-notes h2 { margin: 18px 0 8px; font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; color: var(--text-primary); }
      .lab-notes ul { margin: 0 0 12px; padding-inline-start: 1.2em; list-style: disc; }
      .lab-notes li { margin-bottom: 7px; }
      .lab-notes code { font-family: var(--font-mono); font-size: .88em; padding: 1px 5px; background: rgba(184, 41, 234, .1); overflow-wrap: anywhere; }
      .lab-notes a { color: var(--brand-purple); text-decoration: underline; text-underline-offset: 3px; }
      @media (max-width: 768px) { .lab-notes { padding: 20px 16px 0; } }
    </style>"""


def name(lab):
    return "Lab %d: %s" % (lab[0], lab[3])


def read(p):
    return p.read_bytes().decode("utf-8").replace("\r\n", "\n")


def write(p, text):
    """Keep the line endings of the file on disk."""
    p.parent.mkdir(parents=True, exist_ok=True)
    was = p.read_bytes().decode("utf-8") if p.exists() else ""
    if "\r\n" in was:
        text = text.replace("\n", "\r\n")
    if text != was:
        p.write_bytes(text.encode("utf-8"))


def clean_pom(text):
    text = re.sub(r"<url>https://github\.com/[^<]*/[^<]*</url>", "<url>https://example.com/se411-lab</url>", text)
    text = re.sub(r"<url>https://github\.com/[^<]*</url>", "<url>https://example.com</url>", text)
    return re.sub(r"(<developer>\s*<name>)[^<]*(</name>\s*<email>)[^<]*(</email>)", r"\1Your Name\2you@example.com\3", text)


def pack(source):
    for lab in L:
        src, out = source / lab[2], LABS / lab[1] / (lab[1] + ".zip")
        out.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
            for p in sorted(src.rglob("*")):
                rel = p.relative_to(src)
                if p.is_dir() or SKIP_DIR & set(rel.parts) or p.name in SKIP_FILE:
                    continue
                data = p.read_bytes()
                if p.name == "pom.xml":
                    data = clean_pom(data.decode("utf-8")).encode("utf-8")
                info = zipfile.ZipInfo(lab[1] + "/" + rel.as_posix(), (2026, 1, 1, 0, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                info.external_attr = (0o755 if p.name == "mvnw" else 0o644) << 16
                z.writestr(info, data)


def meta(page, title, desc, url):
    page = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % title, page, count=1, flags=re.S)
    for attr, value in (('name="description"', desc), ('property="og:title"', title), ('property="og:description"', desc),
                        ('name="twitter:title"', title), ('name="twitter:description"', desc), ('property="og:url"', "https://shoug-tech.com" + url)):
        page = re.sub(r'(<meta\s+%s\s+content=")[^"]*(")' % re.escape(attr), lambda m: m.group(1) + value + m.group(2), page)
    page = re.sub(r'(<link\s+rel="canonical"\s+href=")[^"]*(")', lambda m: m.group(1) + "https://shoug-tech.com" + url + m.group(2), page)
    head = page.index("</head>")
    block = re.sub(r'("url":\s*")https://shoug-tech\.com/academics/[^"]*(")', lambda m: m.group(1) + "https://shoug-tech.com" + url + m.group(2), page[:head])
    block = re.sub(r'("name":\s*")[^"]*(")', lambda m: m.group(1) + title + m.group(2), block, count=1)
    block = re.sub(r'("description":\s*")[^"]*(")', lambda m: m.group(1) + desc + m.group(2), block, count=1)
    return block + page[head:]


def nav(page, data, url):
    m = sidebar.NAV_RE.search(page)
    return page[:m.start()] + sidebar.render_nav(data, url) + page[m.end():]


def crumbs(page, label, ar="", inside=False):
    start = page.index('<div class="breadcrumb">')
    end = page.index("</div>", start)
    link = lambda u, t: '<a class="breadcrumb-link" href="%s">%s</a> /\n            ' % (u, t)  # noqa: E731
    trail = (link("/academics/", "Academics") + link("/academics/software-engineering/", "Software Engineering") + link(BASE, "SE411")
             + '<a class="breadcrumb-link" href="%s" data-en-text="Study Material" data-ar-text="المواد الدراسية">Study Material</a> /\n            ' % EXTRA)
    if inside:
        trail += '<a class="breadcrumb-link" href="%s" data-en-text="Labs" data-ar-text="المختبرات">Labs</a> /\n            ' % URL
    now = ' data-en-text="%s" data-ar-text="%s"' % (label, ar) if ar else ""
    return page[:start] + '<div class="breadcrumb">\n            %s<span class="current"%s>%s</span>\n          ' % (trail, now, label) + page[end:]


def lab_page(lab, data):
    n, slug, _, title, first, ch, slides, about, run, notice = lab
    deck = DECKS["d%d" % ch]
    url, full = URL + slug + "/", name(lab)
    page = read(VIEWER).replace("SE371", "SE411").replace("se371", "se411").replace("Web Engineering", "Software Construction")
    desc = "SE411 Lab %d solution: %s in Java. Read the code in your browser or download the project, with notes on what to look for." % (n, title)
    page = meta(page, "SE411 %s | Solution and Notes" % full, html.escape(desc), url)
    page = crumbs(page, full, inside=True)
    page = page.replace('<div class="type-label">Lab 08 Solution</div>', '<div class="type-label">%s</div>' % full).replace("Lab 08 Solution", full)
    links = " · ".join('<a href="%sannotated-slides/%s/%s.html#slide-%d">%s (slide %d)</a>' % (BASE, deck[0], deck[1], s, t, s) for s, t in slides)
    notes = ('<section class="lab-notes" aria-label="Notes on this lab">\n          <p>%s</p>\n          <p><strong>Run it:</strong> %s</p>\n'
             '          <h2>What to look for</h2>\n          <ul>%s</ul>\n          <p><strong>From Chapter %d:</strong> %s</p>\n        </section>\n        ' % (
                 inline(about), inline(run), "".join("<li>%s</li>" % inline(x) for x in notice), ch, links))
    at = page.index('<section\n          class="resource-viewer"')
    page = page[:at] + notes + page[at:]
    file = url + slug + ".zip"
    page = re.sub(r'(class="viewer-download"\s+href=")[^"]+', lambda m: m.group(1) + file, page, count=1)
    page = re.sub(r'<div\s+class="lab-files"[^>]*></div>', '<div class="lab-files" data-zip="%s" data-open="%s/%s"></div>' % (file, slug, first), page, count=1)
    page = page.replace("</head>", STYLE + "\n  </head>", 1)
    write(LABS / slug / "index.html", nav(page, data, url))


def grid(rows, strips, url):
    return ('<div class="directory-container slide-hub" data-preview-grid>\n          <section class="slide-gallery" style="%s">\n'
            '            <div class="slide-gallery-grid">\n              %s\n            </div>\n          </section>\n        </div>' % (
                hub.strip_style(strips), hub.tiles_html(rows, url)))


def put_grid(page, block):
    start = hub.CONTAINER.search(page).start()
    return page[:start] + block + page[hub.balanced_end(page, start, "div"):]


def row(href, title, folder):
    return {"href": href, "title": title, "folder": folder, "extra": ""}


def sidebar_data():
    path = ROOT / "scripts/academic-sidebar.json"
    data = json.loads(read(path))
    kids = [c for c in data["children"][EXTRA] if c["url"] != URL]
    data["children"][EXTRA] = kids + [{"url": URL, "attrs": "", "label": "Labs"}]
    data["children"][URL] = [{"url": URL + lab[1] + "/", "attrs": "", "label": name(lab)} for lab in L]
    write(path, json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    return data


def main():
    if "--pack" in sys.argv:
        pack(Path(sys.argv[sys.argv.index("--pack") + 1]))
    data = sidebar_data()
    for lab in L:
        with zipfile.ZipFile(LABS / lab[1] / (lab[1] + ".zip")) as z:
            assert "%s/%s" % (lab[1], lab[4]) in z.namelist(), (lab[1], lab[4])
        lab_page(lab, data)
    keep, previews = "--keep-previews" in sys.argv, os.path.join(hub.PREVIEWS, "se411")
    rows = [row(URL + lab[1] + "/", name(lab), False) for lab in L]
    listing = nav(read(COURSE / "extra-resources/mindmaps/index.html"), data, URL)
    listing = meta(listing, "SE411 Labs with Solutions | Software Construction",
                   "SE411 lab solutions in Java: generics, JUnit, Maven, exceptions, logging, design patterns, threads, locks and Spring Boot REST APIs.", URL)
    listing = crumbs(listing, "Labs", "المختبرات")
    listing = re.sub(r'<div\s+class="type-label"[^>]*>.*?</div>', '<div class="type-label" data-en-text="LABS" data-ar-text="المختبرات">LABS</div>', listing, count=1, flags=re.S)
    top = COURSE / "extra-resources/index.html"
    folders = [row(EXTRA + "mindmaps/", "Mind Maps", True), row(EXTRA + "cheat-sheets/", "Cheat Sheets", True), row(URL, "Labs", True)]
    write(LABS / "index.html", put_grid(listing, grid(rows, ("", ""), URL)))
    with Renderer() as r:
        strips = hub.build_strip(r, rows, URL, previews, "extra-resources-labs", keep)
        write(LABS / "index.html", put_grid(listing, grid(rows, strips, URL)))
        strips = hub.build_strip(r, folders, EXTRA, previews, "extra-resources", keep)
    page = put_grid(read(top), grid(folders, strips, EXTRA))
    page = re.sub(r'<div\s+class="type-label"[^>]*>.*?</div>', '<div class="type-label" data-en-text="STUDY MATERIAL" data-ar-text="المواد الدراسية">STUDY MATERIAL</div>', page, count=1, flags=re.S)
    write(top, page)
    done = 0
    for path, url in sidebar.page_urls():
        p = Path(path)
        if COURSE in p.parents and sidebar.NAV_RE.search(read(p)):
            was = read(p)
            new = nav(was, data, url)
            if new != was:
                write(p, new)
                done += 1
    print("%d labs; sidebar updated on %d SE411 page(s)" % (len(L), done))


if __name__ == "__main__":
    main()
