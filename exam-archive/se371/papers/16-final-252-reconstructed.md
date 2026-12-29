# SE371 | Final Exam Term 252 - Student Reconstruction

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/16-final-252-reconstructed/16-final-252-reconstructed.html

## Paper

SE

### SE371 · Final Exam Term 252 - Student Reconstruction
180:00

### Explorer

⌄ 16-FINAL-252-RECONSTRUCTED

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

 <title>My Website</title>

 <link rel="stylesheet" href="styles.css">

</head>

<body>

</body>

____

Question 1 of 4 · Write · 21 marks

### A page with three cards

Question 1 (8 points, estimated). Build a page with a header, a navigation bar, three cards and a footer, as in the expected output.

This paper was rebuilt by a student from their own answers to the 252 final, so the wording and the marks are not official. The paper puts the CSS in <style> tags. Here it goes in styles.css, which the page already links.

### Steps

- Add a header with the site title My Website, a nav with the links Home, About and Contact, a main and a footer with some text. Four tags directly in the body, one after the other. The links go inside the nav.4 marks

- In main, add three elements with the class card. Three section or div tags side by side in main, with the same class.1 mark

- Card 1: a form with a fieldset whose legend is Personal information:. It has a name (text), an email and a submit button, and each field has its label. The legend is the first thing inside the fieldset. A label's for equals the field's id.5 marks

- Card 2: the heading Services and an unordered list with Web Design, Web Development and SEO. A bulleted list is ul, with one li per service.2 marks

- Card 3: the image user-profile.jpg with an alternative text, the caption this is a simple profile card and a button follow. img needs src and alt. The caption can be a p.3 marks

- CSS: main is a grid with three columns of equal width. Turn on grid with display. Then grid-template-columns takes one value per column.2 marks

- CSS: the header, the nav and the footer each have a background colour. The property is background-color. Any colour you like is fine.3 marks

- Leave no errors in your code: every tag, quote and bracket is closed and spelled right. Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: A page with three cards
- kind: Write
- intro: 
      Question 1 (8 points, estimated). Build a page with a header, a navigation bar, three cards and a footer, as in the expected output.
      
      This paper was rebuilt by a student from their own answers to the 252 final, so the wording and the marks are not official. The paper puts the CSS in `<style>` tags. Here it goes in `styles.css`, which the page already links.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>My Website</title>
             <link rel="stylesheet" href="styles.css">
           </head>
           <body>
             
           </body>
           </html>
     - locked: false
  1. - name: styles.css
     - locked: false
- steps: 
  0. - text: Add a `header` with the site title `My Website`, a `nav` with the links `Home`, `About` and `Contact`, a `main` and a `footer` with some text.
     - checks: 
       0. - t: el
          - sel: header h1, header h2, header p
          - text: My Website
       1. - t: el
          - sel: nav a
          - text: ~^(home|about|contact)$
          - n: 3
       2. - t: el
          - sel: body main
       3. - t: el
          - sel: body footer
          - text: ~\w
     - hint: Four tags directly in the `body`, one after the other. The links go inside the `nav`.
  1. - text: In `main`, add three elements with the class `card`.
     - checks: 
       0. - t: el
          - sel: main .card
          - n: 3
          - max: 3
     - hint: Three `section` or `div` tags side by side in `main`, with the same `class`.
  2. - text: Card 1: a form with a `fieldset` whose legend is `Personal information:`. It has a name (text), an email and a submit button, and each field has its label.
     - checks: 
       0. - t: el
          - sel: .card form fieldset legend
          - text: ~^personal information:?$
       1. - t: el
          - sel: .card form input[type="text"], .card form input:not([type])
          - miss: The form has no text field for the name.
       2. - t: el
          - sel: .card form input[type="email"]
       3. - t: el
          - sel: .card form input[type="submit"], .card form button[type="submit"], .card form button:not([type])
          - miss: No button submits the form.
       4. - t: fn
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
     - hint: The `legend` is the first thing inside the `fieldset`. A label's `for` equals the field's `id`.
  3. - text: Card 2: the heading `Services` and an unordered list with `Web Design`, `Web Development` and `SEO`.
     - checks: 
       0. - t: el
          - sel: .card h1, .card h2, .card h3
          - text: Services
       1. - t: el
          - sel: .card ul li
          - text: ~^(web design|web development|seo)$
          - n: 3
     - hint: A bulleted list is `ul`, with one `li` per service.
  4. - text: Card 3: the image `user-profile.jpg` with an alternative text, the caption `this is a simple profile card` and a button `follow`.
     - checks: 
       0. - t: el
          - sel: .card img
          - attr: 
            - src: ~^(\./)?user-profile\.jpg$
            - alt: ~\S
       1. - t: el
          - sel: .card p, .card figcaption
          - text: ~this is a simple profile card
       2. - t: el
          - sel: .card button
          - text: follow
     - hint: `img` needs `src` and `alt`. The caption can be a `p`.
  5. - text: CSS: `main` is a grid with three columns of equal width.
     - checks: 
       0. - t: css
          - sel: main
          - d: 
            - display: grid
          - file: styles.css
       1. - t: css
          - sel: main
          - d: 
            - grid-template-columns: 
              0. 1fr 1fr 1fr
              1. repeat(3, 1fr)
              2. ~^\s*(33(\.3+)?%\s*){3}$
              3. ~^repeat\(3,\s*33(\.3+)?%\)$
              4. auto auto auto
              5. repeat(3, auto)
          - file: styles.css
     - hint: Turn on `grid` with `display`. Then `grid-template-columns` takes one value per column.
  6. - text: CSS: the `header`, the `nav` and the `footer` each have a background colour.
     - checks: 
       0. - t: css
          - sel: header
          - d: 
            - background-color: true
          - file: styles.css
       1. - t: css
          - sel: nav
          - d: 
            - background-color: true
          - file: styles.css
       2. - t: css
          - sel: footer
          - d: 
            - background-color: true
          - file: styles.css
     - hint: The property is `background-color`. Any colour you like is fine.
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
          <title>My Website</title>
          <link rel="stylesheet" href="styles.css">
        </head>
        <body>
          <header>
            <h1>My Website</h1>
          </header>
          <nav>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
          <main>
            <section class="card">
              <h2>Contact Us</h2>
              <form action="#" method="post">
                <fieldset>
                  <legend>Personal information:</legend>
                  <label for="name">Name:</label>
                  <input type="text" id="name" name="name">
                  <label for="email">Email:</label>
                  <input type="email" id="email" name="email">
                  <input type="submit" value="Submit">
                </fieldset>
              </form>
            </section>
            <section class="card">
              <h2>Services</h2>
              <ul>
                <li>Web Design</li>
                <li>Web Development</li>
                <li>SEO</li>
              </ul>
            </section>
            <section class="card">
              <img src="user-profile.jpg" alt="Profile picture">
              <p>this is a simple profile card</p>
              <button type="button">follow</button>
            </section>
          </main>
          <footer>
            <p>Footer Content</p>
          </footer>
        </body>
        </html>
  - styles.css: 
        header,
        nav,
        footer {
          padding: 16px;
          text-align: center;
          color: white;
        }
        
        header {
          background-color: #4b49b6;
        }
        
        nav {
          background-color: #1f2a44;
        }
        
        nav a {
          margin: 0 16px;
          color: white;
        }
        
        main {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          padding: 30px;
        }
        
        .card {
          padding: 20px;
          border: 1px solid #ccc;
          border-radius: 6px;
        }
        
        footer {
          background-color: #1f2a44;
        }
- target: true
- points: 8

### 2

- title: Event registration form
- kind: Write
- intro: 
      Question 2 (8 points, estimated): drop-down 4, email 3, reset 1. Make the form work with JavaScript only.
      
      This paper was rebuilt by a student from their own answers to the 252 final, so the wording and the marks are not official. The page gives an empty `span` with the id `email_error` for the message.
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
             <title>Event Registration Form</title>
             <style>input.error { background-color: #fee2e2; border-color: #dc2626; }</style>
           </head>
           <body>
             <h2>Event Registration</h2>
             <form id="registration_form">
               <label for="name">Full Name</label>
               <input type="text" id="name" name="name" required>
               <label for="email">Email</label>
               <input type="text" id="email" name="email">
               <span id="email_error"></span>
               <label><input type="radio" id="technical" name="event_type" value="technical"> Technical</label>
               <label><input type="radio" id="cultural" name="event_type" value="cultural"> Cultural</label>
               <label for="event_list">Select Event Session</label>
               <select id="event_list"></select>
               <input type="submit">
               <input type="reset">
             </form>
             <script src="script.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: When the user chooses `Technical`, the list `event_list` offers `Hackathon` and `Web Development Contest`.
     - checks: 
       0. - t: run
          - js: var pick = id => { $(id).checked = true; ["click", "input", "change"].forEach(t => fire(id, t)); return $$("#event_list option").map(o => o.textContent.trim()); }; return pick("#technical");
          - want: Hackathon | Web Development Contest
          - at: ~addEventListener\(.(change|click|input)
          - say: the options for Technical
     - hint: Listen for `change` on the radio button. Create an `option` for each event and append it to the list.
  1. - text: When the user chooses `Cultural`, it offers `Photography Contest` and `Talent Show`. The earlier options are replaced, not kept.
     - checks: 
       0. - t: run
          - js: var pick = id => { $(id).checked = true; ["click", "input", "change"].forEach(t => fire(id, t)); return $$("#event_list option").map(o => o.textContent.trim()); }; pick("#technical"); return pick("#cultural");
          - want: Photography Contest | Talent Show
          - at: ~addEventListener\(.(change|click|input)
          - say: the options for Cultural after Technical
     - hint: Empty the list before you add the new options.
  2. - text: When the form is submitted, check the email with `/^[a-zA-Z0-9_\-\.]+@psu\.edu\.sa$/`. An invalid email stops the form; a valid one does not.
     - checks: 
       0. - t: run
          - js: return ["abdullah@gmail.com", "test@psu.com", "plain text", "jane.doe@psu.edu.sa"].map(v => { $("#email").value = v; return fire("#registration_form", "submit").defaultPrevented; });
          - want: true | true | true | false
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: whether each email is stopped: two wrong domains, plain text, a PSU email
       1. - t: code
          - node: Literal
          - re: ^/.*psu
          - miss: The regular expression from the paper was not found.
     - hint: The regular expression has the method `test`. Stop the form only when it fails.
  3. - text: An invalid email also gets the class `error`, and `email_error` shows a message.
     - checks: 
       0. - t: run
          - js: $("#email_error").textContent = ""; $("#email").value = "abdullah@gmail.com"; fire("#registration_form", "submit"); return [$("#email").classList.contains("error"), $("#email_error").textContent.trim() !== ""];
          - want: true | true
          - at: ~^[^{]*(addEventListener\(.submit|onsubmit=)
          - say: [has the class error, shows a message]
     - hint: Use `classList` on the field and `textContent` on the `span`.
  4. - text: When the user goes back into the email field, the class and the message disappear.
     - checks: 
       0. - t: run
          - js: $("#email").value = "abdullah@gmail.com"; fire("#registration_form", "submit"); var a = $("#email").classList.contains("error"); fire("#email", "focus"); fire("#email", "focusin"); return [a, $("#email").classList.contains("error"), $("#email_error").textContent.trim()];
          - want: true | false | 
          - at: ~addEventListener\(.focus
          - say: [class before, class after, message after]
     - hint: The event is `focus`. Undo the two things you did for the error.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - script.js: 
        const form = document.querySelector("#registration_form");
        const email = document.querySelector("#email");
        const emailError = document.querySelector("#email_error");
        const eventList = document.querySelector("#event_list");
        
        const events = {
          technical: ["Hackathon", "Web Development Contest"],
          cultural: ["Photography Contest", "Talent Show"]
        };
        
        document.querySelectorAll('input[name="event_type"]').forEach((radio) => {
          radio.addEventListener("change", () => {
            eventList.innerHTML = "";
            events[radio.value].forEach((name) => {
              const option = document.createElement("option");
              option.textContent = name;
              eventList.appendChild(option);
            });
          });
        });
        
        form.addEventListener("submit", (e) => {
          const pattern = /^[a-zA-Z0-9_\-\.]+@psu\.edu\.sa$/;
          if (!pattern.test(email.value)) {
            e.preventDefault();
            email.classList.add("error");
            emailError.textContent = "The email has to be a valid PSU email!";
          }
        });
        
        email.addEventListener("focus", () => {
          email.classList.remove("error");
          emailError.textContent = "";
        });
- run: 
  - main: script.js
  - kind: dom
  - page: index.html
- points: 8

### 3

- title: Restaurant catalog with EJS
- kind: Write
- intro: 
      Question 3 (12 points, estimated): setup 3, templates 5, routes 4. Build the website Fork & Flame from an array of restaurants.
      
      This paper was rebuilt by a student from their own answers to the 252 final, so the wording and the marks are not official. The paper also gives marks for the setup: `npm init -y`, `npm install express ejs dotenv` and the `.env` file. That part is done for you here. Careful: `/restaurant/Italian` and `/restaurant/1` have the same shape, so your code must tell a cuisine from an id.
- files: 
  0. - name: app.js
     - content: 
           const express = require("express");
           require("dotenv").config();
           
           const app = express();
           app.use(express.static("public"));
           
           
           
           
           app.listen(process.env.PORT, () => {
             console.log(`Fork & Flame is running at http://localhost:${process.env.PORT}`);
           });
     - locked: false
  1. - name: views/index.ejs
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Fork &amp; Flame</title>
             <link rel="stylesheet" href="/css/style.css">
           </head>
           <body>
             <%- include("partials/header") %>
             <main>
               <h1>Discover Great Restaurants</h1>
               <div class="card-grid">
                 <div class="card">
                   <img src="/images/italian.jpg" alt="Restaurant 1 name">
                   <span class="cuisine-tag">Restaurant 1 cuisine</span>
                   <h2>Restaurant 1 name</h2>
                   <div class="star-rating" style="--rating:5"></div>
                   <p class="price-tag">Restaurant 1 price</p>
                   <a href="/restaurant/1" class="btn">View Details</a>
                 </div>
               </div>
             </main>
             <%- include("partials/footer") %>
           </body>
           </html>
     - locked: false
  2. - name: data/restaurants.js
     - content: 
           const restaurants = [
             { id: 1, name: "La Bella Italia", cuisine: "Italian", rating: 5, price: "fine dining", image: "italian.jpg" },
             { id: 2, name: "Sakura Garden", cuisine: "Japanese", rating: 4, price: "mid-range", image: "japanese.jpg" },
             { id: 3, name: "El Rancho", cuisine: "Mexican", rating: 4, price: "budget", image: "mexican.jpg" },
             { id: 4, name: "Trattoria Romano", cuisine: "Italian", rating: 3, price: "mid-range", image: "italian2.jpg" }
           ];
           
           module.exports = restaurants;
     - locked: true
  3. - name: views/partials/header.ejs
     - content: 
           <header>
             <a href="/">Fork &amp; Flame</a>
           </header>
     - locked: true
  4. - name: views/partials/footer.ejs
     - content: 
           <footer>
             <p>&copy; 2026 Fork &amp; Flame</p>
           </footer>
     - locked: true
  5. - name: .env
     - content: PORT=3000
     - locked: true
- steps: 
  0. - text: `index.ejs`: replace the sample card with a loop over `restaurants`, one `div` with the class `card` per restaurant.
     - checks: 
       0. - t: el
          - sel: div.card
          - n: 4
          - max: 4
          - file: views/index.ejs
     - hint: Open the loop above the card with ` `.
  1. - text: Each card shows the name in the `h2`, the cuisine, the price, and the rating in the style variable `--rating`.
     - checks: 
       0. - t: el
          - sel: .card h2
          - text: ~^(la bella italia|sakura garden|el rancho|trattoria romano)$
          - n: 4
          - file: views/index.ejs
       1. - t: el
          - sel: .card .cuisine-tag
          - text: ~^(italian|japanese|mexican)$
          - n: 4
          - file: views/index.ejs
       2. - t: el
          - sel: .card .price-tag
          - text: ~^(fine dining|mid-range|budget)$
          - n: 4
          - file: views/index.ejs
       3. - t: el
          - sel: .card .star-rating
          - attr: 
            - style: ~--rating:\s*[345]
          - n: 4
          - file: views/index.ejs
     - hint: Print each value with `<%=`. It also works inside the `style` attribute.
  2. - text: Each card shows its image from `/images/`, with the name as the alternative text, and its `View Details` link opens `/restaurant/` and the id.
     - checks: 
       0. - t: el
          - sel: .card img
          - attr: 
            - src: ~^/images/\w+\.jpg$
            - alt: ~^(la bella italia|sakura garden|el rancho|trattoria romano)$
          - n: 4
          - file: views/index.ejs
       1. - t: el
          - sel: .card a
          - attr: 
            - href: ~^/restaurant/[1-4]$
          - text: View Details
          - n: 4
          - file: views/index.ejs
     - hint: In `src` and `href`, write the fixed part first, then print the value.
  3. - text: `app.js`: use `ejs`, and make `GET /` render `index` with all the restaurants, under the name `restaurants`.
     - checks: 
       0. - t: run
          - js: __app.settings["view engine"]
          - want: ejs
          - at: ~^app\.set\(
          - say: the view engine
       1. - t: run
          - js: var r = await req("GET", "/"); return [r.view, r.data && r.data.restaurants && r.data.restaurants.length];
          - want: index | 4
          - at: ~^app\.get\(././?.,
          - say: [view, number of restaurants] for GET /
     - hint: `app.set` takes the name of the setting, `view engine`, and its value. `require` the array from the `data` folder.
  4. - text: `GET /restaurant/Italian` renders `index` with only the restaurants of that cuisine.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/restaurant/Italian"); return [r.view, r.data && r.data.restaurants && r.data.restaurants.map(x => x.name)];
          - want: 
            0. index
            1. La Bella Italia | Trattoria Romano
          - at: ~^app\.get\(./restaurant
          - say: [view, names] for GET /restaurant/Italian
     - hint: The value is in `request.params`. `filter` keeps the restaurants whose cuisine is equal to it.
  5. - text: `GET /restaurant/2` renders `details` with the one restaurant that has that id, under the name `restaurant`.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/restaurant/2"); return [r.view, r.data && r.data.restaurant && r.data.restaurant.name];
          - want: details | Sakura Garden
          - at: ~^app\.get\(./restaurant
          - say: [view, name] for GET /restaurant/2
     - hint: `isNaN` tells a number from a word. The value in the address is text, and the ids in the array are numbers.
  6. - text: Any other address renders `404` with status 404.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/menu/today"); return [r.status, r.view];
          - want: 404 | 404
          - at: ~^app\.use\((\(|\w+=>|function)
          - say: [status, view] for GET /menu/today
     - hint: Use `app.use` without a path, after the other routes. Set the status before you render.
  7. - text: Leave no errors: the code runs, the template renders, and every tag is closed.
     - checks: 
       0. - t: clean
     - hint: Look in the Problems and Output tabs. In EJS, every ` ` needs a matching ` ` later.
- solution: 
  - app.js: 
        const express = require("express");
        require("dotenv").config();
        const restaurants = require("./data/restaurants");
        
        const app = express();
        app.use(express.static("public"));
        app.set("view engine", "ejs");
        
        app.get("/", (request, response) => {
          response.render("index", { restaurants: restaurants });
        });
        
        app.get("/restaurant/:value", (request, response, next) => {
          const { value } = request.params;
        
          // A number is an id, anything else is a cuisine.
          if (isNaN(value)) {
            const matches = restaurants.filter((r) => r.cuisine === value);
            return response.render("index", { restaurants: matches });
          }
        
          const restaurant = restaurants.find((r) => r.id === Number(value));
          if (!restaurant) {
            return next();
          }
          response.render("details", { restaurant: restaurant });
        });
        
        app.use((request, response) => {
          response.status(404).render("404");
        });
        
        app.listen(process.env.PORT, () => {
          console.log(`Fork & Flame is running at http://localhost:${process.env.PORT}`);
        });
  - views/index.ejs: 
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Fork &amp; Flame</title>
          <link rel="stylesheet" href="/css/style.css">
        </head>
        <body>
          <%- include("partials/header") %>
          <main>
            <h1>Discover Great Restaurants</h1>
            <div class="card-grid">
              <% restaurants.forEach((restaurant) => { %>
                <div class="card">
                  <img src="/images/<%= restaurant.image %>" alt="<%= restaurant.name %>">
                  <span class="cuisine-tag"><%= restaurant.cuisine %></span>
                  <h2><%= restaurant.name %></h2>
                  <div class="star-rating" style="--rating:<%= restaurant.rating %>"></div>
                  <p class="price-tag"><%= restaurant.price %></p>
                  <a href="/restaurant/<%= restaurant.id %>" class="btn">View Details</a>
                </div>
              <% }) %>
            </div>
          </main>
          <%- include("partials/footer") %>
        </body>
        </html>
- run: 
  - main: app.js
  - kind: node
  - env: 
    - PORT: 3000
- ejsData: 
  - restaurants: 
    0. - id: 1
       - name: La Bella Italia
       - cuisine: Italian
       - rating: 5
       - price: fine dining
       - image: italian.jpg
    1. - id: 2
       - name: Sakura Garden
       - cuisine: Japanese
       - rating: 4
       - price: mid-range
       - image: japanese.jpg
    2. - id: 3
       - name: El Rancho
       - cuisine: Mexican
       - rating: 4
       - price: budget
       - image: mexican.jpg
    3. - id: 4
       - name: Trattoria Romano
       - cuisine: Italian
       - rating: 3
       - price: mid-range
       - image: italian2.jpg
- points: 12

### 4

- title: Best deal finder with MySQL
- kind: Write
- intro: 
      Question 4 (12 points, estimated): setup 1, model 3, insertion 4, best deal 4. The given page has a form that adds a restaurant (POST) and a form that finds the cheapest one within a budget (GET).
      
      This paper was rebuilt by a student from their own answers to the 252 final, so the wording and the marks are not official. The paper also gives marks for the setup: `npm init -y`, `npm install express dotenv sequelize mysql2` and the `.env` file. That part is done for you here.
- files: 
  0. - name: model/restaurant.js
     - content: 
           const db = require("../config/database");
           const { DataTypes } = require("sequelize");
           
           const Restaurant = db.sequelize.define("Restaurant", {
             
           });
           
           db.sequelize.sync({ alter: true });
           
           module.exports = { Restaurant };
     - locked: false
  1. - name: app.js
     - content: 
           require("dotenv").config();
           const { Op } = require("sequelize");
           const express = require("express");
           const db = require("./config/database");
           // Import the Restaurant model
           
           const app = express();
           app.use(express.urlencoded({ extended: false }));
           app.use(express.json());
           app.use(express.static("public"));
           
           app.get("/", (request, response) => {
             response.sendFile("./public/pages/index.html", { root: __dirname });
           });
           
           app.post("/api/restaurant/insert/", async (request, response) => {
           
           });
           
           app.get("/api/restaurant/best-deal/", async (request, response) => {
           
           });
           
           app.listen(process.env.PORT, async () => {
             await db.connectToDB();
             console.log(`Server is listening at http://localhost:${process.env.PORT}`);
           });
     - locked: false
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
- steps: 
  0. - text: `restaurant.js`: define `name` (a string that can't be null), `cuisine` and `location` (strings), `rating` and `price_per_person` (integers). Do not create an id.
     - checks: 
       0. - t: run
          - js: return ["name", "cuisine", "location", "rating", "price_per_person"].map(k => typeOf("Restaurant", k));
          - want: STRING | STRING | STRING | INTEGER | INTEGER
          - at: ~\.define\(
          - say: the types of the five columns
          - file: model/restaurant.js
       1. - t: run
          - js: var a = __models.Restaurant.attrs; return [a.name.allowNull, "id" in a];
          - want: false | false
          - at: ~\.define\(
          - say: [name can be null, id was created]
          - file: model/restaurant.js
     - hint: Each column is a key with an object that has a `type`. Not null is the setting `allowNull`.
  1. - text: `app.js`: import the model `Restaurant`.
     - checks: 
       0. - t: code
          - node: CallExpression
          - re: ^require\([\"'`]\./model/restaurant(\.js)?[\"'`]\)$
          - miss: app.js does not import ./model/restaurant yet.
          - file: app.js
     - hint: The file exports an object, so take `Restaurant` out of it with curly brackets.
  2. - text: `POST /api/restaurant/insert/` saves the restaurant sent by the form.
     - checks: 
       0. - t: run
          - js: __models.Restaurant.rows = []; await req("POST", "/api/restaurant/insert/", { name: "The Olive Garden", cuisine: "Italian", location: "Riyadh", rating: 4, price_per_person: 45 }, "form"); return __models.Restaurant.rows.map(r => [r.name, r.cuisine, r.location, Number(r.rating), Number(r.price_per_person)]);
          - want: 
            0. The Olive Garden | Italian | Riyadh | 4 | 45
          - at: ~^app\.post\(
          - say: the saved restaurants after POST
          - file: app.js
     - hint: The values are in `request.body`. Then `build` and `save`, or `create`, with `await`.
  3. - text: Whether saving works or fails, that route sends the user back to `/`.
     - checks: 
       0. - t: run
          - js: var a = await req("POST", "/api/restaurant/insert/", { name: "Zen", cuisine: "Japanese" }, "form"), b = await req("POST", "/api/restaurant/insert/", { cuisine: "Japanese" }, "form"); return [a.location, b.location];
          - want: / | /
          - at: ~^app\.post\(
          - say: the redirects with a name and without one
          - file: app.js
     - hint: Put the saving in `try` and `catch`, and the redirect after both of them.
  4. - text: `GET /api/restaurant/best-deal/` reads `cuisine` and `budget` from the query string and finds the restaurants of that cuisine whose `price_per_person` is at most the budget. It answers with JSON: `count` is how many there are.
     - checks: 
       0. - t: run
          - js: __models.Restaurant.rows = []; await __models.Restaurant.bulkCreate([{ name: "La Bella Italia", cuisine: "Italian", price_per_person: 90 }, { name: "Trattoria Romano", cuisine: "Italian", price_per_person: 45 }, { name: "Pasta Corner", cuisine: "Italian", price_per_person: 60 }, { name: "Taco Loco", cuisine: "Mexican", price_per_person: 20 }]); var ask = async q => (await req("GET", "/api/restaurant/best-deal/?" + q)).json.count; return [await ask("cuisine=Italian&budget=60"), await ask("cuisine=Italian&budget=100"), await ask("cuisine=Mexican&budget=10")];
          - want: 2 | 3 | 0
          - at: ~^app\.get\(./api/restaurant/best-deal
          - say: count for Italian within 60, Italian within 100, and Mexican within 10
          - file: app.js
       1. - t: code
          - node: MemberExpression
          - re: ^Op\.(lte|lt|between)$
          - miss: No operator from Op compares the price with the budget.
          - at: ~^app\.get\(./api/restaurant/best-deal
          - file: app.js
     - hint: A GET form's values are in `request.query`. At most is `Op.lte`, inside an object for the price column.
  5. - text: In the same answer, `best` is the cheapest of those restaurants.
     - checks: 
       0. - t: run
          - js: __models.Restaurant.rows = []; await __models.Restaurant.bulkCreate([{ name: "La Bella Italia", cuisine: "Italian", price_per_person: 90 }, { name: "Trattoria Romano", cuisine: "Italian", price_per_person: 45 }, { name: "Pasta Corner", cuisine: "Italian", price_per_person: 60 }, { name: "Taco Loco", cuisine: "Mexican", price_per_person: 20 }]); var r = await req("GET", "/api/restaurant/best-deal/?cuisine=Italian&budget=100"); return r.json.best && r.json.best.name;
          - want: Trattoria Romano
          - at: ~^app\.get\(./api/restaurant/best-deal
          - say: the name of best for Italian within 100
          - file: app.js
     - hint: Sort by price: `findAll` accepts `order`. The cheapest is then the first one.
  6. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - model/restaurant.js: 
        const db = require("../config/database");
        const { DataTypes } = require("sequelize");
        
        const Restaurant = db.sequelize.define("Restaurant", {
          name: {
            type: DataTypes.STRING,
            allowNull: false
          },
          cuisine: {
            type: DataTypes.STRING
          },
          location: {
            type: DataTypes.STRING
          },
          rating: {
            type: DataTypes.INTEGER,
            validate: { min: 1, max: 5 }
          },
          price_per_person: {
            type: DataTypes.INTEGER
          }
        });
        
        db.sequelize.sync({ alter: true });
        
        module.exports = { Restaurant };
  - app.js: 
        require("dotenv").config();
        const { Op } = require("sequelize");
        const express = require("express");
        const db = require("./config/database");
        const { Restaurant } = require("./model/restaurant");
        
        const app = express();
        app.use(express.urlencoded({ extended: false }));
        app.use(express.json());
        app.use(express.static("public"));
        
        app.get("/", (request, response) => {
          response.sendFile("./public/pages/index.html", { root: __dirname });
        });
        
        app.post("/api/restaurant/insert/", async (request, response) => {
          const { name, cuisine, location, rating, price_per_person } = request.body;
          try {
            const restaurant = Restaurant.build({ name, cuisine, location, rating, price_per_person });
            await restaurant.save();
          } catch (error) {
            console.log(error.message);
          }
          response.redirect("/");
        });
        
        app.get("/api/restaurant/best-deal/", async (request, response) => {
          const { cuisine, budget } = request.query;
          const matches = await Restaurant.findAll({
            where: {
              [Op.and]: [{ cuisine: cuisine }, { price_per_person: { [Op.lte]: budget } }]
            },
            order: [["price_per_person", "ASC"]]
          });
          response.json({ best: matches[0], count: matches.length });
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
