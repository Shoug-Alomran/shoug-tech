"""Named characters for the page: all 252 HTML 4 names plus a few common extras."""
import unicodedata
from html import entities, unescape

WORDS = {
    "lt": "Less than", "gt": "Greater than", "amp": "Ampersand (and)", "quot": "Double quote", "apos": "Apostrophe",
    "nbsp": "Space that never breaks", "ensp": "Medium space", "emsp": "Wide space", "thinsp": "Thin space", "shy": "Hyphen shown only at a line break",
    "zwnj": "Keeps letters apart", "zwj": "Joins letters", "lrm": "Left-to-right mark", "rlm": "Right-to-left mark",
    "ndash": "En dash, for ranges", "mdash": "Em dash", "hellip": "Dots", "lsquo": "Left single quote", "rsquo": "Right single quote",
    "ldquo": "Left double quote", "rdquo": "Right double quote", "sbquo": "Low single quote", "bdquo": "Low double quote",
    "laquo": "Left angle quotes", "raquo": "Right angle quotes", "lsaquo": "Left angle quote", "rsaquo": "Right angle quote",
    "bull": "Bullet", "middot": "Middle dot", "para": "Paragraph sign", "sect": "Section sign", "dagger": "Dagger", "Dagger": "Double dagger",
    "iexcl": "Upside-down !", "iquest": "Upside-down ?", "brvbar": "Broken bar", "uml": "Two dots", "macr": "Line above", "acute": "Acute accent",
    "cedil": "Cedilla", "circ": "Circumflex", "tilde": "Small tilde", "oline": "Overline", "ordf": "Feminine ordinal", "ordm": "Masculine ordinal",
    "copy": "Copyright", "reg": "Registered", "trade": "Trademark", "deg": "Degree", "micro": "Micro", "permil": "Per thousand",
    "cent": "Cent", "pound": "Pound", "yen": "Yen", "euro": "Euro", "curren": "Currency", "fnof": "Function (florin)",
    "times": "Multiply", "divide": "Divide", "minus": "Minus", "plusmn": "Plus or minus", "ne": "Not equal", "le": "Less or equal", "ge": "Greater or equal",
    "asymp": "Almost equal", "equiv": "Identical", "cong": "Congruent", "sim": "Similar", "prop": "Proportional to", "infin": "Infinity",
    "radic": "Square root", "sum": "Sum", "prod": "Product", "int": "Integral", "part": "Partial derivative", "nabla": "Nabla",
    "isin": "Is in the set", "notin": "Not in the set", "ni": "Contains", "cap": "Intersection", "cup": "Union", "sub": "Subset", "sup": "Superset",
    "nsub": "Not a subset", "sube": "Subset or equal", "supe": "Superset or equal", "empty": "Empty set", "forall": "For all", "exist": "There exists",
    "and": "And", "or": "Or", "not": "Not", "ang": "Angle", "perp": "Perpendicular", "there4": "Therefore", "oplus": "Circled plus", "otimes": "Circled times",
    "sdot": "Dot", "lowast": "Asterisk", "lceil": "Left ceiling", "rceil": "Right ceiling", "lfloor": "Left floor", "rfloor": "Right floor",
    "lang": "Left angle bracket", "rang": "Right angle bracket", "frasl": "Fraction slash", "prime": "Prime (minutes, feet)", "Prime": "Double prime (seconds, inches)",
    "frac12": "One half", "frac14": "One quarter", "frac34": "Three quarters", "sup1": "Power 1", "sup2": "Squared", "sup3": "Cubed",
    "larr": "Left", "uarr": "Up", "rarr": "Right", "darr": "Down", "harr": "Left and right", "crarr": "Enter key", "lArr": "Double left", "uArr": "Double up",
    "rArr": "Double right", "dArr": "Double down", "hArr": "Double both ways", "loz": "Diamond outline", "spades": "Spade", "clubs": "Club", "hearts": "Heart",
    "diams": "Diamond", "check": "Tick", "cross": "Cross", "star": "Star outline", "starf": "Star", "phone": "Phone", "female": "Female", "male": "Male",
    "weierp": "Weierstrass p", "image": "Imaginary part", "real": "Real part", "alefsym": "Alef",
}
INVISIBLE = {"nbsp", "ensp", "emsp", "thinsp", "shy", "zwnj", "zwj", "lrm", "rlm"}

_G = [
    ("sym-basic", "Must be written as codes", "HTML reads these characters as code, so type the name instead. You always need it for < and &.",
     "lt gt amp quot apos", "<p>Write &lt;br&gt; for a new line</p>\n<p>Tom &amp; Jerry</p>"),
    ("sym-space", "Spaces and invisible marks", "", "nbsp ensp emsp thinsp shy zwnj zwj lrm rlm", "<p>10&nbsp;km never splits</p>\n<p>A&emsp;B</p>"),
    ("sym-punct", "Punctuation", "", "ndash mdash hellip bull middot lsquo rsquo ldquo rdquo sbquo bdquo laquo raquo lsaquo rsaquo sect para dagger Dagger iexcl iquest brvbar ordf ordm uml macr acute cedil circ tilde oline",
     "<p>Pages 10&ndash;20&hellip;</p>\n<p>&ldquo;Hello&rdquo;</p>"),
    ("sym-money", "Money, legal and units", "", "copy reg trade euro pound yen cent curren fnof deg micro permil", "<p>&copy; 2026 Shoug</p>\n<p>40&deg;C, &euro;10</p>"),
    ("sym-arrows", "Arrows and shapes", "", "larr rarr uarr darr harr crarr lArr rArr uArr dArr hArr check cross star starf phone female male hearts diams clubs spades loz",
     "<p>Next &rarr;</p>\n<p>&starf;&starf;&starf;&star;&star; &check;</p>"),
    ("sym-math", "Maths", "", "times divide minus plusmn ne le ge asymp equiv cong sim prop infin radic sum prod int part nabla frac12 frac14 frac34 sup1 sup2 sup3 frasl prime Prime sdot lowast isin notin ni cap cup sub sup nsub sube supe empty forall exist and or not there4 ang perp oplus otimes lceil rceil lfloor rfloor lang rang real image weierp alefsym",
     "<p>3 &times; 4 &ne; 10</p>\n<p>&radic;9 = 3, x &le; &infin;</p>"),
    ("sym-greek", "Greek letters", "A capital first letter gives the capital: &delta; and &Delta;.", None, "<p>&pi; &asymp; 3.14</p>\n<p>&Delta; and &delta;</p>"),
    ("sym-latin", "Letters with accents", "The name is the letter plus the accent: e + acute.", None, "<p>caf&eacute;, jalape&ntilde;o</p>"),
]


def word(name, ch):
    if name in WORDS:
        return WORDS[name]
    w = unicodedata.name(ch).replace("GREEK ", "").replace("LATIN ", "").replace(" LETTER", "").replace("DIAERESIS", "two dots").replace("SYMBOL", "symbol").lower()
    return w[0].upper() + w[1:]


def groups():
    n2c, used, out = entities.name2codepoint, set(), []
    greek = sorted((k for k, c in n2c.items() if 0x370 <= c < 0x400), key=lambda k: n2c[k])
    for gid, title, intro, names, code in _G:
        if gid == "sym-greek":
            names = greek
        elif gid == "sym-latin":
            names = sorted((k for k, c in n2c.items() if k not in used and k not in greek), key=lambda k: (unicodedata.normalize("NFD", chr(n2c[k]))[0].lower(), n2c[k]))
        else:
            names = names.split()
        used |= set(names)
        items = []
        for n in names:
            ch = unescape(f"&{n};")
            assert len(ch) == 1, n
            items.append(dict(name=n, num=ord(ch), ch=ch, word=word(n, ch), blank=n in INVISIBLE))
        out.append(dict(id=gid, title=title, intro=intro, items=items, code=code))
    assert set(n2c) <= used, set(n2c) - used
    return out
