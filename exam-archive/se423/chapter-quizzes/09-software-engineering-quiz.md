# SE423 · Chapter 2 (old) Quiz — Software Engineering

Course: SE423  
Source: docs/academics/software-engineering/se423/exams/09-software-engineering-quiz/09-software-engineering-quiz.html

## Paper

### Multiple choice
7 points

Pick the best answer.

Q11 ptLifecycles

A regulated safety project has stable requirements and needs formally planned phase gates for its auditors. Which lifecycle fits best?

( ) A) Agile / adaptive

( ) B) Incremental

( ) C) Spiral

( ) D) Waterfall / predictive

Q21 ptCI/CD

A pipeline automatically deploys every passing change to staging, but a person must approve each release to production. Which practice is this?

( ) A) Continuous delivery

( ) B) DevOps culture alone

( ) C) Continuous deployment

( ) D) Continuous integration

Q31 ptScrum

On a Scrum team, who is responsible for the team's effectiveness and for removing impediments?

( ) A) Scrum Master

( ) B) Project Manager

( ) C) Developers

( ) D) Product Owner

Q41 ptLifecycles

A large, high-risk system needs risk-driven cycles with prototypes before committing more money. Which lifecycle is built for this?

( ) A) Iterative

( ) B) Incremental

( ) C) Spiral

( ) D) Waterfall

Q51 ptV&V

A QA engineer checks that every implemented feature matches the written specification. Which activity is this?

( ) A) Specification

( ) B) Verification

( ) C) Validation

( ) D) Evolution

Q61 ptProduct, project, process

Which of these is a process rather than a product or a project?

( ) A) Building version 2 by June

( ) B) The release notes document

( ) C) The mobile banking app itself

( ) D) The team's code review workflow

Q71 ptPDCA

A team tries a new review checklist on one squad for two weeks and collects defect data. Which PDCA step is this?

( ) A) Plan

( ) B) Act

( ) C) Do

( ) D) Check

### True or false
4 points

Decide whether each statement is true or false.

Q81 ptV&V

Validation asks “did we build the right product?”

( ) True

( ) False

Q91 ptLifecycles

Iterative and incremental development mean the same thing.

( ) True

( ) False

Q101 ptCI/CD

In continuous deployment, every change that passes the pipeline goes to production automatically.

( ) True

( ) False

Q111 ptLifecycles

Spiral development is a good fit for small, low-risk projects.

( ) True

( ) False

### Matching
2 points

Choose the matching item for each row.

Q122 ptsSE activities

Match each software engineering activity to what it does.

Specification
 [choose: Choose… / Checks the system meets the customer's needs / Changes the system after delivery / Designs and builds the system / Defines what the system must do and its constraints]

Development
 [choose: Choose… / Checks the system meets the customer's needs / Changes the system after delivery / Designs and builds the system / Defines what the system must do and its constraints]

Validation
 [choose: Choose… / Checks the system meets the customer's needs / Changes the system after delivery / Designs and builds the system / Defines what the system must do and its constraints]

Evolution
 [choose: Choose… / Checks the system meets the customer's needs / Changes the system after delivery / Designs and builds the system / Defines what the system must do and its constraints]

### Ordering
2 points

Q132 ptsCI/CD

Put the stages of the CI/CD pipeline in order.

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Commit

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Observe

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Build

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Deploy

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Security checks

 [choose: # / 1 / 2 / 3 / 4 / 5 / 6]
Automated tests

Number the steps 1 to 6.

### Scenarios
4 points

Read each case, then answer its parts.

Q14 · Scenario · DevOps

Pipeline review

A startup's pipeline runs automated tests on every commit and deploys passing builds to staging automatically. The product manager approves each production release. The team already tracks lead time.

Q14a1 pt

Which practice is the team using?

( ) A) Continuous deployment

( ) B) Continuous delivery

( ) C) Continuous integration only

( ) D) Manual releases only

Q14b1 pt

If they removed the approval step so every passing build went live, the practice would become continuous deployment.

( ) True

( ) False

Q14c · 2 pts

Besides lead time, name two of the other DevOps measures.

____

Model answer
Any two of: deployment frequency, change failure rate, time to recover.

### Short answer
7 points

Answer only what the question asks. Each point it asks for is worth marks.

Q15 · 2 pts

Distinguish verification from validation.

____

Model answer
Verification: did we build the product right (does it match its specification)? Validation: did we build the right product (does it meet the user's real needs)?

Q16 · 3 pts

Name the three core project constraints.

____

Model answer
Scope, time (schedule) and cost (budget).

Q17 · 2 pts

Why is iterative development not the same as incremental development?

____

Model answer
Iterative development refines the product through repeated cycles; incremental development delivers it in usable slices, adding a new piece each time.

0

## Questions with answers (6)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: A regulated safety project has stable requirements and needs formally planned phase gates for its auditors. Which lifecycle fits best?
     - options: Waterfall / predictive | Incremental | Spiral | Agile / adaptive
     - why: Stable requirements plus formal gates and traceability point to a predictive (waterfall) life cycle.
     - tag: Lifecycles
     - wrong: 
     - CORRECT ANSWER: Waterfall / predictive
  1. - type: mcq
     - q: A pipeline automatically deploys every passing change to staging, but a person must approve each release to production. Which practice is this?
     - options: Continuous delivery | Continuous integration | Continuous deployment | DevOps culture alone
     - why: Continuous delivery keeps every change releasable; production release stays a human decision.
     - tag: CI/CD
     - wrong: 
     - CORRECT ANSWER: Continuous delivery
  2. - type: mcq
     - q: On a Scrum team, who is responsible for the team's effectiveness and for removing impediments?
     - options: Scrum Master | Product Owner | Developers | Project Manager
     - why: The Scrum Master serves the team by coaching and removing impediments.
     - tag: Scrum
     - wrong: 
     - CORRECT ANSWER: Scrum Master
  3. - type: mcq
     - q: A large, high-risk system needs risk-driven cycles with prototypes before committing more money. Which lifecycle is built for this?
     - options: Spiral | Iterative | Incremental | Waterfall
     - why: Spiral is risk-driven: each loop analyzes risk and often builds a prototype. Its downside is that it is complex to manage.
     - tag: Lifecycles
     - wrong: 
     - CORRECT ANSWER: Spiral
  4. - type: mcq
     - q: A QA engineer checks that every implemented feature matches the written specification. Which activity is this?
     - options: Verification | Validation | Specification | Evolution
     - why: Verification asks “did we build the product right?”, meaning against its spec.
     - tag: V&V
     - wrong: 
     - CORRECT ANSWER: Verification
  5. - type: mcq
     - q: Which of these is a process rather than a product or a project?
     - options: 
       0. The team's code review workflow
       1. The mobile banking app itself
       2. Building version 2 by June
       3. The release notes document
     - why: A process is a repeatable way of working. The app and release notes are products; building v2 by June is a project.
     - tag: Product, project, process
     - wrong: 
     - CORRECT ANSWER: The team's code review workflow
  6. - type: mcq
     - q: A team tries a new review checklist on one squad for two weeks and collects defect data. Which PDCA step is this?
     - options: Do | Plan | Check | Act
     - why: Do runs the experiment on a limited scope and captures evidence. Check compares the results with the hypothesis.
     - tag: PDCA
     - wrong: 
     - CORRECT ANSWER: Do

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: Validation asks “did we build the right product?”
     - a: true
     - why: Validation checks the product is fit for the user's real need.
     - tag: V&V
  1. - type: tf
     - q: Iterative and incremental development mean the same thing.
     - a: false
     - why: Iterative refines the product through repeated cycles; incremental adds usable slices one at a time.
     - tag: Lifecycles
  2. - type: tf
     - q: In continuous deployment, every change that passes the pipeline goes to production automatically.
     - a: true
     - why: That missing human gate is what separates it from continuous delivery.
     - tag: CI/CD
  3. - type: tf
     - q: Spiral development is a good fit for small, low-risk projects.
     - a: false
     - why: Its risk-analysis overhead suits large, high-risk projects.
     - tag: Lifecycles

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each software engineering activity to what it does.
     - pairs: 
       0. Specification | Defines what the system must do and its constraints
       1. Development | Designs and builds the system
       2. Validation | Checks the system meets the customer's needs
       3. Evolution | Changes the system after delivery
     - extra: 
     - tag: SE activities
     - each: 0.5

### 4

- title: Ordering
- short: Ordering
- items: 
  0. - type: order
     - q: Put the stages of the CI/CD pipeline in order.
     - items: Commit | Build | Automated tests | Security checks | Deploy | Observe
     - tag: CI/CD
     - pts: 2

### 5

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: Pipeline review
     - text: A startup's pipeline runs automated tests on every commit and deploys passing builds to staging automatically. The product manager approves each production release. The team already tracks lead time.
     - parts: 
       0. - type: mcq
          - q: Which practice is the team using?
          - options: Continuous delivery | Continuous deployment | Manual releases only | Continuous integration only
          - why: Automatic staging plus a human production gate is continuous delivery.
          - wrong: 
          - CORRECT ANSWER: Continuous delivery
       1. - type: tf
          - q: If they removed the approval step so every passing build went live, the practice would become continuous deployment.
          - a: true
          - why: Continuous deployment releases every passing change automatically.
       2. - type: short
          - q: Besides lead time, name two of the other DevOps measures.
          - rubric: 
            0. 0. Deployment frequency
               1. deployment frequency | deploy frequency | how often | frequency
            1. 0. Change failure rate
               1. failure rate | change fail | failed change
            2. 0. Recovery time
               1. recover | restore | mttr | mean time
          - model: Any two of: deployment frequency, change failure rate, time to recover.
          - need: 2
          - rows: 3
     - tag: DevOps

### 6

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: Distinguish verification from validation.
     - rubric: 
       0. 0. Verification: built the product right / matches the spec
          1. product right | built it right | build it right | spec | specification | requirement
       1. 0. Validation: built the right product / meets user needs
          1. right product | user need | customer need | real need | fit for | what the user | expectation
     - model: Verification: did we build the product right (does it match its specification)? Validation: did we build the right product (does it meet the user's real needs)?
     - rows: 3
  1. - type: short
     - q: Name the three core project constraints.
     - rubric: 
       0. 0. Scope
          1. scope
       1. 0. Time
          1. time | schedule
       2. 0. Cost
          1. cost | budget
     - model: Scope, time (schedule) and cost (budget).
     - rows: 3
  2. - type: short
     - q: Why is iterative development not the same as incremental development?
     - rubric: 
       0. 0. Iterative: refine the same thing through repeated cycles
          1. refin | repeat | rework | improv | revisit | cycle
       1. 0. Incremental: add new usable slices one at a time
          1. slice | piece | add | part | increment | usable | feature by feature
     - model: Iterative development refines the product through repeated cycles; incremental development delivers it in usable slices, adding a new piece each time.
     - rows: 3
