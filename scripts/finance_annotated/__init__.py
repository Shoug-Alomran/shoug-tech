"""Annotated-slide content for the finance courses, one text file per deck (fin340-1.txt, ...).

Format (blank lines are ignored):
    @lede one-paragraph summary
    @title 7 Real title     for slides whose title the PDF text gets wrong (odd fonts, pictures)
    ## 12 | 3          slide (PDF page) number, optional weight 1-3
    - note             **bold** words found on the slide are highlighted and linked to the note
    tip: / trick: / trap: text
    q: question        then  + right answer / = why / x wrong option :: why it's wrong
    tf: statement      then  + true|false / = why / x what to fix if the other one was picked
    short: question    then  = model answer
"""
import os
import re
import sys
import types

HERE = os.path.dirname(os.path.abspath(__file__))


def parse(path):
    lede, slides, titles, cur, item = '', {}, {}, None, None
    for ln, raw in enumerate(open(path, encoding='utf-8'), 1):
        line = raw.strip()
        if not line:
            continue
        m = re.match(r'(@lede|@title|##|-|tip:|trick:|trap:|q:|tf:|short:|\+|=|x) (.*)$', line)
        if not m:
            raise SystemExit('%s:%d: cannot read: %s' % (path, ln, line))
        tag, text = m.groups()
        if tag == '@lede':
            lede = text
        elif tag == '@title':
            n, _, text = text.partition(' ')
            titles[int(n)] = text
        elif tag == '##':
            n, _, weight = text.partition('|')
            cur = slides[int(n)] = {'notes': [], 'tips': [], 'q': [], 'weight': int(weight or 1)}
        elif tag == '-':
            cur['notes'].append(text)
        elif tag in ('tip:', 'trick:', 'trap:'):
            cur['tips'].append((tag[:-1], text))
        elif tag in ('q:', 'tf:', 'short:'):
            item = {'type': tag[:-1], 'q': text, 'wrong': []}
            cur['q'].append(item)
        elif tag == '+':
            item['right'] = text
        elif tag == '=':
            item['why'] = text
        else:
            item['wrong'].append(tuple(p.strip() for p in text.split('::')))
    return lede, slides, titles


def question(it, where):
    if it['type'] == 'q':
        if len(it['wrong']) != 3 or any(len(w) != 2 for w in it['wrong']):
            raise SystemExit('%s: needs three wrong options with reasons: %s' % (where, it['q']))
        return {'kind': 'predict', 'q': it['q'], 'why': it['why'], 'opts': [it['right']] + [w[0] for w in it['wrong']], 'a': 0,
                'wrong': {i: w[1] for i, w in enumerate(it['wrong'], 1)}}
    if it['type'] == 'tf':
        return {'kind': 'predict', 'q': it['q'], 'why': it['why'], 'tf': it['right'] == 'true', 'wrong': it['wrong'][0][0]}
    return {'kind': 'predict', 'q': it['q'], 'why': '', 'a': it['why']}


def install(course):
    """Register <code>_annotated, .common, .decks and .questions, the package layout annotated_slides.py expects."""
    from se423_annotated.common import mcq, short, slide, tf  # noqa: F401
    code = course['code'].lower()
    name = code + '_annotated'
    pkg, common, decks, bank = (types.ModuleType(n) for n in (name, name + '.common', name + '.decks', name + '.questions'))
    pkg.__path__ = []
    common.slide, common.short, common.PAPERS, common.DECKS = slide, short, {}, {}
    bank.QUESTIONS = {}
    keys = []
    for d in course['deck_info']:
        n = d['n']
        key, base = 'd%02d' % n, d['study']
        pdf = '%s/%s.pdf' % (d['slug'], d['slug'])
        common.DECKS[key] = (base, base.split('-', 1)[1], d['slug'], '%s %d: %s' % (course['word'], n, d['title']))
        lede, slides, titles = parse(os.path.join(HERE, '%s-%d.txt' % (code, n)))
        extra = (set(slides) | set(titles)) - set(range(1, d['pages'] + 1))
        if extra:
            raise SystemExit('%s-%d: no such slides: %s' % (code, n, sorted(extra)))
        ann = {i: {'whole': True} for i in range(1, d['pages'] + 1)}
        for i, t in titles.items():
            ann[i]['title'] = t
        for i, s in slides.items():
            ann[i].update(notes=s['notes'], tips=s['tips'], weight=s['weight'])
        bank.QUESTIONS[key] = {i: [question(q, '%s-%d slide %d' % (code, n, i)) for q in s['q']] for i, s in slides.items() if s['q']}
        setattr(decks, key, type(key, (), {'AUTO_SLIDES': True, 'ANN': ann, 'DECK': {
            'key': key, 'slug': base, 'file': base.split('-', 1)[1], 'title': d['title'], 'chapter': '%s %d' % (course['word'], n),
            'pdf': '%sslides/%s' % (course['url'], pdf), 'lede': lede}}))
        keys.append('decks:' + key)
    sys.modules.update({name: pkg, name + '.common': common, name + '.decks': decks, name + '.questions': bank})
    pkg.common, pkg.decks, pkg.questions = common, decks, bank
    return name, keys
