# SE371 | Final Exam Past Paper - Term 241

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/14-final-241-past-paper/14-final-241-past-paper.html

## Paper

SE

### SE371 · Final Exam Past Paper - Term 241
180:00

### Explorer

⌄ 14-FINAL-241-PAST-PAPER

question-1 › index.html

____

Question 1 of 4 · Write · 15 marks

### City distances

Final 241, question 1 (8 points): HTML 4, CSS 4. Show the distances between three Saudi cities as in the expected output.

The paper puts the CSS in <style> tags. Here it goes in styles.css, which the page already links.

### Steps

- Set the page title to City Distances in Saudi Arabia. The title is in the head.1 mark

- Create a table whose first row is one header cell over all four columns: Distances Between Major Cities in Saudi Arabia (in kilometers). The text goes in one th that covers four columns with colspan.1 mark

- The second row has the headings City, Riyadh, Jeddah and Dammam. The second tr has four th cells.1 mark

- Enter the data: Riyadh to Jeddah is 950, Riyadh to Dammam is 395, Jeddah to Dammam is 1343. Write - between a city and itself. Three rows of four cells. The distance is the same in both directions, so each number appears twice.3 marks

- Table: a width of 60%, a margin of 20px and a solid border 2px thick. border can take the width, the style and the colour together.3 marks

- All table cells, th and td: 20px of padding, and centred text. One rule can style th and td together: separate them with a comma.3 marks

- Odd rows have the background #ffffff and even rows #e0e0e0. The pseudo-class is :nth-child( ), with the word odd or even inside.2 marks

- Leave no errors in your code: every tag, quote and bracket is closed and spelled right. Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: City distances
- kind: Write
- intro: 
      Final 241, question 1 (8 points): HTML 4, CSS 4. Show the distances between three Saudi cities as in the expected output.
      
      The paper puts the CSS in `<style>` tags. Here it goes in `styles.css`, which the page already links.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Document</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             
           </body>
           </html>
     - locked: false
  1. - name: styles.css
     - locked: false
- steps: 
  0. - text: Set the page title to `City Distances in Saudi Arabia`.
     - checks: 
       0. - t: el
          - sel: head title
          - text: City Distances in Saudi Arabia
     - hint: The title is in the `head`.
  1. - text: Create a table whose first row is one header cell over all four columns: `Distances Between Major Cities in Saudi Arabia (in kilometers)`.
     - checks: 
       0. - t: el
          - sel: table tr:first-child th
          - attr: 
            - colspan: 4
          - text: Distances Between Major Cities in Saudi Arabia (in kilometers)
     - hint: The text goes in one `th` that covers four columns with `colspan`.
  2. - text: The second row has the headings `City`, `Riyadh`, `Jeddah` and `Dammam`.
     - checks: 
       0. - t: el
          - sel: table tr:nth-child(2) th, table tbody tr:first-child th, table thead th
          - text: ~^(city|riyadh|jeddah|dammam)$
          - n: 4
     - hint: The second `tr` has four `th` cells.
  3. - text: Enter the data: Riyadh to Jeddah is `950`, Riyadh to Dammam is `395`, Jeddah to Dammam is `1343`. Write `-` between a city and itself.
     - checks: 
       0. - t: fn
          - js: 
                var want = [['Riyadh', '-', '950', '395']], have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
                  return [].map.call(r.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim().toLowerCase(); }).join("|");
                });
                for (var i = 0; i < want.length; i++)
                  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
       1. - t: fn
          - js: 
                var want = [['Jeddah', '950', '-', '1343']], have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
                  return [].map.call(r.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim().toLowerCase(); }).join("|");
                });
                for (var i = 0; i < want.length; i++)
                  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
       2. - t: fn
          - js: 
                var want = [['Dammam', '395', '1343', '-']], have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
                  return [].map.call(r.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim().toLowerCase(); }).join("|");
                });
                for (var i = 0; i < want.length; i++)
                  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
     - hint: Three rows of four cells. The distance is the same in both directions, so each number appears twice.
  4. - text: Table: a width of 60%, a margin of 20px and a solid border 2px thick.
     - checks: 
       0. - t: css
          - sel: table
          - d: 
            - width: 60%
          - file: styles.css
       1. - t: css
          - sel: table
          - d: 
            - margin: 20px
          - file: styles.css
       2. - t: css
          - sel: table
          - d: 
            - border-width: 2px
            - border-style: solid
          - file: styles.css
     - hint: `border` can take the width, the style and the colour together.
  5. - text: All table cells, `th` and `td`: 20px of padding, and centred text.
     - checks: 
       0. - t: css
          - sel: td | table td
          - d: 
            - padding: 20px
          - file: styles.css
       1. - t: css
          - sel: th | table th
          - d: 
            - padding: 20px
          - file: styles.css
       2. - t: css
          - sel: td | table td | table | tr
          - d: 
            - text-align: center
          - file: styles.css
     - hint: One rule can style `th` and `td` together: separate them with a comma.
  6. - text: Odd rows have the background `#ffffff` and even rows `#e0e0e0`.
     - checks: 
       0. - t: css
          - sel: tr:nth-child(odd) | tr:nth-child(2n+1) | table tr:nth-child(odd) | table tr:nth-child(2n+1)
          - d: 
            - background-color: #ffffff
          - file: styles.css
       1. - t: css
          - sel: tr:nth-child(even) | tr:nth-child(2n) | table tr:nth-child(even) | table tr:nth-child(2n)
          - d: 
            - background-color: #e0e0e0
          - file: styles.css
     - hint: The pseudo-class is `:nth-child( )`, with the word `odd` or `even` inside.
  7. - text: Leave no errors in your code: every tag, quote and bracket is closed and spelled right.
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
          <title>City Distances in Saudi Arabia</title>
          <link rel="stylesheet" href="styles.css">
        </head>
        <body>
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
            <tr>
              <td>Riyadh</td>
              <td>-</td>
              <td>950</td>
              <td>395</td>
            </tr>
            <tr>
              <td>Jeddah</td>
              <td>950</td>
              <td>-</td>
              <td>1343</td>
            </tr>
            <tr>
              <td>Dammam</td>
              <td>395</td>
              <td>1343</td>
              <td>-</td>
            </tr>
          </table>
        </body>
        </html>
  - styles.css: 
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
        }
- target: true
- points: 8

### 2

- title: Password validation
- kind: Write
- intro: 
      Final 241, question 2 (8 points). Validate only the password of this registration form. The page already has the styles for `.error` and an empty `div` with the id `passwordError`.
      
      A password needs at least 8 characters, one number and one uppercase letter: `/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/`. The paper writes the code in a `<script>` tag; here it goes in `script.js`.
- files: 
  0. - name: script.js
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>User Registration</title>
             <style>
               input.error { border-color: red; background-color: #ffcccc; }
               .error-message { color: red; font-size: 0.8em; }
             </style>
           </head>
           <body>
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
             <script src="script.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: When the form is submitted, test the password with the given regular expression. (2 points)
     - checks: 
       0. - t: code
          - node: CallExpression | AssignmentExpression
          - re: ^[^{]*(addEventListener\(.submit|onsubmit=)|\.(test|match|exec)\(
          - miss: The password is not tested when the form is submitted.
          - n: 2
       1. - t: code
          - node: Literal
          - re: ^/.*\{8,\}
          - miss: The regular expression from the paper was not found.
     - hint: Listen for `submit` on the form. A regular expression has the method `test`, which takes the field's `value`.
  1. - text: If it is not valid, show `Password must be at least 8 characters, include a number, and an uppercase letter.` in the `div` with the id `passwordError`. (2 points)
     - checks: 
       0. - t: run
          - js: return ["short1A", "nodigitsHere", "nouppercase1"].map(p => { $("#passwordError").textContent = ""; $("#password").value = p; fire("#registrationForm", "submit"); return /at least 8 characters/i.test($("#passwordError").textContent); });
          - want: true | true | true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: a message for short1A, nodigitsHere and nouppercase1
     - hint: Set the `textContent` of the `div` when the test fails.
  2. - text: If it is not valid, give the password field the class `error`. (2 points)
     - checks: 
       0. - t: run
          - js: $("#password").value = "abc"; var e = fire("#registrationForm", "submit"); return $("#password").classList.contains("error");
          - want: true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: the field has the class error
     - hint: Use `classList` on the password field.
  3. - text: If the password is valid, remove the message and the class again. (1 point)
     - checks: 
       0. - t: run
          - js: $("#password").value = "abc"; var e = fire("#registrationForm", "submit"); var a = $("#passwordError").textContent.trim() !== ""; $("#password").value = "Riyadh2024"; fire("#registrationForm", "submit"); return [a, $("#passwordError").textContent.trim(), $("#password").classList.contains("error")];
          - want: true |  | false
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: [message before, message after, class after]
     - hint: This is the `else` of your test: an empty message and `classList.remove`.
  4. - text: An invalid password stops the form from being sent; a valid one does not. (1 point)
     - checks: 
       0. - t: run
          - js: $("#password").value = "abc"; var e = fire("#registrationForm", "submit"); var a = e.defaultPrevented; $("#password").value = "Riyadh2024"; return [a, fire("#registrationForm", "submit").defaultPrevented];
          - want: true | false
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: [invalid stopped, valid stopped]
     - hint: The event object has a method that stops the form. Call it only when the test fails.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - script.js: 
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
        });
- run: 
  - main: script.js
  - kind: dom
  - page: index.html
- points: 8

### 3

- title: Trips website with EJS
- kind: Write
- intro: 
      Final 241, question 3 (12 points): setup 3, template 5, routes 4. Show the trips of an array with Express and EJS. There is no database.
      
      The paper also gives marks for the setup: `npm init -y`, `npm install express ejs dotenv` and the `.env` file. That part is done for you here. `trips.ejs` starts as the HTML page of the starter code, with two sample trips.
- files: 
  0. - name: app.js
     - content: 
           const express = require("express");
           require("dotenv").config();
           
           const app = express();
           
           
           
           
           app.listen(process.env.PORT, () => {
             console.log(`Server started at http://localhost:${process.env.PORT}`);
           });
     - locked: false
  1. - name: views/trips.ejs
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Trips</title>
             <link rel="stylesheet" href="/css/styles.css">
           </head>
           <body>
             <header>
               <h1>Trips from Riyadh</h1>
             </header>
             <main>
               <h2>Available trips:</h2>
               <section class="trips_grid">
                 <article>
                   <h3>Trip1 Name</h3>
                   <p>Trip1 Description</p>
                   <img src="" alt="">
                   <button>Book this trip</button>
                 </article>
                 <article>
                   <h3>Trip2 Name</h3>
                   <p>Trip2 Description</p>
                   <img src="" alt="">
                   <button>Book this trip</button>
                 </article>
               </section>
             </main>
             <footer>
               <p>@copyright 2025 All rights reserved to Tripatrix.sa</p>
             </footer>
           </body>
           </html>
     - locked: false
  2. - name: data/data.js
     - content: 
           const TRIPS = [
             { id: "1", name: "Egypt Tour", description: "Ancient pyramids, Nile cruises, and cultural treasures", image: "egypt_tour.jpg" },
             { id: "2", name: "Tanzania Safari", description: "Encounter lions, elephants and more", image: "tanzania_safari.jpg" },
             { id: "4", name: "Discover Morocco", description: "Journey from Tangier shores to Chefchaouen blue medina", image: "morocco_tour.jpg" }
           ];
           
           module.exports = TRIPS;
     - locked: true
  3. - name: .env
     - content: PORT=3000
     - locked: true
- steps: 
  0. - text: `app.js`: use `ejs` as the view engine and serve the files of the folder `public`.
     - checks: 
       0. - t: run
          - js: __app.settings["view engine"]
          - want: ejs
          - at: ~^app\.set\(
          - say: the view engine
       1. - t: code
          - node: CallExpression
          - re: ^app\.use\((.[^,]*,)?express\.static\(.*public
          - miss: The folder public is not served yet.
     - hint: `app.set` takes the name of the setting, `view engine`, and its value. For the folder, use `app.use` with express's `static`.
  1. - text: `app.js`: import the array and make `GET /` render the template `trips` with it, under the name `trips`.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/"); return [r.view, r.data && r.data.trips && r.data.trips.map(t => t.name)];
          - want: 
            0. trips
            1. Egypt Tour | Tanzania Safari | Discover Morocco
          - at: ~^app\.get\(
          - say: [view, trips] for GET /
     - hint: `require` the file in the `data` folder. `response.render` takes the template's name, then an object with the data.
  2. - text: `app.js`: any other address renders the template `404` with status 404.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/nothing"); return [r.status, r.view];
          - want: 404 | 404
          - at: ~^app\.use\((\(|\w+=>|function)
          - say: [status, view] for GET /nothing
     - hint: Use `app.use` without a path, after the other routes. Set the status before you render.
  3. - text: `trips.ejs`: replace the two sample trips with a loop that writes one `article` per trip.
     - checks: 
       0. - t: el
          - sel: section article
          - n: 3
          - max: 3
          - file: views/trips.ejs
       1. - t: raw
          - re: <%[^=\-][\s\S]*\btrips\b
          - miss: There is no loop over trips in the template yet.
          - file: views/trips.ejs
     - hint: Keep one article and delete the other. Open the loop above it with ` `.
  4. - text: `trips.ejs`: each article has the name in the `h3`, the description in the `p` and the button `Book this trip`.
     - checks: 
       0. - t: el
          - sel: article h3
          - text: ~^(egypt tour|tanzania safari|discover morocco)$
          - n: 3
          - file: views/trips.ejs
       1. - t: el
          - sel: article p
          - text: ~(nile cruises|elephants|tangier)
          - n: 3
          - file: views/trips.ejs
       2. - t: el
          - sel: article button
          - text: Book this trip
          - n: 3
          - file: views/trips.ejs
     - hint: Print each value with `<%=`, from the variable of your loop.
  5. - text: `trips.ejs`: each article shows its picture from the folder `/img`, with the name of the trip as the alternative text.
     - checks: 
       0. - t: el
          - sel: article img
          - attr: 
            - src: ~^/img/\w+\.jpg$
            - alt: ~^(egypt tour|tanzania safari|discover morocco)$
          - n: 3
          - file: views/trips.ejs
     - hint: You can print a value inside an attribute. In `src`, write the folder first, then print `image`.
  6. - text: Leave no errors: the code runs, the template renders, and every tag is closed.
     - checks: 
       0. - t: clean
     - hint: Look in the Problems and Output tabs. In EJS, every ` ` needs a matching ` ` later.
- solution: 
  - app.js: 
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
        });
  - views/trips.ejs: 
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Trips</title>
          <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
          <header>
            <h1>Trips from Riyadh</h1>
          </header>
          <main>
            <h2>Available trips:</h2>
            <section class="trips_grid">
              <% trips.forEach((trip) => { %>
                <article>
                  <h3><%= trip.name %></h3>
                  <p><%= trip.description %></p>
                  <img src="/img/<%= trip.image %>" alt="<%= trip.name %>">
                  <button>Book this trip</button>
                </article>
              <% }) %>
            </section>
          </main>
          <footer>
            <p>@copyright 2025 All rights reserved to Tripatrix.sa</p>
          </footer>
        </body>
        </html>
- run: 
  - main: app.js
  - kind: node
  - env: 
    - PORT: 3000
- ejsData: 
  - trips: 
    0. - id: 1
       - name: Egypt Tour
       - description: Ancient pyramids, Nile cruises, and cultural treasures
       - image: egypt_tour.jpg
    1. - id: 2
       - name: Tanzania Safari
       - description: Encounter lions, elephants and more
       - image: tanzania_safari.jpg
    2. - id: 4
       - name: Discover Morocco
       - description: Journey from Tangier shores to Chefchaouen blue medina
       - image: morocco_tour.jpg
- points: 12

### 4

- title: Add and update trips in MySQL
- kind: Write
- intro: 
      Final 241, question 4 (12 points): model 4, adding 4, updating 4. The page `manage_trips.ejs` has two forms and shows `message` and `error` at the top.
      
      The paper also gives marks for the setup: `npm init -y`, `npm install express ejs dotenv body-parser sequelize mysql2` and the `.env` file. That part is done for you here. HTML forms can only send GET or POST, so the update is also a POST.
- files: 
  0. - name: model/trip.js
     - content: 
           const db = require("../config/database");
           const { DataTypes } = require("sequelize");
           
           const Trip = db.sequelize.define("Trip", {
             
           });
           
           db.sequelize.sync({ alter: true });
           
           module.exports = { Trip };
     - locked: false
  1. - name: app.js
     - content: 
           const express = require("express");
           const bodyParser = require("body-parser");
           require("dotenv").config();
           const db = require("./config/database");
           // Import the model
           
           const app = express();
           app.use(express.static("public"));
           app.use(bodyParser.urlencoded({ extended: false }));
           app.use(bodyParser.json());
           app.set("view engine", "ejs");
           
           app.get("/manage_trips/", (request, response) => {
           
           });
           
           // Add a trip then re-render the page
           app.post("/api/trips/v1", (request, response) => {
           
           });
           
           // Search for a trip by name then update it
           app.post("/api/trips/v1/update", (request, response) => {
           
           });
           
           app.use((request, response) => {
             response.status(404).render("404");
           });
           
           app.listen(process.env.PORT, async () => {
             await db.connectToDB();
             console.log(`Server is listening at http://localhost:${process.env.PORT}`);
           });
     - locked: false
  2. - name: views/manage_trips.ejs
     - content: 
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
     - locked: true
  3. - name: config/database.js
     - content: 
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
     - locked: true
- steps: 
  0. - text: `trip.js`: define the columns `name`, `description` and `image` as text. Do not create an id; Sequelize manages it.
     - checks: 
       0. - t: run
          - js: return ["name", "description", "image"].map(k => /^(STRING|TEXT)$/.test(typeOf("Trip", k)));
          - want: true | true | true
          - at: ~\.define\(
          - say: name, description and image are text columns
          - file: model/trip.js
       1. - t: run
          - js: return !!__models.Trip.attrs.name && !__models.Trip.attrs.id;
          - want: true
          - at: ~\.define\(
          - say: there are columns and none of them is id
          - file: model/trip.js
     - hint: Each column is a key with an object that has a `type`. The types come from `DataTypes`.
  1. - text: `app.js`: import the model `Trip`.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: ^require\([\"'`]\./model/trip(\.js)?[\"'`]\)$
          - miss: app.js does not import ./model/trip yet.
          - file: app.js
     - hint: The file exports an object, so take `Trip` out of it with curly brackets.
  2. - text: `GET /manage_trips/` renders `manage_trips`. The template needs a `message` and an `error`, both empty here.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/manage_trips/"); return [r.view, r.data && r.data.message, r.data && r.data.error];
          - want: manage_trips |  | 
          - at: ~^app\.get\(
          - say: [view, message, error] for GET /manage_trips/
          - file: app.js
     - hint: The second argument of `render` is an object with both keys, each one an empty text.
  3. - text: `POST /api/trips/v1` saves the trip sent by the form.
     - checks: 
       0. - t: run
          - js: __models.Trip.rows = []; await req("POST", "/api/trips/v1", { name: "Oman Tour", description: "Desert", image: "oman.jpg" }, "form"); return __models.Trip.rows.map(t => [t.name, t.description, t.image]);
          - want: 
            0. Oman Tour | Desert | oman.jpg
          - at: ~^app\.post\(./api/trips/v1/?.,
          - say: the saved trips after POST
          - file: app.js
     - hint: The values are in `request.body`. Then `build` and `save`, or `create`, with `await` in an `async` function.
  4. - text: It then renders `manage_trips` again with a success `message` and an empty `error`.
     - checks: 
       0. - t: run
          - js: __models.Trip.rows = []; var r = await req("POST", "/api/trips/v1", { name: "Oman Tour", description: "Desert", image: "oman.jpg" }, "form"); return [r.view, !!(r.data && r.data.message), !!(r.data && r.data.error)];
          - want: manage_trips | true | false
          - at: ~^app\.post\(./api/trips/v1/?.,
          - say: [view, has a message, has an error] after adding
          - file: app.js
     - hint: Render after the saving has finished, with a text in `message` only.
  5. - text: `POST /api/trips/v1/update` finds the trip by its `name` and saves its new `description` and `image`.
     - checks: 
       0. - t: run
          - js: __models.Trip.rows = []; await __models.Trip.bulkCreate([{ name: "Egypt Tour", description: "a", image: "a.jpg" }, { name: "Oman Tour", description: "b", image: "b.jpg" }]);await req("POST", "/api/trips/v1/update", { name: "Oman Tour", description: "Desert", image: "oman.jpg" }, "form"); return __models.Trip.rows.map(t => [t.name, t.description, t.image]);
          - want: 
            0. Egypt Tour | a | a.jpg
            1. Oman Tour | Desert | oman.jpg
          - at: ~^app\.post\(./api/trips/v1/update
          - say: the trips after updating Oman Tour
          - file: app.js
       1. - t: code
          - node: AwaitExpression | CallExpression
          - re: \.(save|update)\(
          - miss: The changed trip is never saved.
          - at: ~^app\.post\(./api/trips/v1/update
          - file: app.js
     - hint: `findOne` with a `where` on the name. Change the two properties, then save the trip.
  6. - text: It then renders `manage_trips` with a success `message`. If no trip has that name, it renders it with an `error` instead.
     - checks: 
       0. - t: run
          - js: __models.Trip.rows = []; await __models.Trip.create({ name: "Oman Tour", description: "b", image: "b.jpg" }); var out = []; for (const n of ["Oman Tour", "Mars Tour"]) { var r = await req("POST", "/api/trips/v1/update", { name: n, description: "c", image: "c.jpg" }, "form"); out.push([r.view, !!(r.data && r.data.message), !!(r.data && r.data.error)]); } return out;
          - want: 
            0. manage_trips | true | false
            1. manage_trips | false | true
          - at: ~^app\.post\(./api/trips/v1/update
          - say: [view, has a message, has an error] for a known and an unknown name
          - file: app.js
     - hint: `findOne` gives `null` when nothing matches. Check for that before you change anything.
  7. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - model/trip.js: 
        const db = require("../config/database");
        const { DataTypes } = require("sequelize");
        
        const Trip = db.sequelize.define("Trip", {
          name: {
            type: DataTypes.STRING,
            allowNull: false
          },
          description: {
            type: DataTypes.STRING
          },
          image: {
            type: DataTypes.STRING
          }
        });
        
        db.sequelize.sync({ alter: true });
        
        module.exports = { Trip };
  - app.js: 
        const express = require("express");
        const bodyParser = require("body-parser");
        require("dotenv").config();
        const db = require("./config/database");
        const { Trip } = require("./model/trip");
        
        const app = express();
        app.use(express.static("public"));
        app.use(bodyParser.urlencoded({ extended: false }));
        app.use(bodyParser.json());
        app.set("view engine", "ejs");
        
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
        
        app.use((request, response) => {
          response.status(404).render("404");
        });
        
        app.listen(process.env.PORT, async () => {
          await db.connectToDB();
          console.log(`Server is listening at http://localhost:${process.env.PORT}`);
        });
- run: 
  - main: app.js
  - kind: node
  - env: 
    - PORT: 3000
- points: 12
