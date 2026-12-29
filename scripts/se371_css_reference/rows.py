"""Content of the SE371 "CSS Selectors and Properties" page.

R(name, at, does, how, css, html, ...). `at` is the (chapter, slide) that teaches it: the
user wants course content only, so a row without one can't be added. The preview is the css
and html shown. `helper` is hidden CSS that only colours boxes so the layout can be seen,
`frames` shows the example in small windows of those widths (for anything that depends on
the window), `pv` replaces the preview where it can't be live.
"""
from textwrap import dedent


def R(name, at, does, how, css="", html="", *, helper="", frames=(), pv="", note="", words=""):
    return dict(name=name, at=at, does=does, how=how, css=dedent(css).strip("\n"), html=dedent(html).strip("\n"),
                helper=helper, frames=frames, pv=pv, note=note, words=words)


NOTHING = '<p class="none">{}</p>'
BOX = ":where(.container){background:#dbe7f3}:where(.container)>*{background:#7fcfef;outline:1px solid #2b8fb8;padding:4px 8px}"
CELL = ":where(.container){background:#dbe7f3}:where(.container)>*{background:#7fcfef;outline:1px solid #2b8fb8}"
ITEMS = '<div class="container">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</div>'
SIX = '<div class="container">\n  <div>A</div> <div>B</div>\n  <div>C</div> <div>D</div>\n  <div>E</div> <div>F</div>\n</div>'
ABC = '<div class="container">\n  <div class="a">A</div>\n  <div>B</div>\n  <div>C</div>\n  <div>D</div>\n</div>'

WRITING = [
    R("{ }", (3, 4), "A rule", "The selector says what to style. Inside the braces, each declaration is property: value; and ends with a semicolon.",
      "p {\n  color: red;\n  font-weight: bold;\n}", "<p>Red and bold</p>", words="syntax declaration selector semicolon braces"),
    R("/* */", (3, 13), "Comment", "A note for whoever reads the code. The browser ignores it.",
      "/* main colour */\np { color: green; }", "<p>Green</p>"),
    R('style=""', (3, 9), "Inline style", "Written on one element, with no selector. It affects only that element and beats the other two places.",
      "", '<h2 style="font-size: 24pt; color: teal">\n  Reviews\n</h2>', words="inline attribute location"),
    R("<style>", (3, 10), "Embedded style sheet", "CSS inside the page, in <head>. It works for this page only.",
      "", "<head>\n  <style>\n    h2 { color: teal; }\n  </style>\n</head>\n<body>\n  <h2>Reviews</h2>\n</body>", words="internal embedded location"),
    R("<link>", (3, 11), "External style sheet", "CSS in its own .css file, shared by many pages. The best choice: change one file and every page updates.",
      "", '<head>\n  <link rel="stylesheet" href="styles.css">\n</head>', pv=NOTHING.format("Nothing to see: it loads styles.css"), words="external file location"),
    R("@import", (3, 46), "Loads a font or another CSS file", "Goes at the top of the CSS file. Often used for Google Fonts.",
      "@import url('https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400&display=swap');\n\np { font-family: \"Roboto Slab\", serif; }",
      "<p>Roboto Slab from Google</p>", frames=(300,), words="google fonts"),
    R("&", (3, 27), "Rule inside a rule", "Nesting. & stands for the parent, so & p inside .card means .card p.",
      ".card {\n  border: 1px solid gray;\n  & p { color: crimson; }\n}", '<div class="card">\n  <p>Inside the card</p>\n</div>\n<p>Outside</p>', words="nested nesting"),
    R("--name  var()", (3, 51), "Variable", "Save a value once and reuse it. The name starts with two dashes, and var() reads it.",
      ":root { --main: #b829ea; }\n\nh3 { color: var(--main); }\np  { border: 2px solid var(--main); }", "<h3>Same colour</h3>\n<p>Same colour</p>", words="custom property variables"),
    R(":root", (3, 51), "The whole page", "Selects the <html> element. Variables go here so every rule can use them.",
      ":root {\n  --radius: 12px;\n}\ndiv {\n  border: 2px solid;\n  border-radius: var(--radius);\n  padding: 8px;\n}", "<div>Rounded</div>", words="variables html"),
    R("calc()", (3, 53), "Maths in a value", "Can mix units. Put spaces around + and -. A variable inside it still needs var(), which the slide leaves out.",
      ":root { --size: 40px; }\n\np {\n  font-size: calc(var(--size) / 2);\n}", "<p>20px text</p>", words="calculate"),
]

CASCADE = [
    R("Inheritance", (3, 29), "Children copy their parent", "Font, colour, list and text properties pass down. Layout, size, border, background and spacing don't.",
      "div {\n  color: crimson;\n  border: 1px solid gray;\n}", "<div>\n  Parent\n  <p>Red too, but no border</p>\n</div>", words="cascade inherit"),
    R("inherit", (3, 29), "Copy the parent's value", "Forces a property to pass down when it normally wouldn't.",
      "div { border: 2px solid teal; padding: 6px; }\np   { border: inherit; }", "<div>\n  <p>Same border as my parent</p>\n</div>", words="cascade"),
    R("Specificity", (3, 30), "The more exact rule wins", "From strongest: inline style, then #id, then .class and [attribute], then element.",
      "#me   { color: green; }\n.note { color: blue; }\np     { color: red; }", '<p id="me" class="note">Green: id wins</p>\n<p class="note">Blue: class beats p</p>\n<p>Red</p>', words="cascade priority override"),
    R("Location", (3, 32), "On a tie, the last rule wins", "Only when both rules are equally specific.",
      "p { color: red; }\np { color: blue; }", "<p>Blue, because it comes last</p>", words="cascade order"),
]

SELECTORS = [
    R("p", (3, 13), "Element", "Every element with that tag name.", "p { color: crimson; }", "<h3>Title</h3>\n<p>One</p>\n<p>Two</p>", words="tag type"),
    R("*", (3, 13), "Everything", "The universal selector.", "* { color: teal; }", "<h3>Title</h3>\n<p>Text</p>", words="universal all"),
    R("h3, p", (3, 13), "Several at once", "Commas group selectors that share the same rule.", "h3, p { color: crimson; }", "<h3>Title</h3>\n<p>Text</p>\n<div>Not me</div>", words="comma group"),
    R(".name", (3, 14), "Class", "Every element with that class. An element can have several classes, separated by spaces.",
      ".orange { background-color: orange; }\n.circle {\n  border-radius: 50%;\n  width: 50px;\n  height: 50px;\n}",
      '<div class="orange">orange</div>\n<div class="circle orange"></div>', words="dot"),
    R("#name", (3, 14), "Id", "The one element with that id. An id is used once per page.",
      "#first { color: seagreen; }", '<p id="first">First</p>\n<p>Second</p>', words="hash"),
]

ATTRIBUTES = [
    R("[title]", (3, 17), "Has the attribute", "Whatever its value is.", "[title] { color: crimson; }", '<p title="Hi">Has a title</p>\n<p>No title</p>', words="attribute"),
    R('[title="x"]', (3, 17), "Is exactly", "The whole value must match.", 'a[title="posts"] { color: crimson; }',
      '<a href="a.html" title="posts">posts</a><br>\n<a href="b.html" title="my posts">my posts</a>', words="attribute equals"),
    R('[title~="x"]', (3, 17), "Contains the whole word", "Looks for one word in a list separated by spaces. The slide's example has two words in the quotes, which never matches.",
      '[title~="City"] { color: crimson; }', '<p title="Countries City">Has the word City</p>\n<p title="Cityscape">Only part of a word</p>', words="attribute"),
    R('[href^="x"]', (3, 17), "Starts with", "Useful for email or outside links.", 'a[href^="mailto"] { color: crimson; }',
      '<a href="mailto:me@example.com">Email</a><br>\n<a href="a.html">Page</a>', words="attribute begins"),
    R('[src*="x"]', (3, 17), "Contains the text", "Anywhere in the value, even inside a word.", 'a[href*="example"] { color: crimson; }',
      '<a href="https://www.example.com">Example</a><br>\n<a href="https://www.test.com">Test</a>', words="attribute substring"),
    R('[href$="x"]', (3, 17), "Ends with", "Handy for file types.",
      'a[href$=".pdf"] {\n  background: url(pdf_icon.svg)\n    no-repeat left center;\n  padding-left: 19px;\n}', '<a href="abc.html">First link</a><br>\n<a href="sample.pdf">One PDF</a>', words="attribute pdf"),
]

STATES = [
    R("a:link", (3, 20), "Link not visited yet", "Write link rules in this order: link, visited, hover, active.", "a:link { color: green; }", '<a href="new-page.html">New page</a>', words="pseudo-class"),
    R("a:visited", (3, 20), "Link already visited", "Browsers only let you change its colours, for privacy.", "a:visited { color: orange; }", '<a href="old-page.html">Old page</a>',
      pv='<span style="color:orange;text-decoration:underline">Old page</span>', note="Drawn as if you had opened it.", words="pseudo-class"),
    R(":hover", (3, 20), "Mouse is over it", "Works on any element, not only links.", "p:hover { background-color: gold; }", "<p>Point at me</p>", words="pseudo-class mouse"),
    R(":active", (3, 20), "Being clicked", "Only while the mouse button is down.", "button:active {\n  background-color: crimson;\n  color: white;\n}", "<button>Hold me down</button>", words="pseudo-class click press"),
    R(":first-child", (3, 20), "First inside its parent", "", "li:first-child { color: crimson; }", "<ul>\n  <li>One</li>\n  <li>Two</li>\n  <li>Three</li>\n</ul>", words="pseudo-class"),
    R(":last-child", (3, 24), "Last inside its parent", "", "li:last-child { color: crimson; }", "<ul>\n  <li>One</li>\n  <li>Two</li>\n  <li>Three</li>\n</ul>", words="pseudo-class"),
    R(":nth-child()", (3, 57), "By position", "A number, or a pattern: 2n or even for every second one, 2n-1 or odd for the others. Used for striped tables.",
      "tr:nth-child(even) {\n  background-color: lightgray;\n}", "<table>\n  <tr><td>Row 1</td></tr>\n  <tr><td>Row 2</td></tr>\n  <tr><td>Row 3</td></tr>\n  <tr><td>Row 4</td></tr>\n</table>", words="pseudo-class zebra stripes even odd"),
    R(":first-letter", (3, 20), "First letter", "Selects part of an element. Also written ::first-letter.", "p:first-letter {\n  font-size: 32px;\n  color: crimson;\n}", "<p>Once upon a time</p>", words="pseudo-element"),
    R(":first-line", (3, 20), "First line", "Changes with the width of the box. Also written ::first-line.", "p:first-line { font-weight: bold; }",
      "<p>Only the first line of this longer paragraph is bold, however wide the box is.</p>", words="pseudo-element"),
    R(":is()", (3, 20), "Any of these", "Shorter than repeating the same ending for each selector.", ":is(h3, p):hover { color: crimson; }", "<h3>Point at me</h3>\n<p>Or me</p>\n<div>Not me</div>", words="pseudo-class"),
    R("::placeholder", (3, 58), "Hint inside a field", "Styles the placeholder text, not what people type.", "::placeholder { color: crimson; }", '<input placeholder="Your name">', words="pseudo-element form"),
]

FAMILY = [
    R("div p", (3, 25), "Descendant", "A space means anywhere inside, however deep.", "div p { color: crimson; }",
      "<div>\n  <p>Inside</p>\n  <section>\n    <p>Deeper inside</p>\n  </section>\n</div>\n<p>Outside</p>", words="space contextual combinator"),
    R("div > p", (3, 25), "Child", "Directly inside, one level only.", "div > p { color: crimson; }",
      "<div>\n  <p>Child</p>\n  <section>\n    <p>Grandchild</p>\n  </section>\n</div>", words="contextual combinator"),
    R("h3 + p", (3, 25), "Next sibling", "Only the element right after it, in the same parent.", "h3 + p { color: crimson; }", "<h3>Title</h3>\n<p>Right after</p>\n<p>Not this one</p>", words="adjacent contextual combinator"),
    R("h3 ~ p", (3, 25), "All later siblings", "Every matching element after it in the same parent.", "h3 ~ p { color: crimson; }", "<p>Before</p>\n<h3>Title</h3>\n<p>After</p>\n<p>Also after</p>", words="general sibling contextual combinator"),
]

VALUES = [
    R("red", (3, 6), "Colour by name", "Such as red, hotpink or teal.", "p { color: red; }", "<p>red</p>", words="color colour name"),
    R("#FF69B4", (3, 6), "Hexadecimal colour", "Two digits each for red, green and blue, from 00 to FF.", "p { color: #FF69B4; }", "<p>#FF69B4</p>", words="hex color colour hexadecimal"),
    R("rgb()", (3, 6), "Red, green, blue", "Each from 0 to 255.", "p { color: rgb(255, 0, 0); }", "<p>Red</p>", words="color colour"),
    R("rgba()", (3, 6), "RGB you can see through", "The last number is alpha: 0 is invisible, 1 is solid.", "p { background-color: rgba(255, 0, 0, 0.3); }", "<p>30% red</p>", words="color colour alpha transparent opacity"),
    R("hsl()  hsla()", (3, 6), "Hue, saturation, lightness", "Hue is 0 to 360 around the colour wheel. Lightness 0% is black and 100% is white. hsla adds alpha.",
      "p   { color: hsl(330, 80%, 50%); }\ndiv { color: hsla(330, 80%, 50%, 0.5); }", "<p>hsl</p>\n<div>hsla, half see-through</div>", words="color colour"),
    R("px", (3, 7), "Pixels", "A fixed size.", "div {\n  width: 100px;\n  background-color: gold;\n}", "<div>100px</div>", words="unit absolute"),
    R("em", (3, 7), "Times the font size", "2em is twice the element's font size. For font-size itself, it uses the parent's, so nested ones multiply.", "p { font-size: 2em; }", "<p>2em</p>\n<div>Normal</div>", words="unit relative"),
    R("rem", (3, 48), "Times the page's font size", "Always based on <html>, so nesting doesn't change it.", "div { font-size: 2em; }\np   { font-size: 1rem; }", "<div>\n  2em\n  <p>1rem, still normal</p>\n</div>", words="unit relative root"),
    R("%", (3, 42), "Part of the parent", "For width, 50% is half the parent's width.", "div {\n  width: 50%;\n  background-color: gold;\n}", "<div>50%</div>", words="unit relative percent"),
    R("vw", (3, 7), "Part of the window's width", "1vw is 1% of the window.", "div {\n  width: 50vw;\n  background-color: gold;\n}", "<div>50vw</div>", frames=(300, 180), words="unit relative viewport"),
    R("in  cm  pt", (3, 7), "Real-world sizes", "Inches, centimetres and points. 72pt is one inch. Best for printing.", ".a { width: 1in; }\n.b { width: 1cm; }\n.c { width: 72pt; }",
      '<div class="a">1in</div>\n<div class="b">1cm</div>\n<div class="c">72pt</div>', helper=":where(div){background:gold;margin:0 0 4px}", words="unit absolute inch centimeter point"),
]

TEXT = [
    R("color", (3, 6), "Text colour", "For the colour behind the text, use background-color.", "p { color: crimson; }", "<p>Crimson text</p>", words="colour"),
    R("font-family", (3, 44), "Which font", "List several, called a font stack: the browser uses the first one it has. End with serif, sans-serif, monospace, cursive or fantasy.",
      "p {\n  font-family: Cambria, Georgia,\n    \"Times New Roman\", serif;\n}\ndiv { font-family: monospace; }", "<p>A serif font</p>\n<div>A monospace font</div>", words="font stack typeface"),
    R("font-size", (3, 48), "Text size", "em, rem and % adapt to different screens better than px.", "p { font-size: 1.5rem; }", "<p>Bigger</p>\n<div>Normal</div>", words="font"),
    R("font-weight", (3, 49), "Thickness", "normal, bold, bolder, lighter, or 100 to 900. 400 is normal and 700 is bold.", "p { font-weight: 700; }", "<p>700</p>\n<div>400</div>", words="font bold"),
    R("font-style", (3, 43), "Italic", "normal or italic.", "p { font-style: italic; }", "<p>Slanted text</p>", words="font"),
    R("font-variant", (3, 43), "Small capitals", "small-caps turns small letters into small capitals.", "p { font-variant: small-caps; }", "<p>Small Capitals</p>", words="font"),
    R("font", (3, 43), "All font settings in one", "In this order: style, weight, size, family. Size and family are required.", "p { font: italic bold 20px Georgia, serif; }", "<p>All in one line</p>", words="shorthand"),
    R("line-height", (3, 50), "Space between lines", "1.5 means one and a half times the font size.", "p { line-height: 2; }", "<p>These lines are further apart than they normally would be.</p>", words="spacing text"),
    R("text-align", (3, 50), "Left, centre or right", "left, center or right. Goes on the block that holds the text.", "p   { text-align: center; }\ndiv { text-align: right; }", "<p>center</p>\n<div>right</div>", words="centre center align"),
    R("text-indent", (3, 50), "Space before the first line", "", "p { text-indent: 4em; }", "<p>Only the first line of this paragraph starts further in than the rest.</p>", words="paragraph"),
    R("letter-spacing", (3, 50), "Space between letters", "", "p { letter-spacing: 3px; }", "<p>Spread out</p>"),
    R("text-transform", (3, 50), "Capital or small letters", "uppercase or lowercase. The HTML itself doesn't change.", "p { text-transform: uppercase; }", "<p>Now in capitals</p>", words="capitals"),
    R("text-decoration", (3, 50), "Underline", "underline adds a line. none removes it, for example from links.", "p { text-decoration: underline; }\na { text-decoration: none; }", '<p>Underlined</p>\n<a href="a.html">Link with no line</a>', words="link"),
    R("vertical-align", (3, 50), "Up or down beside text", "top, middle or bottom, for an image or other inline element in a line, or for a table cell.",
      ".t { vertical-align: top; }\n.m { vertical-align: middle; }\n.b { vertical-align: bottom; }",
      '<p><img class="t" src="logo.png" alt="" width="40"> top</p>\n<p><img class="m" src="logo.png" alt="" width="40"> middle</p>\n<p><img class="b" src="logo.png" alt="" width="40"> bottom</p>', words="image"),
    R("list-style-type", (2, 29), "Bullet shape", "disc, circle or square.", "ul { list-style-type: square; }", "<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>", words="list bullets"),
]

BOXES = [
    R("background-color", (3, 15), "Colour behind the element", "Covers the content and the padding, not the margin.", "p { background-color: gold; }", "<p>Gold behind me</p>", words="colour"),
    R("background", (3, 18), "Background in one line", "Colour, image, repeat and position together. no-repeat shows the image once.",
      "p {\n  background: gold url(pdf_icon.svg)\n    no-repeat left center;\n  padding-left: 22px;\n}", "<p>Icon on the left</p>", words="image url shorthand"),
    R("margin", (3, 37), "Space outside the border", "One value for all sides, two for top/bottom and left/right, or four: top, right, bottom, left.",
      ".me { margin: 20px; }", '<div>Before</div>\n<div class="me">20px around me</div>\n<div>After</div>', helper=":where(div){background:#cfe8f7;border:1px solid #2b8fb8}", words="box model spacing"),
    R("padding", (3, 37), "Space inside the border", "Between the content and the border. Takes one to four values, like margin.",
      ".me { padding: 20px; }", '<div>No padding</div>\n<div class="me">20px inside me</div>', helper=":where(div){background:#cfe8f7;border:1px solid #2b8fb8;margin-bottom:6px}", words="box model spacing"),
    R("border", (3, 55), "Line around the box", "Width, style and colour, in any order. border: 0 removes it.", "p { border: 2px solid crimson; }", "<p>In a box</p>", words="box model solid"),
    R("border-bottom", (3, 58), "One side only", "Also border-top, border-left and border-right.", "p { border-bottom: 3px solid teal; }", "<p>Line underneath</p>", words="border side"),
    R("border-color", (3, 39), "Border colours", "Four values go top, right, bottom, left. Two go top/bottom, then right/left.",
      "p {\n  border: 5px solid;\n  border-color: red green orange blue;\n}", "<p>Four colours</p>", words="colour sides"),
    R("border-top-color", (3, 39), "Colour of one side", "Also border-right-color, border-bottom-color and border-left-color.", "p {\n  border: 5px solid lightgray;\n  border-top-color: red;\n}", "<p>Red on top</p>", words="colour side"),
    R("border-radius", (3, 15), "Rounded corners", "50% on a square makes a circle.", "div {\n  background-color: royalblue;\n  width: 60px;\n  height: 60px;\n}\n.soft  { border-radius: 10px; }\n.round { border-radius: 50%; }",
      '<div class="soft"></div><br>\n<div class="round"></div>', words="circle round"),
    R("box-shadow", (3, 52), "Shadow", "Right, down, blur, spread, then the colour.", "p {\n  box-shadow: 6px 5px 20px 1px\n    rgba(0, 0, 0, 0.4);\n  padding: 10px;\n}", '<p>Floating</p>\n<br>', words="drop shadow"),
    R("width  height", (3, 40), "Size of the content", "Padding, border and margin are added on top. They don't affect inline elements such as <span>.",
      "div {\n  width: 120px;\n  height: 50px;\n  background-color: gold;\n}", "<div>120 by 50</div>", words="size dimensions"),
    R("min-width  max-width", (3, 40), "Smallest and largest width", "Also min-height and max-height. max-width stops a flexible box from getting too wide.",
      "div {\n  width: 100%;\n  max-width: 150px;\n  background-color: gold;\n}", "<div>Never over 150px</div>", words="min-height max-height limit"),
    R("box-sizing", (3, 40), "What width includes", "content-box, the default, counts the content only, so padding and borders are added on top. With margins too, the slide's 200px box takes up 234px.",
      "div {\n  box-sizing: content-box;\n  width: 100px;\n  padding: 15px;\n  border: 2px solid;\n}", "<div>134px in total</div>", words="content-box total size"),
    R("overflow", (3, 41), "Content that doesn't fit", "visible lets it spill out, hidden cuts it, scroll always shows scroll bars, and auto shows them only when needed.",
      "div {\n  height: 45px;\n  width: 150px;\n  border: 1px solid;\n}\n.a { overflow: hidden; }\n.b { overflow: auto; }",
      '<div class="a">hidden: the rest of this long text is cut off at the edge</div>\n<br>\n<div class="b">auto: you can scroll to read the rest of this long text</div>', words="scroll hidden visible auto"),
    R("float", (3, 63), "Push to one side", "left or right, and text wraps around it. For page layouts, use flex or grid instead.",
      "img {\n  float: left;\n  margin-right: 10px;\n}", '<img src="logo.png" alt="" width="50">\n<p>The text wraps around the picture on its right side and then continues underneath it.</p>', words="wrap image"),
    R("display: block", (3, 59), "Takes its own line", "Makes an inline element, such as <label>, start on a new line and fill the width.", "label { display: block; }", '<label for="t">Title</label>\n<input id="t">', words="inline block"),
    R("display: none", (3, 83), "Not shown at all", "It leaves no empty space. Often used in media queries to hide things on phones.", ".ad { display: none; }", '<p>Before</p>\n<p class="ad">Advert</p>\n<p>After</p>', words="hide hidden"),
    R("cursor", (3, 58), "Mouse pointer shape", "pointer is the hand you see on links.", "button { cursor: pointer; }", "<button>Point at me</button>", words="mouse hand"),
    R("border-collapse", (3, 54), "Join table borders", "collapse makes cells share one line. separate is the default. Borders go on table, th and td; the slides say they can't go on tr.",
      "table, td { border: 1px solid; }\ntable { border-collapse: collapse; }", "<table>\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td>C</td><td>D</td></tr>\n</table>", words="table"),
    R("border-spacing", (3, 55), "Gap between table cells", "Works only when the borders aren't collapsed.", "table, td { border: 1px solid; }\ntable { border-spacing: 10px; }", "<table>\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td>C</td><td>D</td></tr>\n</table>", words="table"),
]

FLEX = [
    R("display: flex", (3, 65), "Turns flexbox on", "Goes on the container. Its direct children become flex items and line up in a row.", ".container { display: flex; }", ITEMS, helper=BOX, words="flexbox container"),
    R("flex-direction", (3, 65), "Which way items go", "row (default), row-reverse, column or column-reverse. This sets the main axis.", ".container {\n  display: flex;\n  flex-direction: row-reverse;\n}", ITEMS, helper=BOX, words="flexbox main axis column row"),
    R("flex-wrap", (3, 65), "Allow new lines", "nowrap (default) squeezes items onto one line. wrap moves them to the next line when they don't fit.",
      ".container {\n  display: flex;\n  flex-wrap: wrap;\n  width: 150px;\n}\n.container div { width: 60px; }", ITEMS, helper=CELL, words="flexbox wrap nowrap"),
    R("justify-content", (3, 66), "Position along the main axis", "flex-start, flex-end, center, space-between (gaps only between items) or space-around (gaps on both sides too).",
      ".container {\n  display: flex;\n  justify-content: space-between;\n}", ITEMS, helper=BOX, words="flexbox center align horizontal"),
    R("align-items", (3, 66), "Position across the main axis", "flex-start, flex-end, center or stretch (default). Top to bottom in a row. The slide also shows space-between and space-around, but browsers ignore those here.",
      ".container {\n  display: flex;\n  align-items: center;\n  height: 90px;\n}", ITEMS, helper=BOX, words="flexbox cross axis vertical center"),
    R("flex-basis", (3, 67), "Starting size of an item", "Before spare space is shared out. auto uses the item's width.", ".container { display: flex; }\n.a { flex-basis: 120px; }", ABC, helper=BOX, words="flexbox item"),
    R("flex-grow", (3, 67), "Share of the spare space", "0 (default) doesn't grow. An item with 2 gets twice the extra space of an item with 1.",
      ".container { display: flex; }\n.container div { flex-grow: 1; }\n.container .a { flex-grow: 2; }", ABC, helper=BOX, words="flexbox item"),
    R("flex-shrink", (3, 67), "How much it shrinks", "When there isn't enough room. 1 is the default, 2 shrinks faster and 0 never shrinks.",
      ".container {\n  display: flex;\n  width: 200px;\n}\n.container div { width: 100px; }\n.container .a { flex-shrink: 0; }", ABC, helper=CELL, words="flexbox item"),
    R("flex", (3, 67), "Size as a fraction", "On each item. flex: 2 takes twice the space of flex: 1.",
      ".container { display: flex; }\n.one { flex: 1; }\n.two { flex: 2; }", '<div class="container">\n  <div class="one">1</div>\n  <div class="two">2</div>\n</div>', helper=BOX, words="flexbox item fraction"),
]

GRID = [
    R("display: grid", (3, 68), "Turns grid on", "Goes on the container. Each direct child goes into a cell. Until you add columns, they stack.", ".container {\n  display: grid;\n  gap: 10px;\n}", ITEMS, helper=CELL, words="container"),
    R("gap", (3, 68), "Space between cells", "Not around the outside. grid-gap on slide 76 is the old name.", ".container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 10px;\n}", SIX, helper=CELL, words="grid-gap spacing"),
    R("grid-template-columns", (3, 69), "Columns", "One width for each column: px, %, em, fr, or auto to fill what's left.", ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: 50px auto 50px;\n}", SIX, helper=CELL, words="grid columns auto"),
    R("grid-template-rows", (3, 69), "Rows", "One height for each row. You often don't need it.", ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: 1fr 1fr 1fr;\n  grid-template-rows: 60px 30px;\n}", SIX, helper=CELL, words="grid rows"),
    R("fr", (3, 69), "Share of the space", "2fr is twice as wide as 1fr.", ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: 2fr 1fr 1fr;\n}", SIX, helper=CELL, words="grid fraction unit"),
    R("repeat()", (3, 70), "Repeat a pattern", "repeat(3, 1fr) is the same as 1fr 1fr 1fr.", ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: repeat(3, 1fr);\n}", SIX, helper=CELL, words="grid columns"),
    R("minmax()", (3, 71), "Smallest and largest size", "minmax(100px, 1fr) means at least 100px, then share the rest.", ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: minmax(100px, 1fr) 50px;\n}", SIX, helper=CELL, words="grid"),
    R("auto-fill", (3, 71), "As many columns as fit", "Leaves empty columns at the end if there are too few items.", ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns:\n    repeat(auto-fill, minmax(50px, 1fr));\n}", '<div class="container">\n  <div>A</div> <div>B</div>\n</div>', helper=CELL, words="grid responsive"),
    R("auto-fit", (3, 71), "Same, but fills the row", "Items stretch into the empty space instead of leaving it.", ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns:\n    repeat(auto-fit, minmax(50px, 1fr));\n}", '<div class="container">\n  <div>A</div> <div>B</div>\n</div>', helper=CELL, words="grid responsive"),
    R("grid-column-start  grid-column-end", (3, 72), "From line to line", "Count the lines, not the columns: 3 columns have 4 lines. From 1 to 3 covers two columns.",
      ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: repeat(3, 1fr);\n}\n.a {\n  grid-column-start: 1;\n  grid-column-end: 3;\n}", ABC, helper=CELL, words="grid placement line"),
    R("grid-column", (3, 72), "Both in one line", "start / end. 1 / span 2 means start at line 1 and cover two columns, the same as 1 / 3.",
      ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: repeat(3, 1fr);\n}\n.a { grid-column: 1 / span 2; }", ABC, helper=CELL, words="grid placement span"),
    R("grid-row", (3, 73), "Which row", "Works like grid-column. The other items fill the cells that are left.",
      ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: repeat(3, 1fr);\n}\n.a {\n  grid-row: 2;\n  grid-column: 2;\n}", ABC, helper=CELL, words="grid placement"),
    R("grid-template-areas  grid-area", (3, 76), "Name the areas", "Draw the layout with names, one pair of quotes per row. A dot is an empty cell. grid-area puts an item in its place.",
      '.container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: 60px 1fr;\n  grid-template-areas:\n    "top  top"\n    "side main"\n    ".    foot";\n}\n.t { grid-area: top; }\n.s { grid-area: side; }\n.m { grid-area: main; }\n.f { grid-area: foot; }',
      '<div class="container">\n  <div class="t">top</div>\n  <div class="s">side</div>\n  <div class="m">main</div>\n  <div class="f">foot</div>\n</div>', helper=CELL, words="grid named layout"),
    R("align-items  justify-items", (3, 74), "Position of every item in its cell", "Go on the container. align is up and down, justify is left and right: start, center, end or stretch (default).",
      ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: 50px 50px;\n  align-items: center;\n  justify-items: center;\n}", SIX, helper=CELL, words="grid center"),
    R("align-self  justify-self", (3, 74), "Position of one item in its cell", "Go on the item. Same values.",
      ".container {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: repeat(2, 1fr);\n  grid-template-rows: 50px 50px;\n}\n.a {\n  align-self: end;\n  justify-self: end;\n}", ABC, helper=CELL, words="grid"),
]

RESPONSIVE = [
    R("@media", (3, 82), "Rules for some screens only", "The rules inside apply only when the condition is true. max-width means this wide or narrower.",
      "p { background-color: gold; }\n\n@media only screen and (max-width: 200px) {\n  p { background-color: lightgreen; }\n}", "<p>Look at my colour</p>", frames=(300, 180), words="media query responsive max-width phone"),
    R("and", (3, 83), "Between two widths", "Joins conditions; all must be true. This is how you target tablets: 481px to 768px on the slide.",
      "p { background-color: gold; }\n\n@media only screen and (min-width: 200px)\n  and (max-width: 280px) {\n  p { background-color: lightgreen; }\n}", "<p>Look at my colour</p>", frames=(300, 240, 160), words="media query min-width tablet"),
    R('media=""', (3, 83), "A separate file per screen", "Put the condition on <link> instead of writing @media in the CSS.", "",
      '<link rel="stylesheet" href="mobile.css"\n  media="screen and (max-width: 480px)">\n<link rel="stylesheet" href="desktop.css"\n  media="screen and (min-width: 769px)">', pv=NOTHING.format("Nothing to see: it chooses which file to use"), words="media query link"),
    R("viewport", (3, 81), "Fit the page to the phone", "Without it, phones shrink the page as if it were on a computer. width sets the viewport's size and initial-scale the zoom.", "",
      '<meta name="viewport"\n  content="width=device-width, initial-scale=1">', pv=NOTHING.format("Nothing to see: this is a setting"), words="meta responsive mobile"),
    R("max-width: 100%", (3, 84), "Pictures that shrink", "The picture never gets wider than its box.", "img { max-width: 100%; }", '<img src="logo.png" alt="Logo">', frames=(240, 90), words="responsive image"),
]

SECTIONS = [
    ("writing", "Writing CSS", "How a rule is written and where CSS can go.", WRITING),
    ("cascade", "Which rule wins", "What happens when several rules set the same thing.", CASCADE),
    ("selectors", "Selectors", "The part before the braces: which elements to style.", SELECTORS),
    ("attributes", "Attribute selectors", "Choose elements by what's written in their tag. They work with any attribute.", ATTRIBUTES),
    ("states", "States and positions", "Pseudo-classes and pseudo-elements.", STATES),
    ("family", "Family selectors", "Choose elements by where they are in the HTML.", FAMILY),
    ("values", "Colours and units", "What you can write as a value.", VALUES),
    ("text", "Text and fonts", "", TEXT),
    ("boxes", "Boxes and tables", "From the inside out, every box has content, padding, border and margin. In some previews the boxes are coloured in for you.", BOXES),
    ("flex", "Flexbox", "Layout in one direction, a row or a column. The blue colours are added here so you can see the boxes.", FLEX),
    ("grid", "Grid", "Layout in rows and columns. The blue colours are added here so you can see the boxes.", GRID),
    ("responsive", "Responsive design", "Pages that fit any screen.", RESPONSIVE),
]
