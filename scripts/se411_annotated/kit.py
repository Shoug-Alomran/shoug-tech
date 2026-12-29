"""Helpers for the SE411 past papers: question makers and the small markup they use.

Text is plain: `code`, **bold**, ```code blocks``` and blank lines between paragraphs. A paragraph that
starts with "<table" is kept as HTML. at = (chapter, slide, lesson of the slide breakdown).
"""
import html
import re


def e(s):
    return html.escape(s, quote=False)


def inline(s):
    s = e(s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)


def blocks(s):
    """Markup -> list of html blocks (<p>, <pre>, <table>)."""
    out = []
    for i, chunk in enumerate(re.split(r"```\n?(.*?)\n?```", s, flags=re.S)):
        if i % 2:
            out.append("<pre><code>%s</code></pre>" % e(chunk.strip("\n")))
            continue
        for p in re.split(r"\n\s*\n", chunk):
            p = p.strip()
            if p:
                out.append(p if p.startswith("<table") else "<p>%s</p>" % inline(p).replace("\n", "<br>"))
    return out


def rich_html(s):
    return "".join(blocks(s))


def plain(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s.replace("```", " ").replace("`", "").replace("**", ""))).strip()


def table(head, rows):
    cell = lambda t, x: "<%s>%s</%s>" % (t, inline(x), t)  # noqa: E731
    return "<table><thead><tr>%s</tr></thead><tbody>%s</tbody></table>" % (
        "".join(cell("th", h) for h in head), "".join("<tr>%s</tr>" % "".join(cell("td", c) for c in r) for r in rows))


def M(q, opts, a, why, c, at, code=""):
    """Multiple choice: a = letter."""
    return {"type": "mcq", "q": q, "opts": opts, "a": "ABCD".index(a), "why": why, "c": c, "at": at, "code": code}


def T(q, a, why, c, at, code=""):
    return {"type": "mcq", "q": q, "opts": ["True", "False"], "a": 0 if a else 1, "why": why, "c": c, "at": at, "code": code}


def W(q, pts, groups, model, c, at, code=""):
    """Written answer: groups = [what it must cover, [keywords], weight?]."""
    return {"type": "short", "q": q, "pts": pts, "groups": groups, "model": model, "c": c, "at": at, "code": code}


def C(q, pts, groups, model, c, at, code="", start=""):
    """Code answer: same grading, in a code box."""
    return dict(W(q, pts, groups, model, c, at, code), type="code", start=start)


def part(title, items, each=None, intro=""):
    for it in items:
        if each is not None:
            it.setdefault("pts", each)
    return {"title": title, "items": items, "intro": intro}
