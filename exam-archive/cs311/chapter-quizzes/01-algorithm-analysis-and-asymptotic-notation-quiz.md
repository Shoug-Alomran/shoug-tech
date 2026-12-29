# CS311 Lecture 1 Quiz: Algorithm Analysis and Asymptotic Notation | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/01-algorithm-analysis-and-asymptotic-notation-quiz/algorithm-analysis-and-asymptotic-notation-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Algorithm Analysis and Asymptotic Notation

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
Which ordering of growth rates is correct, from slowest to fastest?

( )  A. log n, n, √n, n log n, 2ⁿ, n²

( )  B. n, log n, √n, n², n log n, 2ⁿ

( )  C. √n, log n, n, n², n log n, 2ⁿ

( )  D. log n, √n, n, n log n, n², 2ⁿ

Q2
To show 2n + 10 is O(n), which pair of constants works?

( )  A. c = 1, n₀ = 10

( )  B. c = 2, n₀ = 10

( )  C. c = 3, n₀ = 1

( )  D. c = 3, n₀ = 10

Q3
Worst-case comparisons for binary search on 1,024 sorted items?

( )  A. 1,024

( )  B. 10

( )  C. 512

( )  D. 11

Q4
f(n) is Θ(g(n)) if and only if:

( )  A. f(n) is o(g(n)) and ω(g(n))

( )  B. f(n) is O(g(n)) but not Ω(g(n))

( )  C. f(n) is both O(g(n)) and Ω(g(n))

( )  D. f(n) is O(g(n)) or Ω(g(n))

Q5
Which is a limitation of experimental analysis?

( )  A. It cannot measure real running time

( )  B. It only works on pseudocode

( )  C. It ignores the input size

( )  D. Results may not apply to inputs you did not test

Q6
According to the Big-Oh rules, how should 3n + 5 be described?

( )  A. O(n)

( )  B. O(3n + 5)

( )  C. O(n²)

( )  D. O(3n)

Q7
Why is n² not O(n)?

( )  A. Big-O only applies to linear functions

( )  B. n ≤ c would have to hold for a fixed c, and n grows without limit

( )  C. No constant n₀ can be positive

( )  D. n² is smaller than n for large n

Q8
Algorithm A takes 100n steps and B takes 0.01n². For very large n:

( )  A. B is faster

( )  B. It depends only on the hardware

( )  C. They take the same time

( )  D. A is faster

Q9
The worst-case running time gives:

( )  A. A guarantee for all inputs of size n

( )  B. The expected cost on random input

( )  C. The cost of the easiest input

( )  D. A lower bound on every input

Q10
If lim f(n)/g(n) = 0 as n goes to infinity, then:

( )  A. f(n) is o(g(n))

( )  B. f(n) is Θ(g(n))

( )  C. g(n) is o(f(n))

( )  D. f(n) is ω(g(n))

Q11
Which property does little-o NOT have?

( )  A. Describing an upper bound

( )  B. Transitivity

( )  C. Being defined on natural numbers

( )  D. Reflexivity

Q12
arrayMax runs in 7n − 1 operations. Why doesn't the 7 matter for its order?

( )  A. Each operation takes zero time

( )  B. The 7 cancels with the −1

( )  C. Only quadratic terms count

( )  D. Constants change only by a factor, not the growth rate

### Short Answer — Explain and Connect

Q13
Prove that 4n² + 6n + 2 is O(n²), stating c and n₀.

____

Q14
Give two reasons to prefer theoretical analysis over experiments.

____

Q15
Explain what you must show to prove f(n) = Θ(g(n)).

____

## Questions with answers (15)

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

- q: To show 2n + 10 is O(n), which pair of constants works?
- options: c = 1, n₀ = 10 | c = 2, n₀ = 10 | c = 3, n₀ = 1 | c = 3, n₀ = 10
- correct: 3
- why: We need 2n + 10 ≤ cn. With c = 3, this means 10 ≤ n, so n₀ = 10. With c = 2 it can never hold.
- CORRECT ANSWER: c = 3, n₀ = 10

### 3

- q: Worst-case comparisons for binary search on 1,024 sorted items?
- options: 1,024 | 10 | 512 | 11
- correct: 3
- why: lg 1024 + 1 = 10 + 1 = 11, as in the table on slide 16.
- CORRECT ANSWER: 11

### 4

- q: f(n) is Θ(g(n)) if and only if:
- options: 
  0. f(n) is o(g(n)) and ω(g(n))
  1. f(n) is O(g(n)) but not Ω(g(n))
  2. f(n) is both O(g(n)) and Ω(g(n))
  3. f(n) is O(g(n)) or Ω(g(n))
- correct: 2
- why: Slide 57's theorem: Θ is the intersection of O and Ω.
- CORRECT ANSWER: f(n) is both O(g(n)) and Ω(g(n))

### 5

- q: Which is a limitation of experimental analysis?
- options: 
  0. It cannot measure real running time
  1. It only works on pseudocode
  2. It ignores the input size
  3. Results may not apply to inputs you did not test
- correct: 3
- why: Slide 9 lists: must implement it, results may not reflect other inputs, and comparisons need the same environment.
- CORRECT ANSWER: Results may not apply to inputs you did not test

### 6

- q: According to the Big-Oh rules, how should 3n + 5 be described?
- options: O(n) | O(3n + 5) | O(n²) | O(3n)
- correct: 0
- why: Use the simplest expression of the smallest class. O(n²) is true but not tight.
- CORRECT ANSWER: O(n)

### 7

- q: Why is n² not O(n)?
- options: 
  0. Big-O only applies to linear functions
  1. n ≤ c would have to hold for a fixed c, and n grows without limit
  2. No constant n₀ can be positive
  3. n² is smaller than n for large n
- correct: 1
- why: Dividing n² ≤ cn by n gives n ≤ c, which cannot hold for all large n.
- CORRECT ANSWER: n ≤ c would have to hold for a fixed c, and n grows without limit

### 8

- q: Algorithm A takes 100n steps and B takes 0.01n². For very large n:
- options: B is faster | It depends only on the hardware | They take the same time | A is faster
- correct: 3
- why: Linear eventually beats quadratic regardless of the constants. The crossover is at n = 10,000.
- CORRECT ANSWER: A is faster

### 9

- q: The worst-case running time gives:
- options: 
  0. A guarantee for all inputs of size n
  1. The expected cost on random input
  2. The cost of the easiest input
  3. A lower bound on every input
- correct: 0
- why: Worst case is the upper bound on cost, a guarantee for every input.
- CORRECT ANSWER: A guarantee for all inputs of size n

### 10

- q: If lim f(n)/g(n) = 0 as n goes to infinity, then:
- options: f(n) is o(g(n)) | f(n) is Θ(g(n)) | g(n) is o(f(n)) | f(n) is ω(g(n))
- correct: 0
- why: Little-o means f becomes insignificant relative to g.
- CORRECT ANSWER: f(n) is o(g(n))

### 11

- q: Which property does little-o NOT have?
- options: Describing an upper bound | Transitivity | Being defined on natural numbers | Reflexivity
- correct: 3
- why: A function cannot be strictly smaller than itself. Transitivity holds for all five notations.
- CORRECT ANSWER: Reflexivity

### 12

- q: arrayMax runs in 7n − 1 operations. Why doesn't the 7 matter for its order?
- options: 
  0. Each operation takes zero time
  1. The 7 cancels with the −1
  2. Only quadratic terms count
  3. Constants change only by a factor, not the growth rate
- correct: 3
- why: T(n) is trapped between two linear functions, and constant factors don't alter growth rate.
- CORRECT ANSWER: Constants change only by a factor, not the growth rate

### 13

- q: Prove that 4n² + 6n + 2 is O(n²), stating c and n₀.
- keywords: c | n0 | 12 | n² | bound | coefficients
- answer: For n ≥ 1, 6n ≤ 6n² and 2 ≤ 2n², so 4n² + 6n + 2 ≤ 12n². Choose c = 12 and n₀ = 1.

### 14

- q: Give two reasons to prefer theoretical analysis over experiments.
- keywords: implement | hardware | inputs | independent | all
- answer: It does not require implementing the algorithm, it accounts for all possible inputs, and it is independent of hardware and software, so algorithms can be compared fairly.

### 15

- q: Explain what you must show to prove f(n) = Θ(g(n)).
- keywords: upper | lower | O | Omega | constants
- answer: You must show both an upper bound, f(n) = O(g(n)), and a lower bound, f(n) = Ω(g(n)), giving constants c₁, c₂ and n₀ so that c₁g(n) ≤ f(n) ≤ c₂g(n) for n ≥ n₀.
