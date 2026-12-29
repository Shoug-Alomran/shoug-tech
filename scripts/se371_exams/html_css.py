"""Chapters 2 and 3, and the Quiz 1 practice."""
from .kit import clean, css, el, f, fn, page, question, raw, step

LABELS = """
var inputs = [].slice.call(doc.querySelectorAll("form input, form select, form textarea")).filter(function (i) {
  return !/^(submit|reset|button|image|hidden|radio|checkbox)$/.test(i.getAttribute("type") || "");
});
if (!inputs.length) return { msg: "There are no form fields to label yet." };
for (var i = 0; i < inputs.length; i++) {
  var id = inputs[i].id;
  if (inputs[i].closest("label")) continue;
  if (!id) return { el: inputs[i], msg: "This field has no id, so a label can't point at it." };
  if (!doc.querySelector('label[for="' + id + '"]')) return { el: inputs[i], msg: 'No label has for="' + id + '".' };
}
"""

COLUMNS = """
var rows = [].slice.call(doc.querySelectorAll("table tr")), carry = [];
if (rows.length < 2) return { msg: "The table needs its rows first." };
for (var r = 0; r < rows.length; r++) {
  var width = 0, next = [];
  for (var c = 0; c < carry.length; c++) if (carry[c] > 0) { width++; next.push(carry[c] - 1); }
  [].forEach.call(rows[r].children, function (cell) {
    var span = +(cell.getAttribute("colspan") || 1);
    width += span;
    for (var k = 0; k < span; k++) next.push(+(cell.getAttribute("rowspan") || 1) - 1);
  });
  if (width !== 4) return { el: rows[r], msg: "This row fills " + width + " columns, but the table has 4. Check its colspan and rowspan." };
  carry = next;
}
"""

SKELETON = [
    raw(r"^\s*<!doctype html>", "The file must start with <!DOCTYPE html>."),
    el("html", {"lang": "en"}),
    el("head meta[charset]", {"charset": "utf-8"}),
    el('head meta[name="viewport"]', {"content": "~width=device-width"}),
]
BANG = "Generate the HTML skeleton: type `!` (Shift + 1), then press Enter or Tab."

html_quiz = [
    question(
        "A page from an empty file", "Write",
        "`index.html` is empty. Build a small page about Riyadh Season.",
        [f("index.html")],
        [
            step(BANG, *SKELETON),
            step("Change the page title to `Riyadh Season`.", el("head title", text="Riyadh Season")),
            step("In the body, add a level 1 heading that says `Riyadh Season`.", el("body h1", text="Riyadh Season", max=1)),
            step("Under it, write two paragraphs about the event, each in its own tag.", el("body p", text=r"~\w+\s+\w+", n=2)),
            step("Add a level 2 heading that says `Top zones`.", el("body h2", text="Top zones")),
            step("Under that heading, add a bulleted list with three zones.", el("body ul", max=1), el("body ul > li", text=r"~\w", n=3)),
            step("End the page with a footer that has your name and the copyright symbol, written as a character entity.",
                 el("body footer", text=r"~[a-z\u0600-\u06ff]{2,}"),
                 raw(r"<footer[\s\S]*(&copy;|&#169;|&#xa9;)[\s\S]*</footer", "The footer has no copyright entity.")),
            clean(),
        ],
        {"index.html": page("""
  <h1>Riyadh Season</h1>
  <p>Riyadh Season is a yearly festival in the capital.</p>
  <p>It has concerts, games, food and shows for every age.</p>
  <h2>Top zones</h2>
  <ul>
    <li>Boulevard City</li>
    <li>Boulevard World</li>
    <li>Al Suwaidi Park</li>
  </ul>
  <footer>
    <p>&copy; 2026 Shoug Alomran</p>
  </footer>""", "Riyadh Season")}),
    question(
        "Links, images and entities", "Write",
        "Complete the body of this travel page. Use the exact link texts and paths given in the steps.",
        [f("index.html", page("  <h1>Visit AlUla</h1>\n  \n", "Visit AlUla"))],
        [
            step("Add a `nav` holding a link `Home` that opens `index.html`.", el("nav a", {"href": "index.html"}, "Home")),
            step("In the same `nav`, add a link `Places` that jumps to the section with the id `places` on this page.",
                 el("nav a", {"href": "#places"}, "Places"), el("section#places")),
            step("In the same `nav`, add a link `Contact` that opens an email to `info@alula.sa`.",
                 el("nav a", {"href": r"~^mailto:\s*info@alula\.sa"}, "Contact")),
            step("Inside the `places` section, show the image `alula.jpg` from the `images` folder, 300 pixels wide, with an alternative text.",
                 el("section#places img", {"src": r"~^(\./)?images/alula\.jpg$", "width": r"~^300(px)?$", "alt": r"~\S"})),
            step("Put that image in a `figure` with the caption `Elephant Rock`.",
                 el("figure img"), el("figure figcaption", text="Elephant Rock")),
            step("Add a link `Official site` to `https://www.experiencealula.com`.",
                 el("body a", {"href": r"~^https://www\.experiencealula\.com/?$"}, "Official site")),
            step("Add a paragraph that shows this text on the page, tags included: `The <nav> tag holds links.`",
                 el("body p", text="The <nav> tag holds links.",
                    miss="The browser does not show that text. < and > need character entities.")),
            clean(),
        ],
        {"index.html": page("""
  <h1>Visit AlUla</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="#places">Places</a>
    <a href="mailto:info@alula.sa">Contact</a>
  </nav>
  <section id="places">
    <figure>
      <img src="images/alula.jpg" alt="Elephant Rock at sunset" width="300">
      <figcaption>Elephant Rock</figcaption>
    </figure>
  </section>
  <a href="https://www.experiencealula.com">Official site</a>
  <p>The &lt;nav&gt; tag holds links.</p>""", "Visit AlUla")}),
    question(
        "A schedule with merged cells", "Write",
        "Write the table below. It has four columns, and some cells cover more than one row or column.\n\n"
        "| Time | Sunday | Monday | Tuesday |\n| 9:00 | 2v SE371 | CS331 | CYS401 |\n"
        "| 10:00 | 2> MATH221 |\n| 11:00 | 3> Lunch break |",
        [f("index.html", page("  <h1>My week</h1>\n  \n", "Schedule"))],
        [
            step("Create a table with a `thead` and a `tbody`.", el("table thead"), el("table tbody")),
            step("In the `thead`, add one row of header cells: `Time`, `Sunday`, `Monday`, `Tuesday`.",
                 el("thead tr", max=1), el("thead th", text="~^(time|sunday|monday|tuesday)$", n=4, max=4)),
            step("In the `tbody`, add three rows that start with `9:00`, `10:00` and `11:00`.",
                 el("tbody tr", n=3, max=3), el("tbody tr > :first-child", text="~^(9|10|11):00$", n=3, miss="The rows do not start with 9:00, 10:00 and 11:00 yet.")),
            step("`SE371` covers the 9:00 and 10:00 rows.", el("tbody td", {"rowspan": "2"}, "SE371")),
            step("`MATH221` covers Monday and Tuesday.", el("tbody td", {"colspan": "2"}, "MATH221")),
            step("`Lunch break` covers all three days.", el("tbody td", {"colspan": "3"}, "Lunch break")),
            step("Fill in `CS331` and `CYS401`, and make every row add up to four columns.",
                 el("tbody td", text="CS331"), el("tbody td", text="CYS401"), fn(COLUMNS)),
            clean(),
        ],
        {"index.html": page("""
  <h1>My week</h1>
  <table border="1">
    <thead>
      <tr>
        <th>Time</th>
        <th>Sunday</th>
        <th>Monday</th>
        <th>Tuesday</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>9:00</td>
        <td rowspan="2">SE371</td>
        <td>CS331</td>
        <td>CYS401</td>
      </tr>
      <tr>
        <td>10:00</td>
        <td colspan="2">MATH221</td>
      </tr>
      <tr>
        <td>11:00</td>
        <td colspan="3">Lunch break</td>
      </tr>
    </tbody>
  </table>""", "Schedule")}, target=True),
    question(
        "A form that validates itself", "Write",
        "Write a project request form that uses HTML5 validation only, with no JavaScript. Give every field a `name`.",
        [f("index.html", page("  <h1>Request a project</h1>\n  \n", "Project request"))],
        [
            step("Create a form that sends its data to `/projects` with the method that hides the data from the address bar.",
                 el("form", {"action": "/projects", "method": "post"})),
            step("Add a required text field named `firstname` that accepts at most 30 characters.",
                 el('form input[name="firstname"]', {"type": "text", "required": True, "maxlength": "30"})),
            step("Add a required email field named `email`.", el('form input[name="email"]', {"type": "email", "required": True})),
            step("Add a text or tel field named `phone` whose `pattern` accepts only digits, 10 to 14 of them, and whose tooltip says `10 to 14 digits`.",
                 el('form input[name="phone"]', {"pattern": r"~^\^?(\[0-9\]|\\d)\{10,14\}\$?$"}),
                 el('form input[name="phone"]', {"title": "10 to 14 digits"})),
            step("Add a drop-down list named `region` with the options `Riyadh`, `Mecca` and `Tabuk`.",
                 el('form select[name="region"]'), el('form select[name="region"] option', text="~^(riyadh|mecca|tabuk)$", n=3)),
            step("Add an optional multi-line field named `description`.",
                 el('form textarea[name="description"]'),
                 fn('var t = doc.querySelector("textarea"); if (!t) return {msg: "There is no multi-line field yet."}; if (t.hasAttribute("required")) return {el: t, msg: "This field should be optional."};')),
            step("Link every field above to its own label.", fn(LABELS)),
            step("Add a button that submits the form and one that clears it.",
                 el('form input[type="submit"], form button[type="submit"], form button:not([type])'),
                 el('form input[type="reset"], form button[type="reset"]', miss="No button clears the form.")),
            clean(),
        ],
        {"index.html": page("""
  <h1>Request a project</h1>
  <form action="/projects" method="post">
    <label for="firstname">First name</label>
    <input type="text" id="firstname" name="firstname" maxlength="30" required>

    <label for="email">Email</label>
    <input type="email" id="email" name="email" required>

    <label for="phone">Phone</label>
    <input type="text" id="phone" name="phone" pattern="[0-9]{10,14}" title="10 to 14 digits">

    <label for="region">Region</label>
    <select id="region" name="region">
      <option value="riyadh">Riyadh</option>
      <option value="mecca">Mecca</option>
      <option value="tabuk">Tabuk</option>
    </select>

    <label for="description">Project description</label>
    <textarea id="description" name="description"></textarea>

    <input type="submit" value="Send">
    <input type="reset" value="Clear">
  </form>""", "Project request")}),
    question(
        "Find the mistakes", "Fix the bugs",
        "A classmate wrote this page and it does not work properly. Correct the file itself; do not rewrite it from scratch.",
        [f("index.html", page("""
  <h1>Join the club<h1>
  <img scr="images/club.png" alt="Club logo">
  <ul>
    <li>Workshops</li>
    <li>Trips
    <li>Competitions</li>
  </ul>
  <form action="/join" method="get">
    <label for="user">Username</label>
    <input type="text" id="username" name="username">
    <label for="pass">Password</label>
    <input type="text" id="pass" name="pass">
    <p>Level:
      <input type="radio" name="junior" value="junior"> Junior
      <input type="radio" name="senior" value="senior"> Senior
    </p>
    <input type="submit" value="Join">
  <form>""", "Club"))],
        [
            step("Close the heading properly.", el("h1", text="Join the club", max=1)),
            step("Make the logo load.", el("img", {"src": "images/club.png"})),
            step("Clicking the text `Username` must put the cursor in the username field.",
                 fn('var i = doc.querySelector("form input[name=username]"), l = doc.querySelectorAll("form label")[0]; if (!i || !l) return {msg: "The username field or its label is missing."}; if (!i.id || l.getAttribute("for") !== i.id) return {el: l, msg: "This label does not point at the username field."};')),
            step("The password must be hidden while typing, and must not show in the address bar after submitting.",
                 el('form input[name="pass"]', {"type": "password"}), el("form", {"method": "post"})),
            step("Only one level can be chosen at a time.",
                 fn('var r = doc.querySelectorAll("form input[type=radio]"); if (r.length !== 2) return {msg: "Keep the two radio buttons."}; if (!r[0].name || r[0].name !== r[1].name) return {el: r[1], msg: "These radio buttons are not in the same group."};')),
            clean("Fix the tags that are not closed properly: the page must have no errors left."),
        ],
        {"index.html": page("""
  <h1>Join the club</h1>
  <img src="images/club.png" alt="Club logo">
  <ul>
    <li>Workshops</li>
    <li>Trips</li>
    <li>Competitions</li>
  </ul>
  <form action="/join" method="post">
    <label for="username">Username</label>
    <input type="text" id="username" name="username">
    <label for="pass">Password</label>
    <input type="password" id="pass" name="pass">
    <p>Level:
      <input type="radio" name="level" value="junior"> Junior
      <input type="radio" name="level" value="senior"> Senior
    </p>
    <input type="submit" value="Join">
  </form>""", "Club")}),
]

LINK = '<link rel="stylesheet" href="styles.css">'

css_quiz = [
    question(
        "Selectors and the box model", "Write",
        "The page is ready but has no style. Link the empty stylesheet, then write one rule per step with the selector it describes.",
        [f("styles.css"), f("index.html", page("""
  <h1>Study tips</h1>
  <p id="intro">Small habits beat long nights.</p>
  <p class="note">Quiz 1 covers HTML and CSS.</p>
  <p class="note">Bring your laptop charger.</p>
  <a href="index.html">Read more</a>""", "Study tips"))],
        [
            step("In the head of `index.html`, link the external file `styles.css`.",
                 el("head link", {"rel": "stylesheet", "href": r"~^(\./)?styles\.css$"}, file="index.html")),
            step("Every element on the page (universal selector): count padding and border inside the width.", css("*", {"box-sizing": "border-box"})),
            step("`body`: font Arial with `sans-serif` as the fallback, and no margin.",
                 css("body", {"font-family": ["Arial, sans-serif", "Arial, Helvetica, sans-serif"]}), css("body", {"margin": "0"})),
            step("The `h1`: centred and shown in capital letters.", css(["h1", "body h1"], {"text-align": "center"}), css(["h1", "body h1"], {"text-transform": "uppercase"})),
            step("The element with the id `intro`: text size 18px, in the colour `#444444`.",
                 css(["#intro", "p#intro"], {"font-size": "18px"}), css(["#intro", "p#intro"], {"color": "#444444"})),
            step("Elements with the class `note`: padding of 10px top and bottom and 20px left and right, plus a 4px solid orange border on the left side only.",
                 css([".note", "p.note"], {"padding": "10px 20px"}), css([".note", "p.note"], {"border-left": "4px solid orange"})),
            step("Links: no underline normally, and underlined while the mouse is over them.",
                 css(["a", "a:link"], {"text-decoration": "none"}), css("a:hover", {"text-decoration": "underline"})),
            clean("Leave no CSS errors: every rule has its braces, colons and semicolons."),
        ],
        {"styles.css": """
* {
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  margin: 0;
}

h1 {
  text-align: center;
  text-transform: uppercase;
}

#intro {
  font-size: 18px;
  color: #444444;
}

.note {
  padding: 10px 20px;
  border-left: 4px solid orange;
}

a {
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}""", "index.html": page("""
  <h1>Study tips</h1>
  <p id="intro">Small habits beat long nights.</p>
  <p class="note">Quiz 1 covers HTML and CSS.</p>
  <p class="note">Bring your laptop charger.</p>
  <a href="index.html">Read more</a>""", "Study tips", LINK)}, target=True),
    question(
        "Boxes and zebras", "Write",
        "Style the customers table in `styles.css`. `index.html` is linked already and can't be edited.",
        [f("styles.css"), f("index.html", page("""
  <table id="customers">
    <thead>
      <tr><th>Name</th><th>City</th></tr>
    </thead>
    <tbody>
      <tr><td>Sara</td><td>Riyadh</td></tr>
      <tr><td>Khalid</td><td>Jeddah</td></tr>
      <tr><td>Noura</td><td>Abha</td></tr>
      <tr><td>Faisal</td><td>Tabuk</td></tr>
    </tbody>
  </table>""", "Customers", LINK), True)],
        [
            step("Use the table's id: borders collapsed into one, and as wide as its parent.",
                 css(["#customers", "table#customers"], {"border-collapse": "collapse"}), css(["#customers", "table#customers"], {"width": "100%"})),
            step("Both `td` and `th`: a 1px solid border in the colour `#dddddd`, and 8px of padding.",
                 *[css([s, "#customers " + s, "table " + s], {"border": "1px solid #dddddd"}) for s in ("td", "th")],
                 css(["td", "#customers td", "table td"], {"padding": "8px"})),
            step("`th` only: 12px of padding at the top and at the bottom, text aligned left, white text on a `darkgreen` background.",
                 css(["th", "#customers th", "table th"], {"padding-top": "12px", "padding-bottom": "12px"}),
                 css(["th", "#customers th", "table th"], {"text-align": "left"}),
                 css(["th", "#customers th", "table th"], {"color": ["white", "#fff"]}),
                 css(["th", "#customers th", "table th"], {"background-color": "darkgreen"})),
            step("Even rows get the background `#f2f2f2`.",
                 css(r"~tr:nth-child\(even\)$", {"background-color": "#f2f2f2"}, name="even rows")),
            step("The row under the mouse gets the background `lightyellow`.",
                 css(r"~tr:hover$", {"background-color": "lightyellow"}, name="a hovered row")),
            clean("Leave no CSS errors: every rule has its braces, colons and semicolons."),
        ],
        {"styles.css": """
#customers {
  border-collapse: collapse;
  width: 100%;
}

td, th {
  border: 1px solid #dddddd;
  padding: 8px;
}

th {
  padding-top: 12px;
  padding-bottom: 12px;
  text-align: left;
  color: white;
  background-color: darkgreen;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}

tr:hover {
  background-color: lightyellow;
}"""}, target=True),
    question(
        "Book cards with flex and grid", "Write",
        "Lay out this book shop. Each card is a flex box, and the cards sit in a grid that changes with the screen width.",
        [f("styles.css"), f("index.html", page("""
  <nav class="menu"><a href="#">Books</a><a href="#">Cart</a></nav>
  <section class="books-grid">
    <article class="card"><h2>Dune</h2><p>F. Herbert</p><button>Buy</button></article>
    <article class="card"><h2>Emma</h2><p>J. Austen</p><button>Buy</button></article>
    <article class="card"><h2>Ulysses</h2><p>J. Joyce</p><button>Buy</button></article>
    <article class="card"><h2>Hamlet</h2><p>W. Shakespeare</p><button>Buy</button></article>
  </section>""", "Book shop", LINK), True)],
        [
            step("`.menu`: a flex container that pushes its links to opposite ends.",
                 css([".menu", "nav.menu"], {"display": "flex"}), css([".menu", "nav.menu"], {"justify-content": "space-between"})),
            step("`.card`: a flex container that stacks its content vertically and centres it horizontally.",
                 css([".card", "article.card"], {"display": "flex"}), css([".card", "article.card"], {"flex-direction": "column"}),
                 css([".card", "article.card"], {"align-items": "center"})),
            step("`.card`: rounded corners of 8px and a 1px solid grey border.",
                 css([".card", "article.card"], {"border-radius": "8px"}), css([".card", "article.card"], {"border": ["1px solid grey", "1px solid gray"]})),
            step("`.books-grid`: a grid container with 20px between the cards.",
                 css([".books-grid", "section.books-grid"], {"display": "grid"}), css([".books-grid", "section.books-grid"], {"gap": "20px"})),
            step("On screens 980px and wider, show three equal columns.",
                 css([".books-grid", "section.books-grid"], {"grid-template-columns": ["1fr 1fr 1fr", "repeat(3, 1fr)"]}, media=r"min-width:980px|width>=980px")),
            step("On screens from 640px to 979px, show two equal columns.",
                 css([".books-grid", "section.books-grid"], {"grid-template-columns": ["1fr 1fr", "repeat(2, 1fr)"]}, media=r"min-width:640px.*max-width:979px|max-width:979px.*min-width:640px|640px<=width<=979px")),
            step("On screens 639px and narrower, show one column.",
                 css([".books-grid", "section.books-grid"], {"grid-template-columns": ["1fr", "repeat(1, 1fr)"]}, media=r"max-width:639px|width<=639px")),
            clean("Leave no CSS errors: every rule has its braces, colons and semicolons."),
        ],
        {"styles.css": """
.menu {
  display: flex;
  justify-content: space-between;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid grey;
  border-radius: 8px;
}

.books-grid {
  display: grid;
  gap: 20px;
}

@media screen and (min-width: 980px) {
  .books-grid {
    grid-template-columns: 1fr 1fr 1fr;
  }
}

@media screen and (min-width: 640px) and (max-width: 979px) {
  .books-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media screen and (max-width: 639px) {
  .books-grid {
    grid-template-columns: 1fr;
  }
}"""}, target=True),
    question(
        "Variables in a broken stylesheet", "Fix the bugs",
        "This stylesheet repeats its colours and has typing mistakes, so parts of it are ignored. Repair it, then use CSS variables.",
        [f("styles.css", """
header {
  background-colour: #431c5d;
  color: #e05915
  padding: 4px;
}

.button {
  background-color: #431c5d;
  color: #e05915;
  border-radius: 5;
}

footer {
  text-align: middle;
  color: #431c5d;
"""), f("index.html", page("""
  <header><h1>My shop</h1></header>
  <p><a class="button" href="#">Order now</a></p>
  <footer>Open every day</footer>""", "My shop", LINK), True)],
        [
            step("In `:root`, define `--main` as `#431c5d` and `--accent` as `#e05915`.",
                 css(":root", {"--main": "#431c5d"}), css(":root", {"--accent": "#e05915"})),
            step("`header`: use the variables for its background colour and its text colour, and keep the 4px of padding.",
                 css("header", {"background-color": r"~^var\(\s*--main\s*\)$"}), css("header", {"color": r"~^var\(\s*--accent\s*\)$"}),
                 css("header", {"padding": "4px"})),
            step("`.button`: use the variables for the background and the text, with corners rounded by 5px.",
                 css(".button", {"background-color": r"~^var\(\s*--main\s*\)$"}), css(".button", {"color": r"~^var\(\s*--accent\s*\)$"}),
                 css(".button", {"border-radius": "5px"})),
            step("`footer`: centred text in the main colour, taken from the variable.",
                 css("footer", {"text-align": "center"}), css("footer", {"color": r"~^var\(\s*--main\s*\)$"})),
            clean("No CSS errors are left in the file."),
        ],
        {"styles.css": """
:root {
  --main: #431c5d;
  --accent: #e05915;
}

header {
  background-color: var(--main);
  color: var(--accent);
  padding: 4px;
}

.button {
  background-color: var(--main);
  color: var(--accent);
  border-radius: 5px;
}

footer {
  text-align: center;
  color: var(--main);
}"""}, target=True),
]

ACTIVITY = """
  <table border="1">
    <thead>
      <tr>
        <th>
          <a href="index.html">Home</a> |
          <a href="#biodata">Biodata</a> |
          <a href="#register">Register</a> |
          <a href="#favorites">Favorites</a>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <h2 id="biodata">Short Bio</h2>
          <img src="images/me.png" alt="My photo" width="200">
          <p>I study Software Engineering at Prince Sultan University and I enjoy building websites.</p>
          <table border="1">
            <thead>
              <tr>
                <th>Degree</th>
                <th>Institution</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bachelor in SE</td>
                <td>Prince Sultan University</td>
                <td>2026</td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
      <tr>
        <td>
          <h2 id="register">Register</h2>
          <form action="index.html" method="post">
            <label for="email">Email</label>
            <input type="email" id="email" name="email">

            <input type="radio" id="male" name="gender" value="male">
            <label for="male">Male</label>
            <input type="radio" id="female" name="gender" value="female">
            <label for="female">Female</label>

            <label for="password">Password</label>
            <input type="password" id="password" name="password">
            <label for="repeat">Repeat password</label>
            <input type="password" id="repeat" name="repeat">

            <p>By registering you agree to our <a href="#">Terms &amp; privacy</a>.</p>
            <input type="submit" value="Register">
            <input type="reset" value="Clear">
            <p>Already have an account? <a href="#">Sign In</a></p>
          </form>
        </td>
      </tr>
      <tr>
        <td>
          <h2 id="favorites">My Favorites</h2>
          <dl>
            <dt>Al Baik</dt>
            <dd>Broasted chicken from Jeddah</dd>
            <dt>Kudu</dt>
            <dd>Saudi sandwiches</dd>
            <dt>Mama Noura</dt>
            <dd>Shawarma and fresh juice</dd>
            <dt>Herfy</dt>
            <dd>Burgers and pastries</dd>
          </dl>
        </td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td>Web Master <a href="mailto:student@psu.edu.sa">Email me</a></td>
      </tr>
    </tfoot>
  </table>"""

quiz1 = [
    question(
        "Class activity: one page built with a table", "Write",
        "This is the class activity given as practice for Quiz 1. Create `index.html` with one outer table that has a menu row, "
        "a bio row, a registration row, a favorites row and a footer row.",
        [f("index.html")],
        [
            step(BANG, *SKELETON),
            step("Build the outer table with a `thead`, a `tbody` and a `tfoot`.",
                 el("body > table > thead"), el("body > table > tbody"), el("body > table > tfoot")),
            step("In the `thead`, add four links. `Home` opens `index.html`; `Biodata`, `Register` and `Favorites` jump to their sections of this page.",
                 el("body > table > thead a", {"href": "index.html"}, "~^home"),
                 *[fn('var a = [].slice.call(doc.querySelectorAll("body > table > thead a")).filter(function (x) { return /%s/i.test(x.textContent); })[0];'
                      'if (!a) return {msg: "The menu has no %s link."}; var h = a.getAttribute("href") || "";'
                      'if (h[0] !== "#" || h.length < 2) return {el: a, msg: "This link must point at an id on this page."};'
                      'if (!doc.getElementById(h.slice(1))) return {el: a, msg: "No element has the id " + h.slice(1) + "."};' % (n, n))
                   for n in ("Biodata", "Register", "Favorites")]),
            step("Bio row: a level 2 heading `Short Bio`, an image with an alternative text, and a paragraph about you.",
                 el("tbody h2", text="Short Bio"), el("tbody img", {"src": r"~\S", "alt": r"~\S"}), el("tbody p", text=r"~\w+\s+\w+\s+\w+")),
            step("Under the paragraph, nest a second table with the header cells `Degree`, `Institution` and `Year` and at least one row of data.",
                 el("table table th", text="~^(degree|institution|year)$", n=3), el("table table td", text=r"~\S", n=3)),
            step("Registration row: a form with an `action`, holding an email field, two radio buttons of one group, a password and a repeat password.",
                 el("form", {"action": r"~\S"}), el('form input[type="email"]'), el('form input[type="password"]', n=2),
                 fn('var r = doc.querySelectorAll("form input[type=radio]"); if (r.length < 2) return {msg: "The form needs two radio buttons."}; if (!r[0].name || r[0].name !== r[1].name) return {el: r[1], msg: "These radio buttons are not in the same group."};')),
            step("A `Register` button that submits the form and a `Clear` button that empties it.",
                 fn('var b = [].slice.call(doc.querySelectorAll("form input[type=submit], form button")).filter(function (x) { return (x.getAttribute("type") || "submit") === "submit"; })[0]; if (!b) return {msg: "No button submits the form."}; if (!/register/i.test(b.value + b.textContent)) return {el: b, msg: "This button should say Register."};'),
                 fn('var b = doc.querySelector("form input[type=reset], form button[type=reset]"); if (!b) return {msg: "No button clears the form."}; if (!/clear/i.test(b.value + b.textContent)) return {el: b, msg: "This button should say Clear."};')),
            step("In the form, two dummy links: `Terms & privacy` and `Sign In`.",
                 el("form a", {"href": True}, "~terms\\s*(&|and)\\s*privacy"), el("form a", {"href": True}, "~sign ?in")),
            step("Favorites row: a level 2 heading `My Favorites` and a description list of at least four food chains, each with a short intro.",
                 el("tbody h2", text="My Favorites"), el("dl dt", text=r"~\S", n=4), el("dl dd", text=r"~\S", n=4)),
            step("Footer row: the text `Web Master` and a link that opens an email to you.",
                 el("tfoot td, tfoot th", text="~web ?master"), el("tfoot a", {"href": r"~^mailto:\S+@\S+"})),
            clean(),
        ],
        {"index.html": page(ACTIVITY, "Class Activity")}, target=True),
    question(
        "Style the registration page", "Write",
        "Quiz 1 also covers CSS. Style the form on this page. `index.html` is linked already and can't be edited.",
        [f("styles.css"), f("index.html", page("""
  <header>Student portal</header>
  <form id="register">
    <label for="email">Email</label>
    <input type="email" id="email" name="email" required>
    <label for="password">Password</label>
    <input type="password" id="password" name="password" required>
    <button class="primary">Register</button>
  </form>
  <footer>Prince Sultan University</footer>""", "Register", LINK), True)],
        [
            step("`header`: white text on `#1f3a5f`, with 20px of padding on all sides.",
                 css("header", {"color": "white"}), css("header", {"background-color": "#1f3a5f"}), css("header", {"padding": "20px"})),
            step("The form, by its id: 400px wide, with a margin of 20px top and bottom and centred by automatic side margins.",
                 css(["#register", "form#register"], {"width": "400px"}), css(["#register", "form#register"], {"margin": "20px auto"})),
            step("Labels inside the form (descendant selector): each on its own line, in bold.",
                 css(["form label", "#register label", "form#register label"], {"display": "block"}),
                 css(["form label", "#register label", "form#register label"], {"font-weight": ["bold", "700"]})),
            step("Only the password field, using an attribute selector: background `lightyellow`.",
                 css(["input[type=password]", "[type=password]"], {"background-color": "lightyellow"})),
            step("Fields whose content is not valid (pseudo-class): a 2px solid red border.", css(["input:invalid", ":invalid"], {"border": "2px solid red"})),
            step("The class `primary`: no border, and the hand cursor when the mouse is over it.",
                 css([".primary", "button.primary"], {"border": ["none", "0"]}),
                 css([".primary", "button.primary", ".primary:hover", "button.primary:hover"], {"cursor": "pointer"})),
            step("`footer`: text at 12px, centred.", css("footer", {"font-size": "12px"}), css("footer", {"text-align": "center"})),
            clean("Leave no CSS errors: every rule has its braces, colons and semicolons."),
        ],
        {"styles.css": """
header {
  color: white;
  background-color: #1f3a5f;
  padding: 20px;
}

#register {
  width: 400px;
  margin: 20px auto;
}

#register label {
  display: block;
  font-weight: bold;
}

input[type="password"] {
  background-color: lightyellow;
}

input:invalid {
  border: 2px solid red;
}

.primary {
  border: none;
  cursor: pointer;
}

footer {
  font-size: 12px;
  text-align: center;
}"""}, target=True),
]
