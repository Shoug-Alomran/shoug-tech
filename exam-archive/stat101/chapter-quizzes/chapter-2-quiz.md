# STAT101 · Chapter 2 Quiz — Graphs, Charts, and Tables

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-2-quiz/chapter-2-quiz.html

## Paper

### Multiple Choice
 8 points · 1 each

Q1A company wants to know how many of each department's employees (Sales, HR, IT, Finance) work overtime. Which chart is most appropriate?§ 2.2

( )  a) Histogram

( )  b) Bar chart

( )  c) Scatter diagram

( )  d) Ogive

Q2A dataset has n = 50 observations. Using the 2^k ≥ n rule, how many classes should you use?§ 2.1

( )  a) 5

( )  b) 6

( )  c) 7

( )  d) 50

Q3The largest value in a dataset is 187 and the smallest is 22. You decide to use 6 classes. What is the class width (before rounding to a "nicer" number)?§ 2.1

( )  a) 20.5

( )  b) 27.5

( )  c) 30.8

( )  d) 165

Q4Which statement about histograms and bar charts is TRUE?§ 2.1

( )  a) Both always have gaps between bars.

( )  b) Histograms have gaps; bar charts do not.

( )  c) Bar charts have gaps between bars; histograms do not.

( )  d) Neither ever has gaps.

Q5A scatter diagram shows points that steadily rise from the lower-left to the upper-right, following a straight-line pattern. This indicates:§ 2.3

( )  a) A negative linear relationship

( )  b) No relationship

( )  c) A curvilinear relationship

( )  d) A positive linear relationship

Q6Which chart is specifically designed to separate the "vital few" categories from the "trivial many," sorting bars from highest to lowest?§ 2.3

( )  a) Pie chart

( )  b) Ogive

( )  c) Pareto chart

( )  d) Stem-and-leaf diagram

Q7In a stem-and-leaf diagram, the value 138 would be split into which stem and leaf?§ 2.2

( )  a) Stem = 1, Leaf = 38

( )  b) Stem = 13, Leaf = 8

( )  c) Stem = 138, Leaf = 0

( )  d) Stem = 8, Leaf = 13

Q8A researcher plots "hours studied" (x-axis) against "exam score" (y-axis) for 40 students. What kind of chart is this, and which variable is dependent?§ 2.3

( )  a) Line chart; hours studied is dependent

( )  b) Scatter diagram; exam score is dependent

( )  c) Bar chart; exam score is independent

( )  d) Pareto chart; hours studied is dependent

### Short Answer
 10 points

§ 2.1 Grouped Frequency Distributions · 4 pts

The following 20 values represent the number of minutes 20 customers waited in line at a bank: 2, 5, 3, 8, 6, 4, 7, 9, 3, 5, 6, 2, 4, 8, 10, 5, 6, 3, 7, 4. Construct a full grouped frequency distribution (using the 2^k ≥ n rule for number of classes, and rounding class width up to a nicer number). Include class limits, frequency, relative frequency, and cumulative frequency.

____

Answer Key
n = 20. Find smallest k with 2^k ≥ 20: 2^4 = 16 (too small), 2^5 = 32 ≥ 20. Use k = 5 classes. Largest value = 10, smallest = 2. W = (10 − 2)/5 = 1.6 → round up to a nicer width, W = 2. Sorted data: 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 8, 8, 9, 10. Resulting table — Class Limits / Frequency / Relative Frequency / Cumulative Frequency: 2–3 / 5 / 0.25 / 5; 4–5 / 6 / 0.30 / 11; 6–7 / 5 / 0.25 / 16; 8–9 / 3 / 0.15 / 19; 10–11 / 1 / 0.05 / 20. Totals: 20 / 1.00.

§ 2.2 Pie Chart vs. Bar Chart · 3 pts

A survey asks 100 shoppers which payment method they used: Cash (35), Credit Card (45), Debit Card (15), Mobile Pay (5). Should this be shown as a pie chart or a bar chart? Justify your answer, and state what percentage each slice/bar would represent.

____

Answer Key
Either works, but a pie chart is especially appropriate here because the four categories are parts of one meaningful whole — all 100 shoppers, no overlaps, covering 100% of the surveyed group. Percentages: Cash = 35/100 = 35%, Credit Card = 45/100 = 45%, Debit Card = 15/100 = 15%, Mobile Pay = 5/100 = 5%. These sum to 100%, confirming a pie chart is valid (unlike a case where the categories do NOT sum to a meaningful total, where a bar chart would be required instead).

§ 2.3 Pareto Charts · 3 pts

Explain, using the "vital few vs. trivial many" idea, why a Pareto chart would be more useful than a plain (alphabetically sorted) bar chart for a manager investigating the biggest sources of customer complaints.

____

Answer Key
An alphabetically sorted bar chart forces the reader to scan every bar to figure out which complaint categories matter most. A Pareto chart sorts bars from highest to lowest frequency, so the largest contributors appear first, immediately visible on the left. This lets the manager instantly identify the "vital few" complaint types that account for the majority of the problem (often following something close to an 80/20 pattern) and prioritize fixing those first, rather than spending equal effort across all categories including rare, low-impact ones (the "trivial many").

0 / 18

 Review the answer key on each question above for anything you missed.

 0/8MCQ 0/10Short Answer

## Questions with answers (11)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: 2.2
- q: A company wants to know how many of each department's employees (Sales, HR, IT, Finance) work overtime. Which chart is most appropriate?
- options: Histogram | Bar chart | Scatter diagram | Ogive
- correct: 1
- explain: Department is a categorical (qualitative) variable with a handful of distinct, unordered groups, so a bar chart — with a gap between each bar — is the right tool for comparing frequencies across those categories. A histogram is wrong because it's reserved for quantitative data grouped into numeric class intervals with no gaps between bars; a scatter diagram needs two quantitative variables plotted against each other, which doesn't apply here; and an ogive plots cumulative frequency for quantitative data, not categorical counts.
- CORRECT ANSWER: Bar chart

### 2

- tag: 2.1
- q: A dataset has n = 50 observations. Using the 2^k ≥ n rule, how many classes should you use?
- options: 5 | 6 | 7 | 50
- correct: 1
- explain: You need the smallest integer k such that 2^k ≥ n: 2^5 = 32, which is still less than 50, but 2^6 = 64 ≥ 50, so k = 6 classes. "5" fails the rule because 2^5 = 32 < 50; "7" satisfies the rule (2^7 = 128 ≥ 50) but is not the smallest such k, and the rule always calls for the smallest qualifying value; "50" confuses the number of observations with the number of classes, which defeats the entire purpose of grouping data.
- CORRECT ANSWER: 6

### 3

- tag: 2.1
- q: The largest value in a dataset is 187 and the smallest is 22. You decide to use 6 classes. What is the class width (before rounding to a "nicer" number)?
- options: 20.5 | 27.5 | 30.8 | 165
- correct: 1
- explain: Class width W = (Largest − Smallest) / Number of classes = (187 − 22) / 6 = 165 / 6 = 27.5. "165" is just the range (187 − 22) before it gets divided by the class count, so it's an intermediate value, not the final width. "20.5" and "30.8" come from dividing 165 by the wrong numbers (e.g. 8 or 5.36) rather than the specified 6 classes.
- CORRECT ANSWER: 27.5

### 4

- tag: 2.1
- q: Which statement about histograms and bar charts is TRUE?
- options: 
  0. Both always have gaps between bars.
  1. Histograms have gaps; bar charts do not.
  2. Bar charts have gaps between bars; histograms do not.
  3. Neither ever has gaps.
- correct: 2
- explain: Bar charts display categorical data, and the gaps between bars visually emphasize that the categories are separate and unordered; histograms display continuous quantitative data grouped into adjoining class intervals, so the bars touch with no gaps to show the data flows continuously from one class into the next. The other three options either reverse this rule or claim both charts behave identically, which contradicts this fundamental (and frequently tested) distinction.
- CORRECT ANSWER: Bar charts have gaps between bars; histograms do not.

### 5

- tag: 2.3
- q: A scatter diagram shows points that steadily rise from the lower-left to the upper-right, following a straight-line pattern. This indicates:
- options: 
  0. A negative linear relationship
  1. No relationship
  2. A curvilinear relationship
  3. A positive linear relationship
- correct: 3
- explain: When points rise from lower-left to upper-right in a straight-line pattern, both variables increase together, which is the definition of a positive linear relationship. A negative linear relationship would instead fall from upper-left to lower-right; "no relationship" would look like a random, patternless scatter of points with no discernible trend; and a curvilinear relationship would bend or curve rather than following a straight line.
- CORRECT ANSWER: A positive linear relationship

### 6

- tag: 2.3
- q: Which chart is specifically designed to separate the "vital few" categories from the "trivial many," sorting bars from highest to lowest?
- options: Pie chart | Ogive | Pareto chart | Stem-and-leaf diagram
- correct: 2
- explain: A Pareto chart is a bar chart sorted in descending order of frequency specifically so the categories responsible for the bulk of a problem (the "vital few") are immediately visible on the left, separating them from the many low-impact categories. A pie chart shows parts of a whole but has no sorting requirement tied to prioritization; an ogive plots cumulative frequency for quantitative data, not categorical ranking; and a stem-and-leaf diagram preserves every individual quantitative value rather than ranking categories by size.
- CORRECT ANSWER: Pareto chart

### 7

- tag: 2.2
- q: In a stem-and-leaf diagram, the value 138 would be split into which stem and leaf?
- options: Stem = 1, Leaf = 38 | Stem = 13, Leaf = 8 | Stem = 138, Leaf = 0 | Stem = 8, Leaf = 13
- correct: 1
- explain: In a stem-and-leaf diagram, the leaf is conventionally the last (rightmost) digit of the value, and the stem is everything before it, so 138 splits into stem = 13 and leaf = 8. "Stem = 1, Leaf = 38" incorrectly treats the leaf as two digits; "Stem = 138, Leaf = 0" invents a leaf digit that isn't part of the original number; and "Stem = 8, Leaf = 13" reverses which part is the stem and which is the leaf.
- CORRECT ANSWER: Stem = 13, Leaf = 8

### 8

- tag: 2.3
- q: A researcher plots "hours studied" (x-axis) against "exam score" (y-axis) for 40 students. What kind of chart is this, and which variable is dependent?
- options: 
  0. Line chart; hours studied is dependent
  1. Scatter diagram; exam score is dependent
  2. Bar chart; exam score is independent
  3. Pareto chart; hours studied is dependent
- correct: 1
- explain: Plotting two quantitative variables against each other to examine their relationship is exactly what a scatter diagram is for, and by convention the y-axis variable (exam score) is the dependent variable, since it is being examined as a possible outcome of the x-axis variable (hours studied). A line chart is reserved for a single variable tracked over time, not two variables against each other, and it also misidentifies the dependent variable; a bar chart and Pareto chart are for categorical comparisons, not two continuous numeric variables, so neither chart type applies here at all.
- CORRECT ANSWER: Scatter diagram; exam score is dependent

### 9

- qid: sa1
- topic: § 2.1 Grouped Frequency Distributions
- q: The following 20 values represent the number of minutes 20 customers waited in line at a bank: 2, 5, 3, 8, 6, 4, 7, 9, 3, 5, 6, 2, 4, 8, 10, 5, 6, 3, 7, 4. Construct a full grouped frequency distribution (using the 2^k ≥ n rule for number of classes, and rounding class width up to a nicer number). Include class limits, frequency, relative frequency, and cumulative frequency.
- max: 4
- required: 4
- groups: 
  0. - label: Number of classes: k = 5 (2^5 ≥ 20)
     - kws: 2^5 | 2^4 | k = 5 | 5 classes | 2^k
  1. - label: Class width W = (10−2)/5 = 1.6 → rounded up to 2
     - kws: 1.6 | width | w = 2 | round up
  2. - label: Correct class limits (2-3, 4-5, 6-7, 8-9, 10-11)
     - kws: 2-3 | 4-5 | 6-7 | 8-9 | 10-11 | class limits
  3. - label: Correct frequency / relative / cumulative frequency values
     - kws: cumulative frequency | relative frequency | frequency
- modelAnswer: n = 20. Find smallest k with 2^k ≥ 20: 2^4 = 16 (too small), 2^5 = 32 ≥ 20. Use k = 5 classes. Largest value = 10, smallest = 2. W = (10 − 2)/5 = 1.6 → round up to a nicer width, W = 2. Sorted data: 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 8, 8, 9, 10. Resulting table — Class Limits / Frequency / Relative Frequency / Cumulative Frequency: 2–3 / 5 / 0.25 / 5; 4–5 / 6 / 0.30 / 11; 6–7 / 5 / 0.25 / 16; 8–9 / 3 / 0.15 / 19; 10–11 / 1 / 0.05 / 20. Totals: 20 / 1.00.

### 10

- qid: sa2
- topic: § 2.2 Pie Chart vs. Bar Chart
- q: A survey asks 100 shoppers which payment method they used: Cash (35), Credit Card (45), Debit Card (15), Mobile Pay (5). Should this be shown as a pie chart or a bar chart? Justify your answer, and state what percentage each slice/bar would represent.
- max: 3
- required: 3
- groups: 
  0. - label: Pie chart appropriate: categories are parts of one whole
     - kws: pie chart | parts of one | whole | meaningful whole
  1. - label: Percentages calculated correctly (35%, 45%, 15%, 5%)
     - kws: 35% | 45% | 15% | 5%
  2. - label: Percentages sum to 100%, confirming validity
     - kws: sum to 100 | 100% | valid
- modelAnswer: Either works, but a pie chart is especially appropriate here because the four categories are parts of one meaningful whole — all 100 shoppers, no overlaps, covering 100% of the surveyed group. Percentages: Cash = 35/100 = 35%, Credit Card = 45/100 = 45%, Debit Card = 15/100 = 15%, Mobile Pay = 5/100 = 5%. These sum to 100%, confirming a pie chart is valid (unlike a case where the categories do NOT sum to a meaningful total, where a bar chart would be required instead).

### 11

- qid: sa3
- topic: § 2.3 Pareto Charts
- q: Explain, using the "vital few vs. trivial many" idea, why a Pareto chart would be more useful than a plain (alphabetically sorted) bar chart for a manager investigating the biggest sources of customer complaints.
- max: 3
- required: 3
- groups: 
  0. - label: Pareto chart sorts bars from highest to lowest frequency
     - kws: sorted | highest to lowest | descending | sorts bars
  1. - label: Alphabetical bar chart forces scanning every bar with no priority order
     - kws: alphabetical | scan every | plain bar chart | every bar
  2. - label: Lets manager identify and prioritize the vital few contributors first
     - kws: vital few | prioritize | 80/20 | trivial many
- modelAnswer: An alphabetically sorted bar chart forces the reader to scan every bar to figure out which complaint categories matter most. A Pareto chart sorts bars from highest to lowest frequency, so the largest contributors appear first, immediately visible on the left. This lets the manager instantly identify the "vital few" complaint types that account for the majority of the problem (often following something close to an 80/20 pattern) and prioritize fixing those first, rather than spending equal effort across all categories including rare, low-impact ones (the "trivial many").
