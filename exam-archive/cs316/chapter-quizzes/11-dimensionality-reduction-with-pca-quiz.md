# CS316 Chapter 7.2 Quiz: Dimensionality Reduction with PCA | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/11-dimensionality-reduction-with-pca-quiz/dimensionality-reduction-with-pca-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Dimensionality Reduction with PCA

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
Why is data standardized before PCA?

( )  A. So fewer students are needed

( )  B. So the covariance matrix becomes zero

( )  C. So each feature contributes equally

( )  D. So the eigenvalues all equal one

Q2
The diagonal of a covariance matrix holds:

( )  A. The variance of each feature

( )  B. The mean of each feature

( )  C. The eigenvalues of the data

( )  D. The sample size

Q3
An eigenvalue between 0 and 1 means the eigenvector is:

( )  A. Stretched

( )  B. Rotated to a new direction

( )  C. Flipped

( )  D. Compressed

Q4
What defines an eigenvector of a matrix?

( )  A. It becomes perpendicular to its original self

( )  B. It keeps its direction under the transformation

( )  C. It always has length exactly 1 afterwards

( )  D. It is the largest column of the matrix

Q5
In PCA, the eigenvector with the largest eigenvalue is:

( )  A. The original feature with the largest mean

( )  B. The direction capturing the least variance

( )  C. The feature to remove first

( )  D. The direction capturing the most variance

Q6
Eigenvalues [1.01, 1.6, 3.61, 2.5] sorted descending give which indices?

( )  A. [2, 1, 3, 0]

( )  B. [2, 3, 1, 0]

( )  C. [0, 1, 3, 2]

( )  D. [3, 2, 1, 0]

Q7
What does eigenvectors[:, sorted_indices] do?

( )  A. Reorders the rows by sample score

( )  B. Keeps only the first eigenvector

( )  C. Sorts the entries inside each column

( )  D. Reorders the columns to match sorted eigenvalues

Q8
PC1 for a student is computed as:

( )  A. The covariance of the row with itself

( )  B. The dot product of the row with the first eigenvector

( )  C. The sum of the student's raw scores

( )  D. The first eigenvalue times the row mean

Q9
What does PCA treat as information?

( )  A. The sample mean

( )  B. The response variable

( )  C. Variance

( )  D. The feature names

Q10
With eigenvalues 3.9566, 0.0338, 0.0079, 0.0016, what share does PC1 explain?

( )  A. About 98.9%

( )  B. About 25%

( )  C. About 3.96%

( )  D. About 39.6%

### Short Answer — Explain and Connect

Q11
List the steps of PCA in order.

____

Q12
What do eigenvalues and eigenvectors each represent in PCA?

____

Q13
A standardized row is [1, 2] and the first eigenvector is [0.6, 0.8]. Compute PC1.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Why is data standardized before PCA?
- options: 
  0. So fewer students are needed
  1. So the covariance matrix becomes zero
  2. So each feature contributes equally
  3. So the eigenvalues all equal one
- correct: 2
- why: Otherwise large-scale features dominate.
- CORRECT ANSWER: So each feature contributes equally

### 2

- q: The diagonal of a covariance matrix holds:
- options: 
  0. The variance of each feature
  1. The mean of each feature
  2. The eigenvalues of the data
  3. The sample size
- correct: 0
- why: Cov(X, X) = Var(X).
- CORRECT ANSWER: The variance of each feature

### 3

- q: An eigenvalue between 0 and 1 means the eigenvector is:
- options: Stretched | Rotated to a new direction | Flipped | Compressed
- correct: 3
- why: Direction is kept and the length shrinks.
- CORRECT ANSWER: Compressed

### 4

- q: What defines an eigenvector of a matrix?
- options: 
  0. It becomes perpendicular to its original self
  1. It keeps its direction under the transformation
  2. It always has length exactly 1 afterwards
  3. It is the largest column of the matrix
- correct: 1
- why: It may be stretched, compressed or flipped along the same line.
- CORRECT ANSWER: It keeps its direction under the transformation

### 5

- q: In PCA, the eigenvector with the largest eigenvalue is:
- options: 
  0. The original feature with the largest mean
  1. The direction capturing the least variance
  2. The feature to remove first
  3. The direction capturing the most variance
- correct: 3
- why: That is the first principal component.
- CORRECT ANSWER: The direction capturing the most variance

### 6

- q: Eigenvalues [1.01, 1.6, 3.61, 2.5] sorted descending give which indices?
- options: [2, 1, 3, 0] | [2, 3, 1, 0] | [0, 1, 3, 2] | [3, 2, 1, 0]
- correct: 1
- why: 3.61 is at 2, 2.5 at 3, 1.6 at 1, 1.01 at 0.
- CORRECT ANSWER: [2, 3, 1, 0]

### 7

- q: What does eigenvectors[:, sorted_indices] do?
- options: 
  0. Reorders the rows by sample score
  1. Keeps only the first eigenvector
  2. Sorts the entries inside each column
  3. Reorders the columns to match sorted eigenvalues
- correct: 3
- why: Eigenvectors are stored as columns.
- CORRECT ANSWER: Reorders the columns to match sorted eigenvalues

### 8

- q: PC1 for a student is computed as:
- options: 
  0. The covariance of the row with itself
  1. The dot product of the row with the first eigenvector
  2. The sum of the student's raw scores
  3. The first eigenvalue times the row mean
- correct: 1
- why: Z = X times eigenvector.
- CORRECT ANSWER: The dot product of the row with the first eigenvector

### 9

- q: What does PCA treat as information?
- options: The sample mean | The response variable | Variance | The feature names
- correct: 2
- why: High-variance directions are preserved.
- CORRECT ANSWER: Variance

### 10

- q: With eigenvalues 3.9566, 0.0338, 0.0079, 0.0016, what share does PC1 explain?
- options: About 98.9% | About 25% | About 3.96% | About 39.6%
- correct: 0
- why: 3.9566 divided by their sum of about 4.
- CORRECT ANSWER: About 98.9%

### 11

- q: List the steps of PCA in order.
- keywords: standardize | covariance | eigen | sort | project
- answer: Standardize the data, compute the covariance matrix, compute eigenvalues and eigenvectors, sort them in descending order, and project the data onto the top k eigenvectors.

### 12

- q: What do eigenvalues and eigenvectors each represent in PCA?
- keywords: variance | direction | principal
- answer: Eigenvalues give the amount of variance carried by each principal component. Eigenvectors give the directions of those components in the original feature space.

### 13

- q: A standardized row is [1, 2] and the first eigenvector is [0.6, 0.8]. Compute PC1.
- keywords: 2.2 | 0.6 | 1.6
- answer: 1(0.6) + 2(0.8) = 0.6 + 1.6 = 2.2.
