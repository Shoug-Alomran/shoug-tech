# SE411 Chapter 1 Quiz: Introduction to Software Construction | Shoug's Digital Garden

Course: SE411  
Source: docs/academics/software-engineering/se411/exams/01-introduction-to-software-construction-quiz/introduction-to-software-construction-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Introduction to Software Construction

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
Which is NOT one of the core activities of software construction?

( )  A. Coding

( )  B. Requirements gathering

( )  C. Verifying

( )  D. Debugging

Q2
According to the slides, the biggest technical risk in software development is:

( )  A. Too many comments

( )  B. Uncontrolled complexity

( )  C. Slow computers

( )  D. Not knowing the syntax

Q3
KISS stands for:

( )  A. Know Important Software Standards

( )  B. Keep Interfaces Small and Separate

( )  C. Keep It Simple and Straightforward

( )  D. Keep Integration Short and Safe

Q4
Returning early when input is invalid, to avoid nesting, is called a:

( )  A. Guard clause

( )  B. Lambda

( )  C. Magic number

( )  D. Merge

Q5
Good comments should mainly explain:

( )  A. The name of each variable

( )  B. The date of each change

( )  C. What each line does

( )  D. Why the code does something

Q6
Which is the best name for a boolean?

( )  A. flag

( )  B. validate

( )  C. v

( )  D. isValid

Q7
A parser transforms text into:

( )  A. Machine code directly

( )  B. A Git commit

( )  C. An abstract syntax tree

( )  D. A unit test

Q8
Which command stages changes for the next commit?

( )  A. git push

( )  B. git clone

( )  C. git add

( )  D. git pull

Q9
User B's push fails because User A pushed first. User B should:

( )  A. Clone the repository again

( )  B. Force the push without merging

( )  C. Delete the repository

( )  D. Pull and merge, then push again

Q10
The main or master branch should hold:

( )  A. Only documentation

( )  B. Each developer's private work

( )  C. Experimental features

( )  D. Production-ready code

Q11
The order of the TDD loop is:

( )  A. Refactor, Red, Green

( )  B. Red, Refactor, Green

( )  C. Green, Red, Refactor

( )  D. Red, Green, Refactor

Q12
Requirement: pass if mark ≥ 50. The AI wrote `mark > 50`. Which test fails?

( )  A. 50

( )  B. 100

( )  C. 49

( )  D. 51

### Short Answer — Explain and Connect

Q13
Explain why boundary testing matters for AI-generated code, using the pass mark example.

____

Q14
Describe what happens when two developers edit the same file and push to a shared Git remote.

____

Q15
List three practices that keep code simple and readable.

____

## Questions with answers (15)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which is NOT one of the core activities of software construction?
- options: Coding | Requirements gathering | Verifying | Debugging
- correct: 1
- why: Requirements gathering happens before construction.
- CORRECT ANSWER: Requirements gathering

### 2

- q: According to the slides, the biggest technical risk in software development is:
- options: Too many comments | Uncontrolled complexity | Slow computers | Not knowing the syntax
- correct: 1
- why: Slide 10.
- CORRECT ANSWER: Uncontrolled complexity

### 3

- q: KISS stands for:
- options: 
  0. Know Important Software Standards
  1. Keep Interfaces Small and Separate
  2. Keep It Simple and Straightforward
  3. Keep Integration Short and Safe
- correct: 2
- why: Slide 13.
- CORRECT ANSWER: Keep It Simple and Straightforward

### 4

- q: Returning early when input is invalid, to avoid nesting, is called a:
- options: Guard clause | Lambda | Magic number | Merge
- correct: 0
- why: Slide 14.
- CORRECT ANSWER: Guard clause

### 5

- q: Good comments should mainly explain:
- options: 
  0. The name of each variable
  1. The date of each change
  2. What each line does
  3. Why the code does something
- correct: 3
- why: Slide 21.
- CORRECT ANSWER: Why the code does something

### 6

- q: Which is the best name for a boolean?
- options: flag | validate | v | isValid
- correct: 3
- why: Booleans read as questions.
- CORRECT ANSWER: isValid

### 7

- q: A parser transforms text into:
- options: Machine code directly | A Git commit | An abstract syntax tree | A unit test
- correct: 2
- why: Slide 24.
- CORRECT ANSWER: An abstract syntax tree

### 8

- q: Which command stages changes for the next commit?
- options: git push | git clone | git add | git pull
- correct: 2
- why: Slide 37.
- CORRECT ANSWER: git add

### 9

- q: User B's push fails because User A pushed first. User B should:
- options: 
  0. Clone the repository again
  1. Force the push without merging
  2. Delete the repository
  3. Pull and merge, then push again
- correct: 3
- why: Slides 39 and 40.
- CORRECT ANSWER: Pull and merge, then push again

### 10

- q: The main or master branch should hold:
- options: Only documentation | Each developer's private work | Experimental features | Production-ready code
- correct: 3
- why: Slide 43.
- CORRECT ANSWER: Production-ready code

### 11

- q: The order of the TDD loop is:
- options: Refactor, Red, Green | Red, Refactor, Green | Green, Red, Refactor | Red, Green, Refactor
- correct: 3
- why: Slide 53.
- CORRECT ANSWER: Red, Green, Refactor

### 12

- q: Requirement: pass if mark ≥ 50. The AI wrote `mark > 50`. Which test fails?
- options: 50 | 100 | 49 | 51
- correct: 0
- why: 50 should pass but `>` excludes it.
- CORRECT ANSWER: 50

### 13

- q: Explain why boundary testing matters for AI-generated code, using the pass mark example.
- keywords: boundary | 50 | >= | fails | edge
- answer: AI code often gets the boundary condition wrong, such as using > instead of >=. Testing 49, 50 and 51 shows that 50 wrongly fails, which reveals the bug exactly at the boundary.

### 14

- q: Describe what happens when two developers edit the same file and push to a shared Git remote.
- keywords: push | fails | pull | merge | sync
- answer: The first push succeeds. The second fails because the remote has changed. The second developer pulls and merges the first one's changes, then pushes successfully, and both sync again.

### 15

- q: List three practices that keep code simple and readable.
- keywords: guard clause | naming | duplication | small | comments
- answer: Use guard clauses to avoid deep nesting, name things to reveal intent, and break code into small methods without duplication.
