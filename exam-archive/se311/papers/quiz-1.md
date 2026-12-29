# SE311 Quiz 1 - Requirements Engineering

Course: SE311  
Source: docs/academics/software-engineering/se311/exams/quiz-1.html

## Paper

### SE311 Quiz 1

Software Requirements Engineering

Chapters 1, 2, 3: Fundamentals, Inception, and Elicitation

Part 1: True or False (3 points each)

 1. Functional requirements are more difficult to capture than non-functional requirements.

 ( )
True

 (x)
False

  [answer: false]

 2. Requirements engineering is not an iterative process.

 ( )
True

 (x)
False

  [answer: false]

 3. A stakeholder is defined as anyone who will purchase the completed software system under development.

 ( )
True

 (x)
False

  [answer: false]

 4. Errors introduced during requirements activities account for 40 to 50 percent of all defects found in software products.

 (x)
True

 ( )
False

  [answer: true]

 Part 2: Multiple Choice (4 points each)

 5. Which of the following is an example of a domain requirement?

 ( )
a) The system shall respond to user requests within 2 seconds

 ( )
b) The user shall be able to print reports

 (x)
c) A patient's designated physician is the only entity allowed to retrieve a patient's medical reports

 ( )
d) The system shall be developed using Java

  [answer: c]

 6. Which of the following is a functional requirement?

 (x)
a) If the passenger's profile does not indicate a seating preference, the reservation system shall assign a seat

 ( )
b) The system shall be available 98% of the time

 ( )
c) The system shall be compatible with iOS

 ( )
d) The flight search results should load within 5 seconds

  [answer: a]

 7. What is the primary goal of requirements inception?

 ( )
a) To develop detailed use cases

 ( )
b) To write the complete SRS document

 ( )
c) To validate all requirements

 (x)
d) To establish a shared understanding of the product's context, problem, solution, boundaries, and benefits

  [answer: d]

 8. Which document is the primary output of requirements inception?

 ( )
a) Software Requirements Specification (SRS)

 (x)
b) Vision and Scope Document

 ( )
c) Use Case Diagram

 ( )
d) Context Diagram

  [answer: b]

 9. Which elicitation technique is most suitable for exploring users' attitudes, impressions, preferences, and needs for commercial products?

 ( )
a) Interviews

 ( )
b) Document Analysis

 (x)
c) Focus Groups

 ( )
d) Observation

  [answer: c]

 10. What does a context diagram NOT show?

 ( )
a) External entities that interface with the system

 (x)
b) Internal objects and processes of the system

 ( )
c) Data flows between the system and external entities

 ( )
d) The boundary between the system and everything else

  [answer: b]

Part 3: Short Answer (10 points each)

 11. When do you know you're done with the elicitation process? Provide at least TWO points.

____

 12. List and briefly explain THREE types of requirements. Provide an example for each.

____

 13. What are the main components that should be included in a Vision and Scope document? List at least FOUR components.

____

 ____ 0/0

## Answer key

- q1: false
- q2: false
- q3: false
- q4: true
- q5: c
- q6: a
- q7: d
- q8: b
- q9: c
- q10: b

- q1: 
  - correct: Correct! Non-functional requirements are MORE difficult to capture than functional requirements. Non-functional requirements deal with quality attributes, constraints, and external interfaces which are often harder to specify precisely and measure.
  - incorrect: Incorrect. Non-functional requirements are MORE difficult to capture than functional requirements. Non-functional requirements include quality attributes (performance, security, usability) and constraints that are often vague and harder to specify and measure compared to functional requirements.
- q2: 
  - correct: Correct! Requirements engineering IS an iterative process. The slides emphasize that 'iteration is key to requirements development success' and that requirements development involves doing elicitation, analysis, specification, and verification iteratively.
  - incorrect: Incorrect. Requirements engineering IS an iterative process. You continuously cycle through elicitation, analysis, specification, and validation activities. The materials emphasize that 'iteration is key to requirements development success.'
- q3: 
  - correct: Correct! This definition is FALSE. A stakeholder is broader than just purchasers. According to the materials, stakeholders include anyone involved in the project, affected by its outcome, or able to influence its outcome - including users, clients, domain experts, developers, project managers, and others.
  - incorrect: Incorrect. This definition is too narrow and FALSE. A stakeholder is not just someone who purchases the software. Stakeholders include people or groups involved in the project, affected by its outcome, or able to influence its outcome - such as users, sponsors, developers, domain experts, and many others.
- q4: 
  - correct: Correct! This is TRUE according to the fundamentals slides. Errors introduced during requirements activities account for 40-50% of all defects, and requirements errors take 82% of the effort to fix compared to only 1% for code errors.
  - incorrect: Incorrect. This statement is TRUE. The materials clearly state that errors introduced during requirements activities account for 40-50% of all defects found in software products, making requirements quality critical to project success.
- q5: 
  - correct: Correct! Domain requirements are derived from the application domain and describe system characteristics that reflect the domain. The example about a patient's physician being the only one to retrieve medical reports is a domain-specific security requirement from the healthcare domain.
  - incorrect: Incorrect. The correct answer is (c). Domain requirements are derived from the application domain and reflect domain-specific characteristics. The example about physician access to patient records is a healthcare domain requirement. Option (a) is a performance requirement, (b) is a functional requirement, and (d) is a constraint.
- q6: 
  - correct: Correct! Functional requirements specify the behaviors the product will exhibit under specific conditions. The requirement about seat assignment describes what the system should do (assign a seat) under a specific condition (no seating preference indicated).
  - incorrect: Incorrect. The correct answer is (a). Functional requirements describe what the system should do - the behaviors it exhibits. The seat assignment example is functional because it specifies system behavior. Options (b), (c), and (d) are all non-functional requirements (availability, compatibility, and performance).
- q7: 
  - correct: Correct! Requirements inception aims to establish a shared understanding of the product's context, including the underlying problem, proposed solution, boundaries, and benefits. The result is documented in a Vision and Scope document.
  - incorrect: Incorrect. The correct answer is (d). Requirements inception is about establishing shared understanding of the product's context - the problem, solution, boundaries, and benefits. It's the first step before detailed elicitation and specification work begins.
- q8: 
  - correct: Correct! The Vision and Scope Document is the primary output of requirements inception. It contains business requirements, scope and limitations, and business context including stakeholder profiles and project priorities.
  - incorrect: Incorrect. The correct answer is (b). The Vision and Scope Document is produced during requirements inception. The SRS comes later and contains detailed functional and non-functional requirements. Use cases and context diagrams are tools used during analysis and specification.
- q9: 
  - correct: Correct! Focus groups are specifically valuable for exploring users' attitudes, impressions, preferences, and needs, making them particularly useful for developing commercial products where understanding user perspectives is crucial.
  - incorrect: Incorrect. The correct answer is (c). Focus groups bring together representative users to generate input and ideas about functional and quality requirements. They're particularly valuable for commercial products to understand attitudes and preferences. Interviews are one-on-one, document analysis reviews existing materials, and observation watches users work.
- q10: 
  - correct: Correct! Context diagrams show the boundary between the system and external entities, but they provide NO visibility into the system's internal objects, processes, or data. They only show what's outside the system and how it connects.
  - incorrect: Incorrect. The correct answer is (b). Context diagrams specifically do NOT show internal system details - they only illustrate the boundary between the system and everything else in the universe, showing external entities and data flows but no internal structure.

- w1: 
  - keywords: 
    0. users | think | use case
    1. repeat | covered | previous
    2. out of scope | scope
    3. low priority | priority
    4. new scenarios | functional requirements | derived
    5. few questions | developers | testers
  - fullAnswer: You know you're done with elicitation when: (1) Users can't think of anymore use cases, (2) Users propose new scenarios that don't lead to any new functional requirements, (3) Users repeat issues already covered, (4) Suggested new features are all out of scope, (5) Proposed new requirements are all low priority, (6) Developers and testers reviewing requirements have few questions.
- w2: 
  - keywords: 
    0. business | why | objective
    1. user | goal | task | value
    2. functional | behavior | specific condition
    3. system | component | subsystem
    4. non-functional | quality | performance | constraint
  - fullAnswer: Types of requirements include: (1) Business Requirements - describe why the system is being implemented (e.g., 'Airline wants to reduce airport counter staff costs by 25%'),-(2)-User-Requirements-describe-goals/tasks-users-must-perform-(e.g.,-'User needs to check-in for flight using website'), (3) Functional Requirements - specify system behaviors under specific conditions (e.g., 'System shall assign a seat if no preference indicated'), (4) System Requirements - describe requirements for products with multiple components (e.g., 'Kiosks need barcode reader'), (5) Non-functional Requirements - describe how well the system performs (e.g., 'Website available 98% of time').
- w3: 
  - keywords: 
    0. business requirements | vision | objectives
    1. scope | limitation
    2. business context | stakeholder | priorities
    3. assumptions | dependencies
    4. risks
    5. features
  - fullAnswer: A Vision and Scope document should include: (1) Business requirements (business objectives, success metrics, business opportunities, vision statement), (2) Scope and limitations (scope of initial release, scope of subsequent releases, major features, limitations and exclusions), (3) Business context (stakeholder profiles, project priorities, deployment considerations), (4) Assumptions and dependencies, (5) Major risks involved with developing or not developing the project.
