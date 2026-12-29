# CYS402 · Chapter 5 Quiz: Security Testing

Course: CYS402  
Source: docs/academics/cybersecurity/cys402/exams/05-security-testing-quiz/security-testing-quiz.html

## Paper

### Chapter 5 practice quiz

 Chapter 5: Security Testing — exam-style practice covering multiple choice, true or false, fill in the blank, matching, short answer and scenarios, with instant feedback.

 31 questions

  5 question types

  Instant feedback

—

0 / 0 points

A

Multiple choice

Q1Ordinary vs security

Which statement captures the main difference between ordinary and security testing?

( )  Security testing checks it does nothing it shouldn't

( )  Security testing only uses automated tools

( )  Ordinary testing uses misuse cases

( )  Ordinary testing focuses on malicious input

Q2Approaches

Verifying that only admins can reach the admin page is an example of:

( )  Adversarial testing

( )  Fuzz testing

( )  Functional security testing

( )  Bottom-up planning

Q3RBT

In risk-based testing, when should testing stop?

( )  When every test case has run

( )  When the first bug is found

( )  When the budget is half spent

( )  When residual risk is acceptable

Q4RBT planning

Which is the correct top-down RBT chain?

( )  Goals → risks → indicators → tests

( )  Tests → indicators → risks → goals

( )  Risks → goals → tests → indicators

( )  Indicators → tests → goals → risks

Q5RBT planning

What is the main weakness of bottom-up test planning?

( )  It can miss whole goals or assets

( )  It produces no creative tests

( )  It needs no security expertise

( )  It suffers from checklist syndrome

Q6Static vs dynamic

Which property belongs to static analysis rather than dynamic analysis?

( )  It can sometimes prove a bug is absent

( )  It needs concrete test inputs

( )  It has very few false positives

( )  It observes the runtime environment

Q7SAST

A SAST tool flags 200 issues and 185 turn out not to be real bugs. Those 185 are:

( )  False negatives

( )  False positives

( )  True positives

( )  Residual risks

Q8Code review

Which flaw is manual code review especially good at finding?

( )  Design-level architecture flaws

( )  Missing security checks

( )  Problems in business requirements

( )  Every file in every release

Q9DAST

Which of these is a DAST tool?

( )  SonarQube

( )  OWASP ZAP

( )  Semgrep

( )  GitHub CodeQL

Q10Pen testing

What does OSSTMM provide?

( )  A coverage-guided fuzzing engine

( )  A static analysis rule set

( )  A software bill of materials format

( )  A peer-reviewed pen-testing methodology

Q11Pen testing

Which is a listed limitation of penetration testing?

( )  It cannot find business-logic flaws

( )  It never tests the real environment

( )  It produces many false positives

( )  It happens late, when fixes cost more

Q12Fuzzing

A fuzzer builds its inputs from an RFC that describes the protocol format. Which type is it?

( )  Mutation-based

( )  Evolutionary

( )  Generation-based

( )  Blind

Q13Fuzzing

Which fuzzing approach uses code-coverage feedback and is the modern default (e.g. AFL)?

( )  Mutation-based

( )  Generation-based

( )  Evolutionary

( )  Manual

B

True or false

Q14Pen testing

If a penetration test finds no vulnerabilities, the system can be declared secure.

Q15Levels

Security testing should happen at the unit, integration and system levels.

Q16Ordinary vs security

Security testing uses misuse and abuse cases where ordinary testing uses use cases.

Q17Static vs dynamic

Dynamic analysis can prove that a bug is absent.

Q18SAST

SAST tools can see design-level and domain risks well.

Q19DAST

DAST tools test the running application without needing its source code.

Q20Fuzzing

Mutation-based fuzzing struggles with input formats that contain checksums.

Q21Choosing techniques

Automated SAST and DAST tools can fully replace manual review and penetration testing.

C

Fill in the blank

Q22Big idea

Testing shows the ________ of flaws, not their absence.

 ____

Q23RBT

In risk-based testing, risk = likelihood × ________.

 ____

Q24Static vs dynamic

A real bug that a tool fails to report is a false ________.

 ____

Q25Fuzzing

RFC stands for Request For ________.

 ____

Q26Fuzzing

Google's continuous fuzzing service is called ________.

 ____

D

Matching

Q27Choosing techniques

Match each technique to what it is best at finding.

Manual code review

→
 [choose: — select definition — / Crashes, memory faults and corner cases / Runtime web flaws in a running build / Business-logic flaws and real exploitability / Code-level bugs such as injection sinks / Logic and context flaws, missing checks]

SAST tools

→
 [choose: — select definition — / Crashes, memory faults and corner cases / Runtime web flaws in a running build / Business-logic flaws and real exploitability / Code-level bugs such as injection sinks / Logic and context flaws, missing checks]

DAST tools

→
 [choose: — select definition — / Crashes, memory faults and corner cases / Runtime web flaws in a running build / Business-logic flaws and real exploitability / Code-level bugs such as injection sinks / Logic and context flaws, missing checks]

Penetration testing

→
 [choose: — select definition — / Crashes, memory faults and corner cases / Runtime web flaws in a running build / Business-logic flaws and real exploitability / Code-level bugs such as injection sinks / Logic and context flaws, missing checks]

Fuzzing

→
 [choose: — select definition — / Crashes, memory faults and corner cases / Runtime web flaws in a running build / Business-logic flaws and real exploitability / Code-level bugs such as injection sinks / Logic and context flaws, missing checks]

Q28Fuzzing

Match each fuzzing type to its description.

Mutation-based

→
 [choose: — select definition — / Use coverage feedback to reach new code / Randomly alter known-good inputs / Build inputs from a format specification / A coverage-guided general-purpose fuzzer]

Generation-based

→
 [choose: — select definition — / Use coverage feedback to reach new code / Randomly alter known-good inputs / Build inputs from a format specification / A coverage-guided general-purpose fuzzer]

Evolutionary

→
 [choose: — select definition — / Use coverage feedback to reach new code / Randomly alter known-good inputs / Build inputs from a format specification / A coverage-guided general-purpose fuzzer]

AFL

→
 [choose: — select definition — / Use coverage feedback to reach new code / Randomly alter known-good inputs / Build inputs from a format specification / A coverage-guided general-purpose fuzzer]

E

Short answer and scenarios

Q29Static vs dynamic

Compare static and dynamic analysis in terms of execution, ability to prove absence, and false positives.

____

Q30RBT planning

Explain top-down and bottom-up risk-based test planning, and why the slides recommend combining them.

____

Q31Choosing techniques

Scenario: a team runs only a DAST scan before release and finds nothing. Explain two reasons this is not enough.

____

## Questions with answers (31)

Answer numbers count from 0, matching the numbered options.

### 1

- type: mcq
- text: Which statement captures the main difference between ordinary and security testing?
- opts: 
  0. Security testing checks it does nothing it shouldn't
  1. Security testing only uses automated tools
  2. Ordinary testing uses misuse cases
  3. Ordinary testing focuses on malicious input
- ans: 0
- exp: Ordinary testing checks the software does what it should; security testing checks it does nothing it shouldn't, even under attack.
- tag: Ordinary vs security
- CORRECT ANSWER: Security testing checks it does nothing it shouldn't

### 2

- type: mcq
- text: Verifying that only admins can reach the admin page is an example of:
- opts: Adversarial testing | Fuzz testing | Functional security testing | Bottom-up planning
- ans: 2
- exp: Functional (positive) security testing confirms a mechanism works as specified.
- tag: Approaches
- CORRECT ANSWER: Functional security testing

### 3

- type: mcq
- text: In risk-based testing, when should testing stop?
- opts: 
  0. When every test case has run
  1. When the first bug is found
  2. When the budget is half spent
  3. When residual risk is acceptable
- ans: 3
- exp: RBT tests highest risk first and stops when residual risk reaches an acceptable level.
- tag: RBT
- CORRECT ANSWER: When residual risk is acceptable

### 4

- type: mcq
- text: Which is the correct top-down RBT chain?
- opts: 
  0. Goals → risks → indicators → tests
  1. Tests → indicators → risks → goals
  2. Risks → goals → tests → indicators
  3. Indicators → tests → goals → risks
- ans: 0
- exp: Top-down starts forest-level: goals, then risks, then measurable indicators, then tests.
- tag: RBT planning
- CORRECT ANSWER: Goals → risks → indicators → tests

### 5

- type: mcq
- text: What is the main weakness of bottom-up test planning?
- opts: 
  0. It can miss whole goals or assets
  1. It produces no creative tests
  2. It needs no security expertise
  3. It suffers from checklist syndrome
- ans: 0
- exp: Bottom-up captures creative tests but can miss entire goals; checklist syndrome is the top-down weakness.
- tag: RBT planning
- CORRECT ANSWER: It can miss whole goals or assets

### 6

- type: mcq
- text: Which property belongs to static analysis rather than dynamic analysis?
- opts: 
  0. It can sometimes prove a bug is absent
  1. It needs concrete test inputs
  2. It has very few false positives
  3. It observes the runtime environment
- ans: 0
- exp: Static analysis considers all inputs in summary form and can, in some cases, prove absence; dynamic analysis only proves presence.
- tag: Static vs dynamic
- CORRECT ANSWER: It can sometimes prove a bug is absent

### 7

- type: mcq
- text: A SAST tool flags 200 issues and 185 turn out not to be real bugs. Those 185 are:
- opts: False negatives | False positives | True positives | Residual risks
- ans: 1
- exp: A false positive is flagged but not actually a bug; SAST tools are known for high false-positive rates.
- tag: SAST
- CORRECT ANSWER: False positives

### 8

- type: mcq
- text: Which flaw is manual code review especially good at finding?
- opts: 
  0. Design-level architecture flaws
  1. Missing security checks
  2. Problems in business requirements
  3. Every file in every release
- ans: 1
- exp: Reviewers spot missing code and logic/context errors; design flaws and scaling are listed as weaknesses.
- tag: Code review
- CORRECT ANSWER: Missing security checks

### 9

- type: mcq
- text: Which of these is a DAST tool?
- opts: SonarQube | OWASP ZAP | Semgrep | GitHub CodeQL
- ans: 1
- exp: OWASP ZAP scans the running app; the other three analyze source code (SAST).
- tag: DAST
- CORRECT ANSWER: OWASP ZAP

### 10

- type: mcq
- text: What does OSSTMM provide?
- opts: 
  0. A coverage-guided fuzzing engine
  1. A static analysis rule set
  2. A software bill of materials format
  3. A peer-reviewed pen-testing methodology
- ans: 3
- exp: The Open Source Security Testing Methodology Manual gives a peer-reviewed, repeatable methodology for penetration tests.
- tag: Pen testing
- CORRECT ANSWER: A peer-reviewed pen-testing methodology

### 11

- type: mcq
- text: Which is a listed limitation of penetration testing?
- opts: 
  0. It cannot find business-logic flaws
  1. It never tests the real environment
  2. It produces many false positives
  3. It happens late, when fixes cost more
- ans: 3
- exp: Pen testing comes late in the lifecycle and is costly and slow; it is good at business-logic flaws in the real environment.
- tag: Pen testing
- CORRECT ANSWER: It happens late, when fixes cost more

### 12

- type: mcq
- text: A fuzzer builds its inputs from an RFC that describes the protocol format. Which type is it?
- opts: Mutation-based | Evolutionary | Generation-based | Blind
- ans: 2
- exp: Generation-based (smart) fuzzers construct inputs from a format or protocol specification.
- tag: Fuzzing
- CORRECT ANSWER: Generation-based

### 13

- type: mcq
- text: Which fuzzing approach uses code-coverage feedback and is the modern default (e.g. AFL)?
- opts: Mutation-based | Generation-based | Evolutionary | Manual
- ans: 2
- exp: Evolutionary (coverage-guided) fuzzing evolves inputs that reach new code.
- tag: Fuzzing
- CORRECT ANSWER: Evolutionary

### 14

- type: tf
- text: If a penetration test finds no vulnerabilities, the system can be declared secure.
- ans: false
- exp: Testing shows the presence of flaws, not their absence; no findings does not mean secure.
- tag: Pen testing

### 15

- type: tf
- text: Security testing should happen at the unit, integration and system levels.
- ans: true
- exp: The slides say every level, and especially system level.
- tag: Levels

### 16

- type: tf
- text: Security testing uses misuse and abuse cases where ordinary testing uses use cases.
- ans: true
- exp: That row appears in the ordinary vs security comparison.
- tag: Ordinary vs security

### 17

- type: tf
- text: Dynamic analysis can prove that a bug is absent.
- ans: false
- exp: Dynamic analysis finds real bugs but cannot prove absence; static analysis sometimes can.
- tag: Static vs dynamic

### 18

- type: tf
- text: SAST tools can see design-level and domain risks well.
- ans: false
- exp: SAST is biased to code-level bugs and can't see design or domain risks.
- tag: SAST

### 19

- type: tf
- text: DAST tools test the running application without needing its source code.
- ans: true
- exp: DAST is black-box: it attacks the running app without source code.
- tag: DAST

### 20

- type: tf
- text: Mutation-based fuzzing struggles with input formats that contain checksums.
- ans: true
- exp: Random mutations break checksums, so mutation fuzzing finds mainly shallow bugs there.
- tag: Fuzzing

### 21

- type: tf
- text: Automated SAST and DAST tools can fully replace manual review and penetration testing.
- ans: false
- exp: They complement, but never replace, human review and pen testing.
- tag: Choosing techniques

### 22

- type: fill
- text: Testing shows the ________ of flaws, not their absence.
- ans: presence
- kw: presence
- exp: The chapter's big idea.
- tag: Big idea

### 23

- type: fill
- text: In risk-based testing, risk = likelihood × ________.
- ans: impact
- kw: impact
- exp: Same formula as Chapter 1.
- tag: RBT

### 24

- type: fill
- text: A real bug that a tool fails to report is a false ________.
- ans: negative
- kw: negative
- exp: False negative.
- tag: Static vs dynamic

### 25

- type: fill
- text: RFC stands for Request For ________.
- ans: Comments
- kw: comments
- exp: The internet standards documents smart fuzzers use.
- tag: Fuzzing

### 26

- type: fill
- text: Google's continuous fuzzing service is called ________.
- ans: OSS-Fuzz
- kw: oss-fuzz | ossfuzz | oss fuzz
- exp: OSS-Fuzz.
- tag: Fuzzing

### 27

- type: match
- text: Match each technique to what it is best at finding.
- tag: Choosing techniques
- pairs: 
  0. - term: Manual code review
     - def: Logic and context flaws, missing checks
  1. - term: SAST tools
     - def: Code-level bugs such as injection sinks
  2. - term: DAST tools
     - def: Runtime web flaws in a running build
  3. - term: Penetration testing
     - def: Business-logic flaws and real exploitability
  4. - term: Fuzzing
     - def: Crashes, memory faults and corner cases

### 28

- type: match
- text: Match each fuzzing type to its description.
- tag: Fuzzing
- pairs: 
  0. - term: Mutation-based
     - def: Randomly alter known-good inputs
  1. - term: Generation-based
     - def: Build inputs from a format specification
  2. - term: Evolutionary
     - def: Use coverage feedback to reach new code
  3. - term: AFL
     - def: A coverage-guided general-purpose fuzzer

### 29

- type: short
- text: Compare static and dynamic analysis in terms of execution, ability to prove absence, and false positives.
- kw: without running | while running | absence | presence | false positive
- modelAns: Static analysis examines code without running it, considers all inputs in summary form, can sometimes prove a bug is absent, but over-reports false positives. Dynamic analysis runs the software, sees only exercised paths, proves presence but cannot prove absence, and has fewer false positives.
- tag: Static vs dynamic

### 30

- type: short
- text: Explain top-down and bottom-up risk-based test planning, and why the slides recommend combining them.
- kw: goals | risks | indicators | tests | creative | coverage
- modelAns: Top-down starts from goals, derives risks, measurable indicators and then tests, so nothing important is skipped (but it can be incomplete within a category). Bottom-up brainstorms many tests first and then groups and revises them, capturing creative tests (but it can miss whole goals). Combining them gives top-down coverage plus bottom-up creativity.
- tag: RBT planning

### 31

- type: short
- text: Scenario: a team runs only a DAST scan before release and finds nothing. Explain two reasons this is not enough.
- kw: false negative | only paths | late | sast | review | absence
- modelAns: DAST only sees paths it reaches, so it produces false negatives, and testing never proves absence. It also runs late, when fixes cost more. The team should layer SAST and code review early (every check-in), fuzzing continuously, and pen testing for business logic.
- tag: Choosing techniques
