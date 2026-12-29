# CYS402 · Chapter 3 Quiz: Secure Architecture and Design

Course: CYS402  
Source: docs/academics/cybersecurity/cys402/exams/03-secure-architecture-and-design-quiz/secure-architecture-and-design-quiz.html

## Paper

### Chapter 3 practice quiz

 Chapter 3: Secure Architecture and Design — exam-style practice covering multiple choice, true or false, fill in the blank, calculations, matching, short answer and scenarios, with instant feedback.

 34 questions

  5 question types

  Instant feedback

—

0 / 0 points

A

Multiple choice

Q1Architecture vs design

Which statement best describes software architecture?

( )  The internal logic inside each single class

( )  The code-level structure of every method

( )  The major components and how they connect

( )  The test plan written for each module

Q2Design goals

A system keeps performing its essential functions while it is under attack. Which design goal is this?

( )  Attack resistance

( )  Attack tolerance

( )  Attack resilience

( )  Functional architecture

Q3Attack trees

In an attack tree, how is the cost of an OR node computed?

( )  Cheapest child

( )  Sum of all children

( )  Most expensive child

( )  Average of the children

Q4Attack trees

An AND node has two children that cost $50 and $200. What is the node's cost?

( )  $50

( )  $200

( )  $125

( )  $250

Q5DFD

In a data-flow diagram, where do most threats occur?

( )  Where flows cross trust boundaries

( )  Inside a single running process

( )  Inside the database or data store

( )  On the external entities only

Q6STRIDE

Which STRIDE threat violates non-repudiation?

( )  Repudiation

( )  Spoofing

( )  Tampering

( )  Elevation of privilege

Q7STRIDE

A user changes the price in a hidden form field before checkout. Which STRIDE category is this?

( )  Spoofing

( )  Information disclosure

( )  Tampering

( )  Denial of service

Q8STRIDE per element

According to STRIDE per element, which DFD element type faces all six threats?

( )  Data flow

( )  Process

( )  Data store

( )  External entity

Q9DREAD

What is the possible range of a DREAD score?

( )  1–10

( )  0–100

( )  3–9

( )  5–15

Q10DREAD

Why do the slides say DREAD must be used with care?

( )  It only covers availability threats

( )  It needs source code to work

( )  It replaces threat modeling entirely

( )  It is subjective and Microsoft deprecated it

Q11Principles

"Check authority on every access to every object" is which Saltzer and Schroeder principle?

( )  Least privilege

( )  Complete mediation

( )  Open design

( )  Economy of mechanism

Q12Principles

If the authorization service is unreachable, the system denies the request. Which principle is applied?

( )  Least common mechanism

( )  Separation of privilege

( )  Psychological acceptability

( )  Fail-safe defaults

Q13Patterns

Google Chrome runs each tab in its own sandbox so one page can't read the others. Which pattern is this?

( )  Distrustful Decomposition

( )  Single Access Point

( )  Secure Logger

( )  Secure Factory

B

True or false

Q14Why design matters

A design flaw can always be fully fixed later by disciplined coding and testing.

Q15Attack trees

An AND node is possible only if all of its children are possible.

Q16Threat modeling

A threat model should be updated whenever the design changes.

Q17STRIDE per element

In STRIDE per element, external entities are typically subject to tampering and denial of service.

Q18Principles vs patterns

Least privilege is a secure design pattern.

Q19Principles

Open design means security must not depend on secrecy of the design.

Q20Patterns

A Single Access Point is easier to monitor but can become a single point of failure.

Q21Design review

The best time for a security design review is after the code is complete.

C

Fill in the blank

Q22Attack trees

The root of an attack tree is the attacker's ________.

 ____

Q23DFD

In a DFD, a dashed line marks a trust ________.

 ____

Q24STRIDE

The E in STRIDE stands for elevation of ________.

 ____

Q25Principles

Saltzer and Schroeder proposed their design principles in the year ________.

 ____

Q26Patterns

The Privilege Separation pattern is illustrated on the slides by ________, which splits into a privileged monitor and an unprivileged worker.

 ____

D

Calculations

Q27Attack tree cost

An attack tree's root is an AND node with two OR children. OR-1 has leaves costing $30, $80 and $200; OR-2 has leaves costing $120 and $60. What is the cheapest attack cost at the root (number only, in dollars)?

 ____

Q28DREAD

A threat is scored D=2, R=3, E=3, A=1, D=2 with DREAD. What is the total score?

 ____

Q29Attack tree cost

Using the slide's worked numbers (phish OTP $50, SIM-swap $500, password branch $50), what does the AND root cost if phishing the OTP becomes impossible?

 ____

E

Matching

Q30STRIDE

Match each STRIDE threat to the property it violates.

Spoofing

→
 [choose: — select definition — / Authorization / Availability / Confidentiality / Integrity / Authentication]

Tampering

→
 [choose: — select definition — / Authorization / Availability / Confidentiality / Integrity / Authentication]

Information disclosure

→
 [choose: — select definition — / Authorization / Availability / Confidentiality / Integrity / Authentication]

Denial of service

→
 [choose: — select definition — / Authorization / Availability / Confidentiality / Integrity / Authentication]

Elevation of privilege

→
 [choose: — select definition — / Authorization / Availability / Confidentiality / Integrity / Authentication]

Q31Patterns

Match each secure design pattern to its idea.

Privilege Separation

→
 [choose: — select definition — / All entry goes through one controlled door / Check input against its expected form before use / Separate processes that do not trust each other / Only a small part of the program runs with high privilege / Implementation-level pattern for recording events safely]

Distrustful Decomposition

→
 [choose: — select definition — / All entry goes through one controlled door / Check input against its expected form before use / Separate processes that do not trust each other / Only a small part of the program runs with high privilege / Implementation-level pattern for recording events safely]

Single Access Point

→
 [choose: — select definition — / All entry goes through one controlled door / Check input against its expected form before use / Separate processes that do not trust each other / Only a small part of the program runs with high privilege / Implementation-level pattern for recording events safely]

Input Validation

→
 [choose: — select definition — / All entry goes through one controlled door / Check input against its expected form before use / Separate processes that do not trust each other / Only a small part of the program runs with high privilege / Implementation-level pattern for recording events safely]

Secure Logger

→
 [choose: — select definition — / All entry goes through one controlled door / Check input against its expected form before use / Separate processes that do not trust each other / Only a small part of the program runs with high privilege / Implementation-level pattern for recording events safely]

F

Short answer and scenarios

Q32Why design matters

Explain why architecture and design is the most critical phase for security.

____

Q33Threat modeling

List the six steps of the threat modeling process.

____

Q34STRIDE

Scenario: a normal user of an online store discovers they can call the admin API directly. Name the STRIDE threat, the property it violates, and the mitigation from the slides.

____

## Questions with answers (34)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- text: Which statement best describes software architecture?
- opts: 
  0. The internal logic inside each single class
  1. The code-level structure of every method
  2. The major components and how they connect
  3. The test plan written for each module
- ans: 2
- exp: Architecture is the skeleton: major components, connections and big technology choices. Design is component internals.
- tag: Architecture vs design
- CORRECT ANSWER: The major components and how they connect

### 2

- type: mcq
- text: A system keeps performing its essential functions while it is under attack. Which design goal is this?
- opts: Attack resistance | Attack tolerance | Attack resilience | Functional architecture
- ans: 1
- exp: Tolerance = keep working during an attack; resistance = withstand; resilience = recover quickly afterwards.
- tag: Design goals
- CORRECT ANSWER: Attack tolerance

### 3

- type: mcq
- text: In an attack tree, how is the cost of an OR node computed?
- opts: Cheapest child | Sum of all children | Most expensive child | Average of the children
- ans: 0
- exp: Any one child achieves an OR node, so the attacker picks the cheapest.
- tag: Attack trees
- CORRECT ANSWER: Cheapest child

### 4

- type: mcq
- text: An AND node has two children that cost $50 and $200. What is the node's cost?
- opts: $50 | $200 | $125 | $250
- ans: 3
- exp: An AND node needs every child, so its cost is the sum: $50 + $200 = $250.
- tag: Attack trees
- CORRECT ANSWER: $250

### 5

- type: mcq
- text: In a data-flow diagram, where do most threats occur?
- opts: 
  0. Where flows cross trust boundaries
  1. Inside a single running process
  2. Inside the database or data store
  3. On the external entities only
- ans: 0
- exp: Data crossing a trust boundary comes from a less-trusted zone and must be validated; that is where most threats appear.
- tag: DFD
- CORRECT ANSWER: Where flows cross trust boundaries

### 6

- type: mcq
- text: Which STRIDE threat violates non-repudiation?
- opts: Repudiation | Spoofing | Tampering | Elevation of privilege
- ans: 0
- exp: Repudiation is denying an action with no proof otherwise, which violates non-repudiation.
- tag: STRIDE
- CORRECT ANSWER: Repudiation

### 7

- type: mcq
- text: A user changes the price in a hidden form field before checkout. Which STRIDE category is this?
- opts: Spoofing | Information disclosure | Tampering | Denial of service
- ans: 2
- exp: Modifying data is tampering, which violates integrity.
- tag: STRIDE
- CORRECT ANSWER: Tampering

### 8

- type: mcq
- text: According to STRIDE per element, which DFD element type faces all six threats?
- opts: Data flow | Process | Data store | External entity
- ans: 1
- exp: Processes face all six STRIDE threats, which is why the application is the richest place to look.
- tag: STRIDE per element
- CORRECT ANSWER: Process

### 9

- type: mcq
- text: What is the possible range of a DREAD score?
- opts: 1–10 | 0–100 | 3–9 | 5–15
- ans: 3
- exp: Five factors scored 1–3 each give a total of 5–15.
- tag: DREAD
- CORRECT ANSWER: 5–15

### 10

- type: mcq
- text: Why do the slides say DREAD must be used with care?
- opts: 
  0. It only covers availability threats
  1. It needs source code to work
  2. It replaces threat modeling entirely
  3. It is subjective and Microsoft deprecated it
- ans: 3
- exp: Different people score the same threat differently, and Microsoft has deprecated it; modern teams prefer likelihood × impact, CVSS or H/M/L.
- tag: DREAD
- CORRECT ANSWER: It is subjective and Microsoft deprecated it

### 11

- type: mcq
- text: "Check authority on every access to every object" is which Saltzer and Schroeder principle?
- opts: Least privilege | Complete mediation | Open design | Economy of mechanism
- ans: 1
- exp: Complete mediation means every access is checked.
- tag: Principles
- CORRECT ANSWER: Complete mediation

### 12

- type: mcq
- text: If the authorization service is unreachable, the system denies the request. Which principle is applied?
- opts: 
  0. Least common mechanism
  1. Separation of privilege
  2. Psychological acceptability
  3. Fail-safe defaults
- ans: 3
- exp: Fail-safe defaults: when in doubt, or when it fails, deny.
- tag: Principles
- CORRECT ANSWER: Fail-safe defaults

### 13

- type: mcq
- text: Google Chrome runs each tab in its own sandbox so one page can't read the others. Which pattern is this?
- opts: Distrustful Decomposition | Single Access Point | Secure Logger | Secure Factory
- ans: 0
- exp: Distrustful Decomposition splits the system into processes that don't trust each other.
- tag: Patterns
- CORRECT ANSWER: Distrustful Decomposition

### 14

- type: tf
- text: A design flaw can always be fully fixed later by disciplined coding and testing.
- ans: false
- exp: The slides say a design flaw can never be fully fixed by even the most disciplined code and test effort.
- tag: Why design matters

### 15

- type: tf
- text: An AND node is possible only if all of its children are possible.
- ans: true
- exp: Every child is required, so all must be possible.
- tag: Attack trees

### 16

- type: tf
- text: A threat model should be updated whenever the design changes.
- ans: true
- exp: It is a living document: new design, new threats to check.
- tag: Threat modeling

### 17

- type: tf
- text: In STRIDE per element, external entities are typically subject to tampering and denial of service.
- ans: false
- exp: External entities are typically subject to spoofing and repudiation.
- tag: STRIDE per element

### 18

- type: tf
- text: Least privilege is a secure design pattern.
- ans: false
- exp: Least privilege is a principle; Single Access Point and Privilege Separation are patterns.
- tag: Principles vs patterns

### 19

- type: tf
- text: Open design means security must not depend on secrecy of the design.
- ans: true
- exp: That is the definition; relying on secrecy is security through obscurity.
- tag: Principles

### 20

- type: tf
- text: A Single Access Point is easier to monitor but can become a single point of failure.
- ans: true
- exp: That is the trade-off noted on the slide.
- tag: Patterns

### 21

- type: tf
- text: The best time for a security design review is after the code is complete.
- ans: false
- exp: It happens before code is written, ideally during the normal design and architecture review.
- tag: Design review

### 22

- type: fill
- text: The root of an attack tree is the attacker's ________.
- ans: goal
- kw: goal
- exp: Each attacker goal is the root of its own tree.
- tag: Attack trees

### 23

- type: fill
- text: In a DFD, a dashed line marks a trust ________.
- ans: boundary
- kw: boundary
- exp: Trust boundary.
- tag: DFD

### 24

- type: fill
- text: The E in STRIDE stands for elevation of ________.
- ans: privilege
- kw: privilege
- exp: Elevation of privilege violates authorization.
- tag: STRIDE

### 25

- type: fill
- text: Saltzer and Schroeder proposed their design principles in the year ________.
- ans: 1975
- kw: 1975
- exp: The Protection of Information in Computer Systems, 1975.
- tag: Principles

### 26

- type: fill
- text: The Privilege Separation pattern is illustrated on the slides by ________, which splits into a privileged monitor and an unprivileged worker.
- ans: OpenSSH
- kw: openssh | ssh
- exp: OpenSSH.
- tag: Patterns

### 27

- type: fill
- text: An attack tree's root is an AND node with two OR children. OR-1 has leaves costing $30, $80 and $200; OR-2 has leaves costing $120 and $60. What is the cheapest attack cost at the root (number only, in dollars)?
- ans: 90
- kw: 90
- exp: OR-1 = cheapest = $30; OR-2 = cheapest = $60; AND root = $30 + $60 = $90.
- tag: Attack tree cost

### 28

- type: fill
- text: A threat is scored D=2, R=3, E=3, A=1, D=2 with DREAD. What is the total score?
- ans: 11
- kw: 11
- exp: 2 + 3 + 3 + 1 + 2 = 11 out of 15.
- tag: DREAD

### 29

- type: fill
- text: Using the slide's worked numbers (phish OTP $50, SIM-swap $500, password branch $50), what does the AND root cost if phishing the OTP becomes impossible?
- ans: 550
- kw: 550
- exp: The 2FA OR node now costs $500 (SIM-swap is its only option); AND root = $50 + $500 = $550.
- tag: Attack tree cost

### 30

- type: match
- text: Match each STRIDE threat to the property it violates.
- tag: STRIDE
- pairs: 
  0. - term: Spoofing
     - def: Authentication
  1. - term: Tampering
     - def: Integrity
  2. - term: Information disclosure
     - def: Confidentiality
  3. - term: Denial of service
     - def: Availability
  4. - term: Elevation of privilege
     - def: Authorization

### 31

- type: match
- text: Match each secure design pattern to its idea.
- tag: Patterns
- pairs: 
  0. - term: Privilege Separation
     - def: Only a small part of the program runs with high privilege
  1. - term: Distrustful Decomposition
     - def: Separate processes that do not trust each other
  2. - term: Single Access Point
     - def: All entry goes through one controlled door
  3. - term: Input Validation
     - def: Check input against its expected form before use
  4. - term: Secure Logger
     - def: Implementation-level pattern for recording events safely

### 32

- type: short
- text: Explain why architecture and design is the most critical phase for security.
- kw: design | flaw | fixed | later | guide | classes
- modelAns: Decisions here prescribe and constrain everything downstream. Good decisions make secure coding and testing natural, while a design flaw can never be fully fixed by later code and test effort. One good architectural choice, such as a single access point, can remove whole classes of vulnerabilities at once, so security is most cheaply won (or expensively lost) here.
- tag: Why design matters

### 33

- type: short
- text: List the six steps of the threat modeling process.
- kw: assets | diagram | decompose | stride | rate | mitigate
- modelAns: 1. Identify assets. 2. Diagram the system (DFD). 3. Decompose (entry/exit points, actors, trust-boundary crossings). 4. Identify threats with STRIDE. 5. Rate threats (e.g. DREAD). 6. Mitigate and document.
- tag: Threat modeling

### 34

- type: short
- text: Scenario: a normal user of an online store discovers they can call the admin API directly. Name the STRIDE threat, the property it violates, and the mitigation from the slides.
- kw: elevation | privilege | authorization | server-side | every request
- modelAns: This is elevation of privilege, which violates authorization. The mitigation is server-side authorization on every request (rated critical in the online-store threat model).
- tag: STRIDE
