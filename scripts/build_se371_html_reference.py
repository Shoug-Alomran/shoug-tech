#!/usr/bin/env python3
"""Build SE371's "HTML Tags and Symbols" page from scripts/se371_html_reference/.

    python scripts/build_se371_html_reference.py

Writes the page and its site wrapper (copied from the Final Roadmap wrapper).
Previews are rendered in the browser from the code on the page.
"""
import re
from html import escape
from pathlib import Path

from se371_html_reference.symbols import groups
from se371_html_reference.tags import OLD, SECTIONS, STANDARD

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(__file__).resolve().parent / "se371_html_reference"
COURSE = ROOT / "docs/academics/software-engineering/se371"
OUT = COURSE / "extra-resources/html-tags-and-symbols"
URL = "/academics/software-engineering/se371/extra-resources/html-tags-and-symbols/"
WORDS_FOR = {"sym-math": "math maths", "sym-greek": "greek", "sym-latin": "accent accented letter", "sym-money": "money currency unit", "sym-space": "space invisible"}
NAME = "HTML Tags and Symbols"
DESC = "Every HTML tag, input type and symbol for SE371, each with a short explanation, example code and a live preview. Searchable."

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


def in_chapter_2():
    """Tags written as code in the Chapter 2 annotated slides or breakdown."""
    text = "".join(p.read_text(encoding="utf-8") for d in ("annotated-slides/02-html-2", "slide-breakdowns/02-html") for p in (COURSE / d).glob("*.html"))
    assert text
    return set(re.findall(r"&lt;/?(!DOCTYPE|[a-z][a-z0-9]*)", text))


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


def render_row(sec, row, ch2):
    is_tag = sec not in ("syntax", "inputs", "attributes")
    title = " ".join(f"&lt;{n}&gt;" for n in row["name"].split("  ")) if is_tag and row["name"][0] != "<" and "–" not in row["name"] else escape(row["name"])
    kinds = []
    if is_tag:
        kinds += [t for k, t in (("b", "Own line"), ("i", "Inside the line"), ("v", "No closing tag"), ("h", "Not shown on the page")) if k in row["kind"]]
        if sec == "tables" and "v" in row["kind"]:
            kinds = ["<col> has no closing tag"]
        if ch2 & {n.lstrip("<") for n in names_of(row)}:
            kinds.append("!")
    kinds = " · ".join('<span class="ch">In Chapter 2</span>' if k == "!" else escape(k) for k in kinds)
    find = " ".join((row["name"], row["does"], row["words"]))
    names = " ".join(names_of(row)) + (" " + " ".join(re.findall(r'"([\w-]+)"', row["name"])) if sec == "inputs" else "")
    return (f'<article class="row" id="{slug(sec, row)}" data-name="{escape(names)}" data-find="{escape(find)}" data-more="{escape(row["how"])}">\n<div class="about"><h3 translate="no">{title}</h3>'
            f'<p class="does">{escape(row["does"])}</p><p class="how">{escape(row["how"])}</p>{f"<p class=kinds>{kinds}</p>" if kinds else ""}</div>\n{example(row)}\n</article>')


def render_symbols():
    out = []
    for g in groups():
        cells = "".join(
            f'<button type="button" class="sym" data-name="{i["name"]}" data-copy="&amp;{i["name"]};" data-find="{escape(i["name"] + " " + i["word"] + " #" + str(i["num"]) + (" arrow " if i["name"].lower().endswith("arr") else " ") + WORDS_FOR.get(g["id"], "") + " " + ("" if i["blank"] else i["ch"]))}">'
            f'<span class="g{" blank" if i["blank"] else ""}" translate="no">{"blank" if i["blank"] else escape(i["ch"])}</span><code translate="no">&amp;{i["name"]};</code>'
            f'<small translate="no">&amp;#{i["num"]};</small><small>{escape(i["word"])}</small></button>' for i in g["items"])
        intro = f'<p class="intro">{escape(g["intro"])}</p>' if g["intro"] else ""
        out.append(f'<div class="sub" id="{g["id"]}"><h3>{g["title"]}</h3>{intro}<div class="row">{example(g)}</div><div class="syms">{cells}</div></div>')
    return "\n".join(out)


def build():
    ch2 = in_chapter_2()
    covered = {n for sec in SECTIONS for r in sec[3] for n in names_of(r)}
    assert not set(STANDARD) - covered, f"missing tags: {set(STANDARD) - covered}"
    ids = [slug(s[0], r) for s in SECTIONS for r in s[3]]
    assert len(ids) == len(set(ids)), "duplicate row ids"
    glance, body = [], []
    for sid, title, intro, rows in SECTIONS:
        chips = "".join(f'<a href="#{slug(sid, r)}">{escape(re.sub("  +", " ", r["name"]).replace("type=", "").replace(chr(34), "") if sid == "inputs" else re.sub("  +", " ", r["name"]))}</a>' for r in rows)
        glance.append(f'<div><b>{title}</b><p translate="no">{chips}</p></div>')
        body.append(f'<section id="{sid}" data-s>\n<h2>{title}</h2>\n{f"<p class=intro>{escape(intro)}</p>" if intro else ""}\n' + "\n".join(render_row(sid, r, ch2) for r in rows) + "\n</section>")
    gs = groups()
    glance.append("<div><b>Symbols</b><p>" + "".join(f'<a href="#{g["id"]}">{g["title"]}</a>' for g in gs) + "</p></div>")
    total = sum(len(g["items"]) for g in gs)
    tabs = "".join(f'<a href="#{s[0]}">{s[1]}</a>' for s in SECTIONS) + '<a href="#symbols">Symbols</a>'
    old = "".join(f'<tr><td translate="no">{escape(", ".join(f"<{x}>" for x in n.split(", ")))}</td><td>{escape(d)}</td><td>{escape(u)}</td></tr>' for n, d, u in OLD)
    full = f"https://shoug-tech.com{URL}"
    html = f"""<!doctype html>
<html lang="en" data-sg-styled>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>SE371 | {NAME}</title>
<meta name="description" content="{DESC}" />
<link rel="canonical" href="{full}" />
<link rel="icon" type="image/png" sizes="256x256" href="/assets/shoug-favicon-v4.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/assets/shoug-apple-touch-icon-v4.png" />
<meta property="og:title" content="SE371 | {NAME}" />
<meta property="og:description" content="{DESC}" />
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
<div class="wrap bar-row"><a class="brand" href="#top">HTML <span>tags and symbols</span></a>
<div class="find"><input id="q" type="search" placeholder="Search: table, bold, &amp;copy;, arrow" aria-label="Search tags and symbols" autocomplete="off" spellcheck="false" /></div>
<button class="btn" type="button" onclick="toggleTheme()"><span data-theme-label>Dark</span></button></div>
<nav class="wrap tabs" aria-label="Sections">{tabs}</nav>
</header>
<main class="wrap" id="top">
<h1>HTML tags and symbols</h1>
<p class="lead">Each row shows what a tag does, the code, and what the browser makes of it. The previews are live, so you can click and type in them. <b>In Chapter 2</b> marks the tags your SE371 HTML slides use.</p>
<div class="glance">{"".join(glance)}</div>
{chr(10).join(body)}
<section id="symbols" data-s>
<h2>Symbols</h2>
<p class="intro">Type the code and the browser shows the character. Click a symbol to copy its code. Names are case-sensitive and end with a semicolon. These are the {total} you are likely to need; for any other character, use its number: &amp;#128512; gives &#128512;.</p>
{render_symbols()}
</section>
<section id="old">
<h2>Old tags to avoid</h2>
<p class="intro">Removed from HTML. You may still see them in old pages.</p>
<table class="old"><thead><tr><th>Tag</th><th>What it did</th><th>Use now</th></tr></thead><tbody>{old}</tbody></table>
</section>
<p class="empty" hidden>Nothing found. Try the tag's name or what it does, such as "list" or "bold".</p>
<footer class="end">Covers every tag in the current HTML standard. Shoug Alomran.</footer>
</main>
<div class="toast" role="status"></div>
<script>
{(SRC / "page.js").read_text(encoding="utf-8")}</script>
</body>
</html>
"""
    OUT.mkdir(exist_ok=True)
    (OUT / "html-tags-and-symbols.html").write_text(html, encoding="utf-8", newline="\n")

    w = (COURSE / "extra-resources/final-roadmap/index.html").read_text(encoding="utf-8")
    w = w.replace("ROADMAP // STUDY MATERIAL", "CHEAT SHEET // STUDY MATERIAL").replace("final-roadmap", "html-tags-and-symbols").replace("Final Roadmap", NAME)
    w = re.sub(r'(<meta\s+(?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*', lambda m: m[1] + DESC, w)
    w = re.sub(r'("description":\s*")[^"]*', lambda m: m[1] + DESC, w)
    w = re.sub(r'(class="btn btn-secondary"\s+href=")[^"]*', r"\1/academics/software-engineering/se371/extra-resources/cheat-sheet-for-html/", w)
    left = re.findall(r".{0,60}[Rr]oadmap.{0,40}", w)
    if left:
        print("check wrapper:", left)
    (OUT / "index.html").write_text(w, encoding="utf-8", newline="\n")
    print(f"{len(ids)} rows, {total} symbols, {len(html) // 1024} KB")


if __name__ == "__main__":
    build()
