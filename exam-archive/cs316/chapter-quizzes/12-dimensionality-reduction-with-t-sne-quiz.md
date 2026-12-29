# CS316 Chapter 7.3 Quiz: Dimensionality Reduction with t-SNE | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/12-dimensionality-reduction-with-t-sne-quiz/dimensionality-reduction-with-t-sne-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Dimensionality Reduction with t-SNE

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 10 questions8 MCQ + 2 short answer12 points35 minutes

### Multiple Choice — Concept Application

Q1
What does t-SNE mainly preserve?

( )  A. Global distances between clusters

( )  B. Local neighbourhood structure

( )  C. The original feature names

( )  D. Exact variance along each axis

Q2
What does very low perplexity tend to produce?

( )  A. A single large circle

( )  B. Clusters that blur and merge

( )  C. A perfect linear projection

( )  D. Tiny fragments and noisy confetti

Q3
What is the typical sweet spot for perplexity?

( )  A. 0 to 1

( )  B. 100 to 500

( )  C. Exactly the number of features

( )  D. 5 to 50

Q4
Which reading of a t-SNE plot can you trust?

( )  A. Points close together are similar

( )  B. Larger clusters are larger groups

( )  C. The x-axis represents a feature

( )  D. Far-apart clusters are very different

Q5
Which is true of t-SNE compared with PCA?

( )  A. It is best used for model features

( )  B. It is much faster on large data

( )  C. It needs a refit for new points

( )  D. It is a linear method

Q6
You need a 2-D input for a classifier used on new data tomorrow. Which method?

( )  A. t-SNE

( )  B. PCA

( )  C. Either, with the same result

( )  D. Neither can produce 2-D data

Q7
Running PCA before t-SNE can:

( )  A. Give the axes a fixed meaning

( )  B. Speed it up and reduce noise

( )  C. Force clusters to be equal in size

( )  D. Remove the need for perplexity

Q8
t-SNE adjusts point positions by minimizing:

( )  A. Hamming loss

( )  B. Squared error

( )  C. KL divergence

( )  D. Zero-one loss

### Short Answer — Explain and Connect

Q9
Name three things you should not over-read in a t-SNE plot.

____

Q10
Compare PCA and t-SNE on type, what they preserve, and use.

____

## Questions with answers (10)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What does t-SNE mainly preserve?
- options: 
  0. Global distances between clusters
  1. Local neighbourhood structure
  2. The original feature names
  3. Exact variance along each axis
- correct: 1
- why: It keeps nearby points together.
- CORRECT ANSWER: Local neighbourhood structure

### 2

- q: What does very low perplexity tend to produce?
- options: 
  0. A single large circle
  1. Clusters that blur and merge
  2. A perfect linear projection
  3. Tiny fragments and noisy confetti
- correct: 3
- why: Too few neighbours are considered.
- CORRECT ANSWER: Tiny fragments and noisy confetti

### 3

- q: What is the typical sweet spot for perplexity?
- options: 0 to 1 | 100 to 500 | Exactly the number of features | 5 to 50
- correct: 3
- why: From the slide.
- CORRECT ANSWER: 5 to 50

### 4

- q: Which reading of a t-SNE plot can you trust?
- options: 
  0. Points close together are similar
  1. Larger clusters are larger groups
  2. The x-axis represents a feature
  3. Far-apart clusters are very different
- correct: 0
- why: The other three are explicitly warned against.
- CORRECT ANSWER: Points close together are similar

### 5

- q: Which is true of t-SNE compared with PCA?
- options: 
  0. It is best used for model features
  1. It is much faster on large data
  2. It needs a refit for new points
  3. It is a linear method
- correct: 2
- why: PCA can transform new points; t-SNE cannot.
- CORRECT ANSWER: It needs a refit for new points

### 6

- q: You need a 2-D input for a classifier used on new data tomorrow. Which method?
- options: t-SNE | PCA | Either, with the same result | Neither can produce 2-D data
- correct: 1
- why: PCA learns a reusable transformation.
- CORRECT ANSWER: PCA

### 7

- q: Running PCA before t-SNE can:
- options: 
  0. Give the axes a fixed meaning
  1. Speed it up and reduce noise
  2. Force clusters to be equal in size
  3. Remove the need for perplexity
- correct: 1
- why: The slide marks this statement true.
- CORRECT ANSWER: Speed it up and reduce noise

### 8

- q: t-SNE adjusts point positions by minimizing:
- options: Hamming loss | Squared error | KL divergence | Zero-one loss
- correct: 2
- why: Slide 14 names it.
- CORRECT ANSWER: KL divergence

### 9

- q: Name three things you should not over-read in a t-SNE plot.
- keywords: distance | size | axes
- answer: Distance between clusters, cluster size and density, and the axes, which have no fixed meaning and can rotate or flip between runs.

### 10

- q: Compare PCA and t-SNE on type, what they preserve, and use.
- keywords: linear | non-linear | variance | neighbourhoods | visual
- answer: PCA is linear, preserves global variance and suits preprocessing. t-SNE is non-linear, preserves local neighbourhoods and suits visual exploration.
