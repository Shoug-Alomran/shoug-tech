# CS311 Lecture 9 Quiz: Complexity Classes: P, NP, NP-Complete and NP-Hard | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/12-complexity-classes-quiz/complexity-classes-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Complexity Classes: P, NP, NP-Complete and NP-Hard

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 14 questions11 MCQ + 3 short answer17 points35 minutes

### Multiple Choice — Concept Application

Q1
NP stands for:

( )  A. Non-deterministic polynomial time

( )  B. Negative polynomial

( )  C. No polynomial solution

( )  D. Non-polynomial time

Q2
Which statement is correct?

( )  A. Every P problem is also in NP

( )  B. P and NP have no problems in common

( )  C. NP problems can never be solved

( )  D. P contains every NP problem, proven

Q3
An NP-complete problem is:

( )  A. Not in NP

( )  B. In NP and NP-hard

( )  C. Only an optimization problem

( )  D. Always in P

Q4
A problem L is NP-hard if:

( )  A. Every NP problem reduces to it in polynomial time

( )  B. It reduces to every NP problem

( )  C. It can be verified quickly

( )  D. It is in P

Q5
To show S is NP-hard, you reduce:

( )  A. A known NP-complete problem to S

( )  B. S to a known NP-complete problem

( )  C. S to a problem in P

( )  D. S to itself

Q6
Which problem was the first shown to be NP-complete by Cook-Levin?

( )  A. CIRCUIT-SAT

( )  B. Clique

( )  C. Vertex Cover

( )  D. Sorting

Q7
For 3SAT with 4 variables and 3 clauses, the vertex cover size K is:

( )  A. 10

( )  B. 7

( )  C. 12

( )  D. 4

Q8
If one NP-complete problem had a polynomial algorithm:

( )  A. P would be empty

( )  B. NP would be empty

( )  C. P would equal NP

( )  D. Nothing else would change

Q9
A clique is a subset of vertices where:

( )  A. The vertices form a path

( )  B. No two vertices are connected

( )  C. Every edge is touched

( )  D. Every pair is connected

Q10
Facing an NP-complete problem in practice, the slides suggest:

( )  A. Expecting a polynomial exact algorithm

( )  B. Giving up completely

( )  C. Always using greedy for exact answers

( )  D. Approximation algorithms

Q11
3SAT requires each clause to have:

( )  A. 3 variables in the formula overall

( )  B. 3 literals

( )  C. 3 AND operators

( )  D. 3 clauses in total

### Short Answer — Explain and Connect

Q12
State the steps to prove that a problem is NP-complete.

____

Q13
Explain the difference between P and NP.

____

Q14
Why doesn't the O(nW) knapsack algorithm contradict knapsack being NP-complete?

____

## Questions with answers (14)

Answer numbers count from 0, matching the numbered options.

### 1

- q: NP stands for:
- options: 
  0. Non-deterministic polynomial time
  1. Negative polynomial
  2. No polynomial solution
  3. Non-polynomial time
- correct: 0
- why: Slide 11 warns against reading it as non-polynomial.
- CORRECT ANSWER: Non-deterministic polynomial time

### 2

- q: Which statement is correct?
- options: 
  0. Every P problem is also in NP
  1. P and NP have no problems in common
  2. NP problems can never be solved
  3. P contains every NP problem, proven
- correct: 0
- why: P ⊆ NP. Whether P = NP is open.
- CORRECT ANSWER: Every P problem is also in NP

### 3

- q: An NP-complete problem is:
- options: Not in NP | In NP and NP-hard | Only an optimization problem | Always in P
- correct: 1
- why: Slide 14.
- CORRECT ANSWER: In NP and NP-hard

### 4

- q: A problem L is NP-hard if:
- options: 
  0. Every NP problem reduces to it in polynomial time
  1. It reduces to every NP problem
  2. It can be verified quickly
  3. It is in P
- correct: 0
- why: Slide 12. It needn't be in NP at all.
- CORRECT ANSWER: Every NP problem reduces to it in polynomial time

### 5

- q: To show S is NP-hard, you reduce:
- options: 
  0. A known NP-complete problem to S
  1. S to a known NP-complete problem
  2. S to a problem in P
  3. S to itself
- correct: 0
- why: The direction is known → new.
- CORRECT ANSWER: A known NP-complete problem to S

### 6

- q: Which problem was the first shown to be NP-complete by Cook-Levin?
- options: CIRCUIT-SAT | Clique | Vertex Cover | Sorting
- correct: 0
- why: Slides 20 and 21.
- CORRECT ANSWER: CIRCUIT-SAT

### 7

- q: For 3SAT with 4 variables and 3 clauses, the vertex cover size K is:
- options: 10 | 7 | 12 | 4
- correct: 0
- why: K = n + 2m = 4 + 6.
- CORRECT ANSWER: 10

### 8

- q: If one NP-complete problem had a polynomial algorithm:
- options: P would be empty | NP would be empty | P would equal NP | Nothing else would change
- correct: 2
- why: Every NP problem reduces to it.
- CORRECT ANSWER: P would equal NP

### 9

- q: A clique is a subset of vertices where:
- options: 
  0. The vertices form a path
  1. No two vertices are connected
  2. Every edge is touched
  3. Every pair is connected
- correct: 3
- why: Slide 36. Touching every edge is a vertex cover.
- CORRECT ANSWER: Every pair is connected

### 10

- q: Facing an NP-complete problem in practice, the slides suggest:
- options: 
  0. Expecting a polynomial exact algorithm
  1. Giving up completely
  2. Always using greedy for exact answers
  3. Approximation algorithms
- correct: 3
- why: Slide 15.
- CORRECT ANSWER: Approximation algorithms

### 11

- q: 3SAT requires each clause to have:
- options: 3 variables in the formula overall | 3 literals | 3 AND operators | 3 clauses in total
- correct: 1
- why: Each clause has exactly three literals.
- CORRECT ANSWER: 3 literals

### 12

- q: State the steps to prove that a problem is NP-complete.
- keywords: NP | verifier | known | reduce | polynomial
- answer: Show the problem is in NP with a polynomial-time verifier. Pick a known NP-complete problem. Reduce it to the new problem in polynomial time. By transitivity, every NP problem reduces to the new problem, so it is NP-complete.

### 13

- q: Explain the difference between P and NP.
- keywords: solve | verify | polynomial | subset
- answer: P contains problems that can be solved in polynomial time. NP contains problems whose proposed solutions can be verified in polynomial time. Every P problem is also in NP.

### 14

- q: Why doesn't the O(nW) knapsack algorithm contradict knapsack being NP-complete?
- keywords: pseudo-polynomial | W | bits | input size
- answer: O(nW) is pseudo-polynomial: it depends on the numeric value of W, whereas the input size counts the bits needed to write W. So it is not polynomial in the input size.
