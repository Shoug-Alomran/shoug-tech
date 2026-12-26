#!/usr/bin/env python3
"""Splice the December 2026 past-paper questions into the live CYS403 annotated decks.

The live decks carry hand edits, so they are never rebuilt: this script edits them in place. For each
slide listed in scripts/cys403_annotated/past_more.py it adds the questions to the slide's
"Exam angle" section, creating the section (and the notes panel, for a bare slide) when needed.
A question already on the slide is skipped, so the script is safe to run again.

Afterwards run:  PYTHONUTF8=1 python scripts/install_annotated_study.py cys403   (tags data-qid)
    PYTHONUTF8=1 python scripts/add_cys403_past_to_annotated.py [--dry-run]
"""
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from annotated_page import e, pick_html, rich  # noqa: E402
from cys403_annotated.common import DECKS  # noqa: E402
from cys403_annotated.past_more import PAPERS, PLACES  # noqa: E402
from cys403_study import past_exams_more as SRC  # noqa: E402

BASE = ROOT / 'docs/academics/cybersecurity/cys403/annotated-slides'
EXAMS = '/academics/cybersecurity/cys403/exams/'


def paper(key):
    return getattr(SRC, PAPERS[key][0])


def item(ref):
    key, sec, i = ref
    return paper(key)[sec][i]


def qnum(label):
    return label.split(' · ')[0]


def link(key, num):
    _, folder, label = PAPERS[key]
    return '<a href="%s%s/" target="_top">%s</a> %s' % (EXAMS, folder, e(label), e(num))


def tag(links):
    return '<span class="tag past">Past exam · %s</span>' % ' · '.join(links)


def written(tagged, k, prompt_html, answer_html):
    return ('<article class="q written past"><header>%s<span class="qn">Q%d</span></header>%s'
            '<textarea rows="3" aria-label="Your answer to Q%d" placeholder="Write your answer, then compare."></textarea>'
            '<details><summary>Compare with the model answer</summary>%s</details></article>' % (
                tagged, k, prompt_html, k, answer_html))


def card(spec, k):
    """(html, plain question text used to spot a card that is already there)."""
    kind, refs = spec
    if kind == 'q':
        first = item(refs[0])
        tagged = tag([link(r[0], qnum(item(r)[-1])) for r in refs])
        sec = refs[0][1]
        if sec in ('mcq', 'tf'):
            q = {'q': first[0], 'why': first[-2], 'kind': 'past'}
            if sec == 'mcq':
                q.update(opts=first[1], a=first[2])
            else:
                q['tf'] = first[1]
            body = '<header>%s<span class="qn">Q%d</span></header><p>%s</p>%s' % (tagged, k, rich(q['q']), pick_html(q))
            return '<article class="q pick past">%s</article>' % body, first[0]
        if sec == 'short':
            return written(tagged, k, '<p>%s</p>' % rich(first[0]), '<p>%s</p>' % rich(first[2])), first[0]
        if sec in ('calc', 'fill'):
            return written(tagged, k, '<p>%s</p>' % rich(first[0]),
                           '<p><strong>%s</strong> — %s</p>' % (rich(first[1]), rich(first[3]))), first[0]
        raise ValueError(spec)
    if kind == 'group':
        parts = [item(r) for r in refs]
        nums = []
        for p in parts:
            n = qnum(p[-1])
            if n not in nums:
                nums.append(n)
        tagged = tag([link(refs[0][0], ', '.join(nums))])
        prompt = ''.join('<p><b>(%s)</b> %s</p>' % ('abcdefg'[j], rich(p[0])) for j, p in enumerate(parts))
        answer = ''.join('<p><b>(%s)</b> <strong>%s</strong> — %s</p>' % ('abcdefg'[j], rich(p[1]), rich(p[3]))
                         for j, p in enumerate(parts))
        return written(tagged, k, prompt, answer), parts[0][0]
    if kind == 'match':
        prompt, label, rows = item(refs)
        tagged = tag([link(refs[0], qnum(label))])
        body = '<p>%s</p>%s' % (rich(prompt), ''.join('<p><b>%d.</b> %s</p>' % (j, rich(r[0])) for j, r in enumerate(rows, 1)))
        answer = ''.join('<p><b>%d.</b> %s → <strong>%s</strong></p>' % (j, rich(r[0]), rich(r[1])) for j, r in enumerate(rows, 1))
        return written(tagged, k, body, answer), prompt
    if kind == 'row':
        links = []
        for key, i, row in refs:
            _, label, rows = paper(key)['match'][i]
            links.append(link(key, '%s (matching)' % qnum(label)))
        _, label, rows = paper(refs[0][0])['match'][refs[0][1]]
        desc, answer = rows[refs[0][2]]
        prompt = '<p>Which threat modelling method is this? %s</p>' % rich(desc)
        return written(tag(links), k, prompt, '<p><strong>%s</strong></p>' % rich(answer)), desc
    raise ValueError(spec)


def norm(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


CARD = re.compile(r'<section class="card(?: bare)?" id="slide-(\d+)" data-slide="\d+">')


def splice(page, n, specs, log):
    cards = list(CARD.finditer(page))
    idx = next(i for i, m in enumerate(cards) if int(m.group(1)) == n)
    start = cards[idx].start()
    if idx + 1 < len(cards):
        end = cards[idx + 1].start()
    else:  # last slide: the card ends where its row div and section close
        end = re.compile(r'</div>\s*</section>').search(page, start).end()
    sect = page[start:end]
    title = norm(re.search(r'<h3>(.*?)</h3>', sect, re.S).group(1))
    have = norm(sect)
    qn = len(re.findall(r'class="qn"', sect))
    new = []
    for spec in specs:
        html_, plain = card(spec, qn + len(new) + 1)
        if norm(rich(plain)) in have:
            log.append('    skip (already there): %s' % plain[:60])
            continue
        new.append(html_)
    if not new:
        return page, 0, title
    blob = '\n              ' + '\n              '.join(new)
    if 'class="exam"' in sect:
        ex = sect.index('<section class="exam"')
        close = sect.index('</section>', ex)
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
            fig_end = sect.index('</figure>') + len('</figure>')
            sect = (sect[:fig_end] + '\n          <div class="notes" id="notes-%d">\n            ' % n + exam +
                    '\n          </div>' + sect[fig_end:])
    return page[:start] + sect + page[end:], len(new), title


def main():
    dry = '--dry-run' in sys.argv
    total = 0
    for deck, places in PLACES.items():
        slug, file, _, label = DECKS[deck]
        path = BASE / slug / ('%s.html' % file)
        raw = path.read_bytes()
        crlf = b'\r\n' in raw
        page = raw.decode('utf-8').replace('\r\n', '\n')
        log = []
        for n in sorted(places):
            page, added, title = splice(page, n, places[n], log)
            log.insert(len(log), '  slide %d (%s): +%d' % (n, title, added))
            total += added
        print(label)
        print('\n'.join(log))
        if not dry:
            out = page.replace('\n', '\r\n') if crlf else page
            path.write_bytes(out.encode('utf-8'))
    print('added %d question cards%s' % (total, ' (dry run)' if dry else ''))


if __name__ == '__main__':
    main()
