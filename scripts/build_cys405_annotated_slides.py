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
    built=['new_ch01', 'new_ch02', 'new_ch03', 'decks:intro', 'decks:recon', 'decks:scanning', 'decks:enumeration', 'decks:vulnerability', 'decks:system_hacking', 'decks:malware', 'decks:web_db', 'decks:social', 'decks:sniffing_dos', 'decks:wireless'],
    read_deck=pdftext.read_deck,
    template=('computer-science/cs331', '01-data-communications-and-networking', 'data-communications-and-networking'),
    after=('slides/', 'Slides'),
    page_name=lambda deck: annotated_slides.C.decks[deck['key']][3],
    item_label=lambda label: label,
    papers=annotated_slides.PAPER_WORDS,
    prof_legend=False,
)
NEW = [k for k in COURSE.decks if k.startswith('n')]  # the new-slides decks, in order
HUB = COURSE.base + 'slides/#annotated'  # the new-slides decks
OLD_HUB = COURSE.base + 'slides/#old-annotated'  # the old decks, a folder of their own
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


def fix_old_decks():
    """The old decks live in their own hub folder, #old-annotated: point their breadcrumb and back button there."""
    for key in COURSE.decks:
        if key in NEW:
            continue
        path = os.path.join(COURSE.dir, 'annotated-slides', COURSE.decks[key][0], 'index.html')
        page = annotated_slides.read(path)
        fixed = annotated_slides.outside_nav(page, lambda part: part.replace('slides/#annotated"', 'slides/#old-annotated"').replace(
            '>Annotated Slides</a', '>Old Annotated Slides</a'))
        if fixed != page:
            annotated_slides.write(path, fixed)


def finish_sidebar():
    """The engine lists every deck under #annotated (and drops the review page). Split the list: the new-slides decks
    and the review page stay under ANNOTATED SLIDES, the old decks move to OLD ANNOTATED SLIDES. Each group matches its
    own deck folders, so the right one opens on each page. Then stamp every wrapper's nav."""
    import json
    data = sidebar.load_data()
    new_urls = [COURSE.section + COURSE.decks[k][0] + '/' for k in NEW]
    kids = data['children'][HUB] + data['children'].get(OLD_HUB, [])
    seen, everything = set(), []
    for k in kids:
        if k['url'] not in seen and k['url'] != REVIEW['url']:
            seen.add(k['url'])
            everything.append(k)
    new = sorted((dict(k, label=k['label'].replace(' (New Slides)', '')) for k in everything if k['url'] in new_urls),
                 key=lambda k: new_urls.index(k['url'])) + [REVIEW]
    old = [k for k in everything if k['url'] not in new_urls]
    data['children'][HUB], data['children'][OLD_HUB] = new, old
    groups = data['children'][COURSE.base + 'slides/']
    at = next(i for i, g in enumerate(groups) if g['url'] == HUB)
    groups[at]['match'] = [k['url'] for k in new]
    old_group = {'url': OLD_HUB, 'match': [k['url'] for k in old],
                 'attrs': 'data-en-text="OLD ANNOTATED SLIDES" data-ar-text="\u0627\u0644\u0634\u0631\u0627\u0626\u062d \u0627\u0644\u0645\u0634\u0631\u0648\u062d\u0629 \u0627\u0644\u0642\u062f\u064a\u0645\u0629"',
                 'label': 'OLD ANNOTATED SLIDES'}
    groups[:] = [g for g in groups if g['url'] != OLD_HUB]
    groups.insert(at + 1, old_group)
    with open(sidebar.DATA_FILE, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    for slug in sorted(os.listdir(os.path.join(COURSE.dir, 'annotated-slides'))):
        path = os.path.join(COURSE.dir, 'annotated-slides', slug, 'index.html')
        if not os.path.exists(path):
            continue
        page = annotated_slides.read(path)
        url = COURSE.section + slug + '/'
        stamped = sidebar.NAV_RE.sub(lambda m: sidebar.render_nav(data, url), page, count=1)
        if stamped != page:
            annotated_slides.write(path, stamped)


if __name__ == '__main__':
    annotated_slides.build(COURSE)
    fix_new_decks()
    fix_old_decks()
    finish_sidebar()
