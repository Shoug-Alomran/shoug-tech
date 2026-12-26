#!/usr/bin/env python3
"""Add CYS405 past papers (scripts/cys405_annotated/past_quiz2.py) to the exams section and the annotated slides.

The CYS405 exams hub, its folder pages and the old annotated decks carry edits no builder reproduces, so this edits
them in place instead of rebuilding:

- exams/<folder>/<file>.html: the paper, in the CYS405 chapter-quiz engine (cloned from the live Chapter 4 quiz),
  options in the printed order;
- exams/<folder>/index.html: its wrapper, cloned from the Chapter 4 quiz wrapper;
- exams/past-papers/index.html: a "Past Papers" folder page (cloned from chapter-quizzes/) with one tile per paper,
  a folder tile on the exams hub, and a preview strip (docs/assets/previews/cys405/exams-past.jpg);
- sidebar: EXAMS > Past Papers > the paper, added to scripts/academic-sidebar.json and spliced into the existing
  CYS405 pages' sidebars without re-rendering them (that would collapse the pretty-printed navs);
- annotated decks: each question becomes a "Past exam" card on the slide it belongs to (skipped if already there).

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cys405_past_papers.py
Then: PYTHONUTF8=1 .venv/Scripts/python.exe scripts/install_annotated_study.py cys405
Running it twice is safe.
"""
from __future__ import annotations

import html
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

import add_cys403_past_to_annotated as splicer  # noqa: E402  (reused card-splicing logic)
import build_academic_sidebar as sidebar  # noqa: E402
import build_slide_hub as hub  # noqa: E402
from annotated_page import e, pick_html, rich  # noqa: E402
from cys405_annotated import past_quiz2 as P  # noqa: E402

COURSE = ROOT / 'docs/academics/cybersecurity/cys405'
URL = '/academics/cybersecurity/cys405/'
SITE = 'https://shoug-tech.com'
EXAMS = COURSE / 'exams'
FOLDER = 'past-papers'
FOLDER_URL = URL + 'exams/' + FOLDER + '/'
PAPER_URL = URL + 'exams/' + P.PAPER['folder'] + '/'
REF_QUIZ = EXAMS / '04-enumeration-quiz'
SIDEBAR_JSON = ROOT / 'scripts/academic-sidebar.json'


def read(p: Path) -> str:
    return p.read_text(encoding='utf-8')


def write(p: Path, text: str) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding='utf-8', newline='')


def h(text: str) -> str:
    """The quiz engine inserts questions, options and explanations as HTML."""
    return html.escape(text, quote=False)


def js(v) -> str:
    return json.dumps(v, ensure_ascii=False)


# --------------------------------------------------------------------------- quiz page

def quiz_page() -> str:
    page = read(REF_QUIZ / 'enumeration-quiz.html')
    title = 'CYS405 · %s — Past Paper' % P.PAPER['title']
    n = len(P.QUESTIONS)
    desc = 'CYS405 %s past paper: %d questions on %s, with the marked answers and an explanation for each.' % (
        P.PAPER['title'], n, P.PAPER['scope'])
    page = re.sub(r'<title>.*?</title>', '<title>%s</title>' % e(title), page, count=1, flags=re.S)
    page = page.replace('CYS405 · Chapter 4 Quiz — Digging Deeper: Enumeration', e(title))
    page = re.sub(r'(<meta\s+(?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]*',
                  lambda m: m.group(1) + e(desc), page)
    page = page.replace(SITE + URL + 'exams/04-enumeration-quiz/', SITE + PAPER_URL)
    page = page.replace('<div class="eyebrow">CYS405 · CHAPTER 4</div>', '<div class="eyebrow">CYS405 · PAST PAPER</div>')
    page = page.replace('<strong>Digging Deeper: Enumeration — Chapter Quiz</strong>', '<strong>%s — Past Paper</strong>' % e(P.PAPER['title']))
    page = page.replace('<div class="timer" id="timer">95:00</div>', '<div class="timer" id="timer">%02d:00</div>' % P.PAPER['minutes'])
    page = page.replace('let left = 5700,', 'let left = %d,' % (P.PAPER['minutes'] * 60))
    hero = ('<div class="eyebrow">REAL PAST PAPER · AS PRINTED</div>\n        <h1>%s</h1>\n        <p>\n          %s. The options are in the '
            'printed order and the answers are the ones marked on the paper. Submit for instant grading; every question has an explanation.\n        </p>\n'
            '        <div class="meta">\n          <b>%d questions</b><span>%d MCQ</span\n          ><span>%d points</span><span>%d minutes</span>\n        </div>'
            % (e(P.PAPER['title']), e(P.PAPER['scope']), n, n, n, P.PAPER['minutes']))
    page = re.sub(r'<div class="eyebrow">SELF-GRADED · COMPREHENSIVE PRACTICE</div>.*?</div>\s*(?=<div class="progress">)',
                  hero + '\n        ', page, count=1, flags=re.S)
    page = re.sub(r'\s*<section>\s*<h2>Short Answer — Explain and Connect</h2>\s*<div id="short"></div>\s*</section>',
                  '', page, count=1)
    page = page.replace('<h2>Multiple Choice — Concept Application</h2>', '<h2>Multiple Choice</h2>')
    # ch: the chapter of the slide each question maps to, so the mock exam builder can tag it.
    mcq = ''.join('          {\n            ch: %s,\n            q: %s,\n            options: [\n%s            ],\n            correct: %d,\n            why: %s,\n          },\n'
                  % (js('Ch %d' % int(where[0][1:])), js(h(q)), ''.join('              %s,\n' % js(h(o)) for o in opts), a, js(h(why)))
                  for q, opts, a, why, where in P.QUESTIONS)
    start = page.index('const MCQ = [')
    end = page.index('const mc = document.getElementById("mcq")')
    page = page[:start] + 'const MCQ = [\n' + mcq + '        ];\n      const SHORT = [];\n      ' + page[end:]
    page = page.replace('sa = document.getElementById("short");', 'sa = document.getElementById("short") || document.createElement("div");')
    assert 'Digging Deeper' not in page.split('<script>')[0].split('</head>')[1], 'leftover chapter text'
    return page


def wrapper() -> str:
    page = read(REF_QUIZ / 'index.html')
    label = P.PAPER['label']
    page = page.replace('CYS405 | Chapter 4 Quiz', 'CYS405 | Past Paper · %s' % e(label))
    page = page.replace(SITE + URL + 'exams/04-enumeration-quiz/', SITE + PAPER_URL)
    page = page.replace('<span class="current">Chapter 4 Quiz</span>', '<span class="current">%s</span>' % e(label))
    page = page.replace('ITEM_04 // EXAMS', 'ITEM_01 // PAST PAPERS')
    page = page.replace('<h1 class="ch-title uppercase">Chapter 4 Quiz</h1>', '<h1 class="ch-title uppercase">Past Paper · %s</h1>' % e(label))
    page = page.replace('./enumeration-quiz.html', './%s.html' % P.PAPER['file'])
    page = page.replace('title="Chapter 4 Quiz"', 'title="%s"' % e(label))
    page = page.replace('href="%sexams/"\n              >[ <- BACK TO INDEX ]' % URL, 'href="%s"\n              >[ <- BACK TO INDEX ]' % FOLDER_URL)
    page = re.sub(r'(<div class="nav-strip[^"]*">).*?</div>',
                  lambda m: m.group(1) + '\n          <span class="nav-link prev disabled">&lt;- PREVIOUS</span>'
                                         '<span class="nav-link next disabled">NEXT -&gt;</span>\n        </div>',
                  page, count=1, flags=re.S)
    assert 'Chapter 4 Quiz' not in page.replace('Chapter 4 Quiz</a>', ''), 'leftover label'
    return page


# --------------------------------------------------------------------------- folder, hub, strip

def strip() -> tuple[str, str]:
    hub.HUB_URL[0] = URL + 'exams/'
    with hub.Renderer() as renderer:
        return hub.build_strip(renderer, [{'href': PAPER_URL, 'title': P.PAPER['label'], 'extra': '', 'folder': False}],
                               FOLDER_URL, os.path.join(hub.PREVIEWS, 'cys405'), 'exams-past', False)


def strip_css(urls) -> str:
    return ('style="\n                  --strip-dark: url(&quot;%s&quot;);\n                  --strip-light: url(&quot;%s&quot;);\n                "' % urls)


def folder_page(urls) -> str:
    page = read(EXAMS / 'chapter-quizzes' / 'index.html')
    page = page.replace('CYS405 Quizzes · Chapter Quizzes', 'CYS405 Exams · Past Papers')
    page = page.replace(URL + 'exams/chapter-quizzes/', FOLDER_URL)
    page = page.replace('data-en-text="Chapter Quizzes"', 'data-en-text="Past Papers"').replace('data-ar-text="اختبارات الفصول"', 'data-ar-text="اختبارات سابقة"')
    page = re.sub(r'>\s*Chapter Quizzes\s*<', '>Past Papers<', page)
    tile = ('<a\n                %s\n                href="%s"\n                class="deck-preview"\n                ><span\n'
            '                  class="deck-thumb"\n                  style="background-position: 0 0%%"\n                ></span>\n'
            '                <div class="deck-name">\n                  %s\n                </div></a\n              >'
            % (strip_css(urls), PAPER_URL, e(P.PAPER['label'])))
    page = re.sub(r'(<div class="slide-gallery-grid">).*?(</div>\s*</section>)',
                  lambda m: m.group(1) + '\n              ' + tile + '\n            ' + m.group(2), page, count=1, flags=re.S)
    assert 'Chapter Quizzes' not in page.split('</nav>', 1)[-1], 'leftover folder name'
    return page


def hub_tile(urls) -> None:
    path = EXAMS / 'index.html'
    page = read(path)
    if FOLDER_URL in page.split('</nav>', 1)[-1]:
        return
    tile = ('<a\n                href="%s"\n                %s\n                class="deck-preview"\n                data-kind="folder"\n'
            '                data-exam-group="%s"\n                ><span\n                  class="deck-thumb"\n'
            '                  style="background-position: 0 0%%"\n                ></span\n                ><span\n'
            '                  class="deck-kind"\n                  data-en-text="Folder"\n                  data-ar-text="مجلد"\n'
            '                  >Folder</span\n                >\n                <div class="deck-name">\n'
            '                  <span class="dir-folder-icon" aria-hidden="true"></span\n                  ><span\n'
            '                    data-en-text="Past Papers"\n                    data-ar-text="اختبارات سابقة"\n'
            '                    >Past Papers</span\n                  >\n                  <span class="exam-folder-count">· %d exam%s</span>\n'
            '                </div></a\n              >' % (FOLDER_URL, strip_css(urls), FOLDER, 1, ''))
    m = re.search(r'(data-exam-group="chapter-quizzes".*?</div></a\s*>)', page, re.S)
    page = page[:m.end()] + tile + page[m.end():]
    write(path, page)


# --------------------------------------------------------------------------- sidebar

ENTRY = '<li class="tree-item tree-viewer"><a class="tree-file" href="%s">Past Papers</a></li>' % FOLDER_URL


def wire_sidebar_json() -> dict:
    data = sidebar.load_data()
    kids = data['children'][URL + 'exams/']
    if not any(k['url'] == FOLDER_URL for k in kids):
        kids.append({'url': FOLDER_URL, 'attrs': '', 'label': 'Past Papers', 'match': [PAPER_URL]})
    data['children'][FOLDER_URL] = [{'url': PAPER_URL, 'attrs': '', 'label': P.PAPER['label']}]
    with open(SIDEBAR_JSON, 'w', encoding='utf-8', newline='\r\n') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    return data


def splice_sidebars() -> int:
    """Add the Past Papers entry after Chapter Quizzes (and its open sub-list) on every existing CYS405 page."""
    done = 0
    li = re.compile(r'<li class="tree-item tree-viewer[^"]*"><a class="tree-file" href="%schapter-quizzes/">.*?</a></li>'
                    r'(<ul class="tree-children item-children is-open">.*?</ul>)?' % re.escape(URL + 'exams/'), re.S)
    for path, url in sidebar.page_urls():
        if not url.startswith(URL) or url.startswith(FOLDER_URL) or url == PAPER_URL:
            continue
        page = read(Path(path))
        nav = sidebar.NAV_RE.search(page)
        if not nav or FOLDER_URL in nav.group(0):
            continue
        m = li.search(nav.group(0))
        if not m:
            continue
        new_nav = nav.group(0)[:m.end()] + ENTRY + nav.group(0)[m.end():]
        write(Path(path), page[:nav.start()] + new_nav + page[nav.end():])
        done += 1
    return done


def stamp_new(data: dict) -> None:
    for path, url in ((EXAMS / FOLDER / 'index.html', FOLDER_URL), (EXAMS / P.PAPER['folder'] / 'index.html', PAPER_URL)):
        page = read(path)
        write(path, sidebar.NAV_RE.sub(lambda m: sidebar.render_nav(data, url), page, count=1))


# --------------------------------------------------------------------------- annotated slides

def make_card(spec, k):
    q, opts, a, why, _ = P.QUESTIONS[spec]
    tag = '<span class="tag past">Past exam · <a href="%s" target="_top">%s</a> Q%d</span>' % (PAPER_URL, e(P.PAPER['label']), spec + 1)
    body = '<header>%s<span class="qn">Q%d</span></header><p>%s</p>%s' % (
        tag, k, rich(q), pick_html({'q': q, 'opts': opts, 'a': a, 'why': why, 'kind': 'past'}))
    return '<article class="q pick past">%s</article>' % body, q


def annotate() -> int:
    splicer.card = make_card
    places: dict = {}
    for i, (*_, (deck, n)) in enumerate(P.QUESTIONS):
        places.setdefault(deck, {}).setdefault(n, []).append(i)
    total = 0
    for deck, slides in places.items():
        slug, file = P.DECKS[deck]
        path = COURSE / 'annotated-slides' / slug / ('%s.html' % file)
        raw = path.read_bytes()
        crlf = b'\r\n' in raw
        page = raw.decode('utf-8').replace('\r\n', '\n')
        log = []
        for n in sorted(slides):
            page, added, title = splicer.splice(page, n, slides[n], log)
            log.append('  slide %d (%s): +%d' % (n, title, added))
            total += added
        print(slug)
        print('\n'.join(log))
        path.write_bytes((page.replace('\n', '\r\n') if crlf else page).encode('utf-8'))
    return total


def main() -> None:
    write(EXAMS / P.PAPER['folder'] / ('%s.html' % P.PAPER['file']), quiz_page())
    write(EXAMS / P.PAPER['folder'] / 'index.html', wrapper())
    urls = strip()
    write(EXAMS / FOLDER / 'index.html', folder_page(urls))
    hub_tile(urls)
    data = wire_sidebar_json()
    stamp_new(data)
    print('sidebar spliced into %d page(s)' % splice_sidebars())
    print('added %d past-exam card(s) to the annotated slides' % annotate())


if __name__ == '__main__':
    main()
