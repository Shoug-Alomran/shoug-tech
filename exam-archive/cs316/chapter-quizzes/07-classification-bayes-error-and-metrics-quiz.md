# CS316 Classification Part 1 Quiz: Bayes Error and Metrics | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/07-classification-bayes-error-and-metrics-quiz/classification-bayes-error-and-metrics-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Bayes Error and Metrics

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 16 questions13 MCQ + 3 short answer19 points35 minutes

### Multiple Choice — Concept Application

Q1
P(Y=0|x) = 0.10, P(Y=1|x) = 0.70, P(Y=2|x) = 0.20. The optimal classifier under zero-one loss returns:

( )  A. Class 1

( )  B. Class 0

( )  C. Class 2

( )  D. No class, because there is no certainty

Q2
Why can even the optimal classifier not reach zero error?

( )  A. Its training set is always too small

( )  B. Classes overlap for some inputs

( )  C. It ignores conditional probabilities

( )  D. Zero-one loss cannot be minimized

Q3
In the dog, cat and possum matrix, what is the misclassification error?

( )  A. About 93.0%

( )  B. About 11.1%

( )  C. About 68.9%

( )  D. About 31.1%

Q4
For class Dog in the matrix, what is fp?

( )  A. 8

( )  B. 30

( )  C. 82

( )  D. 15

Q5
Where do false negatives for class j appear?

( )  A. In column j, off the diagonal

( )  B. In row j, off the diagonal

( )  C. Outside row j and column j

( )  D. On the main diagonal

Q6
For class Cat, recall is:

( )  A. 22/28

( )  B. 22/45

( )  C. 22/135

( )  D. 84/90

Q7
For class Cat, precision is:

( )  A. 84/107

( )  B. 22/135

( )  C. 22/28

( )  D. 22/45

Q8
What does specificity measure?

( )  A. Of all real j objects, how many were found

( )  B. The share of all predictions that are correct

( )  C. Of all non-j objects, how many were rejected

( )  D. Of everything called j, how many are j

Q9
Which classifier suits the secure facility, and why?

( )  A. Classifier 2, since it admits more people

( )  B. Classifier 1, since its accuracy is far higher

( )  C. Classifier 1, since false positives are costly

( )  D. Classifier 2, since its recall is higher

Q10
A spam filter must never send real email to junk. Which metric matters most for the spam class?

( )  A. Recall

( )  B. Hamming loss

( )  C. Precision

( )  D. Specificity of the non-spam class only

Q11
True labels {a, b}, predicted {b, c}. What are precision and recall?

( )  A. Precision 1 and recall 1/2

( )  B. Precision 1/2 and recall 1

( )  C. Precision 1/2 and recall 1/2

( )  D. Precision 1/3 and recall 1/3

Q12
For true {a, b} and predicted {b, c}, multilabel accuracy is:

( )  A. 2/3

( )  B. 1/4

( )  C. 1/3

( )  D. 1/2

Q13
Exact match ratio counts an object as correct only when:

( )  A. More than half of the labels are right

( )  B. At least one predicted label is right

( )  C. The whole predicted set equals the true set

( )  D. The predicted set is inside the true set

### Short Answer — Explain and Connect

Q14
Explain the Bayes error rate.

____

Q15
A confusion matrix has rows Dog [30, 2, 6], Cat [8, 22, 15], Possum [7, 4, 41]. For Possum, find tp, fp, fn and tn.

____

Q16
Why can accuracy be misleading? Use an example.

____

## Questions with answers (16)

Answer numbers count from 0, matching the numbered options.

### 1

- q: P(Y=0|x) = 0.10, P(Y=1|x) = 0.70, P(Y=2|x) = 0.20. The optimal classifier under zero-one loss returns:
- options: Class 1 | Class 0 | Class 2 | No class, because there is no certainty
- correct: 0
- why: It picks the class with the highest conditional probability.
- CORRECT ANSWER: Class 1

### 2

- q: Why can even the optimal classifier not reach zero error?
- options: 
  0. Its training set is always too small
  1. Classes overlap for some inputs
  2. It ignores conditional probabilities
  3. Zero-one loss cannot be minimized
- correct: 1
- why: That remaining error is the Bayes error rate.
- CORRECT ANSWER: Classes overlap for some inputs

### 3

- q: In the dog, cat and possum matrix, what is the misclassification error?
- options: About 93.0% | About 11.1% | About 68.9% | About 31.1%
- correct: 3
- why: Error is 1 - 93/135.
- CORRECT ANSWER: About 31.1%

### 4

- q: For class Dog in the matrix, what is fp?
- options: 8 | 30 | 82 | 15
- correct: 3
- why: Column sum without the diagonal: 8 + 7.
- CORRECT ANSWER: 15

### 5

- q: Where do false negatives for class j appear?
- options: 
  0. In column j, off the diagonal
  1. In row j, off the diagonal
  2. Outside row j and column j
  3. On the main diagonal
- correct: 1
- why: Actual j predicted as something else.
- CORRECT ANSWER: In row j, off the diagonal

### 6

- q: For class Cat, recall is:
- options: 22/28 | 22/45 | 22/135 | 84/90
- correct: 1
- why: Recall = tp/(tp + fn) = 22/(22 + 23).
- CORRECT ANSWER: 22/45

### 7

- q: For class Cat, precision is:
- options: 84/107 | 22/135 | 22/28 | 22/45
- correct: 2
- why: Precision = tp/(tp + fp) = 22/(22 + 6).
- CORRECT ANSWER: 22/28

### 8

- q: What does specificity measure?
- options: 
  0. Of all real j objects, how many were found
  1. The share of all predictions that are correct
  2. Of all non-j objects, how many were rejected
  3. Of everything called j, how many are j
- correct: 2
- why: Specificity = tn/(fp + tn).
- CORRECT ANSWER: Of all non-j objects, how many were rejected

### 9

- q: Which classifier suits the secure facility, and why?
- options: 
  0. Classifier 2, since it admits more people
  1. Classifier 1, since its accuracy is far higher
  2. Classifier 1, since false positives are costly
  3. Classifier 2, since its recall is higher
- correct: 2
- why: The accuracies are nearly equal; precision decides.
- CORRECT ANSWER: Classifier 1, since false positives are costly

### 10

- q: A spam filter must never send real email to junk. Which metric matters most for the spam class?
- options: Recall | Hamming loss | Precision | Specificity of the non-spam class only
- correct: 2
- why: A false positive sends real email to junk.
- CORRECT ANSWER: Precision

### 11

- q: True labels {a, b}, predicted {b, c}. What are precision and recall?
- options: 
  0. Precision 1 and recall 1/2
  1. Precision 1/2 and recall 1
  2. Precision 1/2 and recall 1/2
  3. Precision 1/3 and recall 1/3
- correct: 2
- why: One correct of two predicted and of two actual.
- CORRECT ANSWER: Precision 1/2 and recall 1/2

### 12

- q: For true {a, b} and predicted {b, c}, multilabel accuracy is:
- options: 2/3 | 1/4 | 1/3 | 1/2
- correct: 2
- why: Intersection 1 over union 3.
- CORRECT ANSWER: 1/3

### 13

- q: Exact match ratio counts an object as correct only when:
- options: 
  0. More than half of the labels are right
  1. At least one predicted label is right
  2. The whole predicted set equals the true set
  3. The predicted set is inside the true set
- correct: 2
- why: It is the strict metric.
- CORRECT ANSWER: The whole predicted set equals the true set

### 14

- q: Explain the Bayes error rate.
- keywords: smallest | irreducible | overlap | optimal
- answer: It is the smallest possible expected loss under zero-one loss, P(Y != g*(X)). It is irreducible because classes overlap, so even the optimal classifier makes mistakes.

### 15

- q: A confusion matrix has rows Dog [30, 2, 6], Cat [8, 22, 15], Possum [7, 4, 41]. For Possum, find tp, fp, fn and tn.
- keywords: 41 | 21 | 11 | 62
- answer: tp = 41. fp = 6 + 15 = 21. fn = 7 + 4 = 11. tn = 135 - 41 - 21 - 11 = 62.

### 16

- q: Why can accuracy be misleading? Use an example.
- keywords: imbalanced | cost | false positive | precision
- answer: With imbalanced classes or unequal error costs, accuracy can stay high while important mistakes happen. A 99.55% accurate facility guard still admitted 50 intruders, which precision reveals.
