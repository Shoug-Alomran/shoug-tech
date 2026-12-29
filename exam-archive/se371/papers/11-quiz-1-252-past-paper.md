# SE371 | Quiz 1 Past Paper - Term 252

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/11-quiz-1-252-past-paper/11-quiz-1-252-past-paper.html

## Paper

SE

### SE371 · Quiz 1 Past Paper - Term 252
80:00

### Explorer

⌄ 11-QUIZ-1-252-PAST-PAPER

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

 <title>Starting code</title>

</head>

<body>

</body>

</html>

____

Question 1 of 4 · Write · 17 marks

### Conference Registration

Quiz 1, section 1365. Complete index.html so it looks like the expected output.

The paper's marks: semantic structure 2, page content 1, table 2, form 2, footer 1, HTML validation 2.

### Steps

- Change the page title to your student ID (digits only). The title is in the head. Replace its text with digits only.1 mark

- Use HTML5 semantic elements: a header with the level 1 heading Conference Registration, a main that holds a section, and a footer. header, main and footer go directly in the body, and a section goes inside main. The heading is an h1 in the header.3 marks

- In the section, create a form that contains a table. The form goes around the table, not inside it.1 mark

- The first two rows let the user enter Name and Age (their date of birth). Choose the right input type for each and link each field to its label. Age is a date of birth, so use the input type for dates. A label's for equals the field's id.3 marks

- HTML validation: both fields are mandatory. Mandatory is a one-word attribute on each field.2 marks

- HTML validation: Name accepts only letters, from 2 to 30 of them. Use pattern. A set of letters goes in square brackets, and how many of them goes in curly brackets.1 mark

- The third row is one cell across both columns: the text Conference List & Schedule, then a numbered list of three links, AI Conf, DS Conf and CYS Conf. Covering two columns is colspan. The list is ol, and each li holds one link.2 marks

- The last row has a submit button and a reset button. The input types are submit and reset. Both must be inside the form.2 marks

- In the footer, add a link that opens the user's email program. An email link's href starts with mailto:.1 mark

- Leave no errors in your code: every tag, quote and bracket is closed and spelled right. Open the Problems tab: it gives the line number of each tag, quote or bracket that isn't closed. The mistake can also be on the line just before.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Conference Registration
- kind: Write
- intro: 
      Quiz 1, section 1365. Complete `index.html` so it looks like the expected output.
      
      The paper's marks: semantic structure 2, page content 1, table 2, form 2, footer 1, HTML validation 2.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Starting code</title>
           </head>
           <body>
             
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: Change the page title to your student ID (digits only).
     - checks: 
       0. - t: el
          - sel: head title
          - text: ~^\d{5,12}$
          - miss: The title is not a student ID yet.
     - hint: The title is in the `head`. Replace its text with digits only.
  1. - text: Use HTML5 semantic elements: a `header` with the level 1 heading `Conference Registration`, a `main` that holds a `section`, and a `footer`.
     - checks: 
       0. - t: el
          - sel: header h1
          - text: ~^conference registe?ration$
       1. - t: el
          - sel: main section
       2. - t: el
          - sel: body footer
     - hint: `header`, `main` and `footer` go directly in the `body`, and a `section` goes inside `main`. The heading is an `h1` in the `header`.
  2. - text: In the section, create a form that contains a table.
     - checks: 
       0. - t: el
          - sel: section form table
     - hint: The `form` goes around the `table`, not inside it.
  3. - text: The first two rows let the user enter `Name` and `Age` (their date of birth). Choose the right input type for each and link each field to its label.
     - checks: 
       0. - t: el
          - sel: form table input[type="text"], form table input:not([type])
          - miss: The table has no text field for the name.
       1. - t: el
          - sel: form table input[type="date"]
          - miss: The table has no date field.
       2. - t: fn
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
     - hint: Age is a date of birth, so use the input type for dates. A label's `for` equals the field's `id`.
  4. - text: HTML validation: both fields are mandatory.
     - checks: 
       0. - t: el
          - sel: form input[type="text"], form input:not([type])
          - attr: 
            - required: true
       1. - t: el
          - sel: form input[type="date"]
          - attr: 
            - required: true
     - hint: Mandatory is a one-word attribute on each field.
  5. - text: HTML validation: `Name` accepts only letters, from 2 to 30 of them.
     - checks: 
       0. - t: fn
          - js: 
                var all = doc.querySelectorAll('form input[type="text"], form input:not([type])');
                if (!all.length) return { msg: "The name field is missing." };
                for (var n = 0; n < all.length; n++) {
                  var i = all[n], p = i.getAttribute("pattern"), lo = +(i.getAttribute("minlength") || 0), hi = +(i.getAttribute("maxlength") || 1e6), re;
                  try { re = p && new RegExp("^(?:" + p + ")$", "u"); } catch (e) { return { el: i, msg: "This pattern is not a valid regular expression." }; }
                  var ok = function (v) { return v.length >= lo && v.length <= hi && (!re || re.test(v)); };
                  var no = ["Al", "Sara", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"].filter(function (v) { return !ok(v); })[0], yes = ["S", "Sara1", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"].filter(ok)[0];
                  if (no) return { el: i, msg: "This field refuses " + no + ", which is valid." };
                  if (yes) return { el: i, msg: "This field still accepts " + yes + "." };
                }
     - hint: Use `pattern`. A set of letters goes in square brackets, and how many of them goes in curly brackets.
  6. - text: The third row is one cell across both columns: the text `Conference List & Schedule`, then a numbered list of three links, `AI Conf`, `DS Conf` and `CYS Conf`.
     - checks: 
       0. - t: el
          - sel: form table [colspan="2"]
          - text: ~conference list (&|and) schedule
       1. - t: el
          - sel: form table [colspan="2"] ol li a
          - attr: 
            - href: ~\S
          - text: ~^(ai|ds|cys) conf$
          - n: 3
     - hint: Covering two columns is `colspan`. The list is `ol`, and each `li` holds one link.
  7. - text: The last row has a submit button and a reset button.
     - checks: 
       0. - t: el
          - sel: form table input[type="submit"], form table button[type="submit"], form table button:not([type])
          - miss: No button submits the form.
       1. - t: el
          - sel: form table input[type="reset"], form table button[type="reset"]
          - miss: No button resets the form.
     - hint: The input types are `submit` and `reset`. Both must be inside the form.
  8. - text: In the footer, add a link that opens the user's email program.
     - checks: 
       0. - t: el
          - sel: footer a
          - attr: 
            - href: ~^mailto:\S+@\S+
     - hint: An email link's `href` starts with `mailto:`.
  9. - text: Leave no errors in your code: every tag, quote and bracket is closed and spelled right.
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
          <title>220345678</title>
        </head>
        <body>
          <header>
            <h1>Conference Registration</h1>
          </header>
          <main>
            <section id="conference">
              <form action="action.html" method="get">
                <table border="1">
                  <tbody>
                    <tr>
                      <td><label for="name">Name</label></td>
                      <td><input type="text" id="name" name="name" pattern="[A-Za-z]{2,30}" required></td>
                    </tr>
                    <tr>
                      <td><label for="dob">Age</label></td>
                      <td><input type="date" id="dob" name="dob" required></td>
                    </tr>
                    <tr>
                      <td colspan="2">
                        Conference List &amp; Schedule
                        <ol>
                          <li><a href="https://www.ai.com">AI Conf</a></li>
                          <li><a href="https://www.ds.com">DS Conf</a></li>
                          <li><a href="https://www.cys.com">CYS Conf</a></li>
                        </ol>
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td><input type="submit"></td>
                      <td><input type="reset"></td>
                    </tr>
                  </tfoot>
                </table>
              </form>
            </section>
          </main>
          <footer>
            <p>To contact us, send email to: <a href="mailto:info@example.com">Our email</a></p>
          </footer>
        </body>
        </html>
- target: true

### 2

- title: Course Evaluation
- kind: Write
- intro: 
      Quiz 1, section 1367. Complete `index.html` so it looks like the expected output: a table where a teacher enters three students' marks.
      
      The paper's marks: semantic structure 2, page content 1, table 2, form 2, footer 1, HTML validation 2.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Starting code</title>
           </head>
           <body>
             
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: Change the page title to your student ID (digits only).
     - checks: 
       0. - t: el
          - sel: head title
          - text: ~^\d{5,12}$
          - miss: The title is not a student ID yet.
     - hint: The title is in the `head`. Replace its text with digits only.
  1. - text: Use HTML5 semantic elements: a `header` with the level 1 heading `Course Evaluation`, and a `main` that holds a `section`.
     - checks: 
       0. - t: el
          - sel: header h1
          - text: ~^course evaluation$
       1. - t: el
          - sel: main section
     - hint: `header` and `main` go directly in the `body`, and the `section` goes inside `main`.
  2. - text: In the section, create a form that contains a table. Its header cells are `ID`, `Campus`, `Q1 marks` and `Q2 marks`, and the `ID` column spans two columns.
     - checks: 
       0. - t: el
          - sel: section form table
       1. - t: el
          - sel: form table th
          - attr: 
            - colspan: 2
          - text: ID
       2. - t: el
          - sel: form table th
          - text: ~^(campus|q1 marks|q2 marks)$
          - n: 3
     - hint: Header cells are `th`. Spanning two columns is `colspan`.
  3. - text: Add three rows. In each one the ID cell also spans two columns and holds a `tel` field, and the two marks are `number` fields.
     - checks: 
       0. - t: el
          - sel: form table [colspan="2"] input[type="tel"]
          - n: 3
       1. - t: el
          - sel: form table input[type="number"]
          - n: 6
     - hint: Write one row, check it, then copy it twice. The ID cell needs the same `colspan` as its heading.
  4. - text: In each row, `Campus` offers two radio buttons, `Male Campus` and `Female Campus`. Only one can be chosen per row, and each row is separate.
     - checks: 
       0. - t: fn
          - js: 
                var rows = [].filter.call(doc.querySelectorAll("form table tr"), function (r) { return r.querySelector("input[type=tel]"); }), seen = {};
                if (rows.length < 3) return { msg: "The table needs three rows with an ID field first." };
                for (var i = 0; i < rows.length; i++) {
                  var r = rows[i].querySelectorAll("input[type=radio]");
                  if (r.length !== 2) return { el: rows[i], msg: "This row needs two radio buttons." };
                  if (!/male campus[\s\S]*female campus/i.test(rows[i].textContent)) return { el: rows[i], msg: "This row does not say Male Campus and Female Campus." };
                  if (!r[0].name || r[0].name !== r[1].name) return { el: r[1], msg: "Both radio buttons of this row can be chosen at once." };
                  if (seen[r[0].name]) return { el: r[0], msg: "This row shares its radio buttons with another row." };
                  seen[r[0].name] = 1;
                }
     - hint: Radio buttons with the same `name` form a group. Use a different `name` for each row.
  5. - text: HTML validation: all fields are mandatory, in all three rows.
     - checks: 
       0. - t: el
          - sel: form input[type="tel"]
          - attr: 
            - required: true
          - n: 3
       1. - t: el
          - sel: form input[type="number"]
          - attr: 
            - required: true
          - n: 6
       2. - t: fn
          - js: 
                var rows = [].filter.call(doc.querySelectorAll("form table tr"), function (r) { return r.querySelector("input[type=radio]"); });
                if (rows.length < 3) return { msg: "There are not three rows with radio buttons yet." };
                for (var i = 0; i < rows.length; i++) if (!rows[i].querySelector("input[type=radio][required]")) return { el: rows[i], msg: "The campus of this row is not mandatory." };
     - hint: Put `required` on every field. For a group of radio buttons, one of them is enough.
  6. - text: HTML validation: the ID must be exactly eight digits.
     - checks: 
       0. - t: fn
          - js: 
                var all = doc.querySelectorAll('form input[type="tel"]');
                if (!all.length) return { msg: "The ID field is missing." };
                for (var n = 0; n < all.length; n++) {
                  var i = all[n], p = i.getAttribute("pattern"), lo = +(i.getAttribute("minlength") || 0), hi = +(i.getAttribute("maxlength") || 1e6), re;
                  try { re = p && new RegExp("^(?:" + p + ")$", "u"); } catch (e) { return { el: i, msg: "This pattern is not a valid regular expression." }; }
                  var ok = function (v) { return v.length >= lo && v.length <= hi && (!re || re.test(v)); };
                  var no = ["21078966", "00000000"].filter(function (v) { return !ok(v); })[0], yes = ["2107896", "210789661", "abcdefgh"].filter(ok)[0];
                  if (no) return { el: i, msg: "This field refuses " + no + ", which is valid." };
                  if (yes) return { el: i, msg: "This field still accepts " + yes + "." };
                }
     - hint: `pattern` works on `tel` fields. A digit is `[0-9]`, and the exact number of digits goes in curly brackets.
  7. - text: HTML validation: the highest mark is 5 for quiz 1 and 10 for quiz 2.
     - checks: 
       0. - t: fn
          - js: 
                var rows = [].filter.call(doc.querySelectorAll("form table tr"), function (r) { return r.querySelector("input[type=number]"); });
                if (rows.length < 3) return { msg: "There are not three rows with marks yet." };
                for (var i = 0; i < rows.length; i++) {
                  var m = rows[i].querySelectorAll("input[type=number]");
                  if (m[0].getAttribute("max") !== "5") return { el: m[0], msg: "The highest quiz 1 mark is not 5 here." };
                  if (!m[1] || m[1].getAttribute("max") !== "10") return { el: m[1] || rows[i], msg: "The highest quiz 2 mark is not 10 here." };
                }
     - hint: For `number` fields, the limit is the attribute `max`.
  8. - text: Add a submit button and a reset button.
     - checks: 
       0. - t: el
          - sel: form input[type="submit"], form button[type="submit"], form button:not([type])
          - miss: No button submits the form.
       1. - t: el
          - sel: form input[type="reset"], form button[type="reset"]
          - miss: No button resets the form.
     - hint: The input types are `submit` and `reset`. Both must be inside the form.
  9. - text: Leave no errors in your code: every tag, quote and bracket is closed and spelled right.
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
          <title>220345678</title>
        </head>
        <body>
          <header>
            <h1>Course Evaluation</h1>
          </header>
          <main>
            <section id="evaluation">
              <form action="action.html" method="get">
                <table border="1">
                  <thead>
                    <tr>
                      <th colspan="2">ID</th>
                      <th>Campus</th>
                      <th>Q1 marks</th>
                      <th>Q2 marks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colspan="2">
                        <label for="id1">1</label>
                        <input type="tel" id="id1" name="id1" pattern="[0-9]{8}" required>
                      </td>
                      <td>
                        <input type="radio" id="male1" name="campus1" value="male" required>
                        <label for="male1">Male Campus</label><br>
                        <input type="radio" id="female1" name="campus1" value="female" required>
                        <label for="female1">Female Campus</label>
                      </td>
                      <td><input type="number" name="q1_1" min="0" max="5" required></td>
                      <td><input type="number" name="q2_1" min="0" max="10" required></td>
                    </tr>
                    <tr>
                      <td colspan="2">
                        <label for="id2">2</label>
                        <input type="tel" id="id2" name="id2" pattern="[0-9]{8}" required>
                      </td>
                      <td>
                        <input type="radio" id="male2" name="campus2" value="male" required>
                        <label for="male2">Male Campus</label><br>
                        <input type="radio" id="female2" name="campus2" value="female" required>
                        <label for="female2">Female Campus</label>
                      </td>
                      <td><input type="number" name="q1_2" min="0" max="5" required></td>
                      <td><input type="number" name="q2_2" min="0" max="10" required></td>
                    </tr>
                    <tr>
                      <td colspan="2">
                        <label for="id3">3</label>
                        <input type="tel" id="id3" name="id3" pattern="[0-9]{8}" required>
                      </td>
                      <td>
                        <input type="radio" id="male3" name="campus3" value="male" required>
                        <label for="male3">Male Campus</label><br>
                        <input type="radio" id="female3" name="campus3" value="female" required>
                        <label for="female3">Female Campus</label>
                      </td>
                      <td><input type="number" name="q1_3" min="0" max="5" required></td>
                      <td><input type="number" name="q2_3" min="0" max="10" required></td>
                    </tr>
                  </tbody>
                </table>
                <br>
                <input type="submit">
                <input type="reset">
              </form>
            </section>
          </main>
        </body>
        </html>
- target: true

### 3

- title: University events form
- kind: Write
- intro: 
      Quiz 1, section 1369. This version gives no starting code: `index.html` is empty. Build the page in the expected output.
      
      The paper's marks: semantic structure 2, page content 1, table 2, form 2, navigation menu 2, HTML validation 1.
- files: 
  0. - name: index.html
     - locked: false
- steps: 
  0. - text: Generate the HTML skeleton: type `!` (Shift + 1), then press Enter or Tab. The paper asks for the doctype directive and the page encoding.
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
  1. - text: Change the page title to your student ID (digits only).
     - checks: 
       0. - t: el
          - sel: head title
          - text: ~^\d{5,12}$
          - miss: The title is not a student ID yet.
     - hint: The title is in the `head`. Replace its text with digits only.
  2. - text: Use HTML5 semantic elements: a `header` with the level 1 heading `Prince Sultan University`, and a `main`.
     - checks: 
       0. - t: el
          - sel: header h1
          - text: Prince Sultan University
       1. - t: el
          - sel: body main
     - hint: The heading is an `h1` inside the `header`. `main` comes after the `header`.
  3. - text: Add a `nav` with two links: `Home` opens `index.html` and `Departments` opens `www.psu.edu.sa`.
     - checks: 
       0. - t: el
          - sel: nav a
          - attr: 
            - href: ~^(\./)?index\.html$
          - text: Home
       1. - t: el
          - sel: nav a
          - attr: 
            - href: ~^https?://(www\.)?psu\.edu\.sa
          - text: Departments
     - hint: For the outside site, write the full address with `https://` at the start.
  4. - text: In `main`, create a form that contains a table. Its first row is the table header row: `Fill the form below`.
     - checks: 
       0. - t: el
          - sel: main form table
       1. - t: el
          - sel: form table tr:first-child th
          - text: Fill the form below
     - hint: The form goes around the table. The header cell is a `th`, and it can span both columns.
  5. - text: The second and third rows let the user enter `Email` and `Password`. Choose the right input types and link every field to its label.
     - checks: 
       0. - t: el
          - sel: form table input[type="email"]
       1. - t: el
          - sel: form table input[type="password"]
       2. - t: fn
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
     - hint: There are input types for emails and for passwords. A label's `for` equals the field's `id`; the feedback field needs one too.
  6. - text: The fourth row lets the user choose among three events with checkboxes: `Inquiry as a Language Accelerator`, `Easy Lesson Planning with Padlet` and `Maximizing your research productivity and impact`. Only the last one is selected at the start.
     - checks: 
       0. - t: el
          - sel: form table input[type="checkbox"]
          - n: 3
       1. - t: fn
          - js: 
                var c = [].slice.call(doc.querySelectorAll("form input[type=checkbox]"));
                if (c.length < 3) return { msg: "There are not three checkboxes yet." };
                function label(i) { var l = (i.id && doc.querySelector('label[for="' + i.id + '"]')) || i.closest("label"); return l ? l.textContent : null; }
                for (var i = 0; i < c.length; i++) {
                  var t = label(c[i]);
                  if (t === null) return { el: c[i], msg: "This checkbox has no label." };
                  if (/maximizing/i.test(t) !== c[i].hasAttribute("checked")) return { el: c[i], msg: /maximizing/i.test(t) ? "This event should be selected at the start." : "This event should not be selected at the start." };
                }
                if (!c.some(function (i) { return /maximizing/i.test(label(i)); })) return { msg: "The event about research productivity is missing." };
     - hint: Each checkbox needs its own `id` and label. Selected at the start is the one-word attribute `checked`.
  7. - text: The fifth row is a feedback field of several lines, with the placeholder `Provide feedback about each PSU event you have attended`.
     - checks: 
       0. - t: el
          - sel: form table textarea
          - attr: 
            - placeholder: ~^provide feedback about each psu event you have attended
     - hint: A field of several lines is a `textarea`. The grey text inside it is `placeholder`.
  8. - text: The last row has a submit button that is the image `images/submit.png` and a reset button that is the image `images/reset.png`.
     - checks: 
       0. - t: el
          - sel: form input[type="image"][src$="images/submit.png"], form button[type="submit"] img[src$="images/submit.png"], form button:not([type]) img[src$="images/submit.png"]
          - miss: No submit button uses images/submit.png.
       1. - t: el
          - sel: form button[type="reset"] img[src$="images/reset.png"]
          - miss: No reset button uses images/reset.png.
     - hint: A `button` can hold an `img`. Its `type` decides whether it submits or resets.
  9. - text: HTML validation: the email, the password and the feedback are required.
     - checks: 
       0. - t: el
          - sel: form input[type="email"]
          - attr: 
            - required: true
       1. - t: el
          - sel: form input[type="password"]
          - attr: 
            - required: true
       2. - t: el
          - sel: form textarea
          - attr: 
            - required: true
     - hint: It is a one-word attribute, and it also works on `textarea`.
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
          <title>220345678</title>
        </head>
        <body>
          <header>
            <h1>Prince Sultan University</h1>
            <nav>
              <a href="index.html">Home</a> |
              <a href="https://www.psu.edu.sa">Departments</a>
            </nav>
          </header>
          <main>
            <section>
              <form action="action.html" method="post">
                <table border="1">
                  <thead>
                    <tr>
                      <th colspan="2">Fill the form below</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><label for="email">Email</label></td>
                      <td><input type="email" id="email" name="email" required></td>
                    </tr>
                    <tr>
                      <td><label for="password">Password</label></td>
                      <td><input type="password" id="password" name="password" required></td>
                    </tr>
                    <tr>
                      <td>Select the Events you have attended</td>
                      <td>
                        <input type="checkbox" id="e1" name="events" value="inquiry">
                        <label for="e1">Inquiry as a Language Accelerator</label><br>
                        <input type="checkbox" id="e2" name="events" value="padlet">
                        <label for="e2">Easy Lesson Planning with Padlet</label><br>
                        <input type="checkbox" id="e3" name="events" value="research" checked>
                        <label for="e3">Maximizing your research productivity and impact</label>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="2">
                        <label for="feedback">Feedback</label>
                        <textarea id="feedback" name="feedback" rows="4" cols="56" placeholder="Provide feedback about each PSU event you have attended" required></textarea>
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td><button type="submit"><img src="images/submit.png" alt="Submit"></button></td>
                      <td><button type="reset"><img src="images/reset.png" alt="Reset"></button></td>
                    </tr>
                  </tfoot>
                </table>
              </form>
            </section>
          </main>
        </body>
        </html>
- target: true

### 4

- title: Fitness Club
- kind: Write
- intro: 
      Quiz 1, the version with a session list and a rating bar. Complete `index.html` so it looks like the expected output.
      
      The paper's marks: semantic structure 2, page content 1, table 2, form 2, navigation menu 2, HTML validation 1.
- files: 
  0. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Starting code</title>
           </head>
           <body>
             
           </body>
           </html>
     - locked: false
- steps: 
  0. - text: Change the page title to your student ID (digits only).
     - checks: 
       0. - t: el
          - sel: head title
          - text: ~^\d{5,12}$
          - miss: The title is not a student ID yet.
     - hint: The title is in the `head`. Replace its text with digits only.
  1. - text: Use HTML5 semantic elements: a `header` with the level 1 heading `Fitness Club`, a `nav` and a `main`.
     - checks: 
       0. - t: el
          - sel: header h1
          - text: Fitness Club
       1. - t: el
          - sel: body nav
       2. - t: el
          - sel: body main
     - hint: The `nav` can go in the `header` or just after it.
  2. - text: In the `nav`, `About` opens `about.html` and `Registration` is an internal link that jumps to the form.
     - checks: 
       0. - t: el
          - sel: nav a
          - attr: 
            - href: ~^(\./)?about\.html$
          - text: About
       1. - t: fn
          - js: 
                var a = [].filter.call(doc.querySelectorAll("nav a"), function (x) { return /^\s*registe?ration\s*$/i.test(x.textContent); })[0];
                if (!a) return { msg: "The menu has no Registration link." };
                var h = a.getAttribute("href") || "", t = h[0] === "#" && h.length > 1 && doc.getElementById(h.slice(1));
                if (h[0] !== "#") return { el: a, msg: "This link must point at an id on this page." };
                if (!t) return { el: a, msg: "No element has the id " + h.slice(1) + "." };
                if (!t.closest("form") && !t.querySelector("form")) return { el: a, msg: "That id is not on the form." };
     - hint: An internal link's `href` is `#` plus an id. Give your form an `id`.
  3. - text: Create a form that contains a table. Its first row is the header row: `Fill the form below`.
     - checks: 
       0. - t: el
          - sel: main form table
       1. - t: el
          - sel: form table tr:first-child th
          - text: Fill the form below
     - hint: The form goes around the table. The header cell is a `th` that spans both columns.
  4. - text: The second and third rows are `Name` and `Gender`. Choose the right input types; the gender is either `male` or `female`.
     - checks: 
       0. - t: el
          - sel: form table input[type="text"], form table input:not([type])
          - miss: The table has no text field for the name.
       1. - t: fn
          - js: 
                var r = doc.querySelectorAll("form table input[type=radio]");
                if (r.length !== 2) return { msg: "The gender needs two radio buttons." };
                if (!r[0].name || r[0].name !== r[1].name) return { el: r[1], msg: "Both radio buttons can be chosen at once." };
     - hint: The name is a text field. The gender is two radio buttons that share one `name`.
  5. - text: The fourth row, `Sessions`, is a drop-down list with `Stretching`, `Yoga` and `Deep Breath`. `Yoga` is selected at the start.
     - checks: 
       0. - t: el
          - sel: form table select option
          - text: ~^(stretching|yoga|deep breath)$
          - n: 3
       1. - t: el
          - sel: form table select option[selected]
          - text: Yoga
          - miss: Yoga is not selected at the start.
     - hint: The list is a `select` with three `option` tags. The one-word attribute for the default option is `selected`.
  6. - text: The fifth row is a rating bar from 1 to 5.
     - checks: 
       0. - t: el
          - sel: form table input[type="range"]
          - attr: 
            - min: 1
            - max: 5
     - hint: The input type that draws a bar is `range`. Its limits are `min` and `max`.
  7. - text: The last row has a submit button and a reset button.
     - checks: 
       0. - t: el
          - sel: form table input[type="submit"], form table button[type="submit"], form table button:not([type])
          - miss: No button submits the form.
       1. - t: el
          - sel: form table input[type="reset"], form table button[type="reset"]
          - miss: No button resets the form.
     - hint: The input types are `submit` and `reset`. Both must be inside the form.
  8. - text: HTML validation: the name, the gender and the session are required.
     - checks: 
       0. - t: el
          - sel: form input[type="text"], form input:not([type])
          - attr: 
            - required: true
       1. - t: el
          - sel: form input[type="radio"]
          - attr: 
            - required: true
       2. - t: el
          - sel: form select
          - attr: 
            - required: true
     - hint: Put `required` on the text field, on a radio button and on the `select`.
  9. - text: HTML validation: the name accepts letters only.
     - checks: 
       0. - t: fn
          - js: 
                var all = doc.querySelectorAll('form input[type="text"], form input:not([type])');
                if (!all.length) return { msg: "The name field is missing." };
                for (var n = 0; n < all.length; n++) {
                  var i = all[n], p = i.getAttribute("pattern"), lo = +(i.getAttribute("minlength") || 0), hi = +(i.getAttribute("maxlength") || 1e6), re;
                  try { re = p && new RegExp("^(?:" + p + ")$", "u"); } catch (e) { return { el: i, msg: "This pattern is not a valid regular expression." }; }
                  var ok = function (v) { return v.length >= lo && v.length <= hi && (!re || re.test(v)); };
                  var no = ["Sara", "Al"].filter(function (v) { return !ok(v); })[0], yes = ["Sara1", "123", "S@ra"].filter(ok)[0];
                  if (no) return { el: i, msg: "This field refuses " + no + ", which is valid." };
                  if (yes) return { el: i, msg: "This field still accepts " + yes + "." };
                }
     - hint: Use `pattern` with a set of letters in square brackets, followed by the sign for one or more.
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
          <title>220345678</title>
        </head>
        <body>
          <header>
            <h1>Fitness Club</h1>
            <nav>
              <a href="about.html">About</a> |
              <a href="#registration">Registration</a>
            </nav>
          </header>
          <main>
            <section>
              <form id="registration" action="action.html" method="get">
                <table border="1">
                  <thead>
                    <tr>
                      <th colspan="2">Fill the form below</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><label for="name">Name</label></td>
                      <td><input type="text" id="name" name="name" pattern="[A-Za-z]+" required></td>
                    </tr>
                    <tr>
                      <td>Gender</td>
                      <td>
                        <input type="radio" id="male" name="gender" value="male" required>
                        <label for="male">male</label>
                        <input type="radio" id="female" name="gender" value="female">
                        <label for="female">female</label>
                      </td>
                    </tr>
                    <tr>
                      <td><label for="sessions">Sessions</label></td>
                      <td>
                        <select id="sessions" name="sessions" required>
                          <option value="stretching">Stretching</option>
                          <option value="yoga" selected>Yoga</option>
                          <option value="breath">Deep Breath</option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="2">
                        <label for="rating">Provide rating between 1-5</label>
                        <input type="range" id="rating" name="rating" min="1" max="5">
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td><input type="submit"></td>
                      <td><input type="reset"></td>
                    </tr>
                  </tfoot>
                </table>
              </form>
            </section>
          </main>
        </body>
        </html>
- target: true
