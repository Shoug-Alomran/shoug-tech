# CS316 Chapter 9 Quiz: Fundamental Statistical Theorems | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/13-fundamental-statistical-theorems-quiz/fundamental-statistical-theorems-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Fundamental Statistical Theorems

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 11 questions9 MCQ + 2 short answer13 points35 minutes

### Multiple Choice — Concept Application

Q1
For the rare disease example, P(disease | positive) is about:

( )  A. 9%

( )  B. 1%

( )  C. 99%

( )  D. 50%

Q2
Why is P(disease | positive) so low?

( )  A. The disease rate rises after testing

( )  B. False positives from healthy people outnumber true positives

( )  C. The test sensitivity is only 9%

( )  D. Positive results are never informative

Q3
Maximum likelihood estimation chooses the parameter that:

( )  A. Maximizes the prior probability alone

( )  B. Minimizes the size of the sample

( )  C. Makes the observed data most probable

( )  D. Matches the prior belief exactly

Q4
What does Bayesian MAP estimation add compared with MLE?

( )  A. A prior belief about the parameter

( )  B. A larger number of observations

( )  C. A second likelihood function

( )  D. A fixed confidence interval

Q5
The Law of Large Numbers says that as trials increase:

( )  A. The sample average approaches the expected mean

( )  B. Each individual outcome becomes predictable

( )  C. The population becomes normally distributed

( )  D. The sample variance grows without limit

Q6
The Central Limit Theorem concerns the distribution of:

( )  A. Sample sizes

( )  B. Sample means

( )  C. Individual observations

( )  D. The population maximum

Q7
Which is a condition for the CLT on the slide?

( )  A. A sample size of exactly 30

( )  B. A symmetric population only

( )  C. Finite mean and variance

( )  D. A normally distributed population

Q8
An attribute shared by every character in "Guess Who" carries:

( )  A. Low information

( )  B. Infinite information

( )  C. Information only about rare characters

( )  D. High information

Q9
High entropy means:

( )  A. A higher sample mean

( )  B. More predictable events

( )  C. Fewer possible outcomes

( )  D. More uncertainty

### Short Answer — Explain and Connect

Q10
Disease prevalence is 1%, sensitivity 90%, false positive rate 9%. Find P(disease | positive).

____

Q11
Explain the difference between the Law of Large Numbers and the Central Limit Theorem.

____

## Questions with answers (11)

Answer numbers count from 0, matching the numbered options.

### 1

- q: For the rare disease example, P(disease | positive) is about:
- options: 9% | 1% | 99% | 50%
- correct: 0
- why: 0.99 x 0.001 / 0.011.
- CORRECT ANSWER: 9%

### 2

- q: Why is P(disease | positive) so low?
- options: 
  0. The disease rate rises after testing
  1. False positives from healthy people outnumber true positives
  2. The test sensitivity is only 9%
  3. Positive results are never informative
- correct: 1
- why: There are 9.99 false positives against 0.99 true positives.
- CORRECT ANSWER: False positives from healthy people outnumber true positives

### 3

- q: Maximum likelihood estimation chooses the parameter that:
- options: 
  0. Maximizes the prior probability alone
  1. Minimizes the size of the sample
  2. Makes the observed data most probable
  3. Matches the prior belief exactly
- correct: 2
- why: It maximizes P(data | theta).
- CORRECT ANSWER: Makes the observed data most probable

### 4

- q: What does Bayesian MAP estimation add compared with MLE?
- options: 
  0. A prior belief about the parameter
  1. A larger number of observations
  2. A second likelihood function
  3. A fixed confidence interval
- correct: 0
- why: The posterior combines likelihood and prior.
- CORRECT ANSWER: A prior belief about the parameter

### 5

- q: The Law of Large Numbers says that as trials increase:
- options: 
  0. The sample average approaches the expected mean
  1. Each individual outcome becomes predictable
  2. The population becomes normally distributed
  3. The sample variance grows without limit
- correct: 0
- why: Only the average converges.
- CORRECT ANSWER: The sample average approaches the expected mean

### 6

- q: The Central Limit Theorem concerns the distribution of:
- options: Sample sizes | Sample means | Individual observations | The population maximum
- correct: 1
- why: Means become approximately normal.
- CORRECT ANSWER: Sample means

### 7

- q: Which is a condition for the CLT on the slide?
- options: 
  0. A sample size of exactly 30
  1. A symmetric population only
  2. Finite mean and variance
  3. A normally distributed population
- correct: 2
- why: The population can be any shape.
- CORRECT ANSWER: Finite mean and variance

### 8

- q: An attribute shared by every character in "Guess Who" carries:
- options: Low information | Infinite information | Information only about rare characters | High information
- correct: 0
- why: Common attributes tell you little.
- CORRECT ANSWER: Low information

### 9

- q: High entropy means:
- options: A higher sample mean | More predictable events | Fewer possible outcomes | More uncertainty
- correct: 3
- why: Entropy measures uncertainty.
- CORRECT ANSWER: More uncertainty

### 10

- q: Disease prevalence is 1%, sensitivity 90%, false positive rate 9%. Find P(disease | positive).
- keywords: 0.009 | 0.0891 | 0.0981 | 0.09 | 9
- answer: P(+) = 0.9(0.01) + 0.09(0.99) = 0.009 + 0.0891 = 0.0981. So P(D|+) = 0.009 / 0.0981, about 0.092, or about 9%.

### 11

- q: Explain the difference between the Law of Large Numbers and the Central Limit Theorem.
- keywords: converges | mean | normal | distribution
- answer: LLN says the sample mean converges to the true mean as the sample grows. CLT says the distribution of sample means is approximately normal for large samples, whatever the population shape.
