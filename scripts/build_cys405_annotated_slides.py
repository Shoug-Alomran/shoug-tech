#!/usr/bin/env python3
"""Build CYS405 "Annotated Slides": the lecture decks rebuilt as HTML with study notes on top.

Content lives in scripts/cys405_annotated/ (decks.py holds the old decks; new_chNN.py the new-slides decks,
built from the instructor's PowerPoints so each slide carries the instructor's speaker notes); the page engine
and the site wiring are in scripts/annotated_slides.py.

The old decks' PDFs moved to slides/old/ and their live pages were post-processed, so rebuild only new decks:
    PYTHONUTF8=1 python scripts/build_cys405_annotated_slides.py --deck n02
(needs tesseract on PATH). Then run scripts/install_annotated_study.py cys405 for the review page. The engine
also rewrites every deck's slide-speech JSON and search-index.json: keep only the new deck's changes.
"""
import os
import re
import sys

import annotated_slides
import build_academic_sidebar as sidebar
from cys405_annotated import pdftext

COURSE = annotated_slides.Course(
    code='CYS405',
    name='Penetration Testing and Ethical Hacking',
    track='cybersecurity',
    package='cys405_annotated',
    # Decks with annotation content: the new-slides decks first, then the old decks in course order.
    built=['new_ch02', 'decks:intro', 'decks:recon', 'decks:scanning', 'decks:enumeration', 'decks:vulnerability', 'decks:system_hacking', 'decks:malware', 'decks:web_db', 'decks:social', 'decks:sniffing_dos', 'decks:wireless'],
    read_deck=pdftext.read_deck,
    template=('computer-science/cs331', '01-data-communications-and-networking', 'data-communications-and-networking'),
    after=('slides/', 'Slides'),
    page_name=lambda deck: annotated_slides.C.decks[deck['key']][3],
    item_label=lambda label: label,
    papers=annotated_slides.PAPER_WORDS,
    prof_legend=False,
)
NEW = [k for k in COURSE.decks if k.startswith('n')]  # the new-slides decks, in order
HUB = COURSE.base + 'slides/#annotated'
REVIEW = {'url': COURSE.section + 'review/', 'attrs': '', 'label': 'Review & Practice'}


def fix_new_decks():
    """The engine's wrapper is cloned from CS331 (stale breadcrumb, double brackets in the title, prev/next across the
    old decks); the deck page promises past-exam links CYS405 doesn't have. Fix both for the new decks."""
    import json
    only = {sys.argv[i + 1] for i, a in enumerate(sys.argv[:-1]) if a == '--deck'}
    for i, key in enumerate(NEW):
        if only and key not in only:
            continue
        slug, file, _, label = COURSE.decks[key]
        name = label.replace(' (New Slides)', '')
        folder = os.path.join(COURSE.dir, 'annotated-slides', slug)
        path = os.path.join(folder, 'index.html')
        page = annotated_slides.read(path)
        prev_key, next_key = (NEW[i - 1] if i else None), (NEW[i + 1] if i + 1 < len(NEW) else None)

        def link(k, cls, text):
            if not k:
                return '<span class="nav-link %s disabled">%s</span>' % (cls, text)
            return '<a\n            href="%s%s/"\n            class="nav-link %s"\n            >%s</a\n          >' % (COURSE.section, COURSE.decks[k][0], cls, text)

        def fix(part):
            part = part.replace('slides/#breakdowns"', 'slides/#annotated"').replace('>Slide Breakdowns</a', '>Annotated Slides</a')
            part = re.sub(r'<span class="current">[^<]*</span>', '<span class="current">%s</span>' % annotated_slides.e(label), part, count=1)
            part = re.sub(r'ITEM_\d+ // ANNOTATED SLIDES', 'ITEM_%02d // ANNOTATED SLIDES' % int(re.search(r'\d+', name).group(0)), part)
            return re.sub(r'(<div class="nav-strip[^"]*">).*?</div>', lambda m: '%s\n          %s\n          %s\n        </div>' % (
                m.group(1), link(prev_key, 'prev', '&lt;- PREVIOUS'), link(next_key, 'next', 'NEXT -&gt;')), part, count=1, flags=re.S)
        page = annotated_slides.outside_nav(page, fix)
        title = '%s | %s (Annotated Slides, New Deck)' % (COURSE.code, name)
        import importlib
        desc = importlib.import_module('cys405_annotated.new_ch' + key[1:]).DECK.get('description') or (
            '%s %s annotated slides from the current lecture deck: the instructor\u2019s speaker notes on every slide, '
            'extra explanation and practice questions.' % (COURSE.code, name))
        old_title = re.search(r'<title>(.*?)</title>', page, re.S).group(1)
        old_desc = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', page).group(1)
        page = page.replace(old_title, title).replace(old_desc, desc)
        page = page.replace(json.dumps(old_title)[1:-1], title)  # the JSON-LD copy
        annotated_slides.write(path, page)

        deck = os.path.join(folder, file + '.html')
        page = annotated_slides.read(deck)
        page = re.sub(r'Questions tagged <span class="tag past">Past exam</span>.*?<span class="tag predict">',
                      'Questions tagged <span class="tag predict">', page, count=1, flags=re.S)
        page = re.sub(r'Prediction</span>\s*questions are likely angles', 'Prediction</span> are likely angles', page, count=1)
        page = page.replace('a wrong pick tells you why it is wrong, so you can try again',
                            'a wrong pick lets you try again, and the right one shows why', 1)
        annotated_slides.write(deck, page)


def finish_sidebar():
    """The engine rewrites the deck list without the review page; put it back and stamp the new decks' wrappers."""
    import json
    data = sidebar.load_data()
    kids = data['children'][HUB]
    if REVIEW not in kids:
        kids.append(REVIEW)
        with open(sidebar.DATA_FILE, 'w', encoding='utf-8') as fh:
            json.dump(data, fh, ensure_ascii=False, indent=2)
            fh.write('\n')
    for key in NEW:
        slug = COURSE.decks[key][0]
        path = os.path.join(COURSE.dir, 'annotated-slides', slug, 'index.html')
        page = annotated_slides.read(path)
        url = COURSE.section + slug + '/'
        annotated_slides.write(path, sidebar.NAV_RE.sub(lambda m: sidebar.render_nav(data, url), page, count=1))


if __name__ == '__main__':
    annotated_slides.build(COURSE)
    fix_new_decks()
    finish_sidebar()
