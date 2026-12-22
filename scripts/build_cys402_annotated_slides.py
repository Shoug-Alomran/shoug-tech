#!/usr/bin/env python3
"""Build CYS402 "Annotated Slides": the lecture decks rebuilt as HTML with study notes on top.

Content lives in scripts/cys402_annotated/ (one module per deck); the page engine is
scripts/annotated_slides.py. The course's slide sections are merged on the Slides page, so the
deck wrappers link back to slides/#annotated. It is safe to re-run; afterwards run
scripts/install_annotated_study.py cys402 to refresh the review page.

Usage: PYTHONUTF8=1 python scripts/build_cys402_annotated_slides.py [--deck d03] [--hub]
--hub also (re)makes the preview pictures and the Annotated Slides card on the Slides page.
(needs pdftoppm and tesseract on PATH)
"""
import json
import os
import re
import sys

import annotated_slides
import build_academic_sidebar as sidebar
import build_slide_hub as hub
from cys402_annotated import pdftext

COURSE = annotated_slides.Course(
    code='CYS402',
    name='Secure Software Development',
    track='cybersecurity',
    package='cys402_annotated',
    # Decks with annotation content, in course order: Dr. Ali's chapters, then Dr. Mona's.
    built=['ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'mona01', 'mona02'],
    read_deck=pdftext.read_deck,
    template=('02-chapter-2-security-requirements-engineering', 'chapter-2-security-requirements-engineering'),
    after=('slides/', 'Slides'),
    page_name=lambda deck: annotated_slides.C.decks[deck['key']][3],
    item_label=lambda label: label,
    papers=annotated_slides.PAPER_WORDS,
    prof_legend=False,
)
HUB = COURSE.base + 'slides/#annotated'
PAST = 'past-exam links and '
REVIEW = {'url': COURSE.section + 'review/', 'attrs': '', 'label': 'Review & Practice'}


def save(data):
    with open(sidebar.DATA_FILE, 'w', encoding='utf-8', newline='\r\n') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write('\n')


def wire_sidebar():
    """The ANNOTATED SLIDES entry under SLIDES, just before SLIDE BREAKDOWNS."""
    data = sidebar.load_data()
    slides = next(s for s in data['sections'][COURSE.base] if s['url'] == COURSE.base + 'slides/')
    if COURSE.section not in slides['match']:
        slides['match'].insert(0, COURSE.section)
    kids = data['children'][COURSE.base + 'slides/']
    if not any(k['url'] == HUB for k in kids):
        at = next(i for i, k in enumerate(kids) if k['url'].endswith('#breakdowns'))
        kids.insert(at, {'url': HUB, 'match': [COURSE.section],
                         'attrs': 'data-en-text="ANNOTATED SLIDES" data-ar-text="%s"' % annotated_slides.AR_LABEL,
                         'label': 'ANNOTATED SLIDES'})
    save(data)


def finish_sidebar():
    """The engine rewrites the deck list without the review page; put it back, then stamp the course's pages."""
    data = sidebar.load_data()
    kids = data['children'][HUB]
    if REVIEW not in kids:
        kids.append(REVIEW)
    save(data)
    stamped = 0
    for path, url in sidebar.page_urls():
        if not url.startswith(COURSE.base):
            continue
        with open(path, encoding='utf-8') as fh:
            page = fh.read()
        new = sidebar.NAV_RE.sub(lambda m: sidebar.render_nav(data, url), page, count=1)
        if new != page:
            annotated_slides.write(path, new)
            stamped += 1
    print('stamped the sidebar on %d page(s)' % stamped)


def fix_wrappers():
    """The cloned breakdown wrapper links to slides/#breakdowns; point it at the annotated gallery."""
    for slug, *_ in COURSE.decks.values():
        path = os.path.join(COURSE.dir, 'annotated-slides', slug, 'index.html')
        page = annotated_slides.read(path)
        name = next(d[3] for d in COURSE.decks.values() if d[0] == slug)

        def fix(part):
            part = part.replace('slides/#breakdowns"', 'slides/#annotated"').replace('>Slide Breakdowns</a>', '>Annotated Slides</a>')
            return part.replace('<span class="current">Chapter 2: Security Requirements Engineering</span>',
                                '<span class="current">%s</span>' % annotated_slides.e(name))
        annotated_slides.write(path, annotated_slides.outside_nav(page, fix).replace(PAST, 'and '))


def fix_decks():
    """There are no CYS402 past papers on the site, so the deck descriptions shouldn't promise them."""
    for slug, file, *_ in COURSE.decks.values():
        path = os.path.join(COURSE.dir, 'annotated-slides', slug, file + '.html')
        page = annotated_slides.read(path).replace(PAST, 'and ')
        page = re.sub(r'Questions tagged <span class="tag past">Past exam</span>.*?<span class="tag predict">', 'Questions tagged <span class="tag predict">', page, count=1, flags=re.S)
        page = re.sub(r'Prediction</span>\s*questions are likely angles', 'Prediction</span> are likely angles', page, count=1)
        page = re.sub(r'a wrong pick tells you why it is wrong, so you can try again', 'a wrong pick lets you try again, and the right one shows why', page, count=1)
        annotated_slides.write(path, page)


def wire_hub():
    """The Annotated Slides card and gallery on slides/index.html (before Slide Breakdowns), and the section's redirect."""
    kind = next(k for k in hub.TYPES if k['id'] == 'annotated')
    rows = [{'href': COURSE.section + slug + '/', 'title': annotated_slides.e(label), 'extra': '', 'folder': False}
            for slug, _, _, label in COURSE.decks.values()]
    hub.HUB_URL[0] = COURSE.base + 'slides/'
    with hub.Renderer() as renderer:
        strips = hub.build_strip(renderer, rows, hub.HUB_URL[0], os.path.join(hub.PREVIEWS, 'cys402'), 'slides-annotated', False)
    made = hub.build_grid([(kind, rows)], {'annotated': strips})
    card = re.search(r'<a class="slide-type".*?</a>', made, re.S).group(0)
    gallery = re.search(r'<section class="slide-gallery".*?</section>', made, re.S).group(0)
    path = os.path.join(COURSE.dir, 'slides', 'index.html')
    page = hub.read(path)
    old = re.search(r'<a\s+class="slide-type"\s+href="#annotated".*?</a\s*>\s*', page, re.S)
    if old:
        page = page[:old.start()] + page[old.end():]
        old = re.search(r'<section\s+class="slide-gallery"\s+id="annotated".*?</section\s*>\s*', page, re.S)
        page = page[:old.start()] + page[old.end():]
    for tag, new in ((r'<a\s+class="slide-type"\s+href="#breakdowns"', card), (r'<section\s+class="slide-gallery"\s+id="breakdowns"', gallery)):
        at = re.search(tag, page).start()
        page = page[:at] + new + '\n            ' + page[at:]
    count = len(re.findall(r'class="slide-type"', page))
    page = re.sub(r'(class="slide-hub-grid" data-count=")\d+', lambda m: m.group(1) + str(count), page)
    hub.write(path, page)
    hub.write(os.path.join(COURSE.dir, 'annotated-slides', 'index.html'), hub.stub('CYS402', HUB))


if __name__ == '__main__':
    wire_sidebar()
    annotated_slides.build(COURSE)
    fix_wrappers()
    fix_decks()
    if '--hub' in sys.argv:
        wire_hub()
    finish_sidebar()
