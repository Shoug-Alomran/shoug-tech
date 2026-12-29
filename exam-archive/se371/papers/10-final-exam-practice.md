# SE371 | Final Exam Practice - Chapters 2 to 7

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/10-final-exam-practice/10-final-exam-practice.html

## Paper

SE

### SE371 · Final Exam Practice - Chapters 2 to 7
120:00

### Explorer

⌄ 10-FINAL-EXAM-PRACTICE

question-1 › index.html

____

Question 1 of 5 · Write · 19 marks

### Clinic booking page

Chapter 2. Write a complete booking page in the empty file.

### Steps

- Generate the HTML skeleton: type ! (Shift + 1), then press Enter or Tab. The file must be empty. Type only ! and wait for the suggestion list before you press Enter.4 marks

- Structure the body with a header, a main and a footer. Three tags, one after the other, all directly in the body.3 marks

- In the header: a level 1 heading City Clinic and a nav with a link Book to the id booking on this page. The link goes inside the nav, and its href is # plus the id.2 marks

- In main: a section with the id booking that holds a form. The form sends its data to /book with post. The id goes on the section. The form has two attributes: action and method.1 mark

- In the form: a required date field named day, and a number field named age that accepts 1 to 120. There are input types for dates and for numbers. A number's limits are min and max.2 marks

- A drop-down list named doctor with two option groups, Dental and Eyes, and at least one option in each. optgroup goes inside the select. Its text is an attribute, label, and the options go inside it.2 marks

- Three checkboxes that share the name symptoms, each with its own value. Same name on all three, and a different value on each. The type is checkbox.2 marks

- Link day, age and doctor to their labels, and add a button that submits the form. A label's for must equal the id of the field, so all three fields need an id.2 marks

- Leave no errors in your code: every tag, quote and bracket is closed and spelled right. Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (5)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Clinic booking page
- kind: Write
- intro: Chapter 2. Write a complete booking page in the empty file.
- files: 
  0. - name: index.html
     - locked: false
- steps: 
  0. - text: Generate the HTML skeleton: type `!` (Shift + 1), then press Enter or Tab.
     - checks: 
       0. - t: raw
          - re: ^\s*
          - miss: The file must start with .
       1. - t: el
          - sel: html
          - attr: 
            - lang: en
       2. - t: el
          - sel: head meta[charset]
          - attr: 
            - charset: utf-8
       3. - t: el
          - sel: head meta[name="viewport"]
          - attr: 
            - content: ~width=device-width
     - hint: The file must be empty. Type only `!` and wait for the suggestion list before you press Enter.
  1. - text: Structure the body with a `header`, a `main` and a `footer`.
     - checks: 
       0. - t: el
          - sel: body > header
       1. - t: el
          - sel: body > main
       2. - t: el
          - sel: body > footer
     - hint: Three tags, one after the other, all directly in the `body`.
  2. - text: In the `header`: a level 1 heading `City Clinic` and a `nav` with a link `Book` to the id `booking` on this page.
     - checks: 
       0. - t: el
          - sel: header h1
          - text: City Clinic
       1. - t: el
          - sel: header nav a
          - attr: 
            - href: #booking
          - text: Book
     - hint: The link goes inside the `nav`, and its `href` is `#` plus the id.
  3. - text: In `main`: a section with the id `booking` that holds a form. The form sends its data to `/book` with `post`.
     - checks: 
       0. - t: el
          - sel: main section#booking form
          - attr: 
            - action: /book
            - method: post
     - hint: The id goes on the `section`. The form has two attributes: `action` and `method`.
  4. - text: In the form: a required date field named `day`, and a number field named `age` that accepts 1 to 120.
     - checks: 
       0. - t: el
          - sel: form input[name="day"]
          - attr: 
            - type: date
            - required: true
       1. - t: el
          - sel: form input[name="age"]
          - attr: 
            - type: number
            - min: 1
            - max: 120
     - hint: There are input types for dates and for numbers. A number's limits are `min` and `max`.
  5. - text: A drop-down list named `doctor` with two option groups, `Dental` and `Eyes`, and at least one option in each.
     - checks: 
       0. - t: el
          - sel: form select[name="doctor"] optgroup
          - attr: 
            - label: ~^(dental|eyes)$
          - n: 2
       1. - t: fn
          - js: var g = doc.querySelectorAll("select optgroup"); if (g.length < 2) return {msg: "There are not two option groups yet."}; for (var i = 0; i < g.length; i++) if (!g[i].querySelector("option")) return {el: g[i], msg: "This group has no option."};
     - hint: `optgroup` goes inside the `select`. Its text is an attribute, `label`, and the options go inside it.
  6. - text: Three checkboxes that share the name `symptoms`, each with its own `value`.
     - checks: 
       0. - t: el
          - sel: form input[type="checkbox"][name="symptoms"]
          - attr: 
            - value: ~\S
          - n: 3
       1. - t: fn
          - js: var c = [].map.call(doc.querySelectorAll("form input[type=checkbox]"), function (x) { return x.getAttribute("value"); }); if (c.length < 3) return {msg: "There are not three checkboxes yet."}; if (new Set(c).size !== c.length) return {msg: "Two checkboxes have the same value."};
     - hint: Same `name` on all three, and a different `value` on each. The type is `checkbox`.
  7. - text: Link `day`, `age` and `doctor` to their labels, and add a button that submits the form.
     - checks: 
       0. - t: fn
          - js: 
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
       1. - t: el
          - sel: form input[type="submit"], form button[type="submit"], form button:not([type])
     - hint: A label's `for` must equal the `id` of the field, so all three fields need an `id`.
  8. - text: Leave no errors in your code: every tag, quote and bracket is closed and spelled right.
     - checks: 
       0. - t: clean
     - hint: Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.
- solution: 
  - index.html: 
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>City Clinic</title>
        </head>
        <body>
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
          </footer>
        </body>
        </html>
- target: true

### 2

- title: Dashboard layout
- kind: Write
- intro: Chapter 3. Lay out this dashboard. `index.html` is linked already and can't be edited.
- files: 
  0. - name: styles.css
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Dashboard</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             <div class="layout">
               <aside>Menu</aside>
               <main>
                 <div class="tile">Visits</div>
                 <div class="tile alert">Errors</div>
                 <div class="tile">Sales</div>
               </main>
             </div>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: In `:root`, define the variable `--brand` with the value `#0b7285`.
     - checks: 
       0. - t: css
          - sel: :root
          - d: 
            - --brand: #0b7285
     - hint: A variable is written like a normal property, with two dashes at the start of its name.
  1. - text: `.layout`: a grid with two columns, the first 200px wide and the second taking the rest of the space.
     - checks: 
       0. - t: css
          - sel: .layout
          - d: 
            - display: grid
       1. - t: css
          - sel: .layout
          - d: 
            - grid-template-columns: 200px 1fr | 200px auto
     - hint: `grid-template-columns` takes one value per column. The unit for the space that is left is `fr`.
  2. - text: `aside`: white text on the brand colour, taken from the variable.
     - checks: 
       0. - t: css
          - sel: aside
          - d: 
            - background-color: ~^var\(\s*--brand\s*\)$
       1. - t: css
          - sel: aside
          - d: 
            - color: white
     - hint: Read the variable with `var( )`.
  3. - text: `main`: a flex container whose items can move to a new line, with 16px between them.
     - checks: 
       0. - t: css
          - sel: main
          - d: 
            - display: flex
       1. - t: css
          - sel: main
          - d: 
            - flex-wrap: wrap
       2. - t: css
          - sel: main
          - d: 
            - gap: 16px
     - hint: Turn on flex first. The property for moving to a new line is `flex-wrap`, and the space is `gap`.
  4. - text: `.tile`: 24px of padding, corners rounded by 6px, and a shadow of your choice.
     - checks: 
       0. - t: css
          - sel: .tile | main .tile
          - d: 
            - padding: 24px
       1. - t: css
          - sel: .tile | main .tile
          - d: 
            - border-radius: 6px
       2. - t: css
          - sel: .tile | main .tile
          - d: 
            - box-shadow: true
     - hint: The shadow is `box-shadow`: two offsets, a blur and a colour.
  5. - text: Only a tile that also has the class `alert`: text in `crimson`.
     - checks: 
       0. - t: css
          - sel: .tile.alert | .alert.tile | div.tile.alert
          - d: 
            - color: crimson
     - hint: An element with both classes: write the two class selectors together, with no space.
  6. - text: On screens 600px wide or narrower, `.layout` has one column.
     - checks: 
       0. - t: css
          - sel: .layout
          - d: 
            - grid-template-columns: 1fr | auto | 100%
          - media: max-width:600px|width<=600px
     - hint: `@media` with `max-width`. Inside it, write the `.layout` rule again with only one column.
  7. - text: Leave no CSS errors: every rule has its braces, colons and semicolons.
     - checks: 
       0. - t: clean
     - hint: Each declaration is `property: value;` and each rule ends with `}`. The Problems tab gives the line number.
- solution: 
  - styles.css: 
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
        }
- target: true

### 3

- title: Shopping cart
- kind: Write
- intro: Chapters 4 and 5. The page shows a cart; the items live in the array `cart`.
- files: 
  0. - name: index.js
     - content: 
           const cart = [
             { name: "Coffee", price: 18, quantity: 2 },
             { name: "Dates", price: 40, quantity: 1 }
           ];
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Cart</title>
           </head>
           <body>
             <ul id="items"></ul>
             <p>Total: <strong id="total"></strong></p>
             <button id="empty">Empty the cart</button>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Write an arrow function `cartTotal(items)` that returns the sum of price times quantity, using `reduce`.
     - checks: 
       0. - t: run
          - js: [cartTotal([{ price: 10, quantity: 3 }, { price: 5, quantity: 2 }]), cartTotal([])]
          - want: 40 | 0
          - at: cartTotal
          - say: cartTotal of 3 x 10 and 2 x 5, then of no items
       1. - t: code
          - node: VariableDeclarator
          - re: ^cartTotal=.*=>.*\.reduce\(
          - miss: cartTotal should be an arrow function that uses reduce.
          - at: cartTotal
     - hint: `reduce` takes a function of (sum, item) and a starting value of 0. Multiply inside it.
  1. - text: Write a function `render()` that empties `items` and adds one `li` per item, such as `Coffee x 2`.
     - checks: 
       0. - t: run
          - js: $$("#items li").map(l => l.textContent.replace(/\s+/g, " ").trim())
          - want: Coffee x 2 | Dates x 1
          - at: render
          - say: the list on the page
       1. - t: run
          - js: render(); render(); return $$("#items li").length;
          - want: 2
          - at: render
          - say: the number of items after rendering twice more
     - hint: Empty the list first, or every call adds the items again. A template literal makes the text easy.
  2. - text: `render()` also shows the total in `total`, such as `76 SAR`. Call it when the page loads.
     - checks: 
       0. - t: run
          - js: $("#total").textContent.trim()
          - want: 76 SAR
          - at: render
          - say: the text of #total
     - hint: Call `cartTotal` with the cart inside `render`. Then call `render()` once at the bottom of the file.
  3. - text: Clicking `empty` removes every item from the array `cart` and updates the page.
     - checks: 
       0. - t: run
          - js: fire("#empty", "click"); return [cart.length, $$("#items li").length, $("#total").textContent.trim()];
          - want: 0 | 0 | 0 SAR
          - at: ~addEventListener\(.click
          - say: [items in cart, items shown, total] after emptying
     - hint: `cart` is a `const`, so you can't give it a new array. An array's `length` can be set. Then draw the page again.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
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
        
        render();
- run: 
  - main: index.js
  - kind: dom
  - page: index.html
- target: true

### 4

- title: Notes server
- kind: Write
- intro: Chapter 6. Write an Express server that renders pages and receives a form.
- files: 
  0. - name: app.js
     - locked: false
- steps: 
  0. - text: Create the app with Express, use `ejs` as the view engine, and make it read submitted HTML forms.
     - checks: 
       0. - t: run
          - js: __app.settings["view engine"]
          - want: ejs
          - at: ~^app\.set\(
          - say: the view engine
       1. - t: code
          - node: CallExpression
          - re: ^\w+\.use\(express\.urlencoded\(
          - miss: The app does not read submitted forms yet.
     - hint: Submitted forms are not JSON. `app.use` with express's `urlencoded` reads them.
  1. - text: Keep the notes in an array `notes` that starts with the text `Buy milk`. `GET /notes` renders the template `notes` with that array, named `notes`.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/notes"); return [r.view, r.data];
          - want: 
            0. notes
            1. - notes: Buy milk
          - at: ~^app\.get\(./notes.,
          - say: [view, data] for GET /notes
     - hint: `response.render` takes the template's name, then an object. The key must be `notes`.
  2. - text: `POST /notes` adds the form field `text` to the array, then redirects to `/notes`.
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/notes", { text: "Study SE371" }, "form"); return [r.location, (await req("GET", "/notes")).data.notes];
          - want: 
            0. /notes
            1. Buy milk | Study SE371
          - at: ~^app\.post\(
          - say: [redirect, notes] after POST /notes
     - hint: The field is in `request.body`. After `push`, answer with `response.redirect`.
  3. - text: `GET /` sends the file `index.html` of the `pages` folder.
     - checks: 
       0. - t: run
          - js: var f = (await req("GET", "/")).file || ""; return f.replace(/^\/+/, "");
          - want: pages/index.html
          - at: ~^app\.get\(././?.,
          - say: the file sent for GET /
     - hint: `response.sendFile` needs to know the folder: give it `__dirname`, as the `root` option or joined to the path.
  4. - text: Any other address answers with status 404.
     - checks: 
       0. - t: run
          - js: (await req("GET", "/other")).status
          - want: 404
          - at: ~^app\.use\((\(|\w+=>|function)
          - say: the status of GET /other
       1. - t: code
          - node: CallExpression
          - re: \.(status|sendStatus)\(404\)
          - miss: No route sets the status 404.
     - hint: Use `app.use` without a path, after every other route.
  5. - text: Start the server on port 4000.
     - checks: 
       0. - t: run
          - js: return window.__port;
          - want: 4000
          - at: ~\.listen\(
          - say: the port
     - hint: The method is `listen`, on the app.
  6. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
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
        
        app.listen(4000);
- run: 
  - main: app.js
  - kind: node

### 5

- title: Countries and employees
- kind: Write
- intro: Chapter 7. `Employee` exists already with `id`, `name` and `age`. Add countries, connect the two tables, and write two routes. Each file imports what it needs.
- files: 
  0. - name: routes.js
     - locked: false
  1. - name: model/country.js
     - locked: false
  2. - name: model/employee.js
     - content: 
           const { DataTypes } = require("sequelize");
           const db = require("../config/database");
           
           const Employee = db.sequelize.define("Employee", {
             id: { type: DataTypes.INTEGER, primaryKey: true },
             name: { type: DataTypes.STRING, allowNull: false },
             age: { type: DataTypes.INTEGER }
           });
           
           module.exports = Employee;
     - locked: true
  3. - name: config/database.js
     - content: 
           const { Sequelize } = require("sequelize");
           const sequelize = new Sequelize("se371db", "root", "root", { dialect: "mysql", host: "localhost" });
           
           module.exports = { sequelize };
     - locked: true
- steps: 
  0. - text: `country.js`: define the model `Country` with one column, `name`: a string that can't be null.
     - checks: 
       0. - t: run
          - js: return __models.Country && [typeOf("Country", "name"), __models.Country.attrs.name.allowNull];
          - want: STRING | false
          - at: ~\.define\(
          - say: [type, allowNull] of name
          - file: model/country.js
     - hint: `define` is called on the connection. Not null is the setting `allowNull`.
  1. - text: `country.js`: one country has many employees, and an employee belongs to one country. Export `Country`.
     - checks: 
       0. - t: run
          - js: return __models.Country && __models.Country.links.indexOf("hasMany Employee") >= 0;
          - want: true
          - at: ~\.hasMany\(
          - say: Country has many employees
          - file: model/country.js
       1. - t: run
          - js: return __models.Employee && __models.Employee.links.indexOf("belongsTo Country") >= 0;
          - want: true
          - at: ~\.belongsTo\(
          - say: Employee belongs to Country
          - file: model/country.js
       2. - t: run
          - js: return !!__models.Country && __require("./model/country") === __models.Country;
          - want: true
          - say: country.js exports Country
          - file: model/country.js
     - hint: The two methods are `hasMany` and `belongsTo`. Each one is called on the model the sentence starts with.
  2. - text: `routes.js`: create a router, use both models, and export the router.
     - checks: 
       0. - t: run
          - js: return !!window.__router && mod === __router;
          - want: true
          - say: routes.js exports the router
     - hint: The router is `express.Router()`. The models are in the `model` folder, so the path starts with `./`.
  3. - text: `POST /countries/v1` saves a country with the `name` in the body and answers with status 201 and the new country.
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/countries/v1", { name: "Oman" }); return [r.status, r.json && r.json.name, __models.Country.rows.length];
          - want: 201 | Oman | 1
          - at: ~^router\.post\(
          - say: [status, name, saved countries] after POST
     - hint: `build` then `save`, or `create`, with `await`. The code for created is 201.
  4. - text: `GET /employees/v1/from/:min/to/:max` answers with the employees whose age is between the two numbers, both included. Filter with `Op`.
     - checks: 
       0. - t: run
          - js: __models.Employee.rows = []; await __models.Employee.bulkCreate([{ id: 1, name: "Sara", age: 25 }, { id: 2, name: "Ali", age: 30 }, { id: 3, name: "Huda", age: 41 }, { id: 4, name: "Omar", age: 24 }]);var r = await req("GET", "/employees/v1/from/25/to/40"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];return l.map(c => c.name).sort();
          - want: Ali | Sara
          - at: ~^router\.get\(
          - say: the names aged 25 to 40
       1. - t: code
          - node: MemberExpression
          - re: ^Op\.(between|gte|and)$
          - miss: No operator from Op filters the ages.
     - hint: `Op.between` takes an array of two values and includes both. They come from `request.params`.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - model/country.js: 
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
        
        module.exports = Country;
  - routes.js: 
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
        
        module.exports = router;
- run: 
  - main: routes.js
  - kind: node
