# CS316 Chapter 2.2 Quiz: Importing, Summarizing and Visualizing Data | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/03-importing-summarizing-and-visualizing-data-quiz/importing-summarizing-and-visualizing-data-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Importing, Summarizing and Visualizing Data

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 15 questions12 MCQ + 3 short answer18 points35 minutes

### Multiple Choice — Concept Application

Q1
In the nutrition data, "situation" (living alone, as a couple, with family) is best described as:

( )  A. A continuous quantitative feature

( )  B. A design variable that defines a group

( )  C. An identifier column for each row

( )  D. A measurement that varies per person

Q2
Why is header=None passed when reading abalone.data?

( )  A. The file has no row of column names

( )  B. The file is not comma separated

( )  C. It removes the first row of data

( )  D. It makes column names come from row 2

Q3
The number of births in a hospital per day is:

( )  A. Discrete quantitative

( )  B. Continuous quantitative

( )  C. A design identifier

( )  D. Qualitative with ordered categories

Q4
Eye color with values blue, black, brown and green is:

( )  A. Discrete quantitative

( )  B. An index column

( )  C. Qualitative

( )  D. Continuous quantitative

Q5
Why did Python treat all 13 nutri features as quantitative at first?

( )  A. They were all continuous measurements

( )  B. read_excel always converts text to integers

( )  C. The file had no column names to read

( )  D. They were entered as whole numbers

Q6
Which line correctly recodes gender?

( )  A. nutri["gender"].replace(DICT).astype("category")

( )  B. nutri["gender"].value_counts(DICT).astype(float)

( )  C. nutri["gender"].describe(DICT).astype("category")

( )  D. nutri["gender"].astype("category").fillna(DICT)

Q7
What does describe report for a categorical column?

( )  A. min, max, median and range

( )  B. count, unique, top and freq

( )  C. count, mean, std and quartiles

( )  D. mean, mode, variance and sum

Q8
What does margins=True add to pd.crosstab?

( )  A. Only rows without missing values

( )  B. A chi-squared significance test

( )  C. Row and column totals

( )  D. Percentages inside each cell

Q9
The 0.75 sample quantile is also called:

( )  A. The interquartile range

( )  B. The third quartile

( )  C. The median

( )  D. The first quartile

Q10
If the sample variance is 81, what is the standard deviation?

( )  A. 40.5

( )  B. 6561

( )  C. 81

( )  D. 9

Q11
Which plot should show how height relates to weight?

( )  A. A scatter plot

( )  B. A single boxplot

( )  C. A bar plot

( )  D. A grouped count plot

Q12
To compare coffee consumption between men and women, use:

( )  A. A single histogram

( )  B. Side-by-side boxplots

( )  C. An empirical CDF of gender

( )  D. A scatter plot

### Short Answer — Explain and Connect

Q13
Explain the difference between design variables and measurement variables with an example of each.

____

Q14
Define the p-sample quantile.

____

Q15
In the crosstab, 78 of 141 women and 20 of 85 men are single. State the conclusion and why you use proportions.

____

## Questions with answers (15)

Answer numbers count from 0, matching the numbered options.

### 1

- q: In the nutrition data, "situation" (living alone, as a couple, with family) is best described as:
- options: 
  0. A continuous quantitative feature
  1. A design variable that defines a group
  2. An identifier column for each row
  3. A measurement that varies per person
- correct: 1
- why: It describes which group a person belongs to, not a measured outcome.
- CORRECT ANSWER: A design variable that defines a group

### 2

- q: Why is header=None passed when reading abalone.data?
- options: 
  0. The file has no row of column names
  1. The file is not comma separated
  2. It removes the first row of data
  3. It makes column names come from row 2
- correct: 0
- why: Without it, Pandas treats the first data row as headers.
- CORRECT ANSWER: The file has no row of column names

### 3

- q: The number of births in a hospital per day is:
- options: 
  0. Discrete quantitative
  1. Continuous quantitative
  2. A design identifier
  3. Qualitative with ordered categories
- correct: 0
- why: A count has a countable set of possible values.
- CORRECT ANSWER: Discrete quantitative

### 4

- q: Eye color with values blue, black, brown and green is:
- options: Discrete quantitative | An index column | Qualitative | Continuous quantitative
- correct: 2
- why: It has a fixed set of categories with no numeric meaning.
- CORRECT ANSWER: Qualitative

### 5

- q: Why did Python treat all 13 nutri features as quantitative at first?
- options: 
  0. They were all continuous measurements
  1. read_excel always converts text to integers
  2. The file had no column names to read
  3. They were entered as whole numbers
- correct: 3
- why: Category codes were stored as integers.
- CORRECT ANSWER: They were entered as whole numbers

### 6

- q: Which line correctly recodes gender?
- options: 
  0. nutri["gender"].replace(DICT).astype("category")
  1. nutri["gender"].value_counts(DICT).astype(float)
  2. nutri["gender"].describe(DICT).astype("category")
  3. nutri["gender"].astype("category").fillna(DICT)
- correct: 0
- why: replace maps codes to labels; astype sets the type.
- CORRECT ANSWER: nutri["gender"].replace(DICT).astype("category")

### 7

- q: What does describe report for a categorical column?
- options: 
  0. min, max, median and range
  1. count, unique, top and freq
  2. count, mean, std and quartiles
  3. mean, mode, variance and sum
- correct: 1
- why: The numeric summary applies only to quantitative features.
- CORRECT ANSWER: count, unique, top and freq

### 8

- q: What does margins=True add to pd.crosstab?
- options: 
  0. Only rows without missing values
  1. A chi-squared significance test
  2. Row and column totals
  3. Percentages inside each cell
- correct: 2
- why: It adds the All row and column.
- CORRECT ANSWER: Row and column totals

### 9

- q: The 0.75 sample quantile is also called:
- options: The interquartile range | The third quartile | The median | The first quartile
- correct: 1
- why: 25, 50 and 75 percentiles are the first, second and third quartiles.
- CORRECT ANSWER: The third quartile

### 10

- q: If the sample variance is 81, what is the standard deviation?
- options: 40.5 | 6561 | 81 | 9
- correct: 3
- why: The standard deviation is the square root of the variance.
- CORRECT ANSWER: 9

### 11

- q: Which plot should show how height relates to weight?
- options: A scatter plot | A single boxplot | A bar plot | A grouped count plot
- correct: 0
- why: Two quantitative variables.
- CORRECT ANSWER: A scatter plot

### 12

- q: To compare coffee consumption between men and women, use:
- options: A single histogram | Side-by-side boxplots | An empirical CDF of gender | A scatter plot
- correct: 1
- why: One qualitative and one quantitative variable.
- CORRECT ANSWER: Side-by-side boxplots

### 13

- q: Explain the difference between design variables and measurement variables with an example of each.
- keywords: design | measured | predictors | group
- answer: Design variables are fixed before collection and describe conditions or groups, such as gender, and act as predictors. Measurement variables record what was observed, such as height, and are what we explain or predict.

### 14

- q: Define the p-sample quantile.
- keywords: fraction | less than | greater than
- answer: A value x such that at least a fraction p of the data is less than or equal to x and at least a fraction 1-p is greater than or equal to x.

### 15

- q: In the crosstab, 78 of 141 women and 20 of 85 men are single. State the conclusion and why you use proportions.
- keywords: proportion | 55 | 24 | group sizes
- answer: About 55% of women and 24% of men are single, so the proportion of single men is smaller. Proportions are needed because the group sizes differ.
