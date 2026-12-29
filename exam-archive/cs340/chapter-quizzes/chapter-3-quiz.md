# CS 340 Chapter 3 - EER Comprehensive Exam (30 Questions)

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/chapter-3-quiz.html

## Paper

### Chapter 3: Enhanced ER (EER) Model - Comprehensive Exam

 Complete assessment covering all EER concepts: subclasses, superclasses, specialization, generalization, and categories

📚 30 Questions

💯 150 Points

⏱️ 60 Minutes

👩‍🎓 Shoug Alomran

### 📋 Exam Instructions

-  This comprehensive exam covers ALL topics from Chapter 3 (EER Model)

- 30 questions total: 20 Multiple Choice + 10 Short Answer

-  Topics include: Subclasses/Superclasses, Specialization, Generalization, Attribute Inheritance, Disjoint vs Overlapping, Total vs Partial, Categories (UNION types), Attribute-defined Specialization, and EER Diagram Notation

- No feedback shown until you click "Submit Exam"

- Short answer questions use intelligent keyword-based grading

- 60 minutes to complete - manage your time wisely

59:59

0/30 Answered

###  🔷 Section 1: EER Basics & Subclasses/Superclasses (7 questions)

 Question 1 5 points

 What does EER stand for and what does it add to the basic ER model?

 ( )  Enhanced Entity-Relationship; adds subclasses/superclasses, specialization/generalization, and categories

 ( )  Extended Entity-Relationship; adds only subclasses and superclasses

 ( )  Enhanced Entity-Relationship; adds only specialization hierarchies

 ( )  Extended Entity-Relationship; adds foreign key constraints

 Question 2 5 points

 Why do we need subclasses in database modeling?

 ( )  To represent meaningful subgroupings of entities with specific attributes and relationships

 ( )  To reduce the size of the database

 ( )  To eliminate all redundancy

 ( )  To replace relationships between entities

 Question 3 5 points

 In the EMPLOYEE example, SECRETARY, ENGINEER, and TECHNICIAN are subclasses. What is the basis for this grouping?

 ( )  Job type - the employee's specific job role

 ( )  Salary level

 ( )  Work location

 ( )  Years of experience

 Question 4 5 points

 What is attribute inheritance in the context of superclasses and subclasses?

____

 Question 5 5 points

What are "subtypes" in EER modeling?

 ( )  Another term for subclasses - meaningful subgroupings of a superclass entity type

 ( )  Different data types for attributes

 ( )  Types of relationships

 ( )  Weak entity types

 Question 6 5 points

 Give two examples of how EMPLOYEE entities could be meaningfully grouped into subclasses based on different criteria.

____

 Question 7 5 points

 A subclass entity is a member of which entity types?

 ( )  Both the subclass AND its superclass

 ( )  Only the subclass

 ( )  Only the superclass

 ( )  Neither - it's independent

### 🔺 Section 2: Specialization & Generalization (6 questions)

 Question 8 5 points

What is specialization in EER modeling?

 ( )  The process of defining a set of subclasses of an entity type (top-down approach)

 ( )  The process of combining multiple entity types into one (bottom-up approach)

 ( )  The process of creating relationships between entities

 ( )  The process of normalizing a database

 Question 9 5 points

 Explain the difference between specialization and generalization. Which is top-down and which is bottom-up?

____

 Question 10 5 points

 What is an "attribute-defined specialization" or "discriminator"?

 ( )  A specialization where all subclasses have membership condition based on the same superclass attribute

 ( )  A specialization based on relationship types

 ( )  A specialization that doesn't use attributes

 ( )  A specialization that merges multiple superclasses

 Question 11 5 points

 In the EMPLOYEE example with SECRETARY, TECHNICIAN, and ENGINEER subclasses, what is the defining attribute (discriminator)?

 ( )  Job_type

 ( )  Salary

 ( )  Name

 ( )  Department

 Question 12 5 points

 Describe generalization and explain why it is typically a "total" constraint.

____

 Question 13 5 points

What is a specialization hierarchy?

 ( )  A structure where every subclass has at most one superclass (single inheritance)

 ( )  A structure where subclasses can have multiple superclasses

 ( )  A ranking system for entities

 ( )  A tree structure of relationships

###  ⚙️ Section 3: Constraints on Specialization/Generalization (10 questions)

 Question 14 5 points

 What are the two main types of constraints that apply to specialization and generalization?

 ( )  Disjointness constraint and Completeness (Exhaustiveness) constraint

 ( )  Primary key constraint and Foreign key constraint

 ( )  Existence constraint and Uniqueness constraint

 ( )  Cardinality constraint and Participation constraint

 Question 15 5 points

 What does the "disjointness constraint" specify and how is it represented in EER diagrams?

____

 Question 16 5 points

 What is an "overlapping" specialization?

 ( )  A specialization where an entity can be a member of more than one subclass; represented by 'o' in EER diagrams

 ( )  A specialization where subclasses must be disjoint; represented by 'd'

 ( )  A specialization with duplicate attributes

 ( )  A specialization with shared relationships

 Question 17 5 points

 Explain the difference between "total" and "partial" completeness constraints in specialization.

____

 Question 18 5 points

 How is a "total" specialization represented in an EER diagram?

 ( )  A double line connecting the superclass to the circle

 ( )  A single line connecting the superclass to the circle

 ( )  A dashed line

 ( )  A bold arrow

 Question 19 5 points

 What are the four possible combinations of disjointness and completeness constraints?

____

 Question 20 5 points

 What happens when you delete an entity from a superclass?

 ( )  It is automatically deleted from all subclasses to which it belongs

 ( )  It remains in all subclasses

 ( )  Only the superclass data is deleted

 ( )  The deletion is not allowed

 Question 21 5 points

 When inserting an entity in a superclass of a TOTAL specialization, what must happen?

 ( )  The entity must be inserted in at least one of the subclasses

 ( )  The entity cannot be inserted in any subclass

 ( )  The entity must be inserted in all subclasses

 ( )  The insertion is optional

 Question 22 5 points

 Explain what happens when inserting an entity in a superclass of a PARTIAL specialization.

____

 Question 23 5 points

 In an EER diagram, what does the symbol 'd' inside a circle represent?

 ( )  Disjoint constraint - subclasses are disjoint (entity can be in at most one subclass)

 ( )  Derived attribute

 ( )  Delete constraint

 ( )  Discriminator attribute

### 🔶 Section 4: Categories (UNION Types) (7 questions)

 Question 24 5 points

 What is a "category" or "UNION type" in EER modeling?

 ( )  A subclass that has several possible superclasses representing different entity types; a subset of the UNION of distinct entity types

 ( )  A superclass with multiple subclasses

 ( )  A type of relationship

 ( )  A specialization hierarchy

 Question 25 5 points

 How is attribute inheritance different in categories compared to regular specialization?

____

 Question 26 5 points

 Can the superclasses of a category have different key attributes?

 ( )  Yes, superclasses may have different key attributes or the same key attribute

 ( )  No, they must always have the same key

 ( )  No, they cannot have any keys

 ( )  Only if they are weak entities

 Question 27 5 points

 Explain the difference between a "total category" and a "partial category".

____

 Question 28 5 points

 How is a total category represented in an EER diagram?

 ( )  A double line connecting the category and the circle

 ( )  A single line connecting the category and the circle

 ( )  A dashed line

 ( )  No line at all

 Question 29 5 points

 When should you use categorization (UNION type) versus specialization/generalization?

____

 Question 30 5 points

 What are the three main EER concepts that improve the expressive power of ER diagrams?

 ( )  Superclasses/subclasses (specialization/generalization), Categories (UNION types), and Aggregation

 ( )  Entities, Attributes, and Relationships

 ( )  Primary keys, Foreign keys, and Constraints

 ( )  Tables, Views, and Indexes

 📝 No feedback shown until submission

Shoug Alomran

 CS 340: Introduction to Database Systems - Chapter 3 EER Comprehensive Exam

### Exam Results

0%

 ____ 0/0

## Answer key

- q1: 
  - type: mcq
  - correct: a
  - explanation: EER-stands-for-Enhanced-Entity-Relationship-(also-called-Extended-ER).-It-extends-the-basic-ER-model-by-adding-three-additional-concepts:-subclasses/superclasses,-specialization/generalization-hierarchies,-and-categories-(UNION-types).-These-additions-enable-modeling-of-more-complex-database-applications.
  - points: 5
- q2: 
  - type: mcq
  - correct: a
  - explanation: Subclasses are needed to represent meaningful subgroupings of entities that have specific attributes and relationships that don't apply to all entities in the superclass. This allows more precise modeling of real-world scenarios where entities have both common and specific characteristics.
  - points: 5
- q3: 
  - type: mcq
  - correct: a
  - explanation: SECRETARY, ENGINEER, and TECHNICIAN are subclasses based on Job Type - the specific job role of the employee. This is an attribute-defined specialization where Job_type is the defining attribute (discriminator) that determines which subclass an employee belongs to.
  - points: 5
- q4: 
  - type: text
  - keywords: subclass | inherit | superclass | attributes | relationships | specific | additional | local
  - modelAnswer: Attribute inheritance means that a subclass entity inherits all attributes and relationships of its superclass, plus it can have its own specific (local) attributes and relationships. For example, an ENGINEER inherits all EMPLOYEE attributes (Name, SSN, Address) and can also have additional attributes specific to engineers (Eng_type).
  - explanation: Subclasses inherit all attributes and relationships from their superclass and can define additional specific attributes. This allows entities to have both general and specialized characteristics.
  - points: 5
- q5: 
  - type: mcq
  - correct: a
  - explanation: Subtypes are another term for subclasses - they represent meaningful subgroupings of entities from a superclass entity type. The terms "subclass" and "subtype" are used interchangeably in EER modeling.
  - points: 5
- q6: 
  - type: text
  - keywords: job | role | secretary | engineer | manager | salaried | hourly | pay | method | payment
  - modelAnswer: Two examples: (1) Based on job type: SECRETARY, ENGINEER, TECHNICIAN - grouping by specific job role, (2) Based on method of pay: SALARIED_EMPLOYEE, HOURLY_EMPLOYEE - grouping by payment method. Another example is MANAGER based on the role employees play.
  - explanation: EMPLOYEE entities can be grouped by job type (SECRETARY, ENGINEER, TECHNICIAN), method of pay (SALARIED, HOURLY), or role (MANAGER). Different criteria create different meaningful subclasses.
  - points: 5
- q7: 
  - type: mcq
  - correct: a
  - explanation: A subclass entity is a member of BOTH the subclass AND its superclass. This is fundamental to inheritance - the entity has all characteristics of both the general superclass and the specific subclass.
  - points: 5
- q8: 
  - type: mcq
  - correct: a
  - explanation: Specialization is the process of defining a set of subclasses of an entity type. It is a top-down approach where you start with a general entity type and identify meaningful specialized subgroupings. For example, starting with EMPLOYEE and specializing into SECRETARY, ENGINEER, TECHNICIAN.
  - points: 5
- q9: 
  - type: text
  - keywords: specialization | top | down | generalization | bottom | up | subclasses | superclass | common
  - modelAnswer: Specialization is a top-down approach: starting with an entity type and defining subclasses based on distinguishing characteristics. Generalization is a bottom-up approach: starting with several entity types with common features and generalizing them into a superclass. Specialization goes from general to specific; generalization goes from specific to general.
  - explanation: Specialization (top-down) defines subclasses from a superclass. Generalization (bottom-up) creates a superclass from existing entity types by identifying common attributes.
  - points: 5
- q10: 
  - type: mcq
  - correct: a
  - explanation: An attribute-defined specialization occurs when all subclasses have their membership condition based on the same attribute of the superclass. This attribute is called the defining attribute or discriminator. For example, Job_type determines whether an EMPLOYEE is a SECRETARY, ENGINEER, or TECHNICIAN.
  - points: 5
- q11: 
  - type: mcq
  - correct: a
  - explanation: Job_type is the defining attribute (discriminator) that determines which subclass an employee belongs to. The value of Job_type (e.g., "Secretary", "Engineer", "Technician") determines the employee's membership in the corresponding subclass.
  - points: 5
- q12: 
  - type: text
  - keywords: generalization | bottom | up | common | superclass | subclasses | total | entities | combine
  - modelAnswer: Generalization is the process of generalizing entities by combining lower-level entity types that share common attributes into a higher-level entity type (superclass). It's typically total because when you generalize from existing entity types, every entity in those types must be included in the resulting superclass - all entities participate in the generalization.
  - explanation: Generalization combines entity types with common features into a superclass. It's usually total because all entities from the original types must exist in the generalized superclass.
  - points: 5
- q13: 
  - type: mcq
  - correct: a
  - explanation: A specialization hierarchy is a structure where every subclass participates as a subclass in only one superclass relationship. This means each subclass has at most one superclass, creating a single inheritance hierarchy (tree structure).
  - points: 5
- q14: 
  - type: mcq
  - correct: a
  - explanation: The two basic constraints are: (1) Disjointness Constraint - determines whether subclasses must be disjoint or can overlap, and (2) Completeness (Exhaustiveness) Constraint - determines whether every superclass entity must belong to a subclass (total) or not (partial).
  - points: 5
- q15: 
  - type: text
  - keywords: disjoint | entity | at most one | subclass | d | member | single
  - modelAnswer: The disjointness constraint specifies that subclasses must be disjoint - an entity can be a member of at most one of the subclasses in the specialization. In EER diagrams, disjoint specialization is represented by the letter "d" inside a circle connecting the superclass to the subclasses.
  - explanation: Disjointness means an entity can belong to at most one subclass. Shown with "d" in EER diagrams. Ensures no entity is in multiple subclasses simultaneously.
  - points: 5
- q16: 
  - type: mcq
  - correct: a
  - explanation: An overlapping specialization (represented by "o" in EER diagrams) allows the same entity to be a member of more than one subclass. This is the opposite of disjoint. For example, an EMPLOYEE could be both a MANAGER and an ENGINEER simultaneously.
  - points: 5
- q17: 
  - type: text
  - keywords: total | every | entity | must | belong | subclass | partial | not necessarily | double | single | line
  - modelAnswer: Total completeness means every entity in the superclass MUST be a member of at least one subclass - represented by a double line in EER diagrams. Partial completeness means an entity is NOT necessarily a member of any subclass - represented by a single line. Total is similar to total participation in ER.
  - explanation: Total (double line) requires every superclass entity to belong to at least one subclass. Partial (single line) allows entities to not belong to any subclass.
  - points: 5
- q18: 
  - type: mcq
  - correct: a
  - explanation: A total specialization is represented by a double line connecting the superclass to the circle in the EER diagram. This indicates that every entity in the superclass must participate in at least one subclass - similar to total participation constraint in ER diagrams.
  - points: 5
- q19: 
  - type: text
  - keywords: disjoint total | disjoint partial | overlapping total | overlapping partial | four
  - modelAnswer: The four possible combinations are: (1) Disjoint, total - entity in exactly one subclass, (2) Disjoint, partial - entity in at most one subclass, (3) Overlapping, total - entity in one or more subclasses, (4) Overlapping, partial - entity in zero or more subclasses. These constraints are independent of each other.
  - explanation: Four combinations: (1) Disjoint + Total, (2) Disjoint + Partial, (3) Overlapping + Total, (4) Overlapping + Partial. Constraints are independent.
  - points: 5
- q20: 
  - type: mcq
  - correct: a
  - explanation: When you delete an entity from a superclass, it is automatically deleted from all subclasses to which it belongs. This maintains referential integrity - a subclass entity cannot exist without its corresponding superclass entity.
  - points: 5
- q21: 
  - type: mcq
  - correct: a
  - explanation: In a total specialization, when you insert an entity into the superclass, it MUST be inserted into at least one of the subclasses. This enforces the total completeness constraint - every superclass entity must participate in the specialization.
  - points: 5
- q22: 
  - type: text
  - keywords: partial | not necessarily | optional | subclass | may | not required
  - modelAnswer: When inserting an entity in a superclass of a partial specialization, the entity is NOT necessarily inserted in any of the subclasses. The insertion into subclasses is optional because partial means entities don't have to belong to any subclass.
  - explanation: In partial specialization, inserting into superclass does NOT require insertion into any subclass. Subclass membership is optional.
  - points: 5
- q23: 
  - type: mcq
  - correct: a
  - explanation: The symbol "d" inside a circle represents the disjoint constraint in an EER diagram. It specifies that the subclasses must be disjoint - an entity can be a member of at most one subclass in the specialization.
  - points: 5
- q24: 
  - type: mcq
  - correct: a
  - explanation: A category (UNION type) is a subclass that has several possible superclasses representing different entity types. It represents a collection of entities that is a subset of the UNION of distinct entity types. Unlike regular specialization where subclasses share the same superclass, categories allow multiple different superclasses.
  - points: 5
- q25: 
  - type: text
  - keywords: selective | inheritance | only | member | superclass | single | one | categorization
  - modelAnswer: In categories, attribute inheritance is selective (selective inheritance). An entity in a category inherits attributes and relationships only from the ONE superclass it is a member of, not from all possible superclasses. This is different from regular specialization where entities inherit from their single superclass.
  - explanation: Categories use selective inheritance - entities inherit only from the superclass they belong to, not all possible superclasses. Regular specialization inherits from the single superclass.
  - points: 5
- q26: 
  - type: mcq
  - correct: a
  - explanation: Yes, the superclasses of a category may have different key attributes (as in OWNER category with PERSON, BANK, COMPANY) or they may have the same key attribute (as in REGISTERED_VEHICLE). This flexibility is one feature that distinguishes categories from regular specialization.
  - points: 5
- q27: 
  - type: text
  - keywords: total | union | all entities | partial | subset | double line | single line
  - modelAnswer: A total category holds the union of ALL entities in its superclasses - every entity from the superclasses must be in the category (represented by a double line). A partial category can hold a subset of the union - not all entities from superclasses need to be in the category (represented by a single line).
  - explanation: Total category (double line) includes all entities from superclasses (complete union). Partial category (single line) includes only a subset (partial union).
  - points: 5
- q28: 
  - type: mcq
  - correct: a
  - explanation: A total category is represented by a double line connecting the category and the circle in the EER diagram. This indicates that the category includes the complete union of all entities from its superclasses.
  - points: 5
- q29: 
  - type: text
  - keywords: same type | share | attributes | key | specialization | different types | categorization | union
  - modelAnswer: Use-specialization/generalization-when-the-classes-represent-the-same-type-of-entities-and-share-numerous-attributes-including-the-same-key-attributes.-Use-categorization-(UNION-type)-when-superclasses-represent-different-types-of-entities-or-when-modeling-a-collection-that-is-a-subset-of-the-union-of-distinct-entity-types.-The-choice-can-be-subjective-for-total-categories.
  - explanation: Use-specialization-when-entities-are-same-type-with-shared-attributes/keys.-Use-categorization-when-modeling-different-entity-types-or-when-needing-selective-inheritance-from-multiple-sources.
  - points: 5
- q30: 
  - type: mcq
  - correct: a
  - explanation: The-three-main-EER-concepts-that-improve-expressive-power-are:-(1)-Superclasses-and-subclasses-with-specialization/generalization,-(2)-Categories-or-UNION-types,-and-(3)-Aggregation.-These-enable-modeling-of-very-complex-database-applications-beyond-what-basic-ER-can-handle.
  - points: 5
