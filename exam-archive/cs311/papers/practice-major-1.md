# CS311 Practice Major 1 | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/practice-major-1/practice-major-1.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Practice Major 1

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 24 questions20 MCQ + 4 short answer28 points35 minutes

### Multiple Choice — Concept Application

Q1
Which ordering of growth rates is correct, from slowest to fastest?

( )  A. log n, n, √n, n log n, 2ⁿ, n²

( )  B. n, log n, √n, n², n log n, 2ⁿ

( )  C. √n, log n, n, n², n log n, 2ⁿ

( )  D. log n, √n, n, n log n, n², 2ⁿ

Q2
Worst-case comparisons for binary search on 1,024 sorted items?

( )  A. 1,024

( )  B. 10

( )  C. 512

( )  D. 11

Q3
Which is a limitation of experimental analysis?

( )  A. It cannot measure real running time

( )  B. It only works on pseudocode

( )  C. It ignores the input size

( )  D. Results may not apply to inputs you did not test

Q4
Algorithm A takes 100n steps and B takes 0.01n². For very large n:

( )  A. B is faster

( )  B. It depends only on the hardware

( )  C. They take the same time

( )  D. A is faster

Q5
If lim f(n)/g(n) = 0 as n goes to infinity, then:

( )  A. f(n) is o(g(n))

( )  B. f(n) is Θ(g(n))

( )  C. g(n) is o(f(n))

( )  D. f(n) is ω(g(n))

Q6
What is the complexity of `for(i=1; i<n; i=i*2) { x++; }`?

( )  A. O(n log n)

( )  B. O(log n)

( )  C. O(n)

( )  D. O(√n)

Q7
`p=0; for(i=1; p<n; i++) p=p+i;` runs in:

( )  A. O(log n)

( )  B. O(√n)

( )  C. O(n)

( )  D. O(n²)

Q8
A loop running n times contains a statement that costs O(log n). Total?

( )  A. O(n + log n)

( )  B. O(n log n)

( )  C. O(log n)

( )  D. O(n²)

Q9
Average comparisons for sequential search when x is present, with all positions equally likely:

( )  A. n/4

( )  B. log n

( )  C. (n + 1)/2

( )  D. n

Q10
`for(i=0;i<n;i++) for(j=0;j<i;j++) x++;` executes x++ how many times?

( )  A. n(n+1)

( )  B. n(n−1)/2

( )  C. n²

( )  D. n

Q11
Solve T(n) = 2T(n/2) + n.

( )  A. Θ(n lg n)

( )  B. Θ(lg n)

( )  C. Θ(n)

( )  D. Θ(n²)

Q12
Solve T(n) = 2T(n/2) + n².

( )  A. Θ(n lg n)

( )  B. Θ(n²)

( )  C. Θ(n)

( )  D. Θ(n² lg n)

Q13
What is the solution of T(n) = T(n−1) + n?

( )  A. O(2ⁿ)

( )  B. O(n log n)

( )  C. O(n)

( )  D. O(n²)

Q14
Case 3 of the Master theorem additionally requires:

( )  A. a must be equal to b

( )  B. a·f(n/b) ≤ c·f(n) for some c < 1

( )  C. f(n) must be a polynomial of degree 1

( )  D. n must be a power of 2

Q15
Which recurrence CANNOT be solved directly by the basic Master theorem?

( )  A. T(n) = 3T(n/3) + 1

( )  B. T(n) = 2T(n/2) + n

( )  C. T(n) = 4T(n/2) + n²

( )  D. T(n) = T(n−1) + n

Q16
What is the recurrence for merge sort?

( )  A. T(n) = 2T(n/2) + Θ(1)

( )  B. T(n) = 2T(n/2) + Θ(n)

( )  C. T(n) = T(n/2) + Θ(n)

( )  D. T(n) = T(n−1) + Θ(n)

Q17
With the first element as the pivot, quick sort is at its worst when the array is:

( )  A. Randomly shuffled

( )  B. Already sorted or reverse sorted

( )  C. Of even length

( )  D. All different values

Q18
Where does merge sort do most of its work?

( )  A. In the base case

( )  B. In picking the pivot

( )  C. In computing the midpoint

( )  D. In the merge step

Q19
Merging sorted lists of sizes p and q takes:

( )  A. Θ(p + q)

( )  B. Θ(log(p + q))

( )  C. Θ(p × q)

( )  D. Θ(max(p, q)²)

Q20
After a partition step, the pivot is:

( )  A. At the front of the array

( )  B. At the end of the array

( )  C. Still to be placed by combine

( )  D. In its final sorted position

### Short Answer — Explain and Connect

Q21
Prove that 4n² + 6n + 2 is O(n²), stating c and n₀.

____

Q22
Find the complexity of `for(i=0;i<n;i++) for(j=1;j<n;j=j*2) x++;` and justify it.

____

Q23
Use the Master theorem to solve T(n) = 4T(n/2) + n log n. State a, b, the comparison and the case.

____

Q24
Show the first partition of 5 3 8 4 9 1 with the first element as pivot.

____

## Questions with answers (24)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which ordering of growth rates is correct, from slowest to fastest?
- options: 
  0. log n, n, √n, n log n, 2ⁿ, n²
  1. n, log n, √n, n², n log n, 2ⁿ
  2. √n, log n, n, n², n log n, 2ⁿ
  3. log n, √n, n, n log n, n², 2ⁿ
- correct: 3
- why: Slide 25 gives 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ.
- CORRECT ANSWER: log n, √n, n, n log n, n², 2ⁿ

### 2

- q: Worst-case comparisons for binary search on 1,024 sorted items?
- options: 1,024 | 10 | 512 | 11
- correct: 3
- why: lg 1024 + 1 = 10 + 1 = 11, as in the table on slide 16.
- CORRECT ANSWER: 11

### 3

- q: Which is a limitation of experimental analysis?
- options: 
  0. It cannot measure real running time
  1. It only works on pseudocode
  2. It ignores the input size
  3. Results may not apply to inputs you did not test
- correct: 3
- why: Slide 9 lists: must implement it, results may not reflect other inputs, and comparisons need the same environment.
- CORRECT ANSWER: Results may not apply to inputs you did not test

### 4

- q: Algorithm A takes 100n steps and B takes 0.01n². For very large n:
- options: B is faster | It depends only on the hardware | They take the same time | A is faster
- correct: 3
- why: Linear eventually beats quadratic regardless of the constants. The crossover is at n = 10,000.
- CORRECT ANSWER: A is faster

### 5

- q: If lim f(n)/g(n) = 0 as n goes to infinity, then:
- options: f(n) is o(g(n)) | f(n) is Θ(g(n)) | g(n) is o(f(n)) | f(n) is ω(g(n))
- correct: 0
- why: Little-o means f becomes insignificant relative to g.
- CORRECT ANSWER: f(n) is o(g(n))

### 6

- q: What is the complexity of `for(i=1; i<n; i=i*2) { x++; }`?
- options: O(n log n) | O(log n) | O(n) | O(√n)
- correct: 1
- why: i takes values 1, 2, 4, 8..., so it reaches n after log₂ n steps.
- CORRECT ANSWER: O(log n)

### 7

- q: `p=0; for(i=1; p<n; i++) p=p+i;` runs in:
- options: O(log n) | O(√n) | O(n) | O(n²)
- correct: 1
- why: p equals k(k+1)/2 after k iterations, so k is about √(2n).
- CORRECT ANSWER: O(√n)

### 8

- q: A loop running n times contains a statement that costs O(log n). Total?
- options: O(n + log n) | O(n log n) | O(log n) | O(n²)
- correct: 1
- why: A statement inside a loop is multiplied by the number of iterations.
- CORRECT ANSWER: O(n log n)

### 9

- q: Average comparisons for sequential search when x is present, with all positions equally likely:
- options: n/4 | log n | (n + 1)/2 | n
- correct: 2
- why: The average of positions 1 through n is (n+1)/2.
- CORRECT ANSWER: (n + 1)/2

### 10

- q: `for(i=0;i<n;i++) for(j=0;j<i;j++) x++;` executes x++ how many times?
- options: n(n+1) | n(n−1)/2 | n² | n
- correct: 1
- why: j runs 0, 1, ..., n−1 times across the outer iterations, summing to n(n−1)/2.
- CORRECT ANSWER: n(n−1)/2

### 11

- q: Solve T(n) = 2T(n/2) + n.
- options: Θ(n lg n) | Θ(lg n) | Θ(n) | Θ(n²)
- correct: 0
- why: n^(log₂2) = n ties with f(n), so Case 2 adds a factor of lg n.
- CORRECT ANSWER: Θ(n lg n)

### 12

- q: Solve T(n) = 2T(n/2) + n².
- options: Θ(n lg n) | Θ(n²) | Θ(n) | Θ(n² lg n)
- correct: 1
- why: f(n) is larger than n, regularity holds with c = 1/2, so Case 3 gives Θ(f(n)).
- CORRECT ANSWER: Θ(n²)

### 13

- q: What is the solution of T(n) = T(n−1) + n?
- options: O(2ⁿ) | O(n log n) | O(n) | O(n²)
- correct: 3
- why: Summing n + (n−1) + ... + 1 gives n(n+1)/2.
- CORRECT ANSWER: O(n²)

### 14

- q: Case 3 of the Master theorem additionally requires:
- options: 
  0. a must be equal to b
  1. a·f(n/b) ≤ c·f(n) for some c < 1
  2. f(n) must be a polynomial of degree 1
  3. n must be a power of 2
- correct: 1
- why: That extra check is called the regularity condition.
- CORRECT ANSWER: a·f(n/b) ≤ c·f(n) for some c < 1

### 15

- q: Which recurrence CANNOT be solved directly by the basic Master theorem?
- options: T(n) = 3T(n/3) + 1 | T(n) = 2T(n/2) + n | T(n) = 4T(n/2) + n² | T(n) = T(n−1) + n
- correct: 3
- why: The Master theorem needs division of n by b. Subtraction doesn't fit.
- CORRECT ANSWER: T(n) = T(n−1) + n

### 16

- q: What is the recurrence for merge sort?
- options: T(n) = 2T(n/2) + Θ(1) | T(n) = 2T(n/2) + Θ(n) | T(n) = T(n/2) + Θ(n) | T(n) = T(n−1) + Θ(n)
- correct: 1
- why: Two halves are sorted, and merging costs linear time.
- CORRECT ANSWER: T(n) = 2T(n/2) + Θ(n)

### 17

- q: With the first element as the pivot, quick sort is at its worst when the array is:
- options: Randomly shuffled | Already sorted or reverse sorted | Of even length | All different values
- correct: 1
- why: Each pivot is then the smallest or largest element.
- CORRECT ANSWER: Already sorted or reverse sorted

### 18

- q: Where does merge sort do most of its work?
- options: In the base case | In picking the pivot | In computing the midpoint | In the merge step
- correct: 3
- why: Dividing is constant time. Merging costs Θ(n) per level.
- CORRECT ANSWER: In the merge step

### 19

- q: Merging sorted lists of sizes p and q takes:
- options: Θ(p + q) | Θ(log(p + q)) | Θ(p × q) | Θ(max(p, q)²)
- correct: 0
- why: Each element is moved exactly once.
- CORRECT ANSWER: Θ(p + q)

### 20

- q: After a partition step, the pivot is:
- options: 
  0. At the front of the array
  1. At the end of the array
  2. Still to be placed by combine
  3. In its final sorted position
- correct: 3
- why: Every smaller value is before it and every larger value is after it.
- CORRECT ANSWER: In its final sorted position

### 21

- q: Prove that 4n² + 6n + 2 is O(n²), stating c and n₀.
- keywords: c | n0 | 12 | n² | bound | coefficients
- answer: For n ≥ 1, 6n ≤ 6n² and 2 ≤ 2n², so 4n² + 6n + 2 ≤ 12n². Choose c = 12 and n₀ = 1.

### 22

- q: Find the complexity of `for(i=0;i<n;i++) for(j=1;j<n;j=j*2) x++;` and justify it.
- keywords: n | log | multiply | nested | inner
- answer: The outer loop runs n times and the inner loop doubles j, so it runs log n times. Nested loops multiply, giving O(n log n).

### 23

- q: Use the Master theorem to solve T(n) = 4T(n/2) + n log n. State a, b, the comparison and the case.
- keywords: a=4 | b=2 | n² | case 1 | Θ(n²)
- answer: a = 4 and b = 2, so n^(log₂4) = n². f(n) = n log n is polynomially smaller, so Case 1 gives T(n) = Θ(n²).

### 24

- q: Show the first partition of 5 3 8 4 9 1 with the first element as pivot.
- keywords: pivot | 5 | swap | 8 | 1 | final
- answer: Pivot is 5. From the left, 8 is ≥ 5; from the right, 1 is < 5. Swap to get 5 3 1 4 9 8. The searches cross, so swap the pivot with the last smaller value, 4, giving 4 3 1 5 9 8.
