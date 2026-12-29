# SE371 | Node and Express Quiz - Chapter 6

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/05-node-and-express-quiz/05-node-and-express-quiz.html

## Paper

SE

### SE371 · Node and Express Quiz - Chapter 6
60:00

### Explorer

⌄ 05-NODE-AND-EXPRESS-QUIZ

question-1 › app.js

1

____

Question 1 of 3 · Write · 7 marks

### Share code between files

grades.js is a module and app.js uses it. Write both files with CommonJS (require and module.exports).

### Steps

- In grades.js, write a function average(list) that returns the average of an array of numbers. Add up the numbers, then divide by list.length.1 mark

- In grades.js, write a function highest(list) that returns the largest number. Start from the first number and compare, or use Math.max with the spread ....1 mark

- Export the two functions from grades.js, and keep secret private. module.exports takes an object. Only what you put in it can be seen from other files.1 mark

- In app.js, import the module. Use require with a path that starts with ./.1 mark

- In app.js, print the average of 70, 80 and 90 with console.log, using the imported function. The function is a property of what you imported, and it takes one array, not three numbers.2 marks

- Leave no errors in your code: it runs from the first line to the last. Read the first error in the Problems or Output tab. Look for an unclosed ( or {, or a name that is spelled differently from where you declared it.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (3)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Share code between files
- kind: Write
- intro: `grades.js` is a module and `app.js` uses it. Write both files with CommonJS (`require` and `module.exports`).
- files: 
  0. - name: app.js
     - locked: false
  1. - name: grades.js
     - content: const secret = "do not share";
     - locked: false
- steps: 
  0. - text: In `grades.js`, write a function `average(list)` that returns the average of an array of numbers.
     - checks: 
       0. - t: run
          - js: __require("./grades").average([80, 90, 100])
          - want: 90
          - at: average
          - say: average([80, 90, 100])
          - file: grades.js
     - hint: Add up the numbers, then divide by `list.length`.
  1. - text: In `grades.js`, write a function `highest(list)` that returns the largest number.
     - checks: 
       0. - t: run
          - js: __require("./grades").highest([80, 95, 60])
          - want: 95
          - at: highest
          - say: highest([80, 95, 60])
          - file: grades.js
     - hint: Start from the first number and compare, or use `Math.max` with the spread `...`.
  2. - text: Export the two functions from `grades.js`, and keep `secret` private.
     - checks: 
       0. - t: run
          - js: Object.keys(__require("./grades")).sort()
          - want: average | highest
          - say: the exported names
          - file: grades.js
     - hint: `module.exports` takes an object. Only what you put in it can be seen from other files.
  3. - text: In `app.js`, import the module.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: ^require\([\"'`]\./grades(\.js)?[\"'`]\)$
          - miss: app.js does not import ./grades yet.
          - file: app.js
     - hint: Use `require` with a path that starts with `./`.
  4. - text: In `app.js`, print the average of 70, 80 and 90 with `console.log`, using the imported function.
     - checks: 
       0. - t: run
          - js: __logs.some(l => /\b80\b/.test(l.text))
          - want: true
          - say: 80 is printed
          - file: app.js
       1. - t: code
          - node: CallExpression
          - re: ^(\w+\.)?average\(
          - miss: app.js never calls average.
          - file: app.js
     - hint: The function is a property of what you imported, and it takes one array, not three numbers.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - grades.js: 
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
        
        module.exports = { average, highest };
  - app.js: 
        const grades = require("./grades");
        
        console.log(grades.average([70, 80, 90]));
- run: 
  - main: app.js
  - kind: node

### 2

- title: An Express server
- kind: Write
- intro: Write the server from Lab 9a in `app.js`. Express is installed, and the products are in `data/products.js`.
- files: 
  0. - name: app.js
     - locked: false
  1. - name: data/products.js
     - content: 
           module.exports = [
             { id: 1, name: "Laptop", price: 4200 },
             { id: 2, name: "Mouse", price: 90 },
             { id: 3, name: "Desk", price: 650 }
           ];
     - locked: true
- steps: 
  0. - text: Import express and create the app.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: ^require\(.express.\)$
          - miss: express is not imported.
       1. - t: run
          - js: !!__app
          - want: true
          - say: an express app is created
     - hint: Two lines: `require` the package, then call what it gives you as a function.
  1. - text: Start the server on port 3000.
     - checks: 
       0. - t: run
          - js: return window.__port;
          - want: 3000
          - at: ~\.listen\(
          - say: the port
     - hint: The method is `listen`, on the app.
  2. - text: Serve the files of the `public` folder statically.
     - checks: 
       0. - t: run
          - js: (await req("GET", "/style.css")).file
          - want: public/style.css
          - at: ~\.use\(express\.static
          - say: the file sent for /style.css
     - hint: `app.use` with a function of express that is named `static`.
  3. - text: `GET /products` answers with all the products as JSON.
     - checks: 
       0. - t: run
          - js: (await req("GET", "/products")).json.map(p => p.name)
          - want: Laptop | Mouse | Desk
          - at: ~^app\.get\(./products.,
          - say: the products from GET /products
     - hint: `app.get(path, (request, response) => ...)`, and answer with `response.json`.
  4. - text: `GET /products/:id` answers with the one product that has that id.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/products/2"), s = await req("GET", "/products/3"); return [r.json, s.json].map(j => j && j.name);
          - want: Mouse | Desk
          - at: ~^app\.get\(./products/:
          - say: the products with ids 2 and 3
     - hint: The id is in `request.params`, as text. The product's id is a number, so convert one of them before you compare with `find`.
  5. - text: If no product has that id, that route answers with status 404 and a JSON object that has an `error` property.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/products/99"); return [r.status, !!(r.json && r.json.error)];
          - want: 404 | true
          - at: ~^app\.get\(./products/:
          - say: [status, has error] for GET /products/99
     - hint: `find` gives `undefined` when nothing matches. Set the code with `response.status()`, and don't send two answers.
  6. - text: Any other address answers with status 404 and a JSON object that has an `error` property.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/nothing/here"); return [r.status, !!(r.json && r.json.error)];
          - want: 404 | true
          - at: ~^app\.use\((\(|\w+=>|function)
          - say: [status, has error] for GET /nothing/here
     - hint: Use `app.use` without a path, and put it after all the routes.
  7. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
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
        });
- run: 
  - main: app.js
  - kind: node

### 3

- title: Pages with EJS
- kind: Complete the code
- intro: Serve a page of books with EJS, as in Lab 9b. `index.ejs` receives `title` and `books`; each book has a `title`, an `author` and a `price`.
- files: 
  0. - name: app.js
     - content: 
           const express = require("express");
           require("dotenv").config();
           const books = require("./books.js");
           
           const app = express();
     - locked: false
  1. - name: views/index.ejs
     - content: 
           <%- include("partials/head", { title: title }) %>
           <body>
           
           </body>
           </html>
     - locked: false
  2. - name: books.js
     - content: 
           module.exports = [
             { title: "Dune", author: "F. Herbert", price: 45 },
             { title: "Emma", author: "J. Austen", price: 30 }
           ];
     - locked: true
  3. - name: views/partials/head.ejs
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <title><%= title %></title>
           </head>
     - locked: true
  4. - name: .env
     - content: PORT=5000
     - locked: true
- steps: 
  0. - text: `app.js`: register `ejs` as the view engine.
     - checks: 
       0. - t: run
          - js: __app.settings["view engine"]
          - want: ejs
          - at: ~^app\.set\(
          - say: the view engine
     - hint: `app.set` takes two texts: the name of the setting, `view engine`, and the engine.
  1. - text: `app.js`: start the server on the port stored in the `.env` file.
     - checks: 
       0. - t: run
          - js: return window.__port;
          - want: 5000
          - at: ~\.listen\(
          - say: the port
       1. - t: code
          - node: MemberExpression
          - re: ^process\.env\.PORT$
          - miss: Read the port from process.env.
     - hint: `dotenv` is already loaded, so the value is in `process.env`, under the name used in the `.env` file.
  2. - text: `app.js`: `GET /` renders the `index` template with the title `Home` and the books.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/"); return [r.view, r.data && r.data.title, r.data && r.data.books && r.data.books.length];
          - want: index | Home | 2
          - at: ~^app\.get\(././?.,
          - say: [view, title, number of books] for GET /
     - hint: `response.render` takes the template's name without `.ejs`, then an object with the values it needs.
  3. - text: `app.js`: any other address renders the `404` template with status 404.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/missing"); return [r.status, r.view];
          - want: 404 | 404
          - at: ~^app\.use\((\(|\w+=>|function)
          - say: [status, view] for GET /missing
     - hint: Use `app.use` after the route. `status()` comes before `render()`.
  4. - text: `index.ejs`: show the title in an `h1`.
     - checks: 
       0. - t: el
          - sel: h1
          - text: Home
          - file: views/index.ejs
     - hint: To print a value in EJS, the tag has an equals sign: ` `.
  5. - text: `index.ejs`: loop over the books. Each one becomes an `article` with its title in an `h2` and its author in a `p`.
     - checks: 
       0. - t: el
          - sel: article h2
          - text: ~^(dune|emma)$
          - n: 2
          - file: views/index.ejs
       1. - t: el
          - sel: article p
          - text: ~^(f\. herbert|j\. austen)$
          - n: 2
          - file: views/index.ejs
     - hint: The loop's code goes in ` ` without the equals sign, once to open it and once to close it. The HTML goes between them.
  6. - text: Leave no errors: the code runs, the template renders, and every tag is closed.
     - checks: 
       0. - t: clean
     - hint: Look in the Problems and Output tabs. In EJS, every ` ` needs a matching ` ` later.
- solution: 
  - app.js: 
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
        
        app.listen(process.env.PORT);
  - views/index.ejs: 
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
        </html>
- run: 
  - main: app.js
  - kind: node
  - env: 
    - PORT: 5000
- ejsData: 
  - title: Home
  - books: 
    0. - title: Dune
       - author: F. Herbert
       - price: 45
    1. - title: Emma
       - author: J. Austen
       - price: 30
