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
      "<strong>bold</strong> normal again"),
    R('= " "', "", "Attribute and its value", "Goes inside the opening tag as name=\"value\". Separate several with spaces.",
      '<img src="logo.png" alt="Logo" width="48">', words="quotes equals"),
    R("Nesting", "", "Elements inside elements", "Close them in reverse order: the last one opened is the first one closed.",
      "<p>This is <strong>very <em>important</em></strong></p>", words="nested inside order"),
    R("<!-- -->", "h", "Comment", "A note for whoever reads the code. The browser ignores it, but anyone can see it in the page source.",
      "<!-- TODO: add a picture -->\n<p>Only this shows</p>"),
    R("& ;", "", "Character code (entity)", "Writes a character by name or number. Use it for characters that HTML would read as code, or that aren't on your keyboard.",
      "<p>5 &lt; 10 &amp; 10 &gt; 5</p>\n<p>&copy; 2026, &#169; 2026</p>", words="entity entities symbol escape"),
    R("#", "", "A place on the page, or a colour", "In a link, #name jumps to the element with that id. In CSS, # starts a colour code or picks an id.",
      '<a href="#contact">Go to contact</a>\n<p id="contact" style="color: #b829ea">\n  Contact us\n</p>', words="hash anchor jump"),
    R("/  ../", "", "File paths", "A name alone means the same folder, images/ goes into a folder, ../ goes up one, and a / at the start means the top folder of the site.",
      '<a href="about.html">Same folder</a><br>\n<a href="images/cat.html">Inside images</a><br>\n<a href="../index.html">One folder up</a><br>\n<a href="/index.html">Top folder</a>', words="path relative folder"),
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
    R("html", "h", "The root of the page", "Wraps everything after the DOCTYPE. lang tells the browser which language the page is in. It is optional.",
      '<html lang="en">\n  <head> … </head>\n  <body> … </body>\n</html>', pv=tab("My page", "<p>The whole page</p>"), words="root"),
    R("head", "h", "Information about the page", "Holds the title, styles and settings. What you put here isn't part of the visible page.",
      '<head>\n  <meta charset="UTF-8">\n  <title>My page</title>\n  <link rel="stylesheet" href="style.css">\n</head>', pv=tab("My page", '<p class="none">Only the title shows, in the tab</p>')),
    R("title", "h", "Name on the browser tab", "Required once, inside <head>. Also used for bookmarks and search results.",
      "<title>SE371 Notes</title>", pv=tab("SE371 Notes", "&nbsp;")),
    R("body", "b", "Everything visitors see", "One per page. All visible content goes inside it.",
      "<body>\n  <h1>Welcome</h1>\n  <p>Page content</p>\n</body>", pv=tab("My page", "<h1>Welcome</h1><p>Page content</p>")),
    R("meta", "hv", "Page settings", "charset makes every language display properly, viewport makes the page fit phones, and description is for search engines.",
      '<meta charset="UTF-8">\n<meta name="viewport"\n  content="width=device-width, initial-scale=1.0">\n<meta name="description" content="My notes">',
      pv=NOTHING.format("Nothing to see: these are settings")),
    R("link", "hv", "Connects another file", "Used for CSS files. It goes in <head>. For links people click, use <a>.",
      '<link rel="stylesheet" href="style.css">', pv=tab("My page", '<p style="color:#b829ea;font-family:Georgia">Styled by style.css</p>'), words="css stylesheet"),
    R("style", "h", "CSS inside the page", "Write CSS rules between the tags. A separate .css file is better when several pages share a look.",
      "<style>\n  p { color: crimson; }\n</style>\n<p>Red text</p>", words="css"),
    R("script", "h", "JavaScript", "Write code between the tags, or load a file with src. Scripts run in the order they appear, so put one that uses the page at the end of <body>.",
      '<p id="out"></p>\n<script>\n  document.getElementById("out")\n    .textContent = "Written by JavaScript";\n</script>', run=True, words="js javascript src"),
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
]

TEXT = [
    R("h1 – h6", "b", "Headings", "h1 is the page's main title and h6 the smallest. Choose by level, not by size, and don't skip levels.",
      "<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6</h6>", words="h1 h2 h3 h4 h5 h6 title heading"),
    R("p", "b", "Paragraph", "Starts on a new line with space around it.", "<p>First paragraph.</p>\n<p>Second paragraph.</p>"),
    R("br", "iv", "New line", "Breaks the line inside a paragraph. For space between blocks, use CSS margins instead.",
      "Roses are red<br>Violets are blue", words="line break"),
    R("hr", "bv", "Dividing line", "Marks a change of topic.", "<p>Part one</p>\n<hr>\n<p>Part two</p>", words="horizontal rule line"),
    R("strong", "i", "Important text", "Bold by default. It says the text is strongly important.", "<strong>Warning:</strong> hot surface", words="bold"),
    R("em", "i", "Emphasis", "Italic by default. It changes the stress of the sentence.", "I <em>really</em> mean it", words="italic"),
    R("small", "i", "Small print", "Side notes such as terms or copyright.", "Total 99 <small>(tax included)</small>"),
    R("cite", "i", "Title of a work", "The name of a book, film or paper, not the person who wrote it.", "From <cite>The Hobbit</cite>"),
    R("abbr", "i", "Abbreviation", "Hover over it to see the full form, which you put in title.", '<abbr title="HyperText Markup Language">HTML</abbr>', words="acronym"),
    R("time", "i", "Date or time", "Marks text as a date or time. It looks like normal text.", "<p>By Sara on <time>2026-12-29</time></p>", words="date"),
    R("code", "i", "Computer code", "Shown in a fixed-width font. Write < as &lt; inside it.", "Use <code>&lt;p&gt;</code> for text"),
]

LISTS = [
    R("a", "i", "Link", "href is where it goes: a page, a file, an #id on the page, mailto: for email or tel: for a phone call. An image inside it becomes clickable.",
      '<a href="https://www.psu.edu.sa">PSU website</a><br>\n<a href="mailto:me@example.com">Email me</a><br>\n<a href="index.html">\n  <img src="logo.png" alt="Home" width="40">\n</a>', words="anchor hyperlink href url"),
    R("ul", "b", "Bulleted list", "For items whose order doesn't matter. Only <li> goes directly inside. list-style-type changes the bullet: disc, circle or square.", '<ul style="list-style-type: square">\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>', words="unordered bullets"),
    R("ol", "b", "Numbered list", "type changes the numbering: A, a, I or i.", '<ol type="A">\n  <li>First</li>\n  <li>Second</li>\n</ol>', words="ordered numbers"),
    R("li", "b", "List item", "Goes inside <ul>, <ol> or <menu>. Put another list inside it to make sub-points.",
      "<ul>\n  <li>Fruit\n    <ul>\n      <li>Apple</li>\n    </ul>\n  </li>\n</ul>", words="nested list"),
    R("dl  dt  dd", "b", "Terms and descriptions", "<dl> is the list, <dt> the term and <dd> its description.",
      "<dl>\n  <dt>HTML</dt>\n  <dd>Page structure</dd>\n  <dt>CSS</dt>\n  <dd>Page style</dd>\n</dl>", words="definition list glossary"),
    R("menu", "b", "List of actions", "Works like <ul>, but meant for buttons. The slides only name it, as a semantic alternative to <div>.", "<menu>\n  <li><button>Copy</button></li>\n  <li><button>Paste</button></li>\n</menu>", words="toolbar"),
]

MEDIA = [
    R("img", "iv", "Picture", "src is the file, and alt describes the picture for people who can't see it. title, width and height are optional.",
      '<img src="logo.png" alt="Site logo"\n     title="Our logo" width="64" height="64">\n<img src="missing.png" alt="Alt text shows instead">', words="image photo"),
    R("figure  figcaption", "b", "Picture with a caption", "<figcaption> goes first or last inside <figure>.",
      '<figure>\n  <img src="logo.png" alt="Logo" width="56">\n  <figcaption>Fig. 1: our logo</figcaption>\n</figure>', words="caption image"),
    R("picture  source", "i", "Different picture per screen", "The browser uses the first <source> that fits. <img> is required and is the fallback.",
      '<picture>\n  <source media="(min-width: 700px)"\n          srcset="big.png">\n  <img src="logo.png" alt="Logo" width="56">\n</picture>', words="responsive image"),
]

TABLES = [
    R("table", "b", "Table", "Built row by row. It has no lines until you add them with CSS.",
      "<style>\n  td { border: 1px solid; }\n</style>\n<table>\n  <tr><td>A1</td><td>B1</td></tr>\n  <tr><td>A2</td><td>B2</td></tr>\n</table>"),
    R("tr", "", "Table row", "Goes inside the table and holds <th> and <td> cells.", "<table>\n  <tr><td>One</td><td>row</td></tr>\n</table>", words="row"),
    R("td", "", "Table cell", "colspan makes it cover several columns, rowspan several rows.",
      '<style>\n  th, td { border: 1px solid; }\n</style>\n<table>\n  <tr><td colspan="2">Wide</td></tr>\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td rowspan="2">Tall</td><td>C</td></tr>\n  <tr><td>D</td></tr>\n</table>', words="colspan rowspan merge data"),
    R("th", "", "Header cell", "Bold and centred by default. Used for column titles.",
      '<table>\n  <tr><th>Name</th> <th>Mark</th></tr>\n  <tr><td>Sara</td><td>95</td></tr>\n</table>', words="heading"),
    R("thead  tbody  tfoot", "", "Parts of a table", "Head, body and foot rows. They look the same without CSS, but say what each part is for.",
      '<style>\n  th, td { border: 1px solid; }\n</style>\n<table>\n  <thead><tr><th>Item</th><th>SAR</th></tr></thead>\n  <tbody><tr><td>Pen</td><td>5</td></tr></tbody>\n  <tfoot><tr><td>Total</td><td>5</td></tr></tfoot>\n</table>'),
    R("caption", "", "Table title", "Must be the first thing inside <table>.", '<style>\n  th, td { border: 1px solid; }\n</style>\n<table>\n  <caption>Class marks</caption>\n  <tr><td>Sara</td><td>95</td></tr>\n</table>'),
]

FORMS = [
    R("form", "b", "Collects and sends answers", "action is where the data goes. method=\"get\" puts it in the address; \"post\" sends it in the request body. Only fields with a name are sent.",
      '<form action="search.html" method="get">\n  <input name="q" value="cats">\n  <button type="submit">Search</button>\n</form>', words="submit get post action method"),
    R("label", "i", "Name of a field", "for must match the field's id. Clicking the label then selects the field.",
      '<label for="email">Email</label>\n<input id="email" name="email">', words="for id"),
    R("input", "iv", "Field", "One tag for many kinds of field; type decides which. See the input types below.",
      '<input type="text" name="city"\n       placeholder="Your city">', words="textbox"),
    R("textarea", "i", "Long text box", "Starting text goes between the tags. placeholder shows a hint instead.", '<textarea name="msg">Hello</textarea>\n<textarea placeholder="Enter some text"></textarea>', words="multiline comment"),
    R("button", "i", "Button", "type is submit, reset or button. Inside a form it submits unless you say otherwise.",
      '<button type="button"\n  onclick="this.textContent = \'Clicked!\'">\n  Click me\n</button>', words="click onclick"),
    R("select  option", "i", "Drop-down list", "value is what gets sent; the text is what people see. selected sets the starting choice, and multiple lets people pick several.",
      '<select name="size">\n  <option value="s">Small</option>\n  <option value="m" selected>Medium</option>\n</select>', words="dropdown choose"),
    R("optgroup", "", "Group in a drop-down", "label is the group's heading, which can't be chosen.",
      '<select>\n  <optgroup label="Hot">\n    <option>Tea</option>\n  </optgroup>\n  <optgroup label="Cold">\n    <option>Juice</option>\n  </optgroup>\n</select>', words="dropdown"),
    R("datalist", "", "Suggestions for a field", "The input's list must match the datalist's id. People can still type something else.",
      '<input list="cities" placeholder="Type R or J">\n<datalist id="cities">\n  <option value="Riyadh">\n  <option value="Jeddah">\n</datalist>', words="autocomplete suggestions"),
    R("fieldset  legend", "b", "Box around related fields", "<legend> is the box's title. Good for radio buttons.",
      '<fieldset>\n  <legend>Size</legend>\n  <label><input type="radio" name="s"> S</label>\n  <label><input type="radio" name="s"> M</label>\n</fieldset>', words="group"),
    R("output", "i", "Result of a calculation", "A place for JavaScript to write an answer.",
      '<form oninput="sum.value = +a.value + +b.value">\n  <input type="number" name="a" value="2"> +\n  <input type="number" name="b" value="3"> =\n  <output name="sum">5</output>\n</form>', note="Change a number."),
]

INPUTS = [
    R('type="text"', "iv", "One line of text", "The default if you leave type out.", '<input type="text" value="Sara">'),
    R('type="password"', "iv", "Hidden text", "Hides the characters on screen only. Send it with post, so it doesn't show in the address bar.", '<input type="password" value="secret">'),
    R('type="email"', "iv", "Email address", "Checks for an @ when the form is sent.", '<form>\n  <input type="email" name="email" value="sara">\n  <button>Send</button>\n</form>', note="Press Send to see the check."),
    R('type="number"', "iv", "Number", "min, max and step limit it.", '<input type="number" min="0" max="10"\n       step="2" value="4">'),
    R('type="range"', "iv", "Slider", "For when the exact number isn't important.", '<input type="range" min="0" max="10" value="7">', words="slider"),
    R('type="checkbox"', "iv", "Pick any number", "checked ticks it at the start.", '<label><input type="checkbox" checked> Tea</label>\n<label><input type="checkbox"> Milk</label>', words="tick"),
    R('type="radio"', "iv", "Pick only one", "Give every choice the same name, or people can pick them all.", '<label><input type="radio" name="yn" checked> Yes</label>\n<label><input type="radio" name="yn"> No</label>'),
    R('type="date"', "iv", "Date picker", "The value is always year-month-day.", '<input type="date" value="2026-12-29">', words="calendar"),
    R('type="time"', "iv", "Time picker", "The value uses 24 hours.", '<input type="time" value="14:30">', words="clock"),
    R('type="datetime-local"', "iv", "Date and time", "Date and time in one field, with no time zone. The slides also list type=\"datetime\", which browsers no longer support.", '<input type="datetime-local"\n       value="2026-12-29T14:30">'),
    R('type="month"  "week"', "iv", "Month or week", "Some browsers show a plain text box instead.", '<input type="month" value="2026-12">\n<input type="week" value="2026-W53">', words="month week"),
    R('type="color"', "iv", "Colour picker", "The value is a # colour code.", '<input type="color" value="#b829ea">', words="colour"),
    R('type="search"', "iv", "Search box", "Like text, usually with a small × to clear it.", '<input type="search" value="cats">'),
    R('type="tel"', "iv", "Phone number", "Opens the number pad on phones. Add pattern to check it.", '<input type="tel" placeholder="05XXXXXXXX">', words="phone"),
    R('type="url"', "iv", "Web address", "Must include https:// or similar.", '<input type="url" value="https://example.com">'),
    R('type="submit"', "iv", "Send button", "value is the text on it.", '<form>\n  <input name="pet" value="cat">\n  <input type="submit" value="Send">\n</form>'),
    R('type="reset"', "iv", "Reset button", "Puts every field back to its starting value.", '<form>\n  <input value="Change me">\n  <input type="reset" value="Reset">\n</form>'),
    R('type="button"', "iv", "Plain button", "Does nothing without JavaScript.", '<input type="button" value="Hi"\n  onclick="this.value = \'Hello!\'">'),
    R('type="image"', "iv", "Picture as a send button", "Also sends where on the picture you clicked.", '<form>\n  <input type="image" src="logo.png"\n         alt="Send" width="48">\n</form>'),
]

ATTRS = [
    R("id", "", "Unique name", "One element per page. Used by #links, labels, CSS (#name) and JavaScript.", '<style>\n  #top { color: teal; }\n</style>\n<p id="top">Only me</p>'),
    R("class", "", "Shared name", "Many elements can have it, and one element can have several. CSS uses .name.", '<style>\n  .hot { color: red; }\n  .big { font-size: 1.4em; }\n</style>\n<p class="hot big">Hot and big</p>\n<p class="hot">Hot</p>'),
    R("style", "", "CSS for one element", "Quick, but hard to reuse. Beats normal CSS rules.", '<p style="color: green; font-weight: bold">\n  Green\n</p>', words="inline css"),
    R("title", "", "Hover text", "Appears when the mouse rests on it. Phones don't show it.", '<p title="Here I am">Hover over me</p>', words="tooltip"),
    R("lang", "", "Language", "Tells the browser the language. Usually goes on <html>.", '<p lang="ar">مرحبا</p>', words="arabic english"),
    R("data-*", "", "Your own data", "Store a value for JavaScript, which reads it with element.dataset.price.", '<button type="button" data-price="25"\n  onclick="this.textContent =\n    this.dataset.price + \' SAR\'">\n  Show price\n</button>', words="dataset"),
    R("name  value", "", "What a form sends", "Sent as name=value. No name means the field isn't sent.", '<form>\n  <input name="pet" value="cat">\n  <button>Send</button>\n</form>', note="Press Send to see what goes out."),
    R("placeholder", "", "Hint inside a field", "Disappears when you type, so it doesn't replace a label.", '<input placeholder="e.g. Riyadh">'),
    R("required", "", "Must be filled", "The browser won't send the form without it.", '<form>\n  <input name="n" required>\n  <button>Send</button>\n</form>', note="Press Send with the box empty.", words="validation"),
    R("disabled", "", "Turned off", "It goes grey, can't be used and isn't sent.", '<button disabled>Disabled</button>'),
    R("pattern", "", "Exact format", "A regular expression the text must match. title explains it to people.", '<form>\n  <input name="p" pattern="05[0-9]{8}"\n         title="05 then 8 digits" value="123">\n  <button>Send</button>\n</form>', note="Press Send to see the check.", words="regex validation"),
    R("multiple", "", "Pick several", "Lets people choose more than one option in a <select>. Hold Ctrl and click.", '<select name="langs" multiple>\n  <option>HTML</option>\n  <option>CSS</option>\n  <option>JavaScript</option>\n</select>'),
    R("min  max  step", "", "Number limits", "The smallest and largest value, and the size of each jump.", '<input type="range" min="0" max="10" step="1">'),
    R("checked  selected", "", "Starting choice", "checked is for checkboxes and radio buttons, selected is for <option>.", '<input type="checkbox" checked>\n<select>\n  <option>A</option>\n  <option selected>B</option>\n</select>'),
]

SECTIONS = [
    ("syntax", "Writing HTML", "The marks you type and what each one means.", SYNTAX),
    ("document", "Page setup", "The skeleton every page needs, mostly inside <head>.", DOCUMENT),
    ("layout", "Page layout", "Most of these look the same as a <div>. The name tells people, browsers and search engines what the part is for. The dashed lines are added here so you can see the box.", LAYOUT),
    ("text", "Text", "Headings, paragraphs and words inside a line.", TEXT),
    ("lists", "Links and lists", "", LISTS),
    ("media", "Pictures", "", MEDIA),
    ("tables", "Tables", "", TABLES),
    ("forms", "Forms", "", FORMS),
    ("inputs", "Input types", "All of these are the same <input> tag with a different type.", INPUTS),
    ("attributes", "Common attributes", "Extra settings you add inside an opening tag.", ATTRS),
]

# Where each row appears in the course slides (chapter, slide). The build stops if a row has none,
# so nothing outside the course can be added. Several are only inside pictures on the slide.
SLIDES = {
    "syntax": {"< >": (2, 4), "</ >": (2, 4), '= " "': (2, 4), "Nesting": (2, 15), "<!-- -->": (4, 9), "& ;": (2, 28), "#": (2, 22), "/  ../": (2, 25)},
    "document": {"<!DOCTYPE html>": (2, 10), "html": (2, 11), "head": (2, 12), "title": (2, 8), "body": (2, 13), "meta": (2, 8), "link": (2, 9), "style": (3, 10), "script": (4, 8)},
    "layout": {"header": (2, 30), "nav": (2, 30), "main": (2, 30), "section": (2, 30), "article": (2, 30), "aside": (2, 30), "footer": (2, 30), "div": (2, 20), "span": (2, 26)},
    "text": {"h1 – h6": (2, 19), "p": (2, 20), "br": (2, 26), "hr": (2, 20), "strong": (2, 26), "em": (2, 26), "small": (2, 26), "cite": (2, 26), "abbr": (2, 26), "time": (2, 26), "code": (2, 26)},
    "lists": {"a": (2, 21), "ul": (2, 29), "ol": (2, 29), "li": (2, 29), "dl  dt  dd": (2, 29), "menu": (2, 6)},
    "media": {"img": (2, 27), "figure  figcaption": (2, 32), "picture  source": (3, 84)},
    "tables": {"table": (2, 36), "tr": (2, 36), "td": (2, 36), "th": (2, 38), "thead  tbody  tfoot": (2, 37), "caption": (3, 56)},
    "forms": {"form": (2, 43), "label": (2, 63), "input": (2, 47), "textarea": (2, 48), "button": (2, 55), "select  option": (2, 50), "optgroup": (2, 51), "datalist": (2, 47), "fieldset  legend": (2, 47), "output": (2, 47)},
    "inputs": {'type="text"': (2, 48), 'type="password"': (2, 48), 'type="email"': (2, 48), 'type="number"': (2, 59), 'type="range"': (2, 59), 'type="checkbox"': (2, 54), 'type="radio"': (2, 53),
               'type="date"': (2, 61), 'type="time"': (2, 61), 'type="datetime-local"': (2, 61), 'type="month"  "week"': (2, 61), 'type="color"': (2, 60), 'type="search"': (2, 48), 'type="tel"': (2, 48), 'type="url"': (2, 48),
               'type="submit"': (2, 55), 'type="reset"': (2, 55), 'type="button"': (2, 55), 'type="image"': (2, 55)},
    "attributes": {"id": (3, 15), "class": (3, 15), "style": (3, 9), "title": (2, 27), "lang": (2, 11), "data-*": (5, 21), "name  value": (2, 44), "placeholder": (2, 48), "required": (5, 53), "disabled": (2, 57),
                   "pattern": (5, 55), "multiple": (2, 50), "min  max  step": (2, 59), "checked  selected": (2, 53)},
}
