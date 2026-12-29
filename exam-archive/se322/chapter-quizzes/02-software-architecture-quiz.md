# SE322 · Chapter 2 Quiz — Software Architecture

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/02-software-architecture-quiz/software-architecture-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Software Architecture

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 36 questions30 MCQ + 6 short answer42 points50 minutes

### Multiple Choice — Concept Application

Q1
Why can't an architecture be captured in one diagram?

( )  A. Standards forbid showing classes and servers together

( )  B. Only the deployment diagram counts as architecture

( )  C. Diagram tools limit how many boxes fit on a page

( )  D. Module, runtime, and allocation structures can't be merged

Q2
Which question does a component-and-connector (C&C) view answer?

( )  A. What is running and how does it communicate?

( )  B. Where does it live and who owns it?

( )  C. What can a developer change and what breaks?

( )  D. Which requirements were rejected?

Q3
A PaymentValidator is deployed to two availability zones and owned by the Payments team. Which structure records this?

( )  A. Allocation structure

( )  B. Module structure

( )  C. Uses structure

( )  D. Component-and-connector structure

Q4
The reporting module uses the ledger module but not the reverse. What does this one-way dependency allow?

( )  A. Both modules must now always be built and deployed together as one unit

( )  B. Reporting can be replaced without touching the ledger

( )  C. The ledger can call reporting synchronously

( )  D. The ledger can no longer be unit tested

Q5
What does a viewpoint define?

( )  A. The finished diagram produced for one specific system and its stakeholders

( )  B. The list of alternatives the team rejected

( )  C. The conventions, concerns, and rules for a kind of view

( )  D. The schedule for deploying each component

Q6
A regulator asks where personal data crosses a network boundary. Which view answers this?

( )  A. A package dependency diagram

( )  B. A deployment view with trust zones

( )  C. A class diagram of the domain

( )  D. A sequence diagram of the login flow

Q7
The process view shows an async event from Order to Shipping, but the module view shows Shipping calling Order directly. What is this?

( )  A. Proof that the process view is optional

( )  B. A harmless difference in drawing style

( )  C. Normal, because each view is an independent model and may disagree with others

( )  D. A real defect: the views contradict each other

Q8
According to the chapter, a view without a key and defined element semantics is…

( )  A. Preferable, because simpler diagrams read faster

( )  B. Decoration: boxes and lines with no agreed meaning

( )  C. Acceptable as long as the audience is technical

( )  D. Required for the scenario view in 4+1

Q9
Which activity belongs to requirements elicitation?

( )  A. Prioritizing, classifying, and negotiating the collected requirements

( )  B. Observing users and running facilitated meetings

( )  C. Tracing requirements to test evidence

( )  D. Writing an ADR

Q10
“The system shall be fast.” What is the main problem?

( )  A. It is too specific

( )  B. It is a derived requirement

( )  C. It is a design constraint rather than a requirement, so it belongs elsewhere

( )  D. It is not verifiable, so it cannot be tested

Q11
A data-protection law requires erasure on request; the team infers it needs a single deletion API. The law and the inferred API are, respectively…

( )  A. Functional and quality requirements

( )  B. Imposed and derived requirements

( )  C. Process and product requirements

( )  D. Derived and imposed requirements

Q12
What does traceability connect?

( )  A. Requirements to their authors' teams

( )  B. Servers to their IP addresses

( )  C. Drivers to decisions and evidence

( )  D. Developers to their managers

Q13
Which property is NOT on the chapter's list of good requirement qualities?

( )  A. Written in the team's technical jargon

( )  B. Attainable within the constraints

( )  C. Verifiable by a test or measurement

( )  D. Consistent with the other requirements

Q14
How do quality attribute scenarios help nonfunctional requirements?

( )  A. They are only written after deployment

( )  B. They replace functional requirements

( )  C. They make them testable with a measure

( )  D. They remove the need for stakeholders

Q15
In Kruchten's 4+1 model, which view primarily serves programmers and uses component or package diagrams?

( )  A. Physical view

( )  B. Development view

( )  C. Logical view

( )  D. Process view

Q16
Why are scenarios the “+1” in 4+1?

( )  A. They replace the physical view for cloud systems

( )  B. They are optional and only used in large systems

( )  C. They describe how the system is built and packaged

( )  D. They validate the other four by tracing use cases

Q17
Which diagram types typically represent the logical view?

( )  A. Component and package dependency diagrams

( )  B. Class, collaboration, and sequence diagrams

( )  C. Deployment and network topology diagrams

( )  D. Activity diagrams and Gantt charts

Q18
A deployment diagram reveals that a reporting job and live registration share one database node. Which 4+1 view exposed this?

( )  A. Scenario view

( )  B. Logical view

( )  C. Physical view

( )  D. Development view

Q19
For “student registers for a course,” the seat-reservation transaction and its locking appear in which view?

( )  A. Logical view

( )  B. Process view

( )  C. Physical view

( )  D. Development view

Q20
Which set of fields belongs in an Architecture Decision Record (ADR)?

( )  A. Class names, method signatures, and test coverage

( )  B. Context, decision, alternatives, consequences, and status

( )  C. Author, reviewers, team size, deadline, budget, and approval signatures

( )  D. Server addresses, ports, and deployment credentials

Q21
Why record rejected alternatives in an ADR?

( )  A. Because auditors require a minimum number of options

( )  B. To record who proposed each of the bad options

( )  C. So settled debates don't reopen when context is forgotten

( )  D. So the alternatives can be built later in parallel

Q22
A team hard-codes a currency table to hit a launch date, records it with a review date, and replaces it next quarter. This is…

( )  A. Accidental technical debt

( )  B. A sensitivity point

( )  C. Architectural drift

( )  D. Deliberate technical debt

Q23
Which sequence shows a valid ADR status lifecycle?

( )  A. Proposed → accepted → deprecated or superseded

( )  B. Accepted → proposed → rejected

( )  C. Draft → deleted → accepted

( )  D. Open → in review → closed → reopened whenever someone disagrees

Q24
Two services exchange {"amount": 1050}; one means halalas, the other riyals. The schema validates. What kind of mismatch is this?

( )  A. Timing

( )  B. Protocol

( )  C. Syntactic

( )  D. Semantic

Q25
What does documenting only an element's provided interface hide?

( )  A. The names of its internal classes

( )  B. Its full version and release history

( )  C. How it performs under peak load

( )  D. What the element requires from others

Q26
A payments API adds an optional field and postpones removing a deprecated one until a v2 endpoint. Which contract aspect is being managed?

( )  A. Error handling

( )  B. Versioning

( )  C. Timing

( )  D. Security

Q27
What makes the semantic half of a contract checkable rather than conversational?

( )  A. A switch from XML payloads to JSON with a published schema file

( )  B. Detailed comments above each method

( )  C. Longer, more descriptive method names

( )  D. Preconditions, postconditions, and invariants

Q28
Code violates the intended layering, while separately the documentation still shows one deployable after the team split off two services. These are, respectively…

( )  A. Conformance and evaluation

( )  B. Erosion and drift

( )  C. Debt and governance

( )  D. Drift and erosion

Q29
An ArchUnit test fails the build if any domain class imports infrastructure. What is this called?

( )  A. A fitness function enforcing conformance

( )  B. A viewpoint

( )  C. A quality attribute scenario with a response measure

( )  D. An ADR

Q30
Which statement about architecture governance matches the chapter?

( )  A. Consistent decisions without needless bureaucracy

( )  B. Nothing once the architecture document is signed

( )  C. Manual approval of every commit by the architect

( )  D. Only open-source or public projects

### Short Answer — Explain and Connect

Q31
Name the three kinds of architectural structure and the question each answers.

____

Q32
List the 4+1 views and explain why scenarios are the +1.

____

Q33
Rewrite "the system shall be fast" as a verifiable requirement and explain why it is better.

____

Q34
What goes into an ADR and why record rejected alternatives?

____

Q35
Give an example of a semantic interface mismatch.

____

Q36
Distinguish architectural erosion from architectural drift.

____

## Questions with answers (36)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Why can't an architecture be captured in one diagram?
- options: 
  0. Standards forbid showing classes and servers together
  1. Only the deployment diagram counts as architecture
  2. Diagram tools limit how many boxes fit on a page
  3. Module, runtime, and allocation structures can't be merged
- correct: 3
- why: One module can map to many runtime components and vice versa, so multiple complementary structures are needed.
- CORRECT ANSWER: Module, runtime, and allocation structures can't be merged

### 2

- q: Which question does a component-and-connector (C&C) view answer?
- options: 
  0. What is running and how does it communicate?
  1. Where does it live and who owns it?
  2. What can a developer change and what breaks?
  3. Which requirements were rejected?
- correct: 0
- why: Module views cover change and dependencies; C&C views cover runtime interaction; allocation views cover placement and ownership.
- CORRECT ANSWER: What is running and how does it communicate?

### 3

- q: A PaymentValidator is deployed to two availability zones and owned by the Payments team. Which structure records this?
- options: Allocation structure | Module structure | Uses structure | Component-and-connector structure
- correct: 0
- why: Allocation structures map software to hardware, teams, files, or environments.
- CORRECT ANSWER: Allocation structure

### 4

- q: The reporting module uses the ledger module but not the reverse. What does this one-way dependency allow?
- options: 
  0. Both modules must now always be built and deployed together as one unit
  1. Reporting can be replaced without touching the ledger
  2. The ledger can call reporting synchronously
  3. The ledger can no longer be unit tested
- correct: 1
- why: A uses structure shows dependency direction; a one-way dependency makes the dependent side replaceable.
- CORRECT ANSWER: Reporting can be replaced without touching the ledger

### 5

- q: What does a viewpoint define?
- options: 
  0. The finished diagram produced for one specific system and its stakeholders
  1. The list of alternatives the team rejected
  2. The conventions, concerns, and rules for a kind of view
  3. The schedule for deploying each component
- correct: 2
- why: The viewpoint is the template; a view is what you produce with it.
- CORRECT ANSWER: The conventions, concerns, and rules for a kind of view

### 6

- q: A regulator asks where personal data crosses a network boundary. Which view answers this?
- options: 
  0. A package dependency diagram
  1. A deployment view with trust zones
  2. A class diagram of the domain
  3. A sequence diagram of the login flow
- correct: 1
- why: Choose views by the stakeholder question they answer; only a deployment view with trust zones shows network boundaries.
- CORRECT ANSWER: A deployment view with trust zones

### 7

- q: The process view shows an async event from Order to Shipping, but the module view shows Shipping calling Order directly. What is this?
- options: 
  0. Proof that the process view is optional
  1. A harmless difference in drawing style
  2. Normal, because each view is an independent model and may disagree with others
  3. A real defect: the views contradict each other
- correct: 3
- why: Views describe one system, so a contradiction between them means something is wrong.
- CORRECT ANSWER: A real defect: the views contradict each other

### 8

- q: According to the chapter, a view without a key and defined element semantics is…
- options: 
  0. Preferable, because simpler diagrams read faster
  1. Decoration: boxes and lines with no agreed meaning
  2. Acceptable as long as the audience is technical
  3. Required for the scenario view in 4+1
- correct: 1
- why: Without a key, readers invent their own meaning for each symbol.
- CORRECT ANSWER: Decoration: boxes and lines with no agreed meaning

### 9

- q: Which activity belongs to requirements elicitation?
- options: 
  0. Prioritizing, classifying, and negotiating the collected requirements
  1. Observing users and running facilitated meetings
  2. Tracing requirements to test evidence
  3. Writing an ADR
- correct: 1
- why: Elicitation gathers requirements (interviews, meetings, observation, scenarios); analysis classifies, prioritizes, and negotiates them.
- CORRECT ANSWER: Observing users and running facilitated meetings

### 10

- q: “The system shall be fast.” What is the main problem?
- options: 
  0. It is too specific
  1. It is a derived requirement
  2. It is a design constraint rather than a requirement, so it belongs elsewhere
  3. It is not verifiable, so it cannot be tested
- correct: 3
- why: A verifiable version is "95% of searches return within 300 ms with 500 concurrent users".
- CORRECT ANSWER: It is not verifiable, so it cannot be tested

### 11

- q: A data-protection law requires erasure on request; the team infers it needs a single deletion API. The law and the inferred API are, respectively…
- options: 
  0. Functional and quality requirements
  1. Imposed and derived requirements
  2. Process and product requirements
  3. Derived and imposed requirements
- correct: 1
- why: Imposed requirements come from outside (law, standards, policy); derived ones are consequences the team infers.
- CORRECT ANSWER: Imposed and derived requirements

### 12

- q: What does traceability connect?
- options: 
  0. Requirements to their authors' teams
  1. Servers to their IP addresses
  2. Drivers to decisions and evidence
  3. Developers to their managers
- correct: 2
- why: Example chain: expand to the EU → support GDPR erasure → isolate user data behind a deletion API → integration test proves deletion.
- CORRECT ANSWER: Drivers to decisions and evidence

### 13

- q: Which property is NOT on the chapter's list of good requirement qualities?
- options: 
  0. Written in the team's technical jargon
  1. Attainable within the constraints
  2. Verifiable by a test or measurement
  3. Consistent with the other requirements
- correct: 0
- why: Good requirements are specific, consistent, correct, attainable, complete, and verifiable.
- CORRECT ANSWER: Written in the team's technical jargon

### 14

- q: How do quality attribute scenarios help nonfunctional requirements?
- options: 
  0. They are only written after deployment
  1. They replace functional requirements
  2. They make them testable with a measure
  3. They remove the need for stakeholders
- correct: 2
- why: A scenario gives a stimulus, context, and response measure that can pass or fail.
- CORRECT ANSWER: They make them testable with a measure

### 15

- q: In Kruchten's 4+1 model, which view primarily serves programmers and uses component or package diagrams?
- options: Physical view | Development view | Logical view | Process view
- correct: 1
- why: Logical serves end users, process serves integrators, development serves programmers, and physical serves system engineers.
- CORRECT ANSWER: Development view

### 16

- q: Why are scenarios the “+1” in 4+1?
- options: 
  0. They replace the physical view for cloud systems
  1. They are optional and only used in large systems
  2. They describe how the system is built and packaged
  3. They validate the other four by tracing use cases
- correct: 3
- why: A use case such as "student registers" must be traceable through the logical, process, development, and physical views.
- CORRECT ANSWER: They validate the other four by tracing use cases

### 17

- q: Which diagram types typically represent the logical view?
- options: 
  0. Component and package dependency diagrams
  1. Class, collaboration, and sequence diagrams
  2. Deployment and network topology diagrams
  3. Activity diagrams and Gantt charts
- correct: 1
- why: The logical view shows functionality in terms of classes and their interactions.
- CORRECT ANSWER: Class, collaboration, and sequence diagrams

### 18

- q: A deployment diagram reveals that a reporting job and live registration share one database node. Which 4+1 view exposed this?
- options: Scenario view | Logical view | Physical view | Development view
- correct: 2
- why: The physical view maps software onto hardware nodes and exposes shared-resource problems.
- CORRECT ANSWER: Physical view

### 19

- q: For “student registers for a course,” the seat-reservation transaction and its locking appear in which view?
- options: Logical view | Process view | Physical view | Development view
- correct: 1
- why: The process view covers concurrency, transactions, and runtime behavior.
- CORRECT ANSWER: Process view

### 20

- q: Which set of fields belongs in an Architecture Decision Record (ADR)?
- options: 
  0. Class names, method signatures, and test coverage
  1. Context, decision, alternatives, consequences, and status
  2. Author, reviewers, team size, deadline, budget, and approval signatures
  3. Server addresses, ports, and deployment credentials
- correct: 1
- why: An ADR preserves why a decision was made, what was rejected, and what it costs.
- CORRECT ANSWER: Context, decision, alternatives, consequences, and status

### 21

- q: Why record rejected alternatives in an ADR?
- options: 
  0. Because auditors require a minimum number of options
  1. To record who proposed each of the bad options
  2. So settled debates don't reopen when context is forgotten
  3. So the alternatives can be built later in parallel
- correct: 2
- why: Recorded rejections preserve the reasoning that settled a question.
- CORRECT ANSWER: So settled debates don't reopen when context is forgotten

### 22

- q: A team hard-codes a currency table to hit a launch date, records it with a review date, and replaces it next quarter. This is…
- options: Accidental technical debt | A sensitivity point | Architectural drift | Deliberate technical debt
- correct: 3
- why: Technical debt is a future obligation; here it was taken knowingly and tracked.
- CORRECT ANSWER: Deliberate technical debt

### 23

- q: Which sequence shows a valid ADR status lifecycle?
- options: 
  0. Proposed → accepted → deprecated or superseded
  1. Accepted → proposed → rejected
  2. Draft → deleted → accepted
  3. Open → in review → closed → reopened whenever someone disagrees
- correct: 0
- why: Status keeps the record honest as the system evolves.
- CORRECT ANSWER: Proposed → accepted → deprecated or superseded

### 24

- q: Two services exchange {"amount": 1050}; one means halalas, the other riyals. The schema validates. What kind of mismatch is this?
- options: Timing | Protocol | Syntactic | Semantic
- correct: 3
- why: Syntax agreed but meaning differed. Contracts must cover semantics, not just format.
- CORRECT ANSWER: Semantic

### 25

- q: What does documenting only an element's provided interface hide?
- options: 
  0. The names of its internal classes
  1. Its full version and release history
  2. How it performs under peak load
  3. What the element requires from others
- correct: 3
- why: An interface has provided and required sides; both are dependencies.
- CORRECT ANSWER: What the element requires from others

### 26

- q: A payments API adds an optional field and postpones removing a deprecated one until a v2 endpoint. Which contract aspect is being managed?
- options: Error handling | Versioning | Timing | Security
- correct: 1
- why: Additive changes keep old clients working; breaking changes wait for a new version.
- CORRECT ANSWER: Versioning

### 27

- q: What makes the semantic half of a contract checkable rather than conversational?
- options: 
  0. A switch from XML payloads to JSON with a published schema file
  1. Detailed comments above each method
  2. Longer, more descriptive method names
  3. Preconditions, postconditions, and invariants
- correct: 3
- why: Formal conditions state exactly what must hold before and after a call.
- CORRECT ANSWER: Preconditions, postconditions, and invariants

### 28

- q: Code violates the intended layering, while separately the documentation still shows one deployable after the team split off two services. These are, respectively…
- options: Conformance and evaluation | Erosion and drift | Debt and governance | Drift and erosion
- correct: 1
- why: Erosion is code violating the intended structure; drift is the design evolving without the documentation following.
- CORRECT ANSWER: Erosion and drift

### 29

- q: An ArchUnit test fails the build if any domain class imports infrastructure. What is this called?
- options: 
  0. A fitness function enforcing conformance
  1. A viewpoint
  2. A quality attribute scenario with a response measure
  3. An ADR
- correct: 0
- why: Fitness functions turn architectural rules into automated checks that CI can enforce.
- CORRECT ANSWER: A fitness function enforcing conformance

### 30

- q: Which statement about architecture governance matches the chapter?
- options: 
  0. Consistent decisions without needless bureaucracy
  1. Nothing once the architecture document is signed
  2. Manual approval of every commit by the architect
  3. Only open-source or public projects
- correct: 0
- why: Architecture is not a one-time artifact; governance keeps it consistent over time with minimal overhead.
- CORRECT ANSWER: Consistent decisions without needless bureaucracy

### 31

- q: Name the three kinds of architectural structure and the question each answers.
- keywords: module | component | connector | allocation | runtime
- answer: Module structures: what can a developer change and what breaks. Component-and-connector: what runs and how it talks. Allocation: where it lives and who owns it.

### 32

- q: List the 4+1 views and explain why scenarios are the +1.
- keywords: logical | process | development | physical | scenario
- answer: Logical, process, development, and physical views, plus scenarios that validate them by tracing use cases through all four.

### 33

- q: Rewrite "the system shall be fast" as a verifiable requirement and explain why it is better.
- keywords: ms | concurrent | percent | measur | verifiable
- answer: "95% of catalog searches return within 300 ms with 500 concurrent users." It can be measured and can fail, so it is verifiable.

### 34

- q: What goes into an ADR and why record rejected alternatives?
- keywords: context | decision | alternatives | consequences | status
- answer: Context, decision, alternatives, consequences, and status. Recording rejected alternatives stops the same debate reopening when context is forgotten.

### 35

- q: Give an example of a semantic interface mismatch.
- keywords: semantic | meaning | unit | halalas | riyals
- answer: Two services agree on {"amount": 1050}, but one means halalas and the other riyals. The syntax validates while the meaning is wrong.

### 36

- q: Distinguish architectural erosion from architectural drift.
- keywords: erosion | drift | violate | documentation | intended
- answer: Erosion is code violating the intended structure; drift is the design evolving without the documentation following.
