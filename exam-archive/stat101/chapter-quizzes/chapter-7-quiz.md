# STAT101 · Chapter 7 Quiz — Introduction to Sampling Distributions

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-7-quiz/chapter-7-quiz.html

## Paper

### Multiple Choice
 9 points · 1 each

Q1Sampling error is best described as:§ Sampling Error

( )  a) A mistake made while entering data

( )  b) The natural difference between a sample statistic and the true population parameter, caused by which sample happened to be selected

( )  c) An error caused by a poorly worded survey question

( )  d) An error that only occurs with small sample sizes

Q2According to the Central Limit Theorem, as the sample size n increases, the sampling distribution of x̄:§ Central Limit Theorem

( )  a) Becomes more skewed

( )  b) Stays exactly the same shape as the population

( )  c) Becomes approximately normal, regardless of the population’s shape

( )  d) Becomes impossible to analyze

Q3What is the standard error of the sample mean, σ_x̄?§ Standard Error

( )  a) σ

( )  b) σ × √n

( )  c) σ / √n

( )  d) σ / n

Q4A population has σ = 20 and a sample of n = 25 is taken. What is the standard error of the mean?§ Standard Error

( )  a) 20

( )  b) 4

( )  c) 0.8

( )  d) 500

Q5The conservative rule-of-thumb sample size needed for the Central Limit Theorem to guarantee an approximately normal sampling distribution, regardless of population shape, is:§ Central Limit Theorem

( )  a) n ≥ 5

( )  b) n ≥ 10

( )  c) n ≥ 30

( )  d) n ≥ 100

Q6A student computes z = (x̄ − μ)/σ (without dividing by √n) for a sample-mean problem. What is wrong with this calculation?§ Standard Error

( )  a) Nothing — this is correct

( )  b) The denominator should be the standard error σ/√n, not the raw population standard deviation σ

( )  c) The numerator should be μ − x̄ instead

( )  d) z-scores cannot be used for sample means

Q7Which conditions must hold for the sampling distribution of a sample proportion p̄ to be approximately normal?§ Sample Proportion

( )  a) n ≥ 30 only

( )  b) np ≥ 5 and nq ≥ 5

( )  c) p = 0.5 exactly

( )  d) The population must already be normal

Q8What is the standard error of a sample proportion, σ_p̄?§ Sample Proportion

( )  a) p(1 − p)

( )  b) √p / n

( )  c) √( p(1 − p) / n )

( )  d) p / √n

Q9A problem states "60 out of 150 sampled customers preferred Brand A." Which sampling distribution applies, and what is p̄?§ Sample Proportion

( )  a) Sampling distribution of the mean; x̄ = 60

( )  b) Sampling distribution of a proportion; p̄ = 60/150 = 0.40

( )  c) Sampling distribution of the mean; x̄ = 0.40

( )  d) Cannot be determined

### Short Answer
 10 points

§ 7.2 Sampling Distribution of the Mean · 3 pts

A population of delivery times is normally distributed with μ = 30 minutes and σ = 8 minutes. Find the probability that the mean delivery time of a random sample of n = 16 deliveries is greater than 33 minutes.

____

Answer Key
σ_x̄ = σ/√n = 8/√16 = 8/4 = 2. z = (33 − 30)/2 = 1.50. P(0 ≤ z ≤ 1.50) = 0.4332 (from standard normal table). P(z > 1.50) = 0.5000 − 0.4332 = 0.0668. There is about a 6.68% chance the sample mean delivery time exceeds 33 minutes.

§ 7.2 Sampling Distribution of the Mean · 3 pts

A machine fills bottles with a mean of μ = 500 mL and σ = 12 mL (population approximately normal). Find P(x̄ < 495) for a sample of n = 36 bottles.

____

Answer Key
σ_x̄ = 12/√36 = 12/6 = 2. z = (495 − 500)/2 = −2.50. P(0 ≥ z ≥ −2.50) = 0.4938. P(z < −2.50) = 0.5000 − 0.4938 = 0.0062. Only about a 0.62% chance the sample mean fill is below 495 mL — this would be a red flag for the filling process.

§ 7.3 Sampling Distribution of a Proportion · 4 pts

A polling firm believes 45% of voters (p = 0.45) support a proposition. In a random sample of n = 120 voters, what is the probability that the sample proportion p̄ is between 0.40 and 0.50?

____

Answer Key
Check conditions: np = 120(0.45) = 54 ≥ 5 and nq = 120(0.55) = 66 ≥ 5. OK to use normal approximation. σ_p̄ = √( (0.45)(0.55)/120 ) = √(0.2475/120) = √0.0020625 ≈ 0.0454. z for p̄ = 0.40: (0.40 − 0.45)/0.0454 = −1.10. z for p̄ = 0.50: (0.50 − 0.45)/0.0454 = 1.10. P(−1.10 ≤ z ≤ 1.10) = 2 × P(0 ≤ z ≤ 1.10) = 2 × 0.3643 = 0.7286. There is about a 72.9% chance the sample proportion falls between 0.40 and 0.50.

0 / 19

 Review the answer key on each question above for anything you missed.

 0/9MCQ 0/10Short Answer

## Questions with answers (12)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: Sampling Error
- q: Sampling error is best described as:
- options: 
  0. A mistake made while entering data
  1. The natural difference between a sample statistic and the true population parameter, caused by which sample happened to be selected
  2. An error caused by a poorly worded survey question
  3. An error that only occurs with small sample sizes
- correct: 1
- explain: Sampling error is the unavoidable gap between a sample statistic (x̄ or p̄) and the true population parameter (μ or p) that exists purely because a subset — not the entire population — was measured; it happens with every random sample, even a perfectly executed one. Data entry mistakes and poorly worded questions are examples of non-sampling error, which is avoidable through better procedures, not an inherent property of sampling itself. It is also wrong to say this only happens with small samples — sampling error shrinks as n grows (via σ/√n) but never disappears entirely, even for large samples.
- CORRECT ANSWER: The natural difference between a sample statistic and the true population parameter, caused by which sample happened to be selected

### 2

- tag: Central Limit Theorem
- q: According to the Central Limit Theorem, as the sample size n increases, the sampling distribution of x̄:
- options: 
  0. Becomes more skewed
  1. Stays exactly the same shape as the population
  2. Becomes approximately normal, regardless of the population’s shape
  3. Becomes impossible to analyze
- correct: 2
- explain: This is the core statement of the Central Limit Theorem: no matter what shape the underlying population has (even skewed or non-normal), the sampling distribution of x̄ approaches a normal shape as n gets larger. "Stays exactly the same shape as the population" describes what would happen without the CLT at all — the whole point of the theorem is that the sampling distribution normalizes even when the population does not. "Becomes more skewed" is the opposite of what actually happens, since averaging over more observations smooths out skewness rather than amplifying it.
- CORRECT ANSWER: Becomes approximately normal, regardless of the population’s shape

### 3

- tag: Standard Error
- q: What is the standard error of the sample mean, σ_x̄?
- options: σ | σ × √n | σ / √n | σ / n
- correct: 2
- explain: The standard error of the mean is defined as σ_x̄ = σ/√n — the population standard deviation shrunk by the square root of the sample size, reflecting that averages vary less than individual observations. "σ" alone ignores sample size entirely and is just the population standard deviation. "σ × √n" has the relationship backwards (it would make the standard error grow with n, which is wrong — larger samples should give more precise, not less precise, estimates). "σ / n" over-shrinks the value by dividing by n instead of √n, a common arithmetic slip.
- CORRECT ANSWER: σ / √n

### 4

- tag: Standard Error
- q: A population has σ = 20 and a sample of n = 25 is taken. What is the standard error of the mean?
- options: 20 | 4 | 0.8 | 500
- correct: 1
- explain: σ_x̄ = σ/√n = 20/√25 = 20/5 = 4. "20" is just the raw population σ with no adjustment for sample size at all. "0.8" comes from dividing by n instead of √n (20/25 = 0.8), a classic mix-up of the standard error formula. "500" comes from multiplying instead of dividing (20 × 25), which has no basis in the formula at all.
- CORRECT ANSWER: 4

### 5

- tag: Central Limit Theorem
- q: The conservative rule-of-thumb sample size needed for the Central Limit Theorem to guarantee an approximately normal sampling distribution, regardless of population shape, is:
- options: n ≥ 5 | n ≥ 10 | n ≥ 30 | n ≥ 100
- correct: 2
- explain: The standard conservative rule of thumb taught for the CLT is n ≥ 30 — once the sample size reaches about 30, the sampling distribution of x̄ can be treated as approximately normal even if the population itself is not normal. "n ≥ 5" and "n ≥ 10" are both far too small to guarantee normality for a noticeably skewed population — those thresholds are commonly confused with the np ≥ 5 / nq ≥ 5 conditions used for proportions, not the CLT rule for means. "n ≥ 100" is unnecessarily conservative; textbooks do not require that large a sample for the CLT approximation to kick in.
- CORRECT ANSWER: n ≥ 30

### 6

- tag: Standard Error
- q: A student computes z = (x̄ − μ)/σ (without dividing by √n) for a sample-mean problem. What is wrong with this calculation?
- options: 
  0. Nothing — this is correct
  1. The denominator should be the standard error σ/√n, not the raw population standard deviation σ
  2. The numerator should be μ − x̄ instead
  3. z-scores cannot be used for sample means
- correct: 1
- explain: When standardizing a sample mean, the denominator must be the standard error of the mean, σ/√n, not the raw population σ — using σ alone treats the sample mean as if it were a single raw observation, which understates how tightly x̄ clusters around μ and produces a z-score that is too small in magnitude. The numerator x̄ − μ is already correctly ordered (using μ − x̄ would just flip the sign, which is not "the" problem here). z-scores absolutely can and are routinely used for sample means — that option is simply false.
- CORRECT ANSWER: The denominator should be the standard error σ/√n, not the raw population standard deviation σ

### 7

- tag: Sample Proportion
- q: Which conditions must hold for the sampling distribution of a sample proportion p̄ to be approximately normal?
- options: n ≥ 30 only | np ≥ 5 and nq ≥ 5 | p = 0.5 exactly | The population must already be normal
- correct: 1
- explain: For proportions, normality of the sampling distribution of p̄ is checked with np ≥ 5 and nq ≥ 5 (where q = 1 − p) — both the expected number of successes and failures must be reasonably large. "n ≥ 30 only" is the rule of thumb for the sampling distribution of the mean (CLT), not for proportions, so applying it here is a common mix-up between the two chapters’ conditions. "p = 0.5 exactly" is not required — np ≥ 5 and nq ≥ 5 can hold for many values of p, not just 0.5. "The population must already be normal" is irrelevant for proportions, since the underlying variable is binary (success/failure), not a continuous normal quantity.
- CORRECT ANSWER: np ≥ 5 and nq ≥ 5

### 8

- tag: Sample Proportion
- q: What is the standard error of a sample proportion, σ_p̄?
- options: p(1 − p) | √p / n | √( p(1 − p) / n ) | p / √n
- correct: 2
- explain: The standard error of the sample proportion is σ_p̄ = √( p(1 − p) / n ) — the variance of a proportion is p(1−p)/n, so taking the square root gives the standard error, mirroring how σ/√n works for the mean. "p(1 − p)" is only the variance term without dividing by n or taking the square root. "√p / n" and "p / √n" both scramble the formula by taking the square root of, or dividing by √n, the wrong piece (p alone) instead of applying √ to the entire p(1−p)/n expression.
- CORRECT ANSWER: √( p(1 − p) / n )

### 9

- tag: Sample Proportion
- q: A problem states "60 out of 150 sampled customers preferred Brand A." Which sampling distribution applies, and what is p̄?
- options: 
  0. Sampling distribution of the mean; x̄ = 60
  1. Sampling distribution of a proportion; p̄ = 60/150 = 0.40
  2. Sampling distribution of the mean; x̄ = 0.40
  3. Cannot be determined
- correct: 1
- explain: This is a yes/no, success/failure situation (preferred Brand A or not), which is exactly what the sampling distribution of a proportion is built for; p̄ = x/n = 60/150 = 0.40. The two "mean" options misapply the wrong sampling distribution to a categorical count — the raw count 60 is not itself a sample mean, and even after correctly computing 0.40, that value is a proportion, not an x̄. Nothing here is ambiguous or missing, so "cannot be determined" is incorrect — both the count (60) and the sample size (150) needed to compute p̄ are given.
- CORRECT ANSWER: Sampling distribution of a proportion; p̄ = 60/150 = 0.40

### 10

- qid: sa1
- topic: § 7.2 Sampling Distribution of the Mean
- q: A population of delivery times is normally distributed with μ = 30 minutes and σ = 8 minutes. Find the probability that the mean delivery time of a random sample of n = 16 deliveries is greater than 33 minutes.
- max: 3
- required: 3
- groups: 
  0. - label: Standard error σ_x̄ = 2
     - kws: σ_x̄ | standard error | 8/√16 | 8/4 | = 2
  1. - label: z-score = 1.50
     - kws: z = 1.5 | z=1.5 | 1.50 | 1.5
  2. - label: Probability ≈ 0.0668 (6.68%)
     - kws: 0.0668 | 6.68% | 6.68
- modelAnswer: σ_x̄ = σ/√n = 8/√16 = 8/4 = 2. z = (33 − 30)/2 = 1.50. P(0 ≤ z ≤ 1.50) = 0.4332 (from standard normal table). P(z > 1.50) = 0.5000 − 0.4332 = 0.0668. There is about a 6.68% chance the sample mean delivery time exceeds 33 minutes.

### 11

- qid: sa2
- topic: § 7.2 Sampling Distribution of the Mean
- q: A machine fills bottles with a mean of μ = 500 mL and σ = 12 mL (population approximately normal). Find P(x̄ < 495) for a sample of n = 36 bottles.
- max: 3
- required: 3
- groups: 
  0. - label: Standard error σ_x̄ = 2
     - kws: σ_x̄ | standard error | 12/√36 | 12/6 | = 2
  1. - label: z-score = −2.50
     - kws: z = -2.5 | z=-2.5 | -2.50 | -2.5
  2. - label: Probability ≈ 0.0062 (0.62%)
     - kws: 0.0062 | 0.62% | 0.62
- modelAnswer: σ_x̄ = 12/√36 = 12/6 = 2. z = (495 − 500)/2 = −2.50. P(0 ≥ z ≥ −2.50) = 0.4938. P(z < −2.50) = 0.5000 − 0.4938 = 0.0062. Only about a 0.62% chance the sample mean fill is below 495 mL — this would be a red flag for the filling process.

### 12

- qid: sa3
- topic: § 7.3 Sampling Distribution of a Proportion
- q: A polling firm believes 45% of voters (p = 0.45) support a proposition. In a random sample of n = 120 voters, what is the probability that the sample proportion p̄ is between 0.40 and 0.50?
- max: 4
- required: 4
- groups: 
  0. - label: Normality check: np = 54 ≥ 5, nq = 66 ≥ 5
     - kws: np | nq | 54 | 66 | condition
  1. - label: Standard error σ_p̄ ≈ 0.0454
     - kws: σ_p̄ | standard error | 0.0454 | 0.045
  2. - label: z-scores ±1.10
     - kws: 1.10 | -1.10 | z =
  3. - label: Probability ≈ 0.7286 (72.9%)
     - kws: 0.7286 | 72.9% | 72.9
- modelAnswer: Check conditions: np = 120(0.45) = 54 ≥ 5 and nq = 120(0.55) = 66 ≥ 5. OK to use normal approximation. σ_p̄ = √( (0.45)(0.55)/120 ) = √(0.2475/120) = √0.0020625 ≈ 0.0454. z for p̄ = 0.40: (0.40 − 0.45)/0.0454 = −1.10. z for p̄ = 0.50: (0.50 − 0.45)/0.0454 = 1.10. P(−1.10 ≤ z ≤ 1.10) = 2 × P(0 ≤ z ≤ 1.10) = 2 × 0.3643 = 0.7286. There is about a 72.9% chance the sample proportion falls between 0.40 and 0.50.
