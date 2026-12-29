# CS316 Chapter 8 Quiz: Cross-Validation and Grid Search | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/15-cross-validation-and-grid-search-quiz/cross-validation-and-grid-search-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Cross-Validation and Grid Search

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 9 questions7 MCQ + 2 short answer11 points35 minutes

### Multiple Choice — Concept Application

Q1
What is the main weakness of evaluating with one train/test split?

( )  A. It cannot compute an accuracy for the model

( )  B. It always overestimates training loss

( )  C. The score depends on which rows land in the test set

( )  D. It needs more data than cross-validation does

Q2
Why is tuning a model on the test set a problem?

( )  A. It removes the need for hyperparameters

( )  B. Tuning cannot run on a held-out sample

( )  C. It makes the training loss rise

( )  D. The score then measures our own choices

Q3
In 5-fold cross-validation, how often is each fold the validation set?

( )  A. Twice

( )  B. Four times

( )  C. Once

( )  D. Five times

Q4
What does the standard deviation of the k scores tell you?

( )  A. The model's bias on the test set

( )  B. Which fold has the most rows

( )  C. How stable the model is

( )  D. How many fits grid search needs

Q5
Which is a hyperparameter?

( )  A. The mean of the fold scores

( )  B. A prediction on a validation row

( )  C. A value set before training, such as C

( )  D. A weight learned during training

Q6
A grid has 3 values of C and 4 of gamma, with 5 folds. How many fits?

( )  A. 20

( )  B. 12

( )  C. 60

( )  D. 17

Q7
How does grid search choose the winner?

( )  A. The first combination that trains without error

( )  B. The combination with the lowest training loss

( )  C. The combination with the best mean CV score

( )  D. The combination with the most hyperparameters

### Short Answer — Explain and Connect

Q8
Describe the steps of k-fold cross-validation and what you report.

____

Q9
Explain the difference between a parameter and a hyperparameter.

____

## Questions with answers (9)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What is the main weakness of evaluating with one train/test split?
- options: 
  0. It cannot compute an accuracy for the model
  1. It always overestimates training loss
  2. The score depends on which rows land in the test set
  3. It needs more data than cross-validation does
- correct: 2
- why: Different random splits give noticeably different scores.
- CORRECT ANSWER: The score depends on which rows land in the test set

### 2

- q: Why is tuning a model on the test set a problem?
- options: 
  0. It removes the need for hyperparameters
  1. Tuning cannot run on a held-out sample
  2. It makes the training loss rise
  3. The score then measures our own choices
- correct: 3
- why: The slide says we are no longer measuring the future.
- CORRECT ANSWER: The score then measures our own choices

### 3

- q: In 5-fold cross-validation, how often is each fold the validation set?
- options: Twice | Four times | Once | Five times
- correct: 2
- why: Each fold validates exactly once.
- CORRECT ANSWER: Once

### 4

- q: What does the standard deviation of the k scores tell you?
- options: 
  0. The model's bias on the test set
  1. Which fold has the most rows
  2. How stable the model is
  3. How many fits grid search needs
- correct: 2
- why: The mean estimates performance; the spread shows stability.
- CORRECT ANSWER: How stable the model is

### 5

- q: Which is a hyperparameter?
- options: 
  0. The mean of the fold scores
  1. A prediction on a validation row
  2. A value set before training, such as C
  3. A weight learned during training
- correct: 2
- why: Weights are parameters, learned from data.
- CORRECT ANSWER: A value set before training, such as C

### 6

- q: A grid has 3 values of C and 4 of gamma, with 5 folds. How many fits?
- options: 20 | 12 | 60 | 17
- correct: 2
- why: 3 x 4 = 12 combinations, times 5 folds.
- CORRECT ANSWER: 60

### 7

- q: How does grid search choose the winner?
- options: 
  0. The first combination that trains without error
  1. The combination with the lowest training loss
  2. The combination with the best mean CV score
  3. The combination with the most hyperparameters
- correct: 2
- why: Each combination is scored with k-fold cross-validation.
- CORRECT ANSWER: The combination with the best mean CV score

### 8

- q: Describe the steps of k-fold cross-validation and what you report.
- keywords: folds | validation | train | mean | standard deviation
- answer: Split the training data into k equal folds. Hold out one for validation, train on the other k-1, and repeat k times so each fold validates once. Report the mean of the k scores with their standard deviation.

### 9

- q: Explain the difference between a parameter and a hyperparameter.
- keywords: learned | set | before training | weights
- answer: Parameters, such as weights, are learned from the data. Hyperparameters are set by us before training, and grid search compares candidate values.
