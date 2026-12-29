# CS340 - Chapter 4: Relational Model Exam

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/chapter-4-quiz.html

## Paper

### 📊 Chapter 4: Relational Model

CS340 - Introduction to Database Systems

 Question 1/20 ✨ Generated

Which of the following correctly defines a relation in the relational model?

 ( )  A collection of unrelated data stored in files

 ( )  A two-dimensional table consisting of rows (tuples) and columns (attributes) with atomic values

 ( )  A set of procedures for managing database files

 ( )  A connection between two database tables

### Exam Results 🎉

 0% Score

 Total Questions: 0

 Correct Answers: 0

 Incorrect Answers: 0

  Question 1 of 20

Prepared by: Shoug Alomran

CS340 - Introduction to Database Systems

 ____ 0/0

## Questions with answers (20)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- question: Which of the following correctly defines a relation in the relational model?
- options: 
  0. A collection of unrelated data stored in files
  1. A two-dimensional table consisting of rows (tuples) and columns (attributes) with atomic values
  2. A set of procedures for managing database files
  3. A connection between two database tables
- correct: 1
- explanation: A relation is formally defined as a two-dimensional table where each row represents a tuple (entity instance) and each column represents an attribute. All values in cells must be atomic (indivisible, single-valued).
- pastExam: false
- CORRECT ANSWER: A two-dimensional table consisting of rows (tuples) and columns (attributes) with atomic values

### 2

- type: mcq
- question: What is the degree (or arity) of a relation?
- options: 
  0. The number of tuples in the relation
  1. The number of attributes (columns) in the relation
  2. The number of candidate keys
  3. The total number of cells in the relation
- correct: 1
- explanation: The-degree-(or-arity)-of-a-relation-refers-to-the-number-of-columns/attributes.-For-example,-a-relation-with-5-attributes-has-a-degree-of-5.-The-number-of-tuples-(rows)-is-called-the-cardinality.
- pastExam: false
- CORRECT ANSWER: The number of attributes (columns) in the relation

### 3

- type: mcq
- question: In the relational model, what is cardinality?
- options: 
  0. The number of attributes in a relation
  1. The number of tuples (rows) in a relation at a particular moment
  2. The degree of dependency between two relations
  3. The maximum number of relationships between entities
- correct: 1
- explanation: Cardinality refers to the number of tuples (rows) currently in a relation. It changes whenever data is inserted, deleted, or updated. Degree refers to the number of attributes. Cardinality is dynamic; degree is static.
- pastExam: false
- CORRECT ANSWER: The number of tuples (rows) in a relation at a particular moment

### 4

- type: mcq
- question: Which of the following is a characteristic of the relational model?
- options: 
  0. Allows composite and multivalued attributes within a single relation
  1. All values in a tuple must be atomic (indivisible)
  2. Tuples within a relation are ordered by default
  3. Attributes can have NULL values without restriction
- correct: 1
- explanation: The First Normal Form (1NF) constraint requires that all values in a relation must be atomic. This means no composite or multivalued attributes are allowed within a single cell. Each cell contains exactly one value.
- pastExam: true
- CORRECT ANSWER: All values in a tuple must be atomic (indivisible)

### 5

- type: mcq
- question: What is a superkey?
- options: 
  0. A single attribute that uniquely identifies a tuple
  1. A set of one or more attributes that uniquely identifies a tuple
  2. The primary key of a relation
  3. A foreign key that references another relation
- correct: 1
- explanation: A superkey is a set of attributes (one or more) that can uniquely identify a tuple in a relation. A key is a minimal superkey (removing any attribute makes it non-unique). Every key is a superkey, but not every superkey is a key.
- pastExam: true
- CORRECT ANSWER: A set of one or more attributes that uniquely identifies a tuple

### 6

- type: mcq
- question: What is the difference between a key and a superkey?
- options: 
  0. There is no difference; they are the same thing
  1. A key is a minimal superkey; removing any attribute from a key makes it non-unique
  2. A superkey is always smaller than a key
  3. A key can have NULL values, but a superkey cannot
- correct: 1
- explanation: A key is a MINIMAL superkey. This means: (1) It uniquely identifies each tuple, and (2) Removing any attribute from it would destroy the uniqueness property. A superkey doesn't have to be minimal.
- pastExam: false
- CORRECT ANSWER: A key is a minimal superkey; removing any attribute from a key makes it non-unique

### 7

- type: mcq
- question: Which constraint ensures that no primary key attribute can have a NULL value?
- options: 
  0. Domain constraint
  1. Entity integrity constraint
  2. Referential integrity constraint
  3. Key uniqueness constraint
- correct: 1
- explanation: Entity Integrity Constraint states that the primary key attributes of a relation cannot be NULL. This ensures that every tuple can be uniquely identified and distinguished from others.
- pastExam: true
- CORRECT ANSWER: Entity integrity constraint

### 8

- type: mcq
- question: What is the primary function of a foreign key?
- options: 
  0. To uniquely identify a tuple within its own relation
  1. To link tuples from one relation to tuples in another relation
  2. To enforce domain constraints on attributes
  3. To prevent duplicate values in a column
- correct: 1
- explanation: A foreign key is an attribute (or set of attributes) in one relation that references the primary key of another relation. It maintains relationships between tables and enforces referential integrity.
- pastExam: true
- CORRECT ANSWER: To link tuples from one relation to tuples in another relation

### 9

- type: mcq
- question: Which statement is true regarding Referential Integrity?
- options: 
  0. Every primary-key value must match a primary-key value in an associated table
  1. Every primary-key value must match a foreign-key value in an associated table
  2. Every foreign-key value must match a foreign-key value in an associated table
  3. Every foreign-key value must match a primary-key value in an associated table
- correct: 3
- explanation: Referential Integrity states that every value of a foreign key must either: (1) Match an existing primary key value in the referenced relation, or (2) Be NULL. This prevents orphaned records.
- pastExam: true
- CORRECT ANSWER: Every foreign-key value must match a primary-key value in an associated table

### 10

- type: mcq
- question: What does the domain constraint specify in the relational model?
- options: 
  0. The relationship between two tables
  1. That each attribute value must come from the specified data type domain
  2. That primary keys must be unique
  3. That no two tuples can have the same values
- correct: 1
- explanation: Domain constraints specify that each attribute value must be atomic and come from the specified domain (data type). For example, if an attribute is defined as INTEGER, only integer values are allowed.
- pastExam: false
- CORRECT ANSWER: That each attribute value must come from the specified data type domain

### 11

- type: truefalse
- question: Entity Integrity constraint ensures that no primary key attribute can be null.
- correct: true
- explanation: TRUE. The Entity Integrity constraint requires all primary key attributes to have non-NULL values to ensure each tuple is uniquely identifiable.
- pastExam: true

### 12

- type: truefalse
- question: In the relational model, the order of tuples in a relation is significant.
- correct: false
- explanation: FALSE. The relational model treats a relation as a SET of tuples, not a sequence. Row order is not meaningful. The only order that matters is the order of attribute definitions in the schema.
- pastExam: true

### 13

- type: truefalse
- question: A relation can have multiple primary keys.
- correct: false
- explanation: FALSE. Each relation has exactly ONE primary key. However, a relation can have multiple CANDIDATE KEYS. One candidate key is chosen as the primary key; the others are called alternate keys.
- pastExam: false

### 14

- type: truefalse
- question: The degree of a relation can change dynamically as new records are inserted.
- correct: false
- explanation: FALSE. The degree (number of attributes) is fixed in the schema. Only cardinality (number of tuples) changes dynamically.
- pastExam: false

### 15

- type: shortanswer
- question: Define what a relation schema is and explain the difference between a relation schema and a relation instance.
- keywords: schema | definition | structure | attributes | data types | instance | data | tuples | moment | static | dynamic
- modelAnswer: 
      A-relation-schema-is-the-logical-description/definition-of-a-relation,-consisting-of:
      -Relation-name
      -Attribute-names-and-their-data-types
      
      A-relation-instance-is-the-actual-data-(tuples/rows)-in-the-relation-at-a-particular-moment.
      
      Key-differences:
      -Schema:-Static-(rarely-changes),-defines-structure
      -Instance:-Dynamic-(changes-with-INSERT/UPDATE/DELETE),-contains-actual-data
- explanation: Schema defines WHAT data can be stored; instance shows WHAT data IS currently stored.
- pastExam: false

### 16

- type: shortanswer
- question: Explain the difference between a KEY and a SUPERKEY with an example.
- keywords: minimal | unique | superkey | key | removing | identify | example | candidate
- modelAnswer: 
      KEY: A minimal set of attributes that uniquely identifies tuples. Removing ANY attribute destroys uniqueness.
      
      SUPERKEY: Any set of attributes that uniquely identifies tuples, but may contain extra attributes.
      
      Example with Student relation:
      Candidate KEYS: {ID}, {Email}
      SUPERKEYS: {ID}, {Email}, {ID, Email}, {ID, Email, Name}
      
      Every key IS a superkey, but not every superkey IS a key.
- explanation: Choose keys over superkeys for efficiency - smaller attribute sets mean faster lookups.
- pastExam: true

### 17

- type: shortanswer
- question: List and explain at least 4 characteristics that define a relation in the relational model.
- keywords: atomic | duplicate | unordered | domain | unique | tuple | values | indivisible | set
- modelAnswer: 
      1. ATOMIC VALUES: All values must be indivisible (First Normal Form)
      
      2. NO DUPLICATE TUPLES: Each tuple is unique
      
      3. UNORDERED TUPLES: Tuples are treated as a SET, not a sequence
      
      4. UNORDERED ATTRIBUTES: Column order is not significant
      
      5. DOMAIN CONSTRAINT: Each attribute has a defined data type
      
      6. TUPLE UNIQUENESS: Every tuple is uniquely identifiable via primary key
- explanation: These characteristics form the foundation of the relational model.
- pastExam: false

### 18

- type: shortanswer
- question: Explain Entity Integrity and Referential Integrity constraints and their importance.
- keywords: primary key | null | entity integrity | referential integrity | foreign key | relationship | valid | orphaned
- modelAnswer: 
      ENTITY INTEGRITY:
      - Primary key attributes cannot be NULL
      - Ensures each tuple is uniquely identifiable
      
      REFERENTIAL INTEGRITY:
      - Foreign key values must match existing primary key values or be NULL
      - Prevents orphaned records
      
      IMPORTANCE:
      - Entity Integrity: Guarantees tuple identity
      - Referential Integrity: Maintains consistency between tables
- explanation: These constraints prevent invalid and inconsistent data.
- pastExam: true

### 19

- type: problem
- question: 
      Given the CAR relation: CAR(State, Reg#, SerialNo, Make, Model, Year)
      
      Data:
      | State | Reg# | SerialNo | Make  | Model |
      | TX    | 1234 | ABC123   | Ford  | Focus |
      | CA    | 5678 | XYZ789   | Honda | Civic |
      
      Identify: (a) All candidate keys, (b) List 3 superkeys, (c) Choose and justify a primary key.
- keywords: State, Reg | SerialNo | candidate | unique | superkey | primary | minimal | combination
- modelAnswer: 
      (a) CANDIDATE KEYS:
      - {State, Reg#}
      - {SerialNo}
      
      (b) SUPERKEYS:
      1. {SerialNo}
      2. {State, Reg#}
      3. {State, Reg#, SerialNo}
      4. {SerialNo, Make}
      
      (c) PRIMARY KEY: {SerialNo}
      
      Justification: Single attribute, smaller than {State, Reg#}, faster lookups, globally unique like VIN.
- explanation: Choose the smallest candidate key for efficiency.
- pastExam: true

### 20

- type: problem
- question: 
      Given schema:
      EMPLOYEE(SSN, Name, Salary, DeptNo)
      DEPARTMENT(DeptNo, DeptName, Location)
      
      Identify: (a) Primary keys, (b) Foreign keys, (c) Explain referential integrity here.
- keywords: SSN | DeptNo | primary key | foreign key | referential integrity | references | match | exists
- modelAnswer: 
      (a) PRIMARY KEYS:
      - EMPLOYEE.SSN
      - DEPARTMENT.DeptNo
      
      (b) FOREIGN KEY:
      - EMPLOYEE.DeptNo → DEPARTMENT.DeptNo
      
      (c) REFERENTIAL INTEGRITY:
      Every DeptNo in EMPLOYEE must either:
      - Match an existing DeptNo in DEPARTMENT, OR
      - Be NULL
      
      Prevents assigning employees to non-existent departments.
- explanation: Foreign keys maintain relationships and data consistency across tables.
- pastExam: false
