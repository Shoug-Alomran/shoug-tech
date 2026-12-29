"""Chapters 4 and 5, and the Quiz 2 practice."""
from .kit import clean, code, el, f, never, page, question, run, step

JS_CLEAN = "Leave no errors in your code: it runs from the first line to the last."
FUNCS = ["FunctionDeclaration", "VariableDeclarator"]
STUDENTS = """
const students = [
  { name: "Sara", major: "SE", gpa: 3.8 },
  { name: "Khalid", major: "CS", gpa: 2.9 },
  { name: "Noura", major: "SE", gpa: 3.2 },
  { name: "Faisal", major: "IS", gpa: 3.5 }
];
"""

js_quiz = [
    question(
        "Functions and conditions", "Write",
        "Write the functions below in `app.js`. They return their result; they do not print it.",
        [f("app.js")],
        [
            step("Write a function `getGrade(mark)` that returns `\"A\"` from 90, `\"B\"` from 80, `\"C\"` from 70, `\"D\"` from 60, and `\"F\"` below 60.",
                 run("[getGrade(100), getGrade(90)]", ["A", "A"], "getGrade", "getGrade(100) and getGrade(90)"),
                 run("[getGrade(89), getGrade(80), getGrade(70), getGrade(60)]", ["B", "B", "C", "D"], "getGrade", "getGrade of 89, 80, 70 and 60"),
                 run("[getGrade(59), getGrade(0)]", ["F", "F"], "getGrade", "getGrade(59) and getGrade(0)")),
            step("Write an arrow function `isPassing(mark)`, stored in a `const`, that returns `true` from 60 and `false` below.",
                 code("VariableDeclaration", r"^const isPassing=(\(\w+\)|\w+)=>", "isPassing is not an arrow function stored in a const.", "isPassing"),
                 run("[isPassing(60), isPassing(59)]", [True, False], "isPassing", "isPassing(60) and isPassing(59)")),
            step("Write a function `greet(name)` that returns `Hello, Sara!` for `greet(\"Sara\")`, built with a template literal. Without an argument it returns `Hello, guest!`.",
                 run('greet("Sara")', "Hello, Sara!", "greet"), run("greet()", "Hello, guest!", "greet"),
                 code("TemplateLiteral", r"\$\{", "No template literal with ${ } was found.", "greet")),
            step("Write a function `sumAll` that takes any number of arguments with a rest parameter and returns their sum.",
                 code("RestElement", r"^\.\.\.", "No rest parameter was found.", "sumAll"),
                 run("[sumAll(1, 2, 3), sumAll(10), sumAll(4, 5, 6, 7)]", [6, 10, 22], "sumAll", "sumAll(1, 2, 3), sumAll(10) and sumAll(4, 5, 6, 7)")),
            clean(JS_CLEAN),
        ],
        {"app.js": """
function getGrade(mark) {
  if (mark >= 90) {
    return "A";
  } else if (mark >= 80) {
    return "B";
  } else if (mark >= 70) {
    return "C";
  } else if (mark >= 60) {
    return "D";
  }
  return "F";
}

const isPassing = (mark) => mark >= 60;

function greet(name = "guest") {
  return `Hello, ${name}!`;
}

function sumAll(...numbers) {
  let total = 0;
  for (let n of numbers) {
    total += n;
  }
  return total;
}"""}, run={"main": "app.js"}),
    question(
        "Objects and constructors", "Write",
        "Model customers the way Lab 5 does.",
        [f("app.js")],
        [
            step("Write a constructor function `Customer` that takes `name`, `city` and `age` and stores them as properties.",
                 run('var c = new Customer("Sara", "Riyadh", 21); return [c.name, c.city, c.age];', ["Sara", "Riyadh", 21], "Customer", 'new Customer("Sara", "Riyadh", 21)')),
            step("Give every customer a method `output()` that returns text like `Sara (21) lives in Riyadh`.",
                 run('new Customer("Sara", "Riyadh", 21).output()', "Sara (21) lives in Riyadh", "Customer", "output() for Sara"),
                 run('new Customer("Ali", "Abha", 40).output()', "Ali (40) lives in Abha", "Customer", "output() for Ali")),
            step("Create an array `customers` holding three `Customer` objects of your choice, made with the constructor.",
                 run("customers.length", 3, "customers"),
                 run("return customers.every(function (c) { return c instanceof Customer; });", True, "customers", "every item of customers was made by Customer")),
            step("Write a function `fromCity(list, city)` that returns an array with only the customers of that city.",
                 run('fromCity([{ name: "A", city: "Abha" }, { name: "B", city: "Taif" }, { name: "C", city: "Abha" }], "Abha").map(c => c.name)',
                     ["A", "C"], "fromCity", 'the names from fromCity(list, "Abha")'),
                 run('fromCity([{ name: "A", city: "Abha" }], "Mecca")', [], "fromCity", "fromCity for a city with no customers")),
            clean(JS_CLEAN),
        ],
        {"app.js": """
function Customer(name, city, age) {
  this.name = name;
  this.city = city;
  this.age = age;
  this.output = function () {
    return `${this.name} (${this.age}) lives in ${this.city}`;
  };
}

const customers = [
  new Customer("Sara", "Riyadh", 21),
  new Customer("Khalid", "Jeddah", 25),
  new Customer("Noura", "Riyadh", 30)
];

function fromCity(list, city) {
  return list.filter((c) => c.city === city);
}"""}, run={"main": "app.js"}),
    question(
        "Array functions", "Complete the code",
        "`students` is given; do not change it. Answer each step with an array function (`filter`, `find`, `map`, `reduce`, `sort`), not with a loop.",
        [f("app.js", STUDENTS)],
        [
            step("`seStudents`: an array of the students whose major is `SE`.",
                 run("seStudents.map(s => s.name)", ["Sara", "Noura"], "seStudents", "the names in seStudents"),
                 code("CallExpression", r"^students\.filter\(", "Use filter on students here.", "seStudents")),
            step("`faisal`: the one student object named `Faisal`.",
                 run("faisal.gpa", 3.5, "faisal"), code("CallExpression", r"^students\.find\(", "Use find on students here.", "faisal")),
            step("`names`: an array of all the names, in the same order.",
                 run("names", ["Sara", "Khalid", "Noura", "Faisal"], "names"), code("CallExpression", r"^students\.map\(", "Use map on students here.", "names")),
            step("`averageGpa`: the average of the four GPAs, as a number.",
                 run("return Math.round(averageGpa * 100) / 100;", 3.35, "averageGpa", "averageGpa"),
                 code("CallExpression", r"^students(\.map\(.*\))?\.reduce\(", "Use reduce on students here.", "averageGpa")),
            step("`ranked`: the students from the highest GPA to the lowest. `students` itself must keep its order.",
                 run("ranked.map(s => s.name)", ["Sara", "Faisal", "Noura", "Khalid"], "ranked", "the names in ranked"),
                 run('return ranked.length === 4 && students[1].name === "Khalid" && ranked !== students;', True, "ranked", "students keeps its original order")),
            step("Use no loops anywhere in the file.", run("seStudents.length + names.length", 6, say="the first and third results together"),
                 never(["ForStatement", "ForOfStatement", "ForInStatement", "WhileStatement", "DoWhileStatement"], ".", "This is a loop. The question asks for array functions.")),
            clean(JS_CLEAN),
        ],
        {"app.js": STUDENTS + """
const seStudents = students.filter((s) => s.major === "SE");

const faisal = students.find((s) => s.name === "Faisal");

const names = students.map((s) => s.name);

const averageGpa = students.reduce((sum, s) => sum + s.gpa, 0) / students.length;

const ranked = [...students].sort((a, b) => b.gpa - a.gpa);"""}, run={"main": "app.js"}),
    question(
        "JSON and destructuring", "Complete the code",
        "`data` is a JSON string, as it would arrive from a server. Do not change it.",
        [f("app.js", """
const data = '[{"id":1,"title":"Dune","price":45},{"id":2,"title":"Emma","price":30}]';
""")],
        [
            step("`books`: the array of objects that `data` describes.",
                 run("books.slice(0, 2).map(b => b.title)", ["Dune", "Emma"], "books", "the first two titles in books"), code("CallExpression", r"^JSON\.parse\(data", "Use JSON to parse data.", "books")),
            step("Add a third book to `books` with id `3`, title `Hamlet` and price `25`.",
                 run("books[2]", {"id": 3, "title": "Hamlet", "price": 25}, "~^books\\.push\\(")),
            step("Use array destructuring to put the first book in a variable `first`.",
                 run("first.title", "Dune"), code("ArrayPattern", r"first", "No array destructuring creates first.")),
            step("Use object destructuring to take `title` and `price` out of `first`.",
                 run("[title, price]", ["Dune", 45]), code("ObjectPattern", r"title.*price|price.*title", "No object destructuring takes title and price.")),
            step("`json`: the updated `books` array turned back into a JSON string.",
                 run("return typeof json;", "string", "json", "typeof json"), run("JSON.parse(json).map(b => b.id)", [1, 2, 3], "json", "the ids inside json")),
            clean(JS_CLEAN),
        ],
        {"app.js": """
const data = '[{"id":1,"title":"Dune","price":45},{"id":2,"title":"Emma","price":30}]';

const books = JSON.parse(data);

books.push({ id: 3, title: "Hamlet", price: 25 });

const [first] = books;

const { title, price } = first;

const json = JSON.stringify(books);"""}, run={"main": "app.js"}),
    question(
        "Four broken functions", "Fix the bugs",
        "Each function has one mistake. The comment says what it should do. Correct the code; keep the function names.",
        [f("app.js", """
// Returns the sum of all numbers in the list.
function total(list) {
  let sum = 0;
  for (let i = 0; i <= list.length; i++) {
    sum += list[i];
  }
  return sum;
}

// Returns true only when the text is exactly "admin".
function isAdmin(role) {
  if (role = "admin") {
    return true;
  }
  return false;
}

// Returns a new array with every price doubled.
const doubled = (prices) => {
  prices.map((p) => p * 2);
};

// Returns the largest number, also when all numbers are negative.
function largest(list) {
  let max = 0;
  for (const n of list) {
    if (n > max) {
      max = n;
    }
  }
  return max;
}
""")],
        [
            step("Fix `total`.", run("total([1, 2, 3])", 6, "total"), run("total([])", 0, "total")),
            step("Fix `isAdmin`.", run('[isAdmin("admin"), isAdmin("student")]', [True, False], "isAdmin", 'isAdmin("admin") and isAdmin("student")')),
            step("Fix `doubled`.", run("doubled([5, 10])", [10, 20], "doubled")),
            step("Fix `largest`.", run("[largest([-5, -2, -9]), largest([3, 8, 1])]", [-2, 8], "largest", "largest([-5, -2, -9]) and largest([3, 8, 1])")),
        ],
        {"app.js": """
// Returns the sum of all numbers in the list.
function total(list) {
  let sum = 0;
  for (let i = 0; i < list.length; i++) {
    sum += list[i];
  }
  return sum;
}

// Returns true only when the text is exactly "admin".
function isAdmin(role) {
  if (role === "admin") {
    return true;
  }
  return false;
}

// Returns a new array with every price doubled.
const doubled = (prices) => {
  return prices.map((p) => p * 2);
};

// Returns the largest number, also when all numbers are negative.
function largest(list) {
  let max = list[0];
  for (const n of list) {
    if (n > max) {
      max = n;
    }
  }
  return max;
}"""}, run={"main": "app.js"}),
]

SCRIPT = '<script src="index.js"></script>'
EMPLOYEES = """
const employees = [
  { id: 1, name: "Sara", city: "Riyadh" },
  { id: 2, name: "Khalid", city: "Jeddah" },
  { id: 3, name: "Noura", city: "Riyadh" },
  { id: 4, name: "Faisal", city: "Abha" }
];
"""


def dom(js_page, main="index.js"):
    return {"main": main, "kind": "dom", "page": js_page}


dom_quiz = [
    question(
        "Fill a table with the DOM", "Complete the code",
        "`employees` is given. Build the table rows with DOM methods, as in Lab 6.",
        [f("index.js", EMPLOYEES), f("index.html", page("""
  <table id="staff">
    <thead><tr><th>Name</th><th>City</th></tr></thead>
    <tbody id="rows"></tbody>
  </table>
  <p id="count"></p>
  """ + SCRIPT, "Staff"), True)],
        [
            step("Write a function `makeRow(employee)` that creates and returns a `tr` holding two `td`: the name, then the city.",
                 run('var r = makeRow({ name: "Ali", city: "Taif" }); return [r.tagName, [].map.call(r.children, c => c.tagName + ":" + c.textContent)];',
                     ["TR", ["TD:Ali", "TD:Taif"]], "makeRow", "makeRow for Ali from Taif")),
            step("Inside it, use `document.createElement` and `appendChild` (or `append`), not `innerHTML`.",
                 code("CallExpression", r"^document\.createElement\(", "No createElement call was found.", "makeRow"),
                 code("CallExpression", r"\.(appendChild|append)\(", "No node is appended.", "makeRow"),
                 never("AssignmentExpression", r"\.innerHTML\+?=", "This step asks for DOM methods, not innerHTML.")),
            step("When the page loads, add one row per employee to the `tbody` with the id `rows`.",
                 run('$$("#rows tr").map(r => r.textContent.replace(/\\s+/g, ""))', ["SaraRiyadh", "KhalidJeddah", "NouraRiyadh", "FaisalAbha"], say="the rows on the page")),
            step("Add the class `grey` to every second row (the 2nd and the 4th).",
                 run('$$("#rows tr").map(r => r.classList.contains("grey"))', [False, True, False, True], say="whether each row has the class grey")),
            step("Show the text `4 employees` in the paragraph `count`, using the length of the array.",
                 run('$("#count").textContent.trim()', "4 employees", say="the text of #count"),
                 code("MemberExpression", r"^employees\.length$", "Use the length of the array.")),
            clean(JS_CLEAN),
        ],
        {"index.js": EMPLOYEES + """
function makeRow(employee) {
  const tr = document.createElement("tr");

  const name = document.createElement("td");
  name.textContent = employee.name;
  tr.appendChild(name);

  const city = document.createElement("td");
  city.textContent = employee.city;
  tr.appendChild(city);

  return tr;
}

const rows = document.querySelector("#rows");

employees.forEach((employee, i) => {
  const tr = makeRow(employee);
  if (i % 2 === 1) {
    tr.classList.add("grey");
  }
  rows.appendChild(tr);
});

document.querySelector("#count").textContent = `${employees.length} employees`;"""}, run=dom("index.html"), target=True),
    question(
        "Focus, change and visibility", "Write",
        "Bring this membership form to life with event listeners, as in Lab 7.",
        [f("index.js"), f("index.html", page("""
  <form>
    <input type="text" id="fullname" name="fullname" placeholder="Full name">
    <select id="country" name="country">
      <option value="">Choose a country</option>
      <option value="oman">Oman</option>
      <option value="kuwait">Kuwait</option>
      <option value="egypt">Egypt</option>
    </select>
    <span id="code"></span>
    <input type="text" id="phone" name="phone">
    <p>
      Voting member?
      <input type="radio" id="yes" name="voting" value="yes"> <label for="yes">Yes</label>
      <input type="radio" id="no" name="voting" value="no"> <label for="no">No</label>
    </p>
    <textarea id="why" name="why" hidden></textarea>
  </form>
  """ + SCRIPT, "Membership"), True)],
        [
            step("When the field `fullname` gets the focus, its background colour becomes `lightyellow`.",
                 run('fire("#fullname", "focus"); fire("#fullname", "focusin"); return $("#fullname").style.backgroundColor;', "lightyellow", '~addEventListener\\(.focus', "the background after focus")),
            step("When it loses the focus, that background colour is removed.",
                 run('$("#fullname").style.backgroundColor = ""; fire("#fullname", "focus"); fire("#fullname", "focusin"); var on = $("#fullname").style.backgroundColor; fire("#fullname", "blur"); fire("#fullname", "focusout"); return [on, $("#fullname").style.backgroundColor.replace(/^(transparent|initial|unset|white)$/, "")];',
                     ["lightyellow", ""], '~addEventListener\\(.(blur|focusout)', "the background with focus, then without")),
            step("When a country is chosen, `code` shows its phone code: Oman `+968`, Kuwait `+965`, Egypt `+20`.",
                 run('return ["oman", "kuwait", "egypt"].map(function (c) { $("#country").value = c; fire("#country", "input"); fire("#country", "change"); return $("#code").textContent.trim(); });',
                     ["+968", "+965", "+20"], '~addEventListener\\(.(change|input)', "the codes for Oman, Kuwait and Egypt")),
            step("When `Yes` is chosen, the text area `why` becomes visible and required.",
                 run('$("#yes").checked = true; fire("#yes", "click"); fire("#yes", "input"); fire("#yes", "change"); return [getComputedStyle($("#why")).display !== "none", $("#why").required];',
                     [True, True], '~^(yes|.*yes.*)\\.addEventListener', "[visible, required] after Yes")),
            step("When `No` is chosen, it is hidden again and no longer required.",
                 run('$("#yes").checked = true; fire("#yes", "click"); fire("#yes", "input"); fire("#yes", "change"); var was = $("#why").required; $("#no").checked = true; fire("#no", "click"); fire("#no", "input"); fire("#no", "change"); return [was, getComputedStyle($("#why")).display !== "none", $("#why").required];',
                     [True, False, False], '~^(no|.*#?no\\b.*)\\.addEventListener', "[required after Yes, visible after No, required after No]")),
            clean(JS_CLEAN),
        ],
        {"index.js": """
const fullname = document.querySelector("#fullname");
const country = document.querySelector("#country");
const code = document.querySelector("#code");
const why = document.querySelector("#why");
const yes = document.querySelector("#yes");
const no = document.querySelector("#no");

fullname.addEventListener("focus", () => {
  fullname.style.backgroundColor = "lightyellow";
});

fullname.addEventListener("blur", () => {
  fullname.style.backgroundColor = "";
});

const codes = { oman: "+968", kuwait: "+965", egypt: "+20" };

country.addEventListener("change", () => {
  code.textContent = codes[country.value];
});

yes.addEventListener("change", () => {
  why.hidden = false;
  why.required = true;
});

no.addEventListener("change", () => {
  why.hidden = true;
  why.required = false;
});"""}, run=dom("index.html")),
    question(
        "Validate before submitting", "Write",
        "Check this sign-up form in JavaScript when it is submitted. An invalid form must not be sent.",
        [f("index.js"), f("index.html", page("""
  <form id="signup" action="/signup" method="post">
    <input type="text" id="username" name="username">
    <input type="text" id="phone" name="phone">
    <input type="password" id="pass" name="pass">
    <input type="password" id="repeat" name="repeat">
    <button>Sign up</button>
  </form>
  <p id="error"></p>
  """ + SCRIPT, "Sign up"), True)],
        [
            step("Listen for the `submit` event of the form `signup`.",
                 code("CallExpression", r"\.addEventListener\(.submit", "No submit listener was found.")),
            step("If `username` is empty, stop the form and show `Username is required` in `error`.",
                 run(r'''$("#username").value = ""; $("#phone").value = "0512345678"; $("#pass").value = "secret12"; $("#repeat").value = "secret12"; var e = fire("#signup", "submit"); return [e.defaultPrevented, $("#error").textContent.trim()];''',
                     [True, "Username is required"], "~addEventListener\\(.submit", "[stopped, message] with no username")),
            step("If `phone` is not `05` followed by exactly 8 digits, stop the form and show `Phone is not valid`. Test it with a regular expression.",
                 run(r'''return ["12345", "05123456789", "0612345678", "05abcdefgh"].map(function (p) { $("#error").textContent = ""; $("#username").value = "sara"; $("#phone").value = p; $("#pass").value = "secret12"; $("#repeat").value = "secret12"; var e = fire("#signup", "submit"); return e.defaultPrevented && $("#error").textContent.trim() === "Phone is not valid"; });''',
                     [True, True, True, True], "~addEventListener\\(.submit", "refusing 12345, 05123456789, 0612345678 and 05abcdefgh"),
                 code("Literal", r"^/.*05", "No regular expression for the phone was found.")),
            step("If the two passwords differ, stop the form and show `Passwords do not match`.",
                 run(r'''$("#error").textContent = ""; $("#username").value = "sara"; $("#phone").value = "0512345678"; $("#pass").value = "secret12"; $("#repeat").value = "secret99"; var e = fire("#signup", "submit"); return [e.defaultPrevented, $("#error").textContent.trim()];''',
                     [True, "Passwords do not match"], "~addEventListener\\(.submit", "[stopped, message] with different passwords")),
            step("If everything is fine, let the form be sent and leave `error` empty, even after an earlier mistake.",
                 run(r'''$("#username").value = ""; $("#phone").value = "0512345678"; $("#pass").value = "secret12"; $("#repeat").value = "secret12"; var first = fire("#signup", "submit").defaultPrevented; $("#username").value = "sara"; var e = fire("#signup", "submit"); return [first, e.defaultPrevented, $("#error").textContent.trim()];''',
                     [True, False, ""], "~addEventListener\\(.submit", "[bad form stopped, good form stopped, message]")),
            clean(JS_CLEAN),
        ],
        {"index.js": """
const form = document.querySelector("#signup");
const error = document.querySelector("#error");

form.addEventListener("submit", (e) => {
  const username = document.querySelector("#username").value;
  const phone = document.querySelector("#phone").value;
  const pass = document.querySelector("#pass").value;
  const repeat = document.querySelector("#repeat").value;

  error.textContent = "";

  if (username === "") {
    e.preventDefault();
    error.textContent = "Username is required";
  } else if (!/^05[0-9]{8}$/.test(phone)) {
    e.preventDefault();
    error.textContent = "Phone is not valid";
  } else if (pass !== repeat) {
    e.preventDefault();
    error.textContent = "Passwords do not match";
  }
});"""}, run=dom("index.html")),
    question(
        "One listener for every card", "Write",
        "Use event delegation: one listener on the parent handles all of its buttons, also the ones added later.",
        [f("index.js"), f("index.html", page("""
  <section id="shop">
    <article class="card"><h2>Dune</h2><button class="buy" data-price="45">Buy</button></article>
    <article class="card"><h2>Emma</h2><button class="buy" data-price="30">Buy</button></article>
    <article class="card"><h2>Hamlet</h2><button class="buy" data-price="25">Buy</button></article>
  </section>
  <p>Total: <span id="total">0</span></p>
  """ + SCRIPT, "Shop"), True)],
        [
            step("Add one `click` listener to the section `shop`, and none to the buttons.",
                 code("CallExpression", r"\.addEventListener\(.click", "No click listener was found."),
                 run('return (function () { var b = document.createElement("button"); b.className = "buy"; b.dataset.price = "5"; $("#shop").appendChild(b); var t = Number($("#total").textContent); fire(b, "click"); var d = Number($("#total").textContent) - t; b.remove(); $("#total").textContent = "0"; return d; })();',
                     5, "~addEventListener\\(.click", "the total after clicking a button added later, priced 5,")),
            step("Clicking a `buy` button adds the price in its `data-price` to the number in `total`.",
                 run('var t = Number($("#total").textContent); fire(".buy[data-price=\\"45\\"]", "click"); fire(".buy[data-price=\\"30\\"]", "click"); return Number($("#total").textContent) - t;',
                     75, "~addEventListener\\(.click", "the total after buying Dune and Emma")),
            step("The card of a bought book gets the class `sold`.",
                 run('$$(".card").forEach(c => c.classList.remove("sold")); fire(".buy[data-price=\\"25\\"]", "click"); return $$(".card").map(c => c.classList.contains("sold"));',
                     [False, False, True], "~addEventListener\\(.click", "whether each card is sold after buying Hamlet")),
            step("Clicking anything else in the section, such as a title, changes nothing.",
                 run('var t = $("#total").textContent; fire("#shop h2", "click"); fire("#shop", "click"); var same = $("#total").textContent === t; fire(".buy", "click"); return [same, $("#total").textContent !== t];',
                     [True, True], "~addEventListener\\(.click", "[title clicks ignored, button clicks counted]")),
            clean(JS_CLEAN),
        ],
        {"index.js": """
const shop = document.querySelector("#shop");
const total = document.querySelector("#total");

shop.addEventListener("click", (e) => {
  if (e.target.classList.contains("buy")) {
    const price = Number(e.target.dataset.price);
    total.textContent = Number(total.textContent) + price;
    e.target.parentNode.classList.add("sold");
  }
});"""}, run=dom("index.html")),
]

quiz2 = [
    question(
        "Course registration logic", "Write",
        "Write the logic of a small registration system. Nothing here touches a page.",
        [f("app.js", """
const courses = [
  { code: "SE371", hours: 3, seats: 2 },
  { code: "CS331", hours: 3, seats: 0 },
  { code: "PHY205", hours: 4, seats: 5 }
];
""")],
        [
            step("`openCodes`: an array with the codes of the courses that still have seats.",
                 run("openCodes", ["SE371", "PHY205"], "openCodes")),
            step("Write a function `totalHours(list)` that returns the sum of the hours of the courses in the list, and `0` for an empty list.",
                 run("[totalHours([{ hours: 3 }, { hours: 4 }]), totalHours([])]", [7, 0], "totalHours", "totalHours of 3 and 4 hours, then of an empty list")),
            step("Write a constructor function `Student` that takes a `name`, stores it, and starts with an empty array `courses`.",
                 run('var s = new Student("Sara"); return [s.name, s.courses];', ["Sara", []], "Student", 'new Student("Sara")')),
            step("Give it a method `register(course)`. If the course has seats, it adds the course to the student, takes one seat away and returns `true`.",
                 run('var s = new Student("A"), c = { code: "X", hours: 3, seats: 2 }; var r = s.register(c); return [r, s.courses.length, c.seats];', [True, 1, 1], "Student", "[result, courses, seats left] for an open course")),
            step("If the course has no seats, `register` changes nothing and returns `false`.",
                 run('var s = new Student("A"), c = { code: "X", hours: 3, seats: 0 }; var r = s.register(c); return [r, s.courses.length, c.seats];', [False, 0, 0], "Student", "[result, courses, seats left] for a full course")),
            clean(JS_CLEAN),
        ],
        {"app.js": """
const courses = [
  { code: "SE371", hours: 3, seats: 2 },
  { code: "CS331", hours: 3, seats: 0 },
  { code: "PHY205", hours: 4, seats: 5 }
];

const openCodes = courses.filter((c) => c.seats > 0).map((c) => c.code);

function totalHours(list) {
  return list.reduce((sum, c) => sum + c.hours, 0);
}

function Student(name) {
  this.name = name;
  this.courses = [];
  this.register = function (course) {
    if (course.seats === 0) {
      return false;
    }
    this.courses.push(course);
    course.seats--;
    return true;
  };
}"""}, run={"main": "app.js"}),
    question(
        "Filter employees by city", "Complete the code",
        "This is the second half of Lab 6: the list of cities comes from the data, and the button filters the results.",
        [f("index.js", EMPLOYEES), f("index.html", page("""
  <select id="cities"></select>
  <button id="search">Search</button>
  <ul id="results"></ul>
  """ + SCRIPT, "Employees"), True)],
        [
            step("Write a function `show(list)` that empties `results`, then adds one `li` with the name of each employee in the list.",
                 run('show([{ name: "Ali" }, { name: "Mona" }]); var a = $$("#results li").map(l => l.textContent.trim()); show([{ name: "Huda" }]); return [a, $$("#results li").map(l => l.textContent.trim())];',
                     [["Ali", "Mona"], ["Huda"]], "show", "the results after show with Ali and Mona, then with Huda")),
            step("When the page loads, fill `cities` with one `option` per city, without repeating a city.",
                 run('$$("#cities option").map(o => o.value).filter(v => /^(Riyadh|Jeddah|Abha)$/.test(v)).sort()', ["Abha", "Jeddah", "Riyadh"], say="the city options")),
            step("Get the unique cities with a `Set`.", code("NewExpression", r"^new Set\(", "No Set was found.")),
            step("Clicking `search` shows only the employees of the chosen city.",
                 run('$("#cities").value = "Riyadh"; fire("#search", "click"); var a = $$("#results li").map(l => l.textContent.trim()); $("#cities").value = "Abha"; fire("#search", "click"); return [a, $$("#results li").map(l => l.textContent.trim())];',
                     [["Sara", "Noura"], ["Faisal"]], "~addEventListener\\(.click", "the results for Riyadh, then for Abha")),
            clean(JS_CLEAN),
        ],
        {"index.js": EMPLOYEES + """
const cities = document.querySelector("#cities");
const results = document.querySelector("#results");

function show(list) {
  results.innerHTML = "";
  for (const employee of list) {
    const li = document.createElement("li");
    li.textContent = employee.name;
    results.appendChild(li);
  }
}

const unique = new Set(employees.map((e) => e.city));

for (const city of unique) {
  const option = document.createElement("option");
  option.value = city;
  option.textContent = city;
  cities.appendChild(option);
}

document.querySelector("#search").addEventListener("click", () => {
  show(employees.filter((e) => e.city === cities.value));
});"""}, run=dom("index.html"), target=True),
]
