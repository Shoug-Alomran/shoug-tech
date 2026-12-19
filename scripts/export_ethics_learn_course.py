#!/usr/bin/env python3
"""Write docs/admin/instructors/ethics-course.json for the admin page's
"Import Ethics lessons" button: the chapters and the lessons whose video has
been copied (scripts/copy_ethics_learn_videos.py), with only the fields the
Firestore rules allow on teachCourses/ethics/{chapters,lessons}."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = json.loads((ROOT / "scripts/ethics-learn-course.json").read_text(encoding="utf8"))
chapters = [{k: c[k] for k in ("id", "title", "order", "kind")} for c in src["chapters"]]
lessons = []
for l in src["lessons"]:
    if not l.get("video"):
        continue
    if len(l.get("thumb", "")) > 90000:
        raise SystemExit(l["id"] + ": thumbnail is over the 90000-character rule limit")
    lessons.append({k: l[k] for k in ("id", "chapterId", "title", "order", "description", "video", "thumb") if k in l})
out = ROOT / "docs/admin/instructors/ethics-course.json"
out.write_text(json.dumps({"course": "ethics", "chapters": chapters, "lessons": lessons}, ensure_ascii=False, separators=(",", ":")), encoding="utf8")
print(f"{len(chapters)} chapters, {len(lessons)} of {len(src['lessons'])} lessons with video -> {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")
