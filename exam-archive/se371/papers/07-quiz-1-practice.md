# SE371 | Quiz 1 Practice - Chapters 1 to 3

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/07-quiz-1-practice/07-quiz-1-practice.html

## Paper

SE

### SE371 · Quiz 1 Practice - Chapters 1 to 3
60:00

### Explorer

⌄ 07-QUIZ-1-PRACTICE

question-1 › index.html

____

Question 1 of 2 · Write · 30 marks

### Class activity: one page built with a table

This is the class activity given as practice for Quiz 1. Create index.html with one outer table that has a menu row, a bio row, a registration row, a favorites row and a footer row.

### Steps

- Generate the HTML skeleton: type ! (Shift + 1), then press Enter or Tab. The file must be empty. Type only ! and wait for the suggestion list before you press Enter.4 marks

- Build the outer table with a thead, a tbody and a tfoot. The three parts go directly inside one table. Each needs a tr with a cell before you can put content in it.3 marks

- In the thead, add four links. Home opens index.html; Biodata, Register and Favorites jump to their sections of this page. A jump link's href is # plus an id. Those ids must also exist in the sections below.4 marks

- Bio row: a level 2 heading Short Bio, an image with an alternative text, and a paragraph about you. All three go inside one cell. The image needs both src and alt.3 marks

- Under the paragraph, nest a second table with the header cells Degree, Institution and Year and at least one row of data. A whole new table can go inside a td, after the paragraph. Header cells are th.2 marks

- Registration row: a form with an action, holding an email field, two radio buttons of one group, a password and a repeat password. Radio buttons are one group when their name is the same. The repeat password is a second field with the type password.4 marks

- A Register button that submits the form and a Clear button that empties it. The buttons' type values are submit and reset.2 marks

- In the form, two dummy links: Terms & privacy and Sign In. A dummy link has # as its href. In the first text, write the & as an entity.2 marks

- Favorites row: a level 2 heading My Favorites and a description list of at least four food chains, each with a short intro. A description list is dl. Each item has a dt for the name and a dd for the description.3 marks

- Footer row: the text Web Master and a link that opens an email to you. This goes in the tfoot. An email link's href starts with mailto:.2 marks

- Leave no errors in your code: every tag, quote and bracket is closed and spelled right. Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (2)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Class activity: one page built with a table
- kind: Write
- intro: This is the class activity given as practice for Quiz 1. Create `index.html` with one outer table that has a menu row, a bio row, a registration row, a favorites row and a footer row.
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
  1. - text: Build the outer table with a `thead`, a `tbody` and a `tfoot`.
     - checks: 
       0. - t: el
          - sel: body > table > thead
       1. - t: el
          - sel: body > table > tbody
       2. - t: el
          - sel: body > table > tfoot
     - hint: The three parts go directly inside one `table`. Each needs a `tr` with a cell before you can put content in it.
  2. - text: In the `thead`, add four links. `Home` opens `index.html`; `Biodata`, `Register` and `Favorites` jump to their sections of this page.
     - checks: 
       0. - t: el
          - sel: body > table > thead a
          - attr: 
            - href: index.html
          - text: ~^home
       1. - t: fn
          - js: var a = [].slice.call(doc.querySelectorAll("body > table > thead a")).filter(function (x) { return /Biodata/i.test(x.textContent); })[0];if (!a) return {msg: "The menu has no Biodata link."}; var h = a.getAttribute("href") || "";if (h[0] !== "#" || h.length < 2) return {el: a, msg: "This link must point at an id on this page."};if (!doc.getElementById(h.slice(1))) return {el: a, msg: "No element has the id " + h.slice(1) + "."};
       2. - t: fn
          - js: var a = [].slice.call(doc.querySelectorAll("body > table > thead a")).filter(function (x) { return /Register/i.test(x.textContent); })[0];if (!a) return {msg: "The menu has no Register link."}; var h = a.getAttribute("href") || "";if (h[0] !== "#" || h.length < 2) return {el: a, msg: "This link must point at an id on this page."};if (!doc.getElementById(h.slice(1))) return {el: a, msg: "No element has the id " + h.slice(1) + "."};
       3. - t: fn
          - js: var a = [].slice.call(doc.querySelectorAll("body > table > thead a")).filter(function (x) { return /Favorites/i.test(x.textContent); })[0];if (!a) return {msg: "The menu has no Favorites link."}; var h = a.getAttribute("href") || "";if (h[0] !== "#" || h.length < 2) return {el: a, msg: "This link must point at an id on this page."};if (!doc.getElementById(h.slice(1))) return {el: a, msg: "No element has the id " + h.slice(1) + "."};
     - hint: A jump link's `href` is `#` plus an id. Those ids must also exist in the sections below.
  3. - text: Bio row: a level 2 heading `Short Bio`, an image with an alternative text, and a paragraph about you.
     - checks: 
       0. - t: el
          - sel: tbody h2
          - text: Short Bio
       1. - t: el
          - sel: tbody img
          - attr: 
            - src: ~\S
            - alt: ~\S
       2. - t: el
          - sel: tbody p
          - text: ~\w+\s+\w+\s+\w+
     - hint: All three go inside one cell. The image needs both `src` and `alt`.
  4. - text: Under the paragraph, nest a second table with the header cells `Degree`, `Institution` and `Year` and at least one row of data.
     - checks: 
       0. - t: el
          - sel: table table th
          - text: ~^(degree|institution|year)$
          - n: 3
       1. - t: el
          - sel: table table td
          - text: ~\S
          - n: 3
     - hint: A whole new `table` can go inside a `td`, after the paragraph. Header cells are `th`.
  5. - text: Registration row: a form with an `action`, holding an email field, two radio buttons of one group, a password and a repeat password.
     - checks: 
       0. - t: el
          - sel: form
          - attr: 
            - action: ~\S
       1. - t: el
          - sel: form input[type="email"]
       2. - t: el
          - sel: form input[type="password"]
          - n: 2
       3. - t: fn
          - js: var r = doc.querySelectorAll("form input[type=radio]"); if (r.length < 2) return {msg: "The form needs two radio buttons."}; if (!r[0].name || r[0].name !== r[1].name) return {el: r[1], msg: "These radio buttons are not in the same group."};
     - hint: Radio buttons are one group when their `name` is the same. The repeat password is a second field with the type `password`.
  6. - text: A `Register` button that submits the form and a `Clear` button that empties it.
     - checks: 
       0. - t: fn
          - js: var b = [].slice.call(doc.querySelectorAll("form input[type=submit], form button")).filter(function (x) { return (x.getAttribute("type") || "submit") === "submit"; })[0]; if (!b) return {msg: "No button submits the form."}; if (!/register/i.test(b.value + b.textContent)) return {el: b, msg: "This button should say Register."};
       1. - t: fn
          - js: var b = doc.querySelector("form input[type=reset], form button[type=reset]"); if (!b) return {msg: "No button clears the form."}; if (!/clear/i.test(b.value + b.textContent)) return {el: b, msg: "This button should say Clear."};
     - hint: The buttons' `type` values are `submit` and `reset`.
  7. - text: In the form, two dummy links: `Terms & privacy` and `Sign In`.
     - checks: 
       0. - t: el
          - sel: form a
          - attr: 
            - href: true
          - text: ~terms\s*(&|and)\s*privacy
       1. - t: el
          - sel: form a
          - attr: 
            - href: true
          - text: ~sign ?in
     - hint: A dummy link has `#` as its `href`. In the first text, write the `&` as an entity.
  8. - text: Favorites row: a level 2 heading `My Favorites` and a description list of at least four food chains, each with a short intro.
     - checks: 
       0. - t: el
          - sel: tbody h2
          - text: My Favorites
       1. - t: el
          - sel: dl dt
          - text: ~\S
          - n: 4
       2. - t: el
          - sel: dl dd
          - text: ~\S
          - n: 4
     - hint: A description list is `dl`. Each item has a `dt` for the name and a `dd` for the description.
  9. - text: Footer row: the text `Web Master` and a link that opens an email to you.
     - checks: 
       0. - t: el
          - sel: tfoot td, tfoot th
          - text: ~web ?master
       1. - t: el
          - sel: tfoot a
          - attr: 
            - href: ~^mailto:\S+@\S+
     - hint: This goes in the `tfoot`. An email link's `href` starts with `mailto:`.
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
          <title>Class Activity</title>
        </head>
        <body>
          <table border="1">
            <thead>
              <tr>
                <th>
                  <a href="index.html">Home</a> |
                  <a href="#biodata">Biodata</a> |
                  <a href="#register">Register</a> |
                  <a href="#favorites">Favorites</a>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <h2 id="biodata">Short Bio</h2>
                  <img src="images/me.png" alt="My photo" width="200">
                  <p>I study Software Engineering at Prince Sultan University and I enjoy building websites.</p>
                  <table border="1">
                    <thead>
                      <tr>
                        <th>Degree</th>
                        <th>Institution</th>
                        <th>Year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Bachelor in SE</td>
                        <td>Prince Sultan University</td>
                        <td>2026</td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
              <tr>
                <td>
                  <h2 id="register">Register</h2>
                  <form action="index.html" method="post">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email">
        
                    <input type="radio" id="male" name="gender" value="male">
                    <label for="male">Male</label>
                    <input type="radio" id="female" name="gender" value="female">
                    <label for="female">Female</label>
        
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password">
                    <label for="repeat">Repeat password</label>
                    <input type="password" id="repeat" name="repeat">
        
                    <p>By registering you agree to our <a href="#">Terms &amp; privacy</a>.</p>
                    <input type="submit" value="Register">
                    <input type="reset" value="Clear">
                    <p>Already have an account? <a href="#">Sign In</a></p>
                  </form>
                </td>
              </tr>
              <tr>
                <td>
                  <h2 id="favorites">My Favorites</h2>
                  <dl>
                    <dt>Al Baik</dt>
                    <dd>Broasted chicken from Jeddah</dd>
                    <dt>Kudu</dt>
                    <dd>Saudi sandwiches</dd>
                    <dt>Mama Noura</dt>
                    <dd>Shawarma and fresh juice</dd>
                    <dt>Herfy</dt>
                    <dd>Burgers and pastries</dd>
                  </dl>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td>Web Master <a href="mailto:student@psu.edu.sa">Email me</a></td>
              </tr>
            </tfoot>
          </table>
        </body>
        </html>
- target: true

### 2

- title: Style the registration page
- kind: Write
- intro: Quiz 1 also covers CSS. Style the form on this page. `index.html` is linked already and can't be edited.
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
             <title>Register</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             <header>Student portal</header>
             <form id="register">
               <label for="email">Email</label>
               <input type="email" id="email" name="email" required>
               <label for="password">Password</label>
               <input type="password" id="password" name="password" required>
               <button class="primary">Register</button>
             </form>
             <footer>Prince Sultan University</footer>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: `header`: white text on `#1f3a5f`, with 20px of padding on all sides.
     - checks: 
       0. - t: css
          - sel: header
          - d: 
            - color: white
       1. - t: css
          - sel: header
          - d: 
            - background-color: #1f3a5f
       2. - t: css
          - sel: header
          - d: 
            - padding: 20px
     - hint: The text colour is `color`, and the box behind it is `background-color`. One padding value covers all four sides.
  1. - text: The form, by its id: 400px wide, with a margin of 20px top and bottom and centred by automatic side margins.
     - checks: 
       0. - t: css
          - sel: #register | form#register
          - d: 
            - width: 400px
       1. - t: css
          - sel: #register | form#register
          - d: 
            - margin: 20px auto
     - hint: Find the form's id in `index.html`. `margin` with two values: top and bottom first, then the sides, where `auto` centres it.
  2. - text: Labels inside the form (descendant selector): each on its own line, in bold.
     - checks: 
       0. - t: css
          - sel: form label | #register label | form#register label
          - d: 
            - display: block
       1. - t: css
          - sel: form label | #register label | form#register label
          - d: 
            - font-weight: bold | 700
     - hint: A descendant selector is two selectors with a space between them. To get its own line, an inline element must become a `block`.
  3. - text: Only the password field, using an attribute selector: background `lightyellow`.
     - checks: 
       0. - t: css
          - sel: input[type=password] | [type=password]
          - d: 
            - background-color: lightyellow
     - hint: An attribute selector is `input[attribute="value"]`. Which attribute makes it a password field?
  4. - text: Fields whose content is not valid (pseudo-class): a 2px solid red border.
     - checks: 
       0. - t: css
          - sel: input:invalid | :invalid
          - d: 
            - border: 2px solid red
     - hint: The pseudo-class is the word invalid after a colon.
  5. - text: The class `primary`: no border, and the hand cursor when the mouse is over it.
     - checks: 
       0. - t: css
          - sel: .primary | button.primary
          - d: 
            - border: none | 0
       1. - t: css
          - sel: .primary | button.primary | .primary:hover | button.primary:hover
          - d: 
            - cursor: pointer
     - hint: Removing a border uses the value `none`. The hand is the `pointer` value of `cursor`.
  6. - text: `footer`: text at 12px, centred.
     - checks: 
       0. - t: css
          - sel: footer
          - d: 
            - font-size: 12px
       1. - t: css
          - sel: footer
          - d: 
            - text-align: center
     - hint: Two properties: one for the size of the font and one that aligns the text.
  7. - text: Leave no CSS errors: every rule has its braces, colons and semicolons.
     - checks: 
       0. - t: clean
     - hint: Each declaration is `property: value;` and each rule ends with `}`. The Problems tab gives the line number.
- solution: 
  - styles.css: 
        header {
          color: white;
          background-color: #1f3a5f;
          padding: 20px;
        }
        
        #register {
          width: 400px;
          margin: 20px auto;
        }
        
        #register label {
          display: block;
          font-weight: bold;
        }
        
        input[type="password"] {
          background-color: lightyellow;
        }
        
        input:invalid {
          border: 2px solid red;
        }
        
        .primary {
          border: none;
          cursor: pointer;
        }
        
        footer {
          font-size: 12px;
          text-align: center;
        }
- target: true
