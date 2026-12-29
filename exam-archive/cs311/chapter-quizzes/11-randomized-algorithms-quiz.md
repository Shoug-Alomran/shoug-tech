# CS311 Lecture 8 Quiz: Randomized Algorithms | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/11-randomized-algorithms-quiz/randomized-algorithms-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Randomized Algorithms

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
A Las Vegas algorithm:

( )  A. Has a fixed running time and random output

( )  B. Always gives a correct answer, with random running time

( )  C. Is fast but may be wrong

( )  D. Never uses random numbers

Q2
A Monte Carlo algorithm:

( )  A. Is always correct

( )  B. Must use no random bits

( )  C. Is fast but may be wrong with some probability

( )  D. Has unbounded running time

Q3
Randomized quick sort is:

( )  A. Las Vegas

( )  B. Monte Carlo

( )  C. Branch and bound

( )  D. Deterministic

Q4
Karger's algorithm can give different cut sizes on the same graph because:

( )  A. It sorts the edges first

( )  B. It rejects cycles

( )  C. It picks edges at random

( )  D. It is deterministic

Q5
What determines randomized quick sort's running time?

( )  A. The number of equal elements only

( )  B. The initial order of the array

( )  C. The random choice of pivots

( )  D. The size of the largest element

Q6
The chance a bad batch passes 3 chip tests with P(good) = 0.9 is:

( )  A. 0.27

( )  B. 0.729

( )  C. 0.1

( )  D. 0.9

Q7
The running time of the microchip test is:

( )  A. O(n)

( )  B. O(k), independent of n

( )  C. O(kn)

( )  D. O(n log n)

Q8
If aⁿ − a is not 0 mod n for a chosen a, n is:

( )  A. Even

( )  B. Definitely prime

( )  C. Definitely composite

( )  D. Probably prime

Q9
In the LCG formula, X₀ is called the:

( )  A. Seed

( )  B. Modulus

( )  C. Multiplier

( )  D. Increment

Q10
Returning the max of 100 random numbers runs in:

( )  A. O(1)

( )  B. O(log n)

( )  C. O(n²)

( )  D. O(n)

### Short Answer — Explain and Connect

Q11
Compare Las Vegas and Monte Carlo algorithms with an example of each.

____

Q12
Describe Karger's algorithm for min-cut.

____

Q13
Calculate the probability a bad batch escapes after k = 10 tests, and state the type of algorithm.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: A Las Vegas algorithm:
- options: 
  0. Has a fixed running time and random output
  1. Always gives a correct answer, with random running time
  2. Is fast but may be wrong
  3. Never uses random numbers
- correct: 1
- why: Slide 6.
- CORRECT ANSWER: Always gives a correct answer, with random running time

### 2

- q: A Monte Carlo algorithm:
- options: 
  0. Is always correct
  1. Must use no random bits
  2. Is fast but may be wrong with some probability
  3. Has unbounded running time
- correct: 2
- why: Slide 6.
- CORRECT ANSWER: Is fast but may be wrong with some probability

### 3

- q: Randomized quick sort is:
- options: Las Vegas | Monte Carlo | Branch and bound | Deterministic
- correct: 0
- why: The array always ends up sorted, and only the time varies.
- CORRECT ANSWER: Las Vegas

### 4

- q: Karger's algorithm can give different cut sizes on the same graph because:
- options: It sorts the edges first | It rejects cycles | It picks edges at random | It is deterministic
- correct: 2
- why: Slide 16 shows runs giving cuts of 2 and 3.
- CORRECT ANSWER: It picks edges at random

### 5

- q: What determines randomized quick sort's running time?
- options: 
  0. The number of equal elements only
  1. The initial order of the array
  2. The random choice of pivots
  3. The size of the largest element
- correct: 2
- why: Slide 8.
- CORRECT ANSWER: The random choice of pivots

### 6

- q: The chance a bad batch passes 3 chip tests with P(good) = 0.9 is:
- options: 0.27 | 0.729 | 0.1 | 0.9
- correct: 1
- why: 0.9³ = 0.729.
- CORRECT ANSWER: 0.729

### 7

- q: The running time of the microchip test is:
- options: O(n) | O(k), independent of n | O(kn) | O(n log n)
- correct: 1
- why: Slide 21.
- CORRECT ANSWER: O(k), independent of n

### 8

- q: If aⁿ − a is not 0 mod n for a chosen a, n is:
- options: Even | Definitely prime | Definitely composite | Probably prime
- correct: 2
- why: Fermat's theorem says a prime would always pass.
- CORRECT ANSWER: Definitely composite

### 9

- q: In the LCG formula, X₀ is called the:
- options: Seed | Modulus | Multiplier | Increment
- correct: 0
- why: Slide 23.
- CORRECT ANSWER: Seed

### 10

- q: Returning the max of 100 random numbers runs in:
- options: O(1) | O(log n) | O(n²) | O(n)
- correct: 0
- why: It looks at a fixed number of elements, regardless of n.
- CORRECT ANSWER: O(1)

### 11

- q: Compare Las Vegas and Monte Carlo algorithms with an example of each.
- keywords: correct | running time | probability | quick sort | min-cut
- answer: Las Vegas algorithms are always correct but have a random running time, such as randomized quick sort. Monte Carlo algorithms have a bounded running time but can be wrong with some probability, such as Karger's min-cut.

### 12

- q: Describe Karger's algorithm for min-cut.
- keywords: random edge | merge | two vertices | repeat | cut
- answer: Repeatedly pick a random edge and merge its endpoints, until two vertices remain, and return the edges between them as the cut. Repeat many times and keep the smallest cut found.

### 13

- q: Calculate the probability a bad batch escapes after k = 10 tests, and state the type of algorithm.
- keywords: 0.9 | 0.35 | Monte Carlo | k
- answer: The probability is 0.9¹⁰ ≈ 0.35. The time is fixed but it can wrongly pass a bad batch, so it's a Monte Carlo algorithm.
