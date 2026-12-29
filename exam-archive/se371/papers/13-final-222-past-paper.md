# SE371 | Final Exam Past Paper - Term 222

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/13-final-222-past-paper/13-final-222-past-paper.html

## Paper

SE

### SE371 · Final Exam Past Paper - Term 222
180:00

### Explorer

⌄ 13-FINAL-222-PAST-PAPER

question-1 › views › homepage.ejs

____

Question 1 of 5 · Write · 14 marks

### RentATool: home page templates

Final 222, requirements 2 to 6. The 2023 paper builds one website, RentATool, where people rent out their construction tools. Write the home page and the header and footer that both pages share.

The template receives tools; each tool has a code, a name, a category, a price, a description and an image.

### Steps

- header.ejs: a header with the website name RentATool in a level 1 heading. (3 marks) A partial is only a piece of a page. This file needs no doctype and no body.1 mark

- header.ejs: inside the header, a nav with two links. Homepage opens / and Tools Management opens /toolsmanagement. (2 marks) The nav goes inside the header, before its closing tag.2 marks

- footer.ejs: a footer with your contact information, labelled Name, ID and Email. (2 marks) Start the file with the footer tag. Each label is written as text, followed by your information.1 mark

- homepage.ejs: include both partials. Including a partial uses <%-, with a dash, and the path starts at the views folder.2 marks

- homepage.ejs: loop over tools and write one article per tool, with its name in a level 2 heading. Open the loop with <% and forEach, and close it with <% }) %>. The heading prints a value with <%=.2 marks

- Each article also shows the category, the code, the price per day and a button Rent. Each value is printed with <%=, then the variable of your loop, a dot and the property.4 marks

- Each article shows its picture from the folder /img, with the name of the tool as the alternative text. You can print a value inside an attribute too. In src, write the folder first, then print image.1 mark

- Leave no errors: the code runs, the template renders, and every tag is closed. Look in the Problems and Output tabs. In EJS, every <% ... { %> needs a matching <% } %> later.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (5)

Answer numbers count from 0, matching the numbered options.

### 1

- title: RentATool: home page templates
- kind: Write
- intro: 
      Final 222, requirements 2 to 6. The 2023 paper builds one website, RentATool, where people rent out their construction tools. Write the home page and the header and footer that both pages share.
      
      The template receives `tools`; each tool has a `code`, a `name`, a `category`, a `price`, a `description` and an `image`.
- files: 
  0. - name: views/homepage.ejs
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>RentATool</title>
             <link rel="stylesheet" href="/css/styles.css">
           </head>
           <body>
             
           </body>
           </html>
     - locked: false
  1. - name: views/partials/header.ejs
     - locked: false
  2. - name: views/partials/footer.ejs
     - locked: false
- steps: 
  0. - text: `header.ejs`: a `header` with the website name `RentATool` in a level 1 heading. (3 marks)
     - checks: 
       0. - t: el
          - sel: header h1
          - text: RentATool
          - file: views/partials/header.ejs
     - hint: A partial is only a piece of a page. This file needs no doctype and no `body`.
  1. - text: `header.ejs`: inside the `header`, a `nav` with two links. `Homepage` opens `/` and `Tools Management` opens `/toolsmanagement`. (2 marks)
     - checks: 
       0. - t: el
          - sel: header nav a
          - attr: 
            - href: /
          - text: Homepage
          - file: views/partials/header.ejs
       1. - t: el
          - sel: header nav a
          - attr: 
            - href: ~^/toolsmanagement/?$
          - text: Tools Management
          - file: views/partials/header.ejs
     - hint: The `nav` goes inside the `header`, before its closing tag.
  2. - text: `footer.ejs`: a `footer` with your contact information, labelled `Name`, `ID` and `Email`. (2 marks)
     - checks: 
       0. - t: el
          - sel: footer
          - text: ~name.*id\b.*email
          - file: views/partials/footer.ejs
     - hint: Start the file with the `footer` tag. Each label is written as text, followed by your information.
  3. - text: `homepage.ejs`: include both partials.
     - checks: 
       0. - t: raw
          - re: <%-\s*include\(\s*[\"'`](\./)?partials/header(\.ejs)?[\"'`]
          - miss: This page does not include partials/header.
          - file: views/homepage.ejs
       1. - t: raw
          - re: <%-\s*include\(\s*[\"'`](\./)?partials/footer(\.ejs)?[\"'`]
          - miss: This page does not include partials/footer.
          - file: views/homepage.ejs
     - hint: Including a partial uses `<%-`, with a dash, and the path starts at the `views` folder.
  4. - text: `homepage.ejs`: loop over `tools` and write one `article` per tool, with its name in a level 2 heading.
     - checks: 
       0. - t: el
          - sel: article
          - n: 3
          - max: 3
          - file: views/homepage.ejs
       1. - t: el
          - sel: article h2
          - text: ~^(firman 5000w petrol generator|dewalt 10-in table saw|craftsman angle grinder)$
          - n: 3
          - file: views/homepage.ejs
     - hint: Open the loop with ` `. The heading prints a value with `<%=`.
  5. - text: Each article also shows the category, the code, the price per day and a button `Rent`.
     - checks: 
       0. - t: el
          - sel: article
          - text: ~(power|saw|hand) tools
          - n: 3
          - file: views/homepage.ejs
       1. - t: el
          - sel: article
          - text: ~(fpg7800e2|dwe7491rs|cmcg400b)
          - n: 3
          - file: views/homepage.ejs
       2. - t: el
          - sel: article
          - text: ~(412|558|120)
          - n: 3
          - file: views/homepage.ejs
       3. - t: el
          - sel: article button
          - text: Rent
          - n: 3
          - file: views/homepage.ejs
     - hint: Each value is printed with `<%=`, then the variable of your loop, a dot and the property.
  6. - text: Each article shows its picture from the folder `/img`, with the name of the tool as the alternative text.
     - checks: 
       0. - t: el
          - sel: article img
          - attr: 
            - src: ~^/img/\w+\.jpg$
            - alt: ~^(firman 5000w petrol generator|dewalt 10-in table saw|craftsman angle grinder)$
          - n: 3
          - file: views/homepage.ejs
     - hint: You can print a value inside an attribute too. In `src`, write the folder first, then print `image`.
  7. - text: Leave no errors: the code runs, the template renders, and every tag is closed.
     - checks: 
       0. - t: clean
     - hint: Look in the Problems and Output tabs. In EJS, every ` ` needs a matching ` ` later.
- solution: 
  - views/homepage.ejs: 
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>RentATool</title>
          <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
          <%- include("partials/header") %>
          <main class="tools">
            <% tools.forEach((tool) => { %>
              <article class="tool">
                <p><%= tool.category %></p>
                <h2><%= tool.name %></h2>
                <p><%= tool.code %></p>
                <p><%= tool.price %> SAR / day</p>
                <img src="/img/<%= tool.image %>" alt="<%= tool.name %>">
                <p><%= tool.description %></p>
                <button>Rent</button>
              </article>
            <% }) %>
          </main>
          <%- include("partials/footer") %>
        </body>
        </html>
  - views/partials/header.ejs: 
        <header>
          <h1>RentATool</h1>
          <nav>
            <a href="/">Homepage</a>
            <a href="/toolsmanagement">Tools Management</a>
          </nav>
        </header>
  - views/partials/footer.ejs: 
        <footer>
          <p>Name: Student Name</p>
          <p>ID: 220345678</p>
          <p>Email: 220345678@example.com</p>
        </footer>
- ejsData: 
  - tools: 
    0. - code: FPG7800E2
       - name: Firman 5000W Petrol Generator
       - category: power tools
       - price: 412
       - description: 13 HP generator
       - image: firman.jpg
    1. - code: DWE7491RS
       - name: DEWALT 10-in Table Saw
       - category: saw tools
       - price: 558
       - description: Saw with a rolling stand
       - image: dewalt.jpg
    2. - code: CMCG400B
       - name: CRAFTSMAN Angle Grinder
       - category: hand tools
       - price: 120
       - description: 20-volt cordless grinder
       - image: craftsman.jpg
- points: 12

### 2

- title: RentATool: responsive cards and table
- kind: Write
- intro: 
      Final 222, requirements 5, 7 and 13. The 2023 paper builds one website, RentATool, where people rent out their construction tools. Style its cards and its table.
      
      The paper lets you choose your colours and also allows Bootstrap. The colours below are the ones in its pictures. `index.html` is linked already and can't be edited.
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
             <title>RentATool</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             <header>
               <h1>RentATool</h1>
             </header>
             <main class="tools">
               <article class="tool">
                 <h2>Firman 5000W Petrol Generator</h2>
                 <p>412 SAR / day</p>
                 <button>Rent</button>
               </article>
               <article class="tool">
                 <h2>DEWALT 10-in Table Saw</h2>
                 <p>558 SAR / day</p>
                 <button>Rent</button>
               </article>
               <article class="tool">
                 <h2>CRAFTSMAN Angle Grinder</h2>
                 <p>120 SAR / day</p>
                 <button>Rent</button>
               </article>
             </main>
             <table>
               <thead><tr><th>Code</th><th>Name</th></tr></thead>
               <tbody>
                 <tr><td>FPG7800E2</td><td>Firman 5000W Petrol Generator</td></tr>
                 <tr><td>DWE7491RS</td><td>DEWALT 10-in Table Saw</td></tr>
               </tbody>
             </table>
             <footer>Student name, ID and email</footer>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: `header` and `footer`: the background `burlywood` and centred text.
     - checks: 
       0. - t: css
          - sel: header
          - d: 
            - background-color: burlywood
            - text-align: center
       1. - t: css
          - sel: footer
          - d: 
            - background-color: burlywood
            - text-align: center
     - hint: Two selectors can share one rule: separate them with a comma.
  1. - text: `.tools`: a grid with three columns of equal width and a gap of 16px. This is the layout for larger screens.
     - checks: 
       0. - t: css
          - sel: .tools | main.tools | main
          - d: 
            - display: grid
       1. - t: css
          - sel: .tools | main.tools | main
          - d: 
            - grid-template-columns: 1fr 1fr 1fr | repeat(3, 1fr) | ~^\s*(33(\.3+)?%\s*){3}$ | ~^repeat\(3,\s*33(\.3+)?%\)$
       2. - t: css
          - sel: .tools | main.tools | main
          - d: 
            - gap: 16px
     - hint: Three equal columns: `grid-template-columns` with the unit `fr`. The space between them is `gap`.
  2. - text: `.tool`: a solid border 1px thick, and 16px of padding.
     - checks: 
       0. - t: css
          - sel: .tool | article | article.tool | .tools .tool
          - d: 
            - border-width: 1px
            - border-style: solid
       1. - t: css
          - sel: .tool | article | article.tool | .tools .tool
          - d: 
            - padding: 16px
     - hint: `border` can take the width, the style and the colour together.
  3. - text: On small screens, up to 780px wide, the grid has only one column, so there is one card per row. Use a media query with `max-width`. (2 marks)
     - checks: 
       0. - t: css
          - sel: .tools | main.tools | main
          - d: 
            - grid-template-columns: 1fr | auto | 100%
          - media: max-width:(780|779)(\.\d+)?px|width<=?780px
     - hint: Inside the `@media` block, write the `.tools` rule again with one column only.
  4. - text: `table`: as wide as the page, with collapsed borders. (4 marks for the table's style)
     - checks: 
       0. - t: css
          - sel: table
          - d: 
            - width: 100%
       1. - t: css
          - sel: table
          - d: 
            - border-collapse: collapse
     - hint: The property that joins the borders of neighbouring cells is `border-collapse`.
  5. - text: The header cells have the background `burlywood` and white text, and all cells have 8px of padding.
     - checks: 
       0. - t: css
          - sel: th | table th | thead th
          - d: 
            - background-color: burlywood
            - color: white
       1. - t: css
          - sel: th | table th | thead th
          - d: 
            - padding: 8px
       2. - t: css
          - sel: td | table td | tbody td
          - d: 
            - padding: 8px
     - hint: Use one rule for `th` and `td` together, and one more only for `th`.
  6. - text: Leave no CSS errors: every rule has its braces, colons and semicolons.
     - checks: 
       0. - t: clean
     - hint: Each declaration is `property: value;` and each rule ends with `}`. The Problems tab gives the line number.
- solution: 
  - styles.css: 
        header,
        footer {
          background-color: burlywood;
          text-align: center;
        }
        
        .tools {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        
        .tool {
          border: 1px solid black;
          padding: 16px;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
        }
        
        th,
        td {
          padding: 8px;
        }
        
        th {
          background-color: burlywood;
          color: white;
        }
        
        @media screen and (max-width: 780px) {
          .tools {
            grid-template-columns: 1fr;
          }
        }
- target: true
- points: 9

### 3

- title: RentATool: check the form in JavaScript
- kind: Write
- intro: Final 222, requirement 9 (4 marks). The 2023 paper builds one website, RentATool, where people rent out their construction tools. Before the Add Tool form is sent, check it in the browser. The paper asks to verify only that `code`, `name` and `category` are not empty.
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
             <title>Tools management</title>
           </head>
           <body>
             <p id="error"></p>
             <form id="add_tool" action="/tools" method="post" novalidate>
               <label for="code">Code</label> <input type="text" id="code" name="code">
               <label for="name">Name</label> <input type="text" id="name" name="name">
               <label for="category">Category</label>
               <select id="category" name="category">
                 <option value="">Choose a category</option>
                 <option value="power tools">power tools</option>
                 <option value="hand tools">hand tools</option>
               </select>
               <button>Add Tool</button>
             </form>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Listen for the `submit` event of the form `add_tool`.
     - checks: 
       0. - t: code
          - node: CallExpression | AssignmentExpression
          - re: ^[^{]*(addEventListener\(.submit|onsubmit=)
          - miss: No submit listener was found.
     - hint: The event belongs to the form, not to the button.
  1. - text: If the code, the name or the category is empty, stop the form.
     - checks: 
       0. - t: run
          - js: return [["", "Saw", "hand tools"], ["A1", "", "hand tools"], ["A1", "Saw", ""]].map(v => { $("#code").value = v[0]; $("#name").value = v[1]; $("#category").value = v[2]; return fire("#add_tool", "submit").defaultPrevented; });
          - want: true | true | true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: stopping a form with no code, no name, no category
     - hint: Compare each field's `value` with an empty text. The event object has a method that stops the form.
  2. - text: In that case, show a message in `error`.
     - checks: 
       0. - t: run
          - js: $("#error").textContent = ""; $("#code").value = ""; $("#name").value = "Saw"; $("#category").value = "hand tools"; fire("#add_tool", "submit"); return $("#error").textContent.trim() !== "";
          - want: true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: a message is shown
     - hint: Set the `textContent` of the element with the id `error`.
  3. - text: If the three fields are filled, let the form be sent and leave `error` empty, even after an earlier mistake.
     - checks: 
       0. - t: run
          - js: $("#code").value = ""; $("#name").value = "Saw"; $("#category").value = "hand tools"; var a = fire("#add_tool", "submit").defaultPrevented; $("#code").value = "A1"; return [a, fire("#add_tool", "submit").defaultPrevented, $("#error").textContent.trim()];
          - want: true | false | 
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: [bad form stopped, good form stopped, message]
     - hint: Empty the message at the start of your function, before you check anything.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - index.js: 
        const form = document.querySelector("#add_tool");
        const error = document.querySelector("#error");
        
        form.addEventListener("submit", (e) => {
          const code = document.querySelector("#code").value.trim();
          const name = document.querySelector("#name").value.trim();
          const category = document.querySelector("#category").value;
        
          error.textContent = "";
        
          if (code === "" || name === "" || category === "") {
            e.preventDefault();
            error.textContent = "Code, name and category are required";
          }
        });
- run: 
  - main: index.js
  - kind: dom
  - page: index.html
- points: 4

### 4

- title: RentATool: tools management page
- kind: Write
- intro: 
      Final 222, requirements 8, 11 and 12. The 2023 paper builds one website, RentATool, where people rent out their construction tools. Write the page that adds a tool and lists them all.
      
      The template receives `error` (a text), `categories` (an array of texts) and `tools`, each with a `code`, `name`, `price`, `category`, `description` and `image`.
- files: 
  0. - name: views/toolsmanagement.ejs
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Tools management</title>
           </head>
           <body>
             <%- include("partials/header") %>
             <main>
           
             </main>
             <%- include("partials/footer") %>
           </body>
           </html>
     - locked: false
  1. - name: views/partials/header.ejs
     - content: 
           <header>
             <h1>RentATool</h1>
           </header>
     - locked: true
  2. - name: views/partials/footer.ejs
     - content: 
           <footer>
             <p>Name, ID and email</p>
           </footer>
     - locked: true
- steps: 
  0. - text: At the top of `main`, show the text of `error` in a `p` with the class `error`.
     - checks: 
       0. - t: el
          - sel: main p.error
          - text: ~^couldn.t save data
     - hint: Print the value with `<%=` inside the paragraph. No `if` is needed.
  1. - text: Under it, add a form that sends its data to `/tools` with `post`.
     - checks: 
       0. - t: el
          - sel: main form
          - attr: 
            - action: /tools
            - method: post
     - hint: The address goes in `action`, and the way it is sent in `method`.
  2. - text: The form has the fields `code`, `name`, `price` and `image`, a text area `description` and a drop-down list `category`, each linked to its label. The image is only a text.
     - checks: 
       0. - t: el
          - sel: form input[name="code"]
       1. - t: el
          - sel: form input[name="name"]
       2. - t: el
          - sel: form input[name="price"]
          - attr: 
            - type: number
       3. - t: el
          - sel: form input[name="image"]
       4. - t: el
          - sel: form textarea[name="description"]
       5. - t: el
          - sel: form select[name="category"]
       6. - t: fn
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
     - hint: Every field needs a `name` for the server and an `id` for its label. The price is a `number` field.
  3. - text: HTML validation: `code`, `name` and `category` are required, and the price can't be below 0. (2 marks)
     - checks: 
       0. - t: el
          - sel: form [name="code"]
          - attr: 
            - required: true
       1. - t: el
          - sel: form [name="name"]
          - attr: 
            - required: true
       2. - t: el
          - sel: form [name="category"]
          - attr: 
            - required: true
       3. - t: el
          - sel: form [name="price"]
          - attr: 
            - min: 0
     - hint: Three fields get `required`. The lowest price is the attribute `min`.
  4. - text: Fill the drop-down list from `categories`.
     - checks: 
       0. - t: el
          - sel: form select option
          - attr: 
            - value: ~^(power|saw|hand) tools$
          - text: ~^(power|saw|hand) tools$
          - n: 3
     - hint: Loop over `categories` inside the `select`. Print the text twice: in `value` and between the tags.
  5. - text: Add a table with the headings `Code`, `Name`, `Price`, `Category`, `Description` and `Image`.
     - checks: 
       0. - t: el
          - sel: table th
          - text: ~^(code|name|price|category|description|image)\b
          - n: 6
     - hint: The headings are `th` cells in a `tr` inside `thead`.
  6. - text: The table shows all the tools, one row per tool. (4 marks)
     - checks: 
       0. - t: el
          - sel: table td
          - text: ~^(fpg7800e2|dwe7491rs|cmcg400b)$
          - n: 3
       1. - t: el
          - sel: table td
          - text: ~^(firman 5000w petrol generator|dewalt 10-in table saw|craftsman angle grinder)$
          - n: 3
       2. - t: el
          - sel: table td
          - text: ~^(power tools|saw tools|hand tools)$
          - n: 3
       3. - t: el
          - sel: table td
          - text: ~^(412|558|120)\b
          - n: 3
     - hint: Loop over `tools` inside the `tbody`, and write the whole `tr` inside the loop.
  7. - text: Leave no errors: the code runs, the template renders, and every tag is closed.
     - checks: 
       0. - t: clean
     - hint: Look in the Problems and Output tabs. In EJS, every ` ` needs a matching ` ` later.
- solution: 
  - views/toolsmanagement.ejs: 
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Tools management</title>
        </head>
        <body>
          <%- include("partials/header") %>
          <main>
            <p class="error"><%= error %></p>
        
            <form action="/tools" method="post">
              <label for="code">Code:</label>
              <input type="text" id="code" name="code" required>
        
              <label for="name">Name:</label>
              <input type="text" id="name" name="name" required>
        
              <label for="price">Price per day:</label>
              <input type="number" id="price" name="price" min="0">
        
              <label for="category">Category:</label>
              <select id="category" name="category" required>
                <% categories.forEach((category) => { %>
                  <option value="<%= category %>"><%= category %></option>
                <% }) %>
              </select>
        
              <label for="description">Description:</label>
              <textarea id="description" name="description"></textarea>
        
              <label for="image">Image:</label>
              <input type="text" id="image" name="image">
        
              <button>Add Tool</button>
            </form>
        
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Price (SAR per day)</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Image File</th>
                </tr>
              </thead>
              <tbody>
                <% tools.forEach((tool) => { %>
                  <tr>
                    <td><%= tool.code %></td>
                    <td><%= tool.name %></td>
                    <td><%= tool.price %></td>
                    <td><%= tool.category %></td>
                    <td><%= tool.description %></td>
                    <td><%= tool.image %></td>
                  </tr>
                <% }) %>
              </tbody>
            </table>
          </main>
          <%- include("partials/footer") %>
        </body>
        </html>
- ejsData: 
  - error: Couldn't save data.
  - categories: power tools | saw tools | hand tools
  - tools: 
    0. - code: FPG7800E2
       - name: Firman 5000W Petrol Generator
       - category: power tools
       - price: 412
       - description: 13 HP generator
       - image: firman.jpg
    1. - code: DWE7491RS
       - name: DEWALT 10-in Table Saw
       - category: saw tools
       - price: 558
       - description: Saw with a rolling stand
       - image: dewalt.jpg
    2. - code: CMCG400B
       - name: CRAFTSMAN Angle Grinder
       - category: hand tools
       - price: 120
       - description: 20-volt cordless grinder
       - image: craftsman.jpg
- points: 10

### 5

- title: RentATool: server and database
- kind: Write
- intro: 
      Final 222, requirements 1, 10, 11 and 12. The 2023 paper builds one website, RentATool, where people rent out their construction tools. Write the three routes of `app.js`.
      
      In 2023 the course used MongoDB with mongoose. This version uses MySQL with Sequelize, as the course does now; the routes are the same. The paper also gives marks for the setup: `npm init -y`, `npm install express ejs dotenv sequelize mysql2` and the `.env` file. That part is done for you here.
- files: 
  0. - name: app.js
     - content: 
           const express = require("express");
           require("dotenv").config();
           const db = require("./config/database");
           const { Tool } = require("./model/tool");
           const categories = ["power tools", "saw tools", "hand tools"];
           
           const app = express();
           app.use(express.static("public"));
           app.use(express.urlencoded({ extended: false }));
           app.set("view engine", "ejs");
           
           // homepage get route
           app.get("/", (request, response) => {
           
           });
           
           // toolsmanagement get route
           app.get("/toolsmanagement", (request, response) => {
           
           });
           
           // add Tool route
           app.post("/tools", (request, response) => {
           
           });
           
           app.listen(process.env.PORT, async () => {
             await db.connectToDB();
             console.log(`Server is listening at http://localhost:${process.env.PORT}`);
           });
     - locked: false
  1. - name: model/tool.js
     - content: 
           const db = require("../config/database");
           const { DataTypes } = require("sequelize");
           
           const Tool = db.sequelize.define("Tool", {
             code: { type: DataTypes.STRING, allowNull: false },
             name: { type: DataTypes.STRING, allowNull: false },
             category: { type: DataTypes.STRING, allowNull: false },
             price: { type: DataTypes.INTEGER },
             description: { type: DataTypes.STRING },
             image: { type: DataTypes.STRING }
           });
           
           module.exports = { Tool };
     - locked: true
  2. - name: config/database.js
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
  3. - name: .env
     - content: PORT=3000
     - locked: true
- steps: 
  0. - text: `GET /` renders `homepage` with all the tools of the database, under the name `tools`. (3 marks for the two pages)
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/"); return [r.view, r.data && r.data.tools && r.data.tools.map(t => t.code)];
          - want: 
            0. homepage
            1. FPG7800E2 | DWE7491RS | CMCG400B
          - at: ~^app\.get\(././?.,
          - say: [view, codes] for GET /
     - hint: `findAll` gives a promise, so the handler is `async` and you `await` it. Then `response.render`.
  1. - text: `GET /toolsmanagement` renders `toolsmanagement` with `tools`, `categories` and an empty `error`.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/toolsmanagement"), d = r.data || {}; return [r.view, d.tools && d.tools.length, d.categories && d.categories.length, d.error];
          - want: toolsmanagement | 3 | 3 | 
          - at: ~^app\.get\(./toolsmanagement
          - say: [view, tools, categories, error] for GET /toolsmanagement
     - hint: Same as the first route, with three properties in the object. The categories are at the top of the file.
  2. - text: `POST /tools` adds the tool sent by the form to the database. (6 marks)
     - checks: 
       0. - t: run
          - js: await req("POST", "/tools", { code: "GBH18V", name: "Bosch Rotary Hammer", category: "hand tools", price: 150, description: "18V", image: "bosch.jpg" }, "form"); var t = await __models.Tool.findOne({ where: { code: "GBH18V" } }); return t && [t.name, t.category, Number(t.price), t.image];
          - want: Bosch Rotary Hammer | hand tools | 150 | bosch.jpg
          - at: ~^app\.post\(
          - say: the saved tool after POST /tools
     - hint: The form's values are in `request.body`. Then `build` and `save`, or `create`, with `await`.
  3. - text: After adding, the user sees the management page again, with the new tool in the table: render it with the new list, or redirect to it. (4 marks)
     - checks: 
       0. - t: run
          - js: var n = __models.Tool.rows.length, r = await req("POST", "/tools", { code: "GBH18V", name: "Bosch Rotary Hammer", category: "hand tools", price: 150, description: "18V", image: "bosch.jpg" }, "form"); if (r.location) return /^\/toolsmanagement\/?$/.test(r.location); return r.view === "toolsmanagement" && !!r.data.tools && r.data.tools.length === n + 1;
          - want: true
          - at: ~^app\.post\(
          - say: the page comes back with the new tool
     - hint: Get the list again after saving. The old list does not have the new tool.
  4. - text: If saving fails, catch the error and render `toolsmanagement` again with the `error` text `Couldn't save data.` (2 marks)
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/tools", { name: "No code" }, "form"); return [r.view, /save/i.test((r.data && r.data.error) || "")];
          - want: toolsmanagement | true
          - at: ~^app\.post\(
          - say: [view, error is shown] for a tool with no code
       1. - t: code
          - node: TryStatement
          - re: .
          - miss: No try and catch was found.
          - at: ~^app\.post\(
     - hint: The saving goes inside `try`. The `catch` still needs `tools` and `categories` for the page.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
        const express = require("express");
        require("dotenv").config();
        const db = require("./config/database");
        const { Tool } = require("./model/tool");
        const categories = ["power tools", "saw tools", "hand tools"];
        
        const app = express();
        app.use(express.static("public"));
        app.use(express.urlencoded({ extended: false }));
        app.set("view engine", "ejs");
        
        // homepage get route
        app.get("/", async (request, response) => {
          const tools = await Tool.findAll();
          response.render("homepage", { tools: tools });
        });
        
        // toolsmanagement get route
        app.get("/toolsmanagement", async (request, response) => {
          const tools = await Tool.findAll();
          response.render("toolsmanagement", { tools: tools, categories: categories, error: "" });
        });
        
        // add Tool route
        app.post("/tools", async (request, response) => {
          const { code, name, category, price, description, image } = request.body;
          let error = "";
          try {
            const tool = Tool.build({ code, name, category, price, description, image });
            await tool.save();
          } catch (e) {
            error = "Couldn't save data.";
          }
          const tools = await Tool.findAll();
          response.render("toolsmanagement", { tools: tools, categories: categories, error: error });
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
  - modules: 
    - tool: 
          module.exports = { Tool: makeModel("Tool", { code: { type: "STRING", allowNull: false }, name: { type: "STRING", allowNull: false }, category: { type: "STRING", allowNull: false }, price: { type: "INTEGER" }, description: { type: "STRING" }, image: { type: "STRING" } }, {}, [
            { code: "FPG7800E2", name: "Firman 5000W Petrol Generator", category: "power tools", price: 412, description: "13 HP generator", image: "firman.jpg" },
            { code: "DWE7491RS", name: "DEWALT 10-in Table Saw", category: "saw tools", price: 558, description: "Saw with a rolling stand", image: "dewalt.jpg" },
            { code: "CMCG400B", name: "CRAFTSMAN Angle Grinder", category: "hand tools", price: 120, description: "20-volt cordless grinder", image: "craftsman.jpg" }
          ]) };
- points: 15
