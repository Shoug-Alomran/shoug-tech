#!/usr/bin/env python3
"""Give every teaching slide of the live CYS403 annotated decks an explanation, an example and a quick question.

Content: scripts/cys403_annotated/explain/dNN.txt. One block per slide:
    @12                      slide number
    E: ...                   "In plain words" note (optional)
    X: ...                   "Example" note
    Q: ...                   question (optional), followed by either
    = right option | why     and three "- wrong option" lines, or
    T: why  /  F: why        for a true/false question
Slides with nothing to teach (titles, outcomes, agendas, blanks, announcements) go in SKIP.

The live decks carry hand edits, so they are edited in place, never rebuilt. Safe to re-run: a note or
question already on its slide is skipped (so remove the old one by hand when rewording it).
Afterwards: PYTHONUTF8=1 python scripts/install_annotated_study.py cys403

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/splice_cys403_explain.py [--dry-run]
"""
import html
import random
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from annotated_page import pick_html, rich  # noqa: E402
from cys403_annotated.common import DECKS  # noqa: E402
from splice_cys401_notes import KIND_CSS, add_notes, slide_bounds  # noqa: E402
from splice_cys401_practice import balanced_end, plain  # noqa: E402

BASE = ROOT / 'docs/academics/cybersecurity/cys403/annotated-slides'
SRC = ROOT / 'scripts/cys403_annotated/explain'
SKIP = {
    'd01': {1, 2, 3}, 'd02': {1, 2, 3, 47}, 'd03': {1, 2}, 'd04': {1, 2, 3, 31}, 'd05': {1, 2, 4, 5, 39},
    'd06': {1, 18}, 'd07': {1, 2, 40}, 'd08': {1, 2, 17}, 'd09': {1, 42}, 'd10': {1}, 'd11': {1, 2, 10, 32},
    'd12': {1}, 'd13': {1}, 'd14': {2, 3, 57},
}


def parse(path):
    slides, cur = {}, None
    for no, line in enumerate(path.read_text(encoding='utf-8').splitlines(), 1):
        line = line.strip()
        if not line:
            continue
        if line[0] == '@':
            n = int(line[1:])
            assert n not in slides, (path.name, n)
            cur = slides[n] = {'notes': [], 'q': None}
            continue
        key, rest = line[0], line[2:].strip()
        if line.startswith('E: '):
            cur['notes'].insert(0, ('explain', rest))
        elif line.startswith('X: '):
            cur['notes'].append(('example', rest))
        elif line.startswith('Q: '):
            cur['q'] = {'q': rest, 'wrongs': []}
        elif line.startswith(('T: ', 'F: ')):
            cur['q'].update(tf=key == 'T', why=rest)
        elif line.startswith('= '):
            cur['q']['right'], cur['q']['why'] = [p.strip() for p in rest.split(' | ', 1)]
        elif line.startswith('- '):
            cur['q']['wrongs'].append(rest)
        else:
            raise SystemExit('%s:%d: %s' % (path.name, no, line))
    return slides


def place_answers(deck, slides):
    """Spread the right answers evenly over A-D, in an order that is stable between runs."""
    rng, bag = random.Random('cys403-' + deck), []
    for n in sorted(slides):
        q = slides[n]['q']
        if not q or 'tf' in q:
            continue
        assert len(q['wrongs']) == 3 and q.get('right'), (deck, n)
        if not bag:
            bag = [0, 1, 2, 3]
            rng.shuffle(bag)
        q['a'] = bag.pop()
        q['opts'] = q['wrongs'][:q['a']] + [q['right']] + q['wrongs'][q['a']:]


def add_question(slide, n, q):
    if plain(rich(q['q'])) in plain(slide):
        return slide, 0
    numbers = [int(x) for x in re.findall(r'<span class="qn">Q(\d+)</span>', slide)]
    item = dict(q, kind='predict', fixed=True)
    article = ('<article class="q pick predict"><header><span class="tag predict">Quick check</span>'
               '<span class="qn">Q%d</span></header><p>%s</p>%s</article>' % (
                   max(numbers, default=0) + 1, rich(q['q']), pick_html(item)))
    at = slide.find('aria-label="Exam practice for slide %d"' % n)
    if at >= 0:
        close = balanced_end(slide, slide.rfind('<section', 0, at), 'section') - len('</section>')
        return slide[:close] + article + slide[close:], 1
    notes_at = slide.find('<div class="notes" id="notes-%d"' % n)
    close = balanced_end(slide, notes_at, 'div') - len('</div>')
    section = '<section class="exam" aria-label="Exam practice for slide %d"><h4>Exam angle</h4>%s</section>' % (n, article)
    return slide[:close] + section + slide[close:], 1


def words(s):
    return {w for w in re.findall(r'[a-z0-9]+', s.lower()) if len(w) > 3}


def lint(deck, slides, page):
    old = [plain(x) for x in re.findall(r'<article class="q (?:pick|written)[^>]*>\s*<header>.*?</header>\s*<p>(.*?)</p>', page, re.S)]
    qs = [(n, s['q']) for n, s in slides.items() if s['q']]
    seen = []
    for n, q in qs:
        if 'opts' in q:
            assert len({o.lower() for o in q['opts']}) == 4, (deck, n)
            second = max(len(w) for w in q['wrongs'])
            if len(q['right']) > second * 1.25 and len(q['right']) - second > 5:
                print('  %s slide %d: right option is much the longest: %s' % (deck, n, q['right']))
        for other in old + seen:
            a, b = words(q['q']), words(other)
            if other != plain(rich(q['q'])) and len(a & b) >= 0.65 * min(len(a), len(b)) and min(len(a), len(b)) > 3:
                print('  %s slide %d: close to another question: %s || %s' % (deck, n, q['q'], other))
        seen.append(q['q'])
    mc = [q for _, q in qs if 'opts' in q]
    longest = sum(len(q['right']) > max(len(w) for w in q['wrongs']) for q in mc)
    return len(mc), longest, [sum(q['a'] == i for q in mc) for i in range(4)], [q['tf'] for _, q in qs if 'tf' in q]


def main():
    dry, tot, tfs = '--dry-run' in sys.argv, [0, 0, 0, 0], []
    for deck, (slug, file, _, _) in DECKS.items():
        slides = parse(SRC / (deck + '.txt'))
        place_answers(deck, slides)
        path = BASE / slug / (file + '.html')
        raw = path.read_bytes().decode('utf-8')
        page = raw.replace('\r\n', '\n')
        mc, longest, spread, tf = lint(deck, slides, page)
        tfs += tf
        tot[2] += mc
        tot[3] += longest
        if KIND_CSS not in page:
            end = page.find('</style>')
            page = page[:end] + KIND_CSS + page[end:]
        notes = questions = 0
        for n in sorted(slides):
            start, end = slide_bounds(page, n)
            slide, _, added = add_notes(page[start:end], n, slides[n]['notes'])
            notes += added
            if slides[n]['q']:
                slide, added = add_question(slide, n, slides[n]['q'])
                questions += added
            page = page[:start] + slide + page[end:]
        for n in map(int, re.findall(r'id="slide-(\d+)"', page)):  # nothing left without all three
            start, end = slide_bounds(page, n)
            slide = page[start:end]
            gaps = [name for name, mark in (('notes', 'class="num"'), ('example', 'kind example'), ('question', 'class="q pick')) if mark not in slide]
            if gaps and n not in SKIP[deck]:
                print('  %s slide %d still has no %s' % (deck, n, ', '.join(gaps)))
        print('%s: +%d notes, +%d questions (A-D %s, right option longest %d/%d)' % (deck, notes, questions, spread, longest, mc))
        tot[0] += notes
        tot[1] += questions
        if not dry:
            path.write_bytes((page.replace('\n', '\r\n') if '\r\n' in raw else page).encode('utf-8'))
    print('%s %d notes, %d questions; right option longest %d/%d; true/false: %d true, %d false' % (
        'would add' if dry else 'added', tot[0], tot[1], tot[3], tot[2], sum(tfs), len(tfs) - sum(tfs)))


if __name__ == '__main__':
    main()
