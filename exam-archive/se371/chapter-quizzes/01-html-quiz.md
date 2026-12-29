# SE371 | HTML Quiz - Chapter 2

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/01-html-quiz/01-html-quiz.html

## Paper

SE

### SE371 · HTML Quiz - Chapter 2
75:00

### Explorer

⌄ 01-HTML-QUIZ

question-1 › index.html

____

Question 1 of 5 · Write · 13 marks

### A page from an empty file

index.html is empty. Build a small page about Riyadh Season.

### Steps

- Generate the HTML skeleton: type ! (Shift + 1), then press Enter or Tab. The file must be empty. Type only ! and wait for the suggestion list before you press Enter.4 marks

- Change the page title to Riyadh Season. The title sits in the head, not in the body. The skeleton already wrote the tag with the word Document in it.1 mark

- In the body, add a level 1 heading that says Riyadh Season. Heading tags run from h1 (biggest) to h6 (smallest).1 mark

- Under it, write two paragraphs about the event, each in its own tag. A paragraph is the p tag. Close the first one before you open the second.1 mark

- Add a level 2 heading that says Top zones. Same family of tags as the level 1 heading, one number lower in importance.1 mark

- Under that heading, add a bulleted list with three zones. Bulleted means unordered: ul, not ol. Each zone goes in its own li.2 marks

- End the page with a footer that has your name and the copyright symbol, written as a character entity. An entity starts with & and ends with ;. The copyright one is short for the word copyright: four letters between them. The @ sign is a different character.2 marks

- Leave no errors in your code: every tag, quote and bracket is closed and spelled right. Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (5)

Answer numbers count from 0, matching the numbered options.

### 1

- title: A page from an empty file
- kind: Write
- intro: `index.html` is empty. Build a small page about Riyadh Season.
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
  1. - text: Change the page title to `Riyadh Season`.
     - checks: 
       0. - t: el
          - sel: head title
          - text: Riyadh Season
     - hint: The title sits in the `head`, not in the `body`. The skeleton already wrote the tag with the word Document in it.
  2. - text: In the body, add a level 1 heading that says `Riyadh Season`.
     - checks: 
       0. - t: el
          - sel: body h1
          - text: Riyadh Season
          - max: 1
     - hint: Heading tags run from `h1` (biggest) to `h6` (smallest).
  3. - text: Under it, write two paragraphs about the event, each in its own tag.
     - checks: 
       0. - t: el
          - sel: body p
          - text: ~\w+\s+\w+
          - n: 2
     - hint: A paragraph is the `p` tag. Close the first one before you open the second.
  4. - text: Add a level 2 heading that says `Top zones`.
     - checks: 
       0. - t: el
          - sel: body h2
          - text: Top zones
     - hint: Same family of tags as the level 1 heading, one number lower in importance.
  5. - text: Under that heading, add a bulleted list with three zones.
     - checks: 
       0. - t: el
          - sel: body ul
          - max: 1
       1. - t: el
          - sel: body ul > li
          - text: ~\w
          - n: 3
     - hint: Bulleted means unordered: `ul`, not `ol`. Each zone goes in its own `li`.
  6. - text: End the page with a footer that has your name and the copyright symbol, written as a character entity.
     - checks: 
       0. - t: el
          - sel: body footer
          - text: ~[a-z\u0600-\u06ff]{2,}
       1. - t: raw
          - re: <footer[\s\S]*(&copy;|©|©)[\s\S]*</footer
          - miss: The footer has no copyright entity.
     - hint: An entity starts with `&` and ends with `;`. The copyright one is short for the word copyright: four letters between them. The `@` sign is a different character.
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
          <title>Riyadh Season</title>
        </head>
        <body>
          <h1>Riyadh Season</h1>
          <p>Riyadh Season is a yearly festival in the capital.</p>
          <p>It has concerts, games, food and shows for every age.</p>
          <h2>Top zones</h2>
          <ul>
            <li>Boulevard City</li>
            <li>Boulevard World</li>
            <li>Al Suwaidi Park</li>
          </ul>
          <footer>
            <p>&copy; 2026 Shoug Alomran</p>
          </footer>
        </body>
        </html>

### 2

- title: Links, images and entities
- kind: Write
- intro: Complete the body of this travel page. Use the exact link texts and paths given in the steps.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Visit AlUla</title>
           </head>
           <body>
             <h1>Visit AlUla</h1>
             
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: Add a `nav` holding a link `Home` that opens `index.html`.
     - checks: 
       0. - t: el
          - sel: nav a
          - attr: 
            - href: index.html
          - text: Home
     - hint: A link is an `a` tag. The attribute that says where it goes is `href`.
  1. - text: In the same `nav`, add a link `Places` that jumps to the section with the id `places` on this page.
     - checks: 
       0. - t: el
          - sel: nav a
          - attr: 
            - href: #places
          - text: Places
       1. - t: el
          - sel: section#places
     - hint: To jump inside the same page, the `href` starts with `#` followed by the id.
  2. - text: In the same `nav`, add a link `Contact` that opens an email to `info@alula.sa`.
     - checks: 
       0. - t: el
          - sel: nav a
          - attr: 
            - href: ~^mailto:\s*info@alula\.sa
          - text: Contact
     - hint: An email link's `href` starts with `mailto:`.
  3. - text: Inside the `places` section, show the image `alula.jpg` from the `images` folder, 300 pixels wide, with an alternative text.
     - checks: 
       0. - t: el
          - sel: section#places img
          - attr: 
            - src: ~^(\./)?images/alula\.jpg$
            - width: ~^300(px)?$
            - alt: ~\S
     - hint: `img` needs `src` (folder/file), `width` and `alt`, and it has no closing tag.
  4. - text: Put that image in a `figure` with the caption `Elephant Rock`.
     - checks: 
       0. - t: el
          - sel: figure img
       1. - t: el
          - sel: figure figcaption
          - text: Elephant Rock
     - hint: Wrap the image in the `figure`. The caption has its own tag, `figcaption`, inside it.
  5. - text: Add a link `Official site` to `https://www.experiencealula.com`.
     - checks: 
       0. - t: el
          - sel: body a
          - attr: 
            - href: ~^https://www\.experiencealula\.com/?$
          - text: Official site
     - hint: Use the full address in `href`, with `https://` at the start.
  6. - text: Add a paragraph that shows this text on the page, tags included: `The tag holds links.`
     - checks: 
       0. - t: el
          - sel: body p
          - text: The tag holds links.
          - miss: The browser does not show that text. need character entities.
     - hint: The browser would read ` ` as a real tag. Write the two brackets as entities: less than is `lt`, greater than is `gt`, each between `&` and `;`.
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
          <title>Visit AlUla</title>
        </head>
        <body>
          <h1>Visit AlUla</h1>
          <nav>
            <a href="index.html">Home</a>
            <a href="#places">Places</a>
            <a href="mailto:info@alula.sa">Contact</a>
          </nav>
          <section id="places">
            <figure>
              <img src="images/alula.jpg" alt="Elephant Rock at sunset" width="300">
              <figcaption>Elephant Rock</figcaption>
            </figure>
          </section>
          <a href="https://www.experiencealula.com">Official site</a>
          <p>The &lt;nav&gt; tag holds links.</p>
        </body>
        </html>

### 3

- title: A schedule with merged cells
- kind: Write
- intro: 
      Write the table below. It has four columns, and some cells cover more than one row or column.
      
      | Time | Sunday | Monday | Tuesday |
      | 9:00 | 2v SE371 | CS331 | CYS401 |
      | 10:00 | 2> MATH221 |
      | 11:00 | 3> Lunch break |
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Schedule</title>
           </head>
           <body>
             <h1>My week</h1>
             
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: Create a table with a `thead` and a `tbody`.
     - checks: 
       0. - t: el
          - sel: table thead
       1. - t: el
          - sel: table tbody
     - hint: `thead` and `tbody` both go inside `table`, one after the other.
  1. - text: In the `thead`, add one row of header cells: `Time`, `Sunday`, `Monday`, `Tuesday`.
     - checks: 
       0. - t: el
          - sel: thead tr
          - max: 1
       1. - t: el
          - sel: thead th
          - text: ~^(time|sunday|monday|tuesday)$
          - n: 4
          - max: 4
     - hint: Header cells are `th`, not `td`, and they go inside a `tr`.
  2. - text: In the `tbody`, add three rows that start with `9:00`, `10:00` and `11:00`.
     - checks: 
       0. - t: el
          - sel: tbody tr
          - n: 3
          - max: 3
       1. - t: el
          - sel: tbody tr > :first-child
          - text: ~^(9|10|11):00$
          - n: 3
          - miss: The rows do not start with 9:00, 10:00 and 11:00 yet.
     - hint: Three `tr` tags in the `tbody`. The first cell of each one is the time.
  3. - text: `SE371` covers the 9:00 and 10:00 rows.
     - checks: 
       0. - t: el
          - sel: tbody td
          - attr: 
            - rowspan: 2
          - text: SE371
     - hint: Covering rows downwards is `rowspan`. Write the cell once, in the 9:00 row.
  4. - text: `MATH221` covers Monday and Tuesday.
     - checks: 
       0. - t: el
          - sel: tbody td
          - attr: 
            - colspan: 2
          - text: MATH221
     - hint: Covering columns sideways is `colspan`. The value is how many columns it takes.
  5. - text: `Lunch break` covers all three days.
     - checks: 
       0. - t: el
          - sel: tbody td
          - attr: 
            - colspan: 3
          - text: Lunch break
     - hint: Same attribute as the MATH221 cell, with a bigger number.
  6. - text: Fill in `CS331` and `CYS401`, and make every row add up to four columns.
     - checks: 
       0. - t: el
          - sel: tbody td
          - text: CS331
       1. - t: el
          - sel: tbody td
          - text: CYS401
       2. - t: fn
          - js: 
                var rows = [].slice.call(doc.querySelectorAll("table tr")), carry = [];
                if (rows.length < 2) return { msg: "The table needs its rows first." };
                for (var r = 0; r < rows.length; r++) {
                  var width = 0, next = [];
                  for (var c = 0; c < carry.length; c++) if (carry[c] > 0) { width++; next.push(carry[c] - 1); }
                  [].forEach.call(rows[r].children, function (cell) {
                    var span = +(cell.getAttribute("colspan") || 1);
                    width += span;
                    for (var k = 0; k < span; k++) next.push(+(cell.getAttribute("rowspan") || 1) - 1);
                  });
                  if (width !== 4) return { el: rows[r], msg: "This row fills " + width + " columns, but the table has 4. Check its colspan and rowspan." };
                  carry = next;
                }
     - hint: Count each row: a cell with a `colspan` counts more than once, and the cell coming down from the row above counts too. So the 10:00 row needs fewer cells.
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
          <title>Schedule</title>
        </head>
        <body>
          <h1>My week</h1>
          <table border="1">
            <thead>
              <tr>
                <th>Time</th>
                <th>Sunday</th>
                <th>Monday</th>
                <th>Tuesday</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>9:00</td>
                <td rowspan="2">SE371</td>
                <td>CS331</td>
                <td>CYS401</td>
              </tr>
              <tr>
                <td>10:00</td>
                <td colspan="2">MATH221</td>
              </tr>
              <tr>
                <td>11:00</td>
                <td colspan="3">Lunch break</td>
              </tr>
            </tbody>
          </table>
        </body>
        </html>
- target: true

### 4

- title: A form that validates itself
- kind: Write
- intro: Write a project request form that uses HTML5 validation only, with no JavaScript. Give every field a `name`.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Project request</title>
           </head>
           <body>
             <h1>Request a project</h1>
             
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: Create a form that sends its data to `/projects` with the method that hides the data from the address bar.
     - checks: 
       0. - t: el
          - sel: form
          - attr: 
            - action: /projects
            - method: post
     - hint: The address goes in `action`. Of the two methods, `get` shows the data in the address bar.
  1. - text: Add a required text field named `firstname` that accepts at most 30 characters.
     - checks: 
       0. - t: el
          - sel: form input[name="firstname"]
          - attr: 
            - type: text
            - required: true
            - maxlength: 30
     - hint: Three attributes besides the type: `name`, `maxlength` and the one-word `required`.
  2. - text: Add a required email field named `email`.
     - checks: 
       0. - t: el
          - sel: form input[name="email"]
          - attr: 
            - type: email
            - required: true
     - hint: There is an input `type` made for emails, and it checks the format for you.
  3. - text: Add a text or tel field named `phone` whose `pattern` accepts only digits, 10 to 14 of them, and whose tooltip says `10 to 14 digits`.
     - checks: 
       0. - t: el
          - sel: form input[name="phone"]
          - attr: 
            - pattern: ~^\^?(\[0-9\]|\\d)\{10,14\}\$?$
       1. - t: el
          - sel: form input[name="phone"]
          - attr: 
            - title: 10 to 14 digits
     - hint: In a pattern, `[0-9]` is one digit and `{a,b}` after it means from a to b times. The tooltip is the `title` attribute.
  4. - text: Add a drop-down list named `region` with the options `Riyadh`, `Mecca` and `Tabuk`.
     - checks: 
       0. - t: el
          - sel: form select[name="region"]
       1. - t: el
          - sel: form select[name="region"] option
          - text: ~^(riyadh|mecca|tabuk)$
          - n: 3
     - hint: A drop-down is a `select` with one `option` per choice. The `name` goes on the `select`.
  5. - text: Add an optional multi-line field named `description`.
     - checks: 
       0. - t: el
          - sel: form textarea[name="description"]
       1. - t: fn
          - js: var t = doc.querySelector("textarea"); if (!t) return {msg: "There is no multi-line field yet."}; if (t.hasAttribute("required")) return {el: t, msg: "This field should be optional."};
     - hint: Several lines means `textarea`, which has an opening and a closing tag. Optional means leaving one attribute out.
  6. - text: Link every field above to its own label.
     - checks: 
       0. - t: fn
          - js: 
                var inputs = [].slice.call(doc.querySelectorAll("form input, form select, form textarea")).filter(function (i) {
                  return !/^(submit|reset|button|hidden|radio|checkbox)$/.test(i.getAttribute("type") || "");
                });
                if (!inputs.length) return { msg: "There are no form fields to label yet." };
                for (var i = 0; i < inputs.length; i++) {
                  var id = inputs[i].id;
                  if (!id) return { el: inputs[i], msg: "This field has no id, so a label can't point at it." };
                  if (!doc.querySelector('label[for="' + id + '"]')) return { el: inputs[i], msg: 'No label has for="' + id + '".' };
                }
     - hint: A label's `for` must equal the field's `id`. The `name` is not enough, so give all five fields an `id`.
  7. - text: Add a button that submits the form and one that clears it.
     - checks: 
       0. - t: el
          - sel: form input[type="submit"], form button[type="submit"], form button:not([type])
       1. - t: el
          - sel: form input[type="reset"], form button[type="reset"]
          - miss: No button clears the form.
     - hint: Two buttons with different `type` values: one is `submit`, the other puts the form back to empty.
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
          <title>Project request</title>
        </head>
        <body>
          <h1>Request a project</h1>
          <form action="/projects" method="post">
            <label for="firstname">First name</label>
            <input type="text" id="firstname" name="firstname" maxlength="30" required>
        
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required>
        
            <label for="phone">Phone</label>
            <input type="text" id="phone" name="phone" pattern="[0-9]{10,14}" title="10 to 14 digits">
        
            <label for="region">Region</label>
            <select id="region" name="region">
              <option value="riyadh">Riyadh</option>
              <option value="mecca">Mecca</option>
              <option value="tabuk">Tabuk</option>
            </select>
        
            <label for="description">Project description</label>
            <textarea id="description" name="description"></textarea>
        
            <input type="submit" value="Send">
            <input type="reset" value="Clear">
          </form>
        </body>
        </html>

### 5

- title: Find the mistakes
- kind: Fix the bugs
- intro: A classmate wrote this page and it does not work properly. Correct the file itself; do not rewrite it from scratch.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Club</title>
           </head>
           <body>
             <h1>Join the club<h1>
             <img scr="images/club.png" alt="Club logo">
             <ul>
               <li>Workshops</li>
               <li>Trips
               <li>Competitions</li>
             </ul>
             <form action="/join" method="get">
               <label for="user">Username</label>
               <input type="text" id="username" name="username">
               <label for="pass">Password</label>
               <input type="text" id="pass" name="pass">
               <p>Level:
                 <input type="radio" name="junior" value="junior"> Junior
                 <input type="radio" name="senior" value="senior"> Senior
               </p>
               <input type="submit" value="Join">
             <form>
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: Close the heading properly.
     - checks: 
       0. - t: el
          - sel: h1
          - text: Join the club
          - max: 1
     - hint: Compare the start and the end of the `h1` line. What does a closing tag have that an opening one doesn't?
  1. - text: Make the logo load.
     - checks: 
       0. - t: el
          - sel: img
          - attr: 
            - src: images/club.png
     - hint: Read the attribute names on the `img` letter by letter.
  2. - text: Clicking the text `Username` must put the cursor in the username field.
     - checks: 
       0. - t: fn
          - js: var i = doc.querySelector("form input[name=username]"), l = doc.querySelectorAll("form label")[0]; if (!i || !l) return {msg: "The username field or its label is missing."}; if (!i.id || l.getAttribute("for") !== i.id) return {el: l, msg: "This label does not point at the username field."};
     - hint: The label's `for` and the field's `id` must be exactly the same word.
  3. - text: The password must be hidden while typing, and must not show in the address bar after submitting.
     - checks: 
       0. - t: el
          - sel: form input[name="pass"]
          - attr: 
            - type: password
       1. - t: el
          - sel: form
          - attr: 
            - method: post
     - hint: Two changes: the input's `type`, and the form's `method`.
  4. - text: Only one level can be chosen at a time.
     - checks: 
       0. - t: fn
          - js: var r = doc.querySelectorAll("form input[type=radio]"); if (r.length !== 2) return {msg: "Keep the two radio buttons."}; if (!r[0].name || r[0].name !== r[1].name) return {el: r[1], msg: "These radio buttons are not in the same group."};
     - hint: Radio buttons only exclude each other when they share the same `name`.
  5. - text: Fix the tags that are not closed properly: the page must have no errors left.
     - checks: 
       0. - t: clean
     - hint: Check the end of each `li`, and the last form tag.
- solution: 
  - index.html: 
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Club</title>
        </head>
        <body>
          <h1>Join the club</h1>
          <img src="images/club.png" alt="Club logo">
          <ul>
            <li>Workshops</li>
            <li>Trips</li>
            <li>Competitions</li>
          </ul>
          <form action="/join" method="post">
            <label for="username">Username</label>
            <input type="text" id="username" name="username">
            <label for="pass">Password</label>
            <input type="password" id="pass" name="pass">
            <p>Level:
              <input type="radio" name="level" value="junior"> Junior
              <input type="radio" name="level" value="senior"> Senior
            </p>
            <input type="submit" value="Join">
          </form>
        </body>
        </html>
