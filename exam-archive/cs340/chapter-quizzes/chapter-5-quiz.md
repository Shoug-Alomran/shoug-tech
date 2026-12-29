# CS340 - Chapter 5: Basic SQL Exam

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/chapter-5-quiz.html

## Paper

### 💾 Chapter 5: Basic SQL

CS340 - Introduction to Database Systems

 Question 1/24 ✨ Generated

What does the SELECT statement do in SQL?

 ( )  Creates a new table in the database

 ( )  Retrieves data from one or more tables

 ( )  Modifies existing data in a table

 ( )  Deletes rows from a table

### Exam Results 🎉

 0% Score

 Total Questions: 0

 Correct Answers: 0

 Incorrect Answers: 0

  Question 1 of 24

Prepared by: Shoug Alomran

CS340 - Introduction to Database Systems

 ____ 0/0

## Questions with answers (24)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- question: What does the SELECT statement do in SQL?
- options: 
  0. Creates a new table in the database
  1. Retrieves data from one or more tables
  2. Modifies existing data in a table
  3. Deletes rows from a table
- correct: 1
- explanation: The SELECT statement is used to retrieve (query) data from a database. It allows you to specify which columns and rows you want to fetch from one or more tables.
- pastExam: false
- CORRECT ANSWER: Retrieves data from one or more tables

### 2

- type: mcq
- question: In SQL, which keyword removes duplicate rows from query results?
- options: ALL | DISTINCT | UNIQUE | REMOVE
- correct: 1
- explanation: The DISTINCT keyword eliminates duplicate tuples from the result set. By default, SELECT returns all rows including duplicates (SELECT ALL is implicit).
- pastExam: true
- CORRECT ANSWER: DISTINCT

### 3

- type: mcq
- question: Which SQL clause is used to filter rows based on conditions?
- options: SELECT | FROM | WHERE | ORDER BY
- correct: 2
- explanation: The WHERE clause specifies conditions that rows must satisfy to be included in the result set. It performs selection (restriction) of tuples based on predicates.
- pastExam: false
- CORRECT ANSWER: WHERE

### 4

- type: mcq
- question: What is the correct syntax for a basic SELECT statement?
- options: 
  0. SELECT * WHERE FROM table;
  1. SELECT * FROM table WHERE condition;
  2. FROM table SELECT * WHERE condition;
  3. SELECT FROM table * WHERE condition;
- correct: 1
- explanation: The correct syntax is: SELECT [columns] FROM [table] WHERE [condition]. The FROM clause specifies the table(s), WHERE filters rows, and SELECT specifies which columns to return.
- pastExam: false
- CORRECT ANSWER: SELECT * FROM table WHERE condition;

### 5

- type: mcq
- question: Which of the following SQL statements would retrieve all employees with a salary greater than 50000?
- options: 
  0. SELECT * FROM EMPLOYEE WHERE salary < 50000;
  1. SELECT * FROM EMPLOYEE WHERE salary > 50000;
  2. SELECT * FROM EMPLOYEE HAVING salary > 50000;
  3. SELECT * FROM EMPLOYEE WHERE salary = 50000;
- correct: 1
- explanation: The > operator is used for "greater than".-The-WHERE-clause-is-for-filtering-rows.-HAVING-is-used-after-GROUP-BY-for-aggregate-conditions.
- pastExam: true
- CORRECT ANSWER: SELECT * FROM EMPLOYEE WHERE salary > 50000;

### 6

- type: mcq
- question: Which SQL command is used to insert new rows into a table?
- options: CREATE | UPDATE | INSERT | ADD
- correct: 2
- explanation: The-INSERT-statement-adds-new-records/tuples-to-a-table.-Syntax:-INSERT-INTO-table-VALUES-(...)-or-INSERT-INTO-table-(columns)-VALUES-(...).
- pastExam: true
- CORRECT ANSWER: INSERT

### 7

- type: mcq
- question: What does the UPDATE statement do?
- options: 
  0. Deletes rows from a table
  1. Modifies existing data in a table
  2. Adds new rows to a table
  3. Recreates the table structure
- correct: 1
- explanation: The UPDATE statement modifies existing data in one or more columns of existing rows. Syntax: UPDATE table SET column=value WHERE condition;
- pastExam: false
- CORRECT ANSWER: Modifies existing data in a table

### 8

- type: mcq
- question: Which SQL statement removes all rows from a table permanently?
- options: DROP TABLE; | DELETE FROM table; | TRUNCATE TABLE; | REMOVE FROM table;
- correct: 2
- explanation: DELETE FROM removes rows. DROP TABLE removes the entire table. TRUNCATE removes all data but is faster. DELETE is more commonly used for removing specific or all rows.
- pastExam: false
- CORRECT ANSWER: TRUNCATE TABLE;

### 9

- type: mcq
- question: What is the purpose of the ORDER BY clause?
- options: 
  0. Filter rows based on conditions
  1. Sort the result set by one or more columns
  2. Group rows by common values
  3. Join multiple tables
- correct: 1
- explanation: ORDER BY sorts the result set in ascending (ASC) or descending (DESC) order based on specified column(s). Default is ascending.
- pastExam: false
- CORRECT ANSWER: Sort the result set by one or more columns

### 10

- type: mcq
- question: In SQL, what is the difference between COUNT(*) and COUNT(column_name)?
- options: 
  0. They are identical and can be used interchangeably
  1. COUNT(*) counts all rows including NULL values; COUNT(column) counts non-NULL values in that column
  2. COUNT(*) is invalid syntax
  3. COUNT(*) is slower than COUNT(column)
- correct: 1
- explanation: COUNT(*) counts all rows in a result set, including those with NULL values. COUNT(column) counts only non-NULL values in that specific column.
- pastExam: true
- CORRECT ANSWER: COUNT(*) counts all rows including NULL values; COUNT(column) counts non-NULL values in that column

### 11

- type: truefalse
- question: In SQL, the WHERE clause can use aggregate functions like COUNT() or SUM().
- correct: false
- explanation: FALSE. The WHERE clause filters individual rows before aggregation. Aggregate conditions are applied AFTER grouping using the HAVING clause, not WHERE.
- pastExam: true

### 12

- type: truefalse
- question: SQL is a declarative language, meaning you specify WHAT you want, not HOW to get it.
- correct: true
- explanation: TRUE. SQL is declarative - you state the desired result without specifying the algorithm to retrieve it. The DBMS determines the execution plan.
- pastExam: false

### 13

- type: truefalse
- question: The ORDER BY clause must appear before the WHERE clause in a SELECT statement.
- correct: false
- explanation: FALSE. The correct order is: SELECT ... FROM ... WHERE ... ORDER BY. WHERE comes before ORDER BY in SQL syntax.
- pastExam: true

### 14

- type: truefalse
- question: A JOIN operation in SQL combines rows from two or more tables based on a related column.
- correct: true
- explanation: TRUE. JOINs combine data from multiple tables using a join condition (usually matching primary and foreign keys).
- pastExam: false

### 15

- type: shortanswer
- question: Explain the difference between the DELETE statement and the TRUNCATE statement. When would you use each?
- keywords: delete | truncate | rows | remove | where | condition | faster | identity | log | recover
- modelAnswer: 
      DELETE:
      - Removes rows one by one
      - Can use WHERE clause for conditional deletion
      - Slower for large datasets
      - Can be rolled back (if in transaction)
      - Logs each deleted row
      
      TRUNCATE:
      - Removes all rows at once
      - Cannot use WHERE clause
      - Much faster
      - Uses minimal transaction log space
      - Resets identity seed (if auto-increment)
      
      Use DELETE when you need to delete specific rows or preserve identity values.
      Use TRUNCATE when you need to empty an entire table quickly.
- explanation: Both remove data but work differently - DELETE is row-by-row and flexible; TRUNCATE is bulk and fast.
- pastExam: true

### 16

- type: shortanswer
- question: What is the difference between INNER JOIN, LEFT JOIN, and RIGHT JOIN? Provide a brief explanation of when to use each.
- keywords: inner | left | right | join | match | matching | unmatched | null | all rows | left table | right table
- modelAnswer: 
      INNER JOIN:
      - Returns only rows where there is a match in BOTH tables
      - Excludes unmatched rows
      - Use when you need only matching records
      
      LEFT JOIN (LEFT OUTER JOIN):
      - Returns ALL rows from left table
      - Includes matching rows from right table
      - Unmatched right rows shown as NULL
      - Use when you want all records from the left table
      
      RIGHT JOIN (RIGHT OUTER JOIN):
      - Returns ALL rows from right table
      - Includes matching rows from left table
      - Unmatched left rows shown as NULL
      - Use when you want all records from the right table
      
      Example: LEFT JOIN keeps all employees even if not assigned to projects.
- explanation: JOINs determine which rows are preserved when combining tables.
- pastExam: true

### 17

- type: shortanswer
- question: Explain what the GROUP BY clause does and why it is used with aggregate functions.
- keywords: group | grouping | aggregate | summary | categories | division | having | sum | count | average
- modelAnswer: 
      GROUP BY groups rows with identical values in specified column(s).
      
      Purpose:
      - Divide data into meaningful categories
      - Apply aggregate functions (COUNT, SUM, AVG, MAX, MIN) to each group
      - Generate summary reports
      
      Example: GROUP BY department calculates total salary per department.
      
      Key points:
      - Non-grouped columns in SELECT must use aggregate functions
      - Filters applied after grouping use HAVING (not WHERE)
      - NULL values form their own group
- explanation: GROUP BY enables aggregate analysis at category level rather than row level.
- pastExam: false

### 18

- type: problem
- question: Write a SQL query for this requirement: From the EMPLOYEE table, retrieve the employee ID, name, and salary for all employees in the IT department with salary greater than 60000. Order the results by salary in descending order.
- keywords: select | employee | id | name | salary | from | where | department | it | greater than | 60000 | order by | desc
- modelAnswer: 
      SELECT EmployeeID, Name, Salary
      FROM EMPLOYEE
      WHERE Department = 'IT' AND Salary > 60000
      ORDER BY Salary DESC;
- explanation: The query uses SELECT for columns, FROM for the table, WHERE for filtering conditions (both department and salary), and ORDER BY DESC for descending salary order.
- pastExam: false

### 19

- type: problem
- question: Write a SQL query to find the total number of employees in each department, showing department name and employee count. Only include departments with more than 5 employees.
- keywords: select | count | from | employee | join | department | group by | having | department | count | greater than | 5
- modelAnswer: 
      SELECT d.DepartmentName, COUNT(e.EmployeeID) AS EmployeeCount
      FROM DEPARTMENT d
      LEFT JOIN EMPLOYEE e ON d.DepartmentID = e.DepartmentID
      GROUP BY d.DepartmentName
      HAVING COUNT(e.EmployeeID) > 5;
- explanation: Uses COUNT(*) with GROUP BY for aggregation, HAVING for filtering groups, and JOIN to connect department and employee tables.
- pastExam: true

### 20

- type: problem
- question: Write a SQL query to retrieve all customers who placed at least one order with a total amount exceeding $500.
- keywords: select | customer | from | where | order | amount | greater than | 500 | join | distinct | having
- modelAnswer: 
      SELECT DISTINCT c.CustomerID, c.CustomerName
      FROM CUSTOMER c
      JOIN ORDER o ON c.CustomerID = o.CustomerID
      WHERE o.OrderAmount > 500;
- explanation: Uses DISTINCT to avoid duplicates when a customer has multiple qualifying orders. WHERE filters by order amount. JOIN connects customer and order tables.
- pastExam: false

### 21

- type: mcq
- question: What does a NULL value represent in SQL?
- options: A zero value | An empty string | Unknown, missing, or inapplicable data | A false boolean value
- correct: 2
- explanation: NULL represents data that is unknown, missing, unavailable, or not applicable. It is NOT the same as zero, empty string, or false. NULL comparisons use IS NULL or IS NOT NULL.
- pastExam: false
- CORRECT ANSWER: Unknown, missing, or inapplicable data

### 22

- type: mcq
- question: In SQL, how do you compare values with NULL?
- options: column = NULL | column NULL | column IS NULL | column EQUALS NULL
- correct: 2
- explanation: Use IS NULL or IS NOT NULL to check for NULL values. The = and operators don't work with NULL because NULL comparisons always return unknown, not true or false.
- pastExam: true
- CORRECT ANSWER: column IS NULL

### 23

- type: mcq
- question: Which aggregate function returns the highest value in a column?
- options: HIGH() | MAXIMUM() | MAX() | LARGEST()
- correct: 2
- explanation: The-MAX()-function-returns-the-maximum/highest-value.-Similarly,-MIN()-returns-the-minimum/lowest-value-in-a-column.
- pastExam: false
- CORRECT ANSWER: MAX()

### 24

- type: mcq
- question: What does the LIKE operator do in SQL?
- options: 
  0. Checks if two values are equal
  1. Performs pattern matching in text searches
  2. Joins multiple tables
  3. Sorts data alphabetically
- correct: 1
- explanation: LIKE is used for pattern matching. It uses wildcards: % (zero or more characters) and _ (single character). Example: WHERE name LIKE 'A%' finds names starting with A.
- pastExam: false
- CORRECT ANSWER: Performs pattern matching in text searches
