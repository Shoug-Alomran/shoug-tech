"""The real SE371 quizzes: Quiz 1 of term 252 (four sections, four versions) and Quiz 2.

The papers were photographed or typed by the instructors; the tasks, texts and limits are theirs. Where a
paper left a name open (an id, a route), the step gives one so that the code can be tested.
"""
from .html_css import BANG, LABELS, SKELETON
from .js_dom import JS_CLEAN, SCRIPT, dom
from .kit import clean, el, f, fn, page, question, run, step

ID_TITLE = "Change the page title to your student ID (digits only)."
TITLE = el("head title", text=r"~^\d{5,12}$", miss="The title is not a student ID yet.")
START = f("index.html", page("  \n", "Starting code"))


def submit(inside="form", say=None):
    sel = 'input[type="submit"]', 'button[type="submit"]', "button:not([type])"
    return el(", ".join(f"{inside} {s}" for s in sel), miss="No button submits the form.")


def reset(inside="form"):
    return el(f'{inside} input[type="reset"], {inside} button[type="reset"]', miss="No button resets the form.")


def accepts(sel, good, bad, what):
    """The field's pattern and length limits accept every good value and refuse every bad one."""
    return fn("""
var all = doc.querySelectorAll(%r);
if (!all.length) return { msg: "The %s field is missing." };
for (var n = 0; n < all.length; n++) {
  var i = all[n], p = i.getAttribute("pattern"), lo = +(i.getAttribute("minlength") || 0), hi = +(i.getAttribute("maxlength") || 1e6), re;
  try { re = p && new RegExp("^(?:" + p + ")$", "u"); } catch (e) { return { el: i, msg: "This pattern is not a valid regular expression." }; }
  var ok = function (v) { return v.length >= lo && v.length <= hi && (!re || re.test(v)); };
  var no = %s.filter(function (v) { return !ok(v); })[0], yes = %s.filter(ok)[0];
  if (no) return { el: i, msg: "This field refuses " + no + ", which is valid." };
  if (yes) return { el: i, msg: "This field still accepts " + yes + "." };
}""" % (sel, what, good, bad))


NAME = 'form input[type="text"], form input:not([type])'

quiz1_252 = [
    question(
        "Conference Registration", "Write",
        "Quiz 1, section 1365. Complete `index.html` so it looks like the expected output.\n\n"
        "The paper's marks: semantic structure 2, page content 1, table 2, form 2, footer 1, HTML validation 2.",
        [START],
        [
            step(ID_TITLE, TITLE),
            step("Use HTML5 semantic elements: a `header` with the level 1 heading `Conference Registration`, a `main` that holds a `section`, and a `footer`.",
                 el("header h1", text="~^conference registe?ration$"), el("main section"), el("body footer")),
            step("In the section, create a form that contains a table.", el("section form table")),
            step("The first two rows let the user enter `Name` and `Age` (their date of birth). Choose the right input type for each and link each field to its label.",
                 el(", ".join("form table " + s[5:] for s in NAME.split(", ")), miss="The table has no text field for the name."),
                 el('form table input[type="date"]', miss="The table has no date field."), fn(LABELS)),
            step("HTML validation: both fields are mandatory.",
                 el(NAME, {"required": True}), el('form input[type="date"]', {"required": True})),
            step("HTML validation: `Name` accepts only letters, from 2 to 30 of them.",
                 accepts(NAME, '["Al", "Sara", "%s"]' % ("a" * 30), '["S", "Sara1", "%s"]' % ("a" * 31), "name")),
            step("The third row is one cell across both columns: the text `Conference List & Schedule`, then a numbered list of three links, `AI Conf`, `DS Conf` and `CYS Conf`.",
                 el('form table [colspan="2"]', text=r"~conference list (&|and) schedule"),
                 el('form table [colspan="2"] ol li a', {"href": r"~\S"}, "~^(ai|ds|cys) conf$", n=3)),
            step("The last row has a submit button and a reset button.", submit("form table"), reset("form table")),
            step("In the footer, add a link that opens the user's email program.", el("footer a", {"href": r"~^mailto:\S+@\S+"})),
            clean(),
        ],
        {"index.html": page("""
  <header>
    <h1>Conference Registration</h1>
  </header>
  <main>
    <section id="conference">
      <form action="action.html" method="get">
        <table border="1">
          <tbody>
            <tr>
              <td><label for="name">Name</label></td>
              <td><input type="text" id="name" name="name" pattern="[A-Za-z]{2,30}" required></td>
            </tr>
            <tr>
              <td><label for="dob">Age</label></td>
              <td><input type="date" id="dob" name="dob" required></td>
            </tr>
            <tr>
              <td colspan="2">
                Conference List &amp; Schedule
                <ol>
                  <li><a href="https://www.ai.com">AI Conf</a></li>
                  <li><a href="https://www.ds.com">DS Conf</a></li>
                  <li><a href="https://www.cys.com">CYS Conf</a></li>
                </ol>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td><input type="submit"></td>
              <td><input type="reset"></td>
            </tr>
          </tfoot>
        </table>
      </form>
    </section>
  </main>
  <footer>
    <p>To contact us, send email to: <a href="mailto:info@example.com">Our email</a></p>
  </footer>""", "220345678")}, target=True),
    question(
        "Course Evaluation", "Write",
        "Quiz 1, section 1367. Complete `index.html` so it looks like the expected output: a table where a teacher enters three students' marks.\n\n"
        "The paper's marks: semantic structure 2, page content 1, table 2, form 2, footer 1, HTML validation 2.",
        [START],
        [
            step(ID_TITLE, TITLE),
            step("Use HTML5 semantic elements: a `header` with the level 1 heading `Course Evaluation`, and a `main` that holds a `section`.",
                 el("header h1", text="~^course evaluation$"), el("main section")),
            step("In the section, create a form that contains a table. Its header cells are `ID`, `Campus`, `Q1 marks` and `Q2 marks`, and the `ID` column spans two columns.",
                 el("section form table"), el("form table th", {"colspan": "2"}, "ID"), el("form table th", text="~^(campus|q1 marks|q2 marks)$", n=3)),
            step("Add three rows. In each one the ID cell also spans two columns and holds a `tel` field, and the two marks are `number` fields.",
                 el('form table [colspan="2"] input[type="tel"]', n=3), el('form table input[type="number"]', n=6)),
            step("In each row, `Campus` offers two radio buttons, `Male Campus` and `Female Campus`. Only one can be chosen per row, and each row is separate.",
                 fn("""
var rows = [].filter.call(doc.querySelectorAll("form table tr"), function (r) { return r.querySelector("input[type=tel]"); }), seen = {};
if (rows.length < 3) return { msg: "The table needs three rows with an ID field first." };
for (var i = 0; i < rows.length; i++) {
  var r = rows[i].querySelectorAll("input[type=radio]");
  if (r.length !== 2) return { el: rows[i], msg: "This row needs two radio buttons." };
  if (!/male campus[\\s\\S]*female campus/i.test(rows[i].textContent)) return { el: rows[i], msg: "This row does not say Male Campus and Female Campus." };
  if (!r[0].name || r[0].name !== r[1].name) return { el: r[1], msg: "Both radio buttons of this row can be chosen at once." };
  if (seen[r[0].name]) return { el: r[0], msg: "This row shares its radio buttons with another row." };
  seen[r[0].name] = 1;
}""")),
            step("HTML validation: all fields are mandatory, in all three rows.",
                 el('form input[type="tel"]', {"required": True}, n=3), el('form input[type="number"]', {"required": True}, n=6),
                 fn("""
var rows = [].filter.call(doc.querySelectorAll("form table tr"), function (r) { return r.querySelector("input[type=radio]"); });
if (rows.length < 3) return { msg: "There are not three rows with radio buttons yet." };
for (var i = 0; i < rows.length; i++) if (!rows[i].querySelector("input[type=radio][required]")) return { el: rows[i], msg: "The campus of this row is not mandatory." };""")),
            step("HTML validation: the ID must be exactly eight digits.",
                 accepts('form input[type="tel"]', '["21078966", "00000000"]', '["2107896", "210789661", "abcdefgh"]', "ID")),
            step("HTML validation: the highest mark is 5 for quiz 1 and 10 for quiz 2.",
                 fn("""
var rows = [].filter.call(doc.querySelectorAll("form table tr"), function (r) { return r.querySelector("input[type=number]"); });
if (rows.length < 3) return { msg: "There are not three rows with marks yet." };
for (var i = 0; i < rows.length; i++) {
  var m = rows[i].querySelectorAll("input[type=number]");
  if (m[0].getAttribute("max") !== "5") return { el: m[0], msg: "The highest quiz 1 mark is not 5 here." };
  if (!m[1] || m[1].getAttribute("max") !== "10") return { el: m[1] || rows[i], msg: "The highest quiz 2 mark is not 10 here." };
}""")),
            step("Add a submit button and a reset button.", submit(), reset()),
            clean(),
        ],
        {"index.html": page("""
  <header>
    <h1>Course Evaluation</h1>
  </header>
  <main>
    <section id="evaluation">
      <form action="action.html" method="get">
        <table border="1">
          <thead>
            <tr>
              <th colspan="2">ID</th>
              <th>Campus</th>
              <th>Q1 marks</th>
              <th>Q2 marks</th>
            </tr>
          </thead>
          <tbody>
""" + "\n".join(f"""            <tr>
              <td colspan="2">
                <label for="id{n}">{n}</label>
                <input type="tel" id="id{n}" name="id{n}" pattern="[0-9]{{8}}" required>
              </td>
              <td>
                <input type="radio" id="male{n}" name="campus{n}" value="male" required>
                <label for="male{n}">Male Campus</label><br>
                <input type="radio" id="female{n}" name="campus{n}" value="female" required>
                <label for="female{n}">Female Campus</label>
              </td>
              <td><input type="number" name="q1_{n}" min="0" max="5" required></td>
              <td><input type="number" name="q2_{n}" min="0" max="10" required></td>
            </tr>""" for n in (1, 2, 3)) + """
          </tbody>
        </table>
        <br>
        <input type="submit">
        <input type="reset">
      </form>
    </section>
  </main>""", "220345678")}, target=True),
    question(
        "University events form", "Write",
        "Quiz 1, section 1369. This version gives no starting code: `index.html` is empty. Build the page in the expected output.\n\n"
        "The paper's marks: semantic structure 2, page content 1, table 2, form 2, navigation menu 2, HTML validation 1.",
        [f("index.html")],
        [
            step(BANG + " The paper asks for the doctype directive and the page encoding.", *SKELETON),
            step(ID_TITLE, TITLE),
            step("Use HTML5 semantic elements: a `header` with the level 1 heading `Prince Sultan University`, and a `main`.",
                 el("header h1", text="Prince Sultan University"), el("body main")),
            step("Add a `nav` with two links: `Home` opens `index.html` and `Departments` opens `www.psu.edu.sa`.",
                 el("nav a", {"href": r"~^(\./)?index\.html$"}, "Home"), el("nav a", {"href": r"~^https?://(www\.)?psu\.edu\.sa"}, "Departments")),
            step("In `main`, create a form that contains a table. Its first row is the table header row: `Fill the form below`.",
                 el("main form table"), el("form table tr:first-child th", text="Fill the form below")),
            step("The second and third rows let the user enter `Email` and `Password`. Choose the right input types and link every field to its label.",
                 el('form table input[type="email"]'), el('form table input[type="password"]'), fn(LABELS)),
            step("The fourth row lets the user choose among three events with checkboxes: `Inquiry as a Language Accelerator`, `Easy Lesson Planning with Padlet` and `Maximizing your research productivity and impact`. Only the last one is selected at the start.",
                 el('form table input[type="checkbox"]', n=3),
                 fn("""
var c = [].slice.call(doc.querySelectorAll("form input[type=checkbox]"));
if (c.length < 3) return { msg: "There are not three checkboxes yet." };
function label(i) { var l = (i.id && doc.querySelector('label[for="' + i.id + '"]')) || i.closest("label"); return l ? l.textContent : null; }
for (var i = 0; i < c.length; i++) {
  var t = label(c[i]);
  if (t === null) return { el: c[i], msg: "This checkbox has no label." };
  if (/maximizing/i.test(t) !== c[i].hasAttribute("checked")) return { el: c[i], msg: /maximizing/i.test(t) ? "This event should be selected at the start." : "This event should not be selected at the start." };
}
if (!c.some(function (i) { return /maximizing/i.test(label(i)); })) return { msg: "The event about research productivity is missing." };""")),
            step("The fifth row is a feedback field of several lines, with the placeholder `Provide feedback about each PSU event you have attended`.",
                 el("form table textarea", {"placeholder": "~^provide feedback about each psu event you have attended"})),
            step("The last row has a submit button that is the image `images/submit.png` and a reset button that is the image `images/reset.png`.",
                 el('form input[type="image"][src$="images/submit.png"], form button[type="submit"] img[src$="images/submit.png"], form button:not([type]) img[src$="images/submit.png"]',
                    miss="No submit button uses images/submit.png."),
                 el('form button[type="reset"] img[src$="images/reset.png"]', miss="No reset button uses images/reset.png.")),
            step("HTML validation: the email, the password and the feedback are required.",
                 el('form input[type="email"]', {"required": True}), el('form input[type="password"]', {"required": True}), el("form textarea", {"required": True})),
            clean(),
        ],
        {"index.html": page("""
  <header>
    <h1>Prince Sultan University</h1>
    <nav>
      <a href="index.html">Home</a> |
      <a href="https://www.psu.edu.sa">Departments</a>
    </nav>
  </header>
  <main>
    <section>
      <form action="action.html" method="post">
        <table border="1">
          <thead>
            <tr>
              <th colspan="2">Fill the form below</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><label for="email">Email</label></td>
              <td><input type="email" id="email" name="email" required></td>
            </tr>
            <tr>
              <td><label for="password">Password</label></td>
              <td><input type="password" id="password" name="password" required></td>
            </tr>
            <tr>
              <td>Select the Events you have attended</td>
              <td>
                <input type="checkbox" id="e1" name="events" value="inquiry">
                <label for="e1">Inquiry as a Language Accelerator</label><br>
                <input type="checkbox" id="e2" name="events" value="padlet">
                <label for="e2">Easy Lesson Planning with Padlet</label><br>
                <input type="checkbox" id="e3" name="events" value="research" checked>
                <label for="e3">Maximizing your research productivity and impact</label>
              </td>
            </tr>
            <tr>
              <td colspan="2">
                <label for="feedback">Feedback</label>
                <textarea id="feedback" name="feedback" rows="4" cols="56" placeholder="Provide feedback about each PSU event you have attended" required></textarea>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td><button type="submit"><img src="images/submit.png" alt="Submit"></button></td>
              <td><button type="reset"><img src="images/reset.png" alt="Reset"></button></td>
            </tr>
          </tfoot>
        </table>
      </form>
    </section>
  </main>""", "220345678")}, target=True),
    question(
        "Fitness Club", "Write",
        "Quiz 1, the version with a session list and a rating bar. Complete `index.html` so it looks like the expected output.\n\n"
        "The paper's marks: semantic structure 2, page content 1, table 2, form 2, navigation menu 2, HTML validation 1.",
        [START],
        [
            step(ID_TITLE, TITLE),
            step("Use HTML5 semantic elements: a `header` with the level 1 heading `Fitness Club`, a `nav` and a `main`.",
                 el("header h1", text="Fitness Club"), el("body nav"), el("body main")),
            step("In the `nav`, `About` opens `about.html` and `Registration` is an internal link that jumps to the form.",
                 el("nav a", {"href": r"~^(\./)?about\.html$"}, "About"),
                 fn("""
var a = [].filter.call(doc.querySelectorAll("nav a"), function (x) { return /^\\s*registe?ration\\s*$/i.test(x.textContent); })[0];
if (!a) return { msg: "The menu has no Registration link." };
var h = a.getAttribute("href") || "", t = h[0] === "#" && h.length > 1 && doc.getElementById(h.slice(1));
if (h[0] !== "#") return { el: a, msg: "This link must point at an id on this page." };
if (!t) return { el: a, msg: "No element has the id " + h.slice(1) + "." };
if (!t.closest("form") && !t.querySelector("form")) return { el: a, msg: "That id is not on the form." };""")),
            step("Create a form that contains a table. Its first row is the header row: `Fill the form below`.",
                 el("main form table"), el("form table tr:first-child th", text="Fill the form below")),
            step("The second and third rows are `Name` and `Gender`. Choose the right input types; the gender is either `male` or `female`.",
                 el(", ".join("form table " + s[5:] for s in NAME.split(", ")), miss="The table has no text field for the name."),
                 fn("""
var r = doc.querySelectorAll("form table input[type=radio]");
if (r.length !== 2) return { msg: "The gender needs two radio buttons." };
if (!r[0].name || r[0].name !== r[1].name) return { el: r[1], msg: "Both radio buttons can be chosen at once." };""")),
            step("The fourth row, `Sessions`, is a drop-down list with `Stretching`, `Yoga` and `Deep Breath`. `Yoga` is selected at the start.",
                 el("form table select option", text="~^(stretching|yoga|deep breath)$", n=3),
                 el("form table select option[selected]", text="Yoga", miss="Yoga is not selected at the start.")),
            step("The fifth row is a rating bar from 1 to 5.", el('form table input[type="range"]', {"min": "1", "max": "5"})),
            step("The last row has a submit button and a reset button.", submit("form table"), reset("form table")),
            step("HTML validation: the name, the gender and the session are required.",
                 el(NAME, {"required": True}), el('form input[type="radio"]', {"required": True}), el("form select", {"required": True})),
            step("HTML validation: the name accepts letters only.", accepts(NAME, '["Sara", "Al"]', '["Sara1", "123", "S@ra"]', "name")),
            clean(),
        ],
        {"index.html": page("""
  <header>
    <h1>Fitness Club</h1>
    <nav>
      <a href="about.html">About</a> |
      <a href="#registration">Registration</a>
    </nav>
  </header>
  <main>
    <section>
      <form id="registration" action="action.html" method="get">
        <table border="1">
          <thead>
            <tr>
              <th colspan="2">Fill the form below</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><label for="name">Name</label></td>
              <td><input type="text" id="name" name="name" pattern="[A-Za-z]+" required></td>
            </tr>
            <tr>
              <td>Gender</td>
              <td>
                <input type="radio" id="male" name="gender" value="male" required>
                <label for="male">male</label>
                <input type="radio" id="female" name="gender" value="female">
                <label for="female">female</label>
              </td>
            </tr>
            <tr>
              <td><label for="sessions">Sessions</label></td>
              <td>
                <select id="sessions" name="sessions" required>
                  <option value="stretching">Stretching</option>
                  <option value="yoga" selected>Yoga</option>
                  <option value="breath">Deep Breath</option>
                </select>
              </td>
            </tr>
            <tr>
              <td colspan="2">
                <label for="rating">Provide rating between 1-5</label>
                <input type="range" id="rating" name="rating" min="1" max="5">
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td><input type="submit"></td>
              <td><input type="reset"></td>
            </tr>
          </tfoot>
        </table>
      </form>
    </section>
  </main>""", "220345678")}, target=True),
]

STUDENTS = """
const data_array = [
  { id: 1, name: "Asma", course: "SE371" },
  { id: 2, name: "Mira", course: "SE371" },
  { id: 3, name: "Jana", course: "SE201" }
];
"""

quiz2_past = [
    question(
        "List of Students", "Write",
        "The whole of Quiz 2. The page has a `Load` button (id `load`) and an empty table body. Write your code inside `script.js`.\n\n"
        "The starting code was not kept with the paper, so the array is given here in `script.js`. The page also has a class `selected` with a grey background that you can use.",
        [f("script.js", STUDENTS), f("index.html", page("""
  <h1>List of Students</h1>
  <button id="load">Load</button>
  <table border="1">
    <thead>
      <tr><th>ID</th><th>Name</th><th>Course</th></tr>
    </thead>
    <tbody id="std_table_body"></tbody>
  </table>
  """ + SCRIPT.replace("index.js", "script.js"), "Quiz 2", "<style>.selected { background-color: grey; }</style>"), True)],
        [
            step("Create a function named `run()` that uses the DOM to display all the records of `data_array` in the table body with the id `std_table_body`: one row per student, with the ID, the name and the course.",
                 run('$("#std_table_body").innerHTML = ""; run(); return $$("#std_table_body tr").map(r => [].map.call(r.cells, c => c.textContent.trim()));',
                     [["1", "Asma", "SE371"], ["2", "Mira", "SE371"], ["3", "Jana", "SE201"]], "run", "the rows after run()")),
            step("The records appear when the `Load` button is clicked.",
                 run('$("#std_table_body").innerHTML = ""; fire("#load", "click"); return $$("#std_table_body tr").length;', 3, "~^[^{]*(addEventListener\\(.click|onclick=)", "the number of rows after clicking Load")),
            step("The first click on a table row gives that row a background colour.",
                 run('$("#std_table_body").innerHTML = ""; run(); var r = $$("#std_table_body tr"), bg = x => getComputedStyle(x).backgroundColor, a = bg(r[1]), other = bg(r[0]); fire(r[1].cells[1], "click"); return [bg(r[1]) !== a, bg(r[0]) === other];',
                     [True, True], "~^[^{]*(addEventListener\\(.click|onclick=)", "[the clicked row changed, the other rows did not]")),
            step("The second click on the same row removes the colour.",
                 run('$("#std_table_body").innerHTML = ""; run(); var r = $$("#std_table_body tr")[1], bg = () => getComputedStyle(r).backgroundColor, a = bg(); fire(r.cells[1], "click"); var b = bg(); fire(r.cells[1], "click"); return [b !== a, bg() === a];',
                     [True, True], "~^[^{]*(addEventListener\\(.click|onclick=)", "[coloured after one click, clear after two]")),
            clean(JS_CLEAN),
        ],
        {"script.js": STUDENTS + """
function run() {
  const tbody = document.querySelector("#std_table_body");
  tbody.innerHTML = "";

  data_array.forEach((student) => {
    const tr = document.createElement("tr");

    [student.id, student.name, student.course].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });

    tr.addEventListener("click", () => {
      tr.classList.toggle("selected");
    });

    tbody.appendChild(tr);
  });
}

document.querySelector("#load").addEventListener("click", run);"""}, run=dom("index.html", "script.js"), target=True),
]
