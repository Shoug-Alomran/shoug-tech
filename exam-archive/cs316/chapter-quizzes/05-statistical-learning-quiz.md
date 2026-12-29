# CS316 Chapter 3 Quiz: Statistical Learning | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/05-statistical-learning-quiz/statistical-learning-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Statistical Learning

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
In Y = f(X) + error, what does the error term capture?

( )  A. The difference between training and test loss

( )  B. The slope of the fitted regression line

( )  C. Measurement errors and other discrepancies

( )  D. The features left out of the training set

Q2
Predicting whether a tumour is benign or malignant is:

( )  A. Classification

( )  B. Regression

( )  C. Clustering

( )  D. Dimensionality reduction

Q3
What is the zero-one loss when the predicted class equals the true class?

( )  A. 1

( )  B. The class probability

( )  C. The squared difference

( )  D. 0

Q4
Risk is best defined as:

( )  A. The expected loss over the data distribution

( )  B. The squared distance of one prediction

( )  C. The average loss on the training set

( )  D. The loss on a single observation

Q5
The regression function at X = x is:

( )  A. argmax P(Y = y | X = x)

( )  B. Var(Y | X = x)

( )  C. P(Y = 1 | X = x)

( )  D. E(Y | X = x)

Q6
Why does prediction error remain even if we knew f exactly?

( )  A. At each x there is a distribution of possible Y values

( )  B. Squared-error loss overstates large errors

( )  C. The training set can never be large enough

( )  D. The model class is always too simple

Q7
Which method is unsupervised on the slides?

( )  A. Regression

( )  B. Decision rules learned from labels

( )  C. Principal component analysis

( )  D. Binary classification

Q8
Which term is an expectation over the true distribution?

( )  A. Risk

( )  B. Loss

( )  C. Training loss

( )  D. Error

Q9
The learner is defined as the function in class G that:

( )  A. Minimizes the true risk directly

( )  B. Minimizes the training loss

( )  C. Fits only the test sample exactly

( )  D. Maximizes the test accuracy

Q10
A model has zero training loss but poor predictions on new data. This is:

( )  A. Model selection bias

( )  B. Overfitting

( )  C. Underfitting

( )  D. Irreducible error

Q11
What makes test loss an unbiased estimate of generalization risk?

( )  A. The test sample is larger than training

( )  B. The test loss is always lower

( )  C. The test sample is separate from training

( )  D. The test sample uses a different distribution

Q12
If the test set is used for model selection, what else is needed?

( )  A. A larger learning rate

( )  B. A third set for final testing

( )  C. A second loss function

( )  D. Fewer training examples

### Short Answer — Explain and Connect

Q13
Distinguish error, loss, training loss and risk.

____

Q14
State the reducible and irreducible parts of expected squared error and how each can be changed.

____

Q15
Explain why minimizing training loss is not the ultimate goal.

____

## Questions with answers (15)

Answer numbers count from 0, matching the numbered options.

### 1

- q: In Y = f(X) + error, what does the error term capture?
- options: 
  0. The difference between training and test loss
  1. The slope of the fitted regression line
  2. Measurement errors and other discrepancies
  3. The features left out of the training set
- correct: 2
- why: The slide defines it that way.
- CORRECT ANSWER: Measurement errors and other discrepancies

### 2

- q: Predicting whether a tumour is benign or malignant is:
- options: Classification | Regression | Clustering | Dimensionality reduction
- correct: 0
- why: The response lies in a finite set of classes.
- CORRECT ANSWER: Classification

### 3

- q: What is the zero-one loss when the predicted class equals the true class?
- options: 1 | The class probability | The squared difference | 0
- correct: 3
- why: It incurs 1 only when they differ.
- CORRECT ANSWER: 0

### 4

- q: Risk is best defined as:
- options: 
  0. The expected loss over the data distribution
  1. The squared distance of one prediction
  2. The average loss on the training set
  3. The loss on a single observation
- correct: 0
- why: Risk is E Loss(Y, g(X)).
- CORRECT ANSWER: The expected loss over the data distribution

### 5

- q: The regression function at X = x is:
- options: argmax P(Y = y | X = x) | Var(Y | X = x) | P(Y = 1 | X = x) | E(Y | X = x)
- correct: 3
- why: It is the conditional average, and it minimizes mean squared error.
- CORRECT ANSWER: E(Y | X = x)

### 6

- q: Why does prediction error remain even if we knew f exactly?
- options: 
  0. At each x there is a distribution of possible Y values
  1. Squared-error loss overstates large errors
  2. The training set can never be large enough
  3. The model class is always too simple
- correct: 0
- why: That spread is the irreducible error.
- CORRECT ANSWER: At each x there is a distribution of possible Y values

### 7

- q: Which method is unsupervised on the slides?
- options: 
  0. Regression
  1. Decision rules learned from labels
  2. Principal component analysis
  3. Binary classification
- correct: 2
- why: PCA learns structure with no response variable.
- CORRECT ANSWER: Principal component analysis

### 8

- q: Which term is an expectation over the true distribution?
- options: Risk | Loss | Training loss | Error
- correct: 0
- why: Training loss is a sample average; loss and error apply to one point.
- CORRECT ANSWER: Risk

### 9

- q: The learner is defined as the function in class G that:
- options: 
  0. Minimizes the true risk directly
  1. Minimizes the training loss
  2. Fits only the test sample exactly
  3. Maximizes the test accuracy
- correct: 1
- why: True risk is unavailable, so training loss is minimized.
- CORRECT ANSWER: Minimizes the training loss

### 10

- q: A model has zero training loss but poor predictions on new data. This is:
- options: Model selection bias | Overfitting | Underfitting | Irreducible error
- correct: 1
- why: Poor generalization despite minimal training loss.
- CORRECT ANSWER: Overfitting

### 11

- q: What makes test loss an unbiased estimate of generalization risk?
- options: 
  0. The test sample is larger than training
  1. The test loss is always lower
  2. The test sample is separate from training
  3. The test sample uses a different distribution
- correct: 2
- why: It must be independent of the training data.
- CORRECT ANSWER: The test sample is separate from training

### 12

- q: If the test set is used for model selection, what else is needed?
- options: 
  0. A larger learning rate
  1. A third set for final testing
  2. A second loss function
  3. Fewer training examples
- correct: 1
- why: The slide calls for a third set once selection uses the second.
- CORRECT ANSWER: A third set for final testing

### 13

- q: Distinguish error, loss, training loss and risk.
- keywords: distance | one prediction | sample average | expected
- answer: Error is a general distance between a true value and its approximation. Loss is a specific function for one prediction. Training or test loss is the sample average of the loss. Risk is the expected loss over the true distribution.

### 14

- q: State the reducible and irreducible parts of expected squared error and how each can be changed.
- keywords: reducible | irreducible | variance | model
- answer: The reducible part is the squared gap between the estimate and f; a better model lowers it. The irreducible part is Var(error), which comes from randomness and no model can remove.

### 15

- q: Explain why minimizing training loss is not the ultimate goal.
- keywords: overfitting | new data | generalization
- answer: A function can match every training pair and reach zero loss but predict new data poorly. The goal is low generalization risk on unseen data.
