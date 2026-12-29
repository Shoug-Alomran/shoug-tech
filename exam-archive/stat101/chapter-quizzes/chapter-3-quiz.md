# STAT101 · Chapter 3 Quiz — Describing Data Using Numerical Measures

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-3-quiz/chapter-3-quiz.html

## Paper

### Multiple Choice
 11 points · 1 each

Q1A company has data for ALL of its employees' salaries. Computing the average of this data produces a:§ 3.1

( )  a) Statistic

( )  b) Parameter

( )  c) Sample mean

( )  d) z-score

Q2Which measure of center is LEAST affected by an extreme outlier?§ 3.1

( )  a) Mean

( )  b) Median

( )  c) Weighted mean

( )  d) Range

Q3For a SAMPLE of size n, the sample variance formula divides the sum of squared deviations by:§ 3.2

( )  a) N

( )  b) n

( )  c) n − 1

( )  d) n + 1

Q4A distribution where Mean > Median > Mode is described as:§ 3.1

( )  a) Symmetric

( )  b) Left-skewed (negative skewness)

( )  c) Right-skewed (positive skewness)

( )  d) Bimodal

Q5The interquartile range (IQR) is calculated as:§ 3.1

( )  a) Maximum − Minimum

( )  b) Q2 − Q1

( )  c) Q3 − Q1

( )  d) Q3 − Q2

Q6Which rule guarantees a minimum percentage of data within k standard deviations of the mean for ANY distribution shape?§ 3.3

( )  a) The Empirical Rule

( )  b) Chebyshev's Theorem

( )  c) The 68-95-99.7 Rule

( )  d) The Bessel Correction

Q7According to the Empirical Rule, approximately what percentage of bell-shaped data falls within μ ± 2σ?§ 3.3

( )  a) 68%

( )  b) 95%

( )  c) 99.7%

( )  d) At least 75%

Q8The coefficient of variation is most useful for:§ 3.2

( )  a) Finding the middle value of a dataset

( )  b) Comparing relative variability between datasets with different units or scales

( )  c) Detecting the mode

( )  d) Rounding percentile positions

Q9A data value with a z-score of 2.9 would generally be considered:§ 3.3

( )  a) A typical, unremarkable value

( )  b) The mode

( )  c) A moderately unusual value, worth flagging as a possible outlier

( )  d) Impossible to interpret without the median

Q10When computing the weighted mean, the weight w represents:§ 3.1

( )  a) The standard deviation of x

( )  b) The relative importance assigned to each value of x

( )  c) The z-score of x

( )  d) The percentile rank of x

Q11Variance is expressed in what kind of units?§ 3.2

( )  a) The same units as the original data

( )  b) The squared units of the original data

( )  c) Percentages

( )  d) Standard deviations

### Short Answer
 11 points

§ 3.2 Sample Mean & Standard Deviation · 4 pts

A SAMPLE of 5 exam scores is: 70, 75, 80, 85, 90. Compute the sample mean and sample standard deviation.

____

Answer Key
x̄ = (70+75+80+85+90)/5 = 400/5 = 80. Deviations: −10, −5, 0, 5, 10 → squared: 100, 25, 0, 25, 100 → sum = 250. Because this is a sample (n = 5), divide by n−1 = 4: s² = 250/4 = 62.5. s = √62.5 ≈ 7.91.

§ 3.1 Quartiles, IQR & Outlier Check · 4 pts

Using the running example dataset (starting salaries: 39,000, 44,000, 46,000, 52,000, 56,000, 60,000, 61,000), find Q1, Q3, and the interquartile range. Then determine whether $70,000 would be flagged as an outlier by the 1.5×IQR rule.

____

Answer Key
n = 7. Q1 index = (25/100)(7) = 1.75 → round up to position 2 → Q1 = $44,000. Q3 index = (75/100)(7) = 5.25 → round up to position 6 → Q3 = $60,000. IQR = 60,000 − 44,000 = $16,000. Upper limit = Q3 + 1.5(IQR) = 60,000 + 24,000 = $84,000. Since $70,000 < $84,000, it would NOT be flagged as an outlier — it falls inside the upper limit.

§ 3.2 Coefficient of Variation · 3 pts

Two machines produce parts with the following stats: Machine X has mean weight 250g, standard deviation 12.5g. Machine Y has mean weight 80g, standard deviation 6g. Which machine has more relative variability? Show your work using the coefficient of variation.

____

Answer Key
CV(X) = (12.5/250) × 100% = 5%. CV(Y) = (6/80) × 100% = 7.5%. Even though Machine X has a bigger raw standard deviation (12.5g vs. 6g), Machine Y has the higher coefficient of variation, so Machine Y has more relative variability once its much smaller average weight is accounted for.

0 / 22

 Review the answer key on each question above for anything you missed.

 0/11MCQ 0/11Short Answer

## Questions with answers (14)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: 3.1
- q: A company has data for ALL of its employees' salaries. Computing the average of this data produces a:
- options: Statistic | Parameter | Sample mean | z-score
- correct: 1
- explain: Because the data covers ALL employees (the entire population), the average computed from it is a parameter — a numerical summary of a population, usually written μ. "Statistic" and "Sample mean" are wrong because those terms describe a summary computed from only a sample (a subset), not from the full population. "z-score" is wrong because a z-score measures how many standard deviations a single value is from the mean — it is not itself a measure of center.
- CORRECT ANSWER: Parameter

### 2

- tag: 3.1
- q: Which measure of center is LEAST affected by an extreme outlier?
- options: Mean | Median | Weighted mean | Range
- correct: 1
- explain: The median only depends on the position of the middle value(s) in an ordered dataset, so an extreme outlier can only shift which value sits in the middle a little (or not at all) — it does not pull the median toward itself. The mean sums every value including the outlier, so one extreme number can drag it substantially; the weighted mean has this same weakness since it is still built from a sum of the raw values. "Range" is not even a measure of center — it is a measure of spread (max − min), and is in fact extremely sensitive to outliers since it is defined by the extreme values themselves.
- CORRECT ANSWER: Median

### 3

- tag: 3.2
- q: For a SAMPLE of size n, the sample variance formula divides the sum of squared deviations by:
- options: N | n | n − 1 | n + 1
- correct: 2
- explain: The sample variance formula is s² = Σ(x − x̄)² / (n − 1); dividing by n − 1 (the Bessel correction) rather than n corrects for the fact that a sample tends to underestimate the true population variance, giving an unbiased estimator. "N" and "n" describe the population variance formula (σ² = Σ(x − μ)² / N) or a biased sample estimator — using them on sample data would produce a value that is systematically too small. "n + 1" is not a valid statistical formula at all.
- CORRECT ANSWER: n − 1

### 4

- tag: 3.1
- q: A distribution where Mean > Median > Mode is described as:
- options: Symmetric | Left-skewed (negative skewness) | Right-skewed (positive skewness) | Bimodal
- correct: 2
- explain: A long right tail of unusually large values pulls the mean upward more than the median, and the median in turn sits above the mode, giving the ordering Mean > Median > Mode — this is the signature of right-skewed (positive) skewness. "Symmetric" is wrong because in a symmetric distribution mean, median, and mode all coincide (or nearly so), not spread apart in an ordered chain. "Left-skewed" would show the opposite order, Mean < Median < Mode, since a long left tail pulls the mean down. "Bimodal" describes a distribution with two peaks/modes, which is a different property entirely and unrelated to this particular ordering.
- CORRECT ANSWER: Right-skewed (positive skewness)

### 5

- tag: 3.1
- q: The interquartile range (IQR) is calculated as:
- options: Maximum − Minimum | Q2 − Q1 | Q3 − Q1 | Q3 − Q2
- correct: 2
- explain: IQR = Q3 − Q1 by definition — it is the spread of the middle 50% of the data, from the 75th percentile down to the 25th percentile. "Maximum − Minimum" is the range, a different (and far more outlier-sensitive) measure of spread. "Q2 − Q1" only captures the spread of the second quarter of the data (25th to 50th percentile), and "Q3 − Q2" only captures the third quarter (50th to 75th percentile) — neither spans the full middle 50%.
- CORRECT ANSWER: Q3 − Q1

### 6

- tag: 3.3
- q: Which rule guarantees a minimum percentage of data within k standard deviations of the mean for ANY distribution shape?
- options: The Empirical Rule | Chebyshev's Theorem | The 68-95-99.7 Rule | The Bessel Correction
- correct: 1
- explain: Chebyshev's Theorem, at least (1 − 1/k²) of the data lies within k standard deviations of the mean, is proven to hold for ANY distribution shape, no matter how skewed or irregular. The Empirical Rule and the equivalent 68-95-99.7 Rule only apply to bell-shaped (approximately normal) distributions — they give exact approximate percentages (68%, 95%, 99.7%) but are invalid guarantees for skewed or unusual-shaped data. The Bessel Correction is unrelated — it refers to dividing by n − 1 instead of n when computing sample variance, not to a rule about the spread of data around the mean.
- CORRECT ANSWER: Chebyshev's Theorem

### 7

- tag: 3.3
- q: According to the Empirical Rule, approximately what percentage of bell-shaped data falls within μ ± 2σ?
- options: 68% | 95% | 99.7% | At least 75%
- correct: 1
- explain: The Empirical Rule states that for bell-shaped (approximately normal) data, about 95% of values fall within 2 standard deviations of the mean (μ ± 2σ). "68%" is the percentage within μ ± 1σ, and "99.7%" is the percentage within μ ± 3σ — both are different k values from this one. "At least 75%" is the Chebyshev's Theorem guarantee for k = 2 (1 − 1/2² = 0.75), which is a weaker, distribution-free lower bound — not the more precise 95% figure that applies specifically to bell-shaped data under the Empirical Rule.
- CORRECT ANSWER: 95%

### 8

- tag: 3.2
- q: The coefficient of variation is most useful for:
- options: 
  0. Finding the middle value of a dataset
  1. Comparing relative variability between datasets with different units or scales
  2. Detecting the mode
  3. Rounding percentile positions
- correct: 1
- explain: CV = (s / x̄) × 100% expresses standard deviation as a percentage of the mean, which strips away the original units — this makes it possible to fairly compare variability between datasets measured in different units or with very different average magnitudes (e.g. grams vs. kilograms, or a machine averaging 250g vs. one averaging 80g). "Finding the middle value" describes the median, "detecting the mode" is a frequency count exercise, and "rounding percentile positions" refers to the index-rounding step used when locating percentiles/quartiles — none of these are what the CV is built for.
- CORRECT ANSWER: Comparing relative variability between datasets with different units or scales

### 9

- tag: 3.3
- q: A data value with a z-score of 2.9 would generally be considered:
- options: 
  0. A typical, unremarkable value
  1. The mode
  2. A moderately unusual value, worth flagging as a possible outlier
  3. Impossible to interpret without the median
- correct: 2
- explain: A z-score of 2.9 means the value sits 2.9 standard deviations from the mean, well past the common outlier-flag threshold of |z| > 2 (and approaching the stricter |z| > 3 threshold), so it is treated as a moderately unusual value worth flagging as a possible outlier. It is not "typical" precisely because most bell-shaped data (per the Empirical Rule) falls within 2 standard deviations of the mean, so 2.9 is far out in the tail. "The mode" is a frequency concept unrelated to z-scores, and z-scores are computed directly from the mean and standard deviation, not the median, so the last option is also incorrect.
- CORRECT ANSWER: A moderately unusual value, worth flagging as a possible outlier

### 10

- tag: 3.1
- q: When computing the weighted mean, the weight w represents:
- options: 
  0. The standard deviation of x
  1. The relative importance assigned to each value of x
  2. The z-score of x
  3. The percentile rank of x
- correct: 1
- explain: In x̄w = Σ(wx) / Σw, each weight w scales how much that particular x-value counts toward the average — larger weights mean the value contributes more heavily, reflecting its relative importance (e.g. weighting exam scores by how many points each is worth). Weight is not a measure of spread like standard deviation, not a standardized distance like a z-score, and not a percentile rank — those are separate, unrelated statistics that do not describe "importance" in the weighted-mean sense.
- CORRECT ANSWER: The relative importance assigned to each value of x

### 11

- tag: 3.2
- q: Variance is expressed in what kind of units?
- options: 
  0. The same units as the original data
  1. The squared units of the original data
  2. Percentages
  3. Standard deviations
- correct: 1
- explain: Because variance sums squared deviations, (x − x̄)², its units are automatically squared as well — e.g. if the data is in dollars, variance is in dollars². That's exactly why the standard deviation, s = √(s²), exists: taking the square root converts variance back into the same units as the original data, which variance itself is not. "Percentages" describes the coefficient of variation, not variance, and "standard deviations" is a different (related but distinct) statistic, not a unit that variance is measured in.
- CORRECT ANSWER: The squared units of the original data

### 12

- qid: sa1
- topic: § 3.2 Sample Mean & Standard Deviation
- q: A SAMPLE of 5 exam scores is: 70, 75, 80, 85, 90. Compute the sample mean and sample standard deviation.
- max: 4
- required: 4
- groups: 
  0. - label: Mean = 80
     - kws: 80 | 400/5 | mean
  1. - label: Sum of squared deviations = 250
     - kws: 250 | squared deviations | sum of squares | deviations
  2. - label: Divide by n−1 = 4 (sample correction)
     - kws: n-1 | n − 1 | n minus 1 | 4 | 62.5
  3. - label: s ≈ 7.91
     - kws: 7.91 | square root | √62.5 | s =
- modelAnswer: x̄ = (70+75+80+85+90)/5 = 400/5 = 80. Deviations: −10, −5, 0, 5, 10 → squared: 100, 25, 0, 25, 100 → sum = 250. Because this is a sample (n = 5), divide by n−1 = 4: s² = 250/4 = 62.5. s = √62.5 ≈ 7.91.

### 13

- qid: sa2
- topic: § 3.1 Quartiles, IQR & Outlier Check
- q: Using the running example dataset (starting salaries: 39,000, 44,000, 46,000, 52,000, 56,000, 60,000, 61,000), find Q1, Q3, and the interquartile range. Then determine whether $70,000 would be flagged as an outlier by the 1.5×IQR rule.
- max: 4
- required: 4
- groups: 
  0. - label: Q1 = $44,000
     - kws: 44,000 | 44000 | q1
  1. - label: Q3 = $60,000
     - kws: 60,000 | 60000 | q3
  2. - label: IQR = $16,000
     - kws: 16,000 | 16000 | iqr
  3. - label: Not an outlier (upper limit = $84,000)
     - kws: not | 84,000 | 84000 | upper limit | inside
- modelAnswer: n = 7. Q1 index = (25/100)(7) = 1.75 → round up to position 2 → Q1 = $44,000. Q3 index = (75/100)(7) = 5.25 → round up to position 6 → Q3 = $60,000. IQR = 60,000 − 44,000 = $16,000. Upper limit = Q3 + 1.5(IQR) = 60,000 + 24,000 = $84,000. Since $70,000 < $84,000, it would NOT be flagged as an outlier — it falls inside the upper limit.

### 14

- qid: sa3
- topic: § 3.2 Coefficient of Variation
- q: Two machines produce parts with the following stats: Machine X has mean weight 250g, standard deviation 12.5g. Machine Y has mean weight 80g, standard deviation 6g. Which machine has more relative variability? Show your work using the coefficient of variation.
- max: 3
- required: 3
- groups: 
  0. - label: CV(X) = 5%
     - kws: 5% | cv(x) | 0.05 | 5 percent
  1. - label: CV(Y) = 7.5%
     - kws: 7.5% | cv(y) | 0.075
  2. - label: Conclusion: Machine Y has more relative variability
     - kws: machine y | more relative variability | y has more | higher cv
- modelAnswer: CV(X) = (12.5/250) × 100% = 5%. CV(Y) = (6/80) × 100% = 7.5%. Even though Machine X has a bigger raw standard deviation (12.5g vs. 6g), Machine Y has the higher coefficient of variation, so Machine Y has more relative variability once its much smaller average weight is accounted for.
