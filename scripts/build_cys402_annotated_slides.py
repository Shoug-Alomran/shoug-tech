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
# The annotated decks are shown in two folders, one per instructor, like the original slides. The deck pages stay
# where they are (annotated-slides/<slug>/) so progress and bookmarks keep working; each folder is a gallery page.
FOLDERS = [
    {'prefix': 'd', 'slug': 'alis-slides', 'en': "Dr. Ali's Annotated Slides", 'ar': 'شرائح د. علي المشروحة',
     'side': "DR. ALI'S", 'side_ar': 'د. علي', 'strip': 'slides-annotated-ali'},
    {'prefix': 'm', 'slug': 'monas-slides', 'en': "Dr. Mona's Annotated Slides", 'ar': 'شرائح د. منى المشروحة',
     'side': "DR. MONA'S", 'side_ar': 'د. منى', 'strip': 'slides-annotated-mona'},
]
MONA_SLIDES = COURSE.base + 'slides/monas-slides/'


def folder_url(folder):
    return COURSE.section + folder['slug'] + '/'


def folder_keys(folder):
    return [k for k in COURSE.decks if k.startswith(folder['prefix'])]


def folder_of(key):
    return next(f for f in FOLDERS if key.startswith(f['prefix']))


def short_label(label):
    """Inside Dr. Mona's folder her decks don't need "Mona's" in front."""
    return re.sub(r"^Mona's ", '', label)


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
    """The engine writes one flat deck list; group it into the two instructor folders, add the review page, list
    Dr. Mona's raw chapters under DR. MONA'S SLIDES, then stamp the course's pages."""
    data = sidebar.load_data()
    decks = {k['url']: k for k in data['children'][HUB]}
    kids = []
    for folder in FOLDERS:
        mine = [decks[COURSE.section + COURSE.decks[k][0] + '/'] for k in folder_keys(folder)
                if COURSE.section + COURSE.decks[k][0] + '/' in decks]
        for d in mine:
            d['label'] = short_label(d['label'])
        kids.append({'url': folder_url(folder), 'match': [d['url'] for d in mine],
                     'attrs': 'data-en-text="%s" data-ar-text="%s"' % (folder['side'], folder['side_ar']),
                     'label': folder['side']})
        data['children'][folder_url(folder)] = mine
    kids.append(REVIEW)
    data['children'][HUB] = kids
    mona = data['children'][COURSE.base + 'slides/#mona']
    for name in sorted(os.listdir(os.path.join(COURSE.dir, 'slides', 'monas-slides'))):
        url = MONA_SLIDES + name + '/'
        m = re.match(r'chapter-(\d+)-', name)
        if m and not any(k['url'] == url for k in mona):
            deck = next((d for d in COURSE.decks.values() if d[2].endswith('/' + name)), None)
            label = 'Chapter %s: %s' % (m.group(1), deck[3].split(': ', 1)[1]) if deck else name
            mona.append({'url': url, 'attrs': '', 'label': label})
    mona.sort(key=lambda k: int(re.search(r'chapter-(\d+)-', k['url']).group(1)))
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
        key = next(k for k, d in COURSE.decks.items() if d[0] == slug)
        folder = folder_of(key)
        page = annotated_slides.outside_nav(page, fix).replace(PAST, 'and ')

        def own_folder(part):
            part = part.replace('href="%s"' % HUB, 'href="%s"' % folder_url(folder))
            part = re.sub(r'(href="%s">)Annotated Slides(</a>)' % re.escape(folder_url(folder)),
                          lambda m: m.group(1) + annotated_slides.e(folder['en']) + m.group(2), part)
            keys = folder_keys(folder)
            for cls, k in (('prev', keys[0]), ('next', keys[-1])):
                if k == key:
                    part = re.sub(r'<a\s+href="[^"]*"\s+class="nav-link %s"\s*>(.*?)</a\s*>' % cls,
                                  lambda m: '<span class="nav-link %s disabled">%s</span>' % (cls, m.group(1)), part, count=1, flags=re.S)
            return part
        annotated_slides.write(path, annotated_slides.outside_nav(page, own_folder))


def fix_decks():
    """There are no CYS402 past papers on the site, so the deck descriptions shouldn't promise them."""
    for slug, file, *_ in COURSE.decks.values():
        path = os.path.join(COURSE.dir, 'annotated-slides', slug, file + '.html')
        page = annotated_slides.read(path).replace(PAST, 'and ')
        page = re.sub(r'Questions tagged <span class="tag past">Past exam</span>.*?<span class="tag predict">', 'Questions tagged <span class="tag predict">', page, count=1, flags=re.S)
        page = re.sub(r'Prediction</span>\s*questions are likely angles', 'Prediction</span> are likely angles', page, count=1)
        page = re.sub(r'a wrong pick tells you why it is wrong, so you can try again', 'a wrong pick lets you try again, and the right one shows why', page, count=1)
        annotated_slides.write(path, page)


def folder_tile(href, title, position, extra=''):
    return ('<a href="%s" class="deck-preview" data-kind="folder"><span class="deck-thumb" style="background-position:0 %s%%">'
            '</span><span class="deck-kind" data-en-text="Folder" data-ar-text="مجلد">Folder</span>'
            '<div class="deck-name">%s</div></a>' % (href, position, title))


def folder_rows(folder):
    return [{'href': COURSE.section + COURSE.decks[k][0] + '/', 'title': annotated_slides.e(short_label(COURSE.decks[k][3])),
             'extra': '', 'folder': False} for k in folder_keys(folder)]


def folder_page(template, folder, strips):
    """annotated-slides/<folder>/index.html: the Slides page with its cards swapped for one folder's gallery."""
    url = folder_url(folder)
    title = 'CYS402 | %s' % folder['en']
    desc = 'CYS402 %s: every lecture slide with linked study notes, memory tricks and likely exam questions.' % folder['en']
    page = annotated_slides.replace_meta(template, annotated_slides.e(title), annotated_slides.e(desc), COURSE.base + 'slides/', url)
    name = annotated_slides.e(folder['en'])
    crumb = ('<a class="breadcrumb-link" href="%sslides/" data-en-text="Slides" data-ar-text="الشرائح">Slides</a>\n            /\n'
             '            <a class="breadcrumb-link" href="%s" data-en-text="Annotated Slides" data-ar-text="%s">Annotated Slides</a>\n            /\n'
             '            <span class="current" data-en-text="%s" data-ar-text="%s">%s</span>'
             % (COURSE.base, HUB, annotated_slides.AR_LABEL, name, folder['ar'], name))
    page = re.sub(r'<span class="current" data-en-text="Slides" data-ar-text="الشرائح"\s*>Slides</span\s*>', crumb, page, count=1)
    page = re.sub(r'<div class="type-label" data-en-text="SLIDES" data-ar-text="الشرائح">\s*SLIDES\s*</div>',
                  '<div class="type-label" data-en-text="%s" data-ar-text="%s">%s</div>' % (name.upper(), folder['ar'], name.upper()),
                  page, count=1)
    rows = folder_rows(folder)
    grid = ('<div class="directory-container slide-hub" data-preview-grid>\n'
            '          <section class="slide-gallery" style="%s">\n'
            '            <div class="slide-gallery-grid">\n              %s\n            </div>\n          </section>\n        </div>'
            % (hub.strip_style(strips), hub.tiles_html(rows, url)))
    start = page.index('<div class="directory-container slide-hub" data-slide-hub>')
    end = page.index('</script>', page.index('<script id="slide-hub-script">')) + len('</script>')
    page = page[:start] + grid + page[end:]
    os.makedirs(os.path.join(COURSE.dir, 'annotated-slides', folder['slug']), exist_ok=True)
    hub.write(os.path.join(COURSE.dir, 'annotated-slides', folder['slug'], 'index.html'), page)


def wire_hub():
    """The Annotated Slides card on slides/index.html (before Slide Breakdowns), whose gallery holds one folder per
    instructor, the two folder pages, and the section's redirect."""
    kind = next(k for k in hub.TYPES if k['id'] == 'annotated')
    decks = [{'href': COURSE.section + slug + '/', 'title': annotated_slides.e(label), 'extra': '', 'folder': False}
             for slug, _, _, label in COURSE.decks.values()]
    hub.HUB_URL[0] = COURSE.base + 'slides/'
    previews = os.path.join(hub.PREVIEWS, 'cys402')
    with hub.Renderer() as renderer:
        # The top gallery shows each folder's first deck.
        firsts = [folder_rows(f)[0] for f in FOLDERS]
        strips = hub.build_strip(renderer, firsts, hub.HUB_URL[0], previews, 'slides-annotated', False)
        inner = {f['slug']: hub.build_strip(renderer, folder_rows(f), folder_url(f), previews, f['strip'], False) for f in FOLDERS}
    made = hub.build_grid([(kind, decks)], {'annotated': strips})
    card = re.search(r'<a class="slide-type".*?</a>', made, re.S).group(0)
    n = len(FOLDERS)
    tiles = '\n              '.join(folder_tile(folder_url(f), annotated_slides.e(f['en']), '%.4f' % (i * 100.0 / (n - 1)))
                                    for i, f in enumerate(FOLDERS))
    gallery = re.search(r'<section class="slide-gallery".*?</section>', made, re.S).group(0)
    gallery = re.sub(r'(<div class="slide-gallery-grid">).*?(</div>\s*</section>)',
                     lambda m: '%s\n              %s\n            %s' % (m.group(1), tiles, m.group(2)), gallery, count=1, flags=re.S)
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
    for f in FOLDERS:
        folder_page(page, f, inner[f['slug']])
    hub.write(os.path.join(COURSE.dir, 'annotated-slides', 'index.html'), hub.stub('CYS402', HUB))


def count_mona_card():
    """The DR. MONA'S SLIDES card on the Slides page counts the chapters in her gallery."""
    path = os.path.join(COURSE.dir, 'slides', 'index.html')
    page = hub.read(path)
    gallery = re.search(r'<section\s+class="slide-gallery"\s+id="mona".*?</section\s*>', page, re.S).group(0)
    n = len(re.findall(r'class="deck-preview"', gallery))
    en, ar = ('1 deck', 'مجموعة واحدة') if n == 1 else ('%d decks' % n, '%d مجموعات' % n)
    card = re.search(r'<a\s+class="slide-type"\s+href="#mona".*?</a\s*>', page, re.S)
    new = re.sub(r'<span data-en-text="[^"]*" data-ar-text="[^"]*"\s*>\s*[^<]*</span', '<span data-en-text="%s" data-ar-text="%s"\n                  >%s</span' % (en, ar, en),
                 card.group(0), count=1)
    if new != card.group(0):
        hub.write(path, page[:card.start()] + new + page[card.end():])


if __name__ == '__main__':
    wire_sidebar()
    annotated_slides.build(COURSE)
    fix_wrappers()
    fix_decks()
    if '--hub' in sys.argv:
        wire_hub()
    count_mona_card()
    finish_sidebar()
