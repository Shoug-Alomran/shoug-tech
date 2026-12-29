# CS311 Lecture 2 Quiz: Analysis of Algorithms | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/02-analysis-of-algorithms-quiz/analysis-of-algorithms-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Analysis of Algorithms

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
What is the complexity of `for(i=1; i<n; i=i*2) { x++; }`?

( )  A. O(n log n)

( )  B. O(log n)

( )  C. O(n)

( )  D. O(√n)

Q2
What is the complexity of two separate, consecutive loops, each running from 0 to n?

( )  A. O(n²)

( )  B. O(n log n)

( )  C. O(n)

( )  D. O(log n)

Q3
`p=0; for(i=1; p<n; i++) p=p+i;` runs in:

( )  A. O(log n)

( )  B. O(√n)

( )  C. O(n)

( )  D. O(n²)

Q4
Exchange sort performs how many comparisons on 6 items?

( )  A. 36

( )  B. 15

( )  C. 6

( )  D. 30

Q5
A loop running n times contains a statement that costs O(log n). Total?

( )  A. O(n + log n)

( )  B. O(n log n)

( )  C. O(log n)

( )  D. O(n²)

Q6
In `while (i <= n)` with i from 1, how many times does the test run?

( )  A. 2n

( )  B. n + 1

( )  C. n − 1

( )  D. n

Q7
Timing doubles from 6.4 s to 51.1 s as n doubles from 4,000 to 8,000. Likely order?

( )  A. n log n

( )  B. n²

( )  C. n

( )  D. n³

Q8
Average comparisons for sequential search when x is present, with all positions equally likely:

( )  A. n/4

( )  B. log n

( )  C. (n + 1)/2

( )  D. n

Q9
1 + 2 + ... + 100 equals:

( )  A. 5,050

( )  B. 10,000

( )  C. 4,950

( )  D. 5,000

Q10
`for(i=0;i<n;i++) for(j=0;j<i;j++) x++;` executes x++ how many times?

( )  A. n(n+1)

( )  B. n(n−1)/2

( )  C. n²

( )  D. n

Q11
A recursive function does `f(n/2) + f(n/2)` plus constant work. Its complexity is:

( )  A. O(n)

( )  B. O(log n)

( )  C. O(n log n)

( )  D. O(2ⁿ)

Q12
Which rule applies to `if (a) O(1) else O(n)` in worst-case analysis?

( )  A. O(n²): multiply the branches

( )  B. O(n + 1): both branches always run

( )  C. O(1): take the smaller branch

( )  D. O(n): test plus the larger branch

### Short Answer — Explain and Connect

Q13
Find the complexity of `for(i=0;i<n;i++) for(j=1;j<n;j=j*2) x++;` and justify it.

____

Q14
State the four general rules for estimating running time.

____

Q15
Explain how you would predict the runtime of 3-Sum at n = 16,000 from slide 8.

____

## Questions with answers (15)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What is the complexity of `for(i=1; i<n; i=i*2) { x++; }`?
- options: O(n log n) | O(log n) | O(n) | O(√n)
- correct: 1
- why: i takes values 1, 2, 4, 8..., so it reaches n after log₂ n steps.
- CORRECT ANSWER: O(log n)

### 2

- q: What is the complexity of two separate, consecutive loops, each running from 0 to n?
- options: O(n²) | O(n log n) | O(n) | O(log n)
- correct: 2
- why: Consecutive statements add: n + n = 2n, which is O(n).
- CORRECT ANSWER: O(n)

### 3

- q: `p=0; for(i=1; p<n; i++) p=p+i;` runs in:
- options: O(log n) | O(√n) | O(n) | O(n²)
- correct: 1
- why: p equals k(k+1)/2 after k iterations, so k is about √(2n).
- CORRECT ANSWER: O(√n)

### 4

- q: Exchange sort performs how many comparisons on 6 items?
- options: 36 | 15 | 6 | 30
- correct: 1
- why: n(n−1)/2 = 6 × 5 / 2 = 15.
- CORRECT ANSWER: 15

### 5

- q: A loop running n times contains a statement that costs O(log n). Total?
- options: O(n + log n) | O(n log n) | O(log n) | O(n²)
- correct: 1
- why: A statement inside a loop is multiplied by the number of iterations.
- CORRECT ANSWER: O(n log n)

### 6

- q: In `while (i <= n)` with i from 1, how many times does the test run?
- options: 2n | n + 1 | n − 1 | n
- correct: 1
- why: The final failing test counts, so one more than the body's n executions.
- CORRECT ANSWER: n + 1

### 7

- q: Timing doubles from 6.4 s to 51.1 s as n doubles from 4,000 to 8,000. Likely order?
- options: n log n | n² | n | n³
- correct: 3
- why: The ratio is about 8, and 2³ = 8.
- CORRECT ANSWER: n³

### 8

- q: Average comparisons for sequential search when x is present, with all positions equally likely:
- options: n/4 | log n | (n + 1)/2 | n
- correct: 2
- why: The average of positions 1 through n is (n+1)/2.
- CORRECT ANSWER: (n + 1)/2

### 9

- q: 1 + 2 + ... + 100 equals:
- options: 5,050 | 10,000 | 4,950 | 5,000
- correct: 0
- why: n(n+1)/2 = 100 × 101 / 2 = 5,050.
- CORRECT ANSWER: 5,050

### 10

- q: `for(i=0;i<n;i++) for(j=0;j<i;j++) x++;` executes x++ how many times?
- options: n(n+1) | n(n−1)/2 | n² | n
- correct: 1
- why: j runs 0, 1, ..., n−1 times across the outer iterations, summing to n(n−1)/2.
- CORRECT ANSWER: n(n−1)/2

### 11

- q: A recursive function does `f(n/2) + f(n/2)` plus constant work. Its complexity is:
- options: O(n) | O(log n) | O(n log n) | O(2ⁿ)
- correct: 0
- why: T(n) = 2T(n/2) + c. The recursion tree's levels sum to about 2n nodes.
- CORRECT ANSWER: O(n)

### 12

- q: Which rule applies to `if (a) O(1) else O(n)` in worst-case analysis?
- options: 
  0. O(n²): multiply the branches
  1. O(n + 1): both branches always run
  2. O(1): take the smaller branch
  3. O(n): test plus the larger branch
- correct: 3
- why: Slide 16: never more than the test plus the larger of the two.
- CORRECT ANSWER: O(n): test plus the larger branch

### 13

- q: Find the complexity of `for(i=0;i<n;i++) for(j=1;j<n;j=j*2) x++;` and justify it.
- keywords: n | log | multiply | nested | inner
- answer: The outer loop runs n times and the inner loop doubles j, so it runs log n times. Nested loops multiply, giving O(n log n).

### 14

- q: State the four general rules for estimating running time.
- keywords: loop | nested | consecutive | if | larger
- answer: A loop costs its body times its iterations. Nested loops multiply all their sizes. Consecutive statements add. If/else costs the test plus the larger of the two branches.

### 15

- q: Explain how you would predict the runtime of 3-Sum at n = 16,000 from slide 8.
- keywords: doubling | ratio | 8 | cubic | 409
- answer: Each doubling of n multiplies time by about 8, which suggests cubic growth. So 51.1 × 8 gives around 409 seconds at n = 16,000.
