# CS316 Chapter 10 Quiz: Hypothesis Testing | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/14-hypothesis-testing-quiz/hypothesis-testing-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Hypothesis Testing

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 13 questions10 MCQ + 3 short answer16 points35 minutes

### Multiple Choice — Concept Application

Q1
A sample mean is an example of a:

( )  A. Statistic

( )  B. Significance level

( )  C. Parameter

( )  D. Hypothesis

Q2
"We are 95% confident the mean is between 50 and 60" is:

( )  A. A point estimate

( )  B. A null hypothesis

( )  C. An interval estimate

( )  D. A p-value

Q3
The null hypothesis is:

( )  A. The default assumption of no effect

( )  B. The claim that a difference exists

( )  C. The threshold for rejecting a claim

( )  D. The probability of the observed result

Q4
The p-value is the probability of:

( )  A. H0 being true given the data

( )  B. H1 being true given the data

( )  C. Observing the result if H0 is true

( )  D. Making a Type II error

Q5
For two independent groups of 20 and 22, what is the df with equal variances?

( )  A. 40

( )  B. 41

( )  C. 19

( )  D. 42

Q6
With t = 2.27 and critical value 2.021 at alpha = 0.05, you should:

( )  A. Increase alpha to 0.5

( )  B. Reject H0

( )  C. Accept H1 with certainty

( )  D. Fail to reject H0

Q7
Two classifiers are scored on the same 10 folds. Which test fits?

( )  A. A test comparing variances only

( )  B. Paired t-test

( )  C. One-sample test on model A only

( )  D. Independent two-sample t-test

Q8
For the paired test on 10 folds, the degrees of freedom are:

( )  A. 9

( )  B. 18

( )  C. 10

( )  D. 20

Q9
A medical test tells a healthy person they have a disease. This is:

( )  A. A correct rejection

( )  B. A confidence error

( )  C. A Type I error

( )  D. A Type II error

Q10
Which change directly reduces Type II errors?

( )  A. Reporting fewer decimals

( )  B. Reducing the sample size

( )  C. Lowering alpha from 0.05 to 0.01

( )  D. Increasing the sample size

### Short Answer — Explain and Connect

Q11
Define Type I and Type II errors with a medical example of each.

____

Q12
Fold differences have mean 0.03 and standard deviation 0.01 over n = 25 folds. Compute t and df.

____

Q13
Explain what a p-value of 0.03 means at alpha = 0.05.

____

## Questions with answers (13)

Answer numbers count from 0, matching the numbered options.

### 1

- q: A sample mean is an example of a:
- options: Statistic | Significance level | Parameter | Hypothesis
- correct: 0
- why: It is calculated from sample data.
- CORRECT ANSWER: Statistic

### 2

- q: "We are 95% confident the mean is between 50 and 60" is:
- options: A point estimate | A null hypothesis | An interval estimate | A p-value
- correct: 2
- why: It gives a range.
- CORRECT ANSWER: An interval estimate

### 3

- q: The null hypothesis is:
- options: 
  0. The default assumption of no effect
  1. The claim that a difference exists
  2. The threshold for rejecting a claim
  3. The probability of the observed result
- correct: 0
- why: H1 is the claim being tested.
- CORRECT ANSWER: The default assumption of no effect

### 4

- q: The p-value is the probability of:
- options: 
  0. H0 being true given the data
  1. H1 being true given the data
  2. Observing the result if H0 is true
  3. Making a Type II error
- correct: 2
- why: It is conditional on H0.
- CORRECT ANSWER: Observing the result if H0 is true

### 5

- q: For two independent groups of 20 and 22, what is the df with equal variances?
- options: 40 | 41 | 19 | 42
- correct: 0
- why: n1 + n2 - 2.
- CORRECT ANSWER: 40

### 6

- q: With t = 2.27 and critical value 2.021 at alpha = 0.05, you should:
- options: Increase alpha to 0.5 | Reject H0 | Accept H1 with certainty | Fail to reject H0
- correct: 1
- why: 2.27 exceeds 2.021.
- CORRECT ANSWER: Reject H0

### 7

- q: Two classifiers are scored on the same 10 folds. Which test fits?
- options: 
  0. A test comparing variances only
  1. Paired t-test
  2. One-sample test on model A only
  3. Independent two-sample t-test
- correct: 1
- why: Scores on the same fold are matched.
- CORRECT ANSWER: Paired t-test

### 8

- q: For the paired test on 10 folds, the degrees of freedom are:
- options: 9 | 18 | 10 | 20
- correct: 0
- why: n - 1.
- CORRECT ANSWER: 9

### 9

- q: A medical test tells a healthy person they have a disease. This is:
- options: A correct rejection | A confidence error | A Type I error | A Type II error
- correct: 2
- why: A false alarm.
- CORRECT ANSWER: A Type I error

### 10

- q: Which change directly reduces Type II errors?
- options: 
  0. Reporting fewer decimals
  1. Reducing the sample size
  2. Lowering alpha from 0.05 to 0.01
  3. Increasing the sample size
- correct: 3
- why: Lowering alpha reduces Type I errors.
- CORRECT ANSWER: Increasing the sample size

### 11

- q: Define Type I and Type II errors with a medical example of each.
- keywords: false positive | false negative | healthy | missed
- answer: Type I is rejecting a true H0, a false positive: a healthy person is told they are ill. Type II is failing to reject a false H0, a false negative: a real disease is missed.

### 12

- q: Fold differences have mean 0.03 and standard deviation 0.01 over n = 25 folds. Compute t and df.
- keywords: 15 | 24 | 0.002
- answer: SE = 0.01 / sqrt(25) = 0.002. t = 0.03 / 0.002 = 15, with df = 24.

### 13

- q: Explain what a p-value of 0.03 means at alpha = 0.05.
- keywords: if h0 | probability | reject
- answer: If H0 were true, there would be a 3% chance of a result at least this extreme. Since 0.03 is below 0.05, we reject H0.
