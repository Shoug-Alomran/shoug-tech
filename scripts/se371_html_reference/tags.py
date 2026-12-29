"""Content of the SE371 "HTML Tags and Symbols" page.

Each row: R(name, kind, does, how, code, ...). `kind` letters: b block, i inline,
v void (no closing tag), h not shown on the page. The preview is rendered from
`code` itself; `pv` replaces it only where a preview can't be live, `box` lists
invisible elements to outline, `run` executes the row's <script>.
"""
from textwrap import dedent


def R(name, kind, does, how, code, *, pv="", box="", note="", run=False, words=""):
    return dict(name=name, kind=kind, does=does, how=how, code=dedent(code).strip("\n"),
                pv=pv, box=box, note=note, run=run, words=words)


def tab(title, body, icon=""):
    return (f'<div class="win"><div class="bar"><span class="tab">{icon}{title}</span></div>'
            f'<div class="pg">{body}</div></div>')


NOTHING = '<p class="none">{}</p>'

SYNTAX = [
    R("< >", "", "Tag brackets", "Everything between them is a tag, an instruction to the browser. It is never shown as text.",
      "<p>Hello</p>"),
    R("</ >", "", "Closing tag", "The slash ends the element. Forget it and the effect can run on into the text after it.",
      "<b>bold</b> normal again"),
    R('= " "', "", "Attribute and its value", "Goes inside the opening tag as name=\"value\". Separate several with spaces.",
      '<a href="about.html" title="Read more">About</a>', words="quotes equals"),
    R("Nesting", "", "Elements inside elements", "Close them in reverse order: the last one opened is the first one closed.",
      "<p>This is <b>very <i>important</i></b></p>", words="nested inside order"),
    R("<!-- -->", "h", "Comment", "A note for whoever reads the code. The browser ignores it, but anyone can see it in the page source.",
      "<!-- TODO: add a picture -->\n<p>Only this shows</p>"),
    R("& ;", "", "Character code (entity)", "Writes a character by name or number. Use it for characters that HTML would read as code, or that aren't on your keyboard.",
      "<p>5 &lt; 10 &amp; 10 &gt; 5</p>\n<p>&copy; 2026 &#9733;</p>", words="entity entities symbol escape"),
    R("#", "", "A place on the page, or a colour", "In a link, #name jumps to the element with that id. In CSS, # starts a colour code or picks an id.",
      '<a href="#contact">Go to contact</a>\n<p id="contact" style="color: #b829ea">\n  Contact us\n</p>', words="hash anchor jump"),
    R("/  ./  ../", "", "File paths", "./ is this folder, ../ is one folder up, and a / at the start means the top folder of the site.",
      '<img src="./logo.png" alt="Logo" width="48">\n<a href="../index.html">One folder up</a>', words="path relative folder"),
    R("Spaces", "", "Extra spaces and new lines", "Any run of spaces or line breaks shows as one space. Use <br> or &nbsp; when you really want them.",
      "<p>Too     many\n\n   spaces</p>\n<p>Kept:&nbsp;&nbsp;&nbsp;three</p>", words="whitespace"),
]

DOCUMENT = [
    R("<!DOCTYPE html>", "h", "Says this is modern HTML", "Always the first line. Without it, browsers fall back to old, inconsistent layout rules. In VS Code, type ! then Enter to get the whole skeleton.",
      """
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>My page</title>
        </head>
        <body>
          <h1>Hello</h1>
        </body>
      </html>
      """, pv=tab("My page", "<h1>Hello</h1>"), words="skeleton boilerplate emmet"),
    R("html", "h", "The root of the page", "Wraps everything after the DOCTYPE. lang tells browsers and screen readers the language; add dir=\"rtl\" for Arabic.",
      '<html lang="ar" dir="rtl">\n  <head> … </head>\n  <body> … </body>\n</html>', pv=tab("صفحتي", '<p dir="rtl" lang="ar">مرحبا، النص يبدأ من اليمين</p>'), words="arabic rtl"),
    R("head", "h", "Information about the page", "Holds the title, styles and settings. What you put here isn't part of the visible page.",
      '<head>\n  <meta charset="UTF-8">\n  <title>My page</title>\n  <link rel="stylesheet" href="style.css">\n</head>', pv=tab("My page", '<p class="none">Only the title shows, in the tab</p>')),
    R("title", "h", "Name on the browser tab", "Required once, inside <head>. Also used for bookmarks and search results.",
      "<title>SE371 Notes</title>", pv=tab("SE371 Notes", "&nbsp;")),
    R("body", "b", "Everything visitors see", "One per page. All visible content goes inside it.",
      "<body>\n  <h1>Welcome</h1>\n  <p>Page content</p>\n</body>", pv=tab("My page", "<h1>Welcome</h1><p>Page content</p>")),
    R("meta", "hv", "Page settings", "charset makes every language display properly, viewport makes the page fit phones, and description is for search engines.",
      '<meta charset="UTF-8">\n<meta name="viewport"\n  content="width=device-width, initial-scale=1.0">\n<meta name="description" content="My notes">',
      pv=NOTHING.format("Nothing to see: these are settings")),
    R("link", "hv", "Connects another file", "Mostly for CSS files and the tab icon. It goes in <head>. For links people click, use <a>.",
      '<link rel="stylesheet" href="style.css">\n<link rel="icon" href="logo.png">', pv=tab("My page", '<p style="color:#b829ea;font-family:Georgia">Styled by style.css</p>', '<img src="/assets/icon-192.png" alt="" width="13"> '), words="css stylesheet favicon"),
    R("style", "h", "CSS inside the page", "Write CSS rules between the tags. A separate .css file is better when several pages share a look.",
      "<style>\n  p { color: crimson; }\n</style>\n<p>Red text</p>", words="css"),
    R("script", "h", "JavaScript", "Write code between the tags, or load a file with src. Place it at the end of <body>, or add defer, so the page exists first.",
      '<p id="out"></p>\n<script>\n  document.getElementById("out")\n    .textContent = "Written by JavaScript";\n</script>', run=True, words="js javascript defer src"),
    R("noscript", "", "Shown if JavaScript is off", "A fallback message. Browsers with JavaScript on skip it.",
      "<noscript>\n  <p>Please turn on JavaScript.</p>\n</noscript>", pv="<p>Please turn on JavaScript.</p>", note="Shown as if JavaScript were off."),
    R("base", "hv", "Starting address for links", "Every relative link on the page starts from this address. Rarely used; only one per page.",
      '<base href="https://example.com/">\n<a href="about.html">About</a>', pv='<a href="https://example.com/about.html">About</a>', note="The link opens example.com/about.html."),
]

LAYOUT = [
    R("header", "b", "Top of a page or section", "Usually holds the logo, title and menu. Not the same as <head>, which isn't visible.",
      "<header>\n  <h1>My site</h1>\n</header>", box="header"),
    R("nav", "b", "Main links", "Wrap your menu in it so screen readers can jump straight there.",
      '<nav>\n  <a href="index.html">Home</a> |\n  <a href="about.html">About</a>\n</nav>', box="nav", words="menu navigation"),
    R("main", "b", "The main content", "Only one visible <main> per page. Leave out things repeated on every page, like the menu.",
      "<main>\n  <h1>Today's lesson</h1>\n  <p>The main topic…</p>\n</main>", box="main"),
    R("section", "b", "One topic of the page", "Groups related content and normally starts with a heading.",
      "<section>\n  <h2>Prices</h2>\n  <p>From 20 SAR.</p>\n</section>", box="section"),
    R("article", "b", "Content that stands alone", "A post, news story or comment: something that would still make sense on another site.",
      "<article>\n  <h2>We won!</h2>\n  <p>Our team came first.</p>\n</article>", box="article"),
    R("aside", "b", "Side content", "Extra information related to the page, such as tips or related links. It doesn't move to the side by itself; use CSS for that.",
      "<aside>\n  <p>Tip: save often.</p>\n</aside>", box="aside", words="sidebar"),
    R("footer", "b", "Bottom of a page or section", "Copyright, contact details and extra links.",
      "<footer>\n  <p>&copy; 2026 My site</p>\n</footer>", box="footer"),
    R("div", "b", "Plain box", "Has no meaning of its own. Use it to group things for CSS or JavaScript when no other tag fits.",
      '<div class="card">\n  <p>Grouped text</p>\n</div>', box="div", words="container group"),
    R("span", "i", "Plain piece of text", "Like <div>, but stays inside the line. Use it to style a few words.",
      '<p>I like <span style="color: tomato">red</span></p>'),
    R("address", "b", "Contact details", "For the author of the page or article. Browsers show it in italics.",
      '<address>\n  <a href="mailto:me@example.com">me@example.com</a>\n</address>', words="contact email"),
    R("search", "b", "Search area", "Wraps a search form or filters. A newer tag; it looks like a <div>.",
      '<search>\n  <input type="search" placeholder="Search">\n</search>', box="search"),
    R("hgroup", "b", "Heading with its subtitle", "Keeps one heading together with the paragraph under it.",
      "<hgroup>\n  <h2>SE371</h2>\n  <p>Web Engineering</p>\n</hgroup>", box="hgroup", words="subtitle"),
]

TEXT = [
    R("h1 – h6", "b", "Headings", "h1 is the page's main title and h6 the smallest. Choose by level, not by size, and don't skip levels.",
      "<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6</h6>", words="h1 h2 h3 h4 h5 h6 title heading"),
    R("p", "b", "Paragraph", "Starts on a new line with space around it.", "<p>First paragraph.</p>\n<p>Second paragraph.</p>"),
    R("br", "iv", "New line", "Breaks the line inside a paragraph. For space between blocks, use CSS margins instead.",
      "Roses are red<br>Violets are blue", words="line break"),
    R("hr", "bv", "Dividing line", "Marks a change of topic.", "<p>Part one</p>\n<hr>\n<p>Part two</p>", words="horizontal rule line"),
    R("strong", "i", "Important text", "Bold by default. It also tells screen readers and search engines that it matters.", "<strong>Warning:</strong> hot surface", words="bold"),
    R("b", "i", "Bold text", "Only draws attention, with no added importance.", "Add <b>flour</b> and <b>eggs</b>", words="bold"),
    R("em", "i", "Emphasis", "Italic by default. It changes the stress of the sentence.", "I <em>really</em> mean it", words="italic"),
    R("i", "i", "Italic text", "For terms, foreign words or names, without extra stress.", "The word <i>déjà vu</i> is French", words="italic"),
    R("u", "i", "Underlined text", "People may take it for a link, so use it rarely.", "This is <u>mispeled</u>", words="underline"),
    R("s", "i", "No longer correct", "Crossed-out text, such as an old price.", "<s>50 SAR</s> 30 SAR", words="strike strikethrough crossed"),
    R("del", "i", "Removed text", "Shows that something was deleted from the document.", "Meet on <del>Sunday</del> Monday", words="strike delete"),
    R("ins", "i", "Added text", "Shows that something was added. Underlined by default.", "Bring a pen <ins>and paper</ins>", words="insert underline"),
    R("mark", "i", "Highlight", "Yellow background by default.", "Learn the <mark>key terms</mark>"),
    R("small", "i", "Small print", "Side notes such as terms or copyright.", "Total 99 <small>(tax included)</small>"),
    R("sub", "i", "Lowered text", "Subscript, for formulas.", "H<sub>2</sub>O", words="subscript"),
    R("sup", "i", "Raised text", "Superscript, for powers and footnotes.", "x<sup>2</sup> + y<sup>2</sup>", words="superscript power"),
    R("blockquote", "b", "Long quote", "Indented by default. cite holds the source's address and isn't shown.",
      '<blockquote cite="https://example.com">\n  <p>Practice makes progress.</p>\n</blockquote>', words="quotation"),
    R("q", "i", "Short quote", "Stays in the line. The browser adds the quotation marks for you.", "She said <q>hello</q>.", words="quotation"),
    R("cite", "i", "Title of a work", "The name of a book, film or paper, not the person who wrote it.", "From <cite>The Hobbit</cite>"),
    R("abbr", "i", "Abbreviation", "Hover over it to see the full form, which you put in title.", '<abbr title="HyperText Markup Language">HTML</abbr>', words="acronym"),
    R("dfn", "i", "Term being defined", "Marks a word in the place where you explain it.", "A <dfn>tag</dfn> is an HTML instruction.", words="definition"),
    R("time", "i", "Date or time", "datetime gives the exact value in a form computers can read.", '<time datetime="2026-12-29">29 December</time>', words="date"),
    R("data", "i", "Text with a hidden value", "value holds the version for computers. Only the text shows.", '<data value="1042">Blue pen</data>'),
    R("code", "i", "Computer code", "Shown in a fixed-width font. Write < as &lt; inside it.", "Use <code>&lt;p&gt;</code> for text"),
    R("pre", "b", "Keeps spaces and lines", "Shows the text exactly as typed. Put <code> inside it for blocks of code.", "<pre>\nfor each cat\n    feed it\n</pre>", words="preformatted"),
    R("kbd", "i", "Key to press", "Keyboard input.", "Press <kbd>Ctrl</kbd> + <kbd>S</kbd>", words="keyboard"),
    R("samp", "i", "Program output", "Text that a program printed.", "It printed <samp>Error 404</samp>", words="sample"),
    R("var", "i", "Variable", "A variable in maths or code. Italic by default.", "<var>y</var> = 2<var>x</var>"),
    R("bdo", "i", "Forces text direction", "dir=\"rtl\" or \"ltr\" overrides the normal order of the letters.", '<bdo dir="rtl">ABC</bdo>', words="direction rtl"),
    R("bdi", "i", "Protects text direction", "Stops a name in Arabic, for example, from rearranging the text around it.", "<bdi>سارة</bdi>: 3 points", words="direction rtl arabic"),
    R("wbr", "iv", "Allowed line break", "Marks where a long word may break if it doesn't fit.", '<div style="width: 90px">\n  super<wbr>califragilistic\n</div>'),
    R("ruby  rt  rp", "i", "Small text above text", "<rt> is the note above. <rp> holds brackets for browsers that can't show it.", "<ruby>\n  漢<rp>(</rp><rt>kan</rt><rp>)</rp>\n  字<rp>(</rp><rt>ji</rt><rp>)</rp>\n</ruby>", words="pronunciation"),
]

LISTS = [
    R("a", "i", "Link", "href is where it goes: a page, a file, an #id, mailto: or tel:. target=\"_blank\" opens a new tab.",
      '<a href="https://www.psu.edu.sa" target="_blank">\n  PSU website\n</a><br>\n<a href="mailto:me@example.com">Email me</a>', words="anchor hyperlink href url"),
    R("ul", "b", "Bulleted list", "For items whose order doesn't matter. Only <li> goes directly inside.", "<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>", words="unordered bullets"),
    R("ol", "b", "Numbered list", "start changes the first number. type can be 1, A, a, I or i.", '<ol type="A" start="2">\n  <li>Second</li>\n  <li>Third</li>\n</ol>', words="ordered numbers"),
    R("li", "b", "List item", "Goes inside <ul>, <ol> or <menu>. Put another list inside it to make sub-points.",
      "<ul>\n  <li>Fruit\n    <ul>\n      <li>Apple</li>\n    </ul>\n  </li>\n</ul>", words="nested list"),
    R("dl  dt  dd", "b", "Terms and descriptions", "<dl> is the list, <dt> the term and <dd> its description.",
      "<dl>\n  <dt>HTML</dt>\n  <dd>Page structure</dd>\n  <dt>CSS</dt>\n  <dd>Page style</dd>\n</dl>", words="definition list glossary"),
    R("menu", "b", "List of actions", "Works like <ul>, but meant for buttons.", "<menu>\n  <li><button>Copy</button></li>\n  <li><button>Paste</button></li>\n</menu>", words="toolbar"),
]

MEDIA = [
    R("img", "iv", "Picture", "src is the file, and alt is the text shown if it doesn't load or is read aloud. Set width and height so the page doesn't jump.",
      '<img src="logo.png" alt="Site logo" width="64">\n<img src="missing.png" alt="Alt text shows instead">', words="image photo"),
    R("figure  figcaption", "b", "Picture with a caption", "<figcaption> goes first or last inside <figure>.",
      '<figure>\n  <img src="logo.png" alt="Logo" width="56">\n  <figcaption>Fig. 1: our logo</figcaption>\n</figure>', words="caption image"),
    R("picture  source", "i", "Different picture per screen", "The browser uses the first <source> that fits. <img> is required and is the fallback.",
      '<picture>\n  <source media="(min-width: 700px)"\n          srcset="big.png">\n  <img src="logo.png" alt="Logo" width="56">\n</picture>', words="responsive image"),
    R("audio", "i", "Sound player", "Add controls, or nothing shows. The text inside is for very old browsers.",
      '<audio controls src="song.mp3">\n  Your browser can\'t play this.\n</audio>', note="There's no sound file here, so only the player shows.", words="music mp3"),
    R("video", "i", "Video player", "Add controls. autoplay normally works only together with muted.",
      '<video controls width="220" poster="cover.png">\n  <source src="clip.mp4" type="video/mp4">\n</video>', note="There's no video file here, so only the player shows.", words="mp4 movie"),
    R("track", "hv", "Subtitles for a video", "Goes inside <video>. The subtitles are in a .vtt file.",
      '<video controls src="clip.mp4">\n  <track kind="subtitles" src="ar.vtt"\n         srclang="ar" label="Arabic">\n</video>', pv='<div style="position:relative;width:220px;height:110px;background:#222;color:#fff"><span style="position:absolute;bottom:14px;left:0;right:0;text-align:center" lang="ar" dir="rtl"><span style="background:#000c;padding:2px 6px">مرحبا بكم</span></span></div>', note="A drawing of how subtitles look.", words="captions subtitles"),
    R("iframe", "i", "Another page inside yours", "Used for maps and YouTube videos. Always give it a title. Some sites don't allow it.",
      '<iframe width="220" height="80" title="Demo"\n  srcdoc="<h3>A page in a page</h3>">\n</iframe>', words="embed youtube map frame"),
    R("map  area", "i", "Picture with clickable parts", "usemap joins the picture to the <map>. coords for a rect are left, top, right, bottom.",
      '<img src="logo.png" alt="Logo" width="80"\n     height="80" usemap="#parts">\n<map name="parts">\n  <area shape="rect" coords="0,0,40,80"\n        href="left.html" alt="Left half">\n  <area shape="rect" coords="40,0,80,80"\n        href="right.html" alt="Right half">\n</map>', note="Click the left or right half.", words="image map"),
    R("canvas", "i", "Drawing area", "Blank until JavaScript draws on it. Used for games and charts.",
      '<canvas id="c" width="160" height="60"></canvas>\n<script>\n  const pen = document.getElementById("c")\n    .getContext("2d");\n  pen.fillStyle = "purple";\n  pen.fillRect(10, 10, 100, 40);\n</script>', run=True, words="draw game chart"),
    R("svg", "i", "Drawing made of shapes", "Written as shapes, so it stays sharp at any size.",
      '<svg width="80" height="80">\n  <circle cx="40" cy="40" r="32"\n          fill="gold" stroke="black" />\n</svg>', words="vector icon shape"),
    R("math", "i", "Maths formula", "MathML. <mfrac> is a fraction and <msup> a power.",
      "<math>\n  <mfrac><mn>1</mn><mn>2</mn></mfrac>\n  <mo>+</mo>\n  <msup><mi>x</mi><mn>2</mn></msup>\n</math>", words="mathml equation fraction"),
    R("embed", "iv", "Outside content", "Older way to show a file such as a PDF. <iframe> is the usual choice now.",
      '<embed src="notes.pdf" type="application/pdf"\n       width="220" height="120">', pv=NOTHING.format("A PDF viewer would appear here"), words="pdf plugin"),
    R("object", "i", "Outside content with a fallback", "Like <embed>, but what's inside shows if the file can't open.",
      '<object data="notes.pdf" type="application/pdf">\n  <a href="notes.pdf">Download the PDF</a>\n</object>', pv='<a href="notes.pdf">Download the PDF</a>', note="Shown as if the file couldn't open.", words="pdf plugin"),
]

TABLES = [
    R("table", "b", "Table", "Built row by row. It has no lines until you add them with CSS.",
      "<style>\n  td { border: 1px solid; }\n</style>\n<table>\n  <tr><td>A1</td><td>B1</td></tr>\n  <tr><td>A2</td><td>B2</td></tr>\n</table>"),
    R("tr", "", "Table row", "Goes inside the table and holds <th> and <td> cells.", "<table>\n  <tr><td>One</td><td>row</td></tr>\n</table>", words="row"),
    R("td", "", "Table cell", "colspan makes it cover several columns, rowspan several rows.",
      '<table border="1">\n  <tr><td colspan="2">Wide</td></tr>\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td rowspan="2">Tall</td><td>C</td></tr>\n  <tr><td>D</td></tr>\n</table>', note="border=\"1\" is an old shortcut, used here to show the cells. Use CSS in your own pages.", words="colspan rowspan merge data"),
    R("th", "", "Header cell", "Bold and centred by default. scope says whether it names a column (col) or a row.",
      '<table>\n  <tr><th scope="col">Name</th>\n      <th scope="col">Mark</th></tr>\n  <tr><td>Sara</td><td>95</td></tr>\n</table>', words="heading scope"),
    R("thead  tbody  tfoot", "", "Parts of a table", "Head, body and foot rows. Handy for styling, and long tables can repeat the head on each printed page.",
      '<table border="1">\n  <thead><tr><th>Item</th><th>SAR</th></tr></thead>\n  <tbody><tr><td>Pen</td><td>5</td></tr></tbody>\n  <tfoot><tr><td>Total</td><td>5</td></tr></tfoot>\n</table>'),
    R("caption", "", "Table title", "Must be the first thing inside <table>.", '<table border="1">\n  <caption>Class marks</caption>\n  <tr><td>Sara</td><td>95</td></tr>\n</table>'),
    R("colgroup  col", "v", "Styles whole columns", "Each <col> stands for one column, or more with span. Goes after <caption>.",
      '<table border="1">\n  <colgroup>\n    <col style="background: gold">\n    <col>\n  </colgroup>\n  <tr><td>Gold</td><td>Plain</td></tr>\n</table>', words="column"),
]

FORMS = [
    R("form", "b", "Collects and sends answers", "action is where the data goes. method=\"get\" puts it in the address; \"post\" sends it in the request body. Only fields with a name are sent.",
      '<form action="search.html" method="get">\n  <input name="q" value="cats">\n  <button type="submit">Search</button>\n</form>', words="submit get post action method"),
    R("label", "i", "Name of a field", "for must match the field's id. Clicking the label then selects the field.",
      '<label for="email">Email</label>\n<input id="email" name="email">', words="for id"),
    R("input", "iv", "Field", "One tag for many kinds of field; type decides which. See the input types below.",
      '<input type="text" name="city"\n       placeholder="Your city">', words="textbox"),
    R("textarea", "i", "Long text box", "Starting text goes between the tags, not in value.", '<textarea name="msg" rows="3" cols="24">Hello</textarea>', words="multiline comment"),
    R("button", "i", "Button", "type is submit, reset or button. Inside a form it submits unless you say otherwise.",
      '<button type="button"\n  onclick="this.textContent = \'Clicked!\'">\n  Click me\n</button>', words="click onclick"),
    R("select  option", "i", "Drop-down list", "value is what gets sent; the text is what people see. selected sets the starting choice.",
      '<select name="size">\n  <option value="s">Small</option>\n  <option value="m" selected>Medium</option>\n</select>', words="dropdown choose"),
    R("optgroup", "", "Group in a drop-down", "label is the group's heading, which can't be chosen.",
      '<select>\n  <optgroup label="Hot">\n    <option>Tea</option>\n  </optgroup>\n  <optgroup label="Cold">\n    <option>Juice</option>\n  </optgroup>\n</select>', words="dropdown"),
    R("datalist", "", "Suggestions for a field", "The input's list must match the datalist's id. People can still type something else.",
      '<input list="cities" placeholder="Type R or J">\n<datalist id="cities">\n  <option value="Riyadh">\n  <option value="Jeddah">\n</datalist>', words="autocomplete suggestions"),
    R("fieldset  legend", "b", "Box around related fields", "<legend> is the box's title. Good for radio buttons.",
      '<fieldset>\n  <legend>Size</legend>\n  <label><input type="radio" name="s"> S</label>\n  <label><input type="radio" name="s"> M</label>\n</fieldset>', words="group"),
    R("output", "i", "Result of a calculation", "A place for JavaScript to write an answer.",
      '<form oninput="sum.value = +a.value + +b.value">\n  <input type="number" name="a" value="2"> +\n  <input type="number" name="b" value="3"> =\n  <output name="sum">5</output>\n</form>', note="Change a number."),
    R("progress", "i", "Progress of a task", "Without value it keeps moving, meaning \"still working\".", '<progress value="70" max="100"></progress> 70%', words="bar loading"),
    R("meter", "i", "Level in a known range", "For a measurement such as battery or a mark. Below low, the colour changes.", '<meter min="0" max="100" low="30" value="80"></meter>\n<meter min="0" max="100" low="30" high="70"\n       optimum="90" value="15"></meter>', words="gauge level"),
]

INPUTS = [
    R('type="text"', "iv", "One line of text", "The default if you leave type out.", '<input type="text" value="Sara">'),
    R('type="password"', "iv", "Hidden text", "Hides the characters on screen only. Send it over https, with post.", '<input type="password" value="secret">'),
    R('type="email"', "iv", "Email address", "Checks for an @ when the form is sent.", '<form>\n  <input type="email" name="email" value="sara">\n  <button>Send</button>\n</form>', note="Press Send to see the check."),
    R('type="number"', "iv", "Number", "min, max and step limit it.", '<input type="number" min="0" max="10"\n       step="2" value="4">'),
    R('type="range"', "iv", "Slider", "For when the exact number isn't important.", '<input type="range" min="0" max="10" value="7">', words="slider"),
    R('type="checkbox"', "iv", "Pick any number", "checked ticks it at the start.", '<label><input type="checkbox" checked> Tea</label>\n<label><input type="checkbox"> Milk</label>', words="tick"),
    R('type="radio"', "iv", "Pick only one", "Give every choice the same name, or people can pick them all.", '<label><input type="radio" name="yn" checked> Yes</label>\n<label><input type="radio" name="yn"> No</label>'),
    R('type="date"', "iv", "Date picker", "The value is always year-month-day.", '<input type="date" value="2026-12-29">', words="calendar"),
    R('type="time"', "iv", "Time picker", "The value uses 24 hours.", '<input type="time" value="14:30">', words="clock"),
    R('type="datetime-local"', "iv", "Date and time", "Date and time in one field.", '<input type="datetime-local"\n       value="2026-12-29T14:30">'),
    R('type="month"  "week"', "iv", "Month or week", "Some browsers show a plain text box instead.", '<input type="month" value="2026-12">\n<input type="week" value="2026-W53">', words="month week"),
    R('type="color"', "iv", "Colour picker", "The value is a # colour code.", '<input type="color" value="#b829ea">', words="colour"),
    R('type="file"', "iv", "Upload a file", "accept limits the kinds and multiple allows several. The form needs method=\"post\" and enctype=\"multipart/form-data\".", '<input type="file" accept="image/*" multiple>', words="upload"),
    R('type="search"', "iv", "Search box", "Like text, usually with a small × to clear it.", '<input type="search" value="cats">'),
    R('type="tel"', "iv", "Phone number", "Opens the number pad on phones. Add pattern to check it.", '<input type="tel" placeholder="05XXXXXXXX">', words="phone"),
    R('type="url"', "iv", "Web address", "Must include https:// or similar.", '<input type="url" value="https://example.com">'),
    R('type="hidden"', "hv", "Invisible value", "Sent with the form but not shown. Anyone can see it in the page source, so it isn't secret.", '<input type="hidden" name="id" value="42">', pv=NOTHING.format("Nothing to see: it's hidden")),
    R('type="submit"', "iv", "Send button", "value is the text on it.", '<form>\n  <input name="pet" value="cat">\n  <input type="submit" value="Send">\n</form>'),
    R('type="reset"', "iv", "Reset button", "Puts every field back to its starting value.", '<form>\n  <input value="Change me">\n  <input type="reset" value="Reset">\n</form>'),
    R('type="button"', "iv", "Plain button", "Does nothing without JavaScript.", '<input type="button" value="Hi"\n  onclick="this.value = \'Hello!\'">'),
    R('type="image"', "iv", "Picture as a send button", "Also sends where on the picture you clicked.", '<form>\n  <input type="image" src="logo.png"\n         alt="Send" width="48">\n</form>'),
]

INTERACTIVE = [
    R("details  summary", "b", "Open and close", "<summary> is the part you click. Works without JavaScript; add open to start opened.",
      "<details>\n  <summary>Show answer</summary>\n  <p>42</p>\n</details>", words="accordion collapse toggle"),
    R("dialog", "b", "Pop-up box", "Hidden unless it has open, or JavaScript calls showModal().",
      '<dialog open>\n  <p>Saved!</p>\n  <form method="dialog">\n    <button>OK</button>\n  </form>\n</dialog>', words="modal popup"),
    R("template", "h", "Hidden piece of HTML", "Not shown. JavaScript copies it whenever it's needed.",
      '<template id="card">\n  <p>A card</p>\n</template>\n<div id="here"></div>\n<script>\n  const t = document.getElementById("card");\n  document.getElementById("here")\n    .append(t.content.cloneNode(true));\n</script>', run=True),
    R("slot", "h", "Gap in a custom element", "Marks where your content goes inside a tag you made yourself with JavaScript. Advanced.",
      '<template id="my-card">\n  <b>Name:</b> <slot>unknown</slot>\n</template>', pv="<b>Name:</b> unknown", note="Shown with nothing put in the slot.", words="web component"),
]

ATTRS = [
    R("id", "", "Unique name", "One element per page. Used by #links, labels, CSS (#name) and JavaScript.", '<style>\n  #top { color: teal; }\n</style>\n<p id="top">Only me</p>'),
    R("class", "", "Shared name", "Many elements can have it, and one element can have several. CSS uses .name.", '<style>\n  .hot { color: red; }\n  .big { font-size: 1.4em; }\n</style>\n<p class="hot big">Hot and big</p>\n<p class="hot">Hot</p>'),
    R("style", "", "CSS for one element", "Quick, but hard to reuse. Beats normal CSS rules.", '<p style="color: green; font-weight: bold">\n  Green\n</p>', words="inline css"),
    R("title", "", "Hover text", "Appears when the mouse rests on it. Phones don't show it.", '<p title="Here I am">Hover over me</p>', words="tooltip"),
    R("hidden", "", "Hides the element", "It takes no value. JavaScript can remove it.", "<p hidden>Can't see me</p>\n<p>Can see me</p>"),
    R("lang  dir", "", "Language and direction", "Can be set on any element.", '<p lang="ar" dir="rtl">مرحبا يا عالم!</p>', words="arabic rtl ltr"),
    R("data-*", "", "Your own data", "Store a value for JavaScript, which reads it with element.dataset.price.", '<button type="button" data-price="25"\n  onclick="this.textContent =\n    this.dataset.price + \' SAR\'">\n  Show price\n</button>', words="dataset"),
    R("contenteditable", "", "Editable text", "People can type straight into it.", '<p contenteditable="true">Click and type here</p>'),
    R("tabindex", "", "Tab key", "0 lets the Tab key reach it; -1 skips it.", '<p tabindex="0">Tab can reach me</p>', words="keyboard focus"),
    R("name  value", "", "What a form sends", "Sent as name=value. No name means the field isn't sent.", '<form>\n  <input name="pet" value="cat">\n  <button>Send</button>\n</form>', note="Press Send to see what goes out."),
    R("placeholder", "", "Hint inside a field", "Disappears when you type, so it doesn't replace a label.", '<input placeholder="e.g. Riyadh">'),
    R("required", "", "Must be filled", "The browser won't send the form without it.", '<form>\n  <input name="n" required>\n  <button>Send</button>\n</form>', note="Press Send with the box empty.", words="validation"),
    R("disabled  readonly", "", "Can't be changed", "A disabled field isn't sent; a readonly field is.", '<input value="Disabled" disabled>\n<input value="Read only" readonly>'),
    R("minlength  maxlength", "", "Length of text", "maxlength stops you typing more.", '<input minlength="2" maxlength="5"\n       placeholder="Up to 5">', words="validation limit"),
    R("pattern", "", "Exact format", "A regular expression the text must match. title explains it to people.", '<form>\n  <input name="p" pattern="05[0-9]{8}"\n         title="05 then 8 digits" value="123">\n  <button>Send</button>\n</form>', note="Press Send to see the check.", words="regex validation"),
    R("checked  selected", "", "Starting choice", "checked is for boxes and radios, selected is for <option>.", '<input type="checkbox" checked>\n<select>\n  <option>A</option>\n  <option selected>B</option>\n</select>'),
    R("autofocus", "", "Cursor starts here", "One per page. The cursor is in this field when the page opens.", "<input autofocus>", pv='<input style="outline:2px solid #1a73e8">', note="Drawn, so it doesn't steal your cursor."),
]

OLD = [
    ("center", "Centres text", "CSS text-align: center"), ("font", "Font, size, colour", "CSS font-family, font-size, color"),
    ("big", "Bigger text", "CSS font-size"), ("strike", "Crossed-out text", "<s> or <del>"), ("tt", "Typewriter text", "<code>"),
    ("acronym", "Abbreviation", "<abbr>"), ("dir", "List", "<ul>"), ("marquee", "Moving text", "CSS animation"),
    ("frameset, frame", "Page split into frames", "<iframe> or CSS layout"), ("noframes", "Fallback for frames", "Not needed"),
    ("applet", "Java program", "JavaScript"), ("basefont", "Default font", "CSS on body"), ("nobr", "No line breaks", "CSS white-space: nowrap"),
]

SECTIONS = [
    ("syntax", "Writing HTML", "The marks you type and what each one means.", SYNTAX),
    ("document", "Page setup", "The skeleton every page needs, mostly inside <head>.", DOCUMENT),
    ("layout", "Page layout", "Most of these look the same as a <div>. The name tells people, browsers and search engines what the part is for. The dashed lines are added here so you can see the box.", LAYOUT),
    ("text", "Text", "Headings, paragraphs and words inside a line.", TEXT),
    ("lists", "Links and lists", "", LISTS),
    ("media", "Pictures, sound and video", "", MEDIA),
    ("tables", "Tables", "", TABLES),
    ("forms", "Forms", "", FORMS),
    ("inputs", "Input types", "All of these are the same <input> tag with a different type.", INPUTS),
    ("interactive", "Open, close and reuse", "", INTERACTIVE),
    ("attributes", "Common attributes", "Extra settings you add inside an opening tag.", ATTRS),
]

# Every element in the current HTML standard, plus svg and math. The build stops if one is missing.
STANDARD = """html head title base link meta style body article section nav aside h1 h2 h3 h4 h5 h6 hgroup header footer
address p hr pre blockquote ol ul menu li dl dt dd figure figcaption main search div a em strong small s cite q dfn abbr ruby
rt rp data time code var samp kbd sub sup i b u mark bdi bdo span br wbr ins del picture source img iframe embed object video
audio track map area table caption colgroup col tbody thead tfoot tr td th form label input button select datalist optgroup
option textarea output progress meter fieldset legend details summary dialog script noscript template slot canvas svg math""".split()
