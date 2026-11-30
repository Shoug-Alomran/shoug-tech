#!/usr/bin/env python3
"""Add the CYS401 practice MCQs (scripts/cys401_annotated/practice.py) to the live
annotated-slide pages without rebuilding them.

The committed pages carry hand-written content no generator reproduces (each slide's
"Comprehension check", breadcrumb and shell fixes), so a rebuild would delete it. This
inserts only the new questions, rendered with the page engine's own pick_html() so they
look and behave like every other question:
  * a slide that already has an "Exam angle" section gets the cards appended to it;
  * a slide with a notes column but no section gets a new section in that column;
  * a bare slide (no notes column) becomes a normal card with a notes column, exactly
    as the engine builds a slide that has exam questions.
Each answer sits on the letter add_practice() chose, so a chapter's answers spread
evenly over A-D. Safe to re-run: a question already on its slide is skipped.

Afterwards run scripts/install_annotated_study.py cys401 to give the new questions
their data-qid and refresh the review page.

    python scripts/splice_cys401_practice.py           # write
    python scripts/splice_cys401_practice.py --dry-run # report only
"""
import html
import importlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import annotated_page  # noqa: E402
import annotated_slides  # noqa: E402
from cys401_annotated.common import DECKS  # noqa: E402
from cys401_annotated.practice import PRACTICE  # noqa: E402

BASE = ROOT / 'docs/academics/cybersecurity/cys401/annotated-slides'
MODULES = {'ch1': 'ch01_introduction', 'ch2': 'ch02_foundations', 'ch3': 'ch03_threat_modeling',
           'ch4': 'ch04_information_assets', 'ch5': 'ch05_cryptography', 'ch6.1': 'ch06_1_asymmetric',
           'ch6.2': 'ch06_2_pki', 'ch7': 'ch07_security_models', 'ch8': 'ch08_vulnerabilities',
           'ch9': 'ch09_ics_scada', 'ch10': 'ch10_access_control'}


def plain(fragment):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', fragment))).strip()


def card(q, k):
    """One question card, as annotated_page.exam_html renders a pick-an-answer prediction."""
    order = annotated_slides.option_order(q)  # honours q['pos']
    item = {'kind': 'predict', 'q': annotated_slides.unmark(q['q']), 'why': annotated_slides.unmark(q.get('why') or ''),
            'opts': [annotated_slides.unmark(q['opts'][j]) for j in order], 'a': order.index(q['a']), 'fixed': True}
    assert item['a'] == q['pos'], (q['q'], item['a'], q['pos'])
    head = '<header><span class="tag predict">Prediction</span><span class="qn">Q%d</span></header><p>%s</p>' % (
        k, annotated_page.rich(item['q']))
    return '<article class="q pick predict">%s%s</article>' % (head, annotated_page.pick_html(item))


def balanced_end(text, start, tag):
    """Index just past the tag that closes the <tag ...> opening at `start`."""
    depth = 0
    for m in re.compile(r'<(/?)%s\b[^>]*>' % tag).finditer(text, start):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return m.end()
    raise ValueError('unbalanced <%s> at %d' % (tag, start))


def splice_slide(page, n, questions):
    """Insert the cards for slide n; returns (page, how, skipped)."""
    start = page.find('id="slide-%d"' % n)
    if start < 0:
        raise SystemExit('slide %d not found' % n)
    sec_start = page.rfind('<section', 0, start)
    sec_end = balanced_end(page, sec_start, 'section')
    slide = page[sec_start:sec_end]

    on_page = {plain(p) for p in re.findall(r'</header>\s*<p>(.*?)</p>', slide, re.S)}
    todo = [q for q in questions if plain(html.escape(q['q'])) not in on_page and q['q'] not in on_page]
    if not todo:
        return page, 'already there', len(questions)

    exam_at = slide.find('aria-label="Exam practice for slide %d"' % n)
    numbers = [int(x) for x in re.findall(r'<span class="qn">Q(\d+)</span>', slide)]
    k0 = max(numbers) if numbers else 0
    cards = ''.join(card(q, k0 + i) for i, q in enumerate(todo, 1))

    if exam_at >= 0:
        open_at = slide.rfind('<section', 0, exam_at)
        close_at = balanced_end(slide, open_at, 'section') - len('</section>')
        slide = slide[:close_at] + cards + slide[close_at:]
        how = 'appended to Exam angle'
    else:
        section = '<section class="exam" aria-label="Exam practice for slide %d"><h4>Exam angle</h4>%s</section>' % (n, cards)
        notes_at = slide.find('<div class="notes" id="notes-%d"' % n)
        if notes_at >= 0:
            close_at = balanced_end(slide, notes_at, 'div') - len('</div>')
            slide = slide[:close_at] + section + slide[close_at:]
            how = 'new Exam angle in notes column'
        else:
            if 'class="card bare"' not in slide[:200]:
                raise SystemExit('slide %d: no notes column and not a bare card' % n)
            slide = slide.replace('class="card bare"', 'class="card"', 1)
            toggle = ('<button type="button" class="note-toggle" aria-expanded="true" '
                      'aria-controls="notes-%d">Hide notes</button>' % n)
            h3_end = slide.find('</h3>') + len('</h3>')
            slide = slide[:h3_end] + toggle + slide[h3_end:]
            fig_end = slide.find('</figure>') + len('</figure>')
            slide = slide[:fig_end] + '<div class="notes" id="notes-%d">%s</div>' % (n, section) + slide[fig_end:]
            how = 'bare slide given a notes column'
    return page[:sec_start] + slide + page[sec_end:], how, len(questions) - len(todo)


def main():
    dry = '--dry-run' in sys.argv
    total = 0
    for key, name in MODULES.items():
        mod = importlib.import_module('cys401_annotated.' + name)
        slug, file = DECKS[key][0], DECKS[key][1]
        path = BASE / slug / (file + '.html')
        page = path.read_text(encoding='utf-8')
        added = 0
        hows = {}
        for n, originals in sorted(PRACTICE[key].items()):
            placed = mod.ANN[n]['exam'][-len(originals):]  # add_practice appended them, with pos
            assert [q['q'] for q in placed] == [q['q'] for q in originals], (key, n)
            page, how, skipped = splice_slide(page, n, placed)
            hows[how] = hows.get(how, 0) + 1
            added += len(placed) - skipped
        total += added
        print('%-6s +%-3d %s' % (key, added, ', '.join('%s ×%d' % kv for kv in hows.items())))
        if not dry and added:
            path.write_text(page, encoding='utf-8')
    print('%s %d questions' % ('would add' if dry else 'added', total))


if __name__ == '__main__':
    main()
