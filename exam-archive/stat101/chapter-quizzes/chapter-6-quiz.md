# STAT101 · Chapter 6 Quiz — Introduction to Continuous Probability Distributions

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-6-quiz/chapter-6-quiz.html

## Paper

### Multiple Choice
 8 points · 1 each

Q1In any normal distribution, which three measures of center are always equal?§ Normal Distribution

( )  a) Mean, range, mode

( )  b) Mean, median, mode

( )  c) Median, variance, mode

( )  d) Mean, standard deviation, mode

Q2The standard normal distribution always has:§ Standard Normal Distribution

( )  a) μ = 1, σ = 0

( )  b) μ = 0, σ = 1

( )  c) μ = 100, σ = 15

( )  d) μ = 0, σ = 0

Q3The correct formula for converting a raw value x to a z-score is:§ Z-Score Formula

( )  a) z = (μ − x) / σ

( )  b) z = (x − μ) / σ

( )  c) z = x × μ / σ

( )  d) z = (x − σ) / μ

Q4If the z-table gives P(0 ≤ Z ≤ 1.50) = 0.4332, what is P(Z > 1.50)?§ Z-Table / Complement Rule

( )  a) 0.4332

( )  b) 0.9332

( )  c) 0.0668

( )  d) 0.5668

Q5P(Z < −2.00) equals:§ Z-Table Symmetry

( )  a) P(Z < 2.00)

( )  b) P(Z > 2.00)

( )  c) 0.5000

( )  d) 1 − P(Z > 2.00)

Q6A student is finding the score that cuts off the top 5% of a normally distributed exam. What should they search for in the z-table?§ Z-Table Lookup / Percentiles

( )  a) An area of 0.05 in the table body

( )  b) An area of 0.45 in the table body

( )  c) An area of 0.95 in the table body

( )  d) A z-value of 0.05 in the row/column headers

Q7Which of the following is required before you can look up any raw score x in the standard normal table?§ Standardizing Before Lookup

( )  a) Nothing — the table accepts raw x-values directly

( )  b) Converting x into a z-score first

( )  c) Computing the variance of x

( )  d) Rounding x to the nearest integer

Q8The 95% confidence-level critical z-value (two-tailed) is approximately:§ Confidence-Level Critical Z-Values

( )  a) 1.28

( )  b) 1.645

( )  c) 1.96

( )  d) 2.575

### Short Answer
 9 points

§ 6.1 Normal Probability — P(x > value) · 3 pts

Package weights are normally distributed with μ = 50 kg and σ = 5 kg. Find the probability a randomly chosen package weighs more than 58 kg.

____

Answer Key
z = (58 − 50) / 5 = 1.60. From the table, P(0 ≤ Z ≤ 1.60) = 0.4452. So P(x > 58) = P(Z > 1.60) = 0.5000 − 0.4452 = 0.0548.

§ 6.1 Normal Probability — P(a < x < b) · 3 pts

Using the same package-weight distribution (μ = 50, σ = 5), find the probability a package weighs between 45 kg and 55 kg.

____

Answer Key
z1 = (45−50)/5 = −1.00, z2 = (55−50)/5 = 1.00. Since one z is negative and one is positive, the range straddles the mean, so we add both table areas: P(0 ≤ Z ≤ 1.00) = 0.3413 for each side. P(−1.00 < Z < 1.00) = 0.3413 + 0.3413 = 0.6826. (This matches the Empirical Rule: about 68% of values fall within 1 standard deviation of the mean.)

§ 6.1 Reverse Problem — Solving for x · 3 pts

Delivery times are normally distributed with μ = 30 minutes and σ = 4 minutes. The company wants to advertise a delivery time such that only 10% of deliveries take longer. What time should they advertise?

____

Answer Key
We want only 10% of area to the right of the cutoff, so 40% of area lies between the mean and the cutoff (0.50 − 0.10 = 0.40). Searching the table body for 0.40 gives z ≈ 1.28. x = μ + z × σ = 30 + (1.28)(4) = 35.12 minutes. The company should advertise a delivery time of about 35 minutes.

0 / 17

 Review the answer key on each question above for anything you missed.

 0/8MCQ 0/9Short Answer

## Questions with answers (11)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: Normal Distribution
- q: In any normal distribution, which three measures of center are always equal?
- options: Mean, range, mode | Mean, median, mode | Median, variance, mode | Mean, standard deviation, mode
- correct: 1
- explain: A defining property of the normal distribution is that it is perfectly symmetrical and unimodal, which forces the mean, median, and mode to all fall at the same central point. "Range" and "standard deviation" are measures of spread, not center, so any option pairing them with mode is mixing categories; "variance" is also a spread measure, which rules out the "median, variance, mode" option.
- CORRECT ANSWER: Mean, median, mode

### 2

- tag: Standard Normal Distribution
- q: The standard normal distribution always has:
- options: μ = 1, σ = 0 | μ = 0, σ = 1 | μ = 100, σ = 15 | μ = 0, σ = 0
- correct: 1
- explain: The standard normal distribution is defined as the specific normal distribution with mean μ = 0 and standard deviation σ = 1 — this is exactly what standardizing (computing z-scores) transforms any normal distribution into. "μ = 100, σ = 15" describes a real but non-standard normal distribution (the IQ scale), not the standard one. Both "μ = 1, σ = 0" and "μ = 0, σ = 0" are impossible for a continuous distribution anyway, since σ = 0 would mean zero spread (every value identical), which cannot produce a bell curve.
- CORRECT ANSWER: μ = 0, σ = 1

### 3

- tag: Z-Score Formula
- q: The correct formula for converting a raw value x to a z-score is:
- options: z = (μ − x) / σ | z = (x − μ) / σ | z = x × μ / σ | z = (x − σ) / μ
- correct: 1
- explain: The z-score formula is z = (x − μ) / σ: subtract the mean from the raw value, then divide by the standard deviation, giving the number of standard deviations x is from the mean. "z = (μ − x) / σ" simply flips the sign of the numerator, which would reverse whether a value above the mean reads as positive or negative. "z = x × μ / σ" and "z = (x − σ) / μ" are not meaningful standardization formulas — they mix up which quantity is subtracted and which is divided.
- CORRECT ANSWER: z = (x − μ) / σ

### 4

- tag: Z-Table / Complement Rule
- q: If the z-table gives P(0 ≤ Z ≤ 1.50) = 0.4332, what is P(Z > 1.50)?
- options: 0.4332 | 0.9332 | 0.0668 | 0.5668
- correct: 2
- explain: Because the total area to the right of the mean (Z = 0) is exactly 0.5000, the area beyond z = 1.50 is P(Z > 1.50) = 0.5000 − 0.4332 = 0.0668. "0.4332" is just the table value itself, mistakenly used as the final answer without subtracting from 0.5. "0.9332" comes from adding 0.5 + 0.4332 instead of subtracting (that would actually be P(Z < 1.50), the area below 1.50). "0.5668" is an arithmetic slip that doesn't correspond to any valid area in this problem.
- CORRECT ANSWER: 0.0668

### 5

- tag: Z-Table Symmetry
- q: P(Z < −2.00) equals:
- options: P(Z < 2.00) | P(Z > 2.00) | 0.5000 | 1 − P(Z > 2.00)
- correct: 1
- explain: The standard normal curve is symmetric about 0, so the area to the left of −2.00 is a mirror image of the area to the right of +2.00: P(Z 2.00). "P(Z 2.00)" actually equals P(Z < 2.00), not P(Z < −2.00), so it names the wrong complement.
- CORRECT ANSWER: P(Z > 2.00)

### 6

- tag: Z-Table Lookup / Percentiles
- q: A student is finding the score that cuts off the top 5% of a normally distributed exam. What should they search for in the z-table?
- options: 
  0. An area of 0.05 in the table body
  1. An area of 0.45 in the table body
  2. An area of 0.95 in the table body
  3. A z-value of 0.05 in the row/column headers
- correct: 1
- explain: This course's z-table gives the area between the mean and z, P(0 ≤ Z ≤ z) — not the full area to the left of z. If the top 5% is cut off, the area between the mean and the cutoff is 0.50 − 0.05 = 0.45, so the student must search the table body for 0.45. "0.05 in the table body" confuses the tail area itself with the between-mean-and-z area the table actually stores. "0.95 in the table body" would be the answer only if this were a cumulative (left-tail) table, which this one is not. Searching for a "z-value of 0.05" in the headers misunderstands the whole lookup direction — you search areas in the body to find z in the headers, not the reverse.
- CORRECT ANSWER: An area of 0.45 in the table body

### 7

- tag: Standardizing Before Lookup
- q: Which of the following is required before you can look up any raw score x in the standard normal table?
- options: 
  0. Nothing — the table accepts raw x-values directly
  1. Converting x into a z-score first
  2. Computing the variance of x
  3. Rounding x to the nearest integer
- correct: 1
- explain: The standard normal table is built entirely in z-units (standard deviations from the mean of 0), so any raw value x must first be standardized via z = (x − μ)/σ before it can be located in the table. It is false that the table accepts raw x-values directly — different distributions have wildly different scales, and the table only works in the universal z-scale. Computing the variance isn't the step that's needed (σ is used directly in the standardizing formula, not σ²), and rounding x to an integer is neither necessary nor part of the standardizing process.
- CORRECT ANSWER: Converting x into a z-score first

### 8

- tag: Confidence-Level Critical Z-Values
- q: The 95% confidence-level critical z-value (two-tailed) is approximately:
- options: 1.28 | 1.645 | 1.96 | 2.575
- correct: 2
- explain: The standard two-tailed 95% confidence critical value is z = 1.96, one of the four benchmark values (1.28, 1.645, 1.96, 2.575) that recur constantly in this course. "1.28" is the one-tailed 80% cutoff (used for top/bottom-10% percentile problems), "1.645" is the one-tailed 90% cutoff (or two-tailed 90%), and "2.575" is the two-tailed 99% cutoff — each belongs to a different confidence level than the one asked about here.
- CORRECT ANSWER: 1.96

### 9

- qid: sa1
- topic: § 6.1 Normal Probability — P(x > value)
- q: Package weights are normally distributed with μ = 50 kg and σ = 5 kg. Find the probability a randomly chosen package weighs more than 58 kg.
- max: 3
- required: 3
- groups: 
  0. - label: Standardize: z = (58−50)/5 = 1.60
     - kws: 1.60 | 1.6 | (58 | 58 - 50 | 58-50
  1. - label: Table area P(0≤Z≤1.60) = 0.4452
     - kws: 0.4452 | .4452
  2. - label: Final answer: P(x>58) = 0.0548
     - kws: 0.0548 | .0548
- modelAnswer: z = (58 − 50) / 5 = 1.60. From the table, P(0 ≤ Z ≤ 1.60) = 0.4452. So P(x > 58) = P(Z > 1.60) = 0.5000 − 0.4452 = 0.0548.

### 10

- qid: sa2
- topic: § 6.1 Normal Probability — P(a < x < b)
- q: Using the same package-weight distribution (μ = 50, σ = 5), find the probability a package weighs between 45 kg and 55 kg.
- max: 3
- required: 3
- groups: 
  0. - label: Standardize both bounds: z1 = −1.00, z2 = 1.00
     - kws: -1.00 | −1.00 | 1.00 | z1 | z2 | (45 | (55
  1. - label: Straddles the mean, so add the two table areas (0.3413 each)
     - kws: 0.3413 | .3413 | add | straddl
  2. - label: Final answer: 0.6826 (matches the Empirical Rule)
     - kws: 0.6826 | .6826 | empirical rule | 68% | 68.26
- modelAnswer: z1 = (45−50)/5 = −1.00, z2 = (55−50)/5 = 1.00. Since one z is negative and one is positive, the range straddles the mean, so we add both table areas: P(0 ≤ Z ≤ 1.00) = 0.3413 for each side. P(−1.00 < Z < 1.00) = 0.3413 + 0.3413 = 0.6826. (This matches the Empirical Rule: about 68% of values fall within 1 standard deviation of the mean.)

### 11

- qid: sa3
- topic: § 6.1 Reverse Problem — Solving for x
- q: Delivery times are normally distributed with μ = 30 minutes and σ = 4 minutes. The company wants to advertise a delivery time such that only 10% of deliveries take longer. What time should they advertise?
- max: 3
- required: 3
- groups: 
  0. - label: Area between mean and cutoff = 0.40, so z ≈ 1.28
     - kws: 0.40 | .40 | 40% | 1.28
  1. - label: Apply x = μ + z·σ
     - kws: x = μ | x=μ | 30 + (1.28) | μ + z | mu + z
  2. - label: Final answer: about 35 minutes (35.12)
     - kws: 35.12 | 35 minutes | 35
- modelAnswer: We want only 10% of area to the right of the cutoff, so 40% of area lies between the mean and the cutoff (0.50 − 0.10 = 0.40). Searching the table body for 0.40 gives z ≈ 1.28. x = μ + z × σ = 30 + (1.28)(4) = 35.12 minutes. The company should advertise a delivery time of about 35 minutes.
