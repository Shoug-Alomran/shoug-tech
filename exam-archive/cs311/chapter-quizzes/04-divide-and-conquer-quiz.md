# CS311 Lecture 4 Quiz: Divide and Conquer | Shoug's Digital Garden

Course: CS311  
Source: docs/academics/computer-science/cs311/exams/04-divide-and-conquer-quiz/divide-and-conquer-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Divide and Conquer

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
What is the recurrence for merge sort?

( )  A. T(n) = 2T(n/2) + Θ(1)

( )  B. T(n) = 2T(n/2) + Θ(n)

( )  C. T(n) = T(n/2) + Θ(n)

( )  D. T(n) = T(n−1) + Θ(n)

Q2
Quick sort's worst-case recurrence is:

( )  A. T(n) = T(n/2) + c

( )  B. T(n) = 2T(n−1) + c

( )  C. T(n) = 2T(n/2) + cn

( )  D. T(n) = T(n−1) + cn

Q3
With the first element as the pivot, quick sort is at its worst when the array is:

( )  A. Randomly shuffled

( )  B. Already sorted or reverse sorted

( )  C. Of even length

( )  D. All different values

Q4
Where does quick sort do most of its work?

( )  A. In the base case

( )  B. In the combine step

( )  C. In comparing recursion depths

( )  D. In the partition step

Q5
Where does merge sort do most of its work?

( )  A. In the base case

( )  B. In picking the pivot

( )  C. In computing the midpoint

( )  D. In the merge step

Q6
Median-of-three chooses as pivot the median of:

( )  A. Three random elements

( )  B. The three largest elements

( )  C. The first three elements

( )  D. The left, centre and right elements

Q7
Merging sorted lists of sizes p and q takes:

( )  A. Θ(p + q)

( )  B. Θ(log(p + q))

( )  C. Θ(p × q)

( )  D. Θ(max(p, q)²)

Q8
Merge sort's overall running time is:

( )  A. Θ(log n) on average

( )  B. Θ(n) for sorted inputs

( )  C. Θ(n²) in the worst case

( )  D. Θ(n log n) for all inputs

Q9
After a partition step, the pivot is:

( )  A. At the front of the array

( )  B. At the end of the array

( )  C. Still to be placed by combine

( )  D. In its final sorted position

Q10
Why not always use the exact median as pivot?

( )  A. It cannot be computed

( )  B. It gives O(n²) behaviour

( )  C. It is hard to find quickly without sorting

( )  D. It makes partitioning unstable

### Short Answer — Explain and Connect

Q11
Show the first partition of 5 3 8 4 9 1 with the first element as pivot.

____

Q12
Explain why quick sort becomes O(n²) on a sorted array when the first element is the pivot.

____

Q13
Derive the running time of merge sort from its three steps.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What is the recurrence for merge sort?
- options: T(n) = 2T(n/2) + Θ(1) | T(n) = 2T(n/2) + Θ(n) | T(n) = T(n/2) + Θ(n) | T(n) = T(n−1) + Θ(n)
- correct: 1
- why: Two halves are sorted, and merging costs linear time.
- CORRECT ANSWER: T(n) = 2T(n/2) + Θ(n)

### 2

- q: Quick sort's worst-case recurrence is:
- options: T(n) = T(n/2) + c | T(n) = 2T(n−1) + c | T(n) = 2T(n/2) + cn | T(n) = T(n−1) + cn
- correct: 3
- why: The partition puts everything on one side, leaving n−1 elements.
- CORRECT ANSWER: T(n) = T(n−1) + cn

### 3

- q: With the first element as the pivot, quick sort is at its worst when the array is:
- options: Randomly shuffled | Already sorted or reverse sorted | Of even length | All different values
- correct: 1
- why: Each pivot is then the smallest or largest element.
- CORRECT ANSWER: Already sorted or reverse sorted

### 4

- q: Where does quick sort do most of its work?
- options: In the base case | In the combine step | In comparing recursion depths | In the partition step
- correct: 3
- why: The combine step does nothing.
- CORRECT ANSWER: In the partition step

### 5

- q: Where does merge sort do most of its work?
- options: In the base case | In picking the pivot | In computing the midpoint | In the merge step
- correct: 3
- why: Dividing is constant time. Merging costs Θ(n) per level.
- CORRECT ANSWER: In the merge step

### 6

- q: Median-of-three chooses as pivot the median of:
- options: 
  0. Three random elements
  1. The three largest elements
  2. The first three elements
  3. The left, centre and right elements
- correct: 3
- why: It approximates the true median cheaply.
- CORRECT ANSWER: The left, centre and right elements

### 7

- q: Merging sorted lists of sizes p and q takes:
- options: Θ(p + q) | Θ(log(p + q)) | Θ(p × q) | Θ(max(p, q)²)
- correct: 0
- why: Each element is moved exactly once.
- CORRECT ANSWER: Θ(p + q)

### 8

- q: Merge sort's overall running time is:
- options: Θ(log n) on average | Θ(n) for sorted inputs | Θ(n²) in the worst case | Θ(n log n) for all inputs
- correct: 3
- why: Halving is independent of the data, so every input takes the same shape of work.
- CORRECT ANSWER: Θ(n log n) for all inputs

### 9

- q: After a partition step, the pivot is:
- options: 
  0. At the front of the array
  1. At the end of the array
  2. Still to be placed by combine
  3. In its final sorted position
- correct: 3
- why: Every smaller value is before it and every larger value is after it.
- CORRECT ANSWER: In its final sorted position

### 10

- q: Why not always use the exact median as pivot?
- options: 
  0. It cannot be computed
  1. It gives O(n²) behaviour
  2. It is hard to find quickly without sorting
  3. It makes partitioning unstable
- correct: 2
- why: Slide 32: the median would be ideal, but it's expensive to calculate.
- CORRECT ANSWER: It is hard to find quickly without sorting

### 11

- q: Show the first partition of 5 3 8 4 9 1 with the first element as pivot.
- keywords: pivot | 5 | swap | 8 | 1 | final
- answer: Pivot is 5. From the left, 8 is ≥ 5; from the right, 1 is < 5. Swap to get 5 3 1 4 9 8. The searches cross, so swap the pivot with the last smaller value, 4, giving 4 3 1 5 9 8.

### 12

- q: Explain why quick sort becomes O(n²) on a sorted array when the first element is the pivot.
- keywords: pivot | smallest | n-1 | unbalanced | sum
- answer: Each pivot is the smallest element, so one partition is empty and the other has n−1 elements. The costs add up to n + (n−1) + ... + 2, which is O(n²).

### 13

- q: Derive the running time of merge sort from its three steps.
- keywords: divide | conquer | combine | 2T(n/2) | n log n
- answer: Dividing is Θ(1), conquering is 2T(n/2) and combining is Θ(n). So T(n) = 2T(n/2) + Θ(n), which is Θ(n log n).
