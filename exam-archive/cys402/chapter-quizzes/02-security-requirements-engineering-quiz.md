# CYS402 · Chapter 2 Quiz: Security Requirements Engineering

Course: CYS402  
Source: docs/academics/cybersecurity/cys402/exams/02-security-requirements-engineering-quiz/security-requirements-engineering-quiz.html

## Paper

### Chapter 2 practice quiz

 Chapter 2: Security Requirements Engineering — exam-style practice covering multiple choice, true or false, fill in the blank, matching, short answer and scenarios, with instant feedback.

 31 questions

  5 question types

  Instant feedback

—

0 / 0 points

A

Multiple choice

Q1Goal vs requirement

Which statement is a security requirement rather than a security goal?

( )  The system shall prevent theft of money

( )  The system shall lock an account after 5 failed logins

( )  The system shall be secure against attackers

( )  The system shall protect customer trust

Q2Goal vs requirement

Which row correctly describes a security goal?

( )  Broad, a desire, not testable

( )  Narrow, a constraint, testable

( )  Narrow, a desire, testable

( )  Broad, a constraint, testable

Q3Categories

"The server must not return a restricted page to an unauthenticated browser" is which type of requirement?

( )  Constraint

( )  Property

( )  Assurance

( )  Functional

Q4Categories

"Development must follow SOA web-service security standards" is which type of requirement?

( )  Property

( )  Constraint

( )  Functional

( )  Assurance

Q5SMART

In the SMART criteria used in this course, what does the T stand for?

( )  Traceable

( )  Timely

( )  Testable

( )  Time-bound

Q6Elicitation

Many stakeholders must converge on requirements under time pressure. Which technique fits best?

( )  Structured interviews

( )  Soft Systems Methodology

( )  Quality Function Deployment

( )  Accelerated Requirements Method

Q7Elicitation

Which elicitation technique maps customer needs to technical features?

( )  Joint Application Development

( )  Soft Systems Methodology

( )  Misuse case modeling

( )  Quality Function Deployment

Q8Misuse and abuse

An actor stumbles into a way to compromise the system without having looked for it. This is a:

( )  Abuse case

( )  Use case

( )  Misuse case

( )  Threat diagram

Q9Misuse and abuse

In a misuse-case diagram, what does a «mitigates» relationship show?

( )  A misuse case blocks a use case

( )  An attacker gains a new privilege

( )  A use case lowers a misuse case's success

( )  A threat reaches an asset

Q10SQUARE

What does SQUARE stand for?

( )  System Quality Requirements Engineering

( )  Security Quality Requirements Engineering

( )  Secure Quality Assurance Review Engineering

( )  Software Quality and Risk Evaluation

Q11SQUARE

Which SQUARE step is described as the heart of the method?

( )  Agree on definitions

( )  Perform risk assessment

( )  Elicit security requirements

( )  Inspect requirements

Q12CORAS

In the CORAS process, which steps assess risk?

( )  Steps 1–4

( )  Steps 5–7

( )  Steps 2–5

( )  Step 8 only

Q13CORAS

In a CORAS threat diagram, "server goes down" sits between the threat scenario and the asset. It is the:

( )  Unwanted incident

( )  Vulnerability

( )  Treatment

( )  Threat

B

True or false

Q14Goal vs requirement

A security requirement must be testable.

Q15What vs how

"The system shall use AES-256" is a good security requirement because it is precise.

Q16Categories

Functional security requirements are a subset of the overall functional requirements.

Q17Categories

Assurance requirements usually turn into lines of code.

Q18SQUARE

SQUARE was developed at Carnegie Mellon's Software Engineering Institute.

Q19SQUARE

SQUARE-Lite keeps all nine SQUARE steps but shortens each one.

Q20CORAS

In CORAS, the diagrams serve as both the analysis tool and the documentation of results.

Q21Methods

Misuse cases, SQUARE and CORAS cannot be combined in one project.

C

Fill in the blank

Q22Misuse cases

Misuse and abuse cases describe the system's ________-requirements.

 ____

Q23Misuse cases

A misuse case ________ a use case.

 ____

Q24SQUARE

SQUARE-Lite keeps ________ of the nine SQUARE steps.

 ____

Q25CORAS

The CORAS process has ________ steps.

 ____

Q26Template

In the requirement template, the ________ field explains why the requirement exists (e.g. shared accounts destroy auditability).

 ____

D

Matching

Q27Categories

Match each requirement to its category.

Encrypt sensitive data sent over the Internet

→
 [choose: — select definition — / Functional / Property / Constraint / negative / Assurance / Security goal]

Remain resilient under DoS attacks

→
 [choose: — select definition — / Functional / Property / Constraint / negative / Assurance / Security goal]

Must not accept over-long input

→
 [choose: — select definition — / Functional / Property / Constraint / negative / Assurance / Security goal]

Process must meet a defined maturity level

→
 [choose: — select definition — / Functional / Property / Constraint / negative / Assurance / Security goal]

Prevent theft of money

→
 [choose: — select definition — / Functional / Property / Constraint / negative / Assurance / Security goal]

Q28Elicitation

Match each elicitation technique to when it fits best.

Structured interviews

→
 [choose: — select definition — / Many stakeholders under time pressure / Few stakeholders and a need for depth / Cross-functional alignment of users and developers / Ambiguous, socio-technical problems / Linking security to business value]

ARM

→
 [choose: — select definition — / Many stakeholders under time pressure / Few stakeholders and a need for depth / Cross-functional alignment of users and developers / Ambiguous, socio-technical problems / Linking security to business value]

JAD

→
 [choose: — select definition — / Many stakeholders under time pressure / Few stakeholders and a need for depth / Cross-functional alignment of users and developers / Ambiguous, socio-technical problems / Linking security to business value]

QFD

→
 [choose: — select definition — / Many stakeholders under time pressure / Few stakeholders and a need for depth / Cross-functional alignment of users and developers / Ambiguous, socio-technical problems / Linking security to business value]

SSM

→
 [choose: — select definition — / Many stakeholders under time pressure / Few stakeholders and a need for depth / Cross-functional alignment of users and developers / Ambiguous, socio-technical problems / Linking security to business value]

E

Short answer and scenarios

Q29Goal vs requirement

Explain the difference between a security goal and a security requirement, with one example of each.

____

Q30Misuse and abuse

Distinguish a misuse case from an abuse case, and explain the «threatens» and «mitigates» relationships.

____

Q31Scenario to requirement

Scenario: a clinic app stores patient records and sends them over the Internet. Write two testable security requirements and name the source that drives them.

____

## Questions with answers (31)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- text: Which statement is a security requirement rather than a security goal?
- opts: 
  0. The system shall prevent theft of money
  1. The system shall lock an account after 5 failed logins
  2. The system shall be secure against attackers
  3. The system shall protect customer trust
- ans: 1
- exp: A requirement is a specific, testable constraint. Locking after 5 failures can be tested; the others are broad goals.
- tag: Goal vs requirement
- CORRECT ANSWER: The system shall lock an account after 5 failed logins

### 2

- type: mcq
- text: Which row correctly describes a security goal?
- opts: 
  0. Broad, a desire, not testable
  1. Narrow, a constraint, testable
  2. Narrow, a desire, testable
  3. Broad, a constraint, testable
- ans: 0
- exp: Goals are broad, state a desire, are not testable and say nothing about how.
- tag: Goal vs requirement
- CORRECT ANSWER: Broad, a desire, not testable

### 3

- type: mcq
- text: "The server must not return a restricted page to an unauthenticated browser" is which type of requirement?
- opts: Constraint | Property | Assurance | Functional
- ans: 0
- exp: Constraint or negative requirements state things the software must never do.
- tag: Categories
- CORRECT ANSWER: Constraint

### 4

- type: mcq
- text: "Development must follow SOA web-service security standards" is which type of requirement?
- opts: Property | Constraint | Functional | Assurance
- ans: 3
- exp: Assurance requirements describe how the software is built and operated; they become process standards.
- tag: Categories
- CORRECT ANSWER: Assurance

### 5

- type: mcq
- text: In the SMART criteria used in this course, what does the T stand for?
- opts: Traceable | Timely | Testable | Time-bound
- ans: 0
- exp: T is Traceable: linked from conception through spec, design, code and test.
- tag: SMART
- CORRECT ANSWER: Traceable

### 6

- type: mcq
- text: Many stakeholders must converge on requirements under time pressure. Which technique fits best?
- opts: 
  0. Structured interviews
  1. Soft Systems Methodology
  2. Quality Function Deployment
  3. Accelerated Requirements Method
- ans: 3
- exp: ARM is a facilitated group workshop to converge quickly when there are many stakeholders and little time.
- tag: Elicitation
- CORRECT ANSWER: Accelerated Requirements Method

### 7

- type: mcq
- text: Which elicitation technique maps customer needs to technical features?
- opts: 
  0. Joint Application Development
  1. Soft Systems Methodology
  2. Misuse case modeling
  3. Quality Function Deployment
- ans: 3
- exp: QFD maps customer needs to technical features, linking security to business value.
- tag: Elicitation
- CORRECT ANSWER: Quality Function Deployment

### 8

- type: mcq
- text: An actor stumbles into a way to compromise the system without having looked for it. This is a:
- opts: Abuse case | Use case | Misuse case | Threat diagram
- ans: 2
- exp: Misuse cases are opportunistic, a crime of opportunity; abuse cases are intentional.
- tag: Misuse and abuse
- CORRECT ANSWER: Misuse case

### 9

- type: mcq
- text: In a misuse-case diagram, what does a «mitigates» relationship show?
- opts: 
  0. A misuse case blocks a use case
  1. An attacker gains a new privilege
  2. A use case lowers a misuse case's success
  3. A threat reaches an asset
- ans: 2
- exp: A use case mitigates a misuse case when it reduces the chance the misuse case succeeds.
- tag: Misuse and abuse
- CORRECT ANSWER: A use case lowers a misuse case's success

### 10

- type: mcq
- text: What does SQUARE stand for?
- opts: 
  0. System Quality Requirements Engineering
  1. Security Quality Requirements Engineering
  2. Secure Quality Assurance Review Engineering
  3. Software Quality and Risk Evaluation
- ans: 1
- exp: SQUARE is Security Quality Requirements Engineering; mis-expanding it as System is a known exam trap.
- tag: SQUARE
- CORRECT ANSWER: Security Quality Requirements Engineering

### 11

- type: mcq
- text: Which SQUARE step is described as the heart of the method?
- opts: 
  0. Agree on definitions
  1. Perform risk assessment
  2. Elicit security requirements
  3. Inspect requirements
- ans: 2
- exp: Step 6, eliciting the requirements, is the heart; every other step feeds or refines it.
- tag: SQUARE
- CORRECT ANSWER: Elicit security requirements

### 12

- type: mcq
- text: In the CORAS process, which steps assess risk?
- opts: Steps 1–4 | Steps 5–7 | Steps 2–5 | Step 8 only
- ans: 1
- exp: Steps 1–4 establish context, 5–7 assess risk (identify, estimate, evaluate) and 8 treats it.
- tag: CORAS
- CORRECT ANSWER: Steps 5–7

### 13

- type: mcq
- text: In a CORAS threat diagram, "server goes down" sits between the threat scenario and the asset. It is the:
- opts: Unwanted incident | Vulnerability | Treatment | Threat
- ans: 0
- exp: The chain is threat → vulnerability → threat scenario → unwanted incident → asset.
- tag: CORAS
- CORRECT ANSWER: Unwanted incident

### 14

- type: tf
- text: A security requirement must be testable.
- ans: true
- exp: Testability is what separates a requirement from a goal.
- tag: Goal vs requirement

### 15

- type: tf
- text: "The system shall use AES-256" is a good security requirement because it is precise.
- ans: false
- exp: It specifies the how (a design choice); the requirement should state the what, e.g. protect stored data's confidentiality.
- tag: What vs how

### 16

- type: tf
- text: Functional security requirements are a subset of the overall functional requirements.
- ans: true
- exp: The slide defines them as a security function the software must deliver, a subset of functional requirements.
- tag: Categories

### 17

- type: tf
- text: Assurance requirements usually turn into lines of code.
- ans: false
- exp: They become process standards and guidelines, not code.
- tag: Categories

### 18

- type: tf
- text: SQUARE was developed at Carnegie Mellon's Software Engineering Institute.
- ans: true
- exp: SQUARE comes from SEI/CMU (Nancy Mead).
- tag: SQUARE

### 19

- type: tf
- text: SQUARE-Lite keeps all nine SQUARE steps but shortens each one.
- ans: false
- exp: SQUARE-Lite keeps four of the nine steps.
- tag: SQUARE

### 20

- type: tf
- text: In CORAS, the diagrams serve as both the analysis tool and the documentation of results.
- ans: true
- exp: That is a defining feature of CORAS.
- tag: CORAS

### 21

- type: tf
- text: Misuse cases, SQUARE and CORAS cannot be combined in one project.
- ans: false
- exp: They are complementary; teams run misuse cases inside SQUARE and use CORAS for the risk step.
- tag: Methods

### 22

- type: fill
- text: Misuse and abuse cases describe the system's ________-requirements.
- ans: anti
- kw: anti
- exp: They capture anti-requirements: what an attacker does.
- tag: Misuse cases

### 23

- type: fill
- text: A misuse case ________ a use case.
- ans: threatens
- kw: threaten
- exp: Threatens: the misuse case exploits or hinders the use case.
- tag: Misuse cases

### 24

- type: fill
- text: SQUARE-Lite keeps ________ of the nine SQUARE steps.
- ans: four
- kw: four | 4
- exp: Definitions, goals, elicit, prioritize.
- tag: SQUARE

### 25

- type: fill
- text: The CORAS process has ________ steps.
- ans: eight
- kw: eight | 8
- exp: Context 1–4, assess 5–7, treat 8.
- tag: CORAS

### 26

- type: fill
- text: In the requirement template, the ________ field explains why the requirement exists (e.g. shared accounts destroy auditability).
- ans: rationale
- kw: rationale
- exp: Rationale.
- tag: Template

### 27

- type: match
- text: Match each requirement to its category.
- tag: Categories
- pairs: 
  0. - term: Encrypt sensitive data sent over the Internet
     - def: Functional
  1. - term: Remain resilient under DoS attacks
     - def: Property
  2. - term: Must not accept over-long input
     - def: Constraint / negative
  3. - term: Process must meet a defined maturity level
     - def: Assurance
  4. - term: Prevent theft of money
     - def: Security goal

### 28

- type: match
- text: Match each elicitation technique to when it fits best.
- tag: Elicitation
- pairs: 
  0. - term: Structured interviews
     - def: Few stakeholders and a need for depth
  1. - term: ARM
     - def: Many stakeholders under time pressure
  2. - term: JAD
     - def: Cross-functional alignment of users and developers
  3. - term: QFD
     - def: Linking security to business value
  4. - term: SSM
     - def: Ambiguous, socio-technical problems

### 29

- type: short
- text: Explain the difference between a security goal and a security requirement, with one example of each.
- kw: broad | testable | specific | constraint | goal | requirement
- modelAns: A goal is broad, states a desire, is not testable and says nothing about how (e.g. the system shall prevent theft of money). A requirement is narrow, states a specific constraint on a function and is testable (e.g. lock an account after 5 failed login attempts).
- tag: Goal vs requirement

### 30

- type: short
- text: Distinguish a misuse case from an abuse case, and explain the «threatens» and «mitigates» relationships.
- kw: opportunistic | intentional | threatens | mitigates | use case
- modelAns: A misuse case is opportunistic (the actor stumbles into a compromise); an abuse case is intentional (the actor actively hunts for and exploits vulnerabilities). A misuse case threatens a use case by exploiting or hindering it; a use case mitigates a misuse case by reducing its chance of success.
- tag: Misuse and abuse

### 31

- type: short
- text: Scenario: a clinic app stores patient records and sends them over the Internet. Write two testable security requirements and name the source that drives them.
- kw: encrypt | stored | transit | mutual authentication | hipaa
- modelAns: Patient data must be protected with strong encryption wherever it is stored, and all channels must use encryption with mutual authentication to block snooping and man-in-the-middle attacks. The driving source is legal/regulatory (HIPAA).
- tag: Scenario to requirement
