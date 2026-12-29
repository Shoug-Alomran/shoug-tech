# CS311 Lecture 3 Quiz: Recurrences | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/03-recurrences-quiz/recurrences-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Recurrences

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
Solve T(n) = 2T(n/2) + n.

( )  A. Θ(n lg n)

( )  B. Θ(lg n)

( )  C. Θ(n)

( )  D. Θ(n²)

Q2
Solve T(n) = 9T(n/3) + n.

( )  A. Θ(n log n)

( )  B. Θ(n³)

( )  C. Θ(n)

( )  D. Θ(n²)

Q3
Solve T(n) = 2T(n/2) + n².

( )  A. Θ(n lg n)

( )  B. Θ(n²)

( )  C. Θ(n)

( )  D. Θ(n² lg n)

Q4
Solve T(n) = T(2n/3) + 1.

( )  A. Θ(n^(2/3))

( )  B. Θ(1)

( )  C. Θ(lg n)

( )  D. Θ(n)

Q5
What is the solution of T(n) = T(n−1) + n?

( )  A. O(2ⁿ)

( )  B. O(n log n)

( )  C. O(n)

( )  D. O(n²)

Q6
What is the solution of T(n) = 2T(n−1) + 1?

( )  A. O(n²)

( )  B. O(2ⁿ)

( )  C. O(n log n)

( )  D. O(n)

Q7
The recurrence for binary search is:

( )  A. T(n) = T(n/2) + n

( )  B. T(n) = T(n/2) + c

( )  C. T(n) = 2T(n/2) + c

( )  D. T(n) = T(n−1) + c

Q8
Case 3 of the Master theorem additionally requires:

( )  A. a must be equal to b

( )  B. a·f(n/b) ≤ c·f(n) for some c < 1

( )  C. f(n) must be a polynomial of degree 1

( )  D. n must be a power of 2

Q9
In T(n) = 3T(n/4) + n, what is a?

( )  A. n, the work per call

( )  B. 4, the shrink factor

( )  C. 1, because there is one equation

( )  D. 3, the number of subproblems

Q10
Which recurrence CANNOT be solved directly by the basic Master theorem?

( )  A. T(n) = 3T(n/3) + 1

( )  B. T(n) = 2T(n/2) + n

( )  C. T(n) = 4T(n/2) + n²

( )  D. T(n) = T(n−1) + n

Q11
By the extended theorem, T(n) = 2T(n/2) + n log n is:

( )  A. Θ(n log² n)

( )  B. Θ(n²)

( )  C. Θ(n log n)

( )  D. Θ(n)

Q12
Solving T(n) = 2T(n−1)+1, T(0)=0 gives T(3) =

( )  A. 8

( )  B. 5

( )  C. 7

( )  D. 3

### Short Answer — Explain and Connect

Q13
Use the Master theorem to solve T(n) = 4T(n/2) + n log n. State a, b, the comparison and the case.

____

Q14
Solve T(n) = n + 2T(n/2) by iteration, showing the pattern.

____

Q15
Describe the steps of the substitution method.

____

## Questions with answers (15)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Solve T(n) = 2T(n/2) + n.
- options: Θ(n lg n) | Θ(lg n) | Θ(n) | Θ(n²)
- correct: 0
- why: n^(log₂2) = n ties with f(n), so Case 2 adds a factor of lg n.
- CORRECT ANSWER: Θ(n lg n)

### 2

- q: Solve T(n) = 9T(n/3) + n.
- options: Θ(n log n) | Θ(n³) | Θ(n) | Θ(n²)
- correct: 3
- why: n^(log₃9) = n². f(n) = n is smaller, so Case 1.
- CORRECT ANSWER: Θ(n²)

### 3

- q: Solve T(n) = 2T(n/2) + n².
- options: Θ(n lg n) | Θ(n²) | Θ(n) | Θ(n² lg n)
- correct: 1
- why: f(n) is larger than n, regularity holds with c = 1/2, so Case 3 gives Θ(f(n)).
- CORRECT ANSWER: Θ(n²)

### 4

- q: Solve T(n) = T(2n/3) + 1.
- options: Θ(n^(2/3)) | Θ(1) | Θ(lg n) | Θ(n)
- correct: 2
- why: a = 1, b = 3/2, n⁰ = 1 ties with f(n), so Case 2 gives Θ(lg n).
- CORRECT ANSWER: Θ(lg n)

### 5

- q: What is the solution of T(n) = T(n−1) + n?
- options: O(2ⁿ) | O(n log n) | O(n) | O(n²)
- correct: 3
- why: Summing n + (n−1) + ... + 1 gives n(n+1)/2.
- CORRECT ANSWER: O(n²)

### 6

- q: What is the solution of T(n) = 2T(n−1) + 1?
- options: O(n²) | O(2ⁿ) | O(n log n) | O(n)
- correct: 1
- why: Each level doubles the calls, giving 1 + 2 + 4 + ... + 2^(n−1).
- CORRECT ANSWER: O(2ⁿ)

### 7

- q: The recurrence for binary search is:
- options: T(n) = T(n/2) + n | T(n) = T(n/2) + c | T(n) = 2T(n/2) + c | T(n) = T(n−1) + c
- correct: 1
- why: Only one half is searched, with constant work per call.
- CORRECT ANSWER: T(n) = T(n/2) + c

### 8

- q: Case 3 of the Master theorem additionally requires:
- options: 
  0. a must be equal to b
  1. a·f(n/b) ≤ c·f(n) for some c < 1
  2. f(n) must be a polynomial of degree 1
  3. n must be a power of 2
- correct: 1
- why: That extra check is called the regularity condition.
- CORRECT ANSWER: a·f(n/b) ≤ c·f(n) for some c < 1

### 9

- q: In T(n) = 3T(n/4) + n, what is a?
- options: 
  0. n, the work per call
  1. 4, the shrink factor
  2. 1, because there is one equation
  3. 3, the number of subproblems
- correct: 3
- why: a is the number of subproblems, and b is how much each shrinks.
- CORRECT ANSWER: 3, the number of subproblems

### 10

- q: Which recurrence CANNOT be solved directly by the basic Master theorem?
- options: T(n) = 3T(n/3) + 1 | T(n) = 2T(n/2) + n | T(n) = 4T(n/2) + n² | T(n) = T(n−1) + n
- correct: 3
- why: The Master theorem needs division of n by b. Subtraction doesn't fit.
- CORRECT ANSWER: T(n) = T(n−1) + n

### 11

- q: By the extended theorem, T(n) = 2T(n/2) + n log n is:
- options: Θ(n log² n) | Θ(n²) | Θ(n log n) | Θ(n)
- correct: 0
- why: a = b^k with p = 1 > −1, giving n · log^(p+1) n.
- CORRECT ANSWER: Θ(n log² n)

### 12

- q: Solving T(n) = 2T(n−1)+1, T(0)=0 gives T(3) =
- options: 8 | 5 | 7 | 3
- correct: 2
- why: T(1)=1, T(2)=3, T(3)=7, which matches 2ⁿ − 1.
- CORRECT ANSWER: 7

### 13

- q: Use the Master theorem to solve T(n) = 4T(n/2) + n log n. State a, b, the comparison and the case.
- keywords: a=4 | b=2 | n² | case 1 | Θ(n²)
- answer: a = 4 and b = 2, so n^(log₂4) = n². f(n) = n log n is polynomially smaller, so Case 1 gives T(n) = Θ(n²).

### 14

- q: Solve T(n) = n + 2T(n/2) by iteration, showing the pattern.
- keywords: pattern | 2^i | lg n | n lg n
- answer: After i expansions, T(n) = i·n + 2^i T(n/2^i). The expansion stops at i = lg n, giving n lg n + n T(1), which is Θ(n lg n).

### 15

- q: Describe the steps of the substitution method.
- keywords: guess | induction | hypothesis | constants | prove
- answer: Guess the form of the solution. State the induction goal with an unknown constant. Assume it holds for smaller inputs, substitute, and find values of the constant and n₀ that make the same inequality true.
