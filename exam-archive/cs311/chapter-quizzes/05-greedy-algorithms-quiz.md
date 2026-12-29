# CS311 Lecture 5.1 Quiz: Greedy Algorithms | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/05-greedy-algorithms-quiz/greedy-algorithms-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Greedy Algorithms

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
Which set of properties must each greedy choice have?

( )  A. Recursive, overlapping, optimal

( )  B. Feasible, globally optimal, revocable

( )  C. Random, feasible, reversible

( )  D. Feasible, locally optimal, irrevocable

Q2
With coins 1, 7, 10, what does greedy use to make 15?

( )  A. 6 coins

( )  B. 5 coins

( )  C. 3 coins

( )  D. 2 coins

Q3
The greedy rule for fractional knapsack takes items by:

( )  A. Original order

( )  B. Lowest weight

( )  C. Highest benefit-to-weight ratio

( )  D. Highest benefit

Q4
For slide 14's items and capacity 10 ml, the maximum benefit is:

( )  A. $122

( )  B. $102

( )  C. $124

( )  D. $132

Q5
Fractional knapsack by greedy takes:

( )  A. O(n log n)

( )  B. O(nW)

( )  C. O(n²)

( )  D. O(2ⁿ)

Q6
Which problem can greedy solve optimally?

( )  A. Fractional knapsack

( )  B. General coin change

( )  C. Travelling salesman

( )  D. 0/1 knapsack

Q7
Deadline scheduling first sorts jobs by:

( )  A. Profit, in increasing order

( )  B. Deadline, in increasing order

( )  C. Job number

( )  D. Profit, in non-increasing order

Q8
Nine jobs total 102 minutes on 3 processors. The lowest possible completion time is:

( )  A. 35 minutes

( )  B. 40 minutes

( )  C. 34 minutes

( )  D. 102 minutes

Q9
A greedy algorithm at each step:

( )  A. Solves all overlapping subproblems

( )  B. Backtracks when a choice is bad

( )  C. Tries every possible option

( )  D. Takes the best option available now

Q10
The nearest-neighbour rule for travelling salesman:

( )  A. Always finds the shortest tour

( )  B. Fails to produce any tour

( )  C. Requires dynamic programming

( )  D. Produces a tour that may not be shortest

### Short Answer — Explain and Connect

Q11
Give a counterexample showing that greedy change-making isn't always optimal.

____

Q12
Explain why the greedy strategy is optimal for fractional knapsack.

____

Q13
Schedule jobs with deadlines 2, 1, 2 and profits 50, 40, 30 to maximize profit.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which set of properties must each greedy choice have?
- options: 
  0. Recursive, overlapping, optimal
  1. Feasible, globally optimal, revocable
  2. Random, feasible, reversible
  3. Feasible, locally optimal, irrevocable
- correct: 3
- why: Slide 9 lists these three properties.
- CORRECT ANSWER: Feasible, locally optimal, irrevocable

### 2

- q: With coins 1, 7, 10, what does greedy use to make 15?
- options: 6 coins | 5 coins | 3 coins | 2 coins
- correct: 0
- why: 10 + five 1s. The optimum 7 + 7 + 1 uses 3.
- CORRECT ANSWER: 6 coins

### 3

- q: The greedy rule for fractional knapsack takes items by:
- options: Original order | Lowest weight | Highest benefit-to-weight ratio | Highest benefit
- correct: 2
- why: That ratio is the item's value per unit of weight.
- CORRECT ANSWER: Highest benefit-to-weight ratio

### 4

- q: For slide 14's items and capacity 10 ml, the maximum benefit is:
- options: $122 | $102 | $124 | $132
- correct: 2
- why: 50 + 40 + 30 + 4 = 124.
- CORRECT ANSWER: $124

### 5

- q: Fractional knapsack by greedy takes:
- options: O(n log n) | O(nW) | O(n²) | O(2ⁿ)
- correct: 0
- why: The sort dominates the running time.
- CORRECT ANSWER: O(n log n)

### 6

- q: Which problem can greedy solve optimally?
- options: Fractional knapsack | General coin change | Travelling salesman | 0/1 knapsack
- correct: 0
- why: Partial items make the ratio rule optimal. The other three can fail.
- CORRECT ANSWER: Fractional knapsack

### 7

- q: Deadline scheduling first sorts jobs by:
- options: 
  0. Profit, in increasing order
  1. Deadline, in increasing order
  2. Job number
  3. Profit, in non-increasing order
- correct: 3
- why: High-profit jobs are considered first.
- CORRECT ANSWER: Profit, in non-increasing order

### 8

- q: Nine jobs total 102 minutes on 3 processors. The lowest possible completion time is:
- options: 35 minutes | 40 minutes | 34 minutes | 102 minutes
- correct: 2
- why: 102 / 3 = 34, and the slide's best schedule reaches it.
- CORRECT ANSWER: 34 minutes

### 9

- q: A greedy algorithm at each step:
- options: 
  0. Solves all overlapping subproblems
  1. Backtracks when a choice is bad
  2. Tries every possible option
  3. Takes the best option available now
- correct: 3
- why: It ignores the future. Backtracking is a different strategy.
- CORRECT ANSWER: Takes the best option available now

### 10

- q: The nearest-neighbour rule for travelling salesman:
- options: 
  0. Always finds the shortest tour
  1. Fails to produce any tour
  2. Requires dynamic programming
  3. Produces a tour that may not be shortest
- correct: 3
- why: On slide 20 it costs 16, while the best tour costs 14.
- CORRECT ANSWER: Produces a tour that may not be shortest

### 11

- q: Give a counterexample showing that greedy change-making isn't always optimal.
- keywords: coins | greedy | optimal | fewer | example
- answer: With coins 1, 7 and 10 making 15, greedy takes 10 and five 1s, which is 6 coins. The optimal solution 7 + 7 + 1 uses only 3 coins.

### 12

- q: Explain why the greedy strategy is optimal for fractional knapsack.
- keywords: ratio | swap | higher | better | contradiction
- answer: If a better solution used less of a high-ratio item and more of a lower-ratio item, swapping some of the lower-ratio item for the higher-ratio one would increase the benefit, which contradicts it being optimal.

### 13

- q: Schedule jobs with deadlines 2, 1, 2 and profits 50, 40, 30 to maximize profit.
- keywords: sort | profit | feasible | jobs | 90
- answer: Sorted by profit: job 1 (50), job 2 (40), job 3 (30). Accept 1. Accept 2 as sequence [2, 1]. Job 3 has no free slot within its deadline. Total profit is 90.
