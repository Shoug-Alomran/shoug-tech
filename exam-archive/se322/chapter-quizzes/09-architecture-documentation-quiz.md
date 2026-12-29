# SE322 · Chapter 9 Quiz — Architecture Documentation

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/09-architecture-documentation-quiz/architecture-documentation-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Architecture Documentation

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 27 questions22 MCQ + 5 short answer32 points40 minutes

### Multiple Choice — Concept Application

Q1
Why is one 90-page document for both new developers and operations a poor choice?

( )  A. Developers only need the source code to work

( )  B. Long documents cannot be kept in version control alongside the source code

( )  C. Operations teams do not read design documents

( )  D. Each audience needs different content, so neither is served

Q2
The retry policy is written once in a cross-cutting section and referenced from each view. What principle does this apply?

( )  A. Recording the rationale for decisions

( )  B. A single source of truth, no repetition

( )  C. Adding a variability guide per view

( )  D. Giving each view a primary presentation

Q3
When is documentation ready to be declared done?

( )  A. When every UML diagram type is included

( )  B. When it reaches the target page count

( )  C. Once its intended readers find it fit to use

( )  D. When the lead architect has signed it

Q4
Which set lists the parts of a view document?

( )  A. Risks, owners, dates, priorities, and status

( )  B. Presentation, catalog, context, variability, rationale

( )  C. Classes, methods, fields, code comments, and the unit tests for each

( )  D. Title, author, date, reviewers, and signature

Q5
“NotificationService provides send(Notification), requires TemplateStore, may not be called synchronously from checkout.” This belongs in the…

( )  A. Glossary

( )  B. Documentation roadmap

( )  C. Primary presentation

( )  D. Element catalog

Q6
“Identity provider is a build-time choice among LDAP, Azure AD, or Okta.” This belongs in the…

( )  A. Variability guide

( )  B. ADR log only

( )  C. Context diagram

( )  D. Element catalog

Q7
What does a view's context section show?

( )  A. Every class in the system in detail

( )  B. The view's boundary and external dependencies

( )  C. The team's schedule, availability, and on-call rotation for the view

( )  D. The history of the project so far

Q8
Which approach separates conceptual, module, execution, and code views?

( )  A. C4

( )  B. Kruchten 4+1

( )  C. Software Cost Reduction

( )  D. Siemens Four-Views

Q9
The C4 model nests which levels?

( )  A. Class, collaboration, component, cloud

( )  B. Context, container, component, and code

( )  C. Concept, control, cache, commit

( )  D. Client, connector, core, controller

Q10
A table maps the billing module to the billing-api container on two nodes. Why does this matter?

( )  A. It keeps module and deployment views consistent

( )  B. It is required only when using RUP

( )  C. It replaces the need for a deployment view

( )  D. It serves as the project glossary

Q11
How should views be chosen?

( )  A. By producing every UML diagram type available

( )  B. From stakeholder concerns, not every possible model

( )  C. By copying the set used in another project

( )  D. By using the modeling tool's default templates

Q12
“All service errors return RFC 7807 problem details and retries use exponential backoff with jitter.” Where does this belong?

( )  A. In a cross-cutting concepts section

( )  B. In the variability guide

( )  C. In one component's element catalog

( )  D. Only in the code comments

Q13
“Student” meant applicant, enrolled learner, and debtor to three offices. Which artifact solves this?

( )  A. A variability guide

( )  B. A deployment view

( )  C. A glossary

( )  D. A sequence diagram

Q14
What is the role of the documentation roadmap?

( )  A. Telling readers where to look for each question

( )  B. Showing the network topology of the system

( )  C. Listing release dates for each version

( )  D. Recording alternatives that were rejected

Q15
Which documentation element preserves decision context and consequences?

( )  A. ADRs

( )  B. The element catalog

( )  C. The primary presentation

( )  D. The acronym list

Q16
An arrow from A to B could mean “calls”, “data flows to”, “depends on”, or “sends a message to”. What fixes this?

( )  A. Using brighter, distinct colors

( )  B. Removing all labels from arrows

( )  C. A key that defines each line style

( )  D. Adding more arrows between boxes

Q17
Instead of one diagram with 60 services, a team ships a 6-box context diagram and six focused container diagrams. What principle is applied?

( )  A. Automated diagrams are always the better choice

( )  B. A diagram should show everything at once

( )  C. One diagram per question, at a readable scope

( )  D. Diagrams should be replaced by prose only

Q18
What is the limit of automatically generated diagrams?

( )  A. They stay fresh but can't capture intent

( )  B. They are always inaccurate and misleading

( )  C. They replace all hand-written rationale

( )  D. They cannot be stored in version control

Q19
Why does documentation outside the definition of done go stale?

( )  A. Reviewers delete old documents each release

( )  B. Version control cannot store documentation

( )  C. Nothing forces it to change when code changes

( )  D. Documentation files expire automatically

Q20
Architecture docs and PlantUML sources live in the repo and are reviewed in the same pull request as the code. This is…

( )  A. A variability guide

( )  B. Reverse engineering

( )  C. A glossary

( )  D. Docs as code

Q21
Which facts should generated artifacts carry?

( )  A. The glossary definitions of domain terms

( )  B. The rationale behind key design decisions

( )  C. The stakeholders' priorities and concerns

( )  D. The fast-changing ones, like dependency graphs

Q22
Which describes useful documentation?

( )  A. Diagrams only, with no written text

( )  B. Concise to maintain, detailed enough to act on

( )  C. As long and exhaustive as possible so nothing is ever missed

( )  D. Written once and then never changed

### Short Answer — Explain and Connect

Q23
List the parts of a view document and what each provides.

____

Q24
Why does every diagram need a key? Give an example.

____

Q25
What is a cross-cutting concept? Give an example.

____

Q26
Explain how to keep architecture documentation living.

____

Q27
Compare 4+1, Siemens Four-Views, and C4.

____

## Questions with answers (27)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Why is one 90-page document for both new developers and operations a poor choice?
- options: 
  0. Developers only need the source code to work
  1. Long documents cannot be kept in version control alongside the source code
  2. Operations teams do not read design documents
  3. Each audience needs different content, so neither is served
- correct: 3
- why: Developers need module views and build steps; operations needs deployment, monitoring, and failure modes.
- CORRECT ANSWER: Each audience needs different content, so neither is served

### 2

- q: The retry policy is written once in a cross-cutting section and referenced from each view. What principle does this apply?
- options: 
  0. Recording the rationale for decisions
  1. A single source of truth, no repetition
  2. Adding a variability guide per view
  3. Giving each view a primary presentation
- correct: 1
- why: A change cannot then leave three views disagreeing.
- CORRECT ANSWER: A single source of truth, no repetition

### 3

- q: When is documentation ready to be declared done?
- options: 
  0. When every UML diagram type is included
  1. When it reaches the target page count
  2. Once its intended readers find it fit to use
  3. When the lead architect has signed it
- correct: 2
- why: Documentation nobody can act on is not documentation.
- CORRECT ANSWER: Once its intended readers find it fit to use

### 4

- q: Which set lists the parts of a view document?
- options: 
  0. Risks, owners, dates, priorities, and status
  1. Presentation, catalog, context, variability, rationale
  2. Classes, methods, fields, code comments, and the unit tests for each
  3. Title, author, date, reviewers, and signature
- correct: 1
- why: Each part answers a different reader question about the view.
- CORRECT ANSWER: Presentation, catalog, context, variability, rationale

### 5

- q: “NotificationService provides send(Notification), requires TemplateStore, may not be called synchronously from checkout.” This belongs in the…
- options: Glossary | Documentation roadmap | Primary presentation | Element catalog
- correct: 3
- why: The catalog defines responsibilities, interfaces, and relationships of each element.
- CORRECT ANSWER: Element catalog

### 6

- q: “Identity provider is a build-time choice among LDAP, Azure AD, or Okta.” This belongs in the…
- options: Variability guide | ADR log only | Context diagram | Element catalog
- correct: 0
- why: Variability guides record permitted options and when they are bound.
- CORRECT ANSWER: Variability guide

### 7

- q: What does a view's context section show?
- options: 
  0. Every class in the system in detail
  1. The view's boundary and external dependencies
  2. The team's schedule, availability, and on-call rotation for the view
  3. The history of the project so far
- correct: 1
- why: Context places the view within its surroundings.
- CORRECT ANSWER: The view's boundary and external dependencies

### 8

- q: Which approach separates conceptual, module, execution, and code views?
- options: C4 | Kruchten 4+1 | Software Cost Reduction | Siemens Four-Views
- correct: 3
- why: 4+1 uses logical, process, development, physical, and scenarios.
- CORRECT ANSWER: Siemens Four-Views

### 9

- q: The C4 model nests which levels?
- options: 
  0. Class, collaboration, component, cloud
  1. Context, container, component, and code
  2. Concept, control, cache, commit
  3. Client, connector, core, controller
- correct: 1
- why: C4 is a widely used modern variant, often a fast fit for microservices teams.
- CORRECT ANSWER: Context, container, component, and code

### 10

- q: A table maps the billing module to the billing-api container on two nodes. Why does this matter?
- options: 
  0. It keeps module and deployment views consistent
  1. It is required only when using RUP
  2. It replaces the need for a deployment view
  3. It serves as the project glossary
- correct: 0
- why: Consistency and mappings prevent contradictory documentation.
- CORRECT ANSWER: It keeps module and deployment views consistent

### 11

- q: How should views be chosen?
- options: 
  0. By producing every UML diagram type available
  1. From stakeholder concerns, not every possible model
  2. By copying the set used in another project
  3. By using the modeling tool's default templates
- correct: 1
- why: Each selected view should answer a real stakeholder question.
- CORRECT ANSWER: From stakeholder concerns, not every possible model

### 12

- q: “All service errors return RFC 7807 problem details and retries use exponential backoff with jitter.” Where does this belong?
- options: 
  0. In a cross-cutting concepts section
  1. In the variability guide
  2. In one component's element catalog
  3. Only in the code comments
- correct: 0
- why: It belongs to no single view but constrains all of them.
- CORRECT ANSWER: In a cross-cutting concepts section

### 13

- q: “Student” meant applicant, enrolled learner, and debtor to three offices. Which artifact solves this?
- options: A variability guide | A deployment view | A glossary | A sequence diagram
- correct: 2
- why: A glossary prevents one word meaning different things to different teams.
- CORRECT ANSWER: A glossary

### 14

- q: What is the role of the documentation roadmap?
- options: 
  0. Telling readers where to look for each question
  1. Showing the network topology of the system
  2. Listing release dates for each version
  3. Recording alternatives that were rejected
- correct: 0
- why: It is the entry point that makes a large package usable.
- CORRECT ANSWER: Telling readers where to look for each question

### 15

- q: Which documentation element preserves decision context and consequences?
- options: ADRs | The element catalog | The primary presentation | The acronym list
- correct: 0
- why: ADRs capture context, decision, alternatives, consequences, and status.
- CORRECT ANSWER: ADRs

### 16

- q: An arrow from A to B could mean “calls”, “data flows to”, “depends on”, or “sends a message to”. What fixes this?
- options: 
  0. Using brighter, distinct colors
  1. Removing all labels from arrows
  2. A key that defines each line style
  3. Adding more arrows between boxes
- correct: 2
- why: Without a key, four readers form four architectures.
- CORRECT ANSWER: A key that defines each line style

### 17

- q: Instead of one diagram with 60 services, a team ships a 6-box context diagram and six focused container diagrams. What principle is applied?
- options: 
  0. Automated diagrams are always the better choice
  1. A diagram should show everything at once
  2. One diagram per question, at a readable scope
  3. Diagrams should be replaced by prose only
- correct: 2
- why: A diagram that answers five questions answers none well.
- CORRECT ANSWER: One diagram per question, at a readable scope

### 18

- q: What is the limit of automatically generated diagrams?
- options: 
  0. They stay fresh but can't capture intent
  1. They are always inaccurate and misleading
  2. They replace all hand-written rationale
  3. They cannot be stored in version control
- correct: 0
- why: Generated dependency graphs show facts; why payments must not call reporting is written by hand.
- CORRECT ANSWER: They stay fresh but can't capture intent

### 19

- q: Why does documentation outside the definition of done go stale?
- options: 
  0. Reviewers delete old documents each release
  1. Version control cannot store documentation
  2. Nothing forces it to change when code changes
  3. Documentation files expire automatically
- correct: 2
- why: Making documentation part of done keeps it current.
- CORRECT ANSWER: Nothing forces it to change when code changes

### 20

- q: Architecture docs and PlantUML sources live in the repo and are reviewed in the same pull request as the code. This is…
- options: A variability guide | Reverse engineering | A glossary | Docs as code
- correct: 3
- why: An undocumented structural change then fails review.
- CORRECT ANSWER: Docs as code

### 21

- q: Which facts should generated artifacts carry?
- options: 
  0. The glossary definitions of domain terms
  1. The rationale behind key design decisions
  2. The stakeholders' priorities and concerns
  3. The fast-changing ones, like dependency graphs
- correct: 3
- why: Generated facts stay fresh for free; rationale must be written by people.
- CORRECT ANSWER: The fast-changing ones, like dependency graphs

### 22

- q: Which describes useful documentation?
- options: 
  0. Diagrams only, with no written text
  1. Concise to maintain, detailed enough to act on
  2. As long and exhaustive as possible so nothing is ever missed
  3. Written once and then never changed
- correct: 1
- why: Balance maintainability with actionability.
- CORRECT ANSWER: Concise to maintain, detailed enough to act on

### 23

- q: List the parts of a view document and what each provides.
- keywords: primary presentation | element catalog | context | variability | rationale
- answer: Primary presentation (diagram plus key), element catalog (responsibilities and interfaces), context (boundary and external dependencies), variability guide (permitted options), and rationale (why, and rejected alternatives).

### 24

- q: Why does every diagram need a key? Give an example.
- keywords: key | arrow | meaning | notation | ambiguous
- answer: Boxes and lines are ambiguous; an arrow could mean calls, data flow, dependency, or messaging. A key fixes one meaning so readers share one architecture.

### 25

- q: What is a cross-cutting concept? Give an example.
- keywords: cross-cutting | all views | retry | error | backoff
- answer: A rule that belongs to no single view but constrains all of them, such as all service errors using RFC 7807 and retries using exponential backoff with jitter.

### 26

- q: Explain how to keep architecture documentation living.
- keywords: docs as code | pull request | definition of done | generated | version
- answer: Version docs with code, review them in the same pull request, make them part of the definition of done, and generate the fast-changing facts while writing rationale by hand.

### 27

- q: Compare 4+1, Siemens Four-Views, and C4.
- keywords: logical | conceptual | container | context | execution
- answer: 4+1: logical, process, development, physical plus scenarios. Siemens: conceptual, module, execution, code. C4: context, container, component, code.
