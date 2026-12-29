# SE423 · Chapter 7 Quiz — Quality

Course: SE423  
Source: docs/academics/software-engineering/se423/exams/06-quality-quiz/06-quality-quiz.html

## Paper

### Multiple choice
6 points

Pick the best answer.

Q11 ptQA vs QC

A PM sets up the plan of audits, reviews and standards before any deliverable is checked. Later, a QA staff member checks one deliverable against those standards, finds a defect and logs a fix. How should each activity be labeled?

( ) A) Both activities are Quality Assurance, because a QA staff member was the person who performed the check

( ) B) Setting up the plan is Quality Assurance; checking the deliverable and logging the fix is Quality Control

( ) C) Both activities are Quality Control, because standards and reviews are part of ongoing project monitoring

( ) D) Setting up the plan is Quality Control; checking the deliverable and logging the fix is Quality Assurance

Q21 ptSuccess

A project finishes on schedule, under budget and meets every signed-off requirement, yet the customer is unhappy. Was it successful?

( ) A) Yes — meeting schedule, budget and requirements together automatically means success

( ) B) No — finishing under budget shows that part of the scope was never fully delivered

( ) C) No — customer satisfaction is the real goal; schedule, budget and scope are proxies

( ) D) Yes — meeting the signed-off requirements always means the product is high quality

Q31 ptMetrics

A web project has 60 dynamic pages and 15 static pages. What is the customization index C, and what does it say?

( ) A) C = 15 / (60 + 15) = 0.2 — the site is mostly dynamic

( ) B) C = 60 / (60 + 15) = 0.8 — the site is largely static

( ) C) C = 15 / (60 + 15) = 0.2 — the site is largely static

( ) D) C = 60 / 15 = 4.0 — the site is very strongly dynamic

Q41 ptSuccess factors

A retrospective lists “informal, inadequate testing”, “manual design and specification” and “over 30% creep in user requirements”. Which category of factors are these?

( ) A) Risk factors for escalation to the CCB

( ) B) Technology factors on successful projects

( ) C) Technology factors on failed projects

( ) D) Social factors on failed projects

Q51 ptTesting

Which statement about testing is correct?

( ) A) Testing guarantees the product has no defects

( ) B) Testing replaces the need for a QA process

( ) C) Testing is needed only for safety software

( ) D) Testing measures quality but cannot add it

Q61 ptMetrics

“Lines of code produced per developer-month” is which kind of metric?

( ) A) Defect-oriented

( ) B) Size-oriented

( ) C) Customer-oriented

( ) D) Function-oriented

### True or false
4 points

Decide whether each statement is true or false.

Q71 ptQA vs QC

Quality assurance focuses on preventing defects through the process.

( ) True

( ) False

Q81 ptSuccess factors

Executive support and user involvement are both listed as project success factors.

( ) True

( ) False

Q91 ptMetrics

A process metric tells you about the quality of the delivered product.

( ) True

( ) False

Q101 ptQA vs QC

Quality control happens only once, at the end of the project.

( ) True

( ) False

### Matching
2 points

Choose the matching item for each row.

Q112 ptsMeasurement

Match each term to its meaning.

Measure
 [choose: Choose… / The act of collecting a measure / A metric that gives insight into the process or product / A measure relating values, such as defects per KLOC / A number for one attribute, such as 12 defects]

Measurement
 [choose: Choose… / The act of collecting a measure / A metric that gives insight into the process or product / A measure relating values, such as defects per KLOC / A number for one attribute, such as 12 defects]

Metric
 [choose: Choose… / The act of collecting a measure / A metric that gives insight into the process or product / A measure relating values, such as defects per KLOC / A number for one attribute, such as 12 defects]

Indicator
 [choose: Choose… / The act of collecting a measure / A metric that gives insight into the process or product / A measure relating values, such as defects per KLOC / A number for one attribute, such as 12 defects]

### Scenarios
4 points

Read each case, then answer its parts.

Q12 · Scenario · Quality

ShopFast

ShopFast's online store has 48 static pages and 16 dynamic pages. It launched on time and on budget, but customers complain that it does not do what they expected. The team skipped user reviews and the requirements changed weekly.

Q12a1 pt

What is the customization index C?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q12b1 pt

What does that value of C say about the site?

( ) A) Mostly static pages, little customization

( ) B) Exactly balanced between the two types

( ) C) Mostly dynamic pages, heavily customized

( ) D) Nothing, since C needs function points

Q12c · 2 pts

Name two success factors from the chapter that ShopFast was clearly missing.

____

Model answer
User involvement (they skipped user reviews) and firm requirements (they changed every week).

### Short answer
6 points

Answer only what the question asks. Each point it asks for is worth marks.

Q13 · 2 pts

What is the difference between quality assurance and quality control?

____

Model answer
Quality assurance prevents defects by building quality into the process (plans, standards, audits). Quality control monitors the results and checks them against those standards.

Q14 · 4 pts

Name the four traditional criteria for a successful project.

____

Model answer
Delivered on schedule, within budget, meeting its requirements, and with high quality.

0

## Questions with answers (5)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: A PM sets up the plan of audits, reviews and standards before any deliverable is checked. Later, a QA staff member checks one deliverable against those standards, finds a defect and logs a fix. How should each activity be labeled?
     - options: 
       0. Setting up the plan is Quality Assurance; checking the deliverable and logging the fix is Quality Control
       1. Setting up the plan is Quality Control; checking the deliverable and logging the fix is Quality Assurance
       2. Both activities are Quality Assurance, because a QA staff member was the person who performed the check
       3. Both activities are Quality Control, because standards and reviews are part of ongoing project monitoring
     - why: QA builds quality into the process (plans, standards, audits). QC checks results against those standards, whoever performs it.
     - tag: QA vs QC
     - wrong: 
     - CORRECT ANSWER: Setting up the plan is Quality Assurance; checking the deliverable and logging the fix is Quality Control
  1. - type: mcq
     - q: A project finishes on schedule, under budget and meets every signed-off requirement, yet the customer is unhappy. Was it successful?
     - options: 
       0. No — customer satisfaction is the real goal; schedule, budget and scope are proxies
       1. Yes — meeting schedule, budget and requirements together automatically means success
       2. Yes — meeting the signed-off requirements always means the product is high quality
       3. No — finishing under budget shows that part of the scope was never fully delivered
     - why: Schedule, budget and requirements are stand-ins; the customer's satisfaction is what they are meant to predict.
     - tag: Success
     - wrong: 
     - CORRECT ANSWER: No — customer satisfaction is the real goal; schedule, budget and scope are proxies
  2. - type: mcq
     - q: A web project has 60 dynamic pages and 15 static pages. What is the customization index C, and what does it say?
     - options: 
       0. C = 15 / (60 + 15) = 0.2 — the site is mostly dynamic
       1. C = 60 / (60 + 15) = 0.8 — the site is largely static
       2. C = 60 / 15 = 4.0 — the site is very strongly dynamic
       3. C = 15 / (60 + 15) = 0.2 — the site is largely static
     - why: C = Nsp ÷ (Ndp + Nsp). A low value means few static pages, so the site is highly customized (dynamic).
     - tag: Metrics
     - wrong: 
     - CORRECT ANSWER: C = 15 / (60 + 15) = 0.2 — the site is mostly dynamic
  3. - type: mcq
     - q: A retrospective lists “informal, inadequate testing”, “manual design and specification” and “over 30% creep in user requirements”. Which category of factors are these?
     - options: 
       0. Technology factors on failed projects
       1. Social factors on failed projects
       2. Technology factors on successful projects
       3. Risk factors for escalation to the CCB
     - why: These come from the table of technology factors on unsuccessful projects.
     - tag: Success factors
     - wrong: 
     - CORRECT ANSWER: Technology factors on failed projects
  4. - type: mcq
     - q: Which statement about testing is correct?
     - options: 
       0. Testing measures quality but cannot add it
       1. Testing guarantees the product has no defects
       2. Testing replaces the need for a QA process
       3. Testing is needed only for safety software
     - why: Testing finds defects and measures quality; quality has to be built in by the process.
     - tag: Testing
     - wrong: 
     - CORRECT ANSWER: Testing measures quality but cannot add it
  5. - type: mcq
     - q: “Lines of code produced per developer-month” is which kind of metric?
     - options: Size-oriented | Function-oriented | Customer-oriented | Defect-oriented
     - why: Size-oriented metrics normalize by size, such as LOC. Function-oriented metrics use function points.
     - tag: Metrics
     - wrong: 
     - CORRECT ANSWER: Size-oriented

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: Quality assurance focuses on preventing defects through the process.
     - a: true
     - why: QC finds defects in the results; QA prevents them.
     - tag: QA vs QC
  1. - type: tf
     - q: Executive support and user involvement are both listed as project success factors.
     - a: true
     - why: Others include an experienced PM, clear objectives, minimized scope and firm requirements.
     - tag: Success factors
  2. - type: tf
     - q: A process metric tells you about the quality of the delivered product.
     - a: false
     - why: Product metrics describe the product; process metrics describe how the work is done.
     - tag: Metrics
  3. - type: tf
     - q: Quality control happens only once, at the end of the project.
     - a: false
     - why: QC monitors results throughout the project against the standards.
     - tag: QA vs QC

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each term to its meaning.
     - pairs: 
       0. Measure | A number for one attribute, such as 12 defects
       1. Measurement | The act of collecting a measure
       2. Metric | A measure relating values, such as defects per KLOC
       3. Indicator | A metric that gives insight into the process or product
     - extra: 
     - tag: Measurement
     - each: 0.5

### 4

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: ShopFast
     - text: ShopFast's online store has 48 static pages and 16 dynamic pages. It launched on time and on budget, but customers complain that it does not do what they expected. The team skipped user reviews and the requirements changed weekly.
     - parts: 
       0. - type: num
          - q: What is the customization index C?
          - answer: 0.75
          - work: C = 48 ÷ (16 + 48) = 0.75.
          - tol: 0.011
          - pts: 1
       1. - type: mcq
          - q: What does that value of C say about the site?
          - options: 
            0. Mostly static pages, little customization
            1. Mostly dynamic pages, heavily customized
            2. Exactly balanced between the two types
            3. Nothing, since C needs function points
          - why: C near 1 means mostly static pages, so little customization.
          - wrong: 
          - CORRECT ANSWER: Mostly static pages, little customization
       2. - type: short
          - q: Name two success factors from the chapter that ShopFast was clearly missing.
          - rubric: 
            0. 0. User involvement
               1. user | customer involvement | involv
            1. 0. Firm requirements
               1. firm requirement | stable requirement | requirement | scope
            2. 0. Clear objectives
               1. objective | goal
            3. 0. Executive support
               1. executive
            4. 0. Formal methodology
               1. methodolog
          - model: User involvement (they skipped user reviews) and firm requirements (they changed every week).
          - need: 2
          - rows: 3
     - tag: Quality

### 5

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: What is the difference between quality assurance and quality control?
     - rubric: 
       0. 0. QA prevents defects through the process (plans, standards, audits)
          1. prevent | process | plan | standard | audit | before
       1. 0. QC checks the results against the standards
          1. check | inspect | monitor | result | detect | find | deliverable | output
     - model: Quality assurance prevents defects by building quality into the process (plans, standards, audits). Quality control monitors the results and checks them against those standards.
     - rows: 3
  1. - type: short
     - q: Name the four traditional criteria for a successful project.
     - rubric: 
       0. 0. On schedule
          1. schedule | on time | time
       1. 0. Within budget
          1. budget | cost
       2. 0. Meets requirements
          1. requirement | scope | spec
       3. 0. High quality
          1. quality
     - model: Delivered on schedule, within budget, meeting its requirements, and with high quality.
     - rows: 3
