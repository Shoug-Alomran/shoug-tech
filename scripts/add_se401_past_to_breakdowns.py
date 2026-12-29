#!/usr/bin/env python3
"""Add the SE401 past-paper questions to the slide breakdowns, inside the topic section each one tests.

The breakdown pages carry hand edits, so they are never rebuilt. Placement is in scripts/se401_annotated/past.py.
Each section gets one generated "Past exam questions" box between <!-- past-exam-qs --> markers, plus a small
scoped <style id="past-exam-qs-style">. Every run removes the generated boxes and adds them again.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/add_se401_past_to_breakdowns.py [--dry-run]
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from annotated_page import e, rich  # noqa: E402
from se401_annotated.common import DECKS  # noqa: E402
from se401_annotated.past import answer_html, questions  # noqa: E402

COURSE = ROOT / 'docs/academics/software-engineering/se401'
URL = '/academics/software-engineering/se401/'
BLOCK = re.compile(r'\n?[ \t]*<!-- past-exam-qs -->.*?<!-- /past-exam-qs -->', re.S)
STYLE_RE = re.compile(r'\n?[ \t]*<style id="past-exam-qs-style">.*?</style>', re.S)
STYLE = '''<style id="past-exam-qs-style">
      .past-exam-qs { margin: 1.6rem 0 0.4rem; padding: 1rem 1.1rem; border: 1px solid var(--line);
        border-left: 4px solid var(--accent); border-radius: 12px; background: var(--surface); }
      .past-exam-qs-title { font-size: 0.78rem; font-weight: 700; letter-spacing: 0.08em;
        text-transform: uppercase; color: var(--accent); margin-bottom: 0.6rem; }
      .past-exam-q { border-top: 1px solid var(--line); padding: 0.55rem 0; }
      .past-exam-q:first-of-type { border-top: 0; }
      .past-exam-q > summary { cursor: pointer; list-style: none; color: var(--ink); line-height: 1.6; }
      .past-exam-q > summary::-webkit-details-marker { display: none; }
      .past-exam-q > summary::before { content: "+"; display: inline-block; width: 1.1em; color: var(--accent);
        font-weight: 700; }
      .past-exam-q[open] > summary::before { content: "−"; }
      .past-exam-q .pq-src { display: inline-block; margin-right: 0.45rem; padding: 0.05rem 0.5rem;
        border-radius: 999px; background: var(--surface-2, var(--surface2)); color: var(--ink); font-size: 0.74rem;
        font-weight: 600; white-space: nowrap; }
      .past-exam-q .pq-body { margin: 0.5rem 0 0.2rem 1.1em; min-width: 0; }
      .past-exam-q .pq-body p { margin: 0.3rem 0; }
      .past-exam-q .pq-body ol, .past-exam-q .pq-body ul { margin: 0.3rem 0 0.5rem; padding-left: 1.3rem; display: block; }
      .past-exam-q .pq-opts li { list-style: upper-alpha; }
      .past-exam-q .pq-body pre { margin: 0.4rem 0; padding: 0.7rem 0.8rem; border: 1px solid var(--line); border-radius: 8px;
        background: var(--surface-2, var(--surface2)); color: var(--ink); font: 0.8rem/1.55 var(--font-mono, var(--mono, monospace));
        white-space: pre; overflow-x: auto; }
      .past-exam-q .pq-body pre code { background: none; border: 0; padding: 0; color: inherit; font: inherit; }
      .past-exam-q .pq-body table { display: block; max-width: 100%; overflow-x: auto; border-collapse: collapse; font-size: 0.88rem; }
      .past-exam-q .pq-body :is(th, td) { border: 1px solid var(--line); padding: 0.3rem 0.5rem; text-align: left; }
      .past-exam-q .pq-answer { margin-top: 0.5rem; padding: 0.55rem 0.75rem; border-radius: 8px;
        background: var(--surface-2, var(--surface2)); }
      .past-exam-q .pq-link { font-size: 0.82rem; }
      .past-exam-q .pq-link a { color: var(--accent); }
    </style>'''


def card(x):
    it = x['it']
    if it['type'] == 'mcq':
        letter = 'ABCDEFGH'[it['a']]
        if it['opts'] == ['True', 'False']:
            body, ans = '<p><em>True or false?</em></p>', it['opts'][it['a']]
        else:
            body = '<ol class="pq-opts">%s</ol>' % ''.join('<li>%s</li>' % rich(o) for o in it['opts'])
            ans = '%s. %s' % (letter, it['opts'][it['a']])
        answer = '<p><strong>Answer:</strong> %s</p><p>%s</p>' % (rich(ans), rich(it['why']))
    else:
        body, answer = '', '<p><strong>Model answer</strong></p>' + answer_html(it)
    slug, _file, _, label = DECKS[x['deck']]
    return ('<details class="past-exam-q"><summary><span class="pq-src">%s · %s</span>%s</summary><div class="pq-body">%s%s'
            '<div class="pq-answer">%s</div><p class="pq-link">From <a href="%sexams/%s/" target="_top">%s</a> · '
            '<a href="%sannotated-slides/%s/" target="_top">%s annotated slides</a>, slide %d</p></div></details>' % (
                e(x['label']), e(x['num']), rich(x['q']), x['ctx'], body, answer, URL, x['folder'], e(x['label']),
                URL, slug, e(label), x['slide']))


def main():
    dry, spots, total = '--dry-run' in sys.argv, {}, 0
    for x in questions():
        for s in x['spots']:
            folder, section = s.split('#')
            spots.setdefault(folder, {}).setdefault(section, []).append(x)
    for folder in sorted(spots):
        path = [p for p in (COURSE / 'slide-breakdowns').glob('%s-*/*.html' % folder) if p.name != 'index.html']
        assert len(path) == 1, (folder, path)
        path = path[0]
        raw = path.read_bytes().decode('utf-8')
        page = STYLE_RE.sub('', BLOCK.sub('', raw.replace('\r\n', '\n')))
        print(path.parent.name)
        for section, items in spots[folder].items():
            m = re.search(r'<section[^>]*\bid="%s"[^>]*>.*?</section>' % re.escape(section), page, re.S)
            assert m, (folder, section)
            # Last thing in the section, in its own page-width wrapper (some sections end with a figure outside theirs).
            at = re.search(r'\n[ \t]*</section>$', m.group(0))
            wrap = ('<div class="wrap">', '</div>') if 'class="wrap"' in m.group(0) else ('', '')
            box = ('\n        <!-- past-exam-qs -->%s<div class="past-exam-qs"><div class="past-exam-qs-title">'
                   'Past exam questions</div>%s</div>%s<!-- /past-exam-qs -->' % (wrap[0], ''.join(card(x) for x in items), wrap[1]))
            i = m.start() + at.start()
            page = page[:i] + box + page[i:]
            total += len(items)
            print('  #%-18s +%d  (%s)' % (section, len(items), ', '.join(x['label'] + ' ' + x['num'] for x in items)))
        head = page.index('</head>')
        page = page[:head].rstrip() + '\n    ' + STYLE + '\n  ' + page[head:]
        if not dry:
            path.write_bytes((page.replace('\n', '\r\n') if '\r\n' in raw else page).encode('utf-8'))
    print('%s %d past-exam questions' % ('would place' if dry else 'placed', total))


if __name__ == '__main__':
    main()
