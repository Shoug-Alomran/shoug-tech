#!/usr/bin/env python3
"""Build one new CYS403 annotated deck without regenerating the others.

annotated_slides.build() rebuilds every deck page, the course search index and every
page's read-aloud speech data; the published decks carry later hand edits, so this
builds only the given deck (plus the previous deck's wrapper, for its NEXT link),
refreshes the sidebar data, and adds just this deck to search and speech.

    PYTHONUTF8=1 python scripts/add_cys403_annotated_deck.py d07
"""
import json
import os
import sys

import annotated_search
import annotated_slides
import build_slide_speech
from build_cys403_annotated_slides import COURSE


def main(key):
    annotated_slides.C = C = COURSE
    mods = [annotated_slides.load_deck(name) for name in C.built]
    C.built_keys = {m.DECK['key'] for m in mods}
    keys = [k for k in C.decks if k in C.built_keys]
    if key not in keys:
        raise SystemExit('%s is not in COURSE.built' % key)
    data = annotated_slides.update_sidebar_data()
    i = keys.index(key)
    mod = next(m for m in mods if m.DECK['key'] == key)
    deck = mod.DECK
    out = os.path.join(C.dir, 'annotated-slides', deck['slug'])
    annotated_slides.build_page(deck, mod, out)
    annotated_slides.build_wrapper(deck, data, keys[i - 1] if i else None, keys[i + 1] if i + 1 < len(keys) else None)
    if i:  # The previous deck's wrapper gains a NEXT link to this one.
        prev = next(m for m in mods if m.DECK['key'] == keys[i - 1]).DECK
        annotated_slides.build_wrapper(prev, data, keys[i - 2] if i > 1 else None, key)

    section = os.path.join(C.dir, 'annotated-slides')
    index_path = os.path.join(section, 'search-index.json')
    with open(index_path, encoding='utf-8') as fh:
        raw = fh.read()
    index = json.loads(raw)
    entry, page_path, _ = annotated_search.deck_entry(os.path.join(section, deck['slug']), deck['slug'])
    decks = [d for d in index['decks'] if d['s'] != deck['slug']]
    order = [C.decks[k][0] for k in keys]
    decks.append(entry)
    decks.sort(key=lambda d: order.index(d['s']) if d['s'] in order else len(order))
    index['decks'] = decks
    indent = 2 if '\n  "decks"' in raw else None
    with open(index_path, 'w', encoding='utf-8', newline='') as fh:
        fh.write(json.dumps(index, ensure_ascii=False, indent=indent) + ('\n' if raw.endswith('\n') else ''))
    page = open(page_path, encoding='utf-8').read()
    missing = ''.join(t + '\n' for t in (annotated_search.TAG, annotated_search.BOOKMARK_TAG, annotated_search.READER_TAG) if t not in page)
    if missing:
        with open(page_path, 'w', encoding='utf-8', newline='') as fh:
            fh.write(page.replace('</body>', missing + '</body>', 1))
    print('speech:', build_slide_speech.embed(page_path))
    print('built %s (%d slides indexed)' % (deck['slug'], len(entry['n'])))


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
