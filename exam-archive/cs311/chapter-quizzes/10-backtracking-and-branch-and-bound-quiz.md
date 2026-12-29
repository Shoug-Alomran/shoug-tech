# CS311 Lecture 7 Quiz: Backtracking and Branch and Bound | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/10-backtracking-and-branch-and-bound-quiz/backtracking-and-branch-and-bound-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Backtracking and Branch and Bound

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
Backtracking explores the state-space tree using:

( )  A. Breadth-first search only

( )  B. Random order

( )  C. Depth-first search

( )  D. Best-first search only

Q2
What happens at a non-promising node?

( )  A. It is expanded first

( )  B. It is marked as a solution

( )  C. The subtree below it is pruned

( )  D. The search restarts

Q3
Which is a solution to 4 queens, written as the column per row?

( )  A. [1, 3, 2, 4]

( )  B. [1, 2, 3, 4]

( )  C. [2, 4, 1, 3]

( )  D. [4, 3, 2, 1]

Q4
Graph colouring on n nodes with m colours has how many unpruned possibilities?

( )  A. 2ᵐ

( )  B. nᵐ

( )  C. mⁿ

( )  D. m × n

Q5
Branch and bound is used for:

( )  A. Sorting problems

( )  B. Only depth-first traversal

( )  C. Non-optimization problems only

( )  D. Optimization problems only

Q6
In a minimization problem, a node is pruned when:

( )  A. Its lower bound is no better than the best so far

( )  B. Its lower bound is the smallest so far

( )  C. It is the root

( )  D. It has no parent

Q7
The TSP lower bound uses, for each vertex:

( )  A. The single most expensive edge

( )  B. The two cheapest incident edges

( )  C. The degree of the vertex

( )  D. All incident edges

Q8
Sum of the two cheapest edges per vertex is 28. The lower bound is:

( )  A. 7

( )  B. 14

( )  C. 56

( )  D. 28

Q9
On the 50 lb knapsack from slide 30, the best load found by exhaustive search is:

( )  A. 50 lb

( )  B. 47 lb

( )  C. 45 lb

( )  D. 49 lb

Q10
A key difference between branch and bound and backtracking is:

( )  A. Backtracking is only for optimization

( )  B. Backtracking uses bounds

( )  C. Branch and bound doesn't use a tree

( )  D. Branch and bound isn't restricted to DFS

### Short Answer — Explain and Connect

Q11
Explain how branch and bound decides whether to expand a node.

____

Q12
Describe the state-space tree used in backtracking.

____

Q13
Run backtracking to 3-colour a triangle with vertices 0, 1, 2. Give the colouring.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Backtracking explores the state-space tree using:
- options: Breadth-first search only | Random order | Depth-first search | Best-first search only
- correct: 2
- why: Slide 10.
- CORRECT ANSWER: Depth-first search

### 2

- q: What happens at a non-promising node?
- options: 
  0. It is expanded first
  1. It is marked as a solution
  2. The subtree below it is pruned
  3. The search restarts
- correct: 2
- why: Search backs up to the parent.
- CORRECT ANSWER: The subtree below it is pruned

### 3

- q: Which is a solution to 4 queens, written as the column per row?
- options: [1, 3, 2, 4] | [1, 2, 3, 4] | [2, 4, 1, 3] | [4, 3, 2, 1]
- correct: 2
- why: Others share a column, or a diagonal.
- CORRECT ANSWER: [2, 4, 1, 3]

### 4

- q: Graph colouring on n nodes with m colours has how many unpruned possibilities?
- options: 2ᵐ | nᵐ | mⁿ | m × n
- correct: 2
- why: Each of n nodes can take any of m colours.
- CORRECT ANSWER: mⁿ

### 5

- q: Branch and bound is used for:
- options: 
  0. Sorting problems
  1. Only depth-first traversal
  2. Non-optimization problems only
  3. Optimization problems only
- correct: 3
- why: Slide 37.
- CORRECT ANSWER: Optimization problems only

### 6

- q: In a minimization problem, a node is pruned when:
- options: 
  0. Its lower bound is no better than the best so far
  1. Its lower bound is the smallest so far
  2. It is the root
  3. It has no parent
- correct: 0
- why: It can't improve on what you already have.
- CORRECT ANSWER: Its lower bound is no better than the best so far

### 7

- q: The TSP lower bound uses, for each vertex:
- options: 
  0. The single most expensive edge
  1. The two cheapest incident edges
  2. The degree of the vertex
  3. All incident edges
- correct: 1
- why: A tour enters and leaves every vertex.
- CORRECT ANSWER: The two cheapest incident edges

### 8

- q: Sum of the two cheapest edges per vertex is 28. The lower bound is:
- options: 7 | 14 | 56 | 28
- correct: 1
- why: Half the sum, since each edge is counted from both ends.
- CORRECT ANSWER: 14

### 9

- q: On the 50 lb knapsack from slide 30, the best load found by exhaustive search is:
- options: 50 lb | 47 lb | 45 lb | 49 lb
- correct: 3
- why: 22 + 22 + 5.
- CORRECT ANSWER: 49 lb

### 10

- q: A key difference between branch and bound and backtracking is:
- options: 
  0. Backtracking is only for optimization
  1. Backtracking uses bounds
  2. Branch and bound doesn't use a tree
  3. Branch and bound isn't restricted to DFS
- correct: 3
- why: Slide 37.
- CORRECT ANSWER: Branch and bound isn't restricted to DFS

### 11

- q: Explain how branch and bound decides whether to expand a node.
- keywords: bound | best so far | promising | prune | compare
- answer: It computes a bound on the best value reachable from the node. If the bound is better than the best solution so far, the node is promising and expanded; otherwise it is pruned.

### 12

- q: Describe the state-space tree used in backtracking.
- keywords: root | node | choice | promising | prune
- answer: The root is the initial state, and each node represents a partial solution built from choices so far. Promising nodes are explored further, and non-promising ones are pruned.

### 13

- q: Run backtracking to 3-colour a triangle with vertices 0, 1, 2. Give the colouring.
- keywords: adjacent | different | red | green | blue
- answer: Vertex 0 takes red. Vertex 1 is adjacent to 0, so green. Vertex 2 is adjacent to both, so it takes blue. All three colours are needed.
