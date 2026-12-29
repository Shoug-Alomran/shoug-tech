#!/usr/bin/env python3
"""Build the annotated slides of FIN340, FIN420, FIN432 and FIN472.

Content: scripts/finance_annotated/ (one text file per deck, format in its __init__.py).
Engine and site wiring: scripts/annotated_slides.py. Run build_finance_courses.py first. Safe to re-run.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_finance_annotated_slides.py fin432 [--deck d01] [--no-pdf]
Then: python3 scripts/install_annotated_study.py fin432
"""
import os
import re
import sys

import annotated_slides
import finance_annotated
from cys401_annotated.pdftext import read_deck
from finance_courses import BY_CODE


def link_listing(c):
    """The listing is cloned from the slides gallery, whose cards the engine doesn't recognise: point them at the annotated decks."""
    path = os.path.join(annotated_slides.C.dir, 'annotated-slides', 'index.html')
    if not os.path.isfile(path):
        return
    page = open(path, encoding='utf-8').read()
    m = re.search(r'<section class="slide-gallery".*?</section>', page, re.S)
    if not m:  # already a redirect to the hub
        return
    gallery = m.group(0)
    for d in c['deck_info']:
        old = 'href="%sslides/%s/"' % (c['url'], d['slug'])
        if old not in gallery:
            raise SystemExit('annotated listing: no card for ' + d['slug'])
        gallery = gallery.replace(old, 'href="%sannotated-slides/%s/"' % (c['url'], d['study']))
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write(page[:m.start()] + gallery + page[m.end():])


def main():
    codes = [a.upper() for a in sys.argv[1:] if a.upper() in BY_CODE] or list(BY_CODE)
    if len(codes) != 1:
        raise SystemExit('one course at a time: ' + ' '.join(BY_CODE).lower())
    c = BY_CODE[codes[0]]
    package, built = finance_annotated.install(c)
    first = c['deck_info'][0]['study']
    annotated_slides.build(annotated_slides.Course(
        code=c['code'], name=c['name'], track='business', package=package, built=built, read_deck=read_deck,
        template=(first, first.split('-', 1)[1]), after=('slides/', 'Slides'),
        page_name=lambda deck: annotated_slides.C.decks[deck['key']][3], item_label=lambda label: label,
        papers=annotated_slides.PAPER_WORDS, prof_legend=False))
    link_listing(c)


if __name__ == '__main__':
    main()
