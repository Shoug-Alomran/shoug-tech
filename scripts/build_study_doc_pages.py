#!/usr/bin/env python3
"""Write docs/data/study-doc-pages.json: study files presented by a page elsewhere.

standalone-progress.js saves "Mark as complete" on a study file opened on its own
under the page that embeds it. It finds that page in the file's own folder or the
one above; this lists the files whose page is somewhere else (CS340 and SE311
quizzes, SE371 resources...), as {file address: page address}.

    python3 scripts/build_study_doc_pages.py          # write
    python3 scripts/build_study_doc_pages.py --check  # fail if out of date

Run it after adding a page that embeds a file from another folder. ETHCS303 (the
paid course) is skipped.
"""
import json
import re
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"
OUT = DOCS / "data" / "study-doc-pages.json"
FRAME = re.compile(r'<iframe\b[^>]*?\ssrc="(/academics/[^"?#]+\.html)[?#"]', re.S)


def main():
    pages = {}
    for index in sorted((DOCS / "academics").rglob("index.html")):
        folder = "/" + index.parent.relative_to(DOCS).as_posix() + "/"
        if "/ethcs303/" in folder:
            continue
        text = index.read_text(encoding="utf-8", errors="replace")
        if re.search(r'class="[^"]*\bdirectory-container\b', text):
            continue
        for doc in FRAME.findall(text):
            home = doc.rsplit("/", 1)[0] + "/"
            near = (home, home.rstrip("/").rsplit("/", 1)[0] + "/")
            if folder not in near and (DOCS / doc[1:]).is_file():
                pages.setdefault(doc, folder)
    new = json.dumps(pages, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
    old = OUT.read_text(encoding="utf-8") if OUT.is_file() else ""
    if "--check" in sys.argv:
        print("up to date" if old == new else "stale: run scripts/build_study_doc_pages.py")
        return int(old != new)
    OUT.write_text(new, encoding="utf-8", newline="\n")
    print(f"{len(pages)} files")
    return 0


if __name__ == "__main__":
    sys.exit(main())
