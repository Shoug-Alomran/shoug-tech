"""Constructors for CYS402 annotated-slide content.

Each deck module maps slide number -> S(title, notes, tips, exam). deck() turns that into the engine's
ANN format and runs every question through the CYS401 quiz rules (add_practice): the answer is written
first, lands evenly on A-D, is never the longest option, and no question repeats inside a deck."""
from cys401_annotated.common import add_practice
from se423_annotated.common import mcq, section, short, slide, tf, tip, trap, trick  # noqa: F401

_ALI = 'slides/alis-slides/chapter-'
_INTRO = 'introduction-to-software-security-and-the-secure-sdlc'
# Every CYS402 deck: key -> (annotated slug, standalone file, deck folder, label). Dr. Mona's deck is last so
# the numbers of Dr. Ali's decks match their chapters.
DECKS = {
    'd01': ('01-' + _INTRO, _INTRO, _ALI + '1-' + _INTRO, 'Chapter 1: Introduction to Software Security and the Secure SDLC'),
    'd02': ('02-security-requirements-engineering', 'security-requirements-engineering', _ALI + '2-security-requirements-engineering', 'Chapter 2: Security Requirements Engineering'),
    'd03': ('03-secure-architecture-and-design', 'secure-architecture-and-design', _ALI + '3-secure-architecture-and-design', 'Chapter 3: Secure Architecture and Design'),
    'd04': ('04-secure-implementation', 'secure-implementation', _ALI + '4-secure-implementation', 'Chapter 4: Secure Implementation'),
    'd05': ('05-security-testing', 'security-testing', _ALI + '5-security-testing', 'Chapter 5: Security Testing'),
    'd06': ('06-secure-deployment-and-maturity-models', 'secure-deployment-and-maturity-models', _ALI + '6-secure-deployment-and-maturity-models', 'Chapter 6: Secure Deployment and Maturity Models'),
    'd07': ('07-ai-assisted-secure-development', 'ai-assisted-secure-development', _ALI + '7-ai-assisted-secure-development', 'Chapter 7: AI-Assisted Secure Development'),
    'm01': ('08-mona-chapter-1-introduction-to-software-security', 'mona-introduction-to-software-security', 'slides/monas-slides/chapter-1-' + _INTRO, "Mona's Chapter 1: Introduction to Software Security and the Secure SDLC"),
    'm02': ('09-mona-chapter-2-security-requirements-engineering', 'mona-security-requirements-engineering', 'slides/monas-slides/chapter-2-security-requirements-engineering', "Mona's Chapter 2: Security Requirements Engineering"),
}

# CYS402 has no real past papers on the site yet, so every question is a prediction.
PAPERS = {}


def see(deck, n, label):
    assert deck in DECKS, deck
    return {'deck': deck, 'n': n, 'label': label}


def X(text):
    return ('explain', text)


def E(text):
    return ('example', text)


def Q(q, right, why, *wrong):
    """An MCQ: question, right answer, explanation, three wrong options."""
    return mcq(q, [right] + list(wrong), 0, why)


def S(title, notes=(), tips=(), exam=(), seen=()):
    return dict(title=title, notes=list(notes), tips=list(tips), seen=list(seen), questions=list(exam))


def deck(key, title, chapter, lede, slides):
    slug, file, folder, _ = DECKS[key]
    info = {'key': key, 'slug': slug, 'file': file, 'title': title, 'chapter': chapter,
            'pdf': '/academics/cybersecurity/cys402/%s/' % folder, 'lede': lede}
    ann = {n: {k: v for k, v in s.items() if k != 'questions'} for n, s in slides.items()}
    add_practice(ann, {n: s['questions'] for n, s in slides.items() if s['questions']})
    return info, ann
