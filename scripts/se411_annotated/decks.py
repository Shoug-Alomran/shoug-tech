"""The seven SE411 annotated decks: overview text here, slide notes in explain/dN.txt.

explain/dN.txt, one block per slide:
    @12 Optional title        (the slide's own title is used when this is left out)
    E: plain explanation   X: example   !: trap   *: memory trick
    Q: question, then "= right option | why" and three "- wrong option" lines
"""
import random
import sys
import types
from pathlib import Path

from .common import DECKS, FOOTER

SRC = Path(__file__).parent / 'explain'
SITE = '/academics/software-engineering/se411/slides/'
KIND = {'E': 'explain', 'X': 'example', '!': 'trap', '*': 'trick'}

OVERVIEW = {
    'd1': {
        'summary': 'Construction is where software actually gets made. This chapter explains why simple code matters more than '
                   'clever code, how a machine reads your code, and the two tools that keep a project safe: **Git** and **JUnit**.',
        'ideas': [('Construction never gets skipped', 'Coding, verifying, debugging and integration take 50 to 80% of a project.'),
                  ('Complexity is the enemy', 'Short methods, good names and no duplication keep a program changeable.'),
                  ('Git keeps every version', 'add, commit and push move work from your files to the team.'),
                  ('Test the boundary', 'Whoever wrote the code, you or an AI, try the limit value first.')],
        'sections': [('Slides 2–8', 'What software construction is'), ('Slides 9–22', 'Managing complexity: simple, readable code'),
                     ('Slides 23–27', 'Parsers, compilers and interpreters'), ('Slides 28–50', 'Version control with Git'),
                     ('Slides 51–64', 'JUnit, TDD and checking AI code')],
        'exam': 'The most tested chapter in multiple choice. Expect the four activities, the 50 to 80% figure, Git commands in order, '
                'and what `@Test` methods report.'},
    'd2': {
        'summary': 'Two features that let you write code once and use it for many types or behaviours. A **lambda** is a method you can '
                   'pass around. A **generic** class leaves the type open until you use it.',
        'ideas': [('A lambda fills one method', 'It works with any interface that has exactly one abstract method.'),
                  ('Generics move errors to compile time', 'The wrong type is refused before the program runs.'),
                  ('A list of Integers is not a list of Objects', 'Use wildcards: `?` or `? extends Type`.'),
                  ('Program to the interface', 'Declare `List`, create `ArrayList`.')],
        'sections': [('Slides 4–11', 'Lambda expressions'), ('Slides 12–20', 'Generic classes and methods'),
                     ('Slides 21–23', 'Subclassing and wildcards'), ('Slides 25–44', 'The Java Collections Framework'),
                     ('Slides 45–62', 'From duplicated code to one generic version'), ('Slides 63–68', 'Exercise: a generic Bag'),
                     ('Slides 69–77', 'Wildcards in use and exercises'), ('Slides 78–79', 'Lambdas as arguments and return values')],
        'exam': 'Expect to complete a lambda, write a small generic class with two type parameters, and say why a line with '
                '`List<Object>` or `List<int>` does not compile.'},
    'd3': {
        'summary': 'Three habits of reliable projects: let **Maven** fetch your libraries, handle failures with **exceptions**, and leave a '
                   'trail with **logging**. Assertions sit in between, as checks on your own logic.',
        'ideas': [('One file describes the build', 'pom.xml lists the dependencies, and phases run in a fixed order.'),
                  ('Checked or unchecked', 'Under RuntimeException or Error is unchecked. Everything else must be caught or declared.'),
                  ('finally always runs', 'With or without an exception, even when the catch rethrows.'),
                  ('Exceptions or assertions', 'Problems from outside need exceptions. Your own logic errors need assertions.')],
        'sections': [('Slides 5–26', 'Dependency management with Maven'), ('Slides 27–43', 'What exceptions are, checked and unchecked'),
                     ('Slides 44–60', 'throw, throws, try and catch'), ('Slides 61–72', 'Tracing finally'),
                     ('Slides 73–82', 'Custom exceptions and best practices'), ('Slides 83–93', 'Assertions'),
                     ('Slides 94–104', 'Logging')],
        'exam': 'Written questions ask for a custom checked exception with a method that throws it and a caller that catches and logs it. '
                'Multiple choice covers Maven phases, checked types, `finally` and log levels.'},
    'd4': {
        'summary': 'The longest chapter, and the base of every design question. It moves from classes and inheritance to '
                   '**abstract classes**, **interfaces**, immutable objects and copying.',
        'ideas': [('Is-a or can-do', 'A strong is-a needs a class. A shared ability needs an interface.'),
                  ('The object decides', 'Overridden methods are chosen at run time from the real object.'),
                  ('Prefer has-a when things change', 'Swapping a CompensationModel is easier than changing a class.'),
                  ('No setters is not enough', 'Copy mutable objects on the way in and on the way out.')],
        'sections': [('Slides 4–12', 'Encapsulation and class relationships'), ('Slides 13–33', 'Inheritance, super and constructor chaining'),
                     ('Slides 34–38', 'Designing a class'), ('Slides 39–55', 'Overriding, overloading and dynamic binding'),
                     ('Slides 56–98', 'Abstract classes, the payroll system and final'), ('Slides 99–131', 'Interfaces and the Payable example'),
                     ('Slides 132–144', 'Private constructors and factory methods'), ('Slides 145–163', 'Composition with interfaces'),
                     ('Slides 164–169', 'Review: designing a class'), ('Slides 170–176', 'Immutable objects'),
                     ('Slides 177–191', 'Comparable and Cloneable')],
        'exam': 'Every midterm and final has a design question here: draw or write the classes for a scenario, justify an interface or an '
                'abstract class, trace output, or write a deep `clone()`.'},
    'd5': {
        'summary': 'How one program does several things at once, and what goes wrong when threads share data. The chapter goes from '
                   'creating threads to **locks**, **deadlock** and the Fork/Join framework.',
        'ideas': [('start() makes a thread', 'Calling run() is an ordinary method call.'),
                  ('Threads share the heap', 'That makes them fast, and it makes races possible.'),
                  ('Lock the critical region', 'synchronized or a ReentrantLock released in finally.'),
                  ('Same lock order, no deadlock', 'A global order removes circular wait.')],
        'sections': [('Slides 4–10', 'Threads and processes'), ('Slides 11–18', 'Creating tasks and threads'),
                     ('Slides 19–35', 'Thread methods and states'), ('Slides 36–39', 'Thread pools'),
                     ('Slides 40–54', 'Race conditions and synchronized'), ('Slides 55–62', 'Explicit locks and conditions'),
                     ('Slides 63–66', 'Deadlock'), ('Slides 67–70', 'Synchronized collections'), ('Slides 71–78', 'Fork/Join')],
        'exam': 'Expect `join`, `sleep`, `yield` and `interrupt` in multiple choice, and a written question where you find a deadlock or a '
                'race in code and fix it.'},
    'd6': {
        'summary': 'How to design a **REST API** and build it with Spring Boot. First the contract and the rules, then the controller, '
                   'the repository and each HTTP method.',
        'ideas': [('Nouns in the path, verbs in the method', 'GET /products/52, not /getProduct/52.'),
                  ('Four codes for four operations', 'POST 201, GET 200, PUT 204, DELETE 204.'),
                  ('Idempotent means safe to repeat', 'GET, PUT and DELETE are. POST is not.'),
                  ('Spring hands you the objects', 'Inversion of Control: declare what you need in the constructor.')],
        'sections': [('Slides 3–9', 'Spring, Spring Boot and Inversion of Control'), ('Slides 10–20', 'API contracts, JSON and REST'),
                     ('Slides 21–35', 'REST principles and best practices'), ('Slides 36–49', 'Controllers and handlers'),
                     ('Slides 50–60', 'Records, repositories and databases'), ('Slides 61–76', 'POST and pagination'),
                     ('Slides 77–87', 'PUT and DELETE'), ('Slides 88–95', 'Moving to MySQL')],
        'exam': 'Every final gives a scenario and asks for an endpoint table (method, URI, status codes) and a controller method. '
                'Practise writing GET by id with 404 and POST with 201 and a Location.'},
    'd7': {
        'summary': 'Who are you, and what may you do? This chapter covers the attacks a web API faces, what Spring Security does by '
                   'default, and how to replace sessions with **JSON Web Tokens**.',
        'ideas': [('401 is not 403', '401: we do not know you. 403: we know you, and no.'),
                  ('CSRF rides on cookies', 'The browser sends them by itself, so the server also asks for a token.'),
                  ('Secure by default', 'One dependency locks every endpoint, even those that do not exist.'),
                  ('A JWT is signed, not encrypted', 'Anyone can read it. Nobody can change it.')],
        'sections': [('Slides 2–8', 'Authentication, sessions and authorization'), ('Slides 9–13', 'Same Origin Policy and CORS'),
                     ('Slides 14–16', 'CSRF and XSS'), ('Slides 17–39', "Spring Security's secure defaults"),
                     ('Slides 40–70', 'Configuring Spring Security'), ('Slides 71–91', 'JSON Web Tokens')],
        'exam': 'Expect 401 against 403, what SOP blocks, the default user and password, and a written comparison of CSRF and XSS.'},
}


def parse(path):
    slides, cur = {}, None
    for no, line in enumerate(path.read_text(encoding='utf-8').splitlines(), 1):
        line = line.rstrip()
        if not line:
            continue
        key, rest = line[0], line[2:].strip()
        if key == '@':
            n, _, title = line[1:].partition(' ')
            n = int(n)
            assert n not in slides, (path.name, n)
            cur = slides[n] = {'title': title.strip(), 'notes': [], 'q': None}
        elif line[1:3] == ': ' and key in KIND:
            cur['notes'].append((KIND[key], rest))
        elif line.startswith('Q: '):
            assert cur['q'] is None, (path.name, no)
            cur['q'] = {'q': rest, 'wrongs': []}
        elif line.startswith('= '):
            cur['q']['right'], cur['q']['why'] = [p.strip() for p in rest.rsplit(' | ', 1)]
        elif line.startswith('- '):
            cur['q']['wrongs'].append(rest)
        else:
            raise SystemExit('%s:%d: %s' % (path.name, no, line))
    return slides


def place_answers(deck, slides):
    """Spread the right answers evenly over A-D, in an order that is stable between runs."""
    rng, bag = random.Random('se411-' + deck), []
    for n in sorted(slides):
        q = slides[n]['q']
        if not q:
            continue
        assert len(q['wrongs']) == 3 and len({o.lower() for o in q['wrongs'] + [q['right']]}) == 4, (deck, n)
        if not bag:
            bag = [0, 1, 2, 3]
            rng.shuffle(bag)
        q['a'] = bag.pop()
        q['opts'] = q['wrongs'][:q['a']] + [q['right']] + q['wrongs'][q['a']:]


def slides_of(deck):
    slides = parse(SRC / (deck + '.txt'))
    place_answers(deck, slides)
    return slides


def page(deck):
    slides, out = slides_of(deck), {}
    for n, s in slides.items():
        out[n] = {'notes': [{'text': t, 'kind': k} for k, t in s['notes']],
                  'exam': [dict(q=s['q']['q'], opts=s['q']['opts'], a=s['q']['a'], why=s['q']['why'], kind='predict', fixed=True)] if s['q'] else []}
    mod = types.ModuleType('se411_annotated.page_' + deck)
    mod.TITLE, mod.CHAPTER = DECKS[deck][3], 'SE411 · Chapter ' + deck[1:]
    mod.OVERVIEW, mod.SLIDES, mod.FOOTER = OVERVIEW[deck], out, None
    mod.TITLES = {n: s['title'] for n, s in slides.items() if s['title']}
    return mod


for _k, (_slug, _file, _folder, _title) in DECKS.items():
    _m = page(_k)
    _pdf = SITE + _folder + '/'
    _m.FOOTER = FOOTER + ' See the [original deck](%s).' % _pdf
    sys.modules[_m.__name__] = _m
    globals()[_k] = types.SimpleNamespace(DECK={
        'key': _k, 'slug': _slug, 'file': _file, 'title': _title, 'chapter': 'Chapter %s: %s' % (_k[1:], _title), 'pdf': _pdf,
        'lede': OVERVIEW[_k]['summary'], 'page': 'page_' + _k})
