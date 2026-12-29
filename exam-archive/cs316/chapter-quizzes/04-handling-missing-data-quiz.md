# CS316 Chapter 2.3 Quiz: Handling Missing Data | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/04-handling-missing-data-quiz/handling-missing-data-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Handling Missing Data

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 9 questions7 MCQ + 2 short answer11 points35 minutes

### Multiple Choice — Concept Application

Q1
Which expression gives the number of missing values per column?

( )  A. df.count().isnull()

( )  B. df.dropna().sum()

( )  C. df.isnull()

( )  D. df.isnull().sum()

Q2
Students who registered late have no Major 1 score because they had not yet taken it. This is:

( )  A. MCAR

( )  B. MAR

( )  C. Not a missing data problem

( )  D. MNAR

Q3
A student who failed the final deliberately skips submitting it. This is:

( )  A. MAR

( )  B. MNAR

( )  C. MCAR

( )  D. Sequence data

Q4
A project column is skewed by a few zero scores. Which fill is most defensible?

( )  A. The column median

( )  B. The maximum score

( )  C. A forward fill

( )  D. The column mean

Q5
Forward fill is best suited to:

( )  A. Time series or sequential data

( )  B. Columns with no missing values

( )  C. Student identity columns

( )  D. Unordered categorical columns

Q6
What does df.dropna(axis=1) do?

( )  A. Removes only rows that are entirely empty

( )  B. Fills missing values with column means

( )  C. Removes rows containing missing values

( )  D. Removes columns containing missing values

Q7
What does thresh control in dropna?

( )  A. The value used to fill missing cells

( )  B. The maximum number of rows to remove

( )  C. The percentage of rows to fill

( )  D. The minimum number of non-null values to keep

### Short Answer — Explain and Connect

Q8
Define MCAR, MAR and MNAR.

____

Q9
Why should you not fill every column with its mean?

____

## Questions with answers (9)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which expression gives the number of missing values per column?
- options: df.count().isnull() | df.dropna().sum() | df.isnull() | df.isnull().sum()
- correct: 3
- why: True counts as 1, so sum counts the missing entries.
- CORRECT ANSWER: df.isnull().sum()

### 2

- q: Students who registered late have no Major 1 score because they had not yet taken it. This is:
- options: MCAR | MAR | Not a missing data problem | MNAR
- correct: 1
- why: The missingness depends on other observed data, the registration date.
- CORRECT ANSWER: MAR

### 3

- q: A student who failed the final deliberately skips submitting it. This is:
- options: MAR | MNAR | MCAR | Sequence data
- correct: 1
- why: The chance of missing depends on the missing value itself.
- CORRECT ANSWER: MNAR

### 4

- q: A project column is skewed by a few zero scores. Which fill is most defensible?
- options: The column median | The maximum score | A forward fill | The column mean
- correct: 0
- why: The median is less affected by outliers.
- CORRECT ANSWER: The column median

### 5

- q: Forward fill is best suited to:
- options: 
  0. Time series or sequential data
  1. Columns with no missing values
  2. Student identity columns
  3. Unordered categorical columns
- correct: 0
- why: It uses the neighbouring value, which needs a meaningful order.
- CORRECT ANSWER: Time series or sequential data

### 6

- q: What does df.dropna(axis=1) do?
- options: 
  0. Removes only rows that are entirely empty
  1. Fills missing values with column means
  2. Removes rows containing missing values
  3. Removes columns containing missing values
- correct: 3
- why: axis=1 refers to columns.
- CORRECT ANSWER: Removes columns containing missing values

### 7

- q: What does thresh control in dropna?
- options: 
  0. The value used to fill missing cells
  1. The maximum number of rows to remove
  2. The percentage of rows to fill
  3. The minimum number of non-null values to keep
- correct: 3
- why: Rows or columns below the threshold are dropped.
- CORRECT ANSWER: The minimum number of non-null values to keep

### 8

- q: Define MCAR, MAR and MNAR.
- keywords: random | observed | missing value itself
- answer: MCAR: unrelated to any value. MAR: depends on other observed data. MNAR: depends on the missing value itself.

### 9

- q: Why should you not fill every column with its mean?
- keywords: outliers | skewed | bias | mnar
- answer: The mean is sensitive to outliers and skew, and filling MNAR data can bias results and hide important cases. The right approach depends on what the column means.
