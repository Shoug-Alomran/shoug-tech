# CS316 Normalization Quiz: Why Feature Scaling Matters | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/09-normalization-why-feature-scaling-matters-quiz/normalization-why-feature-scaling-matters-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Why Feature Scaling Matters

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 8 questions6 MCQ + 2 short answer10 points35 minutes

### Multiple Choice — Concept Application

Q1
After standardization, a feature has:

( )  A. Mean 0 and standard deviation 1

( )  B. Median 0 and IQR 1

( )  C. Mean 1 and standard deviation 0

( )  D. Minimum 0 and maximum 1

Q2
Which scaling maps values into [0, 1]?

( )  A. Standardization

( )  B. Min-max scaling

( )  C. Robust scaling

( )  D. L2 normalization of rows

Q3
How does unscaled data affect gradient descent?

( )  A. It zigzags and needs a tiny learning rate

( )  B. It always reaches a saddle point

( )  C. It no longer requires a gradient

( )  D. It converges in exactly one step

Q4
What is wrong with scaling the whole dataset before splitting?

( )  A. Scaling only works on one column

( )  B. The features lose their column names

( )  C. The model can no longer use the test set

( )  D. Test information leaks into training

Q5
Which scaler is least sensitive to outliers?

( )  A. RobustScaler

( )  B. MinMaxScaler

( )  C. None of them differ

( )  D. StandardScaler

Q6
What automatically applies the fit-on-training rule in cross-validation?

( )  A. A larger test set

( )  B. A scikit-learn Pipeline

( )  C. The fit_transform call on all data

( )  D. Setting a smaller learning rate

### Short Answer — Explain and Connect

Q7
Describe the correct order of scaling and modeling, and the risk of doing it wrongly.

____

Q8
A salary column has one extreme outlier. Which scaler do you choose and why?

____

## Questions with answers (8)

Answer numbers count from 0, matching the numbered options.

### 1

- q: After standardization, a feature has:
- options: 
  0. Mean 0 and standard deviation 1
  1. Median 0 and IQR 1
  2. Mean 1 and standard deviation 0
  3. Minimum 0 and maximum 1
- correct: 0
- why: z = (x - mean) / std.
- CORRECT ANSWER: Mean 0 and standard deviation 1

### 2

- q: Which scaling maps values into [0, 1]?
- options: Standardization | Min-max scaling | Robust scaling | L2 normalization of rows
- correct: 1
- why: x' = (x - min) / (max - min).
- CORRECT ANSWER: Min-max scaling

### 3

- q: How does unscaled data affect gradient descent?
- options: 
  0. It zigzags and needs a tiny learning rate
  1. It always reaches a saddle point
  2. It no longer requires a gradient
  3. It converges in exactly one step
- correct: 0
- why: The loss surface becomes a long, narrow valley.
- CORRECT ANSWER: It zigzags and needs a tiny learning rate

### 4

- q: What is wrong with scaling the whole dataset before splitting?
- options: 
  0. Scaling only works on one column
  1. The features lose their column names
  2. The model can no longer use the test set
  3. Test information leaks into training
- correct: 3
- why: Test rows influence the mean and standard deviation.
- CORRECT ANSWER: Test information leaks into training

### 5

- q: Which scaler is least sensitive to outliers?
- options: RobustScaler | MinMaxScaler | None of them differ | StandardScaler
- correct: 0
- why: It uses the median and IQR.
- CORRECT ANSWER: RobustScaler

### 6

- q: What automatically applies the fit-on-training rule in cross-validation?
- options: 
  0. A larger test set
  1. A scikit-learn Pipeline
  2. The fit_transform call on all data
  3. Setting a smaller learning rate
- correct: 1
- why: The slide names Pipeline.
- CORRECT ANSWER: A scikit-learn Pipeline

### 7

- q: Describe the correct order of scaling and modeling, and the risk of doing it wrongly.
- keywords: training | transform | leak | optimistic
- answer: Split first. Fit the scaler on training data, transform the training and test sets with those statistics, then fit the model. Scaling everything first leaks test information and makes the score too optimistic.

### 8

- q: A salary column has one extreme outlier. Which scaler do you choose and why?
- keywords: robust | median | iqr | outlier
- answer: RobustScaler, because the median and IQR are barely affected by a single outlier, whereas min-max would squeeze the other values into a tiny range.
