# SE322 · Chapter 8 Quiz — Architecture Evaluation

Course: SE322  
Source: docs/academics/software-engineering/se322/exams/08-architecture-evaluation-quiz/architecture-evaluation-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Architecture Evaluation

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 29 questions24 MCQ + 5 short answer34 points40 minutes

### Multiple Choice — Concept Application

Q1
What is the main goal of architecture evaluation?

( )  A. Replacing testing

( )  B. Approving the project budget

( )  C. A pass/fail grade for the architect and the design team

( )  D. Informed decisions about risks and trade-offs

Q2
When is the cheapest time to fix an architectural mistake?

( )  A. After the first production incident shows the real weakness

( )  B. During user acceptance testing

( )  C. While the architecture is still a document

( )  D. During the annual audit

Q3
Which is a common side benefit of the first evaluation session?

( )  A. Documentation is no longer needed once the evaluation has finished

( )  B. The documented architecture differs from real intent

( )  C. The project budget is usually increased

( )  D. All architectural risks are eliminated

Q4
When should evaluation be repeated?

( )  A. When drivers or the architecture change

( )  B. Only after production failures reveal a problem

( )  C. Every day

( )  D. Never; once is enough

Q5
A question is only about how costly three planned changes will be. Which method fits best?

( )  A. ATAM

( )  B. SAAM

( )  C. STRIDE

( )  D. ARID

Q6
A half-designed shared component must be usable by other teams. Which method fits?

( )  A. ATAM

( )  B. ARID

( )  C. SAAM

( )  D. A post-mortem

Q7
A finished architecture has competing performance and security goals. Which method fits?

( )  A. Code review

( )  B. SAAM

( )  C. ATAM

( )  D. ARID

Q8
How does ATAM relate to SAAM?

( )  A. ATAM extended SAAM to all qualities and trade-offs

( )  B. ATAM evaluates code while SAAM evaluates designs

( )  C. SAAM was created later to replace ATAM

( )  D. They are two names for the same method

Q9
In an ARID session, what do reviewers do that surfaces usability gaps quickly?

( )  A. Write pseudocode using the draft interface

( )  B. Vote on the diagram's notation and colors

( )  C. Rewrite the component from scratch themselves

( )  D. Load-test the component in production

Q10
The number of web-server replicas strongly affects availability and nothing else. It is a…

( )  A. Non-risk

( )  B. Sensitivity point

( )  C. Risk theme

( )  D. Trade-off point

Q11
Raising message-bus encryption improves confidentiality but worsens latency. This is a…

( )  A. Utility tree leaf

( )  B. Sensitivity point

( )  C. Non-risk

( )  D. Trade-off point

Q12
“The failover procedure has never been tested under load” is recorded as a…

( )  A. Non-risk

( )  B. Business driver

( )  C. Sensitivity point

( )  D. Risk

Q13
Why record non-risks?

( )  A. They replace the utility tree in the report

( )  B. They list decisions that will become risks

( )  C. They pad the report to a required length

( )  D. They show which decisions were checked and sound

Q14
Which ATAM phase widens participation to the broader stakeholder group?

( )  A. Phase 0

( )  B. Phase 2

( )  C. Phase 1

( )  D. Phase 3

Q15
Which is an ATAM output?

( )  A. A deployment script for each environment

( )  B. Risks, non-risks, sensitivity and trade-off points

( )  C. The production source code, build scripts, and release notes

( )  D. A signed contract with the vendor

Q16
What does a lightweight ATAM keep?

( )  A. Scenario and trade-off reasoning, less ceremony

( )  B. Nothing but the ATAM name

( )  C. Only the final report, without any of the analysis behind it

( )  D. Only the list of stakeholders

Q17
What is the structure of a utility tree?

( )  A. Utility → attribute → refinement → scenario

( )  B. Module → class → method → line of code

( )  C. Goal → task → subtask → acceptance test

( )  D. Risk → owner → due date → status

Q18
Which utility tree leaves are analyzed first?

( )  A. (H,L): high importance, low difficulty

( )  B. (H,H): high importance, high difficulty

( )  C. (L,H): low importance, high difficulty

( )  D. (L,L): low importance, low difficulty

Q19
In a utility tree rating such as (H, M), what do the two letters represent?

( )  A. Implementation hours and maintenance cost

( )  B. Hazard severity and likelihood of attack

( )  C. Business importance and technical difficulty

( )  D. Cache hit rate and mean response time

Q20
Twelve scenarios are brainstormed but there is time to analyze four. How are they chosen?

( )  A. The architect picks the ones they prefer

( )  B. The four easiest ones are chosen first

( )  C. Stakeholders vote; top scenarios are analyzed

( )  D. They are taken in alphabetical order

Q21
A failover is traced: detect 5 s, drain 3 s, promote 10 s, total 18 s against a 30 s target, with promotion untested. What should the report make visible?

( )  A. That the promotion step is an untested assumption

( )  B. That the requirement is met, so nothing else matters

( )  C. That the target should be raised

( )  D. That heartbeats are unnecessary

Q22
A team claims a 90% cache hit rate with no measurement. How should evaluators record it?

( )  A. As an assumption, with a measurement advised

( )  B. As verified evidence of performance

( )  C. As a non-risk, since caches are standard

( )  D. As a trade-off point for the cache

Q23
What is a risk theme?

( )  A. Related risks grouped by the driver they threaten

( )  B. The list of stakeholders who attended

( )  C. The visual style used in the final report

( )  D. A single untested component that threatens the system's availability

Q24
What should each evaluation finding leave the review with?

( )  A. A new architect assigned to the project

( )  B. An automatic pass

( )  C. A deleted requirement

( )  D. An owner and a follow-up date

### Short Answer — Explain and Connect

Q25
Distinguish a sensitivity point from a trade-off point with examples.

____

Q26
When would you choose ATAM, SAAM, or ARID?

____

Q27
Describe a utility tree and how its leaves are prioritized.

____

Q28
Why must evaluators separate assumptions from evidence?

____

Q29
What is a risk theme and why is it useful?

____

## Questions with answers (29)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What is the main goal of architecture evaluation?
- options: 
  0. Replacing testing
  1. Approving the project budget
  2. A pass/fail grade for the architect and the design team
  3. Informed decisions about risks and trade-offs
- correct: 3
- why: Evaluation is not a beauty contest; it exposes risks, sensitivity points, and trade-offs.
- CORRECT ANSWER: Informed decisions about risks and trade-offs

### 2

- q: When is the cheapest time to fix an architectural mistake?
- options: 
  0. After the first production incident shows the real weakness
  1. During user acceptance testing
  2. While the architecture is still a document
  3. During the annual audit
- correct: 2
- why: A shared database found in review is a design change; after launch it is a migration and a maintenance window.
- CORRECT ANSWER: While the architecture is still a document

### 3

- q: Which is a common side benefit of the first evaluation session?
- options: 
  0. Documentation is no longer needed once the evaluation has finished
  1. The documented architecture differs from real intent
  2. The project budget is usually increased
  3. All architectural risks are eliminated
- correct: 1
- why: Evaluation forces clarity and alignment.
- CORRECT ANSWER: The documented architecture differs from real intent

### 4

- q: When should evaluation be repeated?
- options: 
  0. When drivers or the architecture change
  1. Only after production failures reveal a problem
  2. Every day
  3. Never; once is enough
- correct: 0
- why: Evaluate early and again when the basis for decisions changes.
- CORRECT ANSWER: When drivers or the architecture change

### 5

- q: A question is only about how costly three planned changes will be. Which method fits best?
- options: ATAM | SAAM | STRIDE | ARID
- correct: 1
- why: SAAM focuses on scenario-based modifiability analysis.
- CORRECT ANSWER: SAAM

### 6

- q: A half-designed shared component must be usable by other teams. Which method fits?
- options: ATAM | ARID | SAAM | A post-mortem
- correct: 1
- why: ARID reviews an intermediate design with its future users.
- CORRECT ANSWER: ARID

### 7

- q: A finished architecture has competing performance and security goals. Which method fits?
- options: Code review | SAAM | ATAM | ARID
- correct: 2
- why: ATAM analyzes trade-offs among multiple quality attributes.
- CORRECT ANSWER: ATAM

### 8

- q: How does ATAM relate to SAAM?
- options: 
  0. ATAM extended SAAM to all qualities and trade-offs
  1. ATAM evaluates code while SAAM evaluates designs
  2. SAAM was created later to replace ATAM
  3. They are two names for the same method
- correct: 0
- why: SAAM came first; ATAM added trade-off analysis across qualities.
- CORRECT ANSWER: ATAM extended SAAM to all qualities and trade-offs

### 9

- q: In an ARID session, what do reviewers do that surfaces usability gaps quickly?
- options: 
  0. Write pseudocode using the draft interface
  1. Vote on the diagram's notation and colors
  2. Rewrite the component from scratch themselves
  3. Load-test the component in production
- correct: 0
- why: Active design review makes reviewers use the design, not just read it.
- CORRECT ANSWER: Write pseudocode using the draft interface

### 10

- q: The number of web-server replicas strongly affects availability and nothing else. It is a…
- options: Non-risk | Sensitivity point | Risk theme | Trade-off point
- correct: 1
- why: A sensitivity point affects one quality attribute.
- CORRECT ANSWER: Sensitivity point

### 11

- q: Raising message-bus encryption improves confidentiality but worsens latency. This is a…
- options: Utility tree leaf | Sensitivity point | Non-risk | Trade-off point
- correct: 3
- why: A trade-off point affects multiple qualities and needs an explicit decision.
- CORRECT ANSWER: Trade-off point

### 12

- q: “The failover procedure has never been tested under load” is recorded as a…
- options: Non-risk | Business driver | Sensitivity point | Risk
- correct: 3
- why: Risks are potentially problematic decisions or gaps.
- CORRECT ANSWER: Risk

### 13

- q: Why record non-risks?
- options: 
  0. They replace the utility tree in the report
  1. They list decisions that will become risks
  2. They pad the report to a required length
  3. They show which decisions were checked and sound
- correct: 3
- why: A non-risk shows what was analyzed and why it is acceptable.
- CORRECT ANSWER: They show which decisions were checked and sound

### 14

- q: Which ATAM phase widens participation to the broader stakeholder group?
- options: Phase 0 | Phase 2 | Phase 1 | Phase 3
- correct: 1
- why: Phase 1 works with the core team; phase 2 involves the broader stakeholders; phase 3 delivers the report and follow-up.
- CORRECT ANSWER: Phase 2

### 15

- q: Which is an ATAM output?
- options: 
  0. A deployment script for each environment
  1. Risks, non-risks, sensitivity and trade-off points
  2. The production source code, build scripts, and release notes
  3. A signed contract with the vendor
- correct: 1
- why: Outputs also include analyzed approaches and prioritized scenarios.
- CORRECT ANSWER: Risks, non-risks, sensitivity and trade-off points

### 16

- q: What does a lightweight ATAM keep?
- options: 
  0. Scenario and trade-off reasoning, less ceremony
  1. Nothing but the ATAM name
  2. Only the final report, without any of the analysis behind it
  3. Only the list of stakeholders
- correct: 0
- why: It trims process while retaining the core analysis.
- CORRECT ANSWER: Scenario and trade-off reasoning, less ceremony

### 17

- q: What is the structure of a utility tree?
- options: 
  0. Utility → attribute → refinement → scenario
  1. Module → class → method → line of code
  2. Goal → task → subtask → acceptance test
  3. Risk → owner → due date → status
- correct: 0
- why: Each leaf is a concrete scenario rated by importance and difficulty.
- CORRECT ANSWER: Utility → attribute → refinement → scenario

### 18

- q: Which utility tree leaves are analyzed first?
- options: 
  0. (H,L): high importance, low difficulty
  1. (H,H): high importance, high difficulty
  2. (L,H): low importance, high difficulty
  3. (L,L): low importance, low difficulty
- correct: 1
- why: They carry the most business value and the most architectural uncertainty.
- CORRECT ANSWER: (H,H): high importance, high difficulty

### 19

- q: In a utility tree rating such as (H, M), what do the two letters represent?
- options: 
  0. Implementation hours and maintenance cost
  1. Hazard severity and likelihood of attack
  2. Business importance and technical difficulty
  3. Cache hit rate and mean response time
- correct: 2
- why: Ratings guide which scenarios get detailed analysis.
- CORRECT ANSWER: Business importance and technical difficulty

### 20

- q: Twelve scenarios are brainstormed but there is time to analyze four. How are they chosen?
- options: 
  0. The architect picks the ones they prefer
  1. The four easiest ones are chosen first
  2. Stakeholders vote; top scenarios are analyzed
  3. They are taken in alphabetical order
- correct: 2
- why: Prioritization focuses limited evaluation time.
- CORRECT ANSWER: Stakeholders vote; top scenarios are analyzed

### 21

- q: A failover is traced: detect 5 s, drain 3 s, promote 10 s, total 18 s against a 30 s target, with promotion untested. What should the report make visible?
- options: 
  0. That the promotion step is an untested assumption
  1. That the requirement is met, so nothing else matters
  2. That the target should be raised
  3. That heartbeats are unnecessary
- correct: 0
- why: Tracing a scenario through structures must show where evidence is weak.
- CORRECT ANSWER: That the promotion step is an untested assumption

### 22

- q: A team claims a 90% cache hit rate with no measurement. How should evaluators record it?
- options: 
  0. As an assumption, with a measurement advised
  1. As verified evidence of performance
  2. As a non-risk, since caches are standard
  3. As a trade-off point for the cache
- correct: 0
- why: "We believe" is an assumption; a load test result is evidence.
- CORRECT ANSWER: As an assumption, with a measurement advised

### 23

- q: What is a risk theme?
- options: 
  0. Related risks grouped by the driver they threaten
  1. The list of stakeholders who attended
  2. The visual style used in the final report
  3. A single untested component that threatens the system's availability
- correct: 0
- why: Themes such as "operational readiness is unaddressed" make findings actionable for management.
- CORRECT ANSWER: Related risks grouped by the driver they threaten

### 24

- q: What should each evaluation finding leave the review with?
- options: 
  0. A new architect assigned to the project
  1. An automatic pass
  2. A deleted requirement
  3. An owner and a follow-up date
- correct: 3
- why: Re-evaluation then checks whether mitigation changed the risk profile.
- CORRECT ANSWER: An owner and a follow-up date

### 25

- q: Distinguish a sensitivity point from a trade-off point with examples.
- keywords: one quality | multiple | replica | encrypt | latency
- answer: A sensitivity point affects one quality (replica count → availability). A trade-off point affects several (encryption level → confidentiality up, latency worse).

### 26

- q: When would you choose ATAM, SAAM, or ARID?
- keywords: atam | saam | arid | modifiab | partial
- answer: ATAM for finished architectures with competing qualities; SAAM for modifiability questions about planned changes; ARID for reviewing an intermediate design with its future users.

### 27

- q: Describe a utility tree and how its leaves are prioritized.
- keywords: utility | quality attribute | refinement | scenario | importance
- answer: Utility → quality attribute → refinement → concrete scenario. Each leaf is rated by business importance and architectural difficulty; (H,H) leaves are analyzed first.

### 28

- q: Why must evaluators separate assumptions from evidence?
- keywords: assumption | evidence | measure | load test | believe
- answer: "We believe it is fast enough" is an assumption; a load-test result is evidence. Blurring them hides risk, so assumptions are flagged with recommended measurements.

### 29

- q: What is a risk theme and why is it useful?
- keywords: group | related | business driver | theme | management
- answer: A risk theme groups related risks and maps them to the business driver they endanger, which makes findings actionable for management.
