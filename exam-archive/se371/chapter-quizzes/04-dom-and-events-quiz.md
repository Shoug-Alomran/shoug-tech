# SE371 | DOM and Events Quiz - Chapter 5

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/04-dom-and-events-quiz/04-dom-and-events-quiz.html

## Paper

SE

### SE371 · DOM and Events Quiz - Chapter 5
75:00

### Explorer

⌄ 04-DOM-AND-EVENTS-QUIZ

question-1 › index.js

1

2

3

4

5

6

7

const employees = [

 { id: 1, name: "Sara", city: "Riyadh" },

 { id: 2, name: "Khalid", city: "Jeddah" },

 { id: 3, name: "Noura", city: "Riyadh" },

 { id: 4, name: "Faisal", city: "Abha" }

];

____

Question 1 of 4 · Complete the code · 9 marks

### Fill a table with the DOM

employees is given. Build the table rows with DOM methods, as in Lab 6.

### Steps

- Write a function makeRow(employee) that creates and returns a tr holding two td: the name, then the city. Create the tr, create two td, set their textContent, put them in the row, and return the row.1 mark

- Inside it, use document.createElement and appendChild (or append), not innerHTML. Every new element comes from document.createElement. Then the parent calls appendChild(child).3 marks

- When the page loads, add one row per employee to the tbody with the id rows. Get the tbody by its id once, then loop over the employees and append what makeRow returns.1 mark

- Add the class grey to every second row (the 2nd and the 4th). Indexes start at 0, so the 2nd and 4th rows are indexes 1 and 3. Test with %, then use classList.add.1 mark

- Show the text 4 employees in the paragraph count, using the length of the array. Set the paragraph's textContent. An array's length is its number of items.2 marks

- Leave no errors in your code: it runs from the first line to the last. Read the first error in the Problems or Output tab. Look for an unclosed ( or {, or a name that is spelled differently from where you declared it.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Fill a table with the DOM
- kind: Complete the code
- intro: `employees` is given. Build the table rows with DOM methods, as in Lab 6.
- files: 
  0. - name: index.js
     - content: 
           const employees = [
             { id: 1, name: "Sara", city: "Riyadh" },
             { id: 2, name: "Khalid", city: "Jeddah" },
             { id: 3, name: "Noura", city: "Riyadh" },
             { id: 4, name: "Faisal", city: "Abha" }
           ];
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Staff</title>
           </head>
           <body>
             <table id="staff">
               <thead><tr><th>Name</th><th>City</th></tr></thead>
               <tbody id="rows"></tbody>
             </table>
             <p id="count"></p>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Write a function `makeRow(employee)` that creates and returns a `tr` holding two `td`: the name, then the city.
     - checks: 
       0. - t: run
          - js: var r = makeRow({ name: "Ali", city: "Taif" }); return [r.tagName, [].map.call(r.children, c => c.tagName + ":" + c.textContent)];
          - want: 
            0. TR
            1. TD:Ali | TD:Taif
          - at: makeRow
          - say: makeRow for Ali from Taif
     - hint: Create the `tr`, create two `td`, set their `textContent`, put them in the row, and `return` the row.
  1. - text: Inside it, use `document.createElement` and `appendChild` (or `append`), not `innerHTML`.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: ^document\.createElement\(
          - miss: No createElement call was found.
          - at: makeRow
       1. - t: code
          - node: CallExpression
          - re: \.(appendChild|append)\(
          - miss: No node is appended.
          - at: makeRow
       2. - t: code
          - node: AssignmentExpression
          - re: \.innerHTML\+?=
          - miss: This step asks for DOM methods, not innerHTML.
          - not: true
     - hint: Every new element comes from `document.createElement`. Then the parent calls `appendChild(child)`.
  2. - text: When the page loads, add one row per employee to the `tbody` with the id `rows`.
     - checks: 
       0. - t: run
          - js: $$("#rows tr").map(r => r.textContent.replace(/\s+/g, ""))
          - want: SaraRiyadh | KhalidJeddah | NouraRiyadh | FaisalAbha
          - say: the rows on the page
     - hint: Get the `tbody` by its id once, then loop over the employees and append what `makeRow` returns.
  3. - text: Add the class `grey` to every second row (the 2nd and the 4th).
     - checks: 
       0. - t: run
          - js: $$("#rows tr").map(r => r.classList.contains("grey"))
          - want: false | true | false | true
          - say: whether each row has the class grey
     - hint: Indexes start at 0, so the 2nd and 4th rows are indexes 1 and 3. Test with `%`, then use `classList.add`.
  4. - text: Show the text `4 employees` in the paragraph `count`, using the length of the array.
     - checks: 
       0. - t: run
          - js: $("#count").textContent.trim()
          - want: 4 employees
          - say: the text of #count
       1. - t: code
          - node: MemberExpression
          - re: ^employees\.length$
          - miss: Use the length of the array.
     - hint: Set the paragraph's `textContent`. An array's `length` is its number of items.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
        const employees = [
          { id: 1, name: "Sara", city: "Riyadh" },
          { id: 2, name: "Khalid", city: "Jeddah" },
          { id: 3, name: "Noura", city: "Riyadh" },
          { id: 4, name: "Faisal", city: "Abha" }
        ];
        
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
        
        document.querySelector("#count").textContent = `${employees.length} employees`;
- run: 
  - main: index.js
  - kind: dom
  - page: index.html
- target: true

### 2

- title: Focus, change and visibility
- kind: Write
- intro: Bring this membership form to life with event listeners, as in Lab 7.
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
             <title>Membership</title>
           </head>
           <body>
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
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: When the field `fullname` gets the focus, its background colour becomes `lightyellow`.
     - checks: 
       0. - t: run
          - js: fire("#fullname", "focus"); fire("#fullname", "focusin"); return $("#fullname").style.backgroundColor;
          - want: lightyellow
          - at: ~addEventListener\(.focus
          - say: the background after focus
     - hint: The event is called `focus`. In JavaScript the property is `style.backgroundColor`.
  1. - text: When it loses the focus, that background colour is removed.
     - checks: 
       0. - t: run
          - js: $("#fullname").style.backgroundColor = ""; fire("#fullname", "focus"); fire("#fullname", "focusin"); var on = $("#fullname").style.backgroundColor; fire("#fullname", "blur"); fire("#fullname", "focusout"); return [on, $("#fullname").style.backgroundColor.replace(/^(transparent|initial|unset|white)$/, "")];
          - want: lightyellow | 
          - at: ~addEventListener\(.(blur|focusout)
          - say: the background with focus, then without
     - hint: The opposite event is `blur`. Setting a style to an empty string removes it.
  2. - text: When a country is chosen, `code` shows its phone code: Oman `+968`, Kuwait `+965`, Egypt `+20`.
     - checks: 
       0. - t: run
          - js: return ["oman", "kuwait", "egypt"].map(function (c) { $("#country").value = c; fire("#country", "input"); fire("#country", "change"); return $("#code").textContent.trim(); });
          - want: +968 | +965 | +20
          - at: ~addEventListener\(.(change|input)
          - say: the codes for Oman, Kuwait and Egypt
     - hint: Listen for `change` on the list and read its `value`. An object can hold the code for each country.
  3. - text: When `Yes` is chosen, the text area `why` becomes visible and required.
     - checks: 
       0. - t: run
          - js: $("#yes").checked = true; fire("#yes", "click"); fire("#yes", "input"); fire("#yes", "change"); return [getComputedStyle($("#why")).display !== "none", $("#why").required];
          - want: true | true
          - at: ~^(yes|.*yes.*)\.addEventListener
          - say: [visible, required] after Yes
     - hint: Listen for `change` on the `yes` button. `hidden` and `required` are properties you set to `true` or `false`.
  4. - text: When `No` is chosen, it is hidden again and no longer required.
     - checks: 
       0. - t: run
          - js: $("#yes").checked = true; fire("#yes", "click"); fire("#yes", "input"); fire("#yes", "change"); var was = $("#why").required; $("#no").checked = true; fire("#no", "click"); fire("#no", "input"); fire("#no", "change"); return [was, getComputedStyle($("#why")).display !== "none", $("#why").required];
          - want: true | false | false
          - at: ~^(no|.*#?no\b.*)\.addEventListener
          - say: [required after Yes, visible after No, required after No]
     - hint: The same two properties as step 4, with opposite values, on the `no` button.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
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
        });
- run: 
  - main: index.js
  - kind: dom
  - page: index.html

### 3

- title: Validate before submitting
- kind: Write
- intro: Check this sign-up form in JavaScript when it is submitted. An invalid form must not be sent.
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
             <title>Sign up</title>
           </head>
           <body>
             <form id="signup" action="/signup" method="post">
               <input type="text" id="username" name="username">
               <input type="text" id="phone" name="phone">
               <input type="password" id="pass" name="pass">
               <input type="password" id="repeat" name="repeat">
               <button>Sign up</button>
             </form>
             <p id="error"></p>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Listen for the `submit` event of the form `signup`.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: \.addEventListener\(.submit
          - miss: No submit listener was found.
     - hint: Get the form by its id and use `addEventListener`. The function receives the event object.
  1. - text: If `username` is empty, stop the form and show `Username is required` in `error`.
     - checks: 
       0. - t: run
          - js: $("#username").value = ""; $("#phone").value = "0512345678"; $("#pass").value = "secret12"; $("#repeat").value = "secret12"; var e = fire("#signup", "submit"); return [e.defaultPrevented, $("#error").textContent.trim()];
          - want: true | Username is required
          - at: ~addEventListener\(.submit
          - say: [stopped, message] with no username
     - hint: `e.preventDefault()` stops the form. Compare the field's `value` with an empty string, then set the `textContent` of `error`.
  2. - text: If `phone` is not `05` followed by exactly 8 digits, stop the form and show `Phone is not valid`. Test it with a regular expression.
     - checks: 
       0. - t: run
          - js: return ["12345", "05123456789", "0612345678", "05abcdefgh"].map(function (p) { $("#error").textContent = ""; $("#username").value = "sara"; $("#phone").value = p; $("#pass").value = "secret12"; $("#repeat").value = "secret12"; var e = fire("#signup", "submit"); return e.defaultPrevented && $("#error").textContent.trim() === "Phone is not valid"; });
          - want: true | true | true | true
          - at: ~addEventListener\(.submit
          - say: refusing 12345, 05123456789, 0612345678 and 05abcdefgh
       1. - t: code
          - node: Literal
          - re: ^/.*05
          - miss: No regular expression for the phone was found.
     - hint: `^` is the start, `$` is the end, and `\d{n}` is n digits. Call `.test(value)` on the expression.
  3. - text: If the two passwords differ, stop the form and show `Passwords do not match`.
     - checks: 
       0. - t: run
          - js: $("#error").textContent = ""; $("#username").value = "sara"; $("#phone").value = "0512345678"; $("#pass").value = "secret12"; $("#repeat").value = "secret99"; var e = fire("#signup", "submit"); return [e.defaultPrevented, $("#error").textContent.trim()];
          - want: true | Passwords do not match
          - at: ~addEventListener\(.submit
          - say: [stopped, message] with different passwords
     - hint: Compare the `value` of the two fields, not the fields themselves.
  4. - text: If everything is fine, let the form be sent and leave `error` empty, even after an earlier mistake.
     - checks: 
       0. - t: run
          - js: $("#username").value = ""; $("#phone").value = "0512345678"; $("#pass").value = "secret12"; $("#repeat").value = "secret12"; var first = fire("#signup", "submit").defaultPrevented; $("#username").value = "sara"; var e = fire("#signup", "submit"); return [first, e.defaultPrevented, $("#error").textContent.trim()];
          - want: true | false | 
          - at: ~addEventListener\(.submit
          - say: [bad form stopped, good form stopped, message]
     - hint: Clear the old message first, at the top of the listener, before any test.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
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
        });
- run: 
  - main: index.js
  - kind: dom
  - page: index.html

### 4

- title: One listener for every card
- kind: Write
- intro: Use event delegation: one listener on the parent handles all of its buttons, also the ones added later.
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
             <title>Shop</title>
           </head>
           <body>
             <section id="shop">
               <article class="card"><h2>Dune</h2><button class="buy" data-price="45">Buy</button></article>
               <article class="card"><h2>Emma</h2><button class="buy" data-price="30">Buy</button></article>
               <article class="card"><h2>Hamlet</h2><button class="buy" data-price="25">Buy</button></article>
             </section>
             <p>Total: <span id="total">0</span></p>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Add one `click` listener to the section `shop`, and none to the buttons.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: \.addEventListener\(.click
          - miss: No click listener was found.
       1. - t: run
          - js: return (function () { var b = document.createElement("button"); b.className = "buy"; b.dataset.price = "5"; $("#shop").appendChild(b); var t = Number($("#total").textContent); fire(b, "click"); var d = Number($("#total").textContent) - t; b.remove(); $("#total").textContent = "0"; return d; })();
          - want: 5
          - at: ~addEventListener\(.click
          - say: the total after clicking a button added later, priced 5,
     - hint: The listener goes on the parent. The event tells you what was really clicked: `e.target`.
  1. - text: Clicking a `buy` button adds the price in its `data-price` to the number in `total`.
     - checks: 
       0. - t: run
          - js: var t = Number($("#total").textContent); fire(".buy[data-price=\"45\"]", "click"); fire(".buy[data-price=\"30\"]", "click"); return Number($("#total").textContent) - t;
          - want: 75
          - at: ~addEventListener\(.click
          - say: the total after buying Dune and Emma
     - hint: `dataset.price` and `textContent` are both text. Turn them into numbers before you add.
  2. - text: The card of a bought book gets the class `sold`.
     - checks: 
       0. - t: run
          - js: $$(".card").forEach(c => c.classList.remove("sold")); fire(".buy[data-price=\"25\"]", "click"); return $$(".card").map(c => c.classList.contains("sold"));
          - want: false | false | true
          - at: ~addEventListener\(.click
          - say: whether each card is sold after buying Hamlet
     - hint: From the clicked button, `parentNode` or `closest(".card")` gives you its card.
  3. - text: Clicking anything else in the section, such as a title, changes nothing.
     - checks: 
       0. - t: run
          - js: var t = $("#total").textContent; fire("#shop h2", "click"); fire("#shop", "click"); var same = $("#total").textContent === t; fire(".buy", "click"); return [same, $("#total").textContent !== t];
          - want: true | true
          - at: ~addEventListener\(.click
          - say: [title clicks ignored, button clicks counted]
     - hint: Before doing anything, check that `e.target` has the class `buy`.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
        const shop = document.querySelector("#shop");
        const total = document.querySelector("#total");
        
        shop.addEventListener("click", (e) => {
          if (e.target.classList.contains("buy")) {
            const price = Number(e.target.dataset.price);
            total.textContent = Number(total.textContent) + price;
            e.target.parentNode.classList.add("sold");
          }
        });
- run: 
  - main: index.js
  - kind: dom
  - page: index.html
