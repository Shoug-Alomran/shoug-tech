"""Constructors for CYS405 annotated-slide content. The markup is the SE423 one (see se423_annotated/ch01_introduction.py)."""
from se423_annotated.common import mcq, scen, section, short, slide, tf, tip, trap, trick  # noqa: F401
from cs331_annotated.common import fig  # noqa: F401

# Every CYS405 deck: key -> (annotated slug, standalone file, slides folder, label). The new (current-term) decks
# come first, built from the instructor's PowerPoints with speaker notes; then the old decks, in course order.
_NEW = 'slides/new/'
DECKS = {
    'n01': ('chapter-1-introduction-to-ethical-hacking', 'introduction-to-ethical-hacking', _NEW + 'chapter-1-introduction-to-ethical-hacking', 'Chapter 1: Introduction to Ethical Hacking (New Slides)'),
    'n02': ('chapter-2-footprinting-and-reconnaissance', 'footprinting-and-reconnaissance', _NEW + 'chapter-2-footprinting-and-reconnaissance', 'Chapter 2: Footprinting and Reconnaissance (New Slides)'),
    'n03': ('chapter-3-scanning-networks', 'scanning-networks', _NEW + 'chapter-3-scanning-networks', 'Chapter 3: Scanning Networks (New Slides)'),
    'd01': ('01-introduction-to-ethical-hacking-and-penetration-testing', 'introduction-to-ethical-hacking-and-penetration-testing', 'chapter-1-introduction-to-ethical-hacking-and-penetration-testing', 'Chapter 1: Introduction to Ethical Hacking and Penetration Testing'),
    'd02': ('02-information-gathering-footprinting-and-reconnaissance', 'information-gathering-footprinting-and-reconnaissance', 'chapter-2-information-gathering-footprinting-and-reconnaissance', 'Chapter 2: Information Gathering, Footprinting and Reconnaissance'),
    'd03': ('03-scanning', 'scanning', 'chapter-3-scanning', 'Chapter 3: Scanning'),
    'd04': ('04-enumeration', 'enumeration', 'chapter-4-enumeration', 'Chapter 4: Enumeration'),
    'd05': ('05-vulnerability-analysis', 'vulnerability-analysis', 'chapter-5-vulnerability-analysis', 'Chapter 5: Vulnerability Analysis'),
    'd06': ('06-system-hacking', 'system-hacking', 'chapter-6-system-hacking', 'Chapter 6: System Hacking'),
    'd07': ('07-malware', 'malware', 'chapter-7-malware', 'Chapter 7: Malware'),
    'd08': ('08-web-and-database-hacking', 'web-and-database-hacking', 'chapter-8-web-and-database-hacking', 'Chapter 8: Web and Database Hacking'),
    'd09': ('09-social-engineering', 'social-engineering', 'chapter-9-social-engineering', 'Chapter 9: Social Engineering'),
    'd10': ('10-sniffing-and-dos-attacks', 'sniffing-and-dos-attacks', 'chapter-10-sniffing-and-dos-attacks', 'Chapter 10: Sniffing and DoS Attacks'),
    'd11': ('11-wireless-network-hacking', 'wireless-network-hacking', 'chapter-11-wireless-network-hacking', 'Chapter 11: Wireless Network Hacking'),
}

# The real CYS405 papers in exams/.
PAPERS = {
}


def past(paper, label, related=False):
    assert paper in PAPERS, paper
    return {'paper': paper, 'label': label, 'related': related}


def see(deck, n, label):
    assert deck in DECKS, deck
    return {'deck': deck, 'n': n, 'label': label}


# ---- helpers for the new decks (the CYS402 format: one S() per slide, questions checked by add_practice) ----
from cys401_annotated.common import add_practice  # noqa: E402


def X(text):
    return ('explain', text)


def E(text):
    return ('example', text)


def Q(q, right, why, *wrong):
    """An MCQ: question, right answer, explanation, three wrong options."""
    return mcq(q, [right] + list(wrong), 0, why)


def S(title, prof=(), notes=(), tips=(), exam=(), weight=None):
    """One slide: the instructor's speaker notes (prof), study notes, stickies and questions."""
    out = dict(title=title, prof=list(prof), notes=list(notes), tips=list(tips), questions=list(exam))
    if weight:
        out['weight'] = weight
    return out


def new_deck(key, title, chapter, lede, slides, head_title=None, description=None):
    slug, file, folder, _ = DECKS[key]
    info = {'key': key, 'slug': slug, 'file': file, 'title': title, 'chapter': chapter,
            'pdf': '/academics/cybersecurity/cys405/%s/' % folder, 'lede': lede,
            'head_title': head_title, 'description': description}
    ann = {n: {k: v for k, v in s.items() if k != 'questions'} for n, s in slides.items()}
    add_practice(ann, {n: s['questions'] for n, s in slides.items() if s['questions']})
    return info, ann
