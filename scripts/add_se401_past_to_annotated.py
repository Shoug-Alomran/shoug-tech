#!/usr/bin/env python3
"""Splice the SE401 past-paper questions into the live annotated decks, on the slide each one tests.

The live decks carry hand edits, so they are never rebuilt. Placement is in scripts/se401_annotated/past.py;
the questions come from scripts/build_se401_past_papers.py. A question already on its slide is skipped, so
the script is safe to run again.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se401_past_to_annotated.py [--dry-run]
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/install_annotated_study.py se401      (then: tags data-qid)
"""
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from annotated_page import e, pick_html, rich  # noqa: E402
from se401_annotated.common import DECKS  # noqa: E402
from se401_annotated.past import answer_html, questions  # noqa: E402

BASE = ROOT / 'docs/academics/software-engineering/se401/annotated-slides'
EXAMS = '/academics/software-engineering/se401/exams/'
CARD = re.compile(r'<section class="card(?: bare)?" id="slide-(\d+)" data-slide="\d+">')


def norm(s):
    return re.sub(r'\s+', '', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


# Long code lines wrap inside the narrow notes column instead of stretching the card.
PRE = '<pre style="white-space: pre-wrap; overflow-wrap: anywhere"><code style="padding: 0">'


# The review page shows a card's first paragraph only: exam data goes in the same paragraph as the question,
# and a question that needs the code above it names the method.
NEEDS_CODE = {'Q III.A3', 'Q III.A5', 'Q III.A6'}  # Final 252
METHOD = 'For calculateTicketType(int age, int hoursBeforeFlight), shown on this slide: <br>'


def lead(x):
    """(blocks above the question, text that opens the question's own paragraph)"""
    m = re.fullmatch(r'<p>(.*?)</p>', x['ctx'], re.S)
    if m:
        return '', m.group(1) + ' <br>'
    return x['ctx'], METHOD if x['num'] in NEEDS_CODE else ''


def card(x, k):
    it, x = x['it'], dict(x, ctx=x['ctx'].replace('<pre><code>', PRE))
    tag = '<span class="tag past">Past exam · <a href="%s%s/" target="_top">%s</a> %s</span>' % (
        EXAMS, x['folder'], e(x['label']), e(x['num']))
    head = '<header>%s<span class="qn">Q%d</span></header>' % (tag, k)
    if it['type'] == 'mcq':
        q = {'q': x['q'], 'why': it['why'], 'kind': 'past'}
        if it['opts'] == ['True', 'False']:
            q['tf'] = it['a'] == 0
        else:
            q.update(opts=it['opts'], a=it['a'])
        above, opening = lead(x)
        return '<article class="q pick past">%s%s<p>%s%s</p>%s</article>' % (head, above, opening, rich(x['q']), pick_html(q))
    return ('<article class="q written past">%s%s<p>%s</p>'
            '<textarea rows="3" aria-label="Your answer to Q%d" placeholder="Write your answer, then compare."></textarea>'
            '<details><summary>Compare with the model answer</summary>%s</details></article>' % (
                head, x['ctx'], rich(x['q']), k, answer_html(it)))


def splice(page, n, items):
    cards = list(CARD.finditer(page))
    idx = next(i for i, m in enumerate(cards) if int(m.group(1)) == n)
    start = cards[idx].start()
    end = cards[idx + 1].start() if idx + 1 < len(cards) else re.compile(r'</div>\s*</section>').search(page, start).end()
    sect = page[start:end]
    title = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', re.search(r'<h3>(.*?)</h3>', sect, re.S).group(1))).strip()
    have, qn, new = norm(sect), len(re.findall(r'class="qn"', sect)), []
    for x in items:
        if norm(rich(x['q'])) in have:
            continue
        new.append(card(x, qn + len(new) + 1))
    if not new:
        return page, 0, title
    blob = '\n              ' + '\n              '.join(new)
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
    return page[:start] + sect + page[end:], len(new), title


def main():
    dry, total, places = '--dry-run' in sys.argv, 0, {}
    for x in questions():
        places.setdefault(x['deck'], {}).setdefault(x['slide'], []).append(x)
    for deck in sorted(places):
        slug, file, _, label = DECKS[deck]
        path = BASE / slug / ('%s.html' % file)
        raw = path.read_bytes().decode('utf-8')
        page = raw.replace('\r\n', '\n')
        print(label)
        for n in sorted(places[deck]):
            page, added, title = splice(page, n, places[deck][n])
            total += added
            print('  slide %d (%s): +%d' % (n, title[:70], added))
        if not dry:
            path.write_bytes((page.replace('\n', '\r\n') if '\r\n' in raw else page).encode('utf-8'))
    print('added %d question cards%s' % (total, ' (dry run)' if dry else ''))


if __name__ == '__main__':
    main()
