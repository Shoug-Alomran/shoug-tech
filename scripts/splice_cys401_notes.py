#!/usr/bin/env python3
"""Add the CYS401 explanation notes (scripts/cys401_annotated/explain.py) to the live
annotated-slide pages, and bring the spliced practice MCQs in line with practice.py.

Like splice_cys401_practice.py this edits the committed pages in place instead of
rebuilding them (a rebuild would delete hand-written content). Per deck it:
  * adds the CSS rule for the "In plain words" / "Example" note labels;
  * appends each slide's new notes after its existing ones, rendered with the engine's
    note_html(); a slide with no notes list gets one, and a bare slide gets a notes
    column exactly as the engine builds it;
  * re-renders any spliced practice MCQ whose text or options changed in practice.py,
    keeping its question number and answer letter;
  * on Chapter 9 slide 8, replaces the original Purdue-model note, which contradicted
    the deck (it put the HMI at level 2).
Safe to re-run. Afterwards run scripts/install_annotated_study.py cys401.

    python scripts/splice_cys401_notes.py [--dry-run]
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
from cys401_annotated.explain import EXPLAIN  # noqa: E402
from cys401_annotated.practice import PRACTICE  # noqa: E402
from splice_cys401_practice import MODULES, BASE, balanced_end, card, plain  # noqa: E402

KIND_CSS = '.kind.explain,.kind.example{color:var(--accent)}'
OLD_PURDUE = 'Purdue model: level 0 physical process, 1 sensors/actuators/controllers, 2 supervisory (HMI), 3 operations, 4–5 enterprise IT.'
NEW_PURDUE = ('Purdue model: level 0 physical process, 1 sensors and actuators, 2 PLCs and RTUs, 3 SCADA and HMI, '
              '4 enterprise IT, 5 cloud and external networks.')


def slide_bounds(page, n):
    at = page.find('id="slide-%d"' % n)
    if at < 0:
        raise SystemExit('slide %d not found' % n)
    start = page.rfind('<section', 0, at)
    return start, balanced_end(page, start, 'section')


def add_notes(slide, n, notes):
    """Append notes to slide n's notes list. Returns (slide, how, added)."""
    existing = re.findall(r'<li id="n%d-(\d+)"' % n, slide)
    on_page = {plain(b) for b in re.findall(r'<li id="n%d-\d+"[^>]*>(.*?)</li>' % n, slide, re.S)}
    todo = []
    for kind, text in notes:
        body = annotated_slides.unmark(text)
        label = annotated_page.KIND_LABEL[kind]
        if plain(label + ' ' + annotated_page.rich(body)) in on_page or any(plain(annotated_page.rich(body)) in t for t in on_page):
            continue
        todo.append({'text': body, 'kind': kind})
    if not todo:
        return slide, 'already there', 0
    start_i = max((int(x) for x in existing), default=0)
    items = ''.join(annotated_page.note_html(n, start_i + k, note) for k, note in enumerate(todo, 1))

    head = re.search(r'<h4>\s*Notes\s*</h4>\s*<ol>', slide)
    notes_div = slide.find('<div class="notes" id="notes-%d"' % n)
    if head:
        ol_at = slide.find('<ol>', head.start())
        close = balanced_end(slide, ol_at, 'ol') - len('</ol>')
        return slide[:close] + items + slide[close:], 'appended to notes', len(todo)
    block = '<h4>Notes</h4><ol>%s</ol>' % items
    if notes_div >= 0:
        open_end = slide.find('>', notes_div) + 1
        return slide[:open_end] + block + slide[open_end:], 'new notes list in column', len(todo)
    if 'class="card bare"' not in slide[:200]:
        raise SystemExit('slide %d: no notes column and not a bare card' % n)
    slide = slide.replace('class="card bare"', 'class="card"', 1)
    toggle = ('<button type="button" class="note-toggle" aria-expanded="true" '
              'aria-controls="notes-%d">Hide notes</button>' % n)
    h3_end = slide.find('</h3>') + len('</h3>')
    slide = slide[:h3_end] + toggle + slide[h3_end:]
    fig_end = slide.find('</figure>') + len('</figure>')
    slide = slide[:fig_end] + '<div class="notes" id="notes-%d">%s</div>' % (n, block) + slide[fig_end:]
    return slide, 'bare slide given a notes column', len(todo)


def refresh_mcqs(slide, n, questions):
    """Re-render the slide's spliced practice MCQs (its last len(questions) cards) if they changed."""
    exam_at = slide.find('aria-label="Exam practice for slide %d"' % n)
    if exam_at < 0:
        raise SystemExit('slide %d: practice section missing' % n)
    sec_start = slide.rfind('<section', 0, exam_at)
    sec_end = balanced_end(slide, sec_start, 'section')
    section = slide[sec_start:sec_end]
    arts = list(re.finditer(r'<article class="q pick predict"[^>]*>.*?</article>', section, re.S))[-len(questions):]
    changed = 0
    for m, q in reversed(list(zip(arts, questions))):
        k = int(re.search(r'<span class="qn">Q(\d+)</span>', m.group(0)).group(1))
        fresh = card(q, k)
        if plain(re.sub(r'<button type="button" class="reveal-ans".*', '', m.group(0), flags=re.S)) != \
                plain(re.sub(r'<button type="button" class="reveal-ans".*', '', fresh, flags=re.S)):
            section = section[:m.start()] + fresh + section[m.end():]
            changed += 1
    return slide[:sec_start] + section + slide[sec_end:], changed


def main():
    dry = '--dry-run' in sys.argv
    totals = {'notes': 0, 'mcqs': 0}
    for key, name in MODULES.items():
        mod = importlib.import_module('cys401_annotated.' + name)
        slug, file = DECKS[key][0], DECKS[key][1]
        path = BASE / slug / (file + '.html')
        page = path.read_text(encoding='utf-8')
        report = {}

        if KIND_CSS not in page:
            style_end = page.find('</style>')
            page = page[:style_end] + KIND_CSS + page[style_end:]
            report['css'] = 1

        if key == 'ch9' and plain(OLD_PURDUE) in plain(page):
            # the note and any Quick check copied from it; their line breaks differ, so match loosely
            words = [re.escape(w) for w in OLD_PURDUE.split()]
            pattern = re.compile(r'\s+'.join(words))
            page, count = pattern.subn(NEW_PURDUE, page)
            report['purdue fixed'] = count

        notes_added = mcqs_changed = 0
        hows = {}
        for n in sorted(set(EXPLAIN.get(key, {})) | set(PRACTICE.get(key, {}))):
            start, end = slide_bounds(page, n)
            slide = page[start:end]
            if n in PRACTICE.get(key, {}):
                placed = mod.ANN[n]['exam'][-len(PRACTICE[key][n]):]
                slide, c = refresh_mcqs(slide, n, placed)
                mcqs_changed += c
            if n in EXPLAIN.get(key, {}):
                slide, how, added = add_notes(slide, n, EXPLAIN[key][n])
                hows[how] = hows.get(how, 0) + 1
                notes_added += added
            page = page[:start] + slide + page[end:]
        totals['notes'] += notes_added
        totals['mcqs'] += mcqs_changed
        print('%-6s notes +%-3d mcqs fixed %-2d %s %s' % (key, notes_added, mcqs_changed,
                                                        ', '.join('%s ×%d' % kv for kv in hows.items()), report or ''))
        if not dry:
            path.write_text(page, encoding='utf-8')
    print('%s %d notes, %d MCQ fixes' % ('would add' if dry else 'added', totals['notes'], totals['mcqs']))


if __name__ == '__main__':
    main()
