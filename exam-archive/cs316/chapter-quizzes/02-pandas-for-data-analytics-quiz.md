# CS316 Chapter 2.1 Quiz: Pandas for Data Analytics | Shoug's Digital Garden

Course: CS316  
Source: docs/academics/computer-science/cs316/exams/02-pandas-for-data-analytics-quiz/pandas-for-data-analytics-quiz.html

## Paper

SELF-GRADED · COMPREHENSIVE PRACTICE

### Pandas for Data Analytics

 Apply the chapter’s definitions, distinctions, techniques, and quality implications. Submit for instant grading; every item includes an explanation or model answer.

 16 questions13 MCQ + 3 short answer19 points35 minutes

### Multiple Choice — Concept Application

Q1
Which description matches a Pandas Series?

( )  A. A one-dimensional labeled array

( )  B. A list of DataFrames stored by key

( )  C. A connection to a SQL table

( )  D. A two-dimensional labeled table

Q2
What is the index of pd.Series({"a": 10, "b": 20})?

( )  A. The integers 0 and 1

( )  B. The values 10 and 20

( )  C. No index until one is assigned

( )  D. The labels a and b

Q3
How many values does pd.Series(5, index=[0, 1, 2, 3]) contain?

( )  A. Four

( )  B. Zero

( )  C. One

( )  D. Five

Q4
For a Series with default index, what does s[1:4] return?

( )  A. Only the elements at positions 1 and 4

( )  B. The elements at positions 1, 2, 3 and 4

( )  C. The elements at positions 0 to 3

( )  D. The elements at positions 1, 2 and 3

Q5
For labels a to e, what does s["a":"c"] return?

( )  A. Only the elements labeled a and c

( )  B. The elements labeled b and c

( )  C. The elements labeled a, b and c

( )  D. The elements labeled a and b

Q6
What does df[["Name", "Age"]] return?

( )  A. The first two rows of the table

( )  B. A DataFrame with those two columns

( )  C. A list containing two Series

( )  D. A Series holding both columns

Q7
Which filter is written correctly?

( )  A. df[df["a"] > 1 and df["b"] < 5]

( )  B. df[(df["a"] > 1) & (df["b"] < 5)]

( )  C. df[df["a"] > 1 & df["b"] < 5]

( )  D. df[(df["a"] > 1) and (df["b"] < 5)]

Q8
What does df.iloc[:3, 1:3] select?

( )  A. Rows 0 to 3 and columns 1 to 3

( )  B. Rows labeled 3 and columns labeled 1 to 3

( )  C. Rows 1 to 2 and columns 0 to 2

( )  D. Rows 0 to 2 and columns 1 and 2

Q9
Which read_csv parameter loads only certain columns?

( )  A. sep

( )  B. header

( )  C. usecols

( )  D. index_col

Q10
What does pd.read_excel(path, sheet_name=None) return?

( )  A. Only the first sheet as a DataFrame

( )  B. Only the last sheet as a DataFrame

( )  C. One DataFrame merging every sheet

( )  D. A dictionary of DataFrames, one per sheet

Q11
JSON shaped as a list of row dictionaries matches which orient?

( )  A. index

( )  B. columns

( )  C. lines

( )  D. records

Q12
Which if_exists value adds new rows to an existing SQL table?

( )  A. fail

( )  B. replace

( )  C. insert

( )  D. append

Q13
Which call writes newline-delimited JSON?

( )  A. df.to_json(p, orient="records", lines=True)

( )  B. df.to_json(p, orient="split", lines=True)

( )  C. df.to_json(p, orient="columns", lines=True)

( )  D. df.to_json(p, orient="index", lines=True)

### Short Answer — Explain and Connect

Q14
Explain the difference between loc and iloc, including how each treats the end of a slice.

____

Q15
Write code that selects the Name and Age columns, then explain why two pairs of brackets are needed.

____

Q16
Describe the three if_exists options in to_sql.

____

## Questions with answers (16)

Answer numbers count from 0, matching the numbered options.

### 1

- q: Which description matches a Pandas Series?
- options: 
  0. A one-dimensional labeled array
  1. A list of DataFrames stored by key
  2. A connection to a SQL table
  3. A two-dimensional labeled table
- correct: 0
- why: A DataFrame is the two-dimensional table; each of its columns is a Series.
- CORRECT ANSWER: A one-dimensional labeled array

### 2

- q: What is the index of pd.Series({"a": 10, "b": 20})?
- options: The integers 0 and 1 | The values 10 and 20 | No index until one is assigned | The labels a and b
- correct: 3
- why: Dictionary keys become the index.
- CORRECT ANSWER: The labels a and b

### 3

- q: How many values does pd.Series(5, index=[0, 1, 2, 3]) contain?
- options: Four | Zero | One | Five
- correct: 0
- why: A scalar is repeated once for every index label.
- CORRECT ANSWER: Four

### 4

- q: For a Series with default index, what does s[1:4] return?
- options: 
  0. Only the elements at positions 1 and 4
  1. The elements at positions 1, 2, 3 and 4
  2. The elements at positions 0 to 3
  3. The elements at positions 1, 2 and 3
- correct: 3
- why: Position slices exclude the end.
- CORRECT ANSWER: The elements at positions 1, 2 and 3

### 5

- q: For labels a to e, what does s["a":"c"] return?
- options: 
  0. Only the elements labeled a and c
  1. The elements labeled b and c
  2. The elements labeled a, b and c
  3. The elements labeled a and b
- correct: 2
- why: Label slices include the end label.
- CORRECT ANSWER: The elements labeled a, b and c

### 6

- q: What does df[["Name", "Age"]] return?
- options: 
  0. The first two rows of the table
  1. A DataFrame with those two columns
  2. A list containing two Series
  3. A Series holding both columns
- correct: 1
- why: A list of columns returns a DataFrame.
- CORRECT ANSWER: A DataFrame with those two columns

### 7

- q: Which filter is written correctly?
- options: 
  0. df[df["a"] > 1 and df["b"] < 5]
  1. df[(df["a"] > 1) & (df["b"] < 5)]
  2. df[df["a"] > 1 & df["b"] < 5]
  3. df[(df["a"] > 1) and (df["b"] < 5)]
- correct: 1
- why: Use & with parentheses around each condition.
- CORRECT ANSWER: df[(df["a"] > 1) & (df["b"] < 5)]

### 8

- q: What does df.iloc[:3, 1:3] select?
- options: 
  0. Rows 0 to 3 and columns 1 to 3
  1. Rows labeled 3 and columns labeled 1 to 3
  2. Rows 1 to 2 and columns 0 to 2
  3. Rows 0 to 2 and columns 1 and 2
- correct: 3
- why: iloc uses integer positions with exclusive ends.
- CORRECT ANSWER: Rows 0 to 2 and columns 1 and 2

### 9

- q: Which read_csv parameter loads only certain columns?
- options: sep | header | usecols | index_col
- correct: 2
- why: usecols selects columns to read.
- CORRECT ANSWER: usecols

### 10

- q: What does pd.read_excel(path, sheet_name=None) return?
- options: 
  0. Only the first sheet as a DataFrame
  1. Only the last sheet as a DataFrame
  2. One DataFrame merging every sheet
  3. A dictionary of DataFrames, one per sheet
- correct: 3
- why: The slide says None reads all sheets into a dictionary.
- CORRECT ANSWER: A dictionary of DataFrames, one per sheet

### 11

- q: JSON shaped as a list of row dictionaries matches which orient?
- options: index | columns | lines | records
- correct: 3
- why: records means a list of dictionaries, one per row.
- CORRECT ANSWER: records

### 12

- q: Which if_exists value adds new rows to an existing SQL table?
- options: fail | replace | insert | append
- correct: 3
- why: replace drops the table, and fail raises an error.
- CORRECT ANSWER: append

### 13

- q: Which call writes newline-delimited JSON?
- options: 
  0. df.to_json(p, orient="records", lines=True)
  1. df.to_json(p, orient="split", lines=True)
  2. df.to_json(p, orient="columns", lines=True)
  3. df.to_json(p, orient="index", lines=True)
- correct: 0
- why: lines=True is only valid with orient="records".
- CORRECT ANSWER: df.to_json(p, orient="records", lines=True)

### 14

- q: Explain the difference between loc and iloc, including how each treats the end of a slice.
- keywords: label | position | inclusive | exclusive
- answer: loc selects by label or condition and its slice end is inclusive. iloc selects by integer position and its slice end is exclusive.

### 15

- q: Write code that selects the Name and Age columns, then explain why two pairs of brackets are needed.
- keywords: list | dataframe | columns
- answer: df[["Name", "Age"]]. The inner brackets are a Python list of column names; the outer ones index the DataFrame, and the result is a DataFrame.

### 16

- q: Describe the three if_exists options in to_sql.
- keywords: replace | append | fail
- answer: replace drops the table and recreates it, append inserts into the existing table, and fail raises an error if the table already exists.
