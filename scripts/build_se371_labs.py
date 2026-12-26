#!/usr/bin/env python3
"""SE371 labs: the Unsolved / Solutions folders and the in-page ZIP viewers.

    python scripts/build_se371_labs.py

Every lab archive is a .zip in labs/unsolved/ or labs/solutions/ (browsers can't
open .rar), and its viewer page unpacks it in the browser through
docs/javascripts/lab-files.js, so no loose files count towards the Cloudflare
Pages file limit. Viewer URLs never change. Safe to re-run.

Thumbnails: LABS below is also the tile order. `build_slide_hub.py
software-engineering/se371` re-shoots them from the viewer's file pane.
"""
import html
import os
import re
import sys
from urllib.parse import quote

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_slide_hub as hub  # noqa: E402

BASE = '/academics/software-engineering/se371/extra-resources/'
ROOT = os.path.join(hub.REPO, 'docs', *BASE.strip('/').split('/'))
LABS = os.path.join(ROOT, 'labs')
V = BASE + 'resource-viewers/'

# (viewer folder or labs/ URL, file in the folder, title, file to open first)
UNSOLVED = [
    ('lab-01a-b65fd47c', 'lab-01a.docx', 'Lab 01A (DOCX)', ''),
    ('lab-01b-3648a812', 'lab-01b.zip', 'Lab 01B (ZIP)', ''),
    ('lab-02-3b7011f3', 'lab-02.zip', 'Lab 02 (ZIP)', ''),
    ('lab-03a-css-d140cca7', 'lab-03a-css.zip', 'Lab 03A CSS (ZIP)', ''),
    ('lab-03b-css-4bc066e1', 'lab-03b-css.zip', 'Lab 03B CSS (ZIP)', ''),
    ('lab-04-flex-grid-dc6c8188', 'lab-04-flex-grid.zip', 'Lab 04 Flex Grid (ZIP)', ''),
    ('lab-05a-javascript-intro-new-4b106450', 'lab-05a-javascript-intro-new.zip', 'Lab 05A Javascript Intro New (ZIP)', ''),
    ('lab-05b-array-functions-a3f98873', 'lab-05b-array-functions.docx', 'Lab 05B Array Functions (DOCX)', ''),
]
SOLUTIONS = [
    ('lab-01-solution-149763a7', 'lab-01-solution.zip', 'Lab 01 Solution (ZIP)', ''),
    ('lab-01a-solution-07869208', 'lab-01a-solution.zip', 'Lab 01A Solution (ZIP)', ''),
    ('lab-01b-solution-92777d7a', 'lab-01b-solution.zip', 'Lab 01B Solution (ZIP)', 'solution/index.html'),
    ('lab-02-solution/', None, 'Lab 02 Solution', ''),
    ('lab-02-solution-80268569', 'lab-02-solution.zip', 'Lab 02 Solution (ZIP)', ''),
    ('lab-03a-css-solution/', None, 'Lab 03A CSS Solution', ''),
    ('lab-03a-css-solution-229ee1e9', 'lab-03a-css-solution.zip', 'Lab 03A CSS Solution (ZIP)', ''),
    ('lab-03b-css-solution/', None, 'Lab 03B CSS Solution', ''),
    ('lab-03b-css-solution-4c1deaa6', 'lab-03b-css-solution.zip', 'Lab 03B CSS Solution (ZIP)', ''),
    ('lab-3b-solution-steps-79ff24f4', 'lab-3b-solution-steps.docx', 'Lab 03B Solution Steps (DOCX)', ''),
    ('lab-04-flex-grid-solution-f98c98be', 'lab-04-flex-grid-solution.zip', 'Lab 04 Flex Grid Solution (ZIP)', 'solution/homepage.html'),
    ('lab-4-solution-steps-3729613e', 'lab-4-solution-steps.docx', 'Lab 04 Solution Steps (DOCX)', ''),
    ('lab-05a-solution-21111972', 'lab-05a-solution.zip', 'Lab 05A Solution (ZIP)', 'lab 05a solution/lab05a.js'),
    ('lab-5a-javascript-intro-solution-steps-634c04f0', 'lab-5a-javascript-intro-solution-steps.docx', 'Lab 05A Javascript Intro Solution Steps (DOCX)', ''),
    ('lab-05b-solution-d679a72f', 'lab-05b-solution.zip', 'Lab 05B Solution (ZIP)', ''),
    ('lab-06a-solution/', None, 'Lab 06A Solution', ''),
    ('lab-06b-solution/', None, 'Lab 06B Solution', ''),
    ('lab-07-solution-53f9e331', 'lab-07-solution.zip', 'Lab 07 Solution (ZIP)', 'Part A/index.html'),
    ('lab-08-solution-5a3bdaf0', 'lab-08-solution.zip', 'Lab 08 Solution (ZIP)', ''),
    ('lab-09-express-ejs-solution-b6cf6ffc', 'lab-09-express-ejs-solution.zip', 'Lab 09 Express EJS Solution (ZIP)', ''),
    ('lab-10-solution-4dbe568d', 'lab-10-solution.zip', 'Lab 10 Solution (ZIP)', ''),
    ('lab-11-solution-405367e1', 'lab-11-solution.zip', 'Lab 11 Solution (ZIP)', ''),
]
FOLDERS = {'unsolved': ('Unsolved', 'غير محلولة', UNSOLVED), 'solutions': ('Solutions', 'الحلول', SOLUTIONS)}
SCRIPTS = ('<script src="/javascripts/vendor/zip-docx.min.js" defer></script>\n    '
           '<script src="/javascripts/lab-files.js" defer></script>\n    ')


def crumb(url, en, ar):
    return ('<a class="breadcrumb-link" href="%s" data-en-text="%s" data-ar-text="%s">%s</a>\n            / '
            % (url, en, ar, en))


def set_crumbs(page, crumbs):
    """Put Labs / <folder> between Study Material and the current page."""
    start = page.index('<div class="breadcrumb">')
    end = page.index('</div>', start)
    part = page[start:end]
    part = re.sub(r'<a class="breadcrumb-link" href="%slabs/[^>]*>[^<]*</a>\s*/\s*' % re.escape(BASE), '', part)
    part = part.replace('<span class="current"', crumbs + '<span class="current"', 1)
    return page[:start] + part + page[end:]


def viewer(folder, slug, name, first):
    path = os.path.join(ROOT, 'resource-viewers', slug, 'index.html')
    page = hub.read(path)
    url = '%slabs/%s/%s' % (BASE, folder, quote(name))
    assert os.path.isfile(os.path.join(LABS, folder, name)), name
    en, ar, _ = FOLDERS[folder]
    page = set_crumbs(page, crumb(BASE + 'labs/', 'Labs', 'المختبرات') + crumb('%slabs/%s/' % (BASE, folder), en, ar))
    page = re.sub(r'(class="viewer-download"\s+href=")[^"]+', lambda m: m.group(1) + url, page, count=1)
    if name.endswith('.docx'):
        embed = 'https://view.officeapps.live.com/op/embed.aspx?src=' + quote('https://shoug-tech.com' + url, safe='')
        page = re.sub(r'https://view\.officeapps\.live\.com/op/embed\.aspx\?src=[^"]+', lambda m: embed, page, count=1)
        page = re.sub(r'\s*data-doc-src="[^"]*"', '', page)
        page = page.replace('class="resource-frame"', 'class="resource-frame"\n            data-doc-src="%s"' % url, 1)
    else:
        page = re.sub(r'(<span class="viewer-kind")[^>]*>[^<]*</span', r'\1>ZIP RESOURCE</span', page, count=1)
        page = re.sub(r'DOWNLOAD (?:FILE|ZIP) ↓', 'DOWNLOAD ZIP ↓', page, count=1)
        files = '<div class="lab-files" data-zip="%s"%s></div>' % (
            url, ' data-open="%s"' % html.escape(first, quote=True) if first else '')
        found = re.search(r'<div class="(?:download-only|lab-files)"', page)
        page = page[:found.start()] + files + page[hub.balanced_end(page, found.start(), 'div'):]
        if '/javascripts/lab-files.js' not in page:
            page = page.replace('</body>', SCRIPTS + '</body>', 1)
    hub.write(path, page)


def listing(rel, rows):
    """Rewrite a labs listing's tiles, using the strips already in assets/previews/se371/."""
    path = os.path.join(LABS, rel, 'index.html')
    url = BASE + 'labs/' + (rel + '/' if rel else '')
    stem = ('extra-resources-labs-' + rel).rstrip('-')
    light = os.path.join(hub.PREVIEWS, 'se371', stem + '.jpg')
    dark = os.path.join(hub.PREVIEWS, 'se371', stem + '-dark.jpg')
    lit = hub.asset_url(light) if os.path.isfile(light) else ''
    strips = (hub.asset_url(dark) if os.path.isfile(dark) else lit, lit)
    page = hub.read(path)
    start = hub.CONTAINER.search(page).start()
    grid = ('<div class="directory-container slide-hub" data-preview-grid>\n'
            '          <section class="slide-gallery" style="%s">\n            <div class="slide-gallery-grid">\n'
            '              %s\n            </div>\n          </section>\n        </div>'
            % (hub.strip_style(strips), hub.tiles_html(rows, url)))
    page = page[:start] + grid + page[hub.balanced_end(page, start, 'div'):]
    if rel:
        page = set_crumbs(page, crumb(BASE + 'labs/', 'Labs', 'المختبرات'))
    hub.write(path, page)


def main():
    for rel, name, label in (('', 'Labs', 'Labs'), ('unsolved/', 'Unsolved', 'Unsolved Labs')):
        target = os.path.join(LABS, rel, 'index.html')
        if os.path.isfile(target):
            continue
        page = hub.read(os.path.join(LABS, 'solutions', 'index.html'))  # Same page, own name and URL.
        main_at = page.index('<main')
        head = page[:main_at].replace('/labs/solutions/', '/labs/' + rel).replace('Solutions', label)
        body = page[main_at:].replace('<span class="current">Solutions</span>', '<span class="current">%s</span>' % name, 1)
        body = body.replace('<div class="type-label">Solutions</div>', '<div class="type-label">%s</div>' % label, 1)
        if not rel:
            body = set_crumbs(body, '')
        hub.write(target, head + body)
    for folder, (_, _, labs) in FOLDERS.items():
        for slug, name, _, first in labs:
            if name:
                viewer(folder, slug, name, first)
        listing(folder, [{'href': (V + slug + '/') if name else slug, 'title': title,
                          'folder': False, 'extra': ''} for slug, name, title, _ in labs])
    listing('', [{'href': 'unsolved/', 'title': 'Unsolved', 'folder': True, 'extra': ''},
                 {'href': 'solutions/', 'title': 'Solutions', 'folder': True, 'extra': ''}])
    print('SE371 labs: %d unsolved, %d solutions' % (len(UNSOLVED), len(SOLUTIONS)))


if __name__ == '__main__':
    main()
