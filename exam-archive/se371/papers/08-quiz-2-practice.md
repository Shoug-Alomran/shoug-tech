# SE371 | Quiz 2 Practice - Chapters 4 and 5

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/08-quiz-2-practice/08-quiz-2-practice.html

## Paper

SE

### SE371 · Quiz 2 Practice - Chapters 4 and 5
45:00

### Explorer

⌄ 08-QUIZ-2-PRACTICE

question-1 › app.js

____

Question 1 of 2 · Write · 6 marks

### Course registration logic

Write the logic of a small registration system. Nothing here touches a page.

### Steps

- openCodes: an array with the codes of the courses that still have seats. Two steps in a row: keep the courses with seats above 0 (filter), then take only the code of each (map).1 mark

- Write a function totalHours(list) that returns the sum of the hours of the courses in the list, and 0 for an empty list. With reduce, the starting value you give is also the answer for an empty list.1 mark

- Write a constructor function Student that takes a name, stores it, and starts with an empty array courses. Store both on this. Each student needs a new [], made inside the constructor.1 mark

- Give it a method register(course). If the course has seats, it adds the course to the student, takes one seat away and returns true. Use push on the student's courses, then lower course.seats by one. Return at the end.1 mark

- If the course has no seats, register changes nothing and returns false. Check the seats first and return right away, before anything changes.1 mark

- Leave no errors in your code: it runs from the first line to the last. Read the first error in the Problems or Output tab. Look for an unclosed ( or {, or a name that is spelled differently from where you declared it.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (2)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Course registration logic
- kind: Write
- intro: Write the logic of a small registration system. Nothing here touches a page.
- files: 
  0. - name: app.js
     - content: 
           const courses = [
             { code: "SE371", hours: 3, seats: 2 },
             { code: "CS331", hours: 3, seats: 0 },
             { code: "PHY205", hours: 4, seats: 5 }
           ];
     - locked: false
- steps: 
  0. - text: `openCodes`: an array with the codes of the courses that still have seats.
     - checks: 
       0. - t: run
          - js: openCodes
          - want: SE371 | PHY205
          - at: openCodes
     - hint: Two steps in a row: keep the courses with seats above 0 (`filter`), then take only the code of each (`map`).
  1. - text: Write a function `totalHours(list)` that returns the sum of the hours of the courses in the list, and `0` for an empty list.
     - checks: 
       0. - t: run
          - js: [totalHours([{ hours: 3 }, { hours: 4 }]), totalHours([])]
          - want: 7 | 0
          - at: totalHours
          - say: totalHours of 3 and 4 hours, then of an empty list
     - hint: With `reduce`, the starting value you give is also the answer for an empty list.
  2. - text: Write a constructor function `Student` that takes a `name`, stores it, and starts with an empty array `courses`.
     - checks: 
       0. - t: run
          - js: var s = new Student("Sara"); return [s.name, s.courses];
          - want: 
            0. Sara
            1. 
          - at: Student
          - say: new Student("Sara")
     - hint: Store both on `this`. Each student needs a new `[]`, made inside the constructor.
  3. - text: Give it a method `register(course)`. If the course has seats, it adds the course to the student, takes one seat away and returns `true`.
     - checks: 
       0. - t: run
          - js: var s = new Student("A"), c = { code: "X", hours: 3, seats: 2 }; var r = s.register(c); return [r, s.courses.length, c.seats];
          - want: true | 1 | 1
          - at: Student
          - say: [result, courses, seats left] for an open course
     - hint: Use `push` on the student's courses, then lower `course.seats` by one. Return at the end.
  4. - text: If the course has no seats, `register` changes nothing and returns `false`.
     - checks: 
       0. - t: run
          - js: var s = new Student("A"), c = { code: "X", hours: 3, seats: 0 }; var r = s.register(c); return [r, s.courses.length, c.seats];
          - want: false | 0 | 0
          - at: Student
          - say: [result, courses, seats left] for a full course
     - hint: Check the seats first and `return` right away, before anything changes.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
        const courses = [
          { code: "SE371", hours: 3, seats: 2 },
          { code: "CS331", hours: 3, seats: 0 },
          { code: "PHY205", hours: 4, seats: 5 }
        ];
        
        const openCodes = courses.filter((c) => c.seats > 0).map((c) => c.code);
        
        function totalHours(list) {
          return list.reduce((sum, c) => sum + c.hours, 0);
        }
        
        function Student(name) {
          this.name = name;
          this.courses = [];
          this.register = function (course) {
            if (course.seats === 0) {
              return false;
            }
            this.courses.push(course);
            course.seats--;
            return true;
          };
        }
- run: 
  - main: app.js

### 2

- title: Filter employees by city
- kind: Complete the code
- intro: This is the second half of Lab 6: the list of cities comes from the data, and the button filters the results.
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
             <title>Employees</title>
           </head>
           <body>
             <select id="cities"></select>
             <button id="search">Search</button>
             <ul id="results"></ul>
             <script src="index.js"></script>
           </body>
           </html>
     - locked: true
- steps: 
  0. - text: Write a function `show(list)` that empties `results`, then adds one `li` with the name of each employee in the list.
     - checks: 
       0. - t: run
          - js: show([{ name: "Ali" }, { name: "Mona" }]); var a = $$("#results li").map(l => l.textContent.trim()); show([{ name: "Huda" }]); return [a, $$("#results li").map(l => l.textContent.trim())];
          - want: 
            0. Ali | Mona
            1. Huda
          - at: show
          - say: the results after show with Ali and Mona, then with Huda
     - hint: Setting `innerHTML` to an empty string clears the list. Then create, fill and append one `li` per employee.
  1. - text: When the page loads, fill `cities` with one `option` per city, without repeating a city.
     - checks: 
       0. - t: run
          - js: $$("#cities option").map(o => o.value).filter(v => /^(Riyadh|Jeddah|Abha)$/.test(v)).sort()
          - want: Abha | Jeddah | Riyadh
          - say: the city options
     - hint: For each city, create an `option` and append it to the list. This code runs directly, not inside a click.
  2. - text: Get the unique cities with a `Set`.
     - checks: 
       0. - t: code
          - node: NewExpression
          - re: ^new Set\(
          - miss: No Set was found.
     - hint: `new Set(array)` drops repeats. First make an array of only the cities with `map`.
  3. - text: Clicking `search` shows only the employees of the chosen city.
     - checks: 
       0. - t: run
          - js: $("#cities").value = "Riyadh"; fire("#search", "click"); var a = $$("#results li").map(l => l.textContent.trim()); $("#cities").value = "Abha"; fire("#search", "click"); return [a, $$("#results li").map(l => l.textContent.trim())];
          - want: 
            0. Sara | Noura
            1. Faisal
          - at: ~addEventListener\(.click
          - say: the results for Riyadh, then for Abha
     - hint: In the click listener, `filter` the employees by the list's `value` and give the result to `show`.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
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
        
        const cities = document.querySelector("#cities");
        const results = document.querySelector("#results");
        
        function show(list) {
          results.innerHTML = "";
          for (const employee of list) {
            const li = document.createElement("li");
            li.textContent = employee.name;
            results.appendChild(li);
          }
        }
        
        const unique = new Set(employees.map((e) => e.city));
        
        for (const city of unique) {
          const option = document.createElement("option");
          option.value = city;
          option.textContent = city;
          cities.appendChild(option);
        }
        
        document.querySelector("#search").addEventListener("click", () => {
          show(employees.filter((e) => e.city === cities.value));
        });
- run: 
  - main: index.js
  - kind: dom
  - page: index.html
- target: true
