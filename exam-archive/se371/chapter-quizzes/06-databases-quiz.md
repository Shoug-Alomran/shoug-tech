# SE371 | Databases Quiz - Chapter 7

Course: SE371  
Source: docs/academics/software-engineering/se371/exams/06-databases-quiz/06-databases-quiz.html

## Paper

SE

### SE371 · Databases Quiz - Chapter 7
75:00

### Explorer

⌄ 06-DATABASES-QUIZ

question-1 › model › country.js

____

Question 1 of 4 · Write · 10 marks

### Connect and define a model

Set up Sequelize for the countries table of Lab 10. config/database.js makes the connection and model/country.js defines the table.

### Steps

- database.js: import sequelize and create a Sequelize object for the database se371db, user root, password root. Import with { Sequelize }, then use new. The order is database, user, password, options.1 mark

- In its options, set the dialect to mysql and the host to localhost. The options are an object: the 4th argument.1 mark

- Export an object whose sequelize property is that connection. Export an object, not the connection alone: { } around the name.1 mark

- country.js: import the connection and DataTypes, then define the model Country. The path goes up one folder with ../. define is called on the connection and takes the name first, then the columns.1 mark

- id is an integer and the primary key. Types come from DataTypes. The other setting is primaryKey.1 mark

- name is a string, unique, and can't be empty (null). Not null is allowNull, with a value of true or false. Which one do you need?1 mark

- phone_code is a string and unique. The same two settings as name, without the null one.1 mark

- Do not store timestamps, and export the model. timestamps belongs in a separate object: the 3rd argument of define.2 marks

- Leave no errors in your code: it runs from the first line to the last. Read the first error in the Problems or Output tab. Look for an unclosed ( or {, or a name that is spelled differently from where you declared it.1 mark

You can check as often as you like. Only the steps above are graded, and this exam is open book.

Write your answer, then press Check my code (Ctrl+Enter). Every line you wrote is listed here with its result.

## Questions with answers (4)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Connect and define a model
- kind: Write
- intro: Set up Sequelize for the countries table of Lab 10. `config/database.js` makes the connection and `model/country.js` defines the table.
- files: 
  0. - name: model/country.js
     - locked: false
  1. - name: config/database.js
     - locked: false
- steps: 
  0. - text: `database.js`: import `sequelize` and create a Sequelize object for the database `se371db`, user `root`, password `root`.
     - checks: 
       0. - t: run
          - js: var c = __require("./config/database") && __sequelize.config; return [c.db, c.user, c.pass];
          - want: se371db | root | root
          - say: [database, user, password]
          - file: config/database.js
     - hint: Import with `{ Sequelize }`, then use `new`. The order is database, user, password, options.
  1. - text: In its options, set the dialect to `mysql` and the host to `localhost`.
     - checks: 
       0. - t: run
          - js: __require("./config/database"); var o = __sequelize.config.options; return [o.dialect, o.host];
          - want: mysql | localhost
          - say: [dialect, host]
          - file: config/database.js
     - hint: The options are an object: the 4th argument.
  2. - text: Export an object whose `sequelize` property is that connection.
     - checks: 
       0. - t: run
          - js: __require("./config/database").sequelize === __sequelize
          - want: true
          - say: the sequelize property is exported
          - file: config/database.js
     - hint: Export an object, not the connection alone: `{ }` around the name.
  3. - text: `country.js`: import the connection and `DataTypes`, then define the model `Country`.
     - checks: 
       0. - t: run
          - js: !!__models.Country
          - want: true
          - at: ~\.define\(
          - say: the model Country exists
     - hint: The path goes up one folder with `../`. `define` is called on the connection and takes the name first, then the columns.
  4. - text: `id` is an integer and the primary key.
     - checks: 
       0. - t: run
          - js: [typeOf("Country", "id"), __models.Country.attrs.id.primaryKey]
          - want: INTEGER | true
          - at: ~\.define\(
          - say: [type, primaryKey] of id
     - hint: Types come from `DataTypes`. The other setting is `primaryKey`.
  5. - text: `name` is a string, unique, and can't be empty (null).
     - checks: 
       0. - t: run
          - js: var a = __models.Country.attrs.name; return [typeOf("Country", "name"), !!a.unique, a.allowNull];
          - want: STRING | true | false
          - at: ~\.define\(
          - say: [type, unique, allowNull] of name
     - hint: Not null is `allowNull`, with a value of `true` or `false`. Which one do you need?
  6. - text: `phone_code` is a string and unique.
     - checks: 
       0. - t: run
          - js: [typeOf("Country", "phone_code"), !!__models.Country.attrs.phone_code.unique]
          - want: STRING | true
          - at: ~\.define\(
          - say: [type, unique] of phone_code
     - hint: The same two settings as `name`, without the null one.
  7. - text: Do not store timestamps, and export the model.
     - checks: 
       0. - t: run
          - js: __models.Country.options.timestamps
          - want: false
          - at: ~\.define\(
          - say: the timestamps option
       1. - t: run
          - js: return !!window.mod && mod === __models.Country;
          - want: true
          - say: module.exports is the model
     - hint: `timestamps` belongs in a separate object: the 3rd argument of `define`.
  8. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - config/database.js: 
        const { Sequelize } = require("sequelize");
        
        const sequelize = new Sequelize("se371db", "root", "root", {
          dialect: "mysql",
          host: "localhost"
        });
        
        module.exports = { sequelize };
  - model/country.js: 
        const { DataTypes } = require("sequelize");
        const db = require("../config/database");
        
        const Country = db.sequelize.define("Country", {
          id: {
            type: DataTypes.INTEGER,
            primaryKey: true
          },
          name: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false
          },
          phone_code: {
            type: DataTypes.STRING,
            unique: true
          }
        }, {
          timestamps: false
        });
        
        module.exports = Country;
- run: 
  - main: model/country.js
  - kind: node

### 2

- title: Create and read
- kind: Complete the code
- intro: Write the customer routes in `routes.js`. The model has the columns `id`, `name`, `position`, `age` and `city`.
- files: 
  0. - name: routes.js
     - content: 
           const express = require("express");
           const router = express.Router();
           const Customer = require("./model/customer");
           
           
           
           module.exports = router;
     - locked: false
  1. - name: model/customer.js
     - content: 
           const { DataTypes } = require("sequelize");
           const db = require("../config/database");
           
           const Customer = db.sequelize.define("Customer", {
             id: { type: DataTypes.INTEGER, primaryKey: true },
             name: { type: DataTypes.STRING, allowNull: false },
             position: { type: DataTypes.STRING },
             age: { type: DataTypes.INTEGER },
             city: { type: DataTypes.STRING }
           });
           
           module.exports = Customer;
     - locked: true
- steps: 
  0. - text: `GET /customers/v1` answers with status 200 and all the customers.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];return l.map(c => c.name).sort();
          - want: Faisal | Khalid | Noura | Sara
          - at: ~^router\.get\(./customers/v1/?.,
          - say: the names from GET /customers/v1
     - hint: `findAll` returns a promise, so make the function `async` and `await` it.
  1. - text: `GET /customers/v1/:id` answers with the one customer who has that id, as an object.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1/3"); return r.json && r.json.name;
          - want: Noura
          - at: ~^router\.get\(./customers/v1/:
          - say: the name from GET /customers/v1/3
     - hint: `findOne` gives an object and `findAll` gives an array. The condition goes in `where`, with the id from `request.params`.
  2. - text: `GET /customers/v1/position/:position` answers with the customers in that position.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1/position/Developer"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];return l.map(c => c.name).sort();
          - want: Noura | Sara
          - at: ~^router\.get\(./customers/v1/position
          - say: the names for the position Developer
     - hint: Here there can be several customers, so go back to `findAll`, with a `where`.
  3. - text: That last route sends only the `id` and the `name` (a projection).
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1/position/Tester"); return Object.keys((Array.isArray(r.json) ? r.json : Object.values(r.json)[0])[0]).sort();
          - want: id | name
          - at: ~^router\.get\(./customers/v1/position
          - say: the properties sent
     - hint: Next to `where`, add `attributes`: an array of the column names you want.
  4. - text: `POST /customers/v1` saves the customer sent in the body and answers with status 201 and the new customer.
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/customers/v1", { id: 9, name: "Huda", position: "Designer", age: 27, city: "Taif" }); return [r.status, r.json && r.json.name];
          - want: 201 | Huda
          - at: ~^router\.post\(
          - say: [status, name] after POST
       1. - t: run
          - js: var c = await __models.Customer.findOne({ where: { id: 9 } }); return c && [c.name, c.position, c.age, c.city];
          - want: Huda | Designer | 27 | Taif
          - at: ~^router\.post\(
          - say: the saved row
     - hint: Take the values from `request.body`. Either `build` then `save`, or `create`. 201 means created.
  5. - text: If saving fails, the POST route still answers, with status 500 or 400 and JSON. Use `try` and `catch`.
     - checks: 
       0. - t: run
          - js: var r = await req("POST", "/customers/v1", { id: 10 }); return [r.status === 500 || r.status === 400, r.json !== undefined];
          - want: true | true
          - at: ~^router\.post\(
          - say: [error status, JSON sent] for a customer with no name
       1. - t: code
          - node: TryStatement
          - re: .
          - miss: No try and catch was found.
          - at: ~^router\.post\(
     - hint: Put the saving inside `try`, and send the error answer from `catch`.
  6. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - routes.js: 
        const express = require("express");
        const router = express.Router();
        const Customer = require("./model/customer");
        
        router.get("/customers/v1", async (request, response) => {
          const customers = await Customer.findAll();
          response.status(200).json(customers);
        });
        
        router.get("/customers/v1/:id", async (request, response) => {
          const customer = await Customer.findOne({
            where: { id: request.params.id }
          });
          response.status(200).json(customer);
        });
        
        router.get("/customers/v1/position/:position", async (request, response) => {
          const customers = await Customer.findAll({
            attributes: ["id", "name"],
            where: { position: request.params.position }
          });
          response.status(200).json(customers);
        });
        
        router.post("/customers/v1", async (request, response) => {
          const { id, name, position, age, city } = request.body;
          const newCustomer = Customer.build({ id, name, position, age, city });
          try {
            await newCustomer.save();
            response.status(201).json(newCustomer);
          } catch (error) {
            response.status(500).json({ error: error.message });
          }
        });
        
        module.exports = router;
- run: 
  - main: routes.js
  - kind: node
  - modules: 
    - customer: 
          module.exports = makeModel("Customer", {
            id: { type: "INTEGER", primaryKey: true },
            name: { type: "STRING", allowNull: false },
            position: { type: "STRING" },
            age: { type: "INTEGER" },
            city: { type: "STRING" }
          }, {}, [
            { id: 1, name: "Sara", position: "Developer", age: 24, city: "Riyadh" },
            { id: 2, name: "Khalid", position: "Tester", age: 31, city: "Jeddah" },
            { id: 3, name: "Noura", position: "Developer", age: 38, city: "Jeddah" },
            { id: 4, name: "Faisal", position: "Manager", age: 45, city: "Abha" }
          ]);

### 3

- title: Queries with operators
- kind: Complete the code
- intro: Write four search routes on the same customers. Let the database do the filtering, with `where` and `Op`.
- files: 
  0. - name: routes.js
     - content: 
           const express = require("express");
           const router = express.Router();
           const Customer = require("./model/customer");
           
           
           
           module.exports = router;
     - locked: false
  1. - name: model/customer.js
     - content: 
           const { DataTypes } = require("sequelize");
           const db = require("../config/database");
           
           const Customer = db.sequelize.define("Customer", {
             id: { type: DataTypes.INTEGER, primaryKey: true },
             name: { type: DataTypes.STRING, allowNull: false },
             position: { type: DataTypes.STRING },
             age: { type: DataTypes.INTEGER },
             city: { type: DataTypes.STRING }
           });
           
           module.exports = Customer;
     - locked: true
- steps: 
  0. - text: Import `Op` from `sequelize`.
     - checks: 
       0. - t: code
          - node: VariableDeclarator
          - re: Op.*require\(.sequelize.\)
          - miss: Op is not imported yet.
     - hint: `Op` is one of the things the `sequelize` package exports, so take it out with `{ }`.
  1. - text: `GET /customers/v1/lt/age/:age`: customers younger than that age.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1/lt/age/38"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];return l.map(c => c.name).sort();
          - want: Khalid | Sara
          - at: ~^router\.get\(./customers/v1/lt
          - say: the names younger than 38
       1. - t: code
          - node: MemberExpression
          - re: ^Op\.lt$
          - miss: The less-than operator is not used.
     - hint: Less than is `Op.lt`. An operator is used as a key in square brackets: `[Op...]`.
  2. - text: `GET /customers/v1/not/city/:city`: customers from any city except that one.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1/not/city/Jeddah"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];return l.map(c => c.name).sort();
          - want: Faisal | Sara
          - at: ~^router\.get\(./customers/v1/not
          - say: the names outside Jeddah
       1. - t: code
          - node: MemberExpression
          - re: ^Op\.(ne|not|notIn)$
          - miss: The not-equal operator is not used.
     - hint: Not equal is `Op.ne`. It goes inside the `city` condition.
  3. - text: `GET /customers/v1/and/position/:position/city/:city`: customers who match both.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1/and/position/Developer/city/Jeddah"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];return l.map(c => c.name).sort();
          - want: Noura
          - at: ~^router\.get\(./customers/v1/and
          - say: the developers in Jeddah
     - hint: `Op.and` takes an array of conditions, or put both columns in the same `where`.
  4. - text: `GET /customers/v1/or/position/:position/city/:city`: customers who match at least one.
     - checks: 
       0. - t: run
          - js: var r = await req("GET", "/customers/v1/or/position/Developer/city/Jeddah"); if (r.error) throw new Error(r.error); var l = Array.isArray(r.json) ? r.json : Object.values(r.json || {}).find(Array.isArray) || [];return l.map(c => c.name).sort();
          - want: Khalid | Noura | Sara
          - at: ~^router\.get\(./customers/v1/or
          - say: the names who are developers or from Jeddah
       1. - t: code
          - node: MemberExpression
          - re: ^Op\.or$
          - miss: The or operator is not used.
     - hint: `Op.or` takes an array with one small object per condition.
  5. - text: Leave no errors in your code: it runs from the first line to the last.
     - checks: 
       0. - t: clean
     - hint: Read the first error in the Problems or Output tab. Look for an unclosed `(` or `{`, or a name that is spelled differently from where you declared it.
- solution: 
  - routes.js: 
        const express = require("express");
        const router = express.Router();
        const Customer = require("./model/customer");
        const { Op } = require("sequelize");
        
        router.get("/customers/v1/lt/age/:age", async (request, response) => {
          const customers = await Customer.findAll({
            where: { age: { [Op.lt]: request.params.age } }
          });
          response.status(200).json(customers);
        });
        
        router.get("/customers/v1/not/city/:city", async (request, response) => {
          const customers = await Customer.findAll({
            where: { city: { [Op.ne]: request.params.city } }
          });
          response.status(200).json(customers);
        });
        
        router.get("/customers/v1/and/position/:position/city/:city", async (request, response) => {
          const customers = await Customer.findAll({
            where: {
              [Op.and]: [{ position: request.params.position }, { city: request.params.city }]
            }
          });
          response.status(200).json(customers);
        });
        
        router.get("/customers/v1/or/position/:position/city/:city", async (request, response) => {
          const customers = await Customer.findAll({
            where: {
              [Op.or]: [{ position: request.params.position }, { city: request.params.city }]
            }
          });
          response.status(200).json(customers);
        });
        
        module.exports = router;
- run: 
  - main: routes.js
  - kind: node
  - modules: 
    - customer: 
          module.exports = makeModel("Customer", {
            id: { type: "INTEGER", primaryKey: true },
            name: { type: "STRING", allowNull: false },
            position: { type: "STRING" },
            age: { type: "INTEGER" },
            city: { type: "STRING" }
          }, {}, [
            { id: 1, name: "Sara", position: "Developer", age: 24, city: "Riyadh" },
            { id: 2, name: "Khalid", position: "Tester", age: 31, city: "Jeddah" },
            { id: 3, name: "Noura", position: "Developer", age: 38, city: "Jeddah" },
            { id: 4, name: "Faisal", position: "Manager", age: 45, city: "Abha" }
          ]);

### 4

- title: Update and delete
- kind: Fix the bugs
- intro: These two routes were copied in a hurry and do not work. Find out why and correct them.
- files: 
  0. - name: routes.js
     - content: 
           const express = require("express");
           const router = express.Router();
           const Customer = require("./model/customer");
           
           // Changes the city of one customer. The new city is in the request body.
           router.post("/customers/v1/:id", async (request, response) => {
             const customer = await Customer.findOne({
               where: { id: request.body.id }
             });
             customer.city = request.params.city;
             response.status(200).json(customer);
           });
           
           // Deletes every customer from one city and answers with how many were deleted.
           router.delete("/customers/v1/city/:city", (request, response) => {
             const deleted = Customer.destroy({
               where: { city: request.query.city }
             });
             response.status(200).json({ deleted: deleted });
           });
           
           module.exports = router;
     - locked: false
  1. - name: model/customer.js
     - content: 
           const { DataTypes } = require("sequelize");
           const db = require("../config/database");
           
           const Customer = db.sequelize.define("Customer", {
             id: { type: DataTypes.INTEGER, primaryKey: true },
             name: { type: DataTypes.STRING, allowNull: false },
             position: { type: DataTypes.STRING },
             age: { type: DataTypes.INTEGER },
             city: { type: DataTypes.STRING }
           });
           
           module.exports = Customer;
     - locked: true
- steps: 
  0. - text: The first route must answer the HTTP method used for updating.
     - checks: 
       0. - t: run
          - js: var r = await req("PUT", "/customers/v1/1", { city: "Mecca" }); return r.status;
          - want: 200
          - at: ~^router\.(put|post|patch)\(
          - say: the status of PUT /customers/v1/1
     - hint: `post` is for creating. Which HTTP method is for updating?
  1. - text: It must find the customer by the id in the address, and change the city to the one in the body.
     - checks: 
       0. - t: run
          - js: var r = await req("PUT", "/customers/v1/1", { city: "Mecca" }); return r.json && [r.json.id, r.json.city];
          - want: 1 | Mecca
          - at: ~^router\.(put|post|patch)\(
          - say: [id, city] after PUT
     - hint: Read the comment above the route. Which value comes from `params` and which one from `body`? They are swapped.
  2. - text: It must save the change in the database.
     - checks: 
       0. - t: code
          - node: AwaitExpression
          - re: ^await(\s|\()?.*\.(save|update)\(
          - miss: The changed customer is never saved.
          - at: ~^router\.(put|post|patch)\(
     - hint: Changing the property only changes the object in memory. One more call on the customer writes it, and it needs `await`.
  3. - text: The second route must delete the customers of the city in the address, and wait for the result before answering.
     - checks: 
       0. - t: run
          - js: var r = await req("DELETE", "/customers/v1/city/Jeddah"); return r.json && r.json.deleted;
          - want: 2
          - at: ~^router\.delete\(
          - say: deleted after DELETE /customers/v1/city/Jeddah
     - hint: `destroy` returns a promise: you need two keywords. Also check where the city is read from: it is part of the address, not after a `?`.
  4. - text: All other customers must stay.
     - checks: 
       0. - t: run
          - js: var before = __models.Customer.rows.length; await req("DELETE", "/customers/v1/city/Abha"); return __models.Customer.rows.map(c => c.name);
          - want: Sara
          - at: ~^router\.delete\(
          - say: who is left after also deleting Abha
     - hint: This is about the `where`: if the city in it is wrong or `undefined`, the wrong customers are touched.
- solution: 
  - routes.js: 
        const express = require("express");
        const router = express.Router();
        const Customer = require("./model/customer");
        
        // Changes the city of one customer. The new city is in the request body.
        router.put("/customers/v1/:id", async (request, response) => {
          const customer = await Customer.findOne({
            where: { id: request.params.id }
          });
          customer.city = request.body.city;
          await customer.save();
          response.status(200).json(customer);
        });
        
        // Deletes every customer from one city and answers with how many were deleted.
        router.delete("/customers/v1/city/:city", async (request, response) => {
          const deleted = await Customer.destroy({
            where: { city: request.params.city }
          });
          response.status(200).json({ deleted: deleted });
        });
        
        module.exports = router;
- run: 
  - main: routes.js
  - kind: node
  - modules: 
    - customer: 
          module.exports = makeModel("Customer", {
            id: { type: "INTEGER", primaryKey: true },
            name: { type: "STRING", allowNull: false },
            position: { type: "STRING" },
            age: { type: "INTEGER" },
            city: { type: "STRING" }
          }, {}, [
            { id: 1, name: "Sara", position: "Developer", age: 24, city: "Riyadh" },
            { id: 2, name: "Khalid", position: "Tester", age: 31, city: "Jeddah" },
            { id: 3, name: "Noura", position: "Developer", age: 38, city: "Jeddah" },
            { id: 4, name: "Faisal", position: "Manager", age: 45, city: "Abha" }
          ]);
