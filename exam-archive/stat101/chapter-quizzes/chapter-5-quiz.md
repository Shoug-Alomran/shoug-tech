# STAT101 · Chapter 5 Quiz — Discrete Probability Distributions

Course: STAT101  
Source: docs/academics/math/stat101/exams/chapter-5-quiz/chapter-5-quiz.html

## Paper

### Multiple Choice
 9 points · 1 each

Q1Which of the following is a requirement of a valid discrete probability distribution?§ 5.1

( )  a) Σ P(x) must equal 0

( )  b) 0 ≤ P(x) ≤ 1 for every x, and Σ P(x) = 1

( )  c) Every P(x) must be exactly 0.5

( )  d) x must be a continuous variable

Q2A discrete random variable x has E(x) = 40. What does this value represent?§ 5.1

( )  a) The most frequently occurring value of x

( )  b) The largest possible value of x

( )  c) The long-run average value of x if the experiment is repeated many times

( )  d) The standard deviation of x

Q3Which of the following is NOT one of the four required conditions for a binomial distribution?§ 5.2

( )  a) A fixed number, n, of trials

( )  b) Only two possible outcomes on each trial

( )  c) The probability of success changes from trial to trial

( )  d) The trials are independent

Q4In the binomial formula P(x) = [n!/(x!(n−x)!)]·pˣ·q^(n−x), what does q represent?§ 5.2

( )  a) The number of trials

( )  b) The number of successes

( )  c) The probability of failure, equal to 1 − p

( )  d) The mean of the distribution

Q5A binomial experiment has n = 12 and p = 0.30. What is the mean μ?§ 5.2

( )  a) 0.30

( )  b) 4.0

( )  c) 3.6

( )  d) 12

Q6Which scenario is best modeled by a Poisson distribution rather than a binomial distribution?§ 5.2 vs 5.3

( )  a) The number of defective items in a batch of exactly 50 inspected units

( )  b) The number of customer complaints received by a call center per hour

( )  c) The number of heads in 10 coin flips

( )  d) The number of job applicants out of 20 who accept an offer

Q7In the Poisson formula P(x) = (λt)ˣ·e^(−λt)/x!, what does λ represent?§ 5.3

( )  a) The number of segments of interest

( )  b) The expected (average) number of successes in one segment

( )  c) The number of trials

( )  d) The probability of success on one trial

Q8A call center averages 4 calls every 10 minutes (Poisson). If asked for the probability of receiving exactly 6 calls in a 20-minute period, what value of λt should be used in the formula?§ 5.3

( )  a) 4

( )  b) 6

( )  c) 8

( )  d) 10

Q9If you are given P(x ≤ 4) = 0.72 from a cumulative binomial table, how would you find P(x ≥ 5)?§ 5.2

( )  a) 0.72

( )  b) 1 − 0.72 = 0.28

( )  c) 0.72 − 1

( )  d) You cannot find it without more information

### Short Answer
 9 points

§ 5.1 Expected Value & Standard Deviation · 3 pts

A discrete random variable has the distribution: P(0) = 0.20, P(1) = 0.50, P(2) = 0.30. Compute E(x) and the standard deviation σ.

____

Answer Key
E(x) = 0(0.20) + 1(0.50) + 2(0.30) = 0 + 0.50 + 0.60 = 1.10. [x−E(x)]² · P(x): for x=0: (0−1.1)² = 1.21, ×0.20 = 0.242. For x=1: (1−1.1)² = 0.01, ×0.50 = 0.005. For x=2: (2−1.1)² = 0.81, ×0.30 = 0.243. Sum = 0.242 + 0.005 + 0.243 = 0.490 (this is the variance). σ = √0.490 = 0.70.

§ 5.2 Binomial Formula · 3 pts

A production line has a 10% defect rate (p = 0.10). A sample of n = 6 items is inspected. Use the binomial formula to find the probability that exactly 2 items are defective.

____

Answer Key
n = 6, x = 2, p = 0.10, q = 0.90. P(2) = [6!/(2!·4!)] · (0.10)² · (0.90)⁴ = 15 · 0.01 · 0.6561. P(2) = 15 × 0.006561 = 0.0984. There is about a 9.84% chance exactly 2 of the 6 sampled items are defective.

§ 5.3 Poisson Formula · 3 pts

A hospital ER receives an average of 3 patients per 15-minute period (Poisson). Find the probability that exactly 2 patients arrive in a 15-minute period.

____

Answer Key
λ = 3 per 15-minute segment, t = 1, so λt = 3. P(x=2) = 3² · e⁻³ / 2! = 9 · 0.049787 / 2 = 0.4481 / 2. P(x=2) = 0.2240. There is about a 22.4% chance exactly 2 patients arrive in that 15-minute period.

0 / 18

 Review the answer key on each question above for anything you missed.

 0/9MCQ 0/9Short Answer

## Questions with answers (12)

Answer numbers count from 0, matching the numbered options.

### 1

- tag: 5.1
- q: Which of the following is a requirement of a valid discrete probability distribution?
- options: 
  0. Σ P(x) must equal 0
  1. 0 ≤ P(x) ≤ 1 for every x, and Σ P(x) = 1
  2. Every P(x) must be exactly 0.5
  3. x must be a continuous variable
- correct: 1
- explain: A valid discrete probability distribution requires every individual probability to fall between 0 and 1 inclusive, and the sum of all the probabilities across every possible value of x must equal exactly 1 (100% of the outcomes are accounted for). "Σ P(x) must equal 0" is wrong because probabilities summing to zero would mean no outcome is possible at all. "Every P(x) must be exactly 0.5" confuses one specific case (like a fair coin) with the general rule. "x must be a continuous variable" is backwards — this chapter is specifically about discrete random variables, which take on countable values.
- CORRECT ANSWER: 0 ≤ P(x) ≤ 1 for every x, and Σ P(x) = 1

### 2

- tag: 5.1
- q: A discrete random variable x has E(x) = 40. What does this value represent?
- options: 
  0. The most frequently occurring value of x
  1. The largest possible value of x
  2. The long-run average value of x if the experiment is repeated many times
  3. The standard deviation of x
- correct: 2
- explain: E(x), the expected value, is the mean of the probability distribution — the long-run average outcome you would observe if the random experiment were repeated an enormous number of times, computed as Σ x·P(x). It is not necessarily the most frequent value (that would be the mode) and it is not the largest possible value of x (E(x) is a weighted average, so it can even be a value x never actually takes on). It is also not the standard deviation, which measures spread/variability around E(x), not the average itself.
- CORRECT ANSWER: The long-run average value of x if the experiment is repeated many times

### 3

- tag: 5.2
- q: Which of the following is NOT one of the four required conditions for a binomial distribution?
- options: 
  0. A fixed number, n, of trials
  1. Only two possible outcomes on each trial
  2. The probability of success changes from trial to trial
  3. The trials are independent
- correct: 2
- explain: The four binomial conditions are: a fixed number of trials n, exactly two possible outcomes per trial (success/failure), a constant probability of success p on every trial, and independence between trials. "The probability of success changes from trial to trial" directly contradicts the actual requirement (p must stay constant), which is exactly why it is the one that is NOT a valid condition. The other three answer choices restate real binomial conditions correctly.
- CORRECT ANSWER: The probability of success changes from trial to trial

### 4

- tag: 5.2
- q: In the binomial formula P(x) = [n!/(x!(n−x)!)]·pˣ·q^(n−x), what does q represent?
- options: 
  0. The number of trials
  1. The number of successes
  2. The probability of failure, equal to 1 − p
  3. The mean of the distribution
- correct: 2
- explain: q is defined as the probability of failure on a single trial, q = 1 − p, since success and failure are the only two possible outcomes and their probabilities must sum to 1. "The number of trials" is n, "the number of successes" is x, and "the mean of the distribution" is μ = np — none of those is what q stands for in the formula.
- CORRECT ANSWER: The probability of failure, equal to 1 − p

### 5

- tag: 5.2
- q: A binomial experiment has n = 12 and p = 0.30. What is the mean μ?
- options: 0.30 | 4.0 | 3.6 | 12
- correct: 2
- explain: The binomial mean is μ = np = 12 × 0.30 = 3.6. "0.30" is just p by itself, not multiplied by n. "4.0" is a rounding slip (e.g., treating p as roughly 1/3 and doing 12 × 1/3 ≈ 4, or a simple arithmetic mistake), and "12" is just n by itself with no multiplication applied at all.
- CORRECT ANSWER: 3.6

### 6

- tag: 5.2 vs 5.3
- q: Which scenario is best modeled by a Poisson distribution rather than a binomial distribution?
- options: 
  0. The number of defective items in a batch of exactly 50 inspected units
  1. The number of customer complaints received by a call center per hour
  2. The number of heads in 10 coin flips
  3. The number of job applicants out of 20 who accept an offer
- correct: 1
- explain: Customer complaints "per hour" has no fixed upper bound n — you are counting rare/random occurrences over a continuous interval of time, which is exactly the Poisson setting. The other three all specify a fixed number of trials with two outcomes each (n = 50 inspected units, n = 10 coin flips, n = 20 applicants), which is the defining feature of a binomial experiment, not a Poisson one.
- CORRECT ANSWER: The number of customer complaints received by a call center per hour

### 7

- tag: 5.3
- q: In the Poisson formula P(x) = (λt)ˣ·e^(−λt)/x!, what does λ represent?
- options: 
  0. The number of segments of interest
  1. The expected (average) number of successes in one segment
  2. The number of trials
  3. The probability of success on one trial
- correct: 1
- explain: λ is the average (expected) rate of occurrence — the mean number of successes per single segment/interval (e.g., "4 calls per 10 minutes"). It gets multiplied by t, the number of those segments, to scale up to the window you actually care about. Poisson problems have no fixed n or single-trial success probability p at all — those are binomial concepts — so "number of trials" and "probability of success on one trial" don't apply here, and "number of segments of interest" is t, not λ.
- CORRECT ANSWER: The expected (average) number of successes in one segment

### 8

- tag: 5.3
- q: A call center averages 4 calls every 10 minutes (Poisson). If asked for the probability of receiving exactly 6 calls in a 20-minute period, what value of λt should be used in the formula?
- options: 4 | 6 | 8 | 10
- correct: 2
- explain: λ = 4 calls per 10-minute segment, and the 20-minute window is t = 2 of those segments, so λt = 4 × 2 = 8. Using "4" is the classic mistake of forgetting to scale λ by t and plugging in the raw per-segment rate. "6" is just x (the number of calls asked about), which is a different variable entirely and doesn't belong in λt. "10" has no meaningful derivation from the given numbers.
- CORRECT ANSWER: 8

### 9

- tag: 5.2
- q: If you are given P(x ≤ 4) = 0.72 from a cumulative binomial table, how would you find P(x ≥ 5)?
- options: 0.72 | 1 − 0.72 = 0.28 | 0.72 − 1 | You cannot find it without more information
- correct: 1
- explain: P(x ≥ 5) is the complement of P(x ≤ 4) since together they cover every possible outcome, so P(x ≥ 5) = 1 − P(x ≤ 4) = 1 − 0.72 = 0.28. Answering "0.72" confuses the event with its complement. "0.72 − 1" flips the subtraction and produces a nonsensical negative probability (−0.28). "You cannot find it without more information" is wrong because the complement rule is exactly the tool needed here — no additional information is required.
- CORRECT ANSWER: 1 − 0.72 = 0.28

### 10

- qid: sa1
- topic: § 5.1 Expected Value & Standard Deviation
- q: A discrete random variable has the distribution: P(0) = 0.20, P(1) = 0.50, P(2) = 0.30. Compute E(x) and the standard deviation σ.
- max: 3
- required: 3
- groups: 
  0. - label: E(x) = 1.10
     - kws: 1.10 | 1.1 | e(x) | expected value
  1. - label: Variance = 0.490
     - kws: 0.49 | 0.490 | variance
  2. - label: σ = 0.70
     - kws: 0.70 | 0.7 | standard deviation | σ
- modelAnswer: E(x) = 0(0.20) + 1(0.50) + 2(0.30) = 0 + 0.50 + 0.60 = 1.10. [x−E(x)]² · P(x): for x=0: (0−1.1)² = 1.21, ×0.20 = 0.242. For x=1: (1−1.1)² = 0.01, ×0.50 = 0.005. For x=2: (2−1.1)² = 0.81, ×0.30 = 0.243. Sum = 0.242 + 0.005 + 0.243 = 0.490 (this is the variance). σ = √0.490 = 0.70.

### 11

- qid: sa2
- topic: § 5.2 Binomial Formula
- q: A production line has a 10% defect rate (p = 0.10). A sample of n = 6 items is inspected. Use the binomial formula to find the probability that exactly 2 items are defective.
- max: 3
- required: 3
- groups: 
  0. - label: Setup: n=6, x=2, p=0.10, q=0.90
     - kws: n = 6 | n=6 | p = 0.10 | p=0.10 | q = 0.90 | q=0.90
  1. - label: Combinations: C(6,2) = 15
     - kws: 15 | combination | c(6,2) | 6!/(2
  2. - label: Final probability = 0.0984 (9.84%)
     - kws: 0.0984 | 9.84 | 0.098
- modelAnswer: n = 6, x = 2, p = 0.10, q = 0.90. P(2) = [6!/(2!·4!)] · (0.10)² · (0.90)⁴ = 15 · 0.01 · 0.6561. P(2) = 15 × 0.006561 = 0.0984. There is about a 9.84% chance exactly 2 of the 6 sampled items are defective.

### 12

- qid: sa3
- topic: § 5.3 Poisson Formula
- q: A hospital ER receives an average of 3 patients per 15-minute period (Poisson). Find the probability that exactly 2 patients arrive in a 15-minute period.
- max: 3
- required: 3
- groups: 
  0. - label: λt = 3
     - kws: λt = 3 | λt=3 | lambda t | λ = 3
  1. - label: Calculation with e⁻³ ≈ 0.0498
     - kws: e⁻³ | e^-3 | 0.0498 | 0.049787
  2. - label: Final probability = 0.2240 (22.4%)
     - kws: 0.2240 | 0.224 | 22.4
- modelAnswer: λ = 3 per 15-minute segment, t = 1, so λt = 3. P(x=2) = 3² · e⁻³ / 2! = 9 · 0.049787 / 2 = 0.4481 / 2. P(x=2) = 0.2240. There is about a 22.4% chance exactly 2 patients arrive in that 15-minute period.
