# CS316 Classification Part 2 Quiz: Binary Classification | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/08-binary-classification-quiz/binary-classification-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Binary Classification

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 16 questions13 MCQ + 3 short answer19 points35 minutes

### Multiple Choice — Concept Application

Q1
What is the main drawback of label encoding on a nominal feature?

( )  A. It introduces an order that may not exist

( )  B. It cannot represent two categories

( )  C. It always creates too many columns

( )  D. It removes the target column

Q2
A feature has three categories. One-hot encoding as on the slide produces:

( )  A. Two integer columns

( )  B. A single text column

( )  C. Three binary columns

( )  D. One integer column

Q3
What does the logistic function do?

( )  A. Maps any real number into (0, 1)

( )  B. Sums the feature values to one

( )  C. Rounds scores to the nearest integer

( )  D. Maps probabilities to the whole real line

Q4
The logit of p is:

( )  A. p / (1 + p)

( )  B. 1 / (1 + e^-p)

( )  C. log(p / (1 - p))

( )  D. log(1 - p)

Q5
At p = 0.5, what is the logit?

( )  A. 1

( )  B. -1

( )  C. 0

( )  D. 0.5

Q6
Why is the log-likelihood used?

( )  A. It removes the need for training data

( )  B. It turns the model into a linear regression

( )  C. It changes which parameters are best

( )  D. It turns products of probabilities into sums

Q7
Why are both num and Target dropped from X?

( )  A. They are both categorical features

( )  B. Pandas cannot process those two columns

( )  C. They contain missing values only

( )  D. Target comes from num, so num would leak the answer

Q8
What does model.score(X_test, y_test) return for logistic regression?

( )  A. Precision

( )  B. Accuracy

( )  C. Log-likelihood

( )  D. AUC

Q9
In a classification report, support means:

( )  A. The confidence of each prediction

( )  B. The number of actual occurrences of each class

( )  C. The number of predictions per class

( )  D. The number of correct predictions

Q10
Lowering the threshold from 0.5 to 0.2 usually does what?

( )  A. Raises recall and lowers precision

( )  B. Raises precision and lowers recall

( )  C. Lowers both metrics to zero

( )  D. Leaves both metrics unchanged

Q11
The x-axis of an ROC curve is:

( )  A. Precision

( )  B. Decision threshold

( )  C. True positive rate

( )  D. False positive rate

Q12
What does the ROC diagonal represent?

( )  A. A model with AUC of 1.0

( )  B. The Bayes error rate

( )  C. A perfect classifier

( )  D. A random classifier

Q13
An AUC of 0.5 means:

( )  A. No better than random

( )  B. Worse than random

( )  C. Perfect discrimination

( )  D. Half the data is mislabeled

### Short Answer — Explain and Connect

Q14
Explain the relationship between the logit and the sigmoid.

____

Q15
Why do precision and recall alone not fully evaluate a classifier?

____

Q16
In a heart disease model, which metric would you prioritize and why?

____

## Questions with answers (16)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What is the main drawback of label encoding on a nominal feature?
- options: 
  0. It introduces an order that may not exist
  1. It cannot represent two categories
  2. It always creates too many columns
  3. It removes the target column
- correct: 0
- why: The slide states this directly.
- CORRECT ANSWER: It introduces an order that may not exist

### 2

- q: A feature has three categories. One-hot encoding as on the slide produces:
- options: Two integer columns | A single text column | Three binary columns | One integer column
- correct: 2
- why: One binary column per category.
- CORRECT ANSWER: Three binary columns

### 3

- q: What does the logistic function do?
- options: 
  0. Maps any real number into (0, 1)
  1. Sums the feature values to one
  2. Rounds scores to the nearest integer
  3. Maps probabilities to the whole real line
- correct: 0
- why: The logit does the reverse mapping.
- CORRECT ANSWER: Maps any real number into (0, 1)

### 4

- q: The logit of p is:
- options: p / (1 + p) | 1 / (1 + e^-p) | log(p / (1 - p)) | log(1 - p)
- correct: 2
- why: It is the log-odds.
- CORRECT ANSWER: log(p / (1 - p))

### 5

- q: At p = 0.5, what is the logit?
- options: 1 | -1 | 0 | 0.5
- correct: 2
- why: log(1) = 0.
- CORRECT ANSWER: 0

### 6

- q: Why is the log-likelihood used?
- options: 
  0. It removes the need for training data
  1. It turns the model into a linear regression
  2. It changes which parameters are best
  3. It turns products of probabilities into sums
- correct: 3
- why: It simplifies computation and improves stability.
- CORRECT ANSWER: It turns products of probabilities into sums

### 7

- q: Why are both num and Target dropped from X?
- options: 
  0. They are both categorical features
  1. Pandas cannot process those two columns
  2. They contain missing values only
  3. Target comes from num, so num would leak the answer
- correct: 3
- why: Keeping num would reveal the label.
- CORRECT ANSWER: Target comes from num, so num would leak the answer

### 8

- q: What does model.score(X_test, y_test) return for logistic regression?
- options: Precision | Accuracy | Log-likelihood | AUC
- correct: 1
- why: The slide notes the variable name is misleading.
- CORRECT ANSWER: Accuracy

### 9

- q: In a classification report, support means:
- options: 
  0. The confidence of each prediction
  1. The number of actual occurrences of each class
  2. The number of predictions per class
  3. The number of correct predictions
- correct: 1
- why: It counts actual occurrences.
- CORRECT ANSWER: The number of actual occurrences of each class

### 10

- q: Lowering the threshold from 0.5 to 0.2 usually does what?
- options: 
  0. Raises recall and lowers precision
  1. Raises precision and lowers recall
  2. Lowers both metrics to zero
  3. Leaves both metrics unchanged
- correct: 0
- why: More cases are called positive.
- CORRECT ANSWER: Raises recall and lowers precision

### 11

- q: The x-axis of an ROC curve is:
- options: Precision | Decision threshold | True positive rate | False positive rate
- correct: 3
- why: FPR is 1 - specificity.
- CORRECT ANSWER: False positive rate

### 12

- q: What does the ROC diagonal represent?
- options: A model with AUC of 1.0 | The Bayes error rate | A perfect classifier | A random classifier
- correct: 3
- why: It has no discrimination ability.
- CORRECT ANSWER: A random classifier

### 13

- q: An AUC of 0.5 means:
- options: No better than random | Worse than random | Perfect discrimination | Half the data is mislabeled
- correct: 0
- why: 1.0 is perfect and 0.5 is random.
- CORRECT ANSWER: No better than random

### 14

- q: Explain the relationship between the logit and the sigmoid.
- keywords: inverse | probability | log-odds | linear
- answer: They are inverses. The logit maps a probability to log-odds, which equal the linear combination of features. The sigmoid maps the linear score back to a probability between 0 and 1.

### 15

- q: Why do precision and recall alone not fully evaluate a classifier?
- keywords: threshold | imbalanced | roc
- answer: They depend on one decision threshold, say nothing about other thresholds, and can mislead on imbalanced data. ROC and AUC evaluate across thresholds.

### 16

- q: In a heart disease model, which metric would you prioritize and why?
- keywords: recall | false negative | missed
- answer: Recall for the disease class, because a false negative is a missed patient, which is the most serious error in this setting.
