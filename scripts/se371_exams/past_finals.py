"""The real SE371 finals of terms 222, 241 and 242, and a student's reconstruction of the 252 final.

Tasks, texts, data and routes come from the papers and their starter code. The paper's setup marks
(npm init, npm install, the .env file) can't be typed in a page, so that part is given and the intro says so.
"""
from .html_css import LABELS
from .js_dom import JS_CLEAN, SCRIPT, dom
from .kit import clean, code, css, el, f, fn, page, question, raw, run, step
from .server import node

SUBMIT = "~^[^{]*(addEventListener\\(.submit|onsubmit=)"
THREE = ["1fr 1fr 1fr", "repeat(3, 1fr)", r"~^\s*(33(\.3+)?%\s*){3}$", r"~^repeat\(3,\s*33(\.3+)?%\)$"]

CSS_CLEAN = "Leave no CSS errors: every rule has its braces, colons and semicolons."
EJS_CLEAN = "Leave no errors: the code runs, the template renders, and every tag is closed."
SETUP = "The paper also gives marks for the setup: `npm init -y`, `npm install %s` and the `.env` file. That part is done for you here."
ENV = f(".env", "PORT=3000", True)
DB = f("config/database.js", """
const Sequelize = require("sequelize");

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PWD, {
  dialect: "mysql",
  host: process.env.DB_HOST,
  port: process.env.DB_PORT
});

const connectToDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Successfully connected to database server...");
  } catch (error) {
    console.log(error);
  }
};

module.exports = { sequelize, connectToDB };
""", True)
LISTEN = """
app.listen(process.env.PORT, async () => {
  await db.connectToDB();
  console.log(`Server is listening at http://localhost:${process.env.PORT}`);
});
"""


def rows_are(matrix, what):
    """Some rows of the table read exactly like this, cell by cell."""
    return fn("""
var want = %s, have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
  return [].map.call(r.children, function (c) { return c.textContent.replace(/\\s+/g, " ").trim().toLowerCase(); }).join("|");
});
for (var i = 0; i < want.length; i++)
  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
""" % str([list(r) for r in matrix]))


def include(name, file):
    return raw(r"<%%-\s*include\(\s*[\"'`](\./)?partials/%s(\.ejs)?[\"'`]" % name, f"This page does not include partials/{name}.", file=file)


def sheet(name="styles.css"):
    return f'<link rel="stylesheet" href="{name}">'


# ------------------------------------------------------------------ term 241

DISTANCES = [("Riyadh", "-", "950", "395"), ("Jeddah", "950", "-", "1343"), ("Dammam", "395", "1343", "-")]
TRIPS = [
    {"id": "1", "name": "Egypt Tour", "description": "Ancient pyramids, Nile cruises, and cultural treasures", "image": "egypt_tour.jpg"},
    {"id": "2", "name": "Tanzania Safari", "description": "Encounter lions, elephants and more", "image": "tanzania_safari.jpg"},
    {"id": "4", "name": "Discover Morocco", "description": "Journey from Tangier shores to Chefchaouen blue medina", "image": "morocco_tour.jpg"},
]


def js_array(name, rows, export=True):
    body = ",\n".join("  { " + ", ".join(f'{k}: {v}' if isinstance(v, int) else f'{k}: "{v}"' for k, v in r.items()) + " }" for r in rows)
    return f"const {name} = [\n{body}\n];" + (f"\n\nmodule.exports = {name};" if export else "")


def trips_page(main):
    return page(f"""
  <header>
    <h1>Trips from Riyadh</h1>
  </header>
  <main>
    <h2>Available trips:</h2>
    <section class="trips_grid">
{main}
    </section>
  </main>
  <footer>
    <p>@copyright 2025 All rights reserved to Tripatrix.sa</p>
  </footer>""", "Trips", '<link rel="stylesheet" href="/css/styles.css">')


SAMPLE_TRIPS = "\n".join(f"""      <article>
        <h3>Trip{n} Name</h3>
        <p>Trip{n} Description</p>
        <img src="" alt="">
        <button>Book this trip</button>
      </article>""" for n in (1, 2))

REGISTER = page("""
  <form id="registrationForm" novalidate>
    <fieldset>
      <legend>User Registration</legend>
      <label for="name">Name:</label>
      <input type="text" id="name" placeholder="Enter your name" required>
      <div class="error-message" id="nameError"></div>
      <label for="email">Email:</label>
      <input type="email" id="email" placeholder="Enter your email" required>
      <div class="error-message" id="emailError"></div>
      <label for="password">Password:</label>
      <input type="password" id="password" placeholder="Enter your password" required>
      <div class="error-message" id="passwordError"></div>
      <button type="submit">Register</button>
    </fieldset>
  </form>
  """ + SCRIPT.replace("index.js", "script.js"), "User Registration", """
<style>
  input.error { border-color: red; background-color: #ffcccc; }
  .error-message { color: red; font-size: 0.8em; }
</style>""")
TRY = '$("#password").value = %s; var e = fire("#registrationForm", "submit"); '

TRIP_MODEL = """
const db = require("../config/database");
const { DataTypes } = require("sequelize");

const Trip = db.sequelize.define("Trip", {
%s
});

db.sequelize.sync({ alter: true });

module.exports = { Trip };
"""
TRIP_APP = """
const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();
const db = require("./config/database");
%s
const app = express();
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.set("view engine", "ejs");
%s
app.use((request, response) => {
  response.status(404).render("404");
});
""" + LISTEN
EMPTY_TRIPS = '__models.Trip.rows = []; '

final_241 = [
    question(
        "City distances", "Write",
        "Final 241, question 1 (8 points): HTML 4, CSS 4. Show the distances between three Saudi cities as in the expected output.\n\n"
        "The paper puts the CSS in `<style>` tags. Here it goes in `styles.css`, which the page already links.",
        [f("index.html", page("  \n", "Document", sheet())), f("styles.css")],
        [
            step("Set the page title to `City Distances in Saudi Arabia`.", el("head title", text="City Distances in Saudi Arabia")),
            step("Create a table whose first row is one header cell over all four columns: `Distances Between Major Cities in Saudi Arabia (in kilometers)`.",
                 el("table tr:first-child th", {"colspan": "4"}, "Distances Between Major Cities in Saudi Arabia (in kilometers)")),
            step("The second row has the headings `City`, `Riyadh`, `Jeddah` and `Dammam`.", el("table tr:nth-child(2) th, table tbody tr:first-child th, table thead th", text="~^(city|riyadh|jeddah|dammam)$", n=4)),
            step("Enter the data: Riyadh to Jeddah is `950`, Riyadh to Dammam is `395`, Jeddah to Dammam is `1343`. Write `-` between a city and itself.",
                 *[rows_are([r], r[0]) for r in DISTANCES]),
            step("Table: a width of 60%, a margin of 20px and a solid border 2px thick.",
                 css("table", {"width": "60%"}, file="styles.css"), css("table", {"margin": "20px"}, file="styles.css"),
                 css("table", {"border-width": "2px", "border-style": "solid"}, file="styles.css")),
            step("All table cells, `th` and `td`: 20px of padding, and centred text.",
                 css(["td", "table td"], {"padding": "20px"}, file="styles.css"), css(["th", "table th"], {"padding": "20px"}, file="styles.css"),
                 css(["td", "table td", "table", "tr"], {"text-align": "center"}, file="styles.css")),
            step("Odd rows have the background `#ffffff` and even rows `#e0e0e0`.",
                 css(["tr:nth-child(odd)", "tr:nth-child(2n+1)", "table tr:nth-child(odd)", "table tr:nth-child(2n+1)"], {"background-color": "#ffffff"}, file="styles.css"),
                 css(["tr:nth-child(even)", "tr:nth-child(2n)", "table tr:nth-child(even)", "table tr:nth-child(2n)"], {"background-color": "#e0e0e0"}, file="styles.css")),
            clean(),
        ],
        {"index.html": page("""
  <table>
    <tr>
      <th colspan="4">Distances Between Major Cities in Saudi Arabia (in kilometers)</th>
    </tr>
    <tr>
      <th>City</th>
      <th>Riyadh</th>
      <th>Jeddah</th>
      <th>Dammam</th>
    </tr>
""" + "\n".join("    <tr>\n" + "\n".join(f"      <td>{c}</td>" for c in r) + "\n    </tr>" for r in DISTANCES) + """
  </table>""", "City Distances in Saudi Arabia", sheet()), "styles.css": """
table {
  width: 60%;
  margin: 20px;
  border: 2px solid black;
  border-collapse: collapse;
}

th,
td {
  padding: 20px;
  text-align: center;
}

tr:nth-child(odd) {
  background-color: #ffffff;
}

tr:nth-child(even) {
  background-color: #e0e0e0;
}"""}, target=True, points=8),
    question(
        "Password validation", "Write",
        "Final 241, question 2 (8 points). Validate only the password of this registration form. The page already has the styles for `.error` and an empty `div` with the id `passwordError`.\n\n"
        "A password needs at least 8 characters, one number and one uppercase letter: `/^(?=.*[A-Z])(?=.*\\d)[A-Za-z\\d]{8,}$/`. The paper writes the code in a `<script>` tag; here it goes in `script.js`.",
        [f("script.js"), f("index.html", REGISTER, True)],
        [
            step("When the form is submitted, test the password with the given regular expression. (2 points)",
                 code(["CallExpression", "AssignmentExpression"], r"^[^{]*(addEventListener\(.submit|onsubmit=)|\.(test|match|exec)\(", "The password is not tested when the form is submitted.", n=2),
                 code("Literal", r"^/.*\{8,\}", "The regular expression from the paper was not found.")),
            step("If it is not valid, show `Password must be at least 8 characters, include a number, and an uppercase letter.` in the `div` with the id `passwordError`. (2 points)",
                 run('return ["short1A", "nodigitsHere", "nouppercase1"].map(p => { $("#passwordError").textContent = ""; $("#password").value = p; fire("#registrationForm", "submit"); return /at least 8 characters/i.test($("#passwordError").textContent); });',
                     [True, True, True], SUBMIT, "a message for short1A, nodigitsHere and nouppercase1")),
            step("If it is not valid, give the password field the class `error`. (2 points)",
                 run(TRY % '"abc"' + 'return $("#password").classList.contains("error");', True, SUBMIT, "the field has the class error")),
            step("If the password is valid, remove the message and the class again. (1 point)",
                 run(TRY % '"abc"' + 'var a = $("#passwordError").textContent.trim() !== ""; $("#password").value = "Riyadh2024"; fire("#registrationForm", "submit"); return [a, $("#passwordError").textContent.trim(), $("#password").classList.contains("error")];',
                     [True, "", False], SUBMIT, "[message before, message after, class after]")),
            step("An invalid password stops the form from being sent; a valid one does not. (1 point)",
                 run(TRY % '"abc"' + 'var a = e.defaultPrevented; $("#password").value = "Riyadh2024"; return [a, fire("#registrationForm", "submit").defaultPrevented];',
                     [True, False], SUBMIT, "[invalid stopped, valid stopped]")),
            clean(JS_CLEAN),
        ],
        {"script.js": r"""
const form = document.querySelector("#registrationForm");
const password = document.querySelector("#password");
const passwordError = document.querySelector("#passwordError");
const pattern = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;

form.addEventListener("submit", (e) => {
  if (pattern.test(password.value)) {
    passwordError.textContent = "";
    password.classList.remove("error");
  } else {
    e.preventDefault();
    passwordError.textContent = "Password must be at least 8 characters, include a number, and an uppercase letter.";
    password.classList.add("error");
  }
});"""}, run=dom("index.html", "script.js"), points=8),
    question(
        "Trips website with EJS", "Write",
        "Final 241, question 3 (12 points): setup 3, template 5, routes 4. Show the trips of an array with Express and EJS. There is no database.\n\n" + SETUP % "express ejs dotenv" +
        " `trips.ejs` starts as the HTML page of the starter code, with two sample trips.",
        [f("app.js", """
const express = require("express");
require("dotenv").config();

const app = express();




app.listen(process.env.PORT, () => {
  console.log(`Server started at http://localhost:${process.env.PORT}`);
});
"""), f("views/trips.ejs", trips_page(SAMPLE_TRIPS)), f("data/data.js", js_array("TRIPS", TRIPS), True), ENV],
        [
            step("`app.js`: use `ejs` as the view engine and serve the files of the folder `public`.",
                 run('__app.settings["view engine"]', "ejs", "~^app\\.set\\(", "the view engine"),
                 code("CallExpression", r"^app\.use\((.[^,]*,)?express\.static\(.*public", "The folder public is not served yet.")),
            step("`app.js`: import the array and make `GET /` render the template `trips` with it, under the name `trips`.",
                 run('var r = await req("GET", "/"); return [r.view, r.data && r.data.trips && r.data.trips.map(t => t.name)];',
                     ["trips", [t["name"] for t in TRIPS]], "~^app\\.get\\(", "[view, trips] for GET /")),
            step("`app.js`: any other address renders the template `404` with status 404.",
                 run('var r = await req("GET", "/nothing"); return [r.status, r.view];', [404, "404"], "~^app\\.use\\((\\(|\\w+=>|function)", "[status, view] for GET /nothing")),
            step("`trips.ejs`: replace the two sample trips with a loop that writes one `article` per trip.",
                 el("section article", n=3, max=3, file="views/trips.ejs"), raw(r"<%[^=\-][\s\S]*\btrips\b", "There is no loop over trips in the template yet.", file="views/trips.ejs")),
            step("`trips.ejs`: each article has the name in the `h3`, the description in the `p` and the button `Book this trip`.",
                 el("article h3", text="~^(egypt tour|tanzania safari|discover morocco)$", n=3, file="views/trips.ejs"),
                 el("article p", text="~(nile cruises|elephants|tangier)", n=3, file="views/trips.ejs"),
                 el("article button", text="Book this trip", n=3, file="views/trips.ejs")),
            step("`trips.ejs`: each article shows its picture from the folder `/img`, with the name of the trip as the alternative text.",
                 el("article img", {"src": r"~^/img/\w+\.jpg$", "alt": "~^(egypt tour|tanzania safari|discover morocco)$"}, n=3, file="views/trips.ejs")),
            clean(EJS_CLEAN),
        ],
        {"app.js": """
const express = require("express");
require("dotenv").config();
const trips = require("./data/data");

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (request, response) => {
  response.render("trips", { trips: trips });
});

app.use((request, response) => {
  response.status(404).render("404");
});

app.listen(process.env.PORT, () => {
  console.log(`Server started at http://localhost:${process.env.PORT}`);
});""", "views/trips.ejs": trips_page("""      <% trips.forEach((trip) => { %>
        <article>
          <h3><%= trip.name %></h3>
          <p><%= trip.description %></p>
          <img src="/img/<%= trip.image %>" alt="<%= trip.name %>">
          <button>Book this trip</button>
        </article>
      <% }) %>""")}, run=node(env={"PORT": "3000"}), ejsData={"trips": TRIPS}, points=12),
    question(
        "Add and update trips in MySQL", "Write",
        "Final 241, question 4 (12 points): model 4, adding 4, updating 4. The page `manage_trips.ejs` has two forms and shows `message` and `error` at the top.\n\n" + SETUP % "express ejs dotenv body-parser sequelize mysql2" +
        " HTML forms can only send GET or POST, so the update is also a POST.",
        [f("model/trip.js", TRIP_MODEL % "  "), f("app.js", TRIP_APP % ("// Import the model\n", """
app.get("/manage_trips/", (request, response) => {

});

// Add a trip then re-render the page
app.post("/api/trips/v1", (request, response) => {

});

// Search for a trip by name then update it
app.post("/api/trips/v1/update", (request, response) => {

});
""")), f("views/manage_trips.ejs", """
<section class="messages">
  <p class="message"><%= message %></p>
  <p class="error"><%= error %></p>
</section>

<form method="post" action="/api/trips/v1">
  <input type="text" name="name" required>
  <input type="text" name="description" required>
  <input type="text" name="image" required>
  <input type="submit" value="Add">
</form>

<form method="post" action="/api/trips/v1/update">
  <input type="text" name="name" required>
  <input type="text" name="description" required>
  <input type="text" name="image" required>
  <input type="submit" value="Update">
</form>
""", True), DB],
        [
            step("`trip.js`: define the columns `name`, `description` and `image` as text. Do not create an id; Sequelize manages it.",
                 run('return ["name", "description", "image"].map(k => /^(STRING|TEXT)$/.test(typeOf("Trip", k)));', [True, True, True], "~\\.define\\(", "name, description and image are text columns", file="model/trip.js"),
                 run('return !!__models.Trip.attrs.name && !__models.Trip.attrs.id;', True, "~\\.define\\(", "there are columns and none of them is id", file="model/trip.js")),
            step("`app.js`: import the model `Trip`.", code("CallExpression", r"^require\([\"'`]\./model/trip(\.js)?[\"'`]\)$", "app.js does not import ./model/trip yet.", file="app.js")),
            step("`GET /manage_trips/` renders `manage_trips`. The template needs a `message` and an `error`, both empty here.",
                 run('var r = await req("GET", "/manage_trips/"); return [r.view, r.data && r.data.message, r.data && r.data.error];', ["manage_trips", "", ""], "~^app\\.get\\(", "[view, message, error] for GET /manage_trips/", file="app.js")),
            step("`POST /api/trips/v1` saves the trip sent by the form.",
                 run(EMPTY_TRIPS + 'await req("POST", "/api/trips/v1", { name: "Oman Tour", description: "Desert", image: "oman.jpg" }, "form"); return __models.Trip.rows.map(t => [t.name, t.description, t.image]);',
                     [["Oman Tour", "Desert", "oman.jpg"]], "~^app\\.post\\(./api/trips/v1/?.,", "the saved trips after POST", file="app.js")),
            step("It then renders `manage_trips` again with a success `message` and an empty `error`.",
                 run(EMPTY_TRIPS + 'var r = await req("POST", "/api/trips/v1", { name: "Oman Tour", description: "Desert", image: "oman.jpg" }, "form"); return [r.view, !!(r.data && r.data.message), !!(r.data && r.data.error)];',
                     ["manage_trips", True, False], "~^app\\.post\\(./api/trips/v1/?.,", "[view, has a message, has an error] after adding", file="app.js")),
            step("`POST /api/trips/v1/update` finds the trip by its `name` and saves its new `description` and `image`.",
                 run('__models.Trip.rows = []; await __models.Trip.bulkCreate([{ name: "Egypt Tour", description: "a", image: "a.jpg" }, { name: "Oman Tour", description: "b", image: "b.jpg" }]);'
                     'await req("POST", "/api/trips/v1/update", { name: "Oman Tour", description: "Desert", image: "oman.jpg" }, "form"); return __models.Trip.rows.map(t => [t.name, t.description, t.image]);',
                     [["Egypt Tour", "a", "a.jpg"], ["Oman Tour", "Desert", "oman.jpg"]], "~^app\\.post\\(./api/trips/v1/update", "the trips after updating Oman Tour", file="app.js"),
                 code(["AwaitExpression", "CallExpression"], r"\.(save|update)\(", "The changed trip is never saved.", "~^app\\.post\\(./api/trips/v1/update", file="app.js")),
            step("It then renders `manage_trips` with a success `message`. If no trip has that name, it renders it with an `error` instead.",
                 run(EMPTY_TRIPS + 'await __models.Trip.create({ name: "Oman Tour", description: "b", image: "b.jpg" }); var out = []; for (const n of ["Oman Tour", "Mars Tour"]) { var r = await req("POST", "/api/trips/v1/update", { name: n, description: "c", image: "c.jpg" }, "form"); out.push([r.view, !!(r.data && r.data.message), !!(r.data && r.data.error)]); } return out;',
                     [["manage_trips", True, False], ["manage_trips", False, True]], "~^app\\.post\\(./api/trips/v1/update", "[view, has a message, has an error] for a known and an unknown name", file="app.js")),
            clean(JS_CLEAN),
        ],
        {"model/trip.js": TRIP_MODEL % """  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.STRING
  },
  image: {
    type: DataTypes.STRING
  }""", "app.js": TRIP_APP % ('const { Trip } = require("./model/trip");\n', """
app.get("/manage_trips/", (request, response) => {
  response.render("manage_trips", { message: "", error: "" });
});

// Add a trip then re-render the page
app.post("/api/trips/v1", async (request, response) => {
  const { name, description, image } = request.body;
  try {
    const trip = Trip.build({ name, description, image });
    await trip.save();
    response.render("manage_trips", { message: "Trip Added", error: "" });
  } catch (error) {
    response.render("manage_trips", { message: "", error: "Could not add the trip" });
  }
});

// Search for a trip by name then update it
app.post("/api/trips/v1/update", async (request, response) => {
  const { name, description, image } = request.body;
  try {
    const trip = await Trip.findOne({ where: { name: name } });
    if (!trip) {
      return response.render("manage_trips", { message: "", error: "Trip not found" });
    }
    trip.description = description;
    trip.image = image;
    await trip.save();
    response.render("manage_trips", { message: "Trip Updated", error: "" });
  } catch (error) {
    response.render("manage_trips", { message: "", error: "Could not update the trip" });
  }
});
""")}, run=node(env={"PORT": "3000"}), points=12),
]

# ------------------------------------------------------------------ term 242

DEPARTURES = [("SA-482", "11 May 2025", "11:30 PM", "Departed"), ("SA-291", "11 May 2025", "11:45 PM", "Boarding"),
              ("AT-493", "12 May 2025", "01:05 AM", "Check-In"), ("PY-392", "12 May 2025", "02:00 AM", "Cancelled")]
FLIGHTS = [
    {"number": "BA303", "departure": "Manama", "destination": "London", "price": 1650},
    {"number": "SV505", "departure": "Jeddah", "destination": "London", "price": 270},
    {"number": "SV101", "departure": "Riyadh", "destination": "Jeddah", "price": 250},
    {"number": "LH404", "departure": "Frankfurt", "destination": "London", "price": 1500},
    {"number": "TK404", "departure": "Istanbul", "destination": "Paris", "price": 500},
    {"number": "EK202", "departure": "Dubai", "destination": "London", "price": 1800},
]
BOOKS = [
    {"id": 1, "title": "The Clean Coder", "author": "Robert Martin", "language": "Generic"},
    {"id": 2, "title": "Python Programming", "author": "John M. Zelle", "language": "Python"},
    {"id": 3, "title": "The Road to React", "author": "Robin Wieruch", "language": "React, Javascript"},
]
SHOWN = '$$("#flights_body tr").map(r => r.cells[0].textContent.trim())'
SEARCH = '__alerts.length = 0; $("#departure").value = %s; var e = fire("#search_form", "submit"); '
BOOK_MODEL = """
const db = require("../config/database");
const { DataTypes } = require("sequelize");

const Book = db.sequelize.define("Book", {
%s
});

db.sequelize.sync({ alter: true });

module.exports = { Book };
"""
BOOK_APP = """
const express = require("express");
require("dotenv").config();
const db = require("./config/database");
%s
const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

app.get("/", (request, response) => {
  response.sendFile("./page/index.html", { root: __dirname });
});
%s""" + LISTEN
TWO_BOOKS = ('__models.Book.rows = []; for (const b of [{ title: "Clean Code", author: "Robert C. Martin", count: 10, category: "Software Development" }, { title: "Code Complete", author: "Steve McConnell", count: 5, category: "Software Construction" }]) '
             'await req("POST", "/api/books/v1/insert", b, "form"); ')
ASK = 'var ask = async (c, n) => { var r = await req("GET", "/api/books/v1/search?category_search=" + encodeURIComponent(c) + "&count_search=" + n); return String(r.text === undefined ? JSON.stringify(r.json) : r.text).replace(/<[^>]*>/g, " "); }; '

BOOKS_START = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Coding Books</title>
  <link rel="stylesheet" href="/css/main-styles.css">
</head>
<body>
  <header>
    <h1>Coding Books</h1>
  </header>
  <main>
    <h2>List of best coding books:</h2>

  </main>
  <footer>
    <p>Copyright 2025</p>
  </footer>
</body>
</html>"""

final_242 = [
    question(
        "Departure flights", "Write",
        "Final 242, question 1 (10 points): HTML 5, CSS 5. Show the departure flights from Riyadh as in the expected output. Work in `index.html` and `style.css`.",
        [f("index.html", page("  \n", "Document", sheet("style.css"))), f("style.css")],
        [
            step("Set the page title to `Riyadh Airport Flights Schedule`.", el("head title", text="Riyadh Airport Flights Schedule")),
            step("Create a table whose first row shows one single heading, `Departure Flights`, over all four columns.",
                 el("table tr:first-child th", {"colspan": "4"}, "Departure Flights")),
            step("The second row shows the headings `Flight No`, `Date`, `Departure Time` and `Check In`.",
                 el("table th", text="~^(flight no|date|departure time|check in)$", n=4)),
            step("Enter the four flights: " + "; ".join("`%s`, `%s`, `%s`, `%s`" % r for r in DEPARTURES) + ".", *[rows_are([r], r[0]) for r in DEPARTURES]),
            step("Give the last cell of `Boarding` and `Check-In` the class `green`, and the last cell of `Departed` and `Cancelled` the class `red`.",
                 el("td.green", text="~^(boarding|check-in)$", n=2, max=2), el("td.red", text="~^(departed|cancelled)$", n=2, max=2)),
            step("Table: a width of 60%, a margin of 20px, a solid collapsed border 2px thick, centred text and the font `Georgia`.",
                 css("table", {"width": "60%"}, file="style.css"), css("table", {"margin": "20px"}, file="style.css"),
                 css("table", {"border-width": "2px", "border-style": "solid"}, file="style.css"), css("table", {"border-collapse": "collapse"}, file="style.css"),
                 css("table", {"text-align": "center"}, file="style.css"), css("table", {"font-family": "~georgia"}, file="style.css")),
            step("All table cells have 10px of padding. The header cells have the background `#47c0bb` and the text colour `#ffffff`.",
                 css(["td", "table td"], {"padding": "10px"}, file="style.css"), css(["th", "table th"], {"padding": "10px"}, file="style.css"),
                 css(["th", "table th"], {"background-color": "#47c0bb"}, file="style.css"), css(["th", "table th"], {"color": "#ffffff"}, file="style.css")),
            step("Even rows have the background `#f4faf9`.",
                 css(["tr:nth-child(even)", "tr:nth-child(2n)", "table tr:nth-child(even)", "tbody tr:nth-child(even)"], {"background-color": "#f4faf9"}, file="style.css")),
            step("The classes `green` and `red` have bold text and a pointer cursor.",
                 *[css([f".{c}", f"td.{c}"], {"font-weight": ["bold", "700"], "cursor": "pointer"}, file="style.css") for c in ("green", "red")]),
            step("With the mouse over them, `green` cells get a green background and `red` cells a red one, both with the text colour `#ffffff`.",
                 *[css([f".{c}:hover", f"td.{c}:hover"], {"background-color": c, "color": "#ffffff"}, file="style.css") for c in ("green", "red")]),
            clean(),
        ],
        {"index.html": page("""
  <table>
    <tr>
      <th colspan="4">Departure Flights</th>
    </tr>
    <tr>
      <th>Flight No</th>
      <th>Date</th>
      <th>Departure Time</th>
      <th>Check In</th>
    </tr>
""" + "\n".join(f"""    <tr>
      <td>{a}</td>
      <td>{b}</td>
      <td>{c}</td>
      <td class="{'green' if d in ('Boarding', 'Check-In') else 'red'}">{d}</td>
    </tr>""" for a, b, c, d in DEPARTURES) + """
  </table>""", "Riyadh Airport Flights Schedule", sheet("style.css")), "style.css": """
table {
  width: 60%;
  margin: 20px;
  border: 2px solid black;
  border-collapse: collapse;
  text-align: center;
  font-family: Georgia, serif;
}

th,
td {
  padding: 10px;
}

th {
  background-color: #47c0bb;
  color: #ffffff;
}

tr:nth-child(even) {
  background-color: #f4faf9;
}

.green,
.red {
  font-weight: bold;
  cursor: pointer;
}

.green {
  color: green;
}

.red {
  color: red;
}

.green:hover {
  background-color: green;
  color: #ffffff;
}

.red:hover {
  background-color: red;
  color: #ffffff;
}"""}, target=True, points=10),
    question(
        "Search flights", "Write",
        "Final 242, question 2 (10 points): loading 5, search and validation 5. Load the flights of `data.js` into the table and make the search work. Write your code in `q2.js`.\n\n"
        "The starting code was not kept with the paper, so the ids and the function name below are ours.",
        [f("q2.js"), f("data.js", js_array("flights", FLIGHTS, False), True), f("index.html", page("""
  <h1>Search Flights</h1>
  <form id="search_form">
    <input type="text" id="departure" name="departure" placeholder="Search Departure...">
    <button>Search</button>
  </form>
  <table>
    <thead>
      <tr><th>Flight Number</th><th>Departure</th><th>Destination</th><th>Price ($)</th></tr>
    </thead>
    <tbody id="flights_body"></tbody>
  </table>
  <script src="data.js"></script>
  """ + SCRIPT.replace("index.js", "q2.js"), "Search Flights"), True)],
        [
            step("Write a function `loadFlights(list)` that empties the `tbody` with the id `flights_body`, then adds one row per flight: number, departure, destination and price.",
                 run('var one = (n) => ({ number: n, departure: "Abha", destination: "Taif", price: 90 }); loadFlights([one("X1"), one("X2")]); var a = $$("#flights_body tr").map(r => [].map.call(r.cells, c => c.textContent.trim())); loadFlights([one("X3")]); return [a, ' + SHOWN + "];",
                     [[["X1", "Abha", "Taif", "90"], ["X2", "Abha", "Taif", "90"]], ["X3"]], "loadFlights", "the rows for two flights, then the numbers for one")),
            step("When the window loads, show all the flights of `data.js`.",
                 run('return window.__shown;', 6, "~(addEventListener\\(.load|onload)", "the number of rows after the window loads")),
            step("Submitting the search form never reloads the page.",
                 run(SEARCH % '"Riyadh"' + "return e.defaultPrevented;", True, SUBMIT, "the default action is stopped")),
            step("The search shows only the flights from the typed departure city. It is not case-sensitive.",
                 run(SEARCH % '"Riyadh"' + "var a = " + SHOWN + "; " + (SEARCH % '"jEDDAH"').replace("var e = ", "") + "return [a, " + SHOWN + "];", [["SV101"], ["SV505"]], SUBMIT, "the flights for Riyadh, then for jEDDAH")),
            step("If the user types no city, show the alert `Please enter a city`.",
                 run(SEARCH % '""' + 'return __alerts.length === 1 && /enter a city/i.test(__alerts[0]);', True, SUBMIT, "one alert that asks for a city")),
            step("If no flight matches, show the alert `Flight not found for given Departure`.",
                 run(SEARCH % '"Tokyo"' + 'return __alerts.length === 1 && /not found/i.test(__alerts[0]);', True, SUBMIT, "one alert that says the flight was not found")),
            clean(JS_CLEAN),
        ],
        {"q2.js": """
const tbody = document.querySelector("#flights_body");
const form = document.querySelector("#search_form");
const departure = document.querySelector("#departure");

function loadFlights(list) {
  tbody.innerHTML = "";
  list.forEach((flight) => {
    const tr = document.createElement("tr");
    [flight.number, flight.departure, flight.destination, flight.price].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

window.addEventListener("load", () => {
  loadFlights(flights);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = departure.value.trim().toLowerCase();

  if (city === "") {
    alert("Please enter a city");
    return;
  }

  const found = flights.filter((flight) => flight.departure.toLowerCase() === city);
  loadFlights(found);

  if (found.length === 0) {
    alert("Flight not found for given Departure");
  }
});"""}, run={**dom("index.html", "q2.js"), "setup": js_array("flights", FLIGHTS, False).replace("const flights", "window.flights") + '; window.addEventListener("load", () => setTimeout(() => { window.__shown = $$("#flights_body tr").length; }, 5));'}, points=10),
    question(
        "Coding books with EJS partials", "Write",
        "Final 242, question 3 (10 points): setup 2, partials 3, table 2.5, route 2.5. Turn this HTML page into EJS templates and show the books of the array.\n\n" + SETUP % "express ejs dotenv",
        [f("app.js", """
const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.static("public"));




app.listen(process.env.PORT, () => {
  console.log(`Server started at http://localhost:${process.env.PORT}`);
});
"""), f("views/index.ejs", BOOKS_START), f("views/partials/head.ejs"), f("views/partials/header.ejs"), f("views/partials/footer.ejs"),
         f("data/data.js", js_array("BOOKS", BOOKS), True), ENV],
        [
            step("Move the whole `head` of the page to `partials/head.ejs`.", el("head title", text="Coding Books", file="views/partials/head.ejs"), el("head link", {"href": "/css/main-styles.css"}, file="views/partials/head.ejs")),
            step("Move the `header` to `partials/header.ejs` and the `footer` to `partials/footer.ejs`.",
                 el("header h1", text="Coding Books", file="views/partials/header.ejs"), el("footer p", text=r"~copyright", file="views/partials/footer.ejs")),
            step("Include the three partials in `index.ejs`, in place of what you moved.",
                 *[include(n, "views/index.ejs") for n in ("head", "header", "footer")]),
            step("`index.ejs`: under the level 2 heading, add a table with the headings `Title`, `Author` and `Programming Language`.",
                 el("table th", text="~^(title|author|programming language)$", n=3, file="views/index.ejs")),
            step("`index.ejs`: loop over `books` and write one row per book with its `title`, `author` and `language`.",
                 el("table td", text="~^(the clean coder|python programming|the road to react)$", n=3, file="views/index.ejs"),
                 el("table td", text=r"~^(robert martin|john m\. zelle|robin wieruch)$", n=3, file="views/index.ejs"),
                 el("table td", text="~^(generic|python|react, javascript)$", n=3, file="views/index.ejs")),
            step("Add the id dataset property to each of those rows: `data-id` holds the `id` of the book.",
                 el("table tr[data-id]", {"data-id": "~^[123]$"}, n=3, file="views/index.ejs")),
            step("`app.js`: use `ejs` as the view engine, and make the default route `/` render `index` with the array, under the name `books`.",
                 run('__app.settings["view engine"]', "ejs", "~^app\\.set\\(", "the view engine"),
                 run('var r = await req("GET", "/"); return [r.view, r.data && r.data.books && r.data.books.length];', ["index", 3], "~^app\\.get\\(", "[view, number of books] for GET /")),
            clean(EJS_CLEAN),
        ],
        {"app.js": """
const express = require("express");
require("dotenv").config();
const books = require("./data/data");

const app = express();
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (request, response) => {
  response.render("index", { books: books });
});

app.listen(process.env.PORT, () => {
  console.log(`Server started at http://localhost:${process.env.PORT}`);
});""", "views/index.ejs": """
<!DOCTYPE html>
<html lang="en">
<%- include("partials/head") %>
<body>
  <%- include("partials/header") %>
  <main>
    <h2>List of best coding books:</h2>
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Programming Language</th>
        </tr>
      </thead>
      <tbody>
        <% books.forEach((book) => { %>
          <tr data-id="<%= book.id %>">
            <td><%= book.title %></td>
            <td><%= book.author %></td>
            <td><%= book.language %></td>
          </tr>
        <% }) %>
      </tbody>
    </table>
  </main>
  <%- include("partials/footer") %>
</body>
</html>""", "views/partials/head.ejs": """
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Coding Books</title>
  <link rel="stylesheet" href="/css/main-styles.css">
</head>""", "views/partials/header.ejs": """
<header>
  <h1>Coding Books</h1>
</header>""", "views/partials/footer.ejs": """
<footer>
  <p>Copyright 2025</p>
</footer>"""}, run=node(env={"PORT": "3000"}), ejsData={"books": BOOKS}, points=10),
    question(
        "Insert and search books in MySQL", "Write",
        "Final 242, question 4 (10 points): database 2, model 2, insertion 2, search 4. The page `page/index.html` has a form that inserts a book and a form that searches by category and count.\n\n"
        + SETUP % "express dotenv sequelize mysql2" + " The connection in `config/database.js` is ready too.",
        [f("model/model.js", BOOK_MODEL % "  "), f("app.js", BOOK_APP % ("// Import the model\n", "\n\n\n")), f("page/index.html", page("""
  <form method="post" action="/api/books/v1/insert">
    <fieldset>
      <legend>Insert a new Book</legend>
      <label for="title">Title:</label> <input type="text" id="title" name="title">
      <label for="author">Author:</label> <input type="text" id="author" name="author">
      <label for="count">Count:</label> <input type="number" id="count" name="count">
      <label for="category">Category:</label> <input type="text" id="category" name="category">
      <button>Insert</button>
    </fieldset>
  </form>
  <form method="get" action="/api/books/v1/search">
    <fieldset>
      <legend>Search for books in a category with a count less than the specified number:</legend>
      <label for="category_search">Category:</label> <input type="text" id="category_search" name="category_search">
      <label for="count_search">Count:</label> <input type="number" id="count_search" name="count_search">
      <button>Search</button>
    </fieldset>
  </form>""", "PSU Library"), True), DB],
        [
            step("`model.js`: create the data model of `Book` with the attributes `title`, `author` and `category` (strings) and `count` (an integer).",
                 run('return ["title", "author", "category", "count"].map(k => typeOf("Book", k));', ["STRING", "STRING", "STRING", "INTEGER"], "~\\.define\\(", "the types of title, author, category and count", file="model/model.js")),
            step("`app.js`: import the model `Book`, and `Op` from `sequelize`.",
                 code("CallExpression", r"^require\([\"'`]\./model/model(\.js)?[\"'`]\)$", "app.js does not import ./model/model yet.", file="app.js"),
                 code("VariableDeclarator", r"Op.*require\(.sequelize.\)|^Op=\w+\.Op$", "Op is not imported yet.", file="app.js")),
            step("`POST /api/books/v1/insert` saves the book sent by the form.",
                 run(TWO_BOOKS + "return __models.Book.rows.map(b => [b.title, b.author, Number(b.count), b.category]);",
                     [["Clean Code", "Robert C. Martin", 10, "Software Development"], ["Code Complete", "Steve McConnell", 5, "Software Construction"]], "~^app\\.post\\(", "the books in the database after two insertions", file="app.js")),
            step("After saving, it shows the confirmation `Successful Insertion`.",
                 run('var r = await req("POST", "/api/books/v1/insert", { title: "Core Java", author: "Gary", count: 5, category: "Programming" }, "form"); return /successful insertion/i.test(r.text === undefined ? JSON.stringify(r.json) : r.text);',
                     True, "~^app\\.post\\(", "the answer says Successful Insertion", file="app.js")),
            step("`GET /api/books/v1/search` reads `category_search` and `count_search` from the address, and answers with `Total books` and the number of books in that category with a count below that number.",
                 run(TWO_BOOKS + ASK + 'var a = await ask("Software Development", 15); return [/total books/i.test(a), (a.match(/\\d+/) || [])[0]];', [True, "1"], "~^app\\.get\\(./api/books/v1/search", "[says Total books, number] for Software Development and 15", file="app.js"),
                 run(TWO_BOOKS + ASK + 'return [(await ask("Software Development", 8)).match(/\\d+/)[0], (await ask("Programming", 50)).match(/\\d+/)[0]];', ["0", "0"], "~^app\\.get\\(./api/books/v1/search", "the numbers when only one of the two criteria matches", file="app.js")),
            step("The answer has only the number, not the books themselves, and the database does the filtering with an operator of `Op`.",
                 run(TWO_BOOKS + ASK + 'var a = await ask("Software Development", 15); return /1/.test(a) && !/clean code|martin/i.test(a);', True, "~^app\\.get\\(./api/books/v1/search", "the answer has the number and no book", file="app.js"),
                 code("MemberExpression", r"^Op\.(lt|lte|between)$", "No operator from Op compares the count.", "~^app\\.get\\(./api/books/v1/search", file="app.js")),
            clean(JS_CLEAN),
        ],
        {"model/model.js": BOOK_MODEL % """  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  author: {
    type: DataTypes.STRING
  },
  count: {
    type: DataTypes.INTEGER
  },
  category: {
    type: DataTypes.STRING
  }""", "app.js": BOOK_APP % ('const { Op } = require("sequelize");\nconst { Book } = require("./model/model");\n', """
app.post("/api/books/v1/insert", async (request, response) => {
  const { title, author, count, category } = request.body;
  try {
    const book = Book.build({ title, author, count, category });
    await book.save();
    response.send("<h3>Successful Insertion</h3>");
  } catch (error) {
    response.status(500).send("<h3>Insertion failed</h3>");
  }
});

app.get("/api/books/v1/search", async (request, response) => {
  const { category_search, count_search } = request.query;
  const total = await Book.count({
    where: {
      category: category_search,
      count: { [Op.lt]: count_search }
    }
  });
  response.send(`<h3>Total books</h3><p>${total}</p>`);
});
""")}, run=node(env={"PORT": "3000"}), points=10),
]

# ------------------------------------------------------------------ term 252, reconstructed

RESTAURANTS = [
    {"id": 1, "name": "La Bella Italia", "cuisine": "Italian", "rating": 5, "price": "fine dining", "image": "italian.jpg"},
    {"id": 2, "name": "Sakura Garden", "cuisine": "Japanese", "rating": 4, "price": "mid-range", "image": "japanese.jpg"},
    {"id": 3, "name": "El Rancho", "cuisine": "Mexican", "rating": 4, "price": "budget", "image": "mexican.jpg"},
    {"id": 4, "name": "Trattoria Romano", "cuisine": "Italian", "rating": 3, "price": "mid-range", "image": "italian2.jpg"},
]
RECON = "This paper was rebuilt by a student from their own answers to the 252 final, so the wording and the marks are not official."
NAMES = "~^(la bella italia|sakura garden|el rancho|trattoria romano)$"


def cards_page(body):
    return page(f"""
  <%- include("partials/header") %>
  <main>
    <h1>Discover Great Restaurants</h1>
    <div class="card-grid">
{body}
    </div>
  </main>
  <%- include("partials/footer") %>""", "Fork &amp; Flame", '<link rel="stylesheet" href="/css/style.css">')


CARD = """      <div class="card">
        <img src="/images/italian.jpg" alt="Restaurant 1 name">
        <span class="cuisine-tag">Restaurant 1 cuisine</span>
        <h2>Restaurant 1 name</h2>
        <div class="star-rating" style="--rating:5"></div>
        <p class="price-tag">Restaurant 1 price</p>
        <a href="/restaurant/1" class="btn">View Details</a>
      </div>"""
REST_MODEL = """
const db = require("../config/database");
const { DataTypes } = require("sequelize");

const Restaurant = db.sequelize.define("Restaurant", {
%s
});

db.sequelize.sync({ alter: true });

module.exports = { Restaurant };
"""
REST_APP = """
require("dotenv").config();
const { Op } = require("sequelize");
const express = require("express");
const db = require("./config/database");
%s
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static("public"));

app.get("/", (request, response) => {
  response.sendFile("./public/pages/index.html", { root: __dirname });
});

app.post("/api/restaurant/insert/", async (request, response) => {
%s
});

app.get("/api/restaurant/best-deal/", async (request, response) => {
%s
});
""" + LISTEN
DEALS = ('__models.Restaurant.rows = []; await __models.Restaurant.bulkCreate([{ name: "La Bella Italia", cuisine: "Italian", price_per_person: 90 }, { name: "Trattoria Romano", cuisine: "Italian", price_per_person: 45 }, '
         '{ name: "Pasta Corner", cuisine: "Italian", price_per_person: 60 }, { name: "Taco Loco", cuisine: "Mexican", price_per_person: 20 }]); ')

final_252 = [
    question(
        "A page with three cards", "Write",
        "Question 1 (8 points, estimated). Build a page with a header, a navigation bar, three cards and a footer, as in the expected output.\n\n" + RECON +
        " The paper puts the CSS in `<style>` tags. Here it goes in `styles.css`, which the page already links.",
        [f("index.html", page("  \n", "My Website", sheet())), f("styles.css")],
        [
            step("Add a `header` with the site title `My Website`, a `nav` with the links `Home`, `About` and `Contact`, a `main` and a `footer` with some text.",
                 el("header h1, header h2, header p", text="My Website"), el("nav a", text="~^(home|about|contact)$", n=3), el("body main"), el("body footer", text=r"~\w")),
            step("In `main`, add three elements with the class `card`.", el("main .card", n=3, max=3)),
            step("Card 1: a form with a `fieldset` whose legend is `Personal information:`. It has a name (text), an email and a submit button, and each field has its label.",
                 el(".card form fieldset legend", text="~^personal information:?$"), el('.card form input[type="text"], .card form input:not([type])', miss="The form has no text field for the name."),
                 el('.card form input[type="email"]'), el('.card form input[type="submit"], .card form button[type="submit"], .card form button:not([type])', miss="No button submits the form."), fn(LABELS)),
            step("Card 2: the heading `Services` and an unordered list with `Web Design`, `Web Development` and `SEO`.",
                 el(".card h1, .card h2, .card h3", text="Services"), el(".card ul li", text="~^(web design|web development|seo)$", n=3)),
            step("Card 3: the image `user-profile.jpg` with an alternative text, the caption `this is a simple profile card` and a button `follow`.",
                 el(".card img", {"src": r"~^(\./)?user-profile\.jpg$", "alt": r"~\S"}), el(".card p, .card figcaption", text="~this is a simple profile card"), el(".card button", text="follow")),
            step("CSS: `main` is a grid with three columns of equal width.",
                 css("main", {"display": "grid"}, file="styles.css"), css("main", {"grid-template-columns": THREE + ["auto auto auto", "repeat(3, auto)"]}, file="styles.css")),
            step("CSS: the `header`, the `nav` and the `footer` each have a background colour.",
                 *[css(t, {"background-color": True}, file="styles.css") for t in ("header", "nav", "footer")]),
            clean(),
        ],
        {"index.html": page("""
  <header>
    <h1>My Website</h1>
  </header>
  <nav>
    <a href="#">Home</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
  </nav>
  <main>
    <section class="card">
      <h2>Contact Us</h2>
      <form action="#" method="post">
        <fieldset>
          <legend>Personal information:</legend>
          <label for="name">Name:</label>
          <input type="text" id="name" name="name">
          <label for="email">Email:</label>
          <input type="email" id="email" name="email">
          <input type="submit" value="Submit">
        </fieldset>
      </form>
    </section>
    <section class="card">
      <h2>Services</h2>
      <ul>
        <li>Web Design</li>
        <li>Web Development</li>
        <li>SEO</li>
      </ul>
    </section>
    <section class="card">
      <img src="user-profile.jpg" alt="Profile picture">
      <p>this is a simple profile card</p>
      <button type="button">follow</button>
    </section>
  </main>
  <footer>
    <p>Footer Content</p>
  </footer>""", "My Website", sheet()), "styles.css": """
header,
nav,
footer {
  padding: 16px;
  text-align: center;
  color: white;
}

header {
  background-color: #4b49b6;
}

nav {
  background-color: #1f2a44;
}

nav a {
  margin: 0 16px;
  color: white;
}

main {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 30px;
}

.card {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

footer {
  background-color: #1f2a44;
}"""}, target=True, points=8),
    question(
        "Event registration form", "Write",
        "Question 2 (8 points, estimated): drop-down 4, email 3, reset 1. Make the form work with JavaScript only.\n\n" + RECON +
        " The page gives an empty `span` with the id `email_error` for the message.",
        [f("script.js"), f("index.html", page("""
  <h2>Event Registration</h2>
  <form id="registration_form">
    <label for="name">Full Name</label>
    <input type="text" id="name" name="name" required>
    <label for="email">Email</label>
    <input type="text" id="email" name="email">
    <span id="email_error"></span>
    <label><input type="radio" id="technical" name="event_type" value="technical"> Technical</label>
    <label><input type="radio" id="cultural" name="event_type" value="cultural"> Cultural</label>
    <label for="event_list">Select Event Session</label>
    <select id="event_list"></select>
    <input type="submit">
    <input type="reset">
  </form>
  """ + SCRIPT.replace("index.js", "script.js"), "Event Registration Form", "<style>input.error { background-color: #fee2e2; border-color: #dc2626; }</style>"), True)],
        [
            step("When the user chooses `Technical`, the list `event_list` offers `Hackathon` and `Web Development Contest`.",
                 run('var pick = id => { $(id).checked = true; ["click", "input", "change"].forEach(t => fire(id, t)); return $$("#event_list option").map(o => o.textContent.trim()); }; return pick("#technical");',
                     ["Hackathon", "Web Development Contest"], "~addEventListener\\(.(change|click|input)", "the options for Technical")),
            step("When the user chooses `Cultural`, it offers `Photography Contest` and `Talent Show`. The earlier options are replaced, not kept.",
                 run('var pick = id => { $(id).checked = true; ["click", "input", "change"].forEach(t => fire(id, t)); return $$("#event_list option").map(o => o.textContent.trim()); }; pick("#technical"); return pick("#cultural");',
                     ["Photography Contest", "Talent Show"], "~addEventListener\\(.(change|click|input)", "the options for Cultural after Technical")),
            step("When the form is submitted, check the email with `/^[a-zA-Z0-9_\\-\\.]+@psu\\.edu\\.sa$/`. An invalid email stops the form; a valid one does not.",
                 run('return ["abdullah@gmail.com", "test@psu.com", "plain text", "jane.doe@psu.edu.sa"].map(v => { $("#email").value = v; return fire("#registration_form", "submit").defaultPrevented; });',
                     [True, True, True, False], SUBMIT, "whether each email is stopped: two wrong domains, plain text, a PSU email"),
                 code("Literal", r"^/.*psu", "The regular expression from the paper was not found.")),
            step("An invalid email also gets the class `error`, and `email_error` shows a message.",
                 run('$("#email_error").textContent = ""; $("#email").value = "abdullah@gmail.com"; fire("#registration_form", "submit"); return [$("#email").classList.contains("error"), $("#email_error").textContent.trim() !== ""];',
                     [True, True], SUBMIT, "[has the class error, shows a message]")),
            step("When the user goes back into the email field, the class and the message disappear.",
                 run('$("#email").value = "abdullah@gmail.com"; fire("#registration_form", "submit"); var a = $("#email").classList.contains("error"); fire("#email", "focus"); fire("#email", "focusin"); return [a, $("#email").classList.contains("error"), $("#email_error").textContent.trim()];',
                     [True, False, ""], "~addEventListener\\(.focus", "[class before, class after, message after]")),
            clean(JS_CLEAN),
        ],
        {"script.js": r"""
const form = document.querySelector("#registration_form");
const email = document.querySelector("#email");
const emailError = document.querySelector("#email_error");
const eventList = document.querySelector("#event_list");

const events = {
  technical: ["Hackathon", "Web Development Contest"],
  cultural: ["Photography Contest", "Talent Show"]
};

document.querySelectorAll('input[name="event_type"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    eventList.innerHTML = "";
    events[radio.value].forEach((name) => {
      const option = document.createElement("option");
      option.textContent = name;
      eventList.appendChild(option);
    });
  });
});

form.addEventListener("submit", (e) => {
  const pattern = /^[a-zA-Z0-9_\-\.]+@psu\.edu\.sa$/;
  if (!pattern.test(email.value)) {
    e.preventDefault();
    email.classList.add("error");
    emailError.textContent = "The email has to be a valid PSU email!";
  }
});

email.addEventListener("focus", () => {
  email.classList.remove("error");
  emailError.textContent = "";
});"""}, run=dom("index.html", "script.js"), points=8),
    question(
        "Restaurant catalog with EJS", "Write",
        "Question 3 (12 points, estimated): setup 3, templates 5, routes 4. Build the website Fork & Flame from an array of restaurants.\n\n" + RECON + " " + SETUP % "express ejs dotenv" +
        " Careful: `/restaurant/Italian` and `/restaurant/1` have the same shape, so your code must tell a cuisine from an id.",
        [f("app.js", """
const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.static("public"));




app.listen(process.env.PORT, () => {
  console.log(`Fork & Flame is running at http://localhost:${process.env.PORT}`);
});
"""), f("views/index.ejs", cards_page(CARD)), f("data/restaurants.js", js_array("restaurants", RESTAURANTS), True),
         f("views/partials/header.ejs", '<header>\n  <a href="/">Fork &amp; Flame</a>\n</header>', True),
         f("views/partials/footer.ejs", "<footer>\n  <p>&copy; 2026 Fork &amp; Flame</p>\n</footer>", True), ENV],
        [
            step("`index.ejs`: replace the sample card with a loop over `restaurants`, one `div` with the class `card` per restaurant.", el("div.card", n=4, max=4, file="views/index.ejs")),
            step("Each card shows the name in the `h2`, the cuisine, the price, and the rating in the style variable `--rating`.",
                 el(".card h2", text=NAMES, n=4, file="views/index.ejs"), el(".card .cuisine-tag", text="~^(italian|japanese|mexican)$", n=4, file="views/index.ejs"),
                 el(".card .price-tag", text="~^(fine dining|mid-range|budget)$", n=4, file="views/index.ejs"), el(".card .star-rating", {"style": r"~--rating:\s*[345]"}, n=4, file="views/index.ejs")),
            step("Each card shows its image from `/images/`, with the name as the alternative text, and its `View Details` link opens `/restaurant/` and the id.",
                 el(".card img", {"src": r"~^/images/\w+\.jpg$", "alt": NAMES}, n=4, file="views/index.ejs"), el(".card a", {"href": r"~^/restaurant/[1-4]$"}, "View Details", n=4, file="views/index.ejs")),
            step("`app.js`: use `ejs`, and make `GET /` render `index` with all the restaurants, under the name `restaurants`.",
                 run('__app.settings["view engine"]', "ejs", "~^app\\.set\\(", "the view engine"),
                 run('var r = await req("GET", "/"); return [r.view, r.data && r.data.restaurants && r.data.restaurants.length];', ["index", 4], "~^app\\.get\\(././?.,", "[view, number of restaurants] for GET /")),
            step("`GET /restaurant/Italian` renders `index` with only the restaurants of that cuisine.",
                 run('var r = await req("GET", "/restaurant/Italian"); return [r.view, r.data && r.data.restaurants && r.data.restaurants.map(x => x.name)];', ["index", ["La Bella Italia", "Trattoria Romano"]], "~^app\\.get\\(./restaurant", "[view, names] for GET /restaurant/Italian")),
            step("`GET /restaurant/2` renders `details` with the one restaurant that has that id, under the name `restaurant`.",
                 run('var r = await req("GET", "/restaurant/2"); return [r.view, r.data && r.data.restaurant && r.data.restaurant.name];', ["details", "Sakura Garden"], "~^app\\.get\\(./restaurant", "[view, name] for GET /restaurant/2")),
            step("Any other address renders `404` with status 404.",
                 run('var r = await req("GET", "/menu/today"); return [r.status, r.view];', [404, "404"], "~^app\\.use\\((\\(|\\w+=>|function)", "[status, view] for GET /menu/today")),
            clean(EJS_CLEAN),
        ],
        {"app.js": """
const express = require("express");
require("dotenv").config();
const restaurants = require("./data/restaurants");

const app = express();
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (request, response) => {
  response.render("index", { restaurants: restaurants });
});

app.get("/restaurant/:value", (request, response, next) => {
  const { value } = request.params;

  // A number is an id, anything else is a cuisine.
  if (isNaN(value)) {
    const matches = restaurants.filter((r) => r.cuisine === value);
    return response.render("index", { restaurants: matches });
  }

  const restaurant = restaurants.find((r) => r.id === Number(value));
  if (!restaurant) {
    return next();
  }
  response.render("details", { restaurant: restaurant });
});

app.use((request, response) => {
  response.status(404).render("404");
});

app.listen(process.env.PORT, () => {
  console.log(`Fork & Flame is running at http://localhost:${process.env.PORT}`);
});""", "views/index.ejs": cards_page("""      <% restaurants.forEach((restaurant) => { %>
        <div class="card">
          <img src="/images/<%= restaurant.image %>" alt="<%= restaurant.name %>">
          <span class="cuisine-tag"><%= restaurant.cuisine %></span>
          <h2><%= restaurant.name %></h2>
          <div class="star-rating" style="--rating:<%= restaurant.rating %>"></div>
          <p class="price-tag"><%= restaurant.price %></p>
          <a href="/restaurant/<%= restaurant.id %>" class="btn">View Details</a>
        </div>
      <% }) %>""")}, run=node(env={"PORT": "3000"}), ejsData={"restaurants": RESTAURANTS}, points=12),
    question(
        "Best deal finder with MySQL", "Write",
        "Question 4 (12 points, estimated): setup 1, model 3, insertion 4, best deal 4. The given page has a form that adds a restaurant (POST) and a form that finds the cheapest one within a budget (GET).\n\n"
        + RECON + " " + SETUP % "express dotenv sequelize mysql2",
        [f("model/restaurant.js", REST_MODEL % "  "), f("app.js", REST_APP % ("// Import the Restaurant model\n", "", "")), DB],
        [
            step("`restaurant.js`: define `name` (a string that can't be null), `cuisine` and `location` (strings), `rating` and `price_per_person` (integers). Do not create an id.",
                 run('return ["name", "cuisine", "location", "rating", "price_per_person"].map(k => typeOf("Restaurant", k));', ["STRING", "STRING", "STRING", "INTEGER", "INTEGER"], "~\\.define\\(", "the types of the five columns", file="model/restaurant.js"),
                 run('var a = __models.Restaurant.attrs; return [a.name.allowNull, "id" in a];', [False, False], "~\\.define\\(", "[name can be null, id was created]", file="model/restaurant.js")),
            step("`app.js`: import the model `Restaurant`.", code("CallExpression", r"^require\([\"'`]\./model/restaurant(\.js)?[\"'`]\)$", "app.js does not import ./model/restaurant yet.", file="app.js")),
            step("`POST /api/restaurant/insert/` saves the restaurant sent by the form.",
                 run('__models.Restaurant.rows = []; await req("POST", "/api/restaurant/insert/", { name: "The Olive Garden", cuisine: "Italian", location: "Riyadh", rating: 4, price_per_person: 45 }, "form"); return __models.Restaurant.rows.map(r => [r.name, r.cuisine, r.location, Number(r.rating), Number(r.price_per_person)]);',
                     [["The Olive Garden", "Italian", "Riyadh", 4, 45]], "~^app\\.post\\(", "the saved restaurants after POST", file="app.js")),
            step("Whether saving works or fails, that route sends the user back to `/`.",
                 run('var a = await req("POST", "/api/restaurant/insert/", { name: "Zen", cuisine: "Japanese" }, "form"), b = await req("POST", "/api/restaurant/insert/", { cuisine: "Japanese" }, "form"); return [a.location, b.location];', ["/", "/"], "~^app\\.post\\(", "the redirects with a name and without one", file="app.js")),
            step("`GET /api/restaurant/best-deal/` reads `cuisine` and `budget` from the query string and finds the restaurants of that cuisine whose `price_per_person` is at most the budget. It answers with JSON: `count` is how many there are.",
                 run(DEALS + 'var ask = async q => (await req("GET", "/api/restaurant/best-deal/?" + q)).json.count; return [await ask("cuisine=Italian&budget=60"), await ask("cuisine=Italian&budget=100"), await ask("cuisine=Mexican&budget=10")];', [2, 3, 0], "~^app\\.get\\(./api/restaurant/best-deal", "count for Italian within 60, Italian within 100, and Mexican within 10", file="app.js"),
                 code("MemberExpression", r"^Op\.(lte|lt|between)$", "No operator from Op compares the price with the budget.", "~^app\\.get\\(./api/restaurant/best-deal", file="app.js")),
            step("In the same answer, `best` is the cheapest of those restaurants.",
                 run(DEALS + 'var r = await req("GET", "/api/restaurant/best-deal/?cuisine=Italian&budget=100"); return r.json.best && r.json.best.name;', "Trattoria Romano", "~^app\\.get\\(./api/restaurant/best-deal", "the name of best for Italian within 100", file="app.js")),
            clean(JS_CLEAN),
        ],
        {"model/restaurant.js": REST_MODEL % """  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cuisine: {
    type: DataTypes.STRING
  },
  location: {
    type: DataTypes.STRING
  },
  rating: {
    type: DataTypes.INTEGER,
    validate: { min: 1, max: 5 }
  },
  price_per_person: {
    type: DataTypes.INTEGER
  }""", "app.js": REST_APP % ('const { Restaurant } = require("./model/restaurant");\n', """  const { name, cuisine, location, rating, price_per_person } = request.body;
  try {
    const restaurant = Restaurant.build({ name, cuisine, location, rating, price_per_person });
    await restaurant.save();
  } catch (error) {
    console.log(error.message);
  }
  response.redirect("/");""", """  const { cuisine, budget } = request.query;
  const matches = await Restaurant.findAll({
    where: {
      [Op.and]: [{ cuisine: cuisine }, { price_per_person: { [Op.lte]: budget } }]
    },
    order: [["price_per_person", "ASC"]]
  });
  response.json({ best: matches[0], count: matches.length });""")}, run=node(env={"PORT": "3000"}), points=12),
]

# ------------------------------------------------------------------ term 222

TOOLS = [
    {"code": "FPG7800E2", "name": "Firman 5000W Petrol Generator", "category": "power tools", "price": 412, "description": "13 HP generator", "image": "firman.jpg"},
    {"code": "DWE7491RS", "name": "DEWALT 10-in Table Saw", "category": "saw tools", "price": 558, "description": "Saw with a rolling stand", "image": "dewalt.jpg"},
    {"code": "CMCG400B", "name": "CRAFTSMAN Angle Grinder", "category": "hand tools", "price": 120, "description": "20-volt cordless grinder", "image": "craftsman.jpg"},
]
CATEGORIES = ["power tools", "saw tools", "hand tools"]
OLD = "The 2023 paper builds one website, RentATool, where people rent out their construction tools."
TOOL_FILE = """
const db = require("../config/database");
const { DataTypes } = require("sequelize");

const Tool = db.sequelize.define("Tool", {
  code: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.INTEGER },
  description: { type: DataTypes.STRING },
  image: { type: DataTypes.STRING }
});

module.exports = { Tool };
"""
TOOL_STUB = ('module.exports = { Tool: makeModel("Tool", { code: { type: "STRING", allowNull: false }, name: { type: "STRING", allowNull: false }, category: { type: "STRING", allowNull: false }, price: { type: "INTEGER" }, description: { type: "STRING" }, image: { type: "STRING" } }, {}, [\n'
             + ",\n".join("  { " + ", ".join(f'{k}: {v}' if isinstance(v, int) else f'{k}: "{v}"' for k, v in t.items()) + " }" for t in TOOLS) + "\n]) };")
TOOL_APP = """
const express = require("express");
require("dotenv").config();
const db = require("./config/database");
const { Tool } = require("./model/tool");
const categories = ["power tools", "saw tools", "hand tools"];

const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs");
%s""" + LISTEN
NEW_TOOL = '{ code: "GBH18V", name: "Bosch Rotary Hammer", category: "hand tools", price: 150, description: "18V", image: "bosch.jpg" }'
TOOLS_HTML = page("""
  <header>
    <h1>RentATool</h1>
  </header>
  <main class="tools">
""" + "\n".join(f"""    <article class="tool">
      <h2>{t['name']}</h2>
      <p>{t['price']} SAR / day</p>
      <button>Rent</button>
    </article>""" for t in TOOLS) + """
  </main>
  <table>
    <thead><tr><th>Code</th><th>Name</th></tr></thead>
    <tbody>
      <tr><td>FPG7800E2</td><td>Firman 5000W Petrol Generator</td></tr>
      <tr><td>DWE7491RS</td><td>DEWALT 10-in Table Saw</td></tr>
    </tbody>
  </table>
  <footer>Student name, ID and email</footer>""", "RentATool", sheet())


def tool_cells(key):
    return "~^(" + "|".join(str(t[key]).lower() for t in TOOLS) + ")$"


final_222 = [
    question(
        "RentATool: home page templates", "Write",
        "Final 222, requirements 2 to 6. " + OLD + " Write the home page and the header and footer that both pages share.\n\n"
        "The template receives `tools`; each tool has a `code`, a `name`, a `category`, a `price`, a `description` and an `image`.",
        [f("views/homepage.ejs", page("  \n", "RentATool", '<link rel="stylesheet" href="/css/styles.css">')), f("views/partials/header.ejs"), f("views/partials/footer.ejs")],
        [
            step("`header.ejs`: a `header` with the website name `RentATool` in a level 1 heading. (3 marks)", el("header h1", text="RentATool", file="views/partials/header.ejs")),
            step("`header.ejs`: inside the `header`, a `nav` with two links. `Homepage` opens `/` and `Tools Management` opens `/toolsmanagement`. (2 marks)",
                 el("header nav a", {"href": "/"}, "Homepage", file="views/partials/header.ejs"), el("header nav a", {"href": r"~^/toolsmanagement/?$"}, "Tools Management", file="views/partials/header.ejs")),
            step("`footer.ejs`: a `footer` with your contact information, labelled `Name`, `ID` and `Email`. (2 marks)", el("footer", text=r"~name.*id\b.*email", file="views/partials/footer.ejs")),
            step("`homepage.ejs`: include both partials.", include("header", "views/homepage.ejs"), include("footer", "views/homepage.ejs")),
            step("`homepage.ejs`: loop over `tools` and write one `article` per tool, with its name in a level 2 heading.",
                 el("article", n=3, max=3, file="views/homepage.ejs"), el("article h2", text=tool_cells("name"), n=3, file="views/homepage.ejs")),
            step("Each article also shows the category, the code, the price per day and a button `Rent`.",
                 el("article", text="~(power|saw|hand) tools", n=3, file="views/homepage.ejs"), el("article", text="~(fpg7800e2|dwe7491rs|cmcg400b)", n=3, file="views/homepage.ejs"),
                 el("article", text="~(412|558|120)", n=3, file="views/homepage.ejs"), el("article button", text="Rent", n=3, file="views/homepage.ejs")),
            step("Each article shows its picture from the folder `/img`, with the name of the tool as the alternative text.",
                 el("article img", {"src": r"~^/img/\w+\.jpg$", "alt": tool_cells("name")}, n=3, file="views/homepage.ejs")),
            clean(EJS_CLEAN),
        ],
        {"views/homepage.ejs": page("""
  <%- include("partials/header") %>
  <main class="tools">
    <% tools.forEach((tool) => { %>
      <article class="tool">
        <p><%= tool.category %></p>
        <h2><%= tool.name %></h2>
        <p><%= tool.code %></p>
        <p><%= tool.price %> SAR / day</p>
        <img src="/img/<%= tool.image %>" alt="<%= tool.name %>">
        <p><%= tool.description %></p>
        <button>Rent</button>
      </article>
    <% }) %>
  </main>
  <%- include("partials/footer") %>""", "RentATool", '<link rel="stylesheet" href="/css/styles.css">'), "views/partials/header.ejs": """
<header>
  <h1>RentATool</h1>
  <nav>
    <a href="/">Homepage</a>
    <a href="/toolsmanagement">Tools Management</a>
  </nav>
</header>""", "views/partials/footer.ejs": """
<footer>
  <p>Name: Student Name</p>
  <p>ID: 220345678</p>
  <p>Email: 220345678@example.com</p>
</footer>"""}, ejsData={"tools": TOOLS}, points=12),
    question(
        "RentATool: responsive cards and table", "Write",
        "Final 222, requirements 5, 7 and 13. " + OLD + " Style its cards and its table.\n\n"
        "The paper lets you choose your colours and also allows Bootstrap. The colours below are the ones in its pictures. `index.html` is linked already and can't be edited.",
        [f("styles.css"), f("index.html", TOOLS_HTML, True)],
        [
            step("`header` and `footer`: the background `burlywood` and centred text.",
                 *[css(t, {"background-color": "burlywood", "text-align": "center"}) for t in ("header", "footer")]),
            step("`.tools`: a grid with three columns of equal width and a gap of 16px. This is the layout for larger screens.",
                 css([".tools", "main.tools", "main"], {"display": "grid"}), css([".tools", "main.tools", "main"], {"grid-template-columns": THREE}), css([".tools", "main.tools", "main"], {"gap": "16px"})),
            step("`.tool`: a solid border 1px thick, and 16px of padding.",
                 css([".tool", "article", "article.tool", ".tools .tool"], {"border-width": "1px", "border-style": "solid"}), css([".tool", "article", "article.tool", ".tools .tool"], {"padding": "16px"})),
            step("On small screens, up to 780px wide, the grid has only one column, so there is one card per row. Use a media query with `max-width`. (2 marks)",
                 css([".tools", "main.tools", "main"], {"grid-template-columns": ["1fr", "auto", "100%"]}, media=r"max-width:(780|779)(\.\d+)?px|width<=?780px")),
            step("`table`: as wide as the page, with collapsed borders. (4 marks for the table's style)", css("table", {"width": "100%"}), css("table", {"border-collapse": "collapse"})),
            step("The header cells have the background `burlywood` and white text, and all cells have 8px of padding.",
                 css(["th", "table th", "thead th"], {"background-color": "burlywood", "color": "white"}),
                 css(["th", "table th", "thead th"], {"padding": "8px"}), css(["td", "table td", "tbody td"], {"padding": "8px"})),
            clean(CSS_CLEAN),
        ],
        {"styles.css": """
header,
footer {
  background-color: burlywood;
  text-align: center;
}

.tools {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.tool {
  border: 1px solid black;
  padding: 16px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 8px;
}

th {
  background-color: burlywood;
  color: white;
}

@media screen and (max-width: 780px) {
  .tools {
    grid-template-columns: 1fr;
  }
}"""}, target=True, points=9),
    question(
        "RentATool: check the form in JavaScript", "Write",
        "Final 222, requirement 9 (4 marks). " + OLD + " Before the Add Tool form is sent, check it in the browser. The paper asks to verify only that `code`, `name` and `category` are not empty.",
        [f("index.js"), f("index.html", page("""
  <p id="error"></p>
  <form id="add_tool" action="/tools" method="post" novalidate>
    <label for="code">Code</label> <input type="text" id="code" name="code">
    <label for="name">Name</label> <input type="text" id="name" name="name">
    <label for="category">Category</label>
    <select id="category" name="category">
      <option value="">Choose a category</option>
      <option value="power tools">power tools</option>
      <option value="hand tools">hand tools</option>
    </select>
    <button>Add Tool</button>
  </form>
  """ + SCRIPT, "Tools management"), True)],
        [
            step("Listen for the `submit` event of the form `add_tool`.", code(["CallExpression", "AssignmentExpression"], r"^[^{]*(addEventListener\(.submit|onsubmit=)", "No submit listener was found.")),
            step("If the code, the name or the category is empty, stop the form.",
                 run('return [["", "Saw", "hand tools"], ["A1", "", "hand tools"], ["A1", "Saw", ""]].map(v => { $("#code").value = v[0]; $("#name").value = v[1]; $("#category").value = v[2]; return fire("#add_tool", "submit").defaultPrevented; });',
                     [True, True, True], SUBMIT, "stopping a form with no code, no name, no category")),
            step("In that case, show a message in `error`.",
                 run('$("#error").textContent = ""; $("#code").value = ""; $("#name").value = "Saw"; $("#category").value = "hand tools"; fire("#add_tool", "submit"); return $("#error").textContent.trim() !== "";', True, SUBMIT, "a message is shown")),
            step("If the three fields are filled, let the form be sent and leave `error` empty, even after an earlier mistake.",
                 run('$("#code").value = ""; $("#name").value = "Saw"; $("#category").value = "hand tools"; var a = fire("#add_tool", "submit").defaultPrevented; $("#code").value = "A1"; return [a, fire("#add_tool", "submit").defaultPrevented, $("#error").textContent.trim()];',
                     [True, False, ""], SUBMIT, "[bad form stopped, good form stopped, message]")),
            clean(JS_CLEAN),
        ],
        {"index.js": """
const form = document.querySelector("#add_tool");
const error = document.querySelector("#error");

form.addEventListener("submit", (e) => {
  const code = document.querySelector("#code").value.trim();
  const name = document.querySelector("#name").value.trim();
  const category = document.querySelector("#category").value;

  error.textContent = "";

  if (code === "" || name === "" || category === "") {
    e.preventDefault();
    error.textContent = "Code, name and category are required";
  }
});"""}, run=dom("index.html"), points=4),
    question(
        "RentATool: tools management page", "Write",
        "Final 222, requirements 8, 11 and 12. " + OLD + " Write the page that adds a tool and lists them all.\n\n"
        "The template receives `error` (a text), `categories` (an array of texts) and `tools`, each with a `code`, `name`, `price`, `category`, `description` and `image`.",
        [f("views/toolsmanagement.ejs", page("""
  <%- include("partials/header") %>
  <main>

  </main>
  <%- include("partials/footer") %>""", "Tools management")),
         f("views/partials/header.ejs", "<header>\n  <h1>RentATool</h1>\n</header>", True), f("views/partials/footer.ejs", "<footer>\n  <p>Name, ID and email</p>\n</footer>", True)],
        [
            step("At the top of `main`, show the text of `error` in a `p` with the class `error`.", el("main p.error", text="~^couldn.t save data")),
            step("Under it, add a form that sends its data to `/tools` with `post`.", el("main form", {"action": "/tools", "method": "post"})),
            step("The form has the fields `code`, `name`, `price` and `image`, a text area `description` and a drop-down list `category`, each linked to its label. The image is only a text.",
                 el('form input[name="code"]'), el('form input[name="name"]'), el('form input[name="price"]', {"type": "number"}), el('form input[name="image"]'), el('form textarea[name="description"]'), el('form select[name="category"]'), fn(LABELS)),
            step("HTML validation: `code`, `name` and `category` are required, and the price can't be below 0. (2 marks)",
                 el('form [name="code"]', {"required": True}), el('form [name="name"]', {"required": True}), el('form [name="category"]', {"required": True}), el('form [name="price"]', {"min": "0"})),
            step("Fill the drop-down list from `categories`.", el("form select option", {"value": "~^(power|saw|hand) tools$"}, "~^(power|saw|hand) tools$", n=3)),
            step("Add a table with the headings `Code`, `Name`, `Price`, `Category`, `Description` and `Image`.", el("table th", text=r"~^(code|name|price|category|description|image)\b", n=6)),
            step("The table shows all the tools, one row per tool. (4 marks)",
                 *[el("table td", text=tool_cells(k).replace("13 hp", "13 hp"), n=3) for k in ("code", "name", "category")], el("table td", text=r"~^(412|558|120)\b", n=3)),
            clean(EJS_CLEAN),
        ],
        {"views/toolsmanagement.ejs": page("""
  <%- include("partials/header") %>
  <main>
    <p class="error"><%= error %></p>

    <form action="/tools" method="post">
      <label for="code">Code:</label>
      <input type="text" id="code" name="code" required>

      <label for="name">Name:</label>
      <input type="text" id="name" name="name" required>

      <label for="price">Price per day:</label>
      <input type="number" id="price" name="price" min="0">

      <label for="category">Category:</label>
      <select id="category" name="category" required>
        <% categories.forEach((category) => { %>
          <option value="<%= category %>"><%= category %></option>
        <% }) %>
      </select>

      <label for="description">Description:</label>
      <textarea id="description" name="description"></textarea>

      <label for="image">Image:</label>
      <input type="text" id="image" name="image">

      <button>Add Tool</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Code</th>
          <th>Name</th>
          <th>Price (SAR per day)</th>
          <th>Category</th>
          <th>Description</th>
          <th>Image File</th>
        </tr>
      </thead>
      <tbody>
        <% tools.forEach((tool) => { %>
          <tr>
            <td><%= tool.code %></td>
            <td><%= tool.name %></td>
            <td><%= tool.price %></td>
            <td><%= tool.category %></td>
            <td><%= tool.description %></td>
            <td><%= tool.image %></td>
          </tr>
        <% }) %>
      </tbody>
    </table>
  </main>
  <%- include("partials/footer") %>""", "Tools management")}, ejsData={"error": "Couldn't save data.", "categories": CATEGORIES, "tools": TOOLS}, points=10),
    question(
        "RentATool: server and database", "Write",
        "Final 222, requirements 1, 10, 11 and 12. " + OLD + " Write the three routes of `app.js`.\n\n"
        "In 2023 the course used MongoDB with mongoose. This version uses MySQL with Sequelize, as the course does now; the routes are the same. " + SETUP % "express ejs dotenv sequelize mysql2",
        [f("app.js", TOOL_APP % """
// homepage get route
app.get("/", (request, response) => {

});

// toolsmanagement get route
app.get("/toolsmanagement", (request, response) => {

});

// add Tool route
app.post("/tools", (request, response) => {

});
"""), f("model/tool.js", TOOL_FILE, True), DB, ENV],
        [
            step("`GET /` renders `homepage` with all the tools of the database, under the name `tools`. (3 marks for the two pages)",
                 run('var r = await req("GET", "/"); return [r.view, r.data && r.data.tools && r.data.tools.map(t => t.code)];', ["homepage", [t["code"] for t in TOOLS]], "~^app\\.get\\(././?.,", "[view, codes] for GET /")),
            step("`GET /toolsmanagement` renders `toolsmanagement` with `tools`, `categories` and an empty `error`.",
                 run('var r = await req("GET", "/toolsmanagement"), d = r.data || {}; return [r.view, d.tools && d.tools.length, d.categories && d.categories.length, d.error];', ["toolsmanagement", 3, 3, ""], "~^app\\.get\\(./toolsmanagement", "[view, tools, categories, error] for GET /toolsmanagement")),
            step("`POST /tools` adds the tool sent by the form to the database. (6 marks)",
                 run('await req("POST", "/tools", %s, "form"); var t = await __models.Tool.findOne({ where: { code: "GBH18V" } }); return t && [t.name, t.category, Number(t.price), t.image];' % NEW_TOOL, ["Bosch Rotary Hammer", "hand tools", 150, "bosch.jpg"], "~^app\\.post\\(", "the saved tool after POST /tools")),
            step("After adding, the user sees the management page again, with the new tool in the table: render it with the new list, or redirect to it. (4 marks)",
                 run('var n = __models.Tool.rows.length, r = await req("POST", "/tools", %s, "form"); if (r.location) return /^\\/toolsmanagement\\/?$/.test(r.location); return r.view === "toolsmanagement" && !!r.data.tools && r.data.tools.length === n + 1;' % NEW_TOOL, True, "~^app\\.post\\(", "the page comes back with the new tool")),
            step("If saving fails, catch the error and render `toolsmanagement` again with the `error` text `Couldn't save data.` (2 marks)",
                 run('var r = await req("POST", "/tools", { name: "No code" }, "form"); return [r.view, /save/i.test((r.data && r.data.error) || "")];', ["toolsmanagement", True], "~^app\\.post\\(", "[view, error is shown] for a tool with no code"),
                 code("TryStatement", ".", "No try and catch was found.", "~^app\\.post\\(")),
            clean(JS_CLEAN),
        ],
        {"app.js": TOOL_APP % """
// homepage get route
app.get("/", async (request, response) => {
  const tools = await Tool.findAll();
  response.render("homepage", { tools: tools });
});

// toolsmanagement get route
app.get("/toolsmanagement", async (request, response) => {
  const tools = await Tool.findAll();
  response.render("toolsmanagement", { tools: tools, categories: categories, error: "" });
});

// add Tool route
app.post("/tools", async (request, response) => {
  const { code, name, category, price, description, image } = request.body;
  let error = "";
  try {
    const tool = Tool.build({ code, name, category, price, description, image });
    await tool.save();
  } catch (e) {
    error = "Couldn't save data.";
  }
  const tools = await Tool.findAll();
  response.render("toolsmanagement", { tools: tools, categories: categories, error: error });
});
"""}, run=node(env={"PORT": "3000"}, modules={"tool": TOOL_STUB}), points=15),
]
