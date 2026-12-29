# SE371 | Major Exam Practice - Chapters 5 and 6

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/09-major-exam-practice/09-major-exam-practice.html

## Paper

SE

### SE371 · Major Exam Practice - Chapters 5 and 6
90:00

### Explorer

⌄ 09-MAJOR-EXAM-PRACTICE

question-1 › index.js

____

Question 1 of 3 · Write · 5 marks

### A task list

Make this task list work with JavaScript.

### Steps

- Submitting the form never reloads the page. Listen for submit on the form, not click on the button. One method of the event stops the reload.1 mark

- It adds the typed task to the end of list as an li, then empties the field. Create the li, set its text, and append it. Then set the field's value to an empty string.1 mark

- If the field is empty or only has spaces, nothing is added and message shows Type a task first. trim() removes the spaces around a text. Compare what is left with an empty string and return early.1 mark

- Clicking a task switches the class done on it on and off. New tasks don't exist yet when the page loads, so listen on the list and look at e.target. classList has a method that switches a class.1 mark

- Leave no errors in your code: it runs from the first line to the last. Read the first error in the Problems or Output tab. Look for an unclosed ( or {, or a name that is spelled differently from where you declared it.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (3)

Answer numbers count from 0, matching the numbered options.

### 1

- title: A task list
- kind: Write
- intro: Make this task list work with JavaScript.
- files: 
  0. - name: index.js
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Tasks</title>
           </head>
           <body>
             <form id="add">
               <input type="text" id="task" name="task">
               <button>Add</button>
             </form>
             <p id="message"></p>
             <ul id="list"></ul>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Submitting the form never reloads the page.
     - checks: 
       0. - t: run
          - js: $("#task").value = "Test"; return fire("#add", "submit").defaultPrevented;
          - want: true
          - at: ~addEventListener\(.submit
          - say: the default action is stopped
     - hint: Listen for `submit` on the form, not `click` on the button. One method of the event stops the reload.
  1. - text: It adds the typed task to the end of `list` as an `li`, then empties the field.
     - checks: 
       0. - t: run
          - js: $("#list").innerHTML = ""; $("#task").value = "Read"; fire("#add", "submit"); $("#task").value = "Write"; fire("#add", "submit"); return [$$("#list li").map(l => l.firstChild.textContent.trim()), $("#task").value];
          - want: 
            0. Read | Write
            1. 
          - at: ~addEventListener\(.submit
          - say: [tasks, field] after adding Read and Write
     - hint: Create the `li`, set its text, and append it. Then set the field's `value` to an empty string.
  2. - text: If the field is empty or only has spaces, nothing is added and `message` shows `Type a task first`.
     - checks: 
       0. - t: run
          - js: $("#list").innerHTML = ""; $("#message").textContent = ""; $("#task").value = " "; fire("#add", "submit"); return [$$("#list li").length, $("#message").textContent.trim()];
          - want: 0 | Type a task first
          - at: ~addEventListener\(.submit
          - say: [tasks, message] after adding spaces
     - hint: `trim()` removes the spaces around a text. Compare what is left with an empty string and `return` early.
  3. - text: Clicking a task switches the class `done` on it on and off.
     - checks: 
       0. - t: run
          - js: $("#list").innerHTML = ""; $("#task").value = "Read"; fire("#add", "submit"); var li = $("#list li"); fire(li, "click"); var a = li.classList.contains("done"); fire(li, "click"); return [a, li.classList.contains("done")];
          - want: true | false
          - at: ~addEventListener\(.click
          - say: whether the task is done after one click, then two
     - hint: New tasks don't exist yet when the page loads, so listen on the list and look at `e.target`. `classList` has a method that switches a class.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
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
        });
- run: 
  - main: index.js
  - kind: dom
  - page: index.html

### 2

- title: A small employees API
- kind: Write
- intro: Write `app.js` with Express. Keep the employees in the given array; there is no database.
- files: 
  0. - name: app.js
     - content: 
           const express = require("express");
           
           const employees = [
             { id: 1, name: "Sara", city: "Riyadh" },
             { id: 2, name: "Khalid", city: "Jeddah" }
           ];
     - locked: false
- steps: 
  0. - text: Create the app, make it read JSON bodies, and start it on port 3001.
     - checks: 
       0. - t: run
          - js: return window.__port;
          - want: 3001
          - at: ~\.listen\(
          - say: the port
       1. - t: code
          - node: CallExpression
          - re: ^\w+\.use\(express\.json\(\)\)$
          - miss: The app does not read JSON bodies yet.
     - hint: Reading JSON bodies is `app.use` with a function of express that is named `json`.
  1. - text: `GET /employees` answers with all the employees as JSON. With a query such as `/employees?city=Jeddah`, it answers only with those of that city.
     - checks: 
       0. - t: run
          - js: (await req("GET", "/employees")).json.length
          - want: 2
          - at: ~^app\.get\(./employees.,
          - say: the number of employees from GET /employees
       1. - t: run
          - js: (await req("GET", "/employees?city=Jeddah")).json.map(e => e.name)
          - want: Khalid
          - at: ~^app\.get\(./employees.,
          - say: the names from GET /employees?city=Jeddah
     - hint: What comes after `?` is in `request.query`. If there is a city, `filter`; if not, send them all.
  2. - text: `GET /hello/:name` answers with the JSON object `{ "message": "Hello Sara" }` when the name is Sara.
     - checks: 
       0. - t: run
          - js: (await req("GET", "/hello/Sara")).json
          - want: 
            - message: Hello Sara
          - at: ~^app\.get\(./hello
          - say: GET /hello/Sara
     - hint: The name is in `request.params`. Build the text and send an object with `response.json`.
  3. - text: `POST /employees` with no `name` in the body answers with status 400 and adds nothing.
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/employees", { city: "Abha" }); return [r.status, (await req("GET", "/employees")).json.length];
          - want: 400 | 2
          - at: ~^app\.post\(
          - say: [status, employees] after a POST with no name
     - hint: Test `request.body.name` first, answer with the status, and `return` so nothing after it runs.
  4. - text: `POST /employees` with a name adds the employee in the body to the array and answers with status 201 and that employee.
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/employees", { id: 3, name: "Noura", city: "Abha" }); return [r.status, r.json && r.json.name, (await req("GET", "/employees")).json.length];
          - want: 201 | Noura | 3
          - at: ~^app\.post\(
          - say: [status, name, employees] after POST
     - hint: `push` the body into the array, then set the status and send the same object.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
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
        
        app.listen(3001);
- run: 
  - main: app.js
  - kind: node

### 3

- title: Fetch and display
- kind: Write
- intro: The server answers `/products` with an array of objects that have an `id`, a `name` and a `price`. Show them on the page.
- files: 
  0. - name: index.js
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Products</title>
           </head>
           <body>
             <table>
               <thead><tr><th>Name</th><th>Price</th></tr></thead>
               <tbody id="products"></tbody>
             </table>
             <form>
               <input type="hidden" id="product_id" name="product_id">
               <input type="text" id="description" name="description">
             </form>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Write a function `getProducts()` that fetches `/products` and returns a promise of the array.
     - checks: 
       0. - t: run
          - js: (await getProducts()).map(p => p.name)
          - want: Lamp | Chair
          - at: getProducts
          - say: the names from getProducts()
       1. - t: code
          - node: CallExpression
          - re: ^fetch\(
          - miss: fetch is not used.
          - at: getProducts
     - hint: `fetch` returns a promise of a response, and `response.json()` gives the data. `return` the whole chain, or use `async` and `await`.
  1. - text: Write a function `populateTable(products)` that adds one `tr` per product to the `tbody` with the id `products`: the name, then the price.
     - checks: 
       0. - t: run
          - js: $("#products").innerHTML = ""; populateTable([{ id: 1, name: "Pen", price: 3 }, { id: 2, name: "Bag", price: 80 }]); return $$("#products tr").map(r => [].map.call(r.cells, c => c.textContent.trim()));
          - want: 
            0. Pen | 3
            1. Bag | 80
          - at: populateTable
          - say: the rows after populateTable with Pen and Bag
     - hint: One `tr` with two `td` per product, name first. Append the row to the `tbody`.
  2. - text: When the page loads, get the products and show them, using the two functions.
     - checks: 
       0. - t: run
          - js: return __asked.length > 0 && $$('#products tr').length > 0;
          - want: true
          - say: products are fetched and shown on load
       1. - t: code
          - node: CallExpression
          - re: ^getProducts\(\)
          - miss: getProducts is never called.
     - hint: You need the array, not the promise: use `.then(...)` or `await` before you call `populateTable`.
  3. - text: When a product row is clicked, its id is stored in the hidden field `product_id`.
     - checks: 
       0. - t: run
          - js: $("#products").innerHTML = ""; $("#product_id").value = ""; populateTable([{ id: 41, name: "Pen", price: 3 }, { id: 42, name: "Bag", price: 80 }]); await wait(10); fire("#products tr:nth-child(2) td", "click"); return $("#product_id").value;
          - want: 42
          - at: ~addEventListener\(.click
          - say: product_id after clicking the row of product 42
     - hint: Add a `click` listener to the row while you build it: there you still know which product it is. Set the field's `value`.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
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
          .catch((error) => console.log("Could not load data... " + error));
- run: 
  - main: index.js
  - kind: dom
  - page: index.html
  - setup: 
        window.__asked = [];
        window.fetch = function (url) {
          window.__asked.push(String(url));
          var data = [{ id: 7, name: "Lamp", price: 120 }, { id: 8, name: "Chair", price: 300 }];
          var ok = /\/products$/.test(String(url));
          return Promise.resolve({ ok: ok, status: ok ? 200 : 404, json: function () { return Promise.resolve(ok ? data : { error: "Not found" }); } });
        };
