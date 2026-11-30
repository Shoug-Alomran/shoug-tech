"""Constructors for CYS401 annotated-slide content. The markup is the SE423 one (see se423_annotated/ch01_introduction.py)."""
import json
from pathlib import Path

from se423_annotated.common import mcq, scen, section, short, slide, tf, tip, trap, trick  # noqa: F401
from cs331_annotated.common import fig  # noqa: F401

PAST_QUESTIONS = json.loads(Path(__file__).with_name('past_questions.json').read_text(encoding='utf-8'))

# Every CYS401 deck, in course order: key -> (annotated slug, standalone file, slides folder, label).
DECKS = {
    'ch1': ('01-introduction-to-cybersecurity', 'introduction-to-cybersecurity', 'chapter-1-introduction-to-cybersecurity', 'Ch 1 · Introduction to Cybersecurity'),
    'ch2': ('02-security-foundations-and-principles', 'security-foundations-and-principles', 'chapter-2-security-foundations-and-principles',
            'Ch 2 · Security Foundations and Principles'),
    'ch3': ('03-threat-modeling', 'threat-modeling', 'chapter-3-threat-modeling', 'Ch 3 · Threat Modeling'),
    'ch4': ('04-protection-of-information-assets', 'protection-of-information-assets', 'chapter-4-protection-of-information-assets',
            'Ch 4 · Protection of Information Assets'),
    'ch5': ('05-cryptography', 'cryptography', 'chapter-5-cryptography', 'Ch 5 · Cryptography'),
    'ch6.1': ('06-asymmetric-cryptography-and-pki-part-1', 'asymmetric-cryptography-and-pki-part-1', 'chapter-6-1-asymmetric-cryptography-and-pki',
              'Ch 6.1 · Asymmetric Cryptography and PKI'),
    'ch6.2': ('07-asymmetric-cryptography-and-pki-part-2', 'asymmetric-cryptography-and-pki-part-2', 'chapter-6-2-asymmetric-cryptography-and-pki',
              'Ch 6.2 · Asymmetric Cryptography and PKI'),
    'ch7': ('08-security-design-models-and-capabilities', 'security-design-models-and-capabilities', 'chapter-7-security-design-models-and-capabilities',
            'Ch 7 · Security Design Models and Capabilities'),
    'ch8': ('09-security-vulnerabilities-threats-and-countermeasures', 'security-vulnerabilities-threats-and-countermeasures',
            'chapter-8-computer-architecture-security', 'Ch 8 · Security Vulnerabilities, Threats and Countermeasures'),
    'ch9': ('10-ics-and-scada-system-security', 'ics-and-scada-system-security', 'chapter-9-systems-architecture-security',
            'Ch 9 · ICS and SCADA System Security'),
    # The chapter-10 slides folder holds the Authentication and Access Control deck (the folder names are swapped).
    'ch10': ('11-authentication-and-access-control', 'authentication-and-access-control', 'chapter-10-ics-and-scada-system-security',
             'Ch 10 · Authentication and Access Control'),
}

# The real CYS401 papers in exams/.
PAPERS = {
    'q222': ('Quiz 1 · 222', '09-quiz-1-semester-222'),
    'f221a': ('Final 221 · A', '10-final-exam-221-version-a'),
    'f221b': ('Final 221 · B', '11-final-exam-221-version-b'),
    'm181': ('Major 181', '12-major-exam-semester-181'),
    'q232': ('Quiz 1 · 232', '13-quiz-1-semester-232'),
    'mA': ('Major A', '14-major-exam-a-term-unknown'),
    'mB': ('Major B', '15-major-exam-b-term-unknown'),
    'mC': ('Major C', '16-major-exam-c-term-unknown'),
}


def past(paper, label, related=False, question=None):
    assert paper in PAPERS, paper
    question = question or PAST_QUESTIONS.get(paper, {}).get(label)
    item = {'paper': paper, 'label': label, 'related': related}
    if question:
        item['question'] = question
    return item


def see(deck, n, label):
    assert deck in DECKS, deck
    return {'deck': deck, 'n': n, 'label': label}


def add_notes(ann, extra):
    """Merge extra explanation notes into their slides.

    `extra` maps slide number -> list of (kind, text), kind 'explain' ("In plain words")
    or 'example' ("Example"). They ride on the slide's tips, which the page engine renders
    as labelled notes after the slide's own notes, so highlight-to-note links are unchanged.
    """
    for n in sorted(extra):
        if n not in ann:
            raise SystemExit('explanation for missing slide %d' % n)
        for kind, text in extra[n]:
            if kind not in ('explain', 'example') or not text.strip():
                raise SystemExit('slide %d: bad explanation entry %r' % (n, (kind, text[:40])))
        ann[n]['tips'] = list(ann[n].get('tips', ())) + [(kind, text) for kind, text in extra[n]]


def rendered_pos(q):
    """The letter (0 = A) an MCQ's answer lands on in the built page, replicating the engine:
    annotated_slides.option_order, then annotated_page.shuffled for questions not tied to a paper."""
    import random
    import zlib
    from annotated_slides import option_order, unmark
    order = option_order(q)
    a = order.index(q['a'])
    if q.get('pos') is not None:
        return a
    titles = [title for title, _ in PAPERS.values()]
    if any(t in (q.get('why') or '') or t in q['q'] for t in titles):
        return a  # a past-paper question keeps its printed order
    final = list(range(len(q['opts'])))
    random.Random(zlib.crc32(unmark(q['q']).encode('utf-8'))).shuffle(final)
    return final.index(a)


def add_practice(ann, extra, baseline=None):
    """Merge extra practice questions into their slides' exam lists.

    `extra` maps slide number -> list of questions. Each new MCQ is written with the
    right answer first (index 0) and gets `pos`, the letter its deck has used least so
    far, so the chapter's answers spread evenly over A-D. The site's quiz rules are
    enforced here, failing the build rather than shipping a giveaway: the correct option
    is never the strictly longest, options stay within about 2x of each other's length,
    and no question repeats one already in the deck.

    `baseline` overrides the A-D counts of the deck's existing MCQs, for a deck whose
    live page was edited after it was built so its letters no longer follow the source.
    """
    spread = [0, 0, 0, 0]
    seen = set()
    for a in ann.values():
        for q in a.get('exam', []):
            seen.add(q['q'].strip().lower())
            if q['type'] == 'mcq' and len(q['opts']) == 4:
                spread[rendered_pos(q)] += 1
    if baseline is not None:
        spread = list(baseline)
    for n in sorted(extra):
        if n not in ann:
            raise SystemExit('practice question for missing slide %d' % n)
        for q in extra[n]:
            key = q['q'].strip().lower()
            if key in seen:
                raise SystemExit('repeated question on slide %d: %s' % (n, q['q']))
            seen.add(key)
            if q['type'] == 'mcq':
                opts = q['opts']
                if len(opts) != 4 or q['a'] != 0:
                    raise SystemExit('slide %d: write 4 options with the answer first: %s' % (n, q['q']))
                lens = [len(o) for o in opts]
                if lens[0] > max(lens[1:]):
                    raise SystemExit('slide %d: correct option is the longest: %s' % (n, q['q']))
                if max(lens) > 2.1 * min(lens) and max(lens) - min(lens) > 6:
                    raise SystemExit('slide %d: option lengths too uneven %s: %s' % (n, lens, q['q']))
                q = dict(q, pos=spread.index(min(spread)))
                spread[q['pos']] += 1
            ann[n].setdefault('exam', []).append(q)
    return spread
