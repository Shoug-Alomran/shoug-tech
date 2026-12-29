# SE371 | JavaScript Quiz - Chapter 4

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/03-javascript-quiz/03-javascript-quiz.html

## Paper

SE

### SE371 · JavaScript Quiz - Chapter 4
75:00

### Explorer

⌄ 03-JAVASCRIPT-QUIZ

question-1 › app.js

____

Question 1 of 5 · Write · 11 marks

### Functions and conditions

Write the functions below in app.js. They return their result; they do not print it.

### Steps

- Write a function getGrade(mark) that returns "A" from 90, "B" from 80, "C" from 70, "D" from 60, and "F" below 60. Test from the highest mark down with if and return. Then you never need to write an upper limit.3 marks

- Write an arrow function isPassing(mark), stored in a const, that returns true from 60 and false below. The shape is const name = (x) => .... A comparison is already true or false, so you can return it directly.2 marks

- Write a function greet(name) that returns Hello, Sara! for greet("Sara"), built with a template literal. Without an argument it returns Hello, guest!. A template literal uses backticks, with the variable inside ${ }. Give the parameter a default value with = in the brackets.3 marks

- Write a function sumAll that takes any number of arguments with a rest parameter and returns their sum. A rest parameter has three dots before its name, and inside the function it is an array. Start the sum at 0.2 marks

- Leave no errors in your code: it runs from the first line to the last. Read the first error in the Problems or Output tab. Look for an unclosed ( or {, or a name that is spelled differently from where you declared it.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (5)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Functions and conditions
- kind: Write
- intro: Write the functions below in `app.js`. They return their result; they do not print it.
- files: 
  0. - name: app.js
     - locked: false
- steps: 
  0. - text: Write a function `getGrade(mark)` that returns `"A"` from 90, `"B"` from 80, `"C"` from 70, `"D"` from 60, and `"F"` below 60.
     - checks: 
       0. - t: run
          - js: [getGrade(100), getGrade(90)]
          - want: A | A
          - at: getGrade
          - say: getGrade(100) and getGrade(90)
       1. - t: run
          - js: [getGrade(89), getGrade(80), getGrade(70), getGrade(60)]
          - want: B | B | C | D
          - at: getGrade
          - say: getGrade of 89, 80, 70 and 60
       2. - t: run
          - js: [getGrade(59), getGrade(0)]
          - want: F | F
          - at: getGrade
          - say: getGrade(59) and getGrade(0)
     - hint: Test from the highest mark down with `if` and `return`. Then you never need to write an upper limit.
  1. - text: Write an arrow function `isPassing(mark)`, stored in a `const`, that returns `true` from 60 and `false` below.
     - checks: 
       0. - t: code
          - node: VariableDeclaration
          - re: ^const isPassing=(\(\w+\)|\w+)=>
          - miss: isPassing is not an arrow function stored in a const.
          - at: isPassing
       1. - t: run
          - js: [isPassing(60), isPassing(59)]
          - want: true | false
          - at: isPassing
          - say: isPassing(60) and isPassing(59)
     - hint: The shape is `const name = (x) => ...`. A comparison is already `true` or `false`, so you can return it directly.
  2. - text: Write a function `greet(name)` that returns `Hello, Sara!` for `greet("Sara")`, built with a template literal. Without an argument it returns `Hello, guest!`.
     - checks: 
       0. - t: run
          - js: greet("Sara")
          - want: Hello, Sara!
          - at: greet
       1. - t: run
          - js: greet()
          - want: Hello, guest!
          - at: greet
       2. - t: code
          - node: TemplateLiteral
          - re: \$\{
          - miss: No template literal with ${ } was found.
          - at: greet
     - hint: A template literal uses backticks, with the variable inside `${ }`. Give the parameter a default value with `=` in the brackets.
  3. - text: Write a function `sumAll` that takes any number of arguments with a rest parameter and returns their sum.
     - checks: 
       0. - t: code
          - node: RestElement
          - re: ^\.\.\.
          - miss: No rest parameter was found.
          - at: sumAll
       1. - t: run
          - js: [sumAll(1, 2, 3), sumAll(10), sumAll(4, 5, 6, 7)]
          - want: 6 | 10 | 22
          - at: sumAll
          - say: sumAll(1, 2, 3), sumAll(10) and sumAll(4, 5, 6, 7)
     - hint: A rest parameter has three dots before its name, and inside the function it is an array. Start the sum at 0.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
        function getGrade(mark) {
          if (mark >= 90) {
            return "A";
          } else if (mark >= 80) {
            return "B";
          } else if (mark >= 70) {
            return "C";
          } else if (mark >= 60) {
            return "D";
          }
          return "F";
        }
        
        const isPassing = (mark) => mark >= 60;
        
        function greet(name = "guest") {
          return `Hello, ${name}!`;
        }
        
        function sumAll(...numbers) {
          let total = 0;
          for (let n of numbers) {
            total += n;
          }
          return total;
        }
- run: 
  - main: app.js

### 2

- title: Objects and constructors
- kind: Write
- intro: Model customers the way Lab 5 does.
- files: 
  0. - name: app.js
     - locked: false
- steps: 
  0. - text: Write a constructor function `Customer` that takes `name`, `city` and `age` and stores them as properties.
     - checks: 
       0. - t: run
          - js: var c = new Customer("Sara", "Riyadh", 21); return [c.name, c.city, c.age];
          - want: Sara | Riyadh | 21
          - at: Customer
          - say: new Customer("Sara", "Riyadh", 21)
     - hint: Inside a constructor, properties are stored on `this`. The name starts with a capital letter.
  1. - text: Give every customer a method `output()` that returns text like `Sara (21) lives in Riyadh`.
     - checks: 
       0. - t: run
          - js: new Customer("Sara", "Riyadh", 21).output()
          - want: Sara (21) lives in Riyadh
          - at: Customer
          - say: output() for Sara
       1. - t: run
          - js: new Customer("Ali", "Abha", 40).output()
          - want: Ali (40) lives in Abha
          - at: Customer
          - say: output() for Ali
     - hint: Put the method on `this` in the constructor (or on `Customer.prototype`), and `return` the text, don't print it.
  2. - text: Create an array `customers` holding three `Customer` objects of your choice, made with the constructor.
     - checks: 
       0. - t: run
          - js: customers.length
          - want: 3
          - at: customers
       1. - t: run
          - js: return customers.every(function (c) { return c instanceof Customer; });
          - want: true
          - at: customers
          - say: every item of customers was made by Customer
     - hint: Each object is made with the keyword `new`. Separate them with commas inside `[ ]`.
  3. - text: Write a function `fromCity(list, city)` that returns an array with only the customers of that city.
     - checks: 
       0. - t: run
          - js: fromCity([{ name: "A", city: "Abha" }, { name: "B", city: "Taif" }, { name: "C", city: "Abha" }], "Abha").map(c => c.name)
          - want: A | C
          - at: fromCity
          - say: the names from fromCity(list, "Abha")
       1. - t: run
          - js: fromCity([{ name: "A", city: "Abha" }], "Mecca")
          - want: 
          - at: fromCity
          - say: fromCity for a city with no customers
     - hint: One array function keeps only the items that pass a test.
  4. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
        function Customer(name, city, age) {
          this.name = name;
          this.city = city;
          this.age = age;
          this.output = function () {
            return `${this.name} (${this.age}) lives in ${this.city}`;
          };
        }
        
        const customers = [
          new Customer("Sara", "Riyadh", 21),
          new Customer("Khalid", "Jeddah", 25),
          new Customer("Noura", "Riyadh", 30)
        ];
        
        function fromCity(list, city) {
          return list.filter((c) => c.city === city);
        }
- run: 
  - main: app.js

### 3

- title: Array functions
- kind: Complete the code
- intro: `students` is given; do not change it. Answer each step with an array function (`filter`, `find`, `map`, `reduce`, `sort`), not with a loop.
- files: 
  0. - name: app.js
     - content: 
           const students = [
             { name: "Sara", major: "SE", gpa: 3.8 },
             { name: "Khalid", major: "CS", gpa: 2.9 },
             { name: "Noura", major: "SE", gpa: 3.2 },
             { name: "Faisal", major: "IS", gpa: 3.5 }
           ];
     - locked: false
- steps: 
  0. - text: `seStudents`: an array of the students whose major is `SE`.
     - checks: 
       0. - t: run
          - js: seStudents.map(s => s.name)
          - want: Sara | Noura
          - at: seStudents
          - say: the names in seStudents
       1. - t: code
          - node: CallExpression
          - re: ^students\.filter\(
          - miss: Use filter on students here.
          - at: seStudents
     - hint: `filter` keeps every item for which your function returns `true`.
  1. - text: `faisal`: the one student object named `Faisal`.
     - checks: 
       0. - t: run
          - js: faisal.gpa
          - want: 3.5
          - at: faisal
       1. - t: code
          - node: CallExpression
          - re: ^students\.find\(
          - miss: Use find on students here.
          - at: faisal
     - hint: `find` gives back the first match itself, not an array.
  2. - text: `names`: an array of all the names, in the same order.
     - checks: 
       0. - t: run
          - js: names
          - want: Sara | Khalid | Noura | Faisal
          - at: names
       1. - t: code
          - node: CallExpression
          - re: ^students\.map\(
          - miss: Use map on students here.
          - at: names
     - hint: `map` builds a new array by turning each item into something else, here its `name`.
  3. - text: `averageGpa`: the average of the four GPAs, as a number.
     - checks: 
       0. - t: run
          - js: return Math.round(averageGpa * 100) / 100;
          - want: 3.35
          - at: averageGpa
          - say: averageGpa
       1. - t: code
          - node: CallExpression
          - re: ^students(\.map\(.*\))?\.reduce\(
          - miss: Use reduce on students here.
          - at: averageGpa
     - hint: `reduce` adds up the GPAs, starting from 0. Then divide by how many there are.
  4. - text: `ranked`: the students from the highest GPA to the lowest. `students` itself must keep its order.
     - checks: 
       0. - t: run
          - js: ranked.map(s => s.name)
          - want: Sara | Faisal | Noura | Khalid
          - at: ranked
          - say: the names in ranked
       1. - t: run
          - js: return ranked.length === 4 && students[1].name === "Khalid" && ranked !== students;
          - want: true
          - at: ranked
          - say: students keeps its original order
     - hint: `sort` changes the array it is called on, so copy it first with `[...students]`. For highest first, compare b with a.
  5. - text: Use no loops anywhere in the file.
     - checks: 
       0. - t: run
          - js: seStudents.length + names.length
          - want: 6
          - say: the first and third results together
       1. - t: code
          - node: ForStatement | ForOfStatement | ForInStatement | WhileStatement | DoWhileStatement
          - re: .
          - miss: This is a loop. The question asks for array functions.
          - not: true
     - hint: Remove any `for`, `while` or `do`. An array function covers each step.
  6. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
        const students = [
          { name: "Sara", major: "SE", gpa: 3.8 },
          { name: "Khalid", major: "CS", gpa: 2.9 },
          { name: "Noura", major: "SE", gpa: 3.2 },
          { name: "Faisal", major: "IS", gpa: 3.5 }
        ];
        
        const seStudents = students.filter((s) => s.major === "SE");
        
        const faisal = students.find((s) => s.name === "Faisal");
        
        const names = students.map((s) => s.name);
        
        const averageGpa = students.reduce((sum, s) => sum + s.gpa, 0) / students.length;
        
        const ranked = [...students].sort((a, b) => b.gpa - a.gpa);
- run: 
  - main: app.js

### 4

- title: JSON and destructuring
- kind: Complete the code
- intro: `data` is a JSON string, as it would arrive from a server. Do not change it.
- files: 
  0. - name: app.js
     - content: const data = '[{"id":1,"title":"Dune","price":45},{"id":2,"title":"Emma","price":30}]';
     - locked: false
- steps: 
  0. - text: `books`: the array of objects that `data` describes.
     - checks: 
       0. - t: run
          - js: books.slice(0, 2).map(b => b.title)
          - want: Dune | Emma
          - at: books
          - say: the first two titles in books
       1. - t: code
          - node: CallExpression
          - re: ^JSON\.parse\(data
          - miss: Use JSON to parse data.
          - at: books
     - hint: `data` is text. The `JSON` object has one method that reads text and one that writes it.
  1. - text: Add a third book to `books` with id `3`, title `Hamlet` and price `25`.
     - checks: 
       0. - t: run
          - js: books[2]
          - want: 
            - id: 3
            - title: Hamlet
            - price: 25
          - at: ~^books\.push\(
     - hint: `push` adds to the end. Use the same three property names as the other books, and keep the numbers without quotes.
  2. - text: Use array destructuring to put the first book in a variable `first`.
     - checks: 
       0. - t: run
          - js: first.title
          - want: Dune
       1. - t: code
          - node: ArrayPattern
          - re: first
          - miss: No array destructuring creates first.
     - hint: Array destructuring has `[ ]` on the left of the `=`.
  3. - text: Use object destructuring to take `title` and `price` out of `first`.
     - checks: 
       0. - t: run
          - js: [title, price]
          - want: Dune | 45
       1. - t: code
          - node: ObjectPattern
          - re: title.*price|price.*title
          - miss: No object destructuring takes title and price.
     - hint: Object destructuring has `{ }` on the left, with the property names inside.
  4. - text: `json`: the updated `books` array turned back into a JSON string.
     - checks: 
       0. - t: run
          - js: return typeof json;
          - want: string
          - at: json
          - say: typeof json
       1. - t: run
          - js: JSON.parse(json).map(b => b.id)
          - want: 1 | 2 | 3
          - at: json
          - say: the ids inside json
     - hint: Use the opposite of the method from step 1, after you added the book.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - app.js: 
        const data = '[{"id":1,"title":"Dune","price":45},{"id":2,"title":"Emma","price":30}]';
        
        const books = JSON.parse(data);
        
        books.push({ id: 3, title: "Hamlet", price: 25 });
        
        const [first] = books;
        
        const { title, price } = first;
        
        const json = JSON.stringify(books);
- run: 
  - main: app.js

### 5

- title: Four broken functions
- kind: Fix the bugs
- intro: Each function has one mistake. The comment says what it should do. Correct the code; keep the function names.
- files: 
  0. - name: app.js
     - content: 
           // Returns the sum of all numbers in the list.
           function total(list) {
             let sum = 0;
             for (let i = 0; i <= list.length; i++) {
               sum += list[i];
             }
             return sum;
           }
           
           // Returns true only when the text is exactly "admin".
           function isAdmin(role) {
             if (role = "admin") {
               return true;
             }
             return false;
           }
           
           // Returns a new array with every price doubled.
           const doubled = (prices) => {
             prices.map((p) => p * 2);
           };
           
           // Returns the largest number, also when all numbers are negative.
           function largest(list) {
             let max = 0;
             for (const n of list) {
               if (n > max) {
                 max = n;
               }
             }
             return max;
           }
     - locked: false
- steps: 
  0. - text: Fix `total`.
     - checks: 
       0. - t: run
          - js: total([1, 2, 3])
          - want: 6
          - at: total
       1. - t: run
          - js: total([])
          - want: 0
          - at: total
     - hint: What is `list[i]` when `i` equals `list.length`? Look at the condition of the loop.
  1. - text: Fix `isAdmin`.
     - checks: 
       0. - t: run
          - js: [isAdmin("admin"), isAdmin("student")]
          - want: true | false
          - at: isAdmin
          - say: isAdmin("admin") and isAdmin("student")
     - hint: One `=` stores a value. Comparing needs more of them.
  2. - text: Fix `doubled`.
     - checks: 
       0. - t: run
          - js: doubled([5, 10])
          - want: 10 | 20
          - at: doubled
     - hint: An arrow function with `{ }` gives nothing back unless you write one keyword.
  3. - text: Fix `largest`.
     - checks: 
       0. - t: run
          - js: [largest([-5, -2, -9]), largest([3, 8, 1])]
          - want: -2 | 8
          - at: largest
          - say: largest([-5, -2, -9]) and largest([3, 8, 1])
     - hint: Try it by hand with -5 and -2. What is `max` before the loop starts, and is that number in the list?
- solution: 
  - app.js: 
        // Returns the sum of all numbers in the list.
        function total(list) {
          let sum = 0;
          for (let i = 0; i < list.length; i++) {
            sum += list[i];
          }
          return sum;
        }
        
        // Returns true only when the text is exactly "admin".
        function isAdmin(role) {
          if (role === "admin") {
            return true;
          }
          return false;
        }
        
        // Returns a new array with every price doubled.
        const doubled = (prices) => {
          return prices.map((p) => p * 2);
        };
        
        // Returns the largest number, also when all numbers are negative.
        function largest(list) {
          let max = list[0];
          for (const n of list) {
            if (n > max) {
              max = n;
            }
          }
          return max;
        }
- run: 
  - main: app.js
