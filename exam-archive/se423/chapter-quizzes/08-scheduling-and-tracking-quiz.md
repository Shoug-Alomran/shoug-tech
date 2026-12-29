# SE423 · Chapter 6.2 Quiz — Scheduling and Tracking

Course: SE423  
Source: docs/academics/software-engineering/se423/exams/08-scheduling-and-tracking-quiz/08-scheduling-and-tracking-quiz.html

## Paper

### Multiple choice
6 points

Pick the best answer.

Q11 ptCritical path

Activities: A (9 days) and B (3) have no predecessors. C (9) needs B. D (5) needs A and B. E (4) needs A and C. What is the shortest project duration, and which chain is critical?

( ) A) 16 days; critical chain = A → C → E

( ) B) 14 days; critical chain = A → D

( ) C) 30 days; critical chain = A → B → C → D → E

( ) D) 16 days; critical chain = B → C → E

Q21 ptWBS

A WBS lists “Requirements”, “Analysis”, “Design” and “Testing” at the top level. Which type is it, and who typically uses it?

( ) A) Process WBS (activity-oriented); typically used by the project manager

( ) B) Product WBS (entity-oriented); typically used by the engineering manager

( ) C) Hybrid WBS (phases plus deliverables); used equally by both managers

( ) D) Product WBS (entity-oriented); typically used by the project manager

Q31 ptCompression

To finish sooner, the team starts coding before the design is fully approved. Which technique is this?

( ) A) Crashing

( ) B) Fast-tracking

( ) C) Resource leveling

( ) D) What-if analysis

Q41 ptCritical chain

Where does the critical chain method place a feeding buffer?

( ) A) At the very end of the project schedule

( ) B) Between each pair of critical activities

( ) C) At the start of every critical activity

( ) D) Where a side chain joins the critical chain

Q51 ptGantt

Which of these is a known limitation of a Gantt chart?

( ) A) It cannot be changed once work has started

( ) B) It cannot show when each task starts and ends

( ) C) It does not always show dependencies between tasks

( ) D) It is hard for most stakeholders to read

Q61 ptBrooks's law

According to Brooks's law, what happens when people are added to a late software project?

( ) A) Its quality improves

( ) B) It becomes even later

( ) C) It finishes on time

( ) D) Its cost goes down

### True or false
5 points

Decide whether each statement is true or false.

Q71 ptSlack

Activities on the critical path have zero slack.

( ) True

( ) False

Q81 ptSlack

Slack can be computed as LS − ES, or equally as LF − EF.

( ) True

( ) False

Q91 ptEarned value

In earned value management, a CPI below 1 means the project is under budget.

( ) True

( ) False

Q101 ptBurndown

A burndown chart plots the work remaining against time.

( ) True

( ) False

Q111 ptCompression

Crashing adds resources to activities that are not on the critical path.

( ) True

( ) False

### Matching
2 points

Choose the matching item for each row.

Q122 ptsEarned value

Match each earned value measure to its formula.

CPI
 [choose: Choose… / AC ÷ EV / EV ÷ PV / EV − PV / EV ÷ AC / EV − AC]

SPI
 [choose: Choose… / AC ÷ EV / EV ÷ PV / EV − PV / EV ÷ AC / EV − AC]

Cost variance
 [choose: Choose… / AC ÷ EV / EV ÷ PV / EV − PV / EV ÷ AC / EV − AC]

Schedule variance
 [choose: Choose… / AC ÷ EV / EV ÷ PV / EV − PV / EV ÷ AC / EV − AC]

One option on the right is not used.

### Ordering
2 points

Q132 ptsWorkflow

Put these project control activities in the order they happen.

 [choose: # / 1 / 2 / 3 / 4]
Scheduling

 [choose: # / 1 / 2 / 3 / 4]
Planning

 [choose: # / 1 / 2 / 3 / 4]
Estimating

 [choose: # / 1 / 2 / 3 / 4]
Tracking

Number the steps 1 to 4.

### Calculations
4 points

Type the number, or the calculation itself.

Q141 ptPERT

PERT: optimistic 2 days, most likely 5 days, pessimistic 14 days. What is the expected time?

 ____ days

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q151 ptEarned value

PV = 200, EV = 160, AC = 128 hours. What is the CPI?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q161 ptEarned value

Same task: PV = 200, EV = 160, AC = 128 hours. What is the SPI?

 ____

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q171 ptPercent complete

450 of the project's 1,500 effort-hours of work are complete. What is the percent complete?

 ____ %

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

### Scenarios
4 points

Read each case, then answer its parts.

Q18 · Scenario · Critical path

Network diagram

A (3 days) starts the project. B (4) and C (2) both need A. D (5) needs both B and C. E (1) needs D.

Q18a1 pt

What is the minimum project duration?

 ____ days

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q18b1 pt

How much slack does activity C have?

 ____ days

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q18c1 pt

Which activities are critical?

( ) A) A, B, D, E

( ) B) B, D, E only

( ) C) A, C, D, E

( ) D) A, B, C, D, E

Q18d1 pt

Shortening C by one day would shorten the project by one day.

( ) True

( ) False

### Short answer
4 points

Answer only what the question asks. Each point it asks for is worth marks.

Q19 · 2 pts

Compare crashing and fast-tracking: what does each one do, and what does each one cost?

____

Model answer
Crashing adds resources to critical-path activities, which costs more money. Fast-tracking runs activities in parallel that were planned in sequence, which adds risk and rework.

Q20 · 2 pts

What does a process WBS list, and what does a product WBS list?

____

Model answer
A process WBS lists the activities or phases (the PM's view). A product WBS lists the deliverables and components being built (engineering's view).

0

## Questions with answers (7)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: Activities: A (9 days) and B (3) have no predecessors. C (9) needs B. D (5) needs A and B. E (4) needs A and C. What is the shortest project duration, and which chain is critical?
     - options: 
       0. 16 days; critical chain = B → C → E
       1. 14 days; critical chain = A → D
       2. 16 days; critical chain = A → C → E
       3. 30 days; critical chain = A → B → C → D → E
     - why: B→C finishes at day 12; E can start at max(9, 12) = 12 and ends at 16. A→D ends at 14, so B→C→E is critical.
     - tag: Critical path
     - wrong: 
     - CORRECT ANSWER: 16 days; critical chain = B → C → E
  1. - type: mcq
     - q: A WBS lists “Requirements”, “Analysis”, “Design” and “Testing” at the top level. Which type is it, and who typically uses it?
     - options: 
       0. Process WBS (activity-oriented); typically used by the project manager
       1. Product WBS (entity-oriented); typically used by the project manager
       2. Product WBS (entity-oriented); typically used by the engineering manager
       3. Hybrid WBS (phases plus deliverables); used equally by both managers
     - why: Activities like these make a process WBS, the PM's view. A product WBS lists the things being built.
     - tag: WBS
     - wrong: 
     - CORRECT ANSWER: Process WBS (activity-oriented); typically used by the project manager
  2. - type: mcq
     - q: To finish sooner, the team starts coding before the design is fully approved. Which technique is this?
     - options: Fast-tracking | Crashing | Resource leveling | What-if analysis
     - why: Fast-tracking overlaps activities that would normally run in sequence, which adds risk and rework.
     - tag: Compression
     - wrong: 
     - CORRECT ANSWER: Fast-tracking
  3. - type: mcq
     - q: Where does the critical chain method place a feeding buffer?
     - options: 
       0. Where a side chain joins the critical chain
       1. At the very end of the project schedule
       2. At the start of every critical activity
       3. Between each pair of critical activities
     - why: Feeding buffers protect the critical chain where other chains join it. The project buffer sits at the end.
     - tag: Critical chain
     - wrong: 
     - CORRECT ANSWER: Where a side chain joins the critical chain
  4. - type: mcq
     - q: Which of these is a known limitation of a Gantt chart?
     - options: 
       0. It does not always show dependencies between tasks
       1. It is hard for most stakeholders to read
       2. It cannot show when each task starts and ends
       3. It cannot be changed once work has started
     - why: Gantt charts are easy to read and update, but they can hide dependencies and the effect of late starts.
     - tag: Gantt
     - wrong: 
     - CORRECT ANSWER: It does not always show dependencies between tasks
  5. - type: mcq
     - q: According to Brooks's law, what happens when people are added to a late software project?
     - options: It becomes even later | It finishes on time | Its cost goes down | Its quality improves
     - why: New people need ramp-up time and add communication paths, which slows the team further.
     - tag: Brooks's law
     - wrong: 
     - CORRECT ANSWER: It becomes even later

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: Activities on the critical path have zero slack.
     - a: true
     - why: Any delay to them delays the whole project.
     - tag: Slack
  1. - type: tf
     - q: Slack can be computed as LS − ES, or equally as LF − EF.
     - a: true
     - why: Both give the same float.
     - tag: Slack
  2. - type: tf
     - q: In earned value management, a CPI below 1 means the project is under budget.
     - a: false
     - why: CPI = EV ÷ AC. Below 1 means more was spent than the work is worth: over budget.
     - tag: Earned value
  3. - type: tf
     - q: A burndown chart plots the work remaining against time.
     - a: true
     - why: Work remaining on the y-axis, time on the x-axis.
     - tag: Burndown
  4. - type: tf
     - q: Crashing adds resources to activities that are not on the critical path.
     - a: false
     - why: Crashing adds resources to critical activities; speeding up others gains nothing.
     - tag: Compression

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each earned value measure to its formula.
     - pairs: 
       0. CPI | EV ÷ AC
       1. SPI | EV ÷ PV
       2. Cost variance | EV − AC
       3. Schedule variance | EV − PV
     - extra: AC ÷ EV
     - tag: Earned value
     - each: 0.5

### 4

- title: Ordering
- short: Ordering
- items: 
  0. - type: order
     - q: Put these project control activities in the order they happen.
     - items: Planning | Estimating | Scheduling | Tracking
     - tag: Workflow
     - pts: 2

### 5

- title: Calculations
- short: Calculations
- note: Type the number, or the calculation itself.
- items: 
  0. - type: num
     - q: PERT: optimistic 2 days, most likely 5 days, pessimistic 14 days. What is the expected time?
     - answer: 6
     - unit: days
     - work: (a + 4m + b) / 6 = (2 + 20 + 14) / 6 = 6 days.
     - tol: 0.02
     - tag: PERT
     - pts: 1
  1. - type: num
     - q: PV = 200, EV = 160, AC = 128 hours. What is the CPI?
     - answer: 1.25
     - work: CPI = EV ÷ AC = 160 ÷ 128 = 1.25 (under budget).
     - tol: 0.011
     - tag: Earned value
     - pts: 1
  2. - type: num
     - q: Same task: PV = 200, EV = 160, AC = 128 hours. What is the SPI?
     - answer: 0.8
     - work: SPI = EV ÷ PV = 160 ÷ 200 = 0.8 (behind schedule).
     - tol: 0.011
     - tag: Earned value
     - pts: 1
  3. - type: num
     - q: 450 of the project's 1,500 effort-hours of work are complete. What is the percent complete?
     - answer: 30
     - unit: %
     - work: 450 ÷ 1500 = 30%.
     - tol: 0.1
     - tag: Percent complete
     - pts: 1

### 6

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: Network diagram
     - text: A (3 days) starts the project. B (4) and C (2) both need A. D (5) needs both B and C. E (1) needs D.
     - parts: 
       0. - type: num
          - q: What is the minimum project duration?
          - answer: 13
          - unit: days
          - work: A–B–D–E = 3 + 4 + 5 + 1 = 13; A–C–D–E = 11.
          - tol: 0
          - pts: 1
       1. - type: num
          - q: How much slack does activity C have?
          - answer: 2
          - unit: days
          - work: C's path is 11 days vs 13 on the critical path, so 2 days of slack.
          - tol: 0
          - pts: 1
       2. - type: mcq
          - q: Which activities are critical?
          - options: A, B, D, E | A, C, D, E | A, B, C, D, E | B, D, E only
          - why: The longest path is A → B → D → E.
          - wrong: 
          - CORRECT ANSWER: A, B, D, E
       3. - type: tf
          - q: Shortening C by one day would shorten the project by one day.
          - a: false
          - why: C is not critical; its path already has 2 days of slack.
     - tag: Critical path

### 7

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: Compare crashing and fast-tracking: what does each one do, and what does each one cost?
     - rubric: 
       0. 0. Crashing adds resources to critical activities
          1. add | resource | people | staff | more
       1. 0. Crashing costs more money
          1. cost | money | expens | budget
       2. 0. Fast-tracking runs activities in parallel
          1. parallel | overlap | same time | concurrent | simultaneous
       3. 0. Fast-tracking adds risk or rework
          1. risk | rework
     - model: Crashing adds resources to critical-path activities, which costs more money. Fast-tracking runs activities in parallel that were planned in sequence, which adds risk and rework.
     - pts: 2
     - rows: 3
  1. - type: short
     - q: What does a process WBS list, and what does a product WBS list?
     - rubric: 
       0. 0. Process WBS: activities or phases
          1. activit | phase | task | process step | what we do
       1. 0. Product WBS: deliverables or components
          1. deliverable | component | entit | thing | part | module | what we build
     - model: A process WBS lists the activities or phases (the PM's view). A product WBS lists the deliverables and components being built (engineering's view).
     - rows: 3
