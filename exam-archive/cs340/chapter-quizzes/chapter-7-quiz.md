# Chapter 7: Advanced SQL - Comprehensive Exam

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/chapter-7-quiz.html

## Paper

### 📚 Chapter 7: Advanced SQL

Comprehensive Examination

 CS340: Database Systems

 ____ 0/0

### Exam Information

Total Points: 100

Time: Self-paced

 Instructions: Answer all questions. Some questions are marked as "Past Exam" from previous exams. For written questions, include key concepts for full credit.

###  Section 1: Multiple Choice Questions (40 points)

 Question 1
 PAST EXAM 4 points

 Which of the following SQL queries will return sailors who have reserved boat number 103?

 Sailors(sid, sname, rating, age) Reserves(sid, bid, day) Boats(bid, bname, color)

 ( )
SELECT sname FROM Sailors WHERE sid = 103;

 ( )
SELECT S.sname FROM Sailors S, Reserves R WHERE S.sid = R.sid AND R.bid = 103;

 ( )
SELECT sname FROM Sailors WHERE bid = 103;

 ( )
SELECT * FROM Reserves WHERE sid = 103;

 Question 2
 PAST EXAM 4 points

 What is the difference between WHERE and HAVING clauses in SQL?

 ( )
WHERE filters tuples before grouping, HAVING filters groups after grouping

 ( )
WHERE and HAVING are exactly the same

 ( )
WHERE is used with aggregates, HAVING is not

 ( )
HAVING can only be used with COUNT function

 Question 3
 4 points

 Which SQL query returns the name and age of the youngest sailor?

Sailors(sid, sname, rating, age)

 ( )
SELECT sname, age FROM Sailors WHERE age = MIN(age);

 ( )
SELECT sname, age FROM Sailors WHERE age <= ALL(SELECT age FROM Sailors);

 ( )
SELECT MIN(age) FROM Sailors;

 ( )
SELECT sname, age FROM Sailors ORDER BY age LIMIT 1;

 Question 4
 PAST EXAM 4 points

 What is the result of a LEFT OUTER JOIN?

 ( )
Returns only matching tuples from both tables

 ( )
Returns all tuples from the left table, with NULLs for non-matching right table tuples

 ( )
Returns all tuples from the right table only

 ( )
Returns the Cartesian product of both tables

 Question 5
 4 points

 Which aggregate function should be used to count unique values in a column?

 ( )
COUNT(*)

 ( )
COUNT(DISTINCT column_name)

 ( )
SUM(DISTINCT column_name)

 ( )
UNIQUE(column_name)

 Question 6
 PAST EXAM 4 points

 What does the EXISTS operator do in a nested query?

 ( )
Returns TRUE if the subquery returns at least one tuple

 ( )
Returns TRUE only if the subquery returns exactly one tuple

 ( )
Counts the number of tuples in the subquery

 ( )
Checks if a value exists in a list

 Question 7
 4 points

What is the purpose of a VIEW in SQL?

 ( )
To permanently store query results

 ( )
To create a virtual table based on a query that doesn't store data physically

 ( )
To delete tables from the database

 ( )
To create indexes on tables

 Question 8
 4 points

 Which of the following is a correlated nested query?

 ( )
SELECT * FROM Employee WHERE Dno IN (SELECT Dnumber FROM Department);

 ( )
SELECT * FROM Employee E WHERE Salary > (SELECT AVG(Salary) FROM Employee WHERE Dno = E.Dno);

 ( )
SELECT MAX(Salary) FROM Employee;

 ( )
SELECT * FROM Employee WHERE Salary > 50000;

 Question 9
 PAST EXAM 4 points

What is NULL in SQL?

 ( )
A special value representing unknown, unavailable, or not applicable data

 ( )
The number zero

 ( )
An empty string

 ( )
A boolean false value

 Question 10
 4 points

 Which operator is used to check if a value is NULL?

 ( )
= NULL

 ( )
IS NULL

 ( )
== NULL

 ( )
NULL?

### Section 2: SQL Query Writing (30 points)

Database Schema for Questions 11-14:

 Student(StudentID, Name, Major, GPA) Course(CourseID, Title, Credits, DeptName) Enrollment(StudentID, CourseID, Grade, Semester)

 Question 11
 PAST EXAM 8 points

 Write an SQL query to find the names of all students who have a GPA greater than 3.5 and are majoring in 'CS'. Use proper SQL syntax.

 Hint: Use SELECT, FROM, WHERE with AND condition

____

 Question 12
 PAST EXAM 8 points

 Write an SQL query to find the average GPA for each major. Display the major name and average GPA. Order results by average GPA in descending order.

 Hint: Use GROUP BY with AVG() aggregate function and ORDER BY

____

 Question 13
 7 points

 Write an SQL query to find all students enrolled in 'CS340' course using a JOIN operation. Display student name and course title.

 Hint: Join Student, Enrollment, and Course tables

____

 Question 14
 7 points

 Write an SQL query to find majors that have more than 5 students with GPA above 3.0. Display the major name and count of students.

 Hint: Use WHERE to filter GPA, GROUP BY major, and HAVING for count condition

____

###  Section 3: Short Answer Questions (30 points)

 Question 15
 PAST EXAM 10 points

 Explain the difference between INNER JOIN and LEFT OUTER JOIN with an example. In your answer, describe when each should be used and what happens to non-matching tuples.

 Key concepts to include: matching tuples, NULL values, use cases, non-matching behavior

____

 Question 16
 PAST EXAM 10 points

 What are aggregate functions in SQL? List at least 4 aggregate functions and explain what each one does. Provide an example scenario where you would use GROUP BY with an aggregate function.

 Key concepts: COUNT, SUM, AVG, MAX, MIN, GROUP BY, examples

____

 Question 17
 10 points

 Explain what a VIEW is in SQL. Discuss the difference between materialized and non-materialized views. What are the advantages of using views in database design?

 Key concepts: virtual table, materialized vs non-materialized, security, simplification, advantages

____

 Make sure you've answered all questions before submitting!

## Answer key

- q1: 
  - correct: b
  - explanation: Option B correctly joins Sailors and Reserves tables on sid and filters for bid = 103. This returns sailor names who have reserved boat 103. Option A checks sid = 103 (wrong attribute), C tries to use bid in Sailors table (doesn't exist), and D returns reservation records, not sailor names.
  - points: 4
- q2: 
  - correct: a
  - explanation: WHERE filters individual tuples BEFORE grouping occurs, while HAVING filters groups AFTER grouping. WHERE cannot use aggregate functions directly, but HAVING can. For example: WHERE Salary > 30000 filters employees first, then GROUP BY groups them, then HAVING COUNT(*) > 5 filters the groups.
  - points: 4
- q3: 
  - correct: b
  - explanation: Option B uses ALL to compare with all ages in the subquery, correctly finding the youngest. Option A won't work because you can't use aggregate in WHERE without subquery. Option C returns only the age, not name. Option D works in MySQL but isn't standard SQL and doesn't handle ties.
  - points: 4
- q4: 
  - correct: b
  - explanation: LEFT OUTER JOIN returns ALL tuples from the left table. If a left tuple has no match in the right table, NULL values are filled in for right table attributes. INNER JOIN (A) only returns matches. RIGHT OUTER JOIN (C) keeps all right tuples. CROSS JOIN (D) is Cartesian product.
  - points: 4
- q5: 
  - correct: b
  - explanation: COUNT(DISTINCT-column_name)-counts-only-unique/distinct-values-in-a-column.-COUNT(*)-counts-all-rows-including-duplicates.-SUM(DISTINCT)-adds-unique-values-(rarely-used).-UNIQUE()-is-not-a-standard-SQL-function.
  - points: 4
- q6: 
  - correct: a
  - explanation: EXISTS returns TRUE if the subquery result contains at least one tuple, FALSE otherwise. It's used for checking existence, not counting. NOT EXISTS checks for non-existence. EXISTS is often more efficient than IN for large datasets because it stops as soon as it finds one match.
  - points: 4
- q7: 
  - correct: b
  - explanation: A VIEW is a virtual table defined by a query. It doesn't physically store data (unless materialized). Views are useful for: security (hiding sensitive columns), simplifying complex queries, providing different user perspectives, and abstracting the database structure.
  - points: 4
- q8: 
  - correct: b
  - explanation: Option B is correlated because the subquery references the outer query (E.Dno). The subquery must be executed for each tuple in the outer query. Non-correlated queries (A, C, D) execute the subquery once and use the result in the outer query.
  - points: 4
- q9: 
  - correct: a
  - explanation: NULL represents unknown, unavailable, or not applicable data. It's NOT zero (numeric), empty string (text), or false (boolean). NULL has special comparison rules: NULL = NULL evaluates to UNKNOWN (not TRUE). Use IS NULL or IS NOT NULL to check for NULL values.
  - points: 4
- q10: 
  - correct: b
  - explanation: IS NULL is the correct operator to check for NULL values. = NULL doesn't work because NULL = NULL evaluates to UNKNOWN in SQL's three-valued logic. Use: WHERE column IS NULL or WHERE column IS NOT NULL.
  - points: 4
- q11: 
  - modelAnswer: 
        SELECT Name
        FROM Student
        WHERE GPA > 3.5 AND Major = 'CS';
  - keywords: SELECT | Name | FROM | Student | WHERE | GPA | 3.5 | Major | CS | AND
  - requiredKeywords: SELECT | FROM | Student | WHERE | AND
  - points: 8
  - rubric: 
    - SELECT Name or SELECT *: 2
    - FROM Student: 2
    - WHERE clause: 1
    - GPA > 3.5: 1.5
    - Major = CS: 1.5
    - AND operator: 1
- q12: 
  - modelAnswer: 
        SELECT Major, AVG(GPA) AS AvgGPA
        FROM Student
        GROUP BY Major
        ORDER BY AvgGPA DESC;
  - keywords: SELECT | Major | AVG | GPA | FROM | Student | GROUP BY | ORDER BY | DESC
  - requiredKeywords: SELECT | AVG | GROUP BY | Major
  - points: 8
  - rubric: 
    - SELECT Major: 1.5
    - AVG(GPA): 2
    - FROM Student: 1.5
    - GROUP BY Major: 2
    - ORDER BY DESC: 1
- q13: 
  - modelAnswer: 
        SELECT S.Name, C.Title
        FROM Student S
        JOIN Enrollment E ON S.StudentID = E.StudentID
        JOIN Course C ON E.CourseID = C.CourseID
        WHERE C.CourseID = 'CS340';
  - keywords: SELECT | Name | Title | FROM | Student | JOIN | Enrollment | Course | ON | StudentID | CourseID | WHERE | CS340
  - requiredKeywords: SELECT | FROM | JOIN | ON
  - points: 7
  - rubric: 
    - SELECT S.Name, C.Title: 1.5
    - FROM Student: 1
    - JOIN Enrollment: 1.5
    - JOIN Course: 1.5
    - ON conditions (both): 1
    - WHERE CourseID = CS340: 0.5
- q14: 
  - modelAnswer: 
        SELECT Major, COUNT(*) AS StudentCount
        FROM Student
        WHERE GPA > 3.0
        GROUP BY Major
        HAVING COUNT(*) > 5;
  - keywords: SELECT | Major | COUNT | FROM | Student | WHERE | GPA | 3.0 | GROUP BY | HAVING | 5
  - requiredKeywords: SELECT | COUNT | GROUP BY | HAVING | WHERE
  - points: 7
  - rubric: 
    - SELECT Major, COUNT(*): 1.5
    - FROM Student: 0.5
    - WHERE GPA > 3.0: 1.5
    - GROUP BY Major: 1.5
    - HAVING COUNT(*) > 5: 2
- q15: 
  - modelAnswer: 
        INNER JOIN returns only the tuples that have matching values in both tables. If a tuple in one table has no match in the other table, it is excluded from the result.
        
        LEFT OUTER JOIN returns ALL tuples from the left table. If a tuple from the left table has no match in the right table, it is still included in the result, but NULL values are filled in for the right table's attributes.
        
        Example:
        Student(ID, Name): (1, Ali), (2, Sara), (3, Omar)
        Enrollment(StudentID, Course): (1, CS340), (2, CS101)
        
        INNER JOIN returns: (1, Ali, CS340), (2, Sara, CS101)
        LEFT OUTER JOIN returns: (1, Ali, CS340), (2, Sara, CS101), (3, Omar, NULL)
        
        Use INNER JOIN when you only want records with matches in both tables. Use LEFT OUTER JOIN when you want all records from the left table regardless of whether they have matches.
  - keywords: 
    0. INNER JOIN
    1. LEFT OUTER JOIN
    2. matching
    3. NULL
    4. all tuples
    5. left table
    6. right table
    7. both tables
    8. example
    9. use case
  - requiredKeywords: INNER JOIN | LEFT OUTER JOIN | matching | NULL
  - points: 10
  - rubric: 
    - INNER JOIN definition: 2
    - LEFT OUTER JOIN definition: 2
    - NULL handling explanation: 2
    - Example provided: 2
    - Use cases mentioned: 2
- q16: 
  - modelAnswer: 
        Aggregate-functions-in-SQL-perform-calculations-on-a-set-of-values-and-return-a-single-value.-Common-aggregate-functions-include:
        
        1.-COUNT():-Counts-the-number-of-rows/values.-Example:-COUNT(*)-counts-all-rows,-COUNT(column)-counts-non-NULL-values.
        
        2.-SUM():-Calculates-the-sum-of-numeric-values.-Example:-SUM(Salary)-adds-all-salaries.
        
        3.-AVG():-Calculates-the-average-of-numeric-values.-Example:-AVG(GPA)-finds-average-GPA.
        
        4.-MAX():-Returns-the-maximum-value.-Example:-MAX(Age)-finds-oldest-age.
        
        5.-MIN():-Returns-the-minimum-value.-Example:-MIN(Price)-finds-lowest-price.
        
        GROUP-BY-Example:
        To-find-the-average-salary-per-department:
        SELECT-DeptName,-AVG(Salary)
        FROM-Employee
        GROUP-BY-DeptName;
        
        This-groups-employees-by-department-and-calculates-average-salary-for-each-department.-Without-GROUP-BY,-aggregate-functions-work-on-all-rows.
  - keywords: aggregate | COUNT | SUM | AVG | MAX | MIN | GROUP BY | calculations | single value | example | department
  - requiredKeywords: aggregate | COUNT | SUM | AVG | GROUP BY
  - points: 10
  - rubric: 
    - Definition of aggregate functions: 2
    - COUNT explanation: 1
    - SUM explanation: 1
    - AVG explanation: 1
    - MAX explanation: 0.5
    - MIN explanation: 0.5
    - GROUP BY example: 2
    - GROUP BY explanation: 2
- q17: 
  - modelAnswer: 
        A VIEW in SQL is a virtual table defined by a query. It doesn't physically store data but represents data from one or more base tables.
        
        Non-Materialized View:
        - Standard view that doesn't store data
        - Executes the underlying query each time it's accessed
        - Always shows current data from base tables
        - Suitable for frequently changing data
        - No storage overhead
        
        Materialized View:
        - Physically stores the query result
        - Data is pre-computed and stored on disk
        - Must be refreshed to reflect changes in base tables
        - Much faster for complex queries on large datasets
        - Uses storage space
        
        Advantages of Views:
        1. Security: Hide sensitive columns from certain users
        2. Simplification: Complex queries can be saved as simple views
        3. Data Independence: Applications use views instead of base tables
        4. Abstraction: Provide different perspectives for different users
        5. Consistency: Ensure users see data in specific format
  - keywords: 
    0. VIEW
    1. virtual table
    2. materialized
    3. non-materialized
    4. query
    5. storage
    6. refresh
    7. security
    8. simplification
    9. advantages
    10. base tables
  - requiredKeywords: VIEW | virtual | materialized | non-materialized
  - points: 10
  - rubric: 
    - VIEW definition: 2
    - Non-materialized explanation: 2
    - Materialized explanation: 2
    - Differences highlighted: 2
    - Advantages (at least 3): 2
