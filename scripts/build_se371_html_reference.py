#!/usr/bin/env python3
"""Build SE371's "HTML Tags and Symbols" page from scripts/se371_html_reference/.

    python scripts/build_se371_html_reference.py

Writes the page and its site wrapper (copied from the Final Roadmap wrapper).
Previews are rendered in the browser from the code on the page.
"""
import re
from html import escape, unescape
from pathlib import Path

from se371_html_reference.symbols import CODE, ITEMS
from se371_html_reference.tags import SECTIONS, SLIDES

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(__file__).resolve().parent / "se371_html_reference"
COURSE = ROOT / "docs/academics/software-engineering/se371"
NAME = "HTML Tags and Symbols"
DESC = "The HTML tags, input types and symbols from the SE371 slides, each with a short explanation, example code and a live preview. Searchable."

TOKEN = re.compile(r"(<!--.*?-->)|(<!?/?[A-Za-z][\w-]*)((?:[^<>\"]|\"[^\"]*\")*)(>)|(&#?\w+;)", re.S)


def paint(code):
    """Colour the code. Text content stays exactly the same: previews are read from it."""
    out, at = [], 0
    for m in TOKEN.finditer(code):
        out.append(escape(code[at:m.start()], quote=False))
        at = m.end()
        if m[1]:
            out.append(f'<span class="c">{escape(m[1], quote=False)}</span>')
        elif m[5]:
            out.append(f'<span class="s">{escape(m[5], quote=False)}</span>')
        else:
            attrs = re.sub(r'("[^"]*")|([\w-]+)', lambda a: f'<span class="{"s" if a[1] else "a"}">{escape(a[0], quote=False)}</span>', m[3])
            out.append(f'<span class="t">{escape(m[2], quote=False)}</span>{attrs}<span class="t">&gt;</span>')
    return "".join(out) + escape(code[at:], quote=False)


def names_of(row):
    if row["name"] == "h1 – h6":
        return [f"h{n}" for n in range(1, 7)]
    return row["name"].split()


def slug(sec, row):
    return sec + "-" + (re.sub(r"[^a-z0-9]+", "-", row["name"].lower()).strip("-") or re.sub(r"\W+", "-", row["does"].lower()).strip("-"))


def example(row):
    data = "".join(f' data-{k}="{escape(row[k])}"' for k in ("pv", "box") if row.get(k)) + (" data-run" if row.get("run") else "")
    note = f'<p class="note">{escape(row["note"])}</p>' if row.get("note") else ""
    return (f'<div class="code"><pre translate="no"><code>{paint(row["code"])}</code></pre><button class="copy" type="button">Copy</button></div>\n'
            f'<div class="see"><div class="pv"{data}></div><p class="said" aria-live="polite" hidden></p>{note}</div>')


def render_row(sec, row):
    is_tag = sec not in ("syntax", "inputs", "attributes")
    title = " ".join(f"&lt;{n}&gt;" for n in row["name"].split("  ")) if is_tag and row["name"][0] != "<" and "–" not in row["name"] else escape(row["name"])
    kinds = []
    if is_tag:
        kinds += [t for k, t in (("b", "Own line"), ("i", "Inside the line"), ("v", "No closing tag"), ("h", "Not shown on the page")) if k in row["kind"]]
    kinds.append('<a class="ch" target="_top" href="/academics/software-engineering/se371/slides/{}/">Chapter {}, slide {}</a>')
    chapter, slide = SLIDES[sec][row["name"]]
    folder = next((COURSE / "slides").glob(f"chapter-{chapter:02d}-*")).name
    kinds = " · ".join(kinds).format(folder, chapter, slide)
    find = " ".join((row["name"], row["does"], row["words"]))
    names = " ".join(names_of(row)) + (" " + " ".join(re.findall(r'"([\w-]+)"', row["name"])) if sec == "inputs" else "")
    return (f'<article class="row" id="{slug(sec, row)}" data-name="{escape(names)}" data-find="{escape(find)}" data-more="{escape(row["how"])}">\n<div class="about"><h3 translate="no">{title}</h3>'
            f'<p class="does">{escape(row["does"])}</p><p class="how">{escape(row["how"])}</p><p class="kinds">{kinds}</p></div>\n{example(row)}\n</article>')


def render_symbols():
    cells = ""
    for name, num, word in ITEMS:
        ch = unescape(f"&{name};")
        assert ord(ch) == num, name
        blank = name == "nbsp"
        find = escape(f"{name} {word} #{num} symbol {'' if blank else ch}")
        cells += (f'<button type="button" class="sym" data-name="{name}" data-copy="&amp;{name};" data-find="{find}">'
                  f'<span class="g{" blank" if blank else ""}" translate="no">{"blank" if blank else escape(ch)}</span><code translate="no">&amp;{name};</code>'
                  f'<small translate="no">&amp;#{num};</small><small>{word}</small></button>')
    return f'<div class="sub"><div class="row">{example(dict(code=CODE))}</div><div class="syms">{cells}</div></div>'


def write_page(slug, name, desc, lang, rest, hint, lead, nothing, tabs, glance, body):
    """Write the page and its site wrapper. Shared with build_se371_css_reference.py."""
    out = COURSE / "extra-resources" / slug
    url = f"/academics/software-engineering/se371/extra-resources/{slug}/"
    full = f"https://shoug-tech.com{url}"
    html = f"""<!doctype html>
<html lang="en" data-sg-styled>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>SE371 | {name}</title>
<meta name="description" content="{desc}" />
<link rel="canonical" href="{full}" />
<link rel="icon" type="image/png" sizes="256x256" href="/assets/shoug-favicon-v4.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/assets/shoug-apple-touch-icon-v4.png" />
<meta property="og:title" content="SE371 | {name}" />
<meta property="og:description" content="{desc}" />
<meta property="og:url" content="{full}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://shoug-tech.com/assets/og-banner.png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet" />
<script src="/javascripts/html-theme-sync.js"></script>
<style>
{(SRC / "page.css").read_text(encoding="utf-8")}</style>
</head>
<body>
<header class="bar">
<div class="wrap bar-row"><a class="brand" href="#top">{lang} <span>{rest}</span></a>
<div class="find"><input id="q" type="search" placeholder="{hint}" aria-label="Search {rest}" autocomplete="off" spellcheck="false" /></div>
<button class="btn" type="button" onclick="toggleTheme()"><span data-theme-label>Dark</span></button></div>
<nav class="wrap tabs" aria-label="Sections">{tabs}</nav>
</header>
<main class="wrap" id="top">
<h1>{lang} {rest}</h1>
<p class="lead">{lead}</p>
<div class="glance">{glance}</div>
{body}
<p class="empty" hidden>{nothing}</p>
<footer class="end">Covers the {lang} in the SE371 slides. Shoug Alomran.</footer>
</main>
<div class="toast" role="status"></div>
<script>
{(SRC / "page.js").read_text(encoding="utf-8")}</script>
</body>
</html>
"""
    out.mkdir(exist_ok=True)
    (out / f"{slug}.html").write_text(html, encoding="utf-8", newline="\n")

    w = (COURSE / "extra-resources/final-roadmap/index.html").read_text(encoding="utf-8")
    w = w.replace("ROADMAP // STUDY MATERIAL", "CHEAT SHEET // STUDY MATERIAL").replace("final-roadmap", slug).replace("Final Roadmap", name)
    w = re.sub(r'(<meta\s+(?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*', lambda m: m[1] + desc, w)
    w = re.sub(r'("description":\s*")[^"]*', lambda m: m[1] + desc, w)
    w = re.sub(r'(class="btn btn-secondary"\s+href=")[^"]*', r"\1/academics/software-engineering/se371/extra-resources/cheat-sheet-for-html/", w)
    left = re.findall(r".{0,60}[Rr]oadmap.{0,40}", w)
    if left:
        print("check wrapper:", left)
    (out / "index.html").write_text(w, encoding="utf-8", newline="\n")
    return len(html) // 1024


def build():
    for sid, _, _, rows in SECTIONS:
        assert {r["name"] for r in rows} == set(SLIDES[sid]), f"{sid}: rows and SLIDES differ"
    ids = [slug(s[0], r) for s in SECTIONS for r in s[3]]
    assert len(ids) == len(set(ids)), "duplicate row ids"
    glance, body = [], []
    for sid, title, intro, rows in SECTIONS:
        chips = "".join(f'<a href="#{slug(sid, r)}">{escape(re.sub("  +", " ", r["name"]).replace("type=", "").replace(chr(34), "") if sid == "inputs" else re.sub("  +", " ", r["name"]))}</a>' for r in rows)
        glance.append(f'<div><b>{title}</b><p translate="no">{chips}</p></div>')
        body.append(f'<section id="{sid}" data-s>\n<h2>{title}</h2>\n{f"<p class=intro>{escape(intro)}</p>" if intro else ""}\n' + "\n".join(render_row(sid, r) for r in rows) + "\n</section>")
    glance.append('<div><b>Symbols</b><p translate="no">' + "".join(f'<a href="#symbols">&amp;{n};</a>' for n, _, _ in ITEMS) + "</p></div>")
    tabs = "".join(f'<a href="#{s[0]}">{s[1]}</a>' for s in SECTIONS) + '<a href="#symbols">Symbols</a>'
    body.append(f"""<section id="symbols" data-s>
<h2>Symbols</h2>
<p class="intro">Type the name or the number and the browser shows the character. Click one to copy its code. Chapter 2, slide 28.</p>
{render_symbols()}
</section>""")
    size = write_page("html-tags-and-symbols", NAME, DESC, "HTML", "tags and symbols", "Search: table, bold, &amp;copy;",
                      "Each row shows what a tag does, the code, and what the browser makes of it. The previews are live, so you can click and type in them. Everything here is in the SE371 slides, and each row says which slide.",
                      'Nothing found. Try the tag\'s name or what it does, such as "list" or "bold".', tabs, "".join(glance), "\n".join(body))
    print(f"{len(ids)} rows, {len(ITEMS)} symbols, {size} KB")


if __name__ == "__main__":
    build()
