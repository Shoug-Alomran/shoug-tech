# CS340 Chapter 2: EER Modeling - Comprehensive Exam

Course: CS340  
Source: docs/academics/computer-science/cs340/exams/chapter-2-quiz.html

## Paper

### 📚 CS340 Chapter 2 Exam

Enhanced Entity-Relationship (EER) Modeling

Course: Introduction to Database Systems (CS340)

Chapter: 2 - Enhanced Entity-Relationship Model

Total Questions: 25

Time Limit: 90 minutes (suggested)

 Question 1 (MCQ) Past Exam

 A weak entity type always has a _______ participation constraint with respect to its identifying relationship.

 ( )  a. partial

 ( )  b. total

 ( )  c. overlap

 ( )  d. disjoint

 Question 2 (MCQ) Past Exam

 The disjoint constraint in the EER model specifies that:

 ( )  a. An entity can be a member of more than one subclass

 ( )  b. An entity can be a member of only one subclass in a subclass relationship

 ( )  c. All entities must belong to at least one subclass

 ( )  d. Subclasses cannot have their own attributes

 Question 3 (MCQ) New

 Which of the following best describes specialization in EER diagrams?

 ( )  a. The process of combining several entity types into a higher-level entity type

 ( )  b. The process of defining a set of subclasses of an entity type

 ( )  c. The process of creating weak entities

 ( )  d. The process of normalizing relationships

 Question 4 (MCQ) New

 What symbol is used in EER diagrams to represent the subset (IS-A) relationship?

 ( )  a. A rectangle

 ( )  b. A circle with a 'U' inside

 ( )  c. A circle with a 'd' inside for disjoint

 ( )  d. A diamond

 Question 5 (MCQ) New

 In a total specialization constraint:

 ( )  a. Every entity in the superclass must belong to at least one subclass

 ( )  b. Some entities in the superclass may not belong to any subclass

 ( )  c. Entities can belong to multiple subclasses

 ( )  d. The superclass cannot have its own attributes

 Question 6 (MCQ) New

 Which of the following statements about generalization is TRUE?

 ( )  a. It is a bottom-up design process

 ( )  b. It is a top-down design process

 ( )  c. It always results in disjoint subclasses

 ( )  d. It cannot be used with weak entities

 Question 7 (MCQ) New

 A union type (category) in EER diagrams:

 ( )  a. Represents a single superclass with multiple subclasses

 ( )  b. Represents a subclass with multiple superclasses

 ( )  c. Is always disjoint

 ( )  d. Cannot have its own attributes

 Question 8 (MCQ) New

 What is the difference between overlapping and disjoint constraints?

 ( )  a. Overlapping allows an entity to belong to multiple subclasses; disjoint does not

 ( )  b. Disjoint allows an entity to belong to multiple subclasses; overlapping does not

 ( )  c. They are the same concept with different names

 ( )  d. Overlapping is used for weak entities only

 Question 9 (MCQ) New

 In an EER diagram, a subclass discriminator attribute:

 ( )  a. Determines which subclass an entity belongs to

 ( )  b. Is always required for all specializations

 ( )  c. Must be a composite attribute

 ( )  d. Cannot be used with overlapping constraints

 Question 10 (MCQ) New

 Which of the following is TRUE about attribute inheritance in EER?

 ( )  a. Subclasses inherit all attributes from their superclass

 ( )  b. Superclasses inherit attributes from subclasses

 ( )  c. Inheritance only applies to key attributes

 ( )  d. Weak entities cannot inherit attributes

 Question 11 (Short Answer) New

 Explain the difference between specialization and generalization in EER modeling. Provide an example for each.

____

 Question 12 (Short Answer) New

 What is a weak entity type? Describe the characteristics that distinguish it from a regular (strong) entity type.

____

 Question 13 (Scenario) Past Exam

 At a weekend retreat, the entity type PERSON has three subclasses: CAMPER, BIKER, and RUNNER. Describe how you would model the following scenario using EER notation:

 "At a given time, a person may or may not be one of these subclasses. However, a person may be any two (or even three) of these subclasses at the same time."

 What constraints would you use (disjoint/overlapping, total/partial)?

____

 Question 14 (Short Answer) New

 Explain what a "category" (union type) is in EER modeling and provide a real-world example where it would be appropriate to use.

____

 Question 15 (Multiple Choice) New

 Which of the following statements about shared subclasses is TRUE? (Select all that apply)

 ( )  a. A shared subclass can have multiple superclasses

 ( )  b. A shared subclass inherits attributes from all its superclasses

 ( )  c. Shared subclasses are also called multiple inheritance

 ( )  d. Shared subclasses can only exist in overlapping specializations

 Question 16 (Design Problem) Past Exam

 A university hospital is implementing a patient management system. Doctors are categorized into three types: General Practitioner, Surgeon, and Specialist. A doctor must belong to at least one type but can belong to multiple types at once.

 Describe the EER modeling approach you would use. Specify:

- Whether this is specialization or generalization

- Whether to use disjoint or overlapping constraint

- Whether to use total or partial participation

- Justify your choices

____

 Question 17 (MCQ) New

 In EER diagrams, what does a double-lined rectangle represent?

 ( )  a. A weak entity type

 ( )  b. A strong entity type

 ( )  c. A subclass

 ( )  d. A category

 Question 18 (Short Answer) New

 What is the purpose of using a discriminator attribute in specialization? Give an example.

____

 Question 19 (Scenario) New

 Consider a library database where BOOK is an entity with subclasses HARDCOVER, PAPERBACK, and EBOOK. A book can only be one of these types. What constraints would you apply and why?

____

 Question 20 (MCQ) New

 Which notation is used to show total specialization in an EER diagram?

 ( )  a. A single line from superclass to the specialization circle

 ( )  b. A double line from superclass to the specialization circle

 ( )  c. A dashed line from superclass to the specialization circle

 ( )  d. No line is needed

 Question 21 (Short Answer) New

 Explain the concept of participation constraints in identifying relationships for weak entities. Why must a weak entity have total participation?

____

 Question 22 (Error Detection) Past Exam

 Identify at least THREE errors in the following EER design description:

  "A COPY entity is defined with its own primary key (copy_number). It does not have a total participation constraint with the BOOK entity. The LIBRARY entity is shown as a subclass of BUILDING, and the BORROWER entity has partial participation in the LOAN relationship."

____

 Question 23 (MCQ) New

 Derived attributes in EER diagrams are shown using:

 ( )  a. Solid line oval

 ( )  b. Dashed line oval

 ( )  c. Double line oval

 ( )  d. Rectangle

 Question 24 (Design Problem) New

 Design an EER schema for the following scenario:

 "A company tracks VEHICLES which can be CARS or TRUCKS. Some vehicles are COMPANY_OWNED and others are LEASED. A vehicle can be both a car and company-owned, or a truck and leased, etc."

 Describe your design approach, including what constraints you would use and why.

____

 Question 25 (Comprehensive) New

 Compare and contrast the following pairs of EER concepts:

- Specialization vs. Generalization

- Disjoint vs. Overlapping constraints

- Total vs. Partial specialization

- Strong vs. Weak entities

 Provide examples for each.

____

Prepared by: Shoug Alomran

CS340 - Introduction to Database Systems

Your Score

0/25

 0%

 ____ 0/0

## Answer key

- q1: 
  - correct: b
  - explanation: A weak entity type ALWAYS has total participation in its identifying relationship because it cannot exist without the owner entity. The weak entity is existence-dependent on its owner.
- q2: 
  - correct: b
  - explanation: The disjoint constraint specifies that an entity can be a member of AT MOST ONE subclass. This means subclasses are mutually exclusive. The symbol "d" in the circle represents disjoint.
- q3: 
  - correct: b
  - explanation: Specialization is a top-down design process where we define a set of subclasses of an entity type. We start with an entity type and define specialized subclasses based on distinguishing characteristics.
- q4: 
  - correct: c
  - explanation: A circle with "d" inside represents disjoint subclasses, while a circle with "o"-represents-overlapping.-The-circle-itself-represents-the-IS-A-(subset)-relationship-in-specialization/generalization-hierarchies.
- q5: 
  - correct: a
  - explanation: Total specialization (shown by a double line) means every entity in the superclass MUST belong to at least one subclass. Partial specialization allows entities to not belong to any subclass.
- q6: 
  - correct: a
  - explanation: Generalization is a bottom-up design process where we combine several entity types with common features into a higher-level generic entity type (superclass). Specialization is top-down.
- q7: 
  - correct: b
  - explanation: A union type (category) represents a subclass that has multiple superclasses. It is denoted by the symbol ∪ and models the union of different entity types.
- q8: 
  - correct: a
  - explanation: Overlapping constraint (represented by "o") allows an entity to be a member of multiple subclasses simultaneously. Disjoint constraint (represented by "d") requires membership in at most one subclass.
- q9: 
  - correct: a
  - explanation: A subclass discriminator is an attribute of the superclass that determines subclass membership. For example, "employee_type" might determine if an employee is a secretary, engineer, or technician.
- q10: 
  - correct: a
  - explanation: Subclasses-inherit-ALL-attributes-and-relationships-from-their-superclass(es).-This-is-a-fundamental-principle-of-specialization/generalization-hierarchies.-Subclasses-can-also-have-their-own-specific-attributes.
- q11: 
  - keywords: specialization | top-down | generalization | bottom-up | subclass | superclass | example
  - mockAnswer: 
        Specialization is a top-down design process where we start with an entity type and define specialized subclasses based on distinguishing characteristics. For example, EMPLOYEE can be specialized into SECRETARY, ENGINEER, and TECHNICIAN based on job type.
        
        Generalization is a bottom-up design process where we identify common features among different entity types and create a higher-level generic superclass. For example, CAR, TRUCK, and MOTORCYCLE can be generalized into a VEHICLE superclass.
        
        The key difference is the design direction: specialization goes from general to specific (top-down), while generalization goes from specific to general (bottom-up).
  - minLength: 100
- q12: 
  - keywords: weak entity | owner | identifying relationship | partial key | existence-dependent | cannot exist
  - mockAnswer: 
        A-weak-entity-type-is-an-entity-that-cannot-be-uniquely-identified-by-its-own-attributes-alone-and-depends-on-another-entity-(owner/parent-entity)-for-its-existence.
        
        Key-characteristics:
        1.-Does-not-have-a-complete-primary-key-of-its-own
        2.-Has-a-partial-key-(discriminator)-that-uniquely-identifies-entities-within-the-same-owner-entity
        3.-Must-have-total-participation-in-its-identifying-relationship-with-the-owner-entity
        4.-Cannot-exist-independently-without-the-owner-entity-(existence-dependent)
        5.-Represented-by-a-double-lined-rectangle-in-ER-diagrams
        
        Example:-DEPENDENT-entity-depends-on-EMPLOYEE-a-dependent-cannot-exist-without-being-associated-with-an-employee.
  - minLength: 120
- q13: 
  - keywords: overlapping | partial | multiple subclasses | o | optional
  - mockAnswer: 
        For this scenario, I would use:
        
        1. Overlapping constraint (o): Since a person may be any two or even three of these subclasses at the same time, the subclasses are NOT mutually exclusive. The overlapping constraint allows an entity to belong to multiple subclasses simultaneously.
        
        2. Partial participation: Since a person "may or may not" be one of these subclasses, not every PERSON entity needs to belong to a subclass. This is partial (optional) specialization.
        
        The EER notation would show:
        - PERSON as the superclass
        - A circle with "o" (overlapping) connecting to CAMPER, BIKER, and RUNNER subclasses
        - A single line (not double) from PERSON to the circle indicating partial participation
  - minLength: 100
- q14: 
  - keywords: union | multiple superclasses | subset symbol | different entity types | example
  - mockAnswer: 
        A category (union type) is a subclass that represents a collection of entities from multiple different superclasses. It is a subset of the UNION of its superclasses and is denoted by the ∪ symbol.
        
        Real-world example: OWNER entity can be a category that represents the union of PERSON, BANK, and COMPANY entities. An owner of a vehicle can be a person, a bank (for leased vehicles), or a company. The OWNER category would include entities from any of these three superclasses.
        
        Key characteristics:
        - Has multiple superclasses from different entity types
        - An entity belongs to the category by being a member of ONE OR MORE of the superclasses
        - Used when we need to model "or" relationships between different entity types
  - minLength: 100
- q15: 
  - correct: a | b | c
  - explanation: A shared subclass (multiple inheritance) has multiple superclasses and inherits attributes from all of them. This is also called multiple inheritance. Option d is incorrect because shared subclasses can exist in both overlapping and disjoint specializations.
- q16: 
  - keywords: specialization | overlapping | total | multiple types | at least one
  - mockAnswer: 
        This scenario requires:
        
        1. Specialization: This is a top-down approach where DOCTOR is the superclass and GENERAL_PRACTITIONER, SURGEON, and SPECIALIST are subclasses.
        
        2. Overlapping constraint (o): Since a doctor "can belong to multiple types at once," the subclasses are not mutually exclusive. A doctor can be both a surgeon and a specialist simultaneously.
        
        3. Total participation: Since a doctor "must belong to at least one type," every DOCTOR entity must belong to at least one subclass. This requires total (mandatory) specialization shown by a double line.
        
        Justification:
        - Overlapping is necessary because the problem explicitly states doctors can belong to multiple types
        - Total specialization is required because every doctor must be categorized into at least one type
        - The EER diagram would show DOCTOR connected to a circle with "o" via a double line, with lines extending to the three subclass rectangles
  - minLength: 120
- q17: 
  - correct: a
  - explanation: A double-lined rectangle represents a weak entity type. The double lines indicate that the entity is existence-dependent on another entity and cannot be uniquely identified by its own attributes alone.
- q18: 
  - keywords: discriminator | attribute | determines | subclass membership | superclass | example
  - mockAnswer: 
        A discriminator attribute (or subclass discriminator) is an attribute of the superclass whose values determine which subclass an entity belongs to. It is used in attribute-defined specialization.
        
        Purpose:
        - Provides a clear, systematic way to partition entities into subclasses
        - Makes the specialization criteria explicit and understandable
        - Enables automatic classification of entities
        
        Example: In an EMPLOYEE superclass with subclasses HOURLY_EMPLOYEE and SALARIED_EMPLOYEE, the discriminator attribute might be "employment_type".-When-employment_type-=-"hourly", the employee belongs to HOURLY_EMPLOYEE subclass; when employment_type = "salaried", they belong to SALARIED_EMPLOYEE subclass.
        
        The discriminator is shown next to the line connecting the superclass to the specialization circle.
  - minLength: 100
- q19: 
  - keywords: disjoint | total | only one | mutually exclusive | must be
  - mockAnswer: 
        For this library database scenario, I would apply:
        
        1. Disjoint constraint (d): A book can only be ONE of these types (hardcover, paperback, or ebook), not multiple types simultaneously. The physical nature of a book makes these categories mutually exclusive.
        
        2. Total specialization: Every book in the database must be one of these three types. There are no books that don't fall into one of these categories, so total (mandatory) participation is required.
        
        Why these constraints:
        - Disjoint is appropriate because a single book cannot be both hardcover AND paperback at the same time - these are mutually exclusive physical formats
        - Total specialization ensures complete coverage - every book must have a format type
        - The EER diagram would show BOOK connected via a double line to a circle marked "d", with lines to HARDCOVER, PAPERBACK, and EBOOK subclasses
  - minLength: 100
- q20: 
  - correct: b
  - explanation: Total specialization is shown by a double line from the superclass to the specialization circle. This indicates that every entity in the superclass must belong to at least one subclass. A single line indicates partial specialization.
- q21: 
  - keywords: 
    0. weak entity
    1. total participation
    2. existence-dependent
    3. cannot exist
    4. identifying relationship
    5. owner
  - mockAnswer: 
        Participation constraints specify whether the existence of an entity depends on its being related to another entity via the relationship.
        
        For weak entities:
        - A weak entity MUST have total participation in its identifying relationship with its owner entity
        - This is because weak entities are existence-dependent - they cannot exist without being related to an owner entity
        - The identifying relationship is the relationship that connects the weak entity to its owner
        
        Why total participation is mandatory:
        1. Weak entities don't have their own complete primary key
        2. Their existence is entirely dependent on the owner entity
        3. Without the relationship to an owner, a weak entity cannot be identified or exist
        4. Total participation ensures every weak entity instance is always connected to an owner
        
        Example: DEPENDENT (weak entity) must have total participation in the relationship with EMPLOYEE (owner). A dependent cannot exist in the database without being associated with an employee.
  - minLength: 120
- q22: 
  - keywords: copy | weak entity | total participation | loan | borrower | identifying relationship
  - mockAnswer: 
        Three main errors:
        
        1. ERROR: COPY has its own primary key (copy_number)
        CORRECT: COPY should be a weak entity with copy_number as a partial key. The full key should be (ISBN, copy_number) where ISBN comes from BOOK. A copy cannot be uniquely identified without knowing which book it is a copy of.
        
        2. ERROR: COPY does not have total participation with BOOK
        CORRECT: COPY must have total participation in its identifying relationship with BOOK because it is existence-dependent. A copy cannot exist without being a copy of a specific book.
        
        3. ERROR: BORROWER has partial participation in LOAN relationship
        CORRECT: If the requirement states "a loan cannot exist without a borrower,"-then-LOAN-is-a-weak-entity-that-should-have-total-participation-with-BORROWER,-not-the-other-way-around.-Alternatively,-if-LOAN-is-not-weak,-both-BORROWER-and-COPY-should-have-partial-participation-since-not-all-borrowers/copies-are-currently-in-loans.
        
        Additional-possible-error:-LIBRARY-should-not-be-a-subclass-of-BUILDING-they-are-separate-concepts-with-a-"located-in" relationship.
  - minLength: 150
- q23: 
  - correct: b
  - explanation: Derived-attributes-are-shown-using-a-dashed-line-oval-in-ER/EER-diagrams.-Derived-attributes-are-those-whose-values-can-be-calculated-from-other-attributes-(e.g.,-age-can-be-derived-from-date_of_birth).
- q24: 
  - keywords: two hierarchies | overlapping | independent | type | ownership
  - mockAnswer: 
        This-scenario-requires-TWO-INDEPENDENT-specialization-hierarchies:
        
        1.-First-hierarchy-Vehicle-Type:
        -VEHICLE-(superclass)
        -Subclasses:-CAR,-TRUCK
        -Use:-Disjoint-(d)-and-Total-specialization
        -Reason:-A-vehicle-is-either-a-car-OR-a-truck,-and-every-vehicle-must-be-one-of-these-types
        
        2.-Second-hierarchy-Ownership-Status:
        -VEHICLE-(superclass-same-entity)
        -Subclasses:-COMPANY_OWNED,-LEASED
        -Use:-Disjoint-(d)-and-Total-specialization
        -Reason:-A-vehicle-is-either-company-owned-OR-leased,-and-every-vehicle-has-an-ownership-status
        
        Why-this-design:
        -The-two-specializations-are-independent-and-orthogonal-they-classify-vehicles-based-on-different-criteria
        -Type-(car/truck)-is-independent-of-ownership-(owned/leased)
        -A-vehicle-can-be-"car + company-owned" or "truck + leased" etc.
        - This creates a cross-classification where each vehicle has one value from each hierarchy
        - Both use disjoint constraints because the options within each hierarchy are mutually exclusive
        - Both use total participation because every vehicle must be classified in both dimensions
  - minLength: 150
- q25: 
  - keywords: specialization | generalization | top-down | bottom-up | disjoint | overlapping | total | partial | weak | strong
  - mockAnswer: 
        SPECIALIZATION vs. GENERALIZATION:
        - Specialization: Top-down process defining subclasses from a superclass
         Example: EMPLOYEE → SECRETARY, ENGINEER, MANAGER
        - Generalization: Bottom-up process combining entity types into a superclass
         Example: CAR, TRUCK, MOTORCYCLE → VEHICLE
        - Both result in the same IS-A hierarchy, just different design approaches
        
        DISJOINT vs. OVERLAPPING:
        - Disjoint (d): Entity can belong to AT MOST ONE subclass (mutually exclusive)
         Example: VEHICLE → CAR, TRUCK (a vehicle cannot be both)
        - Overlapping (o): Entity can belong to MULTIPLE subclasses simultaneously
         Example: PERSON → STUDENT, EMPLOYEE (a person can be both)
        
        TOTAL vs. PARTIAL:
        - Total (double line): Every superclass entity MUST belong to at least one subclass
         Example: ACCOUNT must be either SAVINGS or CHECKING
        - Partial (single line): Superclass entities may not belong to any subclass
         Example: EMPLOYEE may or may not be a MANAGER
        
        STRONG vs. WEAK ENTITIES:
        - Strong: Has its own primary key, exists independently
         Example: EMPLOYEE (SSN is primary key)
        - Weak: No complete primary key, existence-dependent on owner entity, has partial key
         Example: DEPENDENT (depends on EMPLOYEE, partial key is dependent_name)
  - minLength: 200
