#!/usr/bin/env python3
"""The concepts in each chapter, for the calendar's readiness step.

Courses with a hand-written analysis list their own topics. Every other course
gets them from scripts/exam_analysis/concepts/<course>.json, which maps a
chapter id to its concept names. Write short names from the chapter's slides.

build_exam_analysis.py and build_baseline_analyses.py add them as they build.
After editing only the concepts, run this: it changes nothing else.

    python3 scripts/build_exam_concepts.py

A student's rating is saved under the concept's id, which comes from its name,
so renaming a concept clears its ratings.
"""
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONCEPTS = ROOT / "scripts" / "exam_analysis" / "concepts"
OUT = ROOT / "docs" / "account" / "calendar" / "exam-analysis"


def concept_id(chapter, name):
    plain = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    return "co:%s/%s" % (chapter, re.sub(r"[^a-z0-9]+", "-", plain.lower()).strip("-"))


def add_concepts(code, chapters):
    """Set each chapter's concepts from the course's file, if it has one."""
    path = CONCEPTS / (code + ".json")
    lists = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    unknown = set(lists) - {c["id"] for c in chapters}
    if unknown:
        raise SystemExit("%s: no such chapter: %s" % (path.name, ", ".join(sorted(unknown))))
    for c in chapters:
        c.pop("concepts", None)
        items = [{"id": concept_id(c["id"], n), "name": n} for n in lists.get(c["id"], [])]
        if len({i["id"] for i in items}) != len(items):
            raise SystemExit("%s: two concepts in %s share an id" % (path.name, c["id"]))
        if items:
            c["concepts"] = items
    return chapters


def main():
    for path in sorted(OUT.glob("*-final.json")):
        text = path.read_bytes().decode("utf-8")
        data = json.loads(text)
        if data["curated"]:
            continue
        code = path.name.replace("-final.json", "")
        add_concepts(code, data["chapters"])
        indent = len(re.match(r"\{\r?\n( *)", text).group(1))
        out = json.dumps(data, ensure_ascii=False, indent=indent) + "\n"
        if "\r\n" in text:
            out = out.replace("\n", "\r\n")
        path.write_bytes(out.encode("utf-8"))
        n = [len(c.get("concepts", [])) for c in data["chapters"]]
        print("%-8s %2d chapters, %3d concepts%s" % (data["course"], len(n), sum(n), ", %d chapters without" % n.count(0) if 0 in n else ""))


if __name__ == "__main__":
    main()
