"""Where every SE401 past-paper question belongs: annotated slide(s) and slide-breakdown section(s).

The questions themselves live in scripts/build_se401_past_papers.py. PLACES follows each paper's own order:
one row per item, (label, deck, slide, breakdown sections). A breakdown section is "folder number#section id".
OWN lists items we wrote to fill a gap in a paper; they are never shown as past-exam questions.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import build_se401_past_papers as P  # noqa: E402

PAPERS = {  # key -> (builder, exams folder, short label)
    'f242': (P.final242, '14-final-242', 'Final 242'),
    'fmcq': (P.past_mcq, '15-past-exam-mcq-and-fill-in', 'Final (MCQ and fill-in)'),
    'f252': (P.final252, '16-final-252', 'Final 252'),
}
OWN = {('f252', 3, 0), ('f252', 3, 1)}

PLACES = {
    'f242': [
        [('Q1.1', 'd02', 29, '11#acceptance'), ('Q1.2', 'd02', 7, '11#models'), ('Q1.3', 'd08', 32, '13#coverage'),
         ('Q1.4', 'd11', 4, '06#what-is'), ('Q1.5', 'd07', 49, '02#equivalence 09#partition'), ('Q1.6', 'd08', 42, '13#cyclomatic'),
         ('Q1.7', 'd08', 9, '13#static'), ('Q1.8', 'd08', 59, '13#techniques'), ('Q1.9', 'd01', 23, '07#defect-cost'),
         ('Q1.10', 'd08', 13, '13#static'), ('Q1.11', 'd10', 22, '12#assertions'), ('Q1.12', 'd12', 31, '10#calculated'),
         ('Q1.13', 'd07', 60, '02#boundary 09#boundary'), ('Q1.14', 'd11', 13, '06#selection')],
        [('Q2.1', 'd12', 14, '10#calculated'), ('Q2.2', 'd02', 22, '11#integration'), ('Q2.3', 'd05', 30, '08#oracles'),
         ('Q2.4', 'd12', 17, '10#calculated'), ('Q2.5', 'd08', 21, '13#static')],
        [('Q3.1', 'd08', 58, '13#techniques'), ('Q3.2', 'd08', 57, '13#techniques'), ('Q3.3', 'd08', 40, '13#cyclomatic')],
        [('Q4.A', 'd07', 75, '02#decision-tables 09#decision'), ('Q4.B', 'd07', 45, '02#equivalence 09#partition'),
         ('Q4.C', 'd07', 63, '02#boundary 09#boundary')],
        [('Q5.1', 'd12', 33, '10#calculated'), ('Q5.2', 'd12', 33, '10#calculated'), ('Q5.3', 'd12', 63, '10#performance')],
    ],
    'fmcq': [
        [('Q1', 'd01', 17, '04#why'), ('Q2', 'd01', 17, '04#why'), ('Q3', 'd02', 30, '11#acceptance'),
         ('Q4', 'd03', 24, '07#reliability'), ('Q5', 'd03', 34, '07#reliability'), ('Q6', 'd01', 44, '04#terms'),
         ('Q7', 'd02', 4, '11#vv'), ('Q8', 'd01', 53, '04#concepts'), ('Q9', 'd08', 46, '13#cyclomatic'),
         ('Q10', 'd02', 12, '11#levels'), ('Q11', 'd02', 13, '11#component'), ('Q12', 'd08', 11, '13#static'),
         ('Q13', 'd08', 15, '13#static'), ('Q14', 'd08', 16, '13#static'), ('Q15', 'd01', 28, '04#what'),
         ('Q16', 'd02', 9, '11#lifecycle'), ('Q17', 'd02', 9, '11#lifecycle'), ('Q18', 'd06', 19, '02#categories'),
         ('Q19', 'd08', 21, '13#static'), ('Q20', 'd01', 91, '04#principles')],
        [('Q21', 'd08', 9, '13#static'), ('Q22', 'd01', 60, '04#levels'), ('Q23', 'd02', 18, '11#integration'),
         ('Q24', 'd02', 15, '11#component'), ('Q25', 'd02', 15, '11#component'), ('Q26', 'd02', 23, '11#system'),
         ('Q27', 'd02', 28, '11#acceptance'), ('Q28', 'd05', 35, '08#execution'), ('Q29', 'd07', 100, '02#general-testing'),
         ('Q30', 'd09', 3, '03#what')],
    ],
    'f252': [
        [('Q I.1', 'd13', 31, '01#automation'), ('Q I.2', 'd08', 67, '13#techniques'), ('Q I.3', 'd13', 47, '01#mobile-testing'),
         ('Q I.4', 'd01', 67, '04#principles'), ('Q I.5', 'd04', 8, '05#assurance'), ('Q I.6', 'd01', 24, '04#why'),
         ('Q I.7', 'd01', 73, '04#principles'), ('Q I.8', 'd01', 85, '04#psychology'), ('Q I.9', 'd01', 90, '04#limits'),
         ('Q I.10', 'd01', 34, '04#what')],
        [('Q II.A', 'd01', 71, '04#principles'), ('Q II.B', 'd02', 30, '11#acceptance'), ('Q II.C', 'd08', 6, '13#taxonomy'),
         ('Q II.D', 'd06', 8, '02#process'), ('Q II.E', 'd03', 62, '07#vv'), ('Q II.F', 'd12', 87, '10#qa-vs-qc'),
         ('Q II.G', 'd03', 65, '07#lifecycle')],
        [('Q III.A1', 'd05', 5, '08#anatomy'), ('Q III.A2', 'd06', 6, '02#process'), ('Q III.A3', 'd07', 42, '02#equivalence 09#partition'),
         ('Q III.A4', 'd05', 6, '08#anatomy'), ('Q III.A5', 'd07', 59, '02#boundary 09#boundary'), ('Q III.A6', 'd08', 38, '13#cyclomatic'),
         ('Q III.B1', 'd06', 7, '02#process'), ('Q III.B2', 'd08', 46, '13#cyclomatic')],
        [None, None],
        [('Q V.1', 'd12', 15, '10#calculated'), ('Q V.2', 'd12', 15, '10#calculated'), ('Q V.3', 'd12', 26, '10#calculated'),
         ('Q V.4', 'd12', 26, '10#calculated'), ('Q V.5', 'd12', 24, '10#calculated'), ('Q V.6', 'd12', 24, '10#calculated'),
         ('Q V.7', 'd12', 21, '10#calculated')],
    ],
}

# The sentence around each blank of the fill-in paper (its scenario, cut to what the blank needs).
BLANKS = {
    '21': 'Before executing any code, the team will conduct a review session to check for syntax and logical errors without running the program. This activity is part of ______.',
    '22': 'The developers begin testing individual modules such as user login, transaction validation, and balance calculation separately to ensure that each works correctly on its own. This step is known as ______.',
    '23': 'Once those modules pass, the team connects the login module with the transaction system to verify how they interact together, a process called ______.',
    '24': 'Because the notification service isn’t finished yet, the testers decide to simulate its behavior using a ______.',
    '25': 'They also develop a ______ to trigger and validate the functions of the modules under test.',
    '26': 'The QA team conducts full end-to-end verification of the entire payment system to ensure it meets functional and performance expectations, which is referred to as ______.',
    '27': 'They then invite selected customers to test the system in a real-world environment and confirm it meets all business needs, which falls under ______.',
    '28': 'Before each built deployment, the team runs a few quick tests to confirm that core features like login and payment still work; this is called ______.',
    '29': 'They simulate heavy transaction traffic to check how the system behaves under pressure, this is ______.',
    '30': 'To ensure that every line of code has been properly examined during testing, they analyze their ______ report.',
}

# Code or data a question can't be read without: (paper, part) -> html.
CONTEXT = {
    ('f242', 2): '<pre><code>%s</code></pre>' % P.e(P.CODE),
    ('f252', 2): '<pre><code>%s</code></pre>' % P.e(P.TICKET),
}
CONTEXT[('f242', 4)] = (
    '<p>Test cases executed 150 · passed 100 · failed 50 · defects reported during testing 50 (critical 20) · defects fixed before '
    'release 40 · requirements validated 50 of 200 · total executed tests 300 · hours spent fixing defects 10 · defects found '
    'post-release by customers 150.</p>')
CONTEXT[('f252', 4)] = (
    '<p>A university has developed an Online Exam System. Total test cases designed = 750 · executed = 600 · passed = 450 · failed = 120 · '
    'defects found during testing = 160 · defects fixed = 128.</p>')
NO_CONTEXT = {('f242', 4, 2)}  # the performance-data question doesn't use the table


def questions():
    """Yield one dict per real past question, in paper order."""
    for key, (build, folder, label) in PAPERS.items():
        parts = P.esc_models(build())
        assert len(parts) == len(PLACES[key]), key
        for pi, (part, rows) in enumerate(zip(parts, PLACES[key])):
            assert len(part['items']) == len(rows), (key, pi)
            for ii, (it, row) in enumerate(zip(part['items'], rows)):
                if row is None:
                    assert (key, pi, ii) in OWN
                    continue
                num, deck, slide, spots = row
                ctx = '' if (key, pi, ii) in NO_CONTEXT else CONTEXT.get((key, pi), '')
                if (key, pi, ii) == ('f242', 3, 0):
                    ctx = part['intro'].replace('<h4>A. Room Booking System</h4>', '')
                q = it['q']
                if key == 'fmcq' and pi == 1:
                    q = BLANKS[it['n']]
                yield {'paper': key, 'part': pi, 'item': ii, 'folder': folder, 'label': label, 'num': num, 'deck': deck,
                       'slide': slide, 'spots': spots.split(), 'it': it, 'q': q, 'ctx': ctx}


def answer_html(it):
    """The answer for a question that isn't a pick: html."""
    if it['type'] == 'picks':
        if len(it['rows']) == 1:
            ans = it['opts'][it['rows'][0]['a']]
            ans = ans.split('. ', 1)[1] if ans[1:3] == '. ' else ans
            return '<p><strong>%s</strong>. %s</p>' % (P.e(ans), P.e(it['why']))
        return '<p>%s</p><ul>%s</ul>' % (P.e(it['why']), ''.join(
            '<li>%s → <strong>%s</strong></li>' % (P.e(r['label']), P.e(it['opts'][r['a']])) for r in it['rows']))
    model = it['model'].replace("<div class='tbl-scroll'>", '').replace('</div>', '').replace("<table class='grid-tbl'>", '<table>')
    head = ''
    if it['type'] == 'num':
        head = '<p>%s</p>' % ' · '.join('%s: <strong>%g</strong>%s' % (
            P.e(f['label']), f['a'], ' ' + P.e(f['unit']) if f.get('unit') else '') for f in it['fields'])
    # A table can't sit inside a paragraph.
    if '<table>' in model:
        a, rest = model.split('<table>', 1)
        t, b = rest.split('</table>', 1)
        return '%s<p>%s</p><table>%s</table><p>%s</p>' % (head, a, t, b)
    return '%s<p>%s</p>' % (head, model)
