# SE371 | CSS Quiz - Chapter 3

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/02-css-quiz/02-css-quiz.html

## Paper

SE

### SE371 · CSS Quiz - Chapter 3
60:00

### Explorer

⌄ 02-CSS-QUIZ

question-1 › styles.css

____

Question 1 of 4 · Write · 13 marks

### Selectors and the box model

The page is ready but has no style. Link the empty stylesheet, then write one rule per step with the selector it describes.

### Steps

- In the head of index.html, link the external file styles.css. Use the link tag in the head. It needs two attributes: rel and href.1 mark

- Every element on the page (universal selector): count padding and border inside the width. The universal selector is *. The property is box-sizing, and its default value is content-box.1 mark

- body: font Arial with sans-serif as the fallback, and no margin. List the fonts in font-family, separated by a comma. The browser gives body a margin of its own, so set it.2 marks

- The h1: centred and shown in capital letters. One property aligns text and another transforms its letters. Both start with text-.2 marks

- The element with the id intro: text size 18px, in the colour #444444. An id selector starts with #. The size is font-size and the text colour is just color.2 marks

- Elements with the class note: padding of 10px top and bottom and 20px left and right, plus a 4px solid orange border on the left side only. A class selector starts with a dot. With two padding values, the first is top and bottom. For one side only, the border property has the side in its name.2 marks

- Links: no underline normally, and underlined while the mouse is over them. The underline is text-decoration. For the mouse, write a second rule with the :hover pseudo-class.2 marks

- Leave no CSS errors: every rule has its braces, colons and semicolons. Each declaration is property: value; and each rule ends with }. The Problems tab gives the line number.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Selectors and the box model
- kind: Write
- intro: The page is ready but has no style. Link the empty stylesheet, then write one rule per step with the selector it describes.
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
             <title>Study tips</title>
           </head>
           <body>
             <h1>Study tips</h1>
             <p id="intro">Small habits beat long nights.</p>
             <p class="note">Quiz 1 covers HTML and CSS.</p>
             <p class="note">Bring your laptop charger.</p>
             <a href="index.html">Read more</a>
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: In the head of `index.html`, link the external file `styles.css`.
     - checks: 
       0. - t: el
          - sel: head link
          - attr: 
            - rel: stylesheet
            - href: ~^(\./)?styles\.css$
          - file: index.html
     - hint: Use the `link` tag in the `head`. It needs two attributes: `rel` and `href`.
  1. - text: Every element on the page (universal selector): count padding and border inside the width.
     - checks: 
       0. - t: css
          - sel: *
          - d: 
            - box-sizing: border-box
     - hint: The universal selector is `*`. The property is `box-sizing`, and its default value is `content-box`.
  2. - text: `body`: font Arial with `sans-serif` as the fallback, and no margin.
     - checks: 
       0. - t: css
          - sel: body
          - d: 
            - font-family: Arial, sans-serif | Arial, Helvetica, sans-serif
       1. - t: css
          - sel: body
          - d: 
            - margin: 0
     - hint: List the fonts in `font-family`, separated by a comma. The browser gives `body` a margin of its own, so set it.
  3. - text: The `h1`: centred and shown in capital letters.
     - checks: 
       0. - t: css
          - sel: h1 | body h1
          - d: 
            - text-align: center
       1. - t: css
          - sel: h1 | body h1
          - d: 
            - text-transform: uppercase
     - hint: One property aligns text and another transforms its letters. Both start with `text-`.
  4. - text: The element with the id `intro`: text size 18px, in the colour `#444444`.
     - checks: 
       0. - t: css
          - sel: #intro | p#intro
          - d: 
            - font-size: 18px
       1. - t: css
          - sel: #intro | p#intro
          - d: 
            - color: #444444
     - hint: An id selector starts with `#`. The size is `font-size` and the text colour is just `color`.
  5. - text: Elements with the class `note`: padding of 10px top and bottom and 20px left and right, plus a 4px solid orange border on the left side only.
     - checks: 
       0. - t: css
          - sel: .note | p.note
          - d: 
            - padding: 10px 20px
       1. - t: css
          - sel: .note | p.note
          - d: 
            - border-left: 4px solid orange
     - hint: A class selector starts with a dot. With two padding values, the first is top and bottom. For one side only, the border property has the side in its name.
  6. - text: Links: no underline normally, and underlined while the mouse is over them.
     - checks: 
       0. - t: css
          - sel: a | a:link
          - d: 
            - text-decoration: none
       1. - t: css
          - sel: a:hover
          - d: 
            - text-decoration: underline
     - hint: The underline is `text-decoration`. For the mouse, write a second rule with the `:hover` pseudo-class.
  7. - text: Leave no CSS errors: every rule has its braces, colons and semicolons.
     - checks: 
       0. - t: clean
     - hint: Each declaration is `property: value;` and each rule ends with `}`. The Problems tab gives the line number.
- solution: 
  - styles.css: 
        * {
          box-sizing: border-box;
        }
        
        body {
          font-family: Arial, sans-serif;
          margin: 0;
        }
        
        h1 {
          text-align: center;
          text-transform: uppercase;
        }
        
        #intro {
          font-size: 18px;
          color: #444444;
        }
        
        .note {
          padding: 10px 20px;
          border-left: 4px solid orange;
        }
        
        a {
          text-decoration: none;
        }
        
        a:hover {
          text-decoration: underline;
        }
  - index.html: 
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Study tips</title>
          <link rel="stylesheet" href="styles.css">
        </head>
        <body>
          <h1>Study tips</h1>
          <p id="intro">Small habits beat long nights.</p>
          <p class="note">Quiz 1 covers HTML and CSS.</p>
          <p class="note">Bring your laptop charger.</p>
          <a href="index.html">Read more</a>
        </body>
        </html>
- target: true

### 2

- title: Boxes and zebras
- kind: Write
- intro: Style the customers table in `styles.css`. `index.html` is linked already and can't be edited.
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
             <title>Customers</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             <table id="customers">
               <thead>
                 <tr><th>Name</th><th>City</th></tr>
               </thead>
               <tbody>
                 <tr><td>Sara</td><td>Riyadh</td></tr>
                 <tr><td>Khalid</td><td>Jeddah</td></tr>
                 <tr><td>Noura</td><td>Abha</td></tr>
                 <tr><td>Faisal</td><td>Tabuk</td></tr>
               </tbody>
             </table>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Use the table's id: borders collapsed into one, and as wide as its parent.
     - checks: 
       0. - t: css
          - sel: #customers | table#customers
          - d: 
            - border-collapse: collapse
       1. - t: css
          - sel: #customers | table#customers
          - d: 
            - width: 100%
     - hint: Look for the table's id in `index.html`. The property for the borders is `border-collapse`.
  1. - text: Both `td` and `th`: a 1px solid border in the colour `#dddddd`, and 8px of padding.
     - checks: 
       0. - t: css
          - sel: td | #customers td | table td
          - d: 
            - border: 1px solid #dddddd
       1. - t: css
          - sel: th | #customers th | table th
          - d: 
            - border: 1px solid #dddddd
       2. - t: css
          - sel: td | #customers td | table td
          - d: 
            - padding: 8px
     - hint: One rule can have two selectors with a comma between them. A border is written as width, style, colour.
  2. - text: `th` only: 12px of padding at the top and at the bottom, text aligned left, white text on a `darkgreen` background.
     - checks: 
       0. - t: css
          - sel: th | #customers th | table th
          - d: 
            - padding-top: 12px
            - padding-bottom: 12px
       1. - t: css
          - sel: th | #customers th | table th
          - d: 
            - text-align: left
       2. - t: css
          - sel: th | #customers th | table th
          - d: 
            - color: white | #fff
       3. - t: css
          - sel: th | #customers th | table th
          - d: 
            - background-color: darkgreen
     - hint: `padding-top` and `padding-bottom` change only two sides. Put this rule after the shared one so it wins.
  3. - text: Even rows get the background `#f2f2f2`.
     - checks: 
       0. - t: css
          - sel: ~tr:nth-child\(even\)$
          - d: 
            - background-color: #f2f2f2
          - name: even rows
     - hint: `:nth-child()` accepts the word `even`.
  4. - text: The row under the mouse gets the background `lightyellow`.
     - checks: 
       0. - t: css
          - sel: ~tr:hover$
          - d: 
            - background-color: lightyellow
          - name: a hovered row
     - hint: Use `:hover` on the row (`tr`), not on the cells. If it doesn't show, check that it comes after the rule for even rows.
  5. - text: Leave no CSS errors: every rule has its braces, colons and semicolons.
     - checks: 
       0. - t: clean
     - hint: Each declaration is `property: value;` and each rule ends with `}`. The Problems tab gives the line number.
- solution: 
  - styles.css: 
        #customers {
          border-collapse: collapse;
          width: 100%;
        }
        
        td, th {
          border: 1px solid #dddddd;
          padding: 8px;
        }
        
        th {
          padding-top: 12px;
          padding-bottom: 12px;
          text-align: left;
          color: white;
          background-color: darkgreen;
        }
        
        tr:nth-child(even) {
          background-color: #f2f2f2;
        }
        
        tr:hover {
          background-color: lightyellow;
        }
- target: true

### 3

- title: Book cards with flex and grid
- kind: Write
- intro: Lay out this book shop. Each card is a flex box, and the cards sit in a grid that changes with the screen width.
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
             <title>Book shop</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             <nav class="menu"><a href="#">Books</a><a href="#">Cart</a></nav>
             <section class="books-grid">
               <article class="card"><h2>Dune</h2><p>F. Herbert</p><button>Buy</button></article>
               <article class="card"><h2>Emma</h2><p>J. Austen</p><button>Buy</button></article>
               <article class="card"><h2>Ulysses</h2><p>J. Joyce</p><button>Buy</button></article>
               <article class="card"><h2>Hamlet</h2><p>W. Shakespeare</p><button>Buy</button></article>
             </section>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: `.menu`: a flex container that pushes its links to opposite ends.
     - checks: 
       0. - t: css
          - sel: .menu | nav.menu
          - d: 
            - display: flex
       1. - t: css
          - sel: .menu | nav.menu
          - d: 
            - justify-content: space-between
     - hint: Turn on `display: flex` first. Then `justify-content` places items along the row: which value puts the space between them?
  1. - text: `.card`: a flex container that stacks its content vertically and centres it horizontally.
     - checks: 
       0. - t: css
          - sel: .card | article.card
          - d: 
            - display: flex
       1. - t: css
          - sel: .card | article.card
          - d: 
            - flex-direction: column
       2. - t: css
          - sel: .card | article.card
          - d: 
            - align-items: center
     - hint: Stacking is `flex-direction`. In a column, left to right is the cross axis, and that is `align-items`.
  2. - text: `.card`: rounded corners of 8px and a 1px solid grey border.
     - checks: 
       0. - t: css
          - sel: .card | article.card
          - d: 
            - border-radius: 8px
       1. - t: css
          - sel: .card | article.card
          - d: 
            - border: 1px solid grey | 1px solid gray
     - hint: `border-radius` rounds the corners.
  3. - text: `.books-grid`: a grid container with 20px between the cards.
     - checks: 
       0. - t: css
          - sel: .books-grid | section.books-grid
          - d: 
            - display: grid
       1. - t: css
          - sel: .books-grid | section.books-grid
          - d: 
            - gap: 20px
     - hint: `display: grid`, and the space between the cells is `gap`.
  4. - text: On screens 980px and wider, show three equal columns.
     - checks: 
       0. - t: css
          - sel: .books-grid | section.books-grid
          - d: 
            - grid-template-columns: 1fr 1fr 1fr | repeat(3, 1fr)
          - media: min-width:980px|width>=980px
     - hint: Use `@media` with `min-width`. Three equal columns are three `1fr` in `grid-template-columns`.
  5. - text: On screens from 640px to 979px, show two equal columns.
     - checks: 
       0. - t: css
          - sel: .books-grid | section.books-grid
          - d: 
            - grid-template-columns: 1fr 1fr | repeat(2, 1fr)
          - media: min-width:640px.*max-width:979px|max-width:979px.*min-width:640px|640px<=width<=979px
     - hint: Join two conditions with `and`: one `min-width` and one `max-width`.
  6. - text: On screens 639px and narrower, show one column.
     - checks: 
       0. - t: css
          - sel: .books-grid | section.books-grid
          - d: 
            - grid-template-columns: 1fr | repeat(1, 1fr)
          - media: max-width:639px|width<=639px
     - hint: This one only needs a `max-width`. One column is a single `1fr`.
  7. - text: Leave no CSS errors: every rule has its braces, colons and semicolons.
     - checks: 
       0. - t: clean
     - hint: Each declaration is `property: value;` and each rule ends with `}`. The Problems tab gives the line number.
- solution: 
  - styles.css: 
        .menu {
          display: flex;
          justify-content: space-between;
        }
        
        .card {
          display: flex;
          flex-direction: column;
          align-items: center;
          border: 1px solid grey;
          border-radius: 8px;
        }
        
        .books-grid {
          display: grid;
          gap: 20px;
        }
        
        @media screen and (min-width: 980px) {
          .books-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }
        
        @media screen and (min-width: 640px) and (max-width: 979px) {
          .books-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        @media screen and (max-width: 639px) {
          .books-grid {
            grid-template-columns: 1fr;
          }
        }
- target: true

### 4

- title: Variables in a broken stylesheet
- kind: Fix the bugs
- intro: This stylesheet repeats its colours and has typing mistakes, so parts of it are ignored. Repair it, then use CSS variables.
- files: 
  0. - name: styles.css
     - content: 
           header {
             background-colour: #431c5d;
             color: #e05915
             padding: 4px;
           }
           
           .button {
             background-color: #431c5d;
             color: #e05915;
             border-radius: 5;
           }
           
           footer {
             text-align: middle;
             color: #431c5d;
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>My shop</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             <header><h1>My shop</h1></header>
             <p><a class="button" href="#">Order now</a></p>
             <footer>Open every day</footer>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: In `:root`, define `--main` as `#431c5d` and `--accent` as `#e05915`.
     - checks: 
       0. - t: css
          - sel: :root
          - d: 
            - --main: #431c5d
       1. - t: css
          - sel: :root
          - d: 
            - --accent: #e05915
     - hint: A variable's name starts with two dashes, and it is set like a normal property inside `:root { }`.
  1. - text: `header`: use the variables for its background colour and its text colour, and keep the 4px of padding.
     - checks: 
       0. - t: css
          - sel: header
          - d: 
            - background-color: ~^var\(\s*--main\s*\)$
       1. - t: css
          - sel: header
          - d: 
            - color: ~^var\(\s*--accent\s*\)$
       2. - t: css
          - sel: header
          - d: 
            - padding: 4px
     - hint: Read a variable with `var(--name)`. Two typing mistakes are here too: CSS uses the American spelling of colour, and one line has no semicolon.
  2. - text: `.button`: use the variables for the background and the text, with corners rounded by 5px.
     - checks: 
       0. - t: css
          - sel: .button
          - d: 
            - background-color: ~^var\(\s*--main\s*\)$
       1. - t: css
          - sel: .button
          - d: 
            - color: ~^var\(\s*--accent\s*\)$
       2. - t: css
          - sel: .button
          - d: 
            - border-radius: 5px
     - hint: A number other than 0 needs a unit such as `px`.
  3. - text: `footer`: centred text in the main colour, taken from the variable.
     - checks: 
       0. - t: css
          - sel: footer
          - d: 
            - text-align: center
       1. - t: css
          - sel: footer
          - d: 
            - color: ~^var\(\s*--main\s*\)$
     - hint: `middle` is not a value of `text-align`. Which word means in the centre?
  4. - text: No CSS errors are left in the file.
     - checks: 
       0. - t: clean
     - hint: Count the braces: does the last rule have both?
- solution: 
  - styles.css: 
        :root {
          --main: #431c5d;
          --accent: #e05915;
        }
        
        header {
          background-color: var(--main);
          color: var(--accent);
          padding: 4px;
        }
        
        .button {
          background-color: var(--main);
          color: var(--accent);
          border-radius: 5px;
        }
        
        footer {
          text-align: center;
          color: var(--main);
        }
- target: true
