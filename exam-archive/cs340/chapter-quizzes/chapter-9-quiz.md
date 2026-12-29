# CS340 - Chapter 9: Normalization Exam

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/chapter-9-quiz.html

## Paper

### 🔧 Chapter 9: Normalization

CS340 - Introduction to Database Systems

 Question 1/22 ✨ Generated

What is the primary goal of normalization in database design?

 ( )  To increase the size of the database

 ( )  To minimize redundancy and improve data consistency

 ( )  To make queries run slower

 ( )  To increase the number of tables

### Exam Results 🎉

 0% Score

 Total Questions: 0

 Correct Answers: 0

 Incorrect Answers: 0

  Question 1 of 22

Prepared by: Shoug Alomran

CS340 - Introduction to Database Systems

 ____ 0/0

## Questions with answers (22)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- question: What is the primary goal of normalization in database design?
- options: 
  0. To increase the size of the database
  1. To minimize redundancy and improve data consistency
  2. To make queries run slower
  3. To increase the number of tables
- correct: 1
- explanation: Normalization aims to reduce redundancy, eliminate anomalies, and improve data integrity. It minimizes duplicate data storage and ensures consistency.
- pastExam: false
- CORRECT ANSWER: To minimize redundancy and improve data consistency

### 2

- type: mcq
- question: What is a functional dependency in the context of normalization?
- options: 
  0. A relationship between two tables
  1. When the value of one attribute determines the value of another attribute
  2. A constraint that enforces primary keys
  3. The order in which attributes appear in a table
- correct: 1
- explanation: A functional dependency (X → Y) means if two tuples have the same X value, they must have the same Y value. It is a relationship between attributes within a table.
- pastExam: false
- CORRECT ANSWER: When the value of one attribute determines the value of another attribute

### 3

- type: mcq
- question: Which normal form eliminates repeating groups?
- options: 
  0. 1NF (First Normal Form)
  1. 2NF (Second Normal Form)
  2. 3NF (Third Normal Form)
  3. BCNF (Boyce-Codd Normal Form)
- correct: 0
- explanation: First Normal Form (1NF) requires all attribute values to be atomic (no composite or multivalued attributes). This eliminates repeating groups and ensures atomicity.
- pastExam: true
- CORRECT ANSWER: 1NF (First Normal Form)

### 4

- type: mcq
- question: What is a partial dependency?
- options: 
  0. A dependency on part of a composite primary key
  1. A transitive dependency
  2. A functional dependency on a foreign key
  3. A dependency that cannot be removed
- correct: 0
- explanation: A partial dependency occurs when a non-key attribute depends on only part of a composite primary key, not the entire key. This violates 2NF.
- pastExam: true
- CORRECT ANSWER: A dependency on part of a composite primary key

### 5

- type: mcq
- question: A relation is in Second Normal Form (2NF) if:
- options: 
  0. It is in 1NF and every non-prime attribute is fully dependent on the entire primary key
  1. It is in 1NF and has no transitive dependencies
  2. All attributes are atomic
  3. It has only one candidate key
- correct: 0
- explanation: 2NF requires: (1) The relation is in 1NF, and (2) Every non-prime attribute is FULLY functionally dependent on the primary key (not just part of it).
- pastExam: false
- CORRECT ANSWER: It is in 1NF and every non-prime attribute is fully dependent on the entire primary key

### 6

- type: mcq
- question: What is a transitive dependency?
- options: 
  0. A dependency where X → Y and Y → Z, so X → Z
  1. A dependency between two foreign keys
  2. A dependency on the order of attributes
  3. A dependency that increases with more data
- correct: 0
- explanation: A transitive dependency occurs when: X → Y and Y → Z (where Y is not a candidate key), then X → Z. This violates 3NF.
- pastExam: true
- CORRECT ANSWER: A dependency where X → Y and Y → Z, so X → Z

### 7

- type: mcq
- question: A relation is in Third Normal Form (3NF) if:
- options: 
  0. It is in 2NF and has no transitive dependencies on the primary key
  1. All attributes are unique
  2. It has no foreign keys
  3. Every attribute is a primary key
- correct: 0
- explanation: 3NF requires: (1) The relation is in 2NF, and (2) No non-prime attribute is transitively dependent on the primary key.
- pastExam: true
- CORRECT ANSWER: It is in 2NF and has no transitive dependencies on the primary key

### 8

- type: mcq
- question: What is BCNF (Boyce-Codd Normal Form)?
- options: 
  0. A less strict version of 3NF
  1. A form where every determinant is a candidate key
  2. The same as 3NF
  3. A form that eliminates all foreign keys
- correct: 1
- explanation: BCNF is stricter than 3NF. It requires that every determinant (attribute on which another depends) must be a candidate key. Every BCNF relation is in 3NF, but not vice versa.
- pastExam: false
- CORRECT ANSWER: A form where every determinant is a candidate key

### 9

- type: mcq
- question: What is an insertion anomaly?
- options: 
  0. Unable to insert data due to a primary key constraint
  1. Unable to insert a new record because required attributes are missing
  2. A duplicate insertion error
  3. Inserting NULL values
- correct: 1
- explanation: An insertion anomaly occurs when you cannot insert data without inserting unrelated data. Example: Cannot add a new course unless you assign it to a student.
- pastExam: true
- CORRECT ANSWER: Unable to insert a new record because required attributes are missing

### 10

- type: mcq
- question: What is a deletion anomaly?
- options: 
  0. Deleting a record you did not intend to delete
  1. Losing valid data when deleting unrelated data
  2. Deleting a table by mistake
  3. Violating a foreign key constraint
- correct: 1
- explanation: A deletion anomaly occurs when deleting data results in unintended loss of other information. Example: Deleting the only employee in a department deletes the department data too.
- pastExam: true
- CORRECT ANSWER: Losing valid data when deleting unrelated data

### 11

- type: mcq
- question: What is an update anomaly?
- options: 
  0. Updating NULL values
  1. Having to update the same information in multiple places for consistency
  2. Updating a foreign key
  3. Updating a primary key
- correct: 1
- explanation: An update anomaly occurs when you must update the same fact in multiple rows to maintain consistency. This is caused by redundancy and violates normalization principles.
- pastExam: true
- CORRECT ANSWER: Having to update the same information in multiple places for consistency

### 12

- type: truefalse
- question: Every relation in BCNF is also in 3NF.
- correct: true
- explanation: TRUE. BCNF is a stricter form of 3NF. Every BCNF relation must be in 3NF, though not every 3NF relation is in BCNF.
- pastExam: false

### 13

- type: truefalse
- question: A functional dependency X → Y means X is a primary key.
- correct: false
- explanation: FALSE. A functional dependency X → Y means X determines Y, but X does not have to be a primary key. Any attribute(s) can have functional dependencies.
- pastExam: true

### 14

- type: truefalse
- question: Normalization always improves query performance.
- correct: false
- explanation: FALSE. While normalization improves data integrity and reduces redundancy, it may require more JOINs in queries, potentially slowing retrieval. Sometimes denormalization is chosen for performance.
- pastExam: false

### 15

- type: truefalse
- question: A relation with all atomic values is automatically in First Normal Form.
- correct: true
- explanation: TRUE. 1NF requires all values to be atomic (indivisible). This is the fundamental requirement and is the starting point for further normalization.
- pastExam: false

### 16

- type: shortanswer
- question: Explain the difference between 1NF, 2NF, and 3NF. What problem does each form address?
- keywords: 1nf | atomic | repeating | groups | 2nf | partial | dependency | 3nf | transitive | non-prime | attribute
- modelAnswer: 
      1NF (First Normal Form):
      - Problem: Repeating groups and non-atomic values
      - Solution: All values must be atomic (indivisible)
      - No composite or multivalued attributes in cells
      
      2NF (Second Normal Form):
      - Problem: Partial dependencies
      - Solution: Every non-prime attribute must be FULLY dependent on the entire primary key
      - No non-key attribute depends on just part of a composite key
      
      3NF (Third Normal Form):
      - Problem: Transitive dependencies
      - Solution: No non-prime attribute is transitively dependent on the primary key
      - If X → Y and Y → Z (Y not a key), then Y and Z are in another relation
      
      Progression: 1NF addresses atomicity → 2NF addresses key dependencies → 3NF addresses non-key dependencies
- explanation: Each normal form builds on the previous one, eliminating specific types of anomalies.
- pastExam: true

### 17

- type: shortanswer
- question: Define functional dependency and provide two examples with actual attributes.
- keywords: functional | dependency | determines | determines | unique | same value | example | attribute | ssn | employee
- modelAnswer: 
      A functional dependency is a relationship between attributes where one attribute (or group) determines another.
      
      Definition: X → Y means if two tuples have the same X value, they must have the same Y value.
      
      Example 1: SSN → EmployeeName
      - If two records have the same SSN, they must have the same employee name
      - SSN uniquely identifies an employee
      
      Example 2: CourseID → CourseName
      - If two records have the same CourseID, they must have the same course name
      - CourseID uniquely identifies a course
      
      Example 3: (StudentID, CourseID) → Grade
      - The combination of StudentID and CourseID determines the grade
      - A specific student in a specific course has one grade
- explanation: Functional dependencies are the foundation of normalization and must be identified before decomposing relations.
- pastExam: false

### 18

- type: shortanswer
- question: Explain the differences between insertion, deletion, and update anomalies with concrete examples.
- keywords: 
  0. insertion
  1. deletion
  2. update
  3. anomaly
  4. cannot insert
  5. lose data
  6. multiple places
  7. consistency
  8. example
  9. redundancy
- modelAnswer: 
      UPDATE ANOMALY:
      - Problem: Changing one fact requires updating multiple rows
      - Example: If student name appears in 5 different records, changing their name requires 5 updates
      - Risk: If you miss one update, data becomes inconsistent
      
      INSERTION ANOMALY:
      - Problem: Cannot insert new data without inserting unrelated data
      - Example: Cannot add a new course without assigning a student to it
      - Causes: Required attributes for one entity cannot exist without another entity
      
      DELETION ANOMALY:
      - Problem: Deleting data causes unintended loss of other information
      - Example: Deleting the only student in a course deletes the course information too
      - Result: Lose valid data that should be preserved
      
      All three are caused by redundancy and poor database design.
- explanation: These anomalies motivate the need for normalization to eliminate redundancy.
- pastExam: true

### 19

- type: problem
- question: 
      Given the relation: EMP_PROJ(EmployeeID, EmployeeName, ProjectID, ProjectName, Hours)
      With FD: EmployeeID → EmployeeName and ProjectID → ProjectName
      
      Identify: (a) What normal form is this in? (b) What anomalies exist? (c) How would you decompose it to 3NF?
- keywords: 1nf | 2nf | partial dependency | anomaly | decompose | insertion | update | relation | employee | project
- modelAnswer: 
      (a) NORMAL FORM: 2NF (or possibly 1NF depending on implementation)
      - Has partial dependencies: EmployeeID → EmployeeName and ProjectID → ProjectName
      - Violates 2NF because non-key attributes depend on only part of the composite key
      
      (b) ANOMALIES:
      Update: Changing an employee's name requires updating all their project records
      Insertion: Cannot add a new employee without assigning them to a project
      Deletion: Deleting an employee's last project deletes the employee record
      
      (c) DECOMPOSITION TO 3NF:
      Relation 1: EMPLOYEE(EmployeeID, EmployeeName)
      Relation 2: PROJECT(ProjectID, ProjectName)
      Relation 3: EMP_PROJ(EmployeeID, ProjectID, Hours)
      
      Functional Dependencies preserved:
      - EMPLOYEE: EmployeeID → EmployeeName
      - PROJECT: ProjectID → ProjectName
      - EMP_PROJ: (EmployeeID, ProjectID) → Hours
      
      Result: All relations in 3NF, anomalies eliminated
- explanation: Decomposition separates independent entities and their relationships.
- pastExam: true

### 20

- type: problem
- question: 
      Consider: STUDENT_COURSE(StudentID, StudentName, Major, CourseID, CourseName, Grade)
      With FD: StudentID → StudentName, StudentID → Major, CourseID → CourseName
      
      Identify: (a) Current normal form, (b) All dependencies, (c) Decompose to 3NF.
- keywords: 1nf | 2nf | 3nf | partial | dependency | transitive | decompose | student | course | separate
- modelAnswer: 
      (a) NORMAL FORM: 1NF or violates 2NF
      - Partial dependencies exist
      - Multiple non-key attributes depend on only parts of the composite key
      
      (b) ALL FUNCTIONAL DEPENDENCIES:
      - StudentID → StudentName (partial dependency)
      - StudentID → Major (partial dependency)
      - CourseID → CourseName (partial dependency)
      - (StudentID, CourseID) → Grade (full dependency)
      
      (c) DECOMPOSITION TO 3NF:
      Relation 1: STUDENT(StudentID, StudentName, Major)
      Relation 2: COURSE(CourseID, CourseName)
      Relation 3: ENROLLMENT(StudentID, CourseID, Grade)
      
      Verification:
      - STUDENT: StudentID is primary key, all non-key attributes depend on it
      - COURSE: CourseID is primary key, all non-key attributes depend on it
      - ENROLLMENT: (StudentID, CourseID) is primary key, Grade depends on it
      - All in 3NF, no anomalies
- explanation: Separate entities (Student, Course) from their relationship (Enrollment).
- pastExam: false

### 21

- type: mcq
- question: Which of the following best describes a key attribute?
- options: 
  0. An attribute that is frequently accessed
  1. An attribute that uniquely identifies a tuple
  2. An attribute that must not be NULL
  3. An attribute that appears in multiple tables
- correct: 1
- explanation: A key attribute (or key) is a minimal set of attributes that uniquely identifies each tuple in a relation. A prime attribute is any attribute that is part of some candidate key.
- pastExam: false
- CORRECT ANSWER: An attribute that uniquely identifies a tuple

### 22

- type: mcq
- question: What is the relationship between a determinant and BCNF?
- options: 
  0. A determinant is another name for a key
  1. BCNF requires that every determinant is a candidate key
  2. Determinants cause BCNF violations
  3. BCNF has no determinants
- correct: 1
- explanation: A determinant is any attribute on which another attribute is functionally dependent. BCNF requires that every determinant must be a candidate key of the relation.
- pastExam: false
- CORRECT ANSWER: BCNF requires that every determinant is a candidate key
