# CS316 Chapter 4 Quiz: Foundations of Predictive Modeling | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/06-foundations-of-predictive-modeling-quiz/foundations-of-predictive-modeling-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Foundations of Predictive Modeling

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 16 questions13 MCQ + 3 short answer19 points35 minutes

### Multiple Choice — Concept Application

Q1
What simplifies the search in a convex optimization problem?

( )  A. The feasible set can be any non-convex shape

( )  B. The function has several saddle points

( )  C. Every local minimum is also a global minimum

( )  D. The gradient is zero at every point

Q2
Why is least-squares linear regression convex?

( )  A. It uses a sigmoid activation function

( )  B. Its loss is computed on test data

( )  C. It always has a Hessian of zero

( )  D. Its objective is quadratic in the parameters

Q3
In which direction does the gradient point?

( )  A. Toward the nearest saddle point

( )  B. Along a level curve

( )  C. Steepest descent

( )  D. Steepest ascent

Q4
The Hessian matrix contains:

( )  A. Eigenvectors of the loss

( )  B. Second-order partial derivatives

( )  C. First-order partial derivatives

( )  D. Pairwise feature covariances

Q5
For f(x) = x² - 4x + 4 with the constraint x <= 1, where is the minimum?

( )  A. x = 0

( )  B. x = 4

( )  C. x = 1

( )  D. x = 2

Q6
Which statement matches the slide comparison?

( )  A. Newton's method needs second derivatives

( )  B. Both need only first derivatives

( )  C. Gradient descent needs the inverse Hessian

( )  D. Neither method needs any derivatives

Q7
Why does Newton's method struggle on very large problems?

( )  A. Computing and inverting the Hessian becomes infeasible

( )  B. It only works when the loss is non-convex

( )  C. It has too many learning rates to tune

( )  D. It cannot use gradient information at all

Q8
In x_new = x_old - alpha grad f(x_old), alpha is the:

( )  A. Learning rate

( )  B. Residual

( )  C. Hessian

( )  D. Regularizer

Q9
If MSE is 25, what is the RMSE?

( )  A. 625

( )  B. 5

( )  C. 12.5

( )  D. 25

Q10
High training error and high test error indicate:

( )  A. Overfitting

( )  B. Low bias

( )  C. A good fit

( )  D. Underfitting

Q11
High variance means the model is:

( )  A. Too simple to capture patterns

( )  B. Limited only by irreducible noise

( )  C. Too sensitive to the training set

( )  D. Unaffected by new training data

Q12
Train error 1%, test error 11%. The diagnosis is:

( )  A. High variance

( )  B. A good fit

( )  C. High bias

( )  D. High bias and high variance

Q13
Train error 15%, test error 16%. The diagnosis is:

( )  A. High bias

( )  B. High variance

( )  C. Overfitting

( )  D. A good fit

### Short Answer — Explain and Connect

Q14
Compare gradient descent and Newton's method on derivatives, cost per iteration and behaviour on non-convex problems.

____

Q15
Explain why the update x - eta grad f(x) decreases f.

____

Q16
Define bias and variance, and say which causes underfitting and which causes overfitting.

____

## Questions with answers (16)

Answer numbers count from 0, matching the numbered options.

### 1

- q: What simplifies the search in a convex optimization problem?
- options: 
  0. The feasible set can be any non-convex shape
  1. The function has several saddle points
  2. Every local minimum is also a global minimum
  3. The gradient is zero at every point
- correct: 2
- why: That is the defining benefit of convex problems.
- CORRECT ANSWER: Every local minimum is also a global minimum

### 2

- q: Why is least-squares linear regression convex?
- options: 
  0. It uses a sigmoid activation function
  1. Its loss is computed on test data
  2. It always has a Hessian of zero
  3. Its objective is quadratic in the parameters
- correct: 3
- why: A quadratic objective ensures a single global minimum.
- CORRECT ANSWER: Its objective is quadratic in the parameters

### 3

- q: In which direction does the gradient point?
- options: Toward the nearest saddle point | Along a level curve | Steepest descent | Steepest ascent
- correct: 3
- why: Descent moves opposite to it.
- CORRECT ANSWER: Steepest ascent

### 4

- q: The Hessian matrix contains:
- options: 
  0. Eigenvectors of the loss
  1. Second-order partial derivatives
  2. First-order partial derivatives
  3. Pairwise feature covariances
- correct: 1
- why: It describes local curvature.
- CORRECT ANSWER: Second-order partial derivatives

### 5

- q: For f(x) = x² - 4x + 4 with the constraint x <= 1, where is the minimum?
- options: x = 0 | x = 4 | x = 1 | x = 2
- correct: 2
- why: The unconstrained minimum at 2 is infeasible, and f decreases up to x = 1.
- CORRECT ANSWER: x = 1

### 6

- q: Which statement matches the slide comparison?
- options: 
  0. Newton's method needs second derivatives
  1. Both need only first derivatives
  2. Gradient descent needs the inverse Hessian
  3. Neither method needs any derivatives
- correct: 0
- why: Gradient descent needs only the gradient.
- CORRECT ANSWER: Newton's method needs second derivatives

### 7

- q: Why does Newton's method struggle on very large problems?
- options: 
  0. Computing and inverting the Hessian becomes infeasible
  1. It only works when the loss is non-convex
  2. It has too many learning rates to tune
  3. It cannot use gradient information at all
- correct: 0
- why: That cost grows quickly with the number of variables.
- CORRECT ANSWER: Computing and inverting the Hessian becomes infeasible

### 8

- q: In x_new = x_old - alpha grad f(x_old), alpha is the:
- options: Learning rate | Residual | Hessian | Regularizer
- correct: 0
- why: It controls the step size.
- CORRECT ANSWER: Learning rate

### 9

- q: If MSE is 25, what is the RMSE?
- options: 625 | 5 | 12.5 | 25
- correct: 1
- why: RMSE is the square root of MSE.
- CORRECT ANSWER: 5

### 10

- q: High training error and high test error indicate:
- options: Overfitting | Low bias | A good fit | Underfitting
- correct: 3
- why: The model is too simple to capture the pattern.
- CORRECT ANSWER: Underfitting

### 11

- q: High variance means the model is:
- options: 
  0. Too simple to capture patterns
  1. Limited only by irreducible noise
  2. Too sensitive to the training set
  3. Unaffected by new training data
- correct: 2
- why: High variance means it captures random noise.
- CORRECT ANSWER: Too sensitive to the training set

### 12

- q: Train error 1%, test error 11%. The diagnosis is:
- options: High variance | A good fit | High bias | High bias and high variance
- correct: 0
- why: Low train error with a large gap to test error.
- CORRECT ANSWER: High variance

### 13

- q: Train error 15%, test error 16%. The diagnosis is:
- options: High bias | High variance | Overfitting | A good fit
- correct: 0
- why: High train error with almost no gap.
- CORRECT ANSWER: High bias

### 14

- q: Compare gradient descent and Newton's method on derivatives, cost per iteration and behaviour on non-convex problems.
- keywords: first | hessian | cost | local | saddle
- answer: Gradient descent uses first derivatives, is cheap per iteration and works on non-convex problems, possibly stopping at a local minimum. Newton uses the Hessian, is expensive per iteration and is fast near the minimum, but on non-convex problems it can reach saddle points or diverge.

### 15

- q: Explain why the update x - eta grad f(x) decreases f.
- keywords: taylor | squared | gradient | negative
- answer: By a first-order Taylor expansion, f changes by about -eta times the squared gradient norm. That norm is non-negative, so f decreases for a small enough eta.

### 16

- q: Define bias and variance, and say which causes underfitting and which causes overfitting.
- keywords: simplistic | sensitivity | underfitting | overfitting
- answer: Bias is error from overly simple assumptions and causes underfitting. Variance is error from sensitivity to the training set and causes overfitting.
