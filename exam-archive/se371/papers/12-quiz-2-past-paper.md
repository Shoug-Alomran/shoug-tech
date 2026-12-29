# SE371 | Quiz 2 Past Paper

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/12-quiz-2-past-paper/12-quiz-2-past-paper.html

## Paper

SE

### SE371 · Quiz 2 Past Paper
30:00

### Explorer

⌄ 12-QUIZ-2-PAST-PAPER

question-1 › script.js

____

Question 1 of 1 · Write · 5 marks

### List of Students

The whole of Quiz 2. The page has a Load button (id load) and an empty table body. Write your code inside script.js.

The starting code was not kept with the paper, so the array is given here in script.js. The page also has a class selected with a grey background that you can use.

### Steps

- Create a function named run() that uses the DOM to display all the records of data_array in the table body with the id std_table_body: one row per student, with the ID, the name and the course. Loop over data_array. For each student create a tr, then three td with their textContent, and append them.1 mark

- The records appear when the Load button is clicked. Listen for click on the button. Give the listener the function's name, without calling it.1 mark

- The first click on a table row gives that row a background colour. Add the click listener to each tr when you create it, or one listener on the tbody.1 mark

- The second click on the same row removes the colour. classList has a method that adds a class if it is missing and removes it if it is there.1 mark

- Leave no errors in your code: it runs from the first line to the last. Read the first error in the Problems or Output tab. Look for an unclosed ( or {, or a name that is spelled differently from where you declared it.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (1)

Answer numbers count from 0, matching the numbered options.

### 1

- title: List of Students
- kind: Write
- intro: 
      The whole of Quiz 2. The page has a `Load` button (id `load`) and an empty table body. Write your code inside `script.js`.
      
      The starting code was not kept with the paper, so the array is given here in `script.js`. The page also has a class `selected` with a grey background that you can use.
- files: 
  0. - name: script.js
     - content: 
           const data_array = [
             { id: 1, name: "Asma", course: "SE371" },
             { id: 2, name: "Mira", course: "SE371" },
             { id: 3, name: "Jana", course: "SE201" }
           ];
     - locked: false
  1. - name: index.html
     - content: 
           <!DOCTYPE html>
           <html lang="en">
           <head>
             <meta charset="UTF-8">
             <meta name="viewport" content="width=device-width, initial-scale=1.0">
             <title>Quiz 2</title>
             <style>.selected { background-color: grey; }</style>
           </head>
           <body>
             <h1>List of Students</h1>
             <button id="load">Load</button>
             <table border="1">
               <thead>
                 <tr><th>ID</th><th>Name</th><th>Course</th></tr>
               </thead>
               <tbody id="std_table_body"></tbody>
             </table>
             <script src="script.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Create a function named `run()` that uses the DOM to display all the records of `data_array` in the table body with the id `std_table_body`: one row per student, with the ID, the name and the course.
     - checks: 
       0. - t: run
          - js: $("#std_table_body").innerHTML = ""; run(); return $$("#std_table_body tr").map(r => [].map.call(r.cells, c => c.textContent.trim()));
          - want: 
            0. 1 | Asma | SE371
            1. 2 | Mira | SE371
            2. 3 | Jana | SE201
          - at: run
          - say: the rows after run()
     - hint: Loop over `data_array`. For each student create a `tr`, then three `td` with their `textContent`, and append them.
  1. - text: The records appear when the `Load` button is clicked.
     - checks: 
       0. - t: run
          - js: $("#std_table_body").innerHTML = ""; fire("#load", "click"); return $$("#std_table_body tr").length;
          - want: 3
          - at: ~^[^{]*(addEventListener\(.click|onclick=)
          - say: the number of rows after clicking Load
     - hint: Listen for `click` on the button. Give the listener the function's name, without calling it.
  2. - text: The first click on a table row gives that row a background colour.
     - checks: 
       0. - t: run
          - js: $("#std_table_body").innerHTML = ""; run(); var r = $$("#std_table_body tr"), bg = x => getComputedStyle(x).backgroundColor, a = bg(r[1]), other = bg(r[0]); fire(r[1].cells[1], "click"); return [bg(r[1]) !== a, bg(r[0]) === other];
          - want: true | true
          - at: ~^[^{]*(addEventListener\(.click|onclick=)
          - say: [the clicked row changed, the other rows did not]
     - hint: Add the `click` listener to each `tr` when you create it, or one listener on the `tbody`.
  3. - text: The second click on the same row removes the colour.
     - checks: 
       0. - t: run
          - js: $("#std_table_body").innerHTML = ""; run(); var r = $$("#std_table_body tr")[1], bg = () => getComputedStyle(r).backgroundColor, a = bg(); fire(r.cells[1], "click"); var b = bg(); fire(r.cells[1], "click"); return [b !== a, bg() === a];
          - want: true | true
          - at: ~^[^{]*(addEventListener\(.click|onclick=)
          - say: [coloured after one click, clear after two]
     - hint: `classList` has a method that adds a class if it is missing and removes it if it is there.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - script.js: 
        const data_array = [
          { id: 1, name: "Asma", course: "SE371" },
          { id: 2, name: "Mira", course: "SE371" },
          { id: 3, name: "Jana", course: "SE201" }
        ];
        
        function run() {
          const tbody = document.querySelector("#std_table_body");
          tbody.innerHTML = "";
        
          data_array.forEach((student) => {
            const tr = document.createElement("tr");
        
            [student.id, student.name, student.course].forEach((value) => {
              const td = document.createElement("td");
              td.textContent = value;
              tr.appendChild(td);
            });
        
            tr.addEventListener("click", () => {
              tr.classList.toggle("selected");
            });
        
            tbody.appendChild(tr);
          });
        }
        
        document.querySelector("#load").addEventListener("click", run);
- run: 
  - main: script.js
  - kind: dom
  - page: index.html
- target: true
