"""Building blocks for the SE371 exam questions. See docs/javascripts/code-exam-check.js for how each is graded.

Write the step text first, then only check what that text asks for: a student who follows the step
word for word must get the mark, and nothing unstated may cost one.
"""


def step(text, *checks):
    return {"text": text, "checks": list(checks)}


def _c(t, **kw):
    return {"t": t, **{k: v for k, v in kw.items() if v is not None}}


def el(sel, attr=None, text=None, n=None, max=None, miss=None, file=None):
    """n elements match the CSS selector, attributes and text. "~..." is a regex, True means "present"."""
    return _c("el", sel=sel, attr=attr, text=text, n=n, max=max, miss=miss, file=file)


def raw(re, miss, file=None):
    """The source text itself matches: doctype, character entities."""
    return _c("raw", re=re, miss=miss, file=file)


def fn(js, file=None):
    """A custom look at the parsed page: return nothing if fine, or {el, msg}."""
    return _c("fn", js=js, file=file)


def css(sel, d, media=None, name=None, file=None):
    """A rule for sel (or one of several) sets these declarations; a list means any one of them."""
    return _c("css", sel=sel, d=d, media=media, name=name, file=file)


def run(js, want, at=None, say=None, file=None):
    """Run js after the student's code and compare. at: the function or call to point at."""
    return _c("run", js=js, want=want, at=at, say=say, file=file)


def code(node, re, miss, at=None, n=None, file=None):
    return _c("code", node=node, re=re, miss=miss, at=at, n=n, file=file)


def never(node, re, miss, file=None):
    return {**_c("code", node=node, re=re, miss=miss, file=file), "not": True}


def clean(text="Leave no errors in your code: every tag, quote and bracket is closed and spelled right."):
    return step(text, {"t": "clean"})


def f(name, content="", locked=False):
    return {"name": name, "content": content.strip("\n") + ("\n" if content.strip() else ""), "locked": locked}


def question(title, kind, intro, files, steps, solution, **extra):
    return {"title": title, "kind": kind, "intro": intro, "files": files, "steps": steps,
            "solution": {k: v.strip("\n") + "\n" for k, v in solution.items()}, **extra}


def page(body, title="Document", head=""):
    head = "".join("\n  " + h for h in head.strip().splitlines()) if head else ""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>{head}
</head>
<body>
{body.strip(chr(10))}
</body>
</html>"""
