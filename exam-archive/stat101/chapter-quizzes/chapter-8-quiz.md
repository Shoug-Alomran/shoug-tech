# STAT101 · Chapter 8 Quiz — Estimating Single Population Parameters

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-8-quiz/chapter-8-quiz.html

## Paper

### Multiple Choice
 7 points · 1 each

Q1A single statistic, such as x̄, used to estimate an unknown population parameter is called a:§ Point Estimates

( )  a) Confidence interval

( )  b) Point estimate

( )  c) Margin of error

( )  d) Critical value

Q2What is the correct critical value (z) for a 99% confidence interval?§ Critical Values

( )  a) 1.28

( )  b) 1.645

( )  c) 1.96

( )  d) 2.575

Q3If the confidence level is increased from 90% to 99% while the sample size stays the same, the margin of error will:§ Margin of Error

( )  a) Decrease

( )  b) Stay the same

( )  c) Increase

( )  d) Become negative

Q4A sample of n = 100 accounts has x̄ = $2,000 and σ = $400. What is the margin of error for a 95% confidence interval?§ CI for the Mean

( )  a) $40.00

( )  b) $78.40

( )  c) $400.00

( )  d) $1.96

Q5A researcher wants a margin of error of e = 5 with 95% confidence, and estimates σ = 25. What sample size is required? (n = (zσ/e)², round up)§ Sample Size

( )  a) n = 24

( )  b) n = 49

( )  c) n = 97

( )  d) n = 125

Q6In the formula for the confidence interval of a proportion, p̄(1 − p̄)/n plays the same role that which quantity plays in the mean formula?§ CI for a Proportion

( )  a) z²

( )  b) σ²/n

( )  c) x̄

( )  d) The margin of error e

Q7Which statement about a "95% confidence interval" is correct?§ CI Interpretation

( )  a) There is a 95% probability that μ falls inside this specific interval.

( )  b) If many such intervals were constructed from repeated samples, about 95% of them would contain the true μ.

( )  c) 95% of the population's data values fall inside this interval.

( )  d) The sample mean equals μ with 95% certainty.

### Short Answer
 10 points

§ 8.1 Confidence Interval Behavior · 3 pts

Explain why increasing the confidence level widens a confidence interval, while increasing the sample size narrows it. Use the formula x̄ ± z(σ/√n) in your answer.

____

Answer Key
Increasing the confidence level requires a larger critical value z (e.g., 1.645 → 1.96 → 2.575 as confidence rises from 90% to 95% to 99%), which directly increases the margin of error z(σ/√n) and widens the interval — you need a "wider net" to catch μ more often. Increasing the sample size n makes the denominator √n larger, which shrinks the standard error σ/√n and therefore shrinks the margin of error, narrowing the interval — more data means less sampling variability, so the point estimate becomes more precise.

§ 8.3 CI for a Proportion · 4 pts

A survey of 400 customers finds that 60 are dissatisfied with a product. Construct and interpret a 90% confidence interval for the true proportion of dissatisfied customers.

____

Answer Key
p̄ = 60/400 = 0.15. Standard error = √(0.15 × 0.85/400) = √(0.1275/400) = √0.00031875 ≈ 0.01785. Margin of error = z × SE = 1.645 × 0.01785 ≈ 0.02937. Confidence interval = 0.15 ± 0.0294 → [0.1206, 0.1794], i.e., about 12.1% to 17.9%. Interpretation: with 90% confidence, the true proportion of dissatisfied customers is between about 12.1% and 17.9%.

§ 8.3 Sample Size for a Proportion · 3 pts

A researcher wants to estimate a population proportion with a margin of error of e = 0.03 at 95% confidence, and has no prior estimate of p̄. What sample size should be used, and why is p̄ = 0.5 chosen in this situation?

____

Answer Key
Using n = p̄(1−p̄)(z/e)² with p̄ = 0.5: n = 0.5 × 0.5 × (1.96/0.03)² = 0.25 × (65.33)² = 0.25 × 4268.4 ≈ 1067.1 → round up to n = 1068. p̄ = 0.5 is chosen because p̄(1−p̄) is maximized when p̄ = 0.5 (0.5 × 0.5 = 0.25, the largest possible value of that product), which gives the most conservative — i.e., the largest — required sample size. This guarantees the margin of error target is met no matter what the true p̄ later turns out to be.

0 / 17

 Review the answer key on each question above for anything you missed.

 0/7MCQ 0/10Short Answer

## Questions with answers (10)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: Point Estimates
- q: A single statistic, such as x̄, used to estimate an unknown population parameter is called a:
- options: Confidence interval | Point estimate | Margin of error | Critical value
- correct: 1
- explain: A point estimate is exactly this — a single sample statistic (like x̄ or p̄) used as a best guess for the unknown population parameter. A confidence interval is a range built around the point estimate, not the point estimate itself. The margin of error is the ± amount added to the point estimate to build that interval, and the critical value (z) is the multiplier used to compute the margin of error — neither of those is itself "a single statistic used to estimate a parameter."
- CORRECT ANSWER: Point estimate

### 2

- tag: Critical Values
- q: What is the correct critical value (z) for a 99% confidence interval?
- options: 1.28 | 1.645 | 1.96 | 2.575
- correct: 3
- explain: For a 99% confidence level, α = 0.01, so α/2 = 0.005 is left in each tail, and the z-value that leaves 0.005 in the upper tail is z = 2.575. 1.28 corresponds to 80% confidence, 1.645 corresponds to 90% confidence, and 1.96 corresponds to 95% confidence — each pairs with a smaller confidence level, so all three leave too much area in the tails for a 99% interval.
- CORRECT ANSWER: 2.575

### 3

- tag: Margin of Error
- q: If the confidence level is increased from 90% to 99% while the sample size stays the same, the margin of error will:
- options: Decrease | Stay the same | Increase | Become negative
- correct: 2
- explain: Moving from 90% to 99% confidence increases the critical value z from 1.645 to 2.575, and since the margin of error e = z(σ/√n) is directly proportional to z, a larger z produces a larger margin of error — the interval must widen to be more confident of capturing μ. It cannot "decrease" or "stay the same" because z genuinely changes when confidence changes (with n and σ fixed), and a margin of error is always a positive quantity, so "become negative" isn't possible.
- CORRECT ANSWER: Increase

### 4

- tag: CI for the Mean
- q: A sample of n = 100 accounts has x̄ = $2,000 and σ = $400. What is the margin of error for a 95% confidence interval?
- options: $40.00 | $78.40 | $400.00 | $1.96
- correct: 1
- explain: Margin of error e = z(σ/√n) = 1.96 × (400/√100) = 1.96 × (400/10) = 1.96 × 40 = $78.40. "$40.00" is just σ/√n with the z-multiplier left out, "$400.00" is simply σ itself (never divided by √n or multiplied by z), and "$1.96" is just the critical value written as if it were a dollar amount rather than a multiplier.
- CORRECT ANSWER: $78.40

### 5

- tag: Sample Size
- q: A researcher wants a margin of error of e = 5 with 95% confidence, and estimates σ = 25. What sample size is required? (n = (zσ/e)², round up)
- options: n = 24 | n = 49 | n = 97 | n = 125
- correct: 2
- explain: n = (zσ/e)² = (1.96 × 25 / 5)² = (49/5)² = 9.8² = 96.04, which rounds up to n = 97 — sample size is always rounded up so the target margin of error is not missed. "n = 24" and "n = 49" are far too small (they look like the square root step, or 49/... , was skipped or mishandled), and "n = 125" overshoots by using an incorrect intermediate value; only 97 satisfies the formula with these exact inputs.
- CORRECT ANSWER: n = 97

### 6

- tag: CI for a Proportion
- q: In the formula for the confidence interval of a proportion, p̄(1 − p̄)/n plays the same role that which quantity plays in the mean formula?
- options: z² | σ²/n | x̄ | The margin of error e
- correct: 1
- explain: The standard error of the mean is σ/√n, so the variance-of-the-estimator term underneath the square root is σ²/n; the standard error of a proportion is √(p̄(1−p̄)/n), so its variance-of-the-estimator term is p̄(1−p̄)/n — p̄(1−p̄) is simply standing in for σ² as the measure of variability. "z²" is unrelated (z is the critical value, not a variance term), "x̄" is the point estimate for the mean (parallel to p̄, not to p̄(1−p̄)/n), and "the margin of error e" is the final ± amount (z times the standard error), not the variance term inside the square root.
- CORRECT ANSWER: σ²/n

### 7

- tag: CI Interpretation
- q: Which statement about a "95% confidence interval" is correct?
- options: 
  0. There is a 95% probability that μ falls inside this specific interval.
  1. If many such intervals were constructed from repeated samples, about 95% of them would contain the true μ.
  2. 95% of the population's data values fall inside this interval.
  3. The sample mean equals μ with 95% certainty.
- correct: 1
- explain: Confidence level is a long-run frequency statement about the procedure, not a probability statement about one already-computed interval: once a specific interval is calculated, μ either is or is not in it — the 95% describes that if you repeated the sampling process many times, about 95% of the resulting intervals would capture the true μ. The first option misapplies probability language to a fixed interval, the third confuses a confidence interval about the parameter μ with a range statement about individual data values, and the fourth is wrong because x̄ is a single point estimate that essentially never exactly equals μ, let alone "with 95% certainty."
- CORRECT ANSWER: If many such intervals were constructed from repeated samples, about 95% of them would contain the true μ.

### 8

- qid: sa1
- topic: § 8.1 Confidence Interval Behavior
- q: Explain why increasing the confidence level widens a confidence interval, while increasing the sample size narrows it. Use the formula x̄ ± z(σ/√n) in your answer.
- max: 3
- required: 3
- groups: 
  0. - label: Higher confidence level → larger z
     - kws: 
       0. confidence level
       1. larger z
       2. larger critical value
       3. 1.645
       4. 1.96
       5. 2.575
       6. critical value increases
       7. wider net
  1. - label: Larger n → smaller standard error
     - kws: sample size | larger n | standard error | shrink | smaller | √n | narrower | less sampling variability
  2. - label: Link to margin of error z(σ/√n)
     - kws: margin of error | z(σ/√n) | z (σ/√n) | denominator | more precise | precision
- modelAnswer: Increasing the confidence level requires a larger critical value z (e.g., 1.645 → 1.96 → 2.575 as confidence rises from 90% to 95% to 99%), which directly increases the margin of error z(σ/√n) and widens the interval — you need a "wider net" to catch μ more often. Increasing the sample size n makes the denominator √n larger, which shrinks the standard error σ/√n and therefore shrinks the margin of error, narrowing the interval — more data means less sampling variability, so the point estimate becomes more precise.

### 9

- qid: sa2
- topic: § 8.3 CI for a Proportion
- q: A survey of 400 customers finds that 60 are dissatisfied with a product. Construct and interpret a 90% confidence interval for the true proportion of dissatisfied customers.
- max: 4
- required: 4
- groups: 
  0. - label: Point estimate p̄ = 60/400 = 0.15
     - kws: 0.15 | 15% | 60/400 | p̄
  1. - label: Standard error ≈ 0.0179
     - kws: 0.0178 | 0.0179 | standard error | se =
  2. - label: Margin of error ≈ 0.0294 using z = 1.645
     - kws: 0.0294 | 0.0293 | 1.645 | margin of error
  3. - label: CI [0.1206, 0.1794] and interpretation
     - kws: 0.1206 | 0.1794 | 12.1 | 17.9 | confidence interval | between
- modelAnswer: p̄ = 60/400 = 0.15. Standard error = √(0.15 × 0.85/400) = √(0.1275/400) = √0.00031875 ≈ 0.01785. Margin of error = z × SE = 1.645 × 0.01785 ≈ 0.02937. Confidence interval = 0.15 ± 0.0294 → [0.1206, 0.1794], i.e., about 12.1% to 17.9%. Interpretation: with 90% confidence, the true proportion of dissatisfied customers is between about 12.1% and 17.9%.

### 10

- qid: sa3
- topic: § 8.3 Sample Size for a Proportion
- q: A researcher wants to estimate a population proportion with a margin of error of e = 0.03 at 95% confidence, and has no prior estimate of p̄. What sample size should be used, and why is p̄ = 0.5 chosen in this situation?
- max: 3
- required: 3
- groups: 
  0. - label: Sample size calculation n ≈ 1068
     - kws: 1068 | 1067 | n = | sample size
  1. - label: p̄ = 0.5 maximizes p̄(1−p̄)
     - kws: 0.5 | maximized | maximum | 0.25 | largest possible
  2. - label: Conservative / guarantees the target margin of error
     - kws: conservative | guarantee | no matter | worst case | largest required
- modelAnswer: Using n = p̄(1−p̄)(z/e)² with p̄ = 0.5: n = 0.5 × 0.5 × (1.96/0.03)² = 0.25 × (65.33)² = 0.25 × 4268.4 ≈ 1067.1 → round up to n = 1068. p̄ = 0.5 is chosen because p̄(1−p̄) is maximized when p̄ = 0.5 (0.5 × 0.5 = 0.25, the largest possible value of that product), which gives the most conservative — i.e., the largest — required sample size. This guarantees the margin of error target is met no matter what the true p̄ later turns out to be.
