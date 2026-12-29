# CS 340 Chapter 1 - Comprehensive Exam (30 Questions)

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/chapter-1-quiz.html

## Paper

### Chapter 1: Comprehensive Database Systems Exam

Complete assessment covering all fundamental database concepts

📚 30 Questions

💯 150 Points

⏱️ 60 Minutes

👩‍🎓 Shoug Alomran

### 📋 Exam Instructions

- This comprehensive exam covers ALL topics from Chapter 1

- 30 questions total: 20 Multiple Choice + 10 Short Answer

- Answer all questions to receive full credit

- Instant feedback provided with detailed explanations

- Short answer questions use intelligent keyword matching

- Click "Submit Exam" when finished for your final score

59:57

0/30 Answered

### 📊 Section 1: DBMS Fundamentals (8 questions)

 Question 1 5 points

 What is the primary difference between a database and a database management system (DBMS)?

 ( )  A database is hardware, while a DBMS is software

 ( )  A database is the data itself, while a DBMS is the software that manages the data

 ( )  A database is for small datasets, while a DBMS is for large datasets

 ( )  There is no difference; the terms are interchangeable

 Question 2 5 points

 Which of the following is NOT a typical advantage of using a DBMS over a file-based system?

 ( )  Controlled redundancy

 ( )  Data consistency

 ( )  Concurrent access control

 ( )  Lower initial development cost

 Question 3 5 points

 In which scenario would using a DBMS NOT be recommended?

 ( )  A banking system requiring ACID compliance and multiple concurrent users

 ( )  A simple embedded system with static data and severe hardware limitations

 ( )  A university managing student records with frequent updates

 ( )  An e-commerce platform handling thousands of transactions daily

 Question 4 5 points

 What are "queries" and "transactions" in the context of database applications?

 ( )  Queries are requests for data retrieval; transactions are collections of database operations

 ( )  Queries modify data; transactions retrieve data

 ( )  Both terms refer to the same concept

 ( )  Queries are used by DBAs; transactions are used by end users

 Question 5 5 points

 List three main objectives/goals of a DBMS.

____

 Question 6 5 points

 What is "program-data independence" and why is it important in database systems?

____

 Question 7 5 points

 Which characteristic of the database approach allows a database to be "self-describing"?

 ( )  The database stores the system catalog (metadata) along with the actual data

 ( )  The database automatically creates documentation

 ( )  The database uses natural language processing

 ( )  The database includes user manuals within its structure

 Question 8 5 points

 What is the difference between logical data independence and physical data independence?

____

### 🔍 Section 2: Data Abstraction & Schemas (5 questions)

 Question 9 5 points

 What are the three levels of data abstraction in a database system?

 ( )  Physical level, Logical level, View level

 ( )  Input level, Processing level, Output level

 ( )  User level, Application level, System level

 ( )  Hardware level, Software level, Network level

 Question 10 5 points

 What is the difference between a database schema and a database instance?

 ( )  Schema is the structure/design that rarely changes; instance is the actual data at a specific moment

 ( )  Schema is the data; instance is the structure

 ( )  Schema is for small databases; instance is for large databases

 ( )  They are the same thing with different names

 Question 11 5 points

 Which schema describes the database design at the storage/physical level?

 ( )  Physical schema

 ( )  Logical schema

 ( )  External schema

 ( )  Conceptual schema

 Question 12 5 points

 Explain what "data abstraction" means in the context of database systems.

____

 Question 13 5 points

 Why do different users (e.g., students, registrars, DBAs) need different "views" of the same database?

____

### ⚡ Section 3: ACID Properties & Transactions (6 questions)

 Question 14 5 points

 What does the "A" in ACID stand for, and what does it guarantee?

 ( )  Atomicity - ensures the "all or nothing" rule; transactions execute completely or not at all

 ( )  Availability - ensures the database is always accessible

 ( )  Accuracy - ensures all data is correct

 ( )  Authentication - ensures only authorized users access data

 Question 15 5 points

 Explain the "Consistency" property in ACID. What must be maintained before and after a transaction?

____

 Question 16 5 points

 What problem does the "Isolation" property solve in concurrent database systems?

 ( )  It prevents transactions from interfering with each other when executing concurrently

 ( )  It prevents data loss during system failures

 ( )  It prevents unauthorized access to data

 ( )  It prevents data redundancy

 Question 17 5 points

 Explain "Durability" in ACID. What happens to committed transactions?

____

 Question 18 5 points

 If a bank transfer transaction fails after deducting money from Account A but before adding it to Account B, which ACID property was violated?

 ( )  Atomicity - the transaction should have been all-or-nothing

 ( )  Consistency - the total balance is no longer preserved

 ( )  Both Atomicity and Consistency

 ( )  Isolation

 Question 19 5 points

 What does OLTP stand for and what is its significance in database systems?

 ( )  Online Transaction Processing - handles hundreds of concurrent transactions per second

 ( )  Offline Transaction Processing - handles batch transactions

 ( )  Online Testing and Production - for quality assurance

 ( )  Optimized Linear Transaction Protocol - for faster processing

### 👥 Section 4: Database Users & Roles (4 questions)

 Question 20 5 points

 What are the main responsibilities of a Database Administrator (DBA)?

____

 Question 21 5 points

 What is the difference between "Casual End Users" and "Naive/Parametric-End-Users"?

 ( )  Casual users access the database occasionally (e.g., managers); Naive users perform routine tasks with canned transactions (e.g., bank tellers)

 ( )  Casual users are beginners; Naive users are experts

 ( )  Casual users modify data; Naive users only read data

 ( )  There is no significant difference

 Question 22 5 points

 What is the primary role of Database Designers?

 ( )  Define the database content, structure, constraints, and communicate with end-users to understand their needs

 ( )  Monitor database performance and authorize user access

 ( )  Create the user interface for database applications

 ( )  Backup and restore database data

 Question 23 5 points

 Give two examples of "canned transactions" that Naive/Parametric end users perform.

____

### 🔒 Section 5: Database Security (4 questions)

 Question 24 5 points

 What are the three main sources of database security risks?

 ( )  Malicious insider, Negligent person within organization, External attacker

 ( )  Viruses, Hackers, Hardware failures

 ( )  Software bugs, Network issues, Power outages

 ( )  User errors, System crashes, Data corruption

 Question 25 5 points

 Which security component restricts database access ensuring only authorized users can view or modify data?

 ( )  Access Control

 ( )  Encryption

 ( )  Audit Trails

 ( )  Data Masking

 Question 26 5 points

 Explain the purpose of "Audit Trails" in database security.

____

 Question 27 5 points

 What is the difference between "Encryption" and "Data-Masking/Redaction"?

____

### 📖 Section 6: System Catalog (3 questions)

 Question 28 5 points

 What is the system catalog (data dictionary) and what information does it store?

____

 Question 29 5 points

 What is "metadata" in the context of database systems?

 ( )  Data about data - the description and structure information stored in the system catalog

 ( )  The actual data stored in database tables

 ( )  Backup copies of the database

 ( )  Encrypted database content

 Question 30 5 points

 The system catalog can be queried using standard query languages like SQL. True or False, and why?

____

Shoug Alomran

 CS 340: Introduction to Database Systems - Chapter 1 Comprehensive Exam

### Exam Results

0%

 ____ 0/0

## Answer key

- q1: 
  - type: mcq
  - correct: b
  - explanation: A-database-is-the-collection-of-related-data-itself,-while-a-DBMS-is-the-software-system-that-manages,-accesses,-modifies,-and-maintains-that-data.-The-DBMS-provides-the-interface-between-users/applications-and-the-database.
  - points: 5
- q2: 
  - type: mcq
  - correct: d
  - explanation: DBMS systems typically have HIGHER initial development costs compared to simple file-based systems due to software licensing, training, and setup. However, they provide controlled redundancy, data consistency, concurrent access, security, and recovery - benefits that file systems cannot easily provide.
  - points: 5
- q3: 
  - type: mcq
  - correct: b
  - explanation: DBMS is not recommended for simple embedded systems with static data and severe hardware limitations. The overhead of a DBMS (memory, processing, storage) is unnecessary when data is static, there's no concurrent access, and hardware resources are constrained.
  - points: 5
- q4: 
  - type: mcq
  - correct: a
  - explanation: Queries-are-requests-that-retrieve/read-data-from-the-database-and-generate-results.-Transactions-are-collections-of-database-operations-(reads-and-writes)-that-must-be-executed-as-a-single-logical-unit-to-maintain-database-consistency.
  - points: 5
- q5: 
  - type: text
  - keywords: availability | integrity | security | independence | data | access | authorized | reliable | correct | meaningful
  - modelAnswer: Three main objectives of a DBMS are: (1) Data Availability - making data available to users in a meaningful format at reasonable cost, (2) Data Integrity - ensuring data is reliable and correct, (3) Data Security - ensuring only authorized users can access data, often enforced through passwords and access controls.
  - explanation: Key-objectives-include-data-availability-(accessible-to-users),-data-integrity-(reliable/correct-data),-data-security-(authorized-access-only),-and-data-independence-(hiding-implementation-details).
  - points: 5
- q6: 
  - type: text
  - keywords: structure | storage | programs | change | applications | catalog | independent | modify
  - modelAnswer: Program-data independence means that the structure of data files is stored separately from application programs (in the DBMS catalog). This allows changing data structures and storage organization without having to change the application programs that access the data. It's important because it makes systems more flexible and easier to maintain.
  - explanation: Program-data-independence-separates-data-structure-from-programs,-allowing-changes-to-storage/structure-without-modifying-applications.-This-is-achieved-by-storing-structure-information-in-the-DBMS-catalog.
  - points: 5
- q7: 
  - type: mcq
  - correct: a
  - explanation: A database is "self-describing" because it stores not only the data itself but also a complete description of the database structure (metadata) in the system catalog. This includes table definitions, data types, constraints, and relationships - allowing the DBMS to work with different databases.
  - points: 5
- q8: 
  - type: text
  - keywords: logical | physical | conceptual | schema | external | storage | internal | structure | view
  - modelAnswer: Logical-data-independence-is-the-ability-to-change-the-conceptual/logical-schema-without-changing-external-schemas-(user-views)-or-application-programs.-Physical-data-independence-is-the-ability-to-change-the-internal/physical-schema-(storage-structures,-file-organization,-indexes)-without-changing-the-conceptual-schema.-Physical-independence-is-easier-to-achieve-than-logical-independence.
  - explanation: Logical independence allows changes to database structure without affecting user views. Physical independence allows changes to storage implementation without affecting logical structure. Physical is easier to achieve.
  - points: 5
- q9: 
  - type: mcq
  - correct: a
  - explanation: The three levels of data abstraction are: (1) Physical level - describes HOW data is actually stored, (2) Logical level - describes WHAT data is stored and relationships, (3) View level (External level) - shows different parts of the database to different users based on their needs.
  - points: 5
- q10: 
  - type: mcq
  - correct: a
  - explanation: A-schema-is-the-logical-structure/design-of-the-database-that-changes-very-infrequently-(the-blueprint).-An-instance-is-the-actual-data-stored-in-the-database-at-a-particular-moment-in-time,-which-changes-frequently-as-data-is-inserted,-updated,-or-deleted.
  - points: 5
- q11: 
  - type: mcq
  - correct: a
  - explanation: The-physical-schema-describes-the-database-design-at-the-physical/storage-level-how-data-is-actually-stored-on-disk,-including-file-organization,-storage-structures,-access-paths,-and-indexes.
  - points: 5
- q12: 
  - type: text
  - keywords: suppression | hiding | details | storage | conceptual | view | implementation | essential
  - modelAnswer: Data abstraction is the suppression of details about how data is stored and organized, while highlighting essential features for improved understanding. It allows users to work with data at a conceptual level without needing to know storage implementation details, making systems easier to use and maintain.
  - explanation: Data-abstraction-hides-storage/implementation-details-and-provides-conceptual-views-of-data,-making-databases-easier-to-use-and-allowing-changes-to-physical-storage-without-affecting-users.
  - points: 5
- q13: 
  - type: text
  - keywords: security | relevant | authorized | need | different | access | permissions | specific | interest
  - modelAnswer: Different users need different views because: (1) Security - users should only see data they're authorized to access, (2) Relevance - each user needs only data relevant to their role/tasks, (3) Simplicity - showing only necessary information makes the database easier to use. For example, students see grades and enrollment, while registrars see all student records and DBAs see system-level information.
  - explanation: Different views provide security (authorized access only), relevance (showing only needed data), and simplicity (hiding unnecessary complexity) for different user roles.
  - points: 5
- q14: 
  - type: mcq
  - correct: a
  - explanation: Atomicity ensures the "all or nothing" rule - a transaction is treated as a single unit that either executes completely or doesn't execute at all. If any part fails, the entire transaction is rolled back (aborted) and no partial changes are saved.
  - points: 5
- q15: 
  - type: text
  - keywords: integrity | constraints | valid | consistent | rules | before | after | correct
  - modelAnswer: Consistency ensures that integrity constraints must be maintained so the database is consistent before and after the transaction. The database must remain in a valid state - all data integrity rules, constraints, and relationships must be satisfied. For example, in a bank transfer, the total amount of money must be the same before and after the transaction.
  - explanation: Consistency maintains integrity constraints and ensures the database remains in a valid state before and after transactions, with all rules and relationships preserved.
  - points: 5
- q16: 
  - type: mcq
  - correct: a
  - explanation: Isolation-prevents-concurrent-transactions-from-interfering-with-each-other.-It-ensures-that-changes-made-by-one-transaction-are-not-visible-to-other-transactions-until-committed.-This-prevents-problems-like-reading-intermediate/inconsistent-states-when-multiple-transactions-are-executing-simultaneously.
  - points: 5
- q17: 
  - type: text
  - keywords: permanent | committed | persist | failure | non-volatile | memory | disk | storage | lost
  - modelAnswer: Durability-ensures-that-once-a-transaction-has-been-committed,-its-effects-are-permanently-stored-in-the-database-and-persist-even-if-system-failures-occur-(power-outage,-crash).-The-changes-are-written-to-non-volatile-memory/disk-and-are-never-lost.-The-effects-of-committed-transactions-are-durable-and-cannot-be-undone-by-system-failures.
  - explanation: Durability guarantees that committed transactions are permanently saved to non-volatile storage and persist even after system failures. Changes are never lost once committed.
  - points: 5
- q18: 
  - type: mcq
  - correct: c
  - explanation: Both Atomicity and Consistency were violated. Atomicity was violated because the transaction executed partially (not all-or-nothing). Consistency was violated because the total balance is no longer preserved - money was deducted but not added, breaking the integrity constraint that total money must remain constant.
  - points: 5
- q19: 
  - type: mcq
  - correct: a
  - explanation: OLTP stands for Online Transaction Processing. It is a major part of database applications that allows hundreds or even thousands of concurrent transactions to execute per second in real-time. Examples include banking systems, reservation systems, and e-commerce platforms.
  - points: 5
- q20: 
  - type: text
  - keywords: authorize | access | monitor | performance | efficiency | backup | recovery | resources | coordinate
  - modelAnswer: Main DBA responsibilities include: (1) Authorizing access to the database and managing user permissions, (2) Coordinating and monitoring database use and performance, (3) Acquiring software and hardware resources, (4) Controlling database use and monitoring efficiency, (5) Managing backup and recovery procedures.
  - explanation: DBAs-handle-authorization/access-control,-performance-monitoring,-resource-management,-backup/recovery,-and-coordination-of-database-use.
  - points: 5
- q21: 
  - type: mcq
  - correct: a
  - explanation: Casual-end-users-occasionally-access-the-database-and-may-need-different-queries-each-time-typically-middle-or-high-level-managers.-Naive/Parametric-end-users-make-up-a-large-portion-of-users-whose-main-job-involves-constantly-querying-and-updating-the-database-using-standard-pre-programmed-queries-(canned-transactions)-like-bank-tellers-or-reservation-agents.
  - points: 5
- q22: 
  - type: mcq
  - correct: a
  - explanation: Database-Designers-are-responsible-for-defining-the-content,-structure,-constraints,-and-functions/transactions-of-the-database.-They-must-communicate-with-end-users-to-understand-their-requirements-and-translate-them-into-a-database-design-that-meets-those-needs.
  - points: 5
- q23: 
  - type: text
  - keywords: 
    0. bank
    1. teller
    2. account
    3. balance
    4. withdrawal
    5. deposit
    6. reservation
    7. hotel
    8. airline
    9. shipping
    10. package
    11. social
    12. media
    13. check
  - modelAnswer: Examples-of-canned-transactions-include:-(1)-Bank-tellers-checking-account-balances-and-posting-withdrawals/deposits,-(2)-Reservation-agents-checking-availability-and-making-reservations-for-airlines/hotels,-(3)-Shipping-company-employees-entering-package-information-and-tracking-shipments,-(4)-Social-media-users-posting-and-reading-content.
  - explanation: Canned transactions are routine, pre-programmed database operations. Examples: banking transactions, reservations, package tracking, social media interactions.
  - points: 5
- q24: 
  - type: mcq
  - correct: a
  - explanation: The three main sources of database security risks are: (1) Malicious insider with ill-intent who has privileged access, (2) Negligent person within the organization who exposes the database through careless actions, (3) External attacker who obtains credentials through social engineering or other methods. Insider threats are the most common cause of security breaches.
  - points: 5
- q25: 
  - type: mcq
  - correct: a
  - explanation: Access Control restricts access to the database, ensuring only authorized users have permission to view or modify data. It involves user authentication, authorization, and role-based access controls to prevent unauthorized access.
  - points: 5
- q26: 
  - type: text
  - keywords: records | monitor | activities | track | access | operations | who | what | when | suspicious | log
  - modelAnswer: Audit Trails record and monitor all database activities, tracking who accessed the database, what operations were performed, and when they occurred. This allows administrators to identify suspicious activities, investigate security incidents, and maintain accountability. Audit logs help in detecting unauthorized access and tracking changes.
  - explanation: Audit trails log all database activities (who, what, when) to monitor access, detect suspicious behavior, investigate incidents, and maintain accountability.
  - points: 5
- q27: 
  - type: text
  - keywords: encryption | convert | secure | key | decrypt | masking | hide | conceal | display | permissions | redaction
  - modelAnswer: Encryption-protects-data-by-converting-it-into-a-secure-format-that-requires-a-decryption-key-to-access-making-data-unreadable-even-if-unauthorized-access-occurs.-Data-Masking/Redaction-conceals-sensitive-information-when-displayed-to-users-without-proper-permissions-by-hiding-or-replacing-characters-(e.g.,-showing-****-instead-of-credit-card-numbers)-the-data-itself-is-not-encrypted,-just-hidden-from-view.
  - explanation: Encryption converts data to unreadable format requiring a key; masking hides sensitive data from display without proper permissions (data not changed, just hidden from view).
  - points: 5
- q28: 
  - type: text
  - keywords: 
    0. metadata
    1. schema
    2. tables
    3. structure
    4. types
    5. constraints
    6. description
    7. columns
    8. relationships
    9. indexes
    10. security
  - modelAnswer: The-system-catalog-(data-dictionary)-is-a-collection-of-tables-and-views-that-store-metadata-information-about-the-database-structure.-It-stores:-relation-names,-attribute-names-and-types,-domain-definitions,-constraints-(primary-keys,-foreign-keys,-NULL-constraints),-views,-indexes,-storage-structures,-security/authorization-information-(users,-privileges),-and-statistical-information-for-query-optimization.
  - explanation: System catalog stores metadata (data about data) including table structures, data types, constraints, indexes, security information, and statistics for the database.
  - points: 5
- q29: 
  - type: mcq
  - correct: a
  - explanation: Metadata is "data about data" - it is the description and structural information about the database stored in the system catalog. This includes table definitions, column names and types, constraints, relationships, and other schema information rather than the actual data itself.
  - points: 5
- q30: 
  - type: text
  - keywords: true | yes | query | sql | language | access | dbms | stored | tables | relational
  - modelAnswer: True.-The-system-catalog-is-stored-as-relations/tables-in-relational-DBMS,-so-it-can-be-queried-using-standard-query-languages-like-SQL.-This-allows-both-DBMS-routines-and-authorized-users-to-access-catalog-information-to-learn-about-database-structure,-tables,-columns,-constraints,-and-other-metadata.
  - explanation: True-the-catalog-is-stored-as-tables/relations-and-can-be-queried-with-SQL,-allowing-users-and-DBMS-to-access-metadata-about-the-database-structure.
  - points: 5
