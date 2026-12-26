#!/usr/bin/env python3
"""Add the CYS403 past-paper questions to the slide breakdowns, inside the topic section each fits.

The breakdown pages carry hand edits, so they are never rebuilt. Placement starts from
scripts/cys403_annotated/past_more.py (the slide each question sits on in the annotated decks): the
question goes to the chapter's breakdown, into the topic section whose text best matches the slide
title and the question (Exam Tips, Flashcards and Quick Reference are never used).

Each section gets one generated "Past exam questions" box, between <!-- past-exam-qs --> markers,
plus a small scoped <style id="past-exam-qs-style">. Every run removes the generated boxes and adds
them again, so it is safe to run twice and picks up changes in past_more.py.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_cys403_past_to_breakdowns.py [--dry-run]
"""
from __future__ import annotations

import html
import math
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from annotated_page import e, rich  # noqa: E402
from cys403_annotated.common import DECKS  # noqa: E402
from cys403_annotated.past_more import PAPERS, PLACES  # noqa: E402
from cys403_study import past_exams_more as SRC  # noqa: E402

COURSE = ROOT / 'docs/academics/cybersecurity/cys403'
BREAKDOWNS = COURSE / 'slide-breakdowns'
ANNOTATED = COURSE / 'annotated-slides'
EXAMS = '/academics/cybersecurity/cys403/exams/'
SKIP_SECTIONS = re.compile(r'exam tips|flashcards|quick reference', re.I)
BLOCK = re.compile(r'\n?[ \t]*<!-- past-exam-qs -->.*?<!-- /past-exam-qs -->', re.S)
STYLE_RE = re.compile(r'\n?[ \t]*<style id="past-exam-qs-style">.*?</style>', re.S)
STOP = set('''which what that this with from have been they their there when where while into about
would should could other than then them these those will your each also more most such only over
under using used uses does done following true false correct statement best first following answer
marks mark explain example question part organization organisation'''.split())

STYLE = '''<style id="past-exam-qs-style">
      .past-exam-qs { margin: 1.6rem 0 0.4rem; padding: 1rem 1.1rem; border: 1px solid var(--border);
        border-left: 4px solid var(--c); border-radius: 12px; background: var(--surface); }
      .past-exam-qs-title { font-size: 0.78rem; font-weight: 700; letter-spacing: 0.08em;
        text-transform: uppercase; color: var(--c); margin-bottom: 0.6rem; }
      .past-exam-q { border-top: 1px solid var(--border); padding: 0.55rem 0; }
      .past-exam-q:first-of-type { border-top: 0; }
      .past-exam-q > summary { cursor: pointer; list-style: none; color: var(--heading); line-height: 1.6; }
      .past-exam-q > summary::-webkit-details-marker { display: none; }
      .past-exam-q > summary::before { content: "+"; display: inline-block; width: 1.1em; color: var(--c);
        font-weight: 700; }
      .past-exam-q[open] > summary::before { content: "−"; }
      .past-exam-q .pq-src { display: inline-block; margin-right: 0.45rem; padding: 0.05rem 0.5rem;
        border-radius: 999px; background: var(--surface2); color: var(--text2); font-size: 0.74rem;
        font-weight: 600; white-space: nowrap; }
      .past-exam-q .pq-body { margin: 0.5rem 0 0.2rem 1.1em; }
      .past-exam-q .pq-body p { margin: 0.3rem 0; }
      .past-exam-q .pq-opts { margin: 0.3rem 0 0.5rem; padding-left: 1.3rem; display: block; }
      .past-exam-q .pq-opts li { list-style: upper-alpha; }
      .past-exam-q .pq-answer { margin-top: 0.5rem; padding: 0.55rem 0.75rem; border-radius: 8px;
        background: var(--surface2); }
      .past-exam-q .pq-answer strong { color: var(--d); }
      .past-exam-q .pq-link { font-size: 0.82rem; }
    </style>'''


def paper(key):
    return getattr(SRC, PAPERS[key][0])


def item(ref):
    key, sec, i = ref
    return paper(key)[sec][i]


def qnum(label):
    return label.split(' · ')[0]


def words(text):
    return [w for w in re.findall(r'[a-z][a-z0-9]+', html.unescape(re.sub(r'<[^>]+>', ' ', text)).lower())
            if len(w) > 3 and w not in STOP]


def source(refs):
    """'Major · Term 242 · A3' chips and links to the papers."""
    chips, links = [], []
    for key, label in refs:
        _, folder, name = PAPERS[key]
        chips.append('%s · %s' % (name, label))
        links.append('<a href="%s%s/">%s</a>' % (EXAMS, folder, e(name)))
    return chips, links


def question(spec):
    """(summary text, body html, source chips, plain text for matching)."""
    kind, refs = spec
    if kind == 'q':
        first = item(refs[0])
        sec = refs[0][1]
        chips, links = source([(r[0], qnum(item(r)[-1])) for r in refs])
        if sec == 'mcq':
            opts = ''.join('<li>%s</li>' % rich(o) for o in first[1])
            ans = '%s. %s' % ('ABCDEFGH'[first[2]], first[1][first[2]])
            body = '<ol class="pq-opts">%s</ol>' % opts
            answer, why = ans, first[3]
            plain = first[0] + ' ' + ' '.join(first[1]) + ' ' + first[3]
        elif sec == 'tf':
            body, answer, why = '<p><em>True or false?</em></p>', 'True' if first[1] else 'False', first[2]
            plain = first[0] + ' ' + first[2]
        elif sec in ('fill', 'calc'):
            body, answer, why = '', first[1], first[3]
            plain = first[0] + ' ' + first[1] + ' ' + first[3]
        elif sec == 'short':
            body, answer, why = '', None, first[2]
            plain = first[0] + ' ' + first[2]
        else:
            raise ValueError(spec)
        out = body + '<div class="pq-answer">'
        if answer is not None:
            out += '<p><strong>Answer:</strong> %s</p>' % rich(answer)
        out += '<p>%s%s</p></div>' % ('' if answer is not None else '<strong>Model answer:</strong> ', rich(why))
        return rich(first[0]), out, chips, links, plain
    if kind == 'group':
        parts = [item(r) for r in refs]
        nums = []
        for p in parts:
            if qnum(p[-1]) not in nums:
                nums.append(qnum(p[-1]))
        chips, links = source([(refs[0][0], ', '.join(nums))])
        summary = rich(parts[0][0])
        rest = ''.join('<p><b>(%s)</b> %s</p>' % ('abcdefg'[j], rich(p[0])) for j, p in enumerate(parts) if j)
        answer = ''.join('<p><b>(%s)</b> <strong>%s</strong> — %s</p>' % ('abcdefg'[j], rich(p[1]), rich(p[3]))
                         for j, p in enumerate(parts))
        body = ('<p><b>(a)</b> as above.</p>' + rest if rest else '') + '<div class="pq-answer">%s</div>' % answer
        return summary, body, chips, links, ' '.join(p[0] + ' ' + p[3] for p in parts)
    if kind == 'match':
        prompt, label, rows = item(refs)
        chips, links = source([(refs[0], qnum(label))])
        body = ''.join('<p><b>%d.</b> %s</p>' % (j, rich(r[0])) for j, r in enumerate(rows, 1))
        answer = ''.join('<p><b>%d.</b> %s → <strong>%s</strong></p>' % (j, rich(r[0]), rich(r[1]))
                         for j, r in enumerate(rows, 1))
        return rich(prompt), body + '<div class="pq-answer">%s</div>' % answer, chips, links, \
            prompt + ' ' + ' '.join(r[0] + ' ' + r[1] for r in rows)
    if kind == 'row':
        refs_l = []
        for key, i, _row in refs:
            _, label, _rows = paper(key)['match'][i]
            refs_l.append((key, '%s (matching)' % qnum(label)))
        chips, links = source(refs_l)
        _, _label, rows = paper(refs[0][0])['match'][refs[0][1]]
        desc, answer = rows[refs[0][2]]
        return ('Which threat modelling method is this? %s' % rich(desc),
                '<div class="pq-answer"><p><strong>Answer:</strong> %s</p></div>' % rich(answer),
                chips, links, desc + ' ' + answer)
    raise ValueError(spec)


def slide_titles(deck):
    slug, file, _, _ = DECKS[deck]
    page = (ANNOTATED / slug / ('%s.html' % file)).read_text(encoding='utf-8')
    titles = {}
    for m in re.finditer(r'id="slide-(\d+)" data-slide="\d+">\s*<h3>(.*?)</h3>', page, re.S):
        titles[int(m.group(1))] = html.unescape(re.sub(r'<[^>]+>|\s+', ' ', m.group(2))).strip()
    return titles


# (deck, slide) -> section, where the word match picks the wrong topic.
OVERRIDE = {
    ('d09', 18): 's-07',   # ISO 27001/27002 -> The ISO 27000 Series
    ('d11', 2): 's-02',    # risk management vs contingency planning
    ('d11', 18): 's-06',   # law-firm BCP scenario -> Business Continuity Planning
    ('d12', 6): 's-02',    # "Business and Context Focus"
    ('d12', 14): 's-06',   # holistic approach, enablers
    ('d12', 17): 's-07',   # governance vs management
}

SECTION = re.compile(r'<section id="(s-\d+)">.*?</section>', re.S)


def breakdown(deck):
    n = int(deck[1:])
    hits = [p for p in BREAKDOWNS.glob('%02d-chapter-%d-*/chapter-%d-*.html' % (n, n, n))]
    assert len(hits) == 1, (deck, hits)
    return hits[0]


def place(page, deck):
    """{section id: [question html, ...]} for one chapter."""
    sections = []
    for m in SECTION.finditer(page):
        h2 = re.search(r'<h2[^>]*>(.*?)</h2>', m.group(0), re.S)
        title = html.unescape(re.sub(r'<[^>]+>|\s+', ' ', h2.group(1))).strip() if h2 else ''
        if SKIP_SECTIONS.search(title) or re.match(r'where chapter \d+ fits', title, re.I):
            continue
        body = BLOCK.sub('', m.group(0))
        sections.append((m.group(1), title, Counter(words(title) * 4 + words(body))))
    df = Counter(w for _, _, c in sections for w in c)
    idf = {w: math.log((1 + len(sections)) / (1 + d)) + 1 for w, d in df.items()}
    titles = slide_titles(deck)
    out, seen = {}, set()
    for slide in sorted(PLACES[deck]):
        for spec in PLACES[deck][slide]:
            summary, body, chips, links, plain = question(spec)
            key = re.sub(r'\W+', ' ', summary).strip().lower()
            if key in seen:
                continue
            seen.add(key)
            want = Counter(words(titles.get(slide, '')) * 3 + words(plain))

            def score(sec):
                _, _, have = sec
                hit = sum(min(c, 3) * idf.get(w, 0) for w, c in want.items() if w in have)
                return hit / math.sqrt(1 + len(have))
            best = max(sections, key=score)
            if (deck, slide) in OVERRIDE:
                best = next(x for x in sections if x[0] == OVERRIDE[(deck, slide)])
            card = ('<details class="past-exam-q"><summary>%s%s</summary><div class="pq-body">%s'
                    '<p class="pq-link">From %s · slide %d</p></div></details>' % (
                        ''.join('<span class="pq-src">%s</span>' % e(c) for c in chips), summary, body,
                        ', '.join(links), slide))
            out.setdefault(best[0], []).append((card, best[1], slide))
    return out


def main():
    dry = '--dry-run' in sys.argv
    total = 0
    for deck in sorted(PLACES):
        path = breakdown(deck)
        raw = path.read_bytes()
        crlf = b'\r\n' in raw
        page = raw.decode('utf-8').replace('\r\n', '\n')
        page = STYLE_RE.sub('', BLOCK.sub('', page))
        placed = place(page, deck)
        print('%s (%s)' % (DECKS[deck][3], path.parent.name))
        for sid, cards in placed.items():
            print('  %s %-50s +%d  (slides %s)' % (sid, cards[0][1][:50], len(cards),
                                                 ', '.join(str(c[2]) for c in cards)))
            box = ('\n        <!-- past-exam-qs --><div class="past-exam-qs"><div class="past-exam-qs-title">'
                   'Past exam questions</div>%s</div><!-- /past-exam-qs -->\n      ' % ''.join(c[0] for c in cards))
            m = re.search(r'<section id="%s">.*?(\s*)</section>' % sid, page, re.S)
            page = page[:m.start(1)] + box + page[m.end(1):]
            total += len(cards)
        head = page.index('</head>')
        page = page[:head].rstrip() + '\n    ' + STYLE + '\n  ' + page[head:]
        if crlf:
            page = page.replace('\n', '\r\n')
        if not dry:
            path.write_bytes(page.encode('utf-8'))
    print('%s %d past-exam questions' % ('would place' if dry else 'placed', total))


if __name__ == '__main__':
    main()
