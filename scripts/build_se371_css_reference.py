#!/usr/bin/env python3
"""Build SE371's "CSS Selectors and Properties" page from scripts/se371_css_reference/rows.py.

    python scripts/build_se371_css_reference.py

The look, search and previews are shared with build_se371_html_reference.py.
"""
import re
from html import escape

from build_se371_html_reference import COURSE, paint, write_page
from se371_css_reference.rows import SECTIONS

NAME = "CSS Selectors and Properties"
DESC = "The CSS selectors, properties, flexbox and grid from the SE371 slides, each with a short explanation, example code and a live preview. Searchable."
TOKEN = re.compile(r"(/\*.*?\*/)|(\"[^\"]*\"|'[^']*')|([^\s{};][^{};]*?(?=\s*\{))|(--?[\w-]+|[a-z][\w-]*)(?=\s*:)", re.S)


def paint_css(code):
    """Colour the code without changing its text: previews are read from it."""
    out, at = [], 0
    for m in TOKEN.finditer(code):
        out.append(escape(code[at:m.start()], quote=False))
        at = m.end()
        out.append(f'<span class="{"c" if m[1] else "s" if m[2] else "t" if m[3] else "a"}">{escape(m[0], quote=False)}</span>')
    return "".join(out) + escape(code[at:], quote=False)


def slug(sec, row):
    known = {"{ }": "rule", "/* */": "comment", "&": "nesting", "*": "all", ".name": "class", "#name": "id", "%": "percent", 'style=""': "inline", 'media=""': "media-attribute",
             '[title="x"]': "equals", '[title~="x"]': "word", '[href^="x"]': "starts", '[src*="x"]': "contains", '[href$="x"]': "ends",
             "div p": "descendant", "div > p": "child", "h3 + p": "next-sibling", "h3 ~ p": "later-siblings"}
    return sec + "-" + (known.get(row["name"]) or re.sub(r"[^a-z0-9]+", "-", row["name"].lower()).strip("-"))


def code(kind, label, painted):
    return f'<div class="code {kind}" data-l="{label}"><pre translate="no"><code>{painted}</code></pre><button class="copy" type="button">Copy</button></div>'


def render_row(sec, row):
    chapter, slide = row["at"]
    folder = next((COURSE / "slides").glob(f"chapter-{chapter:02d}-*")).name
    data = "".join(f' data-{k}="{escape(v)}"' for k, v in (("pv", row["pv"]), ("helper", row["helper"]), ("frames", " ".join(map(str, row["frames"])))) if v)
    codes = (code("css", "CSS", paint_css(row["css"])) if row["css"] else "") + (code("htm", "HTML", paint(row["html"])) if row["html"] else "")
    how = f'<p class="how">{escape(row["how"])}</p>' if row["how"] else ""
    note = f'<p class="note">{escape(row["note"])}</p>' if row["note"] else ""
    find = " ".join((row["name"], row["does"], row["words"]))
    return (f'<article class="row" id="{slug(sec, row)}" data-name="{escape(" ".join(row["name"].split()) + (" " + row["name"][0] if row["name"] in (".name", "#name") else ""))}" data-find="{escape(find)}" data-more="{escape(row["how"])}">\n'
            f'<div class="about"><h3 translate="no">{escape(row["name"])}</h3><p class="does">{escape(row["does"])}</p>{how}'
            f'<p class="kinds"><a class="ch" target="_top" href="/academics/software-engineering/se371/slides/{folder}/">Chapter {chapter}, slide {slide}</a></p></div>\n'
            f'<div class="codes">{codes}</div>\n<div class="see"><div class="pv"{data}></div><p class="said" aria-live="polite" hidden></p>{note}</div>\n</article>')


def build():
    ids = [slug(s[0], r) for s in SECTIONS for r in s[3]]
    assert len(ids) == len(set(ids)), [i for i in ids if ids.count(i) > 1]
    glance, body = [], []
    for sid, title, intro, rows in SECTIONS:
        chips = "".join(f'<a href="#{slug(sid, r)}">{escape(" ".join(r["name"].split()))}</a>' for r in rows)
        glance.append(f'<div><b>{title}</b><p translate="no">{chips}</p></div>')
        body.append(f'<section id="{sid}" data-s>\n<h2>{title}</h2>\n{f"<p class=intro>{escape(intro)}</p>" if intro else ""}\n' + "\n".join(render_row(sid, r) for r in rows) + "\n</section>")
    tabs = "".join(f'<a href="#{s[0]}">{s[1]}</a>' for s in SECTIONS)
    size = write_page("css-selectors-and-properties", NAME, DESC, "CSS", "selectors and properties", "Search: center, hover, gap",
                      "Each row shows what it does, the code, and what the browser makes of it. The previews are live, so you can point, click and type in them. Everything here is in the SE371 slides, and each row says which slide.",
                      'Nothing found. Try the property\'s name or what it does, such as "center" or "shadow".', tabs, "".join(glance), "\n".join(body))
    print(f"{len(ids)} rows, {size} KB")


if __name__ == "__main__":
    build()
