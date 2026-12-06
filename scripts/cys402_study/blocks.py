"""HTML building blocks for CYS402 slide breakdowns.

The CYS403 set is reused as is; CYS402 adds code panels for the secure-coding chapters.
Code goes in <pre class="mono"> (the CYS405 breakdown's monospace style) so formatters
keep its line breaks and indentation.
"""
import html

from cys403_study.blocks import (ACCENTS, defs, figure, flow, formula, h3, icon, key, mnemonic, p, plain,  # noqa: F401
                                 steps, table, tip, ul, vs)


def _pre(source: str) -> str:
    return f'<pre class="mono">{html.escape(source.strip(chr(10)))}</pre>'


def code(label: str, source: str, accent: str = "a") -> str:
    """One labelled code panel. `source` is plain text; it is escaped here."""
    return f'<div class="ex ex-{accent}"><div class="ex-label t{accent}">{label}</div>{_pre(source)}</div>'


def code_vs(bad_label: str, bad: str, good_label: str, good: str) -> str:
    """Vulnerable code next to its fix."""
    return ('<div class="vs">'
            f'<div class="ex ex-e"><div class="ex-label te">{bad_label}</div>{_pre(bad)}</div>'
            f'<div class="ex ex-d"><div class="ex-label td">{good_label}</div>{_pre(good)}</div>'
            '</div>')
