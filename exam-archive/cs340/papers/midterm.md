# CS340 Database Systems - Exam

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/midterm.html

## Paper

### 🎓 CS340 Database Systems

Comprehensive Final Examination

Course Code

CS340

Total Points

100

Total Questions

30

Duration

180 min

 ____ 0/0

⏱️ 00:00:01

 Your Progress 0/30 answered

 📋 Multiple Choice Questions 25 marks
 ▼

 Q1 2.5 marks

 Choose the steps for designing and implementing a database in the correct order:

- Create your own application

- Decide how to query

- Logical modeling

- Conceptual modeling

- Optimize the design

 ( )
III, IV, II, V, I

 (x)
IV, III, V, II, I

 ( )
V, III, IV, II, I

 ( )
III, IV, V, II, I

✓ Correct Answer: B

 The proper database design sequence is: Conceptual modeling (ER diagrams) → Logical modeling (relational schema) → Optimize (normalization) → Query design (SQL) → Application development.

 Why this order? Database design follows a top-down approach, starting from abstract concepts and moving to concrete implementation.

  [answer: b]

 Q2 2.5 marks

 Storing the same data in many places is called:

 ( )
Iteration

 (x)
Redundancy

 ( )
Concurrency

 ( )
Multiplication

 ✓ Correct Answer: B - Redundancy

 Redundancy leads to data inconsistency and wastes storage.

  [answer: b]

 Q3 2.5 marks

 Which enables users to modify data structures without affecting existing programs?

 (x)
Data independence

 ( )
Data dependence

 ( )
Data relationships

 ( )
Data Integration

 ✓ Correct Answer: A - Data Independence

 Allows schema changes at one level without affecting higher levels.

  [answer: a]

 Q4 2.5 marks

 What is TRUE about the Conceptual level?

 ( )
Describes database structure conceptually

 ( )
Describes what data is stored and relationships

 ( )
Hides implementation details

 (x)
All of the above

 ✓ Correct Answer: D - All of the above

 The conceptual level provides a complete abstract view of the database.

  [answer: d]

 Q5 2.5 marks

 Which architecture is common for web applications?

 ( )
One tier

 ( )
Two tiers

 (x)
Three tiers

 ( )
Centralized

 ✓ Correct Answer: C - Three tiers

Presentation → Business Logic → Data layers.

  [answer: c]

 Q6 2.5 marks

 Which ACID property ensures committed changes persist despite failures?

 ( )
Atomicity

 ( )
Consistency

 ( )
Isolation

 (x)
Durability

 ✓ Correct Answer: D - Durability

Ensures permanent storage of committed transactions.

  [answer: d]

 Q7 2.5 marks

 A weak entity type always has _______ participation with its identifying relationship.

 ( )
Partial

 (x)
Total

 ( )
Overlap

 ( )
Disjoint

 ✓ Correct Answer: B - Total

Weak entities cannot exist without their owner.

  [answer: b]

 Q8 2.5 marks

 Which offers the ability to query and manipulate data?

 ( )
TCL

 ( )
DCL

 ( )
DDL

 (x)
DML

✓ Correct Answer: D - DML

SELECT, INSERT, UPDATE, DELETE are DML commands.

  [answer: d]

 Q9 2.5 marks

 What is the primary function of a foreign key?

 ( )
Uniquely identify a tuple

 ( )
Enforce domain constraints

 ( )
Prevent null values

 (x)
Link tuples between relations

✓ Correct Answer: D

 Foreign keys establish relationships and maintain referential integrity.

  [answer: d]

 Q10 2.5 marks

 If every non-key attribute is functionally dependent on the primary key, the relation is in:

 ( )
Fourth normal form

 (x)
Third normal form

 ( )
First normal form

 ( )
Second normal form

 ✓ Correct Answer: B - Third Normal Form

3NF eliminates transitive dependencies.

  [answer: b]

 ✍️ Written Questions 40 marks
 ▼

 Q11 10 marks

 Given the following schema, identify all foreign keys and explain their role in maintaining referential integrity:

 Restaurant (restaurantId, restaurantName, restaurantAddress, restaurantCity)

 Customer (customerId, customerName, customerAddress, customerCity)

 Reservation (customer_id, restaurant_id, reservationDate, noOfPersons)

____

✓ Model Answer

Foreign Keys:

-  customer_id in Reservation → references Customer.customerId

-  restaurant_id in Reservation → references Restaurant.restaurantId

 Role in Referential Integrity: Ensures every reservation links to valid customers and restaurants, prevents orphaned records, enforces relationships, and enables cascade operations.

 Keywords Found:

  [answer: ["foreign key", "customer_id", "restaurant_id", "referential integrity", "references"]]

 Q12 10 marks

 Explain First Normal Form (1NF) and describe violations that prevent a relation from being in 1NF.

____

✓ Model Answer

 A relation is in 1NF if all attributes contain only atomic (indivisible) values.

 Violations: Multivalued attributes, composite attributes, repeating groups, nested relations.

 Keywords Found:

  [answer: ["1NF", "atomic", "multivalued", "composite", "repeating groups"]]

 Q13 10 marks

 Explain Second Normal Form (2NF) and the type of functional dependency that must be eliminated.

____

✓ Model Answer

 A relation is in 2NF if it's in 1NF and every non-prime attribute is fully functionally dependent on the entire primary key.

 Must eliminate: Partial dependencies (non-prime attributes depending on part of a composite key).

 Keywords Found:

  [answer: ["partial dependency", "2NF", "prime attribute", "composite key", "full dependency"]]

 Q14 10 marks

 Explain Third Normal Form (3NF) and what must be eliminated to achieve it.

____

✓ Model Answer

 A relation is in 3NF if it's in 2NF and no non-prime attribute is transitively dependent on the primary key.

 Must eliminate: Transitive dependencies (A → B → C where B is non-prime).

 Keywords Found:

  [answer: ["transitive dependency", "3NF", "non-prime", "superkey"]]

 💻 SQL Queries 20 marks
 ▼

 Q15 10 marks

 Write a SQL query to find customers who have placed orders totaling more than $500.

 Schema: Customers (CustomerID, Name), Orders (OrderID, CustomerID, TotalAmount)

____

✓ Model Answer

 SELECT C.Name, SUM(O.TotalAmount) AS Total FROM Customers C JOIN Orders O ON C.CustomerID = O.CustomerID GROUP BY C.CustomerID, C.Name HAVING SUM(O.TotalAmount) > 500;

 Keywords Found:

  [answer: ["SELECT", "SUM", "JOIN", "GROUP BY", "HAVING"]]

 Q16 10 marks

 Write SQL queries to:

 1. List all unique cities where customers live

 2. Insert a new customer

 3. Update a customer's address

____

✓ Model Answer

 -- 1. Unique cities SELECT DISTINCT City FROM Customers; -- 2. Insert customer INSERT INTO Customers (CustomerID, Name, City) VALUES (101, 'John Doe', 'Riyadh'); -- 3. Update address UPDATE Customers SET Address = '123 Main St' WHERE CustomerID = 101;

 Keywords Found:

  [answer: ["DISTINCT", "WHERE", "ORDER BY", "INSERT", "UPDATE"]]

 📐 Normalization Problems 15 marks
 ▼

 Q17 15 marks

 Normalize the LIBRARY relation to 3NF:

 LIBRARY (Branch#, Branch_Addr, ISBN, Title, Author, Pub_ID, Pub_Name, Pub_Address, Num_copies)

 FD1: Branch# → Branch_Addr

 FD2: ISBN → Title, Author, Pub_ID

 FD3: Pub_ID → Pub_Name, Pub_Address

 FD4: (ISBN, Branch#) → Num_copies

 Show all steps and final relations.

____

✓ Model Answer

 2NF Decomposition (eliminate partial dependencies):

- BRANCH (Branch#, Branch_Addr)

-  BOOK (ISBN, Title, Author, Pub_ID, Pub_Name, Pub_Address)

- INVENTORY (ISBN, Branch#, Num_copies)

 3NF Decomposition (eliminate transitive dependencies):

- BRANCH (Branch#, Branch_Addr)

- PUBLISHER (Pub_ID, Pub_Name, Pub_Address)

- BOOK (ISBN, Title, Author, Pub_ID) FK: Pub_ID

-  INVENTORY (ISBN, Branch#, Num_copies) FK: ISBN, Branch#

 Keywords Found:

  [answer: ["2NF", "3NF", "decompose", "partial", "transitive", "functional dependency"]]

### 🎉 Your Exam Results

0/100

Multiple Choice

0/25

Written Questions

0/40

SQL Queries

0/20

Percentage

0%
