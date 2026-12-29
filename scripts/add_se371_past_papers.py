#!/usr/bin/env python3
"""Put the SE371 past-paper questions on the annotated slide and in the slide-breakdown section each one tests.

The live pages carry hand edits, so they are never rebuilt: this only splices. The questions come from
scripts/se371_exams/past_quizzes.py and past_finals.py (the same ones the coding exams use), and PLACES says
where each belongs. A question already on its slide is replaced by its current text; the breakdown boxes
(between <!-- past-exam-qs --> markers) are removed and added again. Safe to run again.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se371_past_papers.py [--dry-run]
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/install_annotated_study.py se371      (then: tags data-qid)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from annotated_page import e, rich  # noqa: E402
from add_se401_past_to_breakdowns import BLOCK, STYLE as SHARED_STYLE, STYLE_RE  # noqa: E402
from se371_annotated.common import DECKS  # noqa: E402
from se371_exams import past_finals, past_quizzes  # noqa: E402

URL = '/academics/software-engineering/se371/'
COURSE = ROOT / ('docs' + URL)
CARD = re.compile(r'<section class="card(?: bare)?" id="slide-(\d+)" data-slide="\d+">')
MINE = re.compile(r'\s*<article\s+class="q written past"\s+data-paper="se371"[^>]*>.*?</article>', re.S)
# Long code lines wrap inside the narrow notes column instead of stretching the card.
PRE = '<pre style="white-space: pre-wrap; overflow-wrap: anywhere"><code style="padding: 0">'

# SE371's breakdowns name their colours differently.
STYLE = SHARED_STYLE
for a, b in (('var(--surface-2, var(--surface2))', 'var(--bg2)'), ('var(--surface)', 'var(--bg3)'),
             ('var(--line)', 'var(--border2)'), ('var(--ink)', 'var(--text)')):
    STYLE = STYLE.replace(a, b)
STYLE = STYLE.replace('    </style>', '      .past-exam-q .pq-answer > summary { cursor: pointer; font-weight: 600; color: var(--accent); }\n    </style>')

# (exam folder, label, questions, [(deck, slide, breakdown section), ...] in the paper's order)
PLACES = [
    ('11-quiz-1-252-past-paper', 'Quiz 1 (252)', past_quizzes.quiz1_252,
     [('d02', 64, 'validation'), ('d02', 39, 'forms'), ('d02', 54, 'forms'), ('d02', 50, 'forms')]),
    ('12-quiz-2-past-paper', 'Quiz 2', past_quizzes.quiz2_past, [('d05', 17, 'dom')]),
    ('13-final-222-past-paper', 'Final 222', past_finals.final_222,
     [('d06', 48, 'ejs'), ('d03', 82, 'responsive'), ('d05', 48, 'forms'), ('d06', 49, 'ejs'), ('d07', 23, 'setup')]),
    ('14-final-241-past-paper', 'Final 241', past_finals.final_241,
     [('d03', 56, 'box'), ('d05', 56, 'forms'), ('d06', 47, 'ejs'), ('d07', 20, 'setup')]),
    ('15-final-242-past-paper', 'Final 242', past_finals.final_242,
     [('d03', 57, 'box'), ('d05', 43, 'events'), ('d06', 50, 'ejs'), ('d07', 38, 'queries')]),
    ('16-final-252-reconstructed', 'Final 252, rebuilt by a student', past_finals.final_252,
     [('d03', 69, 'layout'), ('d05', 45, 'events'), ('d06', 43, 'express'), ('d07', 27, 'queries')]),
]


def questions():
    for folder, label, qs, places in PLACES:
        assert len(qs) == len(places), folder
        for n, (q, (deck, slide, section)) in enumerate(zip(qs, places), 1):
            yield {'folder': folder, 'label': label, 'n': n, 'q': q, 'deck': deck, 'slide': slide, 'section': section}


def text(q):
    """The whole question in one paragraph: the review page shows a card's first paragraph only."""
    intro = ' '.join(q['intro'].split('\n\n'))
    steps = ''.join('<br>%d. %s' % (i, rich(s['text'])) for i, s in enumerate(q['steps'], 1))
    return '<strong>%s.</strong> %s%s' % (e(q['title']), rich(intro), steps)


def answer(q, pre):
    return ''.join('<p><strong>%s</strong></p>%s%s</code></pre>' % (e(name), pre, e(src.rstrip('\n')))
                   for name, src in q['solution'].items())


def card(x, k):
    return ('<article class="q written past" data-paper="se371"><header><span class="tag past">Past exam · '
            '<a href="%sexams/%s/" target="_top">%s</a> Q%d</span><span class="qn">Q%d</span></header><p>%s</p>'
            '<textarea rows="6" spellcheck="false" aria-label="Your answer to Q%d" '
            'placeholder="Write your code, then compare. Open the paper to have every line checked."></textarea>'
            '<details><summary>Compare with the model answer</summary>%s</details></article>' % (
                URL, x['folder'], e(x['label']), x['n'], k, text(x['q']), k, answer(x['q'], PRE)))


def splice(page, n, items):
    cards = list(CARD.finditer(page))
    idx = next(i for i, m in enumerate(cards) if int(m.group(1)) == n)
    start = cards[idx].start()
    end = cards[idx + 1].start() if idx + 1 < len(cards) else re.compile(r'</div>\s*</section>').search(page, start).end()
    sect = MINE.sub('', page[start:end])
    title = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', re.search(r'<h3>(.*?)</h3>', sect, re.S).group(1))).strip()
    qn = len(re.findall(r'class="qn"', sect))
    blob = '\n              ' + '\n              '.join(card(x, qn + i) for i, x in enumerate(items, 1))
    if 'class="exam"' in sect:
        close = sect.index('</section>', sect.index('<section class="exam"'))
        sect = sect[:close].rstrip() + blob + '\n            ' + sect[close:]
    else:
        exam = ('<section class="exam" aria-label="Exam practice for slide %d">\n              <h4>Exam angle</h4>%s\n'
                '            </section>' % (n, blob))
        if 'id="notes-%d"' % n in sect:
            m = re.search(r'\n(\s*)</div>\s*</div>\s*</section>\s*$', sect)
            assert m, 'notes panel end not found on slide %d' % n
            sect = sect[:m.start()] + '\n            ' + exam + sect[m.start():]
        else:
            assert 'card bare' in sect, n
            sect = sect.replace('<section class="card bare"', '<section class="card"', 1)
            sect = re.sub(r'(<h3>.*?</h3>)', lambda mm: mm.group(1) + (
                '\n          <button\n            type="button"\n            class="note-toggle"\n'
                '            aria-expanded="true"\n            aria-controls="notes-%d"\n          >\n'
                '            Hide notes\n          </button>' % n), sect, count=1, flags=re.S)
            fig = sect.index('</figure>') + len('</figure>')
            sect = (sect[:fig] + '\n          <div class="notes" id="notes-%d">\n            ' % n + exam
                    + '\n          </div>' + sect[fig:])
    return page[:start] + sect + page[end:], title


def box_item(x):
    slug, _file, _, label = DECKS[x['deck']]
    return ('<details class="past-exam-q"><summary><span class="pq-src">%s · Q%d</span>%s</summary><div class="pq-body">'
            '<p>%s</p><details class="pq-answer"><summary>Model answer</summary>%s</details><p class="pq-link">Write it and have every line '
            'checked: <a href="%sexams/%s/" target="_top">%s</a> · <a href="%sannotated-slides/%s/" target="_top">%s '
            'annotated slides</a>, slide %d</p></div></details>' % (
                e(x['label']), x['n'], e(x['q']['title']), text(x['q']), answer(x['q'], '<pre><code>'),
                URL, x['folder'], e(x['label']), URL, slug, e(label), x['slide']))


def write(path, raw, page, dry):
    if not dry:
        path.write_bytes((page.replace('\n', '\r\n') if '\r\n' in raw else page).encode('utf-8'))


def main():
    dry, slides, spots = '--dry-run' in sys.argv, {}, {}
    for x in questions():
        slides.setdefault(x['deck'], {}).setdefault(x['slide'], []).append(x)
        spots.setdefault(x['deck'], {}).setdefault(x['section'], []).append(x)
    for deck in sorted(slides):
        slug, file, _, label = DECKS[deck]
        print(label)
        path = COURSE / 'annotated-slides' / slug / ('%s.html' % file)
        raw = path.read_bytes().decode('utf-8')
        page = raw.replace('\r\n', '\n')
        for n in sorted(slides[deck]):
            page, title = splice(page, n, slides[deck][n])
            print('  slide %d (%s): %s' % (n, title[:50], ', '.join('%s Q%d' % (x['label'], x['n']) for x in slides[deck][n])))
        write(path, raw, page, dry)

        path = [p for p in (COURSE / 'slide-breakdowns').glob('%s-*/*.html' % slug[:2]) if p.name != 'index.html']
        assert len(path) == 1, path
        path = path[0]
        raw = path.read_bytes().decode('utf-8')
        page = STYLE_RE.sub('', BLOCK.sub('', raw.replace('\r\n', '\n')))
        for section, items in spots[deck].items():
            m = re.search(r'<section[^>]*\bid="%s"[^>]*>.*?</section>' % re.escape(section), page, re.S)
            assert m, (deck, section)
            i = m.start() + re.search(r'\s*</section>$', m.group(0)).start()
            page = page[:i] + ('\n        <!-- past-exam-qs --><div class="past-exam-qs"><div class="past-exam-qs-title">'
                               'Past exam questions</div>%s</div><!-- /past-exam-qs -->' % ''.join(map(box_item, items))) + page[i:]
            print('  breakdown #%s: +%d' % (section, len(items)))
        head = page.index('</head>')
        page = page[:head].rstrip() + '\n    ' + STYLE + '\n  ' + page[head:]
        write(path, raw, page, dry)


if __name__ == '__main__':
    main()
