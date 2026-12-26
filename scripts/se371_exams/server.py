"""Chapters 6 and 7, the Major practice and the Final practice."""
from .js_dom import JS_CLEAN, SCRIPT, dom
from .html_css import BANG, LABELS, LINK, SKELETON
from .kit import clean, code, css, el, f, fn, page, question, run, step

PRODUCTS = """
module.exports = [
  { id: 1, name: "Laptop", price: 4200 },
  { id: 2, name: "Mouse", price: 90 },
  { id: 3, name: "Desk", price: 650 }
];
"""


def node(**kw):
    return {"main": kw.pop("main", "app.js"), "kind": "node", **kw}


node_quiz = [
    question(
        "Share code between files", "Write",
        "`grades.js` is a module and `app.js` uses it. Write both files with CommonJS (`require` and `module.exports`).",
        [f("app.js"), f("grades.js", """
const secret = "do not share";
""")],
        [
            step("In `grades.js`, write a function `average(list)` that returns the average of an array of numbers.",
                 run('__require("./grades").average([80, 90, 100])', 90, "average", "average([80, 90, 100])", file="grades.js")),
            step("In `grades.js`, write a function `highest(list)` that returns the largest number.",
                 run('__require("./grades").highest([80, 95, 60])', 95, "highest", "highest([80, 95, 60])", file="grades.js")),
            step("Export the two functions from `grades.js`, and keep `secret` private.",
                 run('Object.keys(__require("./grades")).sort()', ["average", "highest"], say="the exported names", file="grades.js")),
            step("In `app.js`, import the module.",
                 code("CallExpression", r"^require\([\"'`]\./grades(\.js)?[\"'`]\)$", "app.js does not import ./grades yet.", file="app.js")),
            step("In `app.js`, print the average of 70, 80 and 90 with `console.log`, using the imported function.",
                 run('__logs.some(l => /\\b80\\b/.test(l.text))', True, say="80 is printed", file="app.js"),
                 code("CallExpression", r"^(\w+\.)?average\(", "app.js never calls average.", file="app.js")),
            clean(JS_CLEAN),
        ],
        {"grades.js": """
const secret = "do not share";

function average(list) {
  let sum = 0;
  for (const n of list) {
    sum += n;
  }
  return sum / list.length;
}

function highest(list) {
  return Math.max(...list);
}

module.exports = { average, highest };""", "app.js": """
const grades = require("./grades");

console.log(grades.average([70, 80, 90]));"""}, run=node()),
    question(
        "An Express server", "Write",
        "Write the server from Lab 9a in `app.js`. Express is installed, and the products are in `data/products.js`.",
        [f("app.js"), f("data/products.js", PRODUCTS, True)],
        [
            step("Import express and create the app.", code("CallExpression", r"^require\(.express.\)$", "express is not imported."), run("!!__app", True, say="an express app is created")),
            step("Start the server on port 3000.", run("return window.__port;", 3000, "~\\.listen\\(", "the port")),
            step("Serve the files of the `public` folder statically.",
                 run('(await req("GET", "/style.css")).file', "public/style.css", "~\\.use\\(express\\.static", "the file sent for /style.css")),
            step("`GET /products` answers with all the products as JSON.",
                 run('(await req("GET", "/products")).json.map(p => p.name)', ["Laptop", "Mouse", "Desk"], "~^app\\.get\\(./products.,", "the products from GET /products")),
            step("`GET /products/:id` answers with the one product that has that id.",
                 run('var r = await req("GET", "/products/2"), s = await req("GET", "/products/3"); return [r.json, s.json].map(j => j && j.name);', ["Mouse", "Desk"], "~^app\\.get\\(./products/:", "the products with ids 2 and 3")),
            step("If no product has that id, that route answers with status 404 and a JSON object that has an `error` property.",
                 run('var r = await req("GET", "/products/99"); return [r.status, !!(r.json && r.json.error)];', [404, True], "~^app\\.get\\(./products/:", "[status, has error] for GET /products/99")),
            step("Any other address answers with status 404 and a JSON object that has an `error` property.",
                 run('var r = await req("GET", "/nothing/here"); return [r.status, !!(r.json && r.json.error)];', [404, True], "~^app\\.use\\((\\(|\\w+=>|function)", "[status, has error] for GET /nothing/here")),
            clean(JS_CLEAN),
        ],
        {"app.js": """
const express = require("express");
const products = require("./data/products.js");

const app = express();

app.use(express.static("public"));

app.get("/products", (request, response) => {
  response.json(products);
});

app.get("/products/:id", (request, response) => {
  const product = products.find((p) => p.id == request.params.id);
  if (!product) {
    return response.status(404).json({ error: "Product not found" });
  }
  response.json(product);
});

app.use((request, response) => {
  response.status(404).json({ error: "Not found" });
});

app.listen(3000, () => {
  console.log("Server started at port 3000");
});"""}, run=node()),
    question(
        "Pages with EJS", "Complete the code",
        "Serve a page of books with EJS, as in Lab 9b. `index.ejs` receives `title` and `books`; each book has a `title`, an `author` and a `price`.",
        [f("app.js", """
const express = require("express");
require("dotenv").config();
const books = require("./books.js");

const app = express();
"""), f("views/index.ejs", """
<%- include("partials/head", { title: title }) %>
<body>

</body>
</html>
"""), f("books.js", """
module.exports = [
  { title: "Dune", author: "F. Herbert", price: 45 },
  { title: "Emma", author: "J. Austen", price: 30 }
];
""", True), f("views/partials/head.ejs", """
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title><%= title %></title>
</head>
""", True), f(".env", "PORT=5000", True)],
        [
            step("`app.js`: register `ejs` as the view engine.", run('__app.settings["view engine"]', "ejs", "~^app\\.set\\(", "the view engine")),
            step("`app.js`: start the server on the port stored in the `.env` file.",
                 run("return window.__port;", 5000, "~\\.listen\\(", "the port"), code("MemberExpression", r"^process\.env\.PORT$", "Read the port from process.env.")),
            step("`app.js`: `GET /` renders the `index` template with the title `Home` and the books.",
                 run('var r = await req("GET", "/"); return [r.view, r.data && r.data.title, r.data && r.data.books && r.data.books.length];', ["index", "Home", 2], "~^app\\.get\\(././?.,", "[view, title, number of books] for GET /")),
            step("`app.js`: any other address renders the `404` template with status 404.",
                 run('var r = await req("GET", "/missing"); return [r.status, r.view];', [404, "404"], "~^app\\.use\\((\\(|\\w+=>|function)", "[status, view] for GET /missing")),
            step("`index.ejs`: show the title in an `h1`.", el("h1", text="Home", file="views/index.ejs")),
            step("`index.ejs`: loop over the books. Each one becomes an `article` with its title in an `h2` and its author in a `p`.",
                 el("article h2", text="~^(dune|emma)$", n=2, file="views/index.ejs"), el("article p", text=r"~^(f\. herbert|j\. austen)$", n=2, file="views/index.ejs")),
            clean("Leave no errors: the code runs, the template renders, and every tag is closed."),
        ],
        {"app.js": """
const express = require("express");
require("dotenv").config();
const books = require("./books.js");

const app = express();

app.set("view engine", "ejs");

app.get("/", (request, response) => {
  response.render("index", { title: "Home", books: books });
});

app.use((request, response) => {
  response.status(404).render("404", { title: "404" });
});

app.listen(process.env.PORT);""", "views/index.ejs": """
<%- include("partials/head", { title: title }) %>
<body>
  <h1><%= title %></h1>
  <% books.forEach((book) => { %>
    <article>
      <h2><%= book.title %></h2>
      <p><%= book.author %></p>
    </article>
  <% }) %>
</body>
</html>"""}, run=node(env={"PORT": "5000"}), ejsData={"title": "Home", "books": [
            {"title": "Dune", "author": "F. Herbert", "price": 45}, {"title": "Emma", "author": "J. Austen", "price": 30}]}),
]

CUSTOMERS = """
module.exports = makeModel("Customer", {
  id: { type: "INTEGER", primaryKey: true },
  name: { type: "STRING", allowNull: false },
  position: { type: "STRING" },
  age: { type: "INTEGER" },
  city: { type: "STRING" }
}, {}, [
  { id: 1, name: "Sara", position: "Developer", age: 24, city: "Riyadh" },
  { id: 2, name: "Khalid", position: "Tester", age: 31, city: "Jeddah" },
  { id: 3, name: "Noura", position: "Developer", age: 38, city: "Jeddah" },
  { id: 4, name: "Faisal", position: "Manager", age: 45, city: "Abha" }
]);
"""
CUSTOMER_FILE = """
const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Customer = db.sequelize.define("Customer", {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  position: { type: DataTypes.STRING },
  age: { type: DataTypes.INTEGER },
  city: { type: DataTypes.STRING }
});

module.exports = Customer;
"""
ROUTES_TOP = """
const express = require("express");
const router = express.Router();
const Customer = require("./model/customer");
"""


def rows(url, field="name"):
    return ('var r = await req("GET", "%s"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];'
            'return l.map(c => c.%s).sort();' % (url, field))


db_quiz = [
    question(
        "Connect and define a model", "Write",
        "Set up Sequelize for the countries table of Lab 10. `config/database.js` makes the connection and `model/country.js` defines the table.",
        [f("model/country.js"), f("config/database.js")],
        [
            step("`database.js`: import `sequelize` and create a Sequelize object for the database `se371db`, user `root`, password `root`.",
                 run('var c = __require("./config/database") && __sequelize.config; return [c.db, c.user, c.pass];', ["se371db", "root", "root"], say="[database, user, password]", file="config/database.js")),
            step("In its options, set the dialect to `mysql` and the host to `localhost`.",
                 run('__require("./config/database"); var o = __sequelize.config.options; return [o.dialect, o.host];', ["mysql", "localhost"], say="[dialect, host]", file="config/database.js")),
            step("Export an object whose `sequelize` property is that connection.",
                 run('__require("./config/database").sequelize === __sequelize', True, say="the sequelize property is exported", file="config/database.js")),
            step("`country.js`: import the connection and `DataTypes`, then define the model `Country`.",
                 run("!!__models.Country", True, "~\\.define\\(", "the model Country exists")),
            step("`id` is an integer and the primary key.",
                 run('[typeOf("Country", "id"), __models.Country.attrs.id.primaryKey]', ["INTEGER", True], "~\\.define\\(", "[type, primaryKey] of id")),
            step("`name` is a string, unique, and can't be empty (null).",
                 run('var a = __models.Country.attrs.name; return [typeOf("Country", "name"), !!a.unique, a.allowNull];', ["STRING", True, False], "~\\.define\\(", "[type, unique, allowNull] of name")),
            step("`phone_code` is a string and unique.",
                 run('[typeOf("Country", "phone_code"), !!__models.Country.attrs.phone_code.unique]', ["STRING", True], "~\\.define\\(", "[type, unique] of phone_code")),
            step("Do not store timestamps, and export the model.",
                 run("__models.Country.options.timestamps", False, "~\\.define\\(", "the timestamps option"),
                 run("return !!window.mod && mod === __models.Country;", True, say="module.exports is the model")),
            clean(JS_CLEAN),
        ],
        {"config/database.js": """
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("se371db", "root", "root", {
  dialect: "mysql",
  host: "localhost"
});

module.exports = { sequelize };""", "model/country.js": """
const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Country = db.sequelize.define("Country", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  phone_code: {
    type: DataTypes.STRING,
    unique: true
  }
}, {
  timestamps: false
});

module.exports = Country;"""}, run=node(main="model/country.js")),
    question(
        "Create and read", "Complete the code",
        "Write the customer routes in `routes.js`. The model has the columns `id`, `name`, `position`, `age` and `city`.",
        [f("routes.js", ROUTES_TOP + "\n\n\nmodule.exports = router;"), f("model/customer.js", CUSTOMER_FILE, True)],
        [
            step("`GET /customers/v1` answers with status 200 and all the customers.",
                 run(rows("/customers/v1"), ["Faisal", "Khalid", "Noura", "Sara"], "~^router\\.get\\(./customers/v1/?.,", "the names from GET /customers/v1")),
            step("`GET /customers/v1/:id` answers with the one customer who has that id, as an object.",
                 run('var r = await req("GET", "/customers/v1/3"); return r.json && r.json.name;', "Noura", "~^router\\.get\\(./customers/v1/:", "the name from GET /customers/v1/3")),
            step("`GET /customers/v1/position/:position` answers with the customers in that position.",
                 run(rows("/customers/v1/position/Developer"), ["Noura", "Sara"], "~^router\\.get\\(./customers/v1/position", "the names for the position Developer")),
            step("That last route sends only the `id` and the `name` (a projection).",
                 run('var r = await req("GET", "/customers/v1/position/Tester"); return Object.keys((Array.isArray(r.json) ? r.json : Object.values(r.json)[0])[0]).sort();', ["id", "name"], "~^router\\.get\\(./customers/v1/position", "the properties sent")),
            step("`POST /customers/v1` saves the customer sent in the body and answers with status 201 and the new customer.",
                 run('var r = await req("POST", "/customers/v1", { id: 9, name: "Huda", position: "Designer", age: 27, city: "Taif" }); return [r.status, r.json && r.json.name];', [201, "Huda"], "~^router\\.post\\(", "[status, name] after POST"),
                 run('var c = await __models.Customer.findOne({ where: { id: 9 } }); return c && [c.name, c.position, c.age, c.city];', ["Huda", "Designer", 27, "Taif"], "~^router\\.post\\(", "the saved row")),
            step("If saving fails, the POST route still answers, with status 500 or 400 and JSON. Use `try` and `catch`.",
                 run('var r = await req("POST", "/customers/v1", { id: 10 }); return [r.status === 500 || r.status === 400, r.json !== undefined];', [True, True], "~^router\\.post\\(", "[error status, JSON sent] for a customer with no name"),
                 code("TryStatement", ".", "No try and catch was found.", "~^router\\.post\\(")),
            clean(JS_CLEAN),
        ],
        {"routes.js": ROUTES_TOP + """
router.get("/customers/v1", async (request, response) => {
  const customers = await Customer.findAll();
  response.status(200).json(customers);
});

router.get("/customers/v1/:id", async (request, response) => {
  const customer = await Customer.findOne({
    where: { id: request.params.id }
  });
  response.status(200).json(customer);
});

router.get("/customers/v1/position/:position", async (request, response) => {
  const customers = await Customer.findAll({
    attributes: ["id", "name"],
    where: { position: request.params.position }
  });
  response.status(200).json(customers);
});

router.post("/customers/v1", async (request, response) => {
  const { id, name, position, age, city } = request.body;
  const newCustomer = Customer.build({ id, name, position, age, city });
  try {
    await newCustomer.save();
    response.status(201).json(newCustomer);
  } catch (error) {
    response.status(500).json({ error: error.message });
  }
});

module.exports = router;"""}, run=node(main="routes.js", modules={"customer": CUSTOMERS})),
    question(
        "Queries with operators", "Complete the code",
        "Write four search routes on the same customers. Let the database do the filtering, with `where` and `Op`.",
        [f("routes.js", ROUTES_TOP + "\n\n\nmodule.exports = router;"), f("model/customer.js", CUSTOMER_FILE, True)],
        [
            step("Import `Op` from `sequelize`.", code(["VariableDeclarator"], r"Op.*require\(.sequelize.\)", "Op is not imported yet.")),
            step("`GET /customers/v1/lt/age/:age`: customers younger than that age.",
                 run(rows("/customers/v1/lt/age/38"), ["Khalid", "Sara"], "~^router\\.get\\(./customers/v1/lt", "the names younger than 38"), code("MemberExpression", r"^Op\.lt$", "The less-than operator is not used.")),
            step("`GET /customers/v1/not/city/:city`: customers from any city except that one.",
                 run(rows("/customers/v1/not/city/Jeddah"), ["Faisal", "Sara"], "~^router\\.get\\(./customers/v1/not", "the names outside Jeddah"), code("MemberExpression", r"^Op\.(ne|not|notIn)$", "The not-equal operator is not used.")),
            step("`GET /customers/v1/and/position/:position/city/:city`: customers who match both.",
                 run(rows("/customers/v1/and/position/Developer/city/Jeddah"), ["Noura"], "~^router\\.get\\(./customers/v1/and", "the developers in Jeddah")),
            step("`GET /customers/v1/or/position/:position/city/:city`: customers who match at least one.",
                 run(rows("/customers/v1/or/position/Developer/city/Jeddah"), ["Khalid", "Noura", "Sara"], "~^router\\.get\\(./customers/v1/or", "the names who are developers or from Jeddah"), code("MemberExpression", r"^Op\.or$", "The or operator is not used.")),
            clean(JS_CLEAN),
        ],
        {"routes.js": ROUTES_TOP + """const { Op } = require("sequelize");

router.get("/customers/v1/lt/age/:age", async (request, response) => {
  const customers = await Customer.findAll({
    where: { age: { [Op.lt]: request.params.age } }
  });
  response.status(200).json(customers);
});

router.get("/customers/v1/not/city/:city", async (request, response) => {
  const customers = await Customer.findAll({
    where: { city: { [Op.ne]: request.params.city } }
  });
  response.status(200).json(customers);
});

router.get("/customers/v1/and/position/:position/city/:city", async (request, response) => {
  const customers = await Customer.findAll({
    where: {
      [Op.and]: [{ position: request.params.position }, { city: request.params.city }]
    }
  });
  response.status(200).json(customers);
});

router.get("/customers/v1/or/position/:position/city/:city", async (request, response) => {
  const customers = await Customer.findAll({
    where: {
      [Op.or]: [{ position: request.params.position }, { city: request.params.city }]
    }
  });
  response.status(200).json(customers);
});

module.exports = router;"""}, run=node(main="routes.js", modules={"customer": CUSTOMERS})),
    question(
        "Update and delete", "Fix the bugs",
        "These two routes were copied in a hurry and do not work. Find out why and correct them.",
        [f("routes.js", ROUTES_TOP + """
// Changes the city of one customer. The new city is in the request body.
router.post("/customers/v1/:id", async (request, response) => {
  const customer = await Customer.findOne({
    where: { id: request.body.id }
  });
  customer.city = request.params.city;
  response.status(200).json(customer);
});

// Deletes every customer from one city and answers with how many were deleted.
router.delete("/customers/v1/city/:city", (request, response) => {
  const deleted = Customer.destroy({
    where: { city: request.query.city }
  });
  response.status(200).json({ deleted: deleted });
});

module.exports = router;
"""), f("model/customer.js", CUSTOMER_FILE, True)],
        [
            step("The first route must answer the HTTP method used for updating.",
                 run('var r = await req("PUT", "/customers/v1/1", { city: "Mecca" }); return r.status;', 200, "~^router\\.(put|post|patch)\\(", "the status of PUT /customers/v1/1")),
            step("It must find the customer by the id in the address, and change the city to the one in the body.",
                 run('var r = await req("PUT", "/customers/v1/1", { city: "Mecca" }); return r.json && [r.json.id, r.json.city];', [1, "Mecca"], "~^router\\.(put|post|patch)\\(", "[id, city] after PUT")),
            step("It must save the change in the database.",
                 code(["AwaitExpression"], r"^await(\s|\()?.*\.(save|update)\(", "The changed customer is never saved.", "~^router\\.(put|post|patch)\\(")),
            step("The second route must delete the customers of the city in the address, and wait for the result before answering.",
                 run('var r = await req("DELETE", "/customers/v1/city/Jeddah"); return r.json && r.json.deleted;', 2, "~^router\\.delete\\(", "deleted after DELETE /customers/v1/city/Jeddah")),
            step("All other customers must stay.",
                 run('var before = __models.Customer.rows.length; await req("DELETE", "/customers/v1/city/Abha"); return __models.Customer.rows.map(c => c.name);', ["Sara"], "~^router\\.delete\\(", "who is left after also deleting Abha")),
        ],
        {"routes.js": ROUTES_TOP + """
// Changes the city of one customer. The new city is in the request body.
router.put("/customers/v1/:id", async (request, response) => {
  const customer = await Customer.findOne({
    where: { id: request.params.id }
  });
  customer.city = request.body.city;
  await customer.save();
  response.status(200).json(customer);
});

// Deletes every customer from one city and answers with how many were deleted.
router.delete("/customers/v1/city/:city", async (request, response) => {
  const deleted = await Customer.destroy({
    where: { city: request.params.city }
  });
  response.status(200).json({ deleted: deleted });
});

module.exports = router;"""}, run=node(main="routes.js", modules={"customer": CUSTOMERS})),
]

FETCH_MOCK = """
window.__asked = [];
window.fetch = function (url) {
  window.__asked.push(String(url));
  var data = [{ id: 7, name: "Lamp", price: 120 }, { id: 8, name: "Chair", price: 300 }];
  var ok = /\\/products$/.test(String(url));
  return Promise.resolve({ ok: ok, status: ok ? 200 : 404, json: function () { return Promise.resolve(ok ? data : { error: "Not found" }); } });
};
"""

major = [
    question(
        "A task list", "Write",
        "Make this task list work with JavaScript.",
        [f("index.js"), f("index.html", page("""
  <form id="add">
    <input type="text" id="task" name="task">
    <button>Add</button>
  </form>
  <p id="message"></p>
  <ul id="list"></ul>
  """ + SCRIPT, "Tasks"), True)],
        [
            step("Submitting the form never reloads the page.",
                 run('$("#task").value = "Test"; return fire("#add", "submit").defaultPrevented;', True, "~addEventListener\\(.submit", "the default action is stopped")),
            step("It adds the typed task to the end of `list` as an `li`, then empties the field.",
                 run('$("#list").innerHTML = ""; $("#task").value = "Read"; fire("#add", "submit"); $("#task").value = "Write"; fire("#add", "submit"); return [$$("#list li").map(l => l.firstChild.textContent.trim()), $("#task").value];',
                     [["Read", "Write"], ""], "~addEventListener\\(.submit", "[tasks, field] after adding Read and Write")),
            step("If the field is empty or only has spaces, nothing is added and `message` shows `Type a task first`.",
                 run('$("#list").innerHTML = ""; $("#message").textContent = ""; $("#task").value = "   "; fire("#add", "submit"); return [$$("#list li").length, $("#message").textContent.trim()];',
                     [0, "Type a task first"], "~addEventListener\\(.submit", "[tasks, message] after adding spaces")),
            step("Clicking a task switches the class `done` on it on and off.",
                 run('$("#list").innerHTML = ""; $("#task").value = "Read"; fire("#add", "submit"); var li = $("#list li"); fire(li, "click"); var a = li.classList.contains("done"); fire(li, "click"); return [a, li.classList.contains("done")];',
                     [True, False], "~addEventListener\\(.click", "whether the task is done after one click, then two")),
            clean(JS_CLEAN),
        ],
        {"index.js": """
const form = document.querySelector("#add");
const task = document.querySelector("#task");
const message = document.querySelector("#message");
const list = document.querySelector("#list");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = task.value.trim();
  if (text === "") {
    message.textContent = "Type a task first";
    return;
  }
  message.textContent = "";
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
  task.value = "";
});

list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("done");
  }
});"""}, run=dom("index.html")),
    question(
        "A small employees API", "Write",
        "Write `app.js` with Express. Keep the employees in the given array; there is no database.",
        [f("app.js", """
const express = require("express");

const employees = [
  { id: 1, name: "Sara", city: "Riyadh" },
  { id: 2, name: "Khalid", city: "Jeddah" }
];
""")],
        [
            step("Create the app, make it read JSON bodies, and start it on port 3001.",
                 run("return window.__port;", 3001, "~\\.listen\\(", "the port"), code("CallExpression", r"^\w+\.use\(express\.json\(\)\)$", "The app does not read JSON bodies yet.")),
            step("`GET /employees` answers with all the employees as JSON. With a query such as `/employees?city=Jeddah`, it answers only with those of that city.",
                 run('(await req("GET", "/employees")).json.length', 2, "~^app\\.get\\(./employees.,", "the number of employees from GET /employees"),
                 run('(await req("GET", "/employees?city=Jeddah")).json.map(e => e.name)', ["Khalid"], "~^app\\.get\\(./employees.,", "the names from GET /employees?city=Jeddah")),
            step("`GET /hello/:name` answers with the JSON object `{ \"message\": \"Hello Sara\" }` when the name is Sara.",
                 run('(await req("GET", "/hello/Sara")).json', {"message": "Hello Sara"}, "~^app\\.get\\(./hello", "GET /hello/Sara")),
            step("`POST /employees` with no `name` in the body answers with status 400 and adds nothing.",
                 run('var r = await req("POST", "/employees", { city: "Abha" }); return [r.status, (await req("GET", "/employees")).json.length];', [400, 2], "~^app\\.post\\(", "[status, employees] after a POST with no name")),
            step("`POST /employees` with a name adds the employee in the body to the array and answers with status 201 and that employee.",
                 run('var r = await req("POST", "/employees", { id: 3, name: "Noura", city: "Abha" }); return [r.status, r.json && r.json.name, (await req("GET", "/employees")).json.length];', [201, "Noura", 3], "~^app\\.post\\(", "[status, name, employees] after POST")),
            clean(JS_CLEAN),
        ],
        {"app.js": """
const express = require("express");

const employees = [
  { id: 1, name: "Sara", city: "Riyadh" },
  { id: 2, name: "Khalid", city: "Jeddah" }
];

const app = express();

app.use(express.json());

app.get("/employees", (request, response) => {
  const { city } = request.query;
  if (city) {
    return response.json(employees.filter((e) => e.city === city));
  }
  response.json(employees);
});

app.get("/hello/:name", (request, response) => {
  response.json({ message: `Hello ${request.params.name}` });
});

app.post("/employees", (request, response) => {
  if (!request.body.name) {
    return response.status(400).json({ error: "Name is required" });
  }
  employees.push(request.body);
  response.status(201).json(request.body);
});

app.listen(3001);"""}, run=node()),
    question(
        "Fetch and display", "Write",
        "The server answers `/products` with an array of objects that have an `id`, a `name` and a `price`. Show them on the page.",
        [f("index.js"), f("index.html", page("""
  <table>
    <thead><tr><th>Name</th><th>Price</th></tr></thead>
    <tbody id="products"></tbody>
  </table>
  <form>
    <input type="hidden" id="product_id" name="product_id">
    <input type="text" id="description" name="description">
  </form>
  """ + SCRIPT, "Products"), True)],
        [
            step("Write a function `getProducts()` that fetches `/products` and returns a promise of the array.",
                 run("(await getProducts()).map(p => p.name)", ["Lamp", "Chair"], "getProducts", "the names from getProducts()"),
                 code("CallExpression", r"^fetch\(", "fetch is not used.", "getProducts")),
            step("Write a function `populateTable(products)` that adds one `tr` per product to the `tbody` with the id `products`: the name, then the price.",
                 run('$("#products").innerHTML = ""; populateTable([{ id: 1, name: "Pen", price: 3 }, { id: 2, name: "Bag", price: 80 }]); return $$("#products tr").map(r => [].map.call(r.cells, c => c.textContent.trim()));',
                     [["Pen", "3"], ["Bag", "80"]], "populateTable", "the rows after populateTable with Pen and Bag")),
            step("When the page loads, get the products and show them, using the two functions.",
                 run("return __asked.length > 0 && $$('#products tr').length > 0;", True, say="products are fetched and shown on load"),
                 code("CallExpression", r"^getProducts\(\)", "getProducts is never called.")),
            step("When a product row is clicked, its id is stored in the hidden field `product_id`.",
                 run('$("#products").innerHTML = ""; $("#product_id").value = ""; populateTable([{ id: 41, name: "Pen", price: 3 }, { id: 42, name: "Bag", price: 80 }]); await wait(10); fire("#products tr:nth-child(2) td", "click"); return $("#product_id").value;',
                     "42", "~addEventListener\\(.click", "product_id after clicking the row of product 42")),
            clean(JS_CLEAN),
        ],
        {"index.js": """
function getProducts() {
  return fetch("/products").then((response) => response.json());
}

function populateTable(products) {
  const tbody = document.querySelector("#products");
  products.forEach((product) => {
    const tr = document.createElement("tr");

    const name = document.createElement("td");
    name.textContent = product.name;
    tr.appendChild(name);

    const price = document.createElement("td");
    price.textContent = product.price;
    tr.appendChild(price);

    tr.addEventListener("click", () => {
      document.querySelector("#product_id").value = product.id;
    });

    tbody.appendChild(tr);
  });
}

getProducts()
  .then((products) => populateTable(products))
  .catch((error) => console.log("Could not load data... " + error));"""}, run={**dom("index.html"), "setup": FETCH_MOCK}),
]

EMPLOYEE_FILE = """
const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Employee = db.sequelize.define("Employee", {
  id: { type: DataTypes.INTEGER, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  age: { type: DataTypes.INTEGER }
});

module.exports = Employee;
"""

final = [
    question(
        "Clinic booking page", "Write",
        "Chapter 2. Write a complete booking page in the empty file.",
        [f("index.html")],
        [
            step(BANG, *SKELETON),
            step("Structure the body with a `header`, a `main` and a `footer`.", el("body > header"), el("body > main"), el("body > footer")),
            step("In the `header`: a level 1 heading `City Clinic` and a `nav` with a link `Book` to the id `booking` on this page.",
                 el("header h1", text="City Clinic"), el("header nav a", {"href": "#booking"}, "Book")),
            step("In `main`: a section with the id `booking` that holds a form. The form sends its data to `/book` with `post`.",
                 el("main section#booking form", {"action": "/book", "method": "post"})),
            step("In the form: a required date field named `day`, and a number field named `age` that accepts 1 to 120.",
                 el('form input[name="day"]', {"type": "date", "required": True}), el('form input[name="age"]', {"type": "number", "min": "1", "max": "120"})),
            step("A drop-down list named `doctor` with two option groups, `Dental` and `Eyes`, and at least one option in each.",
                 el('form select[name="doctor"] optgroup', {"label": "~^(dental|eyes)$"}, n=2),
                 fn('var g = doc.querySelectorAll("select optgroup"); if (g.length < 2) return {msg: "There are not two option groups yet."}; for (var i = 0; i < g.length; i++) if (!g[i].querySelector("option")) return {el: g[i], msg: "This group has no option."};')),
            step("Three checkboxes that share the name `symptoms`, each with its own `value`.",
                 el('form input[type="checkbox"][name="symptoms"]', {"value": r"~\S"}, n=3),
                 fn('var c = [].map.call(doc.querySelectorAll("form input[type=checkbox]"), function (x) { return x.getAttribute("value"); }); if (c.length < 3) return {msg: "There are not three checkboxes yet."}; if (new Set(c).size !== c.length) return {msg: "Two checkboxes have the same value."};')),
            step("Link `day`, `age` and `doctor` to their labels, and add a button that submits the form.", fn(LABELS),
                 el('form input[type="submit"], form button[type="submit"], form button:not([type])')),
            clean(),
        ],
        {"index.html": page("""
  <header>
    <h1>City Clinic</h1>
    <nav>
      <a href="#booking">Book</a>
    </nav>
  </header>
  <main>
    <section id="booking">
      <form action="/book" method="post">
        <label for="day">Day</label>
        <input type="date" id="day" name="day" required>

        <label for="age">Age</label>
        <input type="number" id="age" name="age" min="1" max="120">

        <label for="doctor">Doctor</label>
        <select id="doctor" name="doctor">
          <optgroup label="Dental">
            <option value="sara">Dr. Sara</option>
          </optgroup>
          <optgroup label="Eyes">
            <option value="omar">Dr. Omar</option>
          </optgroup>
        </select>

        <input type="checkbox" id="pain" name="symptoms" value="pain">
        <label for="pain">Pain</label>
        <input type="checkbox" id="fever" name="symptoms" value="fever">
        <label for="fever">Fever</label>
        <input type="checkbox" id="other" name="symptoms" value="other">
        <label for="other">Other</label>

        <button>Book</button>
      </form>
    </section>
  </main>
  <footer>
    <p>Open every day</p>
  </footer>""", "City Clinic")}, target=True),
    question(
        "Dashboard layout", "Write",
        "Chapter 3. Lay out this dashboard. `index.html` is linked already and can't be edited.",
        [f("styles.css"), f("index.html", page("""
  <div class="layout">
    <aside>Menu</aside>
    <main>
      <div class="tile">Visits</div>
      <div class="tile alert">Errors</div>
      <div class="tile">Sales</div>
    </main>
  </div>""", "Dashboard", LINK), True)],
        [
            step("In `:root`, define the variable `--brand` with the value `#0b7285`.", css(":root", {"--brand": "#0b7285"})),
            step("`.layout`: a grid with two columns, the first 200px wide and the second taking the rest of the space.",
                 css(".layout", {"display": "grid"}), css(".layout", {"grid-template-columns": ["200px 1fr", "200px auto"]})),
            step("`aside`: white text on the brand colour, taken from the variable.",
                 css("aside", {"background-color": r"~^var\(\s*--brand\s*\)$"}), css("aside", {"color": "white"})),
            step("`main`: a flex container whose items can move to a new line, with 16px between them.",
                 css("main", {"display": "flex"}), css("main", {"flex-wrap": "wrap"}), css("main", {"gap": "16px"})),
            step("`.tile`: 24px of padding, corners rounded by 6px, and a shadow of your choice.",
                 css([".tile", "main .tile"], {"padding": "24px"}), css([".tile", "main .tile"], {"border-radius": "6px"}), css([".tile", "main .tile"], {"box-shadow": True})),
            step("Only a tile that also has the class `alert`: text in `crimson`.", css([".tile.alert", ".alert.tile", "div.tile.alert"], {"color": "crimson"})),
            step("On screens 600px wide or narrower, `.layout` has one column.",
                 css(".layout", {"grid-template-columns": ["1fr", "auto", "100%"]}, media=r"max-width:600px|width<=600px")),
            clean("Leave no CSS errors: every rule has its braces, colons and semicolons."),
        ],
        {"styles.css": """
:root {
  --brand: #0b7285;
}

.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
}

aside {
  color: white;
  background-color: var(--brand);
}

main {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.tile {
  padding: 24px;
  border-radius: 6px;
  box-shadow: 0 2px 6px grey;
}

.tile.alert {
  color: crimson;
}

@media screen and (max-width: 600px) {
  .layout {
    grid-template-columns: 1fr;
  }
}"""}, target=True),
    question(
        "Shopping cart", "Write",
        "Chapters 4 and 5. The page shows a cart; the items live in the array `cart`.",
        [f("index.js", """
const cart = [
  { name: "Coffee", price: 18, quantity: 2 },
  { name: "Dates", price: 40, quantity: 1 }
];
"""), f("index.html", page("""
  <ul id="items"></ul>
  <p>Total: <strong id="total"></strong></p>
  <button id="empty">Empty the cart</button>
  """ + SCRIPT, "Cart"), True)],
        [
            step("Write an arrow function `cartTotal(items)` that returns the sum of price times quantity, using `reduce`.",
                 run("[cartTotal([{ price: 10, quantity: 3 }, { price: 5, quantity: 2 }]), cartTotal([])]", [40, 0], "cartTotal", "cartTotal of 3 x 10 and 2 x 5, then of no items"),
                 code("VariableDeclarator", r"^cartTotal=.*=>.*\.reduce\(", "cartTotal should be an arrow function that uses reduce.", "cartTotal")),
            step("Write a function `render()` that empties `items` and adds one `li` per item, such as `Coffee x 2`.",
                 run('$$("#items li").map(l => l.textContent.replace(/\\s+/g, " ").trim())', ["Coffee x 2", "Dates x 1"], "render", "the list on the page"),
                 run('render(); render(); return $$("#items li").length;', 2, "render", "the number of items after rendering twice more")),
            step("`render()` also shows the total in `total`, such as `76 SAR`. Call it when the page loads.",
                 run('$("#total").textContent.trim()', "76 SAR", "render", "the text of #total")),
            step("Clicking `empty` removes every item from the array `cart` and updates the page.",
                 run('fire("#empty", "click"); return [cart.length, $$("#items li").length, $("#total").textContent.trim()];', [0, 0, "0 SAR"], "~addEventListener\\(.click", "[items in cart, items shown, total] after emptying")),
            clean(JS_CLEAN),
        ],
        {"index.js": """
const cart = [
  { name: "Coffee", price: 18, quantity: 2 },
  { name: "Dates", price: 40, quantity: 1 }
];

const cartTotal = (items) => items.reduce((sum, i) => sum + i.price * i.quantity, 0);

function render() {
  const items = document.querySelector("#items");
  items.innerHTML = "";
  for (const item of cart) {
    const li = document.createElement("li");
    li.textContent = `${item.name} x ${item.quantity}`;
    items.appendChild(li);
  }
  document.querySelector("#total").textContent = `${cartTotal(cart)} SAR`;
}

document.querySelector("#empty").addEventListener("click", () => {
  cart.length = 0;
  render();
});

render();"""}, run=dom("index.html"), target=True),
    question(
        "Notes server", "Write",
        "Chapter 6. Write an Express server that renders pages and receives a form.",
        [f("app.js")],
        [
            step("Create the app with Express, use `ejs` as the view engine, and make it read submitted HTML forms.",
                 run('__app.settings["view engine"]', "ejs", "~^app\\.set\\(", "the view engine"),
                 code("CallExpression", r"^\w+\.use\(express\.urlencoded\(", "The app does not read submitted forms yet.")),
            step("Keep the notes in an array `notes` that starts with the text `Buy milk`. `GET /notes` renders the template `notes` with that array, named `notes`.",
                 run('var r = await req("GET", "/notes"); return [r.view, r.data];', ["notes", {"notes": ["Buy milk"]}], "~^app\\.get\\(./notes.,", "[view, data] for GET /notes")),
            step("`POST /notes` adds the form field `text` to the array, then redirects to `/notes`.",
                 run('var r = await req("POST", "/notes", { text: "Study SE371" }, "form"); return [r.location, (await req("GET", "/notes")).data.notes];', ["/notes", ["Buy milk", "Study SE371"]], "~^app\\.post\\(", "[redirect, notes] after POST /notes")),
            step("`GET /` sends the file `index.html` of the `pages` folder.",
                 run('var f = (await req("GET", "/")).file || ""; return f.replace(/^\\/+/, "");', "pages/index.html", "~^app\\.get\\(././?.,", "the file sent for GET /")),
            step("Any other address answers with status 404.", run('(await req("GET", "/other")).status', 404, "~^app\\.use\\((\\(|\\w+=>|function)", "the status of GET /other"),
                 code("CallExpression", r"\.(status|sendStatus)\(404\)", "No route sets the status 404.")),
            step("Start the server on port 4000.", run("return window.__port;", 4000, "~\\.listen\\(", "the port")),
            clean(JS_CLEAN),
        ],
        {"app.js": """
const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const notes = ["Buy milk"];

app.get("/", (request, response) => {
  response.sendFile("./pages/index.html", { root: __dirname });
});

app.get("/notes", (request, response) => {
  response.render("notes", { notes: notes });
});

app.post("/notes", (request, response) => {
  notes.push(request.body.text);
  response.redirect("/notes");
});

app.use((request, response) => {
  response.status(404).send("Page not found");
});

app.listen(4000);"""}, run=node()),
    question(
        "Countries and employees", "Write",
        "Chapter 7. `Employee` exists already with `id`, `name` and `age`. Add countries, connect the two tables, and write two routes. Each file imports what it needs.",
        [f("routes.js"), f("model/country.js"), f("model/employee.js", EMPLOYEE_FILE, True), f("config/database.js", """
const { Sequelize } = require("sequelize");
const sequelize = new Sequelize("se371db", "root", "root", { dialect: "mysql", host: "localhost" });

module.exports = { sequelize };
""", True)],
        [
            step("`country.js`: define the model `Country` with one column, `name`: a string that can't be null.",
                 run('return __models.Country && [typeOf("Country", "name"), __models.Country.attrs.name.allowNull];', ["STRING", False], "~\\.define\\(", "[type, allowNull] of name", file="model/country.js")),
            step("`country.js`: one country has many employees, and an employee belongs to one country. Export `Country`.",
                 run('return __models.Country && __models.Country.links.indexOf("hasMany Employee") >= 0;', True, "~\\.hasMany\\(", "Country has many employees", file="model/country.js"),
                 run('return __models.Employee && __models.Employee.links.indexOf("belongsTo Country") >= 0;', True, "~\\.belongsTo\\(", "Employee belongs to Country", file="model/country.js"),
                 run('return !!__models.Country && __require("./model/country") === __models.Country;', True, say="country.js exports Country", file="model/country.js")),
            step("`routes.js`: create a router, use both models, and export the router.",
                 run("return !!window.__router && mod === __router;", True, say="routes.js exports the router")),
            step("`POST /countries/v1` saves a country with the `name` in the body and answers with status 201 and the new country.",
                 run('var r = await req("POST", "/countries/v1", { name: "Oman" }); return [r.status, r.json && r.json.name, __models.Country.rows.length];', [201, "Oman", 1], "~^router\\.post\\(", "[status, name, saved countries] after POST")),
            step("`GET /employees/v1/from/:min/to/:max` answers with the employees whose age is between the two numbers, both included. Filter with `Op`.",
                 run('__models.Employee.rows = []; await __models.Employee.bulkCreate([{ id: 1, name: "Sara", age: 25 }, { id: 2, name: "Ali", age: 30 }, { id: 3, name: "Huda", age: 41 }, { id: 4, name: "Omar", age: 24 }]);' + rows("/employees/v1/from/25/to/40"),
                     ["Ali", "Sara"], "~^router\\.get\\(", "the names aged 25 to 40"),
                 code("MemberExpression", r"^Op\.(between|gte|and)$", "No operator from Op filters the ages.")),
            clean(JS_CLEAN),
        ],
        {"model/country.js": """
const { DataTypes } = require("sequelize");
const db = require("../config/database");
const Employee = require("./employee");

const Country = db.sequelize.define("Country", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

Country.hasMany(Employee);
Employee.belongsTo(Country);

module.exports = Country;""", "routes.js": """
const express = require("express");
const { Op } = require("sequelize");
const Country = require("./model/country");
const Employee = require("./model/employee");

const router = express.Router();

router.post("/countries/v1", async (request, response) => {
  try {
    const country = Country.build({ name: request.body.name });
    await country.save();
    response.status(201).json(country);
  } catch (error) {
    response.status(500).json({ error: error.message });
  }
});

router.get("/employees/v1/from/:min/to/:max", async (request, response) => {
  const employees = await Employee.findAll({
    where: {
      age: { [Op.between]: [request.params.min, request.params.max] }
    }
  });
  response.status(200).json(employees);
});

module.exports = router;"""}, run=node(main="routes.js")),
]
