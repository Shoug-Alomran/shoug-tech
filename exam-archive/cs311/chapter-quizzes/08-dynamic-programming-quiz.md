# CS311 Lecture 6 Quiz: Dynamic Programming | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/08-dynamic-programming-quiz/dynamic-programming-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Dynamic Programming

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
How do DP subproblems differ from divide-and-conquer subproblems?

( )  A. There is no difference

( )  B. D&C's overlap, while DP's are independent

( )  C. DP's overlap, while D&C's are independent

( )  D. DP's are always larger

Q2
A is 2×3 and B is 3×4. Multiplying A·B costs:

( )  A. 9

( )  B. 24

( )  C. 12

( )  D. 6

Q3
The matrix chain DP runs in:

( )  A. O(2ⁿ) time and O(n²) space

( )  B. O(n log n) time and O(n) space

( )  C. O(n³) time and O(n²) space

( )  D. O(n²) time and O(n) space

Q4
The 0/1 knapsack DP runs in:

( )  A. O(2ⁿ)

( )  B. O(W²)

( )  C. O(n²)

( )  D. O(nW)

Q5
In B[k,w] when item k fits, the value is:

( )  A. max(B[k,w−1], bk)

( )  B. B[k−1,w−wk]

( )  C. max(B[k−1,w], B[k−1,w−wk] + bk)

( )  D. B[k−1,w] + bk

Q6
Comparing B[i,k] with B[i−1,k], a different value means:

( )  A. Item i was taken

( )  B. The table has an error

( )  C. Item i was skipped

( )  D. The capacity is exceeded

Q7
The plain recursive Fibonacci runs in:

( )  A. O(n²)

( )  B. O(log n)

( )  C. O(2ⁿ)

( )  D. O(n)

Q8
Which is NOT one of the three DP ingredients on slide 39?

( )  A. Random pivot selection

( )  B. Subproblem optimality

( )  C. Subproblem overlap

( )  D. Simple subproblems

Q9
With coins {1, 2, 3}, the minimum number of coins to make 5 is:

( )  A. 3

( )  B. 2

( )  C. 1

( )  D. 5

Q10
In matrix chain, s[i,j] stores:

( )  A. The matrix dimensions

( )  B. The minimum cost

( )  C. The best split point k

( )  D. The chain length

Q11
What makes it the "0/1" knapsack?

( )  A. Weights are either 0 or 1

( )  B. The bag holds 0 or 1 items

( )  C. Each item is taken whole or not at all

( )  D. Benefits are binary

Q12
The word "programming" in dynamic programming means:

( )  A. Compiling

( )  B. Recursion

( )  C. Writing code

( )  D. Planning

### Short Answer — Explain and Connect

Q13
Write the recurrence for 0/1 knapsack and explain each case.

____

Q14
Explain the meaning of each term in the matrix chain recurrence.

____

Q15
What two properties must a problem have for DP to apply? Explain them.

____

## Questions with answers (15)

Answer numbers count from 0, matching the numbered options.

### 1

- q: How do DP subproblems differ from divide-and-conquer subproblems?
- options: 
  0. There is no difference
  1. D&C's overlap, while DP's are independent
  2. DP's overlap, while D&C's are independent
  3. DP's are always larger
- correct: 2
- why: Slide 6's comparison.
- CORRECT ANSWER: DP's overlap, while D&C's are independent

### 2

- q: A is 2×3 and B is 3×4. Multiplying A·B costs:
- options: 9 | 24 | 12 | 6
- correct: 1
- why: d × e × f = 2 × 3 × 4.
- CORRECT ANSWER: 24

### 3

- q: The matrix chain DP runs in:
- options: 
  0. O(2ⁿ) time and O(n²) space
  1. O(n log n) time and O(n) space
  2. O(n³) time and O(n²) space
  3. O(n²) time and O(n) space
- correct: 2
- why: Slide 28 states this.
- CORRECT ANSWER: O(n³) time and O(n²) space

### 4

- q: The 0/1 knapsack DP runs in:
- options: O(2ⁿ) | O(W²) | O(n²) | O(nW)
- correct: 3
- why: n rows, W + 1 columns.
- CORRECT ANSWER: O(nW)

### 5

- q: In B[k,w] when item k fits, the value is:
- options: max(B[k,w−1], bk) | B[k−1,w−wk] | max(B[k−1,w], B[k−1,w−wk] + bk) | B[k−1,w] + bk
- correct: 2
- why: The maximum of skipping and taking.
- CORRECT ANSWER: max(B[k−1,w], B[k−1,w−wk] + bk)

### 6

- q: Comparing B[i,k] with B[i−1,k], a different value means:
- options: Item i was taken | The table has an error | Item i was skipped | The capacity is exceeded
- correct: 0
- why: Slides 69 to 73 use this to recover the items.
- CORRECT ANSWER: Item i was taken

### 7

- q: The plain recursive Fibonacci runs in:
- options: O(n²) | O(log n) | O(2ⁿ) | O(n)
- correct: 2
- why: It recomputes overlapping subproblems.
- CORRECT ANSWER: O(2ⁿ)

### 8

- q: Which is NOT one of the three DP ingredients on slide 39?
- options: Random pivot selection | Subproblem optimality | Subproblem overlap | Simple subproblems
- correct: 0
- why: Random pivots belong to quick sort.
- CORRECT ANSWER: Random pivot selection

### 9

- q: With coins {1, 2, 3}, the minimum number of coins to make 5 is:
- options: 3 | 2 | 1 | 5
- correct: 1
- why: 2 + 3.
- CORRECT ANSWER: 2

### 10

- q: In matrix chain, s[i,j] stores:
- options: The matrix dimensions | The minimum cost | The best split point k | The chain length
- correct: 2
- why: It's used to reconstruct the parenthesization.
- CORRECT ANSWER: The best split point k

### 11

- q: What makes it the "0/1" knapsack?
- options: 
  0. Weights are either 0 or 1
  1. The bag holds 0 or 1 items
  2. Each item is taken whole or not at all
  3. Benefits are binary
- correct: 2
- why: xᵢ is 0 or 1.
- CORRECT ANSWER: Each item is taken whole or not at all

### 12

- q: The word "programming" in dynamic programming means:
- options: Compiling | Recursion | Writing code | Planning
- correct: 3
- why: It refers to filling in a table, per slide 3.
- CORRECT ANSWER: Planning

### 13

- q: Write the recurrence for 0/1 knapsack and explain each case.
- keywords: skip | take | weight | max | B
- answer: If item k's weight exceeds w, it can't fit: B[k,w] = B[k−1,w]. Otherwise take the better of skipping it, B[k−1,w], or taking it, B[k−1,w−wk] + bk.

### 14

- q: Explain the meaning of each term in the matrix chain recurrence.
- keywords: left | right | multiply | split | minimum
- answer: For every split point k, the cost is the cost of the left chain m[i,k], plus the right chain m[k+1,j], plus multiplying the two results, p(i−1)·p(k)·p(j). The minimum over all k is the answer.

### 15

- q: What two properties must a problem have for DP to apply? Explain them.
- keywords: optimal substructure | overlapping | subproblems | table
- answer: Optimal substructure: the optimal solution contains optimal solutions to smaller instances. Overlapping subproblems: the same subproblems recur, so storing their solutions avoids recomputation.
