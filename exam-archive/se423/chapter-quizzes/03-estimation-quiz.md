# SE423 · Chapter 6 Quiz — Estimation

Course: SE423  
Source: docs/academics/software-engineering/se423/exams/03-estimation-quiz/03-estimation-quiz.html

## Paper

### Multiple choice
6 points

Pick the best answer.

Q11 ptMethods

A vendor bids well below the realistic cost of a government contract, planning to recover the loss later through change orders. Which estimation approach and which risk is this?

( ) A) Wideband Delphi, with a failure to reach consensus

( ) B) Priced to win, with the "priced to lose" risk

( ) C) Analogy, with a poorly matched past project

( ) D) Bottom-up, with an incomplete WBS

Q21 ptMethods

Early in a project, with good data from similar past projects, which method fits best?

( ) A) Bottom-up estimation

( ) B) Wideband Delphi

( ) C) Priced to win

( ) D) Estimation by analogy

Q31 ptMethods

Experts estimate alone and anonymously, discuss the differences, then estimate again until they agree. Which method is this?

( ) A) Top-down

( ) B) Expert judgment

( ) C) Wideband Delphi

( ) D) Analogy

Q41 ptCone of uncertainty

What does the cone of uncertainty show?

( ) A) Estimates grow more accurate as the project goes on

( ) B) Effort and duration always change together

( ) C) Estimates grow less accurate as the project goes on

( ) D) Risk exposure peaks in the final project phase

Q51 ptCOCOMO

A 400 KLOC real-time avionics system with tight hardware constraints is which COCOMO mode?

( ) A) Embedded

( ) B) Semi-detached

( ) C) Organic

( ) D) Intermediate

Q61 ptOver vs under

“Work expands to fill the time available” is a danger of which estimation error?

( ) A) Priced to win

( ) B) Double padding only

( ) C) Underestimation

( ) D) Overestimation

### True or false
4 points

Decide whether each statement is true or false.

Q71 ptEffort vs duration

Duration equals effort divided by the number of people working on it.

( ) True

( ) False

Q81 ptMethods

Bottom-up estimation is quick and works well before a WBS exists.

( ) True

( ) False

Q91 ptFunction points

Function points measure size by what the software does for its users, not by its lines of code.

( ) True

( ) False

Q101 ptCOCOMO

In basic COCOMO, development time is calculated directly from KLOC.

( ) True

( ) False

### Matching
2.5 points

Choose the matching item for each row.

Q112.5 ptsMethods

Match each estimation method to its description.

Top-down
 [choose: Choose… / Experienced people estimate from their own knowledge / Based on actual data from a similar past project / The sum of estimates for every task in the WBS / A quick estimate for the whole project from its overall traits / Set by what the customer will pay or the bid needs]

Bottom-up
 [choose: Choose… / Experienced people estimate from their own knowledge / Based on actual data from a similar past project / The sum of estimates for every task in the WBS / A quick estimate for the whole project from its overall traits / Set by what the customer will pay or the bid needs]

Analogy
 [choose: Choose… / Experienced people estimate from their own knowledge / Based on actual data from a similar past project / The sum of estimates for every task in the WBS / A quick estimate for the whole project from its overall traits / Set by what the customer will pay or the bid needs]

Priced to win
 [choose: Choose… / Experienced people estimate from their own knowledge / Based on actual data from a similar past project / The sum of estimates for every task in the WBS / A quick estimate for the whole project from its overall traits / Set by what the customer will pay or the bid needs]

Expert judgment
 [choose: Choose… / Experienced people estimate from their own knowledge / Based on actual data from a similar past project / The sum of estimates for every task in the WBS / A quick estimate for the whole project from its overall traits / Set by what the customer will pay or the bid needs]

### Calculations
2 points

Type the number, or the calculation itself.

Q121 ptThree-point

Three-point estimate: optimistic 4 days, most likely 7 days, pessimistic 16 days. What is the expected duration?

 ____ days

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q131 ptCOCOMO

An organic project is 20 KLOC (a = 2.4, b = 1.05). What is the effort E?

 ____ staff-months

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

### Scenarios
6 points

Read each case, then answer its parts.

Q14 · Scenario · COCOMO by hand

TechNova (Final 242 style)

TechNova is building an organic system estimated at 32 KLOC. Basic COCOMO constants for organic mode: a = 2.4, b = 1.05, c = 2.5, d = 0.38.

Q14a1 pt

Effort E

 ____ staff-months

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q14b1 pt

Development time TDEV

 ____ months

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q14c1 pt

Average staff size

 ____ people

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q14d1 pt

Productivity

 ____ LOC per staff-month

A number or the calculation itself (like 100/10). Small rounding differences are accepted.

Q14e · 2 pts

Name two other estimation techniques you could use to cross-check this COCOMO result.

____

Model answer
Any two, for example analogy with past TechNova projects and a bottom-up estimate from the WBS.

### Short answer
4 points

Answer only what the question asks. Each point it asks for is worth marks.

Q15 · 2 pts

What is the difference between effort and duration?

____

Model answer
Effort is the total amount of work, measured in person-time (person-days or staff-months). Duration is the elapsed working time it takes; duration = effort ÷ people.

Q16 · 2 pts

Give one advantage and one limitation of COCOMO.

____

Model answer
Advantage: it is repeatable and based on historical data, so different people get the same answer. Limitation: it needs a size estimate in lines of code, which is hard to know early, and it ignores factors such as requirement volatility.

0

## Questions with answers (6)

Answer numbers count from 0, matching the numbered options.

### 1

- title: Multiple choice
- short: MCQ
- note: Pick the best answer.
- items: 
  0. - type: mcq
     - q: A vendor bids well below the realistic cost of a government contract, planning to recover the loss later through change orders. Which estimation approach and which risk is this?
     - options: 
       0. Priced to win, with the "priced to lose" risk
       1. Wideband Delphi, with a failure to reach consensus
       2. Analogy, with a poorly matched past project
       3. Bottom-up, with an incomplete WBS
     - why: Priced to win sets the estimate by what wins the bid; underbidding on purpose is its “priced to lose” risk.
     - tag: Methods
     - wrong: 
     - CORRECT ANSWER: Priced to win, with the "priced to lose" risk
  1. - type: mcq
     - q: Early in a project, with good data from similar past projects, which method fits best?
     - options: Estimation by analogy | Bottom-up estimation | Priced to win | Wideband Delphi
     - why: Analogy uses actual historical data and works before a WBS exists. Bottom-up needs a WBS.
     - tag: Methods
     - wrong: 
     - CORRECT ANSWER: Estimation by analogy
  2. - type: mcq
     - q: Experts estimate alone and anonymously, discuss the differences, then estimate again until they agree. Which method is this?
     - options: Wideband Delphi | Expert judgment | Top-down | Analogy
     - why: Wideband Delphi repeats anonymous estimates and group discussion until consensus.
     - tag: Methods
     - wrong: 
     - CORRECT ANSWER: Wideband Delphi
  3. - type: mcq
     - q: What does the cone of uncertainty show?
     - options: 
       0. Estimates grow more accurate as the project goes on
       1. Estimates grow less accurate as the project goes on
       2. Risk exposure peaks in the final project phase
       3. Effort and duration always change together
     - why: Early estimates can be off by 0.25× to 4×; they converge toward 1× as the team learns more.
     - tag: Cone of uncertainty
     - wrong: 
     - CORRECT ANSWER: Estimates grow more accurate as the project goes on
  4. - type: mcq
     - q: A 400 KLOC real-time avionics system with tight hardware constraints is which COCOMO mode?
     - options: Embedded | Organic | Semi-detached | Intermediate
     - why: Embedded: over 300 KLOC, complex, tight constraints. Intermediate is a model level, not a mode.
     - tag: COCOMO
     - wrong: 
     - CORRECT ANSWER: Embedded
  5. - type: mcq
     - q: “Work expands to fill the time available” is a danger of which estimation error?
     - options: Overestimation | Underestimation | Priced to win | Double padding only
     - why: That is Parkinson's law, a risk of estimates that are too generous.
     - tag: Over vs under
     - wrong: 
     - CORRECT ANSWER: Overestimation

### 2

- title: True or false
- short: True/false
- note: Decide whether each statement is true or false.
- items: 
  0. - type: tf
     - q: Duration equals effort divided by the number of people working on it.
     - a: true
     - why: For example 60 person-days with 3 people is 20 working days.
     - tag: Effort vs duration
  1. - type: tf
     - q: Bottom-up estimation is quick and works well before a WBS exists.
     - a: false
     - why: Bottom-up is accurate but slow, and it needs a WBS.
     - tag: Methods
  2. - type: tf
     - q: Function points measure size by what the software does for its users, not by its lines of code.
     - a: true
     - why: They count inputs, outputs, inquiries, files and interfaces.
     - tag: Function points
  3. - type: tf
     - q: In basic COCOMO, development time is calculated directly from KLOC.
     - a: false
     - why: TDEV = c × E^d uses the effort E, which comes from KLOC.
     - tag: COCOMO

### 3

- title: Matching
- short: Matching
- note: Choose the matching item for each row.
- items: 
  0. - type: match
     - q: Match each estimation method to its description.
     - pairs: 
       0. Top-down | A quick estimate for the whole project from its overall traits
       1. Bottom-up | The sum of estimates for every task in the WBS
       2. Analogy | Based on actual data from a similar past project
       3. Priced to win | Set by what the customer will pay or the bid needs
       4. Expert judgment | Experienced people estimate from their own knowledge
     - extra: 
     - tag: Methods
     - each: 0.5

### 4

- title: Calculations
- short: Calculations
- note: Type the number, or the calculation itself.
- items: 
  0. - type: num
     - q: Three-point estimate: optimistic 4 days, most likely 7 days, pessimistic 16 days. What is the expected duration?
     - answer: 8
     - unit: days
     - work: (O + 4M + P) / 6 = (4 + 28 + 16) / 6 = 8 days.
     - tol: 0.02
     - tag: Three-point
     - pts: 1
  1. - type: num
     - q: An organic project is 20 KLOC (a = 2.4, b = 1.05). What is the effort E?
     - answer: 55.7561
     - unit: staff-months
     - work: E = 2.4 × 20^1.05 ≈ 55.8 staff-months.
     - tag: COCOMO
     - pts: 1

### 5

- title: Scenarios
- short: Scenarios
- note: Read each case, then answer its parts.
- items: 
  0. - type: scenario
     - title: TechNova (Final 242 style)
     - text: TechNova is building an organic system estimated at 32 KLOC. Basic COCOMO constants for organic mode: a = 2.4, b = 1.05, c = 2.5, d = 0.38.
     - parts: 
       0. - type: num
          - q: Effort E
          - answer: 91.3311
          - unit: staff-months
          - work: E = 2.4 × 32^1.05 ≈ 91.3 staff-months.
          - pts: 1
       1. - type: num
          - q: Development time TDEV
          - answer: 13.8987
          - unit: months
          - work: TDEV = 2.5 × 91.3^0.38 ≈ 13.9 months.
          - pts: 1
       2. - type: num
          - q: Average staff size
          - answer: 6.5712
          - unit: people
          - work: Staff = E ÷ TDEV = 91.3 ÷ 13.9 ≈ 6.6 people.
          - tol: 0.3
          - pts: 1
       3. - type: num
          - q: Productivity
          - answer: 350.3735
          - unit: LOC per staff-month
          - work: Productivity = LOC ÷ E = 32,000 ÷ 91.3 ≈ 350 LOC per staff-month.
          - tol: 8
          - pts: 1
       4. - type: short
          - q: Name two other estimation techniques you could use to cross-check this COCOMO result.
          - rubric: 
            0. 0. Analogy
               1. analog
            1. 0. Bottom-up / WBS
               1. bottom | wbs
            2. 0. Expert judgment
               1. expert
            3. 0. Wideband Delphi
               1. delphi
            4. 0. Three-point / PERT
               1. three-point | three point | pert
            5. 0. Function points
               1. function point
            6. 0. Top-down
               1. top-down | top down
          - model: Any two, for example analogy with past TechNova projects and a bottom-up estimate from the WBS.
          - need: 2
          - rows: 3
     - tag: COCOMO by hand

### 6

- title: Short answer
- short: Short answer
- note: Answer only what the question asks. Each point it asks for is worth marks.
- items: 
  0. - type: short
     - q: What is the difference between effort and duration?
     - rubric: 
       0. 0. Effort: total work, in person-time
          1. person | staff-month | staff month | man- | work | labor | labour | total
       1. 0. Duration: elapsed calendar or working time
          1. elapsed | calendar | working days | clock | how long | time it takes | schedule
     - model: Effort is the total amount of work, measured in person-time (person-days or staff-months). Duration is the elapsed working time it takes; duration = effort ÷ people.
     - rows: 3
  1. - type: short
     - q: Give one advantage and one limitation of COCOMO.
     - rubric: 
       0. 0. Advantage
          1. repeatab | objective | transparent | historical | easy | simple | calibrat | systematic | quick | formula
       1. 0. Limitation
          1. 0. loc
             1. lines of code
             2. size estimate
             3. early
             4. hard to estimate
             5. ignores
             6. requirement
             7. subjective
             8. inaccurate
             9. depends
             10. language
     - model: Advantage: it is repeatable and based on historical data, so different people get the same answer. Limitation: it needs a size estimate in lines of code, which is hard to know early, and it ignores factors such as requirement volatility.
     - rows: 3
