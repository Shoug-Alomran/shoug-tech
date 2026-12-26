"""Where the six papers added in December 2026 (scripts/cys403_study/past_exams_more.py) sit in the
CYS403 annotated slides. Spliced into the live decks by scripts/add_cys403_past_to_annotated.py.

A question is (paper, section, index) into that module. Card kinds:
  ('q', [ref, ...])           one question; extra refs are the same question on another paper (linked in the tag)
  ('group', [ref, ...])       several parts of one calculation, shown as one written card
  ('match', ref)              a whole matching question, as one written card
  ('row', [(paper, i, row), ...])  one row of a matching question ("which method fits ..."), same row on other papers
"""

# paper key -> (variable in past_exams_more, exams folder, label)
PAPERS = {
    'Q1': ('PAST_QUIZ_1_B', '12-past-term-unknown-quiz-1', 'Quiz 1'),
    'Q2B': ('PAST_QUIZ_2_B', '13-past-term-unknown-quiz-2-paper-b', 'Quiz 2 (Paper B)'),
    'A21': ('PAST_MAJOR_2021_A', '14-past-major-2021-paper-a', 'Major 2021 · Paper A'),
    'B21': ('PAST_MAJOR_2021_B', '15-past-major-2021-paper-b', 'Major 2021 · Paper B'),
    'M22': ('PAST_MAJOR_2022', '16-past-major-2022', 'Major 2022'),
    'O22': ('PAST_MAJOR_OCT_2022', '17-past-major-october-2022', 'Major · Oct 2022'),
    'T242': ('PAST_MAJOR_242', '18-past-major-term-242', 'Major · Term 242'),
    'F212': ('PAST_FINAL_212', '19-past-final-term-212', 'Final · Term 212'),
}

PLACES = {
    'd01': {
        4: [('q', [('Q1', 'mcq', 0)])],
        10: [('q', [('Q1', 'mcq', 2)])],
        12: [('q', [('Q1', 'mcq', 3)]), ('q', [('Q1', 'mcq', 7)]), ('q', [('Q1', 'mcq', 8)])],
        16: [('q', [('Q1', 'mcq', 4)])],
        19: [('q', [('B21', 'mcq', 8), ('M22', 'mcq', 7)])],
        22: [('q', [('B21', 'short', 0)]), ('q', [('B21', 'tf', 4)])],
        23: [('q', [('B21', 'tf', 0)])],
        30: [('q', [('Q1', 'mcq', 5)]), ('q', [('B21', 'mcq', 7)]), ('q', [('O22', 'mcq', 2)]), ('q', [('Q1', 'mcq', 9)])],
        31: [('q', [('Q1', 'mcq', 1)]), ('q', [('A21', 'mcq', 7)])],
        32: [('q', [('Q1', 'mcq', 6)])],
    },
    'd02': {
        11: [('q', [('O22', 'mcq', 0)])],
        16: [('q', [('M22', 'mcq', 0)]), ('q', [('A21', 'mcq', 1)])],
        18: [('q', [('O22', 'mcq', 3)])],
        21: [('q', [('A21', 'mcq', 5)])],
        22: [('q', [('M22', 'mcq', 1)])],
        27: [('q', [('A21', 'mcq', 9)])],
        31: [('q', [('A21', 'mcq', 0)]), ('q', [('A21', 'mcq', 8)])],
        32: [('q', [('O22', 'mcq', 6)])],
        34: [('match', ('O22', 'match', 1))],
        39: [('q', [('O22', 'mcq', 8)])],
        40: [('q', [('A21', 'mcq', 3)]), ('q', [('A21', 'mcq', 6)]), ('q', [('O22', 'mcq', 1)]),
             ('q', [('B21', 'mcq', 9), ('M22', 'mcq', 8)])],
        42: [('q', [('B21', 'tf', 1)]), ('q', [('O22', 'mcq', 9)])],
        45: [('q', [('Q2B', 'mcq', 0)]), ('q', [('Q2B', 'tf', 0)]), ('q', [('Q2B', 'tf', 1)])],
    },
    'd03': {
        10: [('q', [('B21', 'tf', 2)]), ('q', [('B21', 'tf', 3)]), ('match', ('M22', 'match', 0))],
        11: [('q', [('O22', 'short', 0)])],
        12: [('q', [('B21', 'mcq', 3), ('M22', 'mcq', 5)])],
        16: [('q', [('B21', 'mcq', 6), ('M22', 'mcq', 4)])],
        30: [('row', [('B21', 0, 2), ('M22', 1, 0)]), ('q', [('O22', 'short', 2)])],
        39: [('row', [('B21', 0, 4), ('M22', 1, 1)])],
        45: [('row', [('B21', 0, 3)])],
        46: [('row', [('B21', 0, 0), ('M22', 1, 2)])],
        47: [('row', [('B21', 0, 1), ('M22', 1, 3)])],
    },
    'd04': {
        5: [('q', [('M22', 'mcq', 3)]), ('q', [('O22', 'short', 3)])],
        18: [('q', [('B21', 'mcq', 2)]), ('q', [('A21', 'mcq', 4)]), ('q', [('B21', 'mcq', 4), ('M22', 'mcq', 6)]),
             ('q', [('B21', 'mcq', 5)]), ('q', [('O22', 'mcq', 5)]), ('q', [('B21', 'short', 2)]),
             ('match', ('O22', 'match', 0))],
        20: [('q', [('B21', 'short', 1)])],
    },
    'd05': {
        8: [('q', [('O22', 'mcq', 4)])],
        9: [('q', [('O22', 'mcq', 7)])],
        17: [('q', [('B21', 'mcq', 0)]),
             ('group', [('B21', 'calc', 1), ('B21', 'calc', 2), ('B21', 'calc', 3), ('B21', 'calc', 4), ('B21', 'calc', 5)])],
        18: [('group', [('M22', 'calc', 1), ('M22', 'calc', 2), ('M22', 'calc', 3), ('M22', 'calc', 4)]),
             ('group', [('O22', 'calc', 3), ('O22', 'calc', 4), ('O22', 'calc', 5), ('O22', 'calc', 6)])],
        27: [('group', [('O22', 'calc', 0), ('O22', 'calc', 1), ('O22', 'calc', 2)])],
        29: [('q', [('B21', 'calc', 0)]), ('q', [('M22', 'calc', 0)])],
    },
    'd06': {
        3: [('q', [('M22', 'short', 2)]), ('q', [('O22', 'short', 4)])],
        9: [('q', [('O22', 'short', 1)])],
        16: [('q', [('M22', 'short', 0)])],
    },
    'd07': {
        6: [('q', [('B21', 'mcq', 1), ('M22', 'mcq', 2)])],
        13: [('q', [('A21', 'mcq', 2)]), ('q', [('Q2B', 'mcq', 1)])],
        17: [('q', [('M22', 'short', 1)])],
        33: [('q', [('Q2B', 'short', 1)])],
        39: [('q', [('Q2B', 'short', 0)])],
    },
    'd10': {
        23: [('q', [('M22', 'mcq', 9)])],
    },
}

# Major Term 242 and Final Term 212 (added later), merged into PLACES below.
MORE = {
    'd01': {
        23: [('q', [('F212', 'mcq', 8)])],
        26: [('q', [('T242', 'mcq', 6)])],
        27: [('q', [('F212', 'short', 10)]), ('q', [('F212', 'short', 11)])],
        31: [('q', [('T242', 'fill', 0)])],
    },
    'd02': {
        11: [('q', [('F212', 'mcq', 5)])],
        16: [('q', [('T242', 'mcq', 4)])],
        19: [('q', [('F212', 'mcq', 7)])],
        21: [('q', [('T242', 'mcq', 0)]), ('q', [('T242', 'fill', 2)])],
        23: [('q', [('F212', 'fill', 2)])],
        26: [('q', [('T242', 'mcq', 2)]), ('q', [('T242', 'mcq', 7)]), ('q', [('F212', 'fill', 1)])],
        29: [('q', [('T242', 'mcq', 5)])],
        34: [('q', [('F212', 'mcq', 2)])],
        40: [('q', [('F212', 'mcq', 12)])],
        42: [('q', [('T242', 'mcq', 8)])],
        45: [('q', [('F212', 'mcq', 1)]), ('q', [('T242', 'short', 1)]), ('q', [('F212', 'short', 0)])],
    },
    'd03': {
        47: [('q', [('T242', 'short', 2)])],
    },
    'd04': {
        7: [('match', ('F212', 'match', 0))],
        18: [('q', [('T242', 'mcq', 9)])],
        20: [('q', [('T242', 'mcq', 1)]), ('q', [('T242', 'short', 3)])],
        28: [('q', [('T242', 'fill', 1)])],
    },
    'd05': {
        18: [('group', [('T242', 'calc', 1), ('T242', 'calc', 2), ('T242', 'calc', 3)]),
             ('group', [('F212', 'calc', 0), ('F212', 'calc', 1), ('F212', 'calc', 2), ('F212', 'calc', 3)])],
        24: [('q', [('F212', 'mcq', 9)])],
        29: [('q', [('T242', 'calc', 0)])],
    },
    'd06': {
        5: [('q', [('F212', 'mcq', 6)])],
        7: [('q', [('T242', 'mcq', 3)]), ('q', [('F212', 'mcq', 11)]), ('q', [('T242', 'short', 0)])],
    },
    'd07': {
        6: [('q', [('F212', 'fill', 3)])],
        17: [('q', [('F212', 'short', 1)])],
    },
    'd08': {
        6: [('q', [('F212', 'short', 7)])],
        10: [('q', [('F212', 'short', 8)])],
    },
    'd09': {
        18: [('q', [('F212', 'fill', 4)])],
    },
    'd11': {
        2: [('q', [('F212', 'short', 6)])],
        5: [('q', [('F212', 'short', 3)])],
        18: [('q', [('F212', 'fill', 0)]), ('q', [('F212', 'tf', 0)]), ('q', [('F212', 'tf', 1)]),
             ('q', [('F212', 'tf', 2)]), ('q', [('F212', 'tf', 3)]), ('q', [('F212', 'short', 9)])],
        20: [('q', [('F212', 'short', 4)])],
    },
    'd12': {
        6: [('q', [('F212', 'mcq', 13)])],
        14: [('q', [('F212', 'mcq', 3)]), ('q', [('F212', 'mcq', 4)])],
        17: [('q', [('F212', 'mcq', 0)])],
    },
    'd14': {
        19: [('q', [('F212', 'short', 2)])],
        35: [('q', [('F212', 'short', 5)])],
        41: [('q', [('F212', 'mcq', 10)])],
    },
}
for _deck, _slides in MORE.items():
    for _n, _specs in _slides.items():
        PLACES.setdefault(_deck, {}).setdefault(_n, []).extend(_specs)
