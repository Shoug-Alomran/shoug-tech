# CS340 Final Exam Practice - Interactive

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/final-exam-251-practice.html

## Paper

### Question 1: Core Concepts

1.1
Which component of DBMS architecture is responsible for converting logical plans into physical execution plans?

( ) A. Parser

( ) B. Query Optimizer

( ) C. Execution Engine

( ) D. Transaction Manager

1.2
A relation R(A, B, C, D) has functional dependencies A -> B, B -> C, and C -> D. What is a candidate key?

( ) A. A

( ) B. AB

( ) C. ABC

( ) D. ABCD

1.3
Horizontal scaling (scaling out) in NoSQL means:

( ) A. Adding more servers to distribute data and load

( ) B. Adding more CPU/RAM to existing servers

( ) C. Increasing disk space

( ) D. Upgrading to faster hardware

1.4
NoSQL databases are commonly used because they:

( ) A. Do not support any data model

( ) B. Are slower than relational DBs

( ) C. Support flexibility in schema and distributed scalability

( ) D. Cannot handle large data

1.5
Given R(A, B) = {(1,2), (3,4)} and S(B, C) = {(2,5), (6,7)}, what is R natural join S?

( ) A. {(1,2,5)}

( ) B. {(1,2,5), (3,4,7)}

( ) C. {(2,5)}

( ) D. Empty set

1.6
Relational algebra is:

( ) A. The original theoretical foundation for SQL

( ) B. A query optimizer

( ) C. A query compiler

( ) D. A type of DBMS architecture

1.7
A database system enforces atomicity and durability but not consistency and isolation. Which scenario is possible?

This printed MCQ is ambiguous: both A and C are conceptually possible when isolation and consistency are not enforced.

( ) A. Two transactions see each other's uncommitted changes, leading to dirty reads

( ) B. A transaction is partially committed after a system crash

( ) C. The database violates a foreign key constraint after a successful transaction

( ) D. All of the above

1.8
In a three-tier database architecture, where does business logic primarily reside?

( ) A. Application/Logic tier

( ) B. Presentation tier

( ) C. Data tier

( ) D. Distributed across all tiers

1.9
Which of the following is not a property of a good decomposition in normalization?

( ) A. Lossless join

( ) B. Dependency preservation

( ) C. Maximum number of relations

( ) D. Elimination of redundancy

1.10
Denormalization is typically done to:

( ) A. Eliminate data redundancy

( ) B. Enforce referential integrity

( ) C. Improve query performance at the cost of redundancy

( ) D. Achieve higher normal forms

1.11
Which scenario is best suited for a document database like MongoDB?

( ) A. Banking transactions requiring strict ACID guarantees

( ) B. Content management systems with flexible schemas

( ) C. Real-time bidirectional relationships such as social networks

( ) D. High-frequency trading systems

1.12
An OODBMS is most suitable for applications requiring:

( ) A. Complex object structures and behavior

( ) B. Only numeric processing

( ) C. Simple data types

( ) D. Flat tabular records only

### Question 2: ER to Relational Mapping

2.1
The User entity has a multivalued composite attribute Interests with sub-attributes music and movies. Which mapping strategy is most normalized and flexible for adding new interests?

Source ER diagram for Question 2, Part 1

( ) A. User_Interests(UserId, interest_type, interest_value) with PK(UserId, interest_type, interest_value)

( ) B. User_Music(UserId, music_interest) and User_Movies(UserId, movie_interest)

( ) C. User_Interests(UserId, music, movies)

( ) D. Interests(interest_id, interest_type, interest_value) and User_Interests(UserId, interest_id)

2.2
Blog_Posting is a weak entity identified through User -> Blog and Blog -> Blog_Posting. Which schema correctly maps Blog_Posting?

( ) A. Blog_Posting(timestamp, msg) with PK(timestamp)

( ) B. Blog_Posting(URL, timestamp, msg) with PK(URL, timestamp) and FK(URL) references Blog(URL)

( ) C. Blog_Posting(UserId, URL, timestamp, msg) with PK(UserId, URL, timestamp) and FK(UserId, URL) references Blog(UserId, URL)

( ) D. Blog_Posting(PostingId, URL, timestamp, msg) with surrogate PK(PostingId)

2.3
Which relational schema maps Friendship and enforces that a user cannot be friends with themselves?

Option B enforces the self-friend constraint. It would be stronger with an additional unique constraint on sender_id and recipient_id.

( ) A. Friendship(sender_id, recipient_id, status), PK(sender_id, recipient_id), two FKs to User

( ) B. Friendship(friendship_id, sender_id, recipient_id, status), PK(friendship_id), two FKs to User, CHECK(sender_id <> recipient_id)

( ) C. Friendship(sender_id, recipient_id, status), PK(sender_id, recipient_id), two FKs to User, CHECK(sender_id <= recipient_id)

( ) D. Friendship(sender_id, recipient_id, status), PK(sender_id), two FKs to User, CHECK(sender_id <> recipient_id)

2.4
Announce connects User (1) to Event (N). Event has total participation and User has partial participation. Which implementation is most appropriate?

( ) A. Put nullable announcer_id in Event

( ) B. Put NOT NULL announcer_id in Event as FK to User(UserId)

( ) C. Put derived event_count in User

( ) D. Create Announce(UserId, EventId) with PK(EventId)

2.5
Has between User and Blog is 1:1. Blog participation is total, User participation is partial, and Blog has dependent weak entities. Which mapping is optimal?

( ) A. Merge User and Blog, making Blog attributes nullable

( ) B. Place UserId as NOT NULL FK in Blog; do not merge because Blog has dependent weak entities

( ) C. Place URL as nullable FK in User

( ) D. Create Has(UserId, URL) as separate table

### Question 2: Relational to ER Mapping

2.6
BORROW has composite PK {ItemID, BorrowerID, RequestDate}. What does including RequestDate indicate?

Source relational schema for Question 2, Part 2

( ) A. BORROW is a weak entity identified by ITEM and SWAPPER

( ) B. The same swapper can borrow the same item multiple times on different dates

( ) C. RequestDate is a partial key of a weak entity BORROW

( ) D. There is a ternary relationship among ITEM, SWAPPER, and DATE

2.7
BORROW has ReturnCondition as a nullable FK referencing CONDITION. In the ER model, this best represents:

( ) A. Total participation of BORROW with CONDITION

( ) B. A mandatory attribute of BORROW

( ) C. Partial participation of BORROW in a relationship with CONDITION

( ) D. CONDITION is a weak entity dependent on BORROW

2.8
ITEM has OwnerID referencing SWAPPER, and BORROW has BorrowerID referencing SWAPPER. In ER terms, this represents:

( ) A. A recursive relationship on SWAPPER

( ) B. Two distinct binary relationships between SWAPPER and ITEM

( ) C. A multivalued attribute of ITEM

( ) D. SWAPPER participating in two different roles: owner and borrower

2.9
GROUP_MEMBERSHIP between SWAPPER and SWAPPER_GROUP has cardinality:

( ) A. 1:1 because each combination appears once

( ) B. 1:N from SWAPPER_GROUP to SWAPPER

( ) C. M:N because both foreign keys form the composite primary key

( ) D. Cannot be determined without instance data

2.10
ITEM.OwnerID is a NOT NULL FK to SWAPPER. This maps to which ER concept?

( ) A. Total participation of ITEM in the OWNS relationship

( ) B. Partial participation of SWAPPER in OWNS

( ) C. 1:1 cardinality between ITEM and SWAPPER

( ) D. Key constraint on OWNS

2.11
A student claims BORROW should be ternary because it references ITEM, SWAPPER, and CONDITION. This interpretation is:

( ) A. Correct, because BORROW connects three entities simultaneously

( ) B. Incorrect, because CONDITION is optional and represents return status, not a core participant

( ) C. Correct, because all three FKs identify a borrow instance

( ) D. Incorrect, because ternary relationships cannot have nullable participants

### Question 3: SQL DDL

3.1
To create table BOOK with Book_id primary key and Publisher_name referencing PUBLISHER(Name), which statement is correct?

LIBRARY database schema used in Question 3

( ) A. PRIMARY KEY Book_id and FOREIGN KEY Publisher_name REFERENCES PUBLISHER(Name)

( ) B. CREATE TABLE BOOK (Book_id INT PRIMARY KEY, Title VARCHAR(100), Publisher_name VARCHAR(50), FOREIGN KEY (Publisher_name) REFERENCES PUBLISHER(Name));

( ) C. Publisher_name VARCHAR(50) REFERENCES PUBLISHER

( ) D. Publisher_name VARCHAR(50) FOREIGN KEY REFERENCES PUBLISHER(Name), PRIMARY KEY(Book_id)

3.2
Which statement removes the foreign key constraint named fk_publisher from BOOK?

( ) A. ALTER TABLE BOOK DROP FOREIGN KEY fk_publisher;

( ) B. ALTER TABLE BOOK REMOVE CONSTRAINT fk_publisher;

( ) C. ALTER TABLE BOOK DELETE FOREIGN KEY fk_publisher;

( ) D. DROP CONSTRAINT fk_publisher FROM BOOK;

3.3
Rename column Address to Location in LIBRARY_BRANCH.

( ) A. ALTER TABLE LIBRARY_BRANCH RENAME Address TO Location;

( ) B. ALTER TABLE LIBRARY_BRANCH CHANGE COLUMN Address Location VARCHAR;

( ) C. ALTER TABLE LIBRARY_BRANCH RENAME COLUMN Address TO Location;

( ) D. ALTER TABLE LIBRARY_BRANCH ALTER Address RENAME Location;

3.4
Create a view AVAILABLE_BOOKS showing books whose total copies across branches is greater than zero.

( ) A. CREATE VIEW AVAILABLE_BOOKS AS SELECT B.Book_id, B.Title, SUM(BC.No_of_copies) AS Total FROM BOOK B JOIN BOOK_COPIES BC ON B.Book_id = BC.Book_id GROUP BY B.Book_id, B.Title HAVING SUM(BC.No_of_copies) > 0;

( ) B. CREATE AVAILABLE_BOOKS VIEW AS ... HAVING Total > 0;

( ) C. VIEW AVAILABLE_BOOKS CREATE AS ... WHERE SUM(...) > 0;

( ) D. CREATE VIEW AVAILABLE_BOOKS FROM ... SELECT ...

3.5
Which statement changes BORROWER.Phone from VARCHAR(15) to VARCHAR(20)?

( ) A. ALTER TABLE BORROWER CHANGE Phone VARCHAR(20);

( ) B. ALTER TABLE BORROWER MODIFY Phone VARCHAR(20);

( ) C. ALTER TABLE BORROWER ALTER COLUMN Phone VARCHAR(20);

( ) D. ALTER TABLE BORROWER UPDATE COLUMN Phone TYPE VARCHAR(20);

3.6
Create LIBRARY_BRANCH where Branch_name cannot be NULL or the empty string.

( ) A. Branch_name VARCHAR(50) NOT NULL NO EMPTY

( ) B. Branch_name VARCHAR(50) NOT NULL CHECK (Branch_name <> '')

( ) C. Branch_name VARCHAR(50) NULL CHECK (LENGTH(Branch_name) > 0)

( ) D. Both B and C are correct

### Question 3: SQL DML

3.7
Find borrowers who have never borrowed any book.

____

3.8
Find the publisher(s) that published the maximum number of books.

____

3.9
Find pairs of borrowers who have borrowed the same book. Return each pair only once.

____

3.10
Find books along with the total copies across all branches.

____

3.11
Complete the query to find book-branch combinations with copies exceeding the average.

____

### Question 4: ER and EER

4.1
Paper has relationships with Author (n:1) and Periodical (n:1). What can we infer about a Paper?

Library management ER diagram used in Question 4

( ) A. A Paper can exist without any Author or Periodical

( ) B. A Paper has association with many Authors and exactly one Periodical

( ) C. A Paper can have only one Author

( ) D. A Paper can appear in multiple Periodicals

4.2
Tag has n:n relationships with both Book and Periodical. Which statement best describes Tag?

( ) A. Tag is a weak entity dependent on Book and Periodical

( ) B. Tag is a categorization/classification mechanism shared across publication types

( ) C. Each Tag belongs to exactly one Book or Periodical

( ) D. Tag should be a relationship attribute, not an entity

4.3
Why might the designer use two separate Borrow relationships instead of a generalized BorrowableItem superclass?

( ) A. To allow different attributes/constraints for borrowing different item types

( ) B. Because ER diagrams cannot represent generalization of relationships

( ) C. To improve query performance

( ) D. This is always a modeling flaw

4.4
Author has only Id and Name. To track an author affiliation, what ER modification is needed?

( ) A. Add affiliation as an attribute to Author

( ) B. Create a new entity Affiliation

( ) C. Add affiliation to the Has relationship

( ) D. Create weak entity AuthorAffiliation

4.5
If a new Paper is added, based on the shown cardinalities, which associations are mandatory?

( ) A. Only Author association is mandatory

( ) B. Only Periodical association is mandatory

( ) C. Both Author and Periodical associations are mandatory

( ) D. Neither is mandatory

4.6
Borrow between User and Book is n:n. To ensure a User cannot borrow the same Book twice simultaneously, what does this imply?

( ) A. Change the relationship to 1:n

( ) B. Add a constraint not fully expressed in basic ER notation

( ) C. Change cardinality to 1:1

( ) D. Add only a Status attribute

### Question 4: EER Design

4.7
Design an EER hierarchy that removes redundancy by creating Publication, adds Thesis, allows overlap, requires every publication to be in at least one subclass, and moves shared relationships upward.

____

4.8
Allow users to borrow both Publications and Equipment through a unified borrowing system. Equipment and Publication share no common attributes, but share borrowable behavior. Not all items must be borrowable.

____

4.9
Authors can be Individual Authors or Organizational Authors. Some Individual Authors are also Users. Model this using EER constructs.

____

### Question 5: Normalization

5.1
For R(CustomerID, CustomerName, SaleID, SaleDate, ProductID, ProductName, RegionID, RegionName), which is a valid candidate key?

( ) A. (CustomerID, SaleID)

( ) B. (SaleID)

( ) C. (CustomerID, ProductID)

( ) D. (SaleID, RegionID)

5.2
Show that there is or is not a second candidate key.

____

5.3
Decompose R to BCNF and show the main steps.

____

5.4
Which of the following is part of the BCNF final decomposition?

Concept note: a fully correct BCNF answer should include R4(SaleID, ProductID) and R5(CustomerID, SaleID, SaleDate, RegionID), so this printed MCQ is not ideal.

( ) A. R(CustomerID, SaleID, ProductID, SaleDate, RegionID)

( ) B. R(CustomerID, SaleID)

( ) C. R(SaleID, ProductID, SaleDate)

( ) D. R(CustomerID, ProductID)

5.5
Which option exhibits an insert anomaly?

( ) A. R(CustomerID, RegionID, RegionName)

( ) B. R(CustomerID, SaleID)

( ) C. R(SaleID, ProductID, SaleDate)

( ) D. R(CustomerID, ProductID)

### Question 5: MongoDB

5.7
Which query returns all orders where status is shipped?

( ) A. db.orders.find({status: "shipped"})

( ) B. db.orders.find({"orders.status": "shipped"})

( ) C. db.orders.find({$status: "shipped"})

( ) D. db.orders.find({status: {$eq: ["shipped"]}})

5.8
Which query returns all orders that do not contain any item with product Mouse?

( ) A. db.orders.find({"items.product": {$nin: ["Mouse"]}})

( ) B. db.orders.find({product: {$nin: ["Mouse"]}})

( ) C. db.orders.find({"items": {$nin: ["Mouse"]}})

( ) D. db.orders.find({"items.product": "Mouse"}, {$nin: true})

5.9
Which query selects orders that are shipped and made by a VIP customer?

( ) A. db.orders.find({status: "shipped", "customer.vip": true})

( ) B. db.orders.find({"status.shipped": true, "vip": true})

( ) C. db.orders.find({$and: [{shipped: true}, {"customer.vip": true}]})

( ) D. db.orders.find({status: {$eq: ["shipped"]}, vip: true})

5.10
Which aggregation pipeline returns total revenue per product, sorted highest to lowest?

A fully correct pipeline is: [{$unwind:"$items"}, {$group:{_id:"$items.product", total:{$sum:{$multiply:["$items.qty","$items.price"]}}}}, {$sort:{total:-1}}]. Option B is closest but incomplete without $unwind.

( ) A. Group by $items.product and sum $items.price, then sort

( ) B. Group by $items.product and sum $multiply of qty and price, then sort

( ) C. Project product and revenue, then sort

( ) D. Unwind items, use $sum as a stage, then sort

## Questions with answers (52)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- id: 1.1
- section: Question 1: Core Concepts
- prompt: Which component of DBMS architecture is responsible for converting logical plans into physical execution plans?
- options: 
  - A: Parser
  - B: Query Optimizer
  - C: Execution Engine
  - D: Transaction Manager
- answer: B
- accepted: B
- explanation: The optimizer chooses an efficient physical execution plan for a parsed logical query plan.

### 2

- type: mcq
- id: 1.2
- section: Question 1: Core Concepts
- prompt: A relation R(A, B, C, D) has functional dependencies A -> B, B -> C, and C -> D. What is a candidate key?
- options: 
  - A: A
  - B: AB
  - C: ABC
  - D: ABCD
- answer: A
- accepted: A
- explanation: A determines B, then C, then D, so A+ = ABCD. No smaller set exists.

### 3

- type: mcq
- id: 1.3
- section: Question 1: Core Concepts
- prompt: Horizontal scaling (scaling out) in NoSQL means:
- options: 
  - A: Adding more servers to distribute data and load
  - B: Adding more CPU/RAM to existing servers
  - C: Increasing disk space
  - D: Upgrading to faster hardware
- answer: A
- accepted: A
- explanation: Horizontal scaling distributes data and workload across multiple machines.

### 4

- type: mcq
- id: 1.4
- section: Question 1: Core Concepts
- prompt: NoSQL databases are commonly used because they:
- options: 
  - A: Do not support any data model
  - B: Are slower than relational DBs
  - C: Support flexibility in schema and distributed scalability
  - D: Cannot handle large data
- answer: C
- accepted: C
- explanation: A major NoSQL motivation is flexible schema design and distributed scale.

### 5

- type: mcq
- id: 1.5
- section: Question 1: Core Concepts
- prompt: Given R(A, B) = {(1,2), (3,4)} and S(B, C) = {(2,5), (6,7)}, what is R natural join S?
- options: 
  - A: {(1,2,5)}
  - B: {(1,2,5), (3,4,7)}
  - C: {(2,5)}
  - D: Empty set
- answer: A
- accepted: A
- explanation: Only B = 2 appears in both relations, producing tuple (A=1, B=2, C=5).

### 6

- type: mcq
- id: 1.6
- section: Question 1: Core Concepts
- prompt: Relational algebra is:
- options: 
  - A: The original theoretical foundation for SQL
  - B: A query optimizer
  - C: A query compiler
  - D: A type of DBMS architecture
- answer: A
- accepted: A
- explanation: Relational algebra is the formal query model that underlies relational query languages.

### 7

- type: mcq
- id: 1.7
- section: Question 1: Core Concepts
- prompt: A database system enforces atomicity and durability but not consistency and isolation. Which scenario is possible?
- options: 
  - A: Two transactions see each other's uncommitted changes, leading to dirty reads
  - B: A transaction is partially committed after a system crash
  - C: The database violates a foreign key constraint after a successful transaction
  - D: All of the above
- answer: A
- accepted: A | C
- explanation: Missing isolation permits dirty reads; missing consistency could also permit constraint violations. Atomicity makes option B false, so D is false.
- note: This printed MCQ is ambiguous: both A and C are conceptually possible when isolation and consistency are not enforced.

### 8

- type: mcq
- id: 1.8
- section: Question 1: Core Concepts
- prompt: In a three-tier database architecture, where does business logic primarily reside?
- options: 
  - A: Application/Logic tier
  - B: Presentation tier
  - C: Data tier
  - D: Distributed across all tiers
- answer: A
- accepted: A
- explanation: The middle/application tier normally contains business rules and application logic.

### 9

- type: mcq
- id: 1.9
- section: Question 1: Core Concepts
- prompt: Which of the following is not a property of a good decomposition in normalization?
- options: 
  - A: Lossless join
  - B: Dependency preservation
  - C: Maximum number of relations
  - D: Elimination of redundancy
- answer: C
- accepted: C
- explanation: Good decomposition aims for lossless join, dependency preservation when possible, and reduced redundancy, not simply more tables.

### 10

- type: mcq
- id: 1.10
- section: Question 1: Core Concepts
- prompt: Denormalization is typically done to:
- options: 
  - A: Eliminate data redundancy
  - B: Enforce referential integrity
  - C: Improve query performance at the cost of redundancy
  - D: Achieve higher normal forms
- answer: C
- accepted: C
- explanation: Denormalization deliberately reintroduces redundancy to reduce joins or speed up read-heavy workloads.

### 11

- type: mcq
- id: 1.11
- section: Question 1: Core Concepts
- prompt: Which scenario is best suited for a document database like MongoDB?
- options: 
  - A: Banking transactions requiring strict ACID guarantees
  - B: Content management systems with flexible schemas
  - C: Real-time bidirectional relationships such as social networks
  - D: High-frequency trading systems
- answer: B
- accepted: B
- explanation: Document databases fit semi-structured content with flexible document shapes.

### 12

- type: mcq
- id: 1.12
- section: Question 1: Core Concepts
- prompt: An OODBMS is most suitable for applications requiring:
- options: 
  - A: Complex object structures and behavior
  - B: Only numeric processing
  - C: Simple data types
  - D: Flat tabular records only
- answer: A
- accepted: A
- explanation: Object-oriented DBMSs are useful when data is naturally represented as complex objects with identity and behavior.

### 13

- type: mcq
- id: 2.1
- section: Question 2: ER to Relational Mapping
- prompt: The User entity has a multivalued composite attribute Interests with sub-attributes music and movies. Which mapping strategy is most normalized and flexible for adding new interests?
- options: 
  - A: User_Interests(UserId, interest_type, interest_value) with PK(UserId, interest_type, interest_value)
  - B: User_Music(UserId, music_interest) and User_Movies(UserId, movie_interest)
  - C: User_Interests(UserId, music, movies)
  - D: Interests(interest_id, interest_type, interest_value) and User_Interests(UserId, interest_id)
- answer: D
- accepted: D
- explanation: A separate Interests lookup plus associative table avoids repeating interest values and supports new interest types flexibly.
- figure: 
  - src: assets/final-exam-251/social-blogging-er.png
  - caption: Source ER diagram for Question 2, Part 1

### 14

- type: mcq
- id: 2.2
- section: Question 2: ER to Relational Mapping
- prompt: Blog_Posting is a weak entity identified through User -> Blog and Blog -> Blog_Posting. Which schema correctly maps Blog_Posting?
- options: 
  - A: Blog_Posting(timestamp, msg) with PK(timestamp)
  - B: Blog_Posting(URL, timestamp, msg) with PK(URL, timestamp) and FK(URL) references Blog(URL)
  - C: Blog_Posting(UserId, URL, timestamp, msg) with PK(UserId, URL, timestamp) and FK(UserId, URL) references Blog(UserId, URL)
  - D: Blog_Posting(PostingId, URL, timestamp, msg) with surrogate PK(PostingId)
- answer: C
- accepted: C
- explanation: A weak entity key includes the owner key plus its partial key. Under the stated chain, Blog is identified by UserId and URL, so Blog_Posting uses UserId, URL, timestamp.

### 15

- type: mcq
- id: 2.3
- section: Question 2: ER to Relational Mapping
- prompt: Which relational schema maps Friendship and enforces that a user cannot be friends with themselves?
- options: 
  - A: Friendship(sender_id, recipient_id, status), PK(sender_id, recipient_id), two FKs to User
  - B: Friendship(friendship_id, sender_id, recipient_id, status), PK(friendship_id), two FKs to User, CHECK(sender_id recipient_id)
  - C: Friendship(sender_id, recipient_id, status), PK(sender_id, recipient_id), two FKs to User, CHECK(sender_id <= recipient_id)
  - D: Friendship(sender_id, recipient_id, status), PK(sender_id), two FKs to User, CHECK(sender_id recipient_id)
- answer: B
- accepted: B
- explanation: The self-friend rule requires CHECK(sender_id recipient_id). A production design should also add UNIQUE(sender_id, recipient_id) if duplicate pairs are not allowed.
- note: Option B enforces the self-friend constraint. It would be stronger with an additional unique constraint on sender_id and recipient_id.

### 16

- type: mcq
- id: 2.4
- section: Question 2: ER to Relational Mapping
- prompt: Announce connects User (1) to Event (N). Event has total participation and User has partial participation. Which implementation is most appropriate?
- options: 
  - A: Put nullable announcer_id in Event
  - B: Put NOT NULL announcer_id in Event as FK to User(UserId)
  - C: Put derived event_count in User
  - D: Create Announce(UserId, EventId) with PK(EventId)
- answer: B
- accepted: B
- explanation: For a 1:N relationship, place the FK on the N side. Total participation of Event means the FK is NOT NULL.

### 17

- type: mcq
- id: 2.5
- section: Question 2: ER to Relational Mapping
- prompt: Has between User and Blog is 1:1. Blog participation is total, User participation is partial, and Blog has dependent weak entities. Which mapping is optimal?
- options: 
  - A: Merge User and Blog, making Blog attributes nullable
  - B: Place UserId as NOT NULL FK in Blog; do not merge because Blog has dependent weak entities
  - C: Place URL as nullable FK in User
  - D: Create Has(UserId, URL) as separate table
- answer: B
- accepted: B
- explanation: For 1:1 with total participation on Blog, a NOT NULL FK in Blog works well. Keeping Blog separate preserves its dependent weak entities.

### 18

- type: mcq
- id: 2.6
- section: Question 2: Relational to ER Mapping
- prompt: BORROW has composite PK {ItemID, BorrowerID, RequestDate}. What does including RequestDate indicate?
- options: 
  - A: BORROW is a weak entity identified by ITEM and SWAPPER
  - B: The same swapper can borrow the same item multiple times on different dates
  - C: RequestDate is a partial key of a weak entity BORROW
  - D: There is a ternary relationship among ITEM, SWAPPER, and DATE
- answer: B
- accepted: B
- explanation: If ItemID and BorrowerID alone are not enough, RequestDate distinguishes repeated borrow requests for the same item and borrower.
- figure: 
  - src: assets/final-exam-251/relational-to-er-schema.png
  - caption: Source relational schema for Question 2, Part 2

### 19

- type: mcq
- id: 2.7
- section: Question 2: Relational to ER Mapping
- prompt: BORROW has ReturnCondition as a nullable FK referencing CONDITION. In the ER model, this best represents:
- options: 
  - A: Total participation of BORROW with CONDITION
  - B: A mandatory attribute of BORROW
  - C: Partial participation of BORROW in a relationship with CONDITION
  - D: CONDITION is a weak entity dependent on BORROW
- answer: C
- accepted: C
- explanation: A nullable foreign key means a BORROW tuple may exist without a related CONDITION tuple.

### 20

- type: mcq
- id: 2.8
- section: Question 2: Relational to ER Mapping
- prompt: ITEM has OwnerID referencing SWAPPER, and BORROW has BorrowerID referencing SWAPPER. In ER terms, this represents:
- options: 
  - A: A recursive relationship on SWAPPER
  - B: Two distinct binary relationships between SWAPPER and ITEM
  - C: A multivalued attribute of ITEM
  - D: SWAPPER participating in two different roles: owner and borrower
- answer: D
- accepted: D
- explanation: The same entity type SWAPPER plays different roles: owner through ITEM.OwnerID and borrower through BORROW.BorrowerID.

### 21

- type: mcq
- id: 2.9
- section: Question 2: Relational to ER Mapping
- prompt: GROUP_MEMBERSHIP between SWAPPER and SWAPPER_GROUP has cardinality:
- options: 
  - A: 1:1 because each combination appears once
  - B: 1:N from SWAPPER_GROUP to SWAPPER
  - C: M:N because both foreign keys form the composite primary key
  - D: Cannot be determined without instance data
- answer: C
- accepted: C
- explanation: A bridge table whose primary key is the pair of foreign keys maps a many-to-many relationship.

### 22

- type: mcq
- id: 2.10
- section: Question 2: Relational to ER Mapping
- prompt: ITEM.OwnerID is a NOT NULL FK to SWAPPER. This maps to which ER concept?
- options: 
  - A: Total participation of ITEM in the OWNS relationship
  - B: Partial participation of SWAPPER in OWNS
  - C: 1:1 cardinality between ITEM and SWAPPER
  - D: Key constraint on OWNS
- answer: A
- accepted: A
- explanation: Every item must reference an owner, so ITEM participates totally in OWNS.

### 23

- type: mcq
- id: 2.11
- section: Question 2: Relational to ER Mapping
- prompt: A student claims BORROW should be ternary because it references ITEM, SWAPPER, and CONDITION. This interpretation is:
- options: 
  - A: Correct, because BORROW connects three entities simultaneously
  - B: Incorrect, because CONDITION is optional and represents return status, not a core participant
  - C: Correct, because all three FKs identify a borrow instance
  - D: Incorrect, because ternary relationships cannot have nullable participants
- answer: B
- accepted: B
- explanation: The identifying participants are item and borrower plus request date. ReturnCondition is optional status information after return, not a core participant.

### 24

- type: mcq
- id: 3.1
- section: Question 3: SQL DDL
- prompt: To create table BOOK with Book_id primary key and Publisher_name referencing PUBLISHER(Name), which statement is correct?
- options: 
  - A: PRIMARY KEY Book_id and FOREIGN KEY Publisher_name REFERENCES PUBLISHER(Name)
  - B: CREATE TABLE BOOK (Book_id INT PRIMARY KEY, Title VARCHAR(100), Publisher_name VARCHAR(50), FOREIGN KEY (Publisher_name) REFERENCES PUBLISHER(Name));
  - C: Publisher_name VARCHAR(50) REFERENCES PUBLISHER
  - D: Publisher_name VARCHAR(50) FOREIGN KEY REFERENCES PUBLISHER(Name), PRIMARY KEY(Book_id)
- answer: B
- accepted: B
- explanation: The FK column is declared, and the table-level foreign key references PUBLISHER(Name) with correct parentheses.
- figure: 
  - src: assets/final-exam-251/library-database-schema.png
  - caption: LIBRARY database schema used in Question 3

### 25

- type: mcq
- id: 3.2
- section: Question 3: SQL DDL
- prompt: Which statement removes the foreign key constraint named fk_publisher from BOOK?
- options: 
  - A: ALTER TABLE BOOK DROP FOREIGN KEY fk_publisher;
  - B: ALTER TABLE BOOK REMOVE CONSTRAINT fk_publisher;
  - C: ALTER TABLE BOOK DELETE FOREIGN KEY fk_publisher;
  - D: DROP CONSTRAINT fk_publisher FROM BOOK;
- answer: A
- accepted: A
- explanation: In MySQL-style syntax, DROP FOREIGN KEY constraint_name removes a foreign key constraint.

### 26

- type: mcq
- id: 3.3
- section: Question 3: SQL DDL
- prompt: Rename column Address to Location in LIBRARY_BRANCH.
- options: 
  - A: ALTER TABLE LIBRARY_BRANCH RENAME Address TO Location;
  - B: ALTER TABLE LIBRARY_BRANCH CHANGE COLUMN Address Location VARCHAR;
  - C: ALTER TABLE LIBRARY_BRANCH RENAME COLUMN Address TO Location;
  - D: ALTER TABLE LIBRARY_BRANCH ALTER Address RENAME Location;
- answer: C
- accepted: C
- explanation: Standard syntax is ALTER TABLE table RENAME COLUMN old_name TO new_name.

### 27

- type: mcq
- id: 3.4
- section: Question 3: SQL DDL
- prompt: Create a view AVAILABLE_BOOKS showing books whose total copies across branches is greater than zero.
- options: 
  - A: CREATE VIEW AVAILABLE_BOOKS AS SELECT B.Book_id, B.Title, SUM(BC.No_of_copies) AS Total FROM BOOK B JOIN BOOK_COPIES BC ON B.Book_id = BC.Book_id GROUP BY B.Book_id, B.Title HAVING SUM(BC.No_of_copies) > 0;
  - B: CREATE AVAILABLE_BOOKS VIEW AS ... HAVING Total > 0;
  - C: VIEW AVAILABLE_BOOKS CREATE AS ... WHERE SUM(...) > 0;
  - D: CREATE VIEW AVAILABLE_BOOKS FROM ... SELECT ...
- answer: A
- accepted: A
- explanation: Views use CREATE VIEW name AS SELECT. Aggregate filters belong in HAVING, not WHERE.

### 28

- type: mcq
- id: 3.5
- section: Question 3: SQL DDL
- prompt: Which statement changes BORROWER.Phone from VARCHAR(15) to VARCHAR(20)?
- options: 
  - A: ALTER TABLE BORROWER CHANGE Phone VARCHAR(20);
  - B: ALTER TABLE BORROWER MODIFY Phone VARCHAR(20);
  - C: ALTER TABLE BORROWER ALTER COLUMN Phone VARCHAR(20);
  - D: ALTER TABLE BORROWER UPDATE COLUMN Phone TYPE VARCHAR(20);
- answer: B
- accepted: B
- explanation: In MySQL-style syntax, MODIFY changes a column definition while keeping the name.

### 29

- type: mcq
- id: 3.6
- section: Question 3: SQL DDL
- prompt: Create LIBRARY_BRANCH where Branch_name cannot be NULL or the empty string.
- options: 
  - A: Branch_name VARCHAR(50) NOT NULL NO EMPTY
  - B: Branch_name VARCHAR(50) NOT NULL CHECK (Branch_name '')
  - C: Branch_name VARCHAR(50) NULL CHECK (LENGTH(Branch_name) > 0)
  - D: Both B and C are correct
- answer: B
- accepted: B
- explanation: NOT NULL prevents missing names and CHECK prevents empty strings. Option C still allows NULL in many SQL systems because CHECK evaluates UNKNOWN.

### 30

- type: sql
- id: 3.7
- section: Question 3: SQL DML
- prompt: Find borrowers who have never borrowed any book.
- model: 
      SELECT b.*
      FROM BORROWER b
      WHERE NOT EXISTS (
        SELECT 1
        FROM BOOK_LOANS l
        WHERE l.Card_no = b.Card_no
      );
- keywordGroups: 
  0. select | from | borrower
  1. not exists | left join
  2. book_loans
  3. card_no

### 31

- type: sql
- id: 3.8
- section: Question 3: SQL DML
- prompt: Find the publisher(s) that published the maximum number of books.
- model: 
      SELECT Publisher_name
      FROM BOOK
      GROUP BY Publisher_name
      HAVING COUNT(*) >= ALL (
        SELECT COUNT(*)
        FROM BOOK
        GROUP BY Publisher_name
      );
- keywordGroups: 
  0. select | publisher
  1. from | book
  2. group by
  3. count
  4. having | all | max

### 32

- type: sql
- id: 3.9
- section: Question 3: SQL DML
- prompt: Find pairs of borrowers who have borrowed the same book. Return each pair only once.
- model: 
      SELECT DISTINCT l1.Card_no AS borrower1, l2.Card_no AS borrower2, l1.Book_id
      FROM BOOK_LOANS l1
      JOIN BOOK_LOANS l2
        ON l1.Book_id = l2.Book_id
       AND l1.Card_no < l2.Card_no;
- keywordGroups: 
  0. book_loans
  1. join
  2. book_id
  3. card_no
  4. < | distinct

### 33

- type: sql
- id: 3.10
- section: Question 3: SQL DML
- prompt: Find books along with the total copies across all branches.
- model: 
      SELECT b.Book_id, b.Title, SUM(bc.No_of_copies) AS total_copies
      FROM BOOK b
      JOIN BOOK_COPIES bc ON b.Book_id = bc.Book_id
      GROUP BY b.Book_id, b.Title;
- keywordGroups: 
  0. book
  1. book_copies
  2. join
  3. sum
  4. group by

### 34

- type: sql
- id: 3.11
- section: Question 3: SQL DML
- prompt: Complete the query to find book-branch combinations with copies exceeding the average.
- model: 
      SELECT Book_id, Branch_id, No_of_copies
      FROM BOOK_COPIES
      WHERE No_of_copies > (
        SELECT AVG(No_of_copies)
        FROM BOOK_COPIES
      )
      ORDER BY No_of_copies DESC;
- keywordGroups: 
  0. select | book_id | branch_id | no_of_copies
  1. from | book_copies
  2. where
  3. avg
  4. order by

### 35

- type: mcq
- id: 4.1
- section: Question 4: ER and EER
- prompt: Paper has relationships with Author (n:1) and Periodical (n:1). What can we infer about a Paper?
- options: 
  - A: A Paper can exist without any Author or Periodical
  - B: A Paper has association with many Authors and exactly one Periodical
  - C: A Paper can have only one Author
  - D: A Paper can appear in multiple Periodicals
- answer: B
- accepted: B
- explanation: Reading the shown cardinalities, a paper can be associated with many authors and one periodical.
- figure: 
  - src: assets/final-exam-251/library-management-er.png
  - caption: Library management ER diagram used in Question 4

### 36

- type: mcq
- id: 4.2
- section: Question 4: ER and EER
- prompt: Tag has n:n relationships with both Book and Periodical. Which statement best describes Tag?
- options: 
  - A: Tag is a weak entity dependent on Book and Periodical
  - B: Tag is a categorization/classification mechanism shared across publication types
  - C: Each Tag belongs to exactly one Book or Periodical
  - D: Tag should be a relationship attribute, not an entity
- answer: B
- accepted: B
- explanation: A shared Tag entity supports many-to-many classification of both books and periodicals.

### 37

- type: mcq
- id: 4.3
- section: Question 4: ER and EER
- prompt: Why might the designer use two separate Borrow relationships instead of a generalized BorrowableItem superclass?
- options: 
  - A: To allow different attributes/constraints for borrowing different item types
  - B: Because ER diagrams cannot represent generalization of relationships
  - C: To improve query performance
  - D: This is always a modeling flaw
- answer: A
- accepted: A
- explanation: Separate relationships can represent different rules, attributes, or constraints for books and periodicals.

### 38

- type: mcq
- id: 4.4
- section: Question 4: ER and EER
- prompt: Author has only Id and Name. To track an author affiliation, what ER modification is needed?
- options: 
  - A: Add affiliation as an attribute to Author
  - B: Create a new entity Affiliation
  - C: Add affiliation to the Has relationship
  - D: Create weak entity AuthorAffiliation
- answer: A
- accepted: A
- explanation: If each author has one simple affiliation value, an Author attribute is enough. A separate entity is only needed for richer or multiple affiliations.

### 39

- type: mcq
- id: 4.5
- section: Question 4: ER and EER
- prompt: If a new Paper is added, based on the shown cardinalities, which associations are mandatory?
- options: 
  - A: Only Author association is mandatory
  - B: Only Periodical association is mandatory
  - C: Both Author and Periodical associations are mandatory
  - D: Neither is mandatory
- answer: C
- accepted: C
- explanation: The diagram and question wording imply Paper must be connected to both its author side and its containing periodical.

### 40

- type: mcq
- id: 4.6
- section: Question 4: ER and EER
- prompt: Borrow between User and Book is n:n. To ensure a User cannot borrow the same Book twice simultaneously, what does this imply?
- options: 
  - A: Change the relationship to 1:n
  - B: Add a constraint not fully expressed in basic ER notation
  - C: Change cardinality to 1:1
  - D: Add only a Status attribute
- answer: B
- accepted: B
- explanation: This is a temporal/business rule, usually enforced by a key or assertion over active loans rather than simple cardinality alone.

### 41

- type: diagram
- id: 4.7
- section: Question 4: EER Design
- prompt: Design an EER hierarchy that removes redundancy by creating Publication, adds Thesis, allows overlap, requires every publication to be in at least one subclass, and moves shared relationships upward.
- model: Create superclass Publication with common attributes such as PublicationId, Title, Year, and possibly ISBN/identifier when shared. Make Book, Periodical, and Thesis subclasses. Thesis has Degree, University, Advisor, and DefenseDate. The specialization is total and overlapping: every Publication must be at least one subtype, and a Publication may belong to more than one subtype if the domain allows it. Move relationships shared by Book and Periodical, such as Borrow by User, Has Tag, and Has Publisher, to Publication. Keep subtype-specific relationships such as Periodical containing Paper at the Periodical level.
- keywordGroups: 
  0. publication | superclass
  1. book | periodical | thesis
  2. degree | university | advisor | defensedate
  3. total
  4. overlap | overlapping
  5. borrow | tag | publisher

### 42

- type: diagram
- id: 4.8
- section: Question 4: EER Design
- prompt: Allow users to borrow both Publications and Equipment through a unified borrowing system. Equipment and Publication share no common attributes, but share borrowable behavior. Not all items must be borrowable.
- model: Use a category/union type or shared role entity named BorrowableItem whose superclasses are Publication and Equipment. Equipment has EquipmentId, Name, SerialNumber, PurchaseDate, and Condition. Because not all Publications or Equipment are borrowable, membership in BorrowableItem is partial. Relate User to BorrowableItem through Borrow, with attributes BorrowDate, DueDate, ItemType, and ItemName. ItemType can identify whether the borrowed item came from Publication or Equipment; ItemName may be derived from the source item.
- keywordGroups: 
  0. category | union | borrowableitem
  1. publication | equipment
  2. partial
  3. borrowdate | duedate
  4. itemtype | itemname
  5. user | borrow

### 43

- type: diagram
- id: 4.9
- section: Question 4: EER Design
- prompt: Authors can be Individual Authors or Organizational Authors. Some Individual Authors are also Users. Model this using EER constructs.
- model: Model Author as a category or superclass with two disjoint subtypes: IndividualAuthor and OrganizationalAuthor. IndividualAuthor has PId, BirthDate, Nationality, and ORCID. OrganizationalAuthor has Id, FoundedYear, Headquarters, and Type. Since some IndividualAuthors are also Users, create an overlapping relationship/category between IndividualAuthor and User, or model Person as a shared superclass with User and IndividualAuthor as overlapping roles/subclasses.
- keywordGroups: 
  0. author
  1. individualauthor | organizationalauthor
  2. disjoint
  3. pid | birthdate | nationality | orcid
  4. foundedyear | headquarters | type
  5. user | overlap

### 44

- type: mcq
- id: 5.1
- section: Question 5: Normalization
- prompt: For R(CustomerID, CustomerName, SaleID, SaleDate, ProductID, ProductName, RegionID, RegionName), which is a valid candidate key?
- options: 
  - A: (CustomerID, SaleID)
  - B: (SaleID)
  - C: (CustomerID, ProductID)
  - D: (SaleID, RegionID)
- answer: A
- accepted: A
- explanation: CustomerID gives CustomerName; SaleID gives ProductID; ProductID gives ProductName; the pair CustomerID, SaleID gives SaleDate and RegionID, and RegionID gives RegionName.

### 45

- type: written
- id: 5.2
- section: Question 5: Normalization
- prompt: Show that there is or is not a second candidate key.
- model: There is no second candidate key from the given FDs. SaleID alone determines ProductID and ProductName, but not CustomerID, CustomerName, SaleDate, RegionID, or RegionName. CustomerID alone determines only CustomerName. ProductID and RegionID determine only their descriptive names. The only minimal set that determines all attributes is (CustomerID, SaleID).
- keywordGroups: 
  0. no second | only
  1. candidate key
  2. customerid
  3. saleid
  4. closure | determines

### 46

- type: written
- id: 5.3
- section: Question 5: Normalization
- prompt: Decompose R to BCNF and show the main steps.
- model: 
      One BCNF decomposition is:
      R1(CustomerID, CustomerName) for CustomerID -> CustomerName
      R2(ProductID, ProductName) for ProductID -> ProductName
      R3(RegionID, RegionName) for RegionID -> RegionName
      R4(SaleID, ProductID) for SaleID -> ProductID
      R5(CustomerID, SaleID, SaleDate, RegionID) where (CustomerID, SaleID) is the key.
      Each determinant in these relations is a key, so the result is in BCNF.
- keywordGroups: 
  0. customerid | customername
  1. productid | productname
  2. regionid | regionname
  3. saleid | productid
  4. customerid | saleid | saledate | regionid
  5. bcnf

### 47

- type: mcq
- id: 5.4
- section: Question 5: Normalization
- prompt: Which of the following is part of the BCNF final decomposition?
- options: 
  - A: R(CustomerID, SaleID, ProductID, SaleDate, RegionID)
  - B: R(CustomerID, SaleID)
  - C: R(SaleID, ProductID, SaleDate)
  - D: R(CustomerID, ProductID)
- answer: A
- accepted: A
- explanation: Strictly applying FD5 means A still violates BCNF because SaleID -> ProductID and SaleID is not a superkey. So none of the listed options is fully correct; A is the closest expected exam choice before splitting SaleID -> ProductID.
- note: Concept note: a fully correct BCNF answer should include R4(SaleID, ProductID) and R5(CustomerID, SaleID, SaleDate, RegionID), so this printed MCQ is not ideal.

### 48

- type: mcq
- id: 5.5
- section: Question 5: Normalization
- prompt: Which option exhibits an insert anomaly?
- options: 
  - A: R(CustomerID, RegionID, RegionName)
  - B: R(CustomerID, SaleID)
  - C: R(SaleID, ProductID, SaleDate)
  - D: R(CustomerID, ProductID)
- answer: A
- accepted: A
- explanation: Because RegionName depends on RegionID, storing it only with CustomerID makes it hard to insert a new region unless a customer row exists.

### 49

- type: mcq
- id: 5.7
- section: Question 5: MongoDB
- prompt: Which query returns all orders where status is shipped?
- options: 
  - A: db.orders.find({status: "shipped"})
  - B: db.orders.find({"orders.status": "shipped"})
  - C: db.orders.find({$status: "shipped"})
  - D: db.orders.find({status: {$eq: ["shipped"]}})
- answer: A
- accepted: A
- explanation: status is a top-level scalar field, so match it directly.

### 50

- type: mcq
- id: 5.8
- section: Question 5: MongoDB
- prompt: Which query returns all orders that do not contain any item with product Mouse?
- options: 
  - A: db.orders.find({"items.product": {$nin: ["Mouse"]}})
  - B: db.orders.find({product: {$nin: ["Mouse"]}})
  - C: db.orders.find({"items": {$nin: ["Mouse"]}})
  - D: db.orders.find({"items.product": "Mouse"}, {$nin: true})
- answer: A
- accepted: A
- explanation: Using dot notation on items.product with $nin excludes documents where the array contains Mouse. {$not: {$elemMatch: {product:"Mouse"}}} is another robust form.

### 51

- type: mcq
- id: 5.9
- section: Question 5: MongoDB
- prompt: Which query selects orders that are shipped and made by a VIP customer?
- options: 
  - A: db.orders.find({status: "shipped", "customer.vip": true})
  - B: db.orders.find({"status.shipped": true, "vip": true})
  - C: db.orders.find({$and: [{shipped: true}, {"customer.vip": true}]})
  - D: db.orders.find({status: {$eq: ["shipped"]}, vip: true})
- answer: A
- accepted: A
- explanation: status is top-level, and customer.vip is a nested field addressed with dot notation.

### 52

- type: mcq
- id: 5.10
- section: Question 5: MongoDB
- prompt: Which aggregation pipeline returns total revenue per product, sorted highest to lowest?
- options: 
  - A: Group by $items.product and sum $items.price, then sort
  - B: Group by $items.product and sum $multiply of qty and price, then sort
  - C: Project product and revenue, then sort
  - D: Unwind items, use $sum as a stage, then sort
- answer: B
- accepted: B
- explanation: The correct idea is group revenue by product using qty * price, but a fully correct MongoDB pipeline must first unwind items, then group and sort.
- note: A fully correct pipeline is: [{$unwind:"$items"}, {$group:{_id:"$items.product", total:{$sum:{$multiply:["$items.qty","$items.price"]}}}}, {$sort:{total:-1}}]. Option B is closest but incomplete without $unwind.
