#!/usr/bin/env python3
"""Chapter hints for the CYS403 past papers in the mock exam bank.

Past-paper questions carry tags like "A1 · Residual risk", which name no chapter, so
build-mock-exam-banks.js can't tell which chapter they test, and the mock exam's weak-spot report
leaves them out. This writes scripts/mock-exam-hints.json:

    {"cys403": {"<exams folder>": {"<question tag>": "Ch N", ...}, ...}}

- papers 12-19: the chapter of the annotated deck each question sits on (cys403_annotated/past_more.py);
- papers 09-11: chosen by hand below.

    PYTHONUTF8=1 .venv/Scripts/python.exe scripts/build_cys403_mock_hints.py
    node scripts/build-mock-exam-banks.js cys403
"""
from __future__ import annotations

import importlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

from cys403_annotated.past_more import PAPERS, PLACES  # noqa: E402
from cys403_study import past_exams_more as M  # noqa: E402

OUT = ROOT / 'scripts/mock-exam-hints.json'

# Papers 09-11 (cys403_study/exams.py): question number -> chapter.
BY_HAND = {
    '09-past-term-222-quiz-1': {'Q1': 4, 'Q2': 1, 'Q3': 4, 'Q4': 1, 'Q5': 4, 'Q6': 1, 'Q7': 1, 'Q8': 1, 'Q9': 2,
                                'Q10': 1},
    '10-past-term-unknown-quiz-2': {'Q1': 4, 'Q2': 2, 'Q3': 2, 'Q4': 2, 'Q5': 3, 'Q6': 1, 'Q7': 1, 'Q8': 1,
                                    'Q9': 2},
    '11-past-term-unknown-major-exam': {'A1': 2, 'A2': 7, 'A3': 2, 'A4': 2, 'A5': 2, 'A6': 3, 'A7': 2, 'A8': 3,
                                        'A9': 2, 'A10': 4, 'B1': 2, 'B2': 4, 'B3': 3, 'B4': 2, 'C1a': 4, 'C1b': 4,
                                        'C2': 3, 'C3a': 2, 'C3b': 6, 'C4a': 5, 'C4b': 5, 'C4c': 5},
}
OLD = {'09-past-term-222-quiz-1': 'past-term-222-quiz-1', '10-past-term-unknown-quiz-2': 'past-term-unknown-quiz-2',
       '11-past-term-unknown-major-exam': 'past-term-unknown-major-exam'}


def label(sec, it):
    return it[1] if sec == 'match' else it[-1]


def main():
    hints = {}
    for deck, slides in PLACES.items():
        ch = 'Ch %d' % int(deck[1:])
        for specs in slides.values():
            for kind, refs in specs:
                if kind == 'match':
                    refs = [refs]
                elif kind == 'row':
                    refs = [(k, 'match', i) for k, i, _ in refs]
                for key, sec, i in refs:
                    var, folder, _ = PAPERS[key]
                    tag = label(sec, getattr(M, var)[sec][i])
                    hints.setdefault(folder, {}).setdefault(tag, ch)
    exams = {e['slug']: e for e in importlib.import_module('cys403_study.exams').EXAMS}
    for folder, chapters in BY_HAND.items():
        quiz = exams[OLD[folder]]['quiz']
        for sec, items in quiz.items():
            if not isinstance(items, list):
                continue
            for it in items:
                tag = label(sec, it)
                hints.setdefault(folder, {})[tag] = 'Ch %d' % chapters[tag.split(' · ')[0]]
    missing = []
    for key, (var, folder, _) in PAPERS.items():
        for sec, items in getattr(M, var).items():
            if isinstance(items, list):
                missing += ['%s %s' % (folder, label(sec, it)) for it in items if label(sec, it) not in hints[folder]]
    data = json.loads(OUT.read_text(encoding='utf-8')) if OUT.exists() else {}
    data['cys403'] = {f: hints[f] for f in sorted(hints)}
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    print('%d papers, %d tags%s' % (len(hints), sum(map(len, hints.values())),
                                    '; no chapter for: ' + ', '.join(missing) if missing else ''))


if __name__ == '__main__':
    main()
