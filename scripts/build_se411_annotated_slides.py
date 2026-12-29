#!/usr/bin/env python3
"""Build the seven SE411 annotated decks, with every past-paper question on the slide it tests.

Notes and quick checks: scripts/se411_annotated/explain/dN.txt. Overviews: scripts/se411_annotated/decks.py.
Past questions: scripts/se411_annotated/papers_*.py. Page engine: scripts/annotated_page.py.
Only SE411 files are written; the shared sidebar data is read, not saved (see add_se411_annotated_hub.py).

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_se411_annotated_slides.py                (everything)
    ... --deck d3        only that deck, without the course search index (decks can be built side by side)
    ... --search         only the search index and slide speech, after --deck runs
    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/install_annotated_study.py se411      (then: question ids + review page)
"""
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
if '--no-pdf' not in sys.argv:
    sys.argv.append('--no-pdf')

import annotated_page  # noqa: E402
import annotated_search  # noqa: E402
import annotated_slides  # noqa: E402
import build_academic_sidebar as sidebar  # noqa: E402
from se411_annotated import decks  # noqa: E402
from se411_annotated.kit import e, inline, rich_html  # noqa: E402
from se411_annotated.past import DECKS, is_tf, one_paragraph, points, questions, source_links  # noqa: E402

PRE = '<pre style="white-space: pre-wrap; overflow-wrap: anywhere"><code style="padding: 0">'
BLOCK = '<code style="display: block; white-space: pre-wrap">'
EXAM_TAG = '<span class="tag predict">Prediction</span>'
CHECK_TAG = '<span class="tag predict">Quick check</span>'
course = annotated_slides.Course(
    code='SE411', name='Software Construction', track='software-engineering', package='se411_annotated',
    built=['decks:' + k for k in DECKS], read_deck=None,
    template=('01-introduction-to-software-construction', 'introduction-to-software-construction'),
    after=('slides/', 'Slides'), page_name=lambda deck: 'Chapter %s: %s' % (deck['key'][1:], DECKS[deck['key']][3]),
    item_label=lambda label: label, papers=annotated_slides.PAPER_WORDS, prof_legend=False)


def past_card(x, k):
    """The whole question sits in the card's first <p>, because the review page shows only that paragraph."""
    it = x['it']
    head = '<header><span class="tag past">Past exam · %s</span><span class="qn">Q%d</span></header>' % (source_links(x), k)
    text = (one_paragraph(x['ctx']) + '<br><br>' if x['ctx'] else '') + '<strong>%s</strong>' % one_paragraph(it['q'])
    if it.get('code'):
        text += BLOCK.replace('pre-wrap', 'pre-wrap; margin-top: 6px') + e(it['code']) + '</code>'
    if it['type'] == 'mcq':
        q = {'q': it['q'], 'why': it['why'], 'kind': 'past'}
        q.update({'tf': it['a'] == 0} if is_tf(it) else {
            'opts': ['`%s`' % o if '\n' in o and '`' not in o else o for o in it['opts']], 'a': it['a']})
        picks = re.sub(r'<code>([^<]*\n[^<]*)</code>', lambda m: BLOCK + m.group(1) + '</code>', annotated_page.pick_html(q))
        return '<article class="q pick past">%s<p>%s</p>%s</article>' % (head, text, picks)
    cover = ''.join('<br>• ' + inline(p) for p in points(it))
    model = rich_html(it['model']).replace('<pre><code>', PRE)
    return ('<article class="q written past">%s<p>%s</p>'
            '<textarea rows="%d" aria-label="Your answer to Q%d" placeholder="Write your answer, then compare."></textarea>'
            '<details><summary>Compare with the model answer</summary><p><strong>What the answer must cover</strong>%s</p>%s</details></article>' % (
                head, text, 8 if it['type'] == 'code' else 3, k, cover, model))


PAST, current, plain_exam = {}, [None], annotated_page.exam_html
for item in questions():
    PAST.setdefault(('d%d' % item['ch'], item['slide']), []).append(item)


def exam_html(n, exams, pick=False):
    """Past questions first, then our quick check, numbered as one list."""
    past = PAST.get((current[0], n), [])
    own = plain_exam(n, exams, pick).replace(EXAM_TAG, CHECK_TAG)
    if not past:
        return own
    cards = ''.join(past_card(x, i) for i, x in enumerate(past, 1))
    if own:
        own = re.sub(r'<span class="qn">Q(\d+)</span>', lambda m: '<span class="qn">Q%d</span>' % (int(m.group(1)) + len(past)), own)
        return own.replace('<h4>Exam angle</h4>', '<h4>Exam angle</h4>' + cards, 1)
    return '<section class="exam" aria-label="Exam practice for slide %d"><h4>Exam angle</h4>%s</section>' % (n, cards)


def fix_crumb(deck):
    """The breakdown page used as the template links back to slides/#breakdowns, which the engine doesn't expect."""
    path = Path(course.dir, 'annotated-slides', deck['slug'], 'index.html')
    page = path.read_text(encoding='utf-8')
    page, n = re.subn(r'(<a\s+class="breadcrumb-link"\s+href="[^"]*slides/#)(?:breakdowns|annotated)("\s*>)(?:Slide Breakdowns|Annotated Slides)(</a\s*>\s*'
                      r'<span class="separator">/</span>\s*<span class="current"\s*>).*?(</span\s*>)',
                      lambda m: m.group(1) + 'annotated' + m.group(2) + 'Annotated Slides' + m.group(3) + e(course.page_name(deck)) + m.group(4), page, flags=re.S)
    assert n == 1, (deck['slug'], n)
    path.write_text(page, encoding='utf-8', newline='\n')


def main():
    annotated_slides.C = course
    course.built_keys = set(DECKS)
    data = sidebar.load_data()
    data['children'][course.base + 'slides/#annotated'] = [
        {'url': course.section + v[0] + '/', 'attrs': '', 'label': 'Chapter %s: %s' % (k[1:], v[3])} for k, v in DECKS.items()]
    annotated_page.exam_html = exam_html
    only = {sys.argv[i + 1] for i, a in enumerate(sys.argv[:-1]) if a == '--deck'}
    keys = list(DECKS)
    for i, key in enumerate(keys):
        if (only and key not in only) or '--search' in sys.argv:
            continue
        deck = getattr(decks, key).DECK
        out = os.path.join(course.dir, 'annotated-slides', deck['slug'])
        os.makedirs(out, exist_ok=True)
        current[0] = key
        annotated_slides.build_page(deck, None, out)
        path = Path(out) / (deck['file'] + '.html')
        page = path.read_text(encoding='utf-8')
        # code keeps its spacing (the page justifies text), with no empty lines left around a code block
        page = page.replace('white-space: pre-wrap', 'text-align: left; white-space: pre-wrap')
        page = re.sub(r'(<code style="display: ?block[^>]*>[^<]*</code>)(?:<br>\s*)+', r'\1', page)
        page = page.replace('<span class="tag predict">Prediction</span> questions are likely angles, not confirmed.',
                            CHECK_TAG + ' questions are ours, written from the slide.')
        page = page.replace('a wrong pick tells you why it is wrong, so you can try again.', 'the right one opens with its explanation.')
        # notes the engine would drop are caught here, so none disappears unseen
        want = sum(len(s['notes']) for s in decks.page(key).SLIDES.values())
        have = len(re.findall(r'<li id="n\d+-\d+"', page))
        past = len(re.findall(r'class="q (?:pick|written) past"', page))
        assert want == have, (key, want, have)
        assert past == sum(len(v) for (d, _), v in PAST.items() if d == key), (key, past)
        path.write_text(page, encoding='utf-8', newline='\n')
        annotated_slides.build_wrapper(deck, data, keys[i - 1] if i else None, keys[i + 1] if i + 1 < len(keys) else None)
        fix_crumb(deck)
        print('    %d notes, %d quick checks, %d past questions' % (have, len(re.findall(r'class="q pick predict"', page)), past))
    if only:
        return
    annotated_search.build_course(course.dir)


if __name__ == '__main__':
    main()
