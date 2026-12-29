# SE371 | Final Exam Past Paper - Term 242

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/15-final-242-past-paper/15-final-242-past-paper.html

## Paper

SE

### SE371 · Final Exam Past Paper - Term 242
180:00

### Explorer

⌄ 15-FINAL-242-PAST-PAPER

question-1 › index.html

1

2

3

4

5

6

7

8

9

10

11

<!DOCTYPE html>

<html lang="en">

<head>

 <meta charset="UTF-8">

 <meta name="viewport" content="width=device-width, initial-scale=1.0">

 <title>Document</title>

 <link rel="stylesheet" href="style.css">

</head>

<body>

</body>

____

Question 1 of 4 · Write · 25 marks

### Departure flights

Final 242, question 1 (10 points): HTML 5, CSS 5. Show the departure flights from Riyadh as in the expected output. Work in index.html and style.css.

### Steps

- Set the page title to Riyadh Airport Flights Schedule. The title is in the head.1 mark

- Create a table whose first row shows one single heading, Departure Flights, over all four columns. One th that covers four columns with colspan.1 mark

- The second row shows the headings Flight No, Date, Departure Time and Check In. The second tr has four th cells.1 mark

- Enter the four flights: SA-482, 11 May 2025, 11:30 PM, Departed; SA-291, 11 May 2025, 11:45 PM, Boarding; AT-493, 12 May 2025, 01:05 AM, Check-In; PY-392, 12 May 2025, 02:00 AM, Cancelled. Four rows of four td cells. Copy the texts exactly as they are in the step.4 marks

- Give the last cell of Boarding and Check-In the class green, and the last cell of Departed and Cancelled the class red. The attribute is class, on the last td of each row.2 marks

- Table: a width of 60%, a margin of 20px, a solid collapsed border 2px thick, centred text and the font Georgia. Six declarations in one table rule. Joining the borders is border-collapse.6 marks

- All table cells have 10px of padding. The header cells have the background #47c0bb and the text colour #ffffff. One rule for th and td together, then one more only for th.4 marks

- Even rows have the background #f4faf9. The pseudo-class is :nth-child( ) on tr.1 mark

- The classes green and red have bold text and a pointer cursor. A class selector starts with a dot. The hand is a value of cursor.2 marks

- With the mouse over them, green cells get a green background and red cells a red one, both with the text colour #ffffff. Write the class, then :hover, with no space between them.2 marks

- Leave no errors in your code: every tag, quote and bracket is closed and spelled right. Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Departure flights
- kind: Write
- intro: Final 242, question 1 (10 points): HTML 5, CSS 5. Show the departure flights from Riyadh as in the expected output. Work in `index.html` and `style.css`.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Document</title>
             <link rel="stylesheet" href="style.css">
           </head>
           <body>
             
           </body>
           </html>
     - locked: false
  1. - name: style.css
     - locked: false
- steps: 
  0. - text: Set the page title to `Riyadh Airport Flights Schedule`.
     - checks: 
       0. - t: el
          - sel: head title
          - text: Riyadh Airport Flights Schedule
     - hint: The title is in the `head`.
  1. - text: Create a table whose first row shows one single heading, `Departure Flights`, over all four columns.
     - checks: 
       0. - t: el
          - sel: table tr:first-child th
          - attr: 
            - colspan: 4
          - text: Departure Flights
     - hint: One `th` that covers four columns with `colspan`.
  2. - text: The second row shows the headings `Flight No`, `Date`, `Departure Time` and `Check In`.
     - checks: 
       0. - t: el
          - sel: table th
          - text: ~^(flight no|date|departure time|check in)$
          - n: 4
     - hint: The second `tr` has four `th` cells.
  3. - text: Enter the four flights: `SA-482`, `11 May 2025`, `11:30 PM`, `Departed`; `SA-291`, `11 May 2025`, `11:45 PM`, `Boarding`; `AT-493`, `12 May 2025`, `01:05 AM`, `Check-In`; `PY-392`, `12 May 2025`, `02:00 AM`, `Cancelled`.
     - checks: 
       0. - t: fn
          - js: 
                var want = [['SA-482', '11 May 2025', '11:30 PM', 'Departed']], have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
                  return [].map.call(r.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim().toLowerCase(); }).join("|");
                });
                for (var i = 0; i < want.length; i++)
                  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
       1. - t: fn
          - js: 
                var want = [['SA-291', '11 May 2025', '11:45 PM', 'Boarding']], have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
                  return [].map.call(r.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim().toLowerCase(); }).join("|");
                });
                for (var i = 0; i < want.length; i++)
                  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
       2. - t: fn
          - js: 
                var want = [['AT-493', '12 May 2025', '01:05 AM', 'Check-In']], have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
                  return [].map.call(r.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim().toLowerCase(); }).join("|");
                });
                for (var i = 0; i < want.length; i++)
                  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
       3. - t: fn
          - js: 
                var want = [['PY-392', '12 May 2025', '02:00 AM', 'Cancelled']], have = [].map.call(doc.querySelectorAll("table tr"), function (r) {
                  return [].map.call(r.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim().toLowerCase(); }).join("|");
                });
                for (var i = 0; i < want.length; i++)
                  if (have.indexOf(want[i].join("|").toLowerCase()) < 0) return { msg: "No row reads: " + want[i].join(", ") + "." };
     - hint: Four rows of four `td` cells. Copy the texts exactly as they are in the step.
  4. - text: Give the last cell of `Boarding` and `Check-In` the class `green`, and the last cell of `Departed` and `Cancelled` the class `red`.
     - checks: 
       0. - t: el
          - sel: td.green
          - text: ~^(boarding|check-in)$
          - n: 2
          - max: 2
       1. - t: el
          - sel: td.red
          - text: ~^(departed|cancelled)$
          - n: 2
          - max: 2
     - hint: The attribute is `class`, on the last `td` of each row.
  5. - text: Table: a width of 60%, a margin of 20px, a solid collapsed border 2px thick, centred text and the font `Georgia`.
     - checks: 
       0. - t: css
          - sel: table
          - d: 
            - width: 60%
          - file: style.css
       1. - t: css
          - sel: table
          - d: 
            - margin: 20px
          - file: style.css
       2. - t: css
          - sel: table
          - d: 
            - border-width: 2px
            - border-style: solid
          - file: style.css
       3. - t: css
          - sel: table
          - d: 
            - border-collapse: collapse
          - file: style.css
       4. - t: css
          - sel: table
          - d: 
            - text-align: center
          - file: style.css
       5. - t: css
          - sel: table
          - d: 
            - font-family: ~georgia
          - file: style.css
     - hint: Six declarations in one `table` rule. Joining the borders is `border-collapse`.
  6. - text: All table cells have 10px of padding. The header cells have the background `#47c0bb` and the text colour `#ffffff`.
     - checks: 
       0. - t: css
          - sel: td | table td
          - d: 
            - padding: 10px
          - file: style.css
       1. - t: css
          - sel: th | table th
          - d: 
            - padding: 10px
          - file: style.css
       2. - t: css
          - sel: th | table th
          - d: 
            - background-color: #47c0bb
          - file: style.css
       3. - t: css
          - sel: th | table th
          - d: 
            - color: #ffffff
          - file: style.css
     - hint: One rule for `th` and `td` together, then one more only for `th`.
  7. - text: Even rows have the background `#f4faf9`.
     - checks: 
       0. - t: css
          - sel: tr:nth-child(even) | tr:nth-child(2n) | table tr:nth-child(even) | tbody tr:nth-child(even)
          - d: 
            - background-color: #f4faf9
          - file: style.css
     - hint: The pseudo-class is `:nth-child( )` on `tr`.
  8. - text: The classes `green` and `red` have bold text and a pointer cursor.
     - checks: 
       0. - t: css
          - sel: .green | td.green
          - d: 
            - font-weight: bold | 700
            - cursor: pointer
          - file: style.css
       1. - t: css
          - sel: .red | td.red
          - d: 
            - font-weight: bold | 700
            - cursor: pointer
          - file: style.css
     - hint: A class selector starts with a dot. The hand is a value of `cursor`.
  9. - text: With the mouse over them, `green` cells get a green background and `red` cells a red one, both with the text colour `#ffffff`.
     - checks: 
       0. - t: css
          - sel: .green:hover | td.green:hover
          - d: 
            - background-color: green
            - color: #ffffff
          - file: style.css
       1. - t: css
          - sel: .red:hover | td.red:hover
          - d: 
            - background-color: red
            - color: #ffffff
          - file: style.css
     - hint: Write the class, then `:hover`, with no space between them.
  10. - text: Leave no errors in your code: every tag, quote and bracket is closed and spelled right.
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
          <title>Riyadh Airport Flights Schedule</title>
          <link rel="stylesheet" href="style.css">
        </head>
        <body>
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
            <tr>
              <td>SA-482</td>
              <td>11 May 2025</td>
              <td>11:30 PM</td>
              <td class="red">Departed</td>
            </tr>
            <tr>
              <td>SA-291</td>
              <td>11 May 2025</td>
              <td>11:45 PM</td>
              <td class="green">Boarding</td>
            </tr>
            <tr>
              <td>AT-493</td>
              <td>12 May 2025</td>
              <td>01:05 AM</td>
              <td class="green">Check-In</td>
            </tr>
            <tr>
              <td>PY-392</td>
              <td>12 May 2025</td>
              <td>02:00 AM</td>
              <td class="red">Cancelled</td>
            </tr>
          </table>
        </body>
        </html>
  - style.css: 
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
        }
- target: true
- points: 10

### 2

- title: Search flights
- kind: Write
- intro: 
      Final 242, question 2 (10 points): loading 5, search and validation 5. Load the flights of `data.js` into the table and make the search work. Write your code in `q2.js`.
      
      The starting code was not kept with the paper, so the ids and the function name below are ours.
- files: 
  0. - name: q2.js
     - locked: false
  1. - name: data.js
     - content: 
           const flights = [
             { number: "BA303", departure: "Manama", destination: "London", price: 1650 },
             { number: "SV505", departure: "Jeddah", destination: "London", price: 270 },
             { number: "SV101", departure: "Riyadh", destination: "Jeddah", price: 250 },
             { number: "LH404", departure: "Frankfurt", destination: "London", price: 1500 },
             { number: "TK404", departure: "Istanbul", destination: "Paris", price: 500 },
             { number: "EK202", departure: "Dubai", destination: "London", price: 1800 }
           ];
     - locked: true
  2. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Search Flights</title>
           </head>
           <body>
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
             <script src="q2.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Write a function `loadFlights(list)` that empties the `tbody` with the id `flights_body`, then adds one row per flight: number, departure, destination and price.
     - checks: 
       0. - t: run
          - js: var one = (n) => ({ number: n, departure: "Abha", destination: "Taif", price: 90 }); loadFlights([one("X1"), one("X2")]); var a = $$("#flights_body tr").map(r => [].map.call(r.cells, c => c.textContent.trim())); loadFlights([one("X3")]); return [a, $$("#flights_body tr").map(r => r.cells[0].textContent.trim())];
          - want: 
            0. 0. X1 | Abha | Taif | 90
               1. X2 | Abha | Taif | 90
            1. X3
          - at: loadFlights
          - say: the rows for two flights, then the numbers for one
     - hint: Empty the `tbody` first, then create a `tr` with four `td` for each flight.
  1. - text: When the window loads, show all the flights of `data.js`.
     - checks: 
       0. - t: run
          - js: return window.__shown;
          - want: 6
          - at: ~(addEventListener\(.load|onload)
          - say: the number of rows after the window loads
     - hint: Listen for `load` on `window`, and call your function with the whole array.
  2. - text: Submitting the search form never reloads the page.
     - checks: 
       0. - t: run
          - js: __alerts.length = 0; $("#departure").value = "Riyadh"; var e = fire("#search_form", "submit"); return e.defaultPrevented;
          - want: true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: the default action is stopped
     - hint: The event object has a method that stops the form. Call it first.
  3. - text: The search shows only the flights from the typed departure city. It is not case-sensitive.
     - checks: 
       0. - t: run
          - js: __alerts.length = 0; $("#departure").value = "Riyadh"; var e = fire("#search_form", "submit"); var a = $$("#flights_body tr").map(r => r.cells[0].textContent.trim()); __alerts.length = 0; $("#departure").value = "jEDDAH"; fire("#search_form", "submit"); return [a, $$("#flights_body tr").map(r => r.cells[0].textContent.trim())];
          - want: 
            0. SV101
            1. SV505
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: the flights for Riyadh, then for jEDDAH
     - hint: Turn both sides to lower case before you compare them. `filter` gives a new array for your function.
  4. - text: If the user types no city, show the alert `Please enter a city`.
     - checks: 
       0. - t: run
          - js: __alerts.length = 0; $("#departure").value = ""; var e = fire("#search_form", "submit"); return __alerts.length === 1 && /enter a city/i.test(__alerts[0]);
          - want: true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: one alert that asks for a city
     - hint: Check for an empty text before you search, and leave the function with `return` after the alert.
  5. - text: If no flight matches, show the alert `Flight not found for given Departure`.
     - checks: 
       0. - t: run
          - js: __alerts.length = 0; $("#departure").value = "Tokyo"; var e = fire("#search_form", "submit"); return __alerts.length === 1 && /not found/i.test(__alerts[0]);
          - want: true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: one alert that says the flight was not found
     - hint: Look at the `length` of the filtered array.
  6. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - q2.js: 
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
        });
- run: 
  - main: q2.js
  - kind: dom
  - page: index.html
  - setup: 
        window.flights = [
          { number: "BA303", departure: "Manama", destination: "London", price: 1650 },
          { number: "SV505", departure: "Jeddah", destination: "London", price: 270 },
          { number: "SV101", departure: "Riyadh", destination: "Jeddah", price: 250 },
          { number: "LH404", departure: "Frankfurt", destination: "London", price: 1500 },
          { number: "TK404", departure: "Istanbul", destination: "Paris", price: 500 },
          { number: "EK202", departure: "Dubai", destination: "London", price: 1800 }
        ];; window.addEventListener("load", () => setTimeout(() => { window.__shown = $$("#flights_body tr").length; }, 5));
- points: 10

### 3

- title: Coding books with EJS partials
- kind: Write
- intro: 
      Final 242, question 3 (10 points): setup 2, partials 3, table 2.5, route 2.5. Turn this HTML page into EJS templates and show the books of the array.
      
      The paper also gives marks for the setup: `npm init -y`, `npm install express ejs dotenv` and the `.env` file. That part is done for you here.
- files: 
  0. - name: app.js
     - content: 
           const express = require("express");
           require("dotenv").config();
           
           const app = express();
           app.use(express.static("public"));
           
           
           
           
           app.listen(process.env.PORT, () => {
             console.log(`Server started at http://localhost:${process.env.PORT}`);
           });
     - locked: false
  1. - name: views/index.ejs
     - content: 
           <!DOCTYPE html>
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
           </html>
     - locked: false
  2. - name: views/partials/head.ejs
     - locked: false
  3. - name: views/partials/header.ejs
     - locked: false
  4. - name: views/partials/footer.ejs
     - locked: false
  5. - name: data/data.js
     - content: 
           const BOOKS = [
             { id: 1, title: "The Clean Coder", author: "Robert Martin", language: "Generic" },
             { id: 2, title: "Python Programming", author: "John M. Zelle", language: "Python" },
             { id: 3, title: "The Road to React", author: "Robin Wieruch", language: "React, Javascript" }
           ];
           
           module.exports = BOOKS;
     - locked: true
  6. - name: .env
     - content: PORT=3000
     - locked: true
- steps: 
  0. - text: Move the whole `head` of the page to `partials/head.ejs`.
     - checks: 
       0. - t: el
          - sel: head title
          - text: Coding Books
          - file: views/partials/head.ejs
       1. - t: el
          - sel: head link
          - attr: 
            - href: /css/main-styles.css
          - file: views/partials/head.ejs
     - hint: Cut the whole `head` tag, with everything in it, and paste it in the other file.
  1. - text: Move the `header` to `partials/header.ejs` and the `footer` to `partials/footer.ejs`.
     - checks: 
       0. - t: el
          - sel: header h1
          - text: Coding Books
          - file: views/partials/header.ejs
       1. - t: el
          - sel: footer p
          - text: ~copyright
          - file: views/partials/footer.ejs
     - hint: Each partial holds one tag and what is inside it, nothing else.
  2. - text: Include the three partials in `index.ejs`, in place of what you moved.
     - checks: 
       0. - t: raw
          - re: <%-\s*include\(\s*[\"'`](\./)?partials/head(\.ejs)?[\"'`]
          - miss: This page does not include partials/head.
          - file: views/index.ejs
       1. - t: raw
          - re: <%-\s*include\(\s*[\"'`](\./)?partials/header(\.ejs)?[\"'`]
          - miss: This page does not include partials/header.
          - file: views/index.ejs
       2. - t: raw
          - re: <%-\s*include\(\s*[\"'`](\./)?partials/footer(\.ejs)?[\"'`]
          - miss: This page does not include partials/footer.
          - file: views/index.ejs
     - hint: Including uses `<%-`, with a dash. The path starts at the `views` folder.
  3. - text: `index.ejs`: under the level 2 heading, add a table with the headings `Title`, `Author` and `Programming Language`.
     - checks: 
       0. - t: el
          - sel: table th
          - text: ~^(title|author|programming language)$
          - n: 3
          - file: views/index.ejs
     - hint: The headings are `th` cells in a `tr` inside `thead`.
  4. - text: `index.ejs`: loop over `books` and write one row per book with its `title`, `author` and `language`.
     - checks: 
       0. - t: el
          - sel: table td
          - text: ~^(the clean coder|python programming|the road to react)$
          - n: 3
          - file: views/index.ejs
       1. - t: el
          - sel: table td
          - text: ~^(robert martin|john m\. zelle|robin wieruch)$
          - n: 3
          - file: views/index.ejs
       2. - t: el
          - sel: table td
          - text: ~^(generic|python|react, javascript)$
          - n: 3
          - file: views/index.ejs
     - hint: Loop over `books` inside the `tbody`, and write the whole `tr` inside the loop.
  5. - text: Add the id dataset property to each of those rows: `data-id` holds the `id` of the book.
     - checks: 
       0. - t: el
          - sel: table tr[data-id]
          - attr: 
            - data-id: ~^[123]$
          - n: 3
          - file: views/index.ejs
     - hint: It is an attribute of the `tr`. Print the value between its quotes.
  6. - text: `app.js`: use `ejs` as the view engine, and make the default route `/` render `index` with the array, under the name `books`.
     - checks: 
       0. - t: run
          - js: __app.settings["view engine"]
          - want: ejs
          - at: ~^app\.set\(
          - say: the view engine
       1. - t: run
          - js: var r = await req("GET", "/"); return [r.view, r.data && r.data.books && r.data.books.length];
          - want: index | 3
          - at: ~^app\.get\(
          - say: [view, number of books] for GET /
     - hint: `app.set` takes the name of the setting, `view engine`, and its value. `require` the array, then pass it to `render` in an object.
  7. - text: Leave no errors: the code runs, the template renders, and every tag is closed.
     - checks: 
       0. - t: clean
     - hint: Look in the Problems and Output tabs. In EJS, every ` ` needs a matching ` ` later.
- solution: 
  - app.js: 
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
        });
  - views/index.ejs: 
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
        </html>
  - views/partials/head.ejs: 
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>Coding Books</title>
          <link rel="stylesheet" href="/css/main-styles.css">
        </head>
  - views/partials/header.ejs: 
        <header>
          <h1>Coding Books</h1>
        </header>
  - views/partials/footer.ejs: 
        <footer>
          <p>Copyright 2025</p>
        </footer>
- run: 
  - main: app.js
  - kind: node
  - env: 
    - PORT: 3000
- ejsData: 
  - books: 
    0. - id: 1
       - title: The Clean Coder
       - author: Robert Martin
       - language: Generic
    1. - id: 2
       - title: Python Programming
       - author: John M. Zelle
       - language: Python
    2. - id: 3
       - title: The Road to React
       - author: Robin Wieruch
       - language: React, Javascript
- points: 10

### 4

- title: Insert and search books in MySQL
- kind: Write
- intro: 
      Final 242, question 4 (10 points): database 2, model 2, insertion 2, search 4. The page `page/index.html` has a form that inserts a book and a form that searches by category and count.
      
      The paper also gives marks for the setup: `npm init -y`, `npm install express dotenv sequelize mysql2` and the `.env` file. That part is done for you here. The connection in `config/database.js` is ready too.
- files: 
  0. - name: model/model.js
     - content: 
           const db = require("../config/database");
           const { DataTypes } = require("sequelize");
           
           const Book = db.sequelize.define("Book", {
             
           });
           
           db.sequelize.sync({ alter: true });
           
           module.exports = { Book };
     - locked: false
  1. - name: app.js
     - content: 
           const express = require("express");
           require("dotenv").config();
           const db = require("./config/database");
           // Import the model
           
           const app = express();
           app.use(express.static("public"));
           app.use(express.urlencoded({ extended: false }));
           
           app.get("/", (request, response) => {
             response.sendFile("./page/index.html", { root: __dirname });
           });
           
           
           
           
           app.listen(process.env.PORT, async () => {
             await db.connectToDB();
             console.log(`Server is listening at http://localhost:${process.env.PORT}`);
           });
     - locked: false
  2. - name: page/index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>PSU Library</title>
           </head>
           <body>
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
             </form>
           </body>
           </html>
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
  0. - text: `model.js`: create the data model of `Book` with the attributes `title`, `author` and `category` (strings) and `count` (an integer).
     - checks: 
       0. - t: run
          - js: return ["title", "author", "category", "count"].map(k => typeOf("Book", k));
          - want: STRING | STRING | STRING | INTEGER
          - at: ~\.define\(
          - say: the types of title, author, category and count
          - file: model/model.js
     - hint: Each attribute is a key with an object that has a `type`. A whole number is `INTEGER`.
  1. - text: `app.js`: import the model `Book`, and `Op` from `sequelize`.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: ^require\([\"'`]\./model/model(\.js)?[\"'`]\)$
          - miss: app.js does not import ./model/model yet.
          - file: app.js
       1. - t: code
          - node: VariableDeclarator
          - re: Op.*require\(.sequelize.\)|^Op=\w+\.Op$
          - miss: Op is not imported yet.
          - file: app.js
     - hint: Both `require` calls give an object. Take the name you need out of it with curly brackets.
  2. - text: `POST /api/books/v1/insert` saves the book sent by the form.
     - checks: 
       0. - t: run
          - js: __models.Book.rows = []; for (const b of [{ title: "Clean Code", author: "Robert C. Martin", count: 10, category: "Software Development" }, { title: "Code Complete", author: "Steve McConnell", count: 5, category: "Software Construction" }]) await req("POST", "/api/books/v1/insert", b, "form"); return __models.Book.rows.map(b => [b.title, b.author, Number(b.count), b.category]);
          - want: 
            0. Clean Code | Robert C. Martin | 10 | Software Development
            1. Code Complete | Steve McConnell | 5 | Software Construction
          - at: ~^app\.post\(
          - say: the books in the database after two insertions
          - file: app.js
     - hint: The values are in `request.body`. Then `build` and `save`, or `create`, with `await`.
  3. - text: After saving, it shows the confirmation `Successful Insertion`.
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/api/books/v1/insert", { title: "Core Java", author: "Gary", count: 5, category: "Programming" }, "form"); return /successful insertion/i.test(r.text === undefined ? JSON.stringify(r.json) : r.text);
          - want: true
          - at: ~^app\.post\(
          - say: the answer says Successful Insertion
          - file: app.js
     - hint: `response.send` can send a short piece of HTML. Send it after the saving has finished.
  4. - text: `GET /api/books/v1/search` reads `category_search` and `count_search` from the address, and answers with `Total books` and the number of books in that category with a count below that number.
     - checks: 
       0. - t: run
          - js: __models.Book.rows = []; for (const b of [{ title: "Clean Code", author: "Robert C. Martin", count: 10, category: "Software Development" }, { title: "Code Complete", author: "Steve McConnell", count: 5, category: "Software Construction" }]) await req("POST", "/api/books/v1/insert", b, "form"); var ask = async (c, n) => { var r = await req("GET", "/api/books/v1/search?category_search=" + encodeURIComponent(c) + "&count_search=" + n); return String(r.text === undefined ? JSON.stringify(r.json) : r.text).replace(/ ]*>/g, " "); }; var a = await ask("Software Development", 15); return [/total books/i.test(a), (a.match(/\d+/) || [])[0]];
          - want: true | 1
          - at: ~^app\.get\(./api/books/v1/search
          - say: [says Total books, number] for Software Development and 15
          - file: app.js
       1. - t: run
          - js: __models.Book.rows = []; for (const b of [{ title: "Clean Code", author: "Robert C. Martin", count: 10, category: "Software Development" }, { title: "Code Complete", author: "Steve McConnell", count: 5, category: "Software Construction" }]) await req("POST", "/api/books/v1/insert", b, "form"); var ask = async (c, n) => { var r = await req("GET", "/api/books/v1/search?category_search=" + encodeURIComponent(c) + "&count_search=" + n); return String(r.text === undefined ? JSON.stringify(r.json) : r.text).replace(/ ]*>/g, " "); }; return [(await ask("Software Development", 8)).match(/\d+/)[0], (await ask("Programming", 50)).match(/\d+/)[0]];
          - want: 0 | 0
          - at: ~^app\.get\(./api/books/v1/search
          - say: the numbers when only one of the two criteria matches
          - file: app.js
     - hint: A form sent with GET puts its values in `request.query`. Both criteria go in the same `where`.
  5. - text: The answer has only the number, not the books themselves, and the database does the filtering with an operator of `Op`.
     - checks: 
       0. - t: run
          - js: __models.Book.rows = []; for (const b of [{ title: "Clean Code", author: "Robert C. Martin", count: 10, category: "Software Development" }, { title: "Code Complete", author: "Steve McConnell", count: 5, category: "Software Construction" }]) await req("POST", "/api/books/v1/insert", b, "form"); var ask = async (c, n) => { var r = await req("GET", "/api/books/v1/search?category_search=" + encodeURIComponent(c) + "&count_search=" + n); return String(r.text === undefined ? JSON.stringify(r.json) : r.text).replace(/ ]*>/g, " "); }; var a = await ask("Software Development", 15); return /1/.test(a) && !/clean code|martin/i.test(a);
          - want: true
          - at: ~^app\.get\(./api/books/v1/search
          - say: the answer has the number and no book
          - file: app.js
       1. - t: code
          - node: MemberExpression
          - re: ^Op\.(lt|lte|between)$
          - miss: No operator from Op compares the count.
          - at: ~^app\.get\(./api/books/v1/search
          - file: app.js
     - hint: `count` is a method of the model that gives only a number. Less than is `Op.lt`.
  6. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - model/model.js: 
        const db = require("../config/database");
        const { DataTypes } = require("sequelize");
        
        const Book = db.sequelize.define("Book", {
          title: {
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
          }
        });
        
        db.sequelize.sync({ alter: true });
        
        module.exports = { Book };
  - app.js: 
        const express = require("express");
        require("dotenv").config();
        const db = require("./config/database");
        const { Op } = require("sequelize");
        const { Book } = require("./model/model");
        
        const app = express();
        app.use(express.static("public"));
        app.use(express.urlencoded({ extended: false }));
        
        app.get("/", (request, response) => {
          response.sendFile("./page/index.html", { root: __dirname });
        });
        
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
        
        app.listen(process.env.PORT, async () => {
          await db.connectToDB();
          console.log(`Server is listening at http://localhost:${process.env.PORT}`);
        });
- run: 
  - main: app.js
  - kind: node
  - env: 
    - PORT: 3000
- points: 10
