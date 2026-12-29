# CS316 Chapter 7.1 Quiz: NumPy and Similarity Measures | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/10-numpy-and-similarity-measures-quiz/numpy-and-similarity-measures-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### NumPy and Similarity Measures

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions11 MCQ + 2 short answer15 points35 minutes

### Multiple Choice — Concept Application

Q1
What does an embedding model produce?

( )  A. A single probability for each object

( )  B. A vector representing the object

( )  C. A database row for each pixel

( )  D. A sorted list of class labels

Q2
Why was NumPy far faster than a list in the slide test?

( )  A. Its internals are optimized and C-based

( )  B. Lists cannot store more than 1,000 items

( )  C. It skips some elements when summing

( )  D. It stores data in a Python dictionary

Q3
For v = [2, 4, 6] and w = [1, 0, 1], v - w is:

( )  A. [1, 4, 7]

( )  B. [2, 0, 6]

( )  C. [3, 4, 7]

( )  D. [1, 4, 5]

Q4
What is the dot product of [2, 3, 4] and [1, 0, -1]?

( )  A. 0

( )  B. -2

( )  C. 2

( )  D. 6

Q5
A dot product of 0 between non-zero vectors means they are:

( )  A. Pointing in opposite directions

( )  B. Identical

( )  C. Perpendicular

( )  D. Both of unit length

Q6
What is the L2-normalized form of [3, 4]?

( )  A. [0.6, 0.8]

( )  B. [0.43, 0.57]

( )  C. [0.75, 1.0]

( )  D. [3, 4]

Q7
The L1 norm of [3, -2] is:

( )  A. sqrt(13)

( )  B. 1

( )  C. 13

( )  D. 5

Q8
The L2 norm measures:

( )  A. The largest component only

( )  B. The number of non-zero entries

( )  C. Straight-line distance from the origin

( )  D. The sum of absolute values

Q9
What is the cosine similarity of [3, 4] and [4, 3]?

( )  A. 0.96

( )  B. 1.00

( )  C. 0.75

( )  D. 24

Q10
Cosine similarity depends on:

( )  A. How many elements each vector has

( )  B. Only the longer vector's length

( )  C. The angle between the vectors

( )  D. The sum of all vector elements

Q11
Why can np.dot give cosine similarity after L2 normalization?

( )  A. Normalization makes all entries positive

( )  B. np.dot ignores vector direction

( )  C. np.dot divides by the norms itself

( )  D. Both norms equal 1, so the denominator is 1

### Short Answer — Explain and Connect

Q12
Why is cosine similarity often preferred over the raw dot product for comparing text or word embeddings?

____

Q13
Normalize [6, 8] with L2 and state its L1 norm before normalization.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What does an embedding model produce?
- options: 
  0. A single probability for each object
  1. A vector representing the object
  2. A database row for each pixel
  3. A sorted list of class labels
- correct: 1
- why: Objects become vectors so that similarity can be computed.
- CORRECT ANSWER: A vector representing the object

### 2

- q: Why was NumPy far faster than a list in the slide test?
- options: 
  0. Its internals are optimized and C-based
  1. Lists cannot store more than 1,000 items
  2. It skips some elements when summing
  3. It stores data in a Python dictionary
- correct: 0
- why: The slide gives C-based processing as the reason.
- CORRECT ANSWER: Its internals are optimized and C-based

### 3

- q: For v = [2, 4, 6] and w = [1, 0, 1], v - w is:
- options: [1, 4, 7] | [2, 0, 6] | [3, 4, 7] | [1, 4, 5]
- correct: 3
- why: Element-by-element subtraction.
- CORRECT ANSWER: [1, 4, 5]

### 4

- q: What is the dot product of [2, 3, 4] and [1, 0, -1]?
- options: 0 | -2 | 2 | 6
- correct: 1
- why: 2 + 0 - 4.
- CORRECT ANSWER: -2

### 5

- q: A dot product of 0 between non-zero vectors means they are:
- options: Pointing in opposite directions | Identical | Perpendicular | Both of unit length
- correct: 2
- why: Zero means no alignment.
- CORRECT ANSWER: Perpendicular

### 6

- q: What is the L2-normalized form of [3, 4]?
- options: [0.6, 0.8] | [0.43, 0.57] | [0.75, 1.0] | [3, 4]
- correct: 0
- why: Divide by the norm, 5.
- CORRECT ANSWER: [0.6, 0.8]

### 7

- q: The L1 norm of [3, -2] is:
- options: sqrt(13) | 1 | 13 | 5
- correct: 3
- why: The sum of absolute values.
- CORRECT ANSWER: 5

### 8

- q: The L2 norm measures:
- options: 
  0. The largest component only
  1. The number of non-zero entries
  2. Straight-line distance from the origin
  3. The sum of absolute values
- correct: 2
- why: Euclidean length.
- CORRECT ANSWER: Straight-line distance from the origin

### 9

- q: What is the cosine similarity of [3, 4] and [4, 3]?
- options: 0.96 | 1.00 | 0.75 | 24
- correct: 0
- why: 24 / (5 x 5).
- CORRECT ANSWER: 0.96

### 10

- q: Cosine similarity depends on:
- options: 
  0. How many elements each vector has
  1. Only the longer vector's length
  2. The angle between the vectors
  3. The sum of all vector elements
- correct: 2
- why: Magnitude is divided out.
- CORRECT ANSWER: The angle between the vectors

### 11

- q: Why can np.dot give cosine similarity after L2 normalization?
- options: 
  0. Normalization makes all entries positive
  1. np.dot ignores vector direction
  2. np.dot divides by the norms itself
  3. Both norms equal 1, so the denominator is 1
- correct: 3
- why: Dividing by 1 leaves the dot product.
- CORRECT ANSWER: Both norms equal 1, so the denominator is 1

### 12

- q: Why is cosine similarity often preferred over the raw dot product for comparing text or word embeddings?
- keywords: magnitude | angle | direction | length
- answer: The raw dot product grows with vector length, so large vectors look similar to everything. Cosine similarity divides out magnitude and compares the angle or direction.

### 13

- q: Normalize [6, 8] with L2 and state its L1 norm before normalization.
- keywords: 0.6 | 0.8 | 14 | 10
- answer: The L2 norm is 10, so the normalized vector is [0.6, 0.8]. The L1 norm is 6 + 8 = 14.
