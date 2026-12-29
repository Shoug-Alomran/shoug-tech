# SE322 · Chapter 1 Quiz — Introduction to Software Design and Architecture

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/01-introduction-to-software-design-and-architecture-quiz/introduction-to-software-design-and-architecture-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Introduction to Software Design and Architecture

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 33 questions27 MCQ + 6 short answer39 points50 minutes

### Multiple Choice — Concept Application

Q1
IEEE defines software engineering as an approach that is systematic, disciplined, and quantifiable. What does “quantifiable” add to that definition?

( )  A. Developer output is tracked by counting lines of code

( )  B. Every phase must follow a fixed waterfall lifecycle

( )  C. Costs are fixed in advance through fixed-price contracts with the client

( )  D. Results are measured against stated targets, not judged by taste

Q2
A payment system stores money as a floating-point number. Why is it far cheaper to catch this in design review than after launch?

( )  A. Column types cannot be changed at all once a database is running in production

( )  B. Floating-point rounding only shows up during design review

( )  C. Late, it becomes a data migration and repair instead of a type choice

( )  D. Payment regulators audit designs but never running systems

Q3
A team frames a problem as: current portal deploys in 40 minutes; target is under 5; same Oracle database, no new servers. Which problem-solving element is “no new servers this year”?

( )  A. The initial state

( )  B. A candidate solution

( )  C. A constraint

( )  D. The goal state

Q4
Which decision is architectural rather than detailed design?

( )  A. Using a HashMap keyed by SKU for the cart's line items

( )  B. Splitting the system into catalog, cart, and payment services

( )  C. Renaming a private helper method inside the payment module

( )  D. Adding a Strategy class for each discount rule in the cart

Q5
Which quick test best separates an architectural decision from a detailed-design one?

( )  A. Whether a senior engineer or the team lead made it

( )  B. Whether it is costly to reverse and affects many teams

( )  C. Whether it appears on a UML class or package diagram

( )  D. Whether it touches the database or the network layer

Q6
In architecture, which of these is an “externally visible property” of an element?

( )  A. The names of its private fields

( )  B. The performance other elements can rely on

( )  C. The data structures inside its methods

( )  D. The sorting algorithm it uses internally

Q7
What do architecture and detailed design have in common?

( )  A. Both are expressed using only UML class diagrams

( )  B. Both are completed before requirements are gathered

( )  C. Both are owned, reviewed, and approved by the operations team before release

( )  D. Both use abstraction and decomposition to manage complexity

Q8
Which stakeholder is most likely to put deployability and observability first?

( )  A. Operators

( )  B. Marketing staff

( )  C. Maintainers of the test suite

( )  D. End users

Q9
The operations team is shown a diagram of two web nodes behind a load balancer with a replicated database. That diagram is a…

( )  A. View

( )  B. Architectural driver

( )  C. Constraint

( )  D. Viewpoint

Q10
In a hospital system, the physician wants one-click chart access while compliance wants re-authentication every five minutes. What is the architect's job here?

( )  A. Side with the most senior stakeholder and document the decision in the requirements

( )  B. Remove both requirements until the stakeholders agree

( )  C. Leave the conflict for developers to settle while coding

( )  D. Make the trade-off explicit, e.g. short tokens plus a logged emergency path

Q11
Why is identifying stakeholders treated as an architectural activity rather than a formality?

( )  A. It lets the team skip writing quality attribute scenarios

( )  B. Missed concerns return late as requirements the structure can't meet

( )  C. Stakeholders must approve each module before it is coded

( )  D. Every diagram must list its stakeholders to be considered valid

Q12
“Checkout must complete in under 2 seconds at 10,000 concurrent users.” Why is this an architectural driver while “the user can apply a coupon” usually is not?

( )  A. Functional requirements are never architectural drivers

( )  B. It concerns the user interface, which is always architectural

( )  C. It was the first requirement written in the document

( )  D. It forces structure: caching, replicas, async processing

Q13
A university mandates its existing Oracle database and national data-residency rules. In driver terms these are…

( )  A. Quality attribute scenarios

( )  B. Business goals

( )  C. Design patterns

( )  D. Constraints

Q14
According to the chapter, when is a driver worth recording?

( )  A. Whenever it is listed in the project charter

( )  B. When you can name the structure it forces or rules out

( )  C. When several stakeholders mention it in interviews

( )  D. When it is a functional rather than a quality requirement

Q15
Which requirement is most likely to be architecturally significant?

( )  A. The help page must list support office hours and email

( )  B. Customer data must stay behind a separate security boundary

( )  C. Users can sort the course table by date, name, or instructor

( )  D. The monthly report must show the title in bold at the top

Q16
In Attribute-Driven Design, what happens right after choosing the element to decompose?

( )  A. Write the user manual for it

( )  B. Freeze all remaining requirements

( )  C. Pick the driving requirement for it

( )  D. Deploy the element to production

Q17
Tax rules change every fiscal year while the invoice layout is stable. What design move does the chapter recommend?

( )  A. Put tax calculation in its own module with a versioned rule table

( )  B. Merge tax and layout into one class so the two always change together in one release

( )  C. Duplicate the tax logic in each invoice template

( )  D. Hard-code the current year's rates for speed

Q18
Before committing to a message broker, a team runs a two-day spike pushing 50,000 events through it. This is an example of…

( )  A. Early validation with a prototype

( )  B. Premature optimization of the messaging layer

( )  C. Reverse engineering

( )  D. Technical debt

Q19
Why is design described as iterative rather than a single top-down pass?

( )  A. Iteration is required by the IEEE definition

( )  B. Each iteration must use a new technology

( )  C. Top-down designs cannot be documented

( )  D. Analysis and prototypes reveal new drivers

Q20
A six-person admin tool is given a plugin framework, a rules engine, and a message bus that are never used. This is mainly…

( )  A. High cohesion

( )  B. Accidental complexity

( )  C. Information hiding

( )  D. Essential complexity

Q21
Which statement about “simplicity” matches the chapter?

( )  A. Shipping the product with fewer features overall so there is less code to maintain

( )  B. Avoiding design patterns and abstractions entirely

( )  C. Using as few classes and files as possible

( )  D. Fewer things to hold in mind to change one behavior safely

Q22
A layered monolith suits a 3-person startup but not a 200-engineer platform needing independent deploys. What principle does this show?

( )  A. Architecture matters only once a company is large

( )  B. Monoliths are always the wrong choice for any team

( )  C. Microservices are always the better choice for small teams that need to ship quickly

( )  D. No architecture is universally best; fit depends on context

Q23
How should design quality be demonstrated?

( )  A. By the age of the chosen technologies

( )  B. By the number of diagrams produced

( )  C. Against stakeholder scenarios

( )  D. By aesthetic preference of the architect

Q24
Encrypting every field in a medical database breaks indexed search and adds latency. What does this illustrate?

( )  A. Security measures never affect performance if they are designed well

( )  B. Quality goals often conflict and need trade-offs

( )  C. Sensitive fields should never be encrypted

( )  D. Search speed is not a quality attribute

Q25
Three teams each own one layer of a monolith, so every feature needs three coordinated releases. Which idea explains this?

( )  A. The open–closed principle

( )  B. Liskov substitution

( )  C. Moore's law

( )  D. Conway's law

Q26
An architect lacks the data to choose between two databases. Which response does the chapter treat as legitimate?

( )  A. Picking whichever vendor is cheapest today

( )  B. Choosing both and deciding in production

( )  C. Deferring the decision until evidence exists

( )  D. Letting each team choose independently

Q27
How does the chapter treat ethical and professional practices in design?

( )  A. As design constraints, not optional extras

( )  B. As optional work that can be skipped when the deadline is tight

( )  C. As relevant only to AI systems

( )  D. As a concern only for legal teams

### Short Answer — Explain and Connect

Q28
Explain why fixing a defect costs more the later it is found. Give one example.

____

Q29
Distinguish an architectural decision from a detailed-design decision and give one example of each.

____

Q30
What is the difference between a viewpoint and a view?

____

Q31
What makes a requirement an architectural driver? Give an example.

____

Q32
Distinguish essential from accidental complexity.

____

Q33
Explain Conway's law and what it means for architects.

____

## Questions with answers (33)

Answer numbers count from 0, matching the numbered options.

### 1

- q: IEEE defines software engineering as an approach that is systematic, disciplined, and quantifiable. What does “quantifiable” add to that definition?
- options: 
  0. Developer output is tracked by counting lines of code
  1. Every phase must follow a fixed waterfall lifecycle
  2. Costs are fixed in advance through fixed-price contracts with the client
  3. Results are measured against stated targets, not judged by taste
- correct: 3
- why: Quantifiable means outcomes are checked against measurable targets. Systematic means the work is repeatable and reviewable.
- CORRECT ANSWER: Results are measured against stated targets, not judged by taste

### 2

- q: A payment system stores money as a floating-point number. Why is it far cheaper to catch this in design review than after launch?
- options: 
  0. Column types cannot be changed at all once a database is running in production
  1. Floating-point rounding only shows up during design review
  2. Late, it becomes a data migration and repair instead of a type choice
  3. Payment regulators audit designs but never running systems
- correct: 2
- why: Cost of change grows roughly an order of magnitude per phase; the same defect costs a type choice early and a data-repair project late.
- CORRECT ANSWER: Late, it becomes a data migration and repair instead of a type choice

### 3

- q: A team frames a problem as: current portal deploys in 40 minutes; target is under 5; same Oracle database, no new servers. Which problem-solving element is “no new servers this year”?
- options: The initial state | A candidate solution | A constraint | The goal state
- correct: 2
- why: Constraints limit which candidate solutions are acceptable; the 40-minute deploy is the initial state and the 5-minute deploy is the goal state.
- CORRECT ANSWER: A constraint

### 4

- q: Which decision is architectural rather than detailed design?
- options: 
  0. Using a HashMap keyed by SKU for the cart's line items
  1. Splitting the system into catalog, cart, and payment services
  2. Renaming a private helper method inside the payment module
  3. Adding a Strategy class for each discount rule in the cart
- correct: 1
- why: The service split fixes deployment boundaries, failure modes, and team ownership for years. The others are local and cheaply reversed.
- CORRECT ANSWER: Splitting the system into catalog, cart, and payment services

### 5

- q: Which quick test best separates an architectural decision from a detailed-design one?
- options: 
  0. Whether a senior engineer or the team lead made it
  1. Whether it is costly to reverse and affects many teams
  2. Whether it appears on a UML class or package diagram
  3. Whether it touches the database or the network layer
- correct: 1
- why: Architectural decisions are high-impact and costly to undo; detailed-design decisions are local and cheap to replace.
- CORRECT ANSWER: Whether it is costly to reverse and affects many teams

### 6

- q: In architecture, which of these is an “externally visible property” of an element?
- options: 
  0. The names of its private fields
  1. The performance other elements can rely on
  2. The data structures inside its methods
  3. The sorting algorithm it uses internally
- correct: 1
- why: Externally visible properties are what other elements can depend on: provided services, performance, resource use. Internal implementation is hidden.
- CORRECT ANSWER: The performance other elements can rely on

### 7

- q: What do architecture and detailed design have in common?
- options: 
  0. Both are expressed using only UML class diagrams
  1. Both are completed before requirements are gathered
  2. Both are owned, reviewed, and approved by the operations team before release
  3. Both use abstraction and decomposition to manage complexity
- correct: 3
- why: The two work at different scales but use the same complexity-management principles.
- CORRECT ANSWER: Both use abstraction and decomposition to manage complexity

### 8

- q: Which stakeholder is most likely to put deployability and observability first?
- options: Operators | Marketing staff | Maintainers of the test suite | End users
- correct: 0
- why: Users emphasize usability and reliability, developers modifiability, and operators deployability and observability.
- CORRECT ANSWER: Operators

### 9

- q: The operations team is shown a diagram of two web nodes behind a load balancer with a replicated database. That diagram is a…
- options: View | Architectural driver | Constraint | Viewpoint
- correct: 0
- why: A viewpoint is the set of conventions and concerns ("show nodes and networks for operations"); the view is the actual representation that results.
- CORRECT ANSWER: View

### 10

- q: In a hospital system, the physician wants one-click chart access while compliance wants re-authentication every five minutes. What is the architect's job here?
- options: 
  0. Side with the most senior stakeholder and document the decision in the requirements
  1. Remove both requirements until the stakeholders agree
  2. Leave the conflict for developers to settle while coding
  3. Make the trade-off explicit, e.g. short tokens plus a logged emergency path
- correct: 3
- why: Conflicting concerns are normal; trade-offs must be explicit and justified, not left to chance.
- CORRECT ANSWER: Make the trade-off explicit, e.g. short tokens plus a logged emergency path

### 11

- q: Why is identifying stakeholders treated as an architectural activity rather than a formality?
- options: 
  0. It lets the team skip writing quality attribute scenarios
  1. Missed concerns return late as requirements the structure can't meet
  2. Stakeholders must approve each module before it is coded
  3. Every diagram must list its stakeholders to be considered valid
- correct: 1
- why: Missing a stakeholder means missing their concerns, and those return late when changing the structure is costly.
- CORRECT ANSWER: Missed concerns return late as requirements the structure can't meet

### 12

- q: “Checkout must complete in under 2 seconds at 10,000 concurrent users.” Why is this an architectural driver while “the user can apply a coupon” usually is not?
- options: 
  0. Functional requirements are never architectural drivers
  1. It concerns the user interface, which is always architectural
  2. It was the first requirement written in the document
  3. It forces structure: caching, replicas, async processing
- correct: 3
- why: Drivers are the few requirements with major architectural influence. Most functional requirements do not change the structure.
- CORRECT ANSWER: It forces structure: caching, replicas, async processing

### 13

- q: A university mandates its existing Oracle database and national data-residency rules. In driver terms these are…
- options: Quality attribute scenarios | Business goals | Design patterns | Constraints
- correct: 3
- why: Constraints restrict choice before design starts, for example mandated technology, regulation, budget, or legacy integration.
- CORRECT ANSWER: Constraints

### 14

- q: According to the chapter, when is a driver worth recording?
- options: 
  0. Whenever it is listed in the project charter
  1. When you can name the structure it forces or rules out
  2. When several stakeholders mention it in interviews
  3. When it is a functional rather than a quality requirement
- correct: 1
- why: A driver that changes nothing about the structure is not architecturally significant.
- CORRECT ANSWER: When you can name the structure it forces or rules out

### 15

- q: Which requirement is most likely to be architecturally significant?
- options: 
  0. The help page must list support office hours and email
  1. Customer data must stay behind a separate security boundary
  2. Users can sort the course table by date, name, or instructor
  3. The monthly report must show the title in bold at the top
- correct: 1
- why: Architecturally significant functional requirements usually involve scale, distribution, security boundaries, or integration.
- CORRECT ANSWER: Customer data must stay behind a separate security boundary

### 16

- q: In Attribute-Driven Design, what happens right after choosing the element to decompose?
- options: 
  0. Write the user manual for it
  1. Freeze all remaining requirements
  2. Pick the driving requirement for it
  3. Deploy the element to production
- correct: 2
- why: ADD iterates: choose an element, pick its driver, select tactics and patterns, allocate responsibilities and interfaces, then verify.
- CORRECT ANSWER: Pick the driving requirement for it

### 17

- q: Tax rules change every fiscal year while the invoice layout is stable. What design move does the chapter recommend?
- options: 
  0. Put tax calculation in its own module with a versioned rule table
  1. Merge tax and layout into one class so the two always change together in one release
  2. Duplicate the tax logic in each invoice template
  3. Hard-code the current year's rates for speed
- correct: 0
- why: Decompose around change boundaries so the volatile part changes in one place.
- CORRECT ANSWER: Put tax calculation in its own module with a versioned rule table

### 18

- q: Before committing to a message broker, a team runs a two-day spike pushing 50,000 events through it. This is an example of…
- options: 
  0. Early validation with a prototype
  1. Premature optimization of the messaging layer
  2. Reverse engineering
  3. Technical debt
- correct: 0
- why: Scenarios, prototypes, reviews, and risk analysis validate a design early; measured evidence beats vendor claims.
- CORRECT ANSWER: Early validation with a prototype

### 19

- q: Why is design described as iterative rather than a single top-down pass?
- options: 
  0. Iteration is required by the IEEE definition
  1. Each iteration must use a new technology
  2. Top-down designs cannot be documented
  3. Analysis and prototypes reveal new drivers
- correct: 3
- why: A single pass rarely survives the first prototype, because new knowledge changes the drivers.
- CORRECT ANSWER: Analysis and prototypes reveal new drivers

### 20

- q: A six-person admin tool is given a plugin framework, a rules engine, and a message bus that are never used. This is mainly…
- options: High cohesion | Accidental complexity | Information hiding | Essential complexity
- correct: 1
- why: Essential complexity comes from the problem; accidental complexity comes from our chosen solution and can be designed away.
- CORRECT ANSWER: Accidental complexity

### 21

- q: Which statement about “simplicity” matches the chapter?
- options: 
  0. Shipping the product with fewer features overall so there is less code to maintain
  1. Avoiding design patterns and abstractions entirely
  2. Using as few classes and files as possible
  3. Fewer things to hold in mind to change one behavior safely
- correct: 3
- why: Simplicity is about the mental load of safe change, not about feature count.
- CORRECT ANSWER: Fewer things to hold in mind to change one behavior safely

### 22

- q: A layered monolith suits a 3-person startup but not a 200-engineer platform needing independent deploys. What principle does this show?
- options: 
  0. Architecture matters only once a company is large
  1. Monoliths are always the wrong choice for any team
  2. Microservices are always the better choice for small teams that need to ship quickly
  3. No architecture is universally best; fit depends on context
- correct: 3
- why: Design quality is judged against stakeholder scenarios and context, not by a universal ranking.
- CORRECT ANSWER: No architecture is universally best; fit depends on context

### 23

- q: How should design quality be demonstrated?
- options: 
  0. By the age of the chosen technologies
  1. By the number of diagrams produced
  2. Against stakeholder scenarios
  3. By aesthetic preference of the architect
- correct: 2
- why: Good design is shown by meeting stakeholder scenarios, not by looks alone.
- CORRECT ANSWER: Against stakeholder scenarios

### 24

- q: Encrypting every field in a medical database breaks indexed search and adds latency. What does this illustrate?
- options: 
  0. Security measures never affect performance if they are designed well
  1. Quality goals often conflict and need trade-offs
  2. Sensitive fields should never be encrypted
  3. Search speed is not a quality attribute
- correct: 1
- why: Confidentiality and performance pull in opposite directions; the team chooses what to encrypt and records the remaining risk.
- CORRECT ANSWER: Quality goals often conflict and need trade-offs

### 25

- q: Three teams each own one layer of a monolith, so every feature needs three coordinated releases. Which idea explains this?
- options: The open–closed principle | Liskov substitution | Moore's law | Conway's law
- correct: 3
- why: System structure mirrors team structure, so organizational boundaries should be designed alongside technical ones.
- CORRECT ANSWER: Conway's law

### 26

- q: An architect lacks the data to choose between two databases. Which response does the chapter treat as legitimate?
- options: 
  0. Picking whichever vendor is cheapest today
  1. Choosing both and deciding in production
  2. Deferring the decision until evidence exists
  3. Letting each team choose independently
- correct: 2
- why: Architects work with incomplete information; deliberately deferring a decision until evidence arrives is a valid design move.
- CORRECT ANSWER: Deferring the decision until evidence exists

### 27

- q: How does the chapter treat ethical and professional practices in design?
- options: 
  0. As design constraints, not optional extras
  1. As optional work that can be skipped when the deadline is tight
  2. As relevant only to AI systems
  3. As a concern only for legal teams
- correct: 0
- why: Professional obligations constrain design just like budget or regulation.
- CORRECT ANSWER: As design constraints, not optional extras

### 28

- q: Explain why fixing a defect costs more the later it is found. Give one example.
- keywords: order of magnitude | phase | migration | design review | production
- answer: Cost of change grows roughly an order of magnitude per phase. A money-as-float bug is a one-line type decision in design review but a schema migration, data repair, and bank reconciliation after launch.

### 29

- q: Distinguish an architectural decision from a detailed-design decision and give one example of each.
- keywords: expensive to reverse | many teams | local | service | class
- answer: Architectural decisions are expensive to reverse and affect many teams or qualities (splitting into catalog, cart, and payment services). Detailed-design decisions are local and cheap to change (a HashMap for cart items).

### 30

- q: What is the difference between a viewpoint and a view?
- keywords: conventions | concerns | representation | stakeholders | diagram
- answer: A viewpoint defines the conventions, stakeholders, and concerns to address; a view is the actual representation produced by following it, such as the deployment diagram of a specific system.

### 31

- q: What makes a requirement an architectural driver? Give an example.
- keywords: structure | quality | constraint | concurrent | significant
- answer: A driver is one of the few requirements with major architectural influence: you can name the structure it forces. "Checkout under 2 s at 10,000 concurrent users" forces caching and replicas.

### 32

- q: Distinguish essential from accidental complexity.
- keywords: problem | solution | design away | essential | accidental
- answer: Essential complexity comes from the problem itself; accidental complexity comes from the solution we chose, such as unused frameworks, and can be designed away.

### 33

- q: Explain Conway's law and what it means for architects.
- keywords: team | organization | structure | communication | boundaries
- answer: System structure mirrors the communication structure of the teams that build it, so organizational boundaries should be designed together with technical boundaries.
